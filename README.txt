BLAZT — ANNUAIRE ET PARTENAIRES

FICHIERS PUBLICS
- index.html : application, annuaire et espace « Nos partenaires »
- partners-admin.html : tableau de bord privé des partenaires
- manifest.webmanifest : déclaration PWA
- icon.svg : icône de l'application
- sw.js : cache et mise à jour de la PWA

MODULE PARTENAIRES : CONFIGURATION À FAIRE UNE FOIS
1. Dans Supabase > SQL Editor, exécute le contenu de supabase/partners-setup.sql.
2. Déploie l'Edge Function située dans supabase/functions/blazt-partners/.
   Nom exact de la fonction : blazt-partners.
   Avec Supabase CLI, depuis le dossier du projet :
   supabase functions deploy blazt-partners
   Le fichier supabase/config.toml désactive la vérification JWT automatique de la passerelle
   pour cette fonction, car elle vérifie elle-même son jeton administrateur signé.
3. Dans Supabase > Edge Functions > Secrets, ajoute :
   - BLAZT_ADMIN_PIN : le PIN choisi par l'administrateur.
   - BLAZT_ADMIN_TOKEN_SECRET : une valeur secrète longue et aléatoire (32 caractères minimum).
   SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY doivent rester disponibles dans l'environnement serveur.
4. Publie tous les fichiers du dossier sur GitHub Pages, en gardant l'arborescence.
5. Ouvre /partners-admin.html pour te connecter et gérer les partenaires.

SÉCURITÉ
- Le PIN n'est pas stocké dans les fichiers HTML ou JavaScript publics.
- La vérification du PIN et les opérations d'administration passent par l'Edge Function.
- La session administrateur expire après 8 heures.
- Après 5 PIN incorrects, les nouvelles tentatives depuis la même adresse réseau sont bloquées pendant 15 minutes.
- La clé service_role ne doit JAMAIS être publiée sur GitHub Pages.
- Les visiteurs ne peuvent lire que les partenaires dont le statut est « approved ».
- Les écritures sur la table partners sont réservées à la fonction serveur.

SUPABASE EXISTANT
- La table groups et la fonction RPC increment_group_clicks ne sont pas modifiées.
- La clé publique Supabase existante est conservée dans les pages publiques.
- Les emplacements et scripts Adsterra présents dans index.html sont conservés.
- Le module partenaires utilise une table séparée nommée partners.

CANAL 12
- Aucune référence à CANAL 12 n'était présente dans l'archive reçue.

PUBLICATION
Le dossier contient les fichiers du site et les scripts de configuration. La configuration Supabase décrite plus haut doit être faite avant que l'administration des partenaires soit opérationnelle.
