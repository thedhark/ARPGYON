import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  BriefcaseBusiness,
  MapPin,
  Clock3,
  ChevronRight,
  HeartPulse,
  Wrench,
  Calculator,
  Grid2x2,
  Siren,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import GlassCard from '@/components/GlassCard';

const HIRING_CATEGORIES = [
  { id: '1', label: 'Healthcare', icon: HeartPulse },
  { id: '2', label: 'Engineering', icon: Wrench },
  { id: '3', label: 'CA', icon: Calculator },
  { id: '4', label: 'Others', icon: Grid2x2 },
];

const URGENT_HIRING = [
  {
    id: '1',
    role: 'Healthcare Operations Analyst',
    company: 'PulseCare',
    location: 'Mumbai',
    type: 'Full-time',
    urgency: 'Urgent',
  },
  {
    id: '2',
    role: 'React Native Engineer',
    company: 'QuickCart',
    location: 'Remote',
    type: 'Full-time',
    urgency: 'Urgent',
  },
  {
    id: '3',
    role: 'CA - Internal Controls',
    company: 'FinAxis',
    location: 'Bengaluru',
    type: 'Contract',
    urgency: 'Urgent',
  },
  {
    id: '4',
    role: 'Growth Manager',
    company: 'MediDash',
    location: 'Hyderabad',
    type: 'Full-time',
    urgency: 'Priority',
  },
];

function JobRow({ item, index }: { item: (typeof URGENT_HIRING)[0]; index: number }) {
  const { colors } = useTheme();

  return (
    <Animated.View entering={FadeInDown.delay(170 + index * 70).springify()}>
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => Haptics.selectionAsync()}
        style={[styles.jobRow, { borderColor: colors.border }]}
      >
        <View style={styles.jobTop}>
          <View style={[styles.roleIcon, { backgroundColor: colors.accentSoft }]}>
            <BriefcaseBusiness size={16} color={colors.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.role, { color: colors.text }]}>{item.role}</Text>
            <Text style={[styles.company, { color: colors.textSecondary }]}>{item.company}</Text>
          </View>
          <View
            style={[
              styles.urgencyBadge,
              { backgroundColor: item.urgency === 'Urgent' ? 'rgba(255,107,107,0.2)' : 'rgba(255,192,72,0.2)' },
            ]}
          >
            <Siren size={11} color={item.urgency === 'Urgent' ? '#ff6b6b' : '#ffc048'} />
            <Text style={[styles.urgencyText, { color: item.urgency === 'Urgent' ? '#ff6b6b' : '#ffc048' }]}>
              {item.urgency}
            </Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <MapPin size={12} color={colors.textMuted} />
            <Text style={[styles.metaText, { color: colors.textMuted }]}>{item.location}</Text>
          </View>
          <View style={styles.metaItem}>
            <Clock3 size={12} color={colors.textMuted} />
            <Text style={[styles.metaText, { color: colors.textMuted }]}>{item.type}</Text>
          </View>
          <ChevronRight size={14} color={colors.textMuted} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function JobsProfileScreen() {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeInDown.delay(50).springify()} style={styles.header}>
          <Text style={[styles.pageTitle, { color: colors.text }]}>Jobs Profiles</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Act according to urgent hiring across sectors
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100).springify()}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
            {HIRING_CATEGORIES.map((item, index) => {
              const Icon = item.icon;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.categoryPill,
                    index === 0
                      ? { backgroundColor: colors.accent }
                      : { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)' },
                  ]}
                >
                  <Icon size={13} color={index === 0 ? '#fff' : colors.textSecondary} />
                  <Text style={[styles.categoryText, { color: index === 0 ? '#fff' : colors.textSecondary }]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </Animated.View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Urgent Hiring</Text>
          <View style={styles.jobsList}>
            {URGENT_HIRING.map((item, index) => (
              <JobRow key={item.id} item={item} index={index} />
            ))}
          </View>
        </View>

        <Animated.View entering={FadeInDown.delay(450).springify()} style={styles.section}>
          <GlassCard>
            <Text style={[styles.savedTitle, { color: colors.text }]}>Profile Match Summary</Text>
            <Text style={[styles.savedText, { color: colors.textSecondary }]}>
              7 jobs strongly match your profile, with 3 requiring immediate action in Healthcare and Engineering.
            </Text>
          </GlassCard>
        </Animated.View>

        <View style={{ height: 130 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingTop: 60 },
  header: { paddingHorizontal: 20, paddingTop: 20 },
  pageTitle: { fontSize: 32, fontWeight: '800', letterSpacing: -0.5 },
  subtitle: { fontSize: 13, marginTop: 6, lineHeight: 18, fontWeight: '500' },
  categoryRow: { paddingHorizontal: 20, paddingTop: 14, gap: 8 },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryText: { fontSize: 12, fontWeight: '700' },
  section: { marginTop: 20, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '800' },
  jobsList: { marginTop: 10, gap: 10 },
  jobRow: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
  },
  jobTop: { flexDirection: 'row', alignItems: 'center' },
  roleIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  role: { fontSize: 14, fontWeight: '700' },
  company: { fontSize: 12, marginTop: 2 },
  urgencyBadge: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  urgencyText: { fontSize: 10, fontWeight: '800' },
  metaRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11, fontWeight: '600' },
  savedTitle: { fontSize: 16, fontWeight: '800' },
  savedText: { fontSize: 13, marginTop: 6, lineHeight: 18 },
});
