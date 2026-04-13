import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ReactiveButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'ghost' | 'outline';
  icon?: React.ReactNode;
  style?: ViewStyle;
  fullWidth?: boolean;
}

export default function ReactiveButton({
  label,
  onPress,
  variant = 'primary',
  icon,
  style,
  fullWidth,
}: ReactiveButtonProps) {
  const { isDark, colors } = useTheme();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 200 });
  };
  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12, stiffness: 180 });
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress?.();
  };

  if (variant === 'primary') {
    return (
      <AnimatedTouchable
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        style={[animStyle, fullWidth && { width: '100%' }, style]}
      >
        <LinearGradient
          colors={[colors.accent, colors.accentLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.primary, fullWidth && { width: '100%' }]}
        >
          {icon && <View style={styles.iconWrap}>{icon}</View>}
          <Text style={styles.primaryLabel}>{label}</Text>
        </LinearGradient>
      </AnimatedTouchable>
    );
  }

  if (variant === 'outline') {
    return (
      <AnimatedTouchable
        activeOpacity={0.8}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        style={[
          animStyle,
          styles.outline,
          { borderColor: colors.accent },
          fullWidth && { width: '100%' },
          style,
        ]}
      >
        {icon && <View style={styles.iconWrap}>{icon}</View>}
        <Text style={[styles.outlineLabel, { color: colors.accent }]}>{label}</Text>
      </AnimatedTouchable>
    );
  }

  // ghost
  return (
    <AnimatedTouchable
      activeOpacity={0.7}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={[
        animStyle,
        styles.ghost,
        { backgroundColor: colors.accentSoft },
        fullWidth && { width: '100%' },
        style,
      ]}
    >
      {icon && <View style={styles.iconWrap}>{icon}</View>}
      <Text style={[styles.ghostLabel, { color: colors.accent }]}>{label}</Text>
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  primary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 16,
  },
  primaryLabel: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  outline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    paddingHorizontal: 28,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  outlineLabel: {
    fontSize: 15,
    fontWeight: '700',
  },
  ghost: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 14,
  },
  ghostLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  iconWrap: {
    marginRight: 8,
  },
});
