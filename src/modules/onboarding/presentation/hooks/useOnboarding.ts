import { useSwitchLanguages } from "@/shared/hook/useSwitchLanguages";
import { useReducer, useRef, useState } from "react";
import { getInitialState, onboardingReducer } from "../reducer/onboardingReducer";


export const useOnboarding = () => {
  const [state, dispatch] = useReducer(onboardingReducer, getInitialState());
  const [isTherapistLocal, setIsTherapistLocal] = useState<boolean>(false);

  const stepRef = useRef(state.step);
  const previousStepRef = useRef(state.step);

  if (stepRef.current !== state.step) {
    previousStepRef.current = stepRef.current;
    stepRef.current = state.step;
  }

  const previousStep = previousStepRef.current;

  const { ONBOARDING_LANG: ONBOARDING_LANGUAGE } = useSwitchLanguages();

  const {
    landingPage,
    showProgressBar,
    progressValue,
    showBackbutton,
    title,
    justifyTitle,
    labelOne,
    labelTwo,
    customHeight,
    twoButtons,
    buttonVariant,
    icon,
    step,
    body,
    image,
    register,
    iconGoogle,
  } = state

  const handleStart = () => {
    dispatch({ type: "EMPECEMOS", language: ONBOARDING_LANGUAGE });
  }

  const handleBack = () => {
    if (state.step === 1) {
      dispatch({ type: "RESET", language: ONBOARDING_LANGUAGE });
    } else if (state.step === 2) {
      dispatch({ type: "EMPECEMOS", language: ONBOARDING_LANGUAGE });
    } else if (state.step === 3) {
      dispatch({ type: "HAS_USADO_PICTOGRAMAS", language: ONBOARDING_LANGUAGE });
    } else if (state.step === 4) {
      dispatch({ type: "QUE_ES_UN_PICTOGRAMA", language: ONBOARDING_LANGUAGE });
    } else if (state.step === 5) {
      dispatch({ type: "QUE_ES_UN_HORARIO_VISUAL", language: ONBOARDING_LANGUAGE });
    } else if (state.step === 6 && previousStep !== 2) {
      dispatch({ type: "POR_QUE_SON_UTILES", language: ONBOARDING_LANGUAGE });
    } else if (previousStep === 2 && state.step === 6) {
      dispatch({ type: "HAS_USADO_PICTOGRAMAS", language: ONBOARDING_LANGUAGE });
    }
  }

  const handlePressOne = () => {
    if (state.step === 1) {
      setIsTherapistLocal(true);
      dispatch({ type: "HAS_USADO_PICTOGRAMAS", language: ONBOARDING_LANGUAGE });
    } else if (state.step === 2) {
      dispatch({ type: "REGISTER", language: ONBOARDING_LANGUAGE });
    } else if (state.step === 3) {
      dispatch({ type: "QUE_ES_UN_HORARIO_VISUAL", language: ONBOARDING_LANGUAGE });
    } else if (state.step === 4) {
      dispatch({ type: "POR_QUE_SON_UTILES", language: ONBOARDING_LANGUAGE });
    } else if (state.step === 5) {
      dispatch({ type: "REGISTER", language: ONBOARDING_LANGUAGE });
    }
  }

  const handlePressTwo = () => {
    if (state.step === 1) {
      setIsTherapistLocal(false);
      dispatch({ type: "HAS_USADO_PICTOGRAMAS", language: ONBOARDING_LANGUAGE });
    } else if (state.step === 2) {
      dispatch({ type: "QUE_ES_UN_PICTOGRAMA", language: ONBOARDING_LANGUAGE });
    }
  }

  return {
    landingPage,
    twoButtons,
    showProgressBar,
    progressValue,
    showBackbutton,
    title,
    justifyTitle,
    labelOne,
    labelTwo,
    customHeight,
    buttonVariant,
    icon,
    step,
    body,
    image,
    register,
    iconGoogle,
    isTherapistLocal,

    handleStart,
    handleBack,
    handlePressOne,
    handlePressTwo
  }
}