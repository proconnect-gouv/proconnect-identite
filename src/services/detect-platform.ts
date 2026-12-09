import Bowser from "bowser";

const OS_NAMES = [
  "Android",
  "Bada",
  "BlackBerry",
  "Chrome OS",
  "HarmonyOS",
  "iOS",
  "Linux",
  "macOS",
  "PlayStation 4",
  "Roku",
  "Tizen",
  "WebOS",
  "Windows",
  "Windows Phone",
] as const;
type OsName = (typeof OS_NAMES)[number];
const isOsName = (name: string | undefined): name is OsName =>
  OS_NAMES.includes(name as OsName);
export const detectOs = (userAgent: string | undefined): OsName | undefined => {
  if (!userAgent) return undefined;
  const { name } = Bowser.parse(userAgent).os;
  return isOsName(name) ? name : undefined;
};

export type DeviceTypeStep =
  | { kind: "redirect"; to: "passkey" | "can-install-software" }
  | { kind: "render"; showMacOption: boolean };

export const getDeviceTypeStep = (
  userAgent: string | undefined,
  isManual?: boolean,
): DeviceTypeStep => {
  if (isManual) return { kind: "render", showMacOption: true };

  const os = detectOs(userAgent);

  if (os === "macOS") return { kind: "redirect", to: "passkey" };
  if (os === "Windows") return { kind: "render", showMacOption: false };
  if (os === undefined) return { kind: "render", showMacOption: true };

  return { kind: "redirect", to: "can-install-software" };
};
