/* Portfólio: as peças reais, em tamanho grande. Tocar em uma abre a visualização. */
{
const $=i=>document.getElementById(i),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const video=a=>a.endsWith('.mp4');
const zap=t=>WHATS+'?text='+encodeURIComponent(`Mayara, quero um trabalho como "${t.nome}" (${t.tipo}).`);
const olha=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(calmo)return;e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.2});

/* site inteiro para rolar dentro da moldura; no fim, a rolagem segue para a página */
const janela=(t,ln)=>{const j=el('div','janela'),b=el('div','barra'),r=el('div','rola'),p=el('picture'),s=el('source'),m=el('img');
 b.append(el('span','',t.link.replace(/^https?:\/\/|\/$/g,'')),el('em','','role para ver'));r.tabIndex=0;r.setAttribute('role','region');r.setAttribute('aria-label',`Site de ${t.nome}: role para ver a página inteira`);
 Object.assign(s,{media:'(max-width:600px)',srcset:'midia/'+ln.cel[0],width:ln.cel[1],height:ln.cel[2]});Object.assign(m,{loading:'lazy',width:ln.site[1],height:ln.site[2],alt:`Página inteira do site de ${t.nome}`,src:'midia/'+ln.site[0]});
 p.append(s,m);r.append(p);j.append(b,r);r.addEventListener('scroll',()=>j.classList.toggle('rolou',r.scrollTop>30),{passive:true});return j};

TRABALHOS.forEach((t,i)=>{
 const a=el('article','obra'+(t.lado?' lado':'')),h=el('header'),d=el('div','acoes');
 h.append(el('h3','',t.nome),el('p','',t.tipo));
 const b=el('a','bt','Quero um assim');b.href=zap(t);d.append(b);
 if(t.link){const l=el('a','bt vaz',t.rotulo);l.href=t.link;d.append(l)}
 h.append(d);a.append(h);let k=0;
 t.linhas.forEach(ln=>{if(ln.site){a.append(janela(t,ln));return}
  const r=el('div','pecas'+(ln.length>1?'':' uma'));if(ln.length>1){r.tabIndex=0;r.setAttribute('aria-label','Peças de '+t.nome)}
  ln.forEach(([src,w,h])=>{const n=k++,p=el('button','peca');p.style.setProperty('--r',w/h);p.setAttribute('aria-label',`Ampliar: ${t.nome}, peça ${n+1}`);
   if(video(src)){const v=el('video');Object.assign(v,{muted:true,loop:true,playsInline:true,preload:'metadata',poster:'midia/fundo.jpg',src:'midia/'+src});p.append(v);olha.observe(v)}
   else{const m=el('img');Object.assign(m,{loading:'lazy',width:w,height:h,alt:'',src:'midia/'+src});p.append(m)}
   p.onclick=()=>abre(i,n);r.append(p)});a.append(r)});
 $('obras').append(a)});

/* ---------- visualização ampliada ---------- */
const dlg=$('olho'),slide=$('slide');let at=0,k=0,razao=.75;
const pecas=()=>TRABALHOS[at].linhas.filter(Array.isArray).flat();
const mede=()=>{const w=innerWidth,h=innerHeight,leg=$('legenda').offsetHeight+18,p=w<600,varias=pecas().length>1,alto=h-84-leg-(p&&varias?84:24),larg=p?w*.9:w-2*(w*.045+(varias?90:0));
 let sh=alto,sw=sh*razao;if(sw>larg){sw=larg;sh=sw/razao}
 Object.assign(slide.style,{width:sw+'px',height:sh+'px',left:(w-sw)/2+'px',top:84+(alto-sh)/2+'px'});for(const s of ['ant','prox'])$(s).style.top=(p?h-leg-70:84+alto/2-28)+'px'};
const mostra=()=>{const t=TRABALHOS[at],l=pecas(),[src,w,h]=l[k];razao=w/h;slide.replaceChildren();
 if(video(src)){const v=el('video');Object.assign(v,{muted:true,loop:true,playsInline:true,controls:true,src:'midia/'+src});slide.append(v);if(!calmo)v.play().catch(()=>{})}
 else{const m=el('img');m.alt=`${t.nome}, ${t.tipo}, peça ${k+1} de ${l.length}`;m.src='midia/'+src;slide.append(m)}
 $('ot').textContent=t.nome;$('op').textContent=t.tipo+(l.length>1?`, ${k+1} de ${l.length}`:'');$('oz').href=zap(t);$('ant').hidden=$('prox').hidden=l.length<2;mede()};
const abre=(i,n)=>{at=i;k=n;dlg.showModal();mostra()};
const anda=d=>{const n=pecas().length;k=(k+d+n)%n;mostra()};
$('ant').onclick=()=>anda(-1);$('prox').onclick=()=>anda(1);$('sai').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target==dlg)dlg.close()};
dlg.addEventListener('keydown',e=>{if(e.key=='ArrowRight')anda(1);if(e.key=='ArrowLeft')anda(-1)});
dlg.addEventListener('close',()=>slide.replaceChildren());
addEventListener('resize',()=>dlg.open&&mede());
}
