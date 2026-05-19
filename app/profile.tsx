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
  Brain
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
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

          <View style={styles.profileInfo}>
            <View style={styles.avatarWrap}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop' }} 
                style={styles.avatar} 
              />
              <LinearGradient colors={['#00C6FF', '#0072FF']} style={styles.editBadge}>
                 <Activity size={12} color="#fff" />
              </LinearGradient>
            </View>
            <Text style={[styles.userName, { color: colors.text }]}>Aravind Swamy</Text>
            <Text style={[styles.userHandle, { color: colors.textSecondary }]}>Premium Health Plus • Tirupati, AP</Text>
            
            {/* Health Card SVIMS ID badge */}
            <View style={[styles.healthCardBadge, { backgroundColor: colors.accent + '15', borderColor: colors.accent }]}>
              <Sparkles size={12} color={colors.accent} />
              <Text style={[styles.healthCardIdText, { color: colors.accent }]}>SVIMS ID: IN-882-TRP</Text>
            </View>
          </View>

          <View style={styles.statsBar}>
             <View style={styles.statItem}>
                <Text style={[styles.statVal, { color: colors.text }]}>B+</Text>
                <Text style={[styles.statLabel, { color: colors.textMuted }]}>Blood</Text>
             </View>
             <View style={styles.statDiv} />
             <View style={styles.statItem}>
                <Text style={[styles.statVal, { color: colors.text }]}>72kg</Text>
                <Text style={[styles.statLabel, { color: colors.textMuted }]}>Weight</Text>
             </View>
             <View style={styles.statDiv} />
             <View style={styles.statItem}>
                <Text style={[styles.statVal, { color: colors.text }]}>178cm</Text>
                <Text style={[styles.statLabel, { color: colors.textMuted }]}>Height</Text>
             </View>
          </View>
        </LinearGradient>

        {/* Dedicated Universal Health ID Card (Aarogya ID) */}
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.aarogyaCardSection}>
          <TouchableOpacity 
            activeOpacity={0.95} 
            onPress={() => { 
              tap('medium');
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }}
            style={styles.aarogyaCard}
          >
            <LinearGradient
              colors={isDark ? ['#1e293b', '#0f172a'] : ['#0d5c75', '#063f52']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.aarogyaCardGradient}
            >
              {/* Concentric Dashed Background Circles */}
              <View style={[styles.dashedCircleCard, { width: 180, height: 180, borderRadius: 90, top: -40, left: -40 }]} />
              <View style={[styles.dashedCircleCard, { width: 280, height: 280, borderRadius: 140, top: -70, left: -70 }]} />
              
              <View style={styles.aarogyaCardHeader}>
                <View style={styles.aarogyaBrand}>
                  <Brain size={18} color="#00C6FF" />
                  <Text style={styles.aarogyaBrandText}>AAROGYA HEALTH ID</Text>
                </View>
                <View style={styles.aarogyaStatusPill}>
                  <View style={styles.aarogyaStatusDot} />
                  <Text style={styles.aarogyaStatusText}>VERIFIED</Text>
                </View>
              </View>

              <View style={styles.aarogyaChipContainer}>
                {/* Gold Chip Illustration */}
                <View style={styles.aarogyaChip} />
                <Activity size={22} color="rgba(255,255,255,0.4)" />
              </View>

              <View style={styles.aarogyaCardFooter}>
                <View style={styles.aarogyaInfoCol}>
                  <Text style={styles.aarogyaCardLabel}>HEALTH PROFILE HOLDER</Text>
                  <Text style={styles.aarogyaCardValue}>Aravind Swamy</Text>
                </View>
                <View style={styles.aarogyaInfoCol}>
                  <Text style={styles.aarogyaCardLabel}>UNIVERSAL HEALTH ID</Text>
                  <Text style={styles.aarogyaCardValue}>TRP-882-990-213</Text>
                </View>
              </View>
            </LinearGradient>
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
                    onPress={() => tap()}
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
    paddingBottom: 40,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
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
  aarogyaCardSection: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  aarogyaCard: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 6,
  },
  aarogyaCardGradient: {
    padding: 24,
    height: 180,
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'space-between',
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
    gap: 8,
  },
  aarogyaBrandText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  aarogyaStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(46, 204, 113, 0.2)',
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
    color: '#2ecc71',
    fontSize: 8.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  aarogyaChipContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  aarogyaChip: {
    width: 36,
    height: 26,
    borderRadius: 6,
    backgroundColor: '#cca352',
    borderWidth: 1,
    borderColor: '#b38627',
  },
  aarogyaCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  aarogyaInfoCol: {
    gap: 3,
  },
  aarogyaCardLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 7.5,
    fontWeight: '900',
    letterSpacing: 1,
  },
  aarogyaCardValue: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
