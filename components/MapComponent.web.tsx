import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ShieldAlert, Users } from 'lucide-react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

interface MapComponentProps {
  type?: 'urgent' | 'live';
  region?: any;
  markers?: any[];
  colors?: any;
  isDark?: boolean;
}

export default function MapComponent({ type = 'urgent', colors, isDark }: MapComponentProps) {
  const isEmergency = type === 'urgent';

  return (
    <View style={[styles.webMapFallback, { backgroundColor: isDark ? (isEmergency ? '#1a1a1a' : '#0f172a') : (isEmergency ? '#f5f5f5' : '#f8fafc') }]}>
       <LinearGradient
         colors={isDark 
           ? [isEmergency ? '#1a1a1a' : '#0f172a', isEmergency ? '#000' : '#020617'] 
           : [isEmergency ? '#f5f5f5' : '#f8fafc', '#fff']}
         style={StyleSheet.absoluteFill}
       />
       <Animated.View entering={ZoomIn.duration(800)} style={styles.webMapContent}>
          <View style={[styles.webMapCircle, { borderColor: (isEmergency ? '#e74c3c' : '#3b82f6') + '40' }]}>
             {isEmergency ? (
                <ShieldAlert size={48} color="#e74c3c" strokeWidth={1} />
             ) : (
                <Users size={48} color="#3b82f6" strokeWidth={1} />
             )}
          </View>
          <Text style={[styles.webMapTitle, { color: colors.text }]}>
             {isEmergency ? 'Medical Network Hub' : 'Academy Activity Hub'}
          </Text>
          <Text style={[styles.webMapSubtitle, { color: colors.textSecondary }]}>
             Interactive mapping optimized for mobile experience
          </Text>
       </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  webMapFallback: { flex: 1, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  webMapContent: { alignItems: 'center', padding: 30, zIndex: 2 },
  webMapCircle: { width: 120, height: 120, borderRadius: 60, borderWidth: 2, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  webMapTitle: { fontSize: 24, fontWeight: '900', marginBottom: 8 },
  webMapSubtitle: { fontSize: 14, fontWeight: '600', textAlign: 'center', opacity: 0.8 },
});
