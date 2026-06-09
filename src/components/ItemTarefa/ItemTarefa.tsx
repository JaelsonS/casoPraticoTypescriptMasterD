import type { Tarefa } from '../../models';
import type { EstadoTarefa } from '../../types';
import './ItemTarefa.scss';

interface PropsItemTarefa {
  tarefa: Tarefa;
  aoAlternarConclusao: (tarefaId: string) => void;
  aoEditar: (tarefa: Tarefa) => void;
  aoExcluir: (tarefaId: string) => void;
}

const ROTULOS_ESTADO: Record<EstadoTarefa, string> = {
  pendente: 'Pendente',
  em_progresso: 'Em Progresso',
  concluida: 'Concluída',
};

export function ItemTarefa({ tarefa, aoAlternarConclusao, aoEditar, aoExcluir }: PropsItemTarefa) {
  const concluida = tarefa.estaConcluida();
  const atrasada = tarefa.estaAtrasada();

  return (
    <li
      className={`item-tarefa item-tarefa--${tarefa.estado} ${atrasada ? 'item-tarefa--atrasada' : ''}`}
      data-testid={`item-tarefa-${tarefa.id}`}
    >
      <div className="item-tarefa__caixa">
        <input
          type="checkbox"
          checked={concluida}
          onChange={() => aoAlternarConclusao(tarefa.id)}
          aria-label={`Marcar "${tarefa.titulo}" como ${concluida ? 'pendente' : 'concluída'}`}
        />
      </div>

      <div className="item-tarefa__conteudo">
        <h4 className={`item-tarefa__titulo ${concluida ? 'item-tarefa__titulo--concluida' : ''}`}>
          {tarefa.titulo}
        </h4>
        <p className="item-tarefa__descricao">{tarefa.descricao}</p>
        <div className="item-tarefa__meta">
          <span className={`item-tarefa__estado item-tarefa__estado--${tarefa.estado}`}>
            {ROTULOS_ESTADO[tarefa.estado]}
          </span>
          <span className={`item-tarefa__data ${atrasada ? 'item-tarefa__data--atrasada' : ''}`}>
            {new Date(tarefa.dataConclusao).toLocaleDateString('pt-PT')}
            {atrasada && ' (atrasada)'}
          </span>
        </div>
      </div>

      <div className="item-tarefa__acoes">
        <button
          type="button"
          className="botao botao--texto"
          onClick={() => aoEditar(tarefa)}
        >
          Editar
        </button>
        <button
          type="button"
          className="botao botao--texto botao--perigo"
          onClick={() => aoExcluir(tarefa.id)}
        >
          Apagar
        </button>
      </div>
    </li>
  );
}
