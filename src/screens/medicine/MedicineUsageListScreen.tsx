import React, { useMemo } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { ui } from "../../theme/ui";
import { usePoultrix } from "../../store/PoultrixStore";
import { formatDate } from "../../utils/format";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { InventoryStackParamList } from "../../navigation/modules/InventoryStack";

type Props = NativeStackScreenProps<InventoryStackParamList, "MedicineUsageList">;

export default function MedicineUsageListScreen({ navigation }: Props) {
  const { state, dispatch } = usePoultrix();

  const rows = useMemo(() => {
    return state.medicineUsage.map((u) => {
      const batch = state.batches.find((b) => b.id === u.batchId);
      const med = state.medicines.find((m) => m.id === u.medicineId);
      return {
        ...u,
        batchName: batch?.name ?? "Batch",
        medName: med?.name ?? "Medicine",
        unit: med?.unit ?? "",
      };
    });
  }, [state.medicineUsage, state.batches, state.medicines]);

  return (
    <GradientBackground>
      <TopBar
        title="Medicine Usage"
        subtitle="Dosage & stock deductions"
        left={{ icon: "mdi:arrow-left", onPress: () => navigation.navigate("MedicineList") }}
        right={{ icon: "mdi:plus", onPress: () => navigation.navigate("MedicineUsageForm") }}
      />

      <View style={styles.toolbar}>
        <Button
          mode="contained-tonal"
          onPress={() => navigation.navigate("MedicineList")}
          style={ui.btnSecondary}
          contentStyle={ui.btnContent}
          labelStyle={ui.btnLabel}
        >
          Medicine List
        </Button>
        <Button
          mode="contained"
          onPress={() => navigation.navigate("MedicineUsageForm")}
          style={ui.btnPrimary}
          contentStyle={ui.btnContent}
          labelStyle={ui.btnLabel}
        >
          Add Usage
        </Button>
      </View>

      <FlatList
        contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}
        data={rows}
        keyExtractor={(it) => it.id}
        ListEmptyComponent={
          <GlassCard>
            <Text style={{ color: colors.subtext }}>
              No medicine usage records yet. Tap + to add one.
            </Text>
          </GlassCard>
        }
        renderItem={({ item }) => (
          <GlassCard style={{ marginBottom: 12 }}>
            <View style={styles.row}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text numberOfLines={1} ellipsizeMode="tail" variant="titleMedium" style={styles.title}>
                  {item.medName}
                </Text>
                <Text style={styles.sub} numberOfLines={2} ellipsizeMode="tail">
                  {item.batchName} • {formatDate(item.date)}
                </Text>
                <Text style={{ color: "rgba(234,242,255,0.62)", marginTop: 6 }} numberOfLines={2} ellipsizeMode="tail">
                  Dosage: {item.dosage} • Used: {item.qtyUsed} {item.unit}
                </Text>
              </View>

              <View style={{ flexDirection: "row" }}>
                <IconButton
                  icon={() => <RemoteIcon name="mdi:pencil-outline" color={colors.text} />}
                  onPress={() => navigation.navigate("MedicineUsageForm", { id: item.id })}
                  mode="contained-tonal"
                  containerColor="rgba(14,43,58,0.72)"
                  size={20}
                />
                <IconButton
                  icon={() => <RemoteIcon name="mdi:delete-outline" color={colors.danger} />}
                  onPress={() => dispatch({ type: "DELETE_MEDICINE_USAGE", id: item.id })}
                  mode="contained-tonal"
                  containerColor="rgba(14,43,58,0.72)"
                  size={20}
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
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  title: { color: colors.text, fontWeight: "800" },
  sub: { color: colors.subtext, marginTop: 6, lineHeight: 18 },
});
