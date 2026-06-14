import { Screen } from '@/components/screen';
import { EmptyState } from '@/components/empty-state';

export default function ShopScreen() {
  return (
    <Screen title="Shop" subtitle="New Sabbath, styled into your fits." scroll={false}>
      <EmptyState
        icon="bag-handle-outline"
        title="The New Sabbath store"
        subtitle="Browse the collection and see brand pieces suggested right into outfits built from clothes you already own."
        phase="Coming in Phase 6"
      />
    </Screen>
  );
}
