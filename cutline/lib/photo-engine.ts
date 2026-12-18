export type BlendMode = "normal" | "multiply" | "screen" | "overlay" | "darken" | "lighten" | "color-dodge" | "color-burn" | "hard-light" | "soft-light" | "difference" | "exclusion" | "hue" | "saturation" | "color" | "luminosity";
export type Adjustments = { exposure:number; brightness:number; contrast:number; saturation:number; temperature:number; tint:number; highlights:number; shadows:number; vibrance:number; vignette:number; grain:number };
export type LayerMask = { enabled:boolean; inverted:boolean; opacity:number; dataUrl?:string };
export type LayerBase = { id:string; name:string; visible:boolean; locked:boolean; opacity:number; blendMode:BlendMode; mask?:LayerMask };
export type ImageLayer = LayerBase & { type:"image"; assetId:string; x:number; y:number; width:number; height:number };
export type TextLayer = LayerBase & { type:"text"; text:string; x:number; y:number; fontSize:number; fontFamily:string; color:string; align:"left"|"center"|"right" };
export type ShapeLayer = LayerBase & { type:"shape"; shape:"rect"|"ellipse"; x:number; y:number; width:number; height:number; fill:string; stroke:string; strokeWidth:number };
export type AdjustmentLayer = LayerBase & { type:"adjustment"; adjustments:Partial<Adjustments> };
export type GroupLayer = LayerBase & { type:"group"; children:Layer[] };
export type Layer = ImageLayer | TextLayer | ShapeLayer | AdjustmentLayer | GroupLayer;
export type HistoryEntry = { id:string; label:string; at:number; before:Layer[]; after:Layer[]; beforeAdjustments:Adjustments; afterAdjustments:Adjustments };
export type PhotoProject = { id:string; version:1; name:string; width:number; height:number; layers:Layer[]; adjustments:Adjustments; history:HistoryEntry[]; historyIndex:number; updatedAt:number };
export type ProjectAsset = { id:string; blob:Blob; mime:string; name:string };
export const DEFAULT_ADJUSTMENTS:Adjustments = { exposure:0, brightness:100, contrast:100, saturation:100, temperature:0, tint:0, highlights:0, shadows:0, vibrance:0, vignette:0, grain:0 };
export const BLEND_MODES:BlendMode[] = ["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"];
export const newId=()=>typeof crypto!=="undefined"&&"randomUUID" in crypto?crypto.randomUUID():Math.random().toString(36).slice(2)+Date.now().toString(36);
export function makeProject(name:string,width:number,height:number,assetId:string):PhotoProject {
 const image:ImageLayer={id:newId(),name:"Original image",type:"image",assetId,x:0,y:0,width,height,visible:true,locked:false,opacity:1,blendMode:"normal"};
 return {id:newId(),version:1,name,width,height,layers:[image],adjustments:{...DEFAULT_ADJUSTMENTS},history:[],historyIndex:0,updatedAt:Date.now()};
}
export function cloneLayers(layers:Layer[]):Layer[]{return layers.map(layer=>({...layer,...(layer.type==="group"?{children:cloneLayers(layer.children)}:{})} as Layer));}
export function recordChange(project:PhotoProject,label:string,beforeLayers:Layer[],beforeAdjustments:Adjustments):PhotoProject {
 const history=project.history.slice(0,project.historyIndex);
 history.push({id:newId(),label,at:Date.now(),before:cloneLayers(beforeLayers),after:cloneLayers(project.layers),beforeAdjustments:{...beforeAdjustments},afterAdjustments:{...project.adjustments}});
 return {...project,history:history.slice(-100),historyIndex:Math.min(history.length,100),updatedAt:Date.now()};
}
export function undo(project:PhotoProject):PhotoProject {
 if(project.historyIndex<=0)return project;
 const entry=project.history[project.historyIndex-1];
 return {...project,layers:cloneLayers(entry.before),adjustments:{...entry.beforeAdjustments},historyIndex:project.historyIndex-1,updatedAt:Date.now()};
}
export function redo(project:PhotoProject):PhotoProject {
 if(project.historyIndex>=project.history.length)return project;
 const entry=project.history[project.historyIndex];
 return {...project,layers:cloneLayers(entry.after),adjustments:{...entry.afterAdjustments},historyIndex:project.historyIndex+1,updatedAt:Date.now()};
}
export function updateLayer(layers:Layer[],id:string,update:(layer:Layer)=>Layer):Layer[]{
 return layers.map(layer=>layer.id===id?update(layer):layer.type==="group"?{...layer,children:updateLayer(layer.children,id,update)}:layer);
}
export function removeLayer(layers:Layer[],id:string):Layer[]{return layers.filter(layer=>layer.id!==id).map(layer=>layer.type==="group"?{...layer,children:removeLayer(layer.children,id)}:layer);}
export function moveLayer(layers:Layer[],id:string,direction:-1|1):Layer[]{
 const index=layers.findIndex(layer=>layer.id===id); if(index<0)return layers;
 const target=index+direction;if(target<0||target>=layers.length)return layers;
 const next=[...layers];[next[index],next[target]]=[next[target],next[index]];return next;
}
const DB_NAME="cutline-photo-projects",DB_VERSION=1;
function openDb():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const request=indexedDB.open(DB_NAME,DB_VERSION);request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("projects"))db.createObjectStore("projects",{keyPath:"id"});if(!db.objectStoreNames.contains("assets"))db.createObjectStore("assets",{keyPath:"id"});};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
export async function saveProject(project:PhotoProject,assets:ProjectAsset[]):Promise<void>{const db=await openDb();await new Promise<void>((resolve,reject)=>{const tx=db.transaction(["projects","assets"],"readwrite");tx.objectStore("projects").put(project);for(const asset of assets)tx.objectStore("assets").put(asset);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});db.close();}
export async function loadProject(id:string):Promise<{project:PhotoProject;assets:ProjectAsset[]}|null>{const db=await openDb();const result=await new Promise<{project:PhotoProject|null;assets:ProjectAsset[]}>((resolve,reject)=>{const tx=db.transaction(["projects","assets"],"readonly");const p=tx.objectStore("projects").get(id);const a=tx.objectStore("assets").getAll();tx.oncomplete=()=>resolve({project:p.result??null,assets:a.result??[]});tx.onerror=()=>reject(tx.error);});db.close();if(!result.project)return null;const ids=new Set<string>();const visit=(layers:Layer[])=>layers.forEach(l=>{if(l.type==="image")ids.add(l.assetId);if(l.type==="group")visit(l.children);});visit(result.project.layers);return {project:result.project,assets:result.assets.filter(a=>ids.has(a.id))};}
export async function listProjects():Promise<Pick<PhotoProject,"id"|"name"|"updatedAt">[]>{const db=await openDb();const rows=await new Promise<PhotoProject[]>((resolve,reject)=>{const tx=db.transaction("projects","readonly");const r=tx.objectStore("projects").getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});db.close();return rows.map(({id,name,updatedAt})=>({id,name,updatedAt})).sort((a,b)=>b.updatedAt-a.updatedAt);}
