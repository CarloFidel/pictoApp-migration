import { onboardingContent } from "@/config/lang/interface/includesLang.interface";
import { Platform } from "react-native";
export interface OnboardingState {
    step: number;
    twoButtons: boolean
    landingPage: boolean;
    showProgressBar: boolean;
    progressValue: number;
    showBackbutton: boolean;
    register: boolean
    title?: string
    labelOne?: string
    labelTwo?: string
    customHeight?: number
    icon?: { ios: string, android: string }
    buttonVariant: 'outline' | 'filled' | 'alert';
    justifyTitle: 'center' | 'start' | 'end';
    body?: string[];
    image?: boolean;
    iconGoogle?: boolean;
}

export type onboardingActions =
    | { type: "RESET", language: onboardingContent }
    | { type: "EMPECEMOS", language: onboardingContent }
    | { type: "HAS_USADO_PICTOGRAMAS", language: onboardingContent }
    | { type: "QUE_ES_UN_PICTOGRAMA", language: onboardingContent }
    | { type: "QUE_ES_UN_HORARIO_VISUAL", language: onboardingContent }
    | { type: "POR_QUE_SON_UTILES", language: onboardingContent }
    | { type: "REGISTER", language: onboardingContent };


export const getInitialState = (): OnboardingState => {
    return {
        step: 0,
        landingPage: true,
        showProgressBar: false,
        progressValue: 0,
        showBackbutton: false,
        register: false,
        customHeight: 245,
        twoButtons: true,
        buttonVariant: "outline",
        justifyTitle: 'start',

    };
};


export const onboardingReducer = (state: OnboardingState, action: onboardingActions): OnboardingState => {

    switch (action.type) {
        case "RESET":
            return getInitialState();

        case "EMPECEMOS":
            return {
                ...state,
                step: 1,
                landingPage: false,
                showProgressBar: true,
                progressValue: 0,
                showBackbutton: true,
                title: action.language.start,
                labelOne: action.language.therapist,
                labelTwo: action.language.patient,
                customHeight: 245,
                buttonVariant: "outline",
                twoButtons: true,
                justifyTitle: 'start',
                icon: undefined,
                body: undefined,
                image: false,
                register: false,
            };
        case "HAS_USADO_PICTOGRAMAS":
            return {
                ...state,
                step: 2,
                progressValue: 0.2,
                title: action.language.haveYouUsedPictograms,
                labelOne: action.language.yes,
                labelTwo: action.language.no,
                customHeight: 245,
                justifyTitle: 'start',
                buttonVariant: "outline",
                twoButtons: true,
                icon: undefined,
                body: undefined,
                image: false,
                register: false,
                };


        case "QUE_ES_UN_PICTOGRAMA":
            return {
                ...state,
                step: 3,
                progressValue: 0.4,
                title: action.language.whatIsAPictogram,
                labelOne: action.language.continue,
                customHeight: 565,
                twoButtons: false,
                buttonVariant: "filled",
                icon: { ios: 'arrow.forward.circle', android: 'arrow_circle_right' },
                justifyTitle: 'center',
                body: [
                    action.language.pictogramDefinition,
                    action.language.pictogramExample,
                ],
                image: true,
                register: false,
            };



        case "QUE_ES_UN_HORARIO_VISUAL":
            return {
                ...state,
                step: 4,
                progressValue: 0.6,
                title: action.language.whatIsAVisualSchedule,
                labelOne: action.language.continue,
                customHeight: Platform.OS === 'ios' ? 455 : 435,
                twoButtons: false,
                buttonVariant: "filled",
                icon: { ios: 'arrow.forward.circle', android: 'arrow_circle_right' },
                justifyTitle: 'center',
                body: [
                    action.language.visualScheduleDefinition,
                    action.language.visualScheduleRoutine,
                    action.language.visualScheduleBenefits,
                ],
                image: false,
                register: false,
            };
        case "POR_QUE_SON_UTILES":
            return {
                ...state,
                step: 5,
                progressValue: 0.8,
                title: action.language.whyAreTheyUseful,
                labelOne: "Continuar",
                customHeight: 555,
                twoButtons: false,
                buttonVariant: "filled",
                icon: { ios: 'arrow.forward.circle', android: 'arrow_circle_right' },
                justifyTitle: 'center',
                body: [
                    action.language.autismVisualInformation,
                    action.language.visualScheduleNeeds,
                    action.language.presentInformationVisually,
                    action.language.structureActivities,
                ],
                image: false,
                register: false,
            };


        case "REGISTER":
            return {
                ...state,
                step: 6,
                progressValue: 1,
                register: true,
                title: action.language.signUp,
                customHeight: 245,
                body: undefined,
                twoButtons: false,
                iconGoogle: true,
            };

            default:
                return state;
        }
    };
