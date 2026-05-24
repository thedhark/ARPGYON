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
  Modal,
  Image
} from 'react-native';
import { router } from 'expo-router';
import { 
  ArrowLeft, 
  Search, 
  Building2, 
  PhoneCall, 
  Plus, 
  ChevronRight, 
  Activity, 
  Stethoscope, 
  CalendarClock,
  Navigation,
  QrCode,
  Sparkles,
  Sliders,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  UploadCloud,
  X,
  CreditCard,
  ShieldCheck,
  Info
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInRight, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import { useTheme } from '@/hooks/useTheme';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function SurgeryScreen() {
  const { colors, isDark } = useTheme();
  const [selectedDept, setSelectedDept] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedSurgeryId, setSelectedSurgeryId] = useState('2'); // Knee replacement by default
  const [showCardModal, setShowCardModal] = useState(false);

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  const successTap = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

  const DEPARTMENTS = ['All', 'General', 'Orthopedics', 'Cardiology', 'Ophthalmology'];

  const SURGERIES = [
    { id: '1', name: 'Laparoscopic Cholecystectomy', dept: 'General', estimate: '₹60,000 - ₹90,000', insuranceCover: '100% Cashless Available', icon: Activity, desc: 'Minimally invasive keyhole surgery to remove gallbladder.' },
    { id: '2', name: 'Total Knee Replacement', dept: 'Orthopedics', estimate: '₹1,50,000 - ₹2,20,000', insuranceCover: 'Approved under SV RIMS', icon: Stethoscope, desc: 'Advanced joint replacement for severe osteoarthritis.' },
    { id: '3', name: 'Angioplasty & Stent Placement', dept: 'Cardiology', estimate: '₹1,20,000 - ₹1,80,000', insuranceCover: '100% cashless available', icon: Activity, desc: 'Restores blood flow to heart muscle in blockages.' },
    { id: '4', name: 'Laser Cataract Surgery (MICS)', dept: 'Ophthalmology', estimate: '₹25,000 - ₹45,000', insuranceCover: 'State Govt Scheme Empanelled', icon: Stethoscope, desc: 'Micro-incision sutureless procedure for vision restoration.' }
  ];

  const SURGEONS = [
    { name: 'Dr. A. Sudheer Kumar, MS', specialty: 'Senior Laparoscopic Surgeon', experience: '18 Yrs Exp', rating: '4.9', hospital: 'SV RIMS Specialty Clinic' },
    { name: 'Dr. C. Madhava Rao, MS, MCh', specialty: 'Consultant Cardiologist', experience: '22 Yrs Exp', rating: '4.8', hospital: 'Tirupati Govt Medical Hub' }
  ];

  const activeSurgeryInfo = SURGERIES.find(s => s.id === selectedSurgeryId) || SURGERIES[0];

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Premium Floating Header */}
      <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.surface }]}>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.background }]} onPress={() => { tap(); router.back(); }}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Surgical Hub</Text>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.background }]} onPress={() => { tap(); setShowCardModal(true); }}>
          <QrCode size={20} color="#4facfe" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Interactive Digital Holographic Surgical Pass Card */}
        <View style={styles.cardContainer}>
          <Animated.View entering={FadeInUp.delay(100).springify()}>
            <View style={[styles.digitalCard, styles.premiumCardShadow, { backgroundColor: '#ffffff', minHeight: 240, justifyContent: 'space-between', padding: 20 }]}>
              <LinearGradient
                colors={['#ffffff', '#f8fafc']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFillObject}
              />
              
              {/* 3D Fluid Wave Ribbon Vector */}
              <View style={styles.ribbonContainer}>
                <Svg width="100%" height="100%" viewBox="0 0 350 200" preserveAspectRatio="none">
                  <Defs>
                    <SvgLinearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <Stop offset="0%" stopColor="#FF9933" stopOpacity={0.85} />
                      <Stop offset="45%" stopColor="#FFFFFF" stopOpacity={0.9} />
                      <Stop offset="55%" stopColor="#FFFFFF" stopOpacity={0.9} />
                      <Stop offset="100%" stopColor="#138808" stopOpacity={0.85} />
                    </SvgLinearGradient>
                    <SvgLinearGradient id="glossGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <Stop offset="0%" stopColor="#ffffff" stopOpacity={0} />
                      <Stop offset="50%" stopColor="#ffffff" stopOpacity={0.4} />
                      <Stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                    </SvgLinearGradient>
                  </Defs>

                  {/* Behind Fold / Shadows */}
                  <Path
                    d="M -20,135 C 30,185 70,80 120,80"
                    fill="none"
                    stroke="rgba(0,0,0,0.06)"
                    strokeWidth="38"
                    strokeLinecap="round"
                  />
                  <Path
                    d="M 180,130 C 200,150 230,150 260,150 C 310,150 330,40 380,55"
                    fill="none"
                    stroke="rgba(0,0,0,0.06)"
                    strokeWidth="38"
                    strokeLinecap="round"
                  />

                  {/* Main Ribbon Stroke - Left side */}
                  <Path
                    d="M -20,135 C 30,185 70,80 120,80"
                    fill="none"
                    stroke="url(#ribbonGrad)"
                    strokeWidth="32"
                    strokeLinecap="round"
                  />

                  {/* Main Ribbon Stroke - Right side */}
                  <Path
                    d="M 180,130 C 200,150 230,150 260,150 C 310,150 330,40 380,55"
                    fill="none"
                    stroke="url(#ribbonGrad)"
                    strokeWidth="32"
                    strokeLinecap="round"
                  />

                  {/* Accent stripes inside ribbon */}
                  <Path
                    d="M -20,123 C 30,173 70,68 120,68"
                    fill="none"
                    stroke="#FFA35B"
                    strokeWidth="1.5"
                    opacity={0.4}
                  />
                  <Path
                    d="M 180,118 C 200,138 230,138 260,138 C 310,138 330,28 380,43"
                    fill="none"
                    stroke="#FFA35B"
                    strokeWidth="1.5"
                    opacity={0.4}
                  />

                  <Path
                    d="M -20,147 C 30,197 70,92 120,92"
                    fill="none"
                    stroke="#4CD084"
                    strokeWidth="1.5"
                    opacity={0.4}
                  />
                  <Path
                    d="M 180,142 C 200,162 230,162 260,162 C 310,162 330,52 380,67"
                    fill="none"
                    stroke="#4CD084"
                    strokeWidth="1.5"
                    opacity={0.4}
                  />

                  {/* Gloss Overlay */}
                  <Path
                    d="M -20,133 C 30,183 70,78 120,78"
                    fill="none"
                    stroke="url(#glossGrad)"
                    strokeWidth="16"
                    strokeLinecap="round"
                    opacity={0.35}
                  />
                  <Path
                    d="M 180,128 C 200,148 230,148 260,148 C 310,148 330,38 380,53"
                    fill="none"
                    stroke="url(#glossGrad)"
                    strokeWidth="16"
                    strokeLinecap="round"
                    opacity={0.35}
                  />
                </Svg>
              </View>

              {/* Card Content Layout */}
              <View style={styles.cardHeader}>
                <View style={styles.cardBrand}>
                  <View style={styles.brandIconWrapper}>
                    <View style={styles.axisChevron1} />
                    <View style={styles.axisChevron2} />
                  </View>
                  <Text style={[styles.cardBrandText, { color: '#0f172a' }]}>AAROGYA</Text>
                </View>
                <LinearGradient
                  colors={['#10b981', '#059669']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.statusPill, { paddingHorizontal: 10, paddingVertical: 5 }]}
                >
                  <Text style={[styles.statusText, { color: '#ffffff', fontWeight: '900', fontSize: 8 }]}>PRE-AUTH CLEARED</Text>
                </LinearGradient>
              </View>

              {/* Central Body Row: Profile Pic on the Left, Details & Name on the Right */}
              <View style={styles.aarogyaCardBody}>
                <View style={[styles.cardProfilePicContainer, { width: 56, height: 56, borderRadius: 16, borderColor: '#d4af37', borderWidth: 2 }]}>
                  <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop' }} 
                    style={styles.cardProfilePic} 
                  />
                  <View style={styles.photoActiveDot} />
                </View>
                
                <View style={styles.detailsContainer}>
                  <Text style={styles.uhcidLabel}>SURGICAL PRE-AUTH ID</Text>
                  <Text style={[styles.uhcidNumber, { color: '#b45309', fontSize: 15 }]}>SA-102 9384 7561</Text>
                  <Text style={[styles.axisNameText, { marginTop: 4, fontSize: 13, color: '#0f172a' }]}>DHAR K.</Text>
                </View>
              </View>

              {/* Bottom Row - Max Cover & Actions */}
              <View style={[styles.cardFooter, { marginBottom: 0 }]}>
                <View>
                  <Text style={styles.uhcidLabel}>MAX SCHEME COVER</Text>
                  <Text style={[styles.cardCoverageVal, { color: '#0f172a' }]}>₹5,00,000</Text>
                </View>
                <View style={[styles.cardActionRow, { borderTopWidth: 0, paddingTop: 0 }]}>
                  <TouchableOpacity style={[styles.cardActionBtn, { backgroundColor: 'rgba(15, 23, 42, 0.05)', paddingHorizontal: 12, height: 32 }]} onPress={() => { tap(); setShowCardModal(true); }}>
                    <QrCode size={12} color="rgba(15,23,42,0.8)" />
                    <Text style={[styles.cardActionBtnText, { color: 'rgba(15,23,42,0.8)', fontSize: 10 }]}>QR Code</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Animated.View>
        </View>

        {/* Premium Segmented Tab Controls */}
        <View style={styles.tabWrapper}>
          <View style={[styles.tabContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {['Overview', 'Surgeries', 'Surgeons'].map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  style={[
                    styles.tabButton, 
                    isSelected && { backgroundColor: '#4facfe' }
                  ]}
                  onPress={() => { tap(); setActiveTab(tab); }}
                >
                  <Text style={[styles.tabButtonText, { color: isSelected ? '#fff' : colors.textSecondary }]}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'Overview' && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tabContent}>
            
            {/* Interactive Surgery Selector & Cost Estimator Slider */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Surgical Cost Estimator</Text>
              <View style={[styles.estimatorCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.estimatorHeader}>
                  <Sliders size={18} color="#4facfe" />
                  <Text style={[styles.estimatorTitle, { color: colors.text }]}>Cashless Cover Estimator</Text>
                </View>
                
                <Text style={[styles.estimatorSub, { color: colors.textSecondary }]}>
                  Select empanelled procedure to estimate insurance approval and standard package:
                </Text>
                
                <View style={styles.estimatorSliderTrack}>
                  {SURGERIES.map((s) => {
                    const isSelected = selectedSurgeryId === s.id;
                    return (
                      <TouchableOpacity
                        key={s.id}
                        style={[
                          styles.sliderTick,
                          { 
                            borderColor: isSelected ? '#4facfe' : colors.border,
                            backgroundColor: isSelected ? '#4facfe' : colors.background
                          }
                        ]}
                        onPress={() => {
                          tap();
                          setSelectedSurgeryId(s.id);
                        }}
                      >
                        <Text style={[styles.sliderTickText, { color: isSelected ? '#fff' : colors.textSecondary }]} numberOfLines={1}>
                          {s.id === '1' ? 'Gastro' : s.id === '2' ? 'Knee' : s.id === '3' ? 'Cardiac' : 'Cataract'}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                
                <View style={[styles.estimatorResultRow, { backgroundColor: colors.background }]}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <Text style={styles.resultLabel}>ESTIMATED RATE PACKAGE</Text>
                    <Text style={[styles.resultValue, { color: colors.text }]} numberOfLines={1}>
                      {activeSurgeryInfo.estimate}
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={[styles.estimatorApplyBtn, { backgroundColor: '#4facfe' }]} 
                    onPress={() => {
                      successTap();
                      alert(`Surgical booking request for ${activeSurgeryInfo.name} sent to empanelled doctors. Instant consultation slot scheduled!`);
                    }}
                  >
                    <Text style={styles.estimatorApplyText}>Book OT</Text>
                    <ArrowUpRight size={14} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Surgical benefits details */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Surgical Protection Benefits</Text>
              <LinearGradient
                colors={['#e6f7ff', '#bae7ff']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.benefitsBanner}
              >
                <View style={styles.benefitRow}>
                  <ShieldCheck size={20} color="#4facfe" />
                  <View style={styles.benefitInfo}>
                    <Text style={[styles.benefitTitle, { color: '#0050b3' }]}>100% Cashless Surgery</Text>
                    <Text style={[styles.benefitDesc, { color: '#003a8c' }]}>All pre-auth empanelled surgeries feature complete direct billing including surgeon fees and OT cost.</Text>
                  </View>
                </View>
                <View style={styles.benefitRow}>
                  <Info size={20} color="#4facfe" />
                  <View style={styles.benefitInfo}>
                    <Text style={[styles.benefitTitle, { color: '#0050b3' }]}>Dedicated Post-Op Guide</Text>
                    <Text style={[styles.benefitDesc, { color: '#003a8c' }]}>Every surgery booked via Triangle is assigned a dedicated clinical post-op care coordinator.</Text>
                  </View>
                </View>
              </LinearGradient>
            </View>
          </Animated.View>
        )}

        {/* TAB 2: SURGERIES */}
        {activeTab === 'Surgeries' && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tabContent}>
            
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Specialties Filter</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.deptScroll}>
                {DEPARTMENTS.map((dept) => {
                  const isSelected = dept === selectedDept;
                  return (
                    <TouchableOpacity
                      key={dept}
                      style={[
                        styles.deptChip, 
                        { backgroundColor: isSelected ? '#4facfe' : colors.surface, borderColor: isSelected ? '#4facfe' : colors.border }
                      ]}
                      onPress={() => { tap(); setSelectedDept(dept); }}
                    >
                      <Text style={[styles.deptChipText, { color: isSelected ? '#fff' : colors.textSecondary }]}>
                        {dept.toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Empanelled Surgery Details</Text>
              
              <View style={[styles.searchWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Search size={18} color={colors.textMuted} />
                <TextInput
                  placeholder="Search Laparoscopy, Knee, Cataract, Stent..."
                  placeholderTextColor={colors.textMuted}
                  style={[styles.searchInput, { color: colors.text }]}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>

              {SURGERIES.filter(
                s => (selectedDept === 'All' || s.dept === selectedDept) && s.name.toLowerCase().includes(searchQuery.toLowerCase())
              ).map((surgery, idx) => {
                const Icon = surgery.icon;
                return (
                  <Animated.View 
                    key={surgery.id} 
                    entering={FadeInDown.delay(idx * 80).springify()}
                    style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  >
                    <View style={styles.surgeryHeader}>
                      <View style={[styles.surgeryIconBg, { backgroundColor: '#4facfe12' }]}>
                        <Icon size={18} color="#4facfe" />
                      </View>
                      <View style={styles.surgeryInfo}>
                        <Text style={[styles.surgeryName, { color: colors.text }]}>{surgery.name}</Text>
                        <Text style={[styles.surgeryDept, { color: colors.accent }]}>{surgery.dept.toUpperCase()} SURGERY</Text>
                      </View>
                    </View>

                    <Text style={[styles.surgeryDesc, { color: colors.textSecondary }]}>{surgery.desc}</Text>

                    <View style={[styles.infoRow, { backgroundColor: colors.border + '30' }]}>
                      <Info size={14} color={colors.textSecondary} />
                      <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                        Estimate: <Text style={styles.boldText}>{surgery.estimate}</Text>
                      </Text>
                    </View>

                    <View style={[styles.divider, { backgroundColor: colors.border }]} />

                    <View style={styles.surgeryFooter}>
                      <Text style={styles.insuranceText}>{surgery.insuranceCover}</Text>
                      <TouchableOpacity style={styles.bookBtn} onPress={() => { tap(); alert(`Booking direct consultation for ${surgery.name}`); }}>
                        <Text style={styles.bookBtnText}>Book Clinic</Text>
                        <ChevronRight size={14} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  </Animated.View>
                );
              })}
            </View>

          </Animated.View>
        )}

        {/* TAB 3: SURGEONS */}
        {activeTab === 'Surgeons' && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tabContent}>
            
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Top Rated Surgical Specialists</Text>
              {SURGEONS.map((surg, idx) => (
                <Animated.View 
                  key={idx} 
                  entering={FadeInRight.delay(idx * 100).springify()}
                  style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={styles.surgeonRow}>
                    <View style={styles.surgeonInfo}>
                      <Text style={[styles.surgeonName, { color: colors.text }]}>{surg.name}</Text>
                      <Text style={[styles.surgeonSpecialty, { color: colors.textSecondary }]}>{surg.specialty} • {surg.experience}</Text>
                      <Text style={[styles.surgeonHospital, { color: colors.textMuted }]}>{surg.hospital}</Text>
                    </View>
                    <TouchableOpacity style={styles.surgeonCallBtn} onPress={() => { successTap(); alert(`Appointment request sent to ${surg.name} SV RIMS office.`); }}>
                      <CalendarClock size={20} color="#fff" />
                    </TouchableOpacity>
                  </View>
                </Animated.View>
              ))}
            </View>

          </Animated.View>
        )}
      </ScrollView>

      {/* Interactive QR Code Digital Health Card Modal */}
      <Modal
        visible={showCardModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCardModal(false)}
      >
        <BlurView intensity={80} style={styles.modalContainer}>
          <Animated.View 
            entering={FadeInUp.springify()} 
            style={[styles.modalContent, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Digital Surgical Pass</Text>
              <TouchableOpacity 
                style={[styles.closeBtn, { backgroundColor: colors.background }]} 
                onPress={() => { tap(); setShowCardModal(false); }}
              >
                <X size={18} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.qrContainer}>
              <View style={styles.qrImage}>
                <QrCode size={160} color="#4facfe" />
              </View>
              <Text style={[styles.qrInstructions, { color: colors.textSecondary }]}>
                Present this surgical pre-auth QR at empanelled SV RIMS or Govt Medical Hub admission counter for instant cashless clearance.
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            {/* Simulated Wallet Integrations */}
            <View style={styles.walletRow}>
              <TouchableOpacity 
                style={[styles.walletBtn, { backgroundColor: '#000' }]}
                onPress={() => { successTap(); alert("Surgical parameters synced with Apple Wallet keychain."); }}
              >
                <CreditCard size={14} color="#fff" />
                <Text style={styles.walletBtnText}>Add to Apple Wallet</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.walletBtn, { backgroundColor: '#4285F4' }]}
                onPress={() => { successTap(); alert("Surgical parameters synced with Google Wallet dashboard."); }}
              >
                <CreditCard size={14} color="#fff" />
                <Text style={styles.walletBtnText}>Add to Google Pay</Text>
              </TouchableOpacity>
            </View>

          </Animated.View>
        </BlurView>
      </Modal>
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
    zIndex: 20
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
  cardContainer: {
    paddingHorizontal: 16,
    paddingTop: 16
  },
  digitalCard: {
    borderRadius: 24,
    padding: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  premiumCardShadow: {
    shadowColor: '#4facfe',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 12,
  },
  holoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    opacity: 0.15,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  cardBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardBrandText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  cardTypeBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  cardTypeText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },
  cardNumberContainer: {
    marginBottom: 24,
  },
  cardChipText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  cardNumber: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardHolderLabel: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  cardHolderName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  cardCoverageVal: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
  },
  cardActionRow: {
    flexDirection: 'row',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.15)',
    paddingTop: 16,
  },
  cardActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    height: 36,
    borderRadius: 12,
  },
  cardActionBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },
  tabWrapper: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    padding: 4,
    height: 48,
  },
  tabButton: {
    flex: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabButtonText: {
    fontSize: 12,
    fontWeight: '800',
  },
  tabContent: {
    paddingBottom: 24,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  claimHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  claimTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  claimNumber: {
    fontSize: 14,
    fontWeight: '900',
  },
  statusPill: {
    backgroundColor: 'rgba(243, 156, 18, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    color: '#f39c12',
    fontSize: 9,
    fontWeight: '900',
  },
  claimDetail: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  stepperContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginVertical: 12,
    paddingHorizontal: 6,
  },
  stepItem: {
    flex: 1,
    alignItems: 'center',
  },
  stepHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
  },
  stepDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },
  stepLine: {
    height: 2,
    width: '100%',
    position: 'absolute',
    left: '50%',
    right: 0,
    zIndex: 1,
  },
  stepLabel: {
    fontSize: 10,
    fontWeight: '800',
    marginTop: 6,
    textAlign: 'center',
  },
  uploadDropzone: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  uploadText: {
    fontSize: 12,
    fontWeight: '800',
  },
  uploadSub: {
    fontSize: 10,
    color: '#888',
    fontWeight: '500',
  },
  benefitsBanner: {
    borderRadius: 24,
    padding: 20,
    gap: 16,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  benefitInfo: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  benefitDesc: {
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 16,
  },
  searchWrap: {
    height: 52,
    borderRadius: 16,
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
  deptScroll: {
    paddingRight: 20,
    gap: 8,
    paddingBottom: 16,
  },
  deptChip: {
    paddingHorizontal: 16,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deptChipText: {
    fontSize: 11,
    fontWeight: '800',
  },
  surgeryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  surgeryIconBg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  surgeryInfo: {
    flex: 1,
    marginLeft: 12,
  },
  surgeryName: {
    fontSize: 14,
    fontWeight: '800',
  },
  surgeryDept: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  surgeryDesc: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    gap: 8,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 11,
    fontWeight: '700',
  },
  boldText: {
    fontWeight: '900',
  },
  surgeryFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  insuranceText: {
    color: '#2ecc71',
    fontSize: 11,
    fontWeight: '800',
  },
  bookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4facfe',
    paddingHorizontal: 12,
    height: 32,
    borderRadius: 16,
    gap: 4,
  },
  bookBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },
  surgeonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  surgeonInfo: {
    flex: 1,
    paddingRight: 16,
  },
  surgeonName: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  surgeonSpecialty: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  surgeonHospital: {
    fontSize: 11,
    fontWeight: '600',
  },
  surgeonCallBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#4facfe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  estimatorCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
  },
  estimatorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  estimatorTitle: {
    fontSize: 15,
    fontWeight: '900',
  },
  estimatorSub: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 20,
  },
  estimatorSliderTrack: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  sliderTick: {
    width: 78,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderTickText: {
    fontSize: 10,
    fontWeight: '800',
  },
  estimatorResultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  resultLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#888',
    letterSpacing: 1,
    marginBottom: 2,
  },
  resultValue: {
    fontSize: 18,
    fontWeight: '900',
  },
  estimatorApplyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 20,
  },
  estimatorApplyText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '900',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    borderRadius: 32,
    borderWidth: 1,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  qrImage: {
    width: 180,
    height: 180,
    borderRadius: 16,
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 16,
  },
  qrInstructions: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 10,
  },
  walletRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  walletBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 40,
    borderRadius: 14,
  },
  walletBtnText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '900',
  },
  ribbonContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
    overflow: 'hidden',
  },
  brandIconWrapper: {
    width: 22,
    height: 18,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  axisChevron1: {
    position: 'absolute',
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderBottomWidth: 14,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#861F41',
    transform: [{ rotate: '-35deg' }],
    left: 1,
  },
  axisChevron2: {
    position: 'absolute',
    width: 6,
    height: 6,
    backgroundColor: '#861F41',
    bottom: 1,
    right: 2,
    transform: [{ rotate: '45deg' }],
  },
  aarogyaCardBody: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginVertical: 12,
  },
  cardProfilePicContainer: {
    width: 46,
    height: 46,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(15, 23, 42, 0.15)',
    overflow: 'hidden',
    backgroundColor: '#f1f5f9',
    position: 'relative',
  },
  cardProfilePic: {
    width: '100%',
    height: '100%',
  },
  photoActiveDot: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2ecc71',
    borderWidth: 1,
    borderColor: '#fff',
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  uhcidLabel: {
    color: '#475569',
    fontSize: 7.5,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  uhcidNumber: {
    color: '#b45309',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 2.0,
  },
  axisNameText: {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2.0,
  },
});
