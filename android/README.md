# Application Android Entre Nous 0.3.4
Ce projet Android Studio charge uniquement le site Vercel de la nouvelle
infrastructure. Il comprend une WebView verrouillée sur le domaine HTTPS
configuré, partage natif et scanner QR ZXing. Aucun site ChatGPT ni compte
de jeu nécessaire. Le jeu reste en ligne et chaque téléphone peut avoir
son propre réseau mobile.

## Paramétrer et compiler
1. Le site Vercel doit d'abord être publié à son adresse de production.
2. Ajouter dans gradle.properties : `entreNousOrigin=https://<domaine-vercel>`
   avec le vrai domaine de production (sans slash).
3. Ouvrir ce dossier android dans Android Studio, Java 17, SDK 35,
   AGP 8.7.3, Gradle 8.9.
4. Synchroniser Gradle puis Build > Build APK(s). APK de développement attendu :
   app/build/outputs/apk/debug/app-debug.apk.
   Ou `gradle :app:assembleDebug -PentreNousOrigin=https://<domaine-vercel>`.
5. Installer sur le smartphone, vérifier l'ouverture, les salons, le scan et
   le partage sur Android réel.
Pour une diffusion durable, signer les releases avec une clé que tu conserves.
L'environnement de préparation ne dispose pas du SDK Android : ces sources
n'ont pas été compilées ni testées sur un appareil, aucun APK n'est fourni.
