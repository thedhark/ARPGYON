import React, { useState } from 'react';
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
  Modal
} from 'react-native';
import {
  ChevronLeft,
  Settings,
  ShieldCheck,
  CreditCard,
  Bell,
  LogOut,
  ChevronRight,
  User,
  Heart,
  Activity,
  ArrowRight,
  Stethoscope,
  Building2,
  Lock,
  Sparkles,
  ClipboardList,
  Brain,
  Wifi
} from 'lucide-react-native';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  FadeInDown, 
  FadeInUp, 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  interpolate 
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

const MENU_ITEMS = [
  { id: 'health', label: 'Clinical Lab Records', sub: 'Diagnostic reports & values', icon: Activity, color: '#12b886' },
  { id: 'vitals', label: 'Vitals & Values', sub: 'Heart rate, blood glucose & logs', icon: Heart, color: '#ff85a1' },
  { id: 'payment', label: 'Clinical Subscriptions', sub: 'Aarogya Plus benefits & billing', icon: CreditCard, color: '#4dabf7' },
  { id: 'saved', label: 'Saved Specialists', sub: 'Empanelled doctors, labs & slots', icon: Stethoscope, color: '#be4bdb' },
  { id: 'security', label: 'Privacy & Security', sub: 'Biometrics & health data control', icon: ShieldCheck, color: '#9c27b0' },
  { id: 'notif', label: 'Notifications', sub: 'Triage updates & critical reports', icon: Bell, color: '#fab005' },
];

export default function ProfileScreen() {
  const { colors, isDark } = useTheme();

  const flipRotation = useSharedValue(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardPress = () => {
    tap('medium');
    flipRotation.value = withTiming(isFlipped ? 0 : 180, { duration: 600 });
    setIsFlipped(!isFlipped);
  };

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const spin = interpolate(flipRotation.value, [0, 180], [0, 180]);
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${spin}deg` }
      ],
      opacity: flipRotation.value > 90 ? 0 : 1,
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const spin = interpolate(flipRotation.value, [0, 180], [180, 360]);
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${spin}deg` }
      ],
      opacity: flipRotation.value > 90 ? 1 : 0,
    };
  });
  
  // Professional login states
  const [showPortalModal, setShowPortalModal] = useState(false);
  const [portalType, setPortalType] = useState<'doctor' | 'hospital'>('doctor');
  const [licenseId, setLicenseId] = useState('');
  const [partnerPin, setPartnerPin] = useState('');
  const [portalLoggedIn, setPortalLoggedIn] = useState(false);

  const tap = (style: 'light' | 'medium' | 'heavy' = 'light') => {
    if (style === 'light') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (style === 'medium') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (style === 'heavy') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  };

  const handlePortalSubmit = () => {
    tap('medium');
    if (licenseId.trim() === '' || partnerPin.trim() === '') return;
    setPortalLoggedIn(true);
  };

  const handlePortalLogout = () => {
    tap('heavy');
    setPortalLoggedIn(false);
    setLicenseId('');
    setPartnerPin('');
    setShowPortalModal(false);
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Cinematic Profile Header */}
        <LinearGradient
          colors={isDark ? ['#0c2133', '#050a16'] : ['#f0f9ff', '#ffffff']}
          style={styles.header}
        >
          <View style={styles.topNav}>
            <TouchableOpacity onPress={() => { tap(); router.back(); }} style={styles.iconBtn}>
              <ChevronLeft size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={[styles.headerTitle, { color: colors.text }]}>PROFILE</Text>
            <TouchableOpacity style={styles.iconBtn} onPress={() => tap()}>
              <Settings size={22} color={colors.text} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Dedicated Universal Health ID Card (Aarogya ID) */}
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.aarogyaCardSection}>
          <TouchableOpacity 
            activeOpacity={0.95} 
            onPress={handleCardPress}
            style={styles.aarogyaCardWrapper}
          >
            {/* Front Card */}
            <Animated.View style={[styles.aarogyaCard, frontAnimatedStyle]}>
              <LinearGradient
                colors={['#ffffff', '#f8fafc']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.aarogyaCardGradient}
              >
                {/* Shiny gloss overlay */}
                <LinearGradient
                  colors={['rgba(15,23,42,0.02)', 'rgba(15,23,42,0.005)', 'rgba(15,23,42,0)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.glossOverlay}
                />

                {/* 3D Fluid Wave Ribbon Vector */}
                <View style={styles.ribbonContainer}>
                  <Svg width="100%" height="100%" viewBox="0 0 350 200" preserveAspectRatio="none">
                    <Defs>
                      <SvgLinearGradient id="ribbonGrad" x1="0" y1="0" x2="1" y2="1">
                        <Stop offset="0%" stopColor="#FF6B08" />
                        <Stop offset="30%" stopColor="#FF8C3A" />
                        <Stop offset="48%" stopColor="#FFFFFF" />
                        <Stop offset="52%" stopColor="#FFFFFF" />
                        <Stop offset="70%" stopColor="#1E9658" />
                        <Stop offset="100%" stopColor="#0F6636" />
                      </SvgLinearGradient>
                      <SvgLinearGradient id="ribbonDarkGrad" x1="0" y1="0" x2="1" y2="1">
                        <Stop offset="0%" stopColor="#B24700" />
                        <Stop offset="48%" stopColor="#E2E8F0" />
                        <Stop offset="52%" stopColor="#E2E8F0" />
                        <Stop offset="100%" stopColor="#0A4022" />
                      </SvgLinearGradient>
                      <SvgLinearGradient id="glossGrad" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
                        <Stop offset="50%" stopColor="rgba(255,255,255,0.0)" />
                        <Stop offset="100%" stopColor="rgba(255,255,255,0.0)" />
                      </SvgLinearGradient>
                    </Defs>
                    
                    {/* Soft Shadow Segment */}
                    <Path
                      d="M -10,140 C 40,190 70,80 120,80 C 160,80 180,150 220,150 C 270,150 300,40 370,60"
                      fill="none"
                      stroke="rgba(15, 23, 42, 0.08)"
                      strokeWidth="38"
                      strokeLinecap="round"
                    />

                    {/* Back side of the loop (under-loop) for 3D depth */}
                    <Path
                      d="M 120,80 C 145,80 165,110 180,130"
                      fill="none"
                      stroke="url(#ribbonDarkGrad)"
                      strokeWidth="32"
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

                {/* Top Brand Container */}
                <View style={styles.aarogyaCardHeader}>
                  <View style={styles.brandContainer}>
                    <View style={styles.brandIconWrapper}>
                      {/* Minimalist modern A chevron logo like Axis Bank */}
                      <View style={styles.axisChevron1} />
                      <View style={styles.axisChevron2} />
                    </View>
                    <Text style={styles.brandText}>AAROGYA</Text>
                  </View>
                  <LinearGradient
                    colors={['#10b981', '#059669']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.aarogyaStatusPill, { paddingHorizontal: 10, paddingVertical: 5 }]}
                  >
                    <View style={[styles.aarogyaStatusDot, { backgroundColor: '#ffffff' }]} />
                    <Text style={[styles.aarogyaStatusText, { color: '#ffffff', fontWeight: '900' }]}>VERIFIED</Text>
                  </LinearGradient>
                </View>

                {/* Central Body Row: Profile Pic on the Left, Details & Name on the Right */}
                <View style={[styles.aarogyaCardBody, { marginTop: 16 }]}>
                  <View style={[styles.cardProfilePicContainer, { width: 56, height: 56, borderRadius: 16, borderColor: '#d4af37', borderWidth: 2 }]}>
                    <Image 
                      source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop' }} 
                      style={styles.cardProfilePic} 
                    />
                    <View style={styles.photoActiveDot} />
                  </View>
                  
                  <View style={styles.detailsContainer}>
                    <Text style={styles.uhcidLabel}>UHCID / AAROGYA ID</Text>
                    <Text style={styles.uhcidNumber}>91-8827-3948-1893</Text>
                    <Text style={[styles.axisNameText, { marginTop: 4, fontSize: 13 }]}>ARAVIND SWAMY</Text>
                  </View>
                </View>

                {/* Bottom Row - Buy Premium Button */}
                <View style={styles.aarogyaCardFooter}>
                  <View />
                  <TouchableOpacity 
                    style={styles.payButton} 
                    onPress={(e) => {
                      e.stopPropagation();
                      tap('medium');
                      router.push('/clinical-subscriptions');
                    }}
                  >
                    <Text style={styles.payButtonText}>Buy Premium</Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </Animated.View>

            {/* Back Card */}
            <Animated.View style={[styles.aarogyaCard, styles.aarogyaCardBack, backAnimatedStyle]}>
              <LinearGradient
                colors={['#ffffff', '#f8fafc']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.aarogyaCardGradient}
              >
                {/* Faded Background Ribbon for cohesive style */}
                <View style={[styles.ribbonContainer, { opacity: 0.12 }]}>
                  <Svg width="100%" height="100%" viewBox="0 0 350 200" preserveAspectRatio="none">
                    <Defs>
                      <SvgLinearGradient id="backRibbonGrad" x1="0" y1="0" x2="1" y2="1">
                        <Stop offset="0%" stopColor="#FF6B08" />
                        <Stop offset="30%" stopColor="#FF8C3A" />
                        <Stop offset="48%" stopColor="#FFFFFF" />
                        <Stop offset="52%" stopColor="#FFFFFF" />
                        <Stop offset="70%" stopColor="#1E9658" />
                        <Stop offset="100%" stopColor="#0F6636" />
                      </SvgLinearGradient>
                      <SvgLinearGradient id="backRibbonDarkGrad" x1="0" y1="0" x2="1" y2="1">
                        <Stop offset="0%" stopColor="#B24700" />
                        <Stop offset="48%" stopColor="#E2E8F0" />
                        <Stop offset="52%" stopColor="#E2E8F0" />
                        <Stop offset="100%" stopColor="#0A4022" />
                      </SvgLinearGradient>
                    </Defs>
                    {/* Back side of the loop (under-loop) */}
                    <Path
                      d="M 120,80 C 145,80 165,110 180,130"
                      fill="none"
                      stroke="url(#backRibbonDarkGrad)"
                      strokeWidth="32"
                      strokeLinecap="round"
                    />
                    {/* Main Ribbon Stroke - Left side */}
                    <Path
                      d="M -20,135 C 30,185 70,80 120,80"
                      fill="none"
                      stroke="url(#backRibbonGrad)"
                      strokeWidth="32"
                      strokeLinecap="round"
                    />
                    {/* Main Ribbon Stroke - Right side */}
                    <Path
                      d="M 180,130 C 200,150 230,150 260,150 C 310,150 330,40 380,55"
                      fill="none"
                      stroke="url(#backRibbonGrad)"
                      strokeWidth="32"
                      strokeLinecap="round"
                    />
                  </Svg>
                </View>

                {/* Magnetic Strip */}
                <View style={styles.magneticStrip} />

                {/* Signature Strip */}
                <View style={styles.signatureRow}>
                  <View style={styles.signatureStrip}>
                    <Text style={styles.signatureText}>Aravind Swamy</Text>
                  </View>
                  <Text style={[styles.cvvText, { color: '#861F41' }]}>SVIMS ID: IN-882-TRP</Text>
                </View>

                {/* Back layout content */}
                <View style={styles.backMainContent}>
                  {/* Emergency disclaimer text */}
                  <View style={styles.backDisclaimer}>
                    <Text style={[styles.disclaimerText, { color: 'rgba(15, 23, 42, 0.7)' }]}>
                      This clinical smart card is issued for emergency medical record lookup. Present this card or scan the QR code to grant emergency access to electronic health logs, blood group information, and vitals history.
                    </Text>
                    <Text style={[styles.helplineText, { color: '#861F41' }]}>
                      Emergency Support: 108 | SVIMS Desk: +91 877 2287777
                    </Text>
                  </View>

                  {/* White-framed QR code */}
                  <View style={styles.qrContainer}>
                    <Image 
                      source={{ uri: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=TRP-882-990-213&color=0f172a&bgcolor=ffffff' }} 
                      style={styles.qrImage} 
                    />
                  </View>
                </View>

                {/* Barcode and logo footer */}
                <View style={styles.backCardFooter}>
                  {/* Dynamic CSS Barcode */}
                  <View style={styles.barcodeContainer}>
                    {[1, 3, 2, 4, 1, 2, 4, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 4].map((val, idx) => (
                      <View key={idx} style={[styles.barcodeLine, { width: val, backgroundColor: '#0f172a' }]} />
                    ))}
                  </View>
                  <Text style={styles.backFooterLogoText}>AAROGYA SECURE NETWORK</Text>
                </View>
              </LinearGradient>
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>

        {/* Professional Super-App Portal entry */}
        <View style={styles.portalCardSection}>
          <TouchableOpacity 
            activeOpacity={0.9} 
            onPress={() => { tap('medium'); setShowPortalModal(true); }}
            style={[styles.portalEntryCard, { borderColor: colors.accent }]}
          >
            <LinearGradient
              colors={['#0f2b8f', '#0b1d6b']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.portalGradient}
            >
              <View style={styles.portalMeta}>
                <View style={styles.portalBadge}>
                  <Text style={styles.portalBadgeText}>PROVIDER PORTAL</Text>
                </View>
                <Text style={styles.portalTitle}>Hospitals & Professionals</Text>
                <Text style={styles.portalDesc}>
                  {portalLoggedIn 
                    ? `Active Session: Partner License ID ${licenseId}` 
                    : 'Secure login for SVIMS empanelled clinics, doctors, and caregivers.'}
                </Text>
              </View>
              <View style={styles.portalIconWrap}>
                <Stethoscope size={36} color="rgba(255,255,255,0.25)" />
                <ChevronRight size={18} color="#fff" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Menu Section */}
        <View style={styles.menuSection}>
           <Text style={[styles.sectionHeading, { color: colors.textMuted }]}>ACCOUNT ECOSYSTEM</Text>
           
           {MENU_ITEMS.map((item, idx) => {
             const Icon = item.icon;
             return (
               <Animated.View 
                 key={item.id} 
                 entering={FadeInDown.delay(idx * 100).springify()}
               >
                  <TouchableOpacity 
                    onPress={() => {
                       tap('light');
                       if (item.id === 'health') router.push('/clinical-records');
                       else if (item.id === 'vitals') router.push('/vitals-records');
                       else if (item.id === 'payment') router.push('/clinical-subscriptions');
                       else if (item.id === 'saved') router.push('/saved-specialists');
                       else if (item.id === 'security') router.push('/privacy-security');
                       else if (item.id === 'notif') router.push('/notifications');
                     }}
                    style={[styles.menuItem, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  >
                     <View style={[styles.menuIcon, { backgroundColor: item.color + '15' }]}>
                        <Icon size={20} color={item.color} />
                      </View>
                      <View style={styles.menuMeta}>
                        <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
                        <Text style={[styles.menuSub, { color: colors.textSecondary }]}>{item.sub}</Text>
                      </View>
                      <ChevronRight size={18} color={colors.textMuted} />
                  </TouchableOpacity>
               </Animated.View>
             );
           })}
        </View>

        {/* Membership Card */}
        <TouchableOpacity activeOpacity={0.9} style={styles.premiumSection} onPress={() => tap()}>
           <LinearGradient
             colors={['#1E293B', '#0F172A']}
             style={styles.premiumCard}
           >
              <View>
                 <Text style={styles.premiumTitle}>Triangle Plus Member</Text>
                 <Text style={styles.premiumDesc}>Unlimited priority consults & 20% off labs</Text>
              </View>
              <ArrowRight size={24} color="#fff" />
           </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={() => tap('heavy')}>
           <LogOut size={20} color="#e74c3c" />
           <Text style={styles.logoutText}>SIGN OUT OF CLINICAL HUB</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: colors.textMuted }]}>v2.4.1 Premium Clinical Build</Text>
      </ScrollView>

      {/* Professional Portal Modal */}
      <Modal
        visible={showPortalModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowPortalModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Stethoscope size={22} color={colors.accent} />
              <Text style={[styles.modalHeaderTitle, { color: colors.text }]}>Triangle Provider Portal</Text>
              <TouchableOpacity 
                style={[styles.modalCloseBtn, { backgroundColor: colors.background }]} 
                onPress={() => { tap(); setShowPortalModal(false); }}
              >
                <Text style={[styles.modalCloseText, { color: colors.text }]}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScroll}>
              {portalLoggedIn ? (
                <Animated.View entering={FadeInUp.springify()} style={styles.loggedInView}>
                  <View style={styles.successBadge}>
                    <Building2 size={40} color="#2ecc71" />
                  </View>
                  <Text style={[styles.successTitle, { color: colors.text }]}>Portal Session Active</Text>
                  <Text style={[styles.successDesc, { color: colors.textSecondary }]}>
                    License ID {licenseId} has securely synchronized slot availabilities, hospital patient queues, and telemedicine workspaces.
                  </Text>
                  
                  <View style={[styles.sessionDataCard, { backgroundColor: colors.background, borderColor: colors.border }]}>
                    <View style={styles.sessionRow}>
                      <ClipboardList size={16} color={colors.textSecondary} />
                      <Text style={[styles.sessionText, { color: colors.text }]}>Active Patients: <Text style={styles.boldText}>14 Queued</Text></Text>
                    </View>
                    <View style={styles.sessionRow}>
                      <Activity size={16} color={colors.textSecondary} />
                      <Text style={[styles.sessionText, { color: colors.text }]}>Spaces Allocated: <Text style={styles.boldText}>Clinic SVIMS-B</Text></Text>
                    </View>
                  </View>

                  <TouchableOpacity style={styles.portalLogoutBtn} onPress={handlePortalLogout}>
                    <Text style={styles.portalLogoutBtnText}>Log Out of Provider Portal</Text>
                  </TouchableOpacity>
                </Animated.View>
              ) : (
                <View>
                  <Text style={[styles.portalIntroText, { color: colors.textSecondary }]}>
                    Hospitals, physicians, and specialty clinical entities can authenticate to coordinate patient intakes, clinical spaces slots, and medical visa arrivals.
                  </Text>

                  {/* Portal Selection Tabs */}
                  <View style={[styles.portalToggleTabs, { backgroundColor: colors.background }]}>
                    <TouchableOpacity 
                      style={[styles.portalTabBtn, portalType === 'doctor' && styles.portalTabBtnActive]} 
                      onPress={() => { tap(); setPortalType('doctor'); }}
                    >
                      <Text style={[styles.portalTabBtnText, portalType === 'doctor' ? styles.portalTabActiveText : { color: colors.textMuted }]}>Specialist</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.portalTabBtn, portalType === 'hospital' && styles.portalTabBtnActive]} 
                      onPress={() => { tap(); setPortalType('hospital'); }}
                    >
                      <Text style={[styles.portalTabBtnText, portalType === 'hospital' ? styles.portalTabActiveText : { color: colors.textMuted }]}>Hospital</Text>
                    </TouchableOpacity>
                  </View>

                  {/* License Inputs */}
                  <View style={styles.formGroup}>
                    <Text style={[styles.inputLabel, { color: colors.text }]}>{portalType === 'doctor' ? 'Medical Practitioner License ID' : 'Empanelled Hospital Registration Code'}</Text>
                    <View style={[styles.formInputWrapper, { borderColor: colors.border, backgroundColor: colors.background }]}>
                      <Building2 size={16} color={colors.textMuted} />
                      <TextInput
                        placeholder={portalType === 'doctor' ? 'e.g. MCI-12093-TRP...' : 'e.g. HSP-SVIMS-049...'}
                        placeholderTextColor={colors.textMuted}
                        style={[styles.formInput, { color: colors.text }]}
                        value={licenseId}
                        onChangeText={setLicenseId}
                      />
                    </View>
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={[styles.inputLabel, { color: colors.text }]}>Secure Access Passcode / PIN</Text>
                    <View style={[styles.formInputWrapper, { borderColor: colors.border, backgroundColor: colors.background }]}>
                      <Lock size={16} color={colors.textMuted} />
                      <TextInput
                        placeholder="••••"
                        placeholderTextColor={colors.textMuted}
                        style={[styles.formInput, { color: colors.text }]}
                        secureTextEntry={true}
                        value={partnerPin}
                        onChangeText={setPartnerPin}
                        keyboardType="number-pad"
                      />
                    </View>
                  </View>

                  <TouchableOpacity style={styles.portalSubmitBtn} onPress={handlePortalSubmit}>
                    <Text style={styles.portalSubmitBtnText}>Authenticate Partner</Text>
                  </TouchableOpacity>
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: 120 },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 24,
    paddingBottom: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 0,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 4,
  },
  profileInfo: {
    alignItems: 'center',
  },
  avatarWrap: {
    width: 110,
    height: 110,
    borderRadius: 55,
    padding: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginBottom: 16,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 55,
  },
  editBadge: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 3,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  userHandle: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
    opacity: 0.8,
  },
  healthCardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 10,
  },
  healthCardIdText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 40,
    marginTop: 30,
  },
  statItem: {
    alignItems: 'center',
  },
  statVal: {
    fontSize: 18,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
    opacity: 0.6,
  },
  statDiv: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignSelf: 'center',
  },
  portalCardSection: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  portalEntryCard: {
    borderRadius: 32,
    overflow: 'hidden',
    borderWidth: 1.5,
  },
  portalGradient: {
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  portalMeta: {
    flex: 1,
    paddingRight: 10,
  },
  portalBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  portalBadgeText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },
  portalTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
  },
  portalDesc: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '500',
    marginTop: 4,
  },
  portalIconWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  menuSection: {
    padding: 24,
    gap: 16,
  },
  sectionHeading: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    gap: 16,
  },
  menuIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuMeta: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '800',
  },
  menuSub: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  premiumSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  premiumCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 24,
    borderRadius: 32,
  },
  premiumTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
  },
  premiumDesc: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 20,
  },
  logoutText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#e74c3c',
    letterSpacing: 1.5,
  },
  version: {
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '700',
    opacity: 0.5,
    marginBottom: 40,
  },
  // Modal layout
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    height: height * 0.75,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  modalHeaderTitle: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
    flex: 1,
    marginLeft: 10,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseText: {
    fontSize: 12,
    fontWeight: '900',
  },
  modalScroll: {
    paddingBottom: 40,
  },
  portalIntroText: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    marginBottom: 20,
  },
  portalToggleTabs: {
    flexDirection: 'row',
    padding: 6,
    borderRadius: 16,
    marginBottom: 24,
  },
  portalTabBtn: {
    flex: 1,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  portalTabBtnActive: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  portalTabBtnText: {
    fontSize: 12,
    fontWeight: '800',
  },
  portalTabActiveText: {
    color: '#0f2b8f',
  },
  formGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 8,
  },
  formInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    gap: 12,
  },
  formInput: {
    flex: 1,
    height: '100%',
    fontSize: 13,
    fontWeight: '600',
  },
  portalSubmitBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#0f2b8f',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  portalSubmitBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
  },
  loggedInView: {
    alignItems: 'center',
    paddingTop: 10,
  },
  successBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(46, 204, 113, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
  },
  successDesc: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sessionDataCard: {
    width: '100%',
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 14,
    marginBottom: 30,
  },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sessionText: {
    fontSize: 12,
    fontWeight: '600',
  },
  boldText: {
    fontWeight: '800',
  },
  portalLogoutBtn: {
    width: '100%',
    height: 46,
    borderRadius: 23,
    borderWidth: 1.5,
    borderColor: '#e74c3c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  portalLogoutBtnText: {
    color: '#e74c3c',
    fontSize: 13,
    fontWeight: '900',
  },
  cardBorderGradient: {
    flex: 1,
    borderRadius: 24,
    padding: 1.5,
  },
  guillocheWave1: {
    position: 'absolute',
    width: 320,
    height: 140,
    borderRadius: 70,
    borderWidth: 0.5,
    borderColor: 'rgba(255, 153, 51, 0.08)',
    top: 10,
    left: -60,
    transform: [{ rotate: '-15deg' }, { scaleX: 2.2 }],
  },
  guillocheWave2: {
    position: 'absolute',
    width: 340,
    height: 160,
    borderRadius: 80,
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    top: 25,
    left: -50,
    transform: [{ rotate: '-25deg' }, { scaleX: 2.0 }],
  },
  guillocheWave3: {
    position: 'absolute',
    width: 360,
    height: 180,
    borderRadius: 90,
    borderWidth: 0.5,
    borderColor: 'rgba(19, 136, 8, 0.08)',
    top: 40,
    left: -40,
    transform: [{ rotate: '-35deg' }, { scaleX: 1.8 }],
  },
  hologramBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#cca352',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 0.8,
    borderColor: 'rgba(255,255,255,0.4)',
    position: 'relative',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
    marginLeft: 4,
  },
  hologramShimmer: {
    position: 'absolute',
    top: -5,
    left: -5,
    width: 30,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    transform: [{ rotate: '45deg' }],
  },
  topLeftGlow: {
    position: 'absolute',
    top: -80,
    left: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    pointerEvents: 'none',
  },
  bottomRightGlow: {
    position: 'absolute',
    bottom: -80,
    right: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    pointerEvents: 'none',
  },
  chakraWatermark: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 140,
    height: 140,
    marginLeft: -70,
    marginTop: -70,
    opacity: 0.04,
    justifyContent: 'center',
    alignItems: 'center',
    pointerEvents: 'none',
  },
  chakraOuterRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 1.5,
    borderColor: '#000080',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  chakraInnerRing: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.2,
    borderColor: '#000080',
    zIndex: 2,
    backgroundColor: 'transparent',
  },
  chakraSpoke: {
    position: 'absolute',
    width: 1.0,
    height: 108,
    backgroundColor: 'rgba(0, 0, 128, 0.4)',
  },
  aarogyaCardSection: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  aarogyaCardWrapper: {
    height: 240,
    width: '100%',
  },
  aarogyaCard: {
    height: 240,
    width: '100%',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 8,
    backfaceVisibility: 'hidden',
  },
  aarogyaCardBack: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  aarogyaCardGradient: {
    flex: 1,
    borderRadius: 24,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  glossOverlay: {
    position: 'absolute',
    top: -120,
    left: -120,
    width: 500,
    height: 500,
    transform: [{ rotate: '35deg' }],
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
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  brandText: {
    color: '#0f172a',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  cardProfilePicContainer: {
    width: 46,
    height: 46,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(15, 23, 42, 0.15)',
    overflow: 'hidden',
    backgroundColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  cardProfilePic: {
    width: '100%',
    height: '100%',
  },
  cardNoRow: {
    position: 'absolute',
    left: 20,
    bottom: 58,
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
  cardSuffixRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    position: 'absolute',
    top: 48,
    left: 20,
    zIndex: 10,
  },
  miniTricolorCircles: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  suffixText: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.0,
  },
  contactlessBadge: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  axisNameText: {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2.0,
  },
  payButton: {
    backgroundColor: '#861F41',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 10,
    shadowColor: '#861F41',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  payButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  nameContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  tricolorHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    flexDirection: 'row',
  },
  tricolorBand: {
    flex: 1,
    height: '100%',
  },
  nhaTitleContainer: {
    marginLeft: 8,
  },
  nhaTitleSmall: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 7,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  dashedCircleCard: {
    position: 'absolute',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderStyle: 'dashed',
  },
  aarogyaCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  aarogyaBrand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aarogyaBrandText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  aarogyaStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(46, 204, 113, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  aarogyaStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2ecc71',
  },
  aarogyaStatusText: {
    color: '#16a34a',
    fontSize: 8.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  aarogyaCardBody: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginVertical: 10,
  },
  photoContainer: {
    width: 76,
    height: 90,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  photo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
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
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  simChip: {
    width: 32,
    height: 24,
    borderRadius: 5,
    backgroundColor: '#ffd700',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#d4af37',
    overflow: 'hidden',
  },
  simChipLineH: {
    position: 'absolute',
    top: 11,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  simChipLineV: {
    position: 'absolute',
    left: 15,
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  simChipInner: {
    position: 'absolute',
    top: 4,
    left: 6,
    width: 18,
    height: 14,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.15)',
  },
  ndhmText: {
    fontSize: 8,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 0.5,
  },
  embossedName: {
    fontSize: 18,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0.5, height: 1 },
    textShadowRadius: 1,
  },
  metaRow: {
    marginTop: 6,
  },
  metaCol: {
    gap: 2,
  },
  metaLabel: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  embossedNumber: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.5,
    fontFamily: Platform.OS === 'ios' ? 'Courier New' : 'monospace',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0.5, height: 1 },
    textShadowRadius: 1,
  },
  aarogyaCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  footerCol: {
    gap: 2,
  },
  footerColRight: {
    justifyContent: 'flex-end',
  },
  footerMiniRow: {
    flexDirection: 'row',
  },
  footerValue: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  // Back card specific styles
  magneticStrip: {
    height: 36,
    backgroundColor: '#111',
    position: 'absolute',
    top: 24,
    left: 0,
    right: 0,
  },
  signatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 48,
    paddingHorizontal: 4,
    gap: 12,
  },
  signatureStrip: {
    flex: 1,
    height: 30,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    paddingLeft: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  signatureText: {
    fontFamily: Platform.OS === 'ios' ? 'Snell Roundhand' : 'serif',
    fontStyle: 'italic',
    fontSize: 15,
    color: '#0f172a',
    fontWeight: '600',
  },
  cvvText: {
    color: '#0f172a',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  backMainContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginVertical: 10,
  },
  backDisclaimer: {
    flex: 1,
    gap: 4,
  },
  disclaimerText: {
    color: 'rgba(15, 23, 42, 0.7)',
    fontSize: 7.5,
    lineHeight: 11,
    fontWeight: '600',
  },
  helplineText: {
    color: '#861F41',
    fontSize: 8,
    fontWeight: '800',
  },
  qrContainer: {
    width: 68,
    height: 68,
    borderRadius: 8,
    backgroundColor: '#fff',
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  qrImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  backCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderColor: 'rgba(15, 23, 42, 0.1)',
    paddingTop: 10,
  },
  barcodeContainer: {
    flexDirection: 'row',
    height: 16,
    alignItems: 'center',
  },
  barcodeLine: {
    height: '100%',
    backgroundColor: '#0f172a',
    marginRight: 1,
  },
  backFooterLogoText: {
    color: 'rgba(15, 23, 42, 0.45)',
    fontSize: 7,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
});
