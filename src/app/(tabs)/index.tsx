import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { palette } from '@/constants/tokens';
import { useAuth } from '@/lib/auth-context';

function QuickAction({
  icon,
  title,
  caption,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  caption: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-1 rounded-card border border-line bg-surface p-4 active:opacity-80">
      <View className="h-10 w-10 items-center justify-center rounded-control bg-accent-soft">
        <Ionicons name={icon} size={20} color={palette.accent} />
      </View>
      <Text className="mt-3 text-[15px] text-ink" style={{ fontFamily: 'Inter_600SemiBold' }}>
        {title}
      </Text>
      <Text className="mt-0.5 text-[13px] text-muted" style={{ fontFamily: 'Inter_400Regular' }}>
        {caption}
      </Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const firstName = user?.displayName?.trim().split(' ')[0];

  return (
    <Screen
      title={firstName ? `Hi, ${firstName}` : 'Good morning'}
      subtitle="Let's plan today's fit."
      right={
        <Pressable
          onPress={signOut}
          accessibilityRole="button"
          accessibilityLabel="Sign out"
          className="h-10 w-10 items-center justify-center rounded-control border border-line bg-surface active:opacity-80">
          <Ionicons name="log-out-outline" size={20} color={palette.ink} />
        </Pressable>
      }>
      {/* Today's fit hero */}
      <LinearGradient
        colors={['#1F2128', '#16181D']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ borderRadius: 16, padding: 20 }}>
        <View className="flex-row items-center justify-between">
          <Text className="text-[13px] text-white/70" style={{ fontFamily: 'Inter_500Medium' }}>
            TODAY'S FIT
          </Text>
          <View className="flex-row items-center gap-1.5 rounded-pill bg-white/10 px-2.5 py-1">
            <Ionicons name="partly-sunny-outline" size={14} color="#FFFFFF" />
            <Text className="text-[12px] text-white" style={{ fontFamily: 'Inter_500Medium' }}>
              18° · Cloudy
            </Text>
          </View>
        </View>
        <Text className="mt-4 text-[22px] text-white" style={{ fontFamily: 'Inter_700Bold' }}>
          Light hoodie weather
        </Text>
        <Text className="mt-1 text-[14px] text-white/70" style={{ fontFamily: 'Inter_400Regular' }}>
          Suggestions will appear here once your closet has a few items.
        </Text>
        <Pressable
          onPress={() => router.navigate('/scan')}
          className="mt-5 h-11 flex-row items-center justify-center gap-2 rounded-control bg-white active:opacity-90">
          <Ionicons name="scan-outline" size={18} color={palette.ink} />
          <Text className="text-[15px] text-ink" style={{ fontFamily: 'Inter_600SemiBold' }}>
            Scan your first item
          </Text>
        </Pressable>
      </LinearGradient>

      {/* Quick actions */}
      <Text
        className="mb-3 mt-7 text-[13px] uppercase tracking-wide text-faint"
        style={{ fontFamily: 'Inter_600SemiBold' }}>
        Quick actions
      </Text>
      <View className="flex-row gap-3">
        <QuickAction
          icon="shirt-outline"
          title="My closet"
          caption="Browse your items"
          onPress={() => router.navigate('/closet')}
        />
        <QuickAction
          icon="body-outline"
          title="Studio"
          caption="Dress your avatar"
          onPress={() => router.navigate('/studio')}
        />
      </View>
      <View className="mt-3 flex-row gap-3">
        <QuickAction
          icon="people-outline"
          title="Friends"
          caption="Rate & vote on fits"
          onPress={() => router.navigate('/')}
        />
        <QuickAction
          icon="bag-handle-outline"
          title="Shop"
          caption="New Sabbath picks"
          onPress={() => router.navigate('/shop')}
        />
      </View>
    </Screen>
  );
}
