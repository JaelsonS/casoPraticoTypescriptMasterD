import './MensagemErro.scss';

interface PropsMensagemErro {
  mensagem: string;
}

export function MensagemErro({ mensagem }: PropsMensagemErro) {
  if (!mensagem) return null;
  return <span className="mensagem-erro" role="alert">{mensagem}</span>;
}
