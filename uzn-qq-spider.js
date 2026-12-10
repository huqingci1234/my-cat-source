export default {
  meta: {
    key: 'youhuyan_qq',
    name: 'QQ群',
    type: 7,
    homeUrl: '/spider/youhuyan_qq/7/web'
  },
  api: async (app) => {
    app.get('/web', async (_request, reply) => {
      reply.header('Cache-Control', 'no-store');
      return reply.type('text/html; charset=utf-8').send(`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>QQ群</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:22px;background:#101827;color:#f5f7fb;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
main{width:min(100%,420px);padding:28px 22px;border:1px solid #34445c;border-radius:18px;background:#1a2638;text-align:center;box-shadow:0 18px 50px #0005}
h1{margin:0 0 18px;font-size:22px}p{margin:0 0 10px;color:#aab8ca;font-size:14px}
.number{margin:12px 0 22px;font-size:30px;font-weight:750;letter-spacing:1px}
button{border:0;border-radius:10px;padding:12px 22px;background:#4f8cff;color:white;font-size:15px;font-weight:650}
.note{margin-top:16px;font-size:12px;color:#8999ae}
</style>
</head>
<body><main><h1>QQ群</h1><p>尤湖沿资源站交流群</p><div class="number" id="qq">571111598</div><button id="copy" type="button">复制群号</button><div class="note" id="note">欢迎加入交流群</div></main>
<script>
document.getElementById('copy').addEventListener('click',async()=>{const v='571111598';try{await navigator.clipboard.writeText(v);document.getElementById('note').textContent='群号已复制'}catch(e){const t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();try{document.execCommand('copy');document.getElementById('note').textContent='群号已复制'}catch(_){document.getElementById('note').textContent='请手动复制群号'}t.remove()}});
</script></body></html>`);
    });
    app.post('/init', async () => ({}));
    app.post('/home', async () => ({ page: 1, pagecount: 1, list: [] }));
    app.post('/search', async () => ({ page: 1, pagecount: 1, list: [] }));
  }
};
