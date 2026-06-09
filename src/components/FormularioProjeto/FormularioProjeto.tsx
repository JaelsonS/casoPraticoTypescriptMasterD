import { useState, type FormEvent } from 'react';
import { useValidacaoFormulario } from '../../hooks/useValidacaoFormulario';
import { comCarregamento } from '../../hooks/comCarregamento';
import { validarFormularioProjeto } from '../../validation/validators';
import { MensagemErro } from '../MensagemErro/MensagemErro';
import type { DadosFormularioProjeto } from '../../types';
import './FormularioProjeto.scss';

interface PropsFormularioProjeto {
  dadosIniciais?: DadosFormularioProjeto;
  aoSubmeter: (dados: DadosFormularioProjeto) => Promise<void>;
  aoCancelar: () => void;
  textoBotao?: string;
}

interface PropsInternas extends PropsFormularioProjeto {
  carregando: boolean;
  definirCarregamento: (carregando: boolean) => void;
}

const formularioVazio: DadosFormularioProjeto = { nome: '', descricao: '' };

function FormularioProjetoBase({
  dadosIniciais,
  aoSubmeter,
  aoCancelar,
  textoBotao = 'Criar Projeto',
  carregando,
  definirCarregamento,
}: PropsInternas) {
  const [formulario, setFormulario] = useState<DadosFormularioProjeto>(dadosIniciais ?? formularioVazio);
  const { validar, obterErro, limparErros } = useValidacaoFormulario(validarFormularioProjeto);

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
    <form className="formulario-projeto" onSubmit={handleSubmeter} noValidate>
      <h3 className="formulario-projeto__titulo">
        {dadosIniciais ? 'Editar Projeto' : 'Novo Projeto'}
      </h3>

      <div className="grupo-campo">
        <label htmlFor="projeto-nome">Nome</label>
        <input
          id="projeto-nome"
          type="text"
          value={formulario.nome}
          onChange={(e) => setFormulario({ ...formulario, nome: e.target.value })}
          placeholder="Nome do projeto"
          className={obterErro('nome') ? 'campo--erro' : ''}
        />
        <MensagemErro mensagem={obterErro('nome') ?? ''} />
      </div>

      <div className="grupo-campo">
        <label htmlFor="projeto-descricao">Descrição</label>
        <textarea
          id="projeto-descricao"
          value={formulario.descricao}
          onChange={(e) => setFormulario({ ...formulario, descricao: e.target.value })}
          placeholder="Descreva o projeto..."
          rows={3}
          className={obterErro('descricao') ? 'campo--erro' : ''}
        />
        <MensagemErro mensagem={obterErro('descricao') ?? ''} />
      </div>

      <div className="formulario-projeto__acoes">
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

// HOC exigido no enunciado (alternativa aos decorators do Angular)
export const FormularioProjeto = comCarregamento<PropsFormularioProjeto>(FormularioProjetoBase);
