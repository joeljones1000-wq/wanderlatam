import re,glob,json,base64,os
S='/home/claude/wanderlatam/'; R=lambda f:open(S+f,encoding='utf8').read()
IMG=json.load(open('/home/claude/front/img.json')) if os.path.exists('/home/claude/front/img.json') else {}
W='https://www.wanderlatam.com'; H='https://headless-psyhyqysogg-wanderlatam-140b.wix-site-host.com'
names=sorted(os.path.basename(f)[:-5] for f in glob.glob(S+'*.html') if '404' not in f)
css=R('assets/style.css'); js={k:R('assets/'+k+'.js') for k in('app','tools','gems','book')}
js['app']=js['app'].replace('var page = (window.location.pathname.split("/").pop() || "index.html");','var page = window.WLPAGE || (window.location.pathname.split("/").pop() || "index.html");')
assert 'WLPAGE' in js['app']
for k in js: assert '</script' not in js[k],k
js['tools']=js['tools'].replace('"https://www.wanderlatam.com" + location.pathname','"https://www.wanderlatam.com" + location.pathname')
icon='data:image/svg+xml;base64,'+base64.b64encode(open(S+'assets/icon.svg','rb').read()).decode()
fix='''(function(){var N=%s;function f(a){var h=a.getAttribute("href");if(!h)return;var m=h.match(/^([a-z-]+)\\.html(.*)$/);if(m&&N.indexOf(m[1])>-1)a.setAttribute("href",(m[1]==="index"?"/":"/"+m[1])+m[2]);}
function all(){document.querySelectorAll('a[href*=".html"]').forEach(f);}all();new MutationObserver(all).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["href"]});})();'''%json.dumps(names)
pages={}
for n in names:
  t=re.sub(r'<script>if\(/wix-site-host.*?</script>\n','',R(n+'.html'))
  t=re.sub(r'<link rel="stylesheet" href="assets/style\.css[^>]*>','%%CSS%%',t)
  used=re.findall(r'<script src="assets/(\w+)\.js[^>]*></script>',t); t=re.sub(r'<script src="assets/\w+\.js[^>]*></script>\n?','',t)
  t=t.replace('href="assets/icon.svg"','href="'+icon+'"')
  for i in re.findall(r'assets/(kit-[\w-]+\.jpg)',t): t=t.replace('assets/'+i,IMG.get(i,H+'/assets/'+i))
  clean='/' if n=='index' else '/'+n
  t=t.replace(H+'/'+n+'.html',W+clean).replace(H+'/"',W+'/"')
  t=re.sub(r'href="([a-z-]+)\.html',lambda m:'href="'+('/' if m[1]=='index' else '/'+m[1]) if m[1] in names else m[0],t)
  assert H not in t or not IMG,(n,)
  assert 'assets/' not in t.replace('/assets/kit',''),(n,re.findall(r'.{30}assets/.{30}',t))
  pages[n]=[t,used]
b=json.dumps({'css':css,'js':js,'fix':fix,'pages':pages},ensure_ascii=False,separators=(',',':'))
open('/home/claude/front/site.txt','w',encoding='utf8').write(b); print(len(b.encode()),names,{n:pages[n][1] for n in names})
