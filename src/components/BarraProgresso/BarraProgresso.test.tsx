import { render, screen } from '@testing-library/react';
import { BarraProgresso } from './BarraProgresso';

describe('BarraProgresso', () => {
  it('deve renderizar o valor do progresso', () => {
    render(<BarraProgresso progresso={75} rotulo="Progresso" />);
    expect(screen.getByText('75%')).toBeInTheDocument();
    expect(screen.getByText('Progresso')).toBeInTheDocument();
  });

  it('deve limitar o progresso entre 0 e 100', () => {
    const { rerender } = render(<BarraProgresso progresso={150} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');

    rerender(<BarraProgresso progresso={-10} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });
});
