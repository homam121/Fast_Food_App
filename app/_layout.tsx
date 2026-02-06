import { Stack ,SplashScreen } from "expo-router";
import "./globals.css";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import * as Sentry from '@sentry/react-native';
import useAuthStore from "@/store/auth.store";

Sentry.init({
  dsn: 'https://bde419e023153d8d226a772f90fde754@o4510833802412032.ingest.de.sentry.io/4510833891213392',

  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Enable Logs
  enableLogs: true,

  // Configure Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__,
});

export default Sentry.wrap(function RootLayout() {
  const {isLoading ,fetchAuthenticatedUsers} = useAuthStore()


  const [fontsLoaded,error] = useFonts({
    "QuicksandRegular": require("../assets/fonts/Quicksand-Regular.ttf"),
    "QuicksandBold": require("../assets/fonts/Quicksand-Bold.ttf"),
    "QuicksandSemiBold": require("../assets/fonts/Quicksand-SemiBold.ttf"),
    "QuicksandLight": require("../assets/fonts/Quicksand-Light.ttf"),
    "QuicksandMedium": require("../assets/fonts/Quicksand-Medium.ttf"),
  });
  
  useEffect(() => {
    if (error) {
    throw error;
  }
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded,error]);

  useEffect(() =>{
    fetchAuthenticatedUsers()
  },[])

  if(!fontsLoaded || isLoading) return null

  return <Stack screenOptions={{headerShown:false}}/>;
});