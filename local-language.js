(function () {
  'use strict';
  const entries = [["Thème","Theme","Tema"],["Système","System","Sistema"],["Sombre","Dark","Oscuro"],["Clair","Light","Claro"],["Apparence","Appearance","Apariencia"],["Langue","Language","Idioma"],["Centres d’intérêt","Interests","Intereses"],["Pour toi","For you","Para ti"],["Transférer les favoris","Transfer favorites","Transferir favoritos"],["Exporter","Export","Exportar"],["Importer","Import","Importar"],["Accueil","Home","Inicio"],["Explorer","Explore","Explorar"],["Partenaires","Partners","Socios"],["Profil","Profile","Perfil"],["Annuaire WhatsApp.","WhatsApp directory.","Directorio de WhatsApp."],["Ton annuaire WhatsApp","Your WhatsApp directory","Tu directorio de WhatsApp"],["Explore les groupes et chaînes, trouve ceux qui t'intéressent et rejoins-les en quelques secondes.","Explore groups and channels and find the ones that interest you.","Explora grupos y canales y encuentra los que te interesan."],["Proposer un lien","Suggest a link","Proponer un enlace"],["Liens publiés","Published links","Enlaces publicados"],["Mes favoris","My favorites","Mis favoritos"],["Accès direct","Direct access","Acceso directo"],["Sélection du catalogue","Directory selection","Selección del directorio"],["À découvrir","Discover","Descubrir"],["Explorer les liens","Explore links","Explorar enlaces"],["Tous les liens","All links","Todos los enlaces"],["Nos partenaires","Our partners","Nuestros socios"],["Devenir partenaire","Become a partner","Ser socio"],["Ton espace","Your space","Tu espacio"],["Espace BLAZT","BLAZT space","Espacio BLAZT"],["Voir mes favoris enregistrés","View saved favorites","Ver favoritos guardados"],["Proposer un groupe ou une chaîne","Suggest a group or channel","Proponer un grupo o canal"],["Faire connaître BLAZT","Share BLAZT","Compartir BLAZT"],["Installer l'application BLAZT","Install BLAZT","Instalar BLAZT"],["Rejoindre","Join","Unirse"],["Ouvrir WhatsApp","Open WhatsApp","Abrir WhatsApp"],["Afficher la suite","Load more","Mostrar más"],["Fermer","Close","Cerrar"],["Nom du projet","Project name","Nombre del proyecto"],["Description du projet","Project description","Descripción del proyecto"],["Logo du projet","Project logo","Logotipo del proyecto"],["Envoyer ma candidature","Submit application","Enviar solicitud"],["Type de projet","Project type","Tipo de proyecto"],["Images de présentation","Presentation images","Imágenes de presentación"],["Lien du site ou de l'application","Website or app link","Enlace del sitio o aplicación"]];
  entries.push(
    ['Paramètres','Settings','Ajustes'],
    ['À propos','About','Acerca de'],
    ['BLAZT est un annuaire de communautés WhatsApp.','BLAZT is a directory of WhatsApp communities.','BLAZT es un directorio de comunidades de WhatsApp.'],
    ['Télécharger BLAZT','Download BLAZT','Descargar BLAZT'],
    ['Rechercher un groupe','Search groups','Buscar grupos'],
    ['Assistance','Help','Ayuda'],
    ['Rechercher dans la FAQ','Search the FAQ','Buscar en las preguntas frecuentes'],
    ['Contact BLAZT','Contact BLAZT','Contactar BLAZT'],
    ['Comment rejoindre un groupe ?','How do I join a group?','¿Cómo me uno a un grupo?'],
    ['Où sont mes favoris ?','Where are my favorites?','¿Dónde están mis favoritos?'],
    ['Comment proposer un groupe ?','How do I suggest a group?','¿Cómo propongo un grupo?'],
    ['Puis-je consulter mes favoris hors ligne ?','Can I view favorites offline?','¿Puedo ver favoritos sin conexión?'],
    ['Ouvre une fiche, choisis Rejoindre puis Ouvrir WhatsApp.','Open a group and choose Join, then Open WhatsApp.','Abre una ficha y elige Unirse y después Abrir WhatsApp.'],
    ['Ils sont disponibles dans Profil sur cet appareil. Tu peux les exporter depuis la page des favoris.','Find them in Profile on this device. You can export them from Favorites.','Están en Perfil en este dispositivo. Puedes exportarlos desde Favoritos.'],
    ['Depuis Profil, choisis Proposer un groupe ou une chaîne.','In Profile, choose Suggest a group or channel.','En Perfil, elige Proponer un grupo o canal.'],
    ['Les groupes déjà enregistrés sur cet appareil restent accessibles hors connexion.','Groups saved on this device remain available offline.','Los grupos guardados en este dispositivo siguen disponibles sin conexión.'],
    ['Aucune réponse trouvée.','No answers found.','No se encontraron respuestas.']
  );
  const words = new Map(entries.map(([fr,en,es]) => [fr,{en,es}]));
  const originals = new WeakMap();
  const key = 'blatz_language_v1';
  let language = 'fr';
  try { const saved = localStorage.getItem(key); if (['fr','en','es'].includes(saved)) language = saved; } catch (_) {}
  function translate(root) {
    if (!root || !root.isConnected) return;
    if (root.nodeType === 3) root = root.parentElement;
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest('script,style,textarea,.popular-card,.partner-card,[data-interests]')) continue;
      if (node.parentElement?.closest('.group-card') && !node.parentElement?.closest('.join-btn')) continue;
      const raw = originals.get(node) || node.data;
      const phrase = raw.trim();
      if (!words.has(phrase)) continue;
      if (!originals.has(node)) originals.set(node, raw);
      const translated = language === 'fr' ? phrase : words.get(phrase)[language];
      const result = raw.replace(phrase, translated);
      if (node.data !== result) node.data = result;
    }
  }
  function start() {
    const profile = document.querySelector('#screen-profile .profile-card');
    if (profile) {
      const panel = document.createElement('section');
      panel.className = 'local-tools';
      panel.innerHTML = '<label for="blatz-language">Langue</label><select id="blatz-language"><option value="fr">Français</option><option value="en">English</option><option value="es">Español</option></select>';
      profile.after(panel);
      const select = panel.querySelector('select');
      select.value = language;
      select.addEventListener('change', () => {
        language = select.value;
        try { localStorage.setItem(key, language); } catch (_) {}
        document.documentElement.lang = language;
        translate(document.body);
      });
    }
    document.documentElement.lang = language;
    translate(document.body);
    new MutationObserver(records => {
      for (const record of records) for (const node of record.addedNodes) {
        if (node.nodeType === 1 || node.nodeType === 3) translate(node);
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
