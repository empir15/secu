// ============================================================
//  HomeScreen — Écran d'accueil post-authentification
// ============================================================
import React, { useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
  StatusBar,
  Dimensions,
  Alert,
} from 'react-native';
import { AuthStorage } from '../storage/AuthStorage';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '../utils/theme';

const { width } = Dimensions.get('window');

interface Props {
  onLogout: () => void;
}

interface StatCardProps {
  icon: string;
  label: string;
  value: string;
  color: string;
  delay: number;
}

function StatCard({ icon, label, value, color, delay }: StatCardProps) {
  const anim = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(anim,  { toValue: 1, duration: 500, delay, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, tension: 60, friction: 8, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.statCard, { opacity: anim, transform: [{ scale }] }]}>
      <View style={[styles.statIconBg, { backgroundColor: color + '22' }]}>
        <Text style={styles.statIcon}>{icon}</Text>
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Animated.View>
  );
}

interface QuickActionProps {
  icon: string;
  label: string;
  onPress: () => void;
  delay: number;
}

function QuickAction({ icon, label, onPress, delay }: QuickActionProps) {
  const anim  = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(anim,  { toValue: 1, duration: 500, delay, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, delay, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity: anim, transform: [{ scale }] }}>
      <TouchableOpacity style={styles.quickAction} onPress={onPress} activeOpacity={0.8}>
        <View style={styles.qaIconBg}>
          <Text style={styles.qaIcon}>{icon}</Text>
        </View>
        <Text style={styles.qaLabel}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function HomeScreen({ onLogout }: Props) {
  const headerOp = useRef(new Animated.Value(0)).current;
  const headerY  = useRef(new Animated.Value(-30)).current;
  const cardOp   = useRef(new Animated.Value(0)).current;
  const cardY    = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerOp, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(headerY,  { toValue: 0, duration: 600, useNativeDriver: true }),
      Animated.timing(cardOp,   { toValue: 1, duration: 600, delay: 200, useNativeDriver: true }),
      Animated.timing(cardY,    { toValue: 0, duration: 600, delay: 200, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleLogout = useCallback(async () => {
    Alert.alert(
      'Déconnexion',
      'Voulez-vous vraiment vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: async () => {
            await AuthStorage.clearSession();
            onLogout();
          },
        },
      ],
    );
  }, [onLogout]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Fond décoratif */}
      <View style={styles.bgGlow} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>

        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            { opacity: headerOp, transform: [{ translateY: headerY }] },
          ]}>
          <View>
            <Text style={styles.greeting}>Bienvenue 👋</Text>
            <Text style={styles.userName}>Utilisateur sécurisé</Text>
          </View>
          <TouchableOpacity style={styles.avatarBtn} onPress={handleLogout}>
            <Text style={styles.avatarText}>👤</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Badge authentifié */}
        <Animated.View
          style={[
            styles.authBadge,
            { opacity: headerOp, transform: [{ translateY: headerY }] },
          ]}>
          <Text style={styles.authBadgeIcon}>✅</Text>
          <Text style={styles.authBadgeText}>
            Authentifié par biométrie · Session active
          </Text>
        </Animated.View>

        {/* Carte principale solde */}
        <Animated.View
          style={[
            styles.mainCard,
            { opacity: cardOp, transform: [{ translateY: cardY }] },
          ]}>
          <View style={styles.mainCardHeader}>
            <Text style={styles.mainCardLabel}>Solde total</Text>
            <View style={styles.mainCardBadge}>
              <Text style={styles.mainCardBadgeText}>🔒 Sécurisé</Text>
            </View>
          </View>
          <Text style={styles.mainCardAmount}>24 850,00 €</Text>
          <Text style={styles.mainCardSub}>+2.4% ce mois</Text>

          {/* Barre de progression décorative */}
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '68%' }]} />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabel}>Objectif mensuel</Text>
            <Text style={styles.progressPct}>68%</Text>
          </View>
        </Animated.View>

        {/* Stats */}
        <Text style={styles.sectionTitle}>Aperçu</Text>
        <View style={styles.statsRow}>
          <StatCard icon="💹" label="Revenus"    value="8 200 €"  color={Colors.success}  delay={300} />
          <StatCard icon="📉" label="Dépenses"   value="3 350 €"  color={Colors.error}    delay={400} />
          <StatCard icon="🏦" label="Épargne"    value="4 850 €"  color={Colors.primary}  delay={500} />
        </View>

        {/* Actions rapides */}
        <Text style={styles.sectionTitle}>Actions rapides</Text>
        <View style={styles.quickActionsGrid}>
          <QuickAction icon="💸" label="Virement"  onPress={() => {}} delay={300} />
          <QuickAction icon="📊" label="Relevé"    onPress={() => {}} delay={350} />
          <QuickAction icon="💳" label="Carte"     onPress={() => {}} delay={400} />
          <QuickAction icon="⚙️" label="Paramètres" onPress={() => {}} delay={450} />
        </View>

        {/* Transactions récentes */}
        <Text style={styles.sectionTitle}>Transactions récentes</Text>
        {TRANSACTIONS.map((tx, i) => (
          <View key={tx.id} style={styles.txCard}>
            <View style={[styles.txIconBg, { backgroundColor: tx.color + '22' }]}>
              <Text style={styles.txIcon}>{tx.icon}</Text>
            </View>
            <View style={styles.txInfo}>
              <Text style={styles.txName}>{tx.name}</Text>
              <Text style={styles.txDate}>{tx.date}</Text>
            </View>
            <Text style={[styles.txAmount, { color: tx.income ? Colors.success : Colors.error }]}>
              {tx.income ? '+' : '-'}{tx.amount} €
            </Text>
          </View>
        ))}

        {/* Bouton déconnexion */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
          <Text style={styles.logoutIcon}>🚪</Text>
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const TRANSACTIONS = [
  { id: '1', icon: '🛒', name: 'Supermarché',   date: 'Aujourd\'hui, 09:14', amount: '67,50',  income: false, color: Colors.error   },
  { id: '2', icon: '💰', name: 'Salaire',        date: 'Hier, 08:00',         amount: '3 200',  income: true,  color: Colors.success },
  { id: '3', icon: '🏠', name: 'Loyer',          date: '01/05, 00:01',        amount: '850',    income: false, color: Colors.warning },
  { id: '4', icon: '📱', name: 'Abonnement',     date: '30/04, 14:22',        amount: '9,99',   income: false, color: Colors.primary },
  { id: '5', icon: '🎁', name: 'Remboursement',  date: '29/04, 17:05',        amount: '120',    income: true,  color: Colors.success },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  bgGlow: {
    position: 'absolute',
    width: width,
    height: 300,
    backgroundColor: Colors.primaryGlow,
    borderBottomLeftRadius: 200,
    borderBottomRightRadius: 200,
    opacity: 0.3,
    top: 0,
  },
  scroll: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 56,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  greeting: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  userName: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  avatarBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 22 },
  authBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.successBg,
    borderRadius: BorderRadius.full,
    paddingVertical: 6,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
    marginBottom: Spacing.lg,
  },
  authBadgeIcon: { fontSize: 12 },
  authBadgeText: {
    fontSize: Typography.xs,
    color: Colors.success,
    fontWeight: Typography.semiBold,
  },
  mainCard: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    ...Shadow.primary,
  },
  mainCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  mainCardLabel: {
    fontSize: Typography.sm,
    color: 'rgba(255,255,255,0.7)',
  },
  mainCardBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: BorderRadius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  mainCardBadgeText: {
    fontSize: Typography.xs,
    color: '#fff',
    fontWeight: Typography.semiBold,
  },
  mainCardAmount: {
    fontSize: Typography.xxxl,
    fontWeight: Typography.extraBold,
    color: '#fff',
    marginBottom: 4,
  },
  mainCardSub: {
    fontSize: Typography.sm,
    color: 'rgba(255,255,255,0.75)',
    marginBottom: Spacing.md,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: BorderRadius.full,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: { fontSize: Typography.xs, color: 'rgba(255,255,255,0.6)' },
  progressPct:   { fontSize: Typography.xs, color: '#fff', fontWeight: Typography.bold },
  sectionTitle: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statIcon:  { fontSize: 20 },
  statValue: { fontSize: Typography.base, fontWeight: Typography.bold, color: Colors.textPrimary },
  statLabel: { fontSize: Typography.xs, color: Colors.textSecondary, marginTop: 2 },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  quickAction: {
    width: (width - Spacing.lg * 2 - Spacing.sm * 3) / 4,
    alignItems: 'center',
    gap: 6,
  },
  qaIconBg: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qaIcon:  { fontSize: 24 },
  qaLabel: { fontSize: Typography.xs, color: Colors.textSecondary, textAlign: 'center' },
  txCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  txIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  txIcon: { fontSize: 20 },
  txInfo: { flex: 1 },
  txName: { fontSize: Typography.sm, fontWeight: Typography.semiBold, color: Colors.textPrimary },
  txDate: { fontSize: Typography.xs, color: Colors.textMuted, marginTop: 2 },
  txAmount: { fontSize: Typography.base, fontWeight: Typography.bold },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: Spacing.lg,
    paddingVertical: 14,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.errorBg,
    borderWidth: 1,
    borderColor: Colors.error + '40',
  },
  logoutIcon: { fontSize: 18 },
  logoutText: {
    fontSize: Typography.base,
    fontWeight: Typography.semiBold,
    color: Colors.error,
  },
});
