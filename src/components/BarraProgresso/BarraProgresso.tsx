import './BarraProgresso.scss';

interface PropsBarraProgresso {
  progresso: number;
  rotulo?: string;
}

export function BarraProgresso({ progresso, rotulo }: PropsBarraProgresso) {
  const limitado = Math.min(100, Math.max(0, progresso));

  return (
    <div className="barra-progresso" role="progressbar" aria-valuenow={limitado} aria-valuemin={0} aria-valuemax={100}>
      {rotulo && <span className="barra-progresso__rotulo">{rotulo}</span>}
      <div className="barra-progresso__trilho">
        <div
          className="barra-progresso__preenchimento"
          style={{ width: `${limitado}%` }}
        />
      </div>
      <span className="barra-progresso__valor">{limitado}%</span>
    </div>
  );
}
