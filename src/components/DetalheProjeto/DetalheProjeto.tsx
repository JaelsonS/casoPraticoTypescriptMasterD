import { useParams, Link } from 'react-router-dom';
import { useProjetos } from '../../hooks/useProjetos';
import { BarraProgresso } from '../BarraProgresso/BarraProgresso';
import { ListaTarefas } from '../ListaTarefas/ListaTarefas';
import './DetalheProjeto.scss';

export function DetalheProjeto() {
  const { id } = useParams<{ id: string }>();
  const {
    obterProjetoPorId,
    adicionarTarefa,
    atualizarTarefa,
    removerTarefa,
    alternarConclusaoTarefa,
  } = useProjetos();

  const projeto = id ? obterProjetoPorId(id) : undefined;

  if (!projeto) {
    return (
      <div className="detalhe-projeto__nao-encontrado">
        <h2>Projeto não encontrado</h2>
        <Link to="/" className="botao botao--primario">
          Voltar ao Painel
        </Link>
      </div>
    );
  }

  const resumo = projeto.obterResumoTarefas();

  return (
    <div className="detalhe-projeto">
      <nav className="detalhe-projeto__navegacao">
        <Link to="/">Painel de Controlo</Link>
        <span>/</span>
        <span>{projeto.nome}</span>
      </nav>

      <header className="detalhe-projeto__cabecalho">
        <h1>{projeto.nome}</h1>
        <p className="detalhe-projeto__descricao">{projeto.descricao}</p>
      </header>

      <div className="detalhe-projeto__estatisticas">
        <BarraProgresso progresso={projeto.obterProgresso()} rotulo="Progresso Geral" />
        <div className="detalhe-projeto__resumo">
          <div className="cartao-estatistica cartao-estatistica--total">
            <span className="cartao-estatistica__valor">{resumo.total}</span>
            <span className="cartao-estatistica__rotulo">Total</span>
          </div>
          <div className="cartao-estatistica cartao-estatistica--concluidas">
            <span className="cartao-estatistica__valor">{resumo.concluidas}</span>
            <span className="cartao-estatistica__rotulo">Concluídas</span>
          </div>
          <div className="cartao-estatistica cartao-estatistica--progresso">
            <span className="cartao-estatistica__valor">{resumo.emProgresso}</span>
            <span className="cartao-estatistica__rotulo">Em Progresso</span>
          </div>
          <div className="cartao-estatistica cartao-estatistica--pendentes">
            <span className="cartao-estatistica__valor">{resumo.pendentes}</span>
            <span className="cartao-estatistica__rotulo">Pendentes</span>
          </div>
        </div>
      </div>

      <ListaTarefas
        tarefas={projeto.tarefas}
        aoAdicionarTarefa={(dados) => adicionarTarefa(projeto.id, dados)}
        aoAtualizarTarefa={(tarefaId, dados) => atualizarTarefa(projeto.id, tarefaId, dados)}
        aoRemoverTarefa={(tarefaId) => removerTarefa(projeto.id, tarefaId)}
        aoAlternarConclusao={(tarefaId) => alternarConclusaoTarefa(projeto.id, tarefaId)}
      />
    </div>
  );
}
