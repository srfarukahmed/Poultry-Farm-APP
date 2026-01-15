import React, { useMemo } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Button, IconButton, SegmentedButtons, Text } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { bdt, formatDate } from "../../utils/format";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { FinanceStackParamList } from "../../navigation/modules/FinanceStack";

type Props = NativeStackScreenProps<FinanceStackParamList, "Expenses">;

export default function ExpenseListScreen({ navigation }: Props) {
  const { state, dispatch } = usePoultrix();

  const totalExpense = useMemo(() => state.expenses.reduce((s, e) => s + e.amount, 0), [state.expenses]);

  return (
    <GradientBackground>
      <TopBar
        title="Expenses"
        subtitle={`Total: ${bdt(totalExpense)}`}
        left={undefined}
        right={{ icon: "mdi:swap-horizontal", onPress: () => navigation.navigate("Revenue") }}
      />
      <View style={styles.toolbar}>
        <Button mode="contained" onPress={() => navigation.navigate("ExpenseForm")} style={styles.btn}>
          Add Expense
        </Button>
        <Button mode="contained-tonal" onPress={() => navigation.navigate("Revenue")} style={styles.btn}>
          Revenue
        </Button>
      </View>

      <FlatList
        contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}
        data={state.expenses}
        keyExtractor={(it) => it.id}
        ListEmptyComponent={<GlassCard><Text style={{ color: colors.subtext }}>No expenses yet. Tap Add Expense.</Text></GlassCard>}
        renderItem={({ item }) => (
          <GlassCard style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <View style={{ flex: 1 }}>
                <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>{item.type}</Text>
                <Text style={{ color: colors.subtext, marginTop: 4 }}>
                  {bdt(item.amount)} • {formatDate(item.date)} {item.notes ? `• ${item.notes}` : ""}
                </Text>
              </View>
              <View style={{ flexDirection: "row" }}>
                <IconButton
                  icon={() => <RemoteIcon name="mdi:pencil-outline" color={colors.text} />}
                  onPress={() => navigation.navigate("ExpenseForm", { id: item.id })}
                  mode="contained-tonal"
                  containerColor="rgba(14,43,58,0.72)"
                />
                <IconButton
                  icon={() => <RemoteIcon name="mdi:delete-outline" color={colors.danger} />}
                  onPress={() => dispatch({ type: "DELETE_EXPENSE", id: item.id })}
                  mode="contained-tonal"
                  containerColor="rgba(14,43,58,0.72)"
                />
              </View>
            </View>
          </GlassCard>
        )}
      />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  toolbar: { flexDirection: "row", gap: 10, paddingHorizontal: 14, paddingBottom: 10 },
  btn: { flex: 1, borderRadius: 14, backgroundColor: colors.primary },
});
