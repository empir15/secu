// ============================================================
//  App.tsx — Point d'entrée avec navigation et gestion d'état
// ============================================================
import React, { useState, useCallback } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen  from './src/screens/LoginScreen';
import HomeScreen   from './src/screens/HomeScreen';

type AppState = 'splash' | 'login' | 'home';

export default function App() {
  const [screen, setScreen] = useState<AppState>('splash');

  const handleSplashFinish    = useCallback(() => setScreen('login'), []);
  const handleAuthenticated   = useCallback(() => setScreen('home'),  []);
  const handleLogout          = useCallback(() => setScreen('login'), []);

  if (screen === 'splash') {
    return (
      <SafeAreaProvider>
        <SplashScreen onFinish={handleSplashFinish} />
      </SafeAreaProvider>
    );
  }

  if (screen === 'login') {
    return (
      <SafeAreaProvider>
        <LoginScreen onAuthenticated={handleAuthenticated} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <HomeScreen onLogout={handleLogout} />
    </SafeAreaProvider>
  );
}