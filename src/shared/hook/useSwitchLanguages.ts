import { onboardingContent } from "@/config/lang/interface/includesLang.interface";
import { LANGUAGES_STATIC } from "@/constants/lang/static.lang";
import { languageGlobal } from "../global/lang.global";

interface UseSwitchLanguages {
    ONBOARDING_LANG: onboardingContent;
}

export const useSwitchLanguages = (): UseSwitchLanguages => {
    const {lang} = languageGlobal()
    const ONBOARDING_LANG: onboardingContent = LANGUAGES_STATIC[lang].oboarding
    return {
        ONBOARDING_LANG,
    }
}