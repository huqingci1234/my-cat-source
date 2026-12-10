const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>尤湖沿 · 资源站</title>
<style>
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;background:#101827;color:#edf5f7;font-family:system-ui,-apple-system,"Microsoft YaHei",sans-serif}
body{padding:calc(68px + env(safe-area-inset-top)) 16px 28px;background:linear-gradient(145deg,#101827,#19313d 58%,#17312f);min-height:100vh}
header{position:fixed;z-index:10;top:0;left:0;right:0;padding:calc(10px + env(safe-area-inset-top)) 14px 10px;background:rgba(12,24,34,.96);border-bottom:1px solid #45636c;display:flex;align-items:center;gap:12px}
.back{border:1px solid #63818a;background:#203944;color:#fff;border-radius:10px;padding:10px 15px;font-size:15px;font-weight:700;min-width:76px}
.headtitle{font-size:15px;font-weight:700}
main{max-width:680px;margin:6vh auto;padding:28px 24px;border:1px solid #45636c;border-radius:22px;background:rgba(12,24,34,.82);box-shadow:0 18px 55px #0006}
h1{font-size:25px;margin:0 0 8px}
p{color:#bfd0d4;line-height:1.8}
.tag{display:inline-block;margin:8px 0 18px;padding:6px 11px;border:1px solid #4b7c78;border-radius:99px;color:#a8e7d4;font-size:13px}
.group{margin-top:22px;padding:19px;border-radius:15px;background:#1d3540;border:1px solid #42636a}
.label{font-size:13px;color:#a9c5c8}
.number{font-size:27px;font-weight:800;letter-spacing:1px;margin:8px 0 5px;color:#fff}
.tip{font-size:13px;color:#b9cbd0}
.copy{margin-top:15px;width:100%;padding:12px;border:0;border-radius:10px;background:#6bd3b2;color:#102b2b;font-size:15px;font-weight:800}
#notice{min-height:22px;margin-top:8px;font-size:12px;color:#a8e7d4}
.note{font-size:12px;color:#8da7ad;margin-top:22px}
</style></head>
<body>
<header><button class="back" type="button" onclick="goBack()">‹ 返回</button><div class="headtitle">尤湖沿 · 资源站</div></header>
<main>
<h1>尤湖沿 · 资源站</h1>
<div class="tag">资源更新 · 使用交流</div>
<p>资源问题、客户端使用交流，请加入下方QQ群。此处不会自动打开QQ，避免全屏跳转后无法返回。</p>
<section class="group">
<div class="label">QQ群</div>
<div class="number">571111598</div>
<div class="tip">复制群号后，打开QQ，在搜索框中粘贴群号即可加入。</div>
<button class="copy" type="button" onclick="copyGroup()">复制QQ群号</button>
<div id="notice" role="status" aria-live="polite"></div>
</section>
<div class="note">各影视资源站名称保持原样，不会给每个站点名称添加“QQ群”。</div>
</main>
<script>
function goBack(){
  if(history.length>1){history.back();return;}
  const n=document.getElementById('notice');
  n.textContent='请使用设备系统返回手势返回上一页。';
}
async function copyGroup(){
  const value='571111598';
  const n=document.getElementById('notice');
  try{
    if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(value);}
    else{
      const t=document.createElement('textarea');t.value=value;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();
      if(!document.execCommand('copy')) throw new Error('copy failed');
      t.remove();
    }
    n.textContent='QQ群号已复制：571111598';
  }catch(e){n.textContent='QQ群号：571111598，请长按数字手动复制。';}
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
