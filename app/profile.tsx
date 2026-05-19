import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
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
  History,
  ArrowRight,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

const MENU_ITEMS = [
  { id: 'health', label: 'Clinical Records', sub: 'Lab reports & prescriptions', icon: Activity, color: '#12b886' },
  { id: 'payment', label: 'Wallet & Payments', sub: 'Invoices & subscriptions', icon: CreditCard, color: '#4dabf7' },
  { id: 'saved', label: 'Saved Specialists', sub: 'Your favorite doctors & labs', icon: Heart, color: '#ff85a1' },
  { id: 'security', label: 'Privacy & Security', sub: 'Biometrics & data control', icon: ShieldCheck, color: '#be4bdb' },
  { id: 'notif', label: 'Notifications', sub: 'Updates & clinical alerts', icon: Bell, color: '#fab005' },
];

export default function ProfileScreen() {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Cinematic Profile Header */}
        <LinearGradient
          colors={isDark ? ['#0c2133', '#050a16'] : ['#f0f9ff', '#ffffff']}
          style={styles.header}
        >
          <View style={styles.topNav}>
            <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
              <ChevronLeft size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={[styles.headerTitle, { color: colors.text }]}>PROFILE</Text>
            <TouchableOpacity style={styles.iconBtn}>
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
                 <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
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
        <TouchableOpacity activeOpacity={0.9} style={styles.premiumSection}>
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

        <TouchableOpacity style={styles.logoutBtn}>
           <LogOut size={20} color="#e74c3c" />
           <Text style={styles.logoutText}>SIGN OUT OF CLINICAL HUB</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: colors.textMuted }]}>v2.4.1 Premium Clinical Build</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: 60 },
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
});
