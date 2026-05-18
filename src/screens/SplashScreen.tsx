// ============================================================
//  SplashScreen — Écran de démarrage animé premium
// ============================================================
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { Colors, Typography, Timing } from '../utils/theme';

const { width, height } = Dimensions.get('window');

interface Props {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: Props) {
  const logoScale   = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textY       = useRef(new Animated.Value(20)).current;
  const ring1Scale  = useRef(new Animated.Value(0)).current;
  const ring2Scale  = useRef(new Animated.Value(0)).current;
  const ring1Opacity = useRef(new Animated.Value(0.6)).current;
  const ring2Opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Animation d'entrée
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: Timing.normal,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: Timing.normal,
          useNativeDriver: true,
        }),
        Animated.timing(textY, {
          toValue: 0,
          duration: Timing.normal,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Anneaux pulsants
    const pulseRings = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(ring1Scale, { toValue: 1.5, duration: 1000, useNativeDriver: true }),
            Animated.timing(ring1Opacity, { toValue: 0, duration: 1000, useNativeDriver: true }),
          ]),
          Animated.parallel([
            Animated.timing(ring1Scale, { toValue: 0, duration: 0, useNativeDriver: true }),
            Animated.timing(ring1Opacity, { toValue: 0.6, duration: 0, useNativeDriver: true }),
          ]),
        ]),
      ).start();

      setTimeout(() => {
        Animated.loop(
          Animated.sequence([
            Animated.parallel([
              Animated.timing(ring2Scale, { toValue: 1.8, duration: 1200, useNativeDriver: true }),
              Animated.timing(ring2Opacity, { toValue: 0, duration: 1200, useNativeDriver: true }),
            ]),
            Animated.parallel([
              Animated.timing(ring2Scale, { toValue: 0, duration: 0, useNativeDriver: true }),
              Animated.timing(ring2Opacity, { toValue: 0.3, duration: 0, useNativeDriver: true }),
            ]),
          ]),
        ).start();
      }, 400);
    };

    pulseRings();

    // Navigation auto
    const timer = setTimeout(onFinish, Timing.splash + 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Fond avec dégradé radial simulé */}
      <View style={styles.bgGlow} />

      {/* Anneaux pulsants */}
      <Animated.View
        style={[
          styles.ring,
          { transform: [{ scale: ring1Scale }], opacity: ring1Opacity },
        ]}
      />
      <Animated.View
        style={[
          styles.ring,
          styles.ring2,
          { transform: [{ scale: ring2Scale }], opacity: ring2Opacity },
        ]}
      />

      {/* Logo */}
      <Animated.View
        style={[
          styles.logoContainer,
          { transform: [{ scale: logoScale }], opacity: logoOpacity },
        ]}>
        <View style={styles.logoInner}>
          <Text style={styles.logoIcon}>🔐</Text>
        </View>
      </Animated.View>

      {/* Texte */}
      <Animated.View
        style={[
          styles.textContainer,
          { opacity: textOpacity, transform: [{ translateY: textY }] },
        ]}>
        <Text style={styles.appName}>EmpireBook</Text>
        <Text style={styles.tagline}>Sécurisé par biométrie</Text>
      </Animated.View>

      {/* Version */}
      <Animated.Text style={[styles.version, { opacity: textOpacity }]}>
        v1.0.0
      </Animated.Text>
    </View>
  );
}

const LOGO_SIZE = 100;
const RING_SIZE = LOGO_SIZE + 40;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgGlow: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    backgroundColor: Colors.primaryGlow,
    top: height * 0.25,
    alignSelf: 'center',
  },
  ring: {
    position: 'absolute',
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  ring2: {
    borderColor: Colors.secondary,
  },
  logoContainer: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    borderRadius: LOGO_SIZE / 2,
    backgroundColor: Colors.primaryGlow,
    borderWidth: 1.5,
    borderColor: Colors.borderFocus,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  logoInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: {
    fontSize: 44,
  },
  textContainer: {
    alignItems: 'center',
    gap: 8,
  },
  appName: {
    fontSize: Typography.xxxl,
    fontWeight: Typography.extraBold,
    color: Colors.textPrimary,
    letterSpacing: 1.5,
  },
  tagline: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  version: {
    position: 'absolute',
    bottom: 40,
    fontSize: Typography.xs,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
});
