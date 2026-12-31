/* Câmera Canon vintage em 3D, usada na abertura e no varal. Centro = centro da lente; frente = +z. */
const CAM={vidro:.56,frente:1.17,alca:1.66};
function estudio(R){ /* painéis de luz que o metal reflete */
 const T=THREE,s=new T.Scene;s.background=new T.Color(0x6b6561);
 const pn=(c,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(...c),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 pn([3.8,3.6,3.3],8,4,-3,7,5);pn([2.6,2.2,1.8],3,9,-8,1,4);pn([1.5,1,.8],3,7,8,0,3);pn([.12,.08,.08],14,3,0,-1.5,9);pn([1.6,1.5,1.4],10,2,0,4,9);pn([.5,.22,.18],12,5,0,-7,1);
 const g=new T.PMREMGenerator(R),t=g.fromScene(s,.03).texture;g.dispose();return t}
function criaCamera(cor){
 const T=THREE,G=new T.Group,M=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);G.add(o);return o};
 const lin=c=>new T.Color(c).convertSRGBToLinear();
 const tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
 const grao=tela(256,256,(g)=>{g.fillStyle='#808080';g.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const v=60+Math.random()*150|0;g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.arc(Math.random()*256,Math.random()*256,1.2+Math.random()*2.6,0,7);g.fill()}});grao.wrapS=grao.wrapT=T.RepeatWrapping;grao.repeat.set(1.6,1.6);
 const cromo=new T.MeshStandardMaterial({color:lin('#ddd7cb'),metalness:1,roughness:.3}),preto=new T.MeshPhysicalMaterial({color:lin('#17130f'),roughness:.42,clearcoat:.5,clearcoatRoughness:.3}),fosco=new T.MeshStandardMaterial({color:lin('#0d0a09'),roughness:.8}),
 couro=new T.MeshPhysicalMaterial({color:lin(cor),roughness:.62,clearcoat:.25,clearcoatRoughness:.5,envMapIntensity:.45,bumpMap:grao,bumpScale:.018}),tira=new T.MeshStandardMaterial({color:lin('#c9a27a'),roughness:.85});
 /* placa de cantos redondos, deitada, de y0 a y1 */
 const placa=(w,d,r,y0,y1,b,m)=>{const s=new T.Shape,x=w/2-b,z=d/2-b;s.moveTo(-x+r,-z);s.lineTo(x-r,-z);s.absarc(x-r,-z+r,r,-Math.PI/2,0);s.lineTo(x,z-r);s.absarc(x-r,z-r,r,0,Math.PI/2);s.lineTo(-x+r,z);s.absarc(-x+r,z-r,r,Math.PI/2,Math.PI);s.lineTo(-x,-z+r);s.absarc(-x+r,-z+r,r,Math.PI,Math.PI*1.5);
  const g=new T.ExtrudeGeometry(s,{depth:y1-y0-2*b,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:14});g.rotateX(-Math.PI/2);return M(g,m,0,y0+b,0)};
 const cil=(r1,r2,z0,z1,m,oco)=>{const g=new T.CylinderGeometry(r2,r1,z1-z0,72,1,!!oco);g.rotateX(Math.PI/2);return M(g,m,0,0,(z0+z1)/2)};
 const serra=(r,z0,z1,n,m)=>{const s=new T.Shape;for(let i=0;i<n*4;i++){const a=i/(n*4)*Math.PI*2,q=i%4<2?r:r-.022;i?s.lineTo(q*Math.cos(a),q*Math.sin(a)):s.moveTo(q,0)}return M(new T.ExtrudeGeometry(s,{depth:z1-z0,bevelEnabled:false}),m,0,0,z0)};
 const botao=(r,h,x,y,m)=>M(new T.CylinderGeometry(r*.96,r,h,48),m,x,y+h/2,0);
 /* corpo */
 placa(3.0,.62,.2,-.86,-.72,.025,cromo);placa(2.97,.60,.2,-.73,.40,.012,couro);placa(3.0,.62,.2,.39,.66,.035,cromo);
 {const s=new T.Shape;s.moveTo(-.74,.40);s.lineTo(.74,.40);s.lineTo(.72,.66);s.lineTo(.47,1.20);s.lineTo(-.47,1.20);s.lineTo(-.72,.66);const g=new T.ExtrudeGeometry(s,{depth:.62,bevelSize:.03,bevelThickness:.03,bevelSegments:4});M(g,cromo,0,0,-.27);
  M(new T.BoxGeometry(.56,.05,.36),preto,0,1.24,.02)}
 M(new T.PlaneGeometry(.88,.22),new T.MeshBasicMaterial({transparent:true,map:tela(512,128,(g,w,h)=>{g.fillStyle='#120d0a';g.font='700 116px Georgia,"Times New Roman",serif';g.textAlign='center';g.textBaseline='middle';g.setTransform(1.12,0,0,1,w/2,h/2);g.fillText('Canon',0,2)})}),0,1.045,.386);
 botao(.23,.10,-1.02,.66,cromo);botao(.17,.07,-1.02,.76,preto);botao(.075,.08,-1.02,.83,cromo);botao(.2,.12,1.04,.66,cromo);botao(.13,.06,1.04,.78,preto);botao(.09,.05,-.68,.66,cromo);
 /* empunhadura, trava e luz do temporizador */
 {const g=(w,h,d,r)=>{const s=new T.Shape,x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-Math.PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,Math.PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,Math.PI/2,Math.PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5);return new T.ExtrudeGeometry(s,{depth:d,bevelSize:.012,bevelThickness:.012,bevelSegments:3})};
  M(g(.26,.84,.07,.06),preto,-1.18,-.16,.30);M(g(.1,.3,.05,.05),cromo,1.0,.02,.30);const l=new T.Mesh(new T.SphereGeometry(.045,20,14),new T.MeshPhysicalMaterial({color:lin('#d3200f'),roughness:.2,clearcoat:1}));l.position.set(-.9,.53,.31);G.add(l)}
 /* objetiva */
 cil(.80,.80,.28,.38,cromo);cil(.70,.70,.38,.56,preto);serra(.755,.52,.66,36,preto);cil(.735,.735,.66,.72,cromo);serra(.775,.74,1.02,64,preto);cil(.74,.72,1.02,1.20,preto,1);
 {const g=new T.TorusGeometry(.705,.022,14,80);M(g,cromo,0,0,1.205)}
 const an=new T.RingGeometry(CAM.vidro-.01,.70,80,1);M(an,new T.MeshStandardMaterial({roughness:.6,map:tela(1024,1024,(g,w)=>{g.fillStyle='#0d0a09';g.fillRect(0,0,w,w);g.translate(w/2,w/2);g.fillStyle='#f3ead9';g.font='600 50px Jost,Futura,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const t='CANON LENS 50mm 1:1.4      36 POSES      ';[...t].forEach((c,i)=>{g.save();g.rotate(i/t.length*Math.PI*2-1.25);g.fillText(c,0,-w*.451);g.restore()})})}),0,0,1.185);
 {const g=new T.TorusGeometry(CAM.vidro,.014,12,80);M(g,preto,0,0,1.19)}
 const lente=M(new T.CircleGeometry(CAM.vidro,72),new T.MeshBasicMaterial({color:0x14090c}),0,0,CAM.frente);
 /* alça */
 for(const s of [-1,1]){const a=M(new T.TorusGeometry(.075,.018,10,28),cromo,s*1.555,.47,0);a.rotation.y=.5;const c=new T.QuadraticBezierCurve3(new T.Vector3(s*1.57,.54,0),new T.Vector3(s*1.1,1.28,.02),new T.Vector3(0,CAM.alca,0));M(new T.TubeGeometry(c,40,.03,10),tira)}
 M(new T.TorusGeometry(.07,.02,12,30),cromo,0,CAM.alca+.03,0);
 G.userData={lente};return G}
