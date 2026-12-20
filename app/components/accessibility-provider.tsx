import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export const TEXT_STEPS = [100, 115, 130, 150] as const;

export type AccessibilitySettings = {
  text: number;
  contrast: boolean;
  reduceMotion: boolean;
  easyReading: boolean;
  largeTargets: boolean;
};

type StoredSettings = Partial<AccessibilitySettings>;

type AccessibilityContextValue = {
  settings: AccessibilitySettings;
  setSettings: (patch: StoredSettings) => void;
  resetSettings: () => void;
};

const storageKey = "olena-cv-a11y";
const contrastQuery = "(prefers-contrast: more)";
const motionQuery = "(prefers-reduced-motion: reduce)";

const defaultSettings: AccessibilitySettings = {
  text: 0,
  contrast: false,
  reduceMotion: false,
  easyReading: false,
  largeTargets: false,
};

const AccessibilityContext = createContext<
  AccessibilityContextValue | undefined
>(undefined);

function readStored(): StoredSettings {
  if (typeof window === "undefined") return {};

  try {
    const value: unknown = JSON.parse(
      window.localStorage.getItem(storageKey) ?? "{}",
    );
    return value && typeof value === "object" ? (value as StoredSettings) : {};
  } catch {
    return {};
  }
}

function readSettings(): AccessibilitySettings {
  if (typeof window === "undefined") return defaultSettings;

  const stored = readStored();
  return {
    text:
      typeof stored.text === "number" &&
      Number.isInteger(stored.text) &&
      stored.text >= 0 &&
      stored.text < TEXT_STEPS.length
        ? stored.text
        : 0,
    contrast:
      typeof stored.contrast === "boolean"
        ? stored.contrast
        : window.matchMedia(contrastQuery).matches,
    reduceMotion:
      typeof stored.reduceMotion === "boolean"
        ? stored.reduceMotion
        : window.matchMedia(motionQuery).matches,
    easyReading:
      typeof stored.easyReading === "boolean" ? stored.easyReading : false,
    largeTargets:
      typeof stored.largeTargets === "boolean" ? stored.largeTargets : false,
  };
}

function applySettings(settings: AccessibilitySettings) {
  const html = document.documentElement;
  if (settings.text > 0) html.dataset.text = String(settings.text);
  else delete html.dataset.text;

  html.classList.toggle("contrast", settings.contrast);
  html.classList.toggle("reduce-motion", settings.reduceMotion);
  html.classList.toggle("easy-read", settings.easyReading);
  html.classList.toggle("large-targets", settings.largeTargets);
}

export const accessibilityInitScript = `
(function () {
  var stored = {};
  try {
    var parsed = JSON.parse(localStorage.getItem("${storageKey}") || "{}");
    if (parsed && typeof parsed === "object") stored = parsed;
  } catch (_) {}

  var text = Number.isInteger(stored.text) && stored.text >= 0 && stored.text < ${TEXT_STEPS.length}
    ? stored.text
    : 0;
  var contrast = typeof stored.contrast === "boolean"
    ? stored.contrast
    : window.matchMedia("${contrastQuery}").matches;
  var reduceMotion = typeof stored.reduceMotion === "boolean"
    ? stored.reduceMotion
    : window.matchMedia("${motionQuery}").matches;
  var html = document.documentElement;
  if (text > 0) html.dataset.text = String(text);
  html.classList.toggle("contrast", contrast);
  html.classList.toggle("reduce-motion", reduceMotion);
  html.classList.toggle("easy-read", stored.easyReading === true);
  html.classList.toggle("large-targets", stored.largeTargets === true);
})();
`;

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettingsState] = useState<AccessibilitySettings>(readSettings);
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
    applySettings(settings);
  }, [settings]);

  useEffect(() => {
    const contrastMedia = window.matchMedia(contrastQuery);
    const motionMedia = window.matchMedia(motionQuery);
    const onChange = () => {
      const nextSettings = readSettings();
      settingsRef.current = nextSettings;
      setSettingsState(nextSettings);
    };

    contrastMedia.addEventListener("change", onChange);
    motionMedia.addEventListener("change", onChange);
    return () => {
      contrastMedia.removeEventListener("change", onChange);
      motionMedia.removeEventListener("change", onChange);
    };
  }, []);

  const setSettings = useCallback((patch: StoredSettings) => {
    const nextSettings = { ...settingsRef.current, ...patch };
    settingsRef.current = nextSettings;
    setSettingsState(nextSettings);

    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({ ...readStored(), ...patch }),
      );
    } catch {
      // Settings still apply when storage is unavailable.
    }
  }, []);

  const resetSettings = useCallback(() => {
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Reset still applies when storage is unavailable.
    }
    const nextSettings = readSettings();
    settingsRef.current = nextSettings;
    setSettingsState(nextSettings);
  }, []);

  return (
    <AccessibilityContext.Provider
      value={{ settings, setSettings, resetSettings }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error("useAccessibility must be used within AccessibilityProvider");
  }
  return context;
}
