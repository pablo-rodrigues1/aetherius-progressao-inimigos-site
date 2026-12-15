/* Gravuras originais. Coordenadas no espaço local da criatura (eixo central x=0).
   Cada matriz combina volumes, planos de luz, incisões de metal e pontos luminosos. */
const gravura=(()=>{
 const paint=['#0a101d','#1b283f','url(#ferro)','url(#prata)','url(#gelo)','url(#noite)','url(#seda)','url(#astro)','#dae8ff'];
 const defs=`<svg class="symbols" aria-hidden="true"><defs>
  <linearGradient id="ferro" x1="0" y1="0" x2=".94" y2=".5"><stop stop-color="#cbdcff"/><stop offset=".16" stop-color="#63789a"/><stop offset=".42" stop-color="#323e58"/><stop offset=".72" stop-color="#111827"/><stop offset="1" stop-color="#6880a6"/></linearGradient>
  <linearGradient id="prata" x1=".04" y1="0" x2=".87" y2=".69"><stop stop-color="#fff"/><stop offset=".32" stop-color="#b9cae1"/><stop offset=".38" stop-color="#768dab"/><stop offset=".67" stop-color="#303d56"/><stop offset=".95" stop-color="#91a8c7"/><stop offset="1" stop-color="#e5f6ff"/></linearGradient>
  <linearGradient id="gelo" x1=".25" y1=".98" x2=".62" y2="0"><stop stop-color="#1f3250"/><stop offset=".39" stop-color="#5273a9"/><stop offset=".7" stop-color="#afdbff"/><stop offset="1" stop-color="#fafcff"/></linearGradient>
  <linearGradient id="noite" x2=".25" y2="1"><stop stop-color="#7286a6"/><stop offset=".28" stop-color="#243147"/><stop offset="1" stop-color="#080e1d"/></linearGradient>
  <linearGradient id="seda" x1="0" x2=".92" y2=".4"><stop stop-color="#1e304b"/><stop offset=".24" stop-color="#9cbbdf"/><stop offset=".35" stop-color="#2c4061"/><stop offset=".52" stop-color="#111b2c"/><stop offset=".78" stop-color="#4d6589"/><stop offset="1" stop-color="#17203a"/></linearGradient>
  <radialGradient id="astro" cx=".39" cy=".34" r=".67"><stop stop-color="white"/><stop offset=".32" stop-color="#b7daff"/><stop offset=".75" stop-color="#567baf"/><stop offset="1" stop-color="#0f1528"/></radialGradient>
 </defs></svg>`;
 document.body.insertAdjacentHTML('afterbegin',defs);
 const p=(d,c=2)=>'<path d="'+d+'" fill="'+paint[c]+'"/>';
 const l=(d,c='#e2f1ff',width=.85)=>'<path fill="none" stroke="'+c+'" stroke-width="'+width+'" d="'+d+'"/>';
 const dark=d=>l(d,'#0a1529',1.7);
 const g=(x,y,a,sx=1,sy=sx,r=0)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+sx+' '+sy+')">'+a+'</g>';
 const pair=a=>a+g(0,0,a,-1,1);
 const dot=(x,y,r,c=7)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+paint[c]+'"/>';
 const glow=a=>'<g class="shine">'+a+'</g>';
 const star=(x,y,r)=>g(x,y,'<path fill="#effaff" stroke="#89cfff" stroke-width=".3" d="M0 -10 1.5 -2 8 0 1.5 2 0 10 -1.5 2 -8 0 -1.5 -2Z"/>',r/10);
 const gem=(x,y,r)=>dot(x,y,r,0)+glow(star(x,y,r*.92));
 const eye=(x,y,r=1)=>glow(g(x,y,p('M-4 -2 3 0 6 -4 1 2 -3 1Z',8),r));
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const ridge=(x,y,n,dx,dy,w=7)=>seq(n,i=>l('M'+(x+i*dx)+' '+(y+i*dy)+'l'+w+' -3'));
 const shards=(x,y,deg=0,k=1)=>g(x,y,p('M-8 0 -6 -20 2 -37 9 -12 5 3Z',4)+p('M2 -37 1 -8 -8 0 -6 -20Z',3)+l('M-8 0 1 -8 9 -12'),k,k,deg);
 const boots=pair(
  p('M0 123 24 117 41 183 35 226 46 252 60 260 59 268 28 267 25 257 20 235 19 201 11 169 -4 152Z',5)+
  p('M18 189 43 181 40 206 45 239 38 252 26 247 21 213Z',2)+
  p('M23 197 32 203 38 249 26 243Z',3)+
  p('M15 182 27 170 42 179 40 192 29 200 17 193Z',3)+
  p('M26 249 44 245 48 254 59 259 59 264 27 262Z',2)+
  l('M30 177 30 194 40 183M26 214 39 209M27 221 40 216M27 237 43 232M32 258 46 253')+dark('M24 188 30 192 36 185')
 );
 const robe=p('M-24 113 -41 165 -36 176 -51 215 -66 241 -45 233 -48 252 -28 244 -10 260 -1 236 16 252 24 231 43 245 40 227 68 242 49 202 31 135 19 111Z',6)+
   pair(p('M4 129 19 158 25 215 47 241 29 201 24 155 20 129Z',5)+l('M22 143 34 190 44 208M11 153 19 217 19 236M29 164 41 201 54 226'))+
   p('M-15 127 0 135 16 127 11 167 16 211 0 238 -13 224 -9 181Z',2)+
   l('M-10 138 -3 190 -7 218 0 230 8 209 4 184 11 146M0 141 0 210')+gem(0,211,6);
 const belt=p('M-25 117 -2 125 25 117 24 130 0 139 -26 130Z',1)+pair(l('M6 128 22 123M9 130 20 127'))+p('M0 118 11 128 0 141 -11 128Z',3)+gem(0,129,5);
 const torso=p('M-13 48 -39 67 -28 102 -23 124 0 132 24 121 27 106 41 68 11 49Z',5)+
   seq(4,i=>g(0,i*8,p('M-25 87 0 97 26 86 22 99 0 108 -23 98Z',2)+l('M-18 95 0 104 18 95')))+
   pair(p('M0 70 17 59 38 70 29 89 8 99 0 89Z',3)+p('M3 75 32 69 25 83 6 94Z',2)+l('M8 80 28 74M17 84 24 80'))+
   p('M0 56 14 67 0 103 -14 67Z',1)+gem(0,77,9);
 const mantle=pair(p('M4 64 29 49 46 55 57 72 42 69 45 80 27 72Z',3)+p('M18 62 34 53 50 66 34 62 27 68Z',2)+l('M29 56 42 63 37 71'));
 const fur=pair(p('M0 72 14 53 35 48 47 60 54 79 40 71 43 86 29 73 27 84 17 73 10 82Z',3)+l('M27 55 39 65 36 58 48 72M13 64 21 62 29 73M22 54 34 70'));
 const cape=p('M-28 58 -45 75 -50 116 -62 152 -59 173 -78 213 -48 196 -50 219 4 195 46 225 45 200 69 211 57 179 70 186 49 115 33 65Z',5)+
   pair(l('M32 86 45 148 39 181 52 198M42 124 55 165M47 163 59 189'));
 const arm=p('M29 66 45 65 55 86 61 114 70 144 59 153 46 133 41 110 31 93Z',6)+
   p('M38 102 61 96 62 106 43 113Z',3)+p('M42 116 61 105 70 137 56 143Z',2)+
   l('M49 120 62 114M51 125 64 119M55 136 68 131')+
   p('M55 143 69 137 75 143 76 153 65 158 59 155Z',3)+ridge(61,150,3,2,2);
 const skull=p('M-15 28 -13 19 -4 14 9 16 16 26 13 40 16 46 9 50 7 59 -5 60 -10 51 -16 47 -13 41Z',3)+
   pair(p('M2 39 13 34 10 44 4 45Z',0)+eye(7,40,.8))+
   p('M0 42 4 50 -4 50Z',0)+dark('M-8 53 0 55 8 53M-5 51 -4 58M0 52 0 58M5 51 4 58');
 const face=p('M-15 27 -11 47 -3 58 4 58 14 46 16 24 0 17Z',3)+
   p('M0 30 -1 43 5 44 1 51 5 55 15 40 11 24Z',5)+
   pair(p('M0 37 13 32 10 40 3 40Z',0)+eye(7,38,.73))+
   dark('M-4 44 0 46 3 45M-6 49 0 50 6 49');
 const hood=p('M0 9 -16 20 -24 45 -31 65 -14 61 0 70 22 59 29 60 19 26Z',6)+
   p('M0 21 -14 31 -17 52 1 65 16 52 13 31Z',0)+pair(l('M0 16 17 29 22 49 15 56M2 22 13 31 14 44')+eye(6,40,.73));
 const helm=p('M-19 40 -17 22 0 11 17 22 19 40 13 37 9 56 0 61 -10 55 -14 38Z',2)+
   pair(p('M0 33 19 28 15 41 7 46 5 54 0 58Z',0)+p('M3 40 17 34 10 42 5 43Z',4)+eye(8,40,.85)+l('M5 17 10 27 17 30M14 42 9 52 6 54'))+
   p('M0 7 6 26 0 49 -6 26Z',3);
 const horns=pair(p('M12 22 28 25 37 15 35 2 45 14 44 26 33 36 18 37Z',3)+dark('M25 25 28 35M31 23 35 32M36 19 42 24'));
 const blade=g(-67,145,p('M-2 20 -2 -16 -15 -22 -18 -29 -3 -23 0 -31 4 -23 16 -28 13 -20 3 -16 3 20Z',3)+
    p('M-6 -23 -7 -110 0 -133 7 -108 6 -23Z',3)+p('M0 -133 6 -108 4 -24 0 -36Z',4)+l('M0 -111 0 -41')+gem(0,-21,4),1,1,-15);
 const staff=g(-68,144,p('M-2 115 -3 -88 -10 -102 -20 -109 -13 -137 -11 -118 -1 -105 12 -119 16 -133 18 -108 4 -94 2 110Z',2)+
    l('M-2 -76 2 -66 -2 -57 2 -48M0 -95 0 80')+gem(0,-121,10)+pair(shards(6,-93,16,.46)),1,1,-3);
 const axe=g(-67,145,p('M-2 47 -3 -110 3 -110 2 47Z',3)+
    p('M-1 -92 -17 -105 -26 -122Q-46 -79 -25 -54L-19 -71 1 -80 17 -75 28 -81 18 -98Z',2)+
    p('M-26 -122Q-46 -79 -25 -54L-24 -66Q-35 -88 -23 -112Z',3)+gem(0,-87,6),.92,.92,-4);
 const shield=g(63,137,dot(0,0,43,3)+dot(0,0,39,0)+dot(0,0,35,2)+
    seq(12,i=>g(0,0,p('M-4 -26 0 -38 4 -26 0 -14Z',i%2?1:3)+dot(0,-40,1.3),1,1,i*30))+
    dot(0,0,16,3)+dot(0,0,11,0)+gem(0,0,10),.83,1,-11);
 const kilt=pair(p('M0 127 25 122 40 163 27 155 28 172 10 163 0 180Z',2)+
   l('M10 134 20 159 24 162 20 137M25 134 31 150M3 140 3 166'));
 function human(head,shoulder,tool,clothing=kilt,extra='',back=cape,front=torso){
  return back+boots+clothing+pair(arm)+front+belt+shoulder+head+tool+extra;
 }
 const flame=p('M0 0Q-18 -9 -10 -21L-7 -15Q1 -27 -1 -40Q13 -31 7 -19L14 -25Q17 -6 0 0Z',4)+p('M0 -1Q-6 -5 2 -21L6 -10Z',8);
 const orb=g(70,119,flame,1.07)+glow(star(70,111,9));
 const ribcage=p('M-4 52 4 52 4 143 -4 143Z',3)+seq(7,i=>g(0,67+i*8,pair(p('M0 1Q14 -8 32 -3L30 9 26 3 9 2 1 8Z',3)),1-i*.07,1))+
   pair(p('M0 122 24 116 27 130 11 143 3 139 16 130 14 124 1 132Z',3));
 const bones=pair(p('M6 136 18 129 38 180 29 189 22 169ZM29 193 40 186 36 224 44 248 57 260 29 260 32 249 27 227Z',3)+dot(35,186,7)+
   p('M13 59 42 63 39 75 13 64ZM39 73 45 67 52 104 46 107ZM47 110 54 104 71 149 64 152Z',3)+dot(51,106,5)+dot(66,146,7)+
   l('M57 107 72 141M27 197 35 250M29 261 59 263M4 143 26 185'));
 const bandit=human(hood+p('M-14 44 -6 42 12 44 8 56 1 62 -10 54Z',2)+ridge(-7,48,3,1,3,14),fur,blade,kilt,shield,'',
   torso+p('M-32 65 -24 59 26 112 18 118Z',1)+ridge(-15,82,5,6,6,6));
 const mage=human(hood,mantle,staff,robe,orb,cape,torso+pair(l('M24 63 8 114 24 97 37 77')));
 const draugr=human(skull+horns+p('M-18 36 -17 22 0 12 16 22 18 36 0 32Z',2)+p('M0 7 5 27 0 41 -6 26Z',3),mantle,axe,kilt,
   pair(g(24,146,ridge(0,0,4,1,4,10)))+g(0,0,l('M24 46 32 89 19 114M-21 42 -28 67 -23 88')),cape,ribcage+pair(p('M1 63 26 55 40 73 32 86 18 92 14 78Z',2))+gem(0,72,8));
 const vampire=human(face+pair(p('M0 19 18 15 14 45 10 28 0 32Z',0)+p('M3 49 7 49 4 56Z',8)),pair(p('M0 70 20 51 49 20 39 61 56 80 26 71 10 104Z',2)+l('M12 77 35 48 23 72 16 76')),blade,robe,orb,
  pair(p('M22 62 46 53 58 121 91 165 111 231 84 207 85 245 61 217 53 247 20 193Z',6)+l('M77 204 49 141 57 205M48 76 63 148 93 195')));
 const riekling=g(0,66,human(face+pair(p('M10 28 43 10 28 43 15 49Z',2)+p('M6 50 14 40 10 57 4 55Z',8))+shards(2,22,-15,.7),fur,axe,kilt,shield,'',ribcage),1.05,.73);
 const falmer=g(0,23,human(face+pair(p('M11 31 37 12 21 44 14 45Z',3))+p('M-18 41 -17 20 -5 4 14 14 19 37 0 42Z',3)+ridge(-10,25,4,1,4,20),pair(shards(36,75,31)+shards(47,84,50,.72)),blade,kilt,orb,'',torso+ribcage),1,.9);
 const warlock=human(hood+horns+gem(0,22,5),pair(shards(32,72,38)+shards(48,78,58,.61)),staff,robe,orb,cape,ribcage+gem(0,87,13));
 const demon=human(helm+horns+pair(shards(12,27,16,.73)),mantle+pair(shards(30,60,14,.88)+shards(44,65,46,.96)+shards(49,83,66,.75)),blade,kilt,g(0,0,blade,-1,1));
 const antlers=pair(l('M9 36 27 24 38 6M23 27 27 9M34 13 50 4M24 27 41 25 51 17','#abc8f0',3)+dot(40,24,2));
 const forsaken=human(skull+antlers,fur,axe,kilt,g(60,147,shards(0,0,40,1.4)),cape,ribcage+pair(p('M1 69 37 61 23 103 8 113Z',6)));

 // Engrenagens, esferas articuladas e carapaças.
 const gear=(x,y,r)=>g(x,y,seq(12,i=>g(0,0,p('M-3 -13 -3 -21 3 -21 3 -13Z',3),1,1,i*30))+
    dot(0,0,17,2)+dot(0,0,14,0)+seq(6,i=>g(0,0,p('M-2 -14H2L4 0H-4Z',3),1,1,60*i))+dot(0,0,8,3)+gem(0,0,5),r/21);
 const piston=p('M-5 -4 4 -4 5 57 -5 57Z',3)+ridge(-5,14,6,0,5,11)+dot(0,0,8)+dot(0,57,7);
 const engine=pair(p('M0 46 19 39 38 49 45 76 28 112 23 137 0 143Z',2)+p('M6 51 19 44 38 55 37 70 12 77Z',3)+
   l('M7 57 30 65 16 60M32 74 18 117 28 103M20 80 12 82')+ridge(6,115,4,0,6,18))+
   gear(0,89,26)+dot(0,89,14)+gem(0,89,11);
 const machineFace=p('M-22 27 -15 13 0 9 16 14 22 27 16 50 0 62 -16 50Z',3)+
   pair(p('M1 29 18 24 15 40 9 49 0 56Z',2)+p('M4 30 15 30 9 39 4 36Z',0)+eye(9,34,.76)+l('M9 16 8 24 19 22M5 41 11 44 4 48'))+
   p('M0 5 5 25 0 44 -5 25Z',4)+gem(0,22,4);
 const machineLeg=pair(g(21,134,piston,1,1,-14)+g(36,190,piston,1,1,-8)+gear(34,188,16)+
   p('M20 199 33 207 51 194 50 242 66 259 66 269 29 269 28 242Z',2)+p('M28 219 38 208 44 247 33 250Z',3)+ridge(32,255,3,0,5,29));
 const centurion=g(0,6,machineLeg+pair(g(44,59,piston,1.4,1,-18)+gear(61,113,16)+g(67,119,piston,2,1.13,-11)+gear(80,184,15)+
   p('M24 50 31 18 27 9 45 9 39 18 44 56Z',2)+ridge(31,31,4,0,4,9))+
   p('M-96 131 -56 140 -52 176 -62 196 -103 184Z',3)+ridge(-95,143,6,1,7,37)+
   p('M69 181 63 208 51 228 94 208 108 170 95 156 86 186Z',3)+
   engine+pair(gear(45,63,22)+p('M13 54 27 31 63 40 73 70 47 53Z',3)+l('M25 46 55 43 62 57'))+machineFace+gear(0,139,17),1.02);
 const sphere=g(0,16,
   dot(0,201,60,2)+dot(0,201,55,3)+pair(p('M0 149 36 167 49 197 35 228 0 252 17 214 13 186Z',2)+
    l('M8 245 27 206 18 158M26 170 35 208 29 225'))+gear(0,200,36)+
   pair(g(32,71,piston,1,.9,-35)+gear(67,116,12)+g(63,119,piston,1,.76,-11))+
   engine+g(0,7,machineFace,.87)+gear(38,65,17)+gear(-38,65,17)+g(12,20,blade,.88)+
   g(70,151,p('M-20 -14 -12 -22 0 -14 10 -23 22 -11 2 45Z',3)+gem(0,0,9)));
 const spiderLeg=p('M0 0 30 -24 47 -21 58 51 42 10 35 -5 2 15Z',2)+
   p('M0 0 27 -30 47 -21 31 -17 9 7Z',3)+l('M45 -14 53 31M10 -3 31 -15');
 const dwemer=g(0,150,pair(g(22,-24,spiderLeg,1.17,1.35,8)+g(28,2,spiderLeg,1.02,1.48,18)+gear(65,-52,12))+
    dot(0,-7,52,3)+dot(0,-7,48,2)+gear(0,-19,37)+
    pair(g(23,14,spiderLeg,.93,1.38,30)+gear(53,6,13)+p('M13 5 22 34 7 68 8 39 0 30Z',3))+g(0,-18,machineFace,.93));
 const ballista=g(0,155,pair(g(23,1,spiderLeg,1.12,1.36,11)+g(24,25,spiderLeg,.85,1.34,16)+gear(52,1,16))+
   gear(0,17,30)+pair(p('M-1 0 48 -12 99 -2 108 -16 87 -29 34 -34 -2 -13Z',2)+p('M3 -7 39 -30 87 -26 65 -19Z',3)+l('M0 36 103 -10')+
   gear(90,-16,10))+p('M-10 37 -7 -72 -19 -62 0 -109 19 -62 7 -72 10 37Z',3)+l('M0 -104 0 14')+gear(0,0,18));

 // Criaturas etéreas, elementais e colossos.
 const bolt=p('M0 0 14 -29 4 -26 12 -60 -15 -16 -4 -17 -18 18Z',4);
 const ice=g(0,6,pair(shards(41,84,18,1.8)+shards(48,99,42,1.8)+shards(24,62,9,1.4)+
    g(28,242,shards(0,0,5,2.78),1.23)+p('M9 257 16 244 24 220 37 205 48 239 55 262Z',2)+
    p('M32 58 54 71 70 124 80 165 61 185 43 126Z',3)+shards(69,165,-11,1.9)+shards(80,174,14,1.28)+
    p('M48 166 54 202 62 190 69 207 84 181 72 159Z',4))+
    p('M-53 66 0 45 52 63 26 146 0 172 -31 133Z',2)+pair(shards(19,135,18,2.23)+shards(27,110,25,1.9))+
    shards(0,153,0,1.95)+g(0,14,helm,.91));
 const fire=g(0,9,
   pair(g(15,260,flame,.94,2.25,9)+g(39,205,flame,.82,1.7,9)+g(51,114,flame,1,2.5,16))+
   p('M0 42 -34 64 -17 98 -24 145 -4 206 5 166 11 217 30 140 17 101 36 63Z',6)+
   pair(p('M27 61 43 68 53 119 71 87 65 131 48 139 28 104Z',2)+g(73,97,flame,.92,1.5)+glow(star(73,85,8))+
     p('M1 82 28 69 14 104 21 132 2 174Z',4))+
   g(0,60,flame,1.45,1.56)+face+gem(0,121,8));
 const rock=p('M-19 -7 3 -21 18 -10 22 11 2 20 -18 10Z',2)+p('M-18 -7 3 -21 1 -3 -18 10Z',3)+l('M2 -4 18 -10M2 -4 2 20');
 const storm=g(0,11,pair(g(22,187,bolt,.9,1.7,13)+g(58,129,bolt,.9,1.37,-8)+g(13,215,rock,.56)+g(24,176,rock,.82)+
   g(37,129,rock,.6)+g(64,115,rock,.69)+g(49,67,rock,1.2)+g(79,153,rock,.94)+g(53,164,rock,.3))+
   g(0,114,rock,1.49)+g(0,83,rock,1.52)+g(0,27,rock,.9)+glow(star(0,37,10)+star(0,105,22)+star(0,252,6))+
   l('M-23 177 10 215 5 230 0 252 11 232 7 221 32 176M-51 111 -28 91 -42 62M17 29 36 42 21 81','#acd5ff',2));
 const wraith=p('M-35 84Q83 26 83 112Q82 161 -23 172Q-98 197 -8 252Q-98 211 -58 168Q-42 149 19 128Q68 99 -35 84Z',6)+
   seq(9,i=>g(-8+Math.sin(i*.4)*74,74+i*11,shards(0,0,8+15*i,1.1-i*.052)))+
   seq(6,i=>shards(-27-35*Math.sin(i*.55),171+i*12,-70-i*12,.8-i*.06))+
   p('M-21 59 -61 62 -96 94 -59 94 -39 103 -12 72Z',4)+p('M-87 95 -65 115 -27 101 -56 103Z',3)+
   p('M-68 92 -60 111 -60 89 -54 92 -44 102 -45 90Z',8)+eye(-61,80,1.28)+
   l('M-38 75Q133 98 -27 160Q-92 183 -24 242');
 const ghost=cape+robe+pair(g(3,-7,arm,1.1,1)+p('M26 81 54 124 89 129 64 161 57 213 55 173 40 198 31 155Z',6)+
    l('M14 221 18 262 44 277M27 229 43 248 55 249'))+torso+hood+g(0,11,skull,.66)+belt+glow(gem(0,111,7));
 const brute=pair(
   p('M4 135 40 150 63 208 45 250 65 262 40 272 21 262 28 221 16 193 0 172Z',2)+
   p('M0 39 51 44 78 74 80 109 96 145 104 200 96 210 86 204 77 218 64 198 71 169 46 121 35 96 39 170 0 184Z',2)+
   p('M8 59 42 52 68 71 72 104 53 94 31 77 14 91Z',3)+
   l('M32 92 21 118 26 151M42 177 54 209 34 232M83 132 91 170 81 188M95 194 89 204M78 197 77 212M43 259 52 268')+
   seq(5,i=>g(9+i*6,83+i*4,p('M-4 -7 4 -10 7 18Z',2))));
 const hide=pair(p('M0 85 24 65 42 91 31 126 26 113 23 143 14 135 7 167 0 153Z',5)+
   p('M42 63 67 66 73 96 94 141 78 129 86 151 60 124 50 93Z',2)+
   l('M6 96 12 114 20 103 25 118 33 89M7 125 10 146 15 125M68 97 75 120 62 111M81 151 77 182 91 159 91 179M18 171 40 196 31 201 38 205 34 211M28 220 41 216 32 239 44 229M27 254 39 248M25 261 31 266M34 259 42 265M41 255 50 262'));
 const troll=brute+hide+fur+g(0,14,face,1.48,1.32)+pair(p('M3 91 16 75 24 52 23 87 18 78 21 99 7 109Z',2)+
   p('M7 74 14 57 15 80Z',8))+gem(0,49,5)+ridge(-8,99,5,2,6,13);
 const giant=g(-3,4,human(face+pair(p('M4 51 14 44 8 72 3 64 0 82 0 53Z',3)),fur,'',kilt,'','',
    p('M-16 51 -42 71 -23 123 0 129 21 122 43 71 13 50Z',2)+pair(l('M2 85 28 78 30 72M2 93 22 87M2 107 19 100M1 73 3 111'))+
    p('M29 59 37 69 -23 128 -24 112Z',1)),1,1.04)+
    g(-69,154,p('M-5 50 -5 -49 -18 -67 -25 -109 -18 -128 3 -131 16 -115 21 -84 8 -56 4 41Z',2)+
    l('M-14 -119 -8 -78 0 -57 3 -116M11 -113 9 -86')+ridge(-16,-74,4,2,6,30),1,1,-6);
 const crone=g(0,33,robe+pair(seq(8,i=>g(27+i*4,68+i*5,p('M0 0Q31 39 50 113L32 98 31 109Q13 63 0 0Z',i%2?2:5)+l('M7 17 36 92'),.93,1.1,15-i*4))))+
   g(0,33,torso)+g(0,40,hood)+p('M-6 84 10 80 -9 101Z',3)+g(0,28,antlers)+g(-1,56,staff,.8,.81);
 const spriggan=pair(p('M1 64 16 58 36 70 54 136 69 165 48 152 43 167 40 126 23 91 12 130 26 166 24 199 34 254 53 268 23 263 9 211 11 177 0 151Z',6)+
   l('M5 124 16 161 13 186 28 251M20 140 35 157 44 155M42 127 65 102 71 73M56 112 77 102 82 90M69 164 88 131M20 89 43 59 50 34M37 68 61 59','#bbdaff',2)+
   seq(4,i=>g(41+i*7,68+i*13,p('M0 0Q0 -17 13 -25Q18 -9 0 0Z',3),.8))+
   shards(22,99,41,.9)+shards(12,119,25,.86))+g(0,12,face)+g(0,6,antlers,1.3)+gem(0,88,11);
 const wolfHead=pair(p('M0 30 14 26 33 5 29 41 43 57 26 55 34 70 14 64 3 82 0 83Z',2)+
   p('M2 45 27 22 21 40 32 51 17 47 11 57 7 51Z',3)+eye(11,49,1.08)+p('M0 56 12 65 9 82 0 86Z',1)+p('M5 72 11 69 8 82Z',8))+dot(0,67,5,0);
 const were=brute+hide+pair(p('M12 37 59 28 53 41 71 42 96 91 70 73 76 93 54 76 35 99 31 81 13 113Z',2)+
   l('M36 43 52 45 69 63 47 55 55 68M16 73 19 95 38 71')+
   seq(3,i=>p('M'+(72+11*i)+' 196l-6 29 12 -14Z',3)))+wolfHead+g(0,8,gem(0,110,6));

 // Quadrúpedes em perfil, pernas em planos separados e caudas específicas.
 const nearLeg=p('M-12 -17 12 -3 9 33 1 60 1 86 -6 92 -29 92 -25 84 -14 81 -15 51 -9 39 -19 3Z',2)+
  p('M-14 4 4 18 -3 39 -12 52 -6 37Z',3)+l('M-11 55 -6 79 -14 84M-19 85 -20 91M-12 86 -12 90');
 const rearLeg=p('M-23 -11 7 -22 18 -2 17 21 8 32 17 51 9 81 2 91 -16 91 -12 84 -3 80 1 60 -18 34 -25 5Z',2)+
   p('M-14 -2 8 -12 3 23 -10 34Z',3)+l('M-20 3 -16 23M-6 40 9 56 3 79M-6 86 -8 91');
 function four(head,tail,size=1,bulk=1){
   return g(0,143,tail+
    g(-25,2,nearLeg,.74,.94,-16)+g(35,3,rearLeg,.9,.94,-19)+
    g(0,0,p('M-66 -26 -37 -49 -11 -40 37 -38 63 -44 81 -26 73 14 40 22 10 15 -16 30 -46 22 -59 10Z',2)+
    p('M-54 -25 -34 -43 -11 -35 43 -33 65 -39 77 -25 60 -19 31 -25 -20 -17Z',3)+
    l('M-31 -18 -15 4 -14 20M-20 -20 -3 1 0 13M-10 -19 12 -5 15 10M6 -22 20 -11 38 -15'),1,bulk)+
    g(61,-7,rearLeg,1.14,1.11)+g(-38,0,nearLeg,1,1.02,2)+head,size);
 }
 const snout=p('M-67 -41 -55 -67 -41 -46 -26 -56 -16 -28 -26 -9 -17 1 -28 1 -24 16 -44 5 -55 14 -73 3 -96 7 -106 -7 -83 -21Z',2)+
    p('M-97 -5 -75 -20 -64 -38 -59 -21 -48 -31 -44 -14 -73 -4Z',3)+p('M-107 -7 -94 -11 -98 -2Z',0)+
    l('M-95 -1 -68 -8 -58 2M-61 -38 -49 -49 -42 -40M-54 -7 -35 6M-48 -15 -28 -6')+eye(-70,-17,1.1);
 const wolf=four(snout,p('M62 -38Q109 -37 103 22L113 35 90 27 81 6 77 9Z',2)+l('M80 -30 98 16 106 23'));
 const cat=four(g(-6,-4,p('M-77 -20 -71 -39 -46 -37 -32 -47 -34 -28 -22 -12 -43 20 -57 9 -86 10 -96 0Z',3)+
   p('M-88 10 -81 47 -78 9 -70 11 -64 37 -63 5Z',8)+
   p('M-84 -5 -67 -24 -43 -22 -50 4 -66 -11Z',2)+eye(-68,-14,1.1)+dot(-92,0,5,0)+dark('M-52 -37 -63 -26M-44 -36 -50 -24M-89 4 -68 1M-61 -1 -45 10')),
   l('M68 -29Q99 -27 98 26T88 52','#95b3d6',6)+l('M68 -32Q103 -28 101 22'),1,1.18);
 const bear=four(g(-59,-14,dot(3,-30,11)+dot(-22,-33,10)+
   p('M-37 -16 -27 -37 4 -39 26 -18 24 11 -6 35 -28 17 -48 18 -51 3Z',2)+
   p('M-46 9 -28 -16 -8 -19 5 4 -13 -2 -22 17 -41 17Z',3)+dot(-46,6,6,0)+eye(-27,-8,1.3)+
   l('M-41 14 -25 10M-7 16 2 24 5 18 16 20'))+
   p('M-44 -36 -42 -59 -10 -76 16 -64 12 -58 32 -53 23 -46 40 -31 20 -37 16 -23 -12 -42 -19 -29Z',2)+
   l('M-26 -53 -10 -67 10 -60 -7 -59 12 -46M26 -21 35 -4 40 -14 45 -5'),'',1.05,1.55);
 const mammoth=g(0,133,
    pair(g(39,12,nearLeg,1.5,1.06))+
    p('M-61 -35Q-54 -89 -7 -85L32 -71Q88 -70 95 -13L88 47 73 29 64 53 45 36 17 56 -11 33 -44 47Z',6)+
    g(83,23,nearLeg,1.21,1)+g(0,18,nearLeg,1.34,1.12)+
    p('M-54 -69Q-94 -51 -83 -14L-82 69Q-103 91 -104 53Q-117 94 -92 100Q-60 101 -59 62L-53 5 -22 11 -13 -56Z',2)+
    p('M-36 -47Q21 -80 7 -2L-14 24 -36 12 -45 -17Z',3)+
    p('M-66 -4Q-92 32 -109 -34Q-104 56 -54 0ZM-53 1Q-46 77 -104 8Q-43 110 -40 5Z',8)+
    l('M-73 10 -70 68 -83 88M-41 -36 -11 -47 -8 -17 -21 9M16 -62 26 -41 18 21M35 -44 37 28 46 -3 54 17 67 -46M69 4 71 22 82 0')+
    ridge(-81,23,7,0,6,14)+eye(-65,-23,1.3));
 const rat=g(0,166,l('M39 18Q93 51 104 -6T82 -72Q66 -114 31 -88','#98b4d2',5)+
   p('M-97 25 -62 -7 -23 -19Q51 -93 69 4L51 39 -34 39 -72 32Z',2)+
   g(49,11,rearLeg,1.15,.54)+g(-37,20,nearLeg,.72,.44)+
   dot(-42,-15,18,3)+dot(-42,-15,12,1)+p('M-82 23 -74 40 -69 23Z',8)+dot(-96,24,4,0)+eye(-66,7,1.3)+
   l('M-87 18 -109 8M-84 24 -110 29M-83 29 -107 44M-31 -3 -16 19 -11 12 1 23 0 -1 16 9M-24 -13 24 -35 49 -30'));
 const arthropod=pair(seq(4,i=>g(19,12-12*i,p('M0 0 32 -22 54 -38 74 -16 78 39 68 -8 50 -25 31 -9 0 13Z',2)+
    p('M10 0 51 -33 31 -10Z',3)+dot(52,-31,5)+shards(52,-32,42,.45),.93,1.24,31-i*20)));
 const spider=g(0,150,arthropod+dot(0,-32,45,2)+pair(shards(14,-30,23,1.34)+shards(28,-13,46,.95))+
    dot(0,14,33,5)+pair(p('M8 28 30 30 19 73 17 46Z',3)+gem(9,15,7)+gem(22,10,4)+dot(14,1,3)));
 const chaurus=g(0,144,p('M-33 5Q-61 -125 18 -122L59 -95Q13 -107 13 -39L32 18Z',2)+
    seq(6,i=>g(-16+Math.cos(i)*8,-87+i*17,p('M-25 -7 6 -17 25 -5 17 17 -15 10Z',3)+shards(-19,2,-56,.7),.76+i*.08))+
    g(0,25,arthropod,.82,.87)+dot(0,32,39,2)+pair(p('M22 39 54 72 24 110 7 117 31 77 9 55Z',3)+eye(18,31,1.5)+shards(30,25,46,1.04))+gem(0,15,7));
 const crab=g(0,159,pair(seq(3,i=>g(19,10+i*5,spiderLeg,1.2,.8,10+i*18))+
    p('M43 2 81 -8 109 -44 89 -83 86 -49 62 -72 65 -33 34 -13Z',3)+
    p('M60 -19 87 -33 94 -54 99 -44 86 -19Z',1))+
    p('M-53 -14 -37 -35 0 -44 38 -36 53 -13 43 22 0 38 -44 23Z',2)+
    pair(p('M3 18 7 -36 35 -26 49 -10 32 8Z',3)+gem(20,8,6)+l('M5 27 29 14 41 19M10 -20 22 -12 38 -16')));

 // Treze máscaras e vestes simbólicas. Cada selo tem uma silhueta e uma escola visual.
 function priest(n){
   const type=[3,1,2,0,2,0,3,1,3,2,0,1,2,3][n];
   const signs=[flame,shards(0,0,-16)+shards(-11,2,-46,.67)+shards(10,1,4,.72),bolt,
      p('M8 -48Q-36 -39 -21 -11Q-7 10 14 -8Q-20 -1 8 -48Z',6)+gem(0,-19,9)];
   const crowns=[
    horns+shards(0,20,0,.45),
    pair(l('M5 18 18 9 21 28 34 23 28 40','#e8f8ff',3))+gem(0,18,7),
    pair(shards(10,30,24,.82)+shards(20,39,52,.6)),
    pair(p('M12 34 16 6 36 33 51 24 39 50Z',3))+gem(0,19,6),
    pair(p('M9 28 39 2 27 39 15 44Z',3)+gem(23,27,4)),
    pair(g(17,34,flame,.67,.8,25))+g(0,28,flame,.65,.7),
    antlers+g(0,10,gem(0,12,6)),
    pair(p('M7 25 27 10 56 12 31 19 47 26 24 33 39 41 15 40Z',3)),
    pair(p('M5 18Q40 4 31 32L15 51 21 23Z',2)+l('M8 42Q35 49 23 77Q10 87 20 94','#d9ebff',4)),
    p('M0 0 16 23 0 31 -16 23Z',3)+pair(dot(24,32,8,3)),
    pair(g(18,47,flame,.83,1,39)+shards(7,36,9,.8)),
    pair(seq(3,i=>shards(9+i*8,32+i*8,12+i*22,.84-i*.1))),
    pair(g(13,36,bolt,.6,.58,12)+l('M16 45 41 7 28 40 48 25','#bbe7ff',2)),
    pair(p('M10 23 16 2 26 26 45 13 29 40 15 49Z',3)+l('M21 27 29 31 20 35'))+gem(0,15,7)
   ];
   const aura=g(0,74,'<g fill="none" stroke="#86b6fa" opacity=".55"><circle r="62"/><circle r="68" stroke-dasharray="1 4"/>'+
     seq(6+n%5,i=>g(0,0,l('M-5 -56 0 -68 5 -56 0 -61Z','#a7cfff'),1,1,i*360/(6+n%5)))+'</g>');
   const maskShape=[
     'M0 13 18 22 20 43 11 50 6 68 0 72',
     'M0 16 20 25 15 38 20 46 9 47 3 62 0 64',
     'M0 10 19 23 16 48 8 61 0 65',
     'M0 12 15 22 23 41 11 57 0 70'
   ][n%4];
   const mask=pair(p(maskShape+'Z',n%2?3:2)+p('M0 36 18 29 13 43 5 46Z',0)+eye(9,39,1.18)+
      p('M0 40 7 51 1 64Z',n%2?2:3)+l('M4 20 14 27 6 30M16 45 10 49 6 58'))+
     crowns[n]+gem(0,29,3.5);
   const costume=[
     pair(p('M13 68 33 49 63 58 45 70 50 89 32 76 18 105Z',3)+ridge(30,68,4,2,4)),
     fur+pair(shards(32,70,53,.84)),
     mantle+pair(l('M10 68 22 96 39 77 49 94','#c4e0ff',2)+gem(44,78,6)),
     pair(seq(4,i=>g(21+i*6,51+i*6,p('M0 0 18 -11 12 19 4 32Z',i%2?2:3))))
   ][n%4];
   const spell=g(71,126,signs[type],1.2,1.1,-8)+glow(star(72,103,10));
   const focus=g(-68,145,p('M-2 113 -3 -87 -12 -100 -22 -122 -3 -106 1 -91 15 -126 13 -100 3 -88 2 104Z',3)+
     g(0,-97,signs[(type+1)%4],.7,.7)+gem(0,-107,6)+ridge(-4,-78,6,0,5,9),1,1,-4+n%5*2);
   const vest=pair(g(15,144,p('M0 0 15 12 17 58 30 93 14 79 11 96 1 53Z',n%2?6:2)+
     l('M6 15 10 52 20 73M1 34 15 26'),1,1,-(n%4)*6))+
     seq(3+n%3,i=>gem(0,149+14*i,6-i*.65));
   const robes=g(0,8,cape,1+(n%4)*.09,1.08)+g(0,4,robe,1,1.05)+vest;
   return aura+g(0,0,robes+pair(arm)+(n%3===1?ribcage:torso)+belt+costume+focus+spell+hood+(n===9?skull:mask),n%2?-1:1,1);
 }
 // Gravuras da 2.2. Uma matriz por classe, com equipamentos e silhuetas próprios.
 const scaleMail=pair(seq(5,j=>g(0,j*5,seq(4,i=>g(4+i*5,89,p('M-3 0 3 0 3 3 0 6 -3 3Z',2))),1,1,-14)));
 const platesArm=pair(seq(4,i=>g(35+i*2,57+i*7,p('M-9 2 6 -3 17 3 21 15 9 8 -4 11Z',3)+dark('M-4 5 6 1 15 6')+dot(9,4,1.4))));
 const surcoat=pair(p('M0 67 12 56 33 65 23 112 30 160 38 202 15 177 10 204 0 181Z',6)+
   l('M4 78 15 111 14 147 29 190M22 75 17 112 21 149 27 166M3 162 9 188 10 166')+ridge(9,83,6,0,5,10));
 const falcon=pair(p('M0 93 7 72 30 67 16 80 26 77 8 93 11 100 0 112Z',3)+dark('M3 91 10 76 20 73M4 97 14 86'))+gem(0,90,6);
 const ward=human(helm+pair(shards(9,25,38,.69)),platesArm+mantle,blade,kilt,
    g(-15,-12,shield,1.08,1.13)+g(59,37,falcon,1.08,1.08,-3),
    g(0,-7,cape,1.3,1.16),torso+scaleMail+falcon);
 const beard=pair(p('M0 51 11 45 14 40 15 60 7 78 6 65 0 84Z',2)+ridge(4,54,5,0,3,7));
 const crossBelt=p('M-38 63 -25 58 27 115 21 124Z',1)+ridge(-27,73,8,6,6,9)+g(0,88,gem(0,0,7));
 const executioner=human(face+beard+horns+p('M-18 35 -19 21 -3 11 17 20 20 36 0 30Z',2)+gem(0,23,5),
    fur+pair(g(35,57,skull,.38)),g(-8,-16,axe,1.03,1.09),kilt,
    pair(seq(3,i=>g(24+i*5,139+i*4,p('M0 0 7 4 8 26 2 19Z',3)))),
    '',torso+scaleMail+crossBelt);
 const quiver=g(25,62,p('M-10 -11 10 -11 7 66 -8 66Z',1)+seq(5,i=>g(i*4-8,0,
    l('M0 2V-43')+p('M0 -25 -3 -31 -3 -43 0 -39 3 -43 3 -31Z',3),1,1,i*6-12)),1,1,29);
 const bow=g(-67,147,p('M-19 -97Q22 -82 5 -25L3 20Q26 71 -27 107Q9 68 -2 30L-4 -21Q7 -76 -19 -97Z',3)+
   l('M-19 -97 -27 107M-7 -83Q12 -63 0 -25M-18 94Q15 64 2 27')+ridge(-4,-10,6,0,4,7)+pair(g(-2,24,gem(0,0,4))));
 const scout=human(hood+g(0,12,face,.77),fur,bow,kilt,
   g(66,147,l('M0 -72V71')+p('M-4 -65 0 -82 4 -65Z',3)+ridge(-4,54,5,0,4,8),1,1,20),
   quiver+g(0,10,cape,.78,.8),surcoat+crossBelt);
 const knives=pair(g(66,149,p('M-2 -18 2 -18 3 6 13 3 10 11 4 12Q13 53 -9 78Q-1 49 -5 13L-14 9 -11 4 -3 8Z',3)+l('M0 14Q5 48 -6 68')+gem(0,9,4),1,1,-22));
 const shadow=human(hood+p('M-16 41 0 45 15 41 12 55 0 67 -14 56Z',1)+ridge(-9,51,3,2,4,14),
   pair(p('M0 66 38 46 52 61 8 89 0 83Z',5)+ridge(17,69,4,6,-4,9)),knives,kilt,
   g(0,4,crossBelt,-1,1),p('M-28 64Q-30 112 -96 152L-58 140 -90 182 -51 160 -61 186 23 126Z',6),surcoat+crossBelt);
 const nimbus=(n,r)=>'<g fill="none" stroke="#97c5ff"><circle r="'+r+'"/><circle r="'+(r+4)+'" stroke-dasharray="1 3"/>'+
   seq(n,i=>g(0,0,g(0,-r,p('M0 -8 3 0 0 6 -3 0Z',3)),1,1,360*i/n))+'</g>';
 const hymnal=pair(p('M5 67 20 51 52 46 44 58 59 55 41 72 17 84Z',3)+
   seq(4,i=>l('M'+(11+i*4)+' 68l18 -11 -5 9 7 -3')));
 const herald=human(hood+g(0,7,face,.82)+pair(p('M0 34 18 14 16 29Z',3))+gem(0,28,4),
   hymnal,staff,robe,g(69,103,nimbus(8,23)+glow(star(0,0,20))),
   g(0,66,nimbus(16,54))+cape,surcoat+falcon);
 const lightning=pair(g(71,114,bolt+seq(5,j=>g(0,0,l('M-5 1 -17 -16 -7 -24 -10 -38','#cdf2ff',1.3),1,1,j*67))+star(0,-8,10),.94,.94,8));
 const wizard=human(hood+face+beard+gem(0,21,5),mantle,lightning,robe,seq(6,i=>gem(0,148+i*11,5-i*.45)),
  g(0,94,nimbus(9,70))+cape,surcoat);
 const spellsword=human(helm+pair(p('M9 24 34 4 27 31 16 39Z',3)+l('M13 29 27 15 20 31')),
  platesArm,blade,robe,orb+g(71,103,nimbus(5,26))+g(-68,141,l('M0 -40 -10 -55 4 -71 -6 -87 0 -118','#c7efff',1.7),1,1,-15),cape,torso+falcon);
 const boneChain=pair(seq(5,i=>g(4+i*5,92-i*4,p('M-2 0 -3 10 1 18 3 1Z',3))));
 const death=human(hood+g(0,11,skull,.8),pair(shards(32,77,40,1)+shards(39,77,66,.91)),staff,robe,
  g(68,102,nimbus(7,25)+g(0,-34,skull,.9))+pair(g(15,124,skull,.44)),cape,ribcage+boneChain);
 const caller=human(helm+horns+pair(shards(9,27,12,.78)),mantle+pair(shards(36,77,55,.96)),pair(g(72,103,
    nimbus(3,24)+p('M0 -23 20 11 -20 11Z',5)+gem(0,0,10))),robe,seq(3,i=>g(0,158+i*21,nimbus(4,7))),
    g(0,125,nimbus(12,96))+cape,surcoat+boneChain);
 const classes=[ward,executioner,scout,shadow,herald,wizard,spellsword,death,caller];

 // Conjunto de Miraak. A túnica, o gume e a máscara têm incisões desenhadas à parte.
 const tentacleMask=pair(p('M0 20Q11 19 16 31L14 47 8 53 5 62 0 63Z',3)+
   p('M2 35Q10 36 15 30L12 40 5 42Z',0)+eye(8,38,.7)+
   p('M11 42Q21 43 17 58Q14 69 20 73Q11 72 13 58Q15 46 10 48Q4 51 11 63Q13 72 6 79Q9 70 5 62Q1 48 8 44Z',2)+
   l('M3 23 12 29 4 31M16 49Q18 52 15 61M7 49Q3 53 8 64')+
   seq(4,i=>l('M'+(3+i*2)+' 33l2 -1')))+
   p('M0 18 4 30 1 41 4 50Q1 57 3 64L0 73 -3 62 -4 49 -1 40 -4 28Z',3)+dark('M0 24V38M0 46V61');
 const raiment=pair(p('M0 55Q26 44 41 67L25 115 30 150Q46 212 59 251L38 242 28 254 12 241 0 259Z',6)+
   p('M6 117Q24 165 24 225L17 248 4 233Z',5)+
   seq(4,i=>g(i*4,0,l('M16 150Q27 209 40 232L33 230 30 237','#a0b4cd',.66)))+
   l('M3 130 8 223 17 237 21 221M20 154 30 187 33 202')+
   seq(8,i=>g(0,3*i,p('M0 103 22 94 23 101 0 108Z',2)))+
   p('M0 130 8 124 13 221 0 248Z',2)+l('M3 133 9 217 2 235')+
   seq(8,i=>g(0,139+10*i,l('M0 0 5 4 0 8'))));
 const collar=pair(p('M0 71Q10 49 27 48Q48 50 58 78L44 72 35 87 29 72 0 107Z',2)+
   seq(6,i=>g(0,i*4,l('M1 80Q22 48 31 54L49 64 38 60 34 68','#d5e7ff',.65)))+
   p('M0 93 11 79 29 69Q20 91 0 102Z',1)+ridge(4,90,6,3,-2,6));
 const abyss=g(-67,147,p('M-3 -19 3 -19 3 9Q22 -1 20 -14Q28 10 5 20Q13 63 -9 125Q-4 79 -7 25Q-26 21 -20 1Q-15 14 -4 9Z',2)+
   p('M-6 19Q-9 73 -9 125Q-1 67 0 18Z',3)+
   seq(11,j=>g(4-j*j*.078,23+j*7,p('M-3 0Q3 1 10 -6L2 6 -2 8Z',2)+dot(0,2,1,8),1-j*.038,1))+
   l('M-6 15Q3 28 -8 104M-13 12Q-9 19 4 15')+gem(0,14,5),1,1,14);
 const gauntlets=pair(seq(6,i=>g(51+i*2,111+i*5,p('M-7 3 10 -6 13 1 -6 9Z',2)+l('M-4 5 10 -2')))+
   g(65,148,p('M-10 -6 4 -10 12 0 10 7 3 13 -6 7Z',2)+ridge(-3,1,4,2,2,9)));
 const miraak=g(0,0,cape,1.23,1.1)+boots+pair(arm)+raiment+collar+belt+gauntlets+abyss+
   p('M0 5Q-19 7 -24 36L-32 56 -16 66 0 70 18 66 30 53 20 22Q12 5 0 5Z',6)+
   pair(p('M0 15Q15 15 20 46L14 55 0 65Z',0)+l('M2 11Q20 13 24 49L18 57'))+tentacleMask;
 const plates=[bandit,mage,riekling,draugr,bones+ribcage+skull+blade,vampire,falmer,chaurus,warlock,demon,
   dwemer,sphere,ballista,centurion,fire,ice,storm,wraith,giant,bear,troll,wolf,cat,spider,crab,rat,
   priest(13),forsaken,ghost,g(0,0,crone,.91,1),spriggan,were,mammoth,...classes];
 const dust=seq(26,i=>star(Math.cos(i*7)*(70+Math.sin(i*.61)*28),20+i*10,1.1+(i%4)));
 return (i,n=-1)=>{
   const art=n===8?miraak:n>=0?priest(n):plates[i];
   return '<svg viewBox="-125 -6 250 304" class="etch'+(i===26?' iconografia':'')+'" aria-hidden="true" stroke="#bdd2f4" stroke-width=".87" stroke-linecap="round" stroke-linejoin="round">'+
    '<g class="stardust">'+dust+'</g><ellipse cx="0" cy="274" rx="83" ry="9" stroke="#9abaff55" fill="none"/>'+
    '<ellipse cx="0" cy="274" rx="65" ry="4" stroke="#aad5ff55" fill="#aecbff0c"/>'+
    '<g class="bodyArt">'+art+'</g></svg>';
 };
})();
