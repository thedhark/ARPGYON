import React, { useState } from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput, 
  Dimensions, 
  Platform 
} from 'react-native';
import { router } from 'expo-router';
import { 
  ArrowLeft, 
  Search, 
  Building2, 
  PhoneCall, 
  Plus, 
  ChevronRight, 
  BadgeCheck, 
  ShieldCheck, 
  FileText,
  UserCheck
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function GovtCareScreen() {
  const { colors, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [checkPassed, setCheckPassed] = useState<boolean | null>(null);

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

  const SCHEMES = [
    { id: '1', name: 'Ayushman Bharat PM-JAY', coverage: '₹5,00,000 / year', empanelledHosp: 'SVIMS, Govt Medical College', desc: 'Cashless secondary and tertiary care hospitalization for eligible family units.' },
    { id: '2', name: 'Aarogyasri Health Scheme', coverage: '₹10,00,000 / family', empanelledHosp: 'Lotus Care, SV RIMS, SVIMS', desc: 'State-sponsored critical illness scheme offering full cashless surgical procedures.' },
    { id: '3', name: 'CGHS Card (Central Govt)', coverage: 'Full CGHS Tariff Cover', empanelledHosp: 'Empanelled RIMS Hubs', desc: 'Comprehensive medical care benefits for active and retired central government personnel.' }
  ];

  const handleEligibilityCheck = () => {
    tap();
    // Simulate eligibility checking
    setCheckPassed(true);
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Floating Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => { tap(); router.back(); }}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Government Care</Text>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={tap}>
          <BadgeCheck size={20} color="#fda085" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner with Linear Gradient */}
        <LinearGradient
          colors={['#f093fb', '#f5576c']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <View style={styles.bannerBadge}>
            <ShieldCheck size={12} color="#fff" />
            <Text style={styles.bannerBadgeText}>100% SUBSIDIZED TREATMENT</Text>
          </View>
          <Text style={styles.bannerTitle}>Central & State Health Insurance Schemes</Text>
          <Text style={styles.bannerSub}>Empanelled cashless surgical checkups, free out-patient consults, and eligibility verify tools for SVIMS and Govt Medical Colleges.</Text>
        </LinearGradient>

        {/* Eligibility Checker Widget */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Instant Scheme Eligibility Check</Text>
          <Animated.View entering={FadeInDown.delay(100).springify()} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.eligHeader}>
              <UserCheck size={20} color={colors.accent} />
              <Text style={[styles.eligTitle, { color: colors.text }]}>Check your Aarogyasri / PM-JAY Status</Text>
            </View>
            <Text style={[styles.eligDesc, { color: colors.textSecondary }]}>Enter your ration card or health identity number to instantly check coverage empanelment.</Text>
            <TextInput
              placeholder="e.g. WAP1029384756..."
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
            />
            {checkPassed ? (
              <Animated.View style={styles.resultBox} entering={FadeInDown.springify()}>
                <Text style={styles.resultText}>✓ ELIGIBLE: Aarogyasri Covered</Text>
                <Text style={styles.resultSubText}>You are eligible for 100% cashless surgeries up to ₹10L at empanelled centers.</Text>
              </Animated.View>
            ) : (
              <TouchableOpacity style={styles.checkBtn} onPress={handleEligibilityCheck}>
                <Text style={styles.checkBtnText}>Verify Coverage</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        </View>

        {/* Schemes List */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Government Schemes</Text>
          <View style={[styles.searchWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Search size={18} color={colors.textMuted} />
            <TextInput
              placeholder="Search PM-JAY, Aarogyasri, CGHS..."
              placeholderTextColor={colors.textMuted}
              style={[styles.searchInput, { color: colors.text }]}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {SCHEMES.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())).map((scheme, idx) => (
            <Animated.View 
              key={scheme.id} 
              entering={FadeInDown.delay(idx * 100).springify()}
              style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <View style={styles.schemeHeader}>
                <View style={[styles.schemeIconBg, { backgroundColor: colors.accent + '15' }]}>
                  <Building2 size={18} color={colors.accent} />
                </View>
                <View style={styles.schemeInfo}>
                  <Text style={[styles.schemeName, { color: colors.text }]}>{scheme.name}</Text>
                  <Text style={[styles.schemeCover, { color: '#2ecc71' }]}>{scheme.coverage}</Text>
                </View>
              </View>

              <Text style={[styles.schemeDesc, { color: colors.textSecondary }]}>{scheme.desc}</Text>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <View style={styles.schemeFooter}>
                <Text style={[styles.hospText, { color: colors.textSecondary }]} numberOfLines={1}>
                  Centers: <Text style={styles.boldText}>{scheme.empanelledHosp}</Text>
                </Text>
                <TouchableOpacity style={styles.applyBtn} onPress={tap}>
                  <FileText size={14} color="#fff" />
                  <Text style={styles.applyBtnText}>GUIDE</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    height: Platform.OS === 'ios' ? 100 : 80,
    paddingTop: Platform.OS === 'ios' ? 44 : 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  scrollContent: {
    paddingBottom: 60,
  },
  banner: {
    margin: 16,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#f5576c',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 6,
    marginBottom: 16,
  },
  bannerBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 28,
    marginBottom: 8,
  },
  bannerSub: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  eligHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  eligTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  eligDesc: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
    marginBottom: 12,
  },
  input: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  checkBtn: {
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f5576c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
  },
  resultBox: {
    backgroundColor: 'rgba(46, 204, 113, 0.15)',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(46, 204, 113, 0.3)',
  },
  resultText: {
    color: '#2ecc71',
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 4,
  },
  resultSubText: {
    color: '#27ae60',
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 16,
  },
  searchWrap: {
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    marginLeft: 10,
    fontSize: 13,
    fontWeight: '600',
  },
  schemeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  schemeIconBg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  schemeInfo: {
    flex: 1,
    marginLeft: 12,
  },
  schemeName: {
    fontSize: 14,
    fontWeight: '800',
  },
  schemeCover: {
    fontSize: 11,
    fontWeight: '900',
    marginTop: 2,
  },
  schemeDesc: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
    marginBottom: 12,
  },
  divider: {
    height: 1,
    marginBottom: 12,
  },
  schemeFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hospText: {
    fontSize: 11,
    fontWeight: '600',
    flex: 1,
    marginRight: 12,
  },
  boldText: {
    fontWeight: '800',
  },
  applyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5576c',
    paddingHorizontal: 12,
    height: 32,
    borderRadius: 16,
    gap: 6,
  },
  applyBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '900',
  },
});
