import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BatchListScreen from "../../screens/batches/BatchListScreen";
import BatchFormScreen from "../../screens/batches/BatchFormScreen";
import BatchDetailScreen from "../../screens/batches/BatchDetailScreen";

export type BatchesStackParamList = {
  BatchList: undefined;
  BatchForm: { id?: string } | undefined;
  BatchDetail: { id: string };
};

const Stack = createNativeStackNavigator<BatchesStackParamList>();

export default function BatchesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BatchList" component={BatchListScreen} />
      <Stack.Screen name="BatchDetail" component={BatchDetailScreen} />
      <Stack.Screen name="BatchForm" component={BatchFormScreen} />
    </Stack.Navigator>
  );
}
