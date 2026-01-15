import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ExpenseListScreen from "../../screens/finance/ExpenseListScreen";
import ExpenseFormScreen from "../../screens/finance/ExpenseFormScreen";
import RevenueListScreen from "../../screens/finance/RevenueListScreen";
import RevenueFormScreen from "../../screens/finance/RevenueFormScreen";

export type FinanceStackParamList = {
  Expenses: undefined;
  ExpenseForm: { id?: string } | undefined;
  Revenue: undefined;
  RevenueForm: { id?: string } | undefined;
};

const Stack = createNativeStackNavigator<FinanceStackParamList>();

export default function FinanceStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Expenses" component={ExpenseListScreen} />
      <Stack.Screen name="ExpenseForm" component={ExpenseFormScreen} />
      <Stack.Screen name="Revenue" component={RevenueListScreen} />
      <Stack.Screen name="RevenueForm" component={RevenueFormScreen} />
    </Stack.Navigator>
  );
}
