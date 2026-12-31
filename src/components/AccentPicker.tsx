import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ToggleEvent,
} from "react";
import {
  converter,
  formatHex,
  modeOklch,
  modeRgb,
  parse,
  useMode,
} from "culori/fn";
import { HexColorPicker } from "react-colorful";
import Icon from "./Icon";
import { slidersIcon } from "./icons";
import { createAccentPreview } from "./accentPreview";
import {
  safeGetStorage,
  safeRemoveStorage,
  safeSetStorage,
  StorageKey,
} from "@/utils/storage";

const DEFAULT_L: string = "0.475";
const DEFAULT_C: string = "0.25";
const DEFAULT_H: string = "300";
const DEFAULT_ACCENT: string = `oklch(${DEFAULT_L} ${DEFAULT_C} ${DEFAULT_H})`;
const LIGHTNESS_MIN = 0;
const LIGHTNESS_MAX = 1;
const CHROMA_MIN = 0;
const HUE_MIN = 0;
const HUE_MAX = 360;

const channels = [
  {
    name: "l",
    label: "Lightness",
    id: "accent-lightness",
    min: LIGHTNESS_MIN,
    max: LIGHTNESS_MAX,
    step: "0.0001",
  },
  {
    name: "c",
    label: "Chroma",
    id: "accent-chroma",
    min: CHROMA_MIN,
    max: undefined,
    step: "0.0001",
  },
  {
    name: "h",
    label: "Hue",
    id: "accent-hue",
    min: HUE_MIN,
    max: HUE_MAX,
    step: "0.01",
  },
] as const;

type OklchColor = {
  mode: "oklch";
  l: number;
  c: number;
  h?: number;
};

type DraftChannels = {
  l: string;
  c: string;
  h: string;
};

type Draft = {
  values: DraftChannels;
  accent: string | null;
};

// Only hex/RGB and persisted/numeric OKLCH colors enter this control.
useMode(modeRgb);
useMode(modeOklch);
const toOklch = converter("oklch");

// Rounds a number to the specified decimals and converts to string, removing trailing zeros
function round(value: number, decimals: number): string {
  // convert back to number to avoid trailing zeros
  return Number(value.toFixed(decimals)).toString();
}

function normalizeHue(value: number): number {
  return ((value % 360) + 360) % 360;
}

function formatOklch(color: OklchColor): string {
  const l = Math.min(1, Math.max(0, color.l));
  const c = Math.max(0, color.c);
  const rawHue =
    typeof color.h === "number" && Number.isFinite(color.h) ? color.h : 0;
  const h = normalizeHue(rawHue);
  return `oklch(${round(l, 4)} ${round(c, 4)} ${round(h, 2)})`;
}

function toValidOklch(input: string): OklchColor | null {
  const parsed = parse(input);
  if (!parsed) return null;

  const converted = toOklch(parsed);
  if (
    !converted ||
    !Number.isFinite(converted.l) ||
    !Number.isFinite(converted.c)
  ) {
    return null;
  }

  return {
    mode: "oklch",
    l: converted.l,
    c: converted.c,
    h:
      typeof converted.h === "number" && Number.isFinite(converted.h)
        ? converted.h
        : 0,
  };
}

function normalizeAccent(input: string): string | null {
  const parsed = toValidOklch(input);
  return parsed ? formatOklch(parsed) : null;
}

function resolveAccent(stored: string | null): string {
  if (!stored) return DEFAULT_ACCENT;
  const normalized = normalizeAccent(stored);
  return normalized ?? DEFAULT_ACCENT;
}

// Converts to valid Oklch channels for display in the inputs
function toDraftChannels(accent: string): DraftChannels {
  const parsed = toValidOklch(accent) ?? toValidOklch(DEFAULT_ACCENT);
  if (!parsed) {
    return { l: DEFAULT_L, c: DEFAULT_C, h: DEFAULT_H };
  }

  return {
    l: round(Math.min(LIGHTNESS_MAX, Math.max(LIGHTNESS_MIN, parsed.l)), 4),
    c: round(Math.max(CHROMA_MIN, parsed.c), 4),
    h: round(normalizeHue(parsed.h ?? 0), 2),
  };
}

function draftFromAccent(accent: string): Draft {
  return { values: toDraftChannels(accent), accent };
}

interface Props {
  initiallyOpen?: boolean;
  focusFrom?: HTMLElement | null;
}

export default function AccentPicker({
  initiallyOpen = false,
  focusFrom = null,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [accent, setAccent] = useState(DEFAULT_ACCENT);
  const [liveMessage, setLiveMessage] = useState("");
  const [nativeErrors, setNativeErrors] = useState<Record<string, string>>({});
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openedInitiallyRef = useRef(false);
  const appliedRef = useRef(false);
  const panelRef = useRef<HTMLFormElement>(null);
  const [accentPreview] = useState(createAccentPreview);
  const [draft, setDraft] = useState(() => draftFromAccent(DEFAULT_ACCENT));
  const activeErrorMessages = Object.values(nativeErrors);

  const updateNativeError = (input: HTMLInputElement) => {
    const label = channels.find(
      (channel) => channel.name === input.name,
    )?.label;
    const message = input.validity.valid
      ? ""
      : label + ": " + input.validationMessage;
    setNativeErrors((previous) => {
      const next = { ...previous };
      if (message) next[input.name] = message;
      else delete next[input.name];
      return next;
    });
    return message;
  };

  useEffect(() => {
    const resolvedAccent = resolveAccent(safeGetStorage(StorageKey.Accent));

    if (resolvedAccent === DEFAULT_ACCENT) {
      safeRemoveStorage(StorageKey.Accent);
    }

    setAccent(resolvedAccent);
    setDraft(draftFromAccent(resolvedAccent));
    accentPreview.commit(resolvedAccent);
    setMounted(true);
  }, [accentPreview]);

  useEffect(() => () => accentPreview.dispose(), [accentPreview]);

  useLayoutEffect(() => {
    const trigger = triggerRef.current;
    const panel = panelRef.current;
    if (
      !mounted ||
      !initiallyOpen ||
      openedInitiallyRef.current ||
      !trigger ||
      !panel
    )
      return;
    openedInitiallyRef.current = true;
    // The first open follows a lazy import; later opens use popoverTarget.
    if (
      focusFrom &&
      (document.activeElement === document.body ||
        document.activeElement === focusFrom)
    ) {
      trigger.focus();
    }
    trigger.click();
  }, [focusFrom, initiallyOpen, mounted]);

  const handleBeforeToggle = (event: ToggleEvent<HTMLFormElement>) => {
    if (event.newState === "open") {
      accentPreview.begin(accent);
      setDraft(draftFromAccent(accent));
      setLiveMessage("");
      setNativeErrors({});
      return;
    }

    if (!appliedRef.current) {
      setDraft(draftFromAccent(accent));
      accentPreview.commit(accent);
      setLiveMessage("Accent picker closed without applying changes.");
    }
    appliedRef.current = false;
  };

  const pickerColor = toValidOklch(draft.accent ?? accent);
  const pickerHex = pickerColor ? formatHex(pickerColor) : "#8a00e5";

  const updateDraft = (values: DraftChannels, valid: boolean) => {
    // Keep incomplete input editable. Only preview a valid set of channels.
    const nextAccent = valid
      ? formatOklch({
          mode: "oklch",
          l: Number(values.l),
          c: Number(values.c),
          h: Number(values.h),
        })
      : null;
    setDraft({ values, accent: nextAccent });
    if (nextAccent) {
      accentPreview.preview(nextAccent);
      setLiveMessage("Previewing accent color.");
    }
  };

  const handleHexChange = (hex: string) => {
    const parsed = toValidOklch(hex);
    if (!parsed) return;
    setNativeErrors({});
    const nextDraft = toDraftChannels(formatOklch(parsed));
    updateDraft(nextDraft, true);
  };

  const applyAccent = () => {
    if (!draft.accent) return;
    appliedRef.current = true;
    setAccent(draft.accent);
    accentPreview.commit(draft.accent);
    safeSetStorage(StorageKey.Accent, draft.accent);
    panelRef.current?.hidePopover();
    setLiveMessage("Accent color applied.");
  };

  const resetAccent = () => {
    setAccent(DEFAULT_ACCENT);
    setDraft(draftFromAccent(DEFAULT_ACCENT));
    accentPreview.commit(DEFAULT_ACCENT);
    accentPreview.begin(DEFAULT_ACCENT);
    safeRemoveStorage(StorageKey.Accent);
    setNativeErrors({});
    setLiveMessage("Accent reset to default.");
  };

  if (!mounted) {
    return <div className="accent-toggle" aria-hidden="true" />;
  }

  return (
    <div className="accent-control">
      <button
        ref={triggerRef}
        type="button"
        popoverTarget="accent-picker-panel"
        className="accent-toggle"
        aria-expanded={expanded}
        aria-haspopup="dialog"
        aria-controls="accent-picker-panel"
        aria-label="Customize accent color"
      >
        <span
          className="accent-swatch"
          style={{ backgroundColor: accent }}
          aria-hidden="true"
        />
        <Icon icon={slidersIcon} />
      </button>

      <form
        ref={panelRef}
        popover="auto"
        onBeforeToggle={handleBeforeToggle}
        onToggle={(event) => setExpanded(event.newState === "open")}
        onBlurCapture={(event) => {
          const next = event.relatedTarget;
          if (
            next instanceof Node &&
            !event.currentTarget.contains(next) &&
            next !== triggerRef.current &&
            event.currentTarget.matches(":popover-open")
          ) {
            event.currentTarget.hidePopover();
          }
        }}
        onInvalidCapture={(event) => {
          if (event.target instanceof HTMLInputElement) {
            setLiveMessage(updateNativeError(event.target));
          }
        }}
        onSubmit={(event) => {
          event.preventDefault();
          applyAccent();
        }}
        id="accent-picker-panel"
        className="accent-popover"
        role="dialog"
        aria-label="Accent color picker"
      >
        <HexColorPicker
          color={pickerHex}
          onChange={handleHexChange}
          className="accent-hex-picker"
        />

        <div className="accent-channel-grid">
          {channels.map((channel) => (
            <label
              key={channel.name}
              className="accent-channel"
              htmlFor={channel.id}
            >
              <span>{channel.label}</span>
              <input
                id={channel.id}
                name={channel.name}
                type="number"
                required
                min={channel.min}
                max={channel.max}
                step={channel.step}
                className="accent-input"
                value={draft.values[channel.name]}
                onChange={(event) => {
                  const input = event.currentTarget;
                  updateDraft(
                    { ...draft.values, [channel.name]: input.value },
                    input.form?.matches(":valid") ?? false,
                  );
                  if (nativeErrors[channel.name]) updateNativeError(input);
                }}
                onBlur={(event) => updateNativeError(event.currentTarget)}
                aria-invalid={Boolean(nativeErrors[channel.name])}
                aria-describedby="accent-channel-errors"
                autoComplete="off"
              />
            </label>
          ))}
        </div>
        <p
          id="accent-channel-errors"
          className={
            "accent-input-hint" + (activeErrorMessages.length ? " error" : "")
          }
        >
          {activeErrorMessages.join(" ")}
        </p>

        <div className="accent-actions">
          <button type="submit" className="cta-button">
            Apply
          </button>
          <button
            type="button"
            className="cta-button secondary"
            onClick={resetAccent}
          >
            Reset to default
          </button>
        </div>
      </form>

      <p className="sr-only" aria-live="polite" role="status">
        {liveMessage}
      </p>
    </div>
  );
}
