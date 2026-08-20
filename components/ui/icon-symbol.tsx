// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight, SymbolViewProps } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<SymbolViewProps["name"], ComponentProps<typeof MaterialIcons>["name"]>;
type IconSymbolName = keyof typeof MAPPING;

const MAPPING = {
  // Navigation
  "house.fill": "home",
  "magnifyingglass": "search",
  "map.fill": "map",
  "globe": "public",
  "person.fill": "person",
  "chevron.right": "chevron-right",
  "chevron.left": "chevron-left",
  "chevron.left.forwardslash.chevron.right": "code",
  "paperplane.fill": "send",

  // Actions
  "heart.fill": "favorite",
  "heart": "favorite-border",
  "star.fill": "star",
  "star": "star-border",
  "bookmark.fill": "bookmark",
  "bookmark": "bookmark-border",
  "square.and.arrow.up": "share",
  "arrow.down.doc": "download",
  "arrow.clockwise": "refresh",
  "xmark": "close",
  "xmark.circle.fill": "cancel",
  "checkmark.circle.fill": "check-circle",
  "checkmark": "check",
  "plus": "add",
  "minus": "remove",
  "trash.fill": "delete",
  "pencil": "edit",
  "camera.fill": "camera-alt",
  "photo": "photo",
  "photo.on.rectangle": "collections",

  // Info & UI
  "info.circle.fill": "info",
  "info.circle": "info-outline",
  "exclamationmark.triangle.fill": "warning",
  "bell.fill": "notifications",
  "bell": "notifications-none",
  "gear": "settings",
  "slider.horizontal.3": "tune",
  "list.bullet": "list",
  "square.grid.2x2.fill": "grid-view",
  "ellipsis": "more-horiz",
  "ellipsis.circle": "more-vert",

  // Location & Map
  "location.fill": "location-on",
  "location": "location-off",
  "map.circle.fill": "my-location",
  "arrow.triangle.turn.up.right.diamond.fill": "navigation",
  "flag.fill": "flag",
  "pin.fill": "push-pin",

  // Communication
  "phone.fill": "phone",
  "envelope.fill": "mail",
  "message.fill": "message",
  "bubble.left.and.bubble.right.fill": "forum",
  "bubble.left.fill": "chat",
  "mic.fill": "mic",
  "speaker.wave.2.fill": "volume-up",

  // Connectivity
  "wifi": "wifi",
  "wifi.slash": "wifi-off",
  "antenna.radiowaves.left.and.right": "cell-tower",
  "icloud.fill": "cloud",
  "icloud.and.arrow.down": "cloud-download",
  "icloud.and.arrow.up": "cloud-upload",

  // Emergency & Safety
  "sos": "sos",
  "cross.circle.fill": "local-hospital",
  "shield.fill": "shield",
  "shield.checkmark.fill": "verified-user",
  "exclamationmark.circle.fill": "error",

  // Travel & Tourism
  "airplane": "flight",
  "car.fill": "directions-car",
  "bicycle": "directions-bike",
  "figure.walk": "directions-walk",
  "mountain.2.fill": "landscape",
  "fork.knife": "restaurant",
  "bed.double.fill": "hotel",
  "ticket.fill": "local-activity",
  "bag.fill": "shopping-bag",

  // User & Profile
  "person.circle.fill": "account-circle",
  "person.2.fill": "group",
  "person.crop.circle.badge.plus": "person-add",
  "lock.fill": "lock",
  "lock.open.fill": "lock-open",
  "eye.fill": "visibility",
  "eye.slash.fill": "visibility-off",

  // AI & Tech
  "sparkles": "auto-awesome",
  "wand.and.stars": "auto-fix-high",
  "cpu": "memory",
  "brain": "psychology",
} as unknown as IconMapping;

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
