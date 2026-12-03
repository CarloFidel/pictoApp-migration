import { IMAGES_ROUTES } from '@/constants/routes/images.statics.routes'
import { PrimaryButtton } from '@/shared/components/ui'
import { router } from 'expo-router'
import { type AndroidSymbol, type SFSymbol } from 'expo-symbols'
import { View } from 'react-native'
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated'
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

  const animatedStyle = useHeigthTransition(customHeight!)
  return (
    <Animated.View entering={FadeInDown} className='w-full p-8 bg-linear-to-br from-white to-gray-400 rounded-2xl gap-8 shadow-lg'
      style={{ height: customHeight, ...animatedStyle }}

    >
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

              />
              {
                twoButtons && (
                  <PrimaryButtton
                    text={labelTwo}
                    variant={buttonVariant!}
                    size="lg"
                    onPress={onPressTwo}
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
            />
          </View>

        )
      }
      
    </Animated.View>
  )
}

