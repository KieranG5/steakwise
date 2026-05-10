import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { Card } from "@/components/ui/card";

export function PlaceholderScreen({
  overline,
  title,
  phase,
}: {
  overline: string;
  title: string;
  phase: string;
}) {
  return (
    <div>
      <ScreenHeader overline={overline} title={title} />
      <Card className="py-8 text-center">
        <p className="text-[12px] font-medium text-text-tertiary">{phase}</p>
      </Card>
    </div>
  );
}
