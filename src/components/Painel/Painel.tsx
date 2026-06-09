import { useState } from 'react';
import { useProjetos } from '../../hooks/useProjetos';
import type { Projeto } from '../../models';
import type { DadosFormularioProjeto } from '../../types';
import { CartaoProjeto } from '../CartaoProjeto/CartaoProjeto';
import { FormularioProjeto } from '../FormularioProjeto/FormularioProjeto';
import './Painel.scss';

export function Painel() {
  const { projetos, carregando, erro, criarProjeto, atualizarProjeto, excluirProjeto } =
    useProjetos();
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [projetoEmEdicao, setProjetoEmEdicao] = useState<Projeto | null>(null);

  const handleCriar = async (dados: DadosFormularioProjeto) => {
    await criarProjeto(dados);
    setMostrarFormulario(false);
  };

  const handleAtualizar = async (dados: DadosFormularioProjeto) => {
    if (!projetoEmEdicao) return;
    await atualizarProjeto(projetoEmEdicao.id, dados);
    setProjetoEmEdicao(null);
  };

  const handleEditar = (projeto: Projeto) => {
    setProjetoEmEdicao(projeto);
    setMostrarFormulario(false);
  };

  if (carregando) {
    return (
      <div className="painel__carregamento" role="status">
        <div className="indicador-carregamento" />
        <p>A carregar projetos...</p>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="painel__erro" role="alert">
        <p>Erro: {erro}</p>
        <button className="botao botao--primario" onClick={() => window.location.reload()}>
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="painel">
      <header className="painel__cabecalho">
        <div>
          <h1>Painel de Controlo</h1>
          <p className="painel__subtitulo">
            Gerir os seus projetos e monitorizar o progresso das tarefas.
          </p>
        </div>
        {!mostrarFormulario && !projetoEmEdicao && (
          <button
            className="botao botao--primario"
            onClick={() => setMostrarFormulario(true)}
            data-testid="botao-novo-projeto"
          >
            + Novo Projeto
          </button>
        )}
      </header>

      {(mostrarFormulario || projetoEmEdicao) && (
        <div className="painel__formulario">
          <FormularioProjeto
            dadosIniciais={
              projetoEmEdicao
                ? { nome: projetoEmEdicao.nome, descricao: projetoEmEdicao.descricao }
                : undefined
            }
            aoSubmeter={projetoEmEdicao ? handleAtualizar : handleCriar}
            aoCancelar={() => {
              setMostrarFormulario(false);
              setProjetoEmEdicao(null);
            }}
            textoBotao={projetoEmEdicao ? 'Guardar Alterações' : 'Criar Projeto'}
          />
        </div>
      )}

      {projetos.length === 0 ? (
        <div className="painel__vazio">
          <p>Nenhum projeto criado ainda.</p>
          <p>Clique em &quot;Novo Projeto&quot; para começar.</p>
        </div>
      ) : (
        <div className="painel__grelha">
          {projetos.map((projeto) => (
            <CartaoProjeto
              key={projeto.id}
              projeto={projeto}
              aoEditar={handleEditar}
              aoExcluir={excluirProjeto}
            />
          ))}
        </div>
      )}
    </div>
  );
}
