/* CONTEÚDO EDITÁVEL: troque textos, imagens e links aqui.
   linhas: cada linha mostra as peças lado a lado. Peça = [arquivo em midia/, largura, altura]. Um .mp4 toca como vídeo.
   {site, cel}: captura da página inteira, no computador e no celular, que rola dentro da moldura. */
const WHATS='https://wa.me/5547992138348';
const TRABALHOS=[
 {nome:'Dia de pista',tipo:'Vídeo e fotos de bastidores',linhas:[[['fundo.mp4',720,960],['captacao.webp',800,1199],['cabine.webp',900,1200]]]},
 {nome:'Chef Maylon Garcia',tipo:'Site e portfólio',link:'https://maylongarcia.netlify.app/',rotulo:'Abrir o site',linhas:[{site:['chef-desk.webp',2040,4025],cel:['chef-cel.webp',780,6582]},[['chef-1.webp',520,924],['chef-2.webp',520,924],['chef-3.webp',520,924],['chef-4.webp',520,924],['chef-5.webp',520,924]]]},
 {nome:'Dr. Misael Willy',tipo:'Portfólio',linhas:[[['misael-1.webp',360,640],['misael-2.webp',360,640],['misael-3.webp',360,640],['misael-4.webp',360,640],['misael-5.webp',360,640],['misael-6.webp',360,640]]]},
 {nome:'Feed organizado',tipo:'Estruturação de Instagram',lado:true,linhas:[[['feed.webp',800,1063]]]}
];
const SERVICOS=[
 ['Captação de conteúdo','Fotos e vídeos de bastidores, eventos e produção de conteúdo.','Mayara, quero captação de conteúdo'],
 ['Estruturação de Instagram','Feed, identidade visual, destaques e planejamento organizados com estratégia.','Mayara, quero estruturar meu Instagram'],
 ['Sites','Sites institucionais e landing pages com identidade própria, pensados para o celular e para o computador.','Mayara, quero um orçamento de site'],
 ['Portfólios','Projetos, identidades e materiais digitais reunidos em uma vitrine feita para ser vista.','Mayara, quero um portfólio'],
 ['CRMs','Sistemas para organizar clientes, vendas e a rotina da equipe em um só lugar.','Mayara, quero uma apresentação do CRM']
];
document.getElementById('lista').innerHTML=SERVICOS.map(([n,d,m])=>`<li><a href="${WHATS}?text=${encodeURIComponent(m)}"><b>${n}</b><span>${d}</span><em>Pedir orçamento</em></a></li>`).join('');
