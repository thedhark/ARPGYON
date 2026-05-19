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
  ShieldCheck, 
  Search, 
  Activity, 
  Building2, 
  PhoneCall, 
  Plus, 
  ChevronRight, 
  FileText, 
  HeartHandshake,
  QrCode,
  Sparkles,
  Sliders,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  UploadCloud,
  X,
  CreditCard
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInRight, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/hooks/useTheme';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function InsuranceScreen() {
  const { colors, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedCoverage, setSelectedCoverage] = useState(10); // in Lakhs
  const [showCardModal, setShowCardModal] = useState(false);

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  const successTap = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

  const POLICIES = [
    { id: '1', name: 'Triangle Health Premium', coverage: '₹10,00,000', premium: '₹499/mo', desc: 'Comprehensive health cover with 0% co-payment and room rent waiver.' },
    { id: '2', name: 'Critical Illness Shield', coverage: '₹25,00,000', premium: '₹799/mo', desc: 'Direct lump sum cash payout on diagnosis of major clinical diseases.' },
    { id: '3', name: 'Family Floater Care', coverage: '₹15,00,000', premium: '₹899/mo', desc: 'Single-premium coverage for up to 4 direct family members.' },
  ];

  const HOSPITALS = [
    { name: 'SV RIMS Specialty Hospital', location: 'Alipiri Road, Tirupati', rating: '4.8', distance: '1.2 km', empanelled: ['All', 'SVIMS Approved', '100% Cashless', 'Nearest'] },
    { name: 'Lotus Children & Care Hospital', location: 'Bairagipatteda, Tirupati', rating: '4.7', distance: '2.5 km', empanelled: ['All', '100% Cashless', 'Govt Schemes'] },
    { name: 'Apollo Integrated Clinic', location: 'Ramanuja Circle, Tirupati', rating: '4.9', distance: '3.1 km', empanelled: ['All', '100% Cashless', 'Nearest'] },
    { name: 'Tirupati Govt Medical Hub', location: 'Alipiri Road, Tirupati', rating: '4.6', distance: '2.9 km', empanelled: ['All', 'Govt Schemes'] },
  ];

  const FILTERS = ['All', '100% Cashless', 'SVIMS Approved', 'Govt Schemes', 'Nearest'];

  const filteredHospitals = HOSPITALS.filter(
    h => h.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
         (selectedFilter === 'All' || h.empanelled.includes(selectedFilter))
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Premium Floating Header */}
      <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.surface }]}>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.background }]} onPress={() => { tap(); router.back(); }}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Medical Insurance</Text>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.background }]} onPress={() => { tap(); setShowCardModal(true); }}>
          <QrCode size={20} color={colors.accent} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Interactive Digital Holographic Insurance Card */}
        <View style={styles.cardContainer}>
          <Animated.View entering={FadeInUp.delay(100).springify()}>
            <LinearGradient
              colors={isDark ? ['#6200ea', '#1a237e'] : ['#7f00ff', '#e100ff']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.digitalCard, styles.premiumCardShadow]}
            >
              {/* Holographic Glowing Overlay Effect */}
              <View style={styles.holoOverlay} />
              
              <View style={styles.cardHeader}>
                <View style={styles.cardBrand}>
                  <Activity size={22} color="#fff" />
                  <Text style={styles.cardBrandText}>TRIANGLE CARE</Text>
                </View>
                <View style={styles.cardTypeBadge}>
                  <Text style={styles.cardTypeText}>PLATINUM PLUS</Text>
                </View>
              </View>

              <View style={styles.cardNumberContainer}>
                <Text style={styles.cardChipText}>MEMBER ID</Text>
                <Text style={styles.cardNumber}>TR-908 4118 9031</Text>
              </View>

              <View style={styles.cardFooter}>
                <View>
                  <Text style={styles.cardHolderLabel}>POLICY HOLDER</Text>
                  <Text style={styles.cardHolderName}>DHAR K.</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.cardHolderLabel}>MAX COVERAGE</Text>
                  <Text style={styles.cardCoverageVal}>₹25,00,000</Text>
                </View>
              </View>
              
              {/* Card Interactive Actions */}
              <View style={styles.cardActionRow}>
                <TouchableOpacity style={styles.cardActionBtn} onPress={() => { tap(); setShowCardModal(true); }}>
                  <QrCode size={14} color="#fff" />
                  <Text style={styles.cardActionBtnText}>Digital Card QR</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cardActionBtn} onPress={() => { successTap(); }}>
                  <Sparkles size={14} color="#fff" />
                  <Text style={styles.cardActionBtnText}>NFC Quick Tap</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </Animated.View>
        </View>

        {/* Premium Segmented Tab Controls */}
        <View style={styles.tabWrapper}>
          <View style={[styles.tabContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {['Overview', 'Hospitals', 'Policies'].map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  style={[
                    styles.tabButton, 
                    isSelected && { backgroundColor: colors.accent }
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
            
            {/* Quick Claims Status Stepper */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Active Claim Tracker</Text>
              <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.claimHeader}>
                  <View style={styles.claimTitleWrap}>
                    <FileText size={18} color={colors.accent} />
                    <Text style={[styles.claimNumber, { color: colors.text }]}>Claim #TR-98319-A</Text>
                  </View>
                  <View style={styles.statusPill}>
                    <Text style={styles.statusText}>IN REVIEW</Text>
                  </View>
                </View>
                
                <Text style={[styles.claimDetail, { color: colors.textSecondary }]}>
                  SV RIMS Specialty • ₹42,500 requested on 16 May 2026
                </Text>

                {/* Progress Stepper with micro animations */}
                <View style={styles.stepperContainer}>
                  {[
                    { label: 'Initiated', active: true, completed: true },
                    { label: 'In Review', active: true, completed: false },
                    { label: 'Pre-Auth', active: false, completed: false },
                    { label: 'Settled', active: false, completed: false }
                  ].map((step, idx) => (
                    <View key={idx} style={styles.stepItem}>
                      <View style={styles.stepHeaderRow}>
                        <View 
                          style={[
                            styles.stepDot, 
                            { 
                              backgroundColor: step.completed ? '#12b886' : step.active ? colors.accent : colors.border,
                              borderColor: step.active ? colors.accent : 'transparent'
                            }
                          ]}
                        >
                          {step.completed && <CheckCircle2 size={10} color="#fff" />}
                        </View>
                        {idx < 3 && (
                          <View style={[styles.stepLine, { backgroundColor: step.completed ? '#12b886' : colors.border }]} />
                        )}
                      </View>
                      <Text style={[styles.stepLabel, { color: step.active ? colors.text : colors.textMuted }]}>
                        {step.label}
                      </Text>
                    </View>
                  ))}
                </View>

                <View style={[styles.divider, { backgroundColor: colors.border }]} />
                
                {/* Visual Document OCR Dropzone */}
                <TouchableOpacity 
                  style={[styles.uploadDropzone, { borderColor: colors.border, backgroundColor: colors.background }]} 
                  onPress={() => {
                    tap();
                    alert("Initializing OCR Camera... Point lens at clinical invoice / medical reports.");
                  }}
                >
                  <UploadCloud size={20} color={colors.accent} />
                  <Text style={[styles.uploadText, { color: colors.textSecondary }]}>Scan Hospital Bills / Discharge OCR</Text>
                  <Text style={styles.uploadSub}>Tap to capture clinical receipts instantly</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Quick Overview Promos */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Triangle Benefits</Text>
              <LinearGradient
                colors={isDark ? ['#1e1b4b', '#311b92'] : ['#f3e8ff', '#fae8ff']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.benefitsBanner}
              >
                <View style={styles.benefitRow}>
                  <ShieldCheck size={20} color={colors.accent} />
                  <View style={styles.benefitInfo}>
                    <Text style={[styles.benefitTitle, { color: colors.text }]}>Zero Co-Payment Policy</Text>
                    <Text style={[styles.benefitDesc, { color: colors.textSecondary }]}>No out-of-pocket expenses on standard diagnostic tests or room limits.</Text>
                  </View>
                </View>
                <View style={styles.benefitRow}>
                  <Building2 size={20} color={colors.accent} />
                  <View style={styles.benefitInfo}>
                    <Text style={[styles.benefitTitle, { color: colors.text }]}>12,000+ Empanelled Network</Text>
                    <Text style={[styles.benefitDesc, { color: colors.textSecondary }]}>Direct cashless settlement at SV RIMS, Lotus, Apollo, and more.</Text>
                  </View>
                </View>
              </LinearGradient>
            </View>
          </Animated.View>
        )}

        {/* TAB 2: NETWORK HOSPITALS */}
        {activeTab === 'Hospitals' && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tabContent}>
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Empanelled Diagnostics & Clinics</Text>
              
              {/* Premium Search Box */}
              <View style={[styles.searchWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Search size={18} color={colors.textMuted} />
                <TextInput
                  placeholder="Search SV RIMS, Apollo, Lotus..."
                  placeholderTextColor={colors.textMuted}
                  style={[styles.searchInput, { color: colors.text }]}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>

              {/* Scrolling Network Filter Capsules */}
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false} 
                contentContainerStyle={styles.capsuleRow}
              >
                {FILTERS.map((f) => {
                  const isSelected = f === selectedFilter;
                  return (
                    <TouchableOpacity
                      key={f}
                      style={[
                        styles.capsuleChip,
                        { 
                          backgroundColor: isSelected ? colors.accent : colors.surface, 
                          borderColor: isSelected ? colors.accent : colors.border 
                        }
                      ]}
                      onPress={() => { tap(); setSelectedFilter(f); }}
                    >
                      <Text style={[styles.capsuleText, { color: isSelected ? '#fff' : colors.textSecondary }]}>
                        {f.toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              {/* List of Cashless Network Hospitals */}
              {filteredHospitals.map((hosp, idx) => (
                <TouchableOpacity 
                  key={idx}
                  activeOpacity={0.85}
                  onPress={() => {
                    tap();
                    router.push({
                      pathname: '/spaces',
                      params: { query: hosp.name }
                    });
                  }}
                >
                  <Animated.View 
                    entering={FadeInDown.delay(idx * 60).springify()}
                    style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  >
                    <View style={styles.hospRow}>
                      <View style={[styles.hospIcon, { backgroundColor: colors.accent + '15' }]}>
                        <Building2 size={20} color={colors.accent} />
                      </View>
                      <View style={styles.hospInfo}>
                        <View style={styles.hospHeaderRow}>
                          <Text style={[styles.hospName, { color: colors.text }]}>{hosp.name}</Text>
                          <View style={styles.ratingBadge}>
                            <Text style={styles.ratingText}>★ {hosp.rating}</Text>
                          </View>
                        </View>
                        <Text style={[styles.hospLoc, { color: colors.textSecondary }]}>
                          {hosp.location} • {hosp.distance}
                        </Text>
                        
                        <View style={styles.hospBadgesRow}>
                          <View style={[styles.tagMini, { backgroundColor: '#12b88620' }]}>
                            <Text style={styles.tagMiniText}>100% Cashless</Text>
                          </View>
                          {hosp.empanelled.includes('SVIMS Approved') && (
                            <View style={[styles.tagMini, { backgroundColor: '#4361ee20' }]}>
                              <Text style={[styles.tagMiniText, { color: '#4361ee' }]}>SVIMS Approved</Text>
                            </View>
                          )}
                        </View>
                      </View>
                      
                      <TouchableOpacity 
                        style={[styles.callBtn, { backgroundColor: colors.background }]} 
                        onPress={(e) => {
                          e.stopPropagation();
                          tap();
                          alert(`Initiating clinical helpline dialer to ${hosp.name}...`);
                        }}
                      >
                        <PhoneCall size={14} color={colors.accent} />
                      </TouchableOpacity>
                    </View>
                  </Animated.View>
                </TouchableOpacity>
              ))}

              {filteredHospitals.length === 0 && (
                <View style={styles.emptyContainer}>
                  <AlertCircle size={48} color={colors.textMuted} strokeWidth={1} />
                  <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No empanelled clinics match search query.</Text>
                </View>
              )}
            </View>
          </Animated.View>
        )}

        {/* TAB 3: POLICIES */}
        {activeTab === 'Policies' && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tabContent}>
            
            {/* Interactive Coverage Premium Estimator Slider */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Interactive Premium Estimator</Text>
              <View style={[styles.estimatorCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.estimatorHeader}>
                  <Sliders size={18} color={colors.accent} />
                  <Text style={[styles.estimatorTitle, { color: colors.text }]}>Custom Cover Estimator</Text>
                </View>
                
                <Text style={[styles.estimatorSub, { color: colors.textSecondary }]}>
                  Select your medical cover limit to check estimated monthly subscription:
                </Text>
                
                <View style={styles.estimatorSliderTrack}>
                  {[5, 10, 15, 25, 50].map((val) => {
                    const isSelected = selectedCoverage === val;
                    return (
                      <TouchableOpacity
                        key={val}
                        style={[
                          styles.sliderTick,
                          { 
                            borderColor: isSelected ? colors.accent : colors.border,
                            backgroundColor: isSelected ? colors.accent : colors.background
                          }
                        ]}
                        onPress={() => {
                          tap();
                          setSelectedCoverage(val);
                        }}
                      >
                        <Text style={[styles.sliderTickText, { color: isSelected ? '#fff' : colors.textSecondary }]}>
                          ₹{val}L
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                
                <View style={[styles.estimatorResultRow, { backgroundColor: colors.background }]}>
                  <View>
                    <Text style={styles.resultLabel}>ESTIMATED PREMIUM</Text>
                    <Text style={[styles.resultValue, { color: colors.text }]}>
                      ₹{Math.round((selectedCoverage === 5 ? 299 : selectedCoverage === 10 ? 499 : selectedCoverage === 15 ? 649 : selectedCoverage === 25 ? 799 : 1290))} / mo
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={[styles.estimatorApplyBtn, { backgroundColor: colors.accent }]} 
                    onPress={() => {
                      successTap();
                      alert(`Coverage request submitted: ₹${selectedCoverage} Lakhs Platinum Shield cover. Direct diagnostic activation within 2 hrs!`);
                    }}
                  >
                    <Text style={styles.estimatorApplyText}>Select Package</Text>
                    <ArrowUpRight size={14} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* List of Featured Medical Policies */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Featured Medical Policies</Text>
              {POLICIES.map((policy, idx) => (
                <Animated.View 
                  key={policy.id} 
                  entering={FadeInRight.delay(idx * 80).springify()}
                  style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={styles.policyRow}>
                    <View style={styles.policyText}>
                      <Text style={[styles.policyName, { color: colors.text }]}>{policy.name}</Text>
                      <Text style={[styles.policyDesc, { color: colors.textSecondary }]}>{policy.desc}</Text>
                    </View>
                    <View style={styles.policyPrice}>
                      <Text style={styles.policyCost}>{policy.premium}</Text>
                      <Text style={[styles.policyCover, { color: colors.accent }]}>Cover: {policy.coverage}</Text>
                    </View>
                  </View>
                  <View style={[styles.divider, { backgroundColor: colors.border }]} />
                  <TouchableOpacity 
                    style={[styles.buyBtn, { backgroundColor: colors.accent }]} 
                    onPress={() => {
                      successTap();
                      alert(`Direct application initiated for ${policy.name} (${policy.coverage} cover). Our onboarding agent will verify credentials.`);
                    }}
                  >
                    <Text style={styles.buyText}>Apply Now</Text>
                    <ChevronRight size={14} color="#fff" />
                  </TouchableOpacity>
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
              <Text style={[styles.modalTitle, { color: colors.text }]}>Digital Health Card</Text>
              <TouchableOpacity 
                style={[styles.closeBtn, { backgroundColor: colors.background }]} 
                onPress={() => { tap(); setShowCardModal(false); }}
              >
                <X size={18} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.qrContainer}>
              <Image 
                source={{ uri: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=TriangleMemberTR-908-4118-DharK' }} 
                style={styles.qrImage} 
              />
              <Text style={[styles.qrInstructions, { color: colors.textSecondary }]}>
                Present this QR code at cashless desks of empanelled SV RIMS, Apollo or Govt centers for instant biometric pre-admission approvals.
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            {/* Simulated Wallet Integrations */}
            <View style={styles.walletRow}>
              <TouchableOpacity 
                style={[styles.walletBtn, { backgroundColor: '#000' }]}
                onPress={() => { successTap(); alert("Directly sync member parameters with Apple Wallet keychain."); }}
              >
                <CreditCard size={14} color="#fff" />
                <Text style={styles.walletBtnText}>Add to Apple Wallet</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.walletBtn, { backgroundColor: '#4285F4' }]}
                onPress={() => { successTap(); alert("Directly sync member parameters with Google Wallet dashboard."); }}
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
    shadowColor: '#7f00ff',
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
  capsuleRow: {
    paddingRight: 20,
    gap: 8,
    paddingBottom: 16,
  },
  capsuleChip: {
    paddingHorizontal: 16,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  capsuleText: {
    fontSize: 10,
    fontWeight: '800',
  },
  hospRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hospIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hospInfo: {
    flex: 1,
    marginLeft: 14,
  },
  hospHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hospName: {
    fontSize: 14,
    fontWeight: '900',
    maxWidth: '80%',
  },
  ratingBadge: {
    backgroundColor: '#fffdf0',
    borderColor: '#fff1c1',
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#f39c12',
  },
  hospLoc: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  hospBadgesRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 6,
  },
  tagMini: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagMiniText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#12b886',
  },
  callBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyText: {
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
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
    width: 52,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderTickText: {
    fontSize: 11,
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
  policyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  policyText: {
    flex: 1,
    paddingRight: 16,
  },
  policyName: {
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 4,
  },
  policyDesc: {
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 16,
  },
  policyPrice: {
    alignItems: 'flex-end',
  },
  policyCost: {
    fontSize: 16,
    fontWeight: '900',
    color: '#12b886',
  },
  policyCover: {
    fontSize: 10,
    fontWeight: '800',
    marginTop: 2,
  },
  buyBtn: {
    flexDirection: 'row',
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  buyText: {
    color: '#fff',
    fontSize: 12,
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
});
