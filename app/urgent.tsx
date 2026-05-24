import React, { useEffect, useMemo, useState } from 'react';
import {
  Dimensions,
  Linking,
  Platform,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import * as Haptics from 'expo-haptics';
import Animated, {
  FadeInDown,
  FadeInRight,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import {
  ArrowLeft,
  Clock3,
  ChevronDown,
  ChevronUp,
  Hospital,
  MapPin,
  Navigation,
  Phone,
  ShieldAlert,
  Stethoscope,
  Users,
  MessageSquare,
  Star,
  Zap,
} from 'lucide-react-native';
import MapComponent from '@/components/MapComponent';
import { useTheme } from '@/hooks/useTheme';

const { height } = Dimensions.get('window');

type EmergencyFacility = {
  id: string;
  name: string;
  area: string;
  phone: string;
  eta: string;
  openLabel: string;
  latitude: number;
  longitude: number;
  specialties: string;
};

type VolunteerResponder = {
  id: string;
  name: string;
  role: string;
  phone: string;
  eta: string;
  status: string;
};

const TIRUPATI_CENTER = {
  latitude: 13.6288,
  longitude: 79.4192,
};

const EMERGENCY_FACILITIES: EmergencyFacility[] = [
  {
    id: 'svims',
    name: 'SVIMS Emergency Block',
    area: 'Alipiri Road',
    phone: '+918888000111',
    eta: '6 min',
    openLabel: '24/7 trauma desk',
    latitude: 13.6405,
    longitude: 79.408,
    specialties: 'Trauma, ICU, stroke response',
  },
  {
    id: 'ruia',
    name: 'Ruia Government Hospital',
    area: 'KT Road',
    phone: '+918888000112',
    eta: '9 min',
    openLabel: 'Emergency admissions active',
    latitude: 13.6356,
    longitude: 79.4239,
    specialties: 'Emergency medicine, surgery',
  },
  {
    id: 'apollo',
    name: 'Apollo Clinic Tirupati',
    area: 'Air Bypass Road',
    phone: '+918888000113',
    eta: '11 min',
    openLabel: 'Priority triage ready',
    latitude: 13.6202,
    longitude: 79.4346,
    specialties: 'Cardiac response, diagnostics',
  },
  {
    id: 'sims',
    name: 'Sims Hospital Care Point',
    area: 'Mangalam',
    phone: '+918888000114',
    eta: '14 min',
    openLabel: 'Ambulance handoff desk',
    latitude: 13.6078,
    longitude: 79.4361,
    specialties: 'General emergency, imaging',
  },
];

const VOLUNTEER_RESPONDERS: VolunteerResponder[] = [
  {
    id: 'vol-1',
    name: 'Dr. Harini Reddy',
    role: 'Volunteer ER Doctor',
    phone: '+918888000201',
    eta: 'Calls in under 1 min',
    status: 'On-call now',
  },
  {
    id: 'vol-2',
    name: 'Naveen Kumar',
    role: 'Field Volunteer',
    phone: '+918888000202',
    eta: 'Walking support in 8 min',
    status: 'Near your location',
  },
  {
    id: 'vol-3',
    name: 'Dr. S. Venkatesh',
    role: 'Trauma Support',
    phone: '+918888000203',
    eta: 'Voice triage in 2 min',
    status: 'Volunteer doctor active',
  },
];

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

function distanceInKm(
  from: { latitude: number; longitude: number },
  to: { latitude: number; longitude: number }
) {
  const earthRadiusKm = 6371;
  const dLat = toRadians(to.latitude - from.latitude);
  const dLon = toRadians(to.longitude - from.longitude);
  const lat1 = toRadians(from.latitude);
  const lat2 = toRadians(to.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * c;
}

export default function UrgentScreen() {
  const { colors } = useTheme();
  const [sheetOpen, setSheetOpen] = useState(true);
  const [currentLocation, setCurrentLocation] = useState(TIRUPATI_CENTER);
  const [locationLabel, setLocationLabel] = useState('Tirupati');
  const [locationState, setLocationState] = useState('Finding your current location');

  useEffect(() => {
    let mounted = true;

    async function loadLocation() {
      try {
        const permission = await Location.requestForegroundPermissionsAsync();
        if (permission.status !== 'granted') {
          if (mounted) {
            setLocationState('Location permission denied, showing Tirupati emergency network');
          }
          return;
        }

        const position = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        const nearbyPlace = await Location.reverseGeocodeAsync(coords);
        const place = nearbyPlace[0];
        const label =
          place?.district || place?.subregion || place?.city || place?.street || 'Your location';

        if (mounted) {
          setCurrentLocation(coords);
          setLocationLabel(label);
          setLocationState('Current location active');
        }
      } catch {
        if (mounted) {
          setLocationState('Using Tirupati emergency fallback');
        }
      }
    }

    loadLocation();
    return () => {
      mounted = false;
    };
  }, []);

  const sortedFacilities = useMemo(() => {
    return EMERGENCY_FACILITIES.map((facility) => {
      const km = distanceInKm(currentLocation, {
        latitude: facility.latitude,
        longitude: facility.longitude,
      });

      return {
        ...facility,
        distanceKm: km,
        distanceLabel: `${km.toFixed(1)} km away`,
      };
    }).sort((a, b) => a.distanceKm - b.distanceKm);
  }, [currentLocation]);

  const markers = useMemo(
    () =>
      sortedFacilities.map((facility) => ({
        id: facility.id,
        latitude: facility.latitude,
        longitude: facility.longitude,
        title: facility.name,
        isEmergency: true,
      })),
    [sortedFacilities]
  );

  const region = useMemo(
    () => ({
      latitude: currentLocation.latitude,
      longitude: currentLocation.longitude,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    }),
    [currentLocation]
  );

  const topFacilities = sortedFacilities.slice(0, 3);



  const callNumber = async (phone: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await Linking.openURL(`tel:${phone}`);
  };



  const [selectedVolunteer, setSelectedVolunteer] = useState<VolunteerResponder | null>(null);
  const [activeTab, setActiveTab] = useState<'hospitals' | 'volunteers'>('hospitals');

  const toggleSheet = () => {
    Haptics.selectionAsync();
    setSheetOpen((value) => !value);
  };

  // SOS Pulse Animation
  const pulseValue = useSharedValue(0);
  useEffect(() => {
    pulseValue.value = withRepeat(
      withTiming(1, { duration: 1500 }),
      -1,
      false
    );
  }, []);



  const animatedMarkerStyle = useAnimatedStyle(() => {
    const scale = interpolate(pulseValue.value, [0, 1], [1, 2]);
    const opacity = interpolate(pulseValue.value, [0, 1], [0.6, 0]);
    return {
      transform: [{ scale }],
      opacity,
    };
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.mapContainer}>
        <MapComponent
          key={`${region.latitude.toFixed(3)}-${region.longitude.toFixed(3)}`}
          region={region}
          markers={markers}
          onMarkerPress={(marker: { title?: string }) => {
            if (marker.title) {
              setLocationState(`Viewing ${marker.title}`);
            }
          }}
          customMarkerRenderer={() => (
            <View style={styles.pulseContainer}>
              <Animated.View style={[styles.pulse, animatedMarkerStyle]} />
              <View style={styles.markerCore}>
                <ShieldAlert size={14} color="#fff" />
              </View>
            </View>
          )}
        />
      </View>

      <Animated.View 
        entering={FadeInUp.delay(300).springify()}
        style={[
          styles.communityRadar,
          { bottom: sheetOpen ? height * 0.6 + 20 : 140 }
        ]}
      >
        <TouchableOpacity 
          style={styles.radarPill}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            router.push('/volunteers');
          }}
        >
          <View style={styles.avatarStack}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=100&auto=format&fit=crop' }} 
              style={[styles.avatarMini, { zIndex: 3 }]} 
            />
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=100&auto=format&fit=crop' }} 
              style={[styles.avatarMini, { marginLeft: -12, zIndex: 2 }]} 
            />
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=100&auto=format&fit=crop' }} 
              style={[styles.avatarMini, { marginLeft: -12, zIndex: 1 }]} 
            />
          </View>
          <Text style={styles.radarText}>
            <Text style={{ fontWeight: '900' }}>333+</Text> Volunteers Active
          </Text>
          <ArrowLeft size={14} color="#fff" style={{ transform: [{ rotate: '180deg' }] }} />
        </TouchableOpacity>
      </Animated.View>

      {selectedVolunteer && (
        <View style={styles.profileOverlay}>
          <TouchableOpacity 
            style={styles.profileOverlayClose} 
            activeOpacity={1} 
            onPress={() => setSelectedVolunteer(null)}
          />
          <Animated.View 
            entering={FadeInUp.springify()} 
            style={styles.profileSheet}
          >
            <View style={styles.profileSheetHandle} />
            
            <View style={styles.profileHeader}>
              <View style={styles.profileAvatarLarge}>
                {selectedVolunteer.role.toLowerCase().includes('doctor') ? (
                  <Stethoscope size={32} color="#fff" />
                ) : (
                  <Users size={32} color="#fff" />
                )}
                <View style={styles.verifiedBadge}>
                  <ShieldAlert size={12} color="#fff" />
                </View>
              </View>
              
              <Text style={styles.profileName}>{selectedVolunteer.name}</Text>
              <View style={styles.profileRoleBadge}>
                <Text style={styles.profileRoleText}>{selectedVolunteer.role}</Text>
              </View>
            </View>

            <View style={styles.profileStats}>
              <View style={styles.profileStatItem}>
                <Text style={styles.profileStatValue}>142</Text>
                <Text style={styles.profileStatLabel}>Assists</Text>
              </View>
              <View style={[styles.profileStatItem, styles.profileStatBorder]}>
                <View style={styles.ratingRow}>
                  <Text style={styles.profileStatValue}>4.9</Text>
                  <Star size={14} color="#f5b84b" fill="#f5b84b" />
                </View>
                <Text style={styles.profileStatLabel}>Rating</Text>
              </View>
              <View style={styles.profileStatItem}>
                <View style={styles.ratingRow}>
                  <Zap size={14} color="#12b886" />
                  <Text style={styles.profileStatValue}>{selectedVolunteer.eta.split(' ')[0]}m</Text>
                </View>
                <Text style={styles.profileStatLabel}>Speed</Text>
              </View>
            </View>

            <Text style={styles.profileBio}>
              Certified first responder with advanced trauma support training. Locally verified to provide immediate assistance.
            </Text>

            <View style={styles.profileActions}>
              <TouchableOpacity 
                style={[styles.profileActionBtn, { backgroundColor: '#12b886' }]}
                onPress={() => callNumber(selectedVolunteer.phone)}
              >
                <Phone size={20} color="#fff" />
                <Text style={styles.profileActionText}>Voice Call</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.profileActionBtn, { backgroundColor: '#0a84ff' }]}
                onPress={() => router.push('/(tabs)/messages')}
              >
                <MessageSquare size={20} color="#fff" />
                <Text style={styles.profileActionText}>Chat Now</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.profileCloseBtn}
              onPress={() => setSelectedVolunteer(null)}
            >
              <Text style={styles.profileCloseText}>Dismiss</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      )}



      <Animated.View
        entering={FadeInUp.springify()}
        style={[
          styles.bottomSheet,
          {
            backgroundColor: colors.surface,
            height: sheetOpen ? height * 0.6 : 120,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.sheetHandleWrap}
          onPress={toggleSheet}
          activeOpacity={0.85}
        >
          <View style={[styles.sheetHandle, { backgroundColor: colors.border }]} />
        </TouchableOpacity>

        <View style={styles.sheetTopBar}>
          <View style={styles.sheetTopCopy}>
            <Text style={[styles.sheetTopTitle, { color: colors.text }]}>
              Emergency Centers
            </Text>
            <Text style={[styles.sheetTopSubtitle, { color: colors.textSecondary }]}>
              Tirupati Network Active
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.sheetCollapseBtn, { backgroundColor: colors.border }]}
            onPress={toggleSheet}
          >
            {sheetOpen ? (
              <ChevronDown size={18} color={colors.text} />
            ) : (
              <ChevronUp size={18} color={colors.text} />
            )}
          </TouchableOpacity>
        </View>

        {/* Segmented activeTab Switcher */}
        {sheetOpen && (
          <View style={styles.tabContainer}>
            <TouchableOpacity 
              style={[styles.tabButton, activeTab === 'hospitals' && { backgroundColor: colors.accent }]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setActiveTab('hospitals');
              }}
            >
              <Hospital size={14} color={activeTab === 'hospitals' ? '#fff' : colors.textSecondary} />
              <Text style={[styles.tabButtonText, { color: activeTab === 'hospitals' ? '#fff' : colors.textSecondary }]}>Hospitals & ER</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.tabButton, activeTab === 'volunteers' && { backgroundColor: colors.accent }]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setActiveTab('volunteers');
              }}
            >
              <Users size={14} color={activeTab === 'volunteers' ? '#fff' : colors.textSecondary} />
              <Text style={[styles.tabButtonText, { color: activeTab === 'volunteers' ? '#fff' : colors.textSecondary }]}>Volunteers ({VOLUNTEER_RESPONDERS.length})</Text>
            </TouchableOpacity>
          </View>
        )}

        {sheetOpen ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.sheetContent}
          >
            {activeTab === 'hospitals' ? (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Nearby hospitals</Text>
                {topFacilities.map((facility, index) => (
                  <Animated.View
                    key={facility.id}
                    entering={FadeInDown.delay(120 + index * 90).springify()}
                    style={[styles.facilityCard, { borderColor: colors.border }]}
                  >
                    <View style={styles.facilityTop}>
                      <View style={[styles.facilityIcon, { backgroundColor: colors.accent + '14' }]}>
                        <Hospital size={18} color={colors.accent} />
                      </View>

                      <View style={styles.facilityCopy}>
                        <View style={styles.facilityTitleRow}>
                          <Text style={[styles.facilityName, { color: colors.text }]}>{facility.name}</Text>
                          <View style={styles.liveTag}>
                            <Text style={styles.liveTagText}>ACTIVE</Text>
                          </View>
                        </View>
                        <Text style={[styles.facilityArea, { color: colors.textSecondary }]}>
                          {facility.area} • Open & Staffed
                        </Text>
                        <View style={styles.humanContext}>
                          <Clock3 size={10} color={colors.textMuted} />
                          <Text style={[styles.humanContextText, { color: colors.textMuted }]}>
                            Estimated wait: <Text style={{ color: '#f04438', fontWeight: '700' }}>8-10 mins</Text>
                          </Text>
                        </View>
                      </View>
                    </View>

                    <View style={styles.metaRow}>
                      <View style={styles.metaPill}>
                        <MapPin size={12} color="#f04438" />
                        <Text style={styles.metaPillText}>{facility.distanceLabel}</Text>
                      </View>
                      <View style={[styles.metaPill, { backgroundColor: colors.accent + '12' }]}>
                        <Navigation size={12} color={colors.accent} />
                        <Text style={[styles.metaPillText, { color: colors.accent }]}>Fastest route active</Text>
                      </View>
                    </View>

                    <View style={styles.actionRow}>
                      <TouchableOpacity
                        style={[styles.actionBtn, { backgroundColor: colors.accent }]}
                        onPress={() => {
                          Haptics.selectionAsync();
                          setLocationState(`Navigating you to ${facility.name}`);
                        }}
                      >
                        <Navigation size={16} color="#fff" />
                        <Text style={[styles.actionBtnText, { color: '#fff' }]}>Start Navigation</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[styles.actionBtn, { backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.border }]}
                        onPress={() => callNumber(facility.phone)}
                      >
                        <Phone size={16} color={colors.text} />
                        <Text style={[styles.actionBtnText, { color: colors.text }]}>Call Desk</Text>
                      </TouchableOpacity>
                    </View>
                  </Animated.View>
                ))}
              </View>
            ) : (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Verified Community Volunteers</Text>
                {VOLUNTEER_RESPONDERS.map((responder, index) => (
                  <Animated.View
                    key={responder.id}
                    entering={FadeInDown.delay(120 + index * 90).springify()}
                  >
                    <TouchableOpacity 
                      style={[styles.volunteerCard, { borderColor: colors.border, backgroundColor: colors.surface }]}
                      activeOpacity={0.9}
                      onPress={() => {
                        Haptics.selectionAsync();
                        setSelectedVolunteer(responder);
                      }}
                    >
                      <View style={styles.volunteerLeft}>
                        <View style={[styles.volunteerAvatar, { backgroundColor: colors.accent + '15' }]}>
                          {responder.role.toLowerCase().includes('doctor') ? (
                            <Stethoscope size={18} color={colors.accent} />
                          ) : (
                            <Users size={18} color={colors.accent} />
                          )}
                        </View>
                        <View style={styles.volunteerCopy}>
                          <Text style={[styles.volunteerName, { color: colors.text }]}>{responder.name}</Text>
                          <Text style={[styles.volunteerRole, { color: colors.textSecondary }]}>{responder.role}</Text>
                          <Text style={[styles.volunteerStatus, { color: '#12b886', fontWeight: '800' }]}>{responder.status} • {responder.eta}</Text>
                        </View>
                      </View>
                      
                      <TouchableOpacity 
                        style={[styles.callChip, { backgroundColor: '#12b886' }]} 
                        onPress={() => callNumber(responder.phone)}
                      >
                        <Phone size={18} color="#fff" />
                      </TouchableOpacity>
                    </TouchableOpacity>
                  </Animated.View>
                ))}
              </View>
            )}

          </ScrollView>
        ) : (
          <View style={styles.collapsedRow}>
            <View style={styles.collapsedLeft}>
              <View style={styles.liveDotSmall} />
              <Text style={[styles.collapsedText, { color: colors.text }]}>
                {topFacilities[0]?.name ?? 'Nearest facility'} active
              </Text>
            </View>
            <TouchableOpacity style={styles.collapsedCall} onPress={() => callNumber('+91108')}>
              <Phone size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  mapContainer: { flex: 1 },

  joinText: {
    color: '#344054',
    fontSize: 9,
    fontWeight: '800',
    textAlign: 'center',
  },
  communityRadar: {
    position: 'absolute',
    left: 18,
    right: 18,
    zIndex: 20,
    alignItems: 'center',
  },
  radarPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(7, 17, 20, 0.85)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  radarLive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#12b886',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarPulse: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: 'rgba(18, 184, 134, 0.4)',
  },
  radarText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 4,
  },
  avatarMini: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    justifyContent: 'flex-end',
  },
  profileOverlayClose: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  profileSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 44 : 24,
  },
  profileSheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#e4e7ec',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  profileAvatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#12b886',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0a84ff',
    borderWidth: 3,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#101828',
    marginBottom: 8,
  },
  profileRoleBadge: {
    backgroundColor: '#f2f4f7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 99,
  },
  profileRoleText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475467',
  },
  profileStats: {
    flexDirection: 'row',
    backgroundColor: '#f9fafb',
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
  },
  profileStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  profileStatBorder: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#eaecf0',
  },
  profileStatValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#101828',
  },
  profileStatLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#667085',
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  profileBio: {
    fontSize: 14,
    lineHeight: 22,
    color: '#475467',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 10,
  },
  profileActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  profileActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    borderRadius: 18,
  },
  profileActionText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  profileCloseBtn: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  profileCloseText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#667085',
  },

  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -12 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 24,
  },
  sheetHandleWrap: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 999,
  },
  sheetTopBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  sheetTopCopy: {
    flex: 1,
  },
  sheetTopTitle: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  sheetTopSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
    marginTop: 4,
  },
  sheetCollapseBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheetContent: {
    paddingBottom: 34,
  },
  snapshotRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  snapshotCard: {
    borderRadius: 24,
    padding: 20,
    minHeight: 120,
    justifyContent: 'space-between',
  },
  snapshotCardSmall: {
    flex: 1,
    borderRadius: 18,
    padding: 12,
    justifyContent: 'center',
  },
  snapshotIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  snapshotValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
  },
  snapshotLabel: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  snapshotValueSmall: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 4,
  },
  snapshotLabelSmall: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    fontWeight: '600',
  },
  safetyStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 22,
    backgroundColor: '#fff',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  safetyIconBg: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: '#f04438',
    justifyContent: 'center',
    alignItems: 'center',
  },
  safetyText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
    color: '#344054',
  },
  facilityTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  liveTag: {
    backgroundColor: '#ecfdf3',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  liveTagText: {
    color: '#027a48',
    fontSize: 9,
    fontWeight: '800',
  },
  humanContext: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  humanContextText: {
    fontSize: 11,
    fontWeight: '500',
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 12,
  },
  facilityCard: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    marginBottom: 12,
  },
  facilityTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  facilityIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  facilityCopy: {
    flex: 1,
  },
  facilityName: {
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 18,
  },
  facilityArea: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  facilitySpecialty: {
    fontSize: 11,
    fontWeight: '500',
    lineHeight: 16,
    marginTop: 5,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginTop: 14,
    marginBottom: 14,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#f0443810',
  },
  metaPillText: {
    color: '#f04438',
    fontSize: 11,
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 14,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '800',
  },
  volunteerCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  volunteerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  volunteerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  volunteerCopy: {
    flex: 1,
  },
  volunteerName: {
    fontSize: 14,
    fontWeight: '800',
  },
  volunteerRole: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 3,
  },
  volunteerStatus: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 4,
  },
  callChip: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  protocolRow: {
    gap: 12,
    paddingRight: 18,
  },
  protocolCard: {
    width: 140,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
  },
  protocolIcon: {
    fontSize: 24,
    marginBottom: 10,
  },
  protocolTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 4,
  },
  protocolDesc: {
    fontSize: 11,
    fontWeight: '500',
    lineHeight: 15,
  },
  collapsedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingTop: 4,
  },
  collapsedLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  collapsedText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
  },
  collapsedCall: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#f04438',
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveDotSmall: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#f04438',
  },
  pulseContainer: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulse: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f04438',
  },
  markerCore: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#f04438',
    borderWidth: 2,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 14,
    padding: 4,
    marginBottom: 16,
    gap: 4,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
  },
  tabButtonText: {
    fontSize: 12,
    fontWeight: '800',
  },
});
