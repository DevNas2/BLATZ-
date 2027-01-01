# BLAZT Web — état du développement

## Lancement local

Installer Node.js et lancer `npm ci`, puis `npm start`. Ouvrir `http://127.0.0.1:4173`.
Le serveur de développement sert les fichiers statiques du site. Les données du catalogue proviennent du projet Supabase déjà configuré dans l’application.

## Tests

- `npm test` exécute les tests Node locaux.
- `npm run test:browser` lance Playwright avec Google Chrome installé. Les tests de ce dossier utilisent un catalogue de test local et bloquent les requêtes externes.
- Les largeurs prévues sont 360, 390, 430, 768, 1024 et 1366 px.

## Choix et fonctionnalités

Le site HTML/CSS/JavaScript existant est conservé pour préserver ses parcours et sa compatibilité avec l’hébergement statique. Les ajouts sont séparés dans `local-preferences.js`, `local-preferences.css` et `local-language.js`. Le service worker inclut ces fichiers dans son cache.

- Thèmes sombre, clair et système, conservés localement.
- Choix de langue français, anglais et espagnol pour les libellés actuellement traduits.
- Export et import des identifiants des favoris. L’import fusionne les collections. Une connexion est nécessaire pour récupérer les détails absents du cache.
- Centres d’intérêt locaux et recommandations parmi les groupes déjà chargés.
- Recherche depuis l’accueil et FAQ consultable et filtrable.

## Limites à traiter avant livraison

- Le cahier officiel distinct cité dans la mission n’a pas été fourni dans les fichiers repérés.
- Les traductions sont partielles. Les messages dynamiques, formulaires et certains contenus restent en français.
- Les recommandations couvrent le catalogue chargé, pas l’ensemble du catalogue distant.
- Les dates, langues, catégories secondaires et mots-clés dépendent du contrat de données distant. Leur disponibilité actuelle n’a pas été confirmée.
- Les parcours complets de soumission et de modération et les statistiques de production restent à valider.
- Le lien APK a répondu HTTP 200 lors d’une vérification HTTP le 31 décembre 2026. Il est accessible depuis Profil > Paramètres > À propos.
- Aucune migration, modification des données de production ou publication publique n’a été effectuée. Aucun rapport de cybersécurité n’a été produit.
- Aucun ZIP de livraison n’a été créé. Les critères de livraison ne sont pas encore tous vérifiés.

## Vérifications réalisées

- Quatre tests Node réussis.
- Huit tests Chrome Playwright réussis sur les six largeurs, les préférences, la FAQ, la recherche et le transfert des favoris.
- Les tests Playwright utilisent des données simulées. Le test séparé `node tests/live-smoke.cjs` a affiché 20 groupes dans Explorer avec deux réponses HTTP 200 de Supabase et aucune erreur JavaScript de page.
- Le test en ligne est limité aux lectures du catalogue. Les autres parcours avec les données réelles et les mesures de consommation restent à vérifier.

## Supabase Free

La [tarification officielle](https://supabase.com/pricing) consultée le 31 décembre 2026 indique 500 Mo de base par projet, 1 Go de stockage de fichiers, 5 Go de transfert et 5 Go de transfert mis en cache. La [documentation des fonctions Edge](https://supabase.com/docs/guides/functions/pricing) indique 500 000 invocations pour Free. Les quotas peuvent évoluer. Consulter le tableau de bord de l’organisation avant publication pour vérifier la consommation réelle.

## Hébergement statique

Publier les fichiers Web nécessaires en conservant leurs chemins relatifs, notamment `index.html`, `manifest.webmanifest`, `icon.svg`, `sw.js` et les fichiers `local-*`. Vérifier les parcours et le cache après publication. Ne pas publier `node_modules`, les résultats de tests ou les fichiers de configuration privés.
