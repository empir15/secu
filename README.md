# 🔐 EmpireBook — Application Biométrique React Native

Application mobile premium avec authentification biométrique (empreinte digitale & Face ID).

## 📁 Architecture du projet

```
Empirebook/
├── App.tsx                          # Point d'entrée — state machine (splash→login→home)
├── src/
│   ├── screens/
│   │   ├── SplashScreen.tsx         # Écran de démarrage animé
│   │   ├── LoginScreen.tsx          # Authentification biométrique
│   │   └── HomeScreen.tsx           # Dashboard post-connexion
│   ├── services/
│   │   └── BiometricService.ts      # Logique biométrique (react-native-biometrics)
│   ├── hooks/
│   │   └── useBiometric.ts          # Hook personnalisé biométrie
│   ├── storage/
│   │   └── AuthStorage.ts           # Persistance AsyncStorage
│   └── utils/
│       └── theme.ts                 # Design system (couleurs, typo, espacement)
├── android/
│   └── app/src/main/
│       └── AndroidManifest.xml      # Permissions USE_BIOMETRIC + USE_FINGERPRINT
└── ios/
    └── BiometricApp/Info.plist      # NSFaceIDUsageDescription requis iOS
```

## 📦 Dépendances

```json
{
  "react-native-biometrics": "^3.0.1",
  "react-native-safe-area-context": "^5.5.2",
  "@react-native-async-storage/async-storage": "^2.x"
}
```

## 🚀 Installation

```bash
# 1. Cloner / se placer dans le dossier
cd c:\Users\teemm\reacte_projets\Empirebook

# 2. Installer les dépendances
npm install

# 3. Android — lancer le Metro bundler
npm start

# 4. Android — lancer sur émulateur/appareil
npm run android
```

## ⚙️ Configuration Android

**android/app/src/main/AndroidManifest.xml** — Permissions déjà ajoutées :
```xml
<uses-permission android:name="android.permission.USE_BIOMETRIC" />
<uses-permission android:name="android.permission.USE_FINGERPRINT" />
```

## ⚙️ Configuration iOS

Ajouter dans **ios/Empirebook/Info.plist** :
```xml
<key>NSFaceIDUsageDescription</key>
<string>EmpireBook utilise Face ID pour sécuriser votre connexion</string>
```

Puis :
```bash
cd ios && pod install && cd ..
npm run ios
```

## 🎨 Design System

| Token | Valeur |
|-------|--------|
| `Colors.primary` | `#6C63FF` (violet) |
| `Colors.secondary` | `#00D4AA` (turquoise) |
| `Colors.background` | `#0A0A0F` (noir profond) |
| `Colors.card` | `#1E1E2E` (surface) |
| `Colors.error` | `#FF4D6D` (rouge) |
| `Colors.success` | `#00D4AA` (vert) |

## 🔒 Flux d'authentification

```
App démarre
    ↓
SplashScreen (2.5s + animations)
    ↓
LoginScreen → BiometricService.checkAvailability()
    ├── Disponible → Affiche bouton biométrique
    │       ↓
    │   Utilisateur appuie → BiometricService.authenticate()
    │       ├── Succès → AuthStorage.setAuthenticated(true) → HomeScreen
    │       └── Échec  → Animation shake + message erreur
    └── Indisponible → Message informatif
```

## 🐛 Erreurs fréquentes

| Erreur | Solution |
|--------|----------|
| `BiometricError: No biometrics` | Configurer empreinte sur l'appareil |
| `USE_BIOMETRIC permission denied` | Vérifier AndroidManifest.xml |
| `Invariant Violation: TurboModuleRegistry` | Rebuild Android `./gradlew clean` |
| `AsyncStorage not found` | `npm install @react-native-async-storage/async-storage` |
| Face ID ne s'affiche pas iOS | Ajouter `NSFaceIDUsageDescription` dans Info.plist |

## 🏗️ Build Production Android

```bash
cd android
./gradlew assembleRelease
# APK → android/app/build/outputs/apk/release/app-release.apk
```

## ✨ Améliorations futures

- [ ] Navigation avec React Navigation (Stack + Tab)
- [ ] Authentification PIN de secours
- [ ] Biometric key pair (clé cryptographique)
- [ ] Mode multi-utilisateur
- [ ] Notifications push
- [ ] Intégration Supabase / Firebase
- [ ] Tests unitaires Jest
- [ ] CI/CD GitHub Actions
