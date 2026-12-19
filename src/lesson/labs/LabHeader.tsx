import { LanguagePicker } from "../../navigation/LanguagePicker";
import { Box, ChartSpline, X } from "lucide-react";
import { LiquidKey } from "../../app/LiquidKey";
import { panel, useApp, useText } from "../../app/model";
export function LabHeader({ space }: { space: boolean }) {
  const t = useText(),
    title = useApp((s) => s.lesson!.title);
  const Icon = space ? Box : ChartSpline;
  return (
    <div className="quadHead">
      <Icon aria-hidden />
      <h2 id="drawerTitle">{t(title)}</h2>
      <LanguagePicker />
      <LiquidKey
        className="dismiss"
        onClick={() => panel(null)}
        aria-label={t("Закрыть|Закрити")}
      >
        <X />
      </LiquidKey>
    </div>
  );
}
