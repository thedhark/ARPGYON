import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  Dimensions, 
  Image, 
  Platform,
  StatusBar
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { 
  ArrowLeft, 
  Navigation, 
  Play, 
  Radio, 
  Users,
  Clock,
  ChevronRight,
  ShieldAlert,
  Mic,
  Video
} from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { hospitals } from '@/constants/health';
import Animated, { FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import MapComponent from '../components/MapComponent';

const { width, height } = Dimensions.get('window');

// Mock student positions for the "Active Now" feel
const MOCK_STUDENTS = [
  { id: 's1', latitude: 17.4485, longitude: 78.3912, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
  { id: 's2', latitude: 17.4420, longitude: 78.3900, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80' },
  { id: 's3', latitude: 17.4520, longitude: 78.3800, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
];

export default function LiveLobbyScreen() {
  const { colors, isDark } = useTheme();
  const params = useLocalSearchParams();
  const [timeLeft, setTimeLeft] = useState('04:59');

  useEffect(() => {
    const timer = setInterval(() => {
      // Mock countdown logic
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <MapComponent
        type="live"
        colors={colors}
        isDark={isDark}
        region={{
          latitude: 17.4485,
          longitude: 78.3912,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
        markers={MOCK_STUDENTS}
        mapStyle={isDark ? [
          { "elementType": "geometry", "stylers": [{ "color": "#212121" }] },
          { "elementType": "labels.text.fill", "stylers": [{ "color": "#757575" }] },
          { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#000000" }] }
        ] : []}
        customMarkerRenderer={(student: any) => (
          <Animated.View entering={ZoomIn.delay(200)} style={styles.studentMarker}>
             <Image source={{ uri: student.image }} style={styles.studentAvatar} />
             <View style={styles.onlineDot} />
          </Animated.View>
        )}
      />

      <View style={styles.header}>
        <TouchableOpacity 
          style={[styles.backBtn, { backgroundColor: isDark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.9)' }]}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        
        <BlurView intensity={80} tint={isDark ? "dark" : "light"} style={styles.liveBanner}>
           <Radio size={20} color="#e74c3c" />
           <View>
              <Text style={[styles.liveTitle, { color: colors.text }]}>LIVE LOBBY ACTIVE</Text>
              <Text style={[styles.liveSubtitle, { color: colors.textSecondary }]}>Mentor joining in {timeLeft}</Text>
           </View>
        </BlurView>
      </View>

      <Animated.View entering={FadeInUp.delay(500).springify()} style={styles.bottomSheet}>
        <BlurView intensity={isDark ? 40 : 90} tint={isDark ? "dark" : "light"} style={styles.sheetContent}>
          <View style={styles.sheetHandle} />
          
          <View style={styles.lobbyInfo}>
            <Image source={{ uri: (params.image as string) || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80' }} style={styles.courseImage} />
            <View style={styles.courseDetails}>
              <Text style={[styles.courseName, { color: colors.text }]} numberOfLines={1}>
                {params.name || 'Live Masterclass'}
              </Text>
              <Text style={[styles.mentorName, { color: colors.textSecondary }]}>Hosted by {params.mentor || 'Expert Mentor'}</Text>
              
              <View style={styles.participantRow}>
                 <View style={styles.avatarStack}>
                    {MOCK_STUDENTS.map((s, i) => (
                      <Image key={s.id} source={{ uri: s.image }} style={[styles.stackAvatar, { left: i * 15 }]} />
                    ))}
                 </View>
                 <Text style={[styles.participantCount, { color: colors.textMuted }]}>+ 124 others waiting</Text>
              </View>
            </View>
          </View>

          <View style={styles.lobbyActions}>
             <View style={styles.setupRow}>
                <View style={[styles.setupItem, { borderColor: colors.border }]}>
                   <Mic size={18} color={colors.textSecondary} />
                   <Text style={[styles.setupText, { color: colors.textSecondary }]}>Muted</Text>
                </View>
                <View style={[styles.setupItem, { borderColor: colors.border }]}>
                   <Video size={18} color={colors.textSecondary} />
                   <Text style={[styles.setupText, { color: colors.textSecondary }]}>Off</Text>
                </View>
             </View>

             <TouchableOpacity 
               style={styles.joinBtn}
               onPress={() => {
                 Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
               }}
             >
                <LinearGradient colors={['#e74c3c', '#c0392b']} style={styles.gradient}>
                  <Play size={20} color="#fff" fill="#fff" />
                  <Text style={styles.joinText}>Enter session</Text>
                </LinearGradient>
             </TouchableOpacity>
          </View>
        </BlurView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { position: 'absolute', top: Platform.OS === 'ios' ? 60 : 40, left: 20, right: 20, gap: 16, zIndex: 10 },
  backBtn: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  liveBanner: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 20, gap: 12, borderWidth: 1, borderColor: 'rgba(231, 76, 60, 0.3)', overflow: 'hidden' },
  liveTitle: { fontSize: 16, fontWeight: '900' },
  liveSubtitle: { fontSize: 12, fontWeight: '600' },
  studentMarker: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: '#fff', overflow: 'hidden', backgroundColor: '#eee' },
  studentAvatar: { width: '100%', height: '100%' },
  onlineDot: { position: 'absolute', bottom: 2, right: 2, width: 10, height: 10, borderRadius: 5, backgroundColor: '#2ecc71', borderWidth: 2, borderColor: '#fff' },
  bottomSheet: { position: 'absolute', bottom: 30, left: 16, right: 16, borderRadius: 32, overflow: 'hidden' },
  sheetContent: { padding: 20, paddingBottom: Platform.OS === 'ios' ? 40 : 20 },
  sheetHandle: { width: 40, height: 4, backgroundColor: 'rgba(0,0,0,0.1)', borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
  lobbyInfo: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  courseImage: { width: 80, height: 80, borderRadius: 20 },
  courseDetails: { flex: 1, justifyContent: 'center' },
  courseName: { fontSize: 18, fontWeight: '900' },
  mentorName: { fontSize: 13, fontWeight: '600', marginTop: 2 },
  participantRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 12 },
  avatarStack: { width: 60, height: 24, position: 'relative' },
  stackAvatar: { width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: '#fff', position: 'absolute' },
  participantCount: { fontSize: 11, fontWeight: '700' },
  lobbyActions: { gap: 16 },
  setupRow: { flexDirection: 'row', gap: 12 },
  setupItem: { flex: 1, height: 44, borderRadius: 12, borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  setupText: { fontSize: 13, fontWeight: '800' },
  joinBtn: { height: 56, borderRadius: 18, overflow: 'hidden' },
  gradient: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  joinText: { color: '#fff', fontSize: 16, fontWeight: '900' },
});
