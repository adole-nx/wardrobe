import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { palette } from '@/constants/tokens';

type EmptyStateProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  phase?: string;
};

export function EmptyState({ icon, title, subtitle, phase }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-10">
      <View className="h-20 w-20 items-center justify-center rounded-card bg-accent-soft">
        <Ionicons name={icon} size={34} color={palette.accent} />
      </View>
      <Text
        className="mt-5 text-center text-[20px] text-ink"
        style={{ fontFamily: 'Inter_700Bold' }}>
        {title}
      </Text>
      <Text
        className="mt-2 text-center text-[15px] leading-[21px] text-muted"
        style={{ fontFamily: 'Inter_400Regular' }}>
        {subtitle}
      </Text>
      {phase ? (
        <View className="mt-5 rounded-pill bg-surface-muted px-3 py-1.5">
          <Text className="text-[12px] text-muted" style={{ fontFamily: 'Inter_600SemiBold' }}>
            {phase}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
