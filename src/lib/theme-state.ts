import { useEffect, useState } from "react";

export type ThemeId = "modern-saas" | "swiss-editorial" | "cyber-mesh" | "noir-terminal";

export const DEFAULT_THEME: ThemeId = "modern-saas";
const THEME_STORAGE_KEY = "mbu-portal-style-theme";
const THEME_CHANGE_EVENT = "mbu-theme-change";

export const portalThemes: Record<
  ThemeId,
  {
    id: ThemeId;
    label: string;
    subtitle: string;
    bgHex: string;
    accentHex: string;
    simpleIconHex: string;
  }
> = {
  "modern-saas": {
    id: "modern-saas",
    label: "Modern SaaS",
    subtitle: "Clean daylight bento",
    bgHex: "#F4F6FA",
    accentHex: "#2563EB",
    simpleIconHex: "2563EB",
  },
  "swiss-editorial": {
    id: "swiss-editorial",
    label: "Swiss Print",
    subtitle: "Ivory serif & ink",
    bgHex: "#FAF8F5",
    accentHex: "#B91C1C",
    simpleIconHex: "B91C1C",
  },
  "cyber-mesh": {
    id: "cyber-mesh",
    label: "Cyber Mesh",
    subtitle: "Dark neon glass",
    bgHex: "#040812",
    accentHex: "#22D3EE",
    simpleIconHex: "22D3EE",
  },
  "noir-terminal": {
    id: "noir-terminal",
    label: "Noir CLI",
    subtitle: "Matte carbon mono",
    bgHex: "#0B0B0C",
    accentHex: "#F59E0B",
    simpleIconHex: "F59E0B",
  },
};

function isValidTheme(value: string | null): value is ThemeId {
  return (
    value === "modern-saas" ||
    value === "swiss-editorial" ||
    value === "cyber-mesh" ||
    value === "noir-terminal"
  );
}

export function applyThemeToDocument(theme: ThemeId) {
  if (typeof document !== "undefined") {
    document.documentElement.dataset["theme"] = theme;
  }
}

export function usePortalTheme() {
  const [theme, setThemeState] = useState<ThemeId>(DEFAULT_THEME);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (isValidTheme(stored)) {
        setThemeState(stored);
        applyThemeToDocument(stored);
      } else {
        applyThemeToDocument(DEFAULT_THEME);
      }
    } catch {
      applyThemeToDocument(DEFAULT_THEME);
    }

    const syncTheme = () => {
      try {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        const next = isValidTheme(stored) ? stored : DEFAULT_THEME;
        setThemeState(next);
        applyThemeToDocument(next);
      } catch {
        // Ignore storage errors
      }
    };

    window.addEventListener("storage", syncTheme);
    window.addEventListener(THEME_CHANGE_EVENT, syncTheme);
    return () => {
      window.removeEventListener("storage", syncTheme);
      window.removeEventListener(THEME_CHANGE_EVENT, syncTheme);
    };
  }, []);

  const setTheme = (next: ThemeId) => {
    setThemeState(next);
    applyThemeToDocument(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  return {
    theme,
    themeMeta: portalThemes[theme],
    setTheme,
  };
}
