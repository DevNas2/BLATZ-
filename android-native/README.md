# BLAZT Android Free

Application native Kotlin pour Android 8 et versions suivantes. Ouvrir ce dossier dans Android Studio avec le JDK 17 ou 21 et le SDK Android 35.

## Construction

Depuis ce dossier :

    .\gradlew.bat :app:testDebugUnitTest :app:assembleDebug
    .\gradlew.bat :app:bundleRelease

L’AAB de publication nécessite une signature de publication configurée par l’équipe. L’APK de test est produit dans `app/build/outputs/apk/debug`. Le script `build-offline.ps1` utilise les outils Android et Kotlin locaux pour générer et vérifier un APK de débogage dans `offline-build`.

## Fonctionnement

Quatre onglets donnent accès à l’accueil, l’exploration, les partenaires et le profil. Les favoris locaux se consultent depuis le profil. L’exploration utilise des pages de 20 éléments. La première action sur Rejoindre prépare l’invitation, puis une seconde action ouvre WhatsApp.

L’application partage le projet Supabase BLATZ avec le Web. Les paramètres publics sont dans `Directory.kt`. Les candidatures partenaires utilisent la fonction existante. La connexion Google, la synchronisation de compte et la gestion des publications personnelles restent à intégrer. La proposition de groupe indique cette indisponibilité.

Voir `../BLAZT-FREE-REPORT.md` pour les mesures, les limites et les opérations restantes.
