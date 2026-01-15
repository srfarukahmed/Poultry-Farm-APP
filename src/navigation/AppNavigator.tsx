import React from "react";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { enableScreens } from "react-native-screens";
import { usePoultrix } from "../store/PoultrixStore";
import AuthStack from "./AuthStack";
import MainTabs from "./MainTabs";
import { colors } from "../theme/theme";

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// Improves performance and avoids some edge-case navigation glitches across platforms.
enableScreens();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg1,
    card: colors.card2,
    text: colors.text,
    border: colors.border,
    primary: colors.primary
  },
};

export default function AppNavigator() {
  const { state } = usePoultrix();
  const authed = Boolean(state.authToken);

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!authed ? (
          <Stack.Screen name="Auth" component={AuthStack} />
        ) : (
          <Stack.Screen name="Main" component={MainTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
