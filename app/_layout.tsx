import { Stack ,SplashScreen } from "expo-router";
import "./globals.css";
import { useFonts } from "expo-font";
import { useEffect } from "react";

export default function RootLayout() {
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

  

  return <Stack screenOptions={{headerShown:false}}/>;
}
