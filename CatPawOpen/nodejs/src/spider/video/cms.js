import axios from 'axios';

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122.0.0.0 Safari/537.36';
const defaultCategories = ['国产剧','香港剧','韩国剧','欧美剧','台湾剧','日本剧','海外剧','泰国剧','短剧','动作片','喜剧片','爱情片','科幻片','恐怖片','剧情片','战争片','动漫片','大陆综艺','港台综艺','日韩综艺','欧美综艺','国产动漫','日韩动漫','欧美动漫','港台动漫','海外动漫','记录片'];

function getSources(app) {
  const cfg = app.config?.cms || {};
  const configured = Array.isArray(cfg.sites) ? cfg.sites : [];
  return configured.filter(s => s && s.url && s.enabled !== false).map((s, i) => ({
    key: String(s.key || 'cms' + (i + 1)),
    name: String(s.name || 'CMS资源站 ' + (i + 1)),
    url: String(s.url).replace(/\/+$/, ''),
    categories: Array.isArray(s.categories) ? s.categories : defaultCategories,
    headers: s.headers && typeof s.headers === 'object' ? s.headers : {}
  }));
}

function siteAndId(raw, sources) {
  const value = String(raw ?? '');
  const at = value.indexOf('@@');
  if (at < 0) return { source: sources[0], id: value };
  const key = value.slice(0, at);
  return { source: sources.find(s => s.key === key), id: value.slice(at + 2) };
}

function apiUrl(source, params = {}) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== '') q.set(k, String(v));
  return source.url + (source.url.includes('?') ? '&' : '?') + q.toString();
}

async function request(source, params = {}) {
  const response = await axios.get(apiUrl(source, params), {
    timeout: 15000,
    headers: { 'User-Agent': USER_AGENT, ...source.headers }
  });
  const data = response.data;
  if (!data || typeof data !== 'object') throw new Error('CMS API returned a non-JSON response');
  return data;
}

function normalize(item, source) {
  const id = String(item.vod_id ?? item.id ?? '');
  return {
    vod_id: source.key + '@@' + id,
    vod_name: String(item.vod_name ?? item.name ?? item.title ?? ''),
    vod_pic: String(item.vod_pic ?? item.pic ?? item.cover ?? ''),
    vod_remarks: String(item.vod_remarks ?? item.remarks ?? item.note ?? ''),
    type_name: String(item.type_name ?? ''),
    vod_year: String(item.vod_year ?? ''),
    vod_area: String(item.vod_area ?? ''),
    vod_actor: String(item.vod_actor ?? ''),
    vod_director: String(item.vod_director ?? ''),
    vod_content: String(item.vod_content ?? '')
  };
}

function rewritePlayUrls(raw, source) {
  return String(raw || '').split('$$$').map(line => line.split('#').map(entry => {
    const p = entry.split('$');
    if (p.length < 2) return entry;
    return p[0] + '$' + source.key + '@@' + p.slice(1).join('$');
  }).join('#')).join('$$$');
}

async function init() { return {}; }

async function home(request) {
  const sources = getSources(request.server);
  const classes = [];
  for (const source of sources) {
    try {
      const data = await requestData(source);
      const classesFromApi = Array.isArray(data.class) ? data.class : [];
      const filtered = source.categories.length
        ? classesFromApi.filter(c => source.categories.includes(String(c.type_name || '').trim()))
        : classesFromApi;
      for (const c of filtered) classes.push({
        type_id: source.key + '@@' + String(c.type_id),
        type_name: source.name + ' · ' + String(c.type_name || '')
      });
    } catch (e) {
      request.log.warn({ source: source.key, err: e.message }, 'CMS home request failed');
    }
  }
  return { class: classes, filters: {} };
}

async function requestData(source, params = {}) {
  const response = await axios.get(apiUrl(source, params), { timeout: 15000, headers: { 'User-Agent': USER_AGENT, ...source.headers } });
  if (!response.data || typeof response.data !== 'object') throw new Error('Invalid CMS response');
  return response.data;
}

async function category(request) {
  const sources = getSources(request.server);
  const { source, id } = siteAndId(request.body?.id, sources);
  if (!source) return { page: 1, pagecount: 1, total: 0, list: [] };
  const page = Math.max(1, Number(request.body?.page) || 1);
  const params = { ac: 'detail', pg: page, pagesize: 20 };
  if (id && id !== '__all__') params.t = id;
  const data = await requestData(source, params);
  const list = Array.isArray(data.list) ? data.list.map(v => normalize(v, source)) : [];
  return { page: Number(data.page) || page, pagecount: Number(data.pagecount) || 1, total: Number(data.total) || list.length, list };
}

async function detail(request) {
  const sources = getSources(request.server);
  const ids = Array.isArray(request.body?.id) ? request.body.id : [request.body?.id];
  const list = [];
  for (const rawId of ids) {
    const { source, id } = siteAndId(rawId, sources);
    if (!source || !id) continue;
    const data = await requestData(source, { ac: 'detail', ids: id });
    const raw = data.list?.[0];
    if (!raw) continue;
    const vod = normalize(raw, source);
    vod.vod_play_from = String(raw.vod_play_from || '');
    vod.vod_play_url = rewritePlayUrls(raw.vod_play_url, source);
    list.push(vod);
  }
  return { list };
}

async function search(request) {
  const sources = getSources(request.server);
  const wd = String(request.body?.wd || '').trim();
  const page = Math.max(1, Number(request.body?.page) || 1);
  if (!wd) return { page, pagecount: 1, list: [] };
  const results = await Promise.all(sources.map(async source => {
    try {
      const data = await requestData(source, { ac: 'detail', wd, pg: page });
      return Array.isArray(data.list) ? data.list.map(v => normalize(v, source)) : [];
    } catch (e) {
      request.log.warn({ source: source.key, err: e.message }, 'CMS search failed');
      return [];
    }
  }));
  return { page, pagecount: 1, list: results.flat() };
}

async function play(request) {
  const sources = getSources(request.server);
  const { source, id } = siteAndId(request.body?.id, sources);
  if (!source) return { parse: 0, url: String(request.body?.id || '') };
  return { parse: 0, url: id, header: { 'User-Agent': USER_AGENT, ...source.headers } };
}

export default {
  meta: { key: 'youhuyan_cms', name: '尤湖沿·多站CMS', type: 3, searchable: 1, indexs: 0 },
  api: async (app) => {
    app.post('/init', init);
    app.post('/home', home);
    app.post('/category', category);
    app.post('/detail', detail);
    app.post('/search', search);
    app.post('/play', play);
    app.get('/test', async (request) => {
      const sources = getSources(request.server);
      const result = [];
      for (const source of sources) {
        try {
          const data = await requestData(source);
          result.push({ key: source.key, name: source.name, ok: true, classes: data.class?.length || 0, videos: data.list?.length || 0 });
        } catch (e) {
          result.push({ key: source.key, name: source.name, ok: false, error: e.message });
        }
      }
      return { result };
    });
  }
};
