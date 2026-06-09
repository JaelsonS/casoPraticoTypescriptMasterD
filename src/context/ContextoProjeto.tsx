import {
  createContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { Projeto, Tarefa } from '../models';
import { servicoApi } from '../services/api';
import type { IDadosProjeto, DadosFormularioProjeto, DadosFormularioTarefa } from '../types';

interface EstadoProjeto {
  projetos: Projeto[];
  carregando: boolean;
  erro: string | null;
}

type AcaoProjeto =
  | { tipo: 'DEFINIR_CARREGAMENTO'; valor: boolean }
  | { tipo: 'DEFINIR_ERRO'; valor: string | null }
  | { tipo: 'DEFINIR_PROJETOS'; valor: Projeto[] }
  | { tipo: 'ADICIONAR_PROJETO'; valor: Projeto }
  | { tipo: 'ATUALIZAR_PROJETO'; valor: Projeto }
  | { tipo: 'REMOVER_PROJETO'; valor: string };

function reducerProjeto(estado: EstadoProjeto, acao: AcaoProjeto): EstadoProjeto {
  switch (acao.tipo) {
    case 'DEFINIR_CARREGAMENTO':
      return { ...estado, carregando: acao.valor };
    case 'DEFINIR_ERRO':
      return { ...estado, erro: acao.valor };
    case 'DEFINIR_PROJETOS':
      return { ...estado, projetos: acao.valor, carregando: false };
    case 'ADICIONAR_PROJETO':
      return { ...estado, projetos: [...estado.projetos, acao.valor] };
    case 'ATUALIZAR_PROJETO':
      return {
        ...estado,
        projetos: estado.projetos.map((p) =>
          p.id === acao.valor.id ? acao.valor : p,
        ),
      };
    case 'REMOVER_PROJETO':
      return {
        ...estado,
        projetos: estado.projetos.filter((p) => p.id !== acao.valor),
      };
    default:
      return estado;
  }
}

export interface ValorContextoProjeto {
  projetos: Projeto[];
  carregando: boolean;
  erro: string | null;
  carregarProjetos: () => Promise<void>;
  obterProjetoPorId: (id: string) => Projeto | undefined;
  criarProjeto: (dados: DadosFormularioProjeto) => Promise<void>;
  atualizarProjeto: (id: string, dados: DadosFormularioProjeto) => Promise<void>;
  excluirProjeto: (id: string) => Promise<void>;
  adicionarTarefa: (projetoId: string, dados: DadosFormularioTarefa) => Promise<void>;
  atualizarTarefa: (projetoId: string, tarefaId: string, dados: DadosFormularioTarefa) => Promise<void>;
  removerTarefa: (projetoId: string, tarefaId: string) => Promise<void>;
  alternarConclusaoTarefa: (projetoId: string, tarefaId: string) => Promise<void>;
}

export const ContextoProjeto = createContext<ValorContextoProjeto | null>(null);

function gerarId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function ProvedorProjeto({ children: filhos }: { children: ReactNode }) {
  const [estado, despachar] = useReducer(reducerProjeto, {
    projetos: [],
    carregando: true,
    erro: null,
  });

  const carregarProjetos = useCallback(async () => {
    despachar({ tipo: 'DEFINIR_CARREGAMENTO', valor: true });
    despachar({ tipo: 'DEFINIR_ERRO', valor: null });
    try {
      const dados = await servicoApi.obterProjetos();
      const projetos = dados.map((d) => Projeto.aPartirDeDados(d));
      despachar({ tipo: 'DEFINIR_PROJETOS', valor: projetos });
    } catch (err) {
      despachar({
        tipo: 'DEFINIR_ERRO',
        valor: err instanceof Error ? err.message : 'Erro ao carregar projetos',
      });
      despachar({ tipo: 'DEFINIR_CARREGAMENTO', valor: false });
    }
  }, []);

  useEffect(() => {
    carregarProjetos();
  }, [carregarProjetos]);

  const obterProjetoPorId = useCallback(
    (id: string) => estado.projetos.find((p) => p.id === id),
    [estado.projetos],
  );

  const persistirProjeto = async (projeto: Projeto) => {
    const dados = projeto.paraDados();
    await servicoApi.atualizarProjeto(projeto.id, dados);
    despachar({ tipo: 'ATUALIZAR_PROJETO', valor: projeto });
  };

  const criarProjeto = async (dadosFormulario: DadosFormularioProjeto) => {
    const novoProjeto: IDadosProjeto = {
      id: gerarId(),
      nome: dadosFormulario.nome.trim(),
      descricao: dadosFormulario.descricao.trim(),
      tarefas: [],
    };
    const criado = await servicoApi.criarProjeto(novoProjeto);
    despachar({ tipo: 'ADICIONAR_PROJETO', valor: Projeto.aPartirDeDados(criado) });
  };

  const atualizarProjeto = async (id: string, dadosFormulario: DadosFormularioProjeto) => {
    const projeto = obterProjetoPorId(id);
    if (!projeto) throw new Error('Projeto não encontrado');

    projeto.nome = dadosFormulario.nome.trim();
    projeto.descricao = dadosFormulario.descricao.trim();
    await persistirProjeto(projeto);
  };

  const excluirProjeto = async (id: string) => {
    await servicoApi.excluirProjeto(id);
    despachar({ tipo: 'REMOVER_PROJETO', valor: id });
  };

  const adicionarTarefa = async (projetoId: string, dadosFormulario: DadosFormularioTarefa) => {
    const projeto = obterProjetoPorId(projetoId);
    if (!projeto) throw new Error('Projeto não encontrado');

    const tarefa = new Tarefa(
      gerarId(),
      dadosFormulario.titulo.trim(),
      dadosFormulario.descricao.trim(),
      dadosFormulario.dataConclusao,
      dadosFormulario.estado,
    );
    projeto.adicionarTarefa(tarefa);
    await persistirProjeto(projeto);
  };

  const atualizarTarefa = async (
    projetoId: string,
    tarefaId: string,
    dadosFormulario: DadosFormularioTarefa,
  ) => {
    const projeto = obterProjetoPorId(projetoId);
    if (!projeto) throw new Error('Projeto não encontrado');

    projeto.atualizarTarefa(tarefaId, {
      titulo: dadosFormulario.titulo.trim(),
      descricao: dadosFormulario.descricao.trim(),
      dataConclusao: dadosFormulario.dataConclusao,
      estado: dadosFormulario.estado,
    });
    await persistirProjeto(projeto);
  };

  const removerTarefa = async (projetoId: string, tarefaId: string) => {
    const projeto = obterProjetoPorId(projetoId);
    if (!projeto) throw new Error('Projeto não encontrado');

    projeto.removerTarefa(tarefaId);
    await persistirProjeto(projeto);
  };

  const alternarConclusaoTarefa = async (projetoId: string, tarefaId: string) => {
    const projeto = obterProjetoPorId(projetoId);
    if (!projeto) throw new Error('Projeto não encontrado');

    const tarefa = projeto.obterTarefa(tarefaId);
    if (!tarefa) throw new Error('Tarefa não encontrada');

    if (tarefa.estaConcluida()) {
      tarefa.estado = 'pendente';
    } else {
      tarefa.marcarComoConcluida();
    }
    await persistirProjeto(projeto);
  };

  const valor: ValorContextoProjeto = {
    projetos: estado.projetos,
    carregando: estado.carregando,
    erro: estado.erro,
    carregarProjetos,
    obterProjetoPorId,
    criarProjeto,
    atualizarProjeto,
    excluirProjeto,
    adicionarTarefa,
    atualizarTarefa,
    removerTarefa,
    alternarConclusaoTarefa,
  };

  return (
    <ContextoProjeto.Provider value={valor}>{filhos}</ContextoProjeto.Provider>
  );
}
