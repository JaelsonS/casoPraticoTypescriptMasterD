import type {
  DadosFormularioProjeto,
  DadosFormularioTarefa,
  ErroValidacao,
  ResultadoValidacao,
} from '../types';

function construirResultado(erros: ErroValidacao[]): ResultadoValidacao {
  return { valido: erros.length === 0, erros };
}

export function validarFormularioProjeto(dados: DadosFormularioProjeto): ResultadoValidacao {
  const erros: ErroValidacao[] = [];

  if (!dados.nome.trim()) {
    erros.push({ campo: 'nome', mensagem: 'O nome do projeto é obrigatório.' });
  } else if (dados.nome.trim().length < 3) {
    erros.push({ campo: 'nome', mensagem: 'O nome deve ter pelo menos 3 caracteres.' });
  } else if (dados.nome.trim().length > 100) {
    erros.push({ campo: 'nome', mensagem: 'O nome não pode exceder 100 caracteres.' });
  }

  if (!dados.descricao.trim()) {
    erros.push({ campo: 'descricao', mensagem: 'A descrição é obrigatória.' });
  } else if (dados.descricao.trim().length < 10) {
    erros.push({ campo: 'descricao', mensagem: 'A descrição deve ter pelo menos 10 caracteres.' });
  }

  return construirResultado(erros);
}

export function validarFormularioTarefa(dados: DadosFormularioTarefa): ResultadoValidacao {
  const erros: ErroValidacao[] = [];

  if (!dados.titulo.trim()) {
    erros.push({ campo: 'titulo', mensagem: 'O título da tarefa é obrigatório.' });
  } else if (dados.titulo.trim().length < 3) {
    erros.push({ campo: 'titulo', mensagem: 'O título deve ter pelo menos 3 caracteres.' });
  }

  if (!dados.descricao.trim()) {
    erros.push({ campo: 'descricao', mensagem: 'A descrição é obrigatória.' });
  }

  if (!dados.dataConclusao) {
    erros.push({ campo: 'dataConclusao', mensagem: 'A data de conclusão é obrigatória.' });
  } else {
    const data = new Date(dados.dataConclusao);
    if (isNaN(data.getTime())) {
      erros.push({ campo: 'dataConclusao', mensagem: 'Data inválida.' });
    }
  }

  const estadosValidos = ['pendente', 'em_progresso', 'concluida'];
  if (!estadosValidos.includes(dados.estado)) {
    erros.push({ campo: 'estado', mensagem: 'Estado inválido.' });
  }

  return construirResultado(erros);
}

export function obterErroCampo(erros: ErroValidacao[], campo: string): string | undefined {
  return erros.find((e) => e.campo === campo)?.mensagem;
}
