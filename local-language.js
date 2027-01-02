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
  entries.push(
    ['Catégories','Categories','Categorías'],
    ['Actualités BLAZT','BLAZT news','Noticias de BLAZT'],
    ['Tout voir','View all','Ver todo'],
    ['Retour à l’accueil','Back to home','Volver al inicio'],
    ['Réessayer','Retry','Reintentar'],
    ['Tous','All','Todos'],
    ['Groupe','Group','Grupo'],
    ['Chaîne','Channel','Canal'],
    ['Communauté','Community','Comunidad'],
    ['Annuaire','Directory','Directorio'],
    ['Ton annuaire WhatsApp','Your WhatsApp directory','Tu directorio de WhatsApp'],
    ['Recherche un groupe, une chaîne ou une communauté.','Search for a group, channel or community.','Busca un grupo, canal o comunidad.'],
    ['Tout voir','View all','Ver todo'],
    ['Aucun partenaire disponible pour le moment.','No partners are currently available.','No hay socios disponibles por ahora.'],
    ['Aucun favori enregistré.','No saved favorites.','No hay favoritos guardados.'],
    ['Chargement des groupes...','Loading groups...','Cargando grupos...'],
    ['Aucun résultat affiché.','No results to display.','No hay resultados para mostrar.'],
    ['Aucun groupe disponible pour le moment.','No groups are currently available.','No hay grupos disponibles por ahora.'],
    ['Voir le groupe','View group','Ver grupo'],
    ['Proposer un lien WhatsApp','Suggest a WhatsApp link','Proponer un enlace de WhatsApp'],
    ['Envoyer la proposition','Send suggestion','Enviar propuesta'],
    ['Nom du groupe / chaîne *','Group / channel name *','Nombre del grupo o canal *'],
    ["Lien d'invitation WhatsApp *","WhatsApp invitation link *","Enlace de invitación de WhatsApp *"],
    ['Description *','Description *','Descripción *'],
    ['Catégorie *','Category *','Categoría *'],
    ['Image de profil (facultatif)','Profile image (optional)','Imagen de perfil (opcional)'],
    ['Invitation prête','Invitation ready','Invitación lista'],
    ['Partager BLAZT','Share BLAZT','Compartir BLAZT'],
    ['Proposer un groupe','Suggest a group','Proponer un grupo'],
    ['Nom ou catégorie','Name or category','Nombre o categoría'],
    ['Rechercher un groupe...','Search groups...','Buscar grupos...'],
    ['Consulte les groupes et chaînes WhatsApp et prépare leurs liens d’invitation.','Browse WhatsApp groups and channels and prepare their invitation links.','Consulta grupos y canales de WhatsApp y prepara sus enlaces de invitación.'],
    ['Liens affichés','Displayed links','Enlaces mostrados'],
    ['Partenaires indisponibles.','Partners are unavailable.','Los socios no están disponibles.']
  );
  const words = new Map(entries.map(([fr,en,es]) => [fr,{en,es}]));
  const originals = new WeakMap();
  const attributeOriginals = new WeakMap();
  const key = 'blatz_language_v1';
  let language = 'fr';
  try { const saved = localStorage.getItem(key); if (['fr','en','es'].includes(saved)) language = saved; } catch (_) {}
  function translate(root) {
    if (!root || !root.isConnected) return;
    if (root.nodeType === 3) root = root.parentElement;
    if (!root) return;
    const elements = [root, ...root.querySelectorAll('[placeholder], [aria-label], [title]')];
    for (const element of elements) {
      if (!element.getAttribute || element.closest('.discovery-partner, .announcement-card')) continue;
      for (const attribute of ['placeholder', 'aria-label', 'title']) {
        const current = element.getAttribute(attribute);
        if (current === null) continue;
        let saved = attributeOriginals.get(element);
        if (!saved) { saved = {}; attributeOriginals.set(element, saved); }
        const original = saved[attribute] || current;
        if (!words.has(original)) continue;
        saved[attribute] = original;
        const translated = language === 'fr' ? original : words.get(original)[language];
        if (current !== translated) element.setAttribute(attribute, translated);
      }
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest('script,style,textarea,.popular-card,.partner-card,.discovery-partner,.announcement-card,[data-interests]')) continue;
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
