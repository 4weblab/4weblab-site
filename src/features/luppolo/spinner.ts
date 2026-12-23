import { image, type beers } from './beers';

type Beer = (typeof beers)[number];
type Turn = (angle:number)=>void;

// Orthographic front photograph on the glass, printed stock wrapped around the lathe.
// The fixed light reflections stay in the studio as the cylinder turns.
const radius=273, height=2148;
async function renderer(canvas:HTMLCanvasElement) {
  const T=await import('three');
  const gpu=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-282,282,height,0,.1,2200);
  camera.position.z=1200;
  // Measurements in source-pixel units, from the heel up to the crown.
  const contour=[[10,2147],[215,2143],[251,2132],[270,2102],[275,2060],[274,1990],[273,1041],
    [274,940],[261,875],[235,833],[172,757],[157,717],[144,620],[133,200],[125,162],[133,148],[120,90],[142,78],[127,24],[99,8],[0,6]];
  const geometry=new T.LatheGeometry(contour.map(([x,y])=>new T.Vector2(x,height-y)),128);
  const surface=new T.ShaderMaterial({
    transparent:true,
    uniforms:{glass:{value:null},paper:{value:null},collar:{value:null}},
    vertexShader:`
      varying vec2 uvGlass;
      varying float uTurn;
      varying float shine;
      void main(){
        vec4 pt=modelMatrix*vec4(position,1.);
        uvGlass=vec2(pt.x/564.+.5,pt.y/2148.);
        uTurn=uv.x+.5;
        shine=(modelMatrix*vec4(normal,0.)).x;
        gl_Position=projectionMatrix*viewMatrix*pt;
      }`,
    fragmentShader:`
      uniform sampler2D glass;
      uniform sampler2D paper;
      uniform sampler2D collar;
      varying vec2 uvGlass;
      varying float uTurn;
      varying float shine;
      void main(){
        float z=sqrt(max(0.,1.-shine*shine));
        float y=(1.-uvGlass.y)*2148.;
        vec4 pixel=texture2D(glass,uvGlass);
        float bodyY=(y-1041.-11.*z)/944.;
        float neckY=(y-384.-5.*z)/248.;
        bool mainLabel=bodyY>=0.&&bodyY<=1.;
        if(mainLabel || (neckY>=0.&&neckY<=1.)){
          vec4 ink=mainLabel ? texture2D(paper,vec2(uTurn,1.-bodyY)) : texture2D(collar,vec2(uTurn,1.-neckY));
          ink.rgb=mix(ink.rgb,vec3(.11,.032,.01),.55*pow(1.-z,.9));
          ink.rgb=mix(ink.rgb,vec3(1.),.22*exp(-pow(abs(shine+.55),2.)/.015)+.07*exp(-pow(abs(shine-.72),2.)/.004));
          pixel=ink;
        }
        gl_FragColor=pixel;
      }`
  });
  const model=new T.Mesh(geometry,surface);
  scene.add(model);
  return (photo:HTMLImageElement,label:HTMLImageElement,neck:HTMLCanvasElement):Turn=>{
    const uniforms = surface.uniforms;
    function texture(key:string,source:HTMLImageElement|HTMLCanvasElement){
      uniforms[key].value?.dispose();
      const map=new T.Texture(source);
      map.wrapS=T.RepeatWrapping;
      map.needsUpdate=true;
      uniforms[key].value=map;
    }
    texture('glass',photo);
    texture('paper',label);
    texture('collar',neck);
    return angle=>{model.rotation.y=angle;gpu.render(scene,camera)};
  };
}

// The same cylindrical mapping in 2D for devices with WebGL turned off.
function software(canvas:HTMLCanvasElement,photo:HTMLImageElement,label:HTMLImageElement,neck:HTMLCanvasElement):Turn {
  const g=canvas.getContext('2d')!;
  const scale=canvas.width/564;
  return angle=>{
    g.clearRect(0,0,canvas.width,canvas.height);
    g.drawImage(photo,0,0,canvas.width,canvas.height);
    function wrap(src:HTMLImageElement|HTMLCanvasElement,r:number,y:number,h:number,bow:number){
      const size=Math.round(r*scale);
      for(let x=-size;x<size;x++){
        const f=(x+.5)/size,z=Math.sqrt(1-f*f);
        const u=(.5+(Math.asin(f)-angle)/(2*Math.PI)+2)%1;
        const w=src.width/(2*Math.PI*size*z);
        const left=canvas.width/2+x,top=Math.round((y+bow*z)*scale);
        g.drawImage(src,Math.min(src.width-w,u*src.width),0,w,src.height,left,top,1,Math.ceil(h*scale));
        g.fillStyle='rgba(20,8,2,'+(.55*(1-z))+')';
        g.fillRect(left,top,1,Math.ceil(h*scale));
      }
    }
    wrap(label,radius,1041,944,11);
    wrap(neck,148,384,248,5);
  };
}

export function spinner(zone:HTMLElement,rotate:HTMLButtonElement){
  const canvas=zone.querySelector('canvas')!;
  const still=zone.querySelector('img')!;
  let init: ReturnType<typeof renderer> | undefined;
  let active=0, angle=0, frame=0, turn:Turn|undefined;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function stop(){active++;cancelAnimationFrame(frame);turn=undefined;canvas.hidden=true}
  function draw(value:number){
    angle=value%(2*Math.PI);
    zone.setAttribute('aria-valuenow',String((360+Math.round(angle*180/Math.PI))%360));
    if(turn){turn(angle);canvas.hidden=false}
  }
  async function show(beer:Beer){
    stop();
    draw(0);
    still.alt='Bottiglia di '+beer.name;
    still.src=image(beer.id);
    const id=active;
    const label=new Image();
    label.src=image(beer.id+'-label');
    const neck=document.createElement('canvas');
    neck.width=938; neck.height=248;
    const g=neck.getContext('2d')!;
    g.fillStyle=beer.color;g.fillRect(0,0,938,248);
    g.fillStyle='#160f0c';
    for(const y of [12,229])g.fillRect(0,y,938,6);
    await Promise.all([document.fonts.ready,still.decode(),label.decode()]).catch(()=>{});
    if(active!==id || !label.naturalWidth || !still.naturalWidth)return;
    for(const x of [0,469,938]){
      g.fillStyle='#160f0c';g.beginPath();g.arc(x,124,91,0,Math.PI*2);g.fill();
      g.fillStyle='#fff4d8';g.textAlign='center';g.font='78px "Luckiest Guy"';g.fillText('FDL',x,157,150);
    }
    g.font='80px Arial';g.fillStyle='#160f0c';
    for(const x of [241,697])g.fillText('★',x,150);
    if(canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})){
      const setup=await (init??=renderer(canvas));
      if(active!==id)return;
      turn=setup(still,label,neck);
    }else turn=software(canvas,still,label,neck);
    draw(angle);
  }
  let drag:{x:number;angle:number}|undefined;
  zone.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    cancelAnimationFrame(frame);
    zone.setPointerCapture(e.pointerId);
    drag={x:e.clientX,angle};
  });
  zone.addEventListener('pointermove',e=>{
    if(drag && zone.hasPointerCapture(e.pointerId))draw(drag.angle+(e.clientX-drag.x)*Math.PI/zone.clientWidth);
  });
  zone.addEventListener('lostpointercapture',()=>drag=undefined);
  zone.addEventListener('keydown',e=>{
    if(['ArrowRight','ArrowLeft','Home','End','ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault();cancelAnimationFrame(frame);
      draw(e.key==='Home'?0:e.key==='End'?359*Math.PI/180:angle+(['ArrowRight','ArrowUp'].includes(e.key)?1:-1)*Math.PI/6);
    }
  });
  rotate.onclick=()=>{
    cancelAnimationFrame(frame);
    if(reduced.matches){draw(angle+Math.PI/2);return}
    const start=performance.now(),from=angle;
    function tick(time:number){
      const v=Math.max(0,Math.min(1,(time-start)/2250));
      draw(from+Math.PI*(1-Math.cos(v*Math.PI)));
      if(v<1)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  return {show,stop};
}
