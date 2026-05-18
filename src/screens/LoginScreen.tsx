// ============================================================
//  LoginScreen — Écran de connexion biométrique premium
// ============================================================
import React, { useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useBiometric } from '../hooks/useBiometric';
import { AuthStorage } from '../storage/AuthStorage';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '../utils/theme';

const { width, height } = Dimensions.get('window');

interface Props {
  onAuthenticated: () => void;
}

export default function LoginScreen({ onAuthenticated }: Props) {
  const { available, biometryType, loading, authenticating, error, authenticate, label } =
    useBiometric();

  // Animations
  const headerY    = useRef(new Animated.Value(-50)).current;
  const headerOp   = useRef(new Animated.Value(0)).current;
  const cardScale  = useRef(new Animated.Value(0.9)).current;
  const cardOp     = useRef(new Animated.Value(0)).current;
  const btnScale   = useRef(new Animated.Value(1)).current;
  const errorShake = useRef(new Animated.Value(0)).current;
  const iconPulse  = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerY, { toValue: 0, duration: 600, useNativeDriver: true }),
      Animated.timing(headerOp, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(cardScale, { toValue: 1, tension: 50, friction: 8, useNativeDriver: true }),
      Animated.timing(cardOp,   { toValue: 1, duration: 500, delay: 200, useNativeDriver: true }),
    ]).start();

    // Pulse sur l'icône biométrie
    Animated.loop(
      Animated.sequence([
        Animated.timing(iconPulse, { toValue: 1.08, duration: 900, useNativeDriver: true }),
        Animated.timing(iconPulse, { toValue: 1,    duration: 900, useNativeDriver: true }),
      ]),
    ).start();
  }, []);

  // Secouer en cas d'erreur
  useEffect(() => {
    if (error) {
      Animated.sequence([
        Animated.timing(errorShake, { toValue: 10,  duration: 60, useNativeDriver: true }),
        Animated.timing(errorShake, { toValue: -10, duration: 60, useNativeDriver: true }),
        Animated.timing(errorShake, { toValue: 6,   duration: 60, useNativeDriver: true }),
        Animated.timing(errorShake, { toValue: 0,   duration: 60, useNativeDriver: true }),
      ]).start();
    }
  }, [error]);

  const handleBiometricAuth = useCallback(async () => {
    // Animation press
    Animated.sequence([
      Animated.timing(btnScale, { toValue: 0.94, duration: 100, useNativeDriver: true }),
      Animated.timing(btnScale, { toValue: 1,    duration: 200, useNativeDriver: true }),
    ]).start();

    const result = await authenticate(getPromptMessage());

    if (result.success) {
      await AuthStorage.setAuthenticated(true);
      onAuthenticated();
    } else if (!result.cancelled) {
      Alert.alert(
        'Authentification échouée',
        result.error ?? 'Impossible de vérifier votre identité. Réessayez.',
        [{ text: 'OK', style: 'default' }],
      );
    }
  }, [authenticate, onAuthenticated, biometryType]);

  const getBiometricIcon = () => {
    return '🫥';
  };

  const getBiometricColor = () => {
    return Colors.secondary;
  };

  const getPromptMessage = () => {
    return biometryType === 'Biometrics'
      ? 'Connexion avec reconnaissance faciale Android'
      : 'Connexion à EmpireBook';
  };

  const getActionLabel = () => {
    if (biometryType === 'FaceID') {return 'Utiliser Face ID';}
    return 'Utiliser le visage';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Fond décoratif */}
      <View style={[styles.glow, { backgroundColor: Colors.primaryGlow }]} />
      <View style={[styles.glow2, { backgroundColor: Colors.secondaryGlow }]} />

      {/* Header */}
      <Animated.View
        style={[styles.header, { opacity: headerOp, transform: [{ translateY: headerY }] }]}>
        <Text style={styles.appBadge}>EMPIREBOOK</Text>
        <Text style={styles.headerTitle}>Bon retour</Text>
        <Text style={styles.headerSub}>Authentifiez-vous pour continuer</Text>
      </Animated.View>

      {/* Carte principale */}
      <Animated.View
        style={[
          styles.card,
          { transform: [{ scale: cardScale }, { translateX: errorShake }], opacity: cardOp },
        ]}>

        {/* Icône biométrie */}
        <Animated.View
          style={[
            styles.iconWrapper,
            {
              borderColor: getBiometricColor(),
              backgroundColor: Colors.secondaryGlow,
              transform: [{ scale: iconPulse }],
            },
          ]}>
          {loading || authenticating ? (
            <ActivityIndicator size="large" color={getBiometricColor()} />
          ) : (
            <Text style={styles.iconText}>{getBiometricIcon()}</Text>
          )}
        </Animated.View>

        {/* Type biométrique */}
        {!loading && (
          <View style={styles.badgeRow}>
            <View
              style={[
                styles.badge,
                { backgroundColor: Colors.secondaryBg },
              ]}>
              <Text style={[styles.badgeText, { color: getBiometricColor() }]}>
                {available ? label : 'Biométrie indisponible'}
              </Text>
            </View>
          </View>
        )}

        {/* Titre */}
        <Text style={styles.cardTitle}>
          {loading
            ? 'Détection...'
            : authenticating
            ? 'Vérification...'
            : available
            ? `Se connecter avec ${label}`
            : 'Biométrie non disponible'}
        </Text>

        <Text style={styles.cardSub}>
          {available
            ? 'Regardez votre appareil pour vous authentifier'
            : 'Votre appareil ne prend pas en charge la reconnaissance faciale Android ou elle n\'est pas configurée'}
        </Text>

        {/* Bouton principal */}
        {available && (
          <Animated.View style={{ transform: [{ scale: btnScale }] }}>
            <TouchableOpacity
              style={[
                styles.authButton,
                { backgroundColor: getBiometricColor() },
                authenticating && styles.authButtonDisabled,
              ]}
              onPress={handleBiometricAuth}
              disabled={authenticating || loading}
              activeOpacity={0.85}>
              {authenticating ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <>
                  <Text style={styles.authButtonIcon}>
                    🫥
                  </Text>
                  <Text style={styles.authButtonText}>
                    {getActionLabel()}
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* Message d'erreur */}
        {error && !authenticating && (
          <View style={styles.errorBox}>
            <Text style={styles.errorIcon}>⚠️</Text>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
      </Animated.View>

      {/* Footer sécurité */}
      <View style={styles.footer}>
        <Text style={styles.footerIcon}>🛡️</Text>
        <Text style={styles.footerText}>
          Connexion sécurisée · Données chiffrées
        </Text>
      </View>
    </View>
  );
}

const ICON_SIZE = 110;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  glow: {
    position: 'absolute',
    width: width * 0.9,
    height: width * 0.9,
    borderRadius: width * 0.45,
    top: -width * 0.3,
    alignSelf: 'center',
    opacity: 0.5,
  },
  glow2: {
    position: 'absolute',
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    bottom: -width * 0.2,
    right: -width * 0.1,
    opacity: 0.3,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  appBadge: {
    fontSize: Typography.xs,
    fontWeight: Typography.bold,
    color: Colors.primary,
    letterSpacing: 3,
    marginBottom: Spacing.sm,
  },
  headerTitle: {
    fontSize: Typography.xxxl,
    fontWeight: Typography.extraBold,
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  headerSub: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
  },
  card: {
    width: '100%',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.card,
  },
  iconWrapper: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: ICON_SIZE / 2,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  iconText: {
    fontSize: 50,
  },
  badgeRow: {
    marginBottom: Spacing.md,
  },
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
  },
  badgeText: {
    fontSize: Typography.xs,
    fontWeight: Typography.bold,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  cardTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  cardSub: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  authButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 16,
    paddingHorizontal: 36,
    borderRadius: BorderRadius.full,
    ...Shadow.primary,
  },
  authButtonDisabled: {
    opacity: 0.7,
  },
  authButtonIcon: {
    fontSize: 20,
  },
  authButtonText: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: '#fff',
    letterSpacing: 0.5,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: Spacing.md,
    backgroundColor: Colors.errorBg,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    width: '100%',
  },
  errorIcon: { fontSize: 16 },
  errorText: {
    flex: 1,
    fontSize: Typography.sm,
    color: Colors.error,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.xl,
  },
  footerIcon: { fontSize: 12 },
  footerText: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    letterSpacing: 0.5,
  },
});
