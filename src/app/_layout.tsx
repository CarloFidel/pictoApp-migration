import { useFonts } from 'expo-font';
import * as Localization from 'expo-localization';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { INCLUDES_LANG } from '@/config/lang/includeLang';
import GlobalProvider from '@/config/providers/GlobalProvider';
import { useLanguageGlobal } from '@/shared/global/lang.global';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { View } from 'react-native';
import '../global.css';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    'HankenGrotesk-Light': require('@/assets/fonts/HankenGrotesk-Light.ttf'),
    'HankenGrotesk-Regular': require('@/assets/fonts/HankenGrotesk-Regular.ttf'),
    'HankenGrotesk-Medium': require('@/assets/fonts/HankenGrotesk-Medium.ttf'),
    'HankenGrotesk-Bold': require('@/assets/fonts/HankenGrotesk-Bold.ttf'),
  });

  const { setLang } = useLanguageGlobal()
  let principalLang: string

  const locales = Localization.useLocales()

  useEffect(() => {

    if (locales.length <= 0 || !locales) {
      principalLang = "en"
    }
    principalLang = locales[0].languageCode!

    const langFinded = INCLUDES_LANG.find((lang) => lang === principalLang)
    if (langFinded) {
      setLang(langFinded)
    } else {
      setLang("en")
    }
  }, [locales])


  useEffect(() => {
    GoogleSignin.configure({
      webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || '',
      profileImageSize: 120,
      iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || '',
    })

  }, [])


  useEffect(() => {
    // TEMPORAL: diagnóstico de carga de fuentes en Android. Quitar después.
    if (error) console.warn('[fuentes]', error.message, error.cause)

    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }


  return (
    <GlobalProvider>
      <View style={{ flex: 1 }}>
        <Slot />
      </View>
    </GlobalProvider>
  )
}