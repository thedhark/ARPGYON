import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import {
  ArrowLeft,
  Search,
  Star,
  Calendar,
  MessageSquare,
  Video,
  ChevronRight,
  MapPin,
  Clock,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

interface Specialist {
  id: string;
  name: string;
  type: 'doctor' | 'lab';
  specialty: string;
  facility: string;
  rating: string;
  reviews: string;
  image: string;
  availability: string;
  nextSlot: string;
}

const SPECIALISTS: Specialist[] = [
  {
    id: '1',
    name: 'Dr. Ramesh Verma',
    type: 'doctor',
    specialty: 'Senior Cardiologist',
    facility: 'SVIMS Super Specialty',
    rating: '4.9',
    reviews: '124',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop',
    availability: 'available',
    nextSlot: 'Today, 4:30 PM',
  },
  {
    id: '2',
    name: 'Dr. Sneha Iyer',
    type: 'doctor',
    specialty: 'Consultant Pediatrician',
    facility: 'Apollo Family Clinic',
    rating: '4.8',
    reviews: '98',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=400&auto=format&fit=crop',
    availability: 'busy',
    nextSlot: 'Tomorrow, 10:00 AM',
  },
  {
    id: '3',
    name: 'SVIMS Pathology Lab',
    type: 'lab',
    specialty: 'Diagnostic Laboratory',
    facility: 'SVIMS Campus Block-C',
    rating: '4.7',
    reviews: '342',
    image: 'https://images.unsplash.com/photo-1579154769743-0962f64f1dbf?q=80&w=400&auto=format&fit=crop',
    availability: 'available',
    nextSlot: 'Walk-in allowed',
  },
];

export default function SavedSpecialistsScreen() {
  const { colors, isDark } = useTheme();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'doctor' | 'lab'>('all');

  const tap = (style: 'light' | 'medium' | 'heavy' = 'light') => {
    Haptics.impactAsync(style === 'light' ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleBooking = (name: string, slot: string) => {
    tap('medium');
    Alert.alert(
      "Confirm Slot Appointment",
      `Would you like to request a telehealth space slot with ${name} for ${slot}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Book Space", onPress: () => {
            tap('heavy');
            Alert.alert("Success", "Appointment request transmitted! A confirmation SMS and token code has been dispatched.");
          }
        }
      ]
    );
  };

  const filteredSpecialists = SPECIALISTS.filter(spec => {
    const matchesSearch = spec.name.toLowerCase().includes(search.toLowerCase()) || spec.specialty.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab === 'all' ? true : spec.type === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#16101c', '#060307'] : ['#fcf0ff', '#ffffff']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => { tap(); router.back(); }}>
            <ArrowLeft size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Saved Specialists</Text>
          <View style={{ width: 40 }} />
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Search */}
        <View style={[styles.searchWrapper, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Search size={18} color={colors.textMuted} />
          <TextInput
            placeholder="Search saved doctors, diagnostic labs..."
            placeholderTextColor={colors.textMuted}
            style={[styles.searchInput, { color: colors.text }]}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Tab Filters */}
        <View style={styles.tabContainer}>
          {(['all', 'doctor', 'lab'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabBtn,
                { backgroundColor: colors.surface },
                activeTab === tab && [styles.activeTabBtn, { backgroundColor: colors.accent }],
              ]}
              onPress={() => { tap(); setActiveTab(tab); }}
            >
              <Text style={[styles.tabText, activeTab === tab ? styles.activeTabText : { color: colors.textSecondary }]}>
                {tab === 'all' ? 'All Saved' : tab === 'doctor' ? 'Practitioners' : 'Clinics & Labs'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Specialists List */}
        <View style={styles.listContainer}>
          {filteredSpecialists.map((spec) => (
            <View key={spec.id} style={[styles.specCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {/* Doctor Details */}
              <View style={styles.specMain}>
                <Image source={{ uri: spec.image }} style={styles.specImage} />
                <View style={styles.specMeta}>
                  <View style={styles.titleRow}>
                    <Text style={[styles.specName, { color: colors.text }]}>{spec.name}</Text>
                    <View style={styles.ratingBox}>
                      <Star size={11} color="#f1c40f" fill="#f1c40f" />
                      <Text style={[styles.ratingText, { color: colors.text }]}>{spec.rating}</Text>
                    </View>
                  </View>
                  <Text style={[styles.specSpecialty, { color: colors.textSecondary }]}>{spec.specialty}</Text>
                  
                  <View style={styles.facilityRow}>
                    <MapPin size={12} color={colors.textMuted} />
                    <Text style={[styles.facilityText, { color: colors.textMuted }]}>{spec.facility}</Text>
                  </View>
                </View>
              </View>

              {/* Availability Status Box */}
              <View style={[styles.availabilityCard, { backgroundColor: colors.background }]}>
                <View style={styles.availRow}>
                  <View style={[styles.statusDot, { backgroundColor: spec.availability === 'available' ? '#2ecc71' : '#e74c3c' }]} />
                  <Text style={[styles.availText, { color: colors.textSecondary }]}>
                    {spec.availability === 'available' ? 'Slots Available Today' : 'Fully Booked Today'}
                  </Text>
                </View>
                <View style={styles.slotRow}>
                  <Clock size={12} color={colors.textMuted} />
                  <Text style={[styles.slotText, { color: colors.text }]}>Next space: <Text style={styles.boldSlot}>{spec.nextSlot}</Text></Text>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionRow}>
                <TouchableOpacity style={[styles.iconActionBtn, { backgroundColor: colors.background }]} onPress={() => tap()}>
                  <MessageSquare size={16} color={colors.textSecondary} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.iconActionBtn, { backgroundColor: colors.background }]} onPress={() => tap()}>
                  <Video size={16} color={colors.textSecondary} />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.bookBtn, { backgroundColor: colors.accent }]} 
                  onPress={() => handleBooking(spec.name, spec.nextSlot)}
                >
                  <Calendar size={14} color="#fff" />
                  <Text style={styles.bookBtnText}>Book Space Slot</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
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
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 18,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 13,
    fontWeight: '600',
  },
  tabContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  tabBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  activeTabBtn: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  tabText: {
    fontSize: 11,
    fontWeight: '700',
  },
  activeTabText: {
    color: '#fff',
    fontWeight: '800',
  },
  listContainer: {
    gap: 20,
  },
  specCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  specMain: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  specImage: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: '#eee',
  },
  specMeta: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  specName: {
    fontSize: 14,
    fontWeight: '900',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
  },
  specSpecialty: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  facilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  facilityText: {
    fontSize: 11,
    fontWeight: '500',
  },
  availabilityCard: {
    borderRadius: 14,
    padding: 12,
    gap: 8,
    marginBottom: 16,
  },
  availRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  availText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  slotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  slotText: {
    fontSize: 11,
    fontWeight: '500',
  },
  boldSlot: {
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  iconActionBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    gap: 8,
  },
  bookBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '900',
  },
});
