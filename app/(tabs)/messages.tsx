import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { MessageCircle, ChevronRight } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';

const CONVERSATIONS = [
  { id: '1', name: 'Aarav UX', preview: 'Can we review the onboarding flow?', time: '2m' },
  { id: '2', name: 'Neha Product', preview: 'Shared new wireframes for feedback.', time: '16m' },
  { id: '3', name: 'ClinicFlow Team', preview: 'Interview round scheduled for Monday.', time: '1h' },
];

export default function MessagesScreen() {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.title, { color: colors.text }]}>Messages</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Your recent conversations</Text>

        <View style={styles.list}>
          {CONVERSATIONS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.card,
                {
                  borderColor: colors.border,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                },
              ]}
              activeOpacity={0.85}
            >
              <View style={[styles.iconWrap, { backgroundColor: colors.accentSoft }]}>
                <MessageCircle size={16} color={colors.accent} />
              </View>
              <View style={styles.content}>
                <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
                <Text style={[styles.preview, { color: colors.textSecondary }]} numberOfLines={1}>
                  {item.preview}
                </Text>
              </View>
              <View style={styles.right}>
                <Text style={[styles.time, { color: colors.textMuted }]}>{item.time}</Text>
                <ChevronRight size={14} color={colors.textMuted} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingTop: 84, paddingHorizontal: 20 },
  title: { fontSize: 30, fontWeight: '800', letterSpacing: -0.4 },
  subtitle: { marginTop: 4, fontSize: 14, fontWeight: '500' },
  list: { marginTop: 18, gap: 10 },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1 },
  name: { fontSize: 14, fontWeight: '700' },
  preview: { marginTop: 2, fontSize: 12 },
  right: { alignItems: 'flex-end', gap: 4 },
  time: { fontSize: 11, fontWeight: '600' },
});

