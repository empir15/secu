// ============================================================
//  useBiometric — Hook personnalisé biométrie
// ============================================================
import { useState, useEffect, useCallback } from 'react';
import {
  BiometricService,
  BiometricType,
  BiometricAuthResult,
} from '../services/BiometricService';

interface UseBiometricState {
  available: boolean;
  biometryType: BiometricType;
  loading: boolean;
  authenticating: boolean;
  error: string | null;
}

interface UseBiometricReturn extends UseBiometricState {
  authenticate: (message?: string) => Promise<BiometricAuthResult>;
  refresh: () => Promise<void>;
  clearError: () => void;
  label: string;
}

export function useBiometric(): UseBiometricReturn {
  const [state, setState] = useState<UseBiometricState>({
    available: false,
    biometryType: 'None',
    loading: true,
    authenticating: false,
    error: null,
  });

  const checkAvailability = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    const result = await BiometricService.checkAvailability();
    setState(prev => ({
      ...prev,
      available: result.available,
      biometryType: result.biometryType,
      loading: false,
      error: result.error ?? null,
    }));
  }, []);

  useEffect(() => {
    checkAvailability();
  }, [checkAvailability]);

  const authenticate = useCallback(
    async (message?: string): Promise<BiometricAuthResult> => {
      setState(prev => ({ ...prev, authenticating: true, error: null }));
      const result = await BiometricService.authenticate(
        message ?? `Connexion à EmpireBook`,
      );
      setState(prev => ({
        ...prev,
        authenticating: false,
        error: result.success ? null : (result.error ?? null),
      }));
      return result;
    },
    [],
  );

  return {
    ...state,
    authenticate,
    refresh: checkAvailability,
    clearError: () => setState(prev => ({ ...prev, error: null })),
    label: BiometricService.getLabel(state.biometryType),
  };
}
