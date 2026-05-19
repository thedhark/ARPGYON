import React, { useState } from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput, 
  Dimensions, 
  Platform,
  Image
} from 'react-native';
import { router } from 'expo-router';
import { 
  ArrowLeft, 
  Search, 
  Globe, 
  PhoneCall, 
  Plus, 
  ChevronRight, 
  BadgeCheck, 
  ShieldCheck, 
  FileText,
  UserCheck,
  Plane,
  Languages,
  Bed,
  MapPin
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function ForeignerServicesScreen() {
  const { colors, isDark } = useTheme();
  const [nationality, setNationality] = useState('');
  const [eligibilityChecked, setEligibilityChecked] = useState<boolean | null>(null);

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

  const PACKAGES = [
    { 
      id: '1', 
      name: 'Premium Cardiac Care Package', 
      cost: '₹5,50,000 / All-Inclusive', 
      stay: '12 Days Medical Stay',
      details: 'SVIMS VIP Cardiology unit consulting, advanced robot-assisted surgery, post-op private room, and premium resort-care recovery.' 
    },
    { 
      id: '2', 
      name: 'Holistic Ayurveda & Wellness Retreat', 
      cost: '₹3,20,000 / All-Inclusive', 
      stay: '14 Days Wellness Retreat',
      details: 'Traditional Panchakarma detox, private organic wellness kitchen, personal yoga master, and custom medical-grade herbal treatment.' 
    },
    { 
      id: '3', 
      name: 'Advanced Orthopedic Joint Care', 
      cost: '₹4,80,000 / All-Inclusive', 
      stay: '10 Days Medical Stay',
      details: 'High-precision knee/hip arthroplasty, senior surgeons, physiotherapy, 24/7 dedicated mobility nurse, and home-return transit.' 
    }
  ];

  const CONCIERGE_SERVICES = [
    { title: 'Visa Invitation Letter', desc: 'Official medical visa request letters issued within 24 hours.', icon: FileText, color: '#3498db' },
    { title: '24/7 Airport Chauffeur', desc: 'Direct pick-up and drop-off from Chennai / Bangalore airports.', icon: Plane, color: '#e74c3c' },
    { title: 'Dedicated Translator Desk', desc: 'Arabic, Russian, French, and Bengali native language attendants.', icon: Languages, color: '#9b59b6' },
    { title: 'Cashless Global Insurance', desc: 'Direct pre-auth integration with Allianz, Cigna, and AXA.', icon: ShieldCheck, color: '#2ecc71' }
  ];

  const handleEligibilityCheck = () => {
    tap();
    if (nationality.trim() === '') return;
    setEligibilityChecked(true);
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Floating Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => { tap(); router.back(); }}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>GLOBAL SERVICES</Text>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={tap}>
          <Globe size={20} color={colors.accent} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner with Premium Linear Gradient */}
        <LinearGradient
          colors={['#1e3c72', '#2a5298']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <View style={styles.bannerBadge}>
            <ShieldCheck size={12} color="#fff" />
            <Text style={styles.bannerBadgeText}>100% END-TO-END GLOBAL CARE</Text>
          </View>
          <Text style={styles.bannerTitle}>Seamless Medical Tourism in India</Text>
          <Text style={styles.bannerSub}>
            Arogyon manages your complete journey—from fast-track Medical Visa letters, direct chauffeur airport transit, language translators, and elite clinical surgery care.
          </Text>
        </LinearGradient>

        {/* Eligibility Checker Widget */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Instant Medical Travel Eligibility</Text>
          <Animated.View entering={FadeInDown.delay(100).springify()} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.eligHeader}>
              <Plane size={20} color={colors.accent} />
              <Text style={[styles.eligTitle, { color: colors.text }]}>Plan Your Medical Travel</Text>
            </View>
            <Text style={[styles.eligDesc, { color: colors.textSecondary }]}>Enter your country or nationality to find customized travel support & pre-auth assistance.</Text>
            <TextInput
              placeholder="e.g. United States, United Kingdom, UAE..."
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
              value={nationality}
              onChangeText={setNationality}
            />
            {eligibilityChecked ? (
              <Animated.View style={styles.resultBox} entering={FadeInDown.springify()}>
                <Text style={styles.resultText}>✓ 100% COVERED ARRIVALS FOR {nationality.toUpperCase()}</Text>
                <Text style={styles.resultSubText}>
                  Includes VIP fast-track visa processing, airport direct transit, dedicated personal coordinator, and pre-auth cashless coordination.
                </Text>
              </Animated.View>
            ) : (
              <TouchableOpacity style={styles.checkBtn} onPress={handleEligibilityCheck}>
                <Text style={styles.checkBtnText}>Check Support Status</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        </View>

        {/* Concierge Services List */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>End-To-End Concierge Services</Text>
          <View style={styles.conciergeGrid}>
            {CONCIERGE_SERVICES.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <Animated.View 
                  key={idx}
                  entering={FadeInDown.delay(idx * 50).springify()}
                  style={[styles.conciergeItem, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={[styles.iconBg, { backgroundColor: srv.color + '15' }]}>
                    <Icon size={20} color={srv.color} />
                  </View>
                  <Text style={[styles.conciergeItemTitle, { color: colors.text }]}>{srv.title}</Text>
                  <Text style={[styles.conciergeItemDesc, { color: colors.textSecondary }]}>{srv.desc}</Text>
                </Animated.View>
              );
            })}
          </View>
        </View>

        {/* Schemes List */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Medical Packages</Text>

          {PACKAGES.map((pkg, idx) => (
            <Animated.View 
              key={pkg.id} 
              entering={FadeInDown.delay(idx * 100).springify()}
              style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <View style={styles.schemeHeader}>
                <View style={[styles.schemeIconBg, { backgroundColor: colors.accent + '15' }]}>
                  <Globe size={18} color={colors.accent} />
                </View>
                <View style={styles.schemeInfo}>
                  <Text style={[styles.schemeName, { color: colors.text }]}>{pkg.name}</Text>
                  <Text style={[styles.schemeCover, { color: '#2ecc71' }]}>{pkg.cost}</Text>
                </View>
              </View>

              <Text style={[styles.schemeDesc, { color: colors.textSecondary }]}>{pkg.details}</Text>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <View style={styles.schemeFooter}>
                <View style={styles.stayBadge}>
                  <Bed size={12} color={colors.textSecondary} />
                  <Text style={[styles.hospText, { color: colors.textSecondary }]}>
                    Stay: <Text style={styles.boldText}>{pkg.stay}</Text>
                  </Text>
                </View>
                <TouchableOpacity style={styles.applyBtn} onPress={tap}>
                  <PhoneCall size={12} color="#fff" />
                  <Text style={styles.applyBtnText}>ENQUIRE</Text>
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
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  scrollContent: {
    paddingBottom: 60,
  },
  banner: {
    margin: 16,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#1e3c72',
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
    fontSize: 11,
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 1,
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
    backgroundColor: '#2a5298',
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
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 4,
  },
  resultSubText: {
    color: '#27ae60',
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 16,
  },
  conciergeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  conciergeItem: {
    width: (width - 32 - 12) / 2,
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
  },
  iconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  conciergeItemTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 4,
  },
  conciergeItemDesc: {
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 15,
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
    fontSize: 12,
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
  stayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  hospText: {
    fontSize: 11,
    fontWeight: '600',
  },
  boldText: {
    fontWeight: '800',
  },
  applyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a5298',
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
