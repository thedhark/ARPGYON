import React, { useEffect } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Dimensions,
  Platform,
} from 'react-native';
import { Tabs, usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Home,
  Search,
  Sparkles,
  Building2,
  LayoutGrid,
} from 'lucide-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

const { width } = Dimensions.get('window');

const TABS = [
  { name: 'index', label: 'Home', Icon: Home },
  { name: 'explore', label: 'Search', Icon: Search },
  { name: 'messages', label: 'Messages', Icon: Sparkles },
  { name: 'activity', label: 'Business', Icon: Building2 },
  { name: 'profiles', label: 'Jobs', Icon: LayoutGrid },
];

const CAPSULE_WIDTH = width * 0.88;
const CAPSULE_HEIGHT = 68;
const TAB_WIDTH = CAPSULE_WIDTH / TABS.length;

function ReactiveTabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets();
  const { isDark, colors } = useTheme();

  const indicatorX = useSharedValue(0);
  const indicatorScale = useSharedValue(1);

  useEffect(() => {
    indicatorX.value = withSpring(state.index * TAB_WIDTH, {
      damping: 18,
      stiffness: 180,
      mass: 0.8,
    });
    indicatorScale.value = withSpring(1, {
      damping: 12,
      stiffness: 200,
    });
  }, [state.index]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: indicatorX.value + (TAB_WIDTH - 44) / 2 },
      { scale: indicatorScale.value },
    ],
  }));

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Platform.OS === 'ios' ? insets.bottom : 16 },
      ]}
      pointerEvents="box-none"
    >
      <View style={styles.capsule}>
        {/* Glass backdrop */}
        <BlurView
          intensity={isDark ? 78 : 92}
          tint={isDark ? 'dark' : 'light'}
          style={StyleSheet.absoluteFillObject}
        />

        {/* Glass overlay */}
        <LinearGradient
          colors={
            isDark
              ? ['rgba(22, 24, 44, 0.7)', 'rgba(10, 12, 26, 0.8)']
              : ['rgba(255, 255, 255, 0.86)', 'rgba(245, 249, 255, 0.7)']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
        <LinearGradient
          colors={
            isDark
              ? ['rgba(255,255,255,0.16)', 'rgba(255,255,255,0)']
              : ['rgba(255,255,255,0.95)', 'rgba(255,255,255,0)']
          }
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.specularTop}
        />

        {/* Animated active indicator */}
        <Animated.View style={[styles.indicator, indicatorStyle]}>
          <LinearGradient
            colors={[colors.accent, colors.accentLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.indicatorGradient}
          />
        </Animated.View>

        {/* Tab icons */}
        <View style={styles.tabRow}>
          {state.routes.map((route: any, index: number) => {
            const tab = TABS.find((t) => t.name === route.name);
            if (!tab) return null;

            const isActive = state.index === index;

            return (
              <TabButton
                key={route.key}
                tab={tab}
                isActive={isActive}
                isDark={isDark}
                colors={colors}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  const event = navigation.emit({
                    type: 'tabPress',
                    target: route.key,
                  });
                  if (!event.defaultPrevented) {
                    navigation.navigate(route.name);
                  }
                }}
              />
            );
          })}
        </View>

        {/* Top specular rim */}
        <View
          style={[
            styles.rimTop,
            {
              backgroundColor: isDark
                ? 'rgba(255,255,255,0.12)'
                : 'rgba(255,255,255,0.75)',
            },
          ]}
        />
        <View
          style={[
            styles.innerBorder,
            {
              borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.82)',
            },
          ]}
        />
      </View>
    </View>
  );
}

function TabButton({
  tab,
  isActive,
  isDark,
  colors,
  onPress,
}: {
  tab: (typeof TABS)[0];
  isActive: boolean;
  isDark: boolean;
  colors: any;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(isActive ? 1.15 : 1, {
      damping: 12,
      stiffness: 150,
    });
    translateY.value = withSpring(isActive ? -2 : 0, {
      damping: 12,
      stiffness: 150,
    });
  }, [isActive]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateY: translateY.value }],
  }));

  const Icon = tab.Icon;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.tabButton}
    >
      <Animated.View style={animatedStyle}>
        <Icon
          size={22}
          color={
            isActive
              ? '#ffffff'
              : isDark
              ? 'rgba(255,255,255,0.35)'
              : 'rgba(0,0,0,0.35)'
          }
          strokeWidth={isActive ? 2.5 : 1.8}
        />
      </Animated.View>
    </TouchableOpacity>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <ReactiveTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="messages" />
      <Tabs.Screen name="activity" />
      <Tabs.Screen name="profiles" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    backgroundColor: 'transparent',
    zIndex: 1000,
  },
  capsule: {
    width: CAPSULE_WIDTH,
    height: CAPSULE_HEIGHT,
    borderRadius: CAPSULE_HEIGHT / 2,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    shadowColor: '#090c18',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.34,
    shadowRadius: 28,
    elevation: 28,
  },
  indicator: {
    position: 'absolute',
    top: 10,
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
  },
  indicatorGradient: {
    flex: 1,
    borderRadius: 22,
  },
  tabRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: 8,
  },
  tabButton: {
    width: TAB_WIDTH,
    height: CAPSULE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rimTop: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: 1,
  },
  specularTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 22,
  },
  innerBorder: {
    position: 'absolute',
    left: 6,
    right: 6,
    top: 6,
    bottom: 6,
    borderRadius: CAPSULE_HEIGHT / 2,
    borderWidth: 1,
  },
});
