import * as T from '../vendor/three.module.js';
// Tileable procedural PBR textures: albedo, roughness and tangent-space normal.
function material(kind,repeat=1){const n=256, heights=new Float32Array(n*n), seed=kind==='wood'?17:kind==='metal'?31:7;let r=seed;const rnd=()=>((r=(Math.imul(r,1664525)+1013904223)>>>0)/4294967296);const color=new Uint8Array(n*n*4),rough=new Uint8Array(n*n*4),normal=new Uint8Array(n*n*4);const base=kind==='wood'?[125,83,46]:kind==='metal'?[133,149,155]:kind==='asphalt'?[70,77,80]:[153,149,137];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*Math.PI*2,v=y/n*Math.PI*2;let grain=(rnd()-.5)*.15+.035*Math.sin(u*7+Math.sin(v*3))+.025*Math.cos(v*11+u*5);if(kind==='wood')grain+=.14*Math.sin(u*19+Math.sin(v*2)*.9)+.06*Math.sin(u*43);if(kind==='metal')grain*=.35;const seam=kind==='concrete'&&(x<2||y<2)?-.16:0;const h=grain+seam;heights[y*n+x]=h;const i=(y*n+x)*4;for(let c=0;c<3;c++){color[i+c]=Math.max(0,Math.min(255,base[c]+h*145));rough[i+c]=Math.max(0,Math.min(255,(kind==='metal'?105:kind==='wood'?190:230)+h*50));}color[i+3]=rough[i+3]=255;}for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=heights[y*n+(x+n-1)%n]-heights[y*n+(x+1)%n],b=heights[((y+n-1)%n)*n+x]-heights[((y+1)%n)*n+x];const v=new T.Vector3(a*2,b*2,1).normalize();const i=(y*n+x)*4;normal[i]=(v.x*.5+.5)*255;normal[i+1]=(v.y*.5+.5)*255;normal[i+2]=(v.z*.5+.5)*255;normal[i+3]=255;}function texture(data,srgb=false){const t=new T.DataTexture(data,n,n,T.RGBAFormat);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeat);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;}return new T.MeshStandardMaterial({map:texture(color,true),roughnessMap:texture(rough),normalMap:texture(normal),normalScale:new T.Vector2(.45,.45),roughness:1,metalness:kind==='metal'?.85:0,envMapIntensity:kind==='metal'?1.2:.55});}

// The same architectural data drives both visible geometry and collision.
const parts=[];
function part(x,y,z,w,h,d,mat,solid=false){parts.push({x,y,z,w,h,d,mat,solid});}
// Main warehouse: 24 x 18 m, open loading bay facing spawn.
part(-8, -.11,-13,24,.24,18,'concrete',false);
part(-19.8,3,-13,.4,6,18,'concrete',true);part(3.8,3,-13,.4,6,18,'concrete',true);
part(-8,3,-21.8,24,6,.4,'concrete',true);
part(-17,3,-4.2,6,6,.4,'concrete',true);part(-1,3,-4.2,10,6,.4,'concrete',true);
part(-10,5.1,-4.2,8,1.8,.4,'steel',true);
part(-8,6.15,-13,24.6,.3,18.6,'steel',true);
for(const x of [-19.4,-12,-4,3.4]){for(const z of [-21,-13,-5])part(x,3,z,.25,6,.35,'steel',true);part(x,5.75,-13,.25,.4,17.6,'steel');}
for(const z of [-20,-16,-12,-8]){part(-8,5.72,z,23,.22,.28,'steel');part(-8,5.45,z,5,.09,.24,'lamp');}
// Corrugated cladding, framed loading entrance and concrete foundation.
for(let x=-19.5;x<3.8;x+=.46){part(x,4.75,-22.06,.09,2.5,.12,'steel');if(x<-14||x>-6)part(x,4.9,-3.94,.08,2.1,.12,'steel');}
for(const x of [-14,-6])part(x,2.1,-3.9,.24,4.2,.32,'yellow');
part(-10,4.2,-3.9,8.2,.24,.32,'yellow');
// Shelves: real supports and shelves, open aisles.
for(const z of [-18,-12]){for(const x of [-17,-13])for(const dz of [-.8,.8])part(x,1.5,z+dz,.11,3,.11,'blue',true);for(const y of [.45,1.45,2.45]){part(-15,y,z,4.2,.12,1.8,'steel',true);for(const x of [-16.2,-14.6])part(x,y+.34,z,.9,.55,1.1,'wood',true);}}
// Office inside warehouse, with open doorway.
part(.8,1.55,-18, .16,3.1,6,'concrete',true);part(-1.5,1.55,-15,4.6,3.1,.16,'concrete',true);
part(2, .8,-19,1.8,.13,.8,'wood',true);for(const x of [1.3,2.7])part(x,.4,-19,.08,.8,.7,'steel',true);part(2,1.16,-19,.8,.55,.1,'dark');
// Separate workshop with open entrance, windows and roof.
part(17,-.09,-10,16,.2,14,'concrete',false);part(9.2,2,-10,.4,4,14,'brick',true);part(24.8,2,-10,.4,4,14,'brick',true);part(17,2,-16.8,16,4,.4,'brick',true);
for(const x of [11,23]){part(x,.65,-3.2,4,1.3,.4,'brick',true);part(x,3.5,-3.2,4,1,.4,'brick',true);for(const dx of [-1.8,0,1.8])part(x+dx,2.15,-3.2,.12,1.7,.35,'steel',true);}
part(17,3.5,-3.2,8,1,.4,'steel',true);part(17,4.15,-10,16.6,.3,14.6,'steel',true);
for(const x of [12,22]){part(x,.85,-14,3,.18,1,'wood',true);for(const dx of [-1.3,1.3])part(x+dx,.4,-14,.12,.8,.8,'steel',true);part(x,1.2,-14,1.3,.5,.6,'blue',true);}
// Outdoor containers with ribbed sides, loading equipment, curb and barriers.
for(const [x,z,c] of [[-29,3,'red'],[30,-20,'blue'],[30,-10,'red']]){part(x,1.3,z,2.5,2.6,6,c,true);for(let j=0;j<12;j++){part(x-1.29,1.3,z-2.8+j*.5,.10,2.45,.10,'steel');part(x+1.29,1.3,z-2.8+j*.5,.10,2.45,.10,'steel');}for(const dx of [-.6,.6])part(x+dx,1.3,z+3.03,.09,2.3,.10,'steel');}
for(const x of [-23,6,27]){part(x,.35,5,3,.7,.8,'concrete',true);for(let k=0;k<5;k++)part(x-1.2+k*.6,.57,5.42,.27,.18,.025,'yellow');}
for(const x of [-35,35])for(const z of [-30,0,30]){part(x,3,z,.16,6,.16,'steel',true);part(x+.65,6,z,1.4,.15,.15,'steel');part(x+1.2,5.88,z,.6,.16,.4,'lamp');}
// Batches share material and unit geometry.
export function collisionWorld(){return {floor:(x,z)=>Math.abs(x)<=50&&Math.abs(z)<=50?0:-Infinity,obstacles:parts.filter(p=>p.solid).map(p=>({minX:p.x-p.w/2,maxX:p.x+p.w/2,minZ:p.z-p.d/2,maxZ:p.z+p.d/2,bottom:p.y-p.h/2,top:p.y+p.h/2}))};}
export function createYard(scene){
 const ground=new T.Mesh(new T.PlaneGeometry(100,100),material('asphalt',55));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const mats={concrete:material('concrete',2),wood:material('wood',2),steel:material('metal',1),brick:material('concrete',3)};mats.brick.color.set(0xb28b70);
 for(const [k,c] of Object.entries({blue:0x285a70,red:0x974c32,yellow:0xd8ac39,dark:0x17252b,paint:0xd1c6a5}))mats[k]=new T.MeshStandardMaterial({color:c,roughness:.78,metalness:k==='paint'?0:.25});
 mats.lamp=new T.MeshStandardMaterial({color:0xf4f0d4,emissive:0xffe8bc,emissiveIntensity:1.2});
 const geo=new T.BoxGeometry(1,1,1), o=new T.Object3D();
 const batch=(list,mat,cast=true)=>{if(!list.length)return;const m=new T.InstancedMesh(geo,mat,list.length);list.forEach((p,i)=>{o.position.set(p.x,p.y,p.z);o.scale.set(p.w,p.h,p.d);o.rotation.set(0,p.rot||0,0);o.updateMatrix();m.setMatrixAt(i,o.matrix);});m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();m.castShadow=cast;m.receiveShadow=true;scene.add(m);};
 for(const k of Object.keys(mats))batch(parts.filter(p=>p.mat===k),mats[k]);
 const paint=[];for(let z=-45;z<45;z+=5)paint.push({x:0,y:.012,z,w:.13,h:.012,d:2.6});for(const x of [-5,5])paint.push({x,y:.012,z:0,w:.13,h:.012,d:90});for(let x=-18;x<-6;x+=.65)paint.push({x,y:.016,z:1,w:.3,h:.012,d:3,rot:.55});batch(paint,mats.paint,false);
 // Indoor lighting is limited to two local, non-shadow-casting sources.
 for(const [x,z] of [[-10,-13],[17,-10]]){const light=new T.PointLight(0xffe5bd,65,16,2);light.position.set(x,4,z);scene.add(light);}
 return collisionWorld();
}
