/* Varal: câmeras 3D penduradas; clicar em uma leva o olho para dentro dela. */
{
const $=i=>document.getElementById(i),corda=$('corda'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,N=TRABALHOS.length;
const bts=TRABALHOS.map((t,i)=>{const b=document.createElement('button');b.className='mono';b.style.left=3+i*94/N+'%';b.style.setProperty('--c',t.cor);b.innerHTML='<b></b><span></span>';b.children[0].textContent=t.nome;b.children[1].textContent=t.tipo;b.setAttribute('aria-label',`Olhar pela lente: ${t.nome}, ${t.tipo}`);corda.append(b);return b});

/* ---------- dentro da câmera ---------- */
const dlg=$('olho'),slide=$('slide');let at=0,k=0,razao=.75,px=0,py=0;
const paredes=()=>{
 const w=innerWidth,h=innerHeight,leg=$('legenda').offsetHeight+18,baixo=leg+(w<600?88:28),alto=h-88-baixo,larg=w<600?w*.84:w-2*(w*.045+56+34);let sh=alto,sw=sh*razao;if(sw>larg){sw=larg;sh=sw/razao}
 const cx=w/2+px*14,cy=88+alto/2+py*6,l=cx-sw/2,t=cy-sh/2,r=l+sw,b=t+sh,c=TRABALHOS[at].cor;
 $('sombra').style.setProperty('--cy',cy+'px');for(const s of ['ant','prox'])$(s).style.top=(w<600?h-leg-72:88+alto/2-28)+'px';
 Object.assign(slide.style,{left:l+'px',top:t+'px',width:sw+'px',height:sh+'px',boxShadow:`0 0 0 5px #fff8e8,0 0 90px 10px ${c}`});
 const e=-Math.max(w,h)*.12,X=w-e,Y=h-e,lin=(id,x1,y1,x2,y2,f)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop stop-color="${c}" stop-opacity="${f}"/><stop offset=".45" stop-color="${c}" stop-opacity="${f*.34}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;
 $('paredes').innerHTML=`<defs>${lin('p1',0,t,0,Math.min(0,t-200),.95)}${lin('p2',0,b,0,Math.max(h,b+200),.55)}${lin('p3',l,0,Math.min(0,l-200),0,.8)}${lin('p4',r,0,Math.max(w,r+200),0,.7)}</defs><path fill="url(#p1)" d="M${l} ${t}L${e} ${e}H${X}L${r} ${t}z"/><path fill="url(#p2)" d="M${l} ${b}L${e} ${Y}H${X}L${r} ${b}z"/><path fill="url(#p3)" d="M${l} ${t}L${e} ${e}V${Y}L${l} ${b}z"/><path fill="url(#p4)" d="M${r} ${t}L${X} ${e}V${Y}L${r} ${b}z"/>`;
};
const mostra=()=>{const t=TRABALHOS[at],a=t.itens[k],n=t.itens.length;slide.replaceChildren();
 if(a.endsWith('.mp4')){const v=document.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,autoplay:!calmo,controls:calmo});v.onloadedmetadata=()=>{razao=v.videoWidth/v.videoHeight;paredes()};v.src=$('fundo').src;slide.append(v);v.play?.().catch(()=>{v.controls=true})}
 else{const i=new Image;i.alt=`${t.nome}, ${t.tipo}, imagem ${k+1} de ${n}`;i.onload=()=>{razao=i.naturalWidth/i.naturalHeight;paredes()};i.src='midia/'+a;slide.append(i)}
 $('ot').textContent=t.nome;const p=$('op');p.textContent=t.tipo+(n>1?`, ${k+1} de ${n}`:'');if(t.link){const l=document.createElement('a');l.href=t.link;l.textContent=t.rotulo;p.append('. ',l)}
 $('oz').href=WHATS+'?text='+encodeURIComponent(`Oi, Mayara! Vi "${t.nome}" no seu portfólio e quero um assim.`);$('ant').hidden=$('prox').hidden=n<2;paredes()};
const abre=i=>{at=i;k=0;px=py=0;dlg.showModal();mostra()};
const anda=d=>{const n=TRABALHOS[at].itens.length;k=(k+d+n)%n;mostra()};
$('ant').onclick=()=>anda(-1);$('prox').onclick=()=>anda(1);$('sai').onclick=()=>dlg.close();
dlg.addEventListener('keydown',e=>{if(e.key=='ArrowRight')anda(1);if(e.key=='ArrowLeft')anda(-1)});
dlg.addEventListener('pointermove',e=>{if(calmo||e.pointerType!='mouse')return;px=-(e.clientX/innerWidth-.5)*2;py=-(e.clientY/innerHeight-.5)*2;paredes()});
addEventListener('resize',()=>dlg.open&&paredes());
$('varal').addEventListener('keydown',e=>{if(e.target==$('varal')&&/Arrow(Left|Right)/.test(e.key)){e.preventDefault();$('varal').scrollBy({left:e.key=='ArrowRight'?220:-220,behavior:'smooth'})}});

/* ---------- cena 3D ---------- */
let R=null;if(window.THREE)try{R=new THREE.WebGLRenderer({canvas:$('cena'),alpha:true,antialias:true})}catch(e){}
if(!R){bts.forEach((b,i)=>{const m=new Image;m.src='midia/'+TRABALHOS[i].capa;m.alt='';b.prepend(m);b.onclick=()=>abre(i)});dlg.addEventListener('close',()=>slide.replaceChildren())}
else{
const T=THREE;R.outputEncoding=T.sRGBEncoding;
const cena=new T.Scene,cam=new T.PerspectiveCamera(26,1,.05,100),ALT=6,DIST=ALT/2/Math.tan(13*Math.PI/180),casa=new T.Vector3(0,0,DIST),mira=new T.Vector3;
cena.environment=estudio(R);
const sol=new T.DirectionalLight(0xfff0dc,.9);sol.position.set(-4,7,8);cena.add(sol);cena.add(new T.AmbientLight(0xffd8c8,.12));

const fio=new T.MeshStandardMaterial({color:0xf0d9b5,roughness:.9});
const halo=c=>{const q=document.createElement('canvas');q.width=q.height=128;const g=q.getContext('2d'),l=g.createRadialGradient(64,64,4,64,64,64),k=new T.Color(c),s=a=>`rgba(${k.r*255|0},${k.g*255|0},${k.b*255|0},${a})`;l.addColorStop(0,s(.55));l.addColorStop(.5,s(.16));l.addColorStop(1,s(0));g.fillStyle=l;g.fillRect(0,0,128,128);return new T.CanvasTexture(q)};
const capa=(src,fim)=>{const im=new Image;im.onload=()=>{const q=document.createElement('canvas');q.width=q.height=384;const g=q.getContext('2d'),s=Math.min(im.naturalWidth,im.naturalHeight)*.86,y=(im.naturalHeight-s)*(im.naturalHeight>im.naturalWidth?.22:.5);g.drawImage(im,(im.naturalWidth-s)/2,y,s,s,0,0,384,384);const l=g.createRadialGradient(192,192,110,192,192,195);l.addColorStop(0,'#0000');l.addColorStop(1,'#160307e8');g.fillStyle=l;g.fillRect(0,0,384,384);const t=new T.CanvasTexture(q);t.encoding=T.sRGBEncoding;t.anisotropy=8;fim(t)};im.src='midia/'+src};
const POSE=[[.34,.06],[-.28,.04],[.22,.08],[-.30,.05],[-.36,.06]],FIO=[.75,1.55,1.0,1.6,.7];
const lista=TRABALHOS.map((t,i)=>{
 const eixo=new T.Group,co=new T.Group,m=criaCamera(t.cor),le=m.userData.lente,L=FIO[i%5];co.add(m);co.rotation.set(POSE[i%5][1],POSE[i%5][0],0);
 const o=new T.Vector3(0,CAM.alca+.08,0).applyEuler(co.rotation);co.position.set(-o.x,-L-o.y,-o.z);
 capa(t.capa,x=>{le.material=new T.MeshBasicMaterial({map:x});suja=9});
 const v=new T.SphereGeometry(1.1,48,14,0,Math.PI*2,0,.53);v.rotateX(Math.PI/2);v.translate(0,0,CAM.frente-.93);m.add(new T.Mesh(v,new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.14,roughness:.03,clearcoat:1,envMapIntensity:1.4,depthWrite:false})));
 const f=new T.Mesh(new T.CylinderGeometry(.022,.022,L,8),fio);f.position.y=-L/2;eixo.add(f,co);
 const h=new T.Mesh(new T.PlaneGeometry(6,5),new T.MeshBasicMaterial({map:halo(t.cor),transparent:true,depthWrite:false}));h.position.set(.3,-L-1.7,-2.2);eixo.add(h);
 cena.add(eixo);return{eixo,co,le,a:0,v:0,t:0,w:0}});
let linha=null,suja=9,visto=false,voo=null,ultimo=0,LG=0;
const mede=()=>{const w=corda.clientWidth,h=corda.clientHeight;if(!w)return;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();LG=ALT*w/h;const col=LG*.94/N,es=Math.min(1,col/3.75);
 const y=x=>2.42+.4*(x/(LG/2))**2;lista.forEach((m,i)=>{const x=(i-(N-1)/2)*col;m.eixo.position.set(x,y(x),0);m.eixo.scale.setScalar(es)});
 if(linha){cena.remove(linha);linha.geometry.dispose()}const ps=[];for(let i=-12;i<=12;i++){const x=i/12*LG*.56;ps.push(new T.Vector3(x,y(x),0))}linha=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ps),90,.026,8),fio);cena.add(linha);suja=9};
const quadro=t=>{requestAnimationFrame(quadro);if((!visto&&!voo)||document.hidden||dlg.open)return;if(t-ultimo<(voo?0:31))return;const dt=Math.min(.05,(t-ultimo)/1000);ultimo=t;
 if(!calmo)lista.forEach((m,i)=>{const vento=Math.sin(t/1500+i*1.3)*.028;m.v+=((vento-m.a)*16-m.v*1.1)*dt;m.a+=m.v*dt;m.w+=((Math.sin(t/2100+i*2)*.07-m.t)*9-m.w*1.2)*dt;m.t+=m.w*dt;m.eixo.rotation.z=m.a;m.eixo.rotation.y=m.t});
 else if(!voo&&suja--<=0)return;
 if(voo){voo.p=Math.min(1,voo.p+dt/.75);const e=voo.p**3;cam.position.lerpVectors(casa,voo.pos,e);mira.lerpVectors(voo.m0,voo.alvo,Math.min(1,voo.p*1.3));cam.lookAt(mira);if(voo.p==1){const i=voo.i;voo=null;abre(i)}}
 R.render(cena,cam)};
const volta=()=>{cam.position.copy(casa);cam.lookAt(0,0,0);suja=9};
dlg.addEventListener('close',()=>{slide.replaceChildren();volta()});
bts.forEach((b,i)=>{b.onpointerenter=e=>{if(!calmo){const m=lista[i],x=e.offsetX/b.offsetWidth-.5;m.v+=x<0?.75:-.75;m.w+=x<0?1.1:-1.1}};
 b.onclick=()=>{if(calmo)return abre(i);if(voo)return;const m=lista[i];m.co.updateWorldMatrix(true,false);const alvo=m.le.getWorldPosition(new T.Vector3),dir=m.le.getWorldDirection(new T.Vector3);voo={i,p:0,m0:new T.Vector3,alvo,pos:alvo.clone().addScaledVector(dir,.75)}}});
const vigia=new IntersectionObserver(e=>{visto=e[0].isIntersecting;suja=9});vigia.observe(corda);
const tam=new ResizeObserver(mede);tam.observe(corda);mede();volta();requestAnimationFrame(quadro);
}
}
