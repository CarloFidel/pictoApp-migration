import { useLoginGoogle } from '@/modules/auth/presentation/hooks/useLoginGoogle';
import { BlurComponent, CustomLoading, CustomPopUp } from '@/shared/components/common';
import { BackButton, PrimaryButtton } from '@/shared/components/ui';
import { useSwitchLanguages } from '@/shared/hook/useSwitchLanguages';
import { globalStyle } from '@/styles/global.style';
import { BlurTargetView } from 'expo-blur';
import { Link } from 'expo-router';
import type { ComponentRef } from 'react';
import { useRef } from 'react';
import { Image, StatusBar, Text, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PopUpOnboarding } from '../components/PopUpOnboarding';
import { CustomProgressBar } from '../components/PropgressBar';
import { useOnboarding } from '../hooks/useOnboarding';

const OnBoardingScreen = () => {

  const { width } = useWindowDimensions();
  const { ONBOARDING_LANG } = useSwitchLanguages()



  const {
    twoButtons,
    handleStart,
    showBackbutton,
    landingPage,
    showProgressBar,
    handleBack,
    progressValue,
    handlePressOne,
    handlePressTwo,
    title,
    labelOne,
    labelTwo,
    customHeight,
    buttonVariant,
    icon,
    justifyTitle,
    body,
    register,
    image,
    iconGoogle,
    step,
    isTherapistLocal,
  } = useOnboarding();

  const { mutate, isError, isPending, showPopUp, setShowPopUp, errorMessage } = useLoginGoogle()
  const blurTargetRef = useRef<ComponentRef<typeof View>>(null)

  let roles: string[]

  if (isTherapistLocal) {
    roles = ['therapist']
  } else {
    roles = ['user']
  }


  const handleSignInWithGoogle = async (token: string) => {
    mutate({ token, roles: roles })
  }

  return (
    <>
      <BlurTargetView style={{ flex: 1 }}>

        <SafeAreaView edges={['top']} className="h-full" style={{ backgroundColor: globalStyle.color.primary[400] }}>
          <StatusBar barStyle="light-content" />
          <View className="h-full items-center justify-center bg-linear-to-b from-primary-400 to-primary-700 px-4"
          >
            {
              showBackbutton && (
                <BackButton onPress={handleBack} />
              )
            }
            {
              showProgressBar && (
                <CustomProgressBar progressValue={progressValue} />
              )
            }

            {
              landingPage ? (
                <>
                  <Animated.View
                    entering={FadeIn.duration(300)}
                    className="justify-center items-center gap-4">
                    <Image
                      source={require("@/assets/images/icons.png")}
                      style={{
                        width: width * 0.8,
                        height: width * 0.3,
                        resizeMode: "contain",
                      }}
                    />
                    <Text
                      className="text-white text-3xl text-center mb-4 font-hanken-light"
                      style={{ width: width * 0.8 }}
                    >
                      {ONBOARDING_LANG.welcome}
                    </Text>
                  </Animated.View>
                  <Animated.View entering={FadeInDown} className="absolute bottom-8 mt-8 justify-end p-8">
                    <PrimaryButtton
                      text="Empezar"
                      variant="filled"
                      size="lg"
                      icon={{ ios: 'arrow.forward.circle', android: 'arrow_circle_right' }}
                      onPress={handleStart}

                    />
                  </Animated.View>

                </>
              ) : (
                <PopUpOnboarding
                  twoButtons={twoButtons}
                  onPressOne={handlePressOne}
                  onPressTwo={handlePressTwo}
                  title={title!} labelOne={labelOne!}
                  labelTwo={labelTwo!}
                  customHeight={customHeight!}
                  buttonVariant={buttonVariant as "outline" | "filled"}
                  icon={icon!}
                  justifyTitle={justifyTitle!}
                  body={body}
                  image={image}
                  register={register}
                  iconGoogle={iconGoogle}
                  step={step}
                  isTherapistLocal={isTherapistLocal}
                  onGoogleSignIn={handleSignInWithGoogle}
                />
              )
            }



          </View>
          {
            step === 6 || step === 1 && (
              <Animated.View
                entering={FadeInDown.duration(600)} exiting={FadeOutDown.duration(600)}
                className="absolute bottom-0 left-0 right-0 p-4 w-full flex justify-center items-center"
              >
                <Text className="text-white text-center text-[16px] mb-8"  >
                  Ya tienes cuenta?
                  <Link href="/login"> Inicia sesión</Link>
                </Text>
              </Animated.View>
            )
          }



        </SafeAreaView>
      </BlurTargetView>

      {
        isPending && (
          <BlurComponent blurTarget={blurTargetRef}>
            <CustomLoading />
          </BlurComponent>
        )}
      {isError && showPopUp && (
        <BlurComponent blurTarget={blurTargetRef}>
          <CustomPopUp
            text={errorMessage}
            onPress={() => { setShowPopUp(false) }}
            buttonText="Ok"
            warning
          />
        </BlurComponent>
      )
      }

    </>
  )
}

export default OnBoardingScreen