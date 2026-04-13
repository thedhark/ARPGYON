import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  Settings,
  ShieldCheck,
} from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';

const PROFILE = {
  name: 'DharK',
  handle: '@dhark',
  role: 'Product Builder',
  location: 'Bengaluru, India',
  email: 'dhark@example.com',
  phone: '+91 98765 43210',
  avatar: 'https://i.pravatar.cc/220?u=dhark-profile',
};

export default function ProfileScreen() {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[
              styles.backBtn,
              {
                borderColor: colors.border,
                backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
              },
            ]}
          >
            <ArrowLeft size={18} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.topTitle, { color: colors.text }]}>Profile</Text>
          <View style={styles.backBtn} />
        </View>

        <View style={styles.hero}>
          <Image source={{ uri: PROFILE.avatar }} style={styles.avatar} />
          <Text style={[styles.name, { color: colors.text }]}>{PROFILE.name}</Text>
          <Text style={[styles.handle, { color: colors.textSecondary }]}>{PROFILE.handle}</Text>
          <View style={[styles.rolePill, { backgroundColor: colors.accentSoft }]}>
            <BriefcaseBusiness size={13} color={colors.accent} />
            <Text style={[styles.roleText, { color: colors.accent }]}>{PROFILE.role}</Text>
          </View>
        </View>

        <View style={styles.list}>
          <InfoRow icon={<MapPin size={16} color={colors.textMuted} />} label="Location" value={PROFILE.location} />
          <InfoRow icon={<Mail size={16} color={colors.textMuted} />} label="Email" value={PROFILE.email} />
          <InfoRow icon={<Phone size={16} color={colors.textMuted} />} label="Phone" value={PROFILE.phone} />
          <InfoRow icon={<ShieldCheck size={16} color={colors.textMuted} />} label="Status" value="Verified account" />
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          style={[
            styles.settingsBtn,
            {
              borderColor: colors.border,
              backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
            },
          ]}
        >
          <Settings size={16} color={colors.text} />
          <Text style={[styles.settingsText, { color: colors.text }]}>Profile Settings</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  const { colors, isDark } = useTheme();
  return (
    <View
      style={[
        styles.infoRow,
        {
          borderColor: colors.border,
          backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
        },
      ]}
    >
      <View style={styles.infoIcon}>{icon}</View>
      <View style={styles.infoTextWrap}>
        <Text style={[styles.infoLabel, { color: colors.textMuted }]}>{label}</Text>
        <Text style={[styles.infoValue, { color: colors.text }]}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 56 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: { fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
  hero: { alignItems: 'center', marginTop: 22 },
  avatar: { width: 88, height: 88, borderRadius: 44 },
  name: { marginTop: 12, fontSize: 24, fontWeight: '800' },
  handle: { marginTop: 4, fontSize: 13, fontWeight: '500' },
  rolePill: {
    marginTop: 12,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  roleText: { fontSize: 12, fontWeight: '700' },
  list: { marginTop: 24, gap: 10 },
  infoRow: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  infoIcon: { width: 22, alignItems: 'center' },
  infoTextWrap: { flex: 1 },
  infoLabel: { fontSize: 11, fontWeight: '600' },
  infoValue: { marginTop: 2, fontSize: 14, fontWeight: '600' },
  settingsBtn: {
    marginTop: 20,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  settingsText: { fontSize: 14, fontWeight: '700' },
});

