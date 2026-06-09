import { Entidade } from './Entidade';
import type { IDadosTarefa, EstadoTarefa } from '../types';

export class Tarefa extends Entidade {
  titulo: string;
  descricao: string;
  dataConclusao: string;
  estado: EstadoTarefa;

  constructor(
    id: string,
    titulo: string,
    descricao: string,
    dataConclusao: string,
    estado: EstadoTarefa,
    criadoEm?: Date,
  ) {
    super(id, criadoEm);
    this.titulo = titulo;
    this.descricao = descricao;
    this.dataConclusao = dataConclusao;
    this.estado = estado;
  }

  static aPartirDeDados(dados: IDadosTarefa): Tarefa {
    return new Tarefa(
      dados.id,
      dados.titulo,
      dados.descricao,
      dados.dataConclusao,
      dados.estado,
    );
  }

  paraDados(): IDadosTarefa {
    return {
      id: this.id,
      titulo: this.titulo,
      descricao: this.descricao,
      dataConclusao: this.dataConclusao,
      estado: this.estado,
    };
  }

  marcarComoConcluida(): void {
    this.estado = 'concluida';
  }

  marcarComoEmProgresso(): void {
    this.estado = 'em_progresso';
  }

  estaConcluida(): boolean {
    return this.estado === 'concluida';
  }

  estaAtrasada(): boolean {
    if (this.estaConcluida()) return false;
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    return new Date(this.dataConclusao) < hoje;
  }
}
