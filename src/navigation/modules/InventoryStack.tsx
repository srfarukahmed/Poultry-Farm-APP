import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import FeedInventoryScreen from "../../screens/feed/FeedInventoryScreen";
import FeedFormScreen from "../../screens/feed/FeedFormScreen";
import FeedUsageListScreen from "../../screens/feed/FeedUsageListScreen";
import FeedUsageFormScreen from "../../screens/feed/FeedUsageFormScreen";
import MedicineListScreen from "../../screens/medicine/MedicineListScreen";
import MedicineFormScreen from "../../screens/medicine/MedicineFormScreen";
import MedicineUsageListScreen from "../../screens/medicine/MedicineUsageListScreen";
import MedicineUsageFormScreen from "../../screens/medicine/MedicineUsageFormScreen";

export type InventoryStackParamList = {
  FeedInventory: undefined;
  FeedForm: { id?: string } | undefined;
  FeedUsageList: undefined;
  FeedUsageForm: { id?: string } | undefined;

  MedicineList: undefined;
  MedicineForm: { id?: string } | undefined;
  MedicineUsageList: undefined;
  MedicineUsageForm: { id?: string } | undefined;
};

const Stack = createNativeStackNavigator<InventoryStackParamList>();

export default function InventoryStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FeedInventory" component={FeedInventoryScreen} />
      <Stack.Screen name="FeedForm" component={FeedFormScreen} />
      <Stack.Screen name="FeedUsageList" component={FeedUsageListScreen} />
      <Stack.Screen name="FeedUsageForm" component={FeedUsageFormScreen} />

      <Stack.Screen name="MedicineList" component={MedicineListScreen} />
      <Stack.Screen name="MedicineForm" component={MedicineFormScreen} />
      <Stack.Screen name="MedicineUsageList" component={MedicineUsageListScreen} />
      <Stack.Screen name="MedicineUsageForm" component={MedicineUsageFormScreen} />
    </Stack.Navigator>
  );
}
