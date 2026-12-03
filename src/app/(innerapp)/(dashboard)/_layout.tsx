import { useAuthStore } from '@/modules/auth/store/authStore';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';

const dashboardLaoyout = () => {


  const { isLoggedIn } = useAuthStore()

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name='dashboard' />
        <Stack.Screen name='about' />
        <Stack.Screen name='faqs' />
        <Stack.Screen name='myPhotos' />
        <Stack.Screen name='myProfile' />
        <Stack.Screen name='myArticles' />
        <Stack.Screen name='mySchedules' />
        <Stack.Screen
          name="avatarChange"
          options={{
            presentation: 'formSheet',
            sheetGrabberVisible: true,
            sheetAllowedDetents: [0.98],
            sheetCornerRadius: 28,
            sheetElevation: 24,
            headerTransparent: true,
            contentStyle: {
              backgroundColor: Platform.OS === 'ios' ? 'transparent' : '#ffffff',
            },
          }}
        />
      </Stack.Protected>
    </Stack>
  );
};

export default dashboardLaoyout;