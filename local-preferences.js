(function () {
  'use strict';
  const THEME_KEY = 'blatz_theme_v1';
  const validThemes = ['system', 'dark', 'light'];
  function parseFavoriteExport(value) {
    if (!value || value.version !== 1 || !Array.isArray(value.ids) || value.ids.length > 1000) {
      throw new Error('Fichier de favoris non reconnu.');
    }
    const ids = value.ids.map(id => String(id));
    if (ids.some(id => !/^[a-zA-Z0-9_-]{1,100}$/.test(id))) throw new Error('Identifiant invalide.');
    return [...new Set(ids)];
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { parseFavoriteExport };
  if (typeof document === 'undefined') return;

  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let theme = 'dark';
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (validThemes.includes(saved)) theme = saved;
  } catch (_) {}
  function applyTheme() {
    document.documentElement.dataset.theme = theme === 'system' ? (systemTheme.matches ? 'dark' : 'light') : theme;
  }
  applyTheme();
  systemTheme.addEventListener('change', applyTheme);

  function mount() {
    mountGeneral();
    const profile = document.querySelector('#screen-profile .profile-card');
    const favoritesPage = document.getElementById('screen-favorites');
    if (profile) {
      const panel = document.createElement('section');
      panel.className = 'local-tools';
      panel.innerHTML = '<h2>Apparence</h2><label for="blatz-theme">Thème</label><select id="blatz-theme"><option value="system">Système</option><option value="dark">Sombre</option><option value="light">Clair</option></select>';
      profile.after(panel);
      const select = panel.querySelector('select');
      select.value = theme;
      select.addEventListener('change', () => {
        theme = validThemes.includes(select.value) ? select.value : 'system';
        applyTheme();
        try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
      });
      mountInterests(panel);
    }
    if (!favoritesPage) return;
    const panel = document.createElement('section');
    panel.className = 'local-tools';
    panel.innerHTML = '<h2>Transférer les favoris</h2><p>Les favoris sont conservés sur cet appareil. Exporte-les avant de changer d’appareil ou de supprimer les données du navigateur. Les détails importés seront chargés en ligne.</p><div class="local-actions"><button type="button" data-export>Exporter</button><button type="button" data-import>Importer</button></div><input type="file" accept=".json,application/json" hidden><p role="status" aria-live="polite"></p>';
    favoritesPage.append(panel);
    const status = panel.querySelector('[role="status"]');
    const input = panel.querySelector('input');
    panel.querySelector('[data-export]').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ version: 1, ids: favorites.map(String) }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'blazt-favoris.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = 'Export préparé.';
    });
    panel.querySelector('[data-import]').addEventListener('click', () => input.click());
    input.addEventListener('change', async () => {
      const file = input.files[0];
      if (!file) return;
      try {
        if (file.size > 1000000) throw new Error('Fichier trop volumineux.');
        const ids = parseFavoriteExport(JSON.parse(await file.text()));
        favorites = [...new Set([...favorites.map(String), ...ids])];
        saveFavorites();
        renderFavorites();
        status.textContent = 'Favoris fusionnés avec la collection locale.';
        if (navigator.onLine) {
          try { await hydrateFavorites(); renderFavorites(); }
          catch (_) { status.textContent = 'Identifiants enregistrés. Réessaie en ligne pour charger les détails.'; }
        } else status.textContent = 'Identifiants enregistrés. Une connexion est nécessaire pour charger les détails.';
      } catch (error) {
        status.textContent = error instanceof SyntaxError ? 'Fichier JSON invalide.' : error.message;
      } finally { input.value = ''; }
    });
  }
  function mountGeneral() {
    const hero = document.querySelector('#screen-home .hero');
    if (hero) {
      const form = document.createElement('form');
      form.className = 'local-tools local-actions';
      form.innerHTML = '<label for="home-search">Rechercher un groupe</label><input id="home-search" type="search" maxlength="100" placeholder="Nom ou catégorie"><button type="submit">Explorer</button>';
      hero.after(form);
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (typeof showScreen !== 'function' || typeof renderExplorer !== 'function') return;
        showScreen('explore');
        document.getElementById('searchInput').value = form.querySelector('input').value.trim();
        renderExplorer();
      });
    }
    const profile = document.querySelector('#screen-profile .profile-card');
    if (!profile) return;
    const settings = document.createElement('section');
    settings.className = 'local-tools';
    settings.innerHTML = '<h2>Paramètres</h2><details><summary>À propos</summary><p>BLAZT est un annuaire de communautés WhatsApp.</p><a href="https://devnas2.github.io/Page-de-t-l-chargement-/" target="_blank" rel="noopener">Télécharger BLAZT</a></details>';
    profile.after(settings);
    const info = document.createElement('section');
    info.className = 'local-tools';
    info.innerHTML = '<h2>Assistance</h2><label for="faq-search">Rechercher dans la FAQ</label><input id="faq-search" type="search"><div data-faq></div><p>Contact BLAZT</p><a href="mailto:blaztstudio1@gmail.com">blaztstudio1@gmail.com</a>';
    profile.after(info);
    const entries = [
      ['Comment rejoindre un groupe ?', 'Ouvre une fiche, choisis Rejoindre puis Ouvrir WhatsApp.'],
      ['Où sont mes favoris ?', 'Ils sont disponibles dans Profil sur cet appareil. Tu peux les exporter depuis la page des favoris.'],
      ['Comment proposer un groupe ?', 'Depuis Profil, choisis Proposer un groupe ou une chaîne.'],
      ['Puis-je consulter mes favoris hors ligne ?', 'Les groupes déjà enregistrés sur cet appareil restent accessibles hors connexion.']
    ];
    function renderFaq() {
      const term = info.querySelector('input').value.trim().toLocaleLowerCase();
      const list = info.querySelector('[data-faq]');
      list.replaceChildren();
      entries.filter(entry => entry.join(' ').toLocaleLowerCase().includes(term)).forEach(([question, answer]) => {
        const item = document.createElement('details');
        const title = document.createElement('summary'); title.textContent = question;
        const body = document.createElement('p'); body.textContent = answer;
        item.append(title, body); list.append(item);
      });
      if (!list.childElementCount) list.textContent = 'Aucune réponse trouvée.';
    }
    info.querySelector('input').addEventListener('input', renderFaq);
    renderFaq();
  }
  function mountInterests(after) {
    const key = 'blatz_interests_v1';
    let selected = [];
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(saved)) selected = saved.filter(item => typeof item === 'string');
    } catch (_) {}
    const panel = document.createElement('section');
    panel.className = 'local-tools';
    panel.innerHTML = '<h2>Centres d’intérêt</h2><p>Choisis des catégories pour recevoir des recommandations parmi les groupes déjà chargés.</p><div data-interests></div>';
    after.after(panel);
    const choices = panel.querySelector('[data-interests]');
    const home = document.getElementById('home-groups');
    const recommendations = document.createElement('section');
    recommendations.className = 'local-tools';
    recommendations.hidden = true;
    recommendations.innerHTML = '<h2>Pour toi</h2><div class="group-list"></div>';
    if (home) home.after(recommendations);
    function refresh() {
      const groups = typeof publicDirectoryGroups === 'function' ? publicDirectoryGroups() : [];
      const categories = [...new Set([...selected, ...groups.map(g => g.category).filter(Boolean)])].sort();
      choices.replaceChildren();
      if (!categories.length) choices.textContent = 'Les catégories apparaîtront après chargement du catalogue.';
      categories.forEach(category => {
        const label = document.createElement('label');
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.checked = selected.includes(category);
        check.addEventListener('change', () => {
          selected = check.checked ? [...new Set([...selected, category])] : selected.filter(item => item !== category);
          try { localStorage.setItem(key, JSON.stringify(selected)); } catch (_) {}
          refreshRecommendations(groups);
        });
        label.append(check, document.createTextNode(' ' + category));
        choices.append(label);
      });
      refreshRecommendations(groups);
    }
    function refreshRecommendations(groups) {
      const matches = groups.filter(group => selected.includes(group.category)).slice(0, 5);
      recommendations.hidden = !matches.length;
      if (matches.length && typeof groupCard === 'function') {
        recommendations.querySelector('.group-list').innerHTML = matches.map(groupCard).join('');
      }
    }
    refresh();
    if (home) new MutationObserver(refresh).observe(home, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
