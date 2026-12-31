/* Abertura: o vídeo vira película antiga; a marca é aplicada só no céu, então quem foi filmado passa na frente dela; pela lente da câmera ele aparece com as cores de hoje. */
{
const topo=document.getElementById('topo'),cv=document.getElementById('pelicula'),vd=document.getElementById('fundo'),dica=document.getElementById('dica');
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const TOPO=(CAM.alca+.06)/CAM.vidro;
const FRAG=`precision highp float;
#define TOPO ${TOPO.toFixed(3)}
uniform sampler2D t,m0;uniform vec2 R,V,C;uniform float r,ang,q,luz,foco,base;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h1(float n){return fract(sin(n*91.17)*4375.85);}
vec2 uv(vec2 p){float s=max(R.x/V.x,R.y/V.y);vec2 d=V*s;vec2 o=vec2((R.x-d.x)*.5,-(d.y-R.y)*foco);return clamp((p-o)/d,.002,.998);}
vec3 T(vec2 p){return texture2D(t,uv(p)).rgb;}
float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
float ceu(vec3 c){return smoothstep(.03,.15,c.b-c.r)*smoothstep(.40,.58,L(c));}
float marca(vec2 p){return texture2D(m0,p/R).a*ceu(T(p));}
vec3 filme(vec2 p){
 vec2 j=vec2(h1(q)-.5,(h1(q+7.)-.5)*1.6)*R.y*.0022;p+=j;
 vec3 c=T(p);float l=L(c),e=R.y*.011;vec3 b=vec3(0.);
 for(int i=0;i<8;i++){float a=float(i)*.785+.3;vec2 o=vec2(cos(a),sin(a))*e*(i>3?2.2:1.);b+=smoothstep(.62,1.,T(p+o))*.125;}
 c=mix(vec3(l),c,.70);
 c=vec3(.13,.05,.065)+c*vec3(.97,.80,.60);
 c+=L(b)*vec3(.24,.085,.02);
 c=mix(c,vec3(.36,.045,.10),marca(p)*.94);
 vec2 g=floor(p/max(1.4,R.y/620.));float n=h(g+q*3.1)*.6+h(floor(g*.5)+q)*.4;c+=(n-.5)*.17*(1.15-l);
 vec2 u=p/R;
 for(int i=0;i<2;i++){float k=float(i),x=h1(floor(q/22.)+k*3.7)+(h1(q+k)-.5)*.0016;c+=smoothstep(.0011,0.,abs(u.x-x))*(.03+.10*h1(q+k*5.))*step(.35,h1(floor(q/22.)+k));}
 for(int i=0;i<5;i++){float k=float(i);vec2 d=(u-vec2(h1(q*1.3+k*11.),h1(q*2.1+k*17.)))*vec2(R.x/R.y,1.);float z=.0012+.003*h1(q+k*2.);c=mix(c,i>2?vec3(1.,.95,.85):vec3(.10,.03,.04),smoothstep(z,z*.4,length(d*vec2(1.,.6+h1(k))))*step(.45,h1(q+k*23.)));}
 float v=length((u-.5)*vec2(1.05,1.));c*=1.-smoothstep(.38,.95,v)*.75;
 c+=vec3(1.,.36,.08)*smoothstep(.30,0.,u.x+.10*sin(u.y*4.+q*.05))*(.16+.12*sin(q*.11));
 c*=.97+.05*h1(q+3.);
 c=mix(c,vec3(.17,.027,.063),smoothstep(.45,1.05,u.y)*.80);
 c=mix(c,vec3(.17,.027,.063),smoothstep(.16,0.,u.y)*.45);
 return c;}
float cx(vec2 p,vec2 b,float k){vec2 d=abs(p)-b+k;return length(max(d,0.))+min(max(d.x,d.y),0.)-k;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
 vec3 c=filme(p);
 float ca=cos(ang),sa=sin(ang);vec2 w=p-C;vec2 k=mat2(ca,sa,-sa,ca)*w;float d=length(k);
 float sb=cx(k-vec2(r*.35,r*.75),vec2(r*2.6,r*1.35),r*.5);c*=1.-.55*smoothstep(r*.7,-r*.3,sb);
 vec2 tp=C+mat2(ca,-sa,sa,ca)*vec2(0.,-r*TOPO);
 if(p.y<tp.y&&p.y>base){float z=1.-(p.y-base)/max(tp.y-base,1.);float e=abs(p.x-mix(tp.x,tp.x-ang*r*1.6,z*z)),f=max(1.6,r*.05);c=mix(c,vec3(.58,.39,.24)*(1.1-.5*e/f),smoothstep(f+1.,f-1.,e));}
 /* lente: hoje */
 if(d<r+1.){float u=d/r;float zoom=mix(.74,.92,u*u*u);vec2 o=C+w*zoom;vec2 ab=w*.020*u*u*u;
  vec3 a=vec3(T(o+ab).r,T(o).g,T(o-ab).b);float l=L(a);a=mix(vec3(l),a,1.32);a=(a-.5)*1.07+.52;
  a=mix(a,vec3(1.,.16,.50),marca(o));a*=1.-smoothstep(.72,1.,u)*.62;
  float br=smoothstep(.10,0.,abs(length(k-vec2(r*.10,r*.13))-r*.90))*smoothstep(.1,-.9,(k.x+k.y)/r);
  a+=vec3(1.,.97,.92)*br*.0+vec3(1.)*.26*smoothstep(r*.05,0.,abs(length(k-vec2(r*.09,r*.12))-r*.93))*smoothstep(-.35,-1.1,(k.x+k.y)/r);
  a+=vec3(1.,.95,.85)*.05*smoothstep(1.,-1.,(k.x+k.y)/r);
  c=mix(c,a,smoothstep(r+.8,r-.8,d));}
 gl_FragColor=vec4(c*luz,1.);}`;
let gl=null;try{gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'})}catch(e){}
const pronto=()=>{if(!gl)return false;const pg=gl.createProgram();for(const [tp,src] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FRAG]]){const s=gl.createShader(tp);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error('película:',gl.getShaderInfoLog(s));return false}gl.attachShader(pg,s)}
 gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))return false;gl.useProgram(pg);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pg,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const tex=[0,1].map(i=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return x});
 gl.uniform1i(gl.getUniformLocation(pg,'t'),0);gl.uniform1i(gl.getUniformLocation(pg,'m0'),1);gl.activeTexture(gl.TEXTURE0);
 const u={};for(const n of ['R','V','C','r','ang','q','luz','foco','base'])u[n]=gl.getUniformLocation(pg,n);return u};
const U=pronto();
let W=0,H=0,esc=1,raio=100,x=0,y=0,vx=0,vy=0,ax=0,ay=0,ang=0,va=0,mao=0,tem=false,visto=true,t0=0,luz=0,lento=0,mexeu=false,nasc=0,pe=0,nx=0,ny=0;
const nome=topo.querySelector('.nome');
/* a câmera pendura no letreiro e nunca encosta no nome, no texto ou no menu */
const MEIA=2.85,PE=1.72;
const cerca=(X,Y)=>{const m=raio*(mexeu?1.15:MEIA)+8,topoY=(mexeu?62:pe+raio*.12)+raio*TOPO,ch=raio*PE+(mexeu?16+raio*.3:70),beira=nx+raio*MEIA+24,teto=Math.max(topoY,ny-ch),chao=Math.max(topoY,H-ch);
 let gx=Math.max(m,Math.min(W-m,X)),gy=Y;
 if(beira>W-m)gy=Math.min(Y,teto);                        /* tela estreita: sempre acima do nome */
 else if(gx>=beira)gy=Math.min(Y,x>=beira-4?chao:teto);   /* à direita do nome: pode descer depois de passar */
 else{gy=Math.min(Y,teto);if(y>teto+4)gx=beira}           /* para a esquerda: primeiro sobe, depois anda */
 return[gx,Math.max(topoY,gy)]};
const tinta=document.createElement('canvas');
const letreiro=()=>{if(!U)return;const g=tinta.getContext('2d'),w=tinta.width=cv.width,h=tinta.height=cv.height,mg=Math.max(W*.045,16)*esc,fonte=n=>`500 ${n}px "Cormorant Garamond",Garamond,Georgia,serif`;
 g.fillStyle=g.strokeStyle='#fff';g.textBaseline='alphabetic';let y=(H/W>1.25?74:78)*esc;
 for(const p of H/W>1.25?['SOCIAL','MAY']:['SOCIALMAY']){g.font=fonte(100);const cap=g.measureText('I').actualBoundingBoxAscent,la=[...p].map(c=>c=='O'?cap*1.12:g.measureText(c).width*.965),s=(w-2*mg)/la.reduce((a,b)=>a+b);let x=mg;y+=cap*s;g.font=fonte(100*s);
  [...p].forEach((c,i)=>{if(c=='O'){const R=cap*s*.51,X=x+la[i]*s/2,Y=y-cap*s/2;g.lineWidth=R*.13;g.beginPath();g.arc(X,Y,R*.93,0,7);g.stroke();g.lineWidth=R*.07;for(let k=0;k<6;k++){const a=k*Math.PI/3+.25,b=a+Math.PI/3,v=.44,ux=Math.cos(b)-Math.cos(a),uy=Math.sin(b)-Math.sin(a),px=v*Math.cos(b),py=v*Math.sin(b),m=px*ux+py*uy,l=-m+Math.sqrt(m*m-v*v+.83);g.beginPath();g.moveTo(X+R*v*Math.cos(a),Y+R*v*Math.sin(a));g.lineTo(X+R*(px+ux*l),Y+R*(py+uy*l));g.stroke()}}else g.fillText(c,x,y);x+=la[i]*s});pe=y/esc;y+=cap*s*.2}
 gl.activeTexture(gl.TEXTURE1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tinta);gl.activeTexture(gl.TEXTURE0)};
const mede=()=>{W=topo.clientWidth;H=topo.clientHeight;esc=Math.min(devicePixelRatio||1,1.25,1700/W)*(lento>40?.65:1);cv.width=W*esc;cv.height=H*esc;const bn=nome.getBoundingClientRect(),bt=topo.getBoundingClientRect();ny=bn.top-bt.top;nx=Math.max(...[...nome.querySelectorAll('h1,p,.bt')].map(e=>e.getBoundingClientRect().right))-bt.left;if(gl)gl.viewport(0,0,cv.width,cv.height);letreiro();{const lado=W-nx-90,cabe=lado>300;raio=Math.max(24,Math.min((cabe?lado:W-40)/(2*MEIA+.1),((cabe?H:ny)-pe-82)/(TOPO+PE+.15),100))}if(!x){x=ax=W-raio*MEIA-(W>900?40:18);y=ay=H*(H/W>1.25?.52:.55)}};
const desenha=()=>{if(!tem)return;gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.V,vd.videoWidth,vd.videoHeight);gl.uniform2f(U.C,x*esc,y*esc);gl.uniform1f(U.r,raio*esc);gl.uniform1f(U.ang,ang);gl.uniform1f(U.q,calmo?4:Math.floor(performance.now()/1000*16)%997);gl.uniform1f(U.luz,luz);gl.uniform1f(U.base,y-raio*TOPO-pe>raio*.25?pe*esc+1:1e6);gl.uniform1f(U.foco,H/W>1.25?.5:.05);gl.drawArrays(gl.TRIANGLES,0,3);
 dica.style.transform=`translate(${Math.max(12,Math.min(W-dica.offsetWidth-12,x-dica.offsetWidth/2))}px,${y+raio*PE+20}px)`};
/* Canon em 3D por cima da película; o vidro é um furo que deixa ver a cena de hoje */
const tc=document.getElementById('canon');let R3=null,s3,c3,g3,lado3=0;
if(U&&window.THREE)try{const T=THREE;R3=new T.WebGLRenderer({canvas:tc,alpha:true,antialias:true});R3.outputEncoding=T.sRGBEncoding;s3=new T.Scene;s3.environment=estudio(R3);const l=new T.DirectionalLight(0xffe6c8,1);l.position.set(-4,7,8);s3.add(l);
 const m=criaCamera('#1a1411');m.position.z=-CAM.frente;g3=new T.Group;g3.add(m);s3.add(g3);m.userData.lente.material=new T.MeshBasicMaterial({color:0,opacity:0,transparent:true,blending:T.NoBlending});c3=new T.PerspectiveCamera(14,1,.1,60);c3.position.z=4.2/2/Math.tan(7*Math.PI/180);tc.classList.add('ok')}catch(e){R3=null;console.error('câmera:',e)}
const canon=()=>{if(!R3)return;const l=Math.round(raio/CAM.vidro*4.2);if(l!=lado3){lado3=l;R3.setPixelRatio(Math.min(devicePixelRatio||1,2));R3.setSize(l,l)}g3.rotation.set(Math.max(-.16,Math.min(.16,vy*.00025)),Math.max(-.2,Math.min(.2,vx*.0003)),ang);R3.render(s3,c3);tc.style.transform=`translate(${x-l/2}px,${y-l/2}px)`};
const passo=t=>{requestAnimationFrame(passo);if(!visto||document.hidden||!U)return;const dt=Math.min(.05,(t-t0)/1000||.016);t0=t;
 if(vd.readyState>1){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,vd);if(!tem){tem=true;topo.classList.add('gl')}}
 if(tem&&dt>.03&&lento<41&&t>4000){if(++lento==41)mede()}
 let[gx,gy]=cerca(ax,ay);if(!calmo&&!mexeu&&tem){nasc=nasc||t;const i=t-nasc;if(i>1800&&i<4300){[gx,gy]=cerca(W*(H/W>1.25?.5:.6),H*.42)}}if(!mao&&!calmo){gx+=Math.sin(t/2300)*W*.02;gy+=Math.sin(t/1700)*H*.012}
 vx+=((gx-x)*70-vx*13)*dt;vy+=((gy-y)*70-vy*13)*dt;x+=vx*dt;y+=vy*dt;
 const alvo=Math.max(-.15,Math.min(.15,vx*.0004))+(calmo?0:Math.sin(t/1900)*.03);va+=((alvo-ang)*60-va*6)*dt;ang+=va*dt;luz=Math.min(1,luz+dt*(calmo?9:1.1));desenha();if(tem)canon()};
const leva=e=>{mexeu=true;const b=topo.getBoundingClientRect();ax=e.clientX-b.left;ay=e.clientY-b.top};
topo.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'||mao){leva(e);if(Math.hypot(ax-x,ay-y)>60)dica.classList.add('off')}});
topo.addEventListener('pointerdown',e=>{if(e.target.closest('a'))return;mao=1;leva(e)});
for(const n of ['pointerup','pointercancel','pointerleave'])topo.addEventListener(n,()=>{mao=0});
const vigia=new IntersectionObserver(e=>{visto=e[0].isIntersecting;if(calmo)return;visto?vd.play().catch(()=>{}):vd.pause()});
const toca=()=>{if(!calmo)vd.play().catch(()=>{addEventListener('pointerdown',()=>vd.play(),{once:true})})};
/* em blob, o quadro pode ir para o WebGL mesmo dentro de moldura isolada */
fetch('midia/fundo.mp4').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{vd.src=URL.createObjectURL(b)}).catch(()=>{vd.src='midia/fundo.mp4'}).then(()=>{vd.currentTime=calmo?5:0;toca();vigia.observe(topo)});
mede();const tam=new ResizeObserver(()=>{if(!mexeu)x=0;mede();desenha()});tam.observe(topo);
document.fonts?.load('500 40px "Cormorant Garamond"').then(()=>document.fonts.ready).then(()=>{mede();[x,y]=cerca(ax,ay)});
requestAnimationFrame(passo);
}
