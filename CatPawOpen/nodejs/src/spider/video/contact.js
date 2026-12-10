const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>尤湖沿 · 资源站公告</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:28px 18px;background:linear-gradient(145deg,#101827,#172b3b 55%,#142a2a);color:#edf5f7;font-family:system-ui,-apple-system,"Microsoft YaHei",sans-serif}
main{max-width:680px;margin:6vh auto;padding:28px;border:1px solid #42616a;border-radius:22px;background:rgba(12,24,34,.78);box-shadow:0 18px 55px #0006}
h1{font-size:25px;margin:0 0 8px}p{color:#b9cbd0;line-height:1.75}.tag{display:inline-block;margin:8px 0 18px;padding:6px 11px;border:1px solid #4b7c78;border-radius:99px;color:#a8e7d4;font-size:13px}
.group{margin-top:22px;padding:18px;border-radius:15px;background:#1d3540;border:1px solid #42636a}
.label{font-size:13px;color:#a9c5c8}.number{font-size:26px;font-weight:750;letter-spacing:1px;margin:7px 0 12px}
a{display:inline-block;padding:10px 15px;border-radius:10px;background:#9be2c8;color:#102a2a;text-decoration:none;font-weight:700}
.note{font-size:12px;color:#8da7ad;margin-top:22px}
</style></head>
<body><main>
<h1>尤湖沿 · 资源站</h1>
<div class="tag">资源更新 · 使用交流</div>
<p>欢迎使用尤湖沿资源站。影视资源及客户端使用问题，可加入交流群沟通。</p>
<section class="group">
<div class="label">官方交流群</div>
<div class="number">QQ群：571111598</div>
<a href="https://qm.qq.com/cgi-bin/qm/qr?k=">打开 QQ</a>
</section>
<div class="note">提示：此处仅展示一个交流群信息，影视源名称保持各自原名，不会统一添加“QQ群”字样。</div>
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
