import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.mikebrucker.brucks",
  appName: "Brucks",
  webDir: "out",
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  server: {
    androidScheme: "https",
  },
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      style: "DARK",
      backgroundColor: "#27272a",
    },
    SplashScreen: {
      launchShowDuration: 2000,
      autoHide: true,
      backgroundColor: "#27272a",
      showSpinner: false,
    },
  },
};

export default config;
