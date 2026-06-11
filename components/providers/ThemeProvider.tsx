"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    resolvedTheme: "light" | "dark";
}

const ThemeContext = createContext<ThemeContextType>({
    theme: "system",
    setTheme: () => { },
    resolvedTheme: "light",
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setThemeState] = useState<Theme>("system");
    const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");

    useEffect(() => {
        const saved = localStorage.getItem("theme") as Theme | null;
        if (saved) {
            setThemeState(saved);
        }
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        const applyTheme = (t: Theme) => {
            if (t === "system") {
                const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                root.classList.toggle("dark", isDark);
                setResolvedTheme(isDark ? "dark" : "light");
            } else {
                root.classList.toggle("dark", t === "dark");
                setResolvedTheme(t);
            }
        };

        applyTheme(theme);

        if (theme === "system") {
            const mql = window.matchMedia("(prefers-color-scheme: dark)");
            const handler = (e: MediaQueryListEvent) => {
                root.classList.toggle("dark", e.matches);
                setResolvedTheme(e.matches ? "dark" : "light");
            };
            mql.addEventListener("change", handler);
            return () => mql.removeEventListener("change", handler);
        }
    }, [theme]);

    const setTheme = (t: Theme) => {
        setThemeState(t);
        localStorage.setItem("theme", t);
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);
