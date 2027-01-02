/* Public discovery views. Data is supplied by the existing catalog. */
function makePartnerCard(partner) {
  const link = document.createElement('a');
  link.className = 'discovery-partner';
  link.href = partner.app_url;
  link.target = '_blank';
  link.rel = 'noopener';
  if (partner.logo_url) {
    const image = document.createElement('img');
    image.src = partner.logo_url;
    image.alt = '';
    image.loading = 'lazy';
    link.append(image);
  } else {
    const initial = document.createElement('span');
    initial.className = 'partner-initial';
    initial.textContent = (partner.name || 'B').slice(0, 1).toUpperCase();
    link.append(initial);
  }
  const copy = document.createElement('span');
  const name = document.createElement('strong');
  name.textContent = partner.name;
  const description = document.createElement('small');
  description.textContent = partner.description || '';
  copy.append(name, description);
  link.append(copy);
  return link;
}

(function () {
  'use strict';
  function refreshCategories() {
    const groups = typeof publicDirectoryGroups === 'function' ? publicDirectoryGroups() : [];
    const categories = [...new Set(groups.map(group => group.category).filter(Boolean))].sort();
    const chips = document.getElementById('category-chips');
    chips.replaceChildren(...categories.map(category => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = category;
      button.addEventListener('click', () => {
        const all = document.querySelector('#categoryFilters [data-category="Tous"]');
        if (all) setCategory('Tous', all);
        document.getElementById('searchInput').value = category;
        showScreen('explore');
      });
      return button;
    }));
    document.getElementById('home-categories').hidden = !categories.length;
  }

  function announcementCard(item) {
    const article = document.createElement('article');
    article.className = 'announcement-card';
    if (item.image_url) {
      const image = document.createElement('img');
      image.src = item.image_url;
      image.alt = '';
      image.loading = 'lazy';
      article.append(image);
    }
    const body = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = item.title;
    body.append(title);
    if (item.description) {
      const text = document.createElement('p');
      text.textContent = item.description;
      body.append(text);
    }
    if (item.created_at) {
      const date = document.createElement('time');
      date.dateTime = item.created_at;
      date.textContent = new Date(item.created_at).toLocaleDateString(document.documentElement.lang || 'fr');
      body.append(date);
    }
    article.append(body);
    return article;
  }

  let offset = 0;
  let loading = false;
  const pageSize = 12;
  async function loadAnnouncements() {
    if (loading || !navigator.onLine) return;
    loading = true;
    const more = document.getElementById('more-announcements');
    more.disabled = true;
    try {
      const { data, error } = await _supabase.from('publications')
        .select('id,title,description,image_url,created_at')
        .eq('publication_type', 'announcement').eq('is_visible', true)
        .or('expires_at.is.null,expires_at.gt.' + new Date().toISOString())
        .order('created_at', { ascending: false }).order('id', { ascending: false })
        .range(offset, offset + pageSize - 1);
      if (error) throw error;
      const rows = data || [];
      if (!offset) {
        document.getElementById('announcement-preview').replaceChildren(...rows.slice(0, 3).map(announcementCard));
        document.getElementById('home-announcements').hidden = !rows.length;
      }
      document.getElementById('announcement-list').append(...rows.map(announcementCard));
      offset += rows.length;
      more.hidden = rows.length < pageSize;
    } catch (_) {
      more.hidden = false;
      more.textContent = 'Réessayer';
    } finally {
      loading = false;
      more.disabled = false;
    }
  }

  function start() {
    refreshCategories();
    const home = document.getElementById('home-groups');
    if (home) new MutationObserver(refreshCategories).observe(home, { childList: true });
    document.getElementById('more-announcements').addEventListener('click', loadAnnouncements);
    if (navigator.onLine) {
      loadPartners();
      loadAnnouncements();
    }
    window.addEventListener('online', () => {
      loadPartners();
      if (!offset) loadAnnouncements();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
