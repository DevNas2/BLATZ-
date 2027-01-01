
Loading older messages…
Continued from your past chat
Ok envoie le prompt
Voici le prompt complet pour Codex, conçu pour développer BLAZT Web sans casser l'existant, en respectant le cahier des charges et en optimisant l'utilisation de Supabase Free.

Important : joins également à Codex le fichier officiel . Le prompt complète ce document, il ne le remplace pas. Commence par l'audit et examine son rapport avant d'autoriser les modifications de Supabase.CAHIER_DES_CHARGES_BLAZT_SUPABASE_FREE.txt

Je n’ai pas reçu le bloc du prompt
Le bloc n’a visiblement pas été affiché correctement. Voici le prompt en texte brut, directement copiable dans Codex :

À joindre impérativement : CAHIER_DES_CHARGES_BLAZT_SUPABASE_FREE.txt.

Ne laisse pas Codex modifier la base avant d’avoir examiné son rapport d’audit.

Je ne vois toujours pas
Le bloc spécial ne s’affiche visiblement pas sur ton application. On abandonne ce format.

Voici comment récupérer le prompt : je vais te le fournir dans un fichier .txt plutôt que dans un bloc intégré.

Ok
Ton prompt BLAZT pour Codex est prêt.

PROMPT_BLAZT_CODEX.txt

Document texte complet, prêt à copier dans Codex.

 Télécharger le prompt

N’oublie pas de joindre également le cahier des charges officiel BLAZT à Codex.


PROMPT_BLAZT_CODEX.txt




MISSION : DÉVELOPPEMENT COMPLET DU SITE BLAZT AVEC CODEX

Tu es un ingénieur logiciel senior, architecte full-stack et spécialiste
de la sécurité web. Tu travailles directement dans le dossier du projet
BLAZT.

Ta mission est de développer, tester et préparer la livraison du site
BLAZT en respectant intégralement le cahier des charges officiel fourni
avec ce prompt.

Tu dois réellement examiner le projet, modifier les fichiers
nécessaires, implémenter les fonctionnalités, exécuter les tests et
corriger les problèmes détectés. Ne te contente pas de proposer du code
ou des explications.

================================================== 1. RÈGLE ABSOLUE :
PRÉSERVER L’EXISTANT ==================================================

Avant toute modification :

1. Examiner intégralement le projet existant.
2. Identifier son architecture, ses technologies, ses dépendances et ses
 Scripts.
3. Inspecte le projet Supabase existant.
4. Examiner les tableaux, colonnes, relations, index, politiques RLS,
 fonctions SQL, triggers, buckets et fichiers stockés.
5. Identifie les données déjà présentes.
6. Repère les fonctionnalités existantes et leurs dépendances.
7. Vérifie les configurations et variables d’environnement sans
 afficher ni divulguer les secrets.
8. Prépare un rapport d’audit avec les risques et les recommandations.

INTERDICTIONS : - Ne supprime aucune donnée existante. - Ne réinitialise
jamais la base de données. - Ne remplace pas arbitrairement le schéma
existant. - Ne désactive jamais RLS pour faciliter le développement. -
Ne supprime aucune fonctionnalité existante sans justification et
Autorisation. - Ne mets jamais de clé service_role ou de secret dans le
Frontend. - Ne réalise aucune migration destructive sans autorisation
explicite. - Ne suppose pas que le projet Supabase est vide ou
inutilisé.

Toute migration doit préserver les données et prévoir une stratégie de
retour arrière raisonnable. Avant toute modification sensible, explique
précisément ce qui va changer et pourquoi.

Ne touche pas aux données Supabase avant d’avoir présenté le rapport
d’audit et obtenu l’autorisation nécessaire pour les opérations
sensés.

================================================== 2. IDENTITÉ ET
OBJECTIF DE BLAZT ==================================================

BLAZT est une plateforme de découverte et de référencement de groupes
WhatsApp. Ce n’est pas une messagerie.

Les visiteurs doivent pouvoir : - Découvrir des groupes WhatsApp. -
Explorer les catégories. - Rechercher des groupes. - Consulter les
Détails d’un groupe. - Ajouter des groupes aux favoris. - Soumettre de
Nouveaux groupes. - Découvrir les partenaires. - Consulter les
informations et actualités de BLAZT.

Le site doit être un véritable produit professionnel, moderne, fluide,
responsive et utilisable sur téléphone comme sur ordinateur.

Respecte le cahier des charges officiel pour les détails fonctionnels.
En cas de contradiction entre ce prompt et le cahier des charges,
signale le conflit avant de choisir arbitrairement.

================================================== 3. IDENTITÉ VISUELLE
ET EXPÉRIENCE ==================================================

Identité visuelle : - Fond principal : #090B14 - Violet principal :
#8B5CF6 - Bleu secondaire : #2583FF - Interface sombre futuriste et
professionnelle. - Logo BLAZT original. - Cartes modernes et hiérarchie
visuelle claire. - Typographie lisible. - Animations discrètes et
Fluides. - Interface responsive et mobile-first.

Prévoir : - Mode sombre. - Mode clair. - Mode système. - Français par
Défaut. - Anglais. - Espagnol.

Respecter les préférences de réduction des animations. Ne surcharge pas
l’interface d’effets visuels. La performance et la lisibilité passent
avant les décorations.

Ne crée pas une simple page d’accueil décorative : toutes les pages et
Tous les éléments annoncés doivent réellement fonctionner.

4 ==================================================. ARCHITECTURE
TECHNIQUE ==================================================

Technologies privilégiées : - React. - TypeScript. - Vite. - Supabase
Client JavaScript. - React Router si nécessaire. - IndexedDB pour le
cache local. - LocalStorage pour les préférences simples. - Dramaturge
pour les tests navigateur.

Tu peux conserver une architecture existante si elle est saine. Tu peux
proposer une autre architecture si l’audit démontre qu’elle est plus
adaptée. Ne réécris pas tout uniquement par préférence personnelle.

Organiser le code proprement : - Pages séparées. - Composantes
réutilisables. - Services Supabase centralisés. - Gestion des erreurs. -
Gestion du cache. - TypeScript. - Configuration séparée. -
Fonctions utilitaires. - Technique de documentation.

Limite les dépendances inutiles. Vérifie la compatibilité des versions
avec l’environnement du projet.

================================================== 5. RÈGLE MAJEURE :
OPTIMISER SUPABASE FREE
==================================================

Supabase Free est une contrainte obligatoire. Le but est de préserver
les ressources Supabase sans sacrifier les fonctionnalités essentielles
ni la sécurité.

Tu dois choisir intelligemment les opérations qui peuvent être exécutées
directement dans le navigateur et celles qui doivent rester côté
Serveur.

A. OPÉRATIONS À EXÉCUTER LOCALEMENT DANS LE SITE, LORSQUE C’EST SÛR

- Affichage des composantes et navigation.
- Animations et transitions.
- Gestion des thèmes.
- Traductions et changement de langue.
- Prévisualisation des images.
- Compression et redimensionnement des images avant envoi.
- Vérifications initiales du type et de la taille des fichiers.
- Recherche locale dans les données déjà chargées.
- Filtres locaux sur les résultats déjà chargés.
- Tri local sur les résultats déjà chargés.
- Gestion des favoris.
- Gestion des préférences.
- Gestion des centres d’intérêt.
- Cache local des données déjà consultées.
- Exportation et importation des favoris.
- Formatage des dates.
- États visuels hors connexion.

Ces opérations ne doivent pas déclencher de requêtes Supabase inutiles.

B. DONNÉES PUBLIQUES PARTAGÉES QUI RESTENT CENTRALISÉES DANS SUPABASE

- Groupes publiés.
- Catégories officielles.
- Partenaires.
- Propositions de groupes.
- Candidatures partenaires.
- Paramètres publics.
- Compteurs statistiques agrégés.

Supabase reste la source de vérité pour les données publiques partagées.
Ne remplace pas ces données par des tableaux statiques ou des données
fictifs.

C. OPÉRATIONS SENSIBLES QUI DOIVENT ÊTRE PROTÉGÉES CÔTÉ SERVEUR

- Validation définitive des soumissions.
- Modération.
- Vérification des permissions.
- Protection contre le spam.
- Écritures protégées.
- Actions administratives.
- Incrémentation sécurisée des compteurs.
- Toute opération qui exige un privilège ou une donnée secrète.

Une validation JavaScript dans le navigateur ne remplace jamais une
validation de sécurité côté serveur.

D. RECHERCHE ET CHARGEMENT

- Ne télécharge jamais tout le catalogue pour faire une recherche
 lieu.
- Utilise la pagination.
- Ne sélectionne que les colonnes nécessaires.
- Crée ou adapte les index après inspection du schéma.
- Évite les requêtes N+1.
- Utilise un cache intelligent.
- Évite les appels répétés lors du rendu des composants.
- Ne lance pas de Realtime permanent sans nécessité démontrée.
- Ne crée pas d’appel Edge Function pour une opération simple qui peut
 être réalisée de manière sûre autrement.

Toute optimisation doit être mesurée et ne doit pas exposer les données
ou contourner les règles RLS.

6 ==================================================. PAGE D’ACCUEIL
==================================================

Créer une vraie page d’accueil contenant : - Logo BLAZT. - Accès au
profil. - Notifications si activées. - Bannière dynamique. - Barre de
recherche. - Catégories. - Tendances. - Recommandations. - Nouveaux
groupes. - Partenaires.

Les recommandations doivent uniquement exploiter les centres d’intérêt
volontairement sélectionnés par l’utilisateur. Aucun profilage
comportemental.

Afficher le badge NEW pendant sept jours après publication.

Masquer les sections vides. Prévoir le cache puis un rafraîchissement
raisonnable. Afficher des états de chargement et d’erreur propres.

7 ==================================================. EXPLORER
==================================================

Créer une page Explorer complète avec : - Recherche par nom. - Recherche
description de par. - Recherche par catégorie. - Recherche par mots-clés. -
Tolérance raisonnable aux fautes de frappe. - Filtre par catégorie. -
Filtre par langue. - Filtre par date de publication. - Filtre par
Popularité. - Tri par popularité par défaut. - Liste verticale paginée.

Ne charge pas tout le catalogue inutilement. Les filtres locaux ne
s’appliquent qu’aux données déjà chargées ; les recherches sur le
catalogue distant doivent utiliser des requêtes optimisées.

8 ==================================================. FICHE DÉTAILLÉE
D’UN GROUPE ==================================================

Chaque fiche doit présenter : - Image ou miniature. - Nom. -
Catégorie. - Description. - Bouton Rejoindre. - Bouton Favori. - Bouton
Partager.

Le bouton Rejoindre ne doit jamais ouvrir automatiquement WhatsApp.
Après le clic, affiche une notification discrète indiquant que
L’invitation est prête. L’utilisateur décide ensuite s’il souhaite
Ouvrir le lien.

Ne prétends jamais que l’utilisateur a rejoint le groupe.

Les clics sur les invitations peuvent être comptabilisés de manière
agrégée, sans suivi individuel ni collecte inutile de données
personnelles.

9 ==================================================. FAVORIS
==================================================

Les favoris fonctionnent sans compte utilisateur.

Fonctions : - Ajouter un groupe. - Retirer un groupe. - Consulter les
favoris. - Accéder aux favoris hors connexion lorsque les données sont
disponibles. - Exporter les favoris. - Importer les favoris.

Stocke les favoris localement. Ne crée pas inutilement une table
Supabase de favoris utilisateurs sans authentification.

Explique clairement que les favoris locaux peuvent être perdus lors d’un
changement d’appareil ou d’une suppression des données si l’utilisateur
n’a pas effectué d’exportation.

10 ==================================================. SOUMISSION DE
GROUPES ==================================================

Créer un formulaire public sans création de compte.

Champs : - Nom du groupe. - Lien d’invitation WhatsApp. - Description. -
Catégorie principale. - Catégories secondaires facultatives. - Langue. -
Image facultative. - Contactez le facultatif.

Prévoir : - Validation des champs. - Vérification du format du lien. -
Vérification des fichiers. - Limites strictes de taille et de type
d’image. - Détection des doublons. - Protection contre le spam. -
Modération.

Aucune soumission ne doit pouvoir écrire librement et directement dans
Les tables centrales.

Les soumissions suspectes, incomplètes ou potentiellement dupliquées
doivent être mises en attente de validation humaine.

Une publication automatique n’est autorisée que si les contrôles sont
suffisamment fiables. Ne prétends pas qu’une validation automatique est
une modération humaine.

Il n’existe pas d’espace utilisateur pour modifier ses groupes. Les
demandes de correction passent par les moyens de contact officiels.
Prévoir un délai de correction de sept jours lorsque le propriétaire
peut être contacté et que le lien est invalide.

11 ==================================================. CATÉGORIES
==================================================

Prévoir : - Une catégorie principale par groupe. - Des catégories
secondaires facultatives. - Suggestions de catégories. - Détection des
Doublons. - Fusion après validation humaine. - Masquage des catégories
vides. - Réactivation lorsqu’elles sont de nouvelles utilisées. -
Historique des modifications nécessaires.

Les utilisateurs peuvent proposer des catégories, mais l’équipe BLAZT
décide de leur intégration officielle.

12 ==================================================. PARTENAIRES
==================================================

Créer : - Une section partenaires sur l’accueil. - Une page regroupant
Les partenaires actifs. - Des cartes avec logo, nom, courte description
et lien externe. - Un formulaire de candidature partenaire. - Un
processus de validation manuelle. - Des demandes de modification. - Des
statistiques agrégées d’impressions et de clics.

Les liens partenaires doivent s’ouvrir directement, sans page de détail
ni fenêtre modale inutile.

Ne crée pas de compte partenaire public dans la première version.

Le retrait d’un partenaire doit masquer immédiatement sa présentation
publique.

Ne crée aucun tarif fictif.

13 ==================================================. PROFIL ET
PARAMÈTRES ==================================================

Le profil est local et ne doit pas être présenté comme un compte
utilisateur.

Prévoir : - Centres d’intérêt. - Favoris. - Notifications. - Langue. -
Thème. - FAQ. - Conditions d’utilisation. - Politique de
confidentialité. - À propos. - Contact. - Télécharger BLAZT. -
Suppression des données locales.

Aucun système d’inscription, de connexion, de mot de passe, d’OTP ou de
vérification téléphonique pour les utilisateurs ordinaires.

14 ==================================================. NOTIFICATIONS ET
ASSISTANCE ==================================================

Prévoir des notifications configurables concernant : - Nouveaux
groupes. - Recommandations. - Actualités BLAZT. - Informations
Partenaires. - Informations importantes.

Évite les connexions Realtime permanentes. Utilise un rafraîchissement
limité et intelligent.

Assistance générale : blaztstudio1@gmail.com

Les demandes partenaires peuvent également passer par WhatsApp.

Créer une FAQ organisée avec une recherche simple. Notifications Les
push ne sont pas obligatoires dans cette première version.

=============================15 =====================. ADMINISTRATION ET
SÉCURITÉ ==================================================

Les fonctions administratives prévues : - Gestion des groupes. - Gestion
des partenaires. - Gestion des catégories. - Modération des
propositions. - Candidatures partenaires. - Demandes de contact et
signalements reçus. - Statistiques générales. - Notifications. -
Paramètres limités. - Historique des actions administratives. -
Suspension et réactivation de contenus ou sources abusifs. - Export
CSV/PDF.

Statistiques : - Nombre total de groupes publiés. - Nombre de
partenaires actifs. - Visites agrégées. - Clics agrégés sur les
Invitations. - Nouvelles soumissions. - Activité récente de modération.

Ne fabrique jamais de statistiques présentées comme réelles.

Ne rends jamais une interface d’administration accessible publiquement.
Ne place aucun secret administratif dans le frontend.

Si aucune méthode d’accès administratif sécurisée et compatible avec le
budget gratuit n’est validée, utilise le tableau de bord Supabase et des
opérations internes contrôlées pour la première version. Ne crée pas une
fausse sécurité basée sur un simple mot de passe stocké dans le
Frontend.

Les actions sensibles doivent être protégées côté serveur et faire
l’objet d’un historique limité et utile.

16 ==================================================. QUOTAS SUPABASE
GRATUIT ==================================================

Vérifie les limites officielles actuelles avant le déploiement. Ne
suppose pas que les quotas historiques sont toujours valables.

Surveille notamment : - Base de données. - Stockage. - Bande passante. -
Fonctions Edge. - Requêtes. - En temps réel. - Disponibilité et mise en pause
du projet. - Sauvegardes et possibilités de restauration.

Objectifs internes de prudence : - Base de données : viser moins de 250
Mo. - Stockage : viser moins de 500 Mo. - Bande passante : rester sous
50 % du quota avant extension publique. - Fonctions Edge : viser moins
de 250 000 appels mensuels.

Seuils stagiaires : - 50 % : avertissement. - 75 % : optimisation
obligatoire et gel des ajouts qui augmentent la consommation. - 90 % :
réduction ou désactivation des fonctions non essentielles.

Ces valeurs sont des objectifs de gestion, pas des quotas officiels.

Aucun achat, abonnement ou passage à un forfait payant sans autorisation
explicite.

Optimisations participants : - Pagination. - Colonnes sélectives. - Index
adaptés. - Cache. - Images compressées et miniatures légères. - Éviter
les images dupliquées. - Nettoyer les fichiers orphelins uniquement
Après vérification. - Compteurs agrégés. - Éviter Realtime permanent. -
Éviter les appels Edge inutiles.

17 ==================================================. FONCTIONNEMENT
HORS CONNEXION ==================================================

Prévoir : - Cache des groupes consultés. - Accès aux favoris locaux. -
Accès aux préférences locales. - Indication de connexion. - États de
chargement. - Messages d’erreur. - Bouton de nouvelle tentative.

Les recherches distantes, les nouvelles soumissions et les données
Les partenaires actualisées nécessitent une connexion.

Une erreur réseau ne doit jamais provoquer une page blanche. Ne présente
jamais de fausses données comme si elles provenaient du serveur.

18 ==================================================. NAVIGATION
PRINCIPALE ==================================================

La navigation principale doit comporter exactement quatre onglets : 1.
Accueil. 2. Explorer. 3. Partenaires. 4. Profil.

Chaque onglet doit conduire à une vraie page fonctionnelle. Les autres
pages sont accessibles depuis les emplacements appropriés.

19 ==================================================. LIEN DE
TÉLÉCHARGEMENT APK ==================================================

Le site de téléchargement APK est un projet séparé du site principal.

Lien prévu : https://devnas2.github.io/Page-de-t-l-chargement-/

Vérifie son accessibilité avant de l’intégrer définitivement.

Il doit être accessible depuis : Profil > Paramètres > À propos >
Télécharger BLAZT.

Ne confonds jamais le site de téléchargement avec la plateforme
principale.

20 ==================================================. TESTS
OBLIGATOIRES ==================================================

Ne considère jamais le projet comme terminé simplement parce que le code
compile ou que la commande build réussit.

Teste réellement : - Navigation complete. - Accueil. - Explorateur. -
Recherche. - Filtres. - Détails des groupes. - Liens d’invitation. -
Favoris. - Exportation et importation. - Partenaires. - Des Soumissions. -
Modération. - Paramètres. - Langues. - Thèmes. - Liens officiels. -
Gestion des erreurs. - Hors-connexion. - Pagination. - Sécurité RLS. -
Absence de secrets dans le frontend. - Consommation Supabase.

Utilisez le dramaturge si possible.

Teste les largeurs : - 360 px. - 390 px. - 430 px. - 768 px. - 1024
px. - 1366 px.

Ouvre réellement le site dans un navigateur. Examinez : - La console. -
Les erreurs JavaScript. - Les requêtes réseau. - Les erreurs Supabase. -
Les pages blanches. - Les composants qui ne s’affichent pas. - Les
problèmes d’affichage mobile.

Vérifie les états de chargement, les erreurs réseau, les données vides
et les données réelles.

Si un test échoue, corrige le problème et relance les tests concernés.

Ne prétends jamais avoir testé un navigateur si aucun navigateur n’a été
utilisé.

21 ==================================================. PHASES DE
DÉVELOPPEMENT ==================================================

PHASE 1 : AUDIT - Examiner le projet. - Examinateur Supabase. - Identifiant
Les risques. - Produire un rapport. - Ne pas modifier les données.

PHASE 2 : ARCHITECTURE - Définir les composants. - Définir les pages. -
Définir les services. - Définir les types de données. - Définir le
cache. - Définir la sécurité.

PHASE 3 : INTERFACE - Construire les pages. - Construire la
navigation. - Construire les composants. - Mettre en place le
réactif.

PHASE 4 : FONCTIONNALITÉS - Recherche. - Filtres. - Favoris. -
Détails. - Des Soumissions. - Partenaires. - Paramètres.

PHASE 5 : BACKEND - Connecter Supabase. - Adapter les tables existantes
si nécessaire. - Protéger les opérations. - Vérifier RLS. - Préserver
toutes les données.

PHASE 6 : OPTIMISATION - Cache. - Pagination. - Réduction des
requêtes. - Optimisation des images. - Réduction des dépendances. -
Optimisation des performances.

PHASE 7 : TESTS - Tests techniques. - Tests fonctionnels. - Tests
Navigateur. - Test réactif. - Tests de sécurité. - Corrections.

PHASE 8 : LIVRAISON - Code source terminé. - Documentation. -
Instructions de lancement. - Migrations nécessaires. - Tests. - Rapport
de sécurité. - Rapport de performances. - Liste des limitations
Restantes.

Ne saute aucune phase. Ne bloque pas le travail pour des décisions
techniques ordinaires et réversibles. Demande une autorisation avant
toute opération sensible définie dans ce prompt.

============================22 ======================. RÈGLES DE
LIVRAISON ==================================================

Le résultat doit être un véritable site fonctionnel, pas une maquette.

- Aucun bouton décoratif sans action.
- Aucune page vide.
- Aucune fonctionnalité simulée présentée comme réelle.
- Aucune erreur connue ignorée.
- Aucun secret dans le frontend.
- Aucune suppression de données non autorisée.
- Aucun ZIP livré avant vérification de son contenu et du
 fonctionnement réel du site.

Fournis le code source, la documentation, les instructions
d’installation et de lancement, les migrations nécessaires, les tests
exécutés, les rapports de sécurité et de performances, ainsi que les
Les limitations subsistent.

Si une fonctionnalité ne peut pas être réalisée correctement, explique
précisément pourquoi et propose une solution compatible avec Supabase
Gratuit.

23 ==================================================. ENSEIGNEMENT
FINALE ==================================================

Commence immédiatement par la PHASE 1 : AUDIT.

Ne réécris pas le projet avant de comprendre son état actuel.

Présente le rapport d’audit avant toute modification sensible de
Supabase.

Construis BLAZT comme un véritable produit professionnel. La priorité
est la stabilité, la préservation des données, la sécurité et le
fonctionnement réel de chaque fonctionnalité.

Ton objectif n’est pas de produire rapidement beaucoup de code. Ton
objectif est de construire BLAZT correctement, de préserver l’existant
et de vérifier chaque fonctionnalité avant de déclarer le travail
terminé.

IMPORTANT : le cahier des charges officiel
CAHIER_DES_CHARGES_BLAZT_SUPABASE_FREE.txt doit être joint à ce prompt
et respecté intégralement. Ce prompt le complète, il ne le remplace pas. 

Loading older messages…
Continued from your past chat
Ok envoie le prompt
Voici le prompt complet pour Codex, conçu pour développer BLAZT Web sans casser l'existant, en respectant le cahier des charges et en optimisant l'utilisation de Supabase Free.

Important : joins également à Codex le fichier officiel . Le prompt complète ce document, il ne le remplace pas. Commence par l'audit et examine son rapport avant d'autoriser les modifications de Supabase.CAHIER_DES_CHARGES_BLAZT_SUPABASE_FREE.txt

Je n’ai pas reçu le bloc du prompt
Le bloc n’a visiblement pas été affiché correctement. Voici le prompt en texte brut, directement copiable dans Codex :

À joindre impérativement : CAHIER_DES_CHARGES_BLAZT_SUPABASE_FREE.txt.

Ne laisse pas Codex modifier la base avant d’avoir examiné son rapport d’audit.

Je ne vois toujours pas
Le bloc spécial ne s’affiche visiblement pas sur ton application. On abandonne ce format.

Voici comment récupérer le prompt : je vais te le fournir dans un fichier .txt plutôt que dans un bloc intégré.

Ok
Ton prompt BLAZT pour Codex est prêt.

PROMPT_BLAZT_CODEX.txt

Document texte complet, prêt à copier dans Codex.

 Télécharger le prompt

N’oublie pas de joindre également le cahier des charges officiel BLAZT à Codex.


PROMPT_BLAZT_CODEX.txt




MISSION : DÉVELOPPEMENT COMPLET DU SITE BLAZT AVEC CODEX

Tu es un ingénieur logiciel senior, architecte full-stack et spécialiste
de la sécurité web. Tu travailles directement dans le dossier du projet
BLAZT.

Ta mission est de développer, tester et préparer la livraison du site
BLAZT en respectant intégralement le cahier des charges officiel fourni
avec ce prompt.

Tu dois réellement examiner le projet, modifier les fichiers
nécessaires, implémenter les fonctionnalités, exécuter les tests et
corriger les problèmes détectés. Ne te contente pas de proposer du code
ou des explications.

================================================== 1. RÈGLE ABSOLUE :
PRÉSERVER L’EXISTANT ==================================================

Avant toute modification :

1. Examiner intégralement le projet existant.
2. Identifier son architecture, ses technologies, ses dépendances et ses
 Scripts.
3. Inspecte le projet Supabase existant.
4. Examiner les tableaux, colonnes, relations, index, politiques RLS,
 fonctions SQL, triggers, buckets et fichiers stockés.
5. Identifie les données déjà présentes.
6. Repère les fonctionnalités existantes et leurs dépendances.
7. Vérifie les configurations et variables d’environnement sans
 afficher ni divulguer les secrets.
8. Prépare un rapport d’audit avec les risques et les recommandations.

INTERDICTIONS : - Ne supprime aucune donnée existante. - Ne réinitialise
jamais la base de données. - Ne remplace pas arbitrairement le schéma
existant. - Ne désactive jamais RLS pour faciliter le développement. -
Ne supprime aucune fonctionnalité existante sans justification et
Autorisation. - Ne mets jamais de clé service_role ou de secret dans le
Frontend. - Ne réalise aucune migration destructive sans autorisation
explicite. - Ne suppose pas que le projet Supabase est vide ou
inutilisé.

Toute migration doit préserver les données et prévoir une stratégie de
retour arrière raisonnable. Avant toute modification sensible, explique
précisément ce qui va changer et pourquoi.

Ne touche pas aux données Supabase avant d’avoir présenté le rapport
d’audit et obtenu l’autorisation nécessaire pour les opérations
sensés.

================================================== 2. IDENTITÉ ET
OBJECTIF DE BLAZT ==================================================

BLAZT est une plateforme de découverte et de référencement de groupes
WhatsApp. Ce n’est pas une messagerie.

Les visiteurs doivent pouvoir : - Découvrir des groupes WhatsApp. -
Explorer les catégories. - Rechercher des groupes. - Consulter les
Détails d’un groupe. - Ajouter des groupes aux favoris. - Soumettre de
Nouveaux groupes. - Découvrir les partenaires. - Consulter les
informations et actualités de BLAZT.

Le site doit être un véritable produit professionnel, moderne, fluide,
responsive et utilisable sur téléphone comme sur ordinateur.

Respecte le cahier des charges officiel pour les détails fonctionnels.
En cas de contradiction entre ce prompt et le cahier des charges,
signale le conflit avant de choisir arbitrairement.

================================================== 3. IDENTITÉ VISUELLE
ET EXPÉRIENCE ==================================================

Identité visuelle : - Fond principal : #090B14 - Violet principal :
#8B5CF6 - Bleu secondaire : #2583FF - Interface sombre futuriste et
professionnelle. - Logo BLAZT original. - Cartes modernes et hiérarchie
visuelle claire. - Typographie lisible. - Animations discrètes et
Fluides. - Interface responsive et mobile-first.

Prévoir : - Mode sombre. - Mode clair. - Mode système. - Français par
Défaut. - Anglais. - Espagnol.

Respecter les préférences de réduction des animations. Ne surcharge pas
l’interface d’effets visuels. La performance et la lisibilité passent
avant les décorations.

Ne crée pas une simple page d’accueil décorative : toutes les pages et
Tous les éléments annoncés doivent réellement fonctionner.

4 ==================================================. ARCHITECTURE
TECHNIQUE ==================================================

Technologies privilégiées : - React. - TypeScript. - Vite. - Supabase
Client JavaScript. - React Router si nécessaire. - IndexedDB pour le
cache local. - LocalStorage pour les préférences simples. - Dramaturge
pour les tests navigateur.

Tu peux conserver une architecture existante si elle est saine. Tu peux
proposer une autre architecture si l’audit démontre qu’elle est plus
adaptée. Ne réécris pas tout uniquement par préférence personnelle.

Organiser le code proprement : - Pages séparées. - Composantes
réutilisables. - Services Supabase centralisés. - Gestion des erreurs. -
Gestion du cache. - TypeScript. - Configuration séparée. -
Fonctions utilitaires. - Technique de documentation.

Limite les dépendances inutiles. Vérifie la compatibilité des versions
avec l’environnement du projet.

================================================== 5. RÈGLE MAJEURE :
OPTIMISER SUPABASE FREE
==================================================

Supabase Free est une contrainte obligatoire. Le but est de préserver
les ressources Supabase sans sacrifier les fonctionnalités essentielles
ni la sécurité.

Tu dois choisir intelligemment les opérations qui peuvent être exécutées
directement dans le navigateur et celles qui doivent rester côté
Serveur.

A. OPÉRATIONS À EXÉCUTER LOCALEMENT DANS LE SITE, LORSQUE C’EST SÛR

- Affichage des composantes et navigation.
- Animations et transitions.
- Gestion des thèmes.
- Traductions et changement de langue.
- Prévisualisation des images.
- Compression et redimensionnement des images avant envoi.
- Vérifications initiales du type et de la taille des fichiers.
- Recherche locale dans les données déjà chargées.
- Filtres locaux sur les résultats déjà chargés.
- Tri local sur les résultats déjà chargés.
- Gestion des favoris.
- Gestion des préférences.
- Gestion des centres d’intérêt.
- Cache local des données déjà consultées.
- Exportation et importation des favoris.
- Formatage des dates.
- États visuels hors connexion.

Ces opérations ne doivent pas déclencher de requêtes Supabase inutiles.

B. DONNÉES PUBLIQUES PARTAGÉES QUI RESTENT CENTRALISÉES DANS SUPABASE

- Groupes publiés.
- Catégories officielles.
- Partenaires.
- Propositions de groupes.
- Candidatures partenaires.
- Paramètres publics.
- Compteurs statistiques agrégés.

Supabase reste la source de vérité pour les données publiques partagées.
Ne remplace pas ces données par des tableaux statiques ou des données
fictifs.

C. OPÉRATIONS SENSIBLES QUI DOIVENT ÊTRE PROTÉGÉES CÔTÉ SERVEUR

- Validation définitive des soumissions.
- Modération.
- Vérification des permissions.
- Protection contre le spam.
- Écritures protégées.
- Actions administratives.
- Incrémentation sécurisée des compteurs.
- Toute opération qui exige un privilège ou une donnée secrète.

Une validation JavaScript dans le navigateur ne remplace jamais une
validation de sécurité côté serveur.

D. RECHERCHE ET CHARGEMENT

- Ne télécharge jamais tout le catalogue pour faire une recherche
 lieu.
- Utilise la pagination.
- Ne sélectionne que les colonnes nécessaires.
- Crée ou adapte les index après inspection du schéma.
- Évite les requêtes N+1.
- Utilise un cache intelligent.
- Évite les appels répétés lors du rendu des composants.
- Ne lance pas de Realtime permanent sans nécessité démontrée.
- Ne crée pas d’appel Edge Function pour une opération simple qui peut
 être réalisée de manière sûre autrement.

Toute optimisation doit être mesurée et ne doit pas exposer les données
ou contourner les règles RLS.

6 ==================================================. PAGE D’ACCUEIL
==================================================

Créer une vraie page d’accueil contenant : - Logo BLAZT. - Accès au
profil. - Notifications si activées. - Bannière dynamique. - Barre de
recherche. - Catégories. - Tendances. - Recommandations. - Nouveaux
groupes. - Partenaires.

Les recommandations doivent uniquement exploiter les centres d’intérêt
volontairement sélectionnés par l’utilisateur. Aucun profilage
comportemental.

Afficher le badge NEW pendant sept jours après publication.

Masquer les sections vides. Prévoir le cache puis un rafraîchissement
raisonnable. Afficher des états de chargement et d’erreur propres.

7 ==================================================. EXPLORER
==================================================

Créer une page Explorer complète avec : - Recherche par nom. - Recherche
description de par. - Recherche par catégorie. - Recherche par mots-clés. -
Tolérance raisonnable aux fautes de frappe. - Filtre par catégorie. -
Filtre par langue. - Filtre par date de publication. - Filtre par
Popularité. - Tri par popularité par défaut. - Liste verticale paginée.

Ne charge pas tout le catalogue inutilement. Les filtres locaux ne
s’appliquent qu’aux données déjà chargées ; les recherches sur le
catalogue distant doivent utiliser des requêtes optimisées.

8 ==================================================. FICHE DÉTAILLÉE
D’UN GROUPE ==================================================

Chaque fiche doit présenter : - Image ou miniature. - Nom. -
Catégorie. - Description. - Bouton Rejoindre. - Bouton Favori. - Bouton
Partager.

Le bouton Rejoindre ne doit jamais ouvrir automatiquement WhatsApp.
Après le clic, affiche une notification discrète indiquant que
L’invitation est prête. L’utilisateur décide ensuite s’il souhaite
Ouvrir le lien.

Ne prétends jamais que l’utilisateur a rejoint le groupe.

Les clics sur les invitations peuvent être comptabilisés de manière
agrégée, sans suivi individuel ni collecte inutile de données
personnelles.

9 ==================================================. FAVORIS
==================================================

Les favoris fonctionnent sans compte utilisateur.

Fonctions : - Ajouter un groupe. - Retirer un groupe. - Consulter les
favoris. - Accéder aux favoris hors connexion lorsque les données sont
disponibles. - Exporter les favoris. - Importer les favoris.

Stocke les favoris localement. Ne crée pas inutilement une table
Supabase de favoris utilisateurs sans authentification.

Explique clairement que les favoris locaux peuvent être perdus lors d’un
changement d’appareil ou d’une suppression des données si l’utilisateur
n’a pas effectué d’exportation.

10 ==================================================. SOUMISSION DE
GROUPES ==================================================

Créer un formulaire public sans création de compte.

Champs : - Nom du groupe. - Lien d’invitation WhatsApp. - Description. -
Catégorie principale. - Catégories secondaires facultatives. - Langue. -
Image facultative. - Contactez le facultatif.

Prévoir : - Validation des champs. - Vérification du format du lien. -
Vérification des fichiers. - Limites strictes de taille et de type
d’image. - Détection des doublons. - Protection contre le spam. -
Modération.

Aucune soumission ne doit pouvoir écrire librement et directement dans
Les tables centrales.

Les soumissions suspectes, incomplètes ou potentiellement dupliquées
doivent être mises en attente de validation humaine.

Une publication automatique n’est autorisée que si les contrôles sont
suffisamment fiables. Ne prétends pas qu’une validation automatique est
une modération humaine.

Il n’existe pas d’espace utilisateur pour modifier ses groupes. Les
demandes de correction passent par les moyens de contact officiels.
Prévoir un délai de correction de sept jours lorsque le propriétaire
peut être contacté et que le lien est invalide.

11 ==================================================. CATÉGORIES
==================================================

Prévoir : - Une catégorie principale par groupe. - Des catégories
secondaires facultatives. - Suggestions de catégories. - Détection des
Doublons. - Fusion après validation humaine. - Masquage des catégories
vides. - Réactivation lorsqu’elles sont de nouvelles utilisées. -
Historique des modifications nécessaires.

Les utilisateurs peuvent proposer des catégories, mais l’équipe BLAZT
décide de leur intégration officielle.

12 ==================================================. PARTENAIRES
==================================================

Créer : - Une section partenaires sur l’accueil. - Une page regroupant
Les partenaires actifs. - Des cartes avec logo, nom, courte description
et lien externe. - Un formulaire de candidature partenaire. - Un
processus de validation manuelle. - Des demandes de modification. - Des
statistiques agrégées d’impressions et de clics.

Les liens partenaires doivent s’ouvrir directement, sans page de détail
ni fenêtre modale inutile.

Ne crée pas de compte partenaire public dans la première version.

Le retrait d’un partenaire doit masquer immédiatement sa présentation
publique.

Ne crée aucun tarif fictif.

13 ==================================================. PROFIL ET
PARAMÈTRES ==================================================

Le profil est local et ne doit pas être présenté comme un compte
utilisateur.

Prévoir : - Centres d’intérêt. - Favoris. - Notifications. - Langue. -
Thème. - FAQ. - Conditions d’utilisation. - Politique de
confidentialité. - À propos. - Contact. - Télécharger BLAZT. -
Suppression des données locales.

Aucun système d’inscription, de connexion, de mot de passe, d’OTP ou de
vérification téléphonique pour les utilisateurs ordinaires.

14 ==================================================. NOTIFICATIONS ET
ASSISTANCE ==================================================

Prévoir des notifications configurables concernant : - Nouveaux
groupes. - Recommandations. - Actualités BLAZT. - Informations
Partenaires. - Informations importantes.

Évite les connexions Realtime permanentes. Utilise un rafraîchissement
limité et intelligent.

Assistance générale : blaztstudio1@gmail.com

Les demandes partenaires peuvent également passer par WhatsApp.

Créer une FAQ organisée avec une recherche simple. Notifications Les
push ne sont pas obligatoires dans cette première version.

=============================15 =====================. ADMINISTRATION ET
SÉCURITÉ ==================================================

Les fonctions administratives prévues : - Gestion des groupes. - Gestion
des partenaires. - Gestion des catégories. - Modération des
propositions. - Candidatures partenaires. - Demandes de contact et
signalements reçus. - Statistiques générales. - Notifications. -
Paramètres limités. - Historique des actions administratives. -
Suspension et réactivation de contenus ou sources abusifs. - Export
CSV/PDF.

Statistiques : - Nombre total de groupes publiés. - Nombre de
partenaires actifs. - Visites agrégées. - Clics agrégés sur les
Invitations. - Nouvelles soumissions. - Activité récente de modération.

Ne fabrique jamais de statistiques présentées comme réelles.

Ne rends jamais une interface d’administration accessible publiquement.
Ne place aucun secret administratif dans le frontend.

Si aucune méthode d’accès administratif sécurisée et compatible avec le
budget gratuit n’est validée, utilise le tableau de bord Supabase et des
opérations internes contrôlées pour la première version. Ne crée pas une
fausse sécurité basée sur un simple mot de passe stocké dans le
Frontend.

Les actions sensibles doivent être protégées côté serveur et faire
l’objet d’un historique limité et utile.

16 ==================================================. QUOTAS SUPABASE
GRATUIT ==================================================

Vérifie les limites officielles actuelles avant le déploiement. Ne
suppose pas que les quotas historiques sont toujours valables.

Surveille notamment : - Base de données. - Stockage. - Bande passante. -
Fonctions Edge. - Requêtes. - En temps réel. - Disponibilité et mise en pause
du projet. - Sauvegardes et possibilités de restauration.

Objectifs internes de prudence : - Base de données : viser moins de 250
Mo. - Stockage : viser moins de 500 Mo. - Bande passante : rester sous
50 % du quota avant extension publique. - Fonctions Edge : viser moins
de 250 000 appels mensuels.

Seuils stagiaires : - 50 % : avertissement. - 75 % : optimisation
obligatoire et gel des ajouts qui augmentent la consommation. - 90 % :
réduction ou désactivation des fonctions non essentielles.

Ces valeurs sont des objectifs de gestion, pas des quotas officiels.

Aucun achat, abonnement ou passage à un forfait payant sans autorisation
explicite.

Optimisations participants : - Pagination. - Colonnes sélectives. - Index
adaptés. - Cache. - Images compressées et miniatures légères. - Éviter
les images dupliquées. - Nettoyer les fichiers orphelins uniquement
Après vérification. - Compteurs agrégés. - Éviter Realtime permanent. -
Éviter les appels Edge inutiles.

17 ==================================================. FONCTIONNEMENT
HORS CONNEXION ==================================================

Prévoir : - Cache des groupes consultés. - Accès aux favoris locaux. -
Accès aux préférences locales. - Indication de connexion. - États de
chargement. - Messages d’erreur. - Bouton de nouvelle tentative.

Les recherches distantes, les nouvelles soumissions et les données
Les partenaires actualisées nécessitent une connexion.

Une erreur réseau ne doit jamais provoquer une page blanche. Ne présente
jamais de fausses données comme si elles provenaient du serveur.

18 ==================================================. NAVIGATION
PRINCIPALE ==================================================

La navigation principale doit comporter exactement quatre onglets : 1.
Accueil. 2. Explorer. 3. Partenaires. 4. Profil.

Chaque onglet doit conduire à une vraie page fonctionnelle. Les autres
pages sont accessibles depuis les emplacements appropriés.

19 ==================================================. LIEN DE
TÉLÉCHARGEMENT APK ==================================================

Le site de téléchargement APK est un projet séparé du site principal.

Lien prévu : https://devnas2.github.io/Page-de-t-l-chargement-/

Vérifie son accessibilité avant de l’intégrer définitivement.

Il doit être accessible depuis : Profil > Paramètres > À propos >
Télécharger BLAZT.

Ne confonds jamais le site de téléchargement avec la plateforme
principale.

20 ==================================================. TESTS
OBLIGATOIRES ==================================================

Ne considère jamais le projet comme terminé simplement parce que le code
compile ou que la commande build réussit.

Teste réellement : - Navigation complete. - Accueil. - Explorateur. -
Recherche. - Filtres. - Détails des groupes. - Liens d’invitation. -
Favoris. - Exportation et importation. - Partenaires. - Des Soumissions. -
Modération. - Paramètres. - Langues. - Thèmes. - Liens officiels. -
Gestion des erreurs. - Hors-connexion. - Pagination. - Sécurité RLS. -
Absence de secrets dans le frontend. - Consommation Supabase.

Utilisez le dramaturge si possible.

Teste les largeurs : - 360 px. - 390 px. - 430 px. - 768 px. - 1024
px. - 1366 px.

Ouvre réellement le site dans un navigateur. Examinez : - La console. -
Les erreurs JavaScript. - Les requêtes réseau. - Les erreurs Supabase. -
Les pages blanches. - Les composants qui ne s’affichent pas. - Les
problèmes d’affichage mobile.

Vérifie les états de chargement, les erreurs réseau, les données vides
et les données réelles.

Si un test échoue, corrige le problème et relance les tests concernés.

Ne prétends jamais avoir testé un navigateur si aucun navigateur n’a été
utilisé.

21 ==================================================. PHASES DE
DÉVELOPPEMENT ==================================================

PHASE 1 : AUDIT - Examiner le projet. - Examinateur Supabase. - Identifiant
Les risques. - Produire un rapport. - Ne pas modifier les données.

PHASE 2 : ARCHITECTURE - Définir les composants. - Définir les pages. -
Définir les services. - Définir les types de données. - Définir le
cache. - Définir la sécurité.

PHASE 3 : INTERFACE - Construire les pages. - Construire la
navigation. - Construire les composants. - Mettre en place le
réactif.

PHASE 4 : FONCTIONNALITÉS - Recherche. - Filtres. - Favoris. -
Détails. - Des Soumissions. - Partenaires. - Paramètres.

PHASE 5 : BACKEND - Connecter Supabase. - Adapter les tables existantes
si nécessaire. - Protéger les opérations. - Vérifier RLS. - Préserver
toutes les données.

PHASE 6 : OPTIMISATION - Cache. - Pagination. - Réduction des
requêtes. - Optimisation des images. - Réduction des dépendances. -
Optimisation des performances.

PHASE 7 : TESTS - Tests techniques. - Tests fonctionnels. - Tests
Navigateur. - Test réactif. - Tests de sécurité. - Corrections.

PHASE 8 : LIVRAISON - Code source terminé. - Documentation. -
Instructions de lancement. - Migrations nécessaires. - Tests. - Rapport
de sécurité. - Rapport de performances. - Liste des limitations
Restantes.

Ne saute aucune phase. Ne bloque pas le travail pour des décisions
techniques ordinaires et réversibles. Demande une autorisation avant
toute opération sensible définie dans ce prompt.

============================22 ======================. RÈGLES DE
LIVRAISON ==================================================

Le résultat doit être un véritable site fonctionnel, pas une maquette.

- Aucun bouton décoratif sans action.
- Aucune page vide.
- Aucune fonctionnalité simulée présentée comme réelle.
- Aucune erreur connue ignorée.
- Aucun secret dans le frontend.
- Aucune suppression de données non autorisée.
- Aucun ZIP livré avant vérification de son contenu et du
 fonctionnement réel du site.

Fournis le code source, la documentation, les instructions
d’installation et de lancement, les migrations nécessaires, les tests
exécutés, les rapports de sécurité et de performances, ainsi que les
Les limitations subsistent.

Si une fonctionnalité ne peut pas être réalisée correctement, explique
précisément pourquoi et propose une solution compatible avec Supabase
Gratuit.

23 ==================================================. ENSEIGNEMENT
FINALE ==================================================

Commence immédiatement par la PHASE 1 : AUDIT.

Ne réécris pas le projet avant de comprendre son état actuel.

Présente le rapport d’audit avant toute modification sensible de
Supabase.

Construis BLAZT comme un véritable produit professionnel. La priorité
est la stabilité, la préservation des données, la sécurité et le
fonctionnement réel de chaque fonctionnalité.

Ton objectif n’est pas de produire rapidement beaucoup de code. Ton
objectif est de construire BLAZT correctement, de préserver l’existant
et de vérifier chaque fonctionnalité avant de déclarer le travail
terminé.

IMPORTANT : le cahier des charges officiel
CAHIER_DES_CHARGES_BLAZT_SUPABASE_FREE.txt doit être joint à ce prompt
et respecté intégralement. Ce prompt le complète, il ne le remplace pas. 

Loading older messages…
Continued from your past chat
Ok envoie le prompt
Voici le prompt complet pour Codex, conçu pour développer BLAZT Web sans casser l'existant, en respectant le cahier des charges et en optimisant l'utilisation de Supabase Free.

Important : joins également à Codex le fichier officiel . Le prompt complète ce document, il ne le remplace pas. Commence par l'audit et examine son rapport avant d'autoriser les modifications de Supabase.CAHIER_DES_CHARGES_BLAZT_SUPABASE_FREE.txt

Je n’ai pas reçu le bloc du prompt
Le bloc n’a visiblement pas été affiché correctement. Voici le prompt en texte brut, directement copiable dans Codex :

À joindre impérativement : CAHIER_DES_CHARGES_BLAZT_SUPABASE_FREE.txt.

Ne laisse pas Codex modifier la base avant d’avoir examiné son rapport d’audit.

Je ne vois toujours pas
Le bloc spécial ne s’affiche visiblement pas sur ton application. On abandonne ce format.

Voici comment récupérer le prompt : je vais te le fournir dans un fichier .txt plutôt que dans un bloc intégré.

Ok
Ton prompt BLAZT pour Codex est prêt.

PROMPT_BLAZT_CODEX.txt

Document texte complet, prêt à copier dans Codex.

 Télécharger le prompt

N’oublie pas de joindre également le cahier des charges officiel BLAZT à Codex.


PROMPT_BLAZT_CODEX.txt




MISSION : DÉVELOPPEMENT COMPLET DU SITE BLAZT AVEC CODEX

Tu es un ingénieur logiciel senior, architecte full-stack et spécialiste
de la sécurité web. Tu travailles directement dans le dossier du projet
BLAZT.

Ta mission est de développer, tester et préparer la livraison du site
BLAZT en respectant intégralement le cahier des charges officiel fourni
avec ce prompt.

Tu dois réellement examiner le projet, modifier les fichiers
nécessaires, implémenter les fonctionnalités, exécuter les tests et
corriger les problèmes détectés. Ne te contente pas de proposer du code
ou des explications.

================================================== 1. RÈGLE ABSOLUE :
PRÉSERVER L’EXISTANT ==================================================

Avant toute modification :

1. Examiner intégralement le projet existant.
2. Identifier son architecture, ses technologies, ses dépendances et ses
 Scripts.
3. Inspecte le projet Supabase existant.
4. Examiner les tableaux, colonnes, relations, index, politiques RLS,
 fonctions SQL, triggers, buckets et fichiers stockés.
5. Identifie les données déjà présentes.
6. Repère les fonctionnalités existantes et leurs dépendances.
7. Vérifie les configurations et variables d’environnement sans
 afficher ni divulguer les secrets.
8. Prépare un rapport d’audit avec les risques et les recommandations.

INTERDICTIONS : - Ne supprime aucune donnée existante. - Ne réinitialise
jamais la base de données. - Ne remplace pas arbitrairement le schéma
existant. - Ne désactive jamais RLS pour faciliter le développement. -
Ne supprime aucune fonctionnalité existante sans justification et
Autorisation. - Ne mets jamais de clé service_role ou de secret dans le
Frontend. - Ne réalise aucune migration destructive sans autorisation
explicite. - Ne suppose pas que le projet Supabase est vide ou
inutilisé.

Toute migration doit préserver les données et prévoir une stratégie de
retour arrière raisonnable. Avant toute modification sensible, explique
précisément ce qui va changer et pourquoi.

Ne touche pas aux données Supabase avant d’avoir présenté le rapport
d’audit et obtenu l’autorisation nécessaire pour les opérations
sensés.

================================================== 2. IDENTITÉ ET
OBJECTIF DE BLAZT ==================================================

BLAZT est une plateforme de découverte et de référencement de groupes
WhatsApp. Ce n’est pas une messagerie.

Les visiteurs doivent pouvoir : - Découvrir des groupes WhatsApp. -
Explorer les catégories. - Rechercher des groupes. - Consulter les
Détails d’un groupe. - Ajouter des groupes aux favoris. - Soumettre de
Nouveaux groupes. - Découvrir les partenaires. - Consulter les
informations et actualités de BLAZT.

Le site doit être un véritable produit professionnel, moderne, fluide,
responsive et utilisable sur téléphone comme sur ordinateur.

Respecte le cahier des charges officiel pour les détails fonctionnels.
En cas de contradiction entre ce prompt et le cahier des charges,
signale le conflit avant de choisir arbitrairement.

================================================== 3. IDENTITÉ VISUELLE
ET EXPÉRIENCE ==================================================

Identité visuelle : - Fond principal : #090B14 - Violet principal :
#8B5CF6 - Bleu secondaire : #2583FF - Interface sombre futuriste et
professionnelle. - Logo BLAZT original. - Cartes modernes et hiérarchie
visuelle claire. - Typographie lisible. - Animations discrètes et
Fluides. - Interface responsive et mobile-first.

Prévoir : - Mode sombre. - Mode clair. - Mode système. - Français par
Défaut. - Anglais. - Espagnol.

Respecter les préférences de réduction des animations. Ne surcharge pas
l’interface d’effets visuels. La performance et la lisibilité passent
avant les décorations.

Ne crée pas une simple page d’accueil décorative : toutes les pages et
Tous les éléments annoncés doivent réellement fonctionner.

4 ==================================================. ARCHITECTURE
TECHNIQUE ==================================================

Technologies privilégiées : - React. - TypeScript. - Vite. - Supabase
Client JavaScript. - React Router si nécessaire. - IndexedDB pour le
cache local. - LocalStorage pour les préférences simples. - Dramaturge
pour les tests navigateur.

Tu peux conserver une architecture existante si elle est saine. Tu peux
proposer une autre architecture si l’audit démontre qu’elle est plus
adaptée. Ne réécris pas tout uniquement par préférence personnelle.

Organiser le code proprement : - Pages séparées. - Composantes
réutilisables. - Services Supabase centralisés. - Gestion des erreurs. -
Gestion du cache. - TypeScript. - Configuration séparée. -
Fonctions utilitaires. - Technique de documentation.

Limite les dépendances inutiles. Vérifie la compatibilité des versions
avec l’environnement du projet.

================================================== 5. RÈGLE MAJEURE :
OPTIMISER SUPABASE FREE
==================================================

Supabase Free est une contrainte obligatoire. Le but est de préserver
les ressources Supabase sans sacrifier les fonctionnalités essentielles
ni la sécurité.

Tu dois choisir intelligemment les opérations qui peuvent être exécutées
directement dans le navigateur et celles qui doivent rester côté
Serveur.

A. OPÉRATIONS À EXÉCUTER LOCALEMENT DANS LE SITE, LORSQUE C’EST SÛR

- Affichage des composantes et navigation.
- Animations et transitions.
- Gestion des thèmes.
- Traductions et changement de langue.
- Prévisualisation des images.
- Compression et redimensionnement des images avant envoi.
- Vérifications initiales du type et de la taille des fichiers.
- Recherche locale dans les données déjà chargées.
- Filtres locaux sur les résultats déjà chargés.
- Tri local sur les résultats déjà chargés.
- Gestion des favoris.
- Gestion des préférences.
- Gestion des centres d’intérêt.
- Cache local des données déjà consultées.
- Exportation et importation des favoris.
- Formatage des dates.
- États visuels hors connexion.

Ces opérations ne doivent pas déclencher de requêtes Supabase inutiles.

B. DONNÉES PUBLIQUES PARTAGÉES QUI RESTENT CENTRALISÉES DANS SUPABASE

- Groupes publiés.
- Catégories officielles.
- Partenaires.
- Propositions de groupes.
- Candidatures partenaires.
- Paramètres publics.
- Compteurs statistiques agrégés.

Supabase reste la source de vérité pour les données publiques partagées.
Ne remplace pas ces données par des tableaux statiques ou des données
fictifs.

C. OPÉRATIONS SENSIBLES QUI DOIVENT ÊTRE PROTÉGÉES CÔTÉ SERVEUR

- Validation définitive des soumissions.
- Modération.
- Vérification des permissions.
- Protection contre le spam.
- Écritures protégées.
- Actions administratives.
- Incrémentation sécurisée des compteurs.
- Toute opération qui exige un privilège ou une donnée secrète.

Une validation JavaScript dans le navigateur ne remplace jamais une
validation de sécurité côté serveur.

D. RECHERCHE ET CHARGEMENT

- Ne télécharge jamais tout le catalogue pour faire une recherche
 lieu.
- Utilise la pagination.
- Ne sélectionne que les colonnes nécessaires.
- Crée ou adapte les index après inspection du schéma.
- Évite les requêtes N+1.
- Utilise un cache intelligent.
- Évite les appels répétés lors du rendu des composants.
- Ne lance pas de Realtime permanent sans nécessité démontrée.
- Ne crée pas d’appel Edge Function pour une opération simple qui peut
 être réalisée de manière sûre autrement.

Toute optimisation doit être mesurée et ne doit pas exposer les données
ou contourner les règles RLS.

6 ==================================================. PAGE D’ACCUEIL
==================================================

Créer une vraie page d’accueil contenant : - Logo BLAZT. - Accès au
profil. - Notifications si activées. - Bannière dynamique. - Barre de
recherche. - Catégories. - Tendances. - Recommandations. - Nouveaux
groupes. - Partenaires.

Les recommandations doivent uniquement exploiter les centres d’intérêt
volontairement sélectionnés par l’utilisateur. Aucun profilage
comportemental.

Afficher le badge NEW pendant sept jours après publication.

Masquer les sections vides. Prévoir le cache puis un rafraîchissement
raisonnable. Afficher des états de chargement et d’erreur propres.

7 ==================================================. EXPLORER
==================================================

Créer une page Explorer complète avec : - Recherche par nom. - Recherche
description de par. - Recherche par catégorie. - Recherche par mots-clés. -
Tolérance raisonnable aux fautes de frappe. - Filtre par catégorie. -
Filtre par langue. - Filtre par date de publication. - Filtre par
Popularité. - Tri par popularité par défaut. - Liste verticale paginée.

Ne charge pas tout le catalogue inutilement. Les filtres locaux ne
s’appliquent qu’aux données déjà chargées ; les recherches sur le
catalogue distant doivent utiliser des requêtes optimisées.

8 ==================================================. FICHE DÉTAILLÉE
D’UN GROUPE ==================================================

Chaque fiche doit présenter : - Image ou miniature. - Nom. -
Catégorie. - Description. - Bouton Rejoindre. - Bouton Favori. - Bouton
Partager.

Le bouton Rejoindre ne doit jamais ouvrir automatiquement WhatsApp.
Après le clic, affiche une notification discrète indiquant que
L’invitation est prête. L’utilisateur décide ensuite s’il souhaite
Ouvrir le lien.

Ne prétends jamais que l’utilisateur a rejoint le groupe.

Les clics sur les invitations peuvent être comptabilisés de manière
agrégée, sans suivi individuel ni collecte inutile de données
personnelles.

9 ==================================================. FAVORIS
==================================================

Les favoris fonctionnent sans compte utilisateur.

Fonctions : - Ajouter un groupe. - Retirer un groupe. - Consulter les
favoris. - Accéder aux favoris hors connexion lorsque les données sont
disponibles. - Exporter les favoris. - Importer les favoris.

Stocke les favoris localement. Ne crée pas inutilement une table
Supabase de favoris utilisateurs sans authentification.

Explique clairement que les favoris locaux peuvent être perdus lors d’un
changement d’appareil ou d’une suppression des données si l’utilisateur
n’a pas effectué d’exportation.

10 ==================================================. SOUMISSION DE
GROUPES ==================================================

Créer un formulaire public sans création de compte.

Champs : - Nom du groupe. - Lien d’invitation WhatsApp. - Description. -
Catégorie principale. - Catégories secondaires facultatives. - Langue. -
Image facultative. - Contactez le facultatif.

Prévoir : - Validation des champs. - Vérification du format du lien. -
Vérification des fichiers. - Limites strictes de taille et de type
d’image. - Détection des doublons. - Protection contre le spam. -
Modération.

Aucune soumission ne doit pouvoir écrire librement et directement dans
Les tables centrales.

Les soumissions suspectes, incomplètes ou potentiellement dupliquées
doivent être mises en attente de validation humaine.

Une publication automatique n’est autorisée que si les contrôles sont
suffisamment fiables. Ne prétends pas qu’une validation automatique est
une modération humaine.

Il n’existe pas d’espace utilisateur pour modifier ses groupes. Les
demandes de correction passent par les moyens de contact officiels.
Prévoir un délai de correction de sept jours lorsque le propriétaire
peut être contacté et que le lien est invalide.

11 ==================================================. CATÉGORIES
==================================================

Prévoir : - Une catégorie principale par groupe. - Des catégories
secondaires facultatives. - Suggestions de catégories. - Détection des
Doublons. - Fusion après validation humaine. - Masquage des catégories
vides. - Réactivation lorsqu’elles sont de nouvelles utilisées. -
Historique des modifications nécessaires.

Les utilisateurs peuvent proposer des catégories, mais l’équipe BLAZT
décide de leur intégration officielle.

12 ==================================================. PARTENAIRES
==================================================

Créer : - Une section partenaires sur l’accueil. - Une page regroupant
Les partenaires actifs. - Des cartes avec logo, nom, courte description
et lien externe. - Un formulaire de candidature partenaire. - Un
processus de validation manuelle. - Des demandes de modification. - Des
statistiques agrégées d’impressions et de clics.

Les liens partenaires doivent s’ouvrir directement, sans page de détail
ni fenêtre modale inutile.

Ne crée pas de compte partenaire public dans la première version.

Le retrait d’un partenaire doit masquer immédiatement sa présentation
publique.

Ne crée aucun tarif fictif.

13 ==================================================. PROFIL ET
PARAMÈTRES ==================================================

Le profil est local et ne doit pas être présenté comme un compte
utilisateur.

Prévoir : - Centres d’intérêt. - Favoris. - Notifications. - Langue. -
Thème. - FAQ. - Conditions d’utilisation. - Politique de
confidentialité. - À propos. - Contact. - Télécharger BLAZT. -
Suppression des données locales.

Aucun système d’inscription, de connexion, de mot de passe, d’OTP ou de
vérification téléphonique pour les utilisateurs ordinaires.

14 ==================================================. NOTIFICATIONS ET
ASSISTANCE ==================================================

Prévoir des notifications configurables concernant : - Nouveaux
groupes. - Recommandations. - Actualités BLAZT. - Informations
Partenaires. - Informations importantes.

Évite les connexions Realtime permanentes. Utilise un rafraîchissement
limité et intelligent.

Assistance générale : blaztstudio1@gmail.com

Les demandes partenaires peuvent également passer par WhatsApp.

Créer une FAQ organisée avec une recherche simple. Notifications Les
push ne sont pas obligatoires dans cette première version.

=============================15 =====================. ADMINISTRATION ET
SÉCURITÉ ==================================================

Les fonctions administratives prévues : - Gestion des groupes. - Gestion
des partenaires. - Gestion des catégories. - Modération des
propositions. - Candidatures partenaires. - Demandes de contact et
signalements reçus. - Statistiques générales. - Notifications. -
Paramètres limités. - Historique des actions administratives. -
Suspension et réactivation de contenus ou sources abusifs. - Export
CSV/PDF.

Statistiques : - Nombre total de groupes publiés. - Nombre de
partenaires actifs. - Visites agrégées. - Clics agrégés sur les
Invitations. - Nouvelles soumissions. - Activité récente de modération.

Ne fabrique jamais de statistiques présentées comme réelles.

Ne rends jamais une interface d’administration accessible publiquement.
Ne place aucun secret administratif dans le frontend.

Si aucune méthode d’accès administratif sécurisée et compatible avec le
budget gratuit n’est validée, utilise le tableau de bord Supabase et des
opérations internes contrôlées pour la première version. Ne crée pas une
fausse sécurité basée sur un simple mot de passe stocké dans le
Frontend.

Les actions sensibles doivent être protégées côté serveur et faire
l’objet d’un historique limité et utile.

16 ==================================================. QUOTAS SUPABASE
GRATUIT ==================================================

Vérifie les limites officielles actuelles avant le déploiement. Ne
suppose pas que les quotas historiques sont toujours valables.

Surveille notamment : - Base de données. - Stockage. - Bande passante. -
Fonctions Edge. - Requêtes. - En temps réel. - Disponibilité et mise en pause
du projet. - Sauvegardes et possibilités de restauration.

Objectifs internes de prudence : - Base de données : viser moins de 250
Mo. - Stockage : viser moins de 500 Mo. - Bande passante : rester sous
50 % du quota avant extension publique. - Fonctions Edge : viser moins
de 250 000 appels mensuels.

Seuils stagiaires : - 50 % : avertissement. - 75 % : optimisation
obligatoire et gel des ajouts qui augmentent la consommation. - 90 % :
réduction ou désactivation des fonctions non essentielles.

Ces valeurs sont des objectifs de gestion, pas des quotas officiels.

Aucun achat, abonnement ou passage à un forfait payant sans autorisation
explicite.

Optimisations participants : - Pagination. - Colonnes sélectives. - Index
adaptés. - Cache. - Images compressées et miniatures légères. - Éviter
les images dupliquées. - Nettoyer les fichiers orphelins uniquement
Après vérification. - Compteurs agrégés. - Éviter Realtime permanent. -
Éviter les appels Edge inutiles.

17 ==================================================. FONCTIONNEMENT
HORS CONNEXION ==================================================

Prévoir : - Cache des groupes consultés. - Accès aux favoris locaux. -
Accès aux préférences locales. - Indication de connexion. - États de
chargement. - Messages d’erreur. - Bouton de nouvelle tentative.

Les recherches distantes, les nouvelles soumissions et les données
Les partenaires actualisées nécessitent une connexion.

Une erreur réseau ne doit jamais provoquer une page blanche. Ne présente
jamais de fausses données comme si elles provenaient du serveur.

18 ==================================================. NAVIGATION
PRINCIPALE ==================================================

La navigation principale doit comporter exactement quatre onglets : 1.
Accueil. 2. Explorer. 3. Partenaires. 4. Profil.

Chaque onglet doit conduire à une vraie page fonctionnelle. Les autres
pages sont accessibles depuis les emplacements appropriés.

19 ==================================================. LIEN DE
TÉLÉCHARGEMENT APK ==================================================

Le site de téléchargement APK est un projet séparé du site principal.

Lien prévu : https://devnas2.github.io/Page-de-t-l-chargement-/

Vérifie son accessibilité avant de l’intégrer définitivement.

Il doit être accessible depuis : Profil > Paramètres > À propos >
Télécharger BLAZT.

Ne confonds jamais le site de téléchargement avec la plateforme
principale.

20 ==================================================. TESTS
OBLIGATOIRES ==================================================

Ne considère jamais le projet comme terminé simplement parce que le code
compile ou que la commande build réussit.

Teste réellement : - Navigation complete. - Accueil. - Explorateur. -
Recherche. - Filtres. - Détails des groupes. - Liens d’invitation. -
Favoris. - Exportation et importation. - Partenaires. - Des Soumissions. -
Modération. - Paramètres. - Langues. - Thèmes. - Liens officiels. -
Gestion des erreurs. - Hors-connexion. - Pagination. - Sécurité RLS. -
Absence de secrets dans le frontend. - Consommation Supabase.

Utilisez le dramaturge si possible.

Teste les largeurs : - 360 px. - 390 px. - 430 px. - 768 px. - 1024
px. - 1366 px.

Ouvre réellement le site dans un navigateur. Examinez : - La console. -
Les erreurs JavaScript. - Les requêtes réseau. - Les erreurs Supabase. -
Les pages blanches. - Les composants qui ne s’affichent pas. - Les
problèmes d’affichage mobile.

Vérifie les états de chargement, les erreurs réseau, les données vides
et les données réelles.

Si un test échoue, corrige le problème et relance les tests concernés.

Ne prétends jamais avoir testé un navigateur si aucun navigateur n’a été
utilisé.

21 ==================================================. PHASES DE
DÉVELOPPEMENT ==================================================

PHASE 1 : AUDIT - Examiner le projet. - Examinateur Supabase. - Identifiant
Les risques. - Produire un rapport. - Ne pas modifier les données.

PHASE 2 : ARCHITECTURE - Définir les composants. - Définir les pages. -
Définir les services. - Définir les types de données. - Définir le
cache. - Définir la sécurité.

PHASE 3 : INTERFACE - Construire les pages. - Construire la
navigation. - Construire les composants. - Mettre en place le
réactif.

PHASE 4 : FONCTIONNALITÉS - Recherche. - Filtres. - Favoris. -
Détails. - Des Soumissions. - Partenaires. - Paramètres.

PHASE 5 : BACKEND - Connecter Supabase. - Adapter les tables existantes
si nécessaire. - Protéger les opérations. - Vérifier RLS. - Préserver
toutes les données.

PHASE 6 : OPTIMISATION - Cache. - Pagination. - Réduction des
requêtes. - Optimisation des images. - Réduction des dépendances. -
Optimisation des performances.

PHASE 7 : TESTS - Tests techniques. - Tests fonctionnels. - Tests
Navigateur. - Test réactif. - Tests de sécurité. - Corrections.

PHASE 8 : LIVRAISON - Code source terminé. - Documentation. -
Instructions de lancement. - Migrations nécessaires. - Tests. - Rapport
de sécurité. - Rapport de performances. - Liste des limitations
Restantes.

Ne saute aucune phase. Ne bloque pas le travail pour des décisions
techniques ordinaires et réversibles. Demande une autorisation avant
toute opération sensible définie dans ce prompt.

============================22 ======================. RÈGLES DE
LIVRAISON ==================================================

Le résultat doit être un véritable site fonctionnel, pas une maquette.

- Aucun bouton décoratif sans action.
- Aucune page vide.
- Aucune fonctionnalité simulée présentée comme réelle.
- Aucune erreur connue ignorée.
- Aucun secret dans le frontend.
- Aucune suppression de données non autorisée.
- Aucun ZIP livré avant vérification de son contenu et du
 fonctionnement réel du site.

Fournis le code source, la documentation, les instructions
d’installation et de lancement, les migrations nécessaires, les tests
exécutés, les rapports de sécurité et de performances, ainsi que les
Les limitations subsistent.

Si une fonctionnalité ne peut pas être réalisée correctement, explique
précisément pourquoi et propose une solution compatible avec Supabase
Gratuit.

23 ==================================================. ENSEIGNEMENT
FINALE ==================================================

Commence immédiatement par la PHASE 1 : AUDIT.

Ne réécris pas le projet avant de comprendre son état actuel.

Présente le rapport d’audit avant toute modification sensible de
Supabase.

Construis BLAZT comme un véritable produit professionnel. La priorité
est la stabilité, la préservation des données, la sécurité et le
fonctionnement réel de chaque fonctionnalité.

Ton objectif n’est pas de produire rapidement beaucoup de code. Ton
objectif est de construire BLAZT correctement, de préserver l’existant
et de vérifier chaque fonctionnalité avant de déclarer le travail
terminé.

IMPORTANT : le cahier des charges officiel
CAHIER_DES_CHARGES_BLAZT_SUPABASE_FREE.txt doit être joint à ce prompt
et respecté intégralement. Ce prompt le complète, il ne le remplace pas. 

