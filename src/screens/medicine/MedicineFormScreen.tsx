import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { uid } from "../../utils/id";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { InventoryStackParamList } from "../../navigation/modules/InventoryStack";

type Props = NativeStackScreenProps<InventoryStackParamList, "MedicineForm">;

export default function MedicineFormScreen({ navigation, route }: Props) {
  const { state, dispatch } = usePoultrix();
  const id = route.params?.id;
  const existing = state.medicines.find(m => m.id === id);

  const [name, setName] = useState(existing?.name ?? "");
  const [purpose, setPurpose] = useState(existing?.purpose ?? "");
  const [stock, setStock] = useState(String(existing?.stock ?? ""));
  const [unit, setUnit] = useState(existing?.unit ?? "vials");

  const can = name.trim() && purpose.trim() && Number(stock) >= 0 && unit.trim();

  const onSave = () => {
    dispatch({
      type: "UPSERT_MEDICINE",
      payload: { id: existing?.id ?? uid(), name: name.trim(), purpose: purpose.trim(), stock: Number(stock), unit: unit.trim() }
    });
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <TopBar title={existing ? "Edit Medicine" : "Add Medicine"} left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}>
        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>Medicine inventory</Text>

          <TextInput
            mode="outlined"
            label="Name"
            value={name}
            onChangeText={setName}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:pill" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Purpose"
            value={purpose}
            onChangeText={setPurpose}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:clipboard-text-outline" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Stock quantity"
            value={stock}
            onChangeText={setStock}
            keyboardType="number-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:warehouse" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Unit (e.g., vials, bottles, ml)"
            value={unit}
            onChangeText={setUnit}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:format-letter-case" color={colors.subtext} />} />}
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
