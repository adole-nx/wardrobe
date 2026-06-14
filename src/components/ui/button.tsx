import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, type PressableProps } from 'react-native';

import { palette } from '@/constants/tokens';

type Variant = 'primary' | 'secondary' | 'accent';

type ButtonProps = PressableProps & {
  label: string;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
};

const STYLES: Record<Variant, { container: string; text: string; icon: string }> = {
  // Fashion-premium: ink (near-black) is the default primary action.
  primary: { container: 'bg-ink', text: 'text-white', icon: palette.white },
  secondary: { container: 'bg-surface border border-line', text: 'text-ink', icon: palette.ink },
  accent: { container: 'bg-accent', text: 'text-white', icon: palette.white },
};

export function Button({ label, variant = 'primary', icon, ...rest }: ButtonProps) {
  const s = STYLES[variant];
  return (
    <Pressable
      accessibilityRole="button"
      className={`h-12 flex-row items-center justify-center gap-2 rounded-control px-5 active:opacity-80 ${s.container}`}
      {...rest}>
      {icon ? <Ionicons name={icon} size={18} color={s.icon} /> : null}
      <Text className={`text-[15px] ${s.text}`} style={{ fontFamily: 'Inter_600SemiBold' }}>
        {label}
      </Text>
    </Pressable>
  );
}
