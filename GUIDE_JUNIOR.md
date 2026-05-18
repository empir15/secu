# 🚀 Guide du Projet EmpireBook pour les Développeurs Juniors

Bienvenue sur **EmpireBook** ! Ce document a été conçu spécialement pour t'aider à comprendre rapidement comment l'application fonctionne, sans te noyer dans les détails techniques complexes dès le début.

---

## 🎯 C'est quoi ce projet ?
EmpireBook est une application mobile "Premium" (similaire à une application bancaire) dont la particularité principale est son **système de sécurité par biométrie** (empreinte digitale sur Android, Face ID sur iPhone).

L'objectif de cette application est de montrer comment :
1. Restreindre l'accès à l'application avec la biométrie.
2. Construire une interface moderne avec des animations fluides.
3. Organiser le code de façon propre et professionnelle pour qu'il soit facile à maintenir.

---

## 📂 Comment est rangé le code ? (Architecture)

Tout notre code "utile" se trouve dans le dossier `src/` (source). L'architecture est découpée par "responsabilité" : chaque dossier a un rôle précis.

```text
Empirebook/
├── App.tsx                    👉 LE POINT D'ENTRÉE : C'est le chef d'orchestre qui décide quel écran afficher.
├── src/
│   ├── screens/               👉 LES ÉCRANS : Ce que l'utilisateur voit (Splash, Login, Home).
│   ├── services/              👉 LES OUTILS EXTERNES : Ce qui communique avec le téléphone (la biométrie).
│   ├── hooks/                 👉 LA LOGIQUE RÉUTILISABLE : Des fonctions React personnalisées (useBiometric).
│   ├── storage/               👉 LA MÉMOIRE : Sauvegarder des données (comme savoir si on est déjà connecté).
│   └── utils/                 👉 LE DESIGN : Les couleurs, les tailles de texte (theme.ts).
```

### Où commencer à lire ?
Commence par regarder `App.tsx`. C'est là que tout commence. Tu verras qu'il utilise un système très simple pour passer d'un écran à l'autre selon l'état (`splash` -> `login` -> `home`).

---

## 🧠 Les 3 concepts clés à comprendre

Pour bien comprendre le code, voici les 3 piliers du projet :

### 1. La Navigation par "État" (State Machine)
Au lieu d'utiliser une grosse librairie de navigation complexe au début, `App.tsx` utilise un simple "état" React (`useState`).
* Si l'état est "splash" ➡️ on montre le logo animé.
* Si l'état est "login" ➡️ on montre l'écran pour mettre son empreinte.
* Si l'état est "home" ➡️ on montre le tableau de bord de l'application.

### 2. Le Service Biométrique (`BiometricService.ts`)
On utilise la librairie `react-native-biometrics`. Le service `BiometricService.ts` agit comme un traducteur entre notre code et le téléphone. 
* Il demande au téléphone : "Hé, as-tu un lecteur d'empreinte ou Face ID ?" (`checkAvailability`)
* Il demande : "Vérifie le visage/l'empreinte de cet utilisateur s'il te plaît" (`authenticate`)

### 3. Le Hook Personnalisé (`useBiometric.ts`)
Dans React, la logique peut devenir compliquée si on la mélange avec l'affichage (l'interface UI). 
`useBiometric` s'occupe de faire le lien entre le `BiometricService` et l'écran `LoginScreen`. Il garde en mémoire si le téléphone est en train de chercher le capteur (`loading`), si une erreur s'est produite (`error`), etc. L'écran de connexion n'a plus qu'à afficher les boutons sans se soucier du fonctionnement interne !

---

## 🎨 Le Design System (`theme.ts`)

Pour que l'application soit jolie et cohérente, on n'écrit **jamais** de couleurs "en dur" comme `#FF0000` directement dans les composants.
Tout est centralisé dans le fichier `src/utils/theme.ts`.

Si on veut changer la couleur principale de toute l'application, on la change à un seul endroit : dans ce fichier `theme.ts` !

---

## 🔄 Le parcours utilisateur (Flux de l'app)

Voici ce qu'il se passe quand l'utilisateur lance l'application :

1. **Lancement (SplashScreen)** : L'utilisateur voit le logo et une animation d'accueil. Au bout de quelques secondes, l'application dit au chef d'orchestre (`App.tsx`) de passer à l'écran suivant.
2. **Connexion (LoginScreen)** : L'application vérifie d'abord si le téléphone a un capteur biométrique.
   * *S'il en a un* : L'utilisateur appuie sur le bouton, met son empreinte. Si c'est bon, on prévient `App.tsx`.
   * *Si ça échoue* : On affiche un message d'erreur et une petite animation pour secouer le formulaire (shake effect).
3. **Tableau de bord (HomeScreen)** : L'utilisateur est connecté et voit ses informations sécurisées. Il peut cliquer sur "Se déconnecter" pour revenir à l'écran de Login.

---

## 💡 Conseil pour les juniors

* **N'aie pas peur des animations (`Animated`)** : Dans `SplashScreen` et `LoginScreen`, tu verras beaucoup de code lié à `Animated`. C'est normal si ça a l'air impressionnant. Retiens juste que ça sert à faire bouger, grossir ou apparaître des éléments de manière fluide.
* **Lis les fichiers de la base vers le haut** : Commence par `theme.ts`, puis `BiometricService.ts`, puis `useBiometric.ts`, et enfin regarde comment `LoginScreen.tsx` utilise tout ça. C'est plus facile d'assembler les pièces du puzzle de cette façon !

Bon courage et bienvenue dans l'équipe de l'EmpireBook ! 🚀
