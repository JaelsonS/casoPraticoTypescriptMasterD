import { renderHook, act } from '@testing-library/react';
import { useValidacaoFormulario } from './useValidacaoFormulario';
import { validarFormularioProjeto } from '../validation/validators';

describe('useValidacaoFormulario', () => {
  it('deve validar dados e retornar erros', () => {
    const { result } = renderHook(() => useValidacaoFormulario(validarFormularioProjeto));

    act(() => {
      const valido = result.current.validar({ nome: '', descricao: '' });
      expect(valido).toBe(false);
    });

    expect(result.current.obterErro('nome')).toBeDefined();
  });
});
