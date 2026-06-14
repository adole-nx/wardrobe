import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { AuthScaffold } from '@/components/auth-scaffold';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { palette } from '@/constants/tokens';
import { authErrorMessage, useAuth } from '@/lib/auth-context';

export default function SignUpScreen() {
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit() {
    if (submitting) return;
    setError(null);
    if (!email.trim() || !password) {
      setError('Enter your email and a password.');
      return;
    }
    if (password.length < 6) {
      setError('Password should be at least 6 characters.');
      return;
    }
    setSubmitting(true);
    try {
      await signUp(name, email, password);
      // Root guard swaps to (tabs) once the new user signs in automatically.
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthScaffold
      title="Create your account"
      subtitle="Start building your digital closet."
      footer={
        <View className="flex-row items-center justify-center gap-1">
          <Text className="text-[14px] text-muted" style={{ fontFamily: 'Inter_400Regular' }}>
            Already have an account?
          </Text>
          <Link
            href="/sign-in"
            style={{ color: palette.accent, fontFamily: 'Inter_600SemiBold', fontSize: 14 }}>
            Sign in
          </Link>
        </View>
      }>
      <TextField
        label="Name"
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        autoCapitalize="words"
        autoComplete="name"
        textContentType="name"
      />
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
        placeholder="At least 6 characters"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={onSubmit}
      />

      {error ? (
        <Text className="text-[13px] text-danger" style={{ fontFamily: 'Inter_400Regular' }}>
          {error}
        </Text>
      ) : null}

      <Button
        label={submitting ? 'Creating account…' : 'Create account'}
        onPress={onSubmit}
        disabled={submitting}
        style={{ opacity: submitting ? 0.6 : 1 }}
      />
    </AuthScaffold>
  );
}
