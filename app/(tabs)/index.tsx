import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Dimensions, Switch, Platform } from 'react-native';
import Animated, { FadeInDown, FadeInRight, Layout, ZoomIn, useSharedValue, useAnimatedStyle, withSpring, withRepeat, withSequence, withTiming, Easing } from 'react-native-reanimated';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as LucideIcons from 'lucide-react-native';
import {
  BadgeCheck,
  Building2,
  CalendarClock,
  ChevronRight,
  Hospital,
  MapPin,
  Search,
  ShieldPlus,
  Globe,
  Stethoscope,
  Leaf,
  Droplets,
  Microscope,
  Mic,
  ChevronDown,
  ShoppingBag,
  Wallet,
  Filter,
  ArrowRight,
  CircleDot,
  Clock,
  Navigation,
  Star,
  X,
  Activity,
  Heart,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/hooks/useTheme';
import { HEALTH_SYSTEMS, hospitals, doctors, SERVICE_CATEGORIES, CARE_CIRCLE } from '@/constants/health';
import * as Location from 'expo-location';
import Svg, { Path, Rect } from 'react-native-svg';

const { width } = Dimensions.get('window');
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const GASTRO_IMG = require('../../assets/clinical/gastro.png');
const CARDIO_IMG = require('../../assets/clinical/cardio.png');
const PULMO_IMG = require('../../assets/clinical/pulmo.png');
const FAMILY_BANNER_IMG = require('../../assets/clinical/family_banner.png');
const INSURANCE_CARD_REAL_IMG = require('../../assets/clinical/insurance_card_real.png');
const BLOOD_CARD_REAL_IMG = require('../../assets/clinical/blood_card_real.png');
const SURGERY_CARD_REAL_IMG = require('../../assets/clinical/surgery_card_real.png');
const GOVT_CARD_REAL_IMG = require('../../assets/clinical/govt_card_real.png');

const IconMap: Record<string, any> = {
  stethoscope: Stethoscope,
  leaf: Leaf,
  droplets: Droplets,
  microscope: Microscope,
};

const INTEGRATED_SERVICES = [
  {
    id: 'srv-insurance',
    name: 'Insurance Hub',
    subtitle: 'Cashless Pre-Auth',
    badge: 'CASHLESS',
    icon: ShieldPlus,
    image: INSURANCE_CARD_REAL_IMG,
    color: '#1e3c72',
    badgeColor: '#1e3c72',
    gradient: ['#1e3c72', '#2a5298'] as const,
    route: '/insurance'
  },
  {
    id: 'srv-blood',
    name: 'Blood Bank',
    subtitle: 'Live Donors',
    badge: 'EMERGENCY',
    icon: Droplets,
    image: BLOOD_CARD_REAL_IMG,
    color: '#800f2f',
    badgeColor: '#800f2f',
    gradient: ['#800f2f', '#5c0620'] as const,
    route: '/blood-bank'
  },
  {
    id: 'srv-surgery',
    name: 'Surgery Clinic',
    subtitle: 'Empanelled Surgeons',
    badge: 'SURGERY',
    icon: Activity,
    image: SURGERY_CARD_REAL_IMG,
    color: '#0d5c75',
    badgeColor: '#0d5c75',
    gradient: ['#0d5c75', '#063f52'] as const,
    route: '/surgery'
  },
  {
    id: 'srv-foreigner',
    name: 'Foreigner Care',
    subtitle: 'Global Medical Tourism',
    badge: 'GLOBAL',
    icon: Globe,
    image: GOVT_CARD_REAL_IMG,
    color: '#3b1b6e',
    badgeColor: '#3b1b6e',
    gradient: ['#3b1b6e', '#230b47'] as const,
    route: '/foreigner-services'
  }
];

const CATEGORIES = [
  { id: 'pulmo', name: 'Pulmonology', image: require('../../assets/clinical/pulmonary.png') },
  { id: 'cardio', name: 'Cardiology', image: require('../../assets/clinical/cardiology.png') },
  { id: 'gynec', name: 'Gynecology', image: require('../../assets/clinical/gynecology.png') },
  { id: 'mental', name: 'Mental Health', image: require('../../assets/clinical/mental_health.png') },
  { id: 'sexual', name: 'Sexual Wellness', image: require('../../assets/clinical/sexual_wellness.png') },
  { id: 'pediatrics', name: 'Pediatrics', image: require('../../assets/clinical/pediatrics.png') },
  { id: 'gastro', name: 'Gastroenterology', image: require('../../assets/clinical/gastroenterology.png') },
  { id: 'allergy', name: 'Food Allergy', image: require('../../assets/clinical/food_allergy.png') },
];

export default function HomeScreen() {
  const { colors, isDark } = useTheme();
  const [urgentMode, setUrgentMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'hospitals' | 'doctors'>('hospitals');
  const [locationName, setLocationName] = useState('FETCHING LOCATION...');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  // Switch animation
  const switchX = useSharedValue(0);
  const pulseValue = useSharedValue(1);

  React.useEffect(() => {
    switchX.value = withSpring(urgentMode ? 18 : 0, { damping: 15 });
  }, [urgentMode]);

  React.useEffect(() => {
    pulseValue.value = withRepeat(
      withSequence(
        withTiming(1.3, { duration: 600 }),
        withTiming(1.0, { duration: 600 })
      ),
      -1,
      true
    );
  }, []);

  const animatedSwitchTrackStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: withTiming(urgentMode ? '#e74c3c' : 'rgba(0,0,0,0.08)', { duration: 200 }),
    };
  });

  const animatedSwitchKnobStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: switchX.value }],
    };
  });

  const animatedPulseStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseValue.value }],
      opacity: urgentMode ? 1 : 0.6,
    };
  });

  // Search Border Rotation animation (Snake Border)
  const borderRotation = useSharedValue(0);

  React.useEffect(() => {
    borderRotation.value = withRepeat(
      withTiming(360, {
        duration: 4000,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, []);

  const animatedRotationStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${borderRotation.value}deg` }],
    };
  });

  const refreshLocation = async () => {
    setLocationName('FETCHING...');
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setLocationName('LOCATION DENIED');
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    let geocode = await Location.reverseGeocodeAsync({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    });

    if (geocode.length > 0) {
      const city = geocode[0].city || geocode[0].district || geocode[0].subregion;
      setLocationName(city ? city.toUpperCase() : 'UNKNOWN LOCATION');
    }
  };

  React.useEffect(() => {
    refreshLocation();
  }, []);

  const CategoryTile = ({ cat, index, colors }: any) => (
    <AnimatedTouchable
      entering={FadeInRight.delay(200 + index * 50).springify()}
      style={styles.categoryTileItem}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        router.push('/spaces');
      }}
    >
      <View style={[styles.categoryCircleSmall, { backgroundColor: colors.surface, overflow: 'hidden', borderWidth: 1.5, borderColor: colors.border }]}>
        <Image source={cat.image} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
      </View>
      <Text style={[styles.categoryNameSmall, { color: colors.text }]}>{cat.name}</Text>
    </AnimatedTouchable>
  );

  return (
    <View style={[styles.screen, { backgroundColor: '#ffffff' }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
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

        {searchFocused && (
          <Animated.View 
            entering={FadeInDown.springify()} 
            style={[styles.searchOverlay, { backgroundColor: colors.background }]}
          >
            <View style={styles.searchOverlayHeader}>
              <Text style={[styles.searchOverlayTitle, { color: colors.text }]}>SEARCH DISCOVERY</Text>
              <TouchableOpacity onPress={() => {
                setSearchFocused(false);
                setSearchQuery('');
              }}>
                <Text style={{ color: colors.accent, fontWeight: '800' }}>CANCEL</Text>
              </TouchableOpacity>
            </View>

            {searchQuery.length === 0 ? (
              <View style={styles.recentSearches}>
                <Text style={[styles.recentTitle, { color: colors.textMuted }]}>POPULAR SPECIALTIES</Text>
                <View style={styles.recentGrid}>
                  {['CARDIOLOGIST', 'GASTRO', 'DERMATOLOGIST', 'PEDIATRICIAN'].map(tag => (
                    <TouchableOpacity 
                      key={tag} 
                      style={[styles.recentTag, { backgroundColor: colors.surface, borderColor: colors.border }]}
                      onPress={() => setSearchQuery(tag)}
                    >
                      <Search size={12} color={colors.textSecondary} />
                      <Text style={[styles.recentTagText, { color: colors.textSecondary }]}>{tag}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ) : (
              <ScrollView style={styles.searchResults}>
                {doctors.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.specialty.toLowerCase().includes(searchQuery.toLowerCase())).map(doc => (
                  <TouchableOpacity 
                    key={doc.id} 
                    style={[styles.searchResultItem, { borderBottomColor: colors.border }]}
                    onPress={() => {
                      setSearchFocused(false);
                      router.push('/doctor-detail?id=' + doc.id);
                    }}
                  >
                    <Image source={{ uri: doc.image }} style={styles.resultImage} />
                    <View style={styles.resultInfo}>
                      <Text style={[styles.resultName, { color: colors.text }]}>{doc.name}</Text>
                      <Text style={[styles.resultSub, { color: colors.textSecondary }]}>{doc.specialty} • {doc.exp}</Text>
                    </View>
                    <ChevronRight size={18} color={colors.textMuted} />
                  </TouchableOpacity>
                ))}
                {hospitals.filter(h => h.name.toLowerCase().includes(searchQuery.toLowerCase())).map(hosp => (
                  <TouchableOpacity 
                    key={hosp.id} 
                    style={[styles.searchResultItem, { borderBottomColor: colors.border }]}
                    onPress={() => {
                      setSearchFocused(false);
                      router.push('/spaces');
                    }}
                  >
                    <View style={styles.resultHospIcon}>
                      <Hospital size={20} color={colors.accent} />
                    </View>
                    <View style={styles.resultInfo}>
                      <Text style={[styles.resultName, { color: colors.text }]}>{hosp.name}</Text>
                      <Text style={[styles.resultSub, { color: colors.textSecondary }]}>{hosp.area} • Clinical Hub</Text>
                    </View>
                    <ChevronRight size={18} color={colors.textMuted} />
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </Animated.View>
        )}

        <View style={styles.bannerContainer}>
          <AnimatedTouchable 
            entering={FadeInDown.delay(180).springify()} 
            activeOpacity={0.92}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/spaces');
            }}
          >
            <LinearGradient
              colors={['#0f2b8f', '#0b1d6b']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.practoBanner}
            >
              {/* Concentric Dashed Background Circles */}
              <View style={[styles.dashedCircle, { width: 220, height: 220, borderRadius: 110, right: -40, bottom: -60 }]} />
              <View style={[styles.dashedCircle, { width: 320, height: 320, borderRadius: 160, right: -90, bottom: -110 }]} />
              
              <View style={styles.practoBannerCopy}>
                {/* Practo-styled Brand Logo */}
                <View style={styles.practoLogoContainer}>
                  <View style={styles.practoDot} />
                  <Text style={styles.practoLogoText}>arogyon</Text>
                  <View style={styles.practoDot} />
                </View>
                
                <Text style={styles.practoBannerTitle}>Explore Arogyon's{"\n"}services & features</Text>
                
                <View style={styles.practoBannerCta}>
                  <Text style={styles.practoBannerCtaText}>Learn More</Text>
                </View>
              </View>

              {/* Absolutely Positioned Clinical Family Graphic */}
              <Image source={FAMILY_BANNER_IMG} style={styles.practoDoctorImage} />
            </LinearGradient>
          </AnimatedTouchable>
        </View>



        {/* Departments Header - Capsule Style */}
        <View style={styles.sectionHeader}>
          <View style={[styles.capsuleHeader, { backgroundColor: colors.surface, borderColor: colors.border }]}>
             <CircleDot size={14} color={colors.accent} fill={colors.accent + '20'} />
             <Text style={[styles.sectionTitle, { color: colors.text }]}>DEPARTMENTS & SPECIALTIES</Text>
          </View>
        </View>

        {/* Categories Grid - Enhanced 2-Row Horizontal Scroll */}
        <View style={styles.categoriesGridContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesGridScroll}
            decelerationRate="fast"
            snapToInterval={width / 4}
          >
            <View style={styles.gridWrapContainer}>
              <View style={styles.gridRow}>
                {CATEGORIES.filter((_, i) => i % 2 === 0).map((cat, index) => (
                  <CategoryTile 
                    key={cat.id} 
                    cat={cat} 
                    index={index} 
                    colors={colors} 
                  />
                ))}
              </View>
              <View style={[styles.gridRow, { marginTop: 16 }]}>
                {CATEGORIES.filter((_, i) => i % 2 !== 0).map((cat, index) => (
                  <CategoryTile 
                    key={cat.id} 
                    cat={cat} 
                    index={index} 
                    colors={colors} 
                  />
                ))}
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContainer}
        >
          <TouchableOpacity style={[styles.filterChip, { borderColor: colors.border }]}>
            <Filter size={14} color={colors.text} />
            <Text style={[styles.filterChipText, { color: colors.text }]}>Filters</Text>
            <ChevronDown size={14} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.filterChip, { borderColor: colors.border }]}>
            <Clock size={14} color={colors.text} />
            <Text style={[styles.filterChipText, { color: colors.text }]}>Near & Fast</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterChip, { borderColor: colors.border }]}
            onPress={() => router.push('/labs')}
          >
            <Navigation size={14} color={colors.text} />
            <Text style={[styles.filterChipText, { color: colors.text }]}>Labs</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.filterChip, { borderColor: colors.border }]}>
            <Text style={[styles.filterChipText, { color: colors.text }]}>New to you</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Integrated Core Hubs - Mini-Banner 2x2 Grid */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text, textTransform: 'uppercase', fontSize: 11, letterSpacing: 1.5, opacity: 0.8 }]}>Core Medical Services</Text>
        </View>

        <View style={styles.grid2x2Container}>
          {INTEGRATED_SERVICES.map((item, index) => {
            const Icon = item.icon;
            return (
              <AnimatedTouchable
                key={item.id}
                entering={FadeInDown.delay(100 + index * 50).springify()}
                style={styles.minimalGridCardContainer}
                onPress={() => {
                  Haptics.selectionAsync();
                  router.push(item.route as any);
                }}
              >
                <LinearGradient
                  colors={item.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.minimalGridCardGradient}
                >
                  {/* Subtle Dashed background circle details */}
                  <View style={[styles.miniDashedCircle, { width: 90, height: 90, borderRadius: 45, right: -15, bottom: -20 }]} />
                  <View style={[styles.miniDashedCircle, { width: 140, height: 140, borderRadius: 70, right: -40, bottom: -45 }]} />
                  
                  <View style={styles.minimalCardCopy}>
                    {/* Badge */}
                    <View style={styles.minimalCardBadgeContainer}>
                      <Text style={[styles.minimalCardBadgeText, { color: item.badgeColor || '#0b1d6b' }]}>{item.badge}</Text>
                    </View>
                    
                    <Text style={styles.minimalCardTitle}>{item.name}</Text>
                    <Text style={styles.minimalCardSubtitle} numberOfLines={1}>{item.subtitle}</Text>
                  </View>

                  {/* Absolute positioned premium real seamless graphic */}
                  <Image source={item.image} style={styles.minimalCardImage} />

                  {/* Absolute positioned Icon representation */}
                  <View style={[styles.minimalCardIconContainer, { backgroundColor: 'rgba(255, 255, 255, 0.15)' }]}>
                    <Icon size={16} color="#fff" />
                  </View>
                </LinearGradient>
              </AnimatedTouchable>
            );
          })}
        </View>

        {/* Feature Toggle Switcher */}
        <View style={styles.switcherContainer}>
            <View style={[styles.capsuleSwitcher, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TouchableOpacity 
                style={[styles.switcherTab, activeTab === 'hospitals' && { backgroundColor: isDark ? '#333' : '#fff', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 }]}
                onPress={() => {
                   setActiveTab('hospitals');
                   Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                 }}
              >
                <Hospital size={16} color={activeTab === 'hospitals' ? colors.accent : colors.textMuted} />
                <Text style={[styles.switcherText, { color: activeTab === 'hospitals' ? colors.text : colors.textMuted }]}>Hospital</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.switcherTab, activeTab === 'doctors' && { backgroundColor: isDark ? '#333' : '#fff', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 }]}
                onPress={() => {
                   setActiveTab('doctors');
                   Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                 }}
              >
                <Stethoscope size={16} color={activeTab === 'doctors' ? colors.accent : colors.textMuted} />
                <Text style={[styles.switcherText, { color: activeTab === 'doctors' ? colors.text : colors.textMuted }]}>Doctor</Text>
              </TouchableOpacity>
            </View>
        </View>

        {/* Main Listing Section - Profile Centered Layout */}
        <View style={styles.listingContainer}>
          {(activeTab === 'hospitals' ? hospitals : doctors).map((item: any, index: number) => (
            <AnimatedTouchable
              key={item.id}
              entering={FadeInDown.delay(100 + index * 100).springify()}
              activeOpacity={0.9}
              style={[styles.listingProfileCard, { backgroundColor: colors.surface }]}
              onPress={() => {
                Haptics.selectionAsync();
                if (activeTab === 'doctors') {
                  router.push('/doctor-detail?id=' + item.id);
                } else {
                  router.push('/spaces');
                }
              }}
            >
              {/* Cover Photo Behind */}
              <View style={styles.listingCoverWrap}>
                <Image 
                  source={{ uri: activeTab === 'hospitals' ? 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80' : 'https://images.unsplash.com/photo-1504813184591-015578c7c900?w=600&q=80' }} 
                  style={[StyleSheet.absoluteFillObject, { resizeMode: 'cover' }]} 
                />
                <View style={styles.listingCoverBadge}>
                  <Text style={styles.listingCoverBadgeText}>
                    {activeTab === 'hospitals' ? 'CLINICAL HUB' : 'EXPERT'}
                  </Text>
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
                  {activeTab === 'hospitals'
                    ? `${item.area.toUpperCase()} • MULTI-SPECIALITY`
                    : `${item.title.toUpperCase()} • ${item.exp.toUpperCase()}`}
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
                      {item.wait || item.time || '10 mins'}
                    </Text>
                  </View>
                </View>
              </View>
            </AnimatedTouchable>
          ))}
        </View>
      </ScrollView>

      {/* Location Management Modal */}
      {showLocationModal && (
        <View style={styles.modalOverlay}>
          <Animated.View entering={FadeInDown.springify()} style={[styles.locationModal, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>SELECT DISCOVERY THEATER</Text>
              <TouchableOpacity onPress={() => setShowLocationModal(false)}>
                <BlurView intensity={20} tint="light" style={styles.closeBtn}>
                   <X size={20} color={colors.text} />
                </BlurView>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={[styles.gpsBtn, { backgroundColor: colors.accent + '15' }]}
              onPress={() => {
                refreshLocation();
                setShowLocationModal(false);
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              }}
            >
              <Navigation size={18} color={colors.accent} />
              <Text style={[styles.gpsBtnText, { color: colors.accent }]}>USE CURRENT GPS LOCATION</Text>
            </TouchableOpacity>

            <View style={styles.popularRow}>
              <Text style={[styles.popularTitle, { color: colors.textMuted }]}>POPULAR HUBS</Text>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cityGrid}>
              {['HYDERABAD', 'TIRUPATI', 'BENGALURU', 'CHENNAI', 'DELHI'].map((city) => (
                <TouchableOpacity 
                   key={city}
                   style={[styles.cityChip, { borderColor: colors.border }]}
                   onPress={() => {
                    setLocationName(city);
                    setShowLocationModal(false);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                >
                  <Building2 size={16} color={colors.textSecondary} />
                  <Text style={[styles.cityChipText, { color: colors.textSecondary }]}>{city}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>
          <TouchableOpacity 
            style={StyleSheet.absoluteFillObject} 
            activeOpacity={1} 
            onPress={() => setShowLocationModal(false)}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: 120 },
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
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
    zIndex: 9999,
  },
  locationModal: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: 40,
    zIndex: 10000,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 2,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  gpsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: 12,
    gap: 10,
    marginBottom: 24,
  },
  gpsBtnText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  popularRow: {
    marginBottom: 16,
  },
  popularTitle: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  cityGrid: {
    gap: 12,
  },
  cityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  cityChipText: {
    fontSize: 12,
    fontWeight: '800',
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
    paddingHorizontal: 6,
    paddingVertical: 5,
  },
  pulsingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  customSwitchTrack: {
    width: 38,
    height: 20,
    borderRadius: 10,
    padding: 2,
    justifyContent: 'center',
  },
  customSwitchKnob: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 2,
  },
  glowBlob: {
    position: 'absolute',
    borderRadius: 999,
  },
  snakeBorderContainer: {
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0878d9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  rotatingGradient: {
    position: 'absolute',
    width: width * 1.5,
    height: width * 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroSearchWhiteInner: {
    position: 'absolute',
    top: 1.5,
    left: 1.5,
    right: 1.5,
    bottom: 1.5,
    borderRadius: 22.5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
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
    color: '#0f2b8f',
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

  sectionHeader: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '800',
  },
  capsuleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoriesGridContainer: {
    marginBottom: 24,
  },
  categoriesGridScroll: {
    paddingHorizontal: 16,
  },
  gridWrapContainer: {
    flexDirection: 'column',
  },
  gridRow: {
    flexDirection: 'row',
  },
  categoryTileItem: {
    alignItems: 'center',
    width: (width - 32) / 4,
  },
  categoryCircleSmall: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryNameSmall: {
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  filtersContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
    gap: 10,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    gap: 6,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  grid2x2Container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 28,
  },
  minimalGridCardContainer: {
    width: (width - 32 - 12) / 2,
    height: 112,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  minimalGridCardGradient: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
  },
  miniDashedCircle: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderStyle: 'dashed',
  },
  minimalCardCopy: {
    flex: 1,
    justifyContent: 'space-between',
    zIndex: 2,
  },
  minimalCardBadgeContainer: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  minimalCardBadgeText: {
    fontSize: 7,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  minimalCardTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '900',
    marginTop: 4,
  },
  minimalCardSubtitle: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 8.5,
    fontWeight: '700',
    maxWidth: '85%',
  },
  minimalCardCta: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
  },
  minimalCardCtaText: {
    fontSize: 8.5,
    fontWeight: '900',
  },
  minimalCardIconContainer: {
    position: 'absolute',
    right: 8,
    top: 8,
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  minimalCardImage: {
    position: 'absolute',
    right: -12,
    bottom: -16,
    width: 96,
    height: 96,
    resizeMode: 'contain',
    zIndex: 1,
  },
  recommendedContainer: {
    paddingLeft: 16,
    gap: 16,
    marginBottom: 32,
  },
  premiumRecommendedCard: {
    width: 170,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.02)',
  },
  premiumImageContainer: {
    height: 110,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  premiumImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  recommendedRatingPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  recommendedRatingText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
  },
  recommendedCategoryBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  recommendedCategoryText: {
    color: '#000',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  premiumCardContent: {
    padding: 10,
  },
  premiumRecommendedTitle: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  premiumRecommendedSubtitle: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
    opacity: 0.7,
  },
  premiumRecommendedMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  metaRowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  premiumRecommendedMetaText: {
    fontSize: 9,
    fontWeight: '800',
  },
  premiumRecommendedFee: {
    fontSize: 10,
    fontWeight: '900',
  },
  serviceSquaresRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    gap: 8,
    marginBottom: 32,
  },
  serviceSquare: {
    width: (width - 28 - 24) / 4,
    aspectRatio: 0.9,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  squareIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  squareLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#444',
  },
  switcherContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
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
    paddingHorizontal: 16,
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

  searchOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 20,
  },
  searchOverlayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  searchOverlayTitle: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
  },
  recentSearches: {
    marginTop: 20,
  },
  recentTitle: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  recentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  recentTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
  },
  recentTagText: {
    fontSize: 12,
    fontWeight: '700',
  },
  searchResults: {
    flex: 1,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    gap: 16,
  },
  resultImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  resultHospIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultInfo: {
    flex: 1,
  },
  resultName: {
    fontSize: 15,
    fontWeight: '800',
  },
  resultSub: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
});
