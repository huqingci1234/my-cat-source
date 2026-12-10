import cms from './spider/video/cms.js';
import contact from './spider/video/contact.js';

const spiders = [cms];
const pages = [contact];
const prefix = '/spider';

export default async function router(app) {
  for (const spider of [...spiders, ...pages]) {
    app.register(spider.api, { prefix: prefix + '/' + spider.meta.key + '/' + spider.meta.type });
  }

  app.get('/check', async () => ({ run: !app.stop }));
  app.get('/config', async () => {
    const config = {
      video: { sites: [], danmuSearchUrl: '', homePageUrl: '/spider/youhuyan_contact/7/web', searchSuggestionUrl: '/search/suggestion' },
      read: { sites: [] }, comic: { sites: [] }, music: { sites: [] }, pan: { sites: [] }
    };
    for (const spider of spiders) {
      const meta = { ...spider.meta };
      meta.api = prefix + '/' + meta.key + '/' + meta.type;
      meta.key = 'nodejs_' + meta.key;
      if (meta.type < 10) config.video.sites.push(meta);
      else if (meta.type < 20) config.read.sites.push(meta);
      else if (meta.type < 30) config.comic.sites.push(meta);
      else if (meta.type < 40) config.music.sites.push(meta);
      else if (meta.type < 50) config.pan.sites.push(meta);
    }
    return config;
  });
  app.get('/search/suggestion', async (request) => {
    const wd = String(request.query?.wd || '').trim();
    if (!wd) return [];
    return [];
  });
}
