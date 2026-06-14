import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette } from '@/constants/tokens';

type IconName = keyof typeof Ionicons.glyphMap;
type TabRoute = BottomTabBarProps['state']['routes'][number];

const ICONS: Record<string, { active: IconName; inactive: IconName; label: string }> = {
  index: { active: 'home', inactive: 'home-outline', label: 'Home' },
  closet: { active: 'shirt', inactive: 'shirt-outline', label: 'Closet' },
  scan: { active: 'scan', inactive: 'scan', label: 'Scan' },
  studio: { active: 'body', inactive: 'body-outline', label: 'Studio' },
  shop: { active: 'bag-handle', inactive: 'bag-handle-outline', label: 'Shop' },
};

export function WardrobeTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-row items-end border-t border-line bg-surface px-2"
      style={{ paddingBottom: Math.max(insets.bottom, 10), paddingTop: 8 }}>
      {state.routes.map((route: TabRoute, index: number) => {
        const isFocused = state.index === index;
        const config = ICONS[route.name] ?? ICONS.index;
        const isScan = route.name === 'scan';

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        if (isScan) {
          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              className="flex-1 items-center"
              accessibilityRole="button"
              accessibilityLabel="Scan a clothing item">
              <View
                className="-mt-7 h-14 w-14 items-center justify-center rounded-full bg-ink"
                style={{
                  shadowColor: palette.ink,
                  shadowOpacity: 0.28,
                  shadowRadius: 10,
                  shadowOffset: { width: 0, height: 5 },
                  elevation: 8,
                }}>
                <Ionicons name="scan-outline" size={26} color={palette.white} />
              </View>
              <Text
                className="mt-1 text-[11px]"
                style={{ fontFamily: 'Inter_600SemiBold', color: palette.ink }}>
                Scan
              </Text>
            </Pressable>
          );
        }

        const color = isFocused ? palette.accent : palette.faint;
        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            className="flex-1 items-center justify-end py-1"
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={config.label}>
            <Ionicons
              name={isFocused ? config.active : config.inactive}
              size={24}
              color={color}
            />
            <Text
              className="mt-1 text-[11px]"
              style={{
                fontFamily: isFocused ? 'Inter_600SemiBold' : 'Inter_500Medium',
                color,
              }}>
              {config.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
