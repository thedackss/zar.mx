export type Theme = "dark" | "light";

export const STORAGE_KEY = "zar.mx.theme";

export const BACKGROUNDS: Record<Theme, string> = {
    dark: "#000000",
    light: "#f5f6f8",
};

export function currentTheme(): Theme {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function applyTheme(theme: Theme, save = true) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BACKGROUNDS[theme]);
    if (!save) return;
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Storage unavailable (private mode); lasts this page only.
    }
}
