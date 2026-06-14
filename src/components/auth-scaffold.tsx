import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type AuthScaffoldProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  /** Optional row pinned to the bottom (e.g. "New here? Create an account"). */
  footer?: ReactNode;
};

/**
 * Shared frame for the (auth) screens: brand mark, heading, keyboard-aware
 * scroll body, and an optional pinned footer. Mirrors the Screen component's
 * spacing language but without the tab bar / header chrome.
 */
export function AuthScaffold({ title, subtitle, children, footer }: AuthScaffoldProps) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
      className="bg-canvas">
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 40,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 24,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View className="mb-9">
          <Text
            className="text-[12px] uppercase text-accent"
            style={{ fontFamily: 'Inter_600SemiBold', letterSpacing: 2 }}>
            New Sabbath
          </Text>
          <Text className="mt-3 text-[28px] text-ink" style={{ fontFamily: 'Inter_700Bold' }}>
            {title}
          </Text>
          <Text
            className="mt-1.5 text-[15px] leading-[21px] text-muted"
            style={{ fontFamily: 'Inter_400Regular' }}>
            {subtitle}
          </Text>
        </View>

        <View className="gap-4">{children}</View>

        {footer ? <View className="mt-auto pt-8">{footer}</View> : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
