import { AArrowDown, AArrowUp, Accessibility } from "lucide-react";
import { useId } from "react";
import {
  TEXT_STEPS,
  useAccessibility,
  type AccessibilitySettings,
} from "~/components/accessibility-provider";
import { Button } from "~/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "~/components/ui/popover";
import { Switch } from "~/components/ui/switch";

type Toggle = "contrast" | "reduceMotion" | "easyReading" | "largeTargets";

const toggles: { key: Toggle; label: string; hint: string }[] = [
  {
    key: "contrast",
    label: "High contrast",
    hint: "Black and white, solid outlines",
  },
  {
    key: "reduceMotion",
    label: "Reduce motion",
    hint: "No animations or smooth scrolling",
  },
  {
    key: "easyReading",
    label: "Easier reading",
    hint: "Plain font, more spacing, underlined links",
  },
  {
    key: "largeTargets",
    label: "Larger buttons",
    hint: "Bigger tap areas and controls",
  },
];

export function AccessibilityControls() {
  const { settings, setSettings, resetSettings } = useAccessibility();
  const id = useId();
  const lastTextStep = TEXT_STEPS.length - 1;

  return (
    <div className="space-y-3">
      <div
        role="group"
        aria-labelledby={`${id}-size`}
        className="flex flex-wrap items-center gap-x-3 gap-y-2"
      >
        <span id={`${id}-size`} className="min-w-24 flex-1 text-sm font-medium">
          Text size
        </span>
        <div className="flex shrink-0 items-center gap-1">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setSettings({ text: settings.text - 1 })}
            disabled={settings.text === 0}
            aria-label="Smaller text"
            title="Smaller text"
          >
            <AArrowDown aria-hidden="true" />
          </Button>
          <output
            aria-live="polite"
            aria-atomic="true"
            className="w-12 text-center text-sm tabular-nums"
          >
            {TEXT_STEPS[settings.text]}%
          </output>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setSettings({ text: settings.text + 1 })}
            disabled={settings.text === lastTextStep}
            aria-label="Larger text"
            title="Larger text"
          >
            <AArrowUp aria-hidden="true" />
          </Button>
        </div>
      </div>

      {toggles.map(({ key, label, hint }) => (
        <div key={key} className="flex items-center gap-3">
          <label htmlFor={`${id}-${key}`} className="flex-1">
            <span className="block text-sm font-medium">{label}</span>
            <span
              id={`${id}-${key}-hint`}
              className="block text-xs text-muted-foreground"
            >
              {hint}
            </span>
          </label>
          <Switch
            id={`${id}-${key}`}
            aria-describedby={`${id}-${key}-hint`}
            checked={settings[key]}
            onCheckedChange={(checked) =>
              setSettings({ [key]: checked } as Partial<AccessibilitySettings>)
            }
          />
        </div>
      ))}

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t pt-2">
        <span className="text-xs text-muted-foreground">
          Saved on this device
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto"
          onClick={resetSettings}
        >
          Reset to default
        </Button>
      </div>
    </div>
  );
}

export function AccessibilityMenu() {
  const id = useId();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label="Accessibility"
          title="Accessibility"
        >
          <Accessibility aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        aria-labelledby={`${id}-title`}
        className="w-[min(20rem,calc(100vw-2rem))] rounded-xl p-4"
      >
        <PopoverHeader className="mb-3">
          <PopoverTitle id={`${id}-title`} className="text-base font-semibold">
            Accessibility
          </PopoverTitle>
          <PopoverDescription className="text-xs">
            Adjust the page to your reading preferences.
          </PopoverDescription>
        </PopoverHeader>
        <AccessibilityControls />
      </PopoverContent>
    </Popover>
  );
}
