(function(){
var path=location.pathname.replace(/\/+$/,''),q=new URLSearchParams(location.search);
if(path!==''||q.has('wix')||window.top!==window)return;
if(__GATE__)return;
var p=q.get('p')||'index',H='https://headless-psyhyqysogg-wanderlatam-140b.wix-site-host.com/',hash=location.hash;
if(!/^[a-z-]+$/.test(p))p='index';
q.delete('p');q.delete('t0');
var s=q.toString();
document.write('<plaintext style="display:none">');
fetch('__BUNDLE__').then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(b){
if(!b.pages[p])p='index';
history.replaceState(null,'',(p==='index'?'/':'/'+p)+(s?'?'+s:'')+hash);
var g=b.pages[p],j='window.WLPAGE="'+p+'.html";\n'+b.fix+'\n'+g[1].map(function(k){return b.js[k];}).join('\n;\n');
var h=g[0].replace('%%CSS%%',function(){return '<style>'+b.css+'</style>';}).replace('</body>',function(){return '<script>'+j+'<\/script></body>';});
document.open();document.write(h);document.close();
}).catch(function(){location.replace(H+p+'.html?stay=1'+(s?'&'+s:'')+hash);});
})();
