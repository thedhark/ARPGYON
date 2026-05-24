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
  Droplets, 
  Heart, 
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
  HeartHandshake
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInRight, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import { useTheme } from '@/hooks/useTheme';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function BloodBankScreen() {
  const { colors, isDark } = useTheme();
  const [selectedGroup, setSelectedGroup] = useState('O+');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedQuantity, setSelectedQuantity] = useState(2); // in units
  const [showCardModal, setShowCardModal] = useState(false);

  // Donor states
  const [newDonorName, setNewDonorName] = useState('');
  const [newDonorGroup, setNewDonorGroup] = useState('');
  const [newDonorArea, setNewDonorArea] = useState('');
  const [newDonorContact, setNewDonorContact] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState(false);

  const [donors, setDonors] = useState([
    { name: 'Kiran Kumar', group: 'O+', lastDonated: '3 months ago', status: 'AVAILABLE', contact: '+91 944 023 1290', area: 'Bairagipatteda' },
    { name: 'Priya Narayanan', group: 'A+', lastDonated: '5 months ago', status: 'AVAILABLE', contact: '+91 812 559 3492', area: 'Ram Nagar' },
    { name: 'Srinivas Reddy', group: 'B+', lastDonated: '2 months ago', status: 'AVAILABLE', contact: '+91 988 560 4123', area: 'Balaji Colony' },
    { name: 'Dr. C. Anita', group: 'O-', lastDonated: '6 months ago', status: 'AVAILABLE', contact: '+91 900 123 4567', area: 'Alipiri Road' },
    { name: 'Ravi Teja', group: 'O+', lastDonated: '4 months ago', status: 'AVAILABLE', contact: '+91 912 345 6789', area: 'Korlagunta' },
    { name: 'Naveen Chandra', group: 'AB+', lastDonated: '1 month ago', status: 'ON STANDBY', contact: '+91 888 777 6666', area: 'Bhavani Nagar' },
  ]);

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  const successTap = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

  const BLOOD_GROUPS = [
    { group: 'A+', availability: 'HIGH', count: 18, color: '#e74c3c' },
    { group: 'A-', availability: 'CRITICAL', count: 3, color: '#c0392b' },
    { group: 'B+', availability: 'HIGH', count: 24, color: '#e74c3c' },
    { group: 'B-', availability: 'LOW', count: 6, color: '#d35400' },
    { group: 'O+', availability: 'HIGH', count: 32, color: '#e74c3c' },
    { group: 'O-', availability: 'CRITICAL', count: 2, color: '#c0392b' },
    { group: 'AB+', availability: 'MEDIUM', count: 12, color: '#f39c12' },
    { group: 'AB-', availability: 'LOW', count: 4, color: '#d35400' },
  ];

  const BLOOD_BANKS = [
    { name: 'Red Cross SV University Blood Hub', location: 'University Road, Tirupati', contact: '+91 877 224 8901', distance: '1.4 km', available: ['O+', 'A+', 'B+', 'AB+'] },
    { name: 'Tirupati Govt Medical College Bank', location: 'Alipiri Road, Tirupati', contact: '+91 877 228 6200', distance: '2.8 km', available: ['O+', 'B+', 'O-', 'A-'] },
    { name: 'Prasad Rotary Memorial Bank', location: 'Prakasam Road, Tirupati', contact: '+91 877 222 1445', distance: '3.6 km', available: ['A+', 'B+', 'AB+', 'O+'] },
  ];

  const CAMPAIGNS = [
    { title: 'Mega Donation Drive', organizer: 'Red Cross Tirupati', date: 'Sunday, 24 May 2026', venue: 'Tirupati Municipal Grounds', time: '08:00 AM - 04:00 PM' }
  ];

  const handleRegister = () => {
    tap();
    if (!newDonorName || !newDonorGroup || !newDonorArea) return;
    
    const formattedGroup = newDonorGroup.toUpperCase().trim();

    const newDonor = {
      name: newDonorName,
      group: formattedGroup,
      lastDonated: 'Never',
      status: 'AVAILABLE',
      contact: newDonorContact || '+91 999 999 9999',
      area: newDonorArea,
    };
    
    setDonors([newDonor, ...donors]);
    setRegisterSuccess(true);
    setSelectedGroup(formattedGroup);

    setTimeout(() => {
      setNewDonorName('');
      setNewDonorGroup('');
      setNewDonorArea('');
      setNewDonorContact('');
      setRegisterSuccess(false);
    }, 3000);
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Premium Floating Header */}
      <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.surface }]}>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.background }]} onPress={() => { tap(); router.back(); }}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Blood Network</Text>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.background }]} onPress={() => { tap(); setShowCardModal(true); }}>
          <QrCode size={20} color="#ff0844" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Interactive Digital Holographic Blood Donor Card */}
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
                  <Text style={[styles.statusText, { color: '#ffffff', fontWeight: '900', fontSize: 8 }]}>GOLD VOLUNTEER</Text>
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
                  <Text style={styles.uhcidLabel}>DONOR PASS ID</Text>
                  <Text style={[styles.uhcidNumber, { color: '#b45309', fontSize: 15 }]}>DB-249 7183 9044</Text>
                  <Text style={[styles.axisNameText, { marginTop: 4, fontSize: 13, color: '#0f172a' }]}>DHAR K.</Text>
                </View>
              </View>

              {/* Bottom Row - Blood Group & Actions */}
              <View style={[styles.cardFooter, { marginBottom: 0 }]}>
                <View>
                  <Text style={styles.uhcidLabel}>BLOOD GROUP</Text>
                  <Text style={[styles.cardCoverageVal, { color: '#0f172a' }]}>{selectedGroup}</Text>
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
            {['Overview', 'Donors', 'Camps & Banks'].map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  style={[
                    styles.tabButton, 
                    isSelected && { backgroundColor: '#ff0844' }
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
            
            {/* Interactive Quantity Delivery Estimator Slider */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Delivery & Prep Time Estimator</Text>
              <View style={[styles.estimatorCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.estimatorHeader}>
                  <Sliders size={18} color="#ff0844" />
                  <Text style={[styles.estimatorTitle, { color: colors.text }]}>Quantity Matching Estimator</Text>
                </View>
                
                <Text style={[styles.estimatorSub, { color: colors.textSecondary }]}>
                  Select number of units requested to estimate cross-matching and delivery:
                </Text>
                
                <View style={styles.estimatorSliderTrack}>
                  {[1, 2, 3, 4, 5].map((val) => {
                    const isSelected = selectedQuantity === val;
                    return (
                      <TouchableOpacity
                        key={val}
                        style={[
                          styles.sliderTick,
                          { 
                            borderColor: isSelected ? '#ff0844' : colors.border,
                            backgroundColor: isSelected ? '#ff0844' : colors.background
                          }
                        ]}
                        onPress={() => {
                          tap();
                          setSelectedQuantity(val);
                        }}
                      >
                        <Text style={[styles.sliderTickText, { color: isSelected ? '#fff' : colors.textSecondary }]}>
                          {val} Unit{val > 1 ? 's' : ''}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                
                <View style={[styles.estimatorResultRow, { backgroundColor: colors.background }]}>
                  <View>
                    <Text style={styles.resultLabel}>ESTIMATED MATCH TIME</Text>
                    <Text style={[styles.resultValue, { color: colors.text }]}>
                      {selectedQuantity === 1 ? '15 mins' : selectedQuantity === 2 ? '30 mins' : selectedQuantity === 3 ? '45 mins' : selectedQuantity === 4 ? '1 hr' : '1.5 hrs'}
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={[styles.estimatorApplyBtn, { backgroundColor: '#ff0844' }]} 
                    onPress={() => {
                      successTap();
                      alert(`Request for ${selectedQuantity} units of ${selectedGroup} blood sent to SVIMS & Red Cross networks. Auto matching active!`);
                    }}
                  >
                    <Text style={styles.estimatorApplyText}>Send Request</Text>
                    <ArrowUpRight size={14} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Donation stats banner */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Volunteer Guidelines</Text>
              <LinearGradient
                colors={['#fff1f0', '#ffe3e3']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.benefitsBanner}
              >
                <View style={styles.benefitRow}>
                  <HeartHandshake size={20} color="#ff0844" />
                  <View style={styles.benefitInfo}>
                    <Text style={[styles.benefitTitle, { color: '#820014' }]}>Save Up To 3 Lives</Text>
                    <Text style={[styles.benefitDesc, { color: '#a8071a' }]}>Each single whole blood donation unit can be separated into red cells, plasma, and platelets.</Text>
                  </View>
                </View>
                <View style={styles.benefitRow}>
                  <Building2 size={20} color="#ff0844" />
                  <View style={styles.benefitInfo}>
                    <Text style={[styles.benefitTitle, { color: '#820014' }]}>SVIMS Certified Stock</Text>
                    <Text style={[styles.benefitDesc, { color: '#a8071a' }]}>All listed units undergo mandatory high-end nucleic acid testing (NAT) for safety validation.</Text>
                  </View>
                </View>
              </LinearGradient>
            </View>
          </Animated.View>
        )}

        {/* TAB 2: DONORS */}
        {activeTab === 'Donors' && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tabContent}>
            
            {/* Live stock picker selector */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Select Required Blood Group</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.stockScroll}>
                {BLOOD_GROUPS.map((bg) => {
                  const isSelected = bg.group === selectedGroup;
                  return (
                    <TouchableOpacity
                      key={bg.group}
                      style={[
                        styles.stockCard, 
                        { backgroundColor: colors.surface, borderColor: isSelected ? '#ff0844' : colors.border, borderWidth: isSelected ? 2 : 1 }
                      ]}
                      onPress={() => { tap(); setSelectedGroup(bg.group); }}
                    >
                      <View style={[styles.stockDrop, { backgroundColor: '#ff084412' }]}>
                        <Text style={[styles.stockGroupText, { color: '#ff0844' }]}>{bg.group}</Text>
                      </View>
                      <Text style={[styles.stockUnits, { color: colors.text }]}>{bg.count} Units</Text>
                      <View style={[
                        styles.stockStatusPill, 
                        { backgroundColor: bg.availability === 'CRITICAL' ? 'rgba(192, 57, 43, 0.15)' : bg.availability === 'LOW' ? 'rgba(211, 84, 0, 0.15)' : 'rgba(46, 204, 113, 0.15)' }
                      ]}>
                        <Text style={[
                          styles.stockStatusText, 
                          { color: bg.availability === 'CRITICAL' ? '#c0392b' : bg.availability === 'LOW' ? '#d35400' : '#2ecc71' }
                        ]}>
                          {bg.availability}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Verified emergency donors */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Verified Emergency Donors ({selectedGroup})</Text>
              {donors.filter(d => d.group === selectedGroup).length === 0 ? (
                <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, alignItems: 'center', padding: 24 }]}>
                  <Droplets size={28} color={colors.textMuted} style={{ marginBottom: 8 }} />
                  <Text style={{ color: colors.textSecondary, fontWeight: '700', fontSize: 13 }}>No active donors found for {selectedGroup}</Text>
                  <Text style={{ color: colors.textMuted, fontSize: 11, marginTop: 4, textAlign: 'center' }}>Be the first to register and save lives!</Text>
                </View>
              ) : (
                donors.filter(d => d.group === selectedGroup).map((donor, idx) => (
                  <Animated.View 
                    key={idx} 
                    entering={FadeInDown.delay(idx * 60).springify()}
                    style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  >
                    <View style={styles.donorHeader}>
                      <View style={[styles.donorAvatar, { backgroundColor: '#ff084412' }]}>
                        <Text style={styles.donorAvatarText}>{donor.name.charAt(0)}</Text>
                      </View>
                      <View style={styles.donorInfo}>
                        <Text style={[styles.donorName, { color: colors.text }]}>{donor.name}</Text>
                        <Text style={[styles.donorArea, { color: colors.textSecondary }]}>{donor.area} • Last Donated: {donor.lastDonated}</Text>
                      </View>
                      <View style={[styles.donorGroupBadge, { backgroundColor: '#ff0844' }]}>
                        <Text style={styles.donorGroupLabel}>{donor.group}</Text>
                      </View>
                    </View>
                    <View style={[styles.divider, { backgroundColor: colors.border }]} />
                    <View style={styles.donorFooter}>
                      <View style={styles.donorStatus}>
                        <View style={[styles.statusDot, { backgroundColor: donor.status === 'AVAILABLE' ? '#2ecc71' : '#f1c40f' }]} />
                        <Text style={[styles.statusLabel, { color: colors.textSecondary }]}>{donor.status}</Text>
                      </View>
                      <TouchableOpacity 
                        style={[styles.callBtnSmall, { backgroundColor: colors.background }]} 
                        onPress={() => { tap(); alert(`Dailing volunteer donor ${donor.name} at ${donor.contact}`); }}
                      >
                        <PhoneCall size={12} color={colors.text} />
                        <Text style={[styles.callBtnSmallText, { color: colors.text }]}>CALL NOW</Text>
                      </TouchableOpacity>
                    </View>
                  </Animated.View>
                ))
              )}
            </View>

            {/* Add yourself as donor widget */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Be an Emergency Donor</Text>
              <Animated.View entering={FadeInDown.delay(100).springify()} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.registerHeader}>
                  <Heart size={18} color="#ff0844" fill="#ff0844" />
                  <Text style={[styles.registerTitle, { color: colors.text }]}>Add Yourself to Tirupati Database</Text>
                </View>
                <Text style={[styles.registerDesc, { color: colors.textSecondary }]}>Empower patients in emergency needs. Your number will be displayed only to matching seekers.</Text>
                
                <TextInput
                  placeholder="Your Full Name"
                  placeholderTextColor={colors.textMuted}
                  style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                  value={newDonorName}
                  onChangeText={setNewDonorName}
                />

                <View style={styles.formRow}>
                  <TextInput
                    placeholder="Group (e.g. O+, AB-)"
                    placeholderTextColor={colors.textMuted}
                    autoCapitalize="characters"
                    style={[styles.input, { flex: 1, color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                    value={newDonorGroup}
                    onChangeText={setNewDonorGroup}
                  />
                  <TextInput
                    placeholder="Area / Colony"
                    placeholderTextColor={colors.textMuted}
                    style={[styles.input, { flex: 1.5, color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                    value={newDonorArea}
                    onChangeText={setNewDonorArea}
                  />
                </View>

                <TextInput
                  placeholder="Phone Number"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="phone-pad"
                  style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                  value={newDonorContact}
                  onChangeText={setNewDonorContact}
                />

                {registerSuccess ? (
                  <Animated.View style={styles.successBox} entering={FadeInDown.springify()}>
                    <Text style={styles.successTextTitle}>✓ Registered Successfully!</Text>
                    <Text style={styles.successTextSub}>Thank you for volunteering. You are now active in the directory.</Text>
                  </Animated.View>
                ) : (
                  <TouchableOpacity style={styles.registerBtn} onPress={handleRegister}>
                    <Text style={styles.registerBtnText}>Join Donor Registry</Text>
                  </TouchableOpacity>
                )}
              </Animated.View>
            </View>

          </Animated.View>
        )}

        {/* TAB 3: CAMPS & BANKS */}
        {activeTab === 'Camps & Banks' && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tabContent}>
            
            {/* Search blood banks */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Empanelled Banks (Stocking {selectedGroup})</Text>
              
              <View style={[styles.searchWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Search size={18} color={colors.textMuted} />
                <TextInput
                  placeholder="Search SV University, Government, Rotary..."
                  placeholderTextColor={colors.textMuted}
                  style={[styles.searchInput, { color: colors.text }]}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>

              {BLOOD_BANKS.filter(
                bank => bank.name.toLowerCase().includes(searchQuery.toLowerCase()) && bank.available.includes(selectedGroup)
              ).map((bank, idx) => (
                <Animated.View 
                  key={idx} 
                  entering={FadeInDown.delay(idx * 100).springify()}
                  style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={styles.bankHeader}>
                    <View style={[styles.bankIconBg, { backgroundColor: '#ff084410' }]}>
                      <Building2 size={20} color="#ff0844" />
                    </View>
                    <View style={styles.bankInfo}>
                      <Text style={[styles.bankName, { color: colors.text }]}>{bank.name}</Text>
                      <Text style={[styles.bankLoc, { color: colors.textSecondary }]}>{bank.location} • {bank.distance}</Text>
                    </View>
                  </View>

                  <View style={styles.matchingGroupsRow}>
                    <Text style={[styles.matchingTitle, { color: colors.textMuted }]}>IN STOCK:</Text>
                    {bank.available.map((g) => (
                      <View key={g} style={styles.matchGroupBadge}>
                        <Text style={styles.matchGroupText}>{g}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={[styles.divider, { backgroundColor: colors.border }]} />

                  <View style={styles.bankActions}>
                    <TouchableOpacity style={[styles.actionBtn, { borderColor: colors.border }]} onPress={() => { tap(); alert(`Dialing SV University Blood Bank helpline at ${bank.contact}`); }}>
                      <PhoneCall size={14} color={colors.text} />
                      <Text style={[styles.actionBtnText, { color: colors.text }]}>CALL BANK</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtn, { borderColor: colors.border }]} onPress={() => { tap(); alert("Opening SV University directions map..."); }}>
                      <Navigation size={14} color={colors.text} />
                      <Text style={[styles.actionBtnText, { color: colors.text }]}>ROUTE MAP</Text>
                    </TouchableOpacity>
                  </View>
                </Animated.View>
              ))}
            </View>

            {/* Volunteer Donation Camps */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Volunteer Donation Camps</Text>
              {CAMPAIGNS.map((camp, idx) => (
                <Animated.View 
                  key={idx} 
                  entering={FadeInRight.delay(100).springify()}
                  style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={styles.campRow}>
                    <View style={styles.campInfo}>
                      <Text style={[styles.campTitle, { color: colors.text }]}>{camp.title}</Text>
                      <Text style={[styles.campText, { color: colors.textSecondary }]}>{camp.organizer}</Text>
                      <Text style={[styles.campDetail, { color: colors.textMuted }]}>{camp.venue}</Text>
                      <Text style={[styles.campTime, { color: '#ff0844' }]}>{camp.date} • {camp.time}</Text>
                    </View>
                    <TouchableOpacity style={styles.campRegisterBtn} onPress={() => { successTap(); alert("Successfully booked volunteer slot! SVIMS checkup confirmation sent via SMS."); }}>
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
              <Text style={[styles.modalTitle, { color: colors.text }]}>Digital Donor Pass</Text>
              <TouchableOpacity 
                style={[styles.closeBtn, { backgroundColor: colors.background }]} 
                onPress={() => { tap(); setShowCardModal(false); }}
              >
                <X size={18} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.qrContainer}>
              <View style={styles.qrImage}>
                <QrCode size={160} color="#ff0844" />
              </View>
              <Text style={[styles.qrInstructions, { color: colors.textSecondary }]}>
                Present this QR code at any empanelled SVIMS / Red Cross camp in Tirupati for instant donor profile lookup.
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            {/* Simulated Wallet Integrations */}
            <View style={styles.walletRow}>
              <TouchableOpacity 
                style={[styles.walletBtn, { backgroundColor: '#000' }]}
                onPress={() => { successTap(); alert("Donor parameters synced with Apple Wallet keychain."); }}
              >
                <CreditCard size={14} color="#fff" />
                <Text style={styles.walletBtnText}>Add to Apple Wallet</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.walletBtn, { backgroundColor: '#4285F4' }]}
                onPress={() => { successTap(); alert("Donor parameters synced with Google Wallet dashboard."); }}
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
    shadowColor: '#ff0844',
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
    fontSize: 18,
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
  stockScroll: {
    paddingRight: 20,
    gap: 12,
    paddingBottom: 8,
  },
  stockCard: {
    width: 100,
    borderRadius: 18,
    borderWidth: 1,
    padding: 12,
    alignItems: 'center',
  },
  stockDrop: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  stockGroupText: {
    fontSize: 16,
    fontWeight: '900',
  },
  stockUnits: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 6,
  },
  stockStatusPill: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  stockStatusText: {
    fontSize: 8,
    fontWeight: '900',
  },
  donorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  donorAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  donorAvatarText: {
    color: '#ff0844',
    fontSize: 14,
    fontWeight: '900',
  },
  donorInfo: {
    flex: 1,
    marginLeft: 12,
  },
  donorName: {
    fontSize: 14,
    fontWeight: '800',
  },
  donorArea: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  donorGroupBadge: {
    paddingHorizontal: 10,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  donorGroupLabel: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '900',
  },
  donorFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  donorStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
  callBtnSmall: {
    flexDirection: 'row',
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  callBtnSmallText: {
    fontSize: 10,
    fontWeight: '900',
  },
  registerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  registerTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  registerDesc: {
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
  formRow: {
    flexDirection: 'row',
    gap: 12,
  },
  registerBtn: {
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ff0844',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
  },
  successBox: {
    backgroundColor: 'rgba(46, 204, 113, 0.15)',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(46, 204, 113, 0.3)',
  },
  successTextTitle: {
    color: '#2ecc71',
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 4,
  },
  successTextSub: {
    color: '#27ae60',
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 16,
  },
  bankHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bankIconBg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bankInfo: {
    flex: 1,
    marginLeft: 12,
  },
  bankName: {
    fontSize: 14,
    fontWeight: '800',
  },
  bankLoc: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  matchingGroupsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  matchingTitle: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  matchGroupBadge: {
    backgroundColor: '#ff084412',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  matchGroupText: {
    color: '#ff0844',
    fontSize: 10,
    fontWeight: '900',
  },
  bankActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: '800',
  },
  campRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  campInfo: {
    flex: 1,
    paddingRight: 16,
  },
  campTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  campText: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  campDetail: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 6,
  },
  campTime: {
    fontSize: 11,
    fontWeight: '800',
  },
  campRegisterBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ff0844',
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
    width: 58,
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
