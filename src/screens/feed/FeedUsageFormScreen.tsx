import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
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

type Props = NativeStackScreenProps<InventoryStackParamList, "FeedUsageForm">;

export default function FeedUsageFormScreen({ navigation, route }: Props) {
  const { state, dispatch } = usePoultrix();
  const id = route.params?.id;
  const existing = state.feedUsage.find(u => u.id === id);

  const [batchId, setBatchId] = useState(existing?.batchId ?? (state.batches[0]?.id ?? ""));
  const [feedId, setFeedId] = useState(existing?.feedId ?? (state.feeds[0]?.id ?? ""));
  const [qtyKg, setQtyKg] = useState(String(existing?.qtyKg ?? ""));
  const [date, setDate] = useState(existing?.date ?? new Date().toISOString());

  const can = batchId && feedId && Number(qtyKg) > 0;

  const batchLabel = useMemo(() => state.batches.find(b => b.id === batchId)?.name ?? "", [state.batches, batchId]);
  const feedLabel = useMemo(() => state.feeds.find(f => f.id === feedId)?.name ?? "", [state.feeds, feedId]);

  const onSave = () => {
    dispatch({
      type: "UPSERT_FEED_USAGE",
      payload: { id: existing?.id ?? uid(), batchId, feedId, qtyKg: Number(qtyKg), date }
    });
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <TopBar title={existing ? "Edit Usage" : "Add Usage"} left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}>
        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>Usage entry</Text>
          <Text style={{ color: colors.subtext, marginTop: 4 }}>
            Select batch & feed by ID for now (frontend-only demo UI).
          </Text>

          <TextInput
            mode="outlined"
            label="Batch ID"
            value={batchId}
            onChangeText={setBatchId}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:format-list-bulleted" color={colors.subtext} />} />}
          />
          {batchLabel ? <Text style={styles.hint}>Selected: {batchLabel}</Text> : null}

          <TextInput
            mode="outlined"
            label="Feed ID"
            value={feedId}
            onChangeText={setFeedId}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:tag-outline" color={colors.subtext} />} />}
          />
          {feedLabel ? <Text style={styles.hint}>Selected: {feedLabel}</Text> : null}

          <TextInput
            mode="outlined"
            label="Quantity used (kg)"
            value={qtyKg}
            onChangeText={setQtyKg}
            keyboardType="decimal-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:scale" color={colors.subtext} />} />}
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

          <Button mode="contained" disabled={!can} onPress={onSave} style={{ marginTop: 14, borderRadius: 14, backgroundColor: colors.primary }} contentStyle={{ paddingVertical: 10 }}>
            Save
          </Button>

          <View style={{ marginTop: 12 }}>
            <Text style={{ color: colors.subtext, fontSize: 12 }}>
              Tip: Open Batches & Feed Inventory screens to copy IDs (demo shortcut).
            </Text>
          </View>
        </GlassCard>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  input: { marginTop: 10, backgroundColor: "rgba(8,26,42,0.65)" },
  hint: { color: "rgba(234,242,255,0.55)", marginTop: 6 },
});
