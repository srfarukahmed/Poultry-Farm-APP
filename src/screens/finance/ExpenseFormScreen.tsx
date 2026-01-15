import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Button, SegmentedButtons, Text, TextInput } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { uid } from "../../utils/id";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { FinanceStackParamList } from "../../navigation/modules/FinanceStack";
import type { Expense } from "../../types";

type Props = NativeStackScreenProps<FinanceStackParamList, "ExpenseForm">;

export default function ExpenseFormScreen({ navigation, route }: Props) {
  const { state, dispatch } = usePoultrix();
  const id = route.params?.id;
  const existing = state.expenses.find(e => e.id === id);

  const [type, setType] = useState<Expense["type"]>(existing?.type ?? "Feed");
  const [amount, setAmount] = useState(String(existing?.amount ?? ""));
  const [date, setDate] = useState(existing?.date ?? new Date().toISOString());
  const [notes, setNotes] = useState(existing?.notes ?? "");

  const can = Number(amount) > 0;

  const onSave = () => {
    dispatch({
      type: "UPSERT_EXPENSE",
      payload: {
        id: existing?.id ?? uid(),
        type,
        amount: Number(amount),
        date,
        notes: notes.trim() || undefined,
      }
    });
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <TopBar title={existing ? "Edit Expense" : "Add Expense"} left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}>
        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>Expense entry</Text>

          <Text style={{ color: colors.subtext, marginTop: 10, marginBottom: 6 }}>Expense type</Text>
          <SegmentedButtons
            value={type}
            onValueChange={(v) => setType(v as any)}
            buttons={[
              { value: "Feed", label: "Feed" },
              { value: "Medicine", label: "Medicine" },
              { value: "Labor", label: "Labor" },
              { value: "Chicks", label: "Chicks" },
              { value: "Other", label: "Other" },
            ]}
          />

          <TextInput
            mode="outlined"
            label="Amount (BDT)"
            value={amount}
            onChangeText={setAmount}
            keyboardType="number-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:cash" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Date (ISO)"
            value={date}
            onChangeText={setDate}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:calendar" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Notes (optional)"
            value={notes}
            onChangeText={setNotes}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:note-text-outline" color={colors.subtext} />} />}
          />

          <Button mode="contained" disabled={!can} onPress={onSave} style={{ marginTop: 14, borderRadius: 14, backgroundColor: colors.primary }} contentStyle={{ paddingVertical: 10 }}>
            Save
          </Button>
        </GlassCard>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  input: { marginTop: 10, backgroundColor: "rgba(8,26,42,0.65)" },
});
