import { useContext } from 'react';
import { ContextoProjeto } from '../context/ContextoProjeto';

export function useProjetos() {
  const contexto = useContext(ContextoProjeto);
  if (!contexto) {
    throw new Error('useProjetos deve ser usado dentro de um ProvedorProjeto');
  }
  return contexto;
}
