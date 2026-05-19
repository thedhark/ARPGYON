import React, { useState } from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput, 
  Dimensions, 
  Platform 
} from 'react-native';
import { router } from 'expo-router';
import { 
  ArrowLeft, 
  Search, 
  Building2, 
  PhoneCall, 
  Plus, 
  ChevronRight, 
  Activity, 
  Stethoscope, 
  CalendarClock,
  ShieldAlert,
  Info
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function SurgeryScreen() {
  const { colors, isDark } = useTheme();
  const [selectedDept, setSelectedDept] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

  const DEPARTMENTS = ['All', 'General', 'Orthopedics', 'Cardiology', 'Ophthalmology'];

  const SURGERIES = [
    { id: '1', name: 'Laparoscopic Cholecystectomy', dept: 'General', estimate: '₹60,000 - ₹90,000', insuranceCover: '100% Cashless Available', icon: Activity, desc: 'Minimally invasive keyhole surgery to remove gallbladder.' },
    { id: '2', name: 'Total Knee Replacement', dept: 'Orthopedics', estimate: '₹1,50,000 - ₹2,20,000', insuranceCover: 'Approved under SV RIMS', icon: Stethoscope, desc: 'Advanced joint replacement for severe osteoarthritis.' },
    { id: '3', name: 'Angioplasty & Stent Placement', dept: 'Cardiology', estimate: '₹1,20,000 - ₹1,80,000', insuranceCover: '100% cashless available', icon: Activity, desc: 'Restores blood flow to heart muscle in blockages.' },
    { id: '4', name: 'Laser Cataract Surgery (MICS)', dept: 'Ophthalmology', estimate: '₹25,000 - ₹45,000', insuranceCover: 'State Govt Scheme Empanelled', icon: Stethoscope, desc: 'Micro-incision sutureless procedure for vision restoration.' }
  ];

  const SURGEONS = [
    { name: 'Dr. A. Sudheer Kumar, MS', specialty: 'Senior Laparoscopic Surgeon', experience: '18 Yrs Exp', rating: '4.9', hospital: 'SV RIMS Specialty Clinic' },
    { name: 'Dr. C. Madhava Rao, MS, MCh', specialty: 'Consultant Cardiologist', experience: '22 Yrs Exp', rating: '4.8', hospital: 'Tirupati Govt Medical Hub' }
  ];

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Floating Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => { tap(); router.back(); }}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Surgery Directory</Text>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={tap}>
          <Activity size={20} color="#4facfe" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner with Linear Gradient */}
        <LinearGradient
          colors={['#4facfe', '#00f2fe']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <View style={styles.bannerBadge}>
            <ShieldAlert size={12} color="#fff" />
            <Text style={styles.bannerBadgeText}>VERIFIED CLINICAL OUTCOMES</Text>
          </View>
          <Text style={styles.bannerTitle}>Advanced Surgical Centers & Expert Surgeons</Text>
          <Text style={styles.bannerSub}>Complete pre-op screening, 100% cashless insurance claims, and expert post-op care. Book your specialist consultation immediately.</Text>
        </LinearGradient>

        {/* Department Filters */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Surgical Specialties</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.deptScroll}>
            {DEPARTMENTS.map((dept) => {
              const isSelected = dept === selectedDept;
              return (
                <TouchableOpacity
                  key={dept}
                  style={[
                    styles.deptChip, 
                    { backgroundColor: isSelected ? '#4facfe' : colors.surface, borderColor: isSelected ? '#4facfe' : colors.border }
                  ]}
                  onPress={() => { tap(); setSelectedDept(dept); }}
                >
                  <Text style={[styles.deptChipText, { color: isSelected ? '#fff' : colors.textSecondary }]}>
                    {dept.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Surgeries List */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Empanelled Surgery Details</Text>
          <View style={[styles.searchWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Search size={18} color={colors.textMuted} />
            <TextInput
              placeholder="Search Laparoscopy, Knee, Cataract, Stent..."
              placeholderTextColor={colors.textMuted}
              style={[styles.searchInput, { color: colors.text }]}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {SURGERIES.filter(
            s => (selectedDept === 'All' || s.dept === selectedDept) && s.name.toLowerCase().includes(searchQuery.toLowerCase())
          ).map((surgery, idx) => {
            const Icon = surgery.icon;
            return (
              <Animated.View 
                key={surgery.id} 
                entering={FadeInDown.delay(idx * 100).springify()}
                style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
              >
                <View style={styles.surgeryHeader}>
                  <View style={[styles.surgeryIconBg, { backgroundColor: '#4facfe12' }]}>
                    <Icon size={18} color="#4facfe" />
                  </View>
                  <View style={styles.surgeryInfo}>
                    <Text style={[styles.surgeryName, { color: colors.text }]}>{surgery.name}</Text>
                    <Text style={[styles.surgeryDept, { color: colors.accent }]}>{surgery.dept.toUpperCase()} SURGERY</Text>
                  </View>
                </View>

                <Text style={[styles.surgeryDesc, { color: colors.textSecondary }]}>{surgery.desc}</Text>

                <View style={[styles.infoRow, { backgroundColor: colors.border + '30' }]}>
                  <Info size={14} color={colors.textSecondary} />
                  <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                    Estimate: <Text style={styles.boldText}>{surgery.estimate}</Text>
                  </Text>
                </View>

                <View style={[styles.divider, { backgroundColor: colors.border }]} />

                <View style={styles.surgeryFooter}>
                  <Text style={styles.insuranceText}>{surgery.insuranceCover}</Text>
                  <TouchableOpacity style={styles.bookBtn} onPress={() => { tap(); router.push('/spaces'); }}>
                    <Text style={styles.bookBtnText}>Book Consultation</Text>
                    <ChevronRight size={14} color="#fff" />
                  </TouchableOpacity>
                </View>
              </Animated.View>
            );
          })}
        </View>

        {/* Top Surgical Experts */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Top Rated Surgical Specialists</Text>
          {SURGEONS.map((surg, idx) => (
            <Animated.View 
              key={idx} 
              entering={FadeInRight.delay(idx * 100).springify()}
              style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <View style={styles.surgeonRow}>
                <View style={styles.surgeonInfo}>
                  <Text style={[styles.surgeonName, { color: colors.text }]}>{surg.name}</Text>
                  <Text style={[styles.surgeonSpecialty, { color: colors.textSecondary }]}>{surg.specialty} • {surg.experience}</Text>
                  <Text style={[styles.surgeonHospital, { color: colors.textMuted }]}>{surg.hospital}</Text>
                </View>
                <TouchableOpacity style={styles.surgeonCallBtn} onPress={() => { tap(); router.push('/spaces'); }}>
                  <CalendarClock size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    height: Platform.OS === 'ios' ? 100 : 80,
    paddingTop: Platform.OS === 'ios' ? 44 : 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  scrollContent: {
    paddingBottom: 60,
  },
  banner: {
    margin: 16,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#4facfe',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 6,
    marginBottom: 16,
  },
  bannerBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 28,
    marginBottom: 8,
  },
  bannerSub: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  deptScroll: {
    paddingRight: 20,
    gap: 8,
    paddingBottom: 8,
  },
  deptChip: {
    paddingHorizontal: 16,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deptChipText: {
    fontSize: 11,
    fontWeight: '800',
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  searchWrap: {
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    marginLeft: 10,
    fontSize: 13,
    fontWeight: '600',
  },
  surgeryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  surgeryIconBg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  surgeryInfo: {
    flex: 1,
    marginLeft: 12,
  },
  surgeryName: {
    fontSize: 14,
    fontWeight: '800',
  },
  surgeryDept: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  surgeryDesc: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    gap: 8,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 11,
    fontWeight: '700',
  },
  boldText: {
    fontWeight: '900',
  },
  divider: {
    height: 1,
    marginBottom: 12,
  },
  surgeryFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  insuranceText: {
    color: '#2ecc71',
    fontSize: 11,
    fontWeight: '800',
  },
  bookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4facfe',
    paddingHorizontal: 12,
    height: 32,
    borderRadius: 16,
    gap: 4,
  },
  bookBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },
  surgeonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  surgeonInfo: {
    flex: 1,
    paddingRight: 16,
  },
  surgeonName: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  surgeonSpecialty: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  surgeonHospital: {
    fontSize: 11,
    fontWeight: '600',
  },
  surgeonCallBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#4facfe',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
