import React from "react";
import { ViewStyle } from "react-native";
import { SvgUri } from "react-native-svg";

type Props = {
  name: string; // iconify name, e.g. "mdi:egg"
  size?: number;
  color?: string;
  style?: ViewStyle;
};

export default function RemoteIcon({ name, size = 22, color = "#EAF2FF" }: Props) {
  const uri = `https://api.iconify.design/${encodeURIComponent(name)}.svg?color=${encodeURIComponent(color)}`;
  return <SvgUri width={size} height={size} uri={uri} />;
}
