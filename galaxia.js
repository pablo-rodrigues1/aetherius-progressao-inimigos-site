/* A névoa é uma textura de poeira em espirais logarítmicas. As estrelas
   orbitam em volume, com a mesma projeção do disco no CSS. */
(() => {
  const sky = document.querySelector('.space');
  const field = document.querySelector('#stars');
  const veil = document.querySelector('#dust');
  const canvas = document.querySelector('#spiral');
  const disk = document.querySelector('.disk');
  const emblem = document.querySelector('.core');
  const glints=document.createElement('div');
  glints.className='glints';
  field.after(glints);
  for(let i=0;i<42;i++){
    const point=document.createElement('i');
    point.style.cssText='left:'+(i*61.87%100)+'%;top:'+(i*31.17%92)+'%;animation-delay:-'+(i%17)+'.2s;animation-duration:'+(2.7+i%5)+'s';
    glints.append(point);
  }
  const control = document.querySelector('#motion');
  const motion = matchMedia('not all');
  const small = matchMedia('(max-width:800px)');
  let seed = 112358;
  const random = () => (seed = (1664525*seed + 1013904223) >>> 0)/4294967296;
  const points = [[343,52],[422,96],[485,79],[507,141],[570,173],[590,105],[823,475],[905,454],[947,517],[880,566],[773,451],[732,502]];
  document.querySelector('#beacons').innerHTML = points.map(([x,y],i) =>
    i%5===2 ? '<use href="#star" width="12" height="12" x="'+(x-6)+'" y="'+(y-6)+'"/>' :
      '<circle cx="'+x+'" cy="'+y+'" r="'+(i%2?1.35:1)+'"/>').join('');

  let width,height,scale,cx,cy,radius,roll,tilt,count;
  let gl,program,buffer,frame,visible=true,paused=false,previous=0,time=0;
  let mx=0,my=0,dx=0,dy=0;
  const vert = `
    attribute vec4 star;
    uniform vec2 center,viewport,drift;
    uniform float radius,turn,tilt,roll,dpr;
    varying vec3 light;
    void main(){
      float beat=turn*13.+star.y*5.;
      float angle=star.y+turn*(1.+.21*step(.08,abs(star.z)))+.021*sin(beat+star.x*11.);
      float r=star.x+.012*sin(beat*1.4+star.z*24.);
      vec3 p=vec3(r*cos(angle),r*sin(angle),star.z+.009*sin(beat+star.z*55.));
      float depth=p.y*sqrt(1.-tilt*tilt)+tilt*p.z;
      vec2 local=vec2(p.x,p.y*tilt-p.z*sqrt(1.-tilt*tilt));
      float c=cos(roll),s=sin(roll);
      vec2 screen=center+radius*(mat2(c,s,-s,c)*local+drift*depth*.025);
      gl_Position=vec4(screen/viewport*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
      float lum=star.w*(.75+.34*sin(beat*2.1+star.x*91.+star.w*27.));
      gl_PointSize=(1.25+lum*3.8)*(1.+depth*.27)*dpr;
      light=mix(vec3(.34,.58,1.),vec3(1.),lum)*(.31+lum)*(1.-smoothstep(.66,1.,star.x));
    }`;
  const frag = `
    precision mediump float;
    varying vec3 light;
    void main(){
      vec2 uv=gl_PointCoord-.5;
      float intensity=exp(-dot(uv,uv)*22.);
      gl_FragColor=vec4(light*intensity,intensity);
    }`;
  function source(type,code){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,code);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  function createGl(){
    if(gl || motion.matches) return;
    gl=canvas.getContext('webgl',{antialias:false,alpha:true,depth:false,powerPreference:'low-power'});
    if(!gl) return;
    program=gl.createProgram();
    source(gl.VERTEX_SHADER,vert);
    source(gl.FRAGMENT_SHADER,frag);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl=null;return}
    gl.useProgram(program);
    buffer=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    const a=gl.getAttribLocation(program,'star');
    gl.vertexAttribPointer(a,4,gl.FLOAT,false,0,0);
    gl.enableVertexAttribArray(a);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE,gl.ONE);
    for(const k of ['center','viewport','drift','turn','tilt','roll','radius','dpr'])
      uniforms[k]=gl.getUniformLocation(program,k);
  }
  const uniforms={};
  function particles(){
    count=small.matches?6000:26500;
    const data=new Float32Array(count*4);
    for(let i=0;i<count;i++){
      const r=.04+random()*.96;
      const smear=(random()+random()+random()-1.5);
      const angle=3.6*Math.log(.13+r)+.38+(random()<.5?Math.PI:0)+smear*(i%4?.34:3);
      data.set([r,angle,(random()+random()-1)*(i%6?.043:.28),Math.pow(random(),5)],i*4);
    }
    gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  }
  function background(){
    const g=field.getContext('2d');
    g.scale(scale,scale);
    seed=112358;
    for(let i=0;i<width*height/470;i++){
      const x=random()*width,y=random()*height,r=.24+Math.pow(random(),7)*1.15;
      g.globalAlpha=(.14+random()*.83)*(small.matches||x>width*.38?1:.5);
      g.fillStyle=i%4?'#ffffff':'#91bfff';
      if(i%36===0){
        const size=5+random()*18;
        const light=g.createRadialGradient(x,y,0,x,y,size);
        light.addColorStop(0,'#daf1ff');light.addColorStop(.09,'#87b9ffb6');
        light.addColorStop(.27,'#4977bf47');light.addColorStop(1,'#3166fd00');
        g.fillStyle=light;g.fillRect(x-size,y-size,size*2,size*2);
        g.fillStyle='#ffffff';
        if(i%108===0){
          g.beginPath();
          for(let k=0;k<8;k++){
            const a=k*Math.PI/4,l=(k%2?.067:.72)*size;
            g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);
          }
          g.fill();
        }
      }
      g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
    }
  }
  // Pontos de luz estáticos para navegadores sem WebGL e para movimento reduzido.
  function staticStars(){
    const g=field.getContext('2d');
    g.save();
    g.translate(cx,cy);
    g.rotate(roll);
    g.fillStyle='#eef6ff';
    const n=small.matches?3500:16000;
    for(let i=0;i<n;i++){
      const r=.08+random()*.88;
      const a=3.6*Math.log(.13+r)+.38+(random()<.5?Math.PI:0)+(random()-.5)*(i%5?.52:3);
      const x=r*radius*Math.cos(a),y=radius*(r*tilt*Math.sin(a)+.06*(random()-.5));
      const size=.43+1.65*random()**5;
      g.globalAlpha=(1-r**3)*(.35+.65*random());
      g.fillRect(x,y,size,size);
    }
    g.restore();
  }
  function layout(){
    const rect=sky.getBoundingClientRect(),logo=emblem.getBoundingClientRect();
    width=rect.width;height=rect.height;
    cx=logo.x+logo.width/2-rect.x;cy=logo.y+logo.height/2-rect.y;
    scale=Math.min(devicePixelRatio||1,small.matches?1.25:1.6);
    roll=parseFloat(getComputedStyle(sky.parentElement).getPropertyValue('--angle'))*Math.PI/180;
    tilt=parseFloat(getComputedStyle(sky.parentElement).getPropertyValue('--tilt'));
    radius=disk.offsetWidth/2;
    const traces=document.querySelector('#traces');
    traces.style.removeProperty('transform');
    const t=traces.getBoundingClientRect();
    traces.style.transformOrigin=(cx-(t.x-rect.x))+'px '+(cy-(t.y-rect.y))+'px';
    for(const item of [field,canvas]){item.width=width*scale;item.height=height*scale}
    background();
    if(!gl||motion.matches)staticStars();
    if(gl && !motion.matches){
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.uniform2f(uniforms.center,cx,cy);
      gl.uniform2f(uniforms.viewport,width,height);
      gl.uniform1f(uniforms.radius,radius);
      gl.uniform1f(uniforms.dpr,scale);
      particles();
    }
    render();
  }
  function render(){
    if(motion.matches) return;
    const angle=roll+.065*dx+.027*Math.sin(time*.24);
    const inclination=tilt+.085*dy+.036*Math.sin(time*.32);
    const turn=time*.103;
    disk.style.transform='rotate('+angle+'rad) scaleY('+inclination+')';
    veil.style.transform='rotate('+turn+'rad)';
    field.style.transform='scale(1.05) translate('+(dx*8+5*Math.cos(time*.28))+'px,'+(dy*8+4*Math.sin(time*.31))+'px)';
    const traces=document.querySelector('#traces');
    traces.style.transform='translate('+dx*17+'px,'+dy*17+'px) rotate('+time*.026+'rad)';
    glints.style.transformOrigin=cx+'px '+cy+'px';
    glints.style.transform='translate('+(dx*19+13*Math.sin(time*.21))+'px,'+(dy*19+7*Math.cos(time*.21))+'px) rotate('+time*.018+'rad)';
    if(!gl)return;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uniforms.turn,turn);
    gl.uniform1f(uniforms.roll,angle);
    gl.uniform1f(uniforms.tilt,inclination);
    gl.uniform2f(uniforms.drift,dx,dy);
    gl.drawArrays(gl.POINTS,0,count);
  }
  function animate(t){
    const dt=Math.max(0,Math.min((t-previous)/1000,.05));
    time+=dt;previous=t;
    dx+=(mx-dx)*dt*3;
    dy+=(my+Math.min(1,scrollY/height)*.72-dy)*dt*3;
    render();
    frame=requestAnimationFrame(animate);
  }
  function sync(){
    cancelAnimationFrame(frame);
    const reduced=motion.matches;
    control.hidden=reduced;
    canvas.hidden=reduced;
    document.body.classList.toggle('stop',paused||reduced);
    sky.classList.toggle('still',!visible||document.hidden);
    if(reduced){
      for(const el of [disk,veil,field,document.querySelector('#traces')])el.style.removeProperty('transform');
    }else if(visible&&!document.hidden&&!paused){
      previous=performance.now();
      frame=requestAnimationFrame(animate);
    }
  }
  control.onclick=()=>{
    paused=!paused;
    control.setAttribute('aria-label',control.title=paused?'Retomar animações':'Pausar animações');
    control.innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="M6 4v16l14-8Z" fill="white"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>';
    sync();
  };
  document.addEventListener('pauseSky',()=>control.click());
  document.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}
  });
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null});
  canvas.addEventListener('webglcontextrestored',()=>{createGl();layout()});
  motion.addEventListener('change',()=>{createGl();layout();sync()});
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(sky);
  new ResizeObserver(layout).observe(sky);
  createGl();layout();sync();
})();
