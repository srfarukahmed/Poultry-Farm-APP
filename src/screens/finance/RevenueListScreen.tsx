import React, { useMemo } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { bdt, formatDate } from "../../utils/format";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { FinanceStackParamList } from "../../navigation/modules/FinanceStack";

type Props = NativeStackScreenProps<FinanceStackParamList, "Revenue">;

export default function RevenueListScreen({ navigation }: Props) {
  const { state, dispatch } = usePoultrix();

  const totalRevenue = useMemo(
    () => state.sales.reduce((s, sale) => s + sale.price * sale.quantity, 0),
    [state.sales]
  );

  return (
    <GradientBackground>
      <TopBar
        title="Revenue"
        subtitle={`Total: ${bdt(totalRevenue)}`}
        left={{ icon: "mdi:arrow-left", onPress: () => navigation.navigate("Expenses") }}
        right={{ icon: "mdi:plus", onPress: () => navigation.navigate("RevenueForm") }}
      />
      <FlatList
        contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}
        data={state.sales}
        keyExtractor={(it) => it.id}
        ListEmptyComponent={<GlassCard><Text style={{ color: colors.subtext }}>No sales yet. Tap + to add.</Text></GlassCard>}
        renderItem={({ item }) => {
          const total = item.price * item.quantity;
          return (
            <GlassCard style={{ marginBottom: 12 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>{item.product}</Text>
                  <Text style={{ color: colors.subtext, marginTop: 4 }}>
                    Qty: {item.quantity} • Price: {item.price} • Total: {bdt(total)} • {formatDate(item.date)}
                  </Text>
                  <Text style={{ color: "rgba(234,242,255,0.55)", marginTop: 4 }}>Buyer: {item.buyer}</Text>
                </View>

                <View style={{ flexDirection: "row" }}>
                  <IconButton
                    icon={() => <RemoteIcon name="mdi:pencil-outline" color={colors.text} />}
                    onPress={() => navigation.navigate("RevenueForm", { id: item.id })}
                    mode="contained-tonal"
                    containerColor="rgba(14,43,58,0.72)"
                  />
                  <IconButton
                    icon={() => <RemoteIcon name="mdi:delete-outline" color={colors.danger} />}
                    onPress={() => dispatch({ type: "DELETE_SALE", id: item.id })}
                    mode="contained-tonal"
                    containerColor="rgba(14,43,58,0.72)"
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
