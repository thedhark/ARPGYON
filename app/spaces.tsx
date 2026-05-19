import React, { useState, useMemo } from 'react';
import { 
  Image, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View, 
  Dimensions,
  Platform,
  Modal,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { 
  ArrowLeft, 
  Search, 
  Users, 
  MoreVertical, 
  MapPin, 
  Clock, 
  Info,
  ChevronDown,
  CircleDot,
  Heart,
  Eye,
  Activity,
  Flame,
  LayoutGrid,
  Share2,
  Stethoscope,
  Plus,
  Navigation,
  Bookmark,
  Star,
  ShieldCheck,
  PhoneCall,
  Calendar,
  Sparkles,
  Map,
  X,
  Compass,
  CornerDownRight
} from 'lucide-react-native';
import Animated, { 
  FadeInDown, 
  FadeInRight, 
  useAnimatedScrollHandler, 
  useAnimatedStyle, 
  useSharedValue,
  interpolate
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/hooks/useTheme';
import { doctors, hospitals } from '@/constants/health';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

const COVER_IMAGES = [
  'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=900&q=80',
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80',
  'https://images.unsplash.com/photo-1538108176447-280586497d96?w=900&q=80',
  'https://images.unsplash.com/photo-1587350859728-117622bc786e?w=900&q=80',
];

// Mock data for Tirupati hospital reviews
const VERIFIED_REVIEWS = [
  {
    id: 'rev-1',
    user: 'Ramesh Naidu K.',
    rating: 5,
    date: 'Yesterday',
    text: 'Extremely professional cardiology unit. Reached with critical chest discomfort and cashless pre-auth with SVIMS scheme was processed inside 8 minutes at the desk. Exceptional speed.',
    likes: 12
  },
  {
    id: 'rev-2',
    user: 'Sneha Latha',
    rating: 4.8,
    date: '4 days ago',
    text: 'Clean clinical environment. Dr. Krishna Prasad is amazing with pediatric consulting. Minimum queue crowding because the registration desk is highly efficient and helpful.',
    likes: 8
  },
  {
    id: 'rev-3',
    user: 'Prakash Rao',
    rating: 5,
    date: 'Last week',
    text: 'Highly recommended government Aarogyasri empaneled facility. Did my father\'s cataract surgery here. Zero out-of-pocket costs, clean post-op ward, and nice nurses.',
    likes: 15
  }
];

export default function SpacesScreen() {
  const { colors, isDark } = useTheme();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const scrollY = useSharedValue(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [activeTab, setActiveTab] = useState<'doctors' | 'overview' | 'reviews'>('doctors');
  const [showMapModal, setShowMapModal] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  
  const hospital = hospitals[0]; // Primary demo hospital

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const headerImageStyle = useAnimatedStyle(() => {
    return {
      height: interpolate(scrollY.value, [-100, 0, 100], [400, 300, 200], 'clamp'),
      top: 0,
      width: '100%',
      position: 'absolute',
    };
  });

  const successTap = (intensity: 'light' | 'medium' | 'heavy' = 'light') => {
    if (intensity === 'light') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    else if (intensity === 'medium') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  };

  // Filter doctors by both search input and selected specialty chip
  const filteredDoctors = useMemo(() => {
    return doctors.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            doc.title.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesSpecialty = selectedSpecialty === 'All' || 
                               doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
      
      return matchesSearch && matchesSpecialty;
    });
  }, [searchQuery, selectedSpecialty]);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Floating Header Controls */}
      <View style={styles.topControls}>
        <View style={styles.leftControls}>
          <TouchableOpacity style={styles.controlCircle} onPress={() => { successTap(); router.back(); }}>
            <ArrowLeft size={22} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.rightControls}>
          <TouchableOpacity 
            style={[styles.controlCircle, isBookmarked && { backgroundColor: colors.accent }]} 
            onPress={() => {
              successTap('medium');
              setIsBookmarked(!isBookmarked);
              alert(isBookmarked ? "Removed from bookmarks." : "Added to clinical bookmarks.");
            }}
          >
            <Bookmark size={20} color="#fff" fill={isBookmarked ? "#fff" : "transparent"} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.controlCircle}
            onPress={() => {
              successTap();
              alert(`Call center routing for ${hospital.name}: +91 877 228 7777`);
            }}
          >
            <PhoneCall size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <Animated.ScrollView 
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View style={headerImageStyle}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const offset = e.nativeEvent.contentOffset.x;
              const index = Math.round(offset / width);
              setActiveImageIndex(index);
            }}
            scrollEventThrottle={16}
          >
            {COVER_IMAGES.map((img, idx) => (
              <Image 
                key={idx} 
                source={{ uri: img }} 
                style={{ width: width, height: '100%', resizeMode: 'cover' }} 
              />
            ))}
          </ScrollView>
          <View style={styles.paginationContainer}>
            {COVER_IMAGES.map((_, idx) => (
              <View 
                key={idx} 
                style={[
                  styles.paginationDot, 
                  { backgroundColor: activeImageIndex === idx ? '#fff' : 'rgba(255,255,255,0.4)' }
                ]} 
              />
            ))}
          </View>
        </Animated.View>
        
        <View style={styles.contentOverlay}>
          {/* Hospital Profile Card */}
          <View style={[styles.profileCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.profileHeaderRow}>
              <View style={styles.profileHeaderLeft}>
                <View style={styles.badgeRow}>
                  <View style={[styles.hospBadgePill, { backgroundColor: colors.accent + '15' }]}>
                    <Text style={[styles.hospBadgeText, { color: colors.accent }]}>CLINICAL HUB</Text>
                  </View>
                  <View style={[styles.ratingPill, { backgroundColor: '#fffdf0', borderColor: '#fff1c1', borderWidth: 1 }]}>
                    <Star size={10} color="#FFD700" fill="#FFD700" />
                    <Text style={styles.ratingPillText}>4.9</Text>
                  </View>
                </View>
                
                <Text style={[styles.hospitalNameLeft, { color: colors.text }]}>{hospital.name.toUpperCase()}</Text>
                
                <View style={styles.hospMetaRow}>
                  <MapPin size={12} color={colors.textMuted} />
                  <Text style={[styles.hospMetaText, { color: colors.textSecondary }]} numberOfLines={1}>
                    3.3 KM • {hospital.area}
                  </Text>
                </View>

                <View style={styles.hospMetaRow}>
                  <Clock size={12} color="#2ecc71" />
                  <Text style={[styles.hospMetaText, { color: "#2ecc71", fontWeight: '700' }]}>
                    Open 24/7 <Text style={{ color: colors.textMuted, fontWeight: '500' }}>• {hospital.time}</Text>
                  </Text>
                </View>
              </View>

              <View style={[styles.spacesAvatarWrapSide, { borderColor: colors.border }]}>
                <Image source={{ uri: hospital.image }} style={styles.spacesAvatarImage} />
              </View>
            </View>

            <View style={[styles.trustBanner, { borderBottomColor: colors.border }]}>
              <CircleDot size={14} color="#2ecc71" />
              <Text style={[styles.trustText, { color: colors.textSecondary }]}>Last 100 cases without complaints</Text>
            </View>

            {/* Premium Smart Status Banner */}
            <View style={[styles.smartStatusBanner, { backgroundColor: isDark ? 'rgba(230,126,34,0.1)' : '#fffdf0', borderColor: isDark ? 'rgba(230,126,34,0.2)' : '#fff1c1' }]}>
              <Clock size={16} color="#e67e22" />
              <View style={{ flex: 1 }}>
                <Text style={[styles.smartStatusText, { color: colors.text }]} numberOfLines={1}>
                  Queues Building • Specialist leaves in 40 mins
                </Text>
              </View>
              <ChevronDown size={14} color="#e67e22" />
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.deliveryPromo}>
              <Flame size={14} color="#e67e22" />
              <Text style={[styles.promoText, { color: colors.textSecondary }]}>FREE consultation above ₹499</Text>
              <View style={styles.offersBadge}>
                <Text style={styles.offersText}>2 offers</Text>
                <ChevronDown size={10} color={colors.textMuted} />
              </View>
            </View>

            {/* Enhanced Premium Action Buttons Row */}
            <View style={styles.enhancedActionRow}>
              <TouchableOpacity 
                style={[styles.enhancedActionBtn, { backgroundColor: colors.accent }]} 
                onPress={() => { successTap('medium'); setShowMapModal(true); }}
              >
                <Navigation size={16} color="#fff" />
                <Text style={styles.enhancedActionText}>Directions</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.enhancedActionBtn, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#f3f4f6' }]} 
                onPress={() => { successTap(); alert("Location shared to clipboard."); }}
              >
                <Share2 size={16} color={colors.text} />
                <Text style={[styles.enhancedActionText, { color: colors.text }]}>Share</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.enhancedActionBtn, { backgroundColor: 'rgba(231,76,60,0.1)' }]} 
                onPress={() => {
                  successTap();
                  alert(`Direct Dialing ${hospital.name} emergency wing: +91 877 228 9091`);
                }}
              >
                <PhoneCall size={16} color="#e74c3c" />
                <Text style={[styles.enhancedActionText, { color: '#e74c3c' }]}>Call</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Premium Segmented Tab Selector */}
          <View style={styles.tabSelectorContainer}>
            <View style={[styles.segmentedTabRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TouchableOpacity 
                style={[styles.tabButton, activeTab === 'doctors' && [styles.activeTabButton, { backgroundColor: isDark ? '#333' : '#fff' }]]}
                onPress={() => { successTap(); setActiveTab('doctors'); }}
              >
                <Stethoscope size={14} color={activeTab === 'doctors' ? colors.accent : colors.textMuted} />
                <Text style={[styles.tabButtonText, { color: activeTab === 'doctors' ? colors.text : colors.textMuted }]}>Doctors</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.tabButton, activeTab === 'overview' && [styles.activeTabButton, { backgroundColor: isDark ? '#333' : '#fff' }]]}
                onPress={() => { successTap(); setActiveTab('overview'); }}
              >
                <Info size={14} color={activeTab === 'overview' ? colors.accent : colors.textMuted} />
                <Text style={[styles.tabButtonText, { color: activeTab === 'overview' ? colors.text : colors.textMuted }]}>Overview</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.tabButton, activeTab === 'reviews' && [styles.activeTabButton, { backgroundColor: isDark ? '#333' : '#fff' }]]}
                onPress={() => { successTap(); setActiveTab('reviews'); }}
              >
                <Star size={14} color={activeTab === 'reviews' ? colors.accent : colors.textMuted} />
                <Text style={[styles.tabButtonText, { color: activeTab === 'reviews' ? colors.text : colors.textMuted }]}>Reviews</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Dynamic Tab Body */}
          {activeTab === 'doctors' && (
            <View style={styles.listingSection}>
              {/* Internal Search */}
              <BlurView intensity={isDark ? 20 : 40} style={[styles.listingSearch, { borderColor: colors.border }]}>
                <Search size={18} color={colors.textMuted} />
                <TextInput 
                  placeholder={`Search specialists in ${hospital.name}...`}
                  placeholderTextColor={colors.textMuted}
                  style={[styles.searchField, { color: colors.text }]}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </BlurView>

              {/* Specialty Filtering Chips */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersTray}>
                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'All' && { borderColor: colors.accent, backgroundColor: colors.accent + '15' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('All'); }}
                >
                  <LayoutGrid size={14} color={selectedSpecialty === 'All' ? colors.accent : colors.text} />
                  <Text style={[styles.specialtyChipText, { color: selectedSpecialty === 'All' ? colors.accent : colors.text }]}>All</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Pulmonology' && { borderColor: '#10b981', backgroundColor: '#10b98115' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Pulmonology'); }}
                >
                  <Activity size={14} color="#10b981" />
                  <Text style={[styles.specialtyChipText, { color: '#10b981' }]}>Pulmonology</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Cardiology' && { borderColor: '#ef4444', backgroundColor: '#ef444415' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Cardiology'); }}
                >
                  <Heart size={14} color="#ef4444" fill={selectedSpecialty === 'Cardiology' ? '#ef444430' : 'transparent'} />
                  <Text style={[styles.specialtyChipText, { color: '#ef4444' }]}>Cardiology</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Gynecology' && { borderColor: '#ec4899', backgroundColor: '#ec489915' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Gynecology'); }}
                >
                  <Activity size={14} color="#ec4899" />
                  <Text style={[styles.specialtyChipText, { color: '#ec4899' }]}>Gynecology</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Mental Health' && { borderColor: '#8b5cf6', backgroundColor: '#8b5cf615' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Mental Health'); }}
                >
                  <Activity size={14} color="#8b5cf6" />
                  <Text style={[styles.specialtyChipText, { color: '#8b5cf6' }]}>Mental Health</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Sexual Wellness' && { borderColor: '#f59e0b', backgroundColor: '#f59e0b15' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Sexual Wellness'); }}
                >
                  <Activity size={14} color="#f59e0b" />
                  <Text style={[styles.specialtyChipText, { color: '#f59e0b' }]}>Sexual Wellness</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Pediatrics' && { borderColor: '#3498db', backgroundColor: '#3498db15' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Pediatrics'); }}
                >
                  <Activity size={14} color="#3498db" />
                  <Text style={[styles.specialtyChipText, { color: '#3498db' }]}>Pediatrics</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Gastroenterology' && { borderColor: '#e67e22', backgroundColor: '#e67e2215' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Gastroenterology'); }}
                >
                  <Activity size={14} color="#e67e22" />
                  <Text style={[styles.specialtyChipText, { color: '#e67e22' }]}>Gastroenterology</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Food Allergy' && { borderColor: '#2ecc71', backgroundColor: '#2ecc7115' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Food Allergy'); }}
                >
                  <Activity size={14} color="#2ecc71" />
                  <Text style={[styles.specialtyChipText, { color: '#2ecc71' }]}>Food Allergy</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Dentistry' && { borderColor: '#06b6d4', backgroundColor: '#06b6d415' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Dentistry'); }}
                >
                  <Activity size={14} color="#06b6d4" />
                  <Text style={[styles.specialtyChipText, { color: '#06b6d4' }]}>Dentistry</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Neurology' && { borderColor: '#a855f7', backgroundColor: '#a855f715' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Neurology'); }}
                >
                  <Activity size={14} color="#a855f7" />
                  <Text style={[styles.specialtyChipText, { color: '#a855f7' }]}>Neurology</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'Orthopedics' && { borderColor: '#f59e0b', backgroundColor: '#f59e0b15' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('Orthopedics'); }}
                >
                  <Activity size={14} color="#f59e0b" />
                  <Text style={[styles.specialtyChipText, { color: '#f59e0b' }]}>Orthopedics</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.specialtyChip, 
                    { borderColor: colors.border }, 
                    selectedSpecialty === 'General Surgery' && { borderColor: '#6366f1', backgroundColor: '#6366f115' }
                  ]}
                  onPress={() => { successTap(); setSelectedSpecialty('General Surgery'); }}
                >
                  <Activity size={14} color="#6366f1" />
                  <Text style={[styles.specialtyChipText, { color: '#6366f1' }]}>General Surgery</Text>
                </TouchableOpacity>
              </ScrollView>

              {/* Doctor Listing */}
              <View style={styles.doctorListing}>
                {filteredDoctors.map((doctor, index) => (
                  <Animated.View 
                    key={doctor.id} 
                    entering={FadeInDown.delay(index * 100).springify()}
                  >
                    <TouchableOpacity 
                      activeOpacity={0.9}
                      style={[styles.doctorItem, { borderBottomColor: colors.border }]}
                      onPress={() => {
                        successTap('light');
                        router.push('/doctor-detail?id=' + doctor.id);
                      }}
                    >
                      <View style={styles.doctorLeft}>
                        <View style={styles.specIconRow}>
                          <Heart size={12} color="#e74c3c" fill="#e74c3c20" />
                          <Flame size={12} color="#e67e22" />
                          <View style={styles.expertTagCapsule}>
                            <Text style={styles.expertTagText}>{doctor.specialty.toUpperCase()}</Text>
                          </View>
                        </View>
                        <Text style={[styles.listingDocName, { color: colors.text }]}>{doctor.name}</Text>
                        <Text style={[styles.listingDocPrice, { color: colors.accent, fontWeight: '900' }]}>Cons. Fee: {doctor.fee}</Text>
                        
                        <View style={styles.getForBtn}>
                          <Text style={styles.getForText}>⚡ PRE-AUTH INSTANT BOOKING</Text>
                        </View>
                        <Text style={[styles.listingDocDesc, { color: colors.textSecondary }]} numberOfLines={2}>
                          {doctor.title} with {doctor.tag}. Senior consultant at {hospital.name}.
                        </Text>
                        
                        <View style={styles.itemActions}>
                          <TouchableOpacity 
                            style={[styles.actionIconBtn, { borderColor: colors.border }]}
                            onPress={() => alert(`Added ${doctor.name} to patient consulting tray.`)}
                          >
                            <Plus size={16} color={colors.text} />
                          </TouchableOpacity>
                          <TouchableOpacity 
                            style={[styles.actionIconBtn, { borderColor: colors.border }]}
                            onPress={() => alert("Directly sync schedule slot to mobile calendar.")}
                          >
                            <Calendar size={16} color={colors.text} />
                          </TouchableOpacity>
                        </View>
                      </View>
  
                      <View style={styles.doctorRight}>
                        <View style={styles.docImageContainer}>
                          <Image source={{ uri: doctor.image }} style={styles.docListingImg} />
                          <View style={[styles.bookBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <Text style={styles.bookBtnText}>BOOK</Text>
                            <Text style={styles.bookPlus}>+</Text>
                          </View>
                          <Text style={styles.customisable}>FREE WITH PLUS</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  </Animated.View>
                ))}
                
                {filteredDoctors.length === 0 && (
                  <View style={styles.emptySearch}>
                    <Search size={48} color={colors.textMuted} strokeWidth={1} />
                    <Text style={[styles.emptySearchText, { color: colors.textSecondary }]}>No specialists found for "{searchQuery}"</Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {activeTab === 'overview' && (
            <Animated.View entering={FadeInDown.duration(300)} style={styles.infoSection}>
              {/* About Text */}
              <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.infoCardTitle, { color: colors.text }]}>ABOUT THE HOSPITAL</Text>
                <Text style={[styles.infoCardBody, { color: colors.textSecondary }]}>
                  {hospital.name} is the premier clinical tertiary hospital located in {hospital.area}, Tirupati. Empowered with state-of-the-art diagnostic machinery, NABL certification status, and high-fidelity patient emergency care.
                </Text>
              </View>

              {/* Real-world clinical indicators */}
              <View style={styles.gridFacilities}>
                <View style={[styles.facilityBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <ShieldCheck size={20} color="#2ecc71" />
                  <Text style={[styles.facilityLabel, { color: colors.text }]}>NABL CERTIFIED</Text>
                  <Text style={[styles.facilitySub, { color: colors.textMuted }]}>Grade A standard</Text>
                </View>

                <View style={[styles.facilityBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <Activity size={20} color={colors.accent} />
                  <Text style={[styles.facilityLabel, { color: colors.text }]}>ICU BEDS</Text>
                  <Text style={[styles.facilitySub, { color: colors.textMuted }]}>48 Active (8 Vacant)</Text>
                </View>
              </View>

              {/* Empaneled Schemes */}
              <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border, marginTop: 16 }]}>
                <Text style={[styles.infoCardTitle, { color: colors.text }]}>EMPANELED INSURANCE SCHEMES</Text>
                <View style={styles.schemeItem}>
                  <Sparkles size={14} color="#e67e22" />
                  <Text style={[styles.schemeText, { color: colors.text }]}>YSR Aarogyasri scheme (100% Cashless)</Text>
                </View>
                <View style={styles.schemeItem}>
                  <Sparkles size={14} color="#e67e22" />
                  <Text style={[styles.schemeText, { color: colors.text }]}>CGHS / Central Govt Health Scheme</Text>
                </View>
                <View style={styles.schemeItem}>
                  <Sparkles size={14} color="#e67e22" />
                  <Text style={[styles.schemeText, { color: colors.text }]}>Triangle Cashless Premium pre-authorization</Text>
                </View>
              </View>

              {/* Maps Preview Widget */}
              <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border, marginTop: 16, overflow: 'hidden', padding: 0 }]}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format&fit=crop' }} 
                  style={styles.mapPreviewImg} 
                />
                <View style={{ padding: 16 }}>
                  <Text style={[styles.mapPreviewTitle, { color: colors.text }]}>CLINICAL ROUTE OVERVIEW</Text>
                  <Text style={[styles.mapPreviewSub, { color: colors.textSecondary }]}>SVIMS Campus Rd, Alipiri, Tirupati, AP</Text>
                  
                  <TouchableOpacity style={styles.mapBtn} onPress={() => { successTap('heavy'); setShowMapModal(true); }}>
                    <Compass size={16} color="#fff" />
                    <Text style={styles.mapBtnText}>VIEW LIVE DIRECTIONS</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>
          )}

          {activeTab === 'reviews' && (
            <Animated.View entering={FadeInDown.duration(300)} style={styles.reviewsSection}>
              {/* Rating Metrics Header */}
              <View style={[styles.ratingMetricsContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.ratingNumberBox}>
                  <Text style={[styles.ratingBigNumber, { color: colors.text }]}>4.9</Text>
                  <View style={styles.starsRow}>
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                  </View>
                  <Text style={[styles.reviewsCountText, { color: colors.textMuted }]}>318 patient reviews</Text>
                </View>

                {/* Rating Bar shares */}
                <View style={styles.progressBarsTray}>
                  <View style={styles.progressBarRow}>
                    <Text style={[styles.barLabel, { color: colors.textSecondary }]}>5 ★</Text>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, { width: '92%', backgroundColor: '#2ecc71' }]} />
                    </View>
                    <Text style={[styles.barPercentText, { color: colors.textMuted }]}>92%</Text>
                  </View>
                  <View style={styles.progressBarRow}>
                    <Text style={[styles.barLabel, { color: colors.textSecondary }]}>4 ★</Text>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, { width: '6%', backgroundColor: '#3498db' }]} />
                    </View>
                    <Text style={[styles.barPercentText, { color: colors.textMuted }]}>6%</Text>
                  </View>
                  <View style={styles.progressBarRow}>
                    <Text style={[styles.barLabel, { color: colors.textSecondary }]}>3 ★</Text>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, { width: '2%', backgroundColor: '#e67e22' }]} />
                    </View>
                    <Text style={[styles.barPercentText, { color: colors.textMuted }]}>2%</Text>
                  </View>
                </View>
              </View>

              {/* Patient review list */}
              <View style={{ gap: 12 }}>
                {VERIFIED_REVIEWS.map((rev) => (
                  <View key={rev.id} style={[styles.reviewCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <View style={styles.reviewCardHeader}>
                      <View>
                        <Text style={[styles.reviewUsername, { color: colors.text }]}>{rev.user}</Text>
                        <Text style={[styles.reviewDate, { color: colors.textMuted }]}>{rev.date} • Verified Patient</Text>
                      </View>
                      <View style={styles.reviewCardRating}>
                        <Star size={10} color="#FFD700" fill="#FFD700" />
                        <Text style={styles.reviewRatingVal}>{rev.rating}</Text>
                      </View>
                    </View>
                    <Text style={[styles.reviewBodyText, { color: colors.textSecondary }]}>
                      "{rev.text}"
                    </Text>
                    
                    <View style={styles.reviewCardFooter}>
                      <TouchableOpacity style={[styles.likeBtn, { borderColor: colors.border }]} onPress={() => successTap()}>
                        <Heart size={12} color="#e74c3c" fill="#e74c3c" />
                        <Text style={[styles.likeBtnText, { color: colors.textSecondary }]}>Helpful ({rev.likes})</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            </Animated.View>
          )}

        </View>
      </Animated.ScrollView>



      {/* Live Directions & Maps Modal Drawer */}
      <Modal
        visible={showMapModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowMapModal(false)}
      >
        <BlurView intensity={isDark ? 30 : 60} style={styles.modalOverlay}>
          <Animated.View entering={FadeInDown.springify()} style={[styles.modalContent, { backgroundColor: colors.background, borderColor: colors.border }]}>
            <View style={styles.modalHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Map size={20} color={colors.accent} />
                <Text style={[styles.modalTitle, { color: colors.text }]}>DIRECTIONS & ROUTE</Text>
              </View>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setShowMapModal(false)}>
                <X size={18} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={[styles.mapMockupContainer, { backgroundColor: isDark ? '#111' : '#f0f4f8' }]}>
              {/* Dynamic Simulated Map vector artwork using React Native view blocks */}
              <View style={styles.mapGridLineHorizontal1} />
              <View style={styles.mapGridLineHorizontal2} />
              <View style={styles.mapGridLineVertical1} />
              <View style={styles.mapGridLineVertical2} />
              
              {/* Route line */}
              <View style={styles.simulatedRouteLine} />

              <View style={styles.mapUserPin}>
                <View style={styles.pulseMapRing} />
                <CircleDot size={12} color="#3498db" />
              </View>

              <View style={styles.mapHospitalPin}>
                <View style={[styles.pulseMapRing, { backgroundColor: 'rgba(231,76,60,0.2)' }]} />
                <MapPin size={22} color="#e74c3c" />
              </View>

              <View style={styles.distanceBadgeOverlay}>
                <Text style={styles.distanceBadgeText}>LIGHT TRAFFIC • 8 MINS</Text>
              </View>
            </View>

            <View style={styles.routeDetails}>
              <View style={styles.routeDetailItem}>
                <MapPin size={16} color={colors.textMuted} />
                <View>
                  <Text style={[styles.routeAddressTitle, { color: colors.text }]}>YOUR CURRENT LOCATION</Text>
                  <Text style={[styles.routeAddressSub, { color: colors.textSecondary }]}>Near Tirupati Central Railway Station, Tirupati</Text>
                </View>
              </View>

              <View style={styles.routeDetailDivider} />

              <View style={styles.routeDetailItem}>
                <MapPin size={16} color="#e74c3c" />
                <View>
                  <Text style={[styles.routeAddressTitle, { color: colors.text }]}>{hospital.name.toUpperCase()}</Text>
                  <Text style={[styles.routeAddressSub, { color: colors.textSecondary }]}>Alipiri Road, Near SVIMS Main Gate, Tirupati</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.modalSubmitBtn}
              onPress={() => {
                successTap('heavy');
                setShowMapModal(false);
                // Open external map link as fallback
                Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospital.name + ' Tirupati')}`);
              }}
            >
              <Compass size={18} color="#fff" />
              <Text style={styles.modalSubmitBtnText}>LAUNCH SYSTEM NAVIGATION</Text>
            </TouchableOpacity>

          </Animated.View>
        </BlurView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: 40 },
  topControls: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  leftControls: { flexDirection: 'row' },
  rightControls: { flexDirection: 'row', gap: 12 },
  controlCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  contentOverlay: {
    marginTop: 250, 
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 16,
  },
  
  // Profile Card
  profileCard: {
    marginHorizontal: 16,
    borderRadius: 24,
    padding: 16,
    marginTop: -30,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
    borderWidth: 1,
  },
  profileHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  profileHeaderLeft: {
    flex: 1,
    paddingRight: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  hospBadgePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  hospBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ratingPillText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#e67e22',
  },
  hospitalNameLeft: {
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 26,
    letterSpacing: 0.2,
  },
  hospMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  hospMetaText: {
    fontSize: 12,
    fontWeight: '600',
  },
  spacesAvatarWrapSide: {
    width: 80,
    height: 80,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  spacesAvatarWrap: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 4,
    alignSelf: 'center',
    marginTop: -60,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    overflow: 'hidden',
    marginBottom: 10,
  },
  spacesAvatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  smartStatusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 16,
  },
  smartStatusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  enhancedActionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
    justifyContent: 'space-between',
    width: '100%',
  },
  enhancedActionBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  enhancedActionText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#fff',
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    zIndex: 11,
  },
  paginationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  profileHeaderCentered: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  hospitalNameCentered: {
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 1,
    textAlign: 'center',
  },
  distanceRowCentered: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 6,
  },
  distanceText: {
    fontSize: 12,
    fontWeight: '800',
  },
  timeRowCentered: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 4,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '800',
  },
  
  trustBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  trustText: {
    fontSize: 12,
    fontWeight: '700',
  },

  closingBanner: {
    padding: 12,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    marginTop: 16,
  },
  bannerInfo: {
    flex: 1,
  },
  bannerBadge: {
    backgroundColor: '#f39c12',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  bannerBadgeText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: '900',
  },
  bannerMainText: {
    fontSize: 12,
    fontWeight: '800',
    marginTop: 6,
  },
  bannerClock: {
    width: 36,
    height: 36,
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  deliveryPromo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  promoText: {
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  offersBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  offersText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#888',
  },

  // Interactive Tabs
  tabSelectorContainer: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  segmentedTabRow: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    padding: 4,
    height: 48,
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    gap: 6,
  },
  activeTabButton: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  tabButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  // Listing Section
  listingSection: {
    marginTop: 20,
    paddingBottom: 32,
  },
  listingSearch: {
    marginHorizontal: 16,
    height: 52,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    gap: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  searchField: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
  },
  filtersTray: {
    paddingLeft: 16,
    marginBottom: 20,
  },
  specialtyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
    marginRight: 10,
  },
  specialtyChipText: {
    fontSize: 12,
    fontWeight: '800',
  },

  // Doctor Items
  doctorListing: {
    paddingHorizontal: 16,
    gap: 24,
  },
  doctorItem: {
    flexDirection: 'row',
    paddingBottom: 24,
    borderBottomWidth: 1,
  },
  doctorLeft: {
    flex: 1,
    paddingRight: 12,
  },
  specIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  expertTagCapsule: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  expertTagText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#666',
  },
  listingDocName: {
    fontSize: 17,
    fontWeight: '900',
  },
  listingDocPrice: {
    fontSize: 13,
    marginTop: 4,
  },
  getForBtn: {
    backgroundColor: 'rgba(46,204,113,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  getForText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#27ae60',
  },
  listingDocDesc: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
    marginTop: 8,
  },
  itemActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  actionIconBtn: {
    padding: 6,
    borderRadius: 8,
    borderWidth: 1,
  },

  doctorRight: {
    width: 120,
    alignItems: 'center',
  },
  docImageContainer: {
    width: 120,
    height: 140,
    position: 'relative',
  },
  docListingImg: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  bookBtn: {
    position: 'absolute',
    bottom: -15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 90,
    height: 38,
    borderWidth: 1,
    alignSelf: 'center',
    left: 15,
  },
  bookBtnText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#e74c3c',
  },
  bookPlus: {
    fontSize: 10,
    fontWeight: '900',
    color: '#e74c3c',
    position: 'absolute',
    top: 2,
    right: 8,
  },
  customisable: {
    fontSize: 8,
    fontWeight: '900',
    color: '#e74c3c',
    marginTop: 20,
    letterSpacing: 0.5,
    textAlign: 'center',
  },

  // Hospital Action Buttons
  actionButtonsRow: {
    flexDirection: 'row',
    marginTop: 20,
    justifyContent: 'space-around',
    width: '100%',
  },
  actionCircleBtn: {
    alignItems: 'center',
    gap: 4,
  },
  actionCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '800',
  },
  emptySearch: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  emptySearchText: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    opacity: 0.7,
  },

  // Overview Styles
  infoSection: {
    paddingHorizontal: 16,
    marginTop: 20,
    paddingBottom: 40,
  },
  infoCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  infoCardTitle: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  infoCardBody: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
  },
  gridFacilities: {
    flexDirection: 'row',
    gap: 12,
  },
  facilityBox: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  facilityLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 4,
  },
  facilitySub: {
    fontSize: 9,
    fontWeight: '700',
  },
  schemeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  schemeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  mapPreviewImg: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },
  mapPreviewTitle: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  mapPreviewSub: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  mapBtn: {
    backgroundColor: '#000',
    height: 44,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  mapBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },

  // Reviews Tab Styles
  reviewsSection: {
    paddingHorizontal: 16,
    marginTop: 20,
    paddingBottom: 40,
  },
  ratingMetricsContainer: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  ratingNumberBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 16,
    borderRightWidth: 1,
    borderRightColor: '#eee',
    width: 100,
  },
  ratingBigNumber: {
    fontSize: 32,
    fontWeight: '900',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
    marginVertical: 4,
  },
  reviewsCountText: {
    fontSize: 9,
    fontWeight: '800',
    textAlign: 'center',
  },
  progressBarsTray: {
    flex: 1,
    paddingLeft: 16,
    gap: 8,
  },
  progressBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  barLabel: {
    fontSize: 10,
    fontWeight: '900',
    width: 24,
  },
  barTrack: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(0,0,0,0.05)',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  barPercentText: {
    fontSize: 9,
    fontWeight: '900',
    width: 28,
    textAlign: 'right',
  },
  reviewCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
  },
  reviewCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewUsername: {
    fontSize: 13,
    fontWeight: '900',
  },
  reviewDate: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  reviewCardRating: {
    backgroundColor: '#fffdf0',
    borderWidth: 1,
    borderColor: '#fff1c1',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    gap: 4,
  },
  reviewRatingVal: {
    fontSize: 10,
    fontWeight: '900',
    color: '#e67e22',
  },
  reviewBodyText: {
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '600',
  },
  reviewCardFooter: {
    flexDirection: 'row',
    marginTop: 12,
  },
  likeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  likeBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
  },

  // Pre-admission bottom ribbon
  bottomFloatingSticky: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 8,
  },
  stickyLeft: {
    flex: 1,
  },
  stickyBigText: {
    fontSize: 13,
    fontWeight: '900',
  },
  stickySubText: {
    fontSize: 11,
    fontWeight: '800',
    marginTop: 2,
  },
  stickyClaimBtn: {
    backgroundColor: '#e74c3c',
    height: 48,
    borderRadius: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  stickyBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.2,
  },

  // Modal styling
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingBottom: Platform.OS === 'ios' ? 44 : 24,
    borderTopWidth: 1,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapMockupContainer: {
    height: 250,
    position: 'relative',
    overflow: 'hidden',
  },
  mapGridLineHorizontal1: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 80,
    height: 2,
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
  mapGridLineHorizontal2: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 180,
    height: 2,
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
  mapGridLineVertical1: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 100,
    width: 2,
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
  mapGridLineVertical2: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 250,
    width: 2,
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
  simulatedRouteLine: {
    position: 'absolute',
    left: 60,
    top: 120,
    width: 240,
    height: 4,
    backgroundColor: '#3498db',
    borderRadius: 2,
    transform: [{ rotate: '25deg' }],
  },
  mapUserPin: {
    position: 'absolute',
    left: 45,
    top: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseMapRing: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(52,152,219,0.25)',
  },
  mapHospitalPin: {
    position: 'absolute',
    right: 60,
    top: 130,
    alignItems: 'center',
    justifyContent: 'center',
  },
  distanceBadgeOverlay: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.85)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  distanceBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  routeDetails: {
    padding: 20,
  },
  routeDetailItem: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  routeAddressTitle: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  routeAddressSub: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  routeDetailDivider: {
    width: 2,
    height: 20,
    backgroundColor: '#eee',
    marginLeft: 7,
    marginVertical: 4,
  },
  modalSubmitBtn: {
    backgroundColor: '#000',
    height: 52,
    borderRadius: 14,
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  modalSubmitBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
});
