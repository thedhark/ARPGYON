import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Share,
} from 'react-native';
import {
  ArrowLeft,
  Search,
  FileText,
  Download,
  Share2,
  Calendar,
  Activity,
  AlertTriangle,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

const LAB_RECORDS = [
  {
    id: '1',
    title: 'Complete Blood Count (CBC)',
    lab: 'SVIMS Diagnostic Labs',
    date: '18 May 2026',
    status: 'normal',
    results: [
      { name: 'Hemoglobin', value: '14.2 g/dL', range: '13.8 - 17.2 g/dL', status: 'normal' },
      { name: 'White Blood Cells', value: '6.8 x10^3/µL', range: '4.5 - 11.0 x10^3/µL', status: 'normal' },
      { name: 'Platelets', value: '254 x10^3/µL', range: '150 - 450 x10^3/µL', status: 'normal' },
    ],
  },
  {
    id: '2',
    title: 'Lipid Profile',
    lab: 'Apollo Diagnostic Center',
    date: '10 May 2026',
    status: 'elevated',
    results: [
      { name: 'Total Cholesterol', value: '224 mg/dL', range: '< 200 mg/dL', status: 'elevated' },
      { name: 'HDL (Good) Cholesterol', value: '42 mg/dL', range: '> 40 mg/dL', status: 'normal' },
      { name: 'LDL (Bad) Cholesterol', value: '145 mg/dL', range: '< 100 mg/dL', status: 'elevated' },
      { name: 'Triglycerides', value: '185 mg/dL', range: '< 150 mg/dL', status: 'elevated' },
    ],
  },
  {
    id: '3',
    title: 'HbA1c & Blood Glucose',
    lab: 'SVIMS Diagnostic Labs',
    date: '28 Apr 2026',
    status: 'critical',
    results: [
      { name: 'HbA1c (Glycated Hb)', value: '7.2 %', range: '4.0 - 5.6 %', status: 'critical' },
      { name: 'Fast Blood Sugar', value: '126 mg/dL', range: '70 - 99 mg/dL', status: 'critical' },
    ],
  },
];

export default function ClinicalRecordsScreen() {
  const { colors, isDark } = useTheme();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'normal' | 'elevated' | 'critical'>('all');

  const tap = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleShare = async (title: string, date: string) => {
    tap();
    try {
      await Share.share({
        message: `Sharing Clinical Record: ${title} dated ${date} from Aarogya Smart Portal.`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const filteredRecords = LAB_RECORDS.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(search.toLowerCase()) || record.lab.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' ? true : record.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#0e1b2b', '#060a16'] : ['#f0f7ff', '#ffffff']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => { tap(); router.back(); }}>
            <ArrowLeft size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Clinical Lab Records</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Stats strip */}
        <View style={styles.statsStrip}>
          <View style={[styles.statBox, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statValue, { color: '#2ecc71' }]}>12</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Tests Done</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statValue, { color: '#f39c12' }]}>3</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Elevated</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statValue, { color: '#e74c3c' }]}>1</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Critical</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Search */}
        <View style={[styles.searchWrapper, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Search size={18} color={colors.textMuted} />
          <TextInput
            placeholder="Search laboratory, test name..."
            placeholderTextColor={colors.textMuted}
            style={[styles.searchInput, { color: colors.text }]}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Filter Pills */}
        <View style={styles.filterRow}>
          {(['all', 'normal', 'elevated', 'critical'] as const).map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.filterPill,
                { backgroundColor: colors.surface },
                filter === type && {
                  backgroundColor:
                    type === 'all'
                      ? colors.accent
                      : type === 'normal'
                      ? 'rgba(46, 204, 113, 0.15)'
                      : type === 'elevated'
                      ? 'rgba(243, 156, 18, 0.15)'
                      : 'rgba(231, 76, 60, 0.15)',
                  borderWidth: 1,
                  borderColor:
                    type === 'all'
                      ? colors.accent
                      : type === 'normal'
                      ? '#2ecc71'
                      : type === 'elevated'
                      ? '#f39c12'
                      : '#e74c3c',
                },
              ]}
              onPress={() => { tap(); setFilter(type); }}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: colors.textSecondary },
                  filter === type && {
                    color:
                      type === 'all'
                        ? '#fff'
                        : type === 'normal'
                        ? '#27ae60'
                        : type === 'elevated'
                        ? '#d35400'
                        : '#c0392b',
                    fontWeight: '800',
                  },
                ]}
              >
                {type.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Records List */}
        {filteredRecords.length === 0 ? (
          <View style={styles.emptyContainer}>
            <SlidersHorizontal size={48} color={colors.textMuted} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No matching medical reports found.</Text>
          </View>
        ) : (
          filteredRecords.map((record) => (
            <View key={record.id} style={[styles.recordCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {/* Card Header */}
              <View style={styles.cardHeader}>
                <View style={styles.cardMeta}>
                  <Text style={[styles.cardTitle, { color: colors.text }]}>{record.title}</Text>
                  <Text style={[styles.cardLab, { color: colors.textMuted }]}>{record.lab}</Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor:
                        record.status === 'normal'
                          ? 'rgba(46, 204, 113, 0.12)'
                          : record.status === 'elevated'
                          ? 'rgba(243, 156, 18, 0.12)'
                          : 'rgba(231, 76, 60, 0.12)',
                    },
                  ]}
                >
                  {record.status === 'normal' ? (
                    <CheckCircle2 size={12} color="#2ecc71" />
                  ) : record.status === 'elevated' ? (
                    <AlertTriangle size={12} color="#f39c12" />
                  ) : (
                    <AlertTriangle size={12} color="#e74c3c" />
                  )}
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color:
                          record.status === 'normal'
                            ? '#2ecc71'
                            : record.status === 'elevated'
                            ? '#f39c12'
                            : '#e74c3c',
                      },
                    ]}
                  >
                    {record.status.toUpperCase()}
                  </Text>
                </View>
              </View>

              {/* Lab Values Table */}
              <View style={[styles.valuesTable, { backgroundColor: colors.background }]}>
                <View style={styles.tableHeader}>
                  <Text style={[styles.colHeader, { color: colors.textMuted }]}>TEST PARAMETER</Text>
                  <Text style={[styles.colHeader, { color: colors.textMuted }]}>VALUE</Text>
                  <Text style={[styles.colHeader, { color: colors.textMuted, textAlign: 'right' }]}>NORMAL RANGE</Text>
                </View>
                {record.results.map((res, i) => (
                  <View key={i} style={styles.tableRow}>
                    <Text style={[styles.paramName, { color: colors.text }]}>{res.name}</Text>
                    <Text
                      style={[
                        styles.paramVal,
                        {
                          color:
                            res.status === 'normal'
                              ? colors.text
                              : res.status === 'elevated'
                              ? '#f39c12'
                              : '#e74c3c',
                          fontWeight: res.status !== 'normal' ? '700' : '500',
                        },
                      ]}
                    >
                      {res.value}
                    </Text>
                    <Text style={[styles.paramRange, { color: colors.textMuted }]}>{res.range}</Text>
                  </View>
                ))}
              </View>

              {/* Actions Footer */}
              <View style={styles.cardFooter}>
                <View style={styles.footerDate}>
                  <Calendar size={14} color={colors.textMuted} />
                  <Text style={[styles.dateText, { color: colors.textMuted }]}>{record.date}</Text>
                </View>
                <View style={styles.actionButtons}>
                  <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.background }]} onPress={tap}>
                    <Download size={14} color={colors.textSecondary} />
                    <Text style={[styles.actionBtnText, { color: colors.textSecondary }]}>PDF</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.actionBtn, { backgroundColor: colors.background }]} 
                    onPress={() => handleShare(record.title, record.date)}
                  >
                    <Share2 size={14} color={colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: 50,
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 4,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  statsStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  statBox: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 60,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 13,
    fontWeight: '600',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  filterPill: {
    flex: 1,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 13,
    fontWeight: '600',
  },
  recordCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cardMeta: {
    flex: 1,
    paddingRight: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '900',
  },
  cardLab: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  valuesTable: {
    borderRadius: 16,
    padding: 14,
    gap: 10,
    marginBottom: 16,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
    paddingBottom: 6,
  },
  colHeader: {
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.0,
    flex: 1,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paramName: {
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  paramVal: {
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  paramRange: {
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'right',
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateText: {
    fontSize: 11,
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
