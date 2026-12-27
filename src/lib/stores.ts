import { readable } from "svelte/store";
import { browser } from "$app/env";

/**
 * Store indicating the user's screenwidth status.
 */
export const screenMode = readable<"desktop" | "mobile">("desktop", (set) => {
    if (!browser) return;

    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const setMode = (ev: MediaQueryListEvent | MediaQueryList) => {
        set(ev.matches ? "mobile" : "desktop");
    };
    setMode(mediaQuery);
    mediaQuery.addEventListener("change", setMode);

    return () => mediaQuery.removeEventListener("change", setMode);
});
