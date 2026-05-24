import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Platform,
  Linking,
} from 'react-native';
import { router } from 'expo-router';
import {
  ChevronLeft,
  Search,
  MapPin,
  Phone,
  MessageSquare,
  ShieldCheck,
  Star,
  Users,
  Activity,
  HeartPulse,
  Sparkles,
  Plus,
  ArrowRight,
  Stethoscope,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

const { width } = Dimensions.get('window');

type Volunteer = {
  id: string;
  name: string;
  role: string;
  phone: string;
  eta: string;
  status: string;
  rating: string;
  assists: number;
  image: string;
  category: string;
  bio: string;
};

const VOLUNTEERS_LIST: Volunteer[] = [
  {
    id: 'vol-1',
    name: 'Dr. Harini Reddy',
    role: 'Volunteer ER Doctor',
    phone: '+918888000201',
    eta: 'Under 1 min',
    status: 'Active Now',
    rating: '4.9',
    assists: 142,
    image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=400&auto=format&fit=crop',
    category: 'Doctor',
    bio: 'Certified emergency pediatrician & maternal care expert at SVIMS hospital. Voluntarily serving nearby families.',
  },
  {
    id: 'vol-2',
    name: 'Naveen Kumar',
    role: 'First Aid Volunteer',
    phone: '+918888000202',
    eta: '8 min away',
    status: 'Near Location',
    rating: '4.8',
    assists: 98,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=400&auto=format&fit=crop',
    category: 'First Aid',
    bio: 'Red Cross certified emergency medical responder with advanced trauma kit & first-aid training.',
  },
  {
    id: 'vol-3',
    name: 'Dr. S. Venkatesh',
    role: 'Trauma Specialist',
    phone: '+918888000203',
    eta: '2 min voice',
    status: 'On-Call',
    rating: '5.0',
    assists: 210,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&auto=format&fit=crop',
    category: 'Doctor',
    bio: 'Consultant trauma specialist with 15 years ICU triage experience. Serving Tirupati community first-response.',
  },
  {
    id: 'vol-4',
    name: 'Sarah Jenkins',
    role: 'Pediatric Care Nurse',
    phone: '+918888000204',
    eta: '10 min away',
    status: 'Active Now',
    rating: '4.9',
    assists: 76,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&auto=format&fit=crop',
    category: 'Nursing',
    bio: 'Certified neonatal care specialist & private infant support coordinator empanelled under Triangle health.',
  },
  {
    id: 'vol-5',
    name: 'Samuel Lee',
    role: 'Geriatric Rescue Lead',
    phone: '+918888000205',
    eta: '12 min away',
    status: 'Available Today',
    rating: '4.7',
    assists: 54,
    image: 'https://images.unsplash.com/photo-1579152276503-3467b6eb98bb?q=80&w=400&auto=format&fit=crop',
    category: 'Elderly Care',
    bio: 'Senior nurse aide specialized in elderly physical support, posture adjustment, and vital monitoring.',
  },
];

export default function VolunteersScreen() {
  const { colors, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null);
  
  const [registerName, setRegisterName] = useState('');
  const [registerPhone, setRegisterPhone] = useState('');
  const [registerRole, setRegisterRole] = useState('First Aid Responder');

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  const successTap = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

  const filteredVolunteers = useMemo(() => {
    return VOLUNTEERS_LIST.filter((vol) => {
      const matchesSearch = vol.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            vol.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            vol.bio.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || vol.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const callNumber = async (phone: string) => {
    tap();
    await Linking.openURL(`tel:${phone}`);
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Editorial Header */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1000&auto=format&fit=crop' }} 
            style={styles.headerImage} blurRadius={30}
          />
          <LinearGradient
            colors={['rgba(12, 33, 51, 0.65)', 'rgba(5, 10, 22, 0.9)']}
            style={StyleSheet.absoluteFillObject}
          />
          
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => { tap(); router.back(); }}
          >
            <BlurView intensity={20} tint="dark" style={styles.backButtonBlur}>
              <ChevronLeft color="#fff" size={24} />
            </BlurView>
          </TouchableOpacity>

          {/* Adele 30 Style Header Info */}
          <View style={styles.adeleInfoContainer}>
             <Text style={styles.adeleName}>VOLUNTEERS</Text>
             <Text style={styles.adeleNumber}>333</Text>
          </View>
        </View>

        {/* Info Strip */}
        <View style={styles.infoStrip}>
          <MapPin size={18} color="#e74c3c" />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            Tirupati Central Area Network • Verified by <Text style={{ fontWeight: '800', color: colors.text }}>SVIMS & Apollo</Text>
          </Text>
        </View>

        {/* Search Bar */}
        <View style={styles.controlsRow}>
          <View style={[styles.searchBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
             <Search size={18} color={colors.textMuted} />
             <TextInput
               placeholder="Search active responders..."
               placeholderTextColor={colors.textMuted}
               style={[styles.searchInput, { color: colors.text }]}
               value={searchQuery}
               onChangeText={setSearchQuery}
             />
          </View>
        </View>

        {/* Specialty Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersTray}>
          {['All', 'Doctor', 'First Aid', 'Nursing', 'Elderly Care'].map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.filterChip,
                  {
                    borderColor: isSelected ? '#12b886' : colors.border,
                    backgroundColor: isSelected ? '#12b88615' : colors.surface,
                    borderWidth: isSelected ? 1.5 : 1,
                  }
                ]}
                onPress={() => {
                  tap();
                  setSelectedCategory(cat);
                }}
              >
                <Text style={[styles.filterChipText, { color: isSelected ? '#12b886' : colors.textSecondary }]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Volunteers List */}
        <View style={styles.listingSection}>
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
            {filteredVolunteers.length} ACTIVE NEIGHBORHOOD HEROES NEARBY
          </Text>
          
          {filteredVolunteers.map((vol, idx) => (
            <Animated.View
              key={vol.id}
              entering={FadeInDown.delay(idx * 80).springify()}
            >
              <TouchableOpacity
                style={[styles.volunteerCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                activeOpacity={0.9}
                onPress={() => {
                  tap();
                  setSelectedVolunteer(vol);
                }}
              >
                <Image source={{ uri: vol.image }} style={styles.volunteerImg} />
                
                <View style={styles.volunteerInfo}>
                  <View style={styles.nameRow}>
                    <Text style={[styles.volunteerName, { color: colors.text }]} numberOfLines={1}>{vol.name}</Text>
                    <View style={styles.ratingBox}>
                      <Star size={12} color="#f5b84b" fill="#f5b84b" />
                      <Text style={styles.ratingText}>{vol.rating}</Text>
                    </View>
                  </View>
                  
                  <Text style={[styles.volunteerRole, { color: colors.textSecondary }]}>{vol.role} • {vol.assists} assists</Text>
                  
                  <View style={styles.metaRow}>
                    <View style={styles.metaItem}>
                      <ShieldCheck size={12} color="#12b886" />
                      <Text style={styles.metaTextGreen}>Verified First Responder</Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Text style={[styles.etaText, { color: colors.text }]}>{vol.eta}</Text>
                    </View>
                  </View>
                </View>
                
                <TouchableOpacity 
                  style={[styles.actionCallBtn, { backgroundColor: '#12b886' }]}
                  onPress={() => callNumber(vol.phone)}
                >
                  <Phone size={16} color="#fff" />
                </TouchableOpacity>
              </TouchableOpacity>
            </Animated.View>
          ))}

          {filteredVolunteers.length === 0 && (
            <View style={styles.emptyContainer}>
              <Search size={48} color={colors.textMuted} strokeWidth={1} />
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No volunteers match your search filter.</Text>
            </View>
          )}
        </View>

        {/* Volunteer Application Portal */}
        <LinearGradient
          colors={isDark ? ['#11221a', '#0b1611'] : ['#f0fdf4', '#dcfce7']}
          style={[styles.applicationCard, { borderColor: '#12b88625', borderWidth: 1 }]}
        >
          <View style={styles.appHeaderRow}>
            <Sparkles size={20} color="#12b886" />
            <Text style={[styles.appTitle, { color: colors.text }]}>JOIN ACTIVE EMERGENCY GRID</Text>
          </View>
          <Text style={[styles.appDesc, { color: colors.textSecondary }]}>
            Are you a certified first-aid responder, medical worker, or trained volunteer? Serve nearby neighbors under Tirupati Aarogya network.
          </Text>
          
          <TextInput
            placeholder="Your full name"
            placeholderTextColor={colors.textMuted}
            style={[styles.appInput, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]}
            value={registerName}
            onChangeText={setRegisterName}
          />
          <TextInput
            placeholder="Your phone number"
            placeholderTextColor={colors.textMuted}
            style={[styles.appInput, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]}
            keyboardType="phone-pad"
            value={registerPhone}
            onChangeText={setRegisterPhone}
          />
          <TextInput
            placeholder="Specialty / Medical credentials"
            placeholderTextColor={colors.textMuted}
            style={[styles.appInput, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]}
            value={registerRole}
            onChangeText={setRegisterRole}
          />
          
          <TouchableOpacity 
            style={[styles.appSubmitBtn, { backgroundColor: '#12b886' }]}
            onPress={() => {
              successTap();
              if (!registerName || !registerPhone) {
                alert("Please fill in your name & phone number first!");
                return;
              }
              alert(`Congratulations ${registerName}! Your volunteer profile is submitted to SVIMS audit committee. Verification SMS dispatched!`);
              setRegisterName('');
              setRegisterPhone('');
            }}
          >
            <Plus size={16} color="#fff" />
            <Text style={styles.appSubmitText}>Apply as Community Responder</Text>
          </TouchableOpacity>
        </LinearGradient>

      </ScrollView>

      {/* Volunteer Profile Overlay Sheet */}
      {selectedVolunteer && (
        <View style={styles.profileOverlay}>
          <TouchableOpacity 
            style={styles.profileOverlayClose} 
            activeOpacity={1} 
            onPress={() => setSelectedVolunteer(null)}
          />
          <Animated.View 
            entering={FadeInDown.springify()} 
            style={[styles.profileSheet, { backgroundColor: colors.surface }]}
          >
            <View style={[styles.profileSheetHandle, { backgroundColor: colors.border }]} />
            
            <View style={styles.profileHeader}>
              <Image source={{ uri: selectedVolunteer.image }} style={styles.profileAvatarLarge} />
              <View style={styles.verifiedBadge}>
                <ShieldCheck size={14} color="#fff" />
              </View>
              
              <Text style={[styles.profileSheetName, { color: colors.text }]}>{selectedVolunteer.name}</Text>
              <View style={[styles.profileRoleBadge, { backgroundColor: colors.border }]}>
                <Text style={[styles.profileRoleText, { color: colors.textSecondary }]}>{selectedVolunteer.role}</Text>
              </View>
            </View>

            <View style={[styles.profileStats, { backgroundColor: colors.border + '20' }]}>
              <View style={styles.profileStatItem}>
                <Text style={[styles.profileStatValue, { color: colors.text }]}>{selectedVolunteer.assists}</Text>
                <Text style={[styles.profileStatLabel, { color: colors.textMuted }]}>Assists</Text>
              </View>
              <View style={[styles.profileStatItem, styles.profileStatBorder, { borderColor: colors.border }]}>
                <View style={styles.ratingRow}>
                  <Text style={[styles.profileStatValue, { color: colors.text }]}>{selectedVolunteer.rating}</Text>
                  <Star size={14} color="#f5b84b" fill="#f5b84b" />
                </View>
                <Text style={[styles.profileStatLabel, { color: colors.textMuted }]}>Rating</Text>
              </View>
              <View style={styles.profileStatItem}>
                <Text style={[styles.profileStatValue, { color: '#12b886' }]}>{selectedVolunteer.eta.split(' ')[0]}m</Text>
                <Text style={[styles.profileStatLabel, { color: colors.textMuted }]}>Speed</Text>
              </View>
            </View>

            <Text style={[styles.profileBio, { color: colors.textSecondary }]}>
              {selectedVolunteer.bio} Certified under clinical guidelines to support quick triage and local help dispatch.
            </Text>

            <View style={styles.profileActions}>
              <TouchableOpacity 
                style={[styles.profileActionBtn, { backgroundColor: '#12b886' }]}
                onPress={() => callNumber(selectedVolunteer.phone)}
              >
                <Phone size={20} color="#fff" />
                <Text style={styles.profileActionText}>Voice Call</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.profileActionBtn, { backgroundColor: colors.accent }]}
                onPress={() => {
                  tap();
                  setSelectedVolunteer(null);
                  router.push('/(tabs)/messages');
                }}
              >
                <MessageSquare size={20} color="#fff" />
                <Text style={styles.profileActionText}>Send Message</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.profileCloseBtn}
              onPress={() => setSelectedVolunteer(null)}
            >
              <Text style={[styles.profileCloseText, { color: colors.textMuted }]}>Dismiss</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: 100 },
  headerContainer: {
    height: 240,
    width: '100%',
    position: 'relative',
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
  headerImage: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    left: 20,
    borderRadius: 20,
    overflow: 'hidden',
    zIndex: 10,
  },
  backButtonBlur: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(18, 184, 134, 0.25)',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#12b88660',
    marginBottom: 8,
  },
  headerBadge: {
    color: '#12b886',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
  },
  infoStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.04)',
  },
  infoText: {
    fontSize: 12,
    fontWeight: '600',
  },
  controlsRow: {
    paddingHorizontal: 20,
    marginTop: 18,
  },
  searchBox: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  filtersTray: {
    paddingHorizontal: 20,
    marginTop: 12,
    flexDirection: 'row',
    marginBottom: 14,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '800',
  },
  listingSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 12,
  },
  volunteerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 22,
    borderWidth: 1,
    marginBottom: 12,
    position: 'relative',
  },
  volunteerImg: {
    width: 60,
    height: 60,
    borderRadius: 16,
  },
  volunteerInfo: {
    flex: 1,
    marginLeft: 14,
    marginRight: 10,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  volunteerName: {
    fontSize: 14,
    fontWeight: '900',
    flex: 1,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#f5b84b',
  },
  volunteerRole: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaTextGreen: {
    color: '#12b886',
    fontSize: 10,
    fontWeight: '800',
  },
  etaText: {
    fontSize: 10,
    fontWeight: '700',
  },
  actionCallBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 8,
  },
  emptyText: {
    fontSize: 13,
    fontWeight: '600',
  },
  applicationCard: {
    margin: 20,
    borderRadius: 24,
    padding: 20,
  },
  appHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  appTitle: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  appDesc: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
    marginBottom: 16,
  },
  appInput: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  appSubmitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 48,
    borderRadius: 24,
    marginTop: 8,
  },
  appSubmitText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '900',
  },

  // Overlay sheet styles
  profileOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    justifyContent: 'flex-end',
  },
  profileOverlayClose: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  profileSheet: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 44 : 24,
  },
  profileSheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  profileAvatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  verifiedBadge: {
    position: 'absolute',
    top: 54,
    right: width / 2 - 42,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0a84ff',
    borderWidth: 3,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileSheetName: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 6,
  },
  profileRoleBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 99,
  },
  profileRoleText: {
    fontSize: 11,
    fontWeight: '800',
  },
  profileStats: {
    flexDirection: 'row',
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
  },
  profileStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  profileStatBorder: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
  profileStatValue: {
    fontSize: 16,
    fontWeight: '900',
  },
  profileStatLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  profileBio: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 28,
  },
  profileActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  profileActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    borderRadius: 18,
  },
  profileActionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
  profileCloseBtn: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  profileCloseText: {
    fontSize: 13,
    fontWeight: '800',
  },
});
