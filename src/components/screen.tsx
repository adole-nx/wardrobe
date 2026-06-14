import type { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ScreenProps = {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  scroll?: boolean;
  right?: ReactNode;
};

export function Screen({ children, title, subtitle, scroll = true, right }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const Body = scroll ? ScrollView : View;

  return (
    <View className="flex-1 bg-canvas" style={{ paddingTop: insets.top }}>
      {title ? (
        <View className="flex-row items-center justify-between px-5 pb-3 pt-2">
          <View className="flex-1">
            <Text className="text-[26px] text-ink" style={{ fontFamily: 'Inter_700Bold' }}>
              {title}
            </Text>
            {subtitle ? (
              <Text className="mt-0.5 text-[14px] text-muted" style={{ fontFamily: 'Inter_400Regular' }}>
                {subtitle}
              </Text>
            ) : null}
          </View>
          {right}
        </View>
      ) : null}
      <Body
        {...(scroll
          ? { contentContainerStyle: { padding: 20, paddingBottom: 32 }, showsVerticalScrollIndicator: false }
          : { className: 'flex-1' })}>
        {children}
      </Body>
    </View>
  );
}
