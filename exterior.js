"use strict";
(() => {
  const distance=el('distance'), walk=el('walk');
  let timer=0;
  function update(){
    const d=+distance.value;
    el('traveler').setAttribute('transform','translate('+(170+d/64)+' 155)');
    el('units').value=number(d);
    el('state').textContent=d>6144?'Fora de alcance':d<4096?'Perto demais':'Criação permitida';
    rangeTrack(distance);
  }
  function stop(){
    clearInterval(timer);
    timer=0;
    walk.textContent=document.body.classList.contains('stop')?'Próximo limite':'Caminhar';
  }
  distance.oninput=()=>{stop();update()};
  walk.onclick=()=>{
    if(document.body.classList.contains('stop')){
      distance.value=[6144,4096,4064,0].find(x=>x<+distance.value)??9600;
      update();
    }else if(timer)stop();
    else{
      if(+distance.value===0)distance.value=9600;
      walk.textContent='Parar';
      timer=setInterval(()=>{
        distance.value=+distance.value-32;
        update();
        if(+distance.value===0)stop();
      },40);
    }
  };
  new MutationObserver(()=>{if(!timer||document.body.classList.contains('stop'))stop()}).observe(document.body,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  stop();update();

  table('wild',attributes,catalogo.curve);
  const creature=([name,min,max,hp,dmg,reaction])=>[name,min+'–'+max,hp,dmg,reaction];
  el('reaction').onchange=()=>{
    const mode=el('reaction').value;
    table('animals',['Espécie','Níveis','Vida ×','Dano ×','Reação'],catalogo.animals.filter(row=>!mode||mode===row[5]).map(creature));
  };
  el('reaction').onchange();
  table('bands',['Categoria','Níveis','Grupo','Formação'],catalogo.groups);
  table('rare',['Encontro','Níveis','Vida ×','Dano ×','Tipo','Chance'],catalogo.rare.map((r,i)=>[...creature(r),i<6?'0,35%':'2,5% em conjunto']));

  const results=Array(8).fill(0);
  const titles=catalogo.rare.slice(0,6).map(r=>r[0]).concat(['Trolls','Fauna usual']);
  function draw(n){
    if(!n)results.fill(0);
    let hit;
    for(let i=0;i<n;i++){
      const roll=Math.random()*10000;
      hit=roll<210?Math.floor(roll/35):roll<460?6:7;
      results[hit]++;
    }
    const total=results.reduce((sum,x)=>sum+x),special=total-results[7];
    el('distribution').innerHTML=results.map((v,i)=>meter(titles[i],v,total||1)).join('');
    el('draw').textContent=n===1?titles[hit]:n?'Lote de 1.000':'Sorteio terrestre';
    el('frequency').textContent=total?number(total)+' sorteios · '+number(special)+' especiais ('+number(special*100/total)+'%) · Trolls em conjunto.':'Simulação independente. Os resultados se acumulam a cada clique.';
  }
  el('once').onclick=()=>draw(1);
  el('many').onclick=()=>draw(1000);
  el('reset').onclick=()=>draw(0);
  draw(0);

  // Cartografia ilustrativa. As posições são geradas aqui, sem coordenadas do jogo.
  const coast='M35 200 66 163 49 127 87 119 121 93 110 70 157 89 179 70 224 85 252 57 267 86 243 113 279 120 304 105 312 74 351 93 377 81 403 99 440 82 474 102 490 85 504 54 525 87 558 50 593 76 580 118 605 133 638 114 670 148 645 185 679 226 698 251 680 291 720 330 700 371 714 408 684 433 630 425 578 455 555 431 493 417 466 390 404 387 360 416 344 445 280 456 245 429 201 421 176 386 129 389 97 352 65 342 76 315 42 292 59 249 30 233Z M714 144 728 117 711 96 755 68 772 29 817 59 848 46 866 94 849 124 872 173 822 191 793 175 761 195 739 169 711 168Z';
  const roads='M97 284 177 301 245 275 334 274 374 285 430 252 526 246 587 207 590 292 624 325 644 391 529 368 468 325 374 285 318 363 292 409 221 367 177 301 210 218 208 130 277 166 334 274 M277 166 401 125 430 252 M587 207 541 114 401 125';
  const cities=[[97,284,'Markarth'],[374,285,'Whiterun'],[587,207,'Windhelm'],[644,391,'Riften'],[208,130,'Solitude'],[401,125,'Dawnstar'],[541,114,'Winterhold'],[292,409,'Falkreath'],[773,143,'Raven Rock'],[277,166,'Morthal']];
  const ports=[[235,124],[422,102],[571,181],[561,97],[741,161],[327,98],[277,135]];
  const seats=[[169,97],[253,216],[479,166],[180,366],[408,352],[671,391],[629,259],[312,393],[553,121]];
  const surface=document.createElement('canvas').getContext('2d');
  const land=new Path2D(coast),paths=new Path2D(roads);
  surface.lineWidth=12;
  let seed=6537;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const zones=[...cities,...ports,...seats];
  const site=(i)=>{
    for(let trial=0;trial<200;trial++){
      const x=Math.round(random()*890),y=Math.round(random()*460);
      if(!surface.isPointInPath(land,x,y)||surface.isPointInStroke(paths,x,y))continue;
      if(zones.some(([a,b])=>Math.hypot(x-a,y-b)<20))continue;
      if(i<1302)return '<circle cx="'+x+'" cy="'+y+'" r="'+(.55+random()*1.3)+'" opacity="'+(.4+random()*.6)+'"/>';
      return '<path d="M'+x+' '+(y-3)+'l3 3-3 3-3-3Z"/>';
    }
    return '';
  };
  function halos(list,r){
    return list.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/><circle cx="'+x+'" cy="'+y+'" r="4"/>').join('');
  }
  const layers=[
    ['Fauna e raros','fauna',Array.from({length:1302},(_,i)=>site(i)).join('')],
    ['Bandidos','bandits',Array.from({length:152},()=>site(1302)).join('')],
    ['Krosis','krosis','<use href="#star" x="450" y="184" width="26" height="26"/>'],
    ['Estradas','roads','<path d="'+roads+'"/>'],
    ['Portos','ports',halos(ports,22)],
    ['Cidades e vilas','cities',halos(cities,25)],
    ['Sedes','seats',halos(seats,15)]
  ];
  el('map').innerHTML='<path class="outline" d="'+coast+'"/>'+layers.map(([,key,content])=>'<g id="'+key+'">'+content+'</g>').join('')+
    cities.map(([x,y,name])=>'<text x="'+x+'" y="'+(y+7)+'">'+name+'</text>').join('')+
    '<path d="M817 349l-8 26 8-6 8 6Z" fill="white"/><text x="817" y="337">N</text>';
  for(const [name,key] of layers){
    const button=document.createElement('button');
    button.innerHTML='<i></i>'+name;
    button.className=key;
    button.setAttribute('aria-pressed','true');
    button.onclick=()=>{
      const show=button.getAttribute('aria-pressed')!=='true';
      button.setAttribute('aria-pressed',show);
      el(key).style.display=show?'':'none';
    };
    el('layers').append(button);
  }
})();
