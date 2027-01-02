# BLAZT — bilan de reconstruction

## 1. État initial

Le dépôt principal est [DevNas2/BLATZ-](https://github.com/DevNas2/BLATZ-). Le dépôt de téléchargement est distinct. Le site initial est une application statique HTML, CSS et JavaScript avec manifeste et service worker. Le projet Supabase `sfxamqoacoczxczgvocn` est actif. L’inventaire des tables publiques contient notamment groups, group_submissions, categories, publications et partners, ainsi que des tables d’abonnements.

Les nombres de lignes retournés par les métadonnées ne sont pas des décomptes fiables. La lecture réelle a reçu 20 groupes et 3 partenaires approuvés. Aucune annonce visible n’a été reçue.

## 2. Problèmes identifiés

Le rendu des partenaires était incomplet, l’explorateur triait par identifiant, des emplacements publicitaires étaient présents et le formulaire de proposition était désactivé dans l’interface. Les dépendances du site provenaient de CDN. Le schéma actuel des groupes ne fournit pas de langue, date de publication ou mots-clés.

## 3. Architecture finale de cette branche

Le site statique conserve ses quatre onglets. La présentation publique supplémentaire se trouve dans discovery.js et discovery.css. Les ressources nécessaires au navigateur sont fournies dans vendor et peuvent être régénérées avec npm run assets. Le service worker conserve le site et ses ressources pour les consultations hors ligne.

## 4. Modifications GitHub

La branche dédiée contient la refonte publique, les ressources locales, les tests et ce bilan. La liste exacte des commits est disponible dans son historique GitHub.

## 5. Branche

[reconstruction/interface-publique](https://github.com/DevNas2/BLATZ-/tree/reconstruction/interface-publique)

## 6. Commits

Consulter l’historique de la branche pour les identifiants et le détail des commits. Aucune fusion dans main.

## 7–10. Supabase, tables, politiques et migrations

Aucune modification de la base, des tables, des politiques ou des permissions. Aucune migration exécutée. Les lectures utilisent les tables existantes. Les travaux de sécurité et d’authentification administrative restent à confier à un intervenant habilité.

## 11. Conservation des données

Aucune écriture de données de production effectuée. Les lectures du catalogue, des partenaires et des annonces ont été vérifiées. Une sauvegarde complète et une comparaison des données restent nécessaires avant une migration.

## 12. Fonctionnalités terminées et vérifiées

- Navigation publique, mise en page responsive et suppression des emplacements publicitaires du site principal.
- Recherche et pagination existantes, tri par popularité, catégories disponibles dans le catalogue.
- Affichage des partenaires approuvés et des annonces visibles existantes. Les annonces utilisent le type announcement de la table publications.
- Favoris et préférences locales, ressources du site disponibles hors connexion.
- Invitation en deux étapes avec comptage du clic sur Rejoindre.

## 13. Fonctionnalités incomplètes

Les filtres par langue et date nécessitent des données supplémentaires. Les traductions couvrent une partie des libellés, sans traduction des contenus publiés. Les recommandations restent limitées aux groupes chargés. Les publications avancées, la modération, les demandes de correction et l’administration complète restent à réaliser. Le formulaire de proposition demeure désactivé. Le sens de « participant » ou « adhérent » reste à clarifier.

## 14. Tests exécutés

- Deux tests Node réussis.
- Neuf tests Playwright réussis, dont six largeurs de 360 à 1366 px et un rechargement hors ligne.
- Lectures Supabase réelles réussies avec 20 groupes, 3 partenaires et 0 annonce reçus.
- Lien de téléchargement APK vérifié avec une réponse HTTP 200.
- Captures de l’accueil examinées sur ordinateur et téléphone.

Les tests Playwright de découverte utilisent des données de test locales. Le test des lectures réelles est séparé.

## 15. Tests non exécutés

Les écritures, la modération, les permissions, les politiques RLS et les parcours administratifs protégés n’ont pas été testés. Les fonctionnalités correspondantes restent à valider avant production.

## 16. Problèmes restants

Le modèle de données ne couvre pas encore tous les champs demandés. Le système éditorial complet, les statistiques centralisées et les formulaires de proposition et de partenariat doivent être validés de bout en bout. Les seuils de consommation réelle ne sont pas configurés.

## 17. Avant mise en production

Faire valider les parcours administratifs et les politiques de données, préparer une sauvegarde vérifiable avant toute migration, compléter les fonctionnalités manquantes et exécuter les tests correspondants. Vérifier la consommation réelle dans le tableau de bord Supabase. Les quotas peuvent évoluer selon la [tarification officielle](https://supabase.com/pricing) et la [documentation de facturation](https://supabase.com/docs/guides/platform/billing-on-supabase). Aucun déploiement de production n’a été réalisé.
