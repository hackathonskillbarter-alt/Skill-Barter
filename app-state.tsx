import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Role = "learner" | "teacher";
export type Theme = "light" | "dark";

type Content = Record<string, string>;

type AppState = {
  theme: Theme;
  toggleTheme: () => void;
  role: Role;
  setRole: (r: Role) => void;
  editMode: boolean;
  setEditMode: (v: boolean) => void;
  language: string;
  setLanguage: (l: string) => void;
  content: Content;
  setContent: (key: string, value: string) => void;
  resetContent: () => void;
  accent: string;
  setAccent: (hue: string) => void;
};

const Ctx = createContext<AppState | null>(null);

const KEY = "skillbarter.state.v1";

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [role, setRole] = useState<Role>("learner");
  const [editMode, setEditMode] = useState(false);
  const [language, setLanguage] = useState("English");
  const [content, setContentState] = useState<Content>({});
  const [accent, setAccentState] = useState("265");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw) as Partial<AppState> & { content?: Content };
        if (p.theme) setTheme(p.theme);
        if (p.role) setRole(p.role);
        if (p.language) setLanguage(p.language);
        if (p.content) setContentState(p.content);
        if (p.accent) setAccentState(p.accent);
      } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        setTheme("dark");
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--primary",
      `oklch(${theme === "dark" ? "0.71 0.16" : "0.55 0.21"} ${accent})`,
    );
    document.documentElement.style.setProperty("--ring", `oklch(0.6 0.19 ${accent})`);
  }, [accent, theme]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ theme, role, language, content, accent }));
    } catch {
      /* ignore */
    }
  }, [theme, role, language, content, accent]);

  const setContent = useCallback((key: string, value: string) => {
    setContentState((c) => ({ ...c, [key]: value }));
  }, []);

  const value = useMemo<AppState>(
    () => ({
      theme,
      toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
      role,
      setRole,
      editMode,
      setEditMode,
      language,
      setLanguage,
      content,
      setContent,
      resetContent: () => setContentState({}),
      accent,
      setAccent: setAccentState,
    }),
    [theme, role, editMode, language, content, setContent, accent],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside AppStateProvider");
  return ctx;
}
