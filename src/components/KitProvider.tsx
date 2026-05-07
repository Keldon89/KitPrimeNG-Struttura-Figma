import { PrimeReactProvider } from 'primereact/api';
import { ReactNode } from 'react';

interface KitProviderProps {
  children: ReactNode;
}

/**
 * KitProvider - Wrapper for PrimeReact configuration
 * Provides default configuration for all PrimeReact components
 */
export function KitProvider({ children }: KitProviderProps) {
  return (
    <PrimeReactProvider>
      {children}
    </PrimeReactProvider>
  );
}
