// ============================================================
//  AuthStorage — Persistance de session avec AsyncStorage
// ============================================================
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  IS_AUTHENTICATED: '@empirebook:is_authenticated',
  BIOMETRIC_ENABLED: '@empirebook:biometric_enabled',
  LAST_LOGIN: '@empirebook:last_login',
  USER_DATA: '@empirebook:user_data',
};

export const AuthStorage = {
  // ------- Session -------
  async setAuthenticated(value: boolean): Promise<void> {
    await AsyncStorage.setItem(KEYS.IS_AUTHENTICATED, JSON.stringify(value));
    if (value) {
      await AsyncStorage.setItem(KEYS.LAST_LOGIN, new Date().toISOString());
    }
  },

  async isAuthenticated(): Promise<boolean> {
    const val = await AsyncStorage.getItem(KEYS.IS_AUTHENTICATED);
    return val === 'true';
  },

  // ------- Biométrie -------
  async setBiometricEnabled(value: boolean): Promise<void> {
    await AsyncStorage.setItem(KEYS.BIOMETRIC_ENABLED, JSON.stringify(value));
  },

  async isBiometricEnabled(): Promise<boolean> {
    const val = await AsyncStorage.getItem(KEYS.BIOMETRIC_ENABLED);
    return val === 'true';
  },

  // ------- User -------
  async setUser(user: object): Promise<void> {
    await AsyncStorage.setItem(KEYS.USER_DATA, JSON.stringify(user));
  },

  async getUser<T = object>(): Promise<T | null> {
    const val = await AsyncStorage.getItem(KEYS.USER_DATA);
    return val ? JSON.parse(val) : null;
  },

  // ------- Clear -------
  async clearSession(): Promise<void> {
    await AsyncStorage.multiRemove([
      KEYS.IS_AUTHENTICATED,
      KEYS.LAST_LOGIN,
      KEYS.USER_DATA,
    ]);
  },

  async clearAll(): Promise<void> {
    await AsyncStorage.multiRemove(Object.values(KEYS));
  },
};
