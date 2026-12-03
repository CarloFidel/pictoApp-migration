import { IMAGES_ROUTES } from '@/constants/routes/images.statics.routes';
import { globalStyle } from '@/styles/global.style';
import { GlassView, isGlassEffectAPIAvailable } from 'expo-glass-effect';
import { SymbolView, type AndroidSymbol, type SFSymbol } from 'expo-symbols';
import { Image, Platform, Pressable, PressableProps, Text, useWindowDimensions } from 'react-native';

interface PrimaryButttonProps extends PressableProps {
  text: string;
  variant: 'outline' | 'filled' | 'alert' | 'disabled' | 'filled-dark';
  size: 'sm' | 'md' | 'lg';
  icon?: {
    ios: SFSymbol;
    android: AndroidSymbol;
  }
  backgroundColor?: string;
  distanceTop?: number;
  iconRight?: boolean;
  iconGoogle?: boolean
}

export const PrimaryButtton = ({ text, variant, backgroundColor, size, icon, distanceTop, iconRight, iconGoogle, ...props }: PrimaryButttonProps) => {

  const { width, height } = useWindowDimensions();
  const buttonWidth = size === 'sm' ? width * 0.4 : size === 'md' ? width * 0.6 : width * 0.87;
  const buttonPadding = size === 'sm' ? 10 : size === 'md' ? 14 : 18;
  const buttonBackground =
    variant === 'outline' ? 'bg-background-light' :
      variant === 'filled' ? 'bg-primary-600' :
        variant === 'alert' ? 'bg-alert' :
          variant === 'disabled' ? 'bg-gray-04' : 'bg-primary-500';

  const textColor = variant === 'outline' ? 'text-text' :
    variant === 'filled' ? 'text-white' :
      variant === 'alert' ? 'text-white' :
        variant === 'disabled' ? 'text-gray-400' : 'text-white';

  const iconColor = variant === 'outline' ? '#333333' :
    variant === 'filled' ? 'white' :
      variant === 'alert' ? 'white' :
        variant === 'disabled' ? '#9E9E9EA7' : 'white';

  const border = {
    borderWidth: variant === 'outline' ? 1 : 0,
    borderColor: variant === 'outline' ? '#3333' : 'transparent',
  }


  if (Platform.OS === 'ios' && isGlassEffectAPIAvailable()) {
    return (
      <GlassView
        isInteractive
        onClick={props.onPress}
        style={[
          globalStyle.glassPrimaryButton, {
            backgroundColor: backgroundColor ? backgroundColor : buttonBackground,
            width: buttonWidth,
            marginTop: distanceTop ? distanceTop : 0
          }]}
        tintColor={
          variant === 'outline' ? 'transparent' :
            variant === 'alert' ? globalStyle.color.alert :
              variant === 'disabled' ? globalStyle.color.gray['04'] :
                variant === 'filled' ? globalStyle.color.primary[500] :
                  variant === 'filled-dark' ? 'black' : 'transparent'
        }


      >
        <Pressable
          className={`items-center justify-center gap-2 ${iconRight ? 'flex-row-reverse' : 'flex-row'}`}
          style={{
            width: buttonWidth,
            height: buttonPadding * 3.5,
            //backgroundColor: 'red',
          }}
          disabled={variant === 'disabled'}
          {...props}
          onPress={props.onPress}
        >
          <Text className={`${textColor} text-center font-hanken text-lg`}>{text}</Text>
          {icon ? (
            <SymbolView
              name={icon}
              tintColor={iconColor}
              size={23}
            />
          ) : null}
          {
            iconGoogle ? (
              <Image source={IMAGES_ROUTES.LOGO_GOOGLE} className='w-6 h-6' />
            ) : null
          }


        </Pressable>

      </GlassView>
    )
  }


  return (
    <Pressable
      className={`${backgroundColor ? backgroundColor : buttonBackground} rounded-3xl  items-center justify-center gap-2 ${globalStyle.buttonPress} ${iconRight ? 'flex-row-reverse' : 'flex-row'}`}
      disabled={variant === 'disabled'}
      style={[{
        width: buttonWidth,
        padding: buttonPadding,
        borderColor: border.borderColor,
        borderWidth: border.borderWidth,
        marginTop: distanceTop ? distanceTop : 0,
      },
        //variant !== 'disabled' && globalStyle.shadow.small,
      ]}
      {...props}
    >
      <Text className={`${textColor} text-center font-hanken text-lg`}>{text}</Text>
      {icon ? (
        <SymbolView
          name={icon}
          tintColor={iconColor}
          size={23}
        />
      ) : null}
      {
        iconGoogle ? (
          <Image source={IMAGES_ROUTES.LOGO_GOOGLE} className='w-6 h-6' />
        ) : null
      }
    </Pressable>
  )
}

