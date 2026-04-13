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
  Building2,
  Calculator,
  Landmark,
  TrendingUp,
  ArrowUpRight,
  Wallet,
  BriefcaseBusiness,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import GlassCard from '@/components/GlassCard';

const BUSINESS_FILTERS = ['Business', 'Accountant', 'Tax', 'Operations', 'Funding'];

const CONSULTANTS = [
  {
    id: '1',
    name: 'Isha Bansal',
    role: 'Business Strategy Mentor',
    detail: 'Go-to-market and growth loops',
  },
  {
    id: '2',
    name: 'Rahul Jain',
    role: 'Chartered Accountant',
    detail: 'Compliance, GST, and internal controls',
  },
  {
    id: '3',
    name: 'Karthik Rao',
    role: 'Finance Ops Specialist',
    detail: 'Unit economics and margin planning',
  },
];

const BUSINESS_FEED = [
  { id: '1', title: 'Play Store UX: Conversion levers from top commerce apps' },
  { id: '2', title: 'Accountant workflow: monthly close checklist for founders' },
  { id: '3', title: 'Business dashboard: what to track in weekly review' },
];

export default function BusinessScreen() {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeInDown.delay(40).springify()} style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Business</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Business and Accountant consult workflows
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
              placeholder="Search business, accountant, compliance..."
              placeholderTextColor={colors.textMuted}
              style={[styles.searchInput, { color: colors.text }]}
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(110).springify()}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
            {BUSINESS_FILTERS.map((item, idx) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.filterPill,
                  idx === 0
                    ? { backgroundColor: colors.accent }
                    : { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)' },
                ]}
              >
                <Text style={[styles.filterText, { color: idx === 0 ? '#fff' : colors.textSecondary }]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <BriefcaseBusiness size={16} color={colors.accent} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Top Consultants</Text>
          </View>
          <View style={styles.consultList}>
            {CONSULTANTS.map((item, index) => (
              <Animated.View key={item.id} entering={FadeInDown.delay(150 + index * 60).springify()}>
                <TouchableOpacity
                  style={[
                    styles.consultCard,
                    { borderColor: colors.border, backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)' },
                  ]}
                  activeOpacity={0.84}
                  onPress={() => Haptics.selectionAsync()}
                >
                  <View style={[styles.consultIcon, { backgroundColor: colors.accentSoft }]}>
                    {index === 0 && <Building2 size={14} color={colors.accent} />}
                    {index === 1 && <Calculator size={14} color={colors.accent} />}
                    {index === 2 && <Wallet size={14} color={colors.accent} />}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.consultName, { color: colors.text }]}>{item.name}</Text>
                    <Text style={[styles.consultRole, { color: colors.textSecondary }]}>{item.role}</Text>
                    <Text style={[styles.consultDetail, { color: colors.textMuted }]}>{item.detail}</Text>
                  </View>
                  <ArrowUpRight size={15} color={colors.textMuted} />
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <TrendingUp size={16} color={colors.accent} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Business Feed</Text>
          </View>
          <GlassCard style={{ marginTop: 10, padding: 0 }}>
            {BUSINESS_FEED.map((item, idx) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.82}
                style={[
                  styles.feedRow,
                  idx < BUSINESS_FEED.length - 1
                    ? { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border }
                    : null,
                ]}
                onPress={() => Haptics.selectionAsync()}
              >
                <View style={[styles.feedDot, { backgroundColor: colors.accent }]} />
                <Text style={[styles.feedText, { color: colors.textSecondary }]}>{item.title}</Text>
                <Landmark size={14} color={colors.textMuted} />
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
  subtitle: { fontSize: 13, fontWeight: '500', marginTop: 4 },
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
  filterRow: { paddingHorizontal: 20, paddingTop: 12, gap: 8 },
  filterPill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999 },
  filterText: { fontSize: 12, fontWeight: '700' },
  section: { marginTop: 20, paddingHorizontal: 20 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sectionTitle: { fontSize: 18, fontWeight: '800' },
  consultList: { marginTop: 10, gap: 8 },
  consultCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  consultIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  consultName: { fontSize: 14, fontWeight: '700' },
  consultRole: { fontSize: 12, marginTop: 2 },
  consultDetail: { fontSize: 11, marginTop: 3 },
  feedRow: {
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  feedDot: { width: 6, height: 6, borderRadius: 3 },
  feedText: { flex: 1, fontSize: 13, lineHeight: 18 },
});
