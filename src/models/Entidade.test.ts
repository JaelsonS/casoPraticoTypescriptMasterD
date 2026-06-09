import { Entidade } from './Entidade';
import { Tarefa } from './Tarefa';
import { Projeto } from './Projeto';

describe('Entidade (herança)', () => {
  it('Tarefa e Projeto devem ser instâncias de Entidade', () => {
    const tarefa = new Tarefa('1', 'Teste', 'Desc', '2026-12-31', 'pendente');
    const projeto = new Projeto('2', 'Projeto', 'Descrição');

    expect(tarefa).toBeInstanceOf(Entidade);
    expect(projeto).toBeInstanceOf(Entidade);
  });

  it('deve comparar entidades pelo id', () => {
    const tarefaA = new Tarefa('abc', 'A', 'Desc', '2026-12-31', 'pendente');
    const tarefaB = new Tarefa('abc', 'B', 'Outra', '2026-01-01', 'concluida');

    expect(tarefaA.iguais(tarefaB)).toBe(true);
  });
});
