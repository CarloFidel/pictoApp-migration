import { IMAGES_ROUTES } from '@/constants/routes/images.statics.routes'
import { PrimaryButtton } from '@/shared/components/ui'
import { globalStyle } from '@/styles/global.style'
import { GlassView } from 'expo-glass-effect'
import { router } from 'expo-router'
import { type AndroidSymbol, type SFSymbol } from 'expo-symbols'
import { Platform, StyleSheet, View } from 'react-native'
import Animated, { FadeIn, FadeInDown, createAnimatedComponent } from 'react-native-reanimated'
import { useHeigthTransition } from '../animation/HeigthTransition'
import { useGoogleSignIn } from '../hooks/useGoogleSignIn'

interface PopUpOnboardingProps {
  buttonVariant?: "outline" | "filled"
  icon?: { ios: string, android: string } | undefined
  twoButtons: boolean
  title: string
  justifyTitle: 'center' | 'start' | 'end'
  labelOne: string
  labelTwo: string
  customHeight?: number
  body?: string[];
  image?: boolean;
  register?: boolean;
  iconGoogle?: boolean;
  step?: number;
  isTherapistLocal?: boolean;

  onGoogleSignIn: (token: string) => void
  onPressOne: () => void
  onPressTwo?: () => void
}

export const PopUpOnboarding = ({
  twoButtons,
  onPressOne,
  onPressTwo,
  title,
  labelOne,
  labelTwo,
  customHeight,
  buttonVariant,
  icon,
  iconGoogle,
  justifyTitle,
  onGoogleSignIn,
  step = 0,
  register = false,
  body = undefined,
  image = undefined,
  isTherapistLocal = false }: PopUpOnboardingProps) => {


  const { handleGoogleSignIn } = useGoogleSignIn()

  const handleSignInWithGoogle = async () => {
    const token = await handleGoogleSignIn()
    if (token) {
      onGoogleSignIn(token ?? "")
    }
  }
  const AnimatedGlassView = createAnimatedComponent(GlassView)
  const animatedStyle = useHeigthTransition(customHeight!)

  const innerContent = (
    <>
      <Animated.Text
        entering={FadeIn.delay(100).duration(500 * step)}
        className={`text-text text-3xl font-hanken-regular text-${justifyTitle}`}
      >{title}
      </Animated.Text>
      {
        body ? (
          <Animated.View
            className='items-center justify-center gap-8 '>
            {
              body.filter((item, index) => index !== 2 && index !== 3).map((item, index) => (
                <Animated.Text key={item} entering={FadeIn.delay(100).duration(500)} className='text-text text-[18px] font-hanken-regular text-start'>
                  {item}
                </Animated.Text>
              ))
            }
            {
              image && (
                <Animated.Image
                  source={IMAGES_ROUTES.IMAGE_ONBOARDING_ICON}
                  style={[{
                    width: 200,
                    height: 200,
                  }]}
                  entering={FadeIn.delay(100).duration(500)}
                />
              )
            }
            {
              step === 5 ? (
                body.filter((item, index) => index !== 0 && index !== 1).map((item) => (
                  <Animated.Text key={item} entering={FadeIn.delay(200).duration(200)} className='text-text text-[18px] font-hanken-regular text-start px-4'>
                    {item}
                  </Animated.Text>
                ))

              )
                : body.filter((item, index) => index !== 0 && index !== 1).map((item) => (
                  <Animated.Text key={item} entering={FadeIn.delay(200).duration(200)} className='text-text text-[18px] font-hanken-regular text-start'>
                    {item}
                  </Animated.Text>
                ))

            }

            {
              !register && (
                <Animated.View >
                  <PrimaryButtton
                    text={labelOne}
                    distanceTop={20}
                    variant={buttonVariant!}
                    size="lg"
                    onPress={onPressOne}
                    icon={icon ? { ios: icon.ios as SFSymbol, android: icon.android as AndroidSymbol } : undefined}
                  />
                </Animated.View>
              )
            }


          </Animated.View>
        ) : (
          !register && (
            <Animated.View className='gap-4 justify-center items-center'>
              <PrimaryButtton
                text={labelOne}
                variant={buttonVariant!}
                size="lg"
                onPress={onPressOne}
                icon={icon ? { ios: icon.ios as SFSymbol, android: icon.android as AndroidSymbol } : undefined}
                backgroundColor='bg-white/40'

              />
              {
                twoButtons && (
                  <PrimaryButtton
                    text={labelTwo}
                    variant={buttonVariant!}
                    size="lg"
                    onPress={onPressTwo}
                    backgroundColor='bg-white/40'
                    />

                )
              }
            </Animated.View>

          )

        )
      }
      {
        register && (
          <View className='gap-4 justify-center items-center'>
            <PrimaryButtton
              text="SignIn con Google"
              variant='filled-dark'
              size="lg"
              onPress={handleSignInWithGoogle}
              backgroundColor='bg-black'
              iconRight={true}
              iconGoogle={iconGoogle}

            />
            <PrimaryButtton
              text="Regístrate con Email"
              variant='outline'
              size="lg"
              icon={{ ios: 'envelope', android: 'email' }}
              iconRight={true}
              onPress={() => router.push({
                pathname: '/register',
                params: {
                  roles: isTherapistLocal ? 'therapist' : 'user'
                }
              })}
              backgroundColor='bg-white/40'
              />
          </View>

        )
      }

    </>
  )
  if (Platform.OS === 'ios') {
    return (
      <AnimatedGlassView
        entering={FadeInDown}
        glassEffectStyle='clear'

        style={[styles.glassView, globalStyle.shadow.large, { height: customHeight, ...animatedStyle }]}>
        {innerContent}
      </AnimatedGlassView>
    )
  }
  return (
    <Animated.View entering={FadeInDown} className='w-full p-8 rounded-2xl gap-8 shadow-lg'
      style={[styles.glassView, { height: customHeight, ...animatedStyle }]}

    >
      {innerContent}
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  glassView: {
    width: '100%',
    padding: 20,
    borderRadius: 16,
    gap: 20,
    shadowColor: '#000',
   // backgroundColor: 'rgba(173, 210, 248, 0.73)',
    overflow: 'hidden',
    backgroundImage: 'linear-gradient(to bottom right, rgba(152, 203, 245, 0.77), rgba(245, 223, 248, 0.62))',
  },
})