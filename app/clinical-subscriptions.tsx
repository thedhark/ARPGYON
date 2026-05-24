import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  ArrowLeft,
  CreditCard,
  CheckCircle2,
  Sparkles,
  Zap,
  Download,
  Calendar,
  AlertCircle,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

interface Invoice {
  id: string;
  invoiceNo: string;
  date: string;
  amount: string;
  status: 'paid' | 'pending';
}

const INVOICES: Invoice[] = [
  { id: '1', invoiceNo: 'INV-2026-089', date: '19 May 2026', amount: '₹499', status: 'paid' },
  { id: '2', invoiceNo: 'INV-2026-041', date: '19 Apr 2026', amount: '₹499', status: 'paid' },
  { id: '3', invoiceNo: 'INV-2026-012', date: '19 Mar 2026', amount: '₹499', status: 'paid' },
];

export default function ClinicalSubscriptionsScreen() {
  const { colors, isDark } = useTheme();
  const [activePlan, setActivePlan] = useState<'monthly' | 'yearly'>('monthly');
  const [isSubscribed, setIsSubscribed] = useState(true);

  const tap = (style: 'light' | 'medium' | 'heavy' = 'light') => {
    if (style === 'light') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (style === 'medium') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (style === 'heavy') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  };

  const handleSubscribe = () => {
    tap('heavy');
    Alert.alert(
      "Aarogya Plus Subscription",
      isSubscribed ? "Are you sure you want to cancel your Aarogya Plus Premium renewal?" : "Upgrade to Aarogya Plus Premium?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: isSubscribed ? "Yes, Cancel Plan" : "Yes, Upgrade",
          onPress: () => {
            tap('medium');
            setIsSubscribed(!isSubscribed);
          }
        }
      ]
    );
  };

  const BENEFITS = [
    "Unlimited video/audio telehealth consults",
    "20% off all diagnostics & home lab pickups",
    "Zero registration fee at empanelled SVIMS hospitals",
    "Priority AI Triage & 24/7 emergency response dispatch",
    "Free priority delivery of critical medications",
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#1e160e', '#0b0603'] : ['#fff9f2', '#ffffff']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => { tap(); router.back(); }}>
            <ArrowLeft size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Clinical Subscriptions</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Premium Badge & Status */}
        <View style={styles.premiumBadgeContainer}>
          <LinearGradient
            colors={isSubscribed ? ['#dfb76c', '#c59d53'] : ['#64748b', '#475569']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.membershipCard}
          >
            <View style={styles.membershipTop}>
              <View style={styles.membershipBadge}>
                <Sparkles size={14} color="#fff" />
                <Text style={styles.membershipBadgeText}>AAROGYA PLUS</Text>
              </View>
              <Text style={styles.membershipTier}>{isSubscribed ? 'PREMIUM ACCESS' : 'BASIC TIER'}</Text>
            </View>

            <View style={styles.membershipDetails}>
              <Text style={styles.memberIdLabel}>MEMBER ID</Text>
              <Text style={styles.memberIdText}>AS-9188-2739-1893</Text>
            </View>

            <View style={styles.membershipFooter}>
              <View>
                <Text style={styles.footerLabel}>STATUS</Text>
                <Text style={styles.footerVal}>{isSubscribed ? 'ACTIVE (AUTO-RENEW)' : 'EXPIRED'}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.footerLabel}>NEXT BILLING</Text>
                <Text style={styles.footerVal}>{isSubscribed ? '19 June 2026' : 'N/A'}</Text>
              </View>
            </View>
          </LinearGradient>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Tier Upgrade Option */}
        {!isSubscribed && (
          <View style={[styles.upgradeAlertCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AlertCircle size={20} color="#e74c3c" />
            <Text style={[styles.upgradeAlertText, { color: colors.text }]}>
              Upgrade to Premium today to unlock priority hospital queue spaces and unlimited specialist teleconsults.
            </Text>
          </View>
        )}

        {/* Plan Selection */}
        <Text style={[styles.sectionHeading, { color: colors.textMuted }]}>PLAN CONFIGURATION</Text>
        <View style={[styles.planSelectionContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <TouchableOpacity 
            style={[styles.planPill, activePlan === 'monthly' && styles.activePlanPill]} 
            onPress={() => { tap(); setActivePlan('monthly'); }}
          >
            <Text style={[styles.planText, activePlan === 'monthly' ? styles.activePlanText : { color: colors.textSecondary }]}>Monthly (₹499)</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.planPill, activePlan === 'yearly' && styles.activePlanPill]} 
            onPress={() => { tap(); setActivePlan('yearly'); }}
          >
            <View style={styles.yearlyLabelRow}>
              <Text style={[styles.planText, activePlan === 'yearly' ? styles.activePlanText : { color: colors.textSecondary }]}>Yearly (₹4,999)</Text>
              <View style={styles.saveTag}><Text style={styles.saveTagText}>SAVE 16%</Text></View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Benefits List */}
        <Text style={[styles.sectionHeading, { color: colors.textMuted }]}>PREMIUM ADVANTAGES</Text>
        <View style={[styles.benefitsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {BENEFITS.map((benefit, idx) => (
            <View key={idx} style={styles.benefitRow}>
              <CheckCircle2 size={16} color="#dfb76c" fill={isDark ? '#000' : '#fff'} />
              <Text style={[styles.benefitText, { color: colors.textSecondary }]}>{benefit}</Text>
            </View>
          ))}
        </View>

        {/* Action Button */}
        <TouchableOpacity 
          style={[styles.actionBtn, { backgroundColor: isSubscribed ? '#e74c3c' : colors.accent }]} 
          onPress={handleSubscribe}
        >
          <Zap size={16} color="#fff" />
          <Text style={styles.actionBtnText}>
            {isSubscribed ? 'Cancel Plus Plan' : 'Subscribe Now'}
          </Text>
        </TouchableOpacity>

        {/* Invoices List */}
        <Text style={[styles.sectionHeading, { color: colors.textMuted }]}>BILLING HISTORY</Text>
        <View style={styles.invoiceList}>
          {INVOICES.map((inv) => (
            <View key={inv.id} style={[styles.invoiceCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.invoiceLeft}>
                <View style={[styles.invoiceIcon, { backgroundColor: colors.background }]}>
                  <CreditCard size={18} color={colors.textSecondary} />
                </View>
                <View>
                  <Text style={[styles.invoiceNo, { color: colors.text }]}>{inv.invoiceNo}</Text>
                  <View style={styles.invoiceMetaRow}>
                    <Calendar size={12} color={colors.textMuted} />
                    <Text style={[styles.invoiceDate, { color: colors.textMuted }]}>{inv.date}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.invoiceRight}>
                <Text style={[styles.invoiceAmount, { color: colors.text }]}>{inv.amount}</Text>
                <TouchableOpacity style={styles.invoiceDl} onPress={() => tap()}>
                  <Download size={14} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: 50,
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 4,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  premiumBadgeContainer: {
    marginTop: 8,
  },
  membershipCard: {
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },
  membershipTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  membershipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 6,
  },
  membershipBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.0,
  },
  membershipTier: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  membershipDetails: {
    marginBottom: 20,
  },
  memberIdLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  memberIdText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1.0,
  },
  membershipFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
    paddingTop: 14,
  },
  footerLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.0,
    marginBottom: 2,
  },
  footerVal: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 60,
  },
  upgradeAlertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
    marginBottom: 24,
  },
  upgradeAlertText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '600',
  },
  sectionHeading: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2.0,
    marginBottom: 16,
    marginTop: 8,
  },
  planSelectionContainer: {
    flexDirection: 'row',
    padding: 6,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 24,
  },
  planPill: {
    flex: 1,
    height: 40,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activePlanPill: {
    backgroundColor: '#dfb76c',
  },
  planText: {
    fontSize: 12,
    fontWeight: '700',
  },
  activePlanText: {
    color: '#000',
    fontWeight: '900',
  },
  yearlyLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  saveTag: {
    backgroundColor: '#000',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  saveTagText: {
    color: '#dfb76c',
    fontSize: 7,
    fontWeight: '900',
  },
  benefitsCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    gap: 16,
    marginBottom: 24,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  benefitText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '600',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 24,
    gap: 8,
    marginBottom: 28,
  },
  actionBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
  },
  invoiceList: {
    gap: 12,
  },
  invoiceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
  },
  invoiceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  invoiceIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  invoiceNo: {
    fontSize: 12,
    fontWeight: '800',
  },
  invoiceMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  invoiceDate: {
    fontSize: 11,
    fontWeight: '600',
  },
  invoiceRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  invoiceAmount: {
    fontSize: 13,
    fontWeight: '800',
  },
  invoiceDl: {
    padding: 6,
  },
});
