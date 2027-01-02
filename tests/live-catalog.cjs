// Lecture du catalogue avec les mêmes paramètres que le site public.
const fs = require('node:fs');
const path = require('node:path');
const { createClient } = require('@supabase/supabase-js');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const url = html.match(/const SUPABASE_URL = '([^']+)'/)[1];
const key = html.match(/const SUPABASE_ANON_KEY = '([^']+)'/)[1];
const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
async function main() {
  const queries = [
    ['groupes', () => client.from('groups').select('id,name,category,link,description,image,clicks')
      .order('clicks', { ascending: false, nullsFirst: false }).order('id', { ascending: false }).range(0, 19)],
    ['partenaires', () => client.from('partners').select('id,name,description,app_url,logo_url,content_type,gallery_urls')
      .eq('status', 'approved').order('created_at', { ascending: false }).order('id').range(0, 19)],
    ['annonces', () => client.from('publications').select('id,title,description,image_url,created_at')
      .eq('publication_type', 'announcement').eq('is_visible', true)
      .or('expires_at.is.null,expires_at.gt.' + new Date().toISOString())
      .order('created_at', { ascending: false }).order('id', { ascending: false }).range(0, 11)]
  ];
  for (const [name, query] of queries) {
    try {
      const { data, error } = await query().abortSignal(AbortSignal.timeout(20000));
      if (error) throw error;
      console.log(name + ' : ' + (data || []).length + ' ligne(s) reçue(s)');
    } catch (error) {
      console.error(name + ' : lecture impossible (' + (error.message || 'erreur réseau') + ')');
      process.exitCode = 1;
    }
  }
}
main();
