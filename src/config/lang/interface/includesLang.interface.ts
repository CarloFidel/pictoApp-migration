export interface onboardingContent {
  welcome: string;
  start: string;
  whatAreYou: string;
  therapist: string;
  patient: string;
  haveYouUsedPictograms: string;
  yes: string;
  no: string;
  continue: string;
  whatIsAPictogram: string;
  pictogramDefinition: string;
  pictogramExample: string;
  whatIsAVisualSchedule: string;
  visualScheduleDefinition: string;
  visualScheduleRoutine: string;
  visualScheduleBenefits: string;
  whyAreTheyUseful: string;
  autismVisualInformation: string;
  visualScheduleNeeds: string;
  presentInformationVisually: string;
  structureActivities: string;
  signUp: string;
  signInWithGoogle: string;
  signUpWithEmail: string;
  alreadyHaveAccount: string;
  signIn: string;
  ok: string;
}

export interface dashboardConetent {
  account: string;
  help: string;
  preferences: string;
  personalInformation: string;
  myPhotos: string;
  savedSchedules: string;
  myArticles: string;
  frequentlyAskedQuestions: string;
  aboutThisApp: string;
  language: string;
  logOut: string;
  personalInformationTitle: string; 
  therapist: string;
  email: string;
  confirm: string;
  changePassword: string;
  deleteAccount: string;
  delete: string;
  cancel: string;
  deleteAccountConfirmation: string;
  passwordChangeInstructions: string;
  ok: string;
  validFirstName: string;
  firstNameMinLength: string;
  firstNameLettersOnly: string;
  validLastName: string;
  lastNameMinLength: string;
  lastNameLettersOnly: string;
}

export interface LanguageContent {
  oboarding: onboardingContent;
  dashboard: dashboardConetent
}

export interface IncludesLang {
  en: LanguageContent;
  es: LanguageContent;
  ca: LanguageContent;
  fr: LanguageContent;
}

export type IncludesLangType = keyof IncludesLang;