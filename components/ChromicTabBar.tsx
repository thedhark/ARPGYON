import React, { useEffect, useMemo } from 'react';
import { Dimensions, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Calendar, HeartPulse, Microscope, Grid, Search, Stethoscope, User } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HORIZONTAL_MARGIN = 12;
const BAR_HORIZONTAL_PADDING = 10;
const FOOTER_MAX_WIDTH = 680;

const TAB_META: Record<string, { icon: any; label: string }> = {
  index: { icon: HeartPulse, label: 'Home' },
  labs: { icon: Microscope, label: 'Labs' },
  'ai-doctor': { icon: Stethoscope, label: 'AI' },
  services: { icon: Grid, label: 'Services' },
  profile: { icon: User, label: 'Profile' },
};

export default function ChromicTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors, isDark } = useTheme();

  const visibleRoutes = state.routes.filter((route) => {
    const { options } = descriptors[route.key];
    return (options as any).href !== null;
  });

  const barWidth = Math.min(SCREEN_WIDTH - HORIZONTAL_MARGIN * 2, FOOTER_MAX_WIDTH);
  const tabWidth = useMemo(
    () => (barWidth - BAR_HORIZONTAL_PADDING * 2) / Math.max(visibleRoutes.length, 1),
    [barWidth, visibleRoutes.length]
  );
  const indicatorWidth = Math.max(tabWidth - 8, 54);
  const translateX = useSharedValue(state.index * tabWidth);

  useEffect(() => {
    translateX.value = withSpring(state.index * tabWidth, {
      damping: 18,
      stiffness: 160,
      mass: 0.9,
    });
  }, [state.index, tabWidth, translateX]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.wrapper}>
      <View pointerEvents="none" style={styles.fogWrap}>
        <LinearGradient
          colors={['rgba(255,255,255,0.28)', 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0)']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.fogCore}
        />
        <LinearGradient
          colors={['rgba(255,255,255,0.14)', 'rgba(255,255,255,0)']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.fogSpread}
        />
      </View>

      <View style={[styles.outerRim, { width: barWidth }]}>
        <LinearGradient
          colors={
            isDark
              ? ['#334155', '#1E293B', '#334155']
              : ['#dce4ee', '#f8fbff', '#dce4ee']
          }
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[StyleSheet.absoluteFillObject, styles.rimGradient]}
        />

        <View style={styles.barBody}>
          <BlurView intensity={26} tint="light" style={StyleSheet.absoluteFillObject} />
          <LinearGradient
            colors={
              isDark
                ? ['#1E293B', '#0F172A', '#1E293B']
                : ['rgba(255,255,255,0.98)', 'rgba(244,247,251,0.96)', 'rgba(232,238,245,0.96)']
            }
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={[StyleSheet.absoluteFillObject, styles.bodyGradient]}
          />
          <LinearGradient
            colors={['rgba(255,255,255,0.75)', 'rgba(255,255,255,0.08)']}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={styles.topGloss}
          />

          <Animated.View
            style={[
              styles.indicator,
              indicatorStyle,
              {
                width: indicatorWidth,
                left: BAR_HORIZONTAL_PADDING + (tabWidth - indicatorWidth) / 2,
                backgroundColor: isDark ? 'rgba(8, 120, 217, 0.24)' : '#d3efff',
                borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.78)',
              },
            ]}
          />

          <View style={styles.tabRow}>
            {visibleRoutes.map((route, index) => {
              const isFocused = state.index === state.routes.indexOf(route);
              const meta = TAB_META[route.name];
              const Icon = meta?.icon;

              const onPress = () => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name);
                }
              };

              return (
                <TouchableOpacity
                  key={route.key}
                  activeOpacity={0.78}
                  onPress={onPress}
                  style={[styles.tabButton, { width: tabWidth }]}
                >
                  <View style={styles.tabContent}>
                    {Icon ? (
                      <Icon
                        size={19}
                        color={isFocused ? colors.accent : colors.textMuted}
                        strokeWidth={isFocused ? 2.45 : 2.1}
                      />
                    ) : null}
                    <Text
                      style={[
                        styles.tabLabel,
                        {
                          color: isFocused ? colors.accent : colors.textMuted,
                          fontWeight: isFocused ? '700' : '600',
                        },
                      ]}
                    >
                      {meta?.label ?? route.name}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: Platform.OS === 'ios' ? 96 : 84,
    paddingHorizontal: HORIZONTAL_MARGIN,
    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: 'transparent',
    zIndex: 999,
  },
  fogWrap: {
    position: 'absolute',
    left: 36,
    right: 36,
    bottom: Platform.OS === 'ios' ? 10 : 2,
    height: 52,
    alignItems: 'center',
    justifyContent: 'flex-start',
    zIndex: 0,
  },
  fogCore: {
    width: '72%',
    height: 28,
    borderRadius: 999,
    opacity: 0.92,
  },
  fogSpread: {
    position: 'absolute',
    top: 8,
    width: '90%',
    height: 44,
    borderRadius: 999,
    opacity: 0.82,
  },
  outerRim: {
    maxWidth: FOOTER_MAX_WIDTH,
    borderRadius: 24,
    padding: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 2,
  },
  rimGradient: {
    borderRadius: 24,
  },
  barBody: {
    position: 'relative',
    height: 64,
    borderRadius: 22,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  bodyGradient: {
    borderRadius: 22,
  },
  topGloss: {
    position: 'absolute',
    top: 0,
    left: 12,
    right: 12,
    height: 14,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
  indicator: {
    position: 'absolute',
    top: 8,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#8dcbf2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 9,
    elevation: 2,
    zIndex: 1,
  },
  tabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: BAR_HORIZONTAL_PADDING,
    zIndex: 10,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabLabel: {
    fontSize: 10,
    letterSpacing: 0,
  },
});
