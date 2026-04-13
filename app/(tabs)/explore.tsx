import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Search,
  Flame,
  GraduationCap,
  Sparkles,
  Layers3,
  ArrowUpRight,
  School,
  BookOpen,
  PenSquare,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import GlassCard from '@/components/GlassCard';

const TRENDING_FOR_YOU = [
  {
    id: '1',
    title: 'Swiggy Home Revamp',
    subtitle: 'Intent-first ordering and cleaner hierarchy',
    image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800&q=80',
  },
  {
    id: '2',
    title: 'Zomato Discovery 2.0',
    subtitle: 'Ranking, recency, and taste-profile signals',
    image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=800&q=80',
  },
  {
    id: '3',
    title: 'BigBasket Checkout',
    subtitle: 'Reduced cart friction through smart defaults',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
  },
];

const CAMPUS_BLOCKS = [
  { id: '1', title: 'Campus Design Circle', details: 'Weekly UI critiques and case breakdowns' },
  { id: '2', title: 'Product Sprint League', details: 'Team up and ship one product every 2 weeks' },
  { id: '3', title: 'Mentor Office Hours', details: 'Book direct sessions with product leaders' },
];

const DEEP_SEARCH = ['Healthcare', 'Engineering', 'CA', 'Others', 'Product', 'UI Research'];

export default function ExploreScreen() {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeInDown.delay(40).springify()} style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Search</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Deep search with structured sections and insights
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(80).springify()} style={styles.searchWrap}>
          <View
            style={[
              styles.searchBar,
              {
                backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                borderColor: colors.border,
              },
            ]}
          >
            <Search size={18} color={colors.textMuted} />
            <TextInput
              placeholder="Search modules, threads, mentors, jobs..."
              placeholderTextColor={colors.textMuted}
              style={[styles.searchInput, { color: colors.text }]}
            />
          </View>
        </Animated.View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Flame size={16} color={colors.accent} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Trending For You</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.trendingRow}>
            {TRENDING_FOR_YOU.map((item, index) => (
              <Animated.View key={item.id} entering={FadeInDown.delay(120 + index * 70).springify()}>
                <TouchableOpacity
                  style={styles.trendingCard}
                  activeOpacity={0.86}
                  onPress={() => Haptics.selectionAsync()}
                >
                  <Image source={{ uri: item.image }} style={styles.trendingImage} />
                  <View style={styles.trendingOverlay}>
                    <Text style={styles.trendingTitle}>{item.title}</Text>
                    <Text style={styles.trendingSub}>{item.subtitle}</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <School size={16} color={colors.accent} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Campus</Text>
          </View>
          <View style={styles.campusList}>
            {CAMPUS_BLOCKS.map((item, index) => (
              <Animated.View key={item.id} entering={FadeInDown.delay(220 + index * 60).springify()}>
                <TouchableOpacity
                  activeOpacity={0.84}
                  onPress={() => Haptics.selectionAsync()}
                  style={[
                    styles.campusCard,
                    { borderColor: colors.border, backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)' },
                  ]}
                >
                  <View style={[styles.campusIcon, { backgroundColor: colors.accentSoft }]}>
                    <GraduationCap size={15} color={colors.accent} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.campusTitle, { color: colors.text }]}>{item.title}</Text>
                    <Text style={[styles.campusDetails, { color: colors.textSecondary }]}>{item.details}</Text>
                  </View>
                  <ArrowUpRight size={15} color={colors.textMuted} />
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Sparkles size={16} color={colors.accent} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Ask Anything</Text>
          </View>
          <GlassCard style={styles.askCard}>
            <View style={styles.askRow}>
              <View style={[styles.askIcon, { backgroundColor: colors.accentSoft }]}>
                <PenSquare size={14} color={colors.accent} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.askTitle, { color: colors.text }]}>Write UI/UX Brief</Text>
                <Text style={[styles.askSub, { color: colors.textSecondary }]}>
                  Generate design prompts, user flows, and layout specs
                </Text>
              </View>
            </View>
            <View style={styles.askRow}>
              <View style={[styles.askIcon, { backgroundColor: colors.accentSoft }]}>
                <BookOpen size={14} color={colors.accent} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.askTitle, { color: colors.text }]}>Research Summary</Text>
                <Text style={[styles.askSub, { color: colors.textSecondary }]}>
                  Turn app references into structured UX insights
                </Text>
              </View>
            </View>
          </GlassCard>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Layers3 size={16} color={colors.accent} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Deep Search</Text>
          </View>
          <View style={styles.deepSearchRow}>
            {DEEP_SEARCH.map((item, idx) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.deepPill,
                  idx === 0
                    ? { backgroundColor: colors.accent }
                    : { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)' },
                ]}
              >
                <Text style={[styles.deepText, { color: idx === 0 ? '#fff' : colors.textSecondary }]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: 130 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingTop: 60 },
  header: { paddingHorizontal: 20, paddingTop: 20 },
  title: { fontSize: 32, fontWeight: '800', letterSpacing: -0.4 },
  subtitle: { marginTop: 4, fontSize: 13, fontWeight: '500' },
  searchWrap: { marginTop: 14, paddingHorizontal: 20 },
  searchBar: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
  },
  searchInput: { flex: 1, fontSize: 14 },
  section: { marginTop: 20, paddingHorizontal: 20 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sectionTitle: { fontSize: 18, fontWeight: '800' },
  trendingRow: { paddingTop: 10, gap: 10 },
  trendingCard: { width: 250, height: 150, borderRadius: 16, overflow: 'hidden' },
  trendingImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  trendingOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  trendingTitle: { color: '#fff', fontSize: 14, fontWeight: '700' },
  trendingSub: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginTop: 3 },
  campusList: { marginTop: 10, gap: 8 },
  campusCard: {
    borderWidth: 1,
    borderRadius: 15,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  campusIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  campusTitle: { fontSize: 14, fontWeight: '700' },
  campusDetails: { fontSize: 12, marginTop: 2, lineHeight: 17 },
  askCard: { marginTop: 10, padding: 0 },
  askRow: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  askIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  askTitle: { fontSize: 13, fontWeight: '700' },
  askSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  deepSearchRow: { marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  deepPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  deepText: { fontSize: 12, fontWeight: '700' },
});
