/* CONTEÚDO EDITÁVEL: troque textos, imagens e links aqui.
   itens: caminhos em midia/. Um .mp4 toca como vídeo. */
const WHATS='https://wa.me/5547992138348';
const TRABALHOS=[
 {nome:'Dia de pista',tipo:'Vídeo e fotos de bastidores',cor:'#a9481b',capa:'oculos.webp',itens:['fundo.mp4','captacao.webp','oculos.webp','cabine.webp']},
 {nome:'Chef Maylon Garcia',tipo:'Site',cor:'#1f4d39',capa:'chef-4.webp',itens:['chef-site.webp'],link:'https://maylongarcia.netlify.app/',rotulo:'Abrir o site completo'},
 {nome:'Feed organizado',tipo:'Estruturação de Instagram',cor:'#9c2c55',capa:'feed.webp',itens:['feed.webp']},
 {nome:'Dr. Misael Willy',tipo:'Portfólio',cor:'#24426f',capa:'misael-1.webp',itens:['misael-1.webp','misael-2.webp','misael-3.webp','misael-4.webp','misael-5.webp','misael-6.webp']},
 {nome:'Mesa do chef',tipo:'Portfólio de Maylon Garcia',cor:'#b57f2a',capa:'chef-5.webp',itens:['chef-1.webp','chef-2.webp','chef-3.webp','chef-4.webp','chef-5.webp']}
];
const SERVICOS=[
 ['Captação de conteúdo','Fotos e vídeos de bastidores, eventos e produção de conteúdo.','Mayara, quero captação de conteúdo'],
 ['Estruturação de Instagram','Feed, identidade visual, destaques e planejamento organizados com estratégia.','Mayara, quero estruturar meu Instagram'],
 ['Sites','Sites institucionais e landing pages com identidade própria, pensados para o celular e para o computador.','Mayara, quero um orçamento de site'],
 ['Portfólios','Projetos, identidades e materiais digitais reunidos em uma vitrine feita para ser vista.','Mayara, quero um portfólio'],
 ['CRMs','Sistemas para organizar clientes, vendas e a rotina da equipe em um só lugar.','Mayara, quero uma apresentação do CRM']
];
document.getElementById('lista').innerHTML=SERVICOS.map(([n,d,m])=>`<li><a href="${WHATS}?text=${encodeURIComponent(m)}"><b>${n}</b><span>${d}</span><em>Pedir orçamento</em></a></li>`).join('');
