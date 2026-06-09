import { Tarefa } from './Tarefa';

describe('Tarefa', () => {
  it('deve marcar a tarefa como concluída', () => {
    const tarefa = new Tarefa('t1', 'Teste', 'Desc', '2026-12-31', 'pendente');
    tarefa.marcarComoConcluida();
    expect(tarefa.estaConcluida()).toBe(true);
  });

  it('deve detetar tarefas atrasadas', () => {
    const tarefa = new Tarefa('t1', 'Atrasada', 'Desc', '2020-01-01', 'pendente');
    expect(tarefa.estaAtrasada()).toBe(true);
  });
});
