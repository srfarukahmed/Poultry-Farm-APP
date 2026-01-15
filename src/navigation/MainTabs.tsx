import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import DashboardScreen from "../screens/dashboard/DashboardScreen";
import BatchesStack from "./modules/BatchesStack";
import InventoryStack from "./modules/InventoryStack";
import FinanceStack from "./modules/FinanceStack";
import ProfileStack from "./modules/ProfileStack";
import RemoteIcon from "../components/RemoteIcon";
import { colors } from "../theme/theme";

export type MainTabsParamList = {
  Dashboard: undefined;
  Batches: undefined;
  Inventory: undefined;
  Finance: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<MainTabsParamList>();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "rgba(8,26,42,0.92)",
          borderTopColor: "rgba(234,242,255,0.08)",
          height: 64,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: "rgba(234,242,255,0.6)",
        tabBarIcon: ({ color }) => {
          const iconMap: Record<string, string> = {
            Dashboard: "mdi:view-dashboard",
            Batches: "mdi:format-list-bulleted",
            Inventory: "mdi:warehouse",
            Finance: "mdi:cash-multiple",
            Profile: "mdi:account-circle",
          };
          return <RemoteIcon name={iconMap[route.name]} color={color} size={22} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Batches" component={BatchesStack} />
      <Tab.Screen name="Inventory" component={InventoryStack} />
      <Tab.Screen name="Finance" component={FinanceStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );
}
