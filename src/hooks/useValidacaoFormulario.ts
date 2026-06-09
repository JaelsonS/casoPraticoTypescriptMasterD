import { useState, useCallback } from 'react';
import type { ErroValidacao, ResultadoValidacao } from '../types';
import { obterErroCampo } from '../validation/validators';

export function useValidacaoFormulario<T>(funcaoValidar: (dados: T) => ResultadoValidacao) {
  const [erros, setErros] = useState<ErroValidacao[]>([]);

  const validar = useCallback(
    (dados: T): boolean => {
      const resultado = funcaoValidar(dados);
      setErros(resultado.erros);
      return resultado.valido;
    },
    [funcaoValidar],
  );

  const limparErros = useCallback(() => setErros([]), []);

  const obterErro = useCallback(
    (campo: string) => obterErroCampo(erros, campo),
    [erros],
  );

  return { erros, validar, limparErros, obterErro };
}
