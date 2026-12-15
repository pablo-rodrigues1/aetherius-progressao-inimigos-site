'use strict';
(() => {
  const priests=[
    ['Hevnoraak','o Senhor da Crueldade','Valthume'],
    ['Krosis','o Arauto da Tristeza','Shearpoint'],
    ['Morokei','o Guardião do Cajado de Magnus','Labyrinthian'],
    ['Nahkriin','a Vingança de Alduin','Skuldafn'],
    ['Otar','o Louco de Ragnvald','Ragnvald'],
    ['Rahgot','a Fúria de Forelhost','Forelhost'],
    ['Vokun','o Senhor das Sombras','High Gate Ruins'],
    ['Volsung','o Senhor dos Ventos','Volskygge'],
    ['Miraak','o Primeiro Dragonborn','Templo de Miraak · sala final'],
    ['Vahlok','o Carcereiro','Vahlok’s Tomb'],
    ['Ahzidal','o Imperador do Fogo','Kolbjorn Barrow'],
    ['Dukaan','o Senhor do Gelo','White Ridge Barrow'],
    ['Zahkriisos','o Senhor das Tempestades','Bloodskal Barrow · Raven Rock Mine']
  ];
  const chronicles={
    Hevnoraak:'Em Valthume, os condenados rogavam aos deuses que Hevnoraak os esquecesse. O sacerdote guardava o nome de cada um em vasos de sangue. Ainda hoje, quando o barro estala no escuro, há quem ouça um nome e, logo depois, uma súplica.',
    Krosis:'Os que sobem a encosta levam consigo o costume de cantar. Perto do túmulo de Krosis, outra voz se junta ao coro, doce e familiar. É a voz de quem mais lhes faz falta.',
    Morokei:'Ao descerem à cripta, os magos acenderam luzes na palma das mãos. Uma a uma, viram-nas fugir por entre os dedos e seguir adiante, como vaga-lumes. Ao fim da galeria, todas ardiam na ponta do cajado de Morokei.',
    Nahkriin:'Diz a crônica que Alduin confiou a Nahkriin a guarda do limiar por onde passam os mortos. Ali o sacerdote aprendeu a distinguir, entre o rumor das almas, o bater de um coração vivo. A esse som ele ergue o cajado em nome de seu senhor.',
    Otar:'Outrora, até os inimigos de Otar lhe pediam conselho. Veio o dia em que o rei suspendeu o julgamento para ouvir o parecer das pedras. Desde então, em Ragnvald, as paredes deliberam e Otar pronuncia a sentença.',
    Rahgot:'Quando o cerco se fechou sobre Forelhost, Rahgot mandou servir a última ceia. Ao romper da aurora, os sitiantes acharam as taças vazias e os fiéis mortos em seus lugares. Do fundo da fortaleza ainda vinha a ordem de resistir.',
    Vokun:'Um escriba jurou ter saído ileso das ruínas de Vokun. Ao pôr do sol, viu as sombras dos companheiros se alongarem pela estrada e deu pela falta da sua. Desde então ela guarda a porta do sacerdote.',
    Volsung:'Na escadaria de Volskygge, os antigos atavam fitas às lanças para saber de onde viria o vento. Diante de Volsung, todas apontavam para a boca do sacerdote. Ele tomava fôlego.',
    Miraak:'Quando os dragões ainda davam ordens ao mundo, Miraak ergueu a voz e o céu ouviu uma ordem de volta. As montanhas guardam as cicatrizes daquela resposta. Nas profundezas de um mar de tinta, o Primeiro Dragonborn abre os olhos, e os dragões que restam se calam para ouvir o que ele dirá a seguir.',
    Vahlok:'Ao fim da batalha, Vahlok fincou a espada na soleira e jurou velar pelo retorno do traidor. Os guerreiros que o acompanhavam envelheceram, e seus filhos vieram substituí-los. Só o Carcereiro ainda cumpre a vigília daquela noite.',
    Ahzidal:'Conta-se que Ahzidal gravou no ferro uma runa tão funda que o fogo aprendeu a morar nela. A forja esfriou há eras. Sob a cinza de Kolbjorn, porém, o metal ainda se curva ao toque de seu imperador.',
    Dukaan:'O último homem a ver Dukaan tentou deixar um aviso na geada de uma porta. O gelo lhe tomou os dedos antes que acabasse a palavra. A cada inverno, a mesma letra inacabada floresce pelo lado de dentro.',
    Zahkriisos:'Muito abaixo da terra, onde jamais se viu o céu, os mineiros aprenderam a temer o trovão. Primeiro vinha o gosto de cobre na língua, depois o clarão azul nas veias da rocha. Era Zahkriisos chamando a tempestade para dentro da montanha.'
  };
  el('divineChronicle').textContent=chronicles.Miraak;
  const effects={
    Hevnoraak:'Soma 100 à armadura e 25 pontos à resistência mágica.',
    Krosis:'Concede 50 de Vigor e absorve até 8 de Vigor por segundo de inimigos próximos.',
    Morokei:'Concede 50 de Mágicka e absorve até 8 de Mágicka por segundo de inimigos próximos.',
    Nahkriin:'Concede 50 de vida e absorve até 8 de vida por segundo de inimigos vivos próximos.',
    Otar:'Soma 50 pontos às resistências a fogo, gelo e eletricidade.',
    Rahgot:'Poções duram 50% mais tempo e venenos rendem 50% mais golpes.',
    Vokun:'Feitiços de Alteração, Conjuração e Ilusão gastam 25% menos Mágicka.',
    Volsung:'Concede 50 de vida, 50 de Mágicka e 50 de Vigor.',
    Miraak:'Soma 50 pontos à resistência a veneno e reduz pela metade o custo de magias de veneno.',
    Ahzidal:'Soma 50 pontos à resistência a fogo e reduz pela metade o custo de magias de fogo.',
    Dukaan:'Soma 50 pontos à resistência a gelo e reduz pela metade o custo de magias de gelo.',
    Zahkriisos:'Soma 50 pontos à resistência elétrica e reduz pela metade o custo de magias elétricas.'
  };
  el('divineMask').textContent=effects.Miraak;
  const reward=name=>effects[name]?'Máscara · '+(name==='Miraak'?'Divino':'Mítico')+' · 5%':'Saque do Carcereiro';
  const effect=name=>effects[name]||'Vahlok mantém os dez itens comuns, sem sorteio adicional.';
  const bossTitles=[
    ['General Falx Carius','o Comandante de Frostmoth','Fort Frostmoth'],
    ['Orchendor','o Apóstata de Bthardamz','Bthardamz'],
    ['Mikrul Gauldurson','o Flagelo de Reachwater','Reachwater Rock'],
    ['Jyrik Gauldurson','o Guardião de Saarthal','Saarthal'],
    ["Lu'ah Al-Skaven",'a Necromante de Ansilvund','Ansilvund']
  ];
  if(bossTitles.length){
    el('notables').hidden=false;
    table('bossTitles',['Chefe','Título','Local'],bossTitles);
  }
  for(const [name,title,place] of [...priests,...bossTitles]){
    const dungeon=name==='Miraak'?'Temple of Miraak':name==='Zahkriisos'?'Raven Rock Mine':place.replace('’',"'");
    if(name!=='Krosis') bossByPlace.set(dungeon,name+', '+title);
  }
  lookup();
  const labels=names.concat(['Sacerdote Dragão','Renegado','Fantasma','Bruxa-corvo','Spriggan','Lobisomem','Mamute']);
  const groups=[
    ['Todos',[3,5,13,6,26,31,0,1,2,4,7,8,9,10,11,12,14,15,16,17,18,20,27,28,29,30,19,21,22,23,24,25,32]],
    ['Humanoides',[0,1,2,6,8,9,18,27,29]],
    ['Mortos-vivos',[3,4,5,26,28]],
    ['Dwemer',[10,11,12,13]],
    ['Elementais',[14,15,16,17,30]],
    ['Feras',[7,19,20,21,22,23,24,25,31,32]]
  ];
  const lore=[
    'Bandidos assumem seis classes, de Baluarte a Lâmina Arcana. No exterior, o grupo se ajusta aos postos disponíveis.',
    'O mago bandido pode atuar como Lâmina Arcana, Algoz ou Arauto.',
    'De Muito Fácil a Médio, um riekling pode lutar de perto ou atacar à distância.',
    'Draugr podem assumir sete classes. A fraqueza a fogo contrasta com a resistência ao gelo.',
    'Um esqueleto pode lutar de perto ou à distância. Experimente fogo contra esse morto-vivo.',
    'Covis de vampiros ficam nas faixas Difícil e Muito Difícil. Em seu perfil típico, o fogo atravessa as defesas melhor que o gelo.',
    'Falmer e Chaurus dividem a contagem nas masmorras. A família conjunta ocupa as faixas Médio e Difícil.',
    'O Chaurus cuspidor é um Batedor. Só aparece em masmorras.',
    'Um bruxo pode conjurar ou atacar de perto. Criaturas que ele invoca permanecem durante o efeito da magia.',
    'Quando Dremora predominam, o local fica na faixa Difícil. Seu perfil tem resistência a fogo.',
    'Os autômatos contam como uma só família. A eletricidade explora a fraqueza das máquinas Dwemer.',
    'A esfera pode atacar de perto ou à distância. O gelo encontra resistência em sua carapaça.',
    'A balista é uma Batedora. A eletricidade explora sua fraqueza.',
    'O Centurião atua como Baluarte e eleva o piso da masmorra para Difícil.',
    'Arcano resistente a fogo e vulnerável ao gelo. A afinidade muda conforme o elemento do atronach.',
    'O fogo é a fraqueza deste Arcano de gelo.',
    'O atronach de tempestade é um Arcano resistente a raios.',
    'O espectro de gelo predomina em locais de Fácil a Médio. O fogo é sua fraqueza.',
    'O gigante do exterior é um encontro raro de nível 46 a 50. Ele reage quando provocado.',
    'Ursos negros, pardos e da neve ocupam diferentes partes da curva exterior. Os da neve chegam ao nível 50.',
    'As duas variantes de troll dividem uma chance de 2,5% por renovação terrestre. O fogo interrompe a regeneração adicional.',
    'Lobos comuns vão do nível 4 ao 14 no exterior. A variante de gelo vai do 15 ao 25.',
    'No exterior, a variante da neve ocupa os níveis 46 a 50 e tem o maior multiplicador de dano da espécie.',
    'As variantes comum, grande e gigante cobrem os níveis 5 a 44 no exterior.',
    'A carapaça reforça a defesa física. Há variantes pequenas e grandes no exterior.',
    'Também conhecido como skeever. No exterior, as variantes comum e branca chegam ao nível 8.',
    'Chefe mítico de nível 100. Cada Mítico tem 100.000 de vida, 500 de armadura e 75% de resistência mágica.',
    'Os Renegados podem dominar locais de Muito Fácil a Difícil. Na superfície, aparecem em emboscadas raras.',
    'Quando fantasmas predominam, a faixa permitida vai de Fácil a Difícil.',
    'As bruxas-corvo podem dominar uma masmorra de nível Médio ou Difícil.',
    'Defensora dos bosques. Encontro raro de nível 26 a 45 nos pontos terrestres.',
    'Predador solitário de nível 40 a 50. A chance por renovação terrestre é de 0,35%.',
    'Animal neutro de nível 48 a 50. Um mamute no topo da curva chega a 1.925 de vida.'
  ];
  let group=0,page=0,selected=0,named=-1,priestIndex=2,wholeBook=false;
  const viewer=el('inspect');
  const kind=i=>groups.slice(1).find(([,indices])=>indices.includes(i))[0];
  function openPlate(i,n=-1,all=false){
    wholeBook=all;
    selected=i;named=n;
    el('drawing').innerHTML=gravura(i,n);
    el('creature').textContent=n<0?labels[i]:priests[n][0];
    el('kind').textContent=n<0?kind(i):'Sacerdote Dragão · '+two(n+1)+' / 13';
    el('plateChronicle').hidden=n<0;
    el('plateChronicle').textContent=n<0?'':chronicles[priests[n][0]];
    el('lore').textContent=n<0?lore[i]:priests[n][1]+' · '+priests[n][2]+' · '+reward(priests[n][0])+'. '+effect(priests[n][0]);
    const jump=el('goToProfile');
    jump.href=i<26?'#combate':i===26?'#sacerdotes':[28,29].includes(i)?'#familias':'#mundo';
    jump.textContent=i<26?'Calcular força':i===26?'Ver galeria':[28,29].includes(i)?'Ver faixas':'Ver exterior';
    if(!viewer.open)viewer.showModal();
    viewer.scrollTop=0;
  }
  el('goToProfile').onclick=()=>{
    if(selected<26){
      el('family').value=selected;
      selectProfile();
    }
    if(named>=0)showPriest(named);
    viewer.close();
  };
  viewer.onclick=e=>{
    const rect=viewer.getBoundingClientRect();
    if(e.target===viewer&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))viewer.close();
  };
  function advance(offset){
    if(named>=0)return openPlate(26,(named+offset+priests.length)%priests.length);
    const list=groups[wholeBook?0:group][1];
    openPlate(list[(list.indexOf(selected)+offset+list.length)%list.length],-1,wholeBook);
  }
  viewer.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();advance(e.key==='ArrowLeft'?-1:1);
    }
  };
  el('left').onclick=()=>advance(-1);
  el('right').onclick=()=>advance(1);
  function displayGroup(){
    const list=groups[group][1],count=Math.ceil(list.length/6);
    [...el('collection').children].forEach((b,i)=>b.setAttribute('aria-pressed',group===i));
    el('selection').textContent=list.length+' gravuras';
    el('folio').textContent=(page+1)+' / '+count;
    el('earlier').parentElement.hidden=count<=1;
    el('earlier').disabled=page===0;
    el('later').disabled=page===count-1;
    el('plates').replaceChildren(...list.slice(page*6,page*6+6).map(i=>{
      const b=document.createElement('button');
      b.innerHTML=gravura(i)+'<b>'+labels[i]+'</b><small>'+kind(i)+'</small>';
      b.onclick=()=>openPlate(i);
      return b;
    }));
  }
  groups.forEach(([label],i)=>{
    const b=document.createElement('button');
    b.textContent=label;
    b.onclick=()=>{group=i;page=0;displayGroup()};
    el('collection').append(b);
  });
  function turn(delta){
    page+=delta;
    displayGroup();
    el('bestiario').scrollIntoView({block:'start'});
  }
  el('earlier').onclick=()=>turn(-1);
  el('later').onclick=()=>turn(1);
  displayGroup();

  function showPriest(n){
    priestIndex=(n+priests.length)%priests.length;
    const [label,title,place]=priests[priestIndex];
    el('effigy').innerHTML=gravura(26,priestIndex);
    el('priestName').textContent=label;
    el('epithet').textContent=title;
    el('domain').textContent=place;
    el('priestChronicle').textContent=chronicles[label];
    el('relic').innerHTML='<b>'+reward(label)+'</b><p>'+effect(label)+'</p>';
    el('numeral').textContent=(label==='Miraak'?'Divino':'Mítico')+' · '+two(priestIndex+1)+' / 13';
    [...el('choir').children].forEach((b,i)=>b.setAttribute('aria-pressed',priestIndex===i));
  }
  priests.forEach(([label,title,place],i)=>{
    const b=document.createElement('button');
    b.innerHTML=gravura(26,i)+label;
    b.setAttribute('aria-label',label+', '+title+' · '+place);
    b.onclick=()=>{
      showPriest(i);
      if(el('exhibit').getBoundingClientRect().top<80)el('exhibit').scrollIntoView({block:'start'});
    };
    el('choir').append(b);
  });
  el('priestBack').onclick=()=>showPriest(priestIndex-1);
  el('priestNext').onclick=()=>showPriest(priestIndex+1);
  el('enlarge').onclick=()=>openPlate(26,priestIndex);
  el('priest').onclick=()=>openPlate(26,-1,true);
  showPriest(2);

  // Um único céu para a área de leitura. A profundidade determina a paralaxe.
  const sky=el('voyage'),canvas=sky.querySelector('canvas'),nebula=sky.querySelector('.vapor');
  const ctx=canvas.getContext('2d',{alpha:true});
  const pause=document.createElement('button');
  pause.id='pauseElsewhere';pause.className='round';
  pause.onclick=()=>document.dispatchEvent(new Event('pauseSky'));
  document.body.append(pause);
  let W,H,points=[],frame,skyTime=0,previous=0,reading=false;
  function layout(){
    W=sky.clientWidth;H=sky.clientHeight;
    canvas.width=W;canvas.height=H;
    let seed=8848;
    const rand=()=> (seed=seed*16807%2147483647)/2147483647;
    points=Array.from({length:Math.min(900,Math.round(W*H/1400))},()=>[rand()*W,rand()*H,rand(),rand()*6]);
    paint();
  }
  function paint(){
    ctx.clearRect(0,0,W,H);
    const scroll=scrollY;
    for(const [x,y,d,phase] of points){
      const size=.52+d*d*1.32;
      const top=((y-scroll*(.025+d*d*.12)-skyTime*(1+d*3))%H+H)%H;
      ctx.globalAlpha=(.06+.43*d*d)*(.71+.29*Math.sin(skyTime*(.45+d)+phase));
      ctx.fillStyle=phase>3?'#91bdff':'#fff';
      ctx.fillRect(x,top,size,size);
      if(d>.96){
        ctx.globalAlpha*=.28;
        ctx.fillRect(x-3,top+.5,8,.7);ctx.fillRect(x+.5,top-3,.7,8);
      }
    }
  }
  function loop(t){
    if(t-previous>=(W<=800?64:32)){
      skyTime+=Math.min(.09,(t-previous)/1000);
      previous=t;paint();
    }
    frame=requestAnimationFrame(loop);
  }
  function sync(){
    cancelAnimationFrame(frame);
    const still=document.body.classList.contains('stop')||document.hidden||!reading;
    sky.classList.toggle('still',still);
    pause.innerHTML=el('motion').innerHTML;
    pause.setAttribute('aria-label',pause.title=el('motion').title);
    if(!still){previous=performance.now();frame=requestAnimationFrame(loop)}
  }
  const visible=new IntersectionObserver(entries=>{
    for(const entry of entries)entry.target.classList.toggle('still',!entry.isIntersecting);
  });
  for(const node of document.querySelectorAll('section,.figure,#plates,.intro'))visible.observe(node);
  const sections=[...document.querySelectorAll('section')];
  const chapter=new IntersectionObserver(entries=>{
    if(document.body.classList.contains('stop'))return;
    for(const entry of entries)if(entry.isIntersecting){
      const i=sections.indexOf(entry.target);
      nebula.style.transform='translate('+(-10*(i%3))+'%,'+(i%2?10:-8)+'%) rotate('+(i*17)+'deg)';
    }
  },{rootMargin:'-39% 0px -39% 0px'});
  sections.forEach(s=>chapter.observe(s));
  new IntersectionObserver(([entry])=>{
    document.body.classList.toggle('reading',!entry.isIntersecting);
  }).observe(el('inicio'));
  new IntersectionObserver(([entry])=>{
    reading=entry.isIntersecting;
    sync();
  }).observe(document.querySelector('.chapters'));
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',sync);
  new ResizeObserver(layout).observe(sky);
  layout();sync();
})();
