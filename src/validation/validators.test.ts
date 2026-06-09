import { validarFormularioProjeto, validarFormularioTarefa, obterErroCampo } from './validators';

describe('validarFormularioProjeto', () => {
  it('deve passar com dados válidos', () => {
    const resultado = validarFormularioProjeto({
      nome: 'Meu Projeto',
      descricao: 'Uma descrição válida do projeto',
    });
    expect(resultado.valido).toBe(true);
    expect(resultado.erros).toHaveLength(0);
  });

  it('deve falhar quando o nome está vazio', () => {
    const resultado = validarFormularioProjeto({ nome: '', descricao: 'Descrição válida aqui' });
    expect(resultado.valido).toBe(false);
    expect(resultado.erros.some((e) => e.campo === 'nome')).toBe(true);
  });

  it('deve falhar quando o nome é demasiado curto', () => {
    const resultado = validarFormularioProjeto({ nome: 'AB', descricao: 'Descrição válida aqui' });
    expect(resultado.valido).toBe(false);
  });

  it('deve falhar quando a descrição é demasiado curta', () => {
    const resultado = validarFormularioProjeto({ nome: 'Projeto', descricao: 'Curta' });
    expect(resultado.valido).toBe(false);
    expect(resultado.erros.some((e) => e.campo === 'descricao')).toBe(true);
  });
});

describe('validarFormularioTarefa', () => {
  it('deve passar com dados válidos', () => {
    const resultado = validarFormularioTarefa({
      titulo: 'Minha Tarefa',
      descricao: 'Descrição da tarefa',
      dataConclusao: '2026-12-31',
      estado: 'pendente',
    });
    expect(resultado.valido).toBe(true);
  });

  it('deve falhar quando o título está vazio', () => {
    const resultado = validarFormularioTarefa({
      titulo: '',
      descricao: 'Descrição',
      dataConclusao: '2026-12-31',
      estado: 'pendente',
    });
    expect(resultado.valido).toBe(false);
  });

  it('deve falhar quando a data de conclusão está em falta', () => {
    const resultado = validarFormularioTarefa({
      titulo: 'Tarefa',
      descricao: 'Descrição',
      dataConclusao: '',
      estado: 'pendente',
    });
    expect(resultado.valido).toBe(false);
    expect(resultado.erros.some((e) => e.campo === 'dataConclusao')).toBe(true);
  });
});

describe('obterErroCampo', () => {
  it('deve retornar a mensagem de erro para um campo específico', () => {
    const erros = [{ campo: 'nome', mensagem: 'Nome obrigatório' }];
    expect(obterErroCampo(erros, 'nome')).toBe('Nome obrigatório');
    expect(obterErroCampo(erros, 'descricao')).toBeUndefined();
  });
});
