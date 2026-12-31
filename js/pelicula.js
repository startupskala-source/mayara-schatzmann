/* Abertura: o vídeo vira película antiga; a marca é aplicada só no céu, então quem foi filmado passa na frente dela */
{
const topo=document.getElementById('topo'),cv=document.getElementById('pelicula'),vd=document.getElementById('fundo');
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FRAG=`precision highp float;
uniform sampler2D t,m0;uniform vec2 R,V;uniform float q,foco,lt;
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
 c=mix(c,vec3(.36,.045,.10),marca(p)*.94*lt);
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
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
 gl_FragColor=vec4(filme(p),1.);}`;
let gl=null;try{gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'})}catch(e){}
const pronto=()=>{if(!gl)return false;const pg=gl.createProgram();for(const [tp,src] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FRAG]]){const s=gl.createShader(tp);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error('película:',gl.getShaderInfoLog(s));return false}gl.attachShader(pg,s)}
 gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))return false;gl.useProgram(pg);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pg,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const tex=[0,1].map(i=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return x});
 gl.uniform1i(gl.getUniformLocation(pg,'t'),0);gl.uniform1i(gl.getUniformLocation(pg,'m0'),1);gl.activeTexture(gl.TEXTURE0);
 const u={};for(const n of ['R','V','q','foco','lt'])u[n]=gl.getUniformLocation(pg,n);return u};
const U=pronto();
let W=0,H=0,esc=1,tem=false,visto=true,antes=0,t0=0,lt=0,lento=0,letra=false,foto=null,viaBlob=false;
const tinta=document.createElement('canvas');
const letreiro=()=>{if(!U)return;const g=tinta.getContext('2d'),w=tinta.width=cv.width,h=tinta.height=cv.height,mg=Math.max(W*.045,16)*esc,fonte=n=>`500 ${n}px "Cormorant Garamond",Garamond,Georgia,serif`;
 g.fillStyle=g.strokeStyle='#fff';g.textBaseline='alphabetic';let y=(H/W>1.25?74:78)*esc;
 for(const p of H/W>1.25?['SOCIAL','MAY']:['SOCIALMAY']){g.font=fonte(100);const cap=g.measureText('I').actualBoundingBoxAscent,la=[...p].map(c=>c=='O'?cap*1.12:g.measureText(c).width*.965),s=(w-2*mg)/la.reduce((a,b)=>a+b);let x=mg;y+=cap*s;g.font=fonte(100*s);
  [...p].forEach((c,i)=>{if(c=='O'){const R=cap*s*.51,X=x+la[i]*s/2,Y=y-cap*s/2;g.lineWidth=R*.13;g.beginPath();g.arc(X,Y,R*.93,0,7);g.stroke();g.lineWidth=R*.07;for(let k=0;k<6;k++){const a=k*Math.PI/3+.25,b=a+Math.PI/3,v=.44,ux=Math.cos(b)-Math.cos(a),uy=Math.sin(b)-Math.sin(a),px=v*Math.cos(b),py=v*Math.sin(b),m=px*ux+py*uy,l=-m+Math.sqrt(m*m-v*v+.83);g.beginPath();g.moveTo(X+R*v*Math.cos(a),Y+R*v*Math.sin(a));g.lineTo(X+R*(px+ux*l),Y+R*(py+uy*l));g.stroke()}}else g.fillText(c,x,y);x+=la[i]*s});y+=cap*s*.2}
 gl.activeTexture(gl.TEXTURE1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tinta);gl.activeTexture(gl.TEXTURE0)};
const mede=()=>{W=topo.clientWidth;H=topo.clientHeight;esc=Math.min(devicePixelRatio||1,1.25,1700/W)*(lento>40?.65:1);cv.width=W*esc;cv.height=H*esc;if(gl)gl.viewport(0,0,cv.width,cv.height);letreiro();};
const desenha=()=>{if(!tem)return;gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.V,720,960);gl.uniform1f(U.q,calmo?4:Math.floor(performance.now()/1000*16)%997);gl.uniform1f(U.lt,lt);gl.uniform1f(U.foco,H/W>1.25?.5:.05);gl.drawArrays(gl.TRIANGLES,0,3)};
const poe=o=>{try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,o);if(!tem){tem=true;topo.classList.add('gl')}}
 catch(e){if(o!==vd||viaBlob)return;viaBlob=true;fetch('midia/fundo.mp4').then(r=>r.blob()).then(b=>{vd.src=URL.createObjectURL(b);toca()}).catch(()=>{})}}; /* moldura isolada só aceita o vídeo em blob */
/* cadência de cinema: 24 quadros por segundo bastam para a película */
const passo=t=>{requestAnimationFrame(passo);if(!visto||document.hidden||!U){antes=0;return}
 if(antes&&tem&&t>4000&&lento<41&&t-antes>30&&++lento==41)mede();antes=t;
 if(t-t0<38)return;const dt=Math.min(.05,(t-t0)/1000);t0=t;
 if(!calmo&&vd.readyState>1&&vd.currentTime>0)poe(vd);else if(!tem&&foto)poe(foto);
 {const a=topo.classList.contains('aberto')||!letra?0:1;lt+=(a-lt)*(calmo?1:.3)}desenha()};
const vigia=new IntersectionObserver(e=>{visto=e[0].isIntersecting;if(calmo)return;visto?vd.play().catch(()=>{}):vd.pause()});
const toca=()=>{if(!calmo)vd.play().catch(()=>{addEventListener('pointerdown',()=>vd.play(),{once:true})})};
/* a cena abre com o primeiro quadro, já pronto; o vídeo continua dele assim que tiver o bastante para tocar */
if(!U){topo.classList.add('semgl')}
else fetch('midia/quadro0.webp').then(r=>r.blob()).then(createImageBitmap).then(f=>{foto=f;if(!tem){poe(f);desenha()}}).catch(()=>{});
/* só depois da primeira cena o vídeo começa a baixar */
const comeca=()=>{if(calmo&&U||vd.src)return;vd.src='midia/fundo.mp4';toca();vigia.observe(topo)};
if(!U)comeca();else{setTimeout(comeca,1500);document.fonts.ready.then(()=>requestAnimationFrame(comeca))}
mede();const tam=new ResizeObserver(()=>{mede();desenha()});tam.observe(topo);
document.fonts?.load('500 40px "Cormorant Garamond"').then(()=>{letra=true;lt=lt||.4;letreiro();desenha()});
requestAnimationFrame(passo);
}
