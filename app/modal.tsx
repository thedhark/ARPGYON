import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { X } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';

export default function ModalScreen() {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Modal</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <X size={22} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Text style={[styles.body, { color: colors.textSecondary }]}>
          This is a modal screen. Build your detail views here.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: { fontSize: 22, fontWeight: '700' },
  closeBtn: { padding: 8 },
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 12 },
  body: { fontSize: 15, lineHeight: 22 },
});
