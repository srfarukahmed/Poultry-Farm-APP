import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { formatDate } from "../../utils/format";
import { uid } from "../../utils/id";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BatchesStackParamList } from "../../navigation/modules/BatchesStack";

type Props = NativeStackScreenProps<BatchesStackParamList, "BatchDetail">;

export default function BatchDetailScreen({ navigation, route }: Props) {
  const { state, dispatch } = usePoultrix();
  const batch = state.batches.find(b => b.id === route.params.id);

  const [avgWeightKg, setAvgWeightKg] = useState("");
  const [mortalityCount, setMortalityCount] = useState("");

  const ageDays = useMemo(() => {
    if (!batch) return 0;
    return Math.max(0, Math.floor((Date.now() - new Date(batch.startDate).getTime()) / (1000 * 60 * 60 * 24)));
  }, [batch]);

  if (!batch) {
    return (
      <GradientBackground>
        <TopBar title="Batch" left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }} />
        <View style={{ padding: 14 }}>
          <GlassCard><Text style={{ color: colors.subtext }}>Batch not found.</Text></GlassCard>
        </View>
      </GradientBackground>
    );
  }

  const mortalityTotal = batch.dailyMortality.reduce((s, m) => s + m.count, 0);
  const stock = Math.max(0, batch.initialQty - mortalityTotal);
  const latestWeight = batch.dailyWeight[0]?.avgWeightKg ?? 0;

  const addDailyUpdate = () => {
    const weight = Number(avgWeightKg);
    const mort = Number(mortalityCount);
    const date = new Date().toISOString();

    dispatch({
      type: "UPSERT_BATCH",
      payload: {
        ...batch,
        dailyWeight: isFinite(weight) && weight > 0 ? [{ date, avgWeightKg: weight }, ...batch.dailyWeight] : batch.dailyWeight,
        dailyMortality: isFinite(mort) && mort >= 0 ? [{ date, count: mort }, ...batch.dailyMortality] : batch.dailyMortality,
      }
    });

    setAvgWeightKg("");
    setMortalityCount("");
  };

  return (
    <GradientBackground>
      <TopBar
        title="Batch Details"
        subtitle={`${batch.breed} • ${ageDays} days`}
        left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }}
        right={{ icon: "mdi:pencil-outline", onPress: () => navigation.navigate("BatchForm", { id: batch.id }) }}
      />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}>
        <GlassCard>
          <Text variant="titleLarge" style={{ color: colors.text, fontWeight: "800" }}>{batch.name}</Text>
          <Text style={{ color: colors.subtext, marginTop: 6 }}>
            Start: {formatDate(batch.startDate)} • Initial: {batch.initialQty} • Stock: {stock}
          </Text>

          <View style={styles.metrics}>
            <Metric icon="mdi:weight-kilogram" label="Latest avg weight" value={`${latestWeight.toFixed(2)} kg`} />
            <Metric icon="mdi:skull-outline" label="Total mortality" value={`${mortalityTotal}`} />
          </View>
        </GlassCard>

        <View style={{ height: 12 }} />

        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>Daily update</Text>
          <Text style={{ color: colors.subtext, marginTop: 4 }}>Log weight & mortality for better analytics</Text>

          <TextInput
            mode="outlined"
            label="Avg weight (kg)"
            value={avgWeightKg}
            onChangeText={setAvgWeightKg}
            keyboardType="decimal-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:weight-kilogram" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Mortality count"
            value={mortalityCount}
            onChangeText={setMortalityCount}
            keyboardType="number-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:skull-outline" color={colors.subtext} />} />}
          />

          <Button mode="contained" onPress={addDailyUpdate} style={{ marginTop: 12, borderRadius: 14, backgroundColor: colors.primary }}>
            Save update
          </Button>
        </GlassCard>

        <View style={{ height: 12 }} />

        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>Recent logs</Text>
          <View style={{ marginTop: 10, gap: 10 }}>
            {batch.dailyWeight.slice(0, 3).map((w) => (
              <LogRow key={w.date} icon="mdi:weight-kilogram" text={`Weight: ${w.avgWeightKg} kg`} date={w.date} />
            ))}
            {batch.dailyMortality.slice(0, 3).map((m) => (
              <LogRow key={m.date} icon="mdi:skull-outline" text={`Mortality: ${m.count}`} date={m.date} />
            ))}
            {batch.dailyWeight.length === 0 && batch.dailyMortality.length === 0 ? (
              <Text style={{ color: colors.subtext }}>No logs yet.</Text>
            ) : null}
          </View>
        </GlassCard>
      </ScrollView>
    </GradientBackground>
  );
}

function Metric({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
      <RemoteIcon name={icon} color={colors.secondary} size={22} />
      <View>
        <Text style={{ color: colors.subtext, fontSize: 12 }}>{label}</Text>
        <Text style={{ color: colors.text, fontWeight: "800" }}>{value}</Text>
      </View>
    </View>
  );
}

function LogRow({ icon, text, date }: { icon: string; text: string; date: string }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
      <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
        <RemoteIcon name={icon} color={colors.primary} size={18} />
        <Text style={{ color: colors.subtext }}>{text}</Text>
      </View>
      <Text style={{ color: "rgba(234,242,255,0.45)", fontSize: 12 }}>{formatDate(date)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  metrics: { marginTop: 14, gap: 12 },
  input: { marginTop: 10, backgroundColor: "rgba(8,26,42,0.65)" },
});
