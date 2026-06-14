import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { AuthScaffold } from '@/components/auth-scaffold';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { palette } from '@/constants/tokens';
import { authErrorMessage, useAuth } from '@/lib/auth-context';

export default function SignInScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit() {
    if (submitting) return;
    setError(null);
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    setSubmitting(true);
    try {
      await signIn(email, password);
      // No manual navigation: the root guard swaps to (tabs) once user updates.
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthScaffold
      title="Welcome back"
      subtitle="Sign in to your closet."
      footer={
        <View className="flex-row items-center justify-center gap-1">
          <Text className="text-[14px] text-muted" style={{ fontFamily: 'Inter_400Regular' }}>
            New here?
          </Text>
          <Link
            href="/sign-up"
            style={{ color: palette.accent, fontFamily: 'Inter_600SemiBold', fontSize: 14 }}>
            Create an account
          </Link>
        </View>
      }>
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        keyboardType="email-address"
        textContentType="emailAddress"
      />
      <TextField
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="Your password"
        secureTextEntry
        autoComplete="password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={onSubmit}
      />

      <Link
        href="/reset-password"
        style={{
          alignSelf: 'flex-end',
          color: palette.muted,
          fontFamily: 'Inter_500Medium',
          fontSize: 13,
        }}>
        Forgot password?
      </Link>

      {error ? (
        <Text className="text-[13px] text-danger" style={{ fontFamily: 'Inter_400Regular' }}>
          {error}
        </Text>
      ) : null}

      <Button
        label={submitting ? 'Signing in…' : 'Sign in'}
        onPress={onSubmit}
        disabled={submitting}
        style={{ opacity: submitting ? 0.6 : 1 }}
      />
    </AuthScaffold>
  );
}
