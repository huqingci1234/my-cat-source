const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>尤湖沿 · 资源站</title>
<style>
*{box-sizing:border-box}
body{margin:0;padding:26px 16px;min-height:100vh;background:linear-gradient(145deg,#101827,#19313d 58%,#17312f);color:#edf5f7;font-family:system-ui,-apple-system,"Microsoft YaHei",sans-serif}
main{max-width:680px;margin:6vh auto;padding:28px 24px;border:1px solid #45636c;border-radius:22px;background:rgba(12,24,34,.82);box-shadow:0 18px 55px #0006}
h1{font-size:25px;margin:0 0 8px}
p{color:#bfd0d4;line-height:1.8}
.tag{display:inline-block;margin:8px 0 18px;padding:6px 11px;border:1px solid #4b7c78;border-radius:99px;color:#a8e7d4;font-size:13px}
.group{margin-top:22px;padding:19px;border-radius:15px;background:#1d3540;border:1px solid #42636a}
.label{font-size:13px;color:#a9c5c8}
.number{font-size:27px;font-weight:800;letter-spacing:1px;margin:8px 0 5px;color:#fff}
.tip{font-size:13px;color:#b9cbd0}
.note{font-size:12px;color:#8da7ad;margin-top:22px}
</style></head>
<body><main>
<h1>尤湖沿 · 资源站</h1>
<div class="tag">资源更新 · 使用交流</div>
<p>欢迎使用尤湖沿资源站。资源问题、客户端使用交流，请加入下方QQ群。</p>
<section class="group">
<div class="label">QQ群</div>
<div class="number">571111598</div>
<div class="tip">打开 QQ，搜索群号 571111598 即可加入。</div>
</section>
<div class="note">本页面只展示一个交流群。各影视资源站名称保持原样，不会给每个站点名称添加“QQ群”。</div>
</main></body></html>`;

export default {
  meta: { key: 'youhuyan_contact', name: '尤湖沿公告', type: 7, searchable: 0 },
  api: async (app) => {
    app.post('/init', async () => ({}));
    app.get('/web', async (_request, reply) => {
      reply.type('text/html; charset=utf-8');
      return html;
    });
    app.get('/', async (_request, reply) => reply.redirect('/spider/youhuyan_contact/7/web'));
  }
};
