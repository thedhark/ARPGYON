import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  Image, 
  Dimensions, 
  Platform,
  TextInput,
  ScrollView
} from 'react-native';
import { router } from 'expo-router';
import { 
  ArrowLeft, 
  Search, 
  ShoppingBag,
  Info,
  ChevronRight,
  ShieldCheck,
  MapPin,
  Flame,
  Zap,
  Camera,
  Upload,
  ArrowRight,
  Clock,
  Plus,
  Minus
} from 'lucide-react-native';
import Animated, { 
  FadeInDown, 
  FadeInRight, 
  useAnimatedScrollHandler, 
  useAnimatedStyle, 
  useSharedValue, 
  interpolate 
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { pharmacyItems } from '@/constants/health';

const { width } = Dimensions.get('window');
const HEADER_HEIGHT = 300;

interface PharmacyItem {
  id: string;
  name: string;
  brand: string;
  dosage: string;
  price: string;
  image: string;
}

export default function PharmacyScreen() {
  const { colors, isDark } = useTheme();
  const scrollY = useSharedValue(0);
  const [activeCategory, setActiveCategory] = useState('All');
  const [cartCount, setCartCount] = useState<Record<string, number>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const headerImageStyle = useAnimatedStyle(() => {
    return {
      height: interpolate(scrollY.value, [-100, 0, 100], [340, 240, 140], 'clamp'),
      top: 0,
      width: '100%',
      position: 'absolute',
    };
  });

  const updateCart = (id: string, delta: number) => {
    setCartCount(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      if (next > 0) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      return { ...prev, [id]: next };
    });
  };

  const categories = [
    { name: 'All Body', icon: 'https://cdn-icons-png.flaticon.com/512/2813/2813587.png' },
    { name: 'Fever', icon: 'https://cdn-icons-png.flaticon.com/512/2865/2865793.png' },
    { name: 'Pain', icon: 'https://cdn-icons-png.flaticon.com/512/3063/3063822.png' },
    { name: 'Skin Care', icon: 'https://cdn-icons-png.flaticon.com/512/2865/2865825.png' },
    { name: 'Digestive', icon: 'https://cdn-icons-png.flaticon.com/512/2865/2865817.png' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Back Button Overlay */}
      <View style={styles.topControls}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconCircle}>
          <ArrowLeft size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <Animated.ScrollView 
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View style={headerImageStyle}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1576089172869-4f5f6f315620?w=1000&q=80' }} 
            style={{ width: '100%', height: '100%', resizeMode: 'cover' }} 
            blurRadius={30}
          />
          <LinearGradient
            colors={['rgba(12, 33, 51, 0.65)', 'rgba(5, 10, 22, 0.9)']}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.adeleInfoContainer}>
             <Text style={styles.adeleName}>QUICK PHARMACY</Text>
             <Text style={styles.adeleNumber}>24x7</Text>
          </View>
          
          {/* Adele Overlap Decorator */}
          <View style={styles.adeleDecorationRow}>
             <View style={styles.adeleAvatarWrap}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1576089172869-4f5f6f315620?w=1000&q=80' }} style={styles.adeleAvatar} />
             </View>
          </View>
        </Animated.View>
        
        <View style={styles.contentOverlay}>
          {/* Pharmacy Profile Card - Matching Spaces.tsx */}
          <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
            <View style={styles.profileHeader}>
               <View style={{ flex: 1, alignItems: 'center' }}>
                  <Text style={[styles.headerTitle, { color: colors.text }]}>QUICK PHARMACY</Text>
                  <View style={styles.headerSub}>
                     <Clock size={12} color="#27ae60" />
                     <Text style={[styles.headerSubText, { color: "#27ae60" }]}>Delivery in 15-20 mins • Open 24x7</Text>
                  </View>
               </View>
            </View>
            <View style={styles.trustBanner}>
               <ShieldCheck size={14} color="#2ecc71" />
               <Text style={[styles.trustText, { color: colors.textSecondary }]}>Genuine medicines from verified local stores</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.searchBox}>
               <BlurView intensity={isDark ? 20 : 10} style={[styles.searchContainer, { borderColor: colors.border }]}>
                  <Search size={18} color={colors.accent} />
                  <TextInput 
                    placeholder="Search medicines or wellness..." 
                    placeholderTextColor={colors.textMuted}
                    style={[styles.searchInput, { color: colors.text }]}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                  />
                  <Camera size={18} color={colors.accent} />
               </BlurView>
            </View>
          </View>

          {/* Main Content */}
          <View style={styles.mainListingSection}>
            {/* Prescription Upload */}
            <TouchableOpacity style={styles.uploadCard}>
               <LinearGradient colors={['#74ebd5', '#acb6e5']} start={{x:0, y:0}} end={{x:1, y:1}} style={styles.uploadGradient}>
                  <View style={styles.uploadInfo}>
                     <Text style={styles.uploadTitle}>Upload Prescription</Text>
                     <Text style={styles.uploadDesc}>We'll handle the rest for you.</Text>
                  </View>
                  <Upload size={24} color="#fff" />
               </LinearGradient>
            </TouchableOpacity>

            {/* Categories */}
            <View style={styles.sectionHeader}>
               <Text style={[styles.sectionTitle, { color: colors.text }]}>SHOP BY CATEGORY</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catList}>
               {categories.map((cat, idx) => (
                  <TouchableOpacity key={idx} style={styles.catItem}>
                     <View style={[styles.catCircle, { backgroundColor: colors.surface }]}>
                        <Image source={{ uri: cat.icon }} style={styles.catImg} />
                     </View>
                     <Text style={[styles.catName, { color: colors.text }]}>{cat.name}</Text>
                  </TouchableOpacity>
               ))}
            </ScrollView>

            {/* Medicine Listings */}
            <View style={styles.medSection}>
               <View style={styles.sectionHeader}>
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>MOST ORDERED</Text>
                  <TouchableOpacity style={styles.seeAll}>
                     <Text style={{ color: colors.accent, fontWeight: '700' }}>See all</Text>
                  </TouchableOpacity>
               </View>

               {pharmacyItems
                 .filter(med => med.name.toLowerCase().includes(searchQuery.toLowerCase()) || med.brand.toLowerCase().includes(searchQuery.toLowerCase()))
                 .map((med: PharmacyItem, idx: number) => (
                  <Animated.View 
                    key={med.id} 
                    entering={FadeInDown.delay(200 + idx * 100)}
                    style={[styles.medCard, { backgroundColor: colors.surface }]}
                  >
                     <Image source={{ uri: med.image }} style={styles.medImg} />
                     <View style={styles.medInfo}>
                        <View style={styles.medTitleRow}>
                           <Text style={[styles.medName, { color: colors.text }]}>{med.name}</Text>
                           <View style={styles.medBadge}>
                              <Text style={styles.medBadgeText}>RX</Text>
                           </View>
                        </View>
                        <Text style={[styles.medBrand, { color: colors.textSecondary }]}>{med.brand} • {med.dosage}</Text>
                        
                        <View style={styles.medFooter}>
                           <Text style={[styles.medPrice, { color: colors.text }]}>{med.price}</Text>
                           <View style={styles.addBtnContainer}>
                              {cartCount[med.id] ? (
                                 <View style={styles.counterControl}>
                                    <TouchableOpacity onPress={() => updateCart(med.id, -1)} style={styles.countBtn}>
                                       <Minus size={14} color="#e74c3c" />
                                    </TouchableOpacity>
                                    <Text style={styles.countText}>{cartCount[med.id]}</Text>
                                    <TouchableOpacity onPress={() => updateCart(med.id, 1)} style={styles.countBtn}>
                                       <Plus size={14} color="#e74c3c" />
                                    </TouchableOpacity>
                                 </View>
                              ) : (
                                 <TouchableOpacity onPress={() => updateCart(med.id, 1)} style={styles.addBtn}>
                                    <Text style={styles.addText}>ADD</Text>
                                 </TouchableOpacity>
                              )}
                           </View>
                        </View>
                     </View>
                  </Animated.View>
               ))}
               {pharmacyItems.filter(med => med.name.toLowerCase().includes(searchQuery.toLowerCase()) || med.brand.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                 <View style={styles.emptySearch}>
                   <Search size={48} color={colors.textMuted} strokeWidth={1} />
                   <Text style={[styles.emptySearchText, { color: colors.textSecondary }]}>No medicines found for "{searchQuery}"</Text>
                 </View>
               )}
            </View>
          </View>
        </View>
      </Animated.ScrollView>

      {/* Floating Cart Button */}
      {Object.values(cartCount).some(v => v > 0) && (
         <Animated.View entering={FadeInDown} style={styles.cartBar}>
            <BlurView intensity={80} tint="dark" style={styles.cartBlur}>
                <View style={styles.cartInfo}>
                   <Text style={styles.cartPrimary}>{Object.values(cartCount).reduce((a,b) => a+b, 0)} Items Added</Text>
                   <Text style={styles.cartSecondary}>Total: ₹450</Text>
                </View>
                <TouchableOpacity onPress={() => router.push('/(tabs)/profile')} style={styles.viewCartBtn}>
                   <Text style={styles.viewCartText}>View Cart</Text>
                   <ChevronRight size={20} color="#fff" />
                </TouchableOpacity>
            </BlurView>
         </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  iconCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' },
  topControls: { position: 'absolute', top: Platform.OS === 'ios' ? 60 : 40, left: 20, zIndex: 100 },
  scrollContent: { paddingBottom: 120 },
  contentOverlay: { marginTop: 240, paddingTop: 60 },
  adeleDecorationRow: {
    position: 'absolute',
    bottom: -50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    zIndex: 20,
  },
  adeleAvatarWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#fff',
    backgroundColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  adeleAvatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  adeleInfoContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 20,
    zIndex: 5,
  },
  adeleName: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '300',
    letterSpacing: 8,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  adeleNumber: {
    color: '#FFD700',
    fontSize: 26,
    fontWeight: '300',
    letterSpacing: 2,
  },
  profileCard: { marginHorizontal: 16, padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  profileHeader: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start', marginBottom: 16 },
  headerTitle: { fontSize: 24, fontWeight: '900', textAlign: 'center' },
  headerSub: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4, justifyContent: 'center' },
  headerSubText: { fontSize: 13, fontWeight: '700' },
  headerBadges: { alignItems: 'flex-end' },
  promoBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff8eb', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, gap: 4, borderWidth: 1, borderColor: '#ffecc7' },
  promoBadgeText: { fontSize: 11, fontWeight: '800', color: '#e67e22' },
  trustBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16 },
  trustText: { fontSize: 12, fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 16 },
  searchBox: { marginBottom: 4 },
  searchContainer: { height: 50, borderRadius: 12, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 10, overflow: 'hidden' },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '600' },

  mainListingSection: { marginTop: 24 },
  uploadCard: { marginHorizontal: 16, borderRadius: 16, overflow: 'hidden', marginBottom: 24 },
  uploadGradient: { flexDirection: 'row', alignItems: 'center', padding: 16, justifyContent: 'space-between' },
  uploadInfo: { flex: 1 },
  uploadTitle: { fontSize: 16, fontWeight: '900', color: '#fff' },
  uploadDesc: { fontSize: 13, fontWeight: '600', color: '#fff', opacity: 0.8 },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 13, fontWeight: '900', letterSpacing: 1.5, opacity: 0.8 },
  catList: { paddingLeft: 16, gap: 20, marginBottom: 32 },
  catItem: { alignItems: 'center', width: 64 },
  catCircle: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  catImg: { width: 32, height: 32 },
  catName: { fontSize: 12, fontWeight: '800' },

  medSection: { paddingHorizontal: 16 },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  medCard: { flexDirection: 'row', padding: 12, borderRadius: 20, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  medImg: { width: 80, height: 80, borderRadius: 12, backgroundColor: '#f9f9f9' },
  medInfo: { flex: 1, marginLeft: 16 },
  medTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  medName: { fontSize: 17, fontWeight: '900' },
  medBadge: { backgroundColor: '#f1f1f1', paddingHorizontal: 4, paddingVertical: 2, borderRadius: 4 },
  medBadgeText: { fontSize: 8, fontWeight: '900', color: '#666' },
  medBrand: { fontSize: 13, fontWeight: '700', marginTop: 4 },
  medFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  medPrice: { fontSize: 18, fontWeight: '900' },
  addBtnContainer: { width: 90 },
  addBtn: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#eee', borderRadius: 10, height: 40, justifyContent: 'center', alignItems: 'center' },
  addText: { color: '#e74c3c', fontSize: 15, fontWeight: '900' },
  counterControl: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', borderWidth: 1, borderColor: '#e74c3c', borderRadius: 10, height: 40, paddingHorizontal: 8 },
  countBtn: { padding: 4 },
  countText: { fontSize: 16, fontWeight: '900', color: '#e74c3c' },

  cartBar: { position: 'absolute', bottom: 30, left: 20, right: 20, height: 80, borderRadius: 20, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  cartBlur: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, justifyContent: 'space-between', backgroundColor: 'rgba(0,0,0,0.85)' },
  cartInfo: { flex: 1 },
  cartPrimary: { color: '#fff', fontSize: 16, fontWeight: '900' },
  cartSecondary: { color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: '600', marginTop: 2 },
  viewCartBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  viewCartText: { color: '#fff', fontSize: 16, fontWeight: '900' },
  emptySearch: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  emptySearchText: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    opacity: 0.7,
  },
});
