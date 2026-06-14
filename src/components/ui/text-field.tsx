import { Text, TextInput, View, type TextInputProps } from 'react-native';

import { palette } from '@/constants/tokens';

type TextFieldProps = TextInputProps & {
  label: string;
  error?: string;
};

export function TextField({ label, error, ...rest }: TextFieldProps) {
  return (
    <View className="gap-1.5">
      <Text className="text-[13px] text-ink-soft" style={{ fontFamily: 'Inter_500Medium' }}>
        {label}
      </Text>
      <TextInput
        placeholderTextColor={palette.faint}
        className={`h-12 rounded-control border bg-surface px-4 text-[15px] text-ink ${
          error ? 'border-danger' : 'border-line'
        }`}
        style={{ fontFamily: 'Inter_400Regular' }}
        {...rest}
      />
      {error ? (
        <Text className="text-[12px] text-danger" style={{ fontFamily: 'Inter_400Regular' }}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}
