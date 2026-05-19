import React from 'react';
import { 
  Image, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  Dimensions,
  Platform
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  Clock, 
  Users,
  ChevronRight,
  Star,
  PlayCircle,
  ShieldCheck,
  CheckCircle2,
  CalendarDays,
  ShoppingBag
} from 'lucide-react-native';
import Animated, { 
  useAnimatedScrollHandler, 
  useAnimatedStyle, 
  useSharedValue,
  interpolate,
  FadeInDown
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function CourseDetailScreen() {
  const { colors, isDark } = useTheme();
  const searchParams = useLocalSearchParams();
  const scrollY = useSharedValue(0);

  const { name, image, price, mentor, mode, duration, sessions } = searchParams;

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const headerImageStyle = useAnimatedStyle(() => {
    return {
      height: interpolate(scrollY.value, [-100, 0, 100], [500, 350, 250], 'clamp'),
      top: 0,
      width: '100%',
      position: 'absolute',
    };
  });

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Floating Header Controls */}
      <View style={styles.topControls}>
        <View style={styles.leftControls}>
           <TouchableOpacity style={styles.controlCircle} onPress={() => router.back()}>
              <ArrowLeft size={22} color="#fff" />
           </TouchableOpacity>
        </View>
        <View style={styles.rightControls}>
           <TouchableOpacity style={styles.controlCircle}>
              <Share2 size={22} color="#fff" />
           </TouchableOpacity>
           <TouchableOpacity style={styles.controlCircle}>
              <Bookmark size={22} color="#fff" />
           </TouchableOpacity>
        </View>
      </View>

      <Animated.ScrollView 
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.headerImageContainer}>
          <Animated.Image source={{ uri: image as string }} style={headerImageStyle} />
          <View style={styles.playOverlay}>
             <PlayCircle size={64} color="rgba(255,255,255,0.8)" strokeWidth={1} />
             <Text style={styles.previewText}>Preview Course</Text>
          </View>
        </View>
        
        <View style={styles.contentOverlay}>
          {/* Main Detail Card */}
          <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
            <View style={styles.profileHeader}>
               <View style={{ flex: 1 }}>
                  <View style={styles.modeRow}>
                     <View style={[styles.modeBadge, { backgroundColor: mode === 'Live' ? '#e74c3c' : '#0366d6' }]}>
                        <Text style={styles.modeText}>{mode}</Text>
                     </View>
                     <Text style={[styles.durationText, { color: colors.textSecondary }]}>{duration}</Text>
                  </View>
                  <Text style={[styles.courseName, { color: colors.text }]}>{name}</Text>
                  <Text style={[styles.mentorText, { color: colors.textSecondary }]}>Guided by {mentor}</Text>
               </View>
               <View style={styles.ratingBadge}>
                  <Star size={14} color="#f1c40f" fill="#f1c40f" />
                  <Text style={styles.ratingValue}>4.8</Text>
               </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.metaGrid}>
               <View style={styles.metaBox}>
                  <Users size={20} color={colors.accent} />
                  <Text style={[styles.metaVal, { color: colors.text }]}>{sessions}</Text>
                  <Text style={[styles.metaLab, { color: colors.textMuted }]}>Schedule</Text>
               </View>
               <View style={styles.metaBox}>
                  <CalendarDays size={20} color={colors.accent} />
                  <Text style={[styles.metaVal, { color: colors.text }]}>{duration}</Text>
                  <Text style={[styles.metaLab, { color: colors.textMuted }]}>Duration</Text>
               </View>
               <View style={styles.metaBox}>
                  <ShieldCheck size={20} color={colors.accent} />
                  <Text style={[styles.metaVal, { color: colors.text }]}>Certified</Text>
                  <Text style={[styles.metaLab, { color: colors.textMuted }]}>Certificate</Text>
               </View>
            </View>
          </View>

          {/* Curriculum */}
          <View style={styles.section}>
             <Text style={[styles.sectionTitle, { color: colors.text }]}>Curriculum</Text>
             <View style={styles.curriculumList}>
                {[1, 2, 3, 4].map((i) => (
                  <TouchableOpacity key={i} style={[styles.lessonItem, { borderBottomColor: colors.border }]}>
                     <View style={[styles.lessonIndex, { backgroundColor: colors.accentSoft }]}>
                        <Text style={[styles.lessonIndexText, { color: colors.accent }]}>{i}</Text>
                     </View>
                     <View style={{ flex: 1 }}>
                        <Text style={[styles.lessonTitle, { color: colors.text }]}>Module {i}: Comprehensive Overview</Text>
                        <Text style={[styles.lessonMeta, { color: colors.textSecondary }]}>Session · 45 mins</Text>
                     </View>
                     <PlayCircle size={20} color={colors.textMuted} />
                  </TouchableOpacity>
                ))}
             </View>
          </View>

          {/* Requirements */}
          <View style={styles.section}>
             <Text style={[styles.sectionTitle, { color: colors.text }]}>Learning Outcomes</Text>
             <View style={styles.outcomesList}>
                {[
                  'Deep understanding of wellness fundamentals',
                  'Personalized health management techniques',
                  'Expert-led practical demonstrations',
                  'Post-program certification for your records'
                ].map((o, i) => (
                  <View key={i} style={styles.outcomeItem}>
                     <CheckCircle2 size={16} color="#2ecc71" />
                     <Text style={[styles.outcomeText, { color: colors.textSecondary }]}>{o}</Text>
                  </View>
                ))}
             </View>
          </View>
        </View>
      </Animated.ScrollView>

      {/* Sticky Bottom Actions */}
      <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
         <View style={styles.priceContainer}>
            <Text style={[styles.footPrice, { color: colors.text }]}>{price}</Text>
            <Text style={[styles.footMeta, { color: colors.textSecondary }]}>One-time payment</Text>
         </View>
         <View style={styles.footActions}>
            <TouchableOpacity style={[styles.cartBtn, { borderColor: colors.border }]}>
               <ShoppingBag size={22} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.buyBtn, { backgroundColor: colors.accent }]}>
               <Text style={styles.buyBtnText}>Enroll Now</Text>
            </TouchableOpacity>
         </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: 160 },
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
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerImageContainer: {
     height: 350,
     width: '100%',
     position: 'relative',
  },
  playOverlay: {
     ...StyleSheet.absoluteFillObject,
     backgroundColor: 'rgba(0,0,0,0.2)',
     justifyContent: 'center',
     alignItems: 'center',
  },
  previewText: {
     color: '#fff',
     fontSize: 14,
     fontWeight: '800',
     marginTop: 12,
     textShadowColor: 'rgba(0,0,0,0.5)',
     textShadowRadius: 10,
  },
  contentOverlay: {
    marginTop: -20,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 16,
  },
  profileCard: {
    marginHorizontal: 16,
    borderRadius: 28,
    padding: 24,
    marginTop: -40,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  modeRow: {
     flexDirection: 'row',
     alignItems: 'center',
     gap: 10,
     marginBottom: 10,
  },
  modeBadge: {
     paddingHorizontal: 8,
     paddingVertical: 3,
     borderRadius: 6,
  },
  modeText: {
     color: '#fff',
     fontSize: 10,
     fontWeight: '900',
     textTransform: 'uppercase',
  },
  durationText: {
     fontSize: 13,
     fontWeight: '700',
  },
  courseName: {
    fontSize: 26,
    fontWeight: '900',
    lineHeight: 32,
  },
  mentorText: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 6,
    opacity: 0.7,
  },
  ratingBadge: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#f1c40f',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 4,
  },
  ratingValue: {
    color: '#b7950b',
    fontSize: 14,
    fontWeight: '900',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 24,
  },
  metaGrid: {
     flexDirection: 'row',
     justifyContent: 'space-between',
  },
  metaBox: {
     alignItems: 'center',
     gap: 4,
     flex: 1,
  },
  metaVal: {
     fontSize: 15,
     fontWeight: '900',
     marginTop: 4,
  },
  metaLab: {
     fontSize: 10,
     fontWeight: '700',
     textTransform: 'uppercase',
     opacity: 0.6,
  },
  section: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 16,
  },
  curriculumList: {
    gap: 16,
  },
  lessonItem: {
     flexDirection: 'row',
     alignItems: 'center',
     gap: 16,
     paddingBottom: 16,
     borderBottomWidth: 1,
  },
  lessonIndex: {
     width: 36,
     height: 36,
     borderRadius: 12,
     justifyContent: 'center',
     alignItems: 'center',
  },
  lessonIndexText: {
     fontSize: 16,
     fontWeight: '900',
  },
  lessonTitle: {
     fontSize: 15,
     fontWeight: '800',
  },
  lessonMeta: {
     fontSize: 12,
     fontWeight: '600',
     marginTop: 2,
  },
  outcomesList: {
    gap: 12,
  },
  outcomeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  outcomeText: {
    fontSize: 15,
    fontWeight: '600',
  },
  footer: {
     position: 'absolute',
     bottom: 0,
     left: 0,
     right: 0,
     height: 100,
     paddingHorizontal: 24,
     paddingTop: 12,
     paddingBottom: Platform.OS === 'ios' ? 34 : 12,
     flexDirection: 'row',
     alignItems: 'center',
     justifyContent: 'space-between',
     borderTopWidth: 1,
  },
  priceContainer: {
     gap: 2,
  },
  footPrice: {
     fontSize: 24,
     fontWeight: '900',
  },
  footMeta: {
     fontSize: 11,
     fontWeight: '700',
  },
  footActions: {
     flexDirection: 'row',
     gap: 12,
     alignItems: 'center',
  },
  cartBtn: {
     height: 52,
     width: 52,
     borderRadius: 16,
     borderWidth: 1.5,
     justifyContent: 'center',
     alignItems: 'center',
  },
  buyBtn: {
     height: 52,
     paddingHorizontal: 24,
     borderRadius: 16,
     justifyContent: 'center',
     alignItems: 'center',
  },
  buyBtnText: {
     color: '#fff',
     fontSize: 16,
     fontWeight: '900',
  },
});
