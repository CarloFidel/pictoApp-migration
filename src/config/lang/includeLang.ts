export const INCLUDES_LANG = ["en", "es", "ca", "fr"] as const;

export const SWITCH_LANG = (lang: string) => {
    switch (lang) {
        case "en":
            return "English";
        case "es":
            return "Español";
        case "ca":
            return "Català";
        case "fr":
            return "Français";
        default:
            return "English";
    }
}