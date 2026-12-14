"use strict";
const el = id => document.getElementById(id);
const number = value => value.toLocaleString('pt-BR',{maximumFractionDigits:2});
const two = i => String(i).padStart(2,'0');
const tier = ['Muito Fácil','Fácil','Médio','Difícil','Muito Difícil'];
const bands = [[1,10],[11,25],[26,50],[51,60],[61,100]];
const span = i => bands[i].join('–');
const goal = [20,25,30,15,10];
const party = ['Solo iniciante','Solo preparado','5 preparados','10 ou mais','10 ou mais'];
const names = ['Bandido','Mago bandido','Riekling','Draugr','Esqueleto','Vampiro','Falmer','Chaurus','Bruxo','Dremora','Dwemer','Esfera Dwemer','Balista Dwemer','Centurião Dwemer','Atronach de fogo','Atronach de gelo','Atronach de tempestade','Espectro de gelo','Gigante','Urso','Troll','Lobo','Dente-de-sabre','Aranha congelante','Caranguejo-da-lama','Rato gigante'];
const leaders = {
  ...Object.fromEntries(catalogo.families.map(([key],i)=>[key,names[i]])),
  FALMER:'Falmer e Chaurus',FORSWORN:'Renegado',HAGRAVEN:'Bruxa-corvo',
  GHOST:'Fantasma',ATRONACH:'Atronach',SLAUGHTERFISH:'Peixe assassino'
};
const roles = {
  A:['Atacante',1,0,0,1], G:['Guarda',1.32,55,0,.78],
  R:['Atirador',.87,-15,0,1.08], C:['Conjurador',.83,-30,6,1.15]
};
const grades = [['Comum',1,0,0,1],['Elite',1.42,20,3,1.15],['Chefe',2.5,35,5,1.18]];
const attributes = ['Nível','Vida','Armadura','Res. mágica (%)','Dano/s'];
function options(id,entries){
  entries.forEach((label,i)=>el(id).add(new Option(label,i)));
}
function table(id,headers,rows){
  const cells = row => row.map((v,i)=>'<td data-name="'+headers[i]+'">'+(typeof v==='number'?number(v):v)+'</td>').join('');
  el(id).innerHTML='<div class="table" role="region" tabindex="0" aria-label="Tabela de '+headers[0]+'"><table><thead><tr>'+
    headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(row=>'<tr>'+cells(row)+'</tr>').join('')+'</tbody></table></div>';
}
function meter(label,value,max,unit=''){
  return '<div class="meter"><span>'+label+'</span><div class="bar"><i style="width:'+Math.min(100,100*value/max)+'%"></i></div><b>'+number(value)+unit+'</b></div>';
}
function rangeTrack(node){
  node.style.setProperty('--pos',100*(node.value-node.min)/(node.max-node.min)+'%');
}
for(const node of document.querySelectorAll('input[type="range"]')){
  rangeTrack(node);
  node.addEventListener('input',()=>rangeTrack(node));
}

// Navegação por capítulos e índice de acesso rápido.
const dialog=document.querySelector('dialog');
document.querySelectorAll('section').forEach((section,i)=>{
  const tag=document.createElement('div');
  tag.className='eyebrow';
  tag.innerHTML='<svg aria-hidden="true"><use href="#star"/></svg>'+two(i+1)+'<i></i>'+section.dataset.label;
  section.prepend(tag);
  const link=document.createElement('a');
  link.href='#'+section.id;
  link.innerHTML='<span>'+two(i+1)+'</span>'+section.dataset.label;
  link.onclick=()=>dialog.close();
  el('links').append(link);
});
el('menu').onclick=()=>dialog.showModal();
dialog.onclick=e=>{if(e.target===dialog && e.clientX<dialog.getBoundingClientRect().left)dialog.close()};
const nav=[...document.querySelectorAll('nav a')];
const header=document.querySelector('header');
function scrollUpdate(){
  const active=nav.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.45).pop()||nav[0];
  for(const a of nav){
    if(a===active)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
  header.classList.toggle('opaque',scrollY>32);
  el('progress').style.transform='scaleX('+(scrollY/(document.documentElement.scrollHeight-innerHeight))+')';
}
addEventListener('scroll',scrollUpdate,{passive:true});
addEventListener('resize',scrollUpdate);
scrollUpdate();
function comparePlayer(){
  const n=+el('player').value;
  el('pl').value=n;
  el('comparison').innerHTML=meter('Antes',n,50)+meter('Agora',5,50);
}
el('player').oninput=comparePlayer;
comparePlayer();

// As mesmas matrizes de gravura são usadas na galeria e na calculadora.
function portrait(id,i){
  el(id).innerHTML=gravura(i);
}
portrait('mask',26);
// Cada nó é uma família predominante no catálogo. O raio indica sua frequência.
const skies=[
 '10,64 28,32 62,55 90,25',
 '6,50 22,57 31,72 48,56 48,35 65,20 78,35 92,37 74,56 70,74',
 '6,46 25,21 44,30 54,50 71,32 90,26 94,55 79,68 61,76 40,61 21,77 25,48',
 '7,68 25,32 42,58 67,24 91,62',
 '8,22 23,60 50,79 79,57 94,19'
];
const constellations=[];
function starMap(i){
  const tally=new Map();
  for(const [,group,key] of catalogo.places){
    if(group===i&&key)tally.set(key,(tally.get(key)||0)+1);
  }
  const points=skies[i].split(' ').map((item,j)=>{
    const [x,y]=item.split(',').map(Number);
    return [x-50,y-50,Math.sin(4*j+i)*19];
  });
  const stars=[...tally].map(([key,n],j)=>{
    const title=leaders[key]+' · '+n+(n===1?' local':' locais');
    const r=1.3+Math.sqrt(n)*.46;
    return '<g><title>'+title+'</title><circle r="'+r+'"/><circle r="6" opacity="0"/>'+
      (n>=5?'<use href="#star" x="-6" y="-6" width="12" height="12"/>':'')+'</g>';
  });
  constellations.push({points,tally});
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><polyline/>'+stars.join('')+'</svg>';
}
options('category',tier);
options('roomTier',tier);
el('roomTier').value='2';
tier.forEach((name,i)=>{
  const n=catalogo.places.filter(p=>p[1]===i).length;
  const pc=n/catalogo.places.length*100;
  const button=document.createElement('button');
  button.innerHTML=starMap(i)+'<b>'+name+'</b><span>Níveis '+span(i)+'</span><small>'+party[i]+'</small>'+
    '<strong>'+n+' locais · '+number(Math.round(pc*10)/10)+'%</strong><div class="bar"><i style="width:'+pc*3+'%"></i><em style="left:'+goal[i]*3+'%"></em></div><small>Meta '+goal[i]+'%</small>';
  button.onclick=()=>{
    el('category').value=el('category').value===String(i)?'':i;
    el('search').value='';
    lookup();
    document.querySelector('.lookup').scrollIntoView({block:'start'});
  };
  el('tiers').append(button);
});
// A pequena órbita da câmera projeta as posições em 3D na janela de cada categoria.
constellations.forEach((group,i)=>{
  const svg=el('tiers').children[i].querySelector('svg');
  group.path=svg.querySelector('polyline');
  group.stars=svg.querySelectorAll('g');
});
function projectStars(time){
  constellations.forEach(({points,path,stars},i)=>{
    const a=.19*Math.sin(time*.52+i),b=.14*Math.cos(time*.44+i);
    const positions=points.map(([x,y,z],j)=>{
      const u=x*Math.cos(a)+z*Math.sin(a),v=z*Math.cos(a)-x*Math.sin(a);
      const depth=260/(260-v*Math.cos(b)-y*Math.sin(b));
      const pos=(50+depth*u).toFixed(2)+','+(50+depth*(y*Math.cos(b)-v*Math.sin(b))).toFixed(2);
      stars[j].setAttribute('transform','translate('+pos+') scale('+depth.toFixed(3)+')');
      return pos;
    });
    path.setAttribute('points',positions.join(' '));
  });
}
let animation,startTime=0,skyTime=0,shown=false;
function updateSky(){
  clearInterval(animation);
  if(shown&&!document.hidden&&!document.body.classList.contains('stop')){
    startTime=performance.now();
    animation=setInterval(()=>{
      const t=performance.now();
      skyTime+=(t-startTime)/1000;startTime=t;
      projectStars(skyTime);
    },40);
  }
}
projectStars(0);
new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;updateSky()}).observe(el('tiers'));
new MutationObserver(updateSky).observe(document.body,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',updateSky);
const normalize=text=>text.normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').trim().toLowerCase();
const bossByPlace=new Map();
let pageIndex=0;
function lookup(offset=0){
  pageIndex=offset;
  const cat=el('category').value,query=normalize(el('search').value);
  [...el('tiers').children].forEach((node,i)=>node.setAttribute('aria-pressed',String(i)===cat));
  const results=catalogo.places.map(([name,i,f,c])=>[name,i,(leaders[f]||'Indefinida')+(c?' · Centurião':'')])
    .filter(([name,i,leader])=>(!cat||i===Number(cat))&&normalize(name+' '+leader+' '+(bossByPlace.get(name)||'')).includes(query));
  el('total').textContent=results.length+' de 234';
  el('identified').hidden=cat==='';
  el('identified').textContent=cat===''?'':'Famílias na constelação · '+[...constellations[cat].tally.keys()].map(key=>leaders[key]).join(', ');
  const pages=Math.ceil(results.length/6);
  document.querySelector('.pages').hidden=pages<2;
  el('prev').disabled=!offset;
  el('next').disabled=offset+1>=pages;
  el('page').textContent=(offset+1)+' / '+pages;
  if(!pages){el('results').textContent='Nenhum resultado. Experimente outra família, local ou categoria.';return}
  table('results',['Masmorra','Predomínio','Categoria','Nível'],results.slice(6*offset,6*offset+6).map(([name,i,leader])=>[
    bossByPlace.has(name)?name+'<small>'+bossByPlace.get(name)+'</small>':name,leader,tier[i],span(i)
  ]));
}
el('category').onchange=el('search').oninput=()=>lookup();
el('prev').onclick=()=>lookup(pageIndex-1);
el('next').onclick=()=>lookup(pageIndex+1);
lookup();
table('limits',['Família predominante','Categorias permitidas'],[
 ['Bandido e mago bandido, esqueleto, riekling','Muito Fácil a Médio'],
 ['Draugr','Fácil a Muito Difícil'],['Vampiro','Difícil e Muito Difícil'],
 ['Dwemer, esfera e balista','Médio a Muito Difícil'],['Centurião Dwemer','Difícil e Muito Difícil'],
 ['Falmer e Chaurus · exclusivos de masmorras','Médio e Difícil'],
 ['Bruxo e Renegado','Muito Fácil a Difícil'],['Dremora','Difícil'],
 ['Atronach, gigante e bruxa-corvo','Médio e Difícil'],
 ['Fantasma e troll','Fácil a Difícil'],['Espectro de gelo e fogo-fátuo','Fácil e Médio'],
 ['Aranha, rato gigante, lobo, peixe assassino, caranguejo-da-lama, urso e dente-de-sabre','Muito Fácil a Médio'],
 ['Humanos de facção com hostilidade confirmada','Muito Fácil a Médio']
]);
// O gráfico representa o valor central, antes dos ajustes de família, papel e grau.
const point=([level,hp])=>[(level-1)*4+4,87-hp/76];
const trace=catalogo.knots.map(point).join(' ');
el('graph').innerHTML='<svg viewBox="0 0 404 96" role="img" aria-label="Vida base de 46 a 6.100"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#81adff" stop-opacity=".4"/><stop offset="1" stop-color="#81adff" stop-opacity="0"/></linearGradient></defs><path fill="url(#shade)" d="M'+trace+'V90H4Z"/><polyline points="'+trace+'" fill="none" stroke="#b3cdff" stroke-width="1.6"/><circle r="4" id="dot" fill="white"/></svg>';
options('family',names);
options('grade',grades.map(g=>g[0]));
el('family').value='3';
function calculate(){
  const level=+el('level').value;
  const family=catalogo.families[+el('family').value];
  const role=roles[el('role').value],grade=grades[+el('grade').value];
  const hi=Math.max(1,catalogo.knots.findIndex(p=>p[0]>=level));
  const a=catalogo.knots[hi-1],b=catalogo.knots[hi];
  const base=a.map((v,i)=>v+(b[i]-v)*(level-a[0])/(b[0]-a[0]));
  const hp=Math.round(base[1]*family[2]*role[1]*grade[1]);
  const delta=family[3]+role[2]+grade[2];
  const armor=Math.min(560,Math.max(0,base[2]+delta*(delta<0?Math.min(1,base[2]/80):1)));
  const magic=Math.min(75,Math.max(0,base[3]+family[4]+role[3]+grade[3]));
  const dps=base[4]*family[5]*role[4]*grade[4];
  el('lvl').value=level;
  const [x,y]=point(base);
  el('dot').setAttribute('cx',x);
  el('dot').setAttribute('cy',y);
  el('mark').textContent=number(base[1])+' no nível '+level;
  el('stats').innerHTML=[hp,armor,magic,dps].map((v,i)=>'<div><b>'+number(v)+(i===2?'%':'')+'</b>'+attributes[i+1].replace(' (%)','')+'</div>').join('');
  const physical=100-Math.min(90,Math.min(armor,500)*.16+Math.max(0,armor-500)*.02);
  el('hits').innerHTML=[physical,100-magic,...family.slice(6).map(res=>(100-magic)*(1-res/100))]
    .map((v,i)=>meter(['Físico','Magia neutra','Fogo','Gelo','Raio'][i],v,150)).join('');
}
function selectProfile(){
  const i=+el('family').value;
  const current=el('role').value;
  el('role').replaceChildren();
  for(const k of catalogo.families[i][1])el('role').add(new Option(roles[k][0],k,false,k===current));
  portrait('figure',i);
  calculate();
}
el('family').onchange=selectProfile;
el('grade').onchange=el('role').onchange=el('level').oninput=calculate;
selectProfile();
table('curve',attributes,catalogo.knots);
const mods=['Vida ×','Armadura +','Res. mágica +','Dano ×'];
table('factors',['Papel ou grau',...mods],[...Object.values(roles),...grades]);

// A formação ilustra os postos ideais por frente. Letras minúsculas indicam elites.
const teams=['AA','AAG','CaAG','cAaG','cRaaG'];
function roleName(c){
  return roles[c.toUpperCase()][0]+(c===c.toLowerCase()?' de elite':'');
}
table('rooms',['Categoria','Frentes','Por frente'],teams.map((team,i)=>[tier[i],i>2?'Até 2':'1',[...team].map(roleName).join(' · ')]));
function simulate(){
  const i=+el('roomTier').value,[lo,hi]=bands[i];
  el('capacity').disabled=i<3;
  const fronts=i>2?+el('capacity').value:1;
  el('formation').innerHTML=Array.from({length:fronts},(_,index)=>
    '<div class="front"><small>Frente '+(index+1)+'</small><div>'+[...teams[i]].map(c=>{
      const level=Math.floor(lo+Math.random()*(hi-lo+1));
      const label=roleName(c)+' · nível '+level;
      return '<span title="'+label+'" aria-label="'+label+'"><b class="'+(c===c.toLowerCase()?'elite':'')+'">'+c.toUpperCase()+'</b>'+level+'</span>';
    }).join('')+'</div></div>').join('')+'<small>Chefe genérico · nível '+hi+' · sala do baú</small>';
}
el('rollRoom').onclick=el('roomTier').onchange=el('capacity').onchange=simulate;
simulate();

const signed=n=>(n>0?'+':'')+n+'%';
table('matrix',['Família','Fogo','Gelo','Raio',...mods],catalogo.families.map((f,i)=>[names[i],...f.slice(6).map(signed),...f.slice(2,6)]));
let index=3;
function showFamily(offset){
  index=(index+offset+names.length)%names.length;
  el('species').textContent=names[index];
  el('position').textContent='Perfil '+two(index+1)+' / '+names.length;
  portrait('glyph',index);
  el('elements').innerHTML=catalogo.families[index].slice(6).map((v,i)=>
    '<span>'+['Fogo','Gelo','Raio'][i]+' <b>'+signed(v)+'</b></span>').join('');
}
showFamily(0);
el('back').onclick=()=>showFamily(-1);
el('forward').onclick=()=>showFamily(1);
el('compare').onclick=()=>{el('family').value=index;selectProfile()};
table('durations',['Grupo preparado','Tempo estimado','Intervalo'],[
 ['5 pessoas','18,8 min','16,4–25,1 min'],['10 pessoas','9,4 min','8,2–12,5 min'],['15 pessoas','6,3 min','5,5–8,4 min']
]);
table('gold',['Categoria','Ouro','Itens do chefe genérico'],tier.map((t,i)=>[t,'× '+number([1,1.5,2,3,4][i]),(2+i)+' a '+(3+i)]));

const processSteps=[
 ['Cliente','O jogador escolhe atacar. O cliente comunica a intenção e identifica o alvo.'],
 ['Gamemode','O módulo de regras confere o encontro e o estado do inimigo. Ele também organiza as posições, as aparições e as gerações.'],
 ['Addon nativo','O componente compilado do servidor confere o equipamento e os bônus permitidos, aplica atributos e calcula o dano após as defesas.'],
 ['GameplayCore','O núcleo dos sistemas verifica o resultado. Em caso de morte, trata progressão, experiência e recompensas dos participantes elegíveis.'],
 ['Banco de dados','O armazenamento persistente mantém a geração e os registros de saque para recuperar o estado após reinícios.'],
 ['Resposta','O cliente exibe o resultado autorizado pelo servidor e atualiza o que cada participante vê.']
];
function sequence(id,description,steps,start){
  const nodes=steps.map(([label],i)=>{
    const button=document.createElement('button');
    button.innerHTML='<span>'+two(i+1)+'</span>'+label;
    button.onclick=()=>choose(i);
    return button;
  });
  let active=start;
  function choose(i){
    active=i;
    nodes.forEach((n,k)=>n.setAttribute('aria-pressed',k===i));
    el(description).textContent=steps[i][1];
  }
  el(id).replaceChildren(...nodes);
  choose(start);
  return ()=>choose((active+1)%steps.length);
}
el('advance').onclick=sequence('pipeline','explanation',processSteps,0);
el('mode').onchange=()=>{
  const hours=el('mode').value;
  sequence('timeline','moment',hours==='1'?[
    ['Aparição','O servidor ativa um posto exterior na faixa de distância permitida.'],
    ['Morte','A derrota da criatura inicia a espera de uma hora.'],
    ['1 hora','O prazo mínimo termina. Se ninguém estiver na faixa de ativação, o posto aguarda.'],
    ['Retorno','Com o ponto livre e um jogador a uma distância válida, o servidor faz outro sorteio.']
  ]:[
    ['Entrada','O grupo encontra os mesmos inimigos, níveis e perfis durante a geração.'],
    ['Saída',hours==='12'?'Após a conclusão, o último visitante sai. Começa a contagem de doze horas.':'O grupo sai sem concluir a masmorra. Começa a contagem de três horas.'],
    [hours+' horas','Ao completar o prazo com a masmorra vazia, a área fica pronta para uma nova geração.'],
    ['Renovação','Na próxima ativação, o servidor escolhe novos perfis para a mesma categoria.']
  ],1);
};
el('mode').onchange();

const tests=[
 ['Classificação','Em 20 gerações das 234 masmorras, todos os locais da faixa máxima tiveram chefes. Nenhuma das 146.660 tentativas selecionou uma criatura proibida.'],
 ['Progressão','A comparação percorreu 18.600 combinações de nível e perfil e confirmou o teto 50 da fauna. Animais neutros reagiram à agressão e os de fuga causaram zero dano.'],
 ['Mundo aberto','Os 1.455 pontos foram conferidos com as zonas protegidas. Em um milhão de sorteios, cada raro ficou próximo de 0,25% e os trolls atingiram 2,012%.'],
 ['Invocações','Em duas vistas simuladas, o dono e o observador acompanharam oito tipos de invocação até a expiração ou morte do dono. Os testes também preservaram reanimações e magias de inimigos.'],
 ['Autoridade','Mensagens indevidas do cliente não alteraram os atributos verificados. O servidor rejeitou consultas inválidas e impediu recompensas sem vítima válida.'],
 ['Persistência','Duas ativações ao mesmo tempo e uma reinstalação conservaram os 24 personagens do cenário e as referências de geração do saque e da experiência.'],
 ['Carga','Em simulações com 10, 30 e 60 participantes, o pico exterior chegou a 211 personagens, com até 16 criações por ciclo.'],
 ['Integração','Classes e Inimigos iniciaram juntos com 20 módulos ativos e nenhuma falha de inicialização. A interface passou nas três resoluções avaliadas.'],
 ['Guardas','Em Whiterun, Solitude, Windhelm, Riften e Markarth, o modelo avaliou 499 personagens. Os alvos indevidos que podiam ser atingidos caíram de 345 para zero na simulação.'],
 ['Distâncias','Em 55 trajetos simulados, as 110 criações exteriores ocorreram entre 4.096 e 6.143 unidades. Em Northwatch, os 23 postos respeitaram o mínimo interno de 2.048.'],
 ['Saque','Após interrupções, reinícios e repetições do pedido, a simulação de inventário com banco real conservou dez itens no destino. A transferência de ouro também foi conferida com armazenamento nativo.'],
 ['Dano','Variar os bônus informados pelo cliente manteve os mesmos danos físico e mágico nos cenários de controle contra jogador e personagem comum.']
];
el('trials').innerHTML=tests.map(([name,desc],i)=>'<details><summary><span>T'+(i+1)+'</span>'+name+'</summary><p>'+desc+'</p></details>').join('');
const glossary=[
 ['Afinidade','Fraqueza ou resistência a um elemento.'],['Cliente','Jogo instalado no computador do participante.'],
 ['Dano/s','Dano médio por segundo, também chamado de DPS.'],['Dungeon','Masmorra ou local de exploração com uma categoria fixa.'],
 ['Enable Parent','Objeto que controla a ativação de outros elementos do cenário.'],['Família','Grupo de inimigos de características semelhantes.'],
 ['Geração','Ciclo durante o qual as escolhas de uma área são mantidas.'],['Grau','Camada de poder do inimigo. Pode ser comum, elite ou chefe.'],
 ['Host','Participante que ajuda a sincronizar uma criatura entre as telas.'],['Idempotência','Propriedade de repetir o mesmo pedido sem mudar o resultado já registrado.'],
 ['Invocação','Criatura ou cópia chamada por magia, poder ou habilidade de classe.'],['NPC','Personagem controlado pelo jogo.'],
 ['Papel','Função de combate permitida pelo equipamento ou pelas habilidades.'],['Perfil','Conjunto de atributos e escolhas que define um inimigo.'],
 ['Servidor','Sistema compartilhado que valida ações e decide seus resultados.'],['Spawn','Aparição de uma criatura em um ponto do mundo.'],
 ['Unleveled','Mundo em que o nível do inimigo independe do nível de quem chega.'],['XP','Pontos de experiência recebidos pela progressão.']
];
el('terms').innerHTML=glossary.map(([word,meaning])=>'<div><dt>'+word+'</dt><dd>'+meaning+'</dd></div>').join('');
