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
import type { FinanceStackParamList } from "../../navigation/modules/FinanceStack";

type Props = NativeStackScreenProps<FinanceStackParamList, "RevenueForm">;

export default function RevenueFormScreen({ navigation, route }: Props) {
  const { state, dispatch } = usePoultrix();
  const id = route.params?.id;
  const existing = state.sales.find(s => s.id === id);

  const [product, setProduct] = useState(existing?.product ?? "");
  const [quantity, setQuantity] = useState(String(existing?.quantity ?? ""));
  const [price, setPrice] = useState(String(existing?.price ?? ""));
  const [buyer, setBuyer] = useState(existing?.buyer ?? "");
  const [date, setDate] = useState(existing?.date ?? new Date().toISOString());

  const can = product.trim() && Number(quantity) > 0 && Number(price) > 0 && buyer.trim();

  const onSave = () => {
    dispatch({
      type: "UPSERT_SALE",
      payload: {
        id: existing?.id ?? uid(),
        product: product.trim(),
        quantity: Number(quantity),
        price: Number(price),
        buyer: buyer.trim(),
        date,
      }
    });
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <TopBar title={existing ? "Edit Sale" : "Add Sale"} left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}>
        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>Revenue entry</Text>

          <TextInput
            mode="outlined"
            label="Product sold (eggs, live birds, feed)"
            value={product}
            onChangeText={setProduct}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:tag-outline" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Quantity"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="number-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:counter" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Price (per unit)"
            value={price}
            onChangeText={setPrice}
            keyboardType="number-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:cash" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Buyer"
            value={buyer}
            onChangeText={setBuyer}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:account" color={colors.subtext} />} />}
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
        </GlassCard>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  input: { marginTop: 10, backgroundColor: "rgba(8,26,42,0.65)" },
});
