import { create } from 'zustand';

export const Theme = {
  Light: 'light',
  Dark: 'dark',
} as const;

export type Theme = (typeof Theme)[keyof typeof Theme];

/** Also read by the inline script in index.html, which applies the theme before first paint. */
export const THEME_STORAGE_KEY = 'inventory-theme';
const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

function isTheme(value: string | null): value is Theme {
  return value === Theme.Light || value === Theme.Dark;
}

/** The user's last explicit choice, else the operating system's preference. */
function initialTheme(): Theme {
  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (isTheme(storedTheme)) {
    return storedTheme;
  }
  return window.matchMedia(DARK_SCHEME_QUERY).matches ? Theme.Dark : Theme.Light;
}

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
}

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
}

/** Global by nature: the theme is one setting for the whole app, owned by no feature. */
export const useThemeStore = create<ThemeState>((set, get) => {
  const theme = initialTheme();
  applyTheme(theme);

  return {
    theme,
    toggleTheme: () => {
      const nextTheme = get().theme === Theme.Dark ? Theme.Light : Theme.Dark;
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      applyTheme(nextTheme);
      set({ theme: nextTheme });
    },
  };
});
