const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

const nativewindConfig = withNativewind(config);

// react-native-css 3.1.0-rc.0 no reexporta AssetRegistry, así que expo-asset recibe
// undefined y ninguna fuente carga desde Metro (nativewind/react-native-css#570).
// Quitar cuando se actualice react-native-css.
const resolveRequest = nativewindConfig.resolver.resolveRequest;

nativewindConfig.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === "react-native" && /[\\/]node_modules[\\/]expo-asset[\\/]/.test(context.originModulePath)) {
    return context.resolveRequest(context, moduleName, platform);
  }
  return (resolveRequest ?? context.resolveRequest)(context, moduleName, platform);
};

module.exports = nativewindConfig;
