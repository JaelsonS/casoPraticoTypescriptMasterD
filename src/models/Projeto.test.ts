import { Projeto } from './Projeto';
import { Tarefa } from './Tarefa';

describe('Projeto', () => {
  const criarTarefa = (id: string, estado: 'pendente' | 'em_progresso' | 'concluida') =>
    new Tarefa(id, `Tarefa ${id}`, 'Descrição de teste', '2026-12-31', estado);

  it('deve criar um projeto com tarefas via composição', () => {
    const tarefas = [criarTarefa('t1', 'pendente'), criarTarefa('t2', 'concluida')];
    const projeto = new Projeto('p1', 'Projeto de Teste', 'Um projeto de teste', tarefas);

    expect(projeto.nome).toBe('Projeto de Teste');
    expect(projeto.tarefas).toHaveLength(2);
  });

  it('deve calcular o progresso corretamente', () => {
    const tarefas = [
      criarTarefa('t1', 'concluida'),
      criarTarefa('t2', 'concluida'),
      criarTarefa('t3', 'pendente'),
      criarTarefa('t4', 'em_progresso'),
    ];
    const projeto = new Projeto('p1', 'Teste', 'Descrição', tarefas);

    expect(projeto.obterProgresso()).toBe(50);
  });

  it('deve retornar o resumo das tarefas', () => {
    const tarefas = [
      criarTarefa('t1', 'concluida'),
      criarTarefa('t2', 'em_progresso'),
      criarTarefa('t3', 'pendente'),
    ];
    const projeto = new Projeto('p1', 'Teste', 'Descrição', tarefas);

    expect(projeto.obterResumoTarefas()).toEqual({
      total: 3,
      concluidas: 1,
      emProgresso: 1,
      pendentes: 1,
    });
  });
});
