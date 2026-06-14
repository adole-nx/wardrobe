import { Screen } from '@/components/screen';
import { EmptyState } from '@/components/empty-state';

export default function ScanScreen() {
  return (
    <Screen title="Scan" subtitle="Add an item to your closet." scroll={false}>
      <EmptyState
        icon="scan-outline"
        title="Point, snap, done"
        subtitle="The camera scanner will frame your item, remove the background, and auto-tag it in seconds."
        phase="Coming in Phase 1"
      />
    </Screen>
  );
}
