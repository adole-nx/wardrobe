import { Screen } from '@/components/screen';
import { EmptyState } from '@/components/empty-state';

export default function ClosetScreen() {
  return (
    <Screen title="Closet" subtitle="Everything you own, in one place." scroll={false}>
      <EmptyState
        icon="shirt-outline"
        title="Your closet is empty"
        subtitle="Scan a few items to start building your digital wardrobe. Tags are added automatically."
        phase="Coming in Phase 1"
      />
    </Screen>
  );
}
