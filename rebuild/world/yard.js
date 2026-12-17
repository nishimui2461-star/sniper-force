import * as T from '../vendor/three.module.js';
import {terrainFloor,natureObstacles,addNature} from './nature.js?v=2005';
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
export function collisionWorld(){return {floor:terrainFloor,obstacles:parts.filter(p=>p.solid).map(p=>({minX:p.x-p.w/2,maxX:p.x+p.w/2,minZ:p.z-p.d/2,maxZ:p.z+p.d/2,bottom:p.y-p.h/2,top:p.y+p.h/2})).concat(natureObstacles())};}
// Loader for the deliberately restricted, bundled GLB 2.0 asset (not a general glTF loader).
export async function createYard(scene){
 const response=await fetch(new URL('../assets/industrial.glb?v=2004',import.meta.url));if(!response.ok)throw new Error('industrial.glb: HTTP '+response.status);
 const b=await response.arrayBuffer(),d=new DataView(b);if(d.getUint32(0,true)!==0x46546c67||d.getUint32(4,true)!==2||d.getUint32(8,true)!==b.byteLength)throw new Error('Invalid GLB');
 const len=d.getUint32(12,true),g=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,len))),base=28+len;
 const bytes=i=>{const v=g.bufferViews[i];return new Uint8Array(b,base+(v.byteOffset||0),v.byteLength);};
 const attribute=i=>{const a=g.accessors[i],v=g.bufferViews[a.bufferView],n=a.type==='VEC3'?3:2;return new T.BufferAttribute(new Float32Array(b,base+(v.byteOffset||0)+(a.byteOffset||0),a.count*n),n);};
 const cache=new Map();async function texture(i,srgb=false){if(cache.has(i))return cache.get(i);const image=g.images[g.textures[i].source],url=URL.createObjectURL(new Blob([bytes(image.bufferView)],{type:image.mimeType}));try{const img=await new Promise((resolve,reject)=>{const el=new Image();el.onload=()=>resolve(el);el.onerror=()=>reject(new Error('GLB texture decode failed'));el.src=url;});const t=new T.Texture(img);t.flipY=false;t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true;cache.set(i,t);return t;}finally{URL.revokeObjectURL(url);}}
 const group=new T.Group();group.name='STEP4 industrial GLB';
 await Promise.all(g.meshes[0].primitives.map(async p=>{const m=g.materials[p.material];if(m.name==='asphalt')return;const q=m.pbrMetallicRoughness;const [map,mr,normal]=await Promise.all([texture(q.baseColorTexture.index,true),texture(q.metallicRoughnessTexture.index),texture(m.normalTexture.index)]);const mat=new T.MeshStandardMaterial({map,roughnessMap:mr,metalnessMap:mr,normalMap:normal,normalScale:new T.Vector2(.65,.65),roughness:1,metalness:1,envMapIntensity:m.name==='steel'?.85:.52});if(m.emissiveFactor)mat.emissive.fromArray(m.emissiveFactor);if(m.name==='lamp'){mat.emissive.set(0xffe4ba);mat.emissiveIntensity=1.1;}const geo=new T.BufferGeometry();for(const [key,name] of [['POSITION','position'],['NORMAL','normal'],['TEXCOORD_0','uv']])geo.setAttribute(name,attribute(p.attributes[key]));geo.computeBoundingSphere();const mesh=new T.Mesh(geo,mat);mesh.castShadow=m.name!=='asphalt'&&m.name!=='paint';mesh.receiveShadow=true;group.add(mesh);}));scene.add(group);
 for(const [x,z] of [[-10,-13],[17,-10]]){const warehouse=x<0;const light=new T.PointLight(warehouse?0xffdfb5:0xe4efff,warehouse?110:85,warehouse?15:12,2);light.position.set(x,warehouse?4.8:3.35,z);scene.add(light);}return {...collisionWorld(),...addNature(scene)};
}
