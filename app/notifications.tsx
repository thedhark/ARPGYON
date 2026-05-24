import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
} from 'react-native';
import {
  ArrowLeft,
  Bell,
  Activity,
  FileText,
  Clock,
  ShieldAlert,
  CheckCircle,
  X,
  Trash2,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';
import Animated, { FadeInDown, FadeInUp, Layout } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

interface HealthNotification {
  id: string;
  category: 'critical' | 'report' | 'consult' | 'system';
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFS: HealthNotification[] = [
  {
    id: '1',
    category: 'critical',
    title: 'Critical SpO2 Alert',
    body: 'Your wear-device logged SpO2 at 92% for 3 mins during deep sleep. Please test manually.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    category: 'report',
    title: 'Hematology Report Available',
    body: 'Complete Blood Count (CBC) results have been synchronized from SVIMS Diagnostic Labs.',
    time: '4 hours ago',
    read: false,
  },
  {
    id: '3',
    category: 'consult',
    title: 'Upcoming Consult Reminder',
    body: 'Telehealth session with Dr. Ramesh Verma starts in 2 hours. Join via slots tab.',
    time: '5 hours ago',
    read: true,
  },
  {
    id: '4',
    category: 'system',
    title: 'Emergency Card Scanner Active',
    body: 'UHCID permissions updated. Emergency paramedics can access blood group details.',
    time: 'Yesterday',
    read: true,
  },
];

export default function NotificationsScreen() {
  const { colors, isDark } = useTheme();
  const [notifs, setNotifs] = useState<HealthNotification[]>(INITIAL_NOTIFS);
  const [filter, setFilter] = useState<'all' | 'critical' | 'report' | 'system'>('all');

  const tap = (style: 'light' | 'medium' | 'heavy' = 'light') => {
    Haptics.impactAsync(style === 'light' ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleClearAll = () => {
    tap('heavy');
    setNotifs([]);
  };

  const handleDelete = (id: string) => {
    tap('light');
    if (Platform.OS === 'android') {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
    setNotifs(notifs.filter(n => n.id !== id));
  };

  const handleMarkRead = (id: string) => {
    tap('light');
    setNotifs(notifs.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const getNotifIcon = (category: string) => {
    switch (category) {
      case 'critical': return <ShieldAlert size={18} color="#e74c3c" />;
      case 'report': return <FileText size={18} color="#4dadf7" />;
      case 'consult': return <Activity size={18} color="#be4bdb" />;
      case 'system': return <CheckCircle size={18} color="#fab005" />;
      default: return <Bell size={18} color={colors.textSecondary} />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'critical': return '#e74c3c';
      case 'report': return '#4dadf7';
      case 'consult': return '#be4bdb';
      case 'system': return '#fab005';
      default: return '#888';
    }
  };

  const filteredNotifs = notifs.filter(n => {
    if (filter === 'all') return true;
    return n.category === filter;
  });

  const unreadCount = notifs.filter(n => !n.read).length;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#1e1c0e', '#0b0a06'] : ['#fffae6', '#ffffff']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => { tap(); router.back(); }}>
            <ArrowLeft size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Notifications</Text>
          {notifs.length > 0 ? (
            <TouchableOpacity style={[styles.clearBtn, { backgroundColor: colors.surface }]} onPress={handleClearAll}>
              <Trash2 size={16} color="#e74c3c" />
            </TouchableOpacity>
          ) : (
            <View style={{ width: 40 }} />
          )}
        </View>

        {/* Unread Alerts Subheading */}
        <View style={styles.headerMeta}>
          <Text style={[styles.metaText, { color: colors.textSecondary }]}>
            {unreadCount > 0 ? `You have ${unreadCount} unread medical alerts.` : 'All clinical updates up to date.'}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Filters */}
        <View style={styles.filterRow}>
          {(['all', 'critical', 'report', 'system'] as const).map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.filterPill,
                { backgroundColor: colors.surface },
                filter === type && [styles.activeFilterPill, { backgroundColor: colors.accent }],
              ]}
              onPress={() => { tap(); setFilter(type); }}
            >
              <Text style={[styles.filterText, filter === type ? styles.activeFilterText : { color: colors.textSecondary }]}>
                {type === 'all' ? 'All' : type === 'critical' ? 'Alarms' : type === 'report' ? 'Labs' : 'System'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Notifications Timeline */}
        {filteredNotifs.length === 0 ? (
          <View style={styles.emptyState}>
            <Bell size={48} color={colors.textMuted} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No new notifications in this category.</Text>
          </View>
        ) : (
          <View style={styles.listContainer}>
            {filteredNotifs.map((notif, idx) => {
              const accentColor = getCategoryColor(notif.category);
              return (
                <Animated.View
                  key={notif.id}
                  entering={FadeInDown.delay(idx * 50).springify()}
                  exiting={FadeInUp}
                  layout={Layout.springify()}
                  style={[
                    styles.notifCard,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    !notif.read && [styles.unreadCard, { borderColor: accentColor + '60' }],
                  ]}
                >
                  <TouchableOpacity 
                    activeOpacity={0.9} 
                    style={styles.cardMain}
                    onPress={() => handleMarkRead(notif.id)}
                  >
                    {/* Category Icon indicator */}
                    <View style={[styles.iconWrap, { backgroundColor: accentColor + '15' }]}>
                      {getNotifIcon(notif.category)}
                    </View>

                    <View style={styles.metaCol}>
                      <View style={styles.titleRow}>
                        <Text style={[styles.notifTitle, { color: colors.text }, !notif.read && styles.boldTitle]}>
                          {notif.title}
                        </Text>
                        <Text style={[styles.notifTime, { color: colors.textMuted }]}>{notif.time}</Text>
                      </View>
                      <Text style={[styles.notifBody, { color: colors.textSecondary }]}>{notif.body}</Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(notif.id)}>
                    <X size={16} color={colors.textMuted} />
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>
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
    paddingBottom: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  clearBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerMeta: {
    marginTop: 12,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 60,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  activeFilterPill: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  filterText: {
    fontSize: 11,
    fontWeight: '700',
  },
  activeFilterText: {
    color: '#fff',
    fontWeight: '800',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 12,
  },
  emptyText: {
    fontSize: 13,
    fontWeight: '600',
  },
  listContainer: {
    gap: 14,
  },
  notifCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.01,
    shadowRadius: 6,
    elevation: 1,
  },
  unreadCard: {
    borderWidth: 1.5,
  },
  cardMain: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  metaCol: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  notifTitle: {
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
    paddingRight: 8,
  },
  boldTitle: {
    fontWeight: '900',
  },
  notifTime: {
    fontSize: 10,
    fontWeight: '600',
  },
  notifBody: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '500',
  },
  deleteBtn: {
    padding: 6,
    alignSelf: 'flex-start',
  },
});
