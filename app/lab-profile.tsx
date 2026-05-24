import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
  TextInput,
  Modal,
  Linking
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import {
  ChevronLeft,
  Star,
  Users,
  ShieldCheck,
  Search,
  Filter,
  ArrowRight,
  Clock,
  Navigation,
  Share2,
  Bookmark,
  Activity,
  Flame,
  LayoutGrid,
  Heart,
  Eye,
  ChevronDown,
  CircleDot,
  Plus,
  Stethoscope,
  X,
  Compass,
  CornerDownRight,
  Map,
  Sparkles,
  Calendar,
  FileText,
  PhoneCall,
  Info,
  MapPin
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

const { width, height } = Dimensions.get('window');

// Dynamic Lucide helper for specialties icons
const IconComponent = ({ name, size, color, fill }: { name: string, size: number, color: string, fill?: string }) => {
  switch (name) {
    case 'LayoutGrid': return <LayoutGrid size={size} color={color} />;
    case 'HeartPulse': return <Heart size={size} color={color} fill={fill} />;
    case 'Activity': return <Activity size={size} color={color} />;
    case 'Flame': return <Flame size={size} color={color} />;
    case 'ShieldCheck': return <ShieldCheck size={size} color={color} />;
    default: return <CircleDot size={size} color={color} />;
  }
};

// Rich laboratory packages database mapped by laboratory center ID
const LAB_PACKAGES_DATA: Record<string, {
  trust: string;
  promo: string;
  closingMessage: string;
  specialties: { name: string; icon: string }[];
  items: {
    id: string;
    name: string;
    specialty: string;
    price: string;
    promoPrice: string;
    desc: string;
    image: string;
  }[];
}> = {
  pat1: {
    trust: 'NABL Certified Partner • Chief Pathologist Dr. Reddy',
    promo: 'FREE home sample collection on diagnostics above ₹499',
    closingMessage: 'Urgent reports dispatched within 4 hours today!',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Blood Profile', icon: 'HeartPulse' },
      { name: 'Diabetes', icon: 'Activity' },
      { name: 'Thyroid', icon: 'Flame' },
    ],
    items: [
      { id: 'pat1-i1', name: 'Complete Blood Count (CBC)', specialty: 'Blood Profile', price: 'INR 350', promoPrice: 'INR 299', desc: 'Evaluates 24 blood parameters including RBC, WBC, Hemoglobin, and Platelet levels.', image: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=400&auto=format&fit=crop' },
      { id: 'pat1-i2', name: 'HbA1c Glycated Hemoglobin', specialty: 'Diabetes', price: 'INR 450', promoPrice: 'INR 399', desc: 'Determines long-term blood sugar concentration over the past 90 days with clinical grade precision.', image: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=400&auto=format&fit=crop' },
      { id: 'pat1-i3', name: 'Thyroid Panel (T3, T4, TSH)', specialty: 'Thyroid', price: 'INR 750', promoPrice: 'INR 649', desc: 'Complete biochemical profiling to evaluate metabolic activity and thyroid hormone synthesis.', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  pat2: {
    trust: 'Tirupati Diagnostics • NABL Accredited Center',
    promo: '10% discount on first health package checkup booking',
    closingMessage: 'Walk-ins accepted. Average wait time is under 15 mins.',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Kidney Profile', icon: 'ShieldCheck' },
      { name: 'Liver Profile', icon: 'HeartPulse' },
      { name: 'Diabetes', icon: 'Activity' }
    ],
    items: [
      { id: 'pat2-i1', name: 'Comprehensive Kidney Panel', specialty: 'Kidney Profile', price: 'INR 990', promoPrice: 'INR 850', desc: 'Includes Creatinine, Urea, Uric Acid, and Electrolyte diagnostics for comprehensive metabolic oversight.', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=400&auto=format&fit=crop' },
      { id: 'pat2-i2', name: 'LFT (Liver Function Test)', specialty: 'Liver Profile', price: 'INR 800', promoPrice: 'INR 690', desc: 'Checks Bilirubin, SGOT, SGPT, and Alkaline Phosphatase to determine hepatic clearance operational state.', image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=400&auto=format&fit=crop' },
      { id: 'pat2-i3', name: 'Random Blood Sugar (RBS)', specialty: 'Diabetes', price: 'INR 150', promoPrice: 'INR 120', desc: 'Instant glucometric evaluation of blood glucose concentration level at any time of day.', image: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  rad1: {
    trust: 'Consultant Radiologist Dr. T. Vasudev • 14 yrs Experience',
    promo: 'Instant digital reports with high fidelity film copies',
    closingMessage: 'Pre-booking required for MRI scans. CT slots available.',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'MRI', icon: 'HeartPulse' },
      { name: 'X-Ray', icon: 'Flame' }
    ],
    items: [
      { id: 'rad1-i1', name: '3.0T Brain & Cervical Spine MRI', specialty: 'MRI', price: 'INR 7,500', promoPrice: 'INR 6,800', desc: 'Gold standard multi-parametric structural scan mapping complete spinal nerve roots and cerebrum.', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=400&auto=format&fit=crop' },
      { id: 'rad1-i2', name: 'Digital Chest X-Ray (PA View)', specialty: 'X-Ray', price: 'INR 450', promoPrice: 'INR 350', desc: 'Minimal exposure digital radiography with instant electronic copy sent directly to your phone.', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  rad2: {
    trust: 'SVIMS Radiology Unit • Govt Certified Systems',
    promo: 'Free scheme empanelment rates automatically applied',
    closingMessage: 'Emergency scans open 24/7. Reports in 2 hours.',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'CT Scan', icon: 'ShieldCheck' },
      { name: 'Ultrasound', icon: 'Activity' }
    ],
    items: [
      { id: 'rad2-i1', name: 'High-Res CT Brain Scan', specialty: 'CT Scan', price: 'INR 2,499', promoPrice: 'INR 2,199', desc: 'Tomographic evaluation of brain parenchyma for clinical headache, stroke, or injury diagnostics.', image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=400&auto=format&fit=crop' },
      { id: 'rad2-i2', name: 'Whole Abdomen USG (Ultrasound)', specialty: 'Ultrasound', price: 'INR 1,200', promoPrice: 'INR 990', desc: 'Real-time ultra-high-resolution imaging of gallbladder, liver, pancreas, spleen, and kidneys.', image: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  ful1: {
    trust: 'Tirupati Diagnostic Center • 20 yrs NABL Trust',
    promo: 'Plus Care: Get free diet counselling and free doctor consult',
    closingMessage: 'Morning slot sample collections filling fast!',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Essential', icon: 'Activity' },
      { name: 'Advanced Profile', icon: 'ShieldCheck' }
    ],
    items: [
      { id: 'ful1-i1', name: 'Triangle Active Fit Package', specialty: 'Essential', price: 'INR 2,499', promoPrice: 'INR 1,999', desc: 'Includes 68 essential health checks including Liver, Kidney, Lipid, Sugar, CBC, Thyroid, and Urine.', image: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=400&auto=format&fit=crop' },
      { id: 'ful1-i2', name: 'Advanced Wellness check for Seniors', specialty: 'Advanced Profile', price: 'INR 4,500', promoPrice: 'INR 3,900', desc: 'Specialized diagnostic checks tracking bone density markers, cardiovascular health, and prostate indices.', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  ful2: {
    trust: 'Apollo Health Hub • NABL Platinum Partner',
    promo: '15% instant cashback under Apollo Health Membership',
    closingMessage: 'Digital reports available within 12 hours.',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Essential', icon: 'Activity' },
      { name: 'Fitness', icon: 'HeartPulse' }
    ],
    items: [
      { id: 'ful2-i1', name: 'Apollo Silver Screening Profile', specialty: 'Fitness', price: 'INR 1,500', promoPrice: 'INR 1,299', desc: 'Focused physical and biochemical evaluation for active lifestyle tracking and organ efficiency checks.', image: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=400&auto=format&fit=crop' },
      { id: 'ful2-i2', name: 'Apollo Essential Health Screening', specialty: 'Essential', price: 'INR 1,200', promoPrice: 'INR 999', desc: 'General parameters checkup evaluating blood counts, blood sugar, lipid averages, and kidney status.', image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  gen1: {
    trust: 'Dr. Preethi Nair, PhD • Senior Geneticist',
    promo: 'Includes 1-on-1 expert genetic counselling review session',
    closingMessage: 'All genomic reports include comprehensive doctor consultations.',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Predisposition', icon: 'ShieldCheck' }
    ],
    items: [
      { id: 'gen1-i1', name: 'Hereditary Predisposition Panel (BRCA)', specialty: 'Predisposition', price: 'INR 12,000', promoPrice: 'INR 9,990', desc: 'Screens crucial genomic pathways tracking predispositions to metabolic and oncological variables.', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  gen2: {
    trust: 'GeneCode Advanced Labs • DNA Sequencers',
    promo: 'Get free biological age test report worth INR 1,500',
    closingMessage: 'Fully anonymized DNA sequencing and high-privacy checks.',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'DNA Ancestry', icon: 'Activity' },
      { name: 'Pharmacogenomics', icon: 'HeartPulse' }
    ],
    items: [
      { id: 'gen2-i1', name: 'GeneCode Lineage DNA Panel', specialty: 'DNA Ancestry', price: 'INR 8,500', promoPrice: 'INR 7,999', desc: 'Sequences maternal and paternal haplogroups mapping ancestral migration vectors over centuries.', image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400&auto=format&fit=crop' },
      { id: 'gen2-i2', name: 'Dietary & Metabolic Genomic Traits', specialty: 'Pharmacogenomics', price: 'INR 7,500', promoPrice: 'INR 6,500', desc: 'Maps dietary intolerances, response to drug formulations, and natural metabolic profiles.', image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=400&auto=format&fit=crop' }
    ]
  }
};

const VERIFIED_LAB_REVIEWS = [
  {
    id: 'lrev-1',
    user: 'Dileep Chandra',
    rating: 5,
    date: '2 days ago',
    text: 'Extremely professional phlebotomist home blood draw. Painless vein extraction under 20 seconds. Received NABL certified biological report on my WhatsApp inside 6 hours.',
    likes: 6
  },
  {
    id: 'lrev-2',
    user: 'Anuradha P.',
    rating: 4.9,
    date: 'Last week',
    text: 'Clean diagnostic hub. My mother\'s MRI scan was handled beautifully by the technician. Very premium waiting room with complementary tea and quick pre-auth cashless approval.',
    likes: 9
  }
];

export default function LabProfileScreen() {
  const { id, name, image, role, rating, price, exp } = useLocalSearchParams();
  const { colors, isDark } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [activeTab, setActiveTab] = useState<'packages' | 'overview' | 'reviews'>('packages');
  const [showMapModal, setShowMapModal] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

  // Retrieve lab data matching this diagnostic center ID
  const labData = useMemo(() => {
    return LAB_PACKAGES_DATA[String(id)] || LAB_PACKAGES_DATA.pat1;
  }, [id]);

  const filteredLabItems = useMemo(() => {
    return labData.items.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.desc.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpecialty = selectedSpecialty === 'All' || item.specialty === selectedSpecialty;
      return matchesSearch && matchesSpecialty;
    });
  }, [labData, searchQuery, selectedSpecialty]);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Floating Header Controls */}
      <View style={styles.topControls}>
        <View style={styles.leftControls}>
          <TouchableOpacity style={styles.controlCircle} onPress={() => { tap(); router.back(); }}>
            <ChevronLeft size={22} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.rightControls}>
          <TouchableOpacity 
            style={[styles.controlCircle, isBookmarked && { backgroundColor: colors.accent }]} 
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              setIsBookmarked(!isBookmarked);
              alert(isBookmarked ? "Removed from bookmarks." : "Laboratory bookmarked.");
            }}
          >
            <Bookmark size={20} color="#fff" fill={isBookmarked ? "#fff" : "transparent"} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.controlCircle}
            onPress={() => {
              tap();
              alert(`Direct Dialing ${name} pathology deck: +91 877 228 1088`);
            }}
          >
            <PhoneCall size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Cinematic Header Portrait - Adele 30 Style */}
        <View style={styles.headerContainer}>
          <Image source={{ uri: image as string }} style={styles.headerImage} blurRadius={30} />
          <LinearGradient
            colors={['rgba(12, 33, 51, 0.65)', 'rgba(5, 10, 22, 0.9)']}
            style={StyleSheet.absoluteFillObject}
          />
          
          {/* Adele 30 Style Header Info */}
          <View style={styles.adeleInfoContainer}>
             <Text style={styles.adeleName}>{String(name).toUpperCase()}</Text>
             <Text style={styles.adeleNumber}>{rating || '4.9'}</Text>
          </View>
          
          {/* Adele Overlap Decorator */}
          <View style={styles.adeleDecorationRow}>
             <View style={styles.adeleAvatarWrap}>
                <Image source={{ uri: image as string }} style={styles.adeleAvatar} />
             </View>
          </View>
        </View>
        
        <View style={styles.contentOverlay}>
          {/* Center Profile Card */}
          <View style={[styles.profileCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.profileHeaderCentered}>
              <Text style={[styles.hospitalNameCentered, { color: colors.text }]}>{String(name).toUpperCase()}</Text>
              
              <View style={styles.distanceRowCentered}>
                <Navigation size={12} color={colors.textMuted} />
                <Text style={[styles.distanceText, { color: colors.textSecondary }]}>Tirupati Hub • {role}</Text>
              </View>
              
              <View style={styles.timeRowCentered}>
                <Activity size={12} color="#2ecc71" />
                <Text style={[styles.timeText, { color: "#2ecc71" }]}>OPEN NOW • {exp}</Text>
              </View>
            </View>

            <View style={[styles.trustBanner, { borderBottomColor: colors.border }]}>
              <CircleDot size={14} color="#2ecc71" />
              <Text style={[styles.trustText, { color: colors.textSecondary }]}>{labData.trust}</Text>
            </View>

            {/* Slots Building Closing Banner */}
            <View style={[styles.closingBanner, { backgroundColor: isDark ? 'rgba(230,126,34,0.1)' : '#fffdf0', borderColor: isDark ? 'rgba(230,126,34,0.2)' : '#fff1c1' }]}>
              <View style={styles.bannerInfo}>
                <View style={styles.bannerBadge}>
                  <Text style={styles.bannerBadgeText}>QUEUES BUILDING</Text>
                </View>
                <Text style={[styles.bannerMainText, { color: colors.text }]}>{labData.closingMessage}</Text>
              </View>
              <Image 
                source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2950/2950259.png' }} 
                style={styles.bannerClock} 
              />
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            {/* Action Buttons Row */}
            <View style={styles.actionButtonsRow}>
              <TouchableOpacity style={styles.actionCircleBtn} onPress={() => { tap(); setShowMapModal(true); }}>
                <View style={[styles.actionCircle, { borderColor: colors.border }]}>
                  <Navigation size={18} color={colors.accent} />
                </View>
                <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>Direction</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.actionCircleBtn} onPress={() => { tap(); alert("Lab profile URL copied to clipboard."); }}>
                <View style={[styles.actionCircle, { borderColor: colors.border }]}>
                  <Share2 size={18} color={colors.accent} />
                </View>
                <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>Share</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionCircleBtn} 
                onPress={() => {
                  tap();
                  alert(`Direct Dialing emergency diagnostic pre-auth wing: +91 877 228 1099`);
                }}
              >
                <View style={[styles.actionCircle, { borderColor: colors.border }]}>
                  <PhoneCall size={18} color="#e74c3c" />
                </View>
                <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>Call Lab</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Plus Care Promotion Banner */}
          <LinearGradient 
            colors={['#e3f2fd', '#bbdefb']} 
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 0 }}
            style={styles.plusPromo}
          >
            <Stethoscope size={20} color="#1565c0" />
            <Text style={styles.plusPromoText}>{labData.promo}</Text>
          </LinearGradient>

          {/* Segmented Tab Selector Row */}
          <View style={styles.tabSelectorContainer}>
            <View style={[styles.segmentedTabRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TouchableOpacity 
                style={[styles.tabButton, activeTab === 'packages' && [styles.activeTabButton, { backgroundColor: isDark ? '#333' : '#fff' }]]}
                onPress={() => { tap(); setActiveTab('packages'); }}
              >
                <FileText size={14} color={activeTab === 'packages' ? colors.accent : colors.textMuted} />
                <Text style={[styles.tabButtonText, { color: activeTab === 'packages' ? colors.text : colors.textMuted }]}>Packages</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.tabButton, activeTab === 'overview' && [styles.activeTabButton, { backgroundColor: isDark ? '#333' : '#fff' }]]}
                onPress={() => { tap(); setActiveTab('overview'); }}
              >
                <Info size={14} color={activeTab === 'overview' ? colors.accent : colors.textMuted} />
                <Text style={[styles.tabButtonText, { color: activeTab === 'overview' ? colors.text : colors.textMuted }]}>Overview</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.tabButton, activeTab === 'reviews' && [styles.activeTabButton, { backgroundColor: isDark ? '#333' : '#fff' }]]}
                onPress={() => { tap(); setActiveTab('reviews'); }}
              >
                <Star size={14} color={activeTab === 'reviews' ? colors.accent : colors.textMuted} />
                <Text style={[styles.tabButtonText, { color: activeTab === 'reviews' ? colors.text : colors.textMuted }]}>Reviews</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Dynamic Tab Body */}
          {activeTab === 'packages' && (
            <View style={styles.listingSection}>
              {/* Internal Search */}
              <View style={[styles.listingSearch, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                <Search size={18} color={colors.textMuted} />
                <TextInput 
                  placeholder={`Search packages in this lab...`}
                  placeholderTextColor={colors.textMuted}
                  style={[styles.searchField, { color: colors.text }]}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>

              {/* Specialty Scrollable Filters Tray */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersTray}>
                {labData.specialties.map((spec) => {
                  const isSelected = selectedSpecialty === spec.name;
                  return (
                    <TouchableOpacity 
                      key={spec.name} 
                      style={[
                        styles.specialtyChip, 
                        { 
                          borderColor: isSelected ? colors.accent : colors.border,
                          backgroundColor: isSelected ? colors.accent + '15' : colors.surface 
                        }
                      ]}
                      onPress={() => {
                        tap();
                        setSelectedSpecialty(spec.name);
                      }}
                    >
                      <IconComponent name={spec.icon} size={14} color={isSelected ? colors.accent : colors.textMuted} fill={isSelected ? colors.accent + '20' : 'transparent'} />
                      <Text style={[styles.specialtyChipText, { color: isSelected ? colors.accent : colors.textSecondary }]}>{spec.name}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <View style={[styles.sectionDivider, { backgroundColor: colors.border, borderColor: colors.border }]} />

              <Text style={[styles.categoryHeader, { color: colors.text }]}>{selectedSpecialty.toUpperCase()} HEALTH PACKAGES</Text>

              {/* Diagnostics Packages Item Listing */}
              <View style={styles.doctorListing}>
                {filteredLabItems.map((item, index) => (
                  <Animated.View 
                    key={item.id} 
                    entering={FadeInDown.delay(index * 100).springify()}
                  >
                    <TouchableOpacity 
                      activeOpacity={0.9}
                      style={[styles.doctorItem, { borderBottomColor: colors.border }]}
                      onPress={() => {
                        tap();
                        router.push({
                          pathname: '/service-detail',
                          params: {
                            id: item.id,
                            name: item.name,
                            image: item.image,
                            price: item.promoPrice,
                            detail: item.desc + ` Managed by NABL accredited laboratory systems, this profile includes full biochemical tracking and sample collection.`,
                            promise: item.specialty
                          }
                        });
                      }}
                    >
                      <View style={styles.doctorLeft}>
                        <View style={styles.specIconRow}>
                          <Heart size={12} color="#ff6b6b" fill="rgba(255, 107, 107, 0.2)" />
                          <Flame size={12} color="#e67e22" />
                          <View style={styles.expertTagCapsule}>
                            <Text style={styles.expertTagText}>{item.specialty.toUpperCase()}</Text>
                          </View>
                        </View>
                        <Text style={[styles.listingDocName, { color: colors.text }]}>{item.name}</Text>
                        <Text style={[styles.listingDocPrice, { color: colors.accent, fontWeight: '900' }]}>Fee: {item.promoPrice} <Text style={{ textDecorationLine: 'line-through', fontSize: 11, color: colors.textMuted }}>{item.price}</Text></Text>
                        
                        <View style={styles.getForBtn}>
                          <Text style={styles.getForText}>⚡ 100% CASHLESS AVAILABLE</Text>
                        </View>
                        <Text style={[styles.listingDocDesc, { color: colors.textSecondary }]} numberOfLines={2}>
                          {item.desc} Full analysis with clinical dispatch.
                        </Text>
                        
                        <View style={styles.itemActions}>
                          <TouchableOpacity 
                            style={[styles.actionIconBtn, { borderColor: colors.border }]}
                            onPress={() => alert(`Added ${item.name} checkup card to diagnostics tray.`)}
                          >
                            <Plus size={16} color={colors.text} />
                          </TouchableOpacity>
                          <TouchableOpacity 
                            style={[styles.actionIconBtn, { borderColor: colors.border }]}
                            onPress={() => alert("Directly sync biological test pre-auth to calendar.")}
                          >
                            <Calendar size={16} color={colors.text} />
                          </TouchableOpacity>
                        </View>
                      </View>
  
                      <View style={styles.doctorRight}>
                        <View style={styles.docImageContainer}>
                          <Image source={{ uri: item.image }} style={styles.docListingImg} />
                          <View style={[styles.bookBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <Text style={styles.bookBtnText}>BOOK</Text>
                            <Text style={styles.bookPlus}>+</Text>
                          </View>
                          <Text style={styles.customisable}>FREE HOME COLLECTION</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  </Animated.View>
                ))}
                
                {filteredLabItems.length === 0 && (
                  <View style={styles.emptySearch}>
                    <Search size={48} color={colors.textMuted} strokeWidth={1} />
                    <Text style={[styles.emptySearchText, { color: colors.textSecondary }]}>No packages found for "{searchQuery}"</Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {activeTab === 'overview' && (
            <Animated.View entering={FadeInDown.duration(300)} style={styles.infoSection}>
              {/* Lab details */}
              <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.infoCardTitle, { color: colors.text }]}>ABOUT THE LABORATORY</Text>
                <Text style={[styles.infoCardBody, { color: colors.textSecondary }]}>
                  {name} represents the gold standard in diagnostic medical sequencing in Tirupati. Empowered by automatic biochem analyzers, digital radiology screening films, and molecular NABL certifications.
                </Text>
              </View>

              {/* Lab facilities */}
              <View style={styles.gridFacilities}>
                <View style={[styles.facilityBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <ShieldCheck size={20} color="#2ecc71" />
                  <Text style={[styles.facilityLabel, { color: colors.text }]}>NABL GOLD STANDARD</Text>
                  <Text style={[styles.facilitySub, { color: colors.textMuted }]}>Certified diagnostics</Text>
                </View>

                <View style={[styles.facilityBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <Clock size={20} color={colors.accent} />
                  <Text style={[styles.facilityLabel, { color: colors.text }]}>FAST REPORTING</Text>
                  <Text style={[styles.facilitySub, { color: colors.textMuted }]}>Reports in 4 to 12 hours</Text>
                </View>
              </View>

              {/* Certificates */}
              <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border, marginTop: 16 }]}>
                <Text style={[styles.infoCardTitle, { color: colors.text }]}>LICENSES & CERTIFICATIONS</Text>
                <View style={styles.schemeItem}>
                  <Sparkles size={14} color="#e67e22" />
                  <Text style={[styles.schemeText, { color: colors.text }]}>National Accreditation Board (NABL) Certified</Text>
                </View>
                <View style={styles.schemeItem}>
                  <Sparkles size={14} color="#e67e22" />
                  <Text style={[styles.schemeText, { color: colors.text }]}>ISO 9001:2015 Molecular Sequencer Standards</Text>
                </View>
                <View style={styles.schemeItem}>
                  <Sparkles size={14} color="#e67e22" />
                  <Text style={[styles.schemeText, { color: colors.text }]}>AERB Safety Radiation Standard Compliance</Text>
                </View>
              </View>

              {/* Map Preview Widget */}
              <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border, marginTop: 16, overflow: 'hidden', padding: 0 }]}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format&fit=crop' }} 
                  style={styles.mapPreviewImg} 
                />
                <View style={{ padding: 16 }}>
                  <Text style={[styles.mapPreviewTitle, { color: colors.text }]}>DIAGNOSTIC ROUTE MAP</Text>
                  <Text style={[styles.mapPreviewSub, { color: colors.textSecondary }]}>SVIMS Road, Near Main Gate Campus, Tirupati</Text>
                  
                  <TouchableOpacity style={styles.mapBtn} onPress={() => { tap(); setShowMapModal(true); }}>
                    <Compass size={16} color="#fff" />
                    <Text style={styles.mapBtnText}>VIEW LIVE DIRECTIONS</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>
          )}

          {activeTab === 'reviews' && (
            <Animated.View entering={FadeInDown.duration(300)} style={styles.reviewsSection}>
              {/* Rating metrics */}
              <View style={[styles.ratingMetricsContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.ratingNumberBox}>
                  <Text style={[styles.ratingBigNumber, { color: colors.text }]}>{rating || '4.9'}</Text>
                  <View style={styles.starsRow}>
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                  </View>
                  <Text style={[styles.reviewsCountText, { color: colors.textMuted }]}>124 local patient reviews</Text>
                </View>

                {/* Rating Bar shares */}
                <View style={styles.progressBarsTray}>
                  <View style={styles.progressBarRow}>
                    <Text style={[styles.barLabel, { color: colors.textSecondary }]}>5 ★</Text>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, { width: '90%', backgroundColor: '#2ecc71' }]} />
                    </View>
                    <Text style={[styles.barPercentText, { color: colors.textMuted }]}>90%</Text>
                  </View>
                  <View style={styles.progressBarRow}>
                    <Text style={[styles.barLabel, { color: colors.textSecondary }]}>4 ★</Text>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, { width: '8%', backgroundColor: '#3498db' }]} />
                    </View>
                    <Text style={[styles.barPercentText, { color: colors.textMuted }]}>8%</Text>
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
                {VERIFIED_LAB_REVIEWS.map((rev) => (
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
                      <TouchableOpacity style={[styles.likeBtn, { borderColor: colors.border }]} onPress={() => tap()}>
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
      </ScrollView>



      {/* Slide-up directions modal */}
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
                <Text style={[styles.modalTitle, { color: colors.text }]}>DIAGNOSTIC ROUTE</Text>
              </View>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setShowMapModal(false)}>
                <X size={18} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={[styles.mapMockupContainer, { backgroundColor: isDark ? '#111' : '#f0f4f8' }]}>
              {/* Grid lines */}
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
                <Text style={styles.distanceBadgeText}>NO TRAFFIC • 5 MINS</Text>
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
                  <Text style={[styles.routeAddressTitle, { color: colors.text }]}>{String(name).toUpperCase()}</Text>
                  <Text style={[styles.routeAddressSub, { color: colors.textSecondary }]}>{role}, SVIMS Road, Tirupati, AP</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.modalSubmitBtn}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                setShowMapModal(false);
                Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(String(name) + ' Tirupati')}`);
              }}
            >
              <Compass size={18} color="#fff" />
              <Text style={styles.modalSubmitBtnText}>LAUNCH SYSTEM MAPS</Text>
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
  headerContainer: {
    height: 240,
    width: '100%',
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  adeleInfoContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 20,
    zIndex: 5,
  },
  adeleName: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '300',
    letterSpacing: 8,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  adeleNumber: {
    color: '#FFD700',
    fontSize: 26,
    fontWeight: '300',
    letterSpacing: 2,
  },
  contentOverlay: {
    marginTop: 0, 
    paddingTop: 60,
  },
  adeleDecorationRow: {
    position: 'absolute',
    bottom: -50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    zIndex: 20,
  },
  adeleAvatarWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#fff',
    backgroundColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  adeleAvatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  profileCard: {
    marginHorizontal: 16,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  profileHeaderCentered: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  hospitalNameCentered: {
    fontSize: 20,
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

  plusPromo: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  plusPromoText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1565c0',
    flex: 1,
  },

  // Tab Navigation Styles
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

  // Listing section styles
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
  sectionDivider: {
    height: 1,
    marginHorizontal: 16,
    marginBottom: 20,
    borderStyle: 'dashed',
    borderWidth: 1,
  },
  categoryHeader: {
    fontSize: 14,
    fontWeight: '900',
    paddingHorizontal: 16,
    marginBottom: 16,
    letterSpacing: 1,
  },

  // Items listing
  doctorListing: {
    paddingHorizontal: 16,
    gap: 24,
  },
  doctorItem: {
    flexDirection: 'row',
    paddingBottom: 16,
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
    fontSize: 16,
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
    width: 90,
    alignItems: 'center',
  },
  docImageContainer: {
    width: 90,
    height: 110,
    position: 'relative',
  },
  docListingImg: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  bookBtn: {
    position: 'absolute',
    bottom: -10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 76,
    height: 32,
    borderWidth: 1,
    alignSelf: 'center',
    left: 7,
  },
  bookBtnText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#e74c3c',
  },
  bookPlus: {
    fontSize: 8,
    fontWeight: '900',
    color: '#e74c3c',
    position: 'absolute',
    top: 2,
    right: 6,
  },
  customisable: {
    fontSize: 8,
    fontWeight: '900',
    color: '#e74c3c',
    marginTop: 14,
    letterSpacing: 0.5,
    textAlign: 'center',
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

  // Overview tab styles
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

  // Reviews tab styles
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

  // Bottom floating pass ribbon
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
