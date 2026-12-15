import { globalStyle } from '@/styles/global.style'
import { GlassView, isGlassEffectAPIAvailable } from 'expo-glass-effect'
import { useRef } from 'react'
import { Modal, Platform, StyleSheet, Text, View } from 'react-native'
import { PrimaryButtton } from '../ui'

interface Props {
    titleOne: string
    variantOne: 'filled' | 'outline' | 'alert'
    titleTwo?: string
    variantTwo?: 'filled' | 'outline' | 'alert'
    text: string
    visible: boolean
    effect: 'none' | 'regular' | 'clear'

    onPressOne: () => void
    onPressTwo: () => void
}

export const ConfirmModal = ({ titleOne, variantOne, titleTwo, variantTwo, text, onPressOne, onPressTwo, visible, effect = 'clear' }: Props) => {
    const blurTargetRef = useRef<View>(null)
    return (

        <Modal
            animationType='slide'
            transparent
            allowSwipeDismissal
            visible={visible}
            onRequestClose={onPressTwo}
        >
            <View className='flex-1 justify-end items-center p-2'>
                {
                    Platform.OS === 'ios' && isGlassEffectAPIAvailable() ? (
                        <GlassView
                            glassEffectStyle={effect}
                            tintColor="rgba(245, 245, 245, 0.3)"

                            style={styles.internalContainer}
                        >
                            <Text className='text-center text-3xl font-light'>{text}</Text>
                            <View className='gap-4 pb-4 w-full justify-center items-center'>
                                <PrimaryButtton
                                    text={titleOne}
                                    variant={variantOne}
                                    size='lg'
                                    onPress={onPressOne}
                                />
                                {
                                    titleTwo && (
                                        <PrimaryButtton
                                            text={titleTwo}
                                            variant={variantTwo ?? 'outline'}
                                            size='lg'
                                            onPress={onPressTwo}
                                        />
                                    )}
                            </View>



                        </GlassView>

                        //Pop up para android
                    ) : (
                        <View
                            style={globalStyle.shadow.large}
                            className='rounded-4xl bg-white/50 p-4 pt-6 h-1/3 justify-between items-center border border-gray-04'
                        >
                            <Text className='text-center text-3xl font-light'>{text}</Text>
                            <View className='gap-4 pb-4 w-full justify-center'>
                                <PrimaryButtton
                                    text={titleOne}
                                    variant={variantOne}
                                    size='lg'
                                    onPress={onPressOne}
                                />
                                {
                                    titleTwo && (
                                        <PrimaryButtton
                                            text={titleTwo}
                                            variant={variantTwo ?? 'outline'}
                                            size='lg'
                                            onPress={onPressTwo}
                                        />
                                    )}
                            </View>

                        </View>

                    )
                }
            </View>
        </Modal>

    );
}

const styles = StyleSheet.create({
    internalContainer: {
        width: '100%',
        borderRadius: 52,
        padding: 16,
        paddingTop: 24,
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16
    },
})