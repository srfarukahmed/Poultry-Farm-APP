import "react-native-gesture-handler";
import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { PaperProvider } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import AppNavigator from "./src/navigation/AppNavigator";
import { PoultrixProvider } from "./src/store/PoultrixStore";
import { poultrixTheme } from "./src/theme/theme";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider
        theme={poultrixTheme}
        settings={{
          icon: (props) => <MaterialCommunityIcons {...props} />,
        }}
      >
        <PoultrixProvider>
          <StatusBar style="light" />
          <AppNavigator />
        </PoultrixProvider>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
