import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Button, Chip, IconButton, Text } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { formatDate } from "../../utils/format";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BatchesStackParamList } from "../../navigation/modules/BatchesStack";

type Props = NativeStackScreenProps<BatchesStackParamList, "BatchList">;

export default function BatchListScreen({ navigation }: Props) {
  const { state, dispatch } = usePoultrix();

  return (
    <GradientBackground>
      <TopBar title="Batches" subtitle="Track breed, age, stock, health" right={{ icon: "mdi:plus", onPress: () => navigation.navigate("BatchForm") }} />
      <FlatList
        contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}
        data={state.batches}
        keyExtractor={(it) => it.id}
        ListEmptyComponent={
          <GlassCard>
            <Text style={{ color: colors.subtext }}>
              No batches yet. Tap + to add your first batch.
            </Text>
          </GlassCard>
        }
        renderItem={({ item }) => {
          const ageDays = Math.max(0, Math.floor((Date.now() - new Date(item.startDate).getTime()) / (1000 * 60 * 60 * 24)));
          const currentMortality = item.dailyMortality.reduce((s, m) => s + m.count, 0);
          const currentStock = Math.max(0, item.initialQty - currentMortality);

          return (
            <GlassCard style={{ marginBottom: 12 }}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>
                    {item.name}
                  </Text>
                  <Text style={{ color: colors.subtext, marginTop: 4 }}>
                    {item.breed} • {ageDays} days • Start {formatDate(item.startDate)}
                  </Text>
                </View>
                <Chip
                  style={{ backgroundColor: item.status === "Active" ? "rgba(53,208,127,0.18)" : "rgba(255,200,87,0.18)" }}
                  textStyle={{ color: item.status === "Active" ? colors.success : colors.warning }}
                >
                  {item.status}
                </Chip>
              </View>

              <View style={styles.metrics}>
                <Metric icon="mdi:account-group" label="Current stock" value={`${currentStock}`} />
                <Metric icon="mdi:skull-outline" label="Mortality" value={`${currentMortality}`} />
              </View>

              <View style={styles.actions}>
                <Button
                  mode="contained-tonal"
                  onPress={() => navigation.navigate("BatchDetail", { id: item.id })}
                  style={{ borderRadius: 14 }}
                >
                  View
                </Button>
                <IconButton
                  icon={() => <RemoteIcon name="mdi:pencil-outline" color={colors.text} />}
                  onPress={() => navigation.navigate("BatchForm", { id: item.id })}
                  mode="contained-tonal"
                  containerColor="rgba(14,43,58,0.72)"
                />
                <IconButton
                  icon={() => <RemoteIcon name="mdi:delete-outline" color={colors.danger} />}
                  onPress={() => dispatch({ type: "DELETE_BATCH", id: item.id })}
                  mode="contained-tonal"
                  containerColor="rgba(14,43,58,0.72)"
                />
              </View>
            </GlassCard>
          );
        }}
      />
    </GradientBackground>
  );
}

function Metric({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <RemoteIcon name={icon} color={colors.secondary} size={18} />
      <View>
        <Text style={{ color: colors.subtext, fontSize: 12 }}>{label}</Text>
        <Text style={{ color: colors.text, fontWeight: "700" }}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  metrics: { flexDirection: "row", justifyContent: "space-between", marginTop: 12 },
  actions: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 14 },
});
