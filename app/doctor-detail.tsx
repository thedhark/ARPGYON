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
import { useLocalSearchParams, router } from 'expo-router';
import {
  ChevronLeft,
  Star,
  Clock,
  BadgeCheck,
  ShieldCheck,
  Calendar,
  MapPin,
  ArrowRight,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { doctors, others } from '@/constants/health';

const { width } = Dimensions.get('window');

export default function DoctorDetailScreen() {
  const { id } = useLocalSearchParams();
  const { colors, isDark } = useTheme();
  
  const doctor = doctors.find((d) => d.id === id) || others.find((o) => o.id === id) || doctors[0];

  // Split name to display like ADELE
  const cleanName = doctor.name.replace(/^Dr\.\s+/i, '').toUpperCase();
  const expMatch = doctor.exp?.match(/\d+/);
  const expNumber = expMatch ? expMatch[0] : '30';

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Cinematic Header Portrait */}
        <View style={styles.headerContainer}>
          <Image source={{ uri: doctor.image }} style={styles.headerImage} blurRadius={30} />
          <LinearGradient
            colors={['rgba(12, 33, 51, 0.65)', 'rgba(5, 10, 22, 0.9)']}
            style={StyleSheet.absoluteFillObject}
          />
          
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <BlurView intensity={20} tint="dark" style={styles.backButtonBlur}>
              <ChevronLeft color="#fff" size={24} />
            </BlurView>
          </TouchableOpacity>

          <View style={styles.headerBadges}>
            <View style={styles.expertBadge}>
              <BadgeCheck size={12} color="#000" />
              <Text style={styles.expertBadgeText}>
                {doctor.specialty === 'Gym Center' 
                  ? 'PREMIUM FACILITY' 
                  : doctor.specialty.toLowerCase().includes('yoga') 
                  ? 'YOGA ACHARYA' 
                  : doctor.specialty.toLowerCase().includes('dance') 
                  ? 'FITNESS CHAMP'
                  : doctor.id.startsWith('other-') 
                  ? 'WELLNESS EXPERT' 
                  : 'VISION EXPERT'}
              </Text>
            </View>
          </View>

          {/* Adele 30 Style Header Info */}
          <View style={styles.adeleInfoContainer}>
            <Text style={styles.adeleName}>{cleanName}</Text>
            <Text style={styles.adeleNumber}>{expNumber}</Text>
          </View>

          {/* Adele Overlap Decorator */}
          <View style={styles.adeleDecorationRow}>
             <View style={styles.adeleAvatarWrap}>
                <Image source={{ uri: doctor.image }} style={styles.adeleAvatar} />
             </View>
          </View>
        </View>

        {/* Content Section */}
        <Animated.View entering={FadeInDown.delay(200)} style={styles.bioSection}>
          <View style={styles.bioHeader}>
            <Text style={[styles.doctorName, { color: colors.text }]}>
              {doctor.name.toUpperCase()}
            </Text>
            <Text style={[styles.doctorTitle, { color: colors.textMuted }]}>
              {doctor.title.toUpperCase()} • {doctor.hospital.toUpperCase()}
            </Text>
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Star size={16} color="#FFD700" fill="#FFD700" />
              <Text style={[styles.statValue, { color: colors.text }]}>{doctor.rating}</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>Reviews</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Clock size={16} color={colors.accent} />
              <Text style={[styles.statValue, { color: colors.text }]}>{doctor.exp}</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                {doctor.specialty === 'Gym Center' ? 'FACILITY' : 'Exp'}
              </Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ShieldCheck size={16} color="#4CD964" />
              <Text style={[styles.statValue, { color: colors.text }]}>VERIFIED</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>Identity</Text>
            </View>
          </View>

          {/* About Section - Consistent Bio */}
          <View style={styles.aboutSection}>
            <Text style={[styles.sectionHeading, { color: colors.text }]}>
              {doctor.specialty === 'Gym Center' ? 'ABOUT THE CENTER' : 'ABOUT THE EXPERT'}
            </Text>
            <Text style={[styles.aboutText, { color: colors.textSecondary }]}>
              {doctor.specialty === 'Gym Center' ? (
                `${doctor.name} is a high-vision ${doctor.title} specializing in ${doctor.tag.toLowerCase()}. A leading pillar in fitness and rehabilitation at ${doctor.hospital}, they offer a premium training environment.`
              ) : doctor.id.startsWith('other-') ? (
                `${doctor.name} is a renowned ${doctor.title} specializing in ${doctor.tag.toLowerCase()}. Partnered with ${doctor.hospital}, they bring over ${doctor.exp} of fitness and wellness experience. Known for their client-centric approach, customized programs, and deep dedication to healthy lifestyle transformations across ${doctor.area}.`
              ) : (
                `${doctor.name} is a high-vision ${doctor.title} specializing in ${doctor.tag.toLowerCase()}. A leading pillar at ${doctor.hospital}, they bring over ${doctor.exp} of seasoned clinical wisdom. Known for their editorial precision in diagnosis and deep empathy in patient recovery journeys across ${doctor.area}.`
              )}
            </Text>
          </View>

          {/* Location & Slot */}
          <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
             <View style={styles.infoRow}>
                <MapPin size={18} color={colors.textMuted} />
                <View>
                  <Text style={[styles.infoTitle, { color: colors.text }]}>{doctor.area}</Text>
                  <Text style={[styles.infoSub, { color: colors.textMuted }]}>Physical Clinic Address</Text>
                </View>
             </View>
             <TouchableOpacity style={styles.directionsBtn}>
                <Text style={[styles.directionsText, { color: colors.accent }]}>DIRECTIONS</Text>
                <ArrowRight size={14} color={colors.accent} />
             </TouchableOpacity>
          </View>

        </Animated.View>
      </ScrollView>

      {/* Fixed Bottom Booking */}
      <BlurView intensity={30} tint={isDark ? "dark" : "light"} style={styles.bottomBar}>
        <View style={styles.priceContainer}>
          <Text style={[styles.priceLabel, { color: colors.textMuted }]}>
            {doctor.specialty === 'Gym Center' 
              ? 'MEMBERSHIP FEE' 
              : doctor.id.startsWith('other-') 
              ? 'SESSION FEE' 
              : 'CONSULTATION FEE'}
          </Text>
          <Text style={[styles.priceValue, { color: colors.text }]}>{doctor.fee}</Text>
        </View>
        <TouchableOpacity 
          style={[styles.bookBtn, { backgroundColor: colors.accent }]}
          onPress={() => router.push('/(tabs)/profile')}
        >
          <Calendar size={18} color="#fff" />
          <Text style={styles.bookBtnText}>
            {doctor.specialty === 'Gym Center' 
              ? 'ENROLL NOW' 
              : doctor.id.startsWith('other-') 
              ? 'BOOK SESSION' 
              : 'BOOK SLOT'}
          </Text>
        </TouchableOpacity>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: 120 },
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
    resizeMode: 'cover',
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
  headerBadges: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    right: 20,
  },
  expertBadge: {
    backgroundColor: '#FFD700',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 2,
  },
  expertBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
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
  },
  bioSection: {
    paddingTop: 70,
    paddingHorizontal: 24,
  },
  bioHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  doctorName: {
    fontSize: 26,
    fontWeight: '100',
    letterSpacing: 8,
    textAlign: 'center',
    marginBottom: 8,
  },
  doctorTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    textAlign: 'center',
    opacity: 0.6,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 32,
    paddingHorizontal: 10,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '900',
    marginTop: 6,
    letterSpacing: 1,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 2,
    opacity: 0.5,
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },

  aboutSection: {
    marginBottom: 32,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 16,
    opacity: 0.8,
  },
  aboutText: {
    fontSize: 15,
    lineHeight: 24,
    fontWeight: '400',
    textAlign: 'justify',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 4,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  infoSub: {
    fontSize: 11,
    fontWeight: '600',
  },
  directionsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  directionsText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
  },
  bookBtn: {
    paddingHorizontal: 28,
    height: 52,
    borderRadius: 4,
    backgroundColor: '#000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  bookBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
