import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Dimensions, Switch, Platform } from 'react-native';
import Animated, { 
  FadeInDown, 
  FadeInRight, 
  Layout, 
  ZoomIn, 
  useSharedValue, 
  useAnimatedStyle, 
  useAnimatedScrollHandler, 
  interpolate, 
  Extrapolation,
  withSpring, 
  withRepeat, 
  withSequence, 
  withTiming, 
  Easing 
} from 'react-native-reanimated';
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
  Apple,
  Sparkles,
  Music,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/hooks/useTheme';
import { HEALTH_SYSTEMS, hospitals, doctors, others, SERVICE_CATEGORIES, CARE_CIRCLE, services } from '@/constants/health';
import * as Location from 'expo-location';
import Svg, { Path, Rect } from 'react-native-svg';

const { width } = Dimensions.get('window');
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const CARD_WIDTH = width - 48;
const CARD_MARGIN = 8;
const SNAP_INTERVAL = CARD_WIDTH + CARD_MARGIN * 2;

const GASTRO_IMG = require('../../assets/clinical/gastro.png');
const CARDIO_IMG = require('../../assets/clinical/cardio.png');
const PULMO_IMG = require('../../assets/clinical/pulmo.png');
const FAMILY_BANNER_IMG = require('../../assets/clinical/family_banner.png');
const INSURANCE_CARD_REAL_IMG = require('../../assets/clinical/insurance_real.png');
const BLOOD_CARD_REAL_IMG = require('../../assets/clinical/blood_bank_real.png');
const SURGERY_CARD_REAL_IMG = require('../../assets/clinical/surgery_real.png');
const GOVT_CARD_REAL_IMG = require('../../assets/clinical/foreigner_care_real.png');

const TAB_HOSPITALS_IMG = require('../../assets/clinical/tab_hospitals.png');
const TAB_DOCTORS_IMG = require('../../assets/clinical/tab_doctors.png');
const TAB_WELLNESS_IMG = require('../../assets/clinical/tab_wellness.png');
const TAB_DIETITIANS_IMG = require('../../assets/clinical/tab_dietitians.png');
const TAB_GYMS_IMG = require('../../assets/clinical/tab_gyms.png');
const TAB_YOGA_IMG = require('../../assets/clinical/tab_yoga.png');

const BANNERS_DATA = [
  {
    id: 1,
    title: "Explore Arogyon's\nservices & features",
    cta: "Learn More",
    colors: ['#0f2b8f', '#0b1d6b'],
    image: FAMILY_BANNER_IMG,
    route: '/spaces',
  },
  {
    id: 2,
    title: "Instant Lab Tests\n& Health Checkups",
    cta: "Book Now",
    colors: ['#800f2f', '#4c0519'],
    image: BLOOD_CARD_REAL_IMG,
    route: '/spaces',
  },
  {
    id: 3,
    title: "Connect with\nTop Doctors 24/7",
    cta: "Consult Now",
    colors: ['#005f73', '#0a9396'],
    image: TAB_DOCTORS_IMG,
    route: '/spaces',
  }
];

const FolderTabBg = ({ 
  active, 
  color, 
  strokeColor 
}: { 
  active: boolean; 
  color: string; 
  strokeColor: string; 
}) => {
  const W = 120;
  const H = active ? 136 : 116;
  
  // Mathematical curve parameters for perfect tangent alignment
  const f = 8;       // Bottom flare horizontal start offset
  const rt = 10;     // Top corner radius
  const rb = 10;     // Bottom corner radius
  const k = 0.12;    // Side slope factor (inverse slope dx/dy)
  
  const dy = H - rb - rt;
  const dx = k * dy;
  
  const c1 = f;
  const x1 = c1 + rb * k;
  const y1 = H - rb;
  
  const x2 = x1 + dx;
  const y2 = rt;
  
  const c2 = x2 + rt * k;
  const x3 = c2 + rt;

  const dFill = `M 0,${H} ` +
                `Q ${c1},${H} ${x1},${y1} ` +
                `L ${x2},${y2} ` +
                `Q ${c2},0 ${x3},0 ` +
                `L ${W - x3},0 ` +
                `Q ${W - c2},0 ${W - x2},${y2} ` +
                `L ${W - x1},${y1} ` +
                `Q ${W - c1},${H} ${W},${H} ` +
                `Z`;

  const dStroke = `M 0,${H} ` +
                  `Q ${c1},${H} ${x1},${y1} ` +
                  `L ${x2},${y2} ` +
                  `Q ${c2},0 ${x3},0 ` +
                  `L ${W - x3},0 ` +
                  `Q ${W - c2},0 ${W - x2},${y2} ` +
                  `L ${W - x1},${y1} ` +
                  `Q ${W - c1},${H} ${W},${H}`;

  return (
    <Svg 
      width="100%" 
      height="100%" 
      viewBox={`0 0 ${W} ${H}`} 
      preserveAspectRatio="none"
      style={StyleSheet.absoluteFillObject}
    >
      <Path d={dFill} fill={color} />
      <Path d={dStroke} fill="none" stroke={strokeColor} strokeWidth={1.5} />
    </Svg>
  );
};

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
  const [activeTab, setActiveTab] = useState<'hospitals' | 'doctors' | 'wellness' | 'dietitians' | 'gyms' | 'yoga'>('hospitals');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  
  const switcherScrollRef = React.useRef<ScrollView>(null);
  
  const centerTab = (index: number) => {
    const tabCenter = 16 + index * 112 + 60;
    const targetX = tabCenter - width / 2;
    switcherScrollRef.current?.scrollTo({ x: targetX, animated: true });
  };
  
  React.useEffect(() => {
    const tabs: ('hospitals' | 'doctors' | 'wellness' | 'dietitians' | 'gyms' | 'yoga')[] = [
      'hospitals', 'doctors', 'wellness', 'dietitians', 'gyms', 'yoga'
    ];
    const index = tabs.indexOf(activeTab);
    if (index !== -1) {
      setTimeout(() => centerTab(index), 100);
    }
  }, [activeTab]);
  const [locationName, setLocationName] = useState('FETCHING LOCATION...');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  // Carousel scroll position tracking
  const scrollX = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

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

  const getListItems = () => {
    let items: any[] = [];
    if (activeTab === 'hospitals') {
      items = hospitals;
      if (selectedFilter === 'open') {
        items = items.filter(h => h.time.toLowerCase().includes('24x7') || h.time.toLowerCase().includes('always') || h.isEmergency);
      } else if (selectedFilter === 'emergency') {
        items = items.filter(h => h.isEmergency);
      }
    } else if (activeTab === 'doctors') {
      items = doctors;
      if (selectedFilter === 'rated') {
        items = items.filter(d => parseFloat(d.rating) >= 4.9);
      } else if (selectedFilter === 'avail') {
        items = items.filter(d => parseInt(d.wait) <= 10);
      }
    } else if (activeTab === 'wellness') {
      items = others;
      if (selectedFilter === 'diet') {
        items = items.filter(o => o.specialty.toLowerCase().includes('diet'));
      } else if (selectedFilter === 'yoga') {
        items = items.filter(o => o.specialty.toLowerCase().includes('ayurveda') || o.tag.toLowerCase().includes('wellness') || o.tag.toLowerCase().includes('holistic') || o.specialty.toLowerCase().includes('yoga') || o.specialty.toLowerCase().includes('pilates'));
      } else if (selectedFilter === 'gyms') {
        items = items.filter(o => o.specialty.toLowerCase().includes('gym') || o.specialty.toLowerCase().includes('fitness') || o.specialty.toLowerCase().includes('weight'));
      } else if (selectedFilter === 'dance') {
        items = items.filter(o => o.specialty.toLowerCase().includes('dance') || o.tag.toLowerCase().includes('zumba') || o.tag.toLowerCase().includes('cardio'));
      }
    } else if (activeTab === 'dietitians') {
      items = others.filter(o => o.specialty.toLowerCase().includes('diet') || o.specialty.toLowerCase().includes('nutrition'));
      if (selectedFilter === 'clinical') {
        items = items.filter(o => !o.specialty.toLowerCase().includes('ayurveda'));
      } else if (selectedFilter === 'ayurveda') {
        items = items.filter(o => o.specialty.toLowerCase().includes('ayurveda'));
      }
    } else if (activeTab === 'gyms') {
      items = others.filter(o => o.specialty.toLowerCase().includes('gym') || o.specialty.toLowerCase().includes('fitness') || o.specialty.toLowerCase().includes('weight'));
      if (selectedFilter === 'gym') {
        items = items.filter(o => o.specialty.toLowerCase().includes('gym'));
      } else if (selectedFilter === 'coach') {
        items = items.filter(o => o.specialty.toLowerCase().includes('weight') || o.specialty.toLowerCase().includes('fitness'));
      }
    } else if (activeTab === 'yoga') {
      items = others.filter(o => o.specialty.toLowerCase().includes('yoga') || o.specialty.toLowerCase().includes('dance') || o.specialty.toLowerCase().includes('zumba') || o.specialty.toLowerCase().includes('meditation'));
      if (selectedFilter === 'yoga') {
        items = items.filter(o => o.specialty.toLowerCase().includes('yoga') || o.specialty.toLowerCase().includes('meditation'));
      } else if (selectedFilter === 'zumba') {
        items = items.filter(o => o.specialty.toLowerCase().includes('zumba') || o.specialty.toLowerCase().includes('dance'));
      }
    }
    return items;
  };

  const getFilters = () => {
    if (activeTab === 'hospitals') {
      return [
        { id: 'all', label: 'Filters', icon: Filter, hasDropdown: true },
        { id: 'near', label: 'Near & Fast', icon: Clock },
        { id: 'open', label: 'Open 24/7', icon: Navigation },
        { id: 'emergency', label: 'Emergency Desk', icon: Building2 },
      ];
    }
    if (activeTab === 'doctors') {
      return [
        { id: 'all', label: 'Filters', icon: Filter, hasDropdown: true },
        { id: 'rated', label: 'Highly Rated', icon: Star },
        { id: 'avail', label: 'Available Today', icon: Clock },
        { id: 'clinical', label: 'Clinical Desk', icon: Stethoscope },
      ];
    }
    if (activeTab === 'wellness') {
      return [
        { id: 'all', label: 'Filters', icon: Filter, hasDropdown: true },
        { id: 'diet', label: 'Nutrition & Diet', icon: Apple },
        { id: 'yoga', label: 'Yoga & Pilates', icon: Sparkles },
        { id: 'gyms', label: 'Gyms & Fitness', icon: Activity },
        { id: 'dance', label: 'Dance & Zumba', icon: Music },
      ];
    }
    if (activeTab === 'dietitians') {
      return [
        { id: 'all', label: 'Filters', icon: Filter, hasDropdown: true },
        { id: 'clinical', label: 'Clinical Nutrition', icon: Apple },
        { id: 'ayurveda', label: 'Ayurvedic Diet', icon: Leaf },
      ];
    }
    if (activeTab === 'gyms') {
      return [
        { id: 'all', label: 'Filters', icon: Filter, hasDropdown: true },
        { id: 'gym', label: 'Fitness Centers', icon: Building2 },
        { id: 'coach', label: 'Strength Coaches', icon: Activity },
      ];
    }
    if (activeTab === 'yoga') {
      return [
        { id: 'all', label: 'Filters', icon: Filter, hasDropdown: true },
        { id: 'yoga', label: 'Yoga Teachers', icon: Sparkles },
        { id: 'zumba', label: 'Zumba & Dance', icon: Music },
      ];
    }
    return [];
  };

  const getCoverImage = () => {
    if (activeTab === 'hospitals') return 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80';
    if (activeTab === 'doctors') return 'https://images.unsplash.com/photo-1504813184591-015578c7c900?w=600&q=80';
    if (activeTab === 'wellness') return 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80';
    if (activeTab === 'dietitians') return 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&q=80';
    if (activeTab === 'gyms') return 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80';
    return 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80';
  };

  const getCoverBadge = () => {
    if (activeTab === 'hospitals') return 'CLINICAL HUB';
    if (activeTab === 'doctors') return 'EXPERT';
    if (activeTab === 'wellness') return 'WELLNESS';
    if (activeTab === 'dietitians') return 'NUTRITIONIST';
    if (activeTab === 'gyms') return 'FITNESS HUB';
    return 'YOGA & DANCE';
  };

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
                {[...doctors, ...others].filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.specialty.toLowerCase().includes(searchQuery.toLowerCase())).map(doc => (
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

        <View style={styles.carouselContainer}>
          <Animated.ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={SNAP_INTERVAL}
            snapToAlignment="center"
            contentContainerStyle={styles.carouselScroll}
            onScroll={scrollHandler}
            scrollEventThrottle={16}
          >
            {BANNERS_DATA.map((banner, index) => {
              const animatedStyle = useAnimatedStyle(() => {
                const inputRange = [
                  (index - 1) * SNAP_INTERVAL,
                  index * SNAP_INTERVAL,
                  (index + 1) * SNAP_INTERVAL
                ];

                const scale = interpolate(
                  scrollX.value,
                  inputRange,
                  [0.92, 1.0, 0.92],
                  Extrapolation.CLAMP
                );

                const opacity = interpolate(
                  scrollX.value,
                  inputRange,
                  [0.7, 1.0, 0.7],
                  Extrapolation.CLAMP
                );

                const rotate = interpolate(
                  scrollX.value,
                  inputRange,
                  [2, 0, -2],
                  Extrapolation.CLAMP
                );

                return {
                  transform: [
                    { scale },
                    { rotate: `${rotate}deg` }
                  ],
                  opacity,
                };
              });

              return (
                <Animated.View
                  key={banner.id}
                  style={[styles.carouselCard, animatedStyle]}
                >
                  <AnimatedTouchable
                    activeOpacity={0.92}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      router.push(banner.route as any);
                    }}
                    style={StyleSheet.absoluteFill}
                  >
                    <LinearGradient
                      colors={banner.colors as [string, string]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.bannerGradient}
                    >
                      {/* Concentric Dashed Background Circles */}
                      <View style={[styles.dashedCircle, { width: 220, height: 220, borderRadius: 110, right: -40, bottom: -60 }]} />
                      <View style={[styles.dashedCircle, { width: 320, height: 320, borderRadius: 160, right: -90, bottom: -110 }]} />
                      
                      <View style={styles.practoBannerCopy}>
                        {/* Brand Logo */}
                        <View style={styles.practoLogoContainer}>
                          <View style={styles.practoDot} />
                          <Text style={styles.practoLogoText}>arogyon</Text>
                          <View style={styles.practoDot} />
                        </View>
                        
                        <Text style={styles.practoBannerTitle}>{banner.title}</Text>
                        
                        <View style={styles.practoBannerCta}>
                          <Text style={[styles.practoBannerCtaText, { color: banner.colors[0] }]}>{banner.cta}</Text>
                        </View>
                      </View>

                      {/* Absolutely Positioned Clinical Graphic */}
                      <Image source={banner.image} style={styles.practoDoctorImage} />
                    </LinearGradient>
                  </AnimatedTouchable>
                </Animated.View>
              );
            })}
          </Animated.ScrollView>

          {/* Dynamic Pagination Dots */}
          <View style={styles.paginationContainer}>
            {BANNERS_DATA.map((_, index) => {
              const dotAnimatedStyle = useAnimatedStyle(() => {
                const inputRange = [
                  (index - 1) * SNAP_INTERVAL,
                  index * SNAP_INTERVAL,
                  (index + 1) * SNAP_INTERVAL
                ];

                const widthValue = interpolate(
                  scrollX.value,
                  inputRange,
                  [8, 24, 8],
                  Extrapolation.CLAMP
                );

                const opacityValue = interpolate(
                  scrollX.value,
                  inputRange,
                  [0.4, 1.0, 0.4],
                  Extrapolation.CLAMP
                );

                return {
                  width: widthValue,
                  opacity: opacityValue,
                };
              });

              return (
                <Animated.View
                  key={index}
                  style={[
                    styles.paginationDot,
                    { backgroundColor: colors.accent },
                    dotAnimatedStyle,
                  ]}
                />
              );
            })}
          </View>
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
                <Image source={item.image} style={{ ...StyleSheet.absoluteFillObject, width: '100%', height: '100%', resizeMode: 'cover' }} />
                <LinearGradient
                  colors={[`${item.gradient[0]}D9`, `${item.gradient[1]}E6`]}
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

                  {/* Absolute positioned Icon representation */}
                  <View style={[styles.minimalCardIconContainer, { backgroundColor: 'rgba(255, 255, 255, 0.15)' }]}>
                    <Icon size={16} color="#fff" />
                  </View>
                </LinearGradient>
              </AnimatedTouchable>
            );
          })}
        </View>

        {/* Premium Folder-style Switcher Carousel */}
        <View style={styles.premiumSwitcherRowContainer}>
          <ScrollView
            ref={switcherScrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.premiumSwitcherScrollContent}
            style={styles.premiumSwitcherScrollView}
          >
            {/* Base line that goes behind active tab, but in front of inactive tabs */}
            <View 
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 120 * 6 + 32, // line covers full width of 6 tabs with padding
                height: 1.5,
                backgroundColor: colors.border,
                zIndex: 5,
              }}
            />

            {/* HOSPITALS */}
            <TouchableOpacity 
              activeOpacity={0.9}
              style={[
                styles.premiumTabCard,
                activeTab === 'hospitals' ? styles.premiumTabActive : styles.premiumTabInactive,
              ]}
              onPress={() => {
                setActiveTab('hospitals');
                setSelectedFilter('all');
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              }}
            >
              <FolderTabBg 
                active={activeTab === 'hospitals'} 
                color={activeTab === 'hospitals' ? colors.surface : (isDark ? '#0c1618' : '#f5f8fa')} 
                strokeColor={colors.border} 
              />
              <View style={activeTab === 'hospitals' ? styles.tabImageContainerActive : styles.tabImageContainer}>
                <Image source={TAB_HOSPITALS_IMG} style={styles.tabIllustration} />
              </View>
              <Text style={[
                styles.premiumTabText, 
                { 
                  color: activeTab === 'hospitals' ? colors.text : colors.textSecondary,
                  fontWeight: activeTab === 'hospitals' ? '900' : '700',
                  fontSize: activeTab === 'hospitals' ? 14 : 12.5,
                }
              ]}>
                Hospitals
              </Text>
            </TouchableOpacity>

            {/* DOCTORS */}
            <TouchableOpacity 
              activeOpacity={0.9}
              style={[
                styles.premiumTabCard,
                activeTab === 'doctors' ? styles.premiumTabActive : styles.premiumTabInactive,
              ]}
              onPress={() => {
                setActiveTab('doctors');
                setSelectedFilter('all');
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              }}
            >
              <FolderTabBg 
                active={activeTab === 'doctors'} 
                color={activeTab === 'doctors' ? colors.surface : (isDark ? '#0c1618' : '#f5f8fa')} 
                strokeColor={colors.border} 
              />
              <View style={activeTab === 'doctors' ? styles.tabImageContainerActive : styles.tabImageContainer}>
                <Image source={TAB_DOCTORS_IMG} style={styles.tabIllustration} />
              </View>
              <Text style={[
                styles.premiumTabText, 
                { 
                  color: activeTab === 'doctors' ? colors.text : colors.textSecondary,
                  fontWeight: activeTab === 'doctors' ? '900' : '700',
                  fontSize: activeTab === 'doctors' ? 14 : 12.5,
                }
              ]}>
                Doctors
              </Text>
            </TouchableOpacity>

            {/* WELLNESS */}
            <TouchableOpacity 
              activeOpacity={0.9}
              style={[
                styles.premiumTabCard,
                activeTab === 'wellness' ? styles.premiumTabActive : styles.premiumTabInactive,
              ]}
              onPress={() => {
                setActiveTab('wellness');
                setSelectedFilter('all');
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              }}
            >
              <FolderTabBg 
                active={activeTab === 'wellness'} 
                color={activeTab === 'wellness' ? colors.surface : (isDark ? '#0c1618' : '#f5f8fa')} 
                strokeColor={colors.border} 
              />
              <View style={activeTab === 'wellness' ? styles.tabImageContainerActive : styles.tabImageContainer}>
                <Image source={TAB_WELLNESS_IMG} style={styles.tabIllustration} />
              </View>
              <Text style={[
                styles.premiumTabText, 
                { 
                  color: activeTab === 'wellness' ? colors.text : colors.textSecondary,
                  fontWeight: activeTab === 'wellness' ? '900' : '700',
                  fontSize: activeTab === 'wellness' ? 14 : 12.5,
                }
              ]}>
                Wellness
              </Text>
            </TouchableOpacity>

            {/* DIETITIANS */}
            <TouchableOpacity 
              activeOpacity={0.9}
              style={[
                styles.premiumTabCard,
                activeTab === 'dietitians' ? styles.premiumTabActive : styles.premiumTabInactive,
              ]}
              onPress={() => {
                setActiveTab('dietitians');
                setSelectedFilter('all');
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              }}
            >
              <FolderTabBg 
                active={activeTab === 'dietitians'} 
                color={activeTab === 'dietitians' ? colors.surface : (isDark ? '#0c1618' : '#f5f8fa')} 
                strokeColor={colors.border} 
              />
              <View style={activeTab === 'dietitians' ? styles.tabImageContainerActive : styles.tabImageContainer}>
                <Image source={TAB_DIETITIANS_IMG} style={styles.tabIllustration} />
              </View>
              <Text style={[
                styles.premiumTabText, 
                { 
                  color: activeTab === 'dietitians' ? colors.text : colors.textSecondary,
                  fontWeight: activeTab === 'dietitians' ? '900' : '700',
                  fontSize: activeTab === 'dietitians' ? 14 : 12.5,
                }
              ]}>
                Dietitians
              </Text>
            </TouchableOpacity>

            {/* GYMS */}
            <TouchableOpacity 
              activeOpacity={0.9}
              style={[
                styles.premiumTabCard,
                activeTab === 'gyms' ? styles.premiumTabActive : styles.premiumTabInactive,
              ]}
              onPress={() => {
                setActiveTab('gyms');
                setSelectedFilter('all');
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              }}
            >
              <FolderTabBg 
                active={activeTab === 'gyms'} 
                color={activeTab === 'gyms' ? colors.surface : (isDark ? '#0c1618' : '#f5f8fa')} 
                strokeColor={colors.border} 
              />
              <View style={activeTab === 'gyms' ? styles.tabImageContainerActive : styles.tabImageContainer}>
                <Image source={TAB_GYMS_IMG} style={styles.tabIllustration} />
              </View>
              <Text style={[
                styles.premiumTabText, 
                { 
                  color: activeTab === 'gyms' ? colors.text : colors.textSecondary,
                  fontWeight: activeTab === 'gyms' ? '900' : '700',
                  fontSize: activeTab === 'gyms' ? 14 : 12.5,
                }
              ]}>
                Gyms
              </Text>
            </TouchableOpacity>

            {/* YOGA */}
            <TouchableOpacity 
              activeOpacity={0.9}
              style={[
                styles.premiumTabCard,
                activeTab === 'yoga' ? styles.premiumTabActive : styles.premiumTabInactive,
              ]}
              onPress={() => {
                setActiveTab('yoga');
                setSelectedFilter('all');
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              }}
            >
              <FolderTabBg 
                active={activeTab === 'yoga'} 
                color={activeTab === 'yoga' ? colors.surface : (isDark ? '#0c1618' : '#f5f8fa')} 
                strokeColor={colors.border} 
              />
              <View style={activeTab === 'yoga' ? styles.tabImageContainerActive : styles.tabImageContainer}>
                <Image source={TAB_YOGA_IMG} style={styles.tabIllustration} />
              </View>
              <Text style={[
                styles.premiumTabText, 
                { 
                  color: activeTab === 'yoga' ? colors.text : colors.textSecondary,
                  fontWeight: activeTab === 'yoga' ? '900' : '700',
                  fontSize: activeTab === 'yoga' ? 14 : 12.5,
                }
              ]}>
                Yoga
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Premium Filter Chips — Minimal Strip */}
        <View style={[styles.filterStripContainer, { backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#f6f7f9' }]}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterStripScroll}
          >
            {getFilters().map((filter, filterIndex) => {
              const FilterIcon = filter.icon;
              const isSelected = selectedFilter === filter.id;
              const isFilterBtn = filter.hasDropdown;
              return (
                <TouchableOpacity
                  key={filter.id}
                  activeOpacity={0.75}
                  style={[
                    isFilterBtn ? styles.filterMasterBtn : styles.filterPill,
                    isFilterBtn
                      ? {
                          backgroundColor: isDark ? '#1e1e1e' : '#fff',
                          borderColor: isDark ? '#333' : '#dde0e4',
                        }
                      : isSelected
                        ? {
                            backgroundColor: '#111',
                            borderColor: '#111',
                          }
                        : {
                            backgroundColor: isDark ? '#1a1a1a' : '#fff',
                            borderColor: isDark ? '#333' : '#dde0e4',
                          },
                  ]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setSelectedFilter(filter.id);
                  }}
                >
                  {isSelected && !isFilterBtn && (
                    <View style={styles.filterActiveDot} />
                  )}
                  <FilterIcon
                    size={isFilterBtn ? 15 : 14}
                    color={isSelected && !isFilterBtn ? '#fff' : isDark ? '#aaa' : '#555'}
                    strokeWidth={isSelected && !isFilterBtn ? 2.5 : 1.8}
                  />
                  <Text
                    style={[
                      isFilterBtn ? styles.filterMasterText : styles.filterPillText,
                      {
                        color: isSelected && !isFilterBtn
                          ? '#fff'
                          : isDark ? '#ccc' : '#333',
                      },
                    ]}
                  >
                    {filter.label}
                  </Text>
                  {isFilterBtn && (
                    <View style={[styles.filterDropdownIcon, { backgroundColor: isDark ? '#2a2a2a' : '#f0f1f3' }]}>
                      <ChevronDown size={11} color={isDark ? '#aaa' : '#666'} />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Main Listing Section - Profile Centered Layout */}
        <View style={styles.listingContainer}>
          {getListItems().map((item: any, index: number) => {
            // DEFAULT CARD FOR HOSPITALS, DOCTORS, WELLNESS, DIETITIANS, GYMS, YOGA
            return (
              <AnimatedTouchable
                key={item.id}
                entering={FadeInDown.delay(100 + index * 100).springify()}
                activeOpacity={0.9}
                style={[styles.listingProfileCard, { backgroundColor: colors.surface }]}
                onPress={() => {
                  Haptics.selectionAsync();
                  if (activeTab === 'doctors' || activeTab === 'wellness' || activeTab === 'dietitians' || activeTab === 'gyms' || activeTab === 'yoga') {
                    router.push('/doctor-detail?id=' + item.id);
                  } else {
                    router.push('/spaces');
                  }
                }}
              >
                {/* Cover Photo Behind */}
                <View style={styles.listingCoverWrap}>
                  <Image 
                    source={{ uri: getCoverImage() }} 
                    style={[StyleSheet.absoluteFillObject, { resizeMode: 'cover' }]} 
                  />
                  <View style={styles.listingCoverBadge}>
                    <Text style={styles.listingCoverBadgeText}>
                      {getCoverBadge()}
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
            );
          })}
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
  carouselContainer: {
    marginBottom: 22,
  },
  carouselScroll: {
    paddingHorizontal: 16, // So first card centers: (24 - CARD_MARGIN) = 16
    paddingVertical: 10,   // to avoid clipping rotated/shadowed cards
  },
  carouselCard: {
    width: CARD_WIDTH,
    height: 165,
    marginHorizontal: CARD_MARGIN,
    borderRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
    backgroundColor: '#fff', // to prevent shadow clipping issues
    overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
  },
  bannerGradient: {
    flex: 1,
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
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  paginationDot: {
    height: 8,
    borderRadius: 4,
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
  filterStripContainer: {
    marginHorizontal: 12,
    marginBottom: 20,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 2,
  },
  filterStripScroll: {
    paddingHorizontal: 6,
    gap: 8,
    alignItems: 'center',
  },
  filterMasterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 6,
    height: 38,
    borderRadius: 12,
    borderWidth: 1.2,
    gap: 7,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  filterMasterText: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  filterDropdownIcon: {
    width: 24,
    height: 24,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 36,
    borderRadius: 20,
    borderWidth: 1.2,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  filterPillText: {
    fontSize: 12.5,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  filterActiveDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#fff',
    marginRight: -1,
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
  premiumSwitcherRowContainer: {
    marginTop: 12,
    marginBottom: 24,
    height: 140,
  },
  premiumSwitcherScrollView: {
    flex: 1,
  },
  premiumSwitcherScrollContent: {
    paddingHorizontal: 16,
    alignItems: 'flex-end',
    height: 140,
  },
  premiumTabCard: {
    width: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: -4,
    paddingBottom: 12,
  },
  premiumTabActive: {
    height: 136,
    zIndex: 10,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    marginBottom: -1,
  },
  premiumTabInactive: {
    height: 116,
    zIndex: 1,
    opacity: 0.9,
    elevation: 0,
    marginBottom: 0,
  },
  tabImageContainer: {
    width: 54,
    height: 54,
    marginBottom: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabImageContainerActive: {
    width: 64,
    height: 64,
    marginBottom: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIllustration: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  premiumTabText: {
    fontSize: 13,
    textAlign: 'center',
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
  listingProfileContentCustom: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    gap: 8,
  },
  listingProfileTitleCustom: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  testCountPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.04)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  testCountText: {
    fontSize: 12,
    fontWeight: '800',
  },
  testNamesText: {
    fontSize: 13,
    lineHeight: 18,
    opacity: 0.8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  priceText: {
    fontSize: 18,
    fontWeight: '900',
  },
  oldPriceText: {
    fontSize: 14,
    textDecorationLine: 'line-through',
  },
  availBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  availBadgeText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  dosageText: {
    fontSize: 13,
    fontWeight: '700',
    opacity: 0.7,
  },
  pharmacyPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  addToCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 6,
  },
  addToCartBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  insuranceTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  insuranceTagText: {
    fontSize: 10,
    fontWeight: '900',
  },
  insuranceDetailText: {
    fontSize: 12,
    fontWeight: '700',
    opacity: 0.7,
    marginVertical: 4,
  },
  insurancePriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  insurancePriceSubText: {
    fontSize: 10,
    fontWeight: '700',
    opacity: 0.6,
  },
  buyBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buyBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
});
