import * as T from 'three';

const tau = Math.PI*2;
const polar = (r:number,a:number)=>new T.Vector2(r*Math.cos(a),r*Math.sin(a));

// An equirectangular studio of strip lights gives the turned edges readable reflections.
function studio(){
  const map=document.createElement('canvas');
  map.width=1024;map.height=512;
  const c=map.getContext('2d')!;
  c.fillStyle='#060b16';c.fillRect(0,0,1024,512);
  for(const [x,y,w,h,color] of [
    [0,20,1024,85,'#dbe8ff'],[20,120,125,240,'#ffffff'],[160,135,13,170,'#95c3ff'],
    [225,135,85,110,'#477bc5'],[335,100,98,250,'#fdfdff'],[516,30,15,350,'#fff'],
    [592,25,30,344,'#83bcff'],[681,55,115,300,'#e8f4ff'],[864,112,38,260,'#226aff'],
    [925,72,76,314,'#fff'],[0,395,1024,26,'#85a5df'],[0,433,1024,79,'#dae9fa']
  ] as const){
    c.fillStyle=color;c.fillRect(x,y,w,h);
  }
  const texture=new T.CanvasTexture(map);
  texture.mapping=T.EquirectangularReflectionMapping;
  texture.colorSpace=T.SRGBColorSpace;
  return texture;
}

function buildAssembly(){
  const hub=new T.Group(), bearing=new T.Group(), lock=new T.Group();
  const metal=(color:number,roughness:number)=>new T.MeshStandardMaterial({color,roughness,metalness:.93});
  const titanium=metal(0xe4e9f4,.31), ground=metal(0xf4f8ff,.2), steel=metal(0x909db2,.24);
  const seal=metal(0x1858ed,.35), black=metal(0x3e495d,.33);
  function turned(parent:T.Group,points:number[][],finish:T.Material){
    const lathe=new T.LatheGeometry([...points,points[0]].map(([r,z])=>new T.Vector2(r,z)),112);
    lathe.rotateX(Math.PI/2);
    parent.add(new T.Mesh(lathe,finish));
  }
  function ring(parent:T.Group,r:number,R:number,start:number,end:number,finish:T.Material,b=.025){
    turned(parent,[[r,start+b],[r+b,start],[R-b,start],[R,start+b],[R,end-b],[R-b,end],[r+b,end],[r,end-b]],finish);
  }
  function plate(shape:T.Shape,z:number,depth:number,finish:T.Material,bevel=.022){
    const g=new T.ExtrudeGeometry(shape,{depth,bevelSegments:3,bevelSize:bevel,bevelThickness:bevel,curveSegments:70});
    g.translate(0,0,z);
    return new T.Mesh(g,finish);
  }
  const flange = new T.Shape();
  flange.absarc(0,0,2,0,tau,false);
  const bore=new T.Path();
  bore.absarc(0,0,.81,0,tau,true);
  flange.holes.push(bore);
  // Six bolt holes and rounded weight relief pockets in the milled flange.
  for(let i=0;i<6;i++){
    const angle=i*tau/6,center=polar(1.69,angle);
    const bolt=new T.Path();
    bolt.absarc(center.x,center.y,.155,0,tau,true);
    flange.holes.push(bolt);
    const window=new T.Path();
    const p=(r:number,a:number)=>polar(r,angle+tau/12+a).toArray();
    window.moveTo(...p(1.05,-.10));
    window.quadraticCurveTo(...p(1.54,-.54),...p(1.76,-.28));
    window.absarc(0,0,1.76,angle+tau/12-.28,angle+tau/12+.28,false);
    window.quadraticCurveTo(...p(1.54,.54),...p(1.05,.10));
    window.quadraticCurveTo(...p(.97,0),...p(1.05,-.10));
    flange.holes.push(window);
  }
  hub.add(plate(flange,-.195,.39,titanium,.035));
  // Hollow splined journal, with machined collars and a threaded tail.
  const journal=new T.Shape();
  journal.absarc(0,0,.81,0,tau,false);
  const teeth=new T.Path();
  for(let i=0;i<28;i++){
    for(let k=0;k<4;k++){
      const v=polar(k<2?.559:.626,(i+k/4)*tau/28);
      if(!i&&!k)teeth.moveTo(v.x,v.y);else teeth.lineTo(v.x,v.y);
    }
  }
  teeth.closePath();journal.holes.push(teeth);
  hub.add(plate(journal,-1.62,2.19,steel,.012));
  ring(hub,.62,.873,.22,.59,ground);
  ring(hub,.823,.95,.23,.29,titanium);
  ring(hub,.823,.99,-.35,-.23,ground);
  ring(hub,.816,.845,-1.06,-.35,ground,.01);
  for(let i=0;i<10;i++)ring(hub,.81,.838,-1.61+i*.052,-1.572+i*.052,ground,.012);
  ring(bearing,.85,1.02,-1.06,-.35,ground);
  ring(bearing,1.27,1.48,-1.06,-.35,titanium);
  ring(bearing,1.47,1.49,-.93,-.48,steel,.008);
  ring(bearing,1.018,1.278,-.999,-.41,seal);
  ring(bearing,1.07,1.225,-1.01,-.4,black,.012);
  ring(bearing,1.10,1.195,-1.025,-.382,seal,.009);
  const nut=new T.Shape();
  for(let i=0;i<12;i++){
    const v=polar(1.16,i*tau/12);
    if(i===0)nut.moveTo(v.x,v.y);else nut.lineTo(v.x,v.y);
  }
  nut.closePath();
  const inside=new T.Path();
  inside.absarc(0,0,.87,0,tau,true);
  nut.holes.push(inside);
  lock.add(plate(nut,-1.52,.34,steel,.038));
  ring(lock,.85,1.12,-1.144,-1.06,ground);
  return {hub,bearing,lock};
}

export function hub(canvas:HTMLCanvasElement,initial:number){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  const scene=new T.Scene(),group=new T.Group();
  const camera=new T.OrthographicCamera(-4,4,2.5,-2.5,.1,80);
  camera.position.z=16;
  scene.environment=studio();
  scene.environmentIntensity=.8;
  scene.add(group);
  const {hub,bearing,lock}=buildAssembly();
  group.add(hub,bearing,lock);
  const key=new T.DirectionalLight(0xf5f9ff,2.2);key.position.set(-4,6,2);
  const rim=new T.DirectionalLight(0x296cff,4);rim.position.set(1,-2,-3);
  scene.add(key,rim);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let yaw=-.84,pitch=.18,current=initial,target=initial,frame=0,last=0;
  function paint(){
    group.rotation.set(pitch,-current*.23+yaw,-.27,'YXZ');
    // Keep the entire section visible even when the axis is turned upright.
    const needed=2.1+current*(3*Math.abs(Math.sin(pitch)));
    camera.zoom=Math.min(1,camera.top/needed);
    camera.updateProjectionMatrix();
    hub.position.z=.42+2.35*current;
    bearing.position.z=.42-.42*current;
    lock.position.z=.42-1.96*current;
    renderer.render(scene,camera);
  }
  function resize(){
    const width=canvas.clientWidth,height=canvas.clientHeight;
    if(!width||!height)return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
    renderer.setSize(width,height,false);
    const ratio=width/height,v=Math.max(2.48,4.1/ratio);
    camera.top=v;camera.bottom=-v;camera.right=v*ratio;camera.left=-camera.right;
    camera.updateProjectionMatrix();paint();
  }
  function animate(now:number){
    const dt=Math.min(.07,(now-last)/1000);last=now;
    current+=(target-current)*(1-Math.exp(-7*dt));
    if(Math.abs(target-current)<.002||reduced.matches)current=target;
    paint();frame=current===target?0:requestAnimationFrame(animate);
  }
  function rotate(dx:number,dy:number){
    pitch=Math.max(-1.35,Math.min(1.35,pitch+dy));
    yaw+=dx;paint();
  }
  let drag:{x:number;y:number;id:number}|undefined;
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,id:e.pointerId};
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    rotate((e.clientX-drag.x)*.012,(e.clientY-drag.y)*.01);
    drag.x=e.clientX;drag.y=e.clientY;
  });
  canvas.addEventListener('lostpointercapture',()=>drag=undefined);
  canvas.addEventListener('keydown',e=>{
    const moves:Record<string,[number,number]>={ArrowLeft:[-.22,0],ArrowRight:[.22,0],ArrowUp:[0,-.18],ArrowDown:[0,.18]};
    if(moves[e.key]){e.preventDefault();rotate(...moves[e.key]);}
  });
  new ResizeObserver(resize).observe(canvas);
  resize();
  return {
    reset(){pitch=.18;yaw=-.84;paint();},
    separate(value:number){
      target=value;
      if(!frame){last=performance.now();frame=requestAnimationFrame(animate);}
    }
  };
}
