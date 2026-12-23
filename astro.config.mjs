// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
    site: "https://zar.mx",
    redirects: {
        "/es": "/",
    },
    i18n: {
        defaultLocale: "es",
        locales: ["es", "en"],
        routing: {
            prefixDefaultLocale: false,
            redirectToDefaultLocale: false,
        },
    },
    integrations: [
        sitemap({
            // The /og pages are internal render targets, not content
            filter: (page) => !page.includes("/og"),
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
        resolve: {
            // Allow folder-per-component imports to resolve `index.astro`
            extensions: [".mjs", ".js", ".mts", ".ts", ".jsx", ".tsx", ".json", ".astro"],
        },
    },
});
