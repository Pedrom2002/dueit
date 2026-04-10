import { Buffer } from "@craftzdog/react-native-buffer";
if (typeof globalThis.Buffer === "undefined") {
  globalThis.Buffer = Buffer;
}

import "expo-router/entry";
