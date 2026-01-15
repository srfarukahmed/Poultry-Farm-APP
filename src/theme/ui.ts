import { StyleSheet } from "react-native";
import { colors } from "./theme";

export const ui = StyleSheet.create({
  screenPad: { paddingHorizontal: 14 },
  toolbarRow: { flexDirection: "row", gap: 10, paddingHorizontal: 14, paddingBottom: 10 },
  btnPrimary: { flex: 1, borderRadius: 14, backgroundColor: colors.primary },
  btnSecondary: { flex: 1, borderRadius: 14, backgroundColor: "rgba(14,43,58,0.78)" },
  btnContent: { paddingVertical: 8 },
  btnLabel: { fontSize: 13, fontWeight: "700" },

  cardTitle: { color: colors.text, fontWeight: "800" },
  muted: { color: colors.subtext },

  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10 },
});
