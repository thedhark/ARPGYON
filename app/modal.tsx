import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  Image, 
  ScrollView, 
  Dimensions,
  Platform
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { 
  X, 
  Heart, 
  Eye, 
  Share2, 
  Bookmark, 
  ChevronRight, 
  CircleDot,
  Minus,
  Plus,
  Stethoscope,
  ShieldCheck,
  Award,
  CheckCircle2,
  Calendar
} from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function ModalScreen() {
  const { colors, isDark } = useTheme();
  const params = useLocalSearchParams();
  
  const [memberCount, setMemberCount] = useState(1);

  // Fallback data if params aren't passed
  const doctor = {
    name: (params.name as string) || "Dr. Sarah Johnson",
    image: (params.image as string) || "https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=800",
    fee: (params.fee as string) || "INR 850",
    specialty: (params.specialty as string) || "Cardiology",
    tag: (params.tag as string) || "Senior Consultant",
    desc: (params.desc as string) || "Board-certified specialist with over 15 years of experience in advanced healthcare. Known for patient-centric care and precision diagnosis."
  };

  const isCardio = doctor.specialty.toLowerCase().includes('cardio');

  const expertise = [
     "Complex Bypass Surgeries",
     "Interventional Cardiology",
     "Heart Failure Management",
     "Pediatric Cardiac Care",
     "Advanced ECG & Imaging"
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Floating Close Button */}
      <TouchableOpacity 
        onPress={() => router.back()} 
        style={styles.closeHandle}
      >
        <View style={styles.closeCircle}>
          <X size={24} color="#fff" />
        </View>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
        {/* Doctor Image Header */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: doctor.image }} style={styles.headerImg} />
          <View style={styles.imageOverlay} />
          <View style={styles.imgBadge}>
             <ShieldCheck size={12} color="#fff" />
             <Text style={styles.imgBadgeText}>Verified Expert</Text>
          </View>
        </View>

        <View style={styles.content}>
           {/* Specialty Icons below image */}
           <View style={styles.topInfo}>
              <View style={styles.specIcon}>
                 {isCardio ? (
                   <Heart size={16} color="#e74c3c" fill="#e74c3c20" />
                 ) : (
                   <Eye size={16} color="#3498db" fill="#3498db20" />
                 )}
                 <Text style={[styles.specText, { color: isCardio ? '#e74c3c' : '#3498db' }]}>
                    {isCardio ? "Spicy Cardio" : "Vision Expert"}
                 </Text>
              </View>
              <View style={styles.socialActions}>
                 <TouchableOpacity style={styles.socialBtn}>
                    <Bookmark size={20} color={colors.text} />
                 </TouchableOpacity>
                 <TouchableOpacity style={styles.socialBtn}>
                    <Share2 size={20} color={colors.text} />
                 </TouchableOpacity>
              </View>
           </View>

           {/* Name & Title */}
           <View style={styles.nameRow}>
             <View style={{ flex: 1 }}>
               <Text style={[styles.docName, { color: colors.text }]}>{doctor.name}</Text>
               <Text style={[styles.docTag, { color: colors.textSecondary }]}>{doctor.tag} • {doctor.specialty}</Text>
             </View>
             <View style={styles.expBadge}>
                <Award size={14} color="#f39c12" />
                <Text style={styles.expBadgeText}>15+ Years</Text>
             </View>
           </View>

           <View style={styles.divider} />

           {/* Description / About */}
           <Text style={[styles.sectionTitle, { color: colors.text }]}>About Doctor</Text>
           <Text style={[styles.docDesc, { color: colors.textSecondary }]}>
             {doctor.name} is a renowned {doctor.specialty} specialist. {doctor.desc}
           </Text>

           {/* Expertise List */}
           <View style={styles.expertiseSection}>
              <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 12 }]}>Expertise & Services</Text>
              {expertise.map((item, idx) => (
                <View key={idx} style={styles.expertiseRow}>
                   <CheckCircle2 size={16} color="#27ae60" />
                   <Text style={[styles.expertiseText, { color: colors.textSecondary }]}>{item}</Text>
                </View>
              ))}
           </View>

           <View style={styles.sectionDivider} />
        </View>
      </ScrollView>

      {/* Sticky Footer */}
      <BlurView intensity={isDark ? 30 : 60} style={[styles.footer, { borderTopColor: colors.border }]}>
        <View style={styles.qtyContainer}>
           <TouchableOpacity 
             style={styles.qtyBtn} 
             onPress={() => memberCount > 1 && setMemberCount(m => m - 1)}
           >
              <Minus size={18} color="#e74c3c" />
           </TouchableOpacity>
           <Text style={[styles.qtyText, { color: colors.text }]}>{memberCount}</Text>
           <TouchableOpacity 
             style={styles.qtyBtn}
             onPress={() => setMemberCount(m => m + 1)}
           >
              <Plus size={18} color="#e74c3c" />
           </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.bookActionBtn}
          onPress={() => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            router.replace('/activity');
          }}
        >
           <Text style={styles.bookActionText}>Book Consult {doctor.fee}</Text>
           <Text style={styles.strikeFee}>₹1200</Text>
        </TouchableOpacity>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  closeHandle: {
    position: 'absolute',
    top: 20,
    alignSelf: 'center',
    zIndex: 100,
  },
  closeCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollBody: { paddingBottom: 140 },
  imageContainer: {
    width: '100%',
    height: 380,
    backgroundColor: '#eee',
  },
  headerImg: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  imgBadge: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  imgBadgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  
  content: { padding: 16 },
  topInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  specIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  specText: {
    fontSize: 14,
    fontWeight: '800',
  },
  socialActions: {
    flexDirection: 'row',
    gap: 12,
  },
  socialBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 16,
    gap: 12,
  },
  docName: {
    fontSize: 24,
    fontWeight: '900',
  },
  docTag: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 4,
  },
  expBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef9e7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f9e79f',
    gap: 4,
  },
  expBadgeText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#d4ac0d',
  },

  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
  },
  docDesc: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 22,
    opacity: 0.8,
  },

  expertiseSection: {
    marginTop: 24,
  },
  expertiseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  expertiseText: {
    fontSize: 14,
    fontWeight: '700',
  },

  sectionDivider: {
    height: 8,
    backgroundColor: '#f8f8f8',
    marginHorizontal: -16,
    marginTop: 24,
  },



  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: Platform.OS === 'ios' ? 110 : 90,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 16,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  qtyContainer: {
    width: 100,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#fdf3f3',
    borderWidth: 1,
    borderColor: '#fbdcdc',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  qtyBtn: { padding: 4 },
  qtyText: { fontSize: 16, fontWeight: '900' },
  bookActionBtn: {
    flex: 1,
    height: 52,
    backgroundColor: '#e74c3c',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  bookActionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
  },
  strikeFee: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    fontWeight: '700',
    textDecorationLine: 'line-through',
  },
});
