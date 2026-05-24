import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  TextInput,
  Switch,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import {
  Baby,
  Heart,
  Home,
  ChevronRight,
  ShieldCheck,
  Star,
  Users,
  Clock,
  Briefcase,
  Activity,
  Brain,
  ShoppingBag,
  Syringe,
  ClipboardCheck,
  Search,
  MapPin,
  Mic,
  Eye,
  Sparkles,
  ArrowRight,
} from 'lucide-react-native';
import GlassCard from '@/components/GlassCard';
import { useTheme } from '@/hooks/useTheme';

const SERVICE_CATEGORIES = [
  {
    id: 'baby',
    title: 'Baby Care',
    subtitle: 'Nannies & Neo-natal',
    icon: Baby,
    color: '#ff85a1',
    bg: '#fff5f7',
  },
  {
    id: 'elder',
    title: 'Elderly Care',
    subtitle: 'Nursing & Physio',
    icon: Heart,
    color: '#4dabf7',
    bg: '#f0f7ff',
  },
  {
    id: 'home',
    title: 'Home Medical',
    subtitle: 'IV & Wound Care',
    icon: Home,
    color: '#12b886',
    bg: '#f2fcf9',
  },
  {
    id: 'physio',
    title: 'Physiotherapy',
    subtitle: 'Rehab & Sports',
    icon: Activity,
    color: '#fa5252',
    bg: '#fff5f5',
  },
  {
    id: 'mental',
    title: 'Mental Health',
    subtitle: 'Therapy & Counsel',
    icon: Brain,
    color: '#be4bdb',
    bg: '#f8f0fc',
  },
  {
    id: 'medicine',
    title: 'Express Meds',
    subtitle: '60 Min Delivery',
    icon: ShoppingBag,
    color: '#fab005',
    bg: '#fff9db',
  },
  {
    id: 'pathology',
    title: 'Pathology',
    subtitle: 'Blood & Bio Tests',
    icon: ClipboardCheck,
    color: '#ff6b6b',
    bg: '#fff5f5',
  },
  {
    id: 'radiology',
    title: 'Radiology',
    subtitle: 'MRI, CT & X-Ray',
    icon: Eye,
    color: '#20c997',
    bg: '#e6fcf5',
  },
];

const CLINICAL_PROGRAMS = [
  {
    id: 'p1',
    title: 'Post-Op Recovery',
    desc: '24/7 Monitoring & Rehab',
    duration: '14-30 Days',
    icon: ClipboardCheck,
    color: '#4dabf7',
  },
  {
    id: 'p2',
    title: 'Diabetes Mgmt',
    desc: 'Diet, Meds & Testing',
    duration: 'Ongoing',
    icon: Activity,
    color: '#12b886',
  },
  {
    id: 'p3',
    title: 'Vaccine Drive',
    desc: 'Home Immunization',
    duration: 'Single Visit',
    icon: Syringe,
    color: '#ff85a1',
  },
];

const TOP_CAREGIVERS = [
  {
    id: 'c1',
    name: 'Anjali Sharma',
    role: 'Pediatric Nurse',
    rating: 4.9,
    reviews: 124,
    price: '₹500/hr',
    image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'c2',
    name: 'Dr. Ramesh Babu',
    role: 'Geriatric Expert',
    rating: 4.8,
    reviews: 89,
    price: '₹800/hr',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=200&auto=format&fit=crop',
  },
];

export default function ServicesScreen() {
  const { colors, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationName, setLocationName] = useState('Tirupati');
  const [urgentMode, setUrgentMode] = useState(false);

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <LinearGradient
          colors={isDark ? ['#071114', '#0c2730'] : ['#f0f9ff', '#ffffff']}
          style={styles.hero}
        >
        <View style={styles.topHeaderShell}>
          <View style={styles.heroControls}>
            <TouchableOpacity 
              style={styles.heroLocation}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                setShowLocationModal(true);
              }}
            >
               <MapPin size={18} color={colors.text} />
                <View>
                  <Text style={[styles.heroLocationTitle, { color: colors.text }]}>{locationName}</Text>
                </View>
             </TouchableOpacity>

              <View style={styles.urgentToggleWrap}>
                <Text style={[styles.urgentLabel, { color: urgentMode ? '#e74c3c' : colors.textMuted }]}>URGENT</Text>
                <Switch
                  value={urgentMode}
                  onValueChange={(val) => {
                    setUrgentMode(val);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                    if (val) {
                      router.push('/urgent');
                      setTimeout(() => setUrgentMode(false), 1000);
                    }
                  }}
                  trackColor={{ false: colors.border, true: '#e74c3c' }}
                  thumbColor="#fff"
                />
              </View>
          </View>

          {/* Search Bar - now placed above the banner */}
          <Animated.View entering={FadeInDown.delay(100)} style={styles.heroSearchWrap}>
            <View style={[styles.heroSearchWhite, { borderColor: colors.border }]}>
              <Search size={18} color={colors.textMuted} />
              <TextInput
                placeholder="Search specialties, doctors, symptoms..."
                placeholderTextColor={colors.textMuted}
                style={[styles.heroSearchInput, { color: colors.text }]}
                value={searchQuery}
                onChangeText={setSearchQuery}
                onFocus={() => {
                  setSearchFocused(true);
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }}
              />
              <View style={styles.heroSearchDivider} />
              <Mic size={18} color={colors.accent} />
            </View>
          </Animated.View>

          {/* Premium Clinical Aarogya AI & Diagnostics Banner */}
          <Animated.View entering={FadeInDown.delay(150)} style={styles.servicesBannerOuter}>
            <TouchableOpacity 
              activeOpacity={0.95}
              style={[styles.servicesBannerInner, { backgroundColor: colors.surface }]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                router.push({
                  pathname: '/service-category/[id]',
                  params: { id: 'baby' }
                });
              }}
            >
              <LinearGradient
                colors={isDark ? ['#1b0c14', '#2d111b'] : ['#eef2f7', '#dbe9f4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFillObject}
              />
              
              <View style={styles.bannerContent}>
                <View style={styles.bannerBadgeWrap}>
                  <Sparkles size={11} color={colors.accent} fill={colors.accent + '20'} />
                  <Text style={[styles.bannerBadgeText, { color: colors.accent }]}>AAROGYA PREFERRED</Text>
                </View>
                
                <Text style={[styles.bannerTitleText, { color: colors.text }]}>Triangle Premium Baby Care</Text>
                <Text style={[styles.bannerSubText, { color: colors.textSecondary }]}>
                  Empanelled under SVIMS & Apollo networks. Complete lactation & neonatal home support.
                </Text>
                
                <View style={styles.bannerFooter}>
                  <Text style={[styles.bannerCta, { color: colors.accent }]}>View Premium Services</Text>
                  <ArrowRight size={12} color={colors.accent} style={{ marginLeft: 4 }} />
                </View>
              </View>

              {/* Glowing decorative sphere */}
              <View style={[styles.bannerDecorCircle, { backgroundColor: colors.accent + '12' }]} />
            </TouchableOpacity>
          </Animated.View>
        </View>

          <View style={styles.categoryGrid}>
            {SERVICE_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <Animated.View 
                  key={cat.id} 
                  entering={FadeInDown.delay(idx * 80).springify()}
                  style={styles.categoryItemWrap}
                >
                  <TouchableOpacity 
                    onPress={() => {
                      tap();
                      router.push({
                        pathname: '/service-category/[id]',
                        params: { id: cat.id }
                      });
                    }}
                    style={[styles.categoryCard, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : cat.bg }]}
                  >
                    <View style={[styles.categoryIcon, { backgroundColor: cat.color }]}>
                      <Icon size={18} color="#fff" />
                    </View>
                    <Text style={[styles.categoryTitle, { color: colors.text }]} numberOfLines={1}>{cat.title}</Text>
                    <Text style={[styles.categorySub, { color: colors.textMuted }]} numberOfLines={1}>{cat.subtitle}</Text>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Clinical Care Programs</Text>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.programScroll}>
            {CLINICAL_PROGRAMS.map((prog, idx) => {
              const Icon = prog.icon;
              return (
                <Animated.View 
                  key={prog.id} 
                  entering={FadeInRight.delay(idx * 100).springify()}
                >
                  <TouchableOpacity style={[styles.programCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <View style={[styles.programIcon, { backgroundColor: prog.color + '15' }]}>
                      <Icon size={20} color={prog.color} />
                    </View>
                    <Text style={[styles.programTitle, { color: colors.text }]}>{prog.title}</Text>
                    <Text style={[styles.programDesc, { color: colors.textSecondary }]}>{prog.desc}</Text>
                    <View style={styles.programFooter}>
                      <Clock size={12} color={colors.textMuted} />
                      <Text style={[styles.programTime, { color: colors.textMuted }]}>{prog.duration}</Text>
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </ScrollView>

          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Trusted Caregivers</Text>
            <TouchableOpacity onPress={tap}>
              <Text style={{ color: colors.accent, fontWeight: '700' }}>View All</Text>
            </TouchableOpacity>
          </View>

          {TOP_CAREGIVERS.map((care, idx) => (
            <Animated.View 
              key={care.id} 
              entering={FadeInRight.delay(idx * 150).springify()}
            >
              <TouchableOpacity 
                style={[styles.careCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                activeOpacity={0.9}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  router.push({
                    pathname: '/service-detail',
                    params: {
                      id: care.id,
                      name: care.name,
                      image: care.image,
                      price: care.price,
                      detail: `${care.name} is a highly rated ${care.role} with clinical-grade nursing experience and verified background checks.`,
                      promise: care.role
                    }
                  });
                }}
              >
                <Image source={{ uri: care.image }} style={styles.careImage} />
                <View style={styles.careInfo}>
                  <View style={styles.careNameRow}>
                    <Text style={[styles.careName, { color: colors.text }]}>{care.name}</Text>
                    <View style={styles.ratingBox}>
                      <Star size={12} color="#f5b84b" fill="#f5b84b" />
                      <Text style={styles.ratingText}>{care.rating}</Text>
                    </View>
                  </View>
                  <Text style={[styles.careRole, { color: colors.textSecondary }]}>{care.role}</Text>
                  
                  <View style={styles.careMeta}>
                    <View style={styles.metaItem}>
                      <Users size={12} color={colors.textMuted} />
                      <Text style={[styles.metaText, { color: colors.textMuted }]}>{care.reviews} reviews</Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Clock size={12} color={colors.textMuted} />
                      <Text style={[styles.metaText, { color: colors.textMuted }]}>Available Now</Text>
                    </View>
                  </View>

                  <View style={styles.careFooter}>
                    <Text style={[styles.carePrice, { color: colors.text }]}>{care.price}</Text>
                    <View style={styles.actionRow}>
                      <View style={[styles.bookBtn, { backgroundColor: colors.accent }]}>
                        <Text style={styles.bookBtnText}>Book Now</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}

          <View style={styles.promoSection}>
            <LinearGradient
              colors={['#12b886', '#0ca678']}
              style={styles.promoCard}
            >
              <View style={styles.promoContent}>
                <Text style={styles.promoTitle}>Emergency Nursing?</Text>
                <Text style={styles.promoDesc}>Get a registered nurse at your doorstep in under 45 minutes.</Text>
                <TouchableOpacity style={styles.promoBtn}>
                  <Text style={styles.promoBtnText}>Request Immediate Care</Text>
                </TouchableOpacity>
              </View>
              <Home size={60} color="rgba(255,255,255,0.2)" style={styles.promoIcon} />
            </LinearGradient>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: 100 },
  hero: {
    paddingTop: Platform.OS === 'ios' ? 10 : 8,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  urgentLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  topHeaderShell: {
    marginHorizontal: 16,
    marginTop: Platform.OS === 'ios' ? 22 : 18,
    marginBottom: 28,
    paddingHorizontal: 2,
    paddingTop: Platform.OS === 'ios' ? 12 : 10,
    paddingBottom: 6,
  },
  heroControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  heroLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  heroLocationTitle: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  urgentToggleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroSearchWrap: {
    marginTop: 18,
  },
  heroSearchWhite: {
    height: 46,
    borderRadius: 23,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  heroSearchInput: {
    flex: 1,
    height: '100%',
    marginLeft: 12,
    fontSize: 14,
    fontWeight: '600',
  },
  heroSearchDivider: {
    width: 1,
    height: 20,
    backgroundColor: 'rgba(0,0,0,0.1)',
    marginHorizontal: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryItemWrap: {
    width: '31%',
  },
  categoryCard: {
    padding: 12,
    borderRadius: 20,
    minHeight: 110,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  categoryIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
  },
  categorySub: {
    fontSize: 9,
    fontWeight: '600',
    marginTop: 2,
    textAlign: 'center',
  },
  programScroll: {
    paddingRight: 20,
    gap: 12,
  },
  programCard: {
    width: 160,
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
  },
  programIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  programTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  programDesc: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
    lineHeight: 15,
  },
  programFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 12,
  },
  programTime: {
    fontSize: 10,
    fontWeight: '700',
  },
  content: {
    padding: 20,
    gap: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  careCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 24,
    borderWidth: 1,
    gap: 16,
  },
  careImage: {
    width: 100,
    height: 120,
    borderRadius: 18,
  },
  careInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  careNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  careName: {
    fontSize: 16,
    fontWeight: '800',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fffcf0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#f5b84b',
  },
  careRole: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  careMeta: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    fontWeight: '600',
  },
  careFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  carePrice: {
    fontSize: 15,
    fontWeight: '800',
  },
  bookBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  bookBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
  },
  promoSection: {
    marginTop: 10,
  },
  promoCard: {
    padding: 24,
    borderRadius: 28,
    overflow: 'hidden',
  },
  promoContent: {
    zIndex: 1,
  },
  promoTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
  },
  promoDesc: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
    maxWidth: '80%',
  },
  promoBtn: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 16,
  },
  promoBtnText: {
    color: '#12b886',
    fontSize: 13,
    fontWeight: '800',
  },
  promoIcon: {
    position: 'absolute',
    right: -10,
    bottom: -10,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  servicesBannerOuter: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  servicesBannerInner: {
    borderRadius: 24,
    padding: 18,
    overflow: 'hidden',
    position: 'relative',
    minHeight: 130,
    justifyContent: 'center',
  },
  bannerContent: {
    zIndex: 2,
    maxWidth: '85%',
  },
  bannerBadgeWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  bannerBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  bannerTitleText: {
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 4,
  },
  bannerSubText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
    marginBottom: 10,
  },
  bannerFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerCta: {
    fontSize: 11,
    fontWeight: '900',
  },
  bannerDecorCircle: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    right: -40,
    bottom: -40,
    zIndex: 1,
  },
});
