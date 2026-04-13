import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  FadeIn,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';

interface HeaderProps {
  title: string;
  subtitle?: string;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
  hideText?: boolean;
}

export default function PremiumHeader({
  title,
  subtitle,
  leftAction,
  rightAction,
  hideText = false,
}: HeaderProps) {
  const insets = useSafeAreaInsets();
  const { isDark, colors } = useTheme();
  const titleY = useSharedValue(20);
  const titleOpacity = useSharedValue(0);

  useEffect(() => {
    titleY.value = withDelay(100, withSpring(0, { damping: 15, stiffness: 120 }));
    titleOpacity.value = withDelay(100, withSpring(1));
  }, []);

  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: titleY.value }],
    opacity: titleOpacity.value,
  }));

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <BlurView
        pointerEvents="none"
        intensity={isDark ? 75 : 90}
        tint={isDark ? 'dark' : 'light'}
        style={StyleSheet.absoluteFillObject}
      />
      <LinearGradient
        pointerEvents="none"
        colors={
          isDark
            ? ['rgba(9, 9, 19, 0.9)', 'rgba(9, 9, 19, 0.66)']
            : ['rgba(255, 255, 255, 0.92)', 'rgba(252, 253, 255, 0.75)']
        }
        style={StyleSheet.absoluteFillObject}
      />
      <LinearGradient
        pointerEvents="none"
        colors={
          isDark
            ? ['rgba(255,255,255,0.12)', 'rgba(255,255,255,0)']
            : ['rgba(255,255,255,0.85)', 'rgba(255,255,255,0)']
        }
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.specular}
      />

      <View style={styles.inner}>
        <View style={styles.left}>
          {leftAction && <View style={styles.leftAction}>{leftAction}</View>}
          {!hideText && (
            <Animated.View style={titleStyle}>
              <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
              {subtitle && (
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
              )}
            </Animated.View>
          )}
        </View>
        {rightAction && <View>{rightAction}</View>}
      </View>

      {/* Bottom border glow */}
      <LinearGradient
        pointerEvents="none"
        colors={['transparent', colors.accentSoft, 'transparent']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.borderGlow}
      />
      <View
        pointerEvents="none"
        style={[
          styles.edgeBorder,
          {
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.75)',
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 12,
    minHeight: 52,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftAction: {
    marginRight: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
  },
  borderGlow: {
    height: 1,
    width: '100%',
  },
  specular: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 20,
  },
  edgeBorder: {
    position: 'absolute',
    left: 8,
    right: 8,
    top: 6,
    bottom: 2,
    borderWidth: 1,
    borderRadius: 18,
  },
});
