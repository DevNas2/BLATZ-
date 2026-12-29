# BLAZT Free V1 — Rapport de travail

## Périmètre et état

Référence de départ GitHub [DevNas2/BLATZ-](https://github.com/DevNas2/BLATZ-) au commit `d9f5473854a412e2e6b416ec46bd2feb81b7a760`. Branche de travail `work/blazt-free-v1`. Le point de départ reste accessible dans l’historique Git. Le déploiement Pages observé sur ce commit a réussi. Aucun déploiement de cette version n’a été effectué.

Le projet Supabase BLATZ est actif au moment du relevé. Les clients Web et Android utilisent le même projet via PostgREST. Les demandes de partenariat utilisent la fonction existante. Aucun changement de schéma ou de données de production n’a été réalisé.

```mermaid
flowchart LR
  W[Web BLAZT] --> P[PostgREST]
  A[Android Kotlin] --> P
  W --> F[Fonction partenaires]
  A --> F
  P --> D[PostgreSQL BLATZ]
  W --> L[Stockage local Web]
  A --> M[Stockage local Android]
```

## Inventaire

- Web : `index.html`, `partners-admin.html`, manifeste PWA, service worker et ressources à la racine. Les emplacements publicitaires existants sont conservés.
- Android : `android-native`, interface Android native en Kotlin, composants visuels dans `Design.kt`, accès aux données dans `Directory.kt`.
- Supabase : tables publiques observées `groups`, `group_submissions`, `partners`, `partners_login_attempts`, `publications`, `categories`, `subscriptions`, `subscription_items`. Une migration est enregistrée dans le projet. Le RPC de compteur et la fonction partenaires sont utilisés par les clients.
- La table `groups` ne contient pas de date de publication, de langue ou de mots-clés. Le tri par identifiant est stable et ne représente pas une date. Ces filtres et recommandations attendent un contrat de données adapté.

## Relevé des ressources

Mesures ponctuelles réalisées par lecture de la base pendant cette session.

| Mesure | Résultat | Statut |
| --- | --- | --- |
| Taille PostgreSQL | 12 523 187 octets | VALIDÉE pour ce relevé |
| Objets Storage, somme des tailles renseignées dans les métadonnées | 5 472 480 octets | À CONFIRMER avec le tableau de bord |
| Groupes | 43 | VALIDÉE pour ce relevé |
| Partenaires | 3 | VALIDÉE pour ce relevé |
| Taille moyenne d’une ligne group | 7 819 octets selon PostgreSQL | Estimation, pas une mesure HTTP |
| Transfert mis en cache et non mis en cache | Non mesuré | À CONFIRMER |
| MAU Auth, appels Edge, pics de connexions | Non mesurés | À CONFIRMER |
| Realtime | Aucun abonnement ajouté | À CONFIRMER pour l’ensemble du projet |

Les quotas commerciaux doivent être revérifiés dans le tableau de bord avant lancement. Les seuils internes du cahier sont des seuils de décision. Le relevé de taille seul ne valide pas le forfait Free.

Références [tarifs Supabase](https://supabase.com/pricing), [mise en pause](https://supabase.com/docs/guides/platform/free-project-pausing), [sauvegardes](https://supabase.com/docs/guides/platform/backups).

## Réduction et fonctionnalités

| Fonction | État |
| --- | --- |
| Exploration publique et recherche | À AJUSTER, pagination de 20 et recherche simple ajoutées aux clients |
| Favoris locaux | À AJUSTER, instantanés locaux pour rester disponibles hors ligne |
| Synchronisation des favoris avec un compte | À CONFIRMER, dépend du parcours de connexion et du modèle de données |
| Invitation | À AJUSTER, première action prépare, seconde ouvre WhatsApp |
| Soumission de groupe | BLOQUÉE dans les interfaces modifiées en attendant le parcours de compte demandé |
| Google, profil et gestion des publications personnelles | À CONFIRMER, intégration complète à réaliser |
| Partenaires | À AJUSTER, pagination et cache de cinq minutes |
| Langue, date et recommandations par intérêts | BLOQUÉES pour le catalogue groups actuel |
| Administration existante | À CONFIRMER, aucun changement de production |
| Centre de notifications et suppression de compte | À CONFIRMER |
| SMS, push, Realtime généralisé et recherche avancée | REPORTÉS |
| Audit des droits, rôles et politiques | Non réalisé dans ce travail |
| Publication Web et APK | À CONFIRMER, validation préalable requise |

La liste des groupes est ordonnée par identifiant décroissant. Les noms et descriptions sont recherchés avec la catégorie. Le bouton de tri Android propose aussi le nom. Les anciens favoris sont récupérés depuis le cache disponible. Les favoris dont le contenu n’est plus local peut nécessiter une connexion.

## Requêtes et transferts

Avant, la lecture Web et Android demandait tout le catalogue. Après, une page demande au plus 20 groupes, et les pages suivantes sont chargées sur demande. Avec 43 lignes, cela représente jusqu’à 20 lignes pour la première page au lieu de 43. Une recherche déclenche une requête après temporisation. Chaque page suivante coûte une requête. Un clic volontaire sur l’ouverture peut déclencher un appel au compteur existant.

La taille des lignes en base ne correspond pas au volume réseau. Les images, la compression HTTP et les caches changent le transfert réel. Les mesures HTTP sur plusieurs appareils et réseaux restent à réaliser. Aucun test de charge de production n’a été lancé.

## Suivi manuel

Consulter la page Usage de Supabase avant la bêta et régulièrement pendant celle-ci. Reporter la date, la période, la valeur et le quota pour la base, Storage, les deux types de transfert, Auth, Edge et Realtime. Suivre également erreurs et latence. Appliquer les seuils internes du cahier et suspendre les ajouts non essentiels en zone rouge. Aucune surveillance automatique n’est installée.

## Sauvegarde et restauration

Avant toute migration, effectuer un export logique avec les outils officiels Supabase et copier séparément les objets Storage essentiels. Conserver une copie hors du projet dans un emplacement à accès restreint et consigner date, périmètre, taille et résultat. Planifier un export régulier adapté à l’activité.

Tester la restauration dans un environnement local séparé, vérifier les nombres de lignes et les fichiers, puis documenter le résultat. Aucune restauration n’a été effectuée pendant cette session. Le forfait Free ne comprend pas de sauvegardes automatiques quotidiennes selon la documentation consultée.

## Reprise après pause

Vérifier l’état du projet dans le tableau de bord. Si le projet est en pause, utiliser la procédure de restauration proposée par Supabase, attendre le retour à l’état actif et vérifier les parcours de lecture. Le forfait Free peut être mis en pause après une période de faible activité. Aucun trafic artificiel de maintien n’est ajouté.

## Développement et distribution

Web : ouvrir `index.html` via un serveur HTTP local et vérifier la connexion au projet prévu. Le déploiement Pages exige une approbation. Android : ouvrir `android-native` dans Android Studio, utiliser le JDK 17 ou 21 et le SDK 35, puis synchroniser Gradle. Les paramètres locaux du SDK restent hors du dépôt.

Commandes Gradle depuis `android-native` :

    .\gradlew.bat :app:testDebugUnitTest :app:assembleDebug
    .\gradlew.bat :app:bundleRelease

Le script `build-offline.ps1` fournit une voie locale de génération de l’APK de débogage avec les outils installés. L’APK de débogage est signé avec une clé locale. Une version publique nécessite une signature de publication et une approbation explicite. Le site de téléchargement officiel est https://devnas2.github.io/Page-de-t-l-chargement-/.

## Retour arrière et dépannage

Pour le code, comparer la branche de travail au commit de départ. Revenir à ce commit dans un environnement de travail séparé si nécessaire. Aucune migration de production n’a été appliquée. En cas de réseau indisponible, utiliser le cache local des favoris et réessayer depuis Explorer. Vérifier l’état Supabase avant de diagnostiquer une erreur de chargement.

Contact officiel blaztstudio1@gmail.com.

## Vérifications réalisées

- Deux tests Web sur les invitations et la pagination ont réussi avec des réponses simulées.
- Six contrôles locaux des règles Android ont réussi.
- Une lecture HTTP réelle de la première page a retourné 20 lignes et 143 497 octets UTF-8 lors du relevé.
- La compilation Kotlin et la génération APK finale hors ligne ont réussi. La signature a été vérifiée avec apksigner.
- La compilation Gradle complète reste à vérifier avec le SDK 35. Le téléchargement du SDK a échoué dans cet environnement.
- Aucun appareil Android connecté pour un test de lancement. Aucun test de charge ou de restauration réalisé.

SHA-256 de l’APK de test : 50BD9AFCA411082716BC72BABACACE3A300544F3A0738CB510D482AC3176F740


