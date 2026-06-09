import { useState } from 'react';
import type { Tarefa } from '../../models';
import type { DadosFormularioTarefa } from '../../types';
import { ItemTarefa } from '../ItemTarefa/ItemTarefa';
import { FormularioTarefa } from '../FormularioTarefa/FormularioTarefa';
import './ListaTarefas.scss';

interface PropsListaTarefas {
  tarefas: readonly Tarefa[];
  aoAdicionarTarefa: (dados: DadosFormularioTarefa) => Promise<void>;
  aoAtualizarTarefa: (tarefaId: string, dados: DadosFormularioTarefa) => Promise<void>;
  aoRemoverTarefa: (tarefaId: string) => Promise<void>;
  aoAlternarConclusao: (tarefaId: string) => Promise<void>;
}

export function ListaTarefas({
  tarefas,
  aoAdicionarTarefa,
  aoAtualizarTarefa,
  aoRemoverTarefa,
  aoAlternarConclusao,
}: PropsListaTarefas) {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [tarefaEmEdicao, setTarefaEmEdicao] = useState<Tarefa | null>(null);

  const handleEditar = (tarefa: Tarefa) => {
    setTarefaEmEdicao(tarefa);
    setMostrarFormulario(false);
  };

  const handleExcluir = async (tarefaId: string) => {
    if (window.confirm('Tem a certeza que deseja remover esta tarefa?')) {
      await aoRemoverTarefa(tarefaId);
    }
  };

  const handleSubmeterFormulario = async (dados: DadosFormularioTarefa) => {
    if (tarefaEmEdicao) {
      await aoAtualizarTarefa(tarefaEmEdicao.id, dados);
      setTarefaEmEdicao(null);
    } else {
      await aoAdicionarTarefa(dados);
      setMostrarFormulario(false);
    }
  };

  return (
    <div className="lista-tarefas">
      <div className="lista-tarefas__cabecalho">
        <h3>Tarefas ({tarefas.length})</h3>
        {!mostrarFormulario && !tarefaEmEdicao && (
          <button
            className="botao botao--primario botao--pequeno"
            onClick={() => setMostrarFormulario(true)}
          >
            + Nova Tarefa
          </button>
        )}
      </div>

      {(mostrarFormulario || tarefaEmEdicao) && (
        <FormularioTarefa
          dadosIniciais={
            tarefaEmEdicao
              ? {
                  titulo: tarefaEmEdicao.titulo,
                  descricao: tarefaEmEdicao.descricao,
                  dataConclusao: tarefaEmEdicao.dataConclusao,
                  estado: tarefaEmEdicao.estado,
                }
              : undefined
          }
          aoSubmeter={handleSubmeterFormulario}
          aoCancelar={() => {
            setMostrarFormulario(false);
            setTarefaEmEdicao(null);
          }}
          textoBotao={tarefaEmEdicao ? 'Guardar Alterações' : 'Adicionar Tarefa'}
        />
      )}

      {tarefas.length === 0 ? (
        <p className="lista-tarefas__vazio">Nenhuma tarefa adicionada ainda.</p>
      ) : (
        <ul className="lista-tarefas__itens">
          {tarefas.map((tarefa) => (
            <ItemTarefa
              key={tarefa.id}
              tarefa={tarefa}
              aoAlternarConclusao={aoAlternarConclusao}
              aoEditar={handleEditar}
              aoExcluir={handleExcluir}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
