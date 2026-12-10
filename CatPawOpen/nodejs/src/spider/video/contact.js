const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>QQ群 · 尤湖沿</title>
<style>
*{box-sizing:border-box}
html,body{margin:0;width:100%;min-height:100%;font-family:system-ui,-apple-system,"Microsoft YaHei",sans-serif}
body{min-height:100vh;display:grid;place-items:center;padding:20px;background:rgba(5,12,20,.72);color:#edf5f7}
.panel{width:min(100%,420px);padding:24px 20px 20px;border:1px solid #54747b;border-radius:22px;background:linear-gradient(145deg,#172b38,#203e43);box-shadow:0 20px 70px #0008;position:relative;text-align:center}
.close{position:absolute;right:13px;top:13px;width:34px;height:34px;border:1px solid #63818a;border-radius:50%;background:#29434c;color:#fff;font-size:21px;line-height:1}
h1{font-size:21px;margin:6px 36px 8px}
.desc{font-size:13px;color:#bfd0d4;line-height:1.7;margin:0 0 20px}
.label{font-size:13px;color:#a9c5c8}
.number{font-size:30px;font-weight:800;letter-spacing:1px;margin:9px 0;color:#fff}
.tip{font-size:12px;color:#c0d0d2;line-height:1.6}
.copy{margin-top:17px;width:100%;padding:13px;border:0;border-radius:12px;background:#70d7b6;color:#102b2b;font-size:15px;font-weight:800}
#notice{min-height:20px;margin-top:10px;font-size:12px;color:#a8e7d4}
.foot{font-size:11px;color:#91a9ad;margin-top:14px}
</style></head>
<body>
<section class="panel" role="dialog" aria-modal="true" aria-labelledby="title">
<button class="close" type="button" aria-label="关闭" onclick="closePanel()">×</button>
<h1 id="title">尤湖沿 · QQ交流群</h1>
<p class="desc">资源更新与使用交流集中在这里，欢迎加入。</p>
<div class="label">QQ群</div>
<div class="number">571111598</div>
<div class="tip">复制群号后打开 QQ，在搜索框粘贴群号即可加入。</div>
<button class="copy" type="button" onclick="copyGroup()">复制QQ群号</button>
<div id="notice" role="status" aria-live="polite"></div>
<div class="foot">资源站名称保持原样，不会重复添加QQ群入口。</div>
</section>
<script>
function closePanel(){
  try{if(history.length>1){history.back();return;}}catch(e){}
  document.querySelector('.panel').innerHTML='<h1>已关闭</h1><p class="desc">可使用设备返回键回到 UZN。</p>';
}
async function copyGroup(){
  const value='571111598', n=document.getElementById('notice');
  try{
    if(navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
    else {
      const t=document.createElement('textarea');t.value=value;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();
      const ok=document.execCommand('copy');t.remove();if(!ok) throw new Error('copy failed');
    }
    n.textContent='已复制群号：571111598';
  }catch(e){n.textContent='群号：571111598（可长按数字复制）';}
}
</script>
</body></html>`;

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
