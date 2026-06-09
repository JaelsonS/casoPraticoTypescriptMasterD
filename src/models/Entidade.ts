// Classe base usada por Projeto e Tarefa (herança pedida no enunciado)
export abstract class Entidade {
  readonly id: string;
  readonly criadoEm: Date;

  constructor(id: string, criadoEm: Date = new Date()) {
    this.id = id;
    this.criadoEm = criadoEm;
  }

  iguais(outra: Entidade): boolean {
    return this.id === outra.id;
  }

  paraJSON(): Record<string, unknown> {
    return { id: this.id, criadoEm: this.criadoEm.toISOString() };
  }
}
