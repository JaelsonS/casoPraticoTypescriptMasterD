import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormularioProjeto } from './FormularioProjeto';

describe('FormularioProjeto', () => {
  it('deve mostrar erros quando os campos estão vazios', async () => {
    const utilizador = userEvent.setup();

    render(
      <FormularioProjeto
        aoSubmeter={async () => {}}
        aoCancelar={() => {}}
      />,
    );

    await utilizador.click(screen.getByRole('button', { name: 'Criar Projeto' }));

    expect(screen.getByText('O nome do projeto é obrigatório.')).toBeInTheDocument();
    expect(screen.getByText('A descrição é obrigatória.')).toBeInTheDocument();
  });

  it('deve chamar aoSubmeter com dados válidos', async () => {
    const utilizador = userEvent.setup();
    const aoSubmeter = jest.fn().mockResolvedValue(undefined);

    render(
      <FormularioProjeto
        aoSubmeter={aoSubmeter}
        aoCancelar={() => {}}
      />,
    );

    await utilizador.type(screen.getByLabelText('Nome'), 'Projeto Novo');
    await utilizador.type(
      screen.getByLabelText('Descrição'),
      'Descrição com comprimento suficiente para validar',
    );
    await utilizador.click(screen.getByRole('button', { name: 'Criar Projeto' }));

    expect(aoSubmeter).toHaveBeenCalledWith({
      nome: 'Projeto Novo',
      descricao: 'Descrição com comprimento suficiente para validar',
    });
  });
});
