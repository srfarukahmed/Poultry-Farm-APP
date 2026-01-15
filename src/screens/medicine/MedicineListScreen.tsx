import React, { useMemo, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Button, IconButton, Text, TextInput } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { ui } from "../../theme/ui";
import { usePoultrix } from "../../store/PoultrixStore";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { InventoryStackParamList } from "../../navigation/modules/InventoryStack";

type Props = NativeStackScreenProps<InventoryStackParamList, "MedicineList">;

export default function MedicineListScreen({ navigation }: Props) {
  const { state, dispatch } = usePoultrix();
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return state.medicines;
    return state.medicines.filter((m) => (m.name + " " + m.purpose).toLowerCase().includes(term));
  }, [q, state.medicines]);

  return (
    <GradientBackground>
      <TopBar
        title="Medicine"
        subtitle="Inventory & search"
        left={{ icon: "mdi:arrow-left", onPress: () => navigation.navigate("FeedInventory") }}
        right={{ icon: "mdi:plus", onPress: () => navigation.navigate("MedicineForm") }}
      />

      <View style={{ paddingHorizontal: 14, paddingBottom: 10 }}>
        <TextInput
          mode="outlined"
          value={q}
          onChangeText={setQ}
          placeholder="Search by name or purpose..."
          outlineStyle={{ borderRadius: 14 }}
          style={{ backgroundColor: "rgba(8,26,42,0.65)" }}
          left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:magnify" color={colors.subtext} />} />}
        />
      </View>

      <View style={styles.toolbar}>
        <Button
          mode="contained-tonal"
          onPress={() => navigation.navigate("MedicineUsageList")}
          style={ui.btnSecondary}
          contentStyle={ui.btnContent}
          labelStyle={ui.btnLabel}
        >
          Usage Logs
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
        data={list}
        keyExtractor={(it) => it.id}
        ListEmptyComponent={
          <GlassCard>
            <Text style={{ color: colors.subtext }}>
              No medicines yet. Tap + to add medicine stock.
            </Text>
          </GlassCard>
        }
        renderItem={({ item }) => (
          <GlassCard style={{ marginBottom: 12 }}>
            <View style={styles.row}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text numberOfLines={1} ellipsizeMode="tail" variant="titleMedium" style={styles.title}>
                  {item.name}
                </Text>
                <Text numberOfLines={2} ellipsizeMode="tail" style={styles.sub}>
                  {item.purpose} • Stock: {item.stock} {item.unit}
                </Text>
              </View>

              <View style={{ flexDirection: "row" }}>
                <IconButton
                  icon={() => <RemoteIcon name="mdi:pencil-outline" color={colors.text} />}
                  onPress={() => navigation.navigate("MedicineForm", { id: item.id })}
                  mode="contained-tonal"
                  containerColor="rgba(14,43,58,0.72)"
                  size={20}
                />
                <IconButton
                  icon={() => <RemoteIcon name="mdi:delete-outline" color={colors.danger} />}
                  onPress={() => dispatch({ type: "DELETE_MEDICINE", id: item.id })}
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
