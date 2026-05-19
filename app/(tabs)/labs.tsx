import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  Switch,
  Platform,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import {
  Microscope,
  Search,
  FlaskConical,
  Activity,
  Dna,
  ChevronRight,
  ShieldCheck,
  Timer,
  Home,
  MapPin,
  Mic,
  Star,
  Clock,
  Hospital,
} from 'lucide-react-native';
import GlassCard from '@/components/GlassCard';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const DOCTOR_BANNER_IMG = require('../../assets/clinical/doctor_banner.png');
const BLOOD_CARD_REAL_IMG = require('../../assets/clinical/blood_card_real.png');
const PULMO_IMG = require('../../assets/clinical/pulmonary.png');
const GASTRO_IMG = require('../../assets/clinical/gastroenterology.png');

const LAB_CATEGORIES = [
  { id: 'full', title: 'Full Body', image: DOCTOR_BANNER_IMG, color: '#4361ee' },
  { id: 'blood', title: 'Pathology', image: BLOOD_CARD_REAL_IMG, color: '#f72585' },
  { id: 'imaging', title: 'Radiology', image: PULMO_IMG, color: '#4cc9f0' },
  { id: 'genetic', title: 'Genomics', image: GASTRO_IMG, color: '#7209b7' },
];

const POPULAR_TESTS = [
  {
    id: 't1',
    name: 'Advanced Full Body Checkup',
    parameters: '84 Parameters included',
    price: '₹2,499',
    oldPrice: '₹4,999',
    discount: '50% OFF',
    time: '24h Results',
    homeSample: true,
  },
  {
    id: 't2',
    name: 'HbA1c (Diabetes) Test',
    parameters: 'Blood Sugar Monitoring',
    price: '₹499',
    oldPrice: '₹799',
    discount: '38% OFF',
    time: '12h Results',
    homeSample: true,
  },
  {
    id: 't3',
    name: 'Vitamin D (25-OH) Test',
    parameters: 'Immunity & Bone Health',
    price: '₹1,299',
    oldPrice: '₹1,999',
    discount: '35% OFF',
    time: '24h Results',
    homeSample: true,
  },
];

const DIAGNOSTIC_LABS_DATA = [
  {
    id: 'pat1',
    name: 'SVIMS Pathology Labs',
    area: 'Alipiri Road, Tirupati',
    role: 'NABL Certified',
    rating: '4.9',
    time: '24 Hours Open',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=1000&auto=format&fit=crop',
    startingPrice: '₹299',
  },
  {
    id: 'rad1',
    name: 'SVIMS Radiology Unit',
    area: 'SVIMS Campus, Tirupati',
    role: 'AERB Certified',
    rating: '4.8',
    time: '8:00 AM - 10:00 PM',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop',
    startingPrice: '₹350',
  },
  {
    id: 'ful1',
    name: 'Apollo Health Hub & Labs',
    area: 'Ramanjeya Road, Tirupati',
    role: 'NABL Gold Certified',
    rating: '4.9',
    time: '6:00 AM - 9:00 PM',
    image: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=1000&auto=format&fit=crop',
    startingPrice: '₹1,299',
  },
  {
    id: 'gen1',
    name: 'GeneCode Advanced DNA Labs',
    area: 'TUDA Office Road, Tirupati',
    role: 'ISO 9001 Sequencing Standards',
    rating: '4.9',
    time: '9:00 AM - 6:00 PM',
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=1000&auto=format&fit=crop',
    startingPrice: '₹6,500',
  },
];

export default function LabsScreen() {
  const { colors, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationName, setLocationName] = useState('Tirupati');
  const [urgentMode, setUrgentMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'laboratories' | 'packages'>('laboratories');

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <LinearGradient
          colors={isDark ? ['#071114', '#0c2730'] : ['#f8faff', '#ffffff']}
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

          <Animated.View entering={FadeInDown.delay(150)} style={styles.heroSearchWrap}>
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
        </View>

        <View style={styles.bannerContainer}>
          <AnimatedTouchable 
            entering={FadeInDown.delay(180).springify()} 
            activeOpacity={0.92}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setActiveTab('packages');
            }}
          >
            <LinearGradient
              colors={['#0d5c75', '#063f52']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.practoBanner}
            >
              {/* Concentric Dashed Background Circles */}
              <View style={[styles.dashedCircle, { width: 220, height: 220, borderRadius: 110, right: -40, bottom: -60 }]} />
              <View style={[styles.dashedCircle, { width: 320, height: 320, borderRadius: 160, right: -90, bottom: -110 }]} />
              
              <View style={styles.practoBannerCopy}>
                {/* Brand Logo */}
                <View style={styles.practoLogoContainer}>
                  <View style={styles.practoDot} />
                  <Text style={styles.practoLogoText}>arogyon labs</Text>
                  <View style={styles.practoDot} />
                </View>
                
                <Text style={styles.practoBannerTitle}>Get 100% Certified{"\n"}Diagnostics at Home</Text>
                
                <View style={styles.practoBannerCta}>
                  <Text style={[styles.practoBannerCtaText, { color: '#0d5c75' }]}>Book Now</Text>
                </View>
              </View>

              {/* Absolutely Positioned Clinical Doctor Graphic */}
              <Image source={DOCTOR_BANNER_IMG} style={styles.practoDoctorImage} />
            </LinearGradient>
          </AnimatedTouchable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
            {LAB_CATEGORIES.map((cat, idx) => {
              return (
                <Animated.View 
                  key={cat.id} 
                  entering={FadeInRight.delay(idx * 100).springify()}
                >
                  <TouchableOpacity 
                    style={styles.categoryItem} 
                    onPress={() => {
                      tap();
                      router.push({
                        pathname: '/service-category/[id]',
                        params: { id: cat.id === 'blood' ? 'pathology' : cat.id === 'imaging' ? 'radiology' : cat.id === 'genetic' ? 'genomics' : 'full' }
                      });
                    }}
                  >
                    <View style={[styles.categoryCircleSmall, { backgroundColor: colors.surface, overflow: 'hidden', borderWidth: 1.5, borderColor: colors.border }]}>
                      <Image source={cat.image} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
                    </View>
                    <Text style={[styles.categoryLabelText, { color: colors.text }]}>{cat.title}</Text>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </ScrollView>
        </LinearGradient>

        {/* Feature Toggle Switcher */}
        <View style={styles.switcherContainer}>
            <View style={[styles.capsuleSwitcher, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TouchableOpacity 
                style={[styles.switcherTab, activeTab === 'laboratories' && { backgroundColor: isDark ? '#333' : '#fff', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 }]}
                onPress={() => {
                   setActiveTab('laboratories');
                   Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                 }}
              >
                <Hospital size={16} color={activeTab === 'laboratories' ? colors.accent : colors.textMuted} />
                <Text style={[styles.switcherText, { color: activeTab === 'laboratories' ? colors.text : colors.textMuted }]}>Laboratories</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.switcherTab, activeTab === 'packages' && { backgroundColor: isDark ? '#333' : '#fff', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 }]}
                onPress={() => {
                   setActiveTab('packages');
                   Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                 }}
              >
                <FlaskConical size={16} color={activeTab === 'packages' ? colors.accent : colors.textMuted} />
                <Text style={[styles.switcherText, { color: activeTab === 'packages' ? colors.text : colors.textMuted }]}>Packages</Text>
              </TouchableOpacity>
            </View>
        </View>

        <View style={styles.content}>
          {activeTab === 'laboratories' ? (
            <View style={styles.listingContainer}>
              {DIAGNOSTIC_LABS_DATA.map((item: any, index: number) => (
                <Animated.View
                  key={item.id}
                  entering={FadeInDown.delay(100 + index * 100).springify()}
                >
                  <TouchableOpacity
                    activeOpacity={0.9}
                    style={[styles.listingProfileCard, { backgroundColor: colors.surface }]}
                    onPress={() => {
                      Haptics.selectionAsync();
                      router.push({
                        pathname: '/lab-profile',
                        params: {
                          id: item.id,
                          name: item.name,
                          image: item.image,
                          role: item.role,
                          rating: item.rating,
                          price: item.startingPrice,
                          exp: item.time,
                        }
                      });
                    }}
                  >
                    {/* Cover Photo Behind */}
                    <View style={styles.listingCoverWrap}>
                      <Image 
                        source={{ uri: item.banner }} 
                        style={[StyleSheet.absoluteFillObject, { resizeMode: 'cover' }]} 
                      />
                      <View style={styles.listingCoverBadge}>
                        <Text style={styles.listingCoverBadgeText}>DIAGNOSTIC HUB</Text>
                      </View>
                    </View>

                    {/* Profile Picture in the Middle */}
                    <View style={[styles.listingAvatarWrap, { borderColor: colors.surface, backgroundColor: colors.surface }]}>
                      <Image source={{ uri: item.image }} style={styles.listingAvatarImage} />
                    </View>

                    {/* Content Box */}
                    <View style={styles.listingProfileContent}>
                      <Text style={[styles.listingProfileTitle, { color: colors.text }]} numberOfLines={1}>
                        {item.name.toUpperCase()}
                      </Text>
                      <Text style={[styles.listingProfileSubtitle, { color: colors.textSecondary }]}>
                        {item.area.toUpperCase()} • {item.role.toUpperCase()}
                      </Text>
                      
                      {/* Visual indicator (like a tiny stars rating or wait time) */}
                      <View style={styles.listingProfileDetails}>
                        <View style={styles.listingProfileDetailItem}>
                          <Star size={12} color="#FFD700" fill="#FFD700" />
                          <Text style={[styles.listingProfileDetailText, { color: colors.textSecondary }]}>
                            {item.rating || '4.9'}
                          </Text>
                        </View>
                        <View style={styles.listingProfileDetailDivider} />
                        <View style={styles.listingProfileDetailItem}>
                          <Clock size={12} color={colors.textMuted} />
                          <Text style={[styles.listingProfileDetailText, { color: colors.textSecondary }]}>
                            {item.time || 'Open 24/7'}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          ) : (
            <View style={{ gap: 16 }}>
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Health Packages</Text>
                <View style={styles.verifiedBadge}>
                  <ShieldCheck size={14} color="#12b886" />
                  <Text style={styles.verifiedText}>NABL Accredited</Text>
                </View>
              </View>

              {POPULAR_TESTS.map((test, idx) => (
                <Animated.View 
                  key={test.id} 
                  entering={FadeInDown.delay(idx * 150).springify()}
                >
                  <GlassCard style={styles.testCard}>
                    <View style={styles.testHeader}>
                      <View style={styles.testInfo}>
                        <Text style={[styles.testName, { color: colors.text }]}>{test.name}</Text>
                        <Text style={[styles.testParams, { color: colors.textSecondary }]}>{test.parameters}</Text>
                      </View>
                      {test.homeSample && (
                        <View style={styles.homeBadge}>
                          <Home size={12} color="#12b886" />
                          <Text style={styles.homeText}>Home Sample</Text>
                        </View>
                      )}
                    </View>

                    <View style={styles.testMeta}>
                      <View style={styles.metaItem}>
                        <Timer size={14} color={colors.textMuted} />
                        <Text style={[styles.metaText, { color: colors.textMuted }]}>{test.time}</Text>
                      </View>
                      <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>{test.discount}</Text>
                      </View>
                    </View>

                    <View style={styles.testFooter}>
                      <View style={styles.priceColumn}>
                        <Text style={[styles.oldPrice, { color: colors.textMuted }]}>{test.oldPrice}</Text>
                        <Text style={[styles.price, { color: colors.text }]}>{test.price}</Text>
                      </View>
                      <View style={styles.actionRow}>
                        <TouchableOpacity 
                          onPress={() => router.push({
                            pathname: '/service-detail',
                            params: {
                              id: test.id,
                              name: test.name,
                              price: test.price,
                              oldPrice: test.oldPrice,
                              discount: test.discount,
                              certification: 'NABL Accredited Partner',
                              desc: test.parameters,
                            }
                          })} 
                          style={[styles.addBtn, { backgroundColor: colors.accent }]}
                        >
                          <Text style={styles.addBtnText}>Book Test</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </GlassCard>
                </Animated.View>
              ))}
            </View>
          )}

          <View style={styles.infoSection}>
            <View style={[styles.infoCard, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f8f9fa' }]}>
              <FlaskConical size={24} color={colors.accent} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.infoTitle, { color: colors.text }]}>Safe Home Collection</Text>
                <Text style={[styles.infoDesc, { color: colors.textSecondary }]}>Our phlebotomists follow 100% safety protocols and hygiene standards.</Text>
              </View>
            </View>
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
  categoryRow: {
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 16,
    marginBottom: 8,
  },
  categoryItem: {
    alignItems: 'center',
    width: 76,
  },
  categoryCircleSmall: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryLabelText: {
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  bannerContainer: {
    paddingHorizontal: 16,
    marginBottom: 22,
  },
  practoBanner: {
    height: 165,
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  dashedCircle: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderStyle: 'dashed',
  },
  practoBannerCopy: {
    flex: 1,
    justifyContent: 'center',
    gap: 8,
    zIndex: 2,
  },
  practoLogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  practoDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00f2fe',
  },
  practoLogoText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  practoBannerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 25,
    marginTop: 4,
    marginBottom: 4,
  },
  practoBannerCta: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  practoBannerCtaText: {
    fontSize: 12,
    fontWeight: '800',
  },
  practoDoctorImage: {
    position: 'absolute',
    right: -37,
    bottom: -47,
    height: 247,
    width: 221,
    resizeMode: 'contain',
    zIndex: 1,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#12b886',
  },
  testCard: {
    padding: 14,
    borderRadius: 20,
  },
  testHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  testInfo: {
    flex: 1,
  },
  testName: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  testParams: {
    fontSize: 13,
    fontWeight: '600',
  },
  homeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#f2fcf9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  homeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#12b886',
  },
  testMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
  },
  discountBadge: {
    backgroundColor: '#fff1f2',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  discountText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#e11d48',
  },
  testFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  priceColumn: {
    flex: 1,
  },
  oldPrice: {
    fontSize: 12,
    fontWeight: '600',
    textDecorationLine: 'line-through',
    marginBottom: 1,
  },
  price: {
    fontSize: 16,
    fontWeight: '900',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  addBtn: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 10,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
  infoSection: {
    marginTop: 8,
  },
  infoCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 20,
    gap: 16,
    alignItems: 'center',
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  infoDesc: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
  },
  switcherContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
    marginTop: 8,
  },
  capsuleSwitcher: {
    flexDirection: 'row',
    padding: 6,
    borderRadius: 30,
    borderWidth: 1,
  },
  switcherTab: {
    flex: 1,
    flexDirection: 'row',
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  switcherText: {
    fontSize: 14,
    fontWeight: '900',
  },
  listingContainer: {
    gap: 24,
  },
  listingProfileCard: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.02)',
  },
  listingCoverWrap: {
    height: 90,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  listingCoverBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  listingCoverBadgeText: {
    color: '#fff',
    fontSize: 8.5,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  listingAvatarWrap: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    alignSelf: 'center',
    marginTop: -35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  listingAvatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  listingProfileContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    alignItems: 'center',
  },
  listingProfileTitle: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  listingProfileSubtitle: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
    textAlign: 'center',
    opacity: 0.8,
  },
  listingProfileDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    gap: 12,
  },
  listingProfileDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  listingProfileDetailText: {
    fontSize: 12,
    fontWeight: '800',
  },
  listingProfileDetailDivider: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
});
