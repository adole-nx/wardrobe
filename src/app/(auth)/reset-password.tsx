import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { AuthScaffold } from '@/components/auth-scaffold';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { palette } from '@/constants/tokens';
import { authErrorMessage, useAuth } from '@/lib/auth-context';

export default function ResetPasswordScreen() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit() {
    if (submitting) return;
    setError(null);
    if (!email.trim()) {
      setError('Enter the email for your account.');
      return;
    }
    setSubmitting(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthScaffold
      title="Reset password"
      subtitle="We'll email you a link to set a new password."
      footer={
        <View className="flex-row items-center justify-center gap-1">
          <Text className="text-[14px] text-muted" style={{ fontFamily: 'Inter_400Regular' }}>
            Remembered it?
          </Text>
          <Link
            href="/sign-in"
            style={{ color: palette.accent, fontFamily: 'Inter_600SemiBold', fontSize: 14 }}>
            Back to sign in
          </Link>
        </View>
      }>
      {sent ? (
        <View className="rounded-card border border-line bg-surface p-4">
          <Text className="text-[15px] text-ink" style={{ fontFamily: 'Inter_600SemiBold' }}>
            Check your inbox
          </Text>
          <Text
            className="mt-1 text-[14px] leading-[20px] text-muted"
            style={{ fontFamily: 'Inter_400Regular' }}>
            If an account exists for {email.trim()}, a reset link is on its way.
          </Text>
        </View>
      ) : (
        <>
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
            returnKeyType="go"
            onSubmitEditing={onSubmit}
          />

          {error ? (
            <Text className="text-[13px] text-danger" style={{ fontFamily: 'Inter_400Regular' }}>
              {error}
            </Text>
          ) : null}

          <Button
            label={submitting ? 'Sending…' : 'Send reset link'}
            onPress={onSubmit}
            disabled={submitting}
            style={{ opacity: submitting ? 0.6 : 1 }}
          />
        </>
      )}
    </AuthScaffold>
  );
}
