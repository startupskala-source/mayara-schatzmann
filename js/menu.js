/* Menu de três traços: abre sobre o vídeo, sem fundo sólido */
{
const topo=document.getElementById('topo'),bt=document.getElementById('abre'),menu=document.getElementById('menu'),nome=topo.querySelector('.nome');
const poe=v=>{topo.classList.toggle('aberto',v);bt.setAttribute('aria-expanded',v);bt.setAttribute('aria-label',v?'Fechar menu':'Abrir menu');nome.inert=v;menu.inert=!v};
poe(false);
bt.onclick=()=>poe(bt.getAttribute('aria-expanded')!='true');
menu.addEventListener('click',e=>{if(e.target.closest('a'))poe(false)});
topo.addEventListener('keydown',e=>{if(e.key=='Escape'&&topo.classList.contains('aberto')){poe(false);bt.focus()}});
}
