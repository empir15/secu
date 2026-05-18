const fs = require('fs');
const path = require('path');

const filePath = path.join(
  __dirname,
  '..',
  'node_modules',
  'react-native-biometrics',
  'android',
  'src',
  'main',
  'java',
  'com',
  'rnbiometrics',
  'ReactNativeBiometrics.java',
);

if (!fs.existsSync(filePath)) {
  console.warn('[patch-react-native-biometrics] File not found, skipping.');
  process.exit(0);
}

const source = fs.readFileSync(filePath, 'utf8');
const patched = source
  .replace(
    'BiometricManager.Authenticators.BIOMETRIC_STRONG | BiometricManager.Authenticators.DEVICE_CREDENTIAL',
    'BiometricManager.Authenticators.BIOMETRIC_WEAK | BiometricManager.Authenticators.DEVICE_CREDENTIAL',
  )
  .replace(
    'return BiometricManager.Authenticators.BIOMETRIC_STRONG;',
    'return BiometricManager.Authenticators.BIOMETRIC_WEAK;',
  );

if (patched !== source) {
  fs.writeFileSync(filePath, patched);
  console.log('[patch-react-native-biometrics] Android BIOMETRIC_WEAK patch applied.');
} else {
  console.log('[patch-react-native-biometrics] Patch already applied.');
}
