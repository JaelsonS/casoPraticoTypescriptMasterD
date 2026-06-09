export type EstadoTarefa = 'pendente' | 'em_progresso' | 'concluida';

export interface IDadosTarefa {
  id: string;
  titulo: string;
  descricao: string;
  dataConclusao: string;
  estado: EstadoTarefa;
}

export interface IDadosProjeto {
  id: string;
  nome: string;
  descricao: string;
  tarefas: IDadosTarefa[];
}

export interface IResumoTarefas {
  total: number;
  concluidas: number;
  emProgresso: number;
  pendentes: number;
}

export interface IServicoApi {
  obterProjetos(): Promise<IDadosProjeto[]>;
  obterProjeto(id: string): Promise<IDadosProjeto>;
  criarProjeto(projeto: Omit<IDadosProjeto, 'id'>): Promise<IDadosProjeto>;
  atualizarProjeto(id: string, projeto: Partial<IDadosProjeto>): Promise<IDadosProjeto>;
  excluirProjeto(id: string): Promise<void>;
}

export interface ErroValidacao {
  campo: string;
  mensagem: string;
}

export interface ResultadoValidacao {
  valido: boolean;
  erros: ErroValidacao[];
}

export interface DadosFormularioProjeto {
  nome: string;
  descricao: string;
}

export interface DadosFormularioTarefa {
  titulo: string;
  descricao: string;
  dataConclusao: string;
  estado: EstadoTarefa;
}
