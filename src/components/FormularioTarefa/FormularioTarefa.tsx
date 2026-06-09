import { useState, type FormEvent } from 'react';
import { useValidacaoFormulario } from '../../hooks/useValidacaoFormulario';
import { comCarregamento } from '../../hooks/comCarregamento';
import { validarFormularioTarefa } from '../../validation/validators';
import { MensagemErro } from '../MensagemErro/MensagemErro';
import type { DadosFormularioTarefa, EstadoTarefa } from '../../types';
import './FormularioTarefa.scss';

interface PropsFormularioTarefa {
  dadosIniciais?: DadosFormularioTarefa;
  aoSubmeter: (dados: DadosFormularioTarefa) => Promise<void>;
  aoCancelar: () => void;
  textoBotao?: string;
}

interface PropsInternas extends PropsFormularioTarefa {
  carregando: boolean;
  definirCarregamento: (carregando: boolean) => void;
}

const formularioVazio: DadosFormularioTarefa = {
  titulo: '',
  descricao: '',
  dataConclusao: '',
  estado: 'pendente',
};

const OPCOES_ESTADO: { valor: EstadoTarefa; rotulo: string }[] = [
  { valor: 'pendente', rotulo: 'Pendente' },
  { valor: 'em_progresso', rotulo: 'Em Progresso' },
  { valor: 'concluida', rotulo: 'Concluída' },
];

function FormularioTarefaBase({
  dadosIniciais,
  aoSubmeter,
  aoCancelar,
  textoBotao = 'Adicionar Tarefa',
  carregando,
  definirCarregamento,
}: PropsInternas) {
  const [formulario, setFormulario] = useState<DadosFormularioTarefa>(dadosIniciais ?? formularioVazio);
  const { validar, obterErro, limparErros } = useValidacaoFormulario(validarFormularioTarefa);

  const handleSubmeter = async (e: FormEvent) => {
    e.preventDefault();
    if (!validar(formulario)) return;

    definirCarregamento(true);
    try {
      await aoSubmeter(formulario);
      if (!dadosIniciais) {
        setFormulario(formularioVazio);
        limparErros();
      }
    } finally {
      definirCarregamento(false);
    }
  };

  return (
    <form className="formulario-tarefa" onSubmit={handleSubmeter} noValidate>
      <h4 className="formulario-tarefa__titulo">
        {dadosIniciais ? 'Editar Tarefa' : 'Nova Tarefa'}
      </h4>

      <div className="grupo-campo">
        <label htmlFor="tarefa-titulo">Título</label>
        <input
          id="tarefa-titulo"
          type="text"
          value={formulario.titulo}
          onChange={(e) => setFormulario({ ...formulario, titulo: e.target.value })}
          placeholder="Título da tarefa"
          className={obterErro('titulo') ? 'campo--erro' : ''}
        />
        <MensagemErro mensagem={obterErro('titulo') ?? ''} />
      </div>

      <div className="grupo-campo">
        <label htmlFor="tarefa-descricao">Descrição</label>
        <textarea
          id="tarefa-descricao"
          value={formulario.descricao}
          onChange={(e) => setFormulario({ ...formulario, descricao: e.target.value })}
          placeholder="Descreva a tarefa..."
          rows={2}
          className={obterErro('descricao') ? 'campo--erro' : ''}
        />
        <MensagemErro mensagem={obterErro('descricao') ?? ''} />
      </div>

      <div className="formulario-tarefa__linha">
        <div className="grupo-campo">
          <label htmlFor="tarefa-data">Data de Conclusão</label>
          <input
            id="tarefa-data"
            type="date"
            value={formulario.dataConclusao}
            onChange={(e) => setFormulario({ ...formulario, dataConclusao: e.target.value })}
            className={obterErro('dataConclusao') ? 'campo--erro' : ''}
          />
          <MensagemErro mensagem={obterErro('dataConclusao') ?? ''} />
        </div>

        <div className="grupo-campo">
          <label htmlFor="tarefa-estado">Estado</label>
          <select
            id="tarefa-estado"
            value={formulario.estado}
            onChange={(e) =>
              setFormulario({ ...formulario, estado: e.target.value as EstadoTarefa })
            }
          >
            {OPCOES_ESTADO.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.rotulo}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="formulario-tarefa__acoes">
        <button type="button" className="botao botao--secundario" onClick={aoCancelar}>
          Cancelar
        </button>
        <button type="submit" className="botao botao--primario" disabled={carregando}>
          {carregando ? 'A guardar...' : textoBotao}
        </button>
      </div>
    </form>
  );
}

export const FormularioTarefa = comCarregamento<PropsFormularioTarefa>(FormularioTarefaBase);
