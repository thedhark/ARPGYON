import { Colors } from '@/constants/theme';
import { useColorScheme } from './useColorScheme';

export function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const colors = isDark ? Colors.dark : Colors.light;
  return { isDark, colors, scheme };
}
