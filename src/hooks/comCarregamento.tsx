import { type ComponentType, useState, useCallback } from 'react';

// Padrão HOC — requisito do caso prático para React (equivalente aos decorators do Angular)
interface PropsCarregamento {
  carregando: boolean;
  definirCarregamento: (carregando: boolean) => void;
}

export function comCarregamento<P extends object>(
  ComponenteEnvolvido: ComponentType<P & PropsCarregamento>,
): ComponentType<P> {
  return function ComponenteComCarregamento(props: P) {
    const [carregando, definirCarregamento] = useState(false);

    const definirEstadoCarregamento = useCallback((estado: boolean) => {
      definirCarregamento(estado);
    }, []);

    return (
      <ComponenteEnvolvido
        {...props}
        carregando={carregando}
        definirCarregamento={definirEstadoCarregamento}
      />
    );
  };
}
