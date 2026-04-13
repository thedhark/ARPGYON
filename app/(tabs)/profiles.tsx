import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Search,
  BriefcaseBusiness,
  HeartPulse,
  Wrench,
  Calculator,
  Grid2x2,
  Siren,
  MapPin,
  Clock3,
  ArrowUpRight,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import GlassCard from '@/components/GlassCard';

const CATEGORIES = ['Healthcare', 'Engineering', 'CA', 'Others'];

const URGENT_JOBS = [
  {
    id: '1',
    role: 'Healthcare Product Analyst',
    company: 'MedFlow',
    location: 'Bengaluru',
    type: 'Full-time',
  },
  {
    id: '2',
    role: 'Senior React Native Engineer',
    company: 'QuickBasket',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    id: '3',
    role: 'Chartered Accountant',
    company: 'LedgerCore',
    location: 'Mumbai',
    type: 'Contract',
  },
];

const JOB_PROFILES = [
  {
    id: '1',
    title: 'Healthcare Ops Specialist',
    score: '92% match',
  },
  {
    id: '2',
    title: 'Business Process Designer',
    score: '88% match',
  },
  {
    id: '3',
    title: 'Tax and Compliance Associate',
    score: '85% match',
  },
];

export default function JobsScreen() {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeInDown.delay(40).springify()} style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Jobs</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Deep search with sections and sub sections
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
            <Search size={17} color={colors.textMuted} />
            <TextInput
              placeholder="Search jobs, profiles, hiring priority..."
              placeholderTextColor={colors.textMuted}
              style={[styles.searchInput, { color: colors.text }]}
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(110).springify()}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
            {CATEGORIES.map((item, idx) => (
              (() => {
                const isActive = idx === 0;
                const iconColor = isActive ? '#fff' : colors.textSecondary;
                return (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryPill,
                  isActive
                    ? { backgroundColor: colors.accent }
                    : { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)' },
                ]}
              >
                {idx === 0 && <HeartPulse size={12} color={iconColor} />}
                {idx === 1 && <Wrench size={12} color={iconColor} />}
                {idx === 2 && <Calculator size={12} color={iconColor} />}
                {idx === 3 && <Grid2x2 size={12} color={iconColor} />}
                <Text style={[styles.categoryText, { color: iconColor }]}>{item}</Text>
              </TouchableOpacity>
                );
              })()
            ))}
          </ScrollView>
        </Animated.View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Siren size={16} color={colors.accent} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Urgent Hiring</Text>
          </View>
          <View style={styles.jobList}>
            {URGENT_JOBS.map((item, index) => (
              <Animated.View key={item.id} entering={FadeInDown.delay(150 + index * 60).springify()}>
                <TouchableOpacity
                  activeOpacity={0.84}
                  onPress={() => Haptics.selectionAsync()}
                  style={[
                    styles.jobCard,
                    { borderColor: colors.border, backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)' },
                  ]}
                >
                  <View style={[styles.jobIcon, { backgroundColor: colors.accentSoft }]}>
                    <BriefcaseBusiness size={14} color={colors.accent} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.jobTitle, { color: colors.text }]}>{item.role}</Text>
                    <Text style={[styles.jobCompany, { color: colors.textSecondary }]}>{item.company}</Text>
                    <View style={styles.metaRow}>
                      <View style={styles.metaItem}>
                        <MapPin size={11} color={colors.textMuted} />
                        <Text style={[styles.metaText, { color: colors.textMuted }]}>{item.location}</Text>
                      </View>
                      <View style={styles.metaItem}>
                        <Clock3 size={11} color={colors.textMuted} />
                        <Text style={[styles.metaText, { color: colors.textMuted }]}>{item.type}</Text>
                      </View>
                    </View>
                  </View>
                  <ArrowUpRight size={15} color={colors.textMuted} />
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <BriefcaseBusiness size={16} color={colors.accent} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Jobs Profiles</Text>
          </View>
          <GlassCard style={{ marginTop: 10, padding: 0 }}>
            {JOB_PROFILES.map((item, idx) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.82}
                onPress={() => {
                  Haptics.selectionAsync();
                  router.push('/spaces');
                }}
                style={[
                  styles.profileRow,
                  idx < JOB_PROFILES.length - 1
                    ? { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border }
                    : null,
                ]}
              >
                <Text style={[styles.profileTitle, { color: colors.text }]}>{item.title}</Text>
                <View style={[styles.matchPill, { backgroundColor: colors.accentSoft }]}>
                  <Text style={[styles.matchText, { color: colors.accent }]}>{item.score}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </GlassCard>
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
  title: { fontSize: 32, fontWeight: '800', letterSpacing: -0.5 },
  subtitle: { fontSize: 13, marginTop: 4, fontWeight: '500' },
  searchWrap: { marginTop: 14, paddingHorizontal: 20 },
  searchBar: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14 },
  categoryRow: { paddingHorizontal: 20, paddingTop: 12, gap: 8 },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryText: { fontSize: 12, fontWeight: '700' },
  section: { marginTop: 20, paddingHorizontal: 20 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sectionTitle: { fontSize: 18, fontWeight: '800' },
  jobList: { marginTop: 10, gap: 8 },
  jobCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  jobIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  jobTitle: { fontSize: 14, fontWeight: '700' },
  jobCompany: { fontSize: 12, marginTop: 2 },
  metaRow: { marginTop: 6, flexDirection: 'row', alignItems: 'center', gap: 10 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11, fontWeight: '600' },
  profileRow: {
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  profileTitle: { fontSize: 13, fontWeight: '600', flex: 1 },
  matchPill: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 },
  matchText: { fontSize: 11, fontWeight: '700' },
});
