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
  ShieldCheck,
  Calendar,
  Share2,
  Bookmark,
  Activity,
  ArrowRight,
  Sparkles,
  Zap,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

const { width } = Dimensions.get('window');

export default function ServiceDetailScreen() {
  const { id, name, image, price, detail, promise } = useLocalSearchParams();
  const { colors, isDark } = useTheme();

  const handleAction = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  // Adele 30 style: extract a display number from the price
  const cleanName = String(name).toUpperCase();
  const priceNumber = String(price || '').match(/\d[\d,]*/)?.[0]?.replace(/,/g, '') || '30';
  const displayNumber = priceNumber.length > 4 ? priceNumber.slice(0, 2) : priceNumber.length > 2 ? priceNumber.slice(0, 2) : priceNumber;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Cinematic Header Portrait - Adele 30 Style */}
        <View style={styles.headerContainer}>
          <Image source={{ uri: image as string }} style={styles.headerImage} blurRadius={30} />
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
              <Sparkles size={12} color="#000" />
              <Text style={styles.expertBadgeText}>PREMIUM SERVICE</Text>
            </View>
          </View>

          {/* Adele 30 Style Header Info */}
          <View style={styles.adeleInfoContainer}>
            <Text style={styles.adeleName}>{cleanName}</Text>
            <Text style={styles.adeleNumber}>{displayNumber}</Text>
          </View>

          {/* Adele Overlap Decorator */}
          <View style={styles.adeleDecorationRow}>
             <View style={styles.adeleAvatarWrap}>
                <Image source={{ uri: image as string }} style={styles.adeleAvatar} />
             </View>
          </View>
        </View>

        {/* Content Section */}
        <Animated.View entering={FadeInDown.delay(200)} style={styles.bioSection}>
          <View style={styles.bioHeader}>
            <Text style={[styles.doctorName, { color: colors.text }]}>
              {String(name).toUpperCase()}
            </Text>
            <Text style={[styles.doctorTitle, { color: colors.textMuted }]}>
              {String(promise || 'Clinical Hub').toUpperCase()} • VISIONARY CARE
            </Text>
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Star size={16} color="#FFD700" fill="#FFD700" />
              <Text style={[styles.statValue, { color: colors.text }]}>4.9/5</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>User Rating</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Clock size={16} color={colors.accent} />
              <Text style={[styles.statValue, { color: colors.text }]}>12 MINS</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>Response</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ShieldCheck size={16} color="#4CD964" />
              <Text style={[styles.statValue, { color: colors.text }]}>NABL PLUS</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>Certified</Text>
            </View>
          </View>

          {/* About Section */}
          <View style={styles.aboutSection}>
            <Text style={[styles.sectionHeading, { color: colors.text }]}>SERVICE PHILOSOPHY</Text>
            <Text style={[styles.aboutText, { color: colors.textSecondary }]}>
               {detail || 'This premium clinical hub represents the absolute peak of patient-centric operational excellence. Leveraging high-fidelity diagnostic tools and seasoned medical experts, we ensure every recovery journey is facilitated with editorial precision and profound empathy.'}
            </Text>
          </View>

          {/* Features Grid */}
          <View style={styles.featuresRow}>
              <View style={[styles.featureCard, { backgroundColor: colors.surface }]}>
                  <Zap size={18} color={colors.accent} />
                  <Text style={[styles.featureTitle, { color: colors.text }]}>Instant Dispatch</Text>
                  <Text style={[styles.featureSub, { color: colors.textMuted }]}>Ready in minutes</Text>
              </View>
              <View style={[styles.featureCard, { backgroundColor: colors.surface }]}>
                  <Activity size={18} color="#4CD964" />
                  <Text style={[styles.featureTitle, { color: colors.text }]}>Live Tracking</Text>
                  <Text style={[styles.featureSub, { color: colors.textMuted }]}>Pinpoint accuracy</Text>
              </View>
          </View>

          {/* Location & Slot Mock */}
          <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
             <View style={styles.infoRow}>
                <Bookmark size={18} color={colors.textMuted} />
                <View>
                  <Text style={[styles.infoTitle, { color: colors.text }]}>SAVE FOR LATER</Text>
                  <Text style={[styles.infoSub, { color: colors.textMuted }]}>Add to your daily care hub</Text>
                </View>
             </View>
             <TouchableOpacity style={styles.directionsBtn}>
                <Text style={[styles.directionsText, { color: colors.accent }]}>BOOKMARK</Text>
                <ArrowRight size={14} color={colors.accent} />
             </TouchableOpacity>
          </View>

        </Animated.View>
      </ScrollView>

      {/* Fixed Bottom Booking */}
      <BlurView intensity={30} tint={isDark ? "dark" : "light"} style={styles.bottomBar}>
        <View style={styles.priceContainer}>
          <Text style={[styles.priceLabel, { color: colors.textMuted }]}>ESTIMATED FEE</Text>
          <Text style={[styles.priceValue, { color: colors.text }]}>{price || 'INR 1,200'}</Text>
        </View>
        <TouchableOpacity 
          style={[styles.bookBtn, { backgroundColor: colors.accent }]}
          onPress={() => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            router.push('/(tabs)/profile');
          }}
        >
          <Calendar size={18} color="#fff" />
          <Text style={styles.bookBtnText}>ENQUIRE NOW</Text>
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
    backgroundColor: '#0066FF',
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
    color: '#fff',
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
    borderRadius: 4,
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
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    textAlign: 'center',
    opacity: 0.6,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 13,
    fontWeight: '900',
    marginTop: 6,
    letterSpacing: 1,
  },
  statLabel: {
    fontSize: 9,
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
    marginBottom: 40,
  },
  sectionHeading: {
    fontSize: 11,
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
  featuresRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  featureCard: {
    flex: 1,
    padding: 20,
    borderRadius: 4,
    gap: 8,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  featureSub: {
    fontSize: 11,
    fontWeight: '600',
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
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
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
    borderRadius: 2,
    backgroundColor: '#000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  bookBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
