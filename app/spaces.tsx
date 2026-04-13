import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Settings, ArrowRight, User, Clock3, Lock, Plus, Rows3 } from 'lucide-react-native';

const COLORS = {
  bg: '#f3f4f2',
  card: '#ececeb',
  text: '#133845',
  muted: '#6f7371',
  border: '#d9dbd8',
  accent: '#1e8f9d',
  activeTab: '#c6dde0',
};

export default function SpacesScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.circleBtn}
            activeOpacity={0.85}
            onPress={() => router.push('/(tabs)/profile')}
          >
            <Settings size={24} color={COLORS.text} />
          </TouchableOpacity>

          <Text style={styles.username}>anarkkanda86655</Text>

          <TouchableOpacity style={styles.circleBtn} activeOpacity={0.85}>
            <ArrowRight size={24} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.spaceCard}
          activeOpacity={0.86}
          onPress={() => router.push('/(tabs)/messages')}
        >
          <View style={styles.cardTopIcon}>
            <User size={20} color={COLORS.muted} />
          </View>

          <Text style={styles.cardTitle}>New Space</Text>

          <View style={styles.cardMetaRow}>
            <Clock3 size={23} color={COLORS.muted} />
            <Text style={styles.cardMetaText}>35w</Text>
            <Text style={styles.metaDot}>•</Text>
            <Lock size={23} color={COLORS.muted} />
            <Text style={styles.cardMetaText}>Private</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.fab} activeOpacity={0.9}>
          <Plus size={42} color="#f3f4f2" strokeWidth={1.8} />
        </TouchableOpacity>

        <View style={styles.bottomWrap}>
          <View style={styles.segmented}>
            <TouchableOpacity style={styles.tabBtn} activeOpacity={0.9}>
              <Rows3 size={30} color={COLORS.muted} />
              <Text style={styles.tabLabelInactive}>Threads</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.tabBtn, styles.tabBtnActive]} activeOpacity={0.9}>
              <Rows3 size={30} color={COLORS.accent} />
              <Text style={styles.tabLabelActive}>Spaces</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 28,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleBtn: {
    width: 66,
    height: 66,
    borderRadius: 33,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#eaebe9',
  },
  username: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.text,
    fontSize: 52 / 2,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  spaceCard: {
    marginTop: 54,
    width: '100%',
    maxWidth: 555 / 2,
    height: 455 / 2,
    borderRadius: 22,
    backgroundColor: COLORS.card,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  cardTopIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#e0e1df',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 8,
  },
  cardTitle: {
    marginTop: 58,
    color: COLORS.text,
    fontSize: 54 / 2,
    fontWeight: '500',
  },
  cardMetaRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardMetaText: {
    color: COLORS.muted,
    fontSize: 24 / 2,
    fontWeight: '500',
  },
  metaDot: {
    color: COLORS.muted,
    fontSize: 28 / 2,
    marginHorizontal: 4,
  },
  fab: {
    position: 'absolute',
    right: 30,
    bottom: 134,
    width: 128 / 2,
    height: 128 / 2,
    borderRadius: 64 / 2,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  bottomWrap: {
    marginTop: 'auto',
    paddingBottom: 4,
  },
  segmented: {
    height: 102 / 2,
    borderRadius: 51 / 2,
    borderWidth: 1,
    borderColor: '#c7cac7',
    backgroundColor: '#f3f4f2',
    padding: 4,
    flexDirection: 'row',
  },
  tabBtn: {
    flex: 1,
    borderRadius: 47 / 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    flexDirection: 'row',
  },
  tabBtnActive: {
    backgroundColor: COLORS.activeTab,
    borderWidth: 1,
    borderColor: '#87bec6',
  },
  tabLabelInactive: {
    color: COLORS.muted,
    fontSize: 21 / 2,
    fontWeight: '500',
  },
  tabLabelActive: {
    color: COLORS.accent,
    fontSize: 21 / 2,
    fontWeight: '500',
  },
});
