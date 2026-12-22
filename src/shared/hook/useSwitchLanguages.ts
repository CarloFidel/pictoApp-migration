import { dashboardConetent, onboardingContent } from "@/config/lang/interface/includesLang.interface";
import { LANGUAGES_STATIC } from "@/constants/lang/static.lang";
import { useLanguageGlobal } from "../global/lang.global";

interface UseSwitchLanguages {
    ONBOARDING_LANG: onboardingContent;
    DASHBOARD_LANG?: dashboardConetent;
}

export const useSwitchLanguages = (): UseSwitchLanguages => {
    const {lang} = useLanguageGlobal()
    const ONBOARDING_LANG: onboardingContent = LANGUAGES_STATIC[lang].oboarding
    const DASHBOARD_LANG: dashboardConetent = LANGUAGES_STATIC[lang].dashboard
    return {
        ONBOARDING_LANG,
        DASHBOARD_LANG
    }
}