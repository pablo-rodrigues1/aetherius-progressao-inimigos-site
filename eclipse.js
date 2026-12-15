'use strict';
(() => {
  const dossier=[
    ['Escudo, arma de contato e maioria de peças pesadas. Também há mortos-vivos de guarda com escudo.','Segura a linha e absorve golpes. Centuriões e aranhas grandes também ocupam essa função.'],
    ['Arma de contato, muitas vezes de duas mãos, ou ataques naturais. É a função padrão do lutador de perto.','Pressiona a linha de frente. Trolls, ursos e gigantes têm esse perfil.'],
    ['Arco ou besta com munição e sem predomínio de armadura pesada.','Ataca à distância. O Chaurus cuspidor e o Riekling com lança de arremesso também são Batedores.'],
    ['Arma rápida de uma mão, sem escudo. Usa armadura leve ou nenhuma.','Troca proteção por dano alto a curta distância. É uma ameaça frequente em covis de vampiros.'],
    ['Magias de cura ou reforço para aliados. A spriggan também é Arauto.','Procura o aliado mais ferido ao alcance, recupera 3% da vida dele e cria uma barreira de 4% por seis segundos.'],
    ['Magia de dano sem arma relevante. Atronachs e bruxas-corvo também entram aqui.','Concentra o ataque nos feitiços. Tem menos vida e armadura, mas resiste melhor à magia.'],
    ['Arma de contato e magia ofensiva. Um draugr com grito também é Lâmina Arcana.','Combina golpes e poderes mágicos para manter a pressão a curta distância.'],
    ['Reanima cadáveres, convoca mortos-vivos ou tem formação de necromante.','Repõe a linha de frente com mortos-vivos. Derrubar o dono faz seus auxiliares desaparecerem.'],
    ['Chama atronachs ou Dremoras para a luta.','Reforça o grupo em ondas. Em encontros difíceis, pode trazer aliados de tempestade e Dremoras.']
  ];
  const keys=Object.keys(roles);
  let active=0;
  function showClass(i){
    active=(i+keys.length)%keys.length;
    const [name,hp,ar,rm,dps]=roles[keys[active]];
    const [sign,job]=dossier[active];
    const delta=v=>(v>0?'+':'')+v;
    const stats=[['Vida','×'+number(hp)],['Armadura',delta(ar)],['Res. mágica',delta(rm)],['Dano/s','×'+number(dps)]];
    el('classArt').innerHTML=gravura(33+active);
    el('dossier').innerHTML='<div class="eyebrow">Classe '+two(active+1)+' / 09</div><h3>'+name+'</h3>'+
      '<p><strong>Como reconhecer</strong> · '+sign+'</p><p>'+job+'</p>'+
      '<div class="statgrid">'+stats.map(([label,value])=>'<div><b>'+value+'</b>'+label+'</div>').join('')+'</div>';
    [...el('lineup').children].forEach((button,j)=>button.setAttribute('aria-pressed',j===active));
  }
  keys.forEach((key,i)=>{
    const button=document.createElement('button');
    button.innerHTML=gravura(33+i)+'<span>'+roles[key][0]+'</span>';
    button.onclick=()=>{
      showClass(i);
      if(el('classArt').getBoundingClientRect().top<80)el('deck').scrollIntoView({block:'start'});
    };
    el('lineup').append(button);
  });
  el('prevClass').onclick=()=>showClass(active-1);
  el('nextClass').onclick=()=>showClass(active+1);
  el('tryClass').onclick=()=>{
    const key=keys[active];
    if(!catalogo.families[+el('family').value][1].includes(key)){
      el('family').value=catalogo.families.findIndex(f=>f[1].includes(key));
    }
    selectProfile();
    el('role').value=key;
    calculate();
  };
  showClass(0);

  // Um pulso do círculo representa seis segundos. A pausa conserva o instante da onda.
  const waves=[
    [1,'Esqueleto','Atronach de chamas',4,14],
    [2,'Esqueleto e cadáver','Atronachs de chamas e de gelo',4,15],
    [4,'Draugr e esqueleto arqueiro','Atronachs de chamas, gelo e tempestade',3,16],
    [7,'Senhor da Morte e espectro','Atronach de tempestade e Dremora',28,9],
    [10,'Senhor da Morte, espectro e esqueleto mago','Valkynaz e atronachs fortes',3,9]
  ];
  table('waves',['Categoria','Por dono','Necromante','Invocador'],waves.map((w,i)=>[tier[i],...w.slice(0,3)]));
  options('waveTier',tier);
  el('waveTier').value=2;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  function compass(n){
    return '<svg viewBox="-160 -160 320 320" fill="none" aria-hidden="true" stroke="#acccff" stroke-width=".6">'+
      '<circle r="136"/><circle r="141" stroke-dasharray="1 3"/><circle r="117"/>'+
      repeat(n,i=>'<g transform="rotate('+i*360/n+')"><path d="M0 -154 6 -132 0 -111 -6 -132Z M-9 -130H9L0 -145Z"/><circle cy="-136" r="2" fill="white"/></g>')+
      repeat(3,i=>'<path transform="rotate('+i*40+')" d="M0 -117 101 58 -101 58Z" opacity=".45"/>')+'</svg>';
  }
  el('sigil').innerHTML=compass(12);
  let caster=0;
  const casters=[...el('casters').children];
  function summon(){
    const row=waves[+el('waveTier').value],cap=row[0];
    casters.forEach((button,i)=>button.setAttribute('aria-pressed',i===caster));
    el('spawnType').innerHTML='<strong>'+row[caster+1]+'</strong>';
    el('familiar').innerHTML=gravura(row[3+caster]);
    for(const animation of el('summon').getAnimations({subtree:true})){
      if(['rise','gate'].includes(animation.animationName))animation.currentTime=0;
    }
    el('waveCount').innerHTML='<b>Limite por dono · '+cap+'</b><div>'+repeat(cap,i=>
      '<i style="--from:'+(-i)+';--cap:'+(cap+1)+';--total:'+(cap+1)*6+'s"></i>')+'</div>';
  }
  casters.forEach((button,i)=>button.onclick=()=>{caster=i;summon()});
  el('waveTier').onchange=summon;
  summon();

  // Seis salas em três trechos. Os marcadores e as formações são ilustrativos.
  const halls=[[92,185],[181,77],[306,138],[416,232],[538,149],[648,72]];
  const walls=[
    'M-60 -22 -43 -25 -43 -48 27 -48 27 -40 51 -40 56 21 39 45 -18 45 -18 34 -57 34Z',
    'M-48 -36 -15 -50 25 -47 50 -32 60 12 41 44 4 52 -42 46 -58 16Z',
    'M-60 -24 -40 -24 -40 -46 38 -46 38 -24 58 -24 58 26 38 26 38 46 -40 46 -40 26 -60 26Z',
    'M-50 -49 37 -49 58 -28 58 38 26 38 26 49 -50 49 -50 16 -59 16 -59 -28 -50 -28Z',
    'M-56 -33 -32 -48 21 -48 56 -28 56 31 37 45 12 45 12 52 -25 52 -56 32Z',
    'M-62 -31 -42 -52 26 -52 59 -28 60 25 29 53 -27 53 -60 27Z'
  ];
  function chamber([x,y],j,count){
    const end=j===5,wall=walls[j];
    const dots=repeat(count,k=>{
      const angle=end&&k?2*Math.PI*(k-1)/(count-1):k*2.4, r=end&&k?24+(k%3)*6:Math.sqrt(k)*10.8;
      const symbol=end&&k===0?'<use href="#star" x="-14" y="-14" width="28" height="28" color="white"/>':
        end&&k===1?'<path d="M0 -7 7 0 0 7 -7 0Z" stroke="white" fill="#549aff"/>':'<circle r="4.4" fill="white"/>';
      return '<g transform="translate('+(r*Math.cos(angle))+' '+(r*.83*Math.sin(angle))+')">'+symbol+'</g>';
    });
    return '<g transform="translate('+x+' '+y+')"><path d="'+wall+'" fill="#101e36" stroke="#799ed9" stroke-width="2"/>'+
      '<path d="'+wall+'" transform="scale(1.09)" stroke="#87add566" fill="none" stroke-dasharray="2 4"/>'+
      '<path d="'+wall+'" transform="scale(.9)" stroke="#b2d0ff66" fill="none"/>'+
      repeat(4,k=>'<rect x="'+(k%2?29:-35)+'" y="'+(k<2?-30:24)+'" width="6" height="6" fill="#87add555"/>')+
      '<g class="markers">'+dots+'</g></g>';
  }
  const formations=[
    ['AR','BA','RS'],['BAR','RAS','ALB'],['BRA','SRA','LBA']
  ];
  let generation=0;
  const locals=document.createElement('optgroup');
  locals.label='Locais da categoria';
  el('capacity').append(locals);
  function listPlaces(){
    const i=+el('roomTier').value;
    const options=catalogo.places.map(([name,category],j)=>category===i?new Option(name,j):null);
    locals.replaceChildren(...options.filter(Boolean));
  }
  el('results').addEventListener('click',event=>{
    const link=event.target.closest('[data-place]');
    if(!link)return;
    const index=+link.dataset.place;
    el('roomTier').value=catalogo.places[index][1];
    listPlaces();
    el('capacity').value=index;
    expedition();
  });
  listPlaces();
  function expedition(){
    const i=+el('roomTier').value,[lo,hi]=bands[i],[min,max]=sizes[i];
    const capacity=el('capacity');
    if(locals.firstChild && catalogo.places[+locals.firstChild.value][1]!==i)listPlaces();
    capacity.querySelector('[value="small"]').disabled=i===4;
    if(i===4&&capacity.value==='small')capacity.value='min';
    const place=catalogo.places[+capacity.value];
    el('placeName').textContent=place?place[0]+(place[4]<=8?' · pequena':''):'';
    const n=place?place[4]:{min,mid:Math.round((min+max)/2),max,small:[7,8,8,8][i]}[capacity.value];
    const sets=i<1?formations:i<3?[
      ['RA','SA','AB'],['BAH','LRS','BRA'],['LBH','SAR','BSR']
    ]:[
      ['BR','AS','SL'],['LNI','SNA','RLB'],['BNL','SRN','LBI']
    ];
    const counts=halls.map((_,j)=>Math.floor(n/6)+(j>=6-n%6?1:0));
    const path='M15 255 92 185 130 151 134 90 181 77 248 77 249 138 306 138 365 139 364 231 416 232 527 232 538 149 606 151 648 72';
    el('route').innerHTML='<svg viewBox="0 0 730 304" role="img" aria-label="Seis salas ligadas da entrada à esquerda ao chefe no canto superior direito.">'+
      '<path d="'+path+'" stroke="#51698b" stroke-width="26" fill="none"/><path d="'+path+'" stroke="#0e182b" stroke-width="23" fill="none"/>'+
      '<path class="trail" d="'+path+'" stroke="#bedaff" stroke-width="2" stroke-dasharray="4 8" fill="none"/>'+
      halls.map((p,j)=>chamber(p,j,counts[j])).join('')+'</svg>';
    el('headcount').textContent=n+(n===1?' ocupante':' ocupantes');
    el('rollRoom').disabled=n<=1;
    el('formation').innerHTML=['Entrada','Meio','Fundo'].map((title,j)=>{
      const total=counts[2*j]+counts[2*j+1];
      const team=sets[j][generation].slice(0,total-(j===2?1:0));
      const members=[...team].map((k,m)=>(j===2&&m===0&&counts[5]>=2?'◇ ':'')+roles[k][0]);
      if(j===2)members.push('✦ '+(place&&bossByPlace.has(place[0])?bossByPlace.get(place[0]).split(',')[0]:'Chefe'));
      if(!total)return '<div><strong>'+title+'</strong><small>Sem ocupantes</small></div>';
      const level=t=>lo+Math.round(t*(hi-lo)/3);
      return '<div><strong>'+title+'</strong><small>Nv. '+level(j)+'–'+level(j+1)+' · '+total+(total===1?' posto':' postos')+'</small><p>'+members.join(' · ')+'</p></div>';
    }).join('');
  }
  el('rollRoom').onclick=()=>{generation=(generation+1)%3;expedition()};
  el('roomTier').onchange=()=>{
    if(el('capacity').selectedOptions[0]?.parentElement===locals)el('capacity').value='mid';
    expedition();
  };
  el('capacity').onchange=expedition;
  expedition();

  el('throne').innerHTML='<div class="corona">'+compass(24)+'</div>'+gravura(26,8);
  const spells=[
    ['Tempestade de Raios',184,9,'Pulso de 40 de choque.'],
    ['Nevasca',520,20,'20 de gelo por segundo por 10 s em área.'],
    ['Pele de Dragão',631,120,'+200 de armadura por 120 s, sem acumular.'],
    ['Incinerar',240,6,'60 de fogo.'],
    ['Lança de Gelo',228,6,'60 de gelo.'],
    ['Raio Fulminante',252,6,'60 de choque.'],
    ['Ciclone',0,10,'60 de dano ao redor do alvo.'],
    ['Sopro de Fogo',0,5,'90 de fogo.'],
    ['Sopro de Gelo',0,5,'18 de gelo por segundo por 5 s.']
  ];
  options('spell',spells.map(([name,cost])=>(cost?'Magia':'Grito')+' · '+name));
  el('spell').onchange=()=>{
    const [,cost,cd,desc]=spells[+el('spell').value];
    el('cast').innerHTML='<strong>'+desc+'</strong><br>'+cost+' de Mágicka · '+cd+' s de recarga';
  };
  el('spell').onchange();
  function endurance(){
    const players=+el('allies').value,dps=+el('dps').value;
    const seconds=Math.ceil(1000000/(players*dps));
    el('partySize').value=players;
    el('power').value=dps;
    el('survival').textContent=Math.floor(seconds/60)+' min '+two(seconds%60)+' s';
  }
  el('dps').oninput=el('allies').oninput=endurance;
  endurance();
})();
