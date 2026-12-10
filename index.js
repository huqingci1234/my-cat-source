/*
 * 尤湖沿猫源 - CatVodOpen / 猫爪 NodeJS Spider
 * 独立编写的多站点 CMS 聚合适配器。
 *
 * 配置方式：在 CatVodOpen 的 ext 中传入 sites 数组：
 * [{name:"站点名称", api:"https://域名/api.php/provide/vod/"}]
 * 可选字段：categories、headers、enabled
 *
 * 不内置或复制第三方猫源的混淆构建文件。
 */

const DEFAULT_TIMEOUT = 12000;
let config = {};
let sites = [];

function parseJSON(value) {
  if (typeof value !== "string") return value || {};
  try { return JSON.parse(value); } catch (_) { return {}; }
}

function text(value) {
  return value == null ? "" : String(value);
}

function cleanSite(site, index) {
  if (!site || !site.api) return null;
  const api = text(site.api).trim().replace(/\/+$/, "") + "/";
  if (!/^https?:\/\//i.test(api)) return null;
  return {
    id: text(site.id || "s" + index),
    name: text(site.name || "影视站 " + (index + 1)),
    api,
    enabled: site.enabled !== false,
    categories: Array.isArray(site.categories) ? site.categories : [],
    headers: site.headers && typeof site.headers === "object" ? site.headers : {}
  };
}

async function request(url, headers = {}) {
  if (typeof req !== "function") throw new Error("当前运行环境未提供 req 网络请求接口");
  const response = await req(url, {
    method: "GET",
    headers: Object.assign({ "User-Agent": "Mozilla/5.0 CatVodOpen" }, headers),
    timeout: DEFAULT_TIMEOUT
  });
  const body = response && (response.content ?? response.data ?? response.body);
  return typeof body === "string" ? body : JSON.stringify(body ?? {});
}

function apiUrl(site, params) {
  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => encodeURIComponent(key) + "=" + encodeURIComponent(String(value)))
    .join("&");
  return site.api + (site.api.includes("?") ? "&" : "?") + query;
}

function normalizeVod(vod, site) {
  const id = text(vod.vod_id ?? vod.id ?? vod.id ?? "");
  return {
    vod_id: site.id + "::" + id,
    vod_name: text(vod.vod_name ?? vod.name ?? vod.title),
    vod_pic: text(vod.vod_pic ?? vod.pic ?? vod.cover),
    vod_remarks: text(vod.vod_remarks ?? vod.remarks ?? vod.note),
    vod_year: text(vod.vod_year ?? vod.year),
    vod_area: text(vod.vod_area ?? vod.area),
    vod_actor: text(vod.vod_actor ?? vod.actor),
    vod_director: text(vod.vod_director ?? vod.director),
    vod_content: text(vod.vod_content ?? vod.content ?? vod.description),
    _site: site.id
  };
}

function splitId(value) {
  const raw = text(value);
  const pos = raw.indexOf("::");
  if (pos < 0) return { siteId: "", vodId: raw };
  return { siteId: raw.slice(0, pos), vodId: raw.slice(pos + 2) };
}

async function fetchSiteList(site, params) {
  try {
    const data = parseJSON(await request(apiUrl(site, params), site.headers));
    const list = data.list || data.data || data.result || [];
    return Array.isArray(list) ? list.map(item => normalizeVod(item, site)) : [];
  } catch (_) {
    return [];
  }
}

async function init(cfg = {}) {
  config = cfg && typeof cfg === "object" ? cfg : {};
  const ext = parseJSON(config.ext);
  const supplied = Array.isArray(ext) ? ext : (Array.isArray(ext.sites) ? ext.sites : []);
  sites = supplied.map(cleanSite).filter(Boolean).filter(site => site.enabled);
}

async function home() {
  const classes = [];
  for (const site of sites) {
    if (site.categories.length) {
      for (const item of site.categories) {
        const name = typeof item === "string" ? item : text(item.name || item.type_name);
        const id = typeof item === "string" ? item : text(item.id || item.type_id);
        if (name && id) classes.push({ type_id: site.id + "::" + id, type_name: site.name + " · " + name });
      }
    } else {
      classes.push({ type_id: site.id + "::__all__", type_name: site.name });
    }
  }
  return JSON.stringify({ class: classes, filters: [] });
}

async function homeVod() {
  const groups = await Promise.all(sites.map(async site => ({
    name: site.name,
    list: (await fetchSiteList(site, { ac: "detail", pg: 1, pagesize: 12 })).slice(0, 12)
  })));
  return JSON.stringify({ list: groups.flatMap(group => group.list) });
}

async function category(tid, pg = 1, filter, extend = {}) {
  const { siteId, vodId } = splitId(tid);
  const site = sites.find(item => item.id === siteId);
  if (!site) return JSON.stringify({ page: Number(pg) || 1, pagecount: 1, list: [] });
  const params = { ac: "detail", pg: Number(pg) || 1, pagesize: 20 };
  if (vodId && vodId !== "__all__") params.t = vodId;
  if (extend && extend.year) params.year = extend.year;
  if (extend && extend.area) params.area = extend.area;
  const list = await fetchSiteList(site, params);
  return JSON.stringify({ page: Number(pg) || 1, pagecount: 999, list });
}

async function detail(ids) {
  const requested = text(ids).split("$$$")[0];
  const { siteId, vodId } = splitId(requested);
  const site = sites.find(item => item.id === siteId);
  if (!site) return JSON.stringify({ list: [] });
  try {
    const data = parseJSON(await request(apiUrl(site, { ac: "detail", ids: vodId }), site.headers));
    const raw = (data.list || data.data || [])[0];
    if (!raw) return JSON.stringify({ list: [] });
    const vod = normalizeVod(raw, site);
    const flags = text(raw.vod_play_from || raw.play_from).split("$$$");
    const urls = text(raw.vod_play_url || raw.play_url).split("$$$");
    vod.vod_play_from = flags.join("$$$");
    vod.vod_play_url = urls.map(line => line.split("#").map(entry => {
      const pair = entry.split("$");
      return pair.length > 1 ? pair[0] + "$" + site.id + "::" + pair.slice(1).join("$") : entry;
    }).join("#")).join("$$$");
    return JSON.stringify({ list: [vod] });
  } catch (_) {
    return JSON.stringify({ list: [] });
  }
}

async function search(wd, quick = false, pg = 1) {
  const results = await Promise.all(sites.map(async site => {
    try {
      const data = parseJSON(await request(apiUrl(site, { ac: "detail", wd: text(wd), pg: Number(pg) || 1 }), site.headers));
      const list = data.list || data.data || [];
      return Array.isArray(list) ? list.map(item => normalizeVod(item, site)) : [];
    } catch (_) {
      return [];
    }
  }));
  return JSON.stringify({ list: results.flat() });
}

async function play(flag, id) {
  const { siteId, vodId } = splitId(id);
  const site = sites.find(item => item.id === siteId);
  if (!site) return JSON.stringify({ parse: 0, url: text(id) });
  return JSON.stringify({ parse: 0, url: vodId, header: site.headers });
}

function __jsEvalReturn() {
  return { init, home, homeVod, category, detail, search, play };
}

export { __jsEvalReturn };
