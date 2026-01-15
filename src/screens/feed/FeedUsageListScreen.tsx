import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { formatDate } from "../../utils/format";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { InventoryStackParamList } from "../../navigation/modules/InventoryStack";

type Props = NativeStackScreenProps<InventoryStackParamList, "FeedUsageList">;

export default function FeedUsageListScreen({ navigation }: Props) {
  const { state, dispatch } = usePoultrix();

  const getBatchName = (id: string) => state.batches.find(b => b.id === id)?.name ?? "Unknown batch";
  const getFeedName = (id: string) => state.feeds.find(f => f.id === id)?.name ?? "Unknown feed";

  return (
    <GradientBackground>
      <TopBar
        title="Feed Usage"
        subtitle="Daily consumption logs"
        left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }}
        right={{ icon: "mdi:plus", onPress: () => navigation.navigate("FeedUsageForm") }}
      />
      <FlatList
        contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}
        data={state.feedUsage}
        keyExtractor={(it) => it.id}
        ListEmptyComponent={<GlassCard><Text style={{ color: colors.subtext }}>No usage logs yet. Tap + to add.</Text></GlassCard>}
        renderItem={({ item }) => (
          <GlassCard style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <View style={{ flex: 1 }}>
                <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>{getFeedName(item.feedId)}</Text>
                <Text style={{ color: colors.subtext, marginTop: 4 }}>
                  Batch: {getBatchName(item.batchId)} • {item.qtyKg} kg • {formatDate(item.date)}
                </Text>
              </View>

              <View style={{ flexDirection: "row" }}>
                <IconButton
                  icon={() => <RemoteIcon name="mdi:pencil-outline" color={colors.text} />}
                  onPress={() => navigation.navigate("FeedUsageForm", { id: item.id })}
                  mode="contained-tonal"
                  containerColor="rgba(14,43,58,0.72)"
                />
                <IconButton
                  icon={() => <RemoteIcon name="mdi:delete-outline" color={colors.danger} />}
                  onPress={() => dispatch({ type: "DELETE_FEED_USAGE", id: item.id })}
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
