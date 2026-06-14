import { Screen } from '@/components/screen';
import { EmptyState } from '@/components/empty-state';

export default function StudioScreen() {
  return (
    <Screen title="Studio" subtitle="Dress your 3D avatar." scroll={false}>
      <EmptyState
        icon="body-outline"
        title="Your dressing room"
        subtitle="Pick a body shape and dress a 3D avatar in your own clothes to preview a fit before you wear it."
        phase="Coming in Phase 2–3"
      />
    </Screen>
  );
}
