import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { ui } from "../../theme/ui";
import { usePoultrix } from "../../store/PoultrixStore";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { InventoryStackParamList } from "../../navigation/modules/InventoryStack";

type Props = NativeStackScreenProps<InventoryStackParamList, "FeedInventory">;

export default function FeedInventoryScreen({ navigation }: Props) {
  const { state, dispatch } = usePoultrix();

  return (
    <GradientBackground>
      <TopBar
        title="Inventory"
        subtitle="Feed & medicine stock"
        left={undefined}
        right={{ icon: "mdi:plus", onPress: () => navigation.navigate("FeedForm") }}
      />

      <View style={styles.switcher}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate("FeedInventory")}
          style={ui.btnPrimary}
          contentStyle={ui.btnContent}
          labelStyle={ui.btnLabel}
        >
          Feed Stock
        </Button>

        <Button
          mode="contained-tonal"
          onPress={() => navigation.navigate("FeedUsageList")}
          style={ui.btnSecondary}
          contentStyle={ui.btnContent}
          labelStyle={ui.btnLabel}
        >
          Feed Usage
        </Button>
      </View>

      <View style={styles.switcher}>
        <Button
          mode="contained-tonal"
          onPress={() => navigation.navigate("MedicineList")}
          style={ui.btnSecondary}
          contentStyle={ui.btnContent}
          labelStyle={ui.btnLabel}
        >
          Medicines
        </Button>

        <Button
          mode="contained-tonal"
          onPress={() => navigation.navigate("MedicineUsageList")}
          style={ui.btnSecondary}
          contentStyle={ui.btnContent}
          labelStyle={ui.btnLabel}
        >
          Med Usage
        </Button>
      </View>

      <FlatList
        contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}
        data={state.feeds}
        keyExtractor={(it) => it.id}
        ListEmptyComponent={
          <GlassCard>
            <Text style={{ color: colors.subtext }}>
              No feed items yet. Tap + to add your first feed stock.
            </Text>
          </GlassCard>
        }
        renderItem={({ item }) => {
          const low = item.qtyKg <= item.lowStockThresholdKg;
          return (
            <GlassCard style={{ marginBottom: 12, borderColor: low ? "rgba(255,90,122,0.55)" : colors.border }}>
              <View style={styles.row}>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text numberOfLines={1} ellipsizeMode="tail" variant="titleMedium" style={styles.title}>
                    {item.name}
                  </Text>
                  <Text style={styles.sub} numberOfLines={2} ellipsizeMode="tail">
                    Available: {item.qtyKg} kg • Alert below {item.lowStockThresholdKg} kg
                  </Text>
                  {low ? (
                    <Text style={{ color: colors.danger, marginTop: 4, fontWeight: "700" }} numberOfLines={1}>
                      Low stock
                    </Text>
                  ) : null}
                </View>

                <View style={styles.actions}>
                  <IconButton
                    icon={() => <RemoteIcon name="mdi:pencil-outline" color={colors.text} />}
                    onPress={() => navigation.navigate("FeedForm", { id: item.id })}
                    mode="contained-tonal"
                    containerColor="rgba(14,43,58,0.72)"
                    size={20}
                  />
                  <IconButton
                    icon={() => <RemoteIcon name="mdi:delete-outline" color={colors.danger} />}
                    onPress={() => dispatch({ type: "DELETE_FEED", id: item.id })}
                    mode="contained-tonal"
                    containerColor="rgba(14,43,58,0.72)"
                    size={20}
                  />
                </View>
              </View>
            </GlassCard>
          );
        }}
      />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  switcher: { flexDirection: "row", gap: 10, paddingHorizontal: 14, paddingBottom: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 10, alignItems: "center" },
  title: { color: colors.text, fontWeight: "800" },
  sub: { color: colors.subtext, marginTop: 6, lineHeight: 18 },
  actions: { flexDirection: "row", alignItems: "center" },
});
