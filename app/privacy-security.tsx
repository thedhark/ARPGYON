import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import {
  ArrowLeft,
  ShieldCheck,
  Fingerprint,
  Users,
  Eye,
  Key,
  Download,
  AlertOctagon,
  ChevronRight,
  Database,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

export default function PrivacySecurityScreen() {
  const { colors, isDark } = useTheme();
  
  // Toggles state
  const [biometrics, setBiometrics] = useState(true);
  const [emergencyAccess, setEmergencyAccess] = useState(true);
  const [syncCloud, setSyncCloud] = useState(true);
  const [anonymousTriage, setAnonymousTriage] = useState(false);

  const tap = (style: 'light' | 'medium' | 'heavy' = 'light') => {
    Haptics.impactAsync(style === 'light' ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleToggle = (type: string, val: boolean, setter: (v: boolean) => void) => {
    tap('light');
    setter(val);
  };

  const handleExport = () => {
    tap('medium');
    Alert.alert(
      "Secure Dossier Export",
      "This will compile your entire medical profile into an encrypted ZIP file. Proceed?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Generate Dossier", onPress: () => {
            tap('heavy');
            Alert.alert("Dossier Prepared", "Secure file compiled! You can download it locally or share via encrypted portals.");
          }
        }
      ]
    );
  };

  const handleRevoke = () => {
    tap('heavy');
    Alert.alert(
      "Revoke Doctor Permissions",
      "Are you sure you want to immediately revoke access permissions for all doctors outside SVIMS?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Revoke Access", style: "destructive", onPress: () => {
            tap('heavy');
            Alert.alert("Access Revoked", "Specialist access clearance levels have been reset to secure default.");
          }
        }
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#180e22', '#06030a'] : ['#f7f0ff', '#ffffff']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => { tap(); router.back(); }}>
            <ArrowLeft size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Privacy & Security</Text>
          <View style={{ width: 40 }} />
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Security Shield Banner */}
        <View style={[styles.shieldBanner, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.shieldIconWrap}>
            <ShieldCheck size={28} color="#9c27b0" />
          </View>
          <View style={styles.shieldMeta}>
            <Text style={[styles.shieldTitle, { color: colors.text }]}>Health Lock Enforced</Text>
            <Text style={[styles.shieldDesc, { color: colors.textSecondary }]}>
              All data is locally encrypted on your device using 256-bit AES cryptographic protocols.
            </Text>
          </View>
        </View>

        {/* Settings Group 1 */}
        <Text style={[styles.sectionHeading, { color: colors.textMuted }]}>ACCESS & CREDENTIALS</Text>
        <View style={[styles.settingsGroup, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.settingRow}>
            <View style={styles.settingLabelCol}>
              <Fingerprint size={18} color="#9c27b0" />
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Biometric Authentication</Text>
                <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>Use FaceID / Fingerprint on launch</Text>
              </View>
            </View>
            <Switch
              value={biometrics}
              onValueChange={(val) => handleToggle('biometrics', val, setBiometrics)}
              trackColor={{ false: '#767577', true: '#9c27b0' }}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingLabelCol}>
              <Users size={18} color="#9c27b0" />
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Emergency Triage Scan</Text>
                <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>Allows 108 paramedics to scan UHCID</Text>
              </View>
            </View>
            <Switch
              value={emergencyAccess}
              onValueChange={(val) => handleToggle('emergency', val, setEmergencyAccess)}
              trackColor={{ false: '#767577', true: '#9c27b0' }}
            />
          </View>
        </View>

        {/* Settings Group 2 */}
        <Text style={[styles.sectionHeading, { color: colors.textMuted }]}>DATA SENSITIVITY & CLOUD</Text>
        <View style={[styles.settingsGroup, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.settingRow}>
            <View style={styles.settingLabelCol}>
              <Database size={18} color="#9c27b0" />
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Cloud Record Sync</Text>
                <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>Sync diagnostic reports automatically</Text>
              </View>
            </View>
            <Switch
              value={syncCloud}
              onValueChange={(val) => handleToggle('sync', val, setSyncCloud)}
              trackColor={{ false: '#767577', true: '#9c27b0' }}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingLabelCol}>
              <Eye size={18} color="#9c27b0" />
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Anonymous Diagnostics</Text>
                <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>Strip identity tags from shared labs</Text>
              </View>
            </View>
            <Switch
              value={anonymousTriage}
              onValueChange={(val) => handleToggle('anonymous', val, setAnonymousTriage)}
              trackColor={{ false: '#767577', true: '#9c27b0' }}
            />
          </View>
        </View>

        {/* Settings Group 3 */}
        <Text style={[styles.sectionHeading, { color: colors.textMuted }]}>EXPORT & SYSTEM RIGHTS</Text>
        <View style={[styles.settingsGroup, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <TouchableOpacity style={styles.clickableRow} onPress={handleExport}>
            <View style={styles.settingLabelCol}>
              <Download size={18} color={colors.textSecondary} />
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Export Medical Dossier</Text>
                <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>Download complete health records archive</Text>
              </View>
            </View>
            <ChevronRight size={16} color={colors.textMuted} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.clickableRow} onPress={() => tap()}>
            <View style={styles.settingLabelCol}>
              <Key size={18} color={colors.textSecondary} />
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Encryption Key Ledger</Text>
                <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>Manage decentralized public blockchain keys</Text>
              </View>
            </View>
            <ChevronRight size={16} color={colors.textMuted} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.clickableRow} onPress={handleRevoke}>
            <View style={styles.settingLabelCol}>
              <AlertOctagon size={18} color="#e74c3c" />
              <View>
                <Text style={[styles.settingTitle, { color: '#e74c3c' }]}>Revoke All Clearances</Text>
                <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>Immediately block all doctor space lookups</Text>
              </View>
            </View>
            <ChevronRight size={16} color={colors.textMuted} />
          </TouchableOpacity>
        </View>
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
  scrollContent: {
    padding: 24,
    paddingBottom: 60,
  },
  shieldBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    gap: 16,
    marginBottom: 24,
  },
  shieldIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: 'rgba(156, 39, 176, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shieldMeta: {
    flex: 1,
  },
  shieldTitle: {
    fontSize: 14,
    fontWeight: '900',
  },
  shieldDesc: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '500',
    marginTop: 2,
  },
  sectionHeading: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2.0,
    marginBottom: 12,
    marginTop: 8,
  },
  settingsGroup: {
    borderRadius: 24,
    borderWidth: 1,
    paddingVertical: 8,
    marginBottom: 24,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  clickableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  settingLabelCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
    paddingRight: 10,
  },
  settingTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  settingDesc: {
    fontSize: 10.5,
    fontWeight: '600',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginHorizontal: 20,
  },
});
