import React, { useMemo } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import SectionHeader from "../../components/SectionHeader";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { bdt } from "../../utils/format";

export default function DashboardScreen() {
  const { state, seedDemoData } = usePoultrix();

  const kpis = useMemo(() => {
    const totalBatches = state.batches.length;
    const activeBatches = state.batches.filter((b) => b.status === "Active").length;

    const totalExpense = state.expenses.reduce((s, e) => s + e.amount, 0);
    const totalRevenue = state.sales.reduce((s, sale) => s + sale.price * sale.quantity, 0);
    const profit = totalRevenue - totalExpense;

    const lowFeeds = state.feeds.filter((f) => f.qtyKg <= f.lowStockThresholdKg).length;

    return { totalBatches, activeBatches, totalExpense, totalRevenue, profit, lowFeeds };
  }, [state.batches, state.expenses, state.sales, state.feeds]);

  return (
    <GradientBackground>
      <TopBar
        title="Dashboard"
        subtitle={state.user?.farmName ?? "Your Farm"}
        left={undefined}
        right={{ icon: "mdi:seed", onPress: seedDemoData }}
      />
      <ScrollView contentContainerStyle={styles.container}>
        <SectionHeader title="Overview" right={<Text style={{ color: colors.subtext }}>Tap seed to add demo data</Text>} />
        <View style={styles.grid}>
          <KpiCard icon="mdi:format-list-bulleted" label="Total batches" value={`${kpis.totalBatches}`} />
          <KpiCard icon="mdi:check-circle-outline" label="Active batches" value={`${kpis.activeBatches}`} />
          <KpiCard icon="mdi:wallet-outline" label="Expenses" value={bdt(kpis.totalExpense)} />
          <KpiCard icon="mdi:cash-plus" label="Revenue" value={bdt(kpis.totalRevenue)} />
          <KpiCard icon="mdi:chart-line" label="Profit estimate" value={bdt(kpis.profit)} />
          <KpiCard icon="mdi:alert-outline" label="Low stock items" value={`${kpis.lowFeeds}`} danger={kpis.lowFeeds > 0} />
        </View>

        <SectionHeader title="Quick insights" />
        <GlassCard>
          <View style={{ gap: 8 }}>
            <Insight text={`You have ${kpis.activeBatches} active batch(es). Keep weight & mortality updated daily.`} icon="mdi:chicken" />
            <Insight
              text={`Low stock alerts: ${kpis.lowFeeds} feed item(s) below threshold.`}
              icon="mdi:warehouse-alert"
              danger={kpis.lowFeeds > 0}
            />
            <Insight text={`Track expenses regularly to get an accurate profit estimate.`} icon="mdi:cash-register" />
          </View>
        </GlassCard>

        <View style={{ height: 20 }} />
      </ScrollView>
    </GradientBackground>
  );
}

function KpiCard({ icon, label, value, danger }: { icon: string; label: string; value: string; danger?: boolean }) {
  return (
    <GlassCard style={[styles.kpi, danger ? { borderColor: "rgba(255,90,122,0.55)" } : null]}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <RemoteIcon name={icon} color={danger ? colors.danger : colors.secondary} size={22} />
        <Text style={{ color: colors.subtext, fontSize: 12 }}>{label}</Text>
      </View>
      <Text variant="titleLarge" style={{ marginTop: 10, color: colors.text, fontWeight: "800" }}>
        {value}
      </Text>
    </GlassCard>
  );
}

function Insight({ text, icon, danger }: { text: string; icon: string; danger?: boolean }) {
  return (
    <View style={{ flexDirection: "row", gap: 10, alignItems: "flex-start" }}>
      <RemoteIcon name={icon} color={danger ? colors.danger : colors.primary} size={22} />
      <Text style={{ color: colors.subtext, flex: 1, lineHeight: 18 }}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 14, paddingBottom: 30 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  kpi: { width: "48%" },
});
