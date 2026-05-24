import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  ArrowLeft,
  Heart,
  Activity,
  Droplet,
  Compass,
  Plus,
  TrendingUp,
  Clock,
  Trash2,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';
import Animated, { FadeInDown, FadeInUp, Layout } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

interface VitalLog {
  id: string;
  type: 'heart' | 'bp' | 'glucose' | 'spo2';
  value: string;
  unit: string;
  time: string;
  status: 'normal' | 'alert' | 'critical';
}

const INITIAL_LOGS: VitalLog[] = [
  { id: '1', type: 'heart', value: '72', unit: 'BPM', time: '10:45 AM', status: 'normal' },
  { id: '2', type: 'bp', value: '120/80', unit: 'mmHg', time: '09:30 AM', status: 'normal' },
  { id: '3', type: 'glucose', value: '108', unit: 'mg/dL', time: '08:15 AM', status: 'normal' },
  { id: '4', type: 'spo2', value: '98', unit: '%', time: 'Yesterday', status: 'normal' },
  { id: '5', type: 'heart', value: '105', unit: 'BPM', time: 'Yesterday', status: 'alert' },
];

export default function VitalsScreen() {
  const { colors, isDark } = useTheme();
  const [logs, setLogs] = useState<VitalLog[]>(INITIAL_LOGS);
  
  // Log Inputs
  const [logType, setLogType] = useState<'heart' | 'bp' | 'glucose' | 'spo2'>('heart');
  const [inputValue, setInputValue] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const tap = (style: 'light' | 'medium' | 'heavy' = 'light') => {
    if (style === 'light') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (style === 'medium') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (style === 'heavy') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  };

  const handleAddLog = () => {
    if (!inputValue.trim()) return;
    tap('medium');

    let unit = 'BPM';
    let status: 'normal' | 'alert' | 'critical' = 'normal';
    const numVal = parseFloat(inputValue);

    if (logType === 'heart') {
      unit = 'BPM';
      if (numVal > 100 || numVal < 60) status = 'alert';
    } else if (logType === 'bp') {
      unit = 'mmHg';
      if (inputValue.includes('/')) {
        const sys = parseInt(inputValue.split('/')[0]);
        if (sys > 140) status = 'critical';
        else if (sys > 120) status = 'alert';
      }
    } else if (logType === 'glucose') {
      unit = 'mg/dL';
      if (numVal > 140) status = 'critical';
      else if (numVal > 100) status = 'alert';
    } else if (logType === 'spo2') {
      unit = '%';
      if (numVal < 95) status = 'critical';
    }

    const newLog: VitalLog = {
      id: Date.now().toString(),
      type: logType,
      value: inputValue,
      unit,
      time: 'Just now',
      status,
    };

    setLogs([newLog, ...logs]);
    setInputValue('');
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    tap('heavy');
    setLogs(logs.filter(log => log.id !== id));
  };

  const getIcon = (type: string, color: string) => {
    switch (type) {
      case 'heart': return <Heart size={20} color={color} fill={color} />;
      case 'bp': return <Activity size={20} color={color} />;
      case 'glucose': return <Droplet size={20} color={color} fill={color} />;
      case 'spo2': return <Compass size={20} color={color} />;
      default: return null;
    }
  };

  const getLabel = (type: string) => {
    switch (type) {
      case 'heart': return 'Heart Rate';
      case 'bp': return 'Blood Pressure';
      case 'glucose': return 'Blood Glucose';
      case 'spo2': return 'SpO2 Saturation';
      default: return '';
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'heart': return '#ff6b6b';
      case 'bp': return '#4dadf7';
      case 'glucose': return '#e8590c';
      case 'spo2': return '#12b886';
      default: return '#999';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        {/* Header */}
        <LinearGradient
          colors={isDark ? ['#1a0f1b', '#06050a'] : ['#fff0f6', '#ffffff']}
          style={styles.header}
        >
          <View style={styles.headerTop}>
            <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => { tap(); router.back(); }}>
              <ArrowLeft size={20} color={colors.text} />
            </TouchableOpacity>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Vitals & Values</Text>
            <TouchableOpacity 
              style={[styles.addBtn, { backgroundColor: colors.accent }]} 
              onPress={() => { tap('light'); setShowAddForm(!showAddForm); }}
            >
              <Plus size={18} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Cinematic Dashboard Summary */}
          <View style={styles.summaryDashboard}>
            <View style={styles.summaryItem}>
              <Heart size={22} color="#ff6b6b" fill="#ff6b6b" />
              <Text style={[styles.summaryVal, { color: colors.text }]}>72 <Text style={styles.summaryUnit}>BPM</Text></Text>
              <Text style={styles.summaryTag}>Normal</Text>
            </View>
            <View style={styles.summaryItem}>
              <Activity size={22} color="#4dadf7" />
              <Text style={[styles.summaryVal, { color: colors.text }]}>120/80 <Text style={styles.summaryUnit}>mmHg</Text></Text>
              <Text style={styles.summaryTag}>Optimal</Text>
            </View>
            <View style={styles.summaryItem}>
              <Compass size={22} color="#12b886" />
              <Text style={[styles.summaryVal, { color: colors.text }]}>98% <Text style={styles.summaryUnit}>SpO2</Text></Text>
              <Text style={styles.summaryTag}>Oxygenated</Text>
            </View>
          </View>
        </LinearGradient>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Add Log Modal/Form inline */}
          {showAddForm && (
            <Animated.View entering={FadeInUp.springify()} exiting={FadeInDown} style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.formTitle, { color: colors.text }]}>Add New Measurement</Text>
              
              {/* Type selector */}
              <View style={styles.typeSelector}>
                {(['heart', 'bp', 'glucose', 'spo2'] as const).map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.typePill,
                      logType === type && { backgroundColor: getColor(type) },
                    ]}
                    onPress={() => { tap(); setLogType(type); }}
                  >
                    <Text style={[styles.typeText, logType === type ? { color: '#fff', fontWeight: '800' } : { color: colors.textSecondary }]}>
                      {type.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Value Input */}
              <View style={[styles.inputWrapper, { borderColor: colors.border }]}>
                <TextInput
                  placeholder={logType === 'bp' ? 'e.g. 120/80' : 'e.g. 75'}
                  placeholderTextColor={colors.textMuted}
                  style={[styles.input, { color: colors.text }]}
                  keyboardType={logType === 'bp' ? 'default' : 'numeric'}
                  value={inputValue}
                  onChangeText={setInputValue}
                  autoFocus
                />
                <Text style={[styles.inputUnit, { color: colors.textMuted }]}>
                  {logType === 'heart' ? 'BPM' : logType === 'bp' ? 'mmHg' : logType === 'glucose' ? 'mg/dL' : '%'}
                </Text>
              </View>

              {/* Submit buttons */}
              <View style={styles.formActions}>
                <TouchableOpacity style={[styles.formBtn, styles.cancelBtn, { borderColor: colors.border }]} onPress={() => setShowAddForm(false)}>
                  <Text style={[styles.cancelText, { color: colors.textSecondary }]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.formBtn, { backgroundColor: getColor(logType) }]} onPress={handleAddLog}>
                  <Text style={styles.submitText}>Save Vitals</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          )}

          {/* Historical Log */}
          <Text style={[styles.logHeading, { color: colors.textMuted }]}>HISTORICAL VITALS TIMELINE</Text>
          
          <View style={styles.timeline}>
            {logs.map((log, idx) => {
              const themeColor = getColor(log.type);
              return (
                <Animated.View
                  key={log.id}
                  entering={FadeInDown.delay(idx * 50).springify()}
                  layout={Layout.springify()}
                  style={[styles.logCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={styles.logLeft}>
                    <View style={[styles.logIconWrap, { backgroundColor: themeColor + '1a' }]}>
                      {getIcon(log.type, themeColor)}
                    </View>
                    <View style={styles.logMeta}>
                      <Text style={[styles.logLabel, { color: colors.text }]}>{getLabel(log.type)}</Text>
                      <View style={styles.timeRow}>
                        <Clock size={12} color={colors.textMuted} />
                        <Text style={[styles.logTime, { color: colors.textMuted }]}>{log.time}</Text>
                      </View>
                    </View>
                  </View>

                  <View style={styles.logRight}>
                    <View style={styles.valCol}>
                      <Text style={[styles.logVal, { color: themeColor }]}>
                        {log.value} <Text style={styles.logUnit}>{log.unit}</Text>
                      </Text>
                      <View style={[
                        styles.statusTag,
                        {
                          backgroundColor:
                            log.status === 'normal'
                              ? 'rgba(46, 204, 113, 0.12)'
                              : log.status === 'alert'
                              ? 'rgba(243, 156, 18, 0.12)'
                              : 'rgba(231, 76, 60, 0.12)',
                        }
                      ]}>
                        <Text style={[
                          styles.statusTagText,
                          {
                            color:
                              log.status === 'normal'
                                ? '#2ecc71'
                                : log.status === 'alert'
                                ? '#f39c12'
                                : '#e74c3c',
                          }
                        ]}>
                          {log.status.toUpperCase()}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(log.id)}>
                      <Trash2 size={16} color={colors.textMuted} />
                    </TouchableOpacity>
                  </View>
                </Animated.View>
              );
            })}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    marginBottom: 24,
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
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  summaryDashboard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  summaryVal: {
    fontSize: 15,
    fontWeight: '900',
    marginTop: 6,
  },
  summaryUnit: {
    fontSize: 10,
    fontWeight: '500',
    opacity: 0.6,
  },
  summaryTag: {
    fontSize: 9,
    fontWeight: '800',
    opacity: 0.5,
    marginTop: 2,
    letterSpacing: 0.5,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 60,
  },
  formCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 3,
  },
  formTitle: {
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 16,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 16,
  },
  typePill: {
    flex: 1,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  typeText: {
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
  },
  inputUnit: {
    fontSize: 12,
    fontWeight: '800',
  },
  formActions: {
    flexDirection: 'row',
    gap: 12,
  },
  formBtn: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelBtn: {
    borderWidth: 1,
  },
  cancelText: {
    fontSize: 13,
    fontWeight: '800',
  },
  submitText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '900',
  },
  logHeading: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2.0,
    marginBottom: 16,
  },
  timeline: {
    gap: 16,
  },
  logCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  logLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logMeta: {
    justifyContent: 'center',
  },
  logLabel: {
    fontSize: 13,
    fontWeight: '800',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  logTime: {
    fontSize: 11,
    fontWeight: '600',
  },
  logRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  valCol: {
    alignItems: 'flex-end',
  },
  logVal: {
    fontSize: 14,
    fontWeight: '900',
  },
  logUnit: {
    fontSize: 10,
    fontWeight: '600',
    color: '#888',
  },
  statusTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginTop: 4,
  },
  statusTagText: {
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  deleteBtn: {
    padding: 6,
  },
});
