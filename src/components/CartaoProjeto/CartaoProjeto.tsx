import { Link } from 'react-router-dom';
import type { Projeto } from '../../models';
import { BarraProgresso } from '../BarraProgresso/BarraProgresso';
import './CartaoProjeto.scss';

interface PropsCartaoProjeto {
  projeto: Projeto;
  aoEditar: (projeto: Projeto) => void;
  aoExcluir: (id: string) => void;
}

export function CartaoProjeto({ projeto, aoEditar, aoExcluir }: PropsCartaoProjeto) {
  const resumo = projeto.obterResumoTarefas();
  const progresso = projeto.obterProgresso();

  const handleExcluir = () => {
    if (window.confirm(`Tem a certeza que deseja excluir o projeto "${projeto.nome}"?`)) {
      aoExcluir(projeto.id);
    }
  };

  return (
    <article className="cartao-projeto" data-testid={`cartao-projeto-${projeto.id}`}>
      <div className="cartao-projeto__cabecalho">
        <Link to={`/projetos/${projeto.id}`} className="cartao-projeto__titulo">
          {projeto.nome}
        </Link>
        <div className="cartao-projeto__acoes">
          <button
            type="button"
            className="botao botao--texto"
            onClick={() => aoEditar(projeto)}
          >
            Editar
          </button>
          <button
            type="button"
            className="botao botao--texto botao--perigo"
            onClick={handleExcluir}
          >
            Excluir
          </button>
        </div>
      </div>

      <p className="cartao-projeto__descricao">{projeto.descricao}</p>

      <BarraProgresso progresso={progresso} rotulo="Progresso" />

      <div className="cartao-projeto__resumo">
        <span className="cartao-projeto__estatistica">
          <strong>{resumo.total}</strong> tarefas
        </span>
        <span className="cartao-projeto__estatistica cartao-projeto__estatistica--concluidas">
          <strong>{resumo.concluidas}</strong> concluídas
        </span>
        <span className="cartao-projeto__estatistica cartao-projeto__estatistica--progresso">
          <strong>{resumo.emProgresso}</strong> em progresso
        </span>
        <span className="cartao-projeto__estatistica cartao-projeto__estatistica--pendentes">
          <strong>{resumo.pendentes}</strong> pendentes
        </span>
      </div>

      <Link to={`/projetos/${projeto.id}`} className="cartao-projeto__ligacao">
        Ver detalhes
      </Link>
    </article>
  );
}
