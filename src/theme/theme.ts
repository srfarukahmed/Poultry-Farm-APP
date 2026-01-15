import { MD3DarkTheme, MD3Theme } from "react-native-paper";

export const colors = {
  bg0: "#061623",
  bg1: "#081A2A",
  card: "#0E2B3A",
  card2: "#0B2332",
  primary: "#00C2A8",     // teal-green
  secondary: "#34B3FF",   // sky blue
  accent: "#00E5FF",
  success: "#35D07F",
  warning: "#FFC857",
  danger: "#FF5A7A",
  text: "#EAF2FF",
  subtext: "rgba(234,242,255,0.75)",
  border: "rgba(234,242,255,0.10)"
};

export const poultrixTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: colors.primary,
    secondary: colors.secondary,
    background: colors.bg1,
    surface: colors.card2,
    surfaceVariant: colors.card,
    onPrimary: "#00110C",
    onSecondary: "#001018",
    onBackground: colors.text,
    onSurface: colors.text,
    outline: colors.border,
  }
};
