import * as Device from "expo-device";

export function getDeviceId() {
  return Device.osBuildId || Device.modelName;
}
