// ============================================================
//  BiometricService — Service biométrique Android orienté visage
// ============================================================
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics';

export type BiometricType = 'FaceID' | 'Biometrics' | 'None';

export interface BiometricCheckResult {
  available: boolean;
  biometryType: BiometricType;
  error?: string;
}

export interface BiometricAuthResult {
  success: boolean;
  error?: string;
  cancelled?: boolean;
}

const rnBiometrics = new ReactNativeBiometrics({
  allowDeviceCredentials: false,
});

export const BiometricService = {
  /**
   * Vérifie si la biométrie est disponible sur l'appareil
   */
  async checkAvailability(): Promise<BiometricCheckResult> {
    try {
      const { available, biometryType, error } =
        await rnBiometrics.isSensorAvailable();

      if (!available) {
        return {
          available: false,
          biometryType: 'None',
          error: error ?? 'Biométrie non disponible',
        };
      }

      let type: BiometricType = 'None';
      if (biometryType === BiometryTypes.FaceID) {type = 'FaceID';}
      else if (biometryType === BiometryTypes.Biometrics) {type = 'Biometrics';}

      return { available: true, biometryType: type };
    } catch (err: any) {
      return {
        available: false,
        biometryType: 'None',
        error: err?.message ?? 'Erreur de détection biométrique',
      };
    }
  },

  /**
   * Déclenche l'authentification biométrique
   */
  async authenticate(
    promptMessage = 'Authentification biométrique',
  ): Promise<BiometricAuthResult> {
    try {
      const { success, error } = await rnBiometrics.simplePrompt({
        promptMessage,
        cancelButtonText: 'Annuler',
      });

      if (success) {
        return { success: true };
      }

      const cancelled = error === 'User cancellation';
      return { success: false, cancelled, error: error ?? 'Échec de l\'authentification' };
    } catch (err: any) {
      const msg: string = err?.message ?? '';
      const cancelled = msg.toLowerCase().includes('cancel');
      return { success: false, cancelled, error: msg || 'Erreur biométrique' };
    }
  },

  /**
   * Retourne le label lisible du type biométrique
   */
  getLabel(type: BiometricType): string {
    switch (type) {
      case 'FaceID':     return 'Face ID';
      case 'Biometrics': return 'Reconnaissance faciale Android';
      default:           return 'Reconnaissance faciale';
    }
  },

  /**
   * Retourne le nom de l'icône selon le type
   */
  getIconName(type: BiometricType): string {
    switch (type) {
      case 'FaceID':  return 'face-recognition';
      default:        return 'face-recognition';
    }
  },
};
