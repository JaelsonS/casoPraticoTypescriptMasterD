import { Entidade } from './Entidade';
import { Tarefa } from './Tarefa';
import type { IDadosProjeto, IDadosTarefa, IResumoTarefas } from '../types';

// Composição: cada Projeto contém uma lista de Tarefa
export class Projeto extends Entidade {
  nome: string;
  descricao: string;
  private _tarefas: Tarefa[];

  constructor(
    id: string,
    nome: string,
    descricao: string,
    tarefas: Tarefa[] = [],
    criadoEm?: Date,
  ) {
    super(id, criadoEm);
    this.nome = nome;
    this.descricao = descricao;
    this._tarefas = tarefas;
  }

  static aPartirDeDados(dados: IDadosProjeto): Projeto {
    const tarefas = dados.tarefas.map((t) => Tarefa.aPartirDeDados(t));
    return new Projeto(dados.id, dados.nome, dados.descricao, tarefas);
  }

  paraDados(): IDadosProjeto {
    return {
      id: this.id,
      nome: this.nome,
      descricao: this.descricao,
      tarefas: this._tarefas.map((t) => t.paraDados()),
    };
  }

  get tarefas(): readonly Tarefa[] {
    return this._tarefas;
  }

  adicionarTarefa(tarefa: Tarefa): void {
    this._tarefas.push(tarefa);
  }

  removerTarefa(tarefaId: string): boolean {
    const tamanhoInicial = this._tarefas.length;
    this._tarefas = this._tarefas.filter((t) => t.id !== tarefaId);
    return this._tarefas.length < tamanhoInicial;
  }

  atualizarTarefa(tarefaId: string, atualizacoes: Partial<Omit<IDadosTarefa, 'id'>>): boolean {
    const tarefa = this._tarefas.find((t) => t.id === tarefaId);
    if (!tarefa) return false;

    if (atualizacoes.titulo !== undefined) tarefa.titulo = atualizacoes.titulo;
    if (atualizacoes.descricao !== undefined) tarefa.descricao = atualizacoes.descricao;
    if (atualizacoes.dataConclusao !== undefined) tarefa.dataConclusao = atualizacoes.dataConclusao;
    if (atualizacoes.estado !== undefined) tarefa.estado = atualizacoes.estado;
    return true;
  }

  obterTarefa(tarefaId: string): Tarefa | undefined {
    return this._tarefas.find((t) => t.id === tarefaId);
  }

  obterProgresso(): number {
    if (this._tarefas.length === 0) return 0;
    const concluidas = this._tarefas.filter((t) => t.estaConcluida()).length;
    return Math.round((concluidas / this._tarefas.length) * 100);
  }

  obterResumoTarefas(): IResumoTarefas {
    return {
      total: this._tarefas.length,
      concluidas: this._tarefas.filter((t) => t.estado === 'concluida').length,
      emProgresso: this._tarefas.filter((t) => t.estado === 'em_progresso').length,
      pendentes: this._tarefas.filter((t) => t.estado === 'pendente').length,
    };
  }
}
