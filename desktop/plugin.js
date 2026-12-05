/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Embeds provider logos (page/shared/art/providers/): each belongs to its company, is used only to name its
 * provider and is not covered by the MIT licence; its source is beside it in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 91fbbd5ee01d0fca438e554e1f66df8e3c09410cbb022e81652022d119353c10
 * body: sha256 d34f6dd7b85cd8f55d31eee50e3d84bf07494f70f3a461680f699bcff09e5a84
 */
var aA=Object.defineProperty;var o=(e,t)=>aA(e,"name",{value:t,configurable:!0});import{atom as ge,Button as q,Codicon as G,CopyButton as ei,Dialog as _t,DialogContent as $t,DialogFooter as Pt,DialogHeader as Tt,DialogTitle as Ot,host as P,Input as ti,ListRow as lu,MessageTextContent as Jo,
PALETTE_AREA as cu,randomUuid as kr,ROUTES_AREA as du,SandboxedFrame as uu,ScrollArea as pu,SegmentedControl as fu,SIDEBAR_NAV_AREA as mu,Tip as st,useQuery as xe,useQueryClient as De,useTheme as hu,useValue as oe}from"@hermes/plugin-sdk";
import{createContext as An,memo as ni,useCallback as be,useContext as Fe,useEffect as U,useId as to,useLayoutEffect as ke,useMemo as pe,useRef as F,useState as M,useSyncExternalStore as gu}from"react";
import{jsx as a,jsxs as g}from"react/jsx-runtime";var j="hermretro",no="/hermretro",lt="demo",ri={id:lt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ve="hermretro",bu=`hermes plugins enable ${j}`,_o=`/settings?tab=plugins&agent=${j}&profi\
le=${ve}`,ro=`/capabilities?tab=plugins&plugin=${j}`,se="HermRetro";var he=Object.freeze({activity:`plugin.${j}.activity`,asset:`plugin.${j}.asset`,asset_info:`plugin.${j}.asset_info`,asset_restore:`plugin.${j}.asset_restore`,assets:`plugin.${j}.assets`,benchmark:`plu\
gin.${j}.benchmark`,benchmark_cover:`plugin.${j}.benchmark_cover`,benchmark_lineup_delete:`plugin.${j}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${j}.benchmark_lineup_save`,benchmark_prompt_delete:`\
plugin.${j}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${j}.benchmark_prompt_save`,benchmark_run:`plugin.${j}.benchmark_run`,benchmark_run_start:`plugin.${j}.benchmark_run_start`,benchmark_run_stop:`\
plugin.${j}.benchmark_run_stop`,benchmark_runs:`plugin.${j}.benchmark_runs`,benchmark_setup_save:`plugin.${j}.benchmark_setup_save`,build:`plugin.${j}.build`,build_restore:`plugin.${j}.build_restore`,
builds:`plugin.${j}.builds`,capture_image:`plugin.${j}.capture_image`,captures:`plugin.${j}.captures`,device_install:`plugin.${j}.device_install`,doctor:`plugin.${j}.doctor`,first_run:`plugin.${j}.fir\
st_run`,game_build_status:`plugin.${j}.game_build_status`,game_delete:`plugin.${j}.game_delete`,game_go_back:`plugin.${j}.game_go_back`,game_image:`plugin.${j}.game_image`,game_inspect:`plugin.${j}.ga\
me_inspect`,game_install:`plugin.${j}.game_install`,game_jobs:`plugin.${j}.game_jobs`,game_thumb:`plugin.${j}.game_thumb`,game_update:`plugin.${j}.game_update`,game_updates:`plugin.${j}.game_updates`,
games:`plugin.${j}.games`,install:`plugin.${j}.install`,player:`plugin.${j}.player`,presentations:`plugin.${j}.presentations`,releases:`plugin.${j}.releases`,remove_tools:`plugin.${j}.remove_tools`,reset:`\
plugin.${j}.reset`,reset_plan:`plugin.${j}.reset_plan`,status:`plugin.${j}.status`,studio_claude_sign_in:`plugin.${j}.studio_claude_sign_in`,studio_profile:`plugin.${j}.studio_profile`}),Wk=he.activity,
xu=he.asset,Au=he.asset_info,oi=he.asset_restore,yu=he.assets,wu=he.benchmark,vu=he.benchmark_cover,ku=he.benchmark_lineup_delete,Ku=he.benchmark_lineup_save,Eu=he.benchmark_prompt_delete,Su=he.benchmark_prompt_save,
Nu=he.benchmark_run,Bu=he.benchmark_run_start,Cu=he.benchmark_run_stop,Ru=he.benchmark_runs,Mu=he.benchmark_setup_save,Pu=he.build,Tu=he.build_restore,Ou=he.builds,Iu=he.capture_image,Du=he.captures,Uu=he.
device_install,$o=he.doctor,Xn=he.first_run,qu=he.game_build_status,es=he.game_delete,Gu=he.game_go_back,Wu=he.game_image,zu=he.game_inspect,Fu=he.game_install,ju=he.game_jobs,Lu=he.game_thumb,ul=he.game_update,
Yu=he.game_updates,Hu=he.games,yn=he.install,Kr=he.player,si=he.presentations,Vu=he.releases,ii=he.remove_tools,Qu=he.reset,pl=he.reset_plan,xt=he.status,zk=he.studio_claude_sign_in,ai=he.studio_profile;var Er,li,It=ge(0),oo=new Map,wn=new Map;function Xu(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Xu,"newDiscovery");function so(){try{return P.state.profile?.
get?.()??null}catch{return null}}o(so,"activeProfile");var ui=o(()=>P.activeConnectionId?.()??P.state.connectionId?.get()??null,"ambientConnection");function Be(){let e=ui(),t=so();if(Er?.connectionId!==
e||Er?.profile!==t){let n=Er,r=JSON.stringify([e,t]);if(n){let i=n.discovery.selection;n.connectionId&&i?.route?.connectionId===n.connectionId?oo.set(n.key,i):oo.delete(n.key)}Er={connectionId:e,profile:t,
key:r,stamp:Symbol(),discovery:Xu(oo.get(r))},n&&li?.(n)}return Er}o(Be,"routingVisit");function Zu(e,t){li=t;let n=P.state.connectionId?.listen?.(Be),r=P.state.profile?.listen?.(Be);e.onDispose?.(()=>{
n?.(),r?.();let i=Er;Er=void 0,li=void 0,oo.clear();for(let{pending:s}of wn.values())for(let l of s)l();wn.clear(),i&&t(i)})}o(Zu,"watchRouting");var et=o(()=>Be().discovery,"currentRouting");function Ju({
owner:e=Be(),rescan:t=!1}={}){if(e!==Be())return null;let{ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Xu(null,t?0:r,n),li?.(e),e.discovery}o(Ju,"forgetRoute");var fl=o((e,t)=>JSON.stringify(
[e??"local",t]),"routeKey"),ci=o((e,t)=>fl(t?.connectionId??e.connectionId,Ge(t)??e.profile),"targetRouteKey"),di=o((e,t)=>(wn.get(e)?.deletedAt??0)>t,"deletedAfter"),tn=o((e,t,n=0)=>!di(ci(e,t),n),"r\
outeStillPresent");async function ml(e,t,n={},r,i=It.get()){let s=ci(e,t),l=o(()=>!di(s,i),"stillPresent");if(!l())return{stillPresent:l,revision:i};let c=wn.get(s)??{deletedAt:0,pending:new Set};wn.set(
s,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.add(u);let p;try{let f=t?P.requestProfile(t,xt,n,r):P.request(xt,n,r);p=await Promise.race([f,d])}catch(f){if(l())throw f}finally{c.pending.
delete(u),!c.deletedAt&&!c.pending.size&&wn.get(s)===c&&wn.delete(s)}return{data:p,stillPresent:l,revision:i}}o(ml,"readRouteStatus");function _u(e,t){let n=Be(),r=fl(t?.connectionId??e.connectionId,Ge(
t)??ve),i=wn.get(r)??{deletedAt:0,pending:new Set};i.deletedAt=It.get()+1,wn.set(r,i);let s=o((c,d)=>c?.route&&fl(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of oo)s(d)&&oo.delete(c);
let l=n.discovery;s(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of i.pending)c();It.set(i.deletedAt)}o(_u,"forgetDeletedStudio");var en=class extends Error{static{o(this,"S\
tudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function ct(){let{selection:e,ambientStudio:t}=et();
return e?.profile===ve?e:t||so()===ve?{route:null,profile:null}:null}o(ct,"studioTarget");var $u=3e4;function Ge(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}o(Ge,"routeProfile");
async function lA(e,t){if(typeof P.profileRoutes!="function"||typeof P.requestProfile!="function")return[];let n=await P.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(i=>+(Ge(i)===ve)*2+ +(!!e.
connectionId&&i?.connectionId===e.connectionId),"rank");return[...n].sort((i,s)=>r(s)-r(i))}o(lA,"profileRoutes");async function*ep(e,t,n){let r=It.get(),i=new Set;for(;t();){let s=It.get(),l=await lA(
e,t),c=n?l.filter(d=>Ge(d)===ve):l.filter(d=>(d?.profile??Ge(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;let u=ci(e,d);if(!i.has(u)){
i.add(u);try{let{data:p,stillPresent:f}=await ml(e,d,{},void 0,r),m=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;f()&&m&&(yield{data:p,route:d,profile:Ge(d),stillPresent:f,revision:r})}catch{}
if(n&&!di(u,r))return}}if(!c.some(d=>di(ci(e,d),s)))return}}o(ep,"probeRoutes");async function hl(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,resume:o(()=>n??=hl(e),"resume")}}o(
hl,"nextCandidate");function tp(e,t){return hl(ep(e,t,!1))}o(tp,"findRoute");function np(e,t){return hl(ep(e,t,!0))}o(np,"readStudioRoute");var mi=An(()=>!0);function le(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(le,"describeRequestError");var rp=ge(
null);function sp(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:so(),connectionId:ui()}}o(sp,"backendTarget");async function gl(e,t,n,r,i=null,s=null){let l=sp(
i,s);return t===xt?{...await ml(e,i,n,r),profile:s,target:l}:{data:i?await P.requestProfile(i,t,n,r):await P.request(t,n,r),profile:s,target:l}}o(gl,"requestBackend");function At(e,t={},n){let r=Be(),
i=r.discovery;return ip(r,i,()=>et()===i,e,t,n)}o(At,"callBackend");function op(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(op,"keepFallbackProbe");async function cA(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<$u)return;t.scannedAt=Date.now(),op(t,tp(e,()=>et()===t))}let i=t.scan,s=await i;if(!n()||!s||!t.scan)return;if(t.scan===i){if(!s.stillPresent()){
op(t,s.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:s.route,profile:s.profile});return}}}o(cA,"discoverFallback");async function ip(e,t,n,r,i,s){let l=t.selection;if(l?.profile===
ve)try{return await gl(e,r,i,s,l.route,l.profile)}catch(d){if(!le(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await gl(e,r,i,s);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===xt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!le(d).notLoaded||!n()||!t.selection?.route&&(await cA(e,t,n,c),!n()))throw d;let u=t.selection;
if(!u?.route)throw d;try{return await gl(e,r,i,s,u.route,u.profile)}catch(p){throw le(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}o(ip,"callDiscoveredBackend");async function dA(e,t,n,r){
let{data:i,profile:s,target:l,stillPresent:c,revision:d}=await ip(e,t,n,xt,r?{chat:r}:{});if(!n())return null;if(c()&&i?.ok&&i.profile&&!i.profile.is_studio&&i.profile.studio?.installed&&t.selection?.
profile!==ve){let p=t.adoption??={first:np(e,()=>et()===t),waiters:0};p.waiters++;let f;try{for(f=await p.first;n()&&f&&!f.stillPresent();)f=await f.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=
null)}if(!n())return null;if(f?.stillPresent()&&(t.selection?.profile!==ve&&(t.scan=null,t.selection={route:f.route,profile:ve}),t.selection.route===f.route))return{data:{...f.data,via_profile:ve,doctorTarget:sp(
f.route,ve)},stillPresent:f.stillPresent,revision:f.revision}}let u=s?{...i,via_profile:s}:i;return{data:u?.ok?{...u,doctorTarget:l}:u,stillPresent:c,revision:d}}o(dA,"fetchStatus");var Sr=[j,"status"],
Nr=[j,"doctor"],pi;function bl(e,t){return!t?.doctorTarget||tn(e,t.doctorTarget.route,t.routeRevision)}o(bl,"statusTargetPresent");function xl(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&
t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(xl,"statusMatchesSelection");function ap(e){
Zu(e,n=>{pi?.cancelQueries({queryKey:Sr,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})});let t=It.listen(()=>{pi?.invalidateQueries({queryKey:Sr,predicate:o(({queryKey:n,
state:r})=>!bl({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})});e.onDispose?.(()=>{t(),pi=void 0})}o(ap,"startBackend");function fi({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(fi,"cancelQuery");async function uA(e,t,n,r){let i=Be();if(i.profile!==n||i.connectionId!==r)return fi(e),null;let s=i.discovery,l=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),c=l?.promise,d=o(()=>et()===s&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=await dA(i,s,d,t);if(!d()||!u)return null;if(u.stillPresent())
return u.data?.ok?{...u.data,routeVisit:i.stamp,routeRevision:u.revision}:u.data}return null}o(uA,"fetchStatusForQuery");async function Al(e,t,n){if(!t())return fi(e),null;try{let r=await n();return t()?
r:null}finally{t()||fi(e)}}o(Al,"fetchWhileCurrent");async function pA(e,t){if(e?.route)return P.requestProfile(e.route,$o,{},6e4);if(!e)throw new Error("The toolchain profile is unavailable.");return Al(
t,()=>e.profile===so()&&e.connectionId===ui(),()=>P.request($o,{},6e4))}o(pA,"fetchDoctor");function yl(e,t=so()){let n=e?.doctorTarget;return{queryKey:[...Nr,n?.profile??e?.via_profile??e?.profile?.name??
t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.version],queryFn:o(r=>pA(n,r),"queryFn"),staleTime:o(r=>r.state.status==="success"&&r.state.data?.ok&&r.state.data.missing_required?.
length===0?6e4:0,"staleTime"),retry:!1}}o(yl,"doctorQueryOptions");function lp({fast:e,pollDoctor:t,enabled:n=!0}){let r=De();U(()=>{pi=r},[r]);let i=oe(P.state.gateway);oe(P.state.connectionId??rp),oe(
P.state.profile??rp),oe(It);let s=Be(),{connectionId:l,profile:c}=s,d=oe(P.state.focusedSessionId),u=i==="open",p=o(()=>s===Be(),"isCurrentGateway"),f=xe({queryKey:[...Sr,d??null,c,l],queryFn:o(E=>uA(
E,d,c,l),"queryFn"),enabled:n&&u,refetchInterval:e?4e3:3e4,staleTime:2e3,retry:!1}),m=f.data,h=!!m?.ok,b=m?.doctorTarget,A=o(()=>p()&&n&&u&&h&&!f.isError&&bl(s,m)&&(!b||xl(s,b)&&(m.routeVisit===s.stamp||
!!b.route)),"canOpenPlayer"),x=!!(b&&bl(s,m)&&(b.route||b.connectionId===l&&b.profile===c)),K=xe({...yl(f.data,c),enabled:n&&u&&h&&!f.isError&&x,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),
w="checking";return u?f.isError?w=le(f.error).notLoaded?"unavailable":"failed":f.data&&!f.data.ok?w="error":h&&(w="ok"):w="offline",{backend:w,canOpenPlayer:A,connected:u,doctor:K,gateway:i,isCurrentGateway:p,
status:f}}o(lp,"useBackend");function cp(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&
Number.isFinite(n)&&n>=t,required:t,version:e.found?e.version:null}}o(cp,"nodeState");async function yt(e,t={},n){let r=et().selection?.route;return r?P.requestProfile(r,e,t,n):P.request(e,t,n)}o(yt,"\
callStudio");function hi(e,t){let n=Be();return r=>n!==Be()||!t()?(fi(r),null):yt(Kr,{id:e},3e4)}o(hi,"studioPlayerRequest");async function Br(e=yt,{catalog:t=!1}={}){let n=await e(Hu,t?{summary:!0,catalog:!0}:
{summary:!0});if(n?.ok!==!0||!Array.isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}o(Br,"readGamesShelf");async function Oe(e,t={},n){let r=ct();if(!r)throw new en;
return r.route?P.requestProfile(r.route,e,t,n):P.request(e,t,n)}o(Oe,"callStudioOnly");function Je(e,t){let{message:n,notLoaded:r}=le(e);return r?`This hermretro backend cannot ${t} yet. Update the pl\
ugin in the profile it runs in.`:n||"Unknown error"}o(Je,"studioError");function fA(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,i,s){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${i}: one page owns each event`);e.set(r,{owner:i,doc:s})},declared:o(()=>new Map(e),"declared"),on(r,i){n(r);let s=t.
get(r)??new Set;return t.set(r,s),s.add(i),()=>s.delete(i)},emit(r,i){n(r);for(let s of[...t.get(r)??[]])try{s(i)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(fA,"createEv\
ents");var ts=fA(),io=o((e,t)=>ts.on(e,t),"on"),vn=o((e,t)=>ts.emit(e,t),"emit");var ns=null;function dp(e){return ns=e,()=>{ns===e&&(ns=null)}}o(dp,"lendGo");async function vl(e,t){try{return await P.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(vl,"insertText");
async function mA(e,t,n,r){let i=o(s=>new Promise(l=>e.setTimeout(l,s)),"sleep");for(let s of[150,250,400,600,900]){if(await i(s),!r())return!1;if(await vl(t,n))return!0}return!1}o(mA,"insertWhenMount\
ed");var wl=o(()=>P.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function kl(e,t,{fresh:n=!1,target:r=ct(),canUseBackend:i=o(()=>!0,"canUseBackend")}={}){if(!i())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);P.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let s=r.profile;if(!s&&!n){if(await vl(null,t)){wl();return}if(!i())return;let c=P.state.focusedSessionId.get();if(c&&await vl(c,t)){wl();return}}if(!i())
return;if(typeof P.newChat=="function")try{if(s?P.newChat(r.chatRoute??s):P.newChat(),await mA(e,"new",t,i)){wl();return}}catch{}if(!i())return;let l=await e.os.writeClipboard(t).catch(()=>!1);P.notify(
l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}o(kl,"sendPromp\
tToChat");function hA(e){return typeof e.source=="boolean"?e.source:"install"in e?e.install?.mode!=="game":typeof e.projectRoot=="string"}o(hA,"hasSource");var dt=o(e=>!!e&&e.id!==lt&&!hA(e),"chatless");
function nn(e,t,n=null,r=()=>!0){if(r()){if(t.id===lt)return n?kl(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!dt(t)){if(n&&vn("games.chatPromptRequested",{game:t,prompt:n}),ns){ns("build",t.id);return}
try{e.storage.set("page","build"),e.storage.set("buildSelected",t.id)}catch{}P.navigate(no)}}}o(nn,"openGameChat");var up=`
/* images */
.cs-b-strip { align-items: center; display: inline-flex; flex-wrap: wrap; gap: 6px; }
.cs-b-more { color: var(--ui-text-quaternary); font-size: 11px; }
.cs-b-th { align-items: center; appearance: none; background: repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%, var(--ui-bg-secondary) 0 50%) 0 0 / 8px 8px; border: 0; border-radius: 6px; box-sh\
adow: inset 0 0 0 1px var(--ui-stroke-secondary); cursor: zoom-in; display: inline-flex; flex: none; height: 40px; justify-content: center; overflow: hidden; padding: 0; transition: box-shadow .15s ea\
se, transform .15s ease; width: 40px; }
.cs-b-th:hover { box-shadow: inset 0 0 0 1px var(--ui-accent); transform: translateY(-1px); }
.cs-b-th img { height: 100%; image-rendering: pixelated; object-fit: contain; width: 100%; }
.cs-b-spr { display: block; height: 100%; image-rendering: pixelated; max-height: 100%; max-width: 100%; object-fit: contain; width: 100%; }
.cs-b-th.xs { border-radius: 4px; height: 20px; width: 20px; }
.cs-b-th.lg { border-radius: 8px; height: 84px; width: 112px; }
.cs-b-th.cs-b-reply-img { border-radius: 6px; display: flex; margin: 10px 0; max-width: 100%; }
.cs-b-th.cs-b-reply-img.loading { height: 120px; width: 160px; }
.cs-b-sprite { align-items: center; appearance: none; background: var(--ui-bg-secondary); border: 0; border-radius: 10px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: inherit; cursor\
: zoom-in; display: flex; font: inherit; gap: 14px; margin: 4px 0; max-width: 100%; padding: 10px 16px 10px 10px; text-align: left; transition: box-shadow .15s ease; }
.cs-b-sprite:hover { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-b-sprite-stage { align-items: center; background: repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 12px 12px; border-radius: 7px; display: flex; flex: none;\
 height: 120px; justify-content: center; width: 120px; }
.cs-b-sprite-stage img { image-rendering: pixelated; max-height: 100%; max-width: 100%; }
.cs-b-th.screen { aspect-ratio: 160 / 144; border-radius: 4px; height: auto; width: 100%; }
.cs-b-th.fresh { animation: cs-b-pop .35s ease-out; box-shadow: inset 0 0 0 1px var(--ui-accent), 0 0 0 3px color-mix(in srgb, var(--ui-accent) 22%, transparent); }
.cs-b-th.loading { animation: cs-b-skel 1.2s ease-in-out infinite; background: var(--ui-bg-quaternary); cursor: default; }
@keyframes cs-b-pop { from { opacity: 0; transform: scale(.85); } }
@keyframes cs-b-skel { 50% { opacity: .45; } }
`;var pp=`
.cs-b-attract { --cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent); }
.cs-b-attract > * { position: relative; z-index: 1; }
/* the header above the form, so the game switcher's menu opens over it; the composer above the choice cards, so its
   model picker opens over them (the glass's backdrop-filter makes each a stacking context that would trap it) */
.cs-b-attract > .cs-b-head { z-index: 2; }
.cs-b-attract .cs-b-new .cs-title { align-self: center; text-shadow: 0 2px 0 color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 70%, black), 0 0 18px var(--cs-at-bg, var(--ui-bg-editor)), 0 0 6px\
 var(--cs-at-bg, var(--ui-bg-editor)); }
.cs-b-attract .cs-b-new .cs-b-comp { position: relative; z-index: 2; -webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: var(--cs-at-glass); box-sha\
dow: inset 0 0 0 1px var(--ui-stroke-secondary), 0 0 0 1px color-mix(in srgb, var(--ui-accent) 45%, transparent); }
.cs-b-attract .cs-b-opt { -webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: var(--cs-at-glass); }
.cs-b-attract .cs-b-opt.on { background: color-mix(in srgb, var(--ui-accent) 10%, var(--cs-at-glass)); }
`;var fp=`
@container (max-width: 640px) {
  .cs-b-sw-pop.cs-b-builds { width: min(420px, calc(100cqi - 24px)); }
  .cs-b-ba-pair { gap: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .cs-b-spin, .cs-b-shimmer, .cs-b-pulse, .cs-b-live.on, .cs-b-game .dot.wait, .cs-b-th.loading, .cs-b-skel i { animation: none; }
  .cs-b-shimmer { color: var(--ui-text-primary); }
  .cs-b-user, .cs-b-her, .cs-b-tool, .cs-b-card, .cs-b-pc, .cs-b-lb, .cs-b-dim, .cs-b-status, .cs-b-th.fresh { animation: none; }
  .cs-b-mp-pop, .cs-b-sw-pop, .cs-b-ctx { animation: none; }
}
`;var mp=`
/* build: games rail · the conversation with the agent (the game plays inside it) */
/* the page area ends with the Build area, so its background's ground and the New Game shelf share a bottom edge */
.cs-pad.build { flex: none; gap: 0; padding: 0; }
.cs-studio-needed { align-self: center; display: flex; flex-direction: column; gap: 12px; margin: 48px auto; max-width: 60ch; }
.cs-studio-needed > h2 { font-size: 1.15rem; margin: 0; }
.cs-b { display: grid; grid-template-columns: minmax(0, 1fr); height: calc(100svh - 130px); min-height: 480px; position: relative; }
.cs-b-library-error { padding: 0 24px; }
.cs-b-game { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; gap: 8px; pa\
dding: 7px 8px; text-align: left; transition: background .12s ease; }
.cs-b-game[aria-current] { background: var(--ui-bg-quaternary); box-shadow: inset 2px 0 0 var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-game:hover, .cs-b-game:focus-visible { background: var(--ui-bg-quaternary); }
.cs-b-game .nm { display: flex; flex: 1; flex-direction: column; min-width: 0; }
.cs-b-game .nm b { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-game .nm small { color: var(--ui-text-quaternary); font-size: 11px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-game.wait .nm small { color: var(--ui-yellow); }
.cs-b-game .dot { background: var(--ui-text-quaternary); border-radius: 50%; flex: none; height: 6px; width: 6px; }
.cs-b-game .dot.good { background: var(--ui-green); } .cs-b-game .dot.warn { background: var(--ui-yellow); } .cs-b-game .dot.bad { background: var(--ui-red); } .cs-b-game .dot.accent { background: var\
(--ui-accent); }
.cs-b-game .dot.new { background: var(--ui-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-accent) 25%, transparent); height: 7px; width: 7px; }
.cs-b-game .dot.wait { animation: cs-b-pulse-y 1.6s infinite; background: var(--ui-yellow); height: 7px; width: 7px; }
.cs-b-spin { animation: cs-b-spin .9s linear infinite; border: 2px solid var(--ui-accent); border-radius: 50%; border-right-color: transparent; display: inline-block; flex: none; height: 10px; width: \
10px; }
@keyframes cs-b-spin { to { transform: rotate(360deg); } }
`;var kt={primary:"var(--ui-text-primary)",secondary:"var(--ui-text-secondary)",tertiary:"var(--ui-text-tertiary)",quaternary:"var(--ui-text-quaternary)",stroke:"var(--ui-stroke-tertiary)",fill:"var(--u\
i-bg-quaternary)",good:"var(--ui-green)",warn:"var(--ui-yellow)",bad:"var(--ui-red)"},Kl={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},col:{display:"flex",flexDirection:"column",gap:6,
minWidth:0},muted:{color:kt.tertiary,fontSize:12,lineHeight:1.5},faint:{color:kt.quaternary,fontSize:11,lineHeight:1.5},code:{background:kt.fill,borderRadius:4,color:kt.primary,fontSize:12,overflowWrap:"\
anywhere",padding:"4px 8px",userSelect:"text"}},_="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Zn="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var hp="96px",gp=`
/* New Game shelf: the games being worked on, standing on the level's floor (--cs-at-ground, from the platformer background) */
.cs-b-attract > .cs-b-shelf, .cs-b-attract > .cs-b-shelf-probe { position: absolute; }
.cs-b-shelf-probe { height: 0; width: 0; }
.cs-b-attract { --cs-b-cap: 38px; }
/* the cartridges' bottoms on the ground's top; their captions hang below it, over the ground, at a fixed height */
.cs-b-shelf { align-items: flex-end; bottom: calc(var(--cs-at-ground, ${hp}) - var(--cs-b-cap)); display: flex; gap: 26px; left: 50%; pointer-events: none; transform: translateX(-50%); }
.cs-b-attract:has(> .cs-b-shelf) .cs-b-new { padding-bottom: calc(var(--cs-at-ground, ${hp}) + 140px); }
/* the form's menus (the model picker) open over the shelf: the form comes forward only while one is open, so the
   cartridges stay clickable the rest of the time */
.cs-b-attract:has(.cs-b-mp-pop) > .cs-b-new { z-index: 2; }
.cs-b-shelf-cart { align-items: center; display: flex; flex-direction: column; pointer-events: auto; text-align: center; width: 100px; }
.cs-b-shelf-cart .cs-cart { filter: drop-shadow(0 6px 6px color-mix(in srgb, black 45%, transparent)); width: 100px; }
.cs-b-shelf-cart .cs-cart:hover, .cs-b-shelf-cart .cs-cart:focus-visible { transform: translateY(-10px) rotate(-2deg); }
.cs-b-shelf-cart .cap { align-items: center; box-sizing: border-box; display: flex; flex-direction: column; gap: 2px; height: var(--cs-b-cap); justify-content: flex-start; padding-top: 3px; }
.cs-b-shelf-cart .cap b, .cs-b-shelf-cart .cap small { background: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 80%, transparent); max-width: 120px; overflow: hidden; padding: 0 6px; text-o\
verflow: ellipsis; white-space: nowrap; }
.cs-b-shelf-cart .cap b { color: var(--ui-text-primary); font-size: 12px; font-weight: 600; line-height: 16px; }
.cs-b-shelf-cart:has(.cs-cart:hover) .cap b, .cs-b-shelf-cart:has(.cs-cart:focus-visible) .cap b { color: var(--ui-accent); }
.cs-b-shelf-cart .cap small { align-items: center; color: var(--ui-text-secondary); display: inline-flex; font-size: 10.5px; gap: 5px; line-height: 15px; }
.cs-b-shelf-cart.wait .cap small { color: var(--ui-yellow); }
.cs-b-shelf-cart .cap small .dot { border-radius: 50%; flex: none; height: 7px; width: 7px; }
.cs-b-shelf-cart .cap small .dot.wait { background: var(--ui-yellow); }
.cs-b-shelf-cart .cap small .dot.new { background: var(--ui-accent); }
.cs-b-shelf-cart .cap small .cs-b-spin { height: 8px; width: 8px; }
.cs-b-shelf-more { align-items: center; aspect-ratio: 299 / 340; background: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 55%, transparent); border: 2px dashed var(--ui-text-quaternary, var\
(--ui-text-tertiary)); border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: grid; font: 700 18px ${_}; justify-content: center; width: 100px; }
.cs-b-shelf-more:hover, .cs-b-shelf-more:focus-visible { border-color: var(--ui-accent); color: var(--ui-accent); }
.cs-b-shelf-more:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 4px; }
`;function gi(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,i=(r.match(/[\d.]+/g)||[]).map(Number),s=r.startsWith("color(")?255:1;if(i.length>=3&&(i.length<4||i[3]>.5))
return{css:r,rgb:i.slice(0,3).map(l=>l*s)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(gi,"backgroundOf");var gA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,bA=/^#[0-9a-f]{6}$/i;var Jn=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),rs=o(e=>typeof e=="string"&&e.length<=4e6&&gA.test(e)?e:"","cleanImage"),bp=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&bA.test(t)):null,"cleanColors");function xp(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Jn(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Jn(
n,600)]))}o(xp,"cleanMetadata");function xA(e,t){let n=bp(e?.colors),r=bp(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Jn(e?.id,200),name:Jn(e?.name,120),role:Jn(e?.role,40),
metadata:xp(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:rs(e?.image)}}o(xA,"cleanMark");var El=o(e=>Array.isArray(e)?e.slice(0,20).map(xA).filter(t=>t.id):[],"cleanMarks");function Ap(e){
return{target:{name:Jn(e?.target?.name,120),role:Jn(e?.target?.role,40),metadata:xp(e?.target?.metadata)},note:Jn(e?.note,2e3),image:rs(e?.image)}}o(Ap,"cleanNote");var tt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take"}),kn=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks-taken"}),w2=Object.freeze(["full","screen",
"device"]),v2=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Sl=160,yp=144,wp=850/1440,vp=.621177;var yA=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","z","Z","x","X","Enter","Shift","p","P"]),wA="input, textarea, select, [contenteditable]",vA="button, a[href], [role=button], [role=tab],\
 [role=radio], [role=menuitem], [role=menuitemradio]",kA="[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",kp=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),KA=2500;
function EA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||"#3d7bff",background:gi(e.parentElement,getComputedStyle).css,ink:t.color}}o(EA,"appColours");function SA({
accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cgv-background:${t}!important;--cgv-ink:${n}!important}`}o(SA,"themeCss");function Nl(e){let t=e.target;return!yA.
has(e.key)||e.metaKey||e.ctrlKey||e.altKey||t?.closest?.(wA)?!1:e.key==="Enter"?!t?.closest?.(vA):!e.key.startsWith("Arrow")||!t?.closest?.(kA)}o(Nl,"forwardsGameKey");function ao({ctx:e,frameRef:t,visible:n,
onAnnotate:r=null,scopeRef:i=null,frameKey:s=null}){let[l,c]=M(!1),[d,u]=M(kp),[p,f]=M([]),m=F(new Map),h=F(0),b=F({}),A=F(!i),x=F(new Map);b.current={onAnnotate:r,visible:n};let K=be(k=>{try{t.current?.
contentWindow?.postMessage(k,"*")}catch{}},[]),w=be((k,y={})=>K({cs:"cmd",...y,type:k}),[]),E=be(()=>w(b.current.visible?tt.RELEASE:tt.HOLD),[]),v=F(""),S=be(k=>{let y=t.current?SA(EA(t.current)):"";y&&
!(k&&y===v.current)&&(v.current=y,w(tt.THEME,{css:y}))},[]),N=be(()=>{for(let[k,y]of x.current)w(tt.KEY,{key:k,code:y,down:!1});x.current.clear()},[]),R=be(()=>{u(kp),f([]),x.current.clear();for(let k of m.
current.values())k();m.current.clear()},[]);U(R,[s,R]),U(()=>{if(!i)return;let k=o(y=>{A.current=!!(i.current&&y.target&&i.current.contains(y.target)),A.current||N()},"arm");return window.addEventListener(
"pointerdown",k,!0),window.addEventListener("focusin",k,!0),()=>{window.removeEventListener("pointerdown",k,!0),window.removeEventListener("focusin",k,!0)}},[]);let C=be((k,y,I=KA)=>new Promise(D=>{let W=++h.
current;m.current.set(W,(L=y)=>D(L)),w(k,{id:W}),e.setTimeout(()=>{m.current.has(W)&&(m.current.delete(W),D(y))},I)}),[]);U(()=>{let k=o((D,W)=>{let L=m.current.get(D);L&&(m.current.delete(D),L(W))},"\
answer"),y={[kn.LISTENING]:()=>{R(),E()},[kn.FOCUS]:D=>c(!!D.value),[kn.SNAP]:D=>k(D.id,rs(D.url)),[kn.STATE]:D=>{S(!1),u({ready:!0,paused:!!D.paused,muted:!!D.muted,annotating:!!D.annotating,recording:!!D.
recording})},[kn.MARKS]:D=>f(El(D.marks)),[kn.TAKEN]:D=>k(D.id,{image:rs(D.image),marks:El(D.marks)}),[kn.NOTE]:D=>{b.current.onAnnotate?.(Ap(D))},[kn.LOG]:D=>D.level==="error"&&console.warn("[Chromat\
ic player]",String(D.text??"").slice(0,500))},I=o(D=>{let W=t.current,L=D.data;W&&D.source===W.contentWindow&&L&&typeof L=="object"&&y[L.cs]?.(L)},"onMessage");return window.addEventListener("message",
I),()=>window.removeEventListener("message",I)},[]),U(()=>{if(!n)return;let k=o(y=>{let I=y.type==="keydown";if(!I&&x.current.has(y.key)){x.current.delete(y.key),w(tt.KEY,{key:y.key,code:y.code,down:!1});
return}!t.current||!A.current||!Nl(y)||(y.preventDefault(),y.repeat||(I&&x.current.set(y.key,y.code),w(tt.KEY,{key:y.key,code:y.code,down:I})))},"forward");return window.addEventListener("keydown",k),
window.addEventListener("keyup",k),window.addEventListener("blur",N),()=>{window.removeEventListener("keydown",k),window.removeEventListener("keyup",k),window.removeEventListener("blur",N),N()}},[n]),
U(()=>{if(typeof MutationObserver!="function")return;let k=new MutationObserver(()=>S(!0));return k.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode",
"data-hermes-theme"]}),()=>k.disconnect()},[]),U(E,[n,s]);let B=be(k=>w(tt.PRESS,{action:k}),[]),T=be(()=>C(tt.SNAP,""),[]),O=be(()=>C(tt.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,press:B},
marks:p,snap:T,send:w,press:B,takeMarks:O}}o(ao,"usePlayerBridge");var os="chromatic_present_game",Cr="chromatic_rom_build",Kp=new Set([Cr,"chromatic_web_preview"]),bi="chromatic_build_report",_n="delegate_task";var Bl=ge(!1);function ut(){return!!Bl.get()}o(ut,"isUpdating");function xi(){return!!oe(Bl)}o(xi,"useUpdating");function jt(e){Bl.set(!!e)}o(jt,"setUpdating");var Lt="hermretro is updating. You can s\
tart again in a moment.";async function Ai(e,t){let n=await Oe(Ou,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(Ai,"requestBuildSnapshots");function yi(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let i=Array.isArray(r.buildRefs)?r.buildRefs:[],s=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:s.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>i.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(yi,"snapshotFor");var $n=o(e=>e.key??e.path,"attachmentKey");function Cl(e,t){let n=new Set(e.map($n));return[...e,...t.filter(r=>!n.has($n(r)))]}o(Cl,"mergeAttachments");var Ep=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var wi=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Ml="async_delegation_complete",NA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ie=o(e=>typeof e=="string"?e:"","text"),Yt=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Kn=o((e,t=220)=>{let n=Ie(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function ss(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(ss,"helperStatus");var Np=o(e=>e.status!=="working","settled");function BA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(BA,"withTail");
function CA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(CA,"activityOf");function Bp(e={},t,n=Date.now()){let r=t.payload??{},i=Ie(r.subagent_id);if(!i)
return e;let s=e[i],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!s&&!l&&t.type!=="subagent.complete"||s&&Np(s))return e;let c=t.type==="subagent.complete",d=c?ss(Ie(r.status),!0):
"working",u=t.type==="subagent.tool"&&Ie(r.tool_name)?{name:r.tool_name,text:Kn(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Kn(r.text)?{text:Kn(r.
text)}:null,f=Yt(r.duration_seconds),m={id:i,parentId:Ie(r.parent_id)||s?.parentId||null,depth:Yt(r.depth)??s?.depth??1,goal:Ie(r.goal)||s?.goal||"",model:Ie(r.model)||s?.model||null,delegationId:Ie(r.
delegation_id)||s?.delegationId||null,childSession:Ie(r.child_session_id)||s?.childSession||null,taskIndex:Yt(r.task_index)??s?.taskIndex??0,taskCount:Yt(r.task_count)??s?.taskCount??1,status:d,activity:CA(
s?.activity??null,t.type,u,p),tail:u?BA(s?.tail??[],u):s?.tail??[],summary:c&&Kn(r.summary||r.text,400)||null,startedAt:s?.startedAt??n,endedAt:c?n:null,duration:c?f:null},h={...e,[i]:m},b=Object.keys(
h);for(let A of b.slice(0,Math.max(0,b.length-60)))delete h[A];return h}o(Bp,"reduceHelpers");function Cp(e={},t=[],n=Date.now()){let r=e;for(let i of Array.isArray(t)?t:[]){let s=Ie(i?.subagent_id),l=r[s];
if(!s||l&&Np(l))continue;let c=ss(Ie(i.status)),d=Yt(i.started_at),u=Ie(i.last_tool);r={...r,[s]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:s,parentId:Ie(i.parent_id)||l?.parentId||null,depth:Yt(i.depth)??l?.depth??1,goal:Ie(i.goal)||l?.goal||"",model:Ie(i.model)||l?.model||null,delegationId:Ie(i.delegation_id)||l?.delegationId||null,childSession:Ie(
i.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Cp,"rosterHelpers");function Sp(e,t){return{
index:Yt(e.task_index)??t,status:ss(Ie(e.status)||(e.error?"failed":"completed"),!0),summary:Kn(e.summary||e.error,400)||null,duration:Yt(e.duration_seconds),subagentId:Ie(e.subagent_id)||null,model:Ie(
e.model)||null}}o(Sp,"outcomeOf");var Rl=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Rp(e){if(!e||typeof e!="object")return null;let t=Rl(e.results),n=Ie(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Kn(d,400)):[],i=Rl(e.refused).map(Sp),s=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ie(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!i.some(u=>u.index===d)):s.map((d,u)=>u),c=[];return s.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:i,units:Rl(e.units).
map(d=>({delegationId:Ie(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Yt(u)!=null):[]})),results:t.map(Sp)}}o(Rp,"delegationOf");var RA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},MA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,PA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function TA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(TA,"metadataOf");function OA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let s=[...e.matchAll(PA)];return s.map((l,c)=>{let d=s[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:ss(l[2],!0),summary:Kn(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",i=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:ss(t,!0),summary:Kn(
r,400)||null,duration:i?Number(i):null}]:[]}o(OA,"noticeTasks");function vi(e){return e?.display_kind?e.display_kind===Ml:NA.test(Ie(e?.text??e?.content))}o(vi,"isHelperNotice");function ki(e,t=Ie(e?.
text)||Ie(e?.content)){let n=TA(e),r=Ie(e?.display_text)||Ie(n.display_text),i=MA.exec(r.trim()),s=OA(t),l=Yt(n.task_count)??(s.length||1),d=(Yt(n.failed_count)??s.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=i?RA[i[1]]??(/Issues/.test(i[1])?d:"failed"):s.length?d:"done";return{delegationId:Ie(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Kn(
i?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?s[0]?.summary??null:null,count:l,tasks:s,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(ki,"helperNotice");function Ki(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Ki,"noticesOf");function Ei(e,t,n){let r=[t.delegationId,...t.
units.filter(s=>s.indexes.includes(n)).map(s=>s.delegationId)],i=null;for(let s of r.flatMap(l=>l?e.get(l)??[]:[]))i=s.tasks.find(l=>l.index===n)??(s.tasks.length||s.early?null:{index:n,status:s.outcome,
summary:null,duration:null})??i;return i}o(Ei,"noticedTask");var IA=new Set(["added","changed","removed"]),DA=new Set(["passed","failed","not run","blocked","needs review"]),UA=100,qA=9,GA=160,rn=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),is=o((e,t,n)=>Array.isArray(e)?e.map(r=>rn(r,n)).filter(Boolean).slice(0,t):[],"lines");function Pl(e,t,n=null){let r=rn(e,GA);return r?{reason:r,notVerified:is(t,8,300),notCurrent:rn(n,300)}:null}
o(Pl,"normalizeUnfinished");function Tl(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(Tl,"mergeUnfinished");function Ol(e){if(!e||typeof e!="object")return null;let t=rn(e.title,60),n=rn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(i=>({
id:rn(i?.id,qA),text:rn(i?.text,100),result:DA.has(i?.result)?i.result:"not run"})).filter(i=>i.id&&i.text).slice(0,UA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(i=>({
kind:IA.has(i?.kind)?i.kind:"changed",text:rn(i?.text,140),asset:rn(i?.asset,4096)})).filter(i=>i.text).slice(0,8),tested:is(e.tested,6,100),untested:is(e.untested,6,100),checks:r,difficulty:rn(e.difficulty,
240),notes:is(e.notes,3,200),suggestions:is(e.suggestions,4,60),unfinished:Pl(e.unfinished,e.notVerified)}}o(Ol,"normalizeReport");var as=o(e=>`${e.id} · ${e.text}`,"checkLine");function Mp(e){let t=e?.
checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(as)],failed:t.filter(r=>r.result==="failed").map(as),untested:[...e?.untested??[],...t.
filter(r=>!n.has(r.result)).map(r=>`${as(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Mp,"reportLines");var lo=o((e,t)=>String(e??"")===bi?Ol(t):null,"reportOf");function En(e){if(e&&typeof e=="object")return e._multimodal?En(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(En,"toolResultObject");function Tp(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Tp,"toolBuildRef");function Op(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Op,"jsonValue");function Pp(e){let t=Op(e);return t&&typeof t=="object"?t:null}o(Pp,"callArgs");function on(e,t,n){let r=Pp(n);if(t==="to\
ol_call"){let i=Op(r?.calls??(r?.name?[r]:null)),s=Array.isArray(i)?i:i&&typeof i=="object"?[i]:[];if(s.length)return s.map((l,c)=>({id:e==null||s.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Pp(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(on,"unwrapCalls");function Si(e){let t=En(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Si,"toolFailed");function WA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(i=>i?.severity==="error"&&typeof i.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(WA,
"engineError");var zA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],FA=16;function Rr(e){
if(!e||typeof e!="object")return null;let t={};for(let n of zA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
i=>typeof i=="string"?i:String(i?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,FA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(Rr,"stepArgs");function Ni(e,t,n=!0){let r=En(t),i=n&&e===Cr?Tp(t,r):null;if(!r&&!i)return null;let s=r??{},l=s.structuredContent&&typeof s.structuredContent=="object"?s.structuredContent:{},c=o(h=>typeof h==
"string"&&h?h:null,"text"),d=(Array.isArray(s.images)?s.images:[]).map(h=>typeof h?.file=="string"?h.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===bi&&s.ok===!0?Ol(s.report):null,
p=String(e??"")===os&&s.ok===!0,f=(Array.isArray(l.imported)?l.imported:[]).map(h=>c(h?.assetPath)).filter(Boolean),m=String(e??"")===_n?Rp(s):null;return{error:(c(s.error)??WA(s,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...f.length?{assetPaths:f}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:i,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(s.studio?.note):null,unfinished:p?Pl(s.unfinished?.request,s.unfinished?.notVerified,s.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(s.reportedAt)&&
s.reportedAt>0?s.reportedAt:null,...m?{helpers:m}:{}}}o(Ni,"stepInfo");function Sn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Sn,"withInfo");var jA=new Set(["signature","projection","data","type"]);function Il(e,t){if(Array.isArray(e))e.forEach(n=>Il(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))jA.has(n)||Il(r,t)}}o(Il,"nestedReasoning");function LA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(i=>{let s=typeof i=="string"?i.trim():"";s&&!n.includes(s)&&n.push(s)},"keep");for(let i of Array.isArray(t)?t:[t])r(typeof i=="string"?i:[i?.summary,i?.thinking,
i?.content,i?.text].find(s=>typeof s=="string"&&s.trim())),Il(i,r);return n.join(`

`)}o(LA,"detailsText");function Ip(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Ip,"displayRows");function Dp(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(i=>typeof i=="string"&&i.trim())?.trim()??LA(n?.reasoning_details)}o(Dp,"storedThough\
t");function Up(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(Up,"settledThoughts");function qp(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(qp,"thoughtBeforeWords");var Bi=ge(null),co=ge({});function Wp({gameId:e,...t}){co.set({...co.get(),[e]:t})}o(Wp,"notePresented");var Dl=o(()=>Bi.get(),"buildShowing"),er=ge({});function uo(e,t){let n=er.get();er.set({...n,[e]:{
seq:(n[e]?.seq??0)+1,text:t}})}o(uo,"injectBuildDraft");var Ke=ge({}),Ci=o(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),tr=ge(new Set),Dt=new Map,ls=o(e=>Dt.
has(e),"isBuildSession"),Gp=new Map,zp=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating",
"tool.start","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...wi],po=ge(null),Ri=o((e,{key:t,id:n,
origin:r})=>po.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Mi=o(()=>po.set(null),"closeHelperPanel"),Fp=o(()=>typeof kr=="function"?kr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.
random().toString(16).slice(2)}`,"newId");async function Ul(){let e=ct()?.route;if(!e||typeof P.retainProfile!="function")return;let t=Ge(e)??"default";if(!Gp.has(t))try{Gp.set(t,await P.retainProfile(
e,{spawnPriority:"foreground"}))}catch(n){console.warn("[hermretro] could not keep the studio profile connection open:",le(n).message)}}o(Ul,"retainChatRoute");async function jp(e,t){if(!Ke.get()[e]?.
items.some(r=>r.held))return;let n=(await Ue("config.get",{key:"show_reasoning",session_id:t},1e4).catch(()=>null))?.value;(n==="1"||n==="0")&&Ae(e,r=>({...r,items:Up(r.items,n==="1")}))}o(jp,"settleT\
houghts");async function Ue(e,t={},n){let r=ct();if(!r)throw new en;let{route:i}=r;return i?P.requestProfile(i,e,t,n,{spawnPriority:"foreground"}):P.request(e,t,n)}o(Ue,"chatRequest");function Lp(e=[]){
let t=new Set(e);for(let[n,r]of Dt)t.has(r)&&Dt.delete(n);for(let n of t)Ke.get()[n]&&Ae(n,r=>({...r,runtime:null,opening:!1,busy:!1,missing:!0,deleted:!0}))}o(Lp,"forgetDeletedChats");function Ae(e,t){
let n=Ke.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},i=t(r);i!==r&&Ke.set({...n,[e]:i})}o(Ae,"patchChat");var ql=new Set(["openai-codex","openai-api"]),Pi=o((e,t)=>ql.has(e)&&t?.fast===!0,"hasFastMode"),Yp=new Map;async function Ti(e,t){let n=Ke.get()[e];return n?.runtime?(Ae(e,r=>({...r,heldPick:{...r.heldPick??
{},...t}})),n.busy?{ok:!0,held:!0}:Nn(e)):{ok:!1}}o(Ti,"pickBuildModel");async function Nn(e,{confirmed:t=!1}={}){let n=Ke.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Ae(e,
i=>({...i,applyingPick:!0}));try{if(r.model&&r.provider){let l=await Ue("config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:
{}});if(l?.confirm_required)return Ae(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Ae(e,c=>Sn(c,{model:r.model,provider:r.
provider}))}r.effort&&(await Ue("config.set",{session_id:n.runtime,key:"reasoning",value:r.effort}),Ae(e,l=>Sn(l,{reasoning_effort:r.effort})));let i=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof i==
"boolean"&&(await Ue("config.set",{session_id:n.runtime,key:"fast",value:i?"fast":"normal"}),Ae(e,l=>Sn(l,{fast:i}))),Ae(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,f=c&&c!==r?c:null;return f?
{...p,heldPick:f}:p});let s=Ke.get()[e];return s?.heldPick&&!s.busy&&Nn(e),{ok:!0}}catch(i){let{message:s}=le(i);return Yp.set(e,Date.now()),Ae(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;
return p}),P.notify({kind:"error",message:`Could not switch: ${s}`}),{ok:!1}}}o(Nn,"applyBuildPick");async function Hp(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ke.get()[e];if((Yp.get(e)??
0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(i=>setTimeout(i,25)):await Nn(e)}return{ok:!0}}o(Hp,"settleBuildPick");function Vp(e){Ae(e,t=>{let{heldPick:n,
pickConfirm:r,applyingPick:i,...s}=t;return s})}o(Vp,"cancelBuildPick");var YA=200;function HA(e){let t=Ki(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let i=r.info?.helpers;return r.name===_n&&(r.state==="running"||i&&!i.results.length&&i.started.some(s=>!Ei(t,
i,s)))}))}o(HA,"helpersMayRun");async function Qp(e){let t=Ke.get()[e];if(!(!t?.runtime||!HA(t.items??[])))try{let n=await Ue("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Ae(e,
r=>({...r,helpers:Cp(r.helpers,n.subagents)}))}catch{}}o(Qp,"refreshHelpers");async function Oi(e,t){let n=Ke.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(s=>Ue("subagent.in\
terrupt",{session_id:n,subagent_id:s}).then(l=>l?.found===!1?"It had already finished.":null,l=>le(l).message))),i=r.find(Boolean);i&&r.every(Boolean)&&P.notify({kind:"error",message:`Could not stop t\
he helper: ${i}`})}o(Oi,"stopHelpers");async function Xp(e,t,n=null){let r=Ke.get()[e]?.runtime;return r?Ue("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:YA,...n?{cursor:n}:{}}):
null}o(Xp,"readHelperTranscript");function VA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(VA,"messageText");function QA(e,t,n,r){if(!e)return null;let{steps:i,finished:s}=e;if(r===i.length){let c=i[n];return!s.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=i.filter(c=>c.name===
t.name&&!s.has(c));return l.length===1?l[0]:null}o(QA,"matchingStep");function Ii(e,t=!1,n=null){let r=[],i=Ip(n),s=new Map,l=!1,c=null,d=0,u=o(()=>{if(l){let f=r.findLast(m=>m.kind==="user"&&!m.followup)?.
at??null;r.push({kind:"end",status:"complete",at:c,startedAt:f,history:!0})}l=!1,s.clear()},"closeTurn"),p=o((f,m)=>{let h={id:`history-${d++}`,gatewayId:f.id,name:f.name,args:Rr(f.args),report:lo(f.name,
f.args),state:f.name===Cr?"unknown":"done",startedAt:m},b=r[r.length-1];return b?.kind==="tools"?b.tools.push(h):r.push({kind:"tools",tools:[h]}),h},"addTool");for(let f of Array.isArray(e)?e:[]){if(!f||
f.display_kind==="hidden")continue;let m=VA(f),h=Number.isFinite(f.timestamp)&&f.timestamp>0?f.timestamp:null,b=h===null?null:h*1e3;if(f.role==="user"){if(!m.trim())continue;if(vi({...f,text:m})){let x=ki(
f,m);u(),r.push({kind:"user",text:x.title,at:b,notice:x});continue}let A=f.display_kind==="steer";A||u(),r.push({kind:"user",text:m,at:b,followup:A})}else if(f.role==="assistant"){l=!0;let A=Dp(f,i);A&&
r.push({kind:"thought",open:!1,held:!0,text:A,at:b}),m.trim()&&r.push({kind:"assistant",open:!1,text:m,at:b});for(let x of Array.isArray(f.tool_calls)?f.tool_calls:[]){let K=x?.id??null,w=x?.function?.
name??x?.name,E=on(K,w,x?.function?.arguments??x?.args).map(v=>p(v,b));K&&s.set(K,{name:w,steps:E,finished:new Set})}}else if(f.role==="tool"){l=!0;let A=f.tool_call_id??null,x=f.name??f.tool_name,K=s.
get(A),w=on(A,x,f.args),E=m||f.content,v=En(E),S=Si({result:v}),N=w.length===1&&(!K||K.steps.length===1),R=K?.name==="tool_call"&&w.length===1&&["tool_call","tool"].includes(w[0].name),C;R&&(N||S)?C=K.
steps.filter(B=>!K.finished.has(B)):C=w.map((B,T)=>{let O=QA(K,B,T,w.length)??p(B,b);return O.args=O.args??Rr(B.args),O});for(let B of C)B.finishedAt=b,b&&B.startedAt&&(B.duration=Math.max(0,(b-B.startedAt)/
1e3)),N&&typeof A=="string"&&h!==null&&(B.resultCall={id:A,timestamp:h}),E&&(B.info=Ni(B.name,E,N)??B.info,S?B.state="failed":B.state==="unknown"&&(B.info?.buildRef||v?.ok===!0||v?.structuredContent?.
success===!0)&&(B.state="done")),K?.steps.includes(B)&&K.finished.add(B);K&&(R||K.finished.size===K.steps.length)&&s.delete(A)}b&&(c=b)}if(t)for(let[f,{steps:m,finished:h}]of s)for(let b of m.filter(A=>!h.
has(A)))Object.assign(b,{state:"running",callId:f,turn:null});else u();return r}o(Ii,"historyItems");var fo=o(e=>e.items[e.items.length-1],"lastItem");function Ye(e){let t=fo(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(Ye,"sea\
lText");function Zp(e,t,n,r){let i=fo(e);return i?.kind===t&&i.open?{...e,items:[...e.items.slice(0,-1),{...i,text:i.text+n}]}:{...e,items:[...Ye(e).items,{kind:t,open:!0,text:n,at:r}]}}o(Zp,"appendTe\
xt");function Gl(e,t,n){if(!t)return e;let r=o(i=>i.callId===t&&i.state==="running"&&i.turn===(e.turn??null),"matches");for(let i=e.items.length-1;i>=0;i--){let s=e.items[i];if(s.kind==="user"&&!s.followup||
s.kind==="end")break;if(s.kind==="tools"&&s.tools.some(r)){let l=[...e.items];return l[i]={...s,tools:s.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Gl,"updateTool");function Mr(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Mr,"touched");function XA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===_n&&r.state==="running"))return!0}return!1}o(XA,"waitsOnHelpers");function cs(e,t){return e.activity===t?e:{...e,activity:t}}o(cs,"withActi\
vity");function Pr(e,t,n=Date.now()){let r=Ye(e).items.map(i=>i.kind==="tools"&&i.tools.some(s=>s.state==="running")?{...i,tools:i.tools.map(s=>s.state==="running"?{...s,state:t==="interrupted"?"stopp\
ed":"done"}:s)}:i);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
Pr,"endTurn");function Di(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(Di,"lostTurns");function Jp(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>vi(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(Jp,"queuedTurns");var Wl=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function _p(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let i=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&fo(e)?.kind===
"end"))return e;if(wi.includes(t.type)){let s=Bp(e.helpers,t,i);return s===e.helpers?e:XA(e)?Mr({...e,helpers:s},i):{...e,helpers:s}}switch(t.type){case"message.start":{let s=!e.busy||fo(e)?.kind==="e\
nd",[l,...c]=s?e.queued??[]:[];if(n.display_kind===Ml){let d=ki(n);e={...Ye(e),items:[...Ye(e).items,{kind:"user",text:d.title,at:i,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:i}:{...l,at:i};e={...Ye(e),items:[...Ye(e).items,d],queued:c}}return{...Ye(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:i,lastEventAt:i}}case"message.delta":{if(n.text==null)return Ye(e);let s=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+s.length<=c)return e;s=n.offset<c?s.slice(c-n.offset):s,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return s?Mr(cs({...Zp(e,"assistant",s,i),turnText:(e.turnText??0)+s.length},
"writing"),i):e}case"reasoning.delta":case"thinking.delta":{let s=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Mr(cs(s?Zp(e,"thought",s,i):e,"thinking"),i):e}case"reason\
ing.available":return e.busy&&n.text?Mr({...e,items:qp(e.items,String(n.text),i)},i):e;case"status.update":{let s=String(n.kind??"");return/compress|compact/.test(s)&&e.busy?Mr(cs(e,"compacting"),i):e.
activity==="compacting"&&s==="ready"?cs(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?Ye(e):{...Ye(e),items:[...Ye(e).items,{kind:"assistant",open:!1,text:String(n.text),at:i}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Mr(cs(e,"preparing"),i):e;case"tool.start":{if(n.tool_id!=null&&Gl(e,n.tool_id,u=>u)!==e)return e;let s=Ye(e),l=on(n.tool_id??`t${i}`,String(
n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:Rr(u.args),report:lo(u.name,u.args),preview:n.preview??n.context??null,state:"running",startedAt:i})),c=fo(s),d=c?.
kind==="tools"?[...s.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...s.items,{kind:"tools",tools:l}];return{...s,items:d,activity:"tool",lastEventAt:i}}case"tool.progress":{let s={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return Mr(Gl(e,n.tool_id,l=>({...l,progress:s})),i)}case"tool.complete":{let s=on(n.tool_id||`t${i}`,String(n.name??""),n.args),l=o(u=>({...u,
args:u.args??Rr(n.args),report:u.report??lo(u.name,s[0]?.args),state:Si(n)?"failed":"done",summary:n.summary??null,finishedAt:i,duration:typeof n.duration_s=="number"?n.duration_s:u.startedAt?(i-u.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Ni(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&s.length===1),progress:null}),"done"),c=Gl(e,n.tool_id,l);return{...c!==
e?c:{...Ye(e),items:[...Ye(e).items,{kind:"tools",tools:s.map(u=>l({id:u.id,name:u.name,args:Rr(u.args),report:lo(u.name,u.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:i}}case"message\
.complete":{if(!e.busy&&fo(e)?.kind==="end")return e;let s=Ye(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(s={...s,items:[...s.items,{kind:"assistant",open:!1,text:l,
at:i}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(s={...s,items:[...s.items,{kind:"error",text:String(c)}]}),Pr(s,n.status==="interrupted"?"interrupted":
c?"error":"complete",i)}case"approval.request":case"clarify.request":{let s=n.request_id??n.prompt_id??null;return s&&e.items.some(l=>l.requestId===s)?e:{...Ye(e),waiting:!0,lastEventAt:i,items:[...Ye(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:s}]}}case"approval.settled":case"clarify.settled":{let s=n.request_id??n.prompt_id??null,l=e.items.map(c=>s&&c.requestId===
s&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let s=Sn(e,n);if(!Array.isArray(n.pending))return s;let l=Di(n.pending),
c=s.lost??[],u=l.length!==c.length||l.some((p,f)=>p.id!==c[f].id)?{...s,lost:l}:s;return l.length&&u.busy&&n.running===!1?{...u,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:u}case"error":{let s={
...Ye(e),items:[...Ye(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Pr(s,"error",i):{...s,busy:!1,waiting:!1}}default:return e}}o(_p,"reduceChat");var zl=new Map;function ZA(e){return!!(e?.busy&&e.items.some(t=>t.kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(ZA,"toolRunning");function JA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.
items.filter(l=>l.requestId).map(l=>l.requestId)),i=e.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),s=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method===
"approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}}));return s.length||i.some((l,c)=>l!==e.items[c])?{...e,items:[...i,...s],waiting:s.length>0||i.some(l=>l.requestId&&!l.answered)}:e}
o(JA,"mergeOpenRequests");async function _A(e){zl.delete(e);let t=Ke.get()[e];if(!(!t?.runtime||!t.busy)){try{let n=await Ue("session.resume",{session_id:e,omit_messages:!0}),r=(Array.isArray(n?.open_requests)?
n.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Ae(e,i=>{let s=JA(i,r);return n?.running===!1&&!r.length&&s.busy?Pr(s,"complete"):s}),Ae(e,i=>i.unreachable?
{...i,unreachable:0}:i),!Ke.get()[e]?.busy&&Ke.get()[e]?.heldPick&&Nn(e)}catch{Ae(e,n=>({...n,unreachable:(n.unreachable??0)+1}))}Ke.get()[e]?.busy&&mo(e,ZA(Ke.get()[e])?2500:4e3)}}o(_A,"checkOpenRequ\
ests");function mo(e,t=1200){zl.has(e)||zl.set(e,setTimeout(()=>{_A(e)},t))}o(mo,"schedulePromptCheck");var ds={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function Ui(e,t){let n=Ke.get()[e];if(!(n?.runtime||n?.opening)){t??=n?.game,Ae(e,r=>({...r,game:t,opening:!0,failure:null})),await Ul();try{let r=await Ue("session.resume",{session_id:e,display_projection:!0},
6e4),i=r?.session_id;i&&Dt.set(i,e);let s=typeof r?.running=="boolean"?r.running:!!Ke.get()[e]?.busy,l=r?.pending??r?.info?.pending_submissions,c=Date.now(),d=Ii(r?.messages,s,r?.display_messages);Ae(
e,u=>({...Sn(u,r?.info),runtime:i,opening:!1,items:d,queued:Jp(l,c),lost:Di(l),lostFailure:null,missing:!1,busy:s,turn:null,activity:s?u.activity??"thinking":null,turnStartedAt:s?u.turnStartedAt??Date.
now():null,lastEventAt:Date.now(),unreachable:0})),t&&$A(e,t,d),Qp(e)}catch(r){let{message:i}=le(r),s=r?.code===4007||/^session not found$/i.test(i.trim());Ae(e,l=>({...l,opening:!1,failure:i,missing:s}))}}}
o(Ui,"openBuildChat");async function $A(e,t,n){let r=n.flatMap(l=>l.kind==="tools"?l.tools:[]).filter(l=>l.name===Cr&&l.state==="unknown"&&l.resultCall&&!l.args?.sourcePath);if(!r.length)return;let i=await Ai(
t,e).catch(()=>!1),s=new Set(r.filter(l=>yi(l,i)));s.size&&Ae(e,l=>({...l,items:l.items.map(c=>c.kind==="tools"&&c.tools.some(d=>s.has(d))?{...c,tools:c.tools.map(d=>s.has(d)?{...d,state:"done"}:d)}:c)}))}
o($A,"confirmStoredBuilds");async function us(e){if(Ke.get()[e]?.opening)return;for(let[r,i]of Dt)i===e&&Dt.delete(r);Ae(e,r=>({...r,runtime:null,seq:null,epoch:null,segments:{},failure:null})),await Ui(
e);let n=Ke.get()[e];n?.runtime&&n.busy&&mo(e)}o(us,"reopenBuildChat");async function Fl(e,t=null){await Ul();let n={...t?.model&&t?.provider?{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.
effort}:{},...typeof t?.fast=="boolean"&&ql.has(t?.provider)?{fast:t.fast}:{}},r=await Ue("session.create",{hidden:!0,source:"gui",...n},6e4),i=r?.stored_session_id??r?.session_id,s=r?.session_id,l=r?.
info;if(!i||!s)throw new Error("Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(n.
model&&(l?.model!==n.model||l?.provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for the new conversation. Your message was not sent.`);return Dt.set(s,i),Ae(i,
c=>({...Sn(c,l),runtime:s,title:e,items:[]})),i}o(Fl,"createBuildChat");async function Tr(e,t,n=t,r=[],{mustLand:i=!1,assetChange:s=null}={}){if(ut())return P.notify({kind:"warning",message:Lt}),!1;if(!Ke.
get()[e]?.runtime&&(await Ui(e),ut()))return P.notify({kind:"warning",message:Lt}),!1;let l=Ke.get()[e],c=l?.runtime&&!l.busy&&l.heldPick?await Hp(e):{ok:!0},d=Ke.get()[e];if(s&&(d?.assetChange!==s||!Ci(
d)))return!1;let u=Date.now(),p=!!d?.runtime,f=!!d?.lost?.length,m=!!d?.busy||f,h=Fp();if(Ae(e,b=>({...b,busy:p&&!f,activity:p&&!f?"thinking":b.activity,turnStartedAt:p&&!f?b.busy&&b.turnStartedAt?b.turnStartedAt:
u:b.turnStartedAt,lastEventAt:u,items:[...Ye(b).items,{kind:"user",text:n,at:u,submission:h,followup:!!b.busy,...s?{assetChange:s}:{},...b.info?.model?{model:b.info.model,effort:b.info.effort??""}:{},
...r.length?{attachments:r}:{}}]})),!d?.runtime)return Ae(e,b=>({...b,items:[...b.items,{kind:"error",text:"This conversation could not be opened, so the message was not sent."}]})),!i;if(!c.ok)return Ae(
e,b=>Pr({...b,items:[...b.items,{kind:"error",text:"The model change did not go through, so the message was not sent.",resend:{text:t,shown:n,attachments:r}}]},"error")),!i;mo(e);try{let b=r.length?`${r.
map(Ep).join(`
`)}
${t}`:t,A=await Ue("prompt.submit",{session_id:d.runtime,submission_id:h,text:b});m&&(A?.status==="queued"||A?.status==="streaming")&&Ae(e,x=>{let K=x.items.findIndex(N=>N.submission===h);if(K===-1)return x;
let w={...x.items[K],followup:!1},E=x.items.filter(N=>N.submission!==h);if(A.status==="queued")return{...x,items:E,queued:[...x.queued??[],w]};let v=E.findIndex((N,R)=>R>=K&&N.kind==="end"),S=v===-1?K:
v+1;return{...x,items:[...E.slice(0,S),w,...E.slice(S)]}})}catch(b){let{message:A}=le(b);return Ae(e,x=>Pr({...x,items:[...x.items,{kind:"error",text:A,resend:{text:t,shown:n,attachments:r}}]},"error")),
/not.?found|4007|unknown session/i.test(A)&&us(e),!i}return!0}o(Tr,"sendBuildChat");async function jl(e){let t=Ke.get()[e];t?.runtime&&await Ue("session.interrupt",{session_id:t.runtime}).catch(()=>{})}
o(jl,"stopBuildChat");async function $p(e){let t=Ke.get()[e];if(!(!t?.runtime||t.resuming)){if(ut()){P.notify({kind:"warning",message:Lt});return}Ae(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await Ue(
"session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,i=n?.pending??n?.info?.pending_submissions??[];for(let l of Di(i)){if(ut()){Ae(e,c=>({...c,resuming:!1})),P.notify({kind:"\
warning",message:Lt});return}await Ue("prompt.resolve_unknown",{session_id:r,admission_id:l.id})}let s=Array.isArray(i)&&i.some(l=>l?.status==="queued");Ae(e,l=>({...l,lost:[],resuming:!1})),s||await Tr(
e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){Ae(e,r=>({...r,resuming:!1,lostFailure:le(n).message}))}}}o($p,"resumeBuildChat");async function Ll(e,t,n){
let r=Ke.get()[e];if(!r?.runtime)return;let i=t.payload??{},s;if(t.requestId&&t.kind==="clarify")s=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await Ue("clarify.lock",{request_id:t.requestId,question_id:l,
answer:c??""})}catch(l){if(!le(l).notLoaded)throw l;if((await Ue("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")s=Ue("approval.respond",{session_id:r.runtime,choice:n,...i.request_id?{request_id:i.request_id}:{}});else{let l=i.prompt_id??i.request_id,c=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");s=Ue("clarify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await s;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),c=typeof n=="string"?[ds[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));Ae(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,
answered:l,answers:c}:u)}))}catch(l){P.notify({kind:"error",message:`Could not answer Hermes: ${le(l).message}`})}}o(Ll,"answerBuildPrompt");function Or(e){let t=ct();t&&typeof P.openSession=="functio\
n"&&P.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>P.notify({kind:"error",message:`Could not open the chat: ${le(n).message}`}))}o(Or,"openInFullChat");var it=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),ho=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),go=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function qi({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||it(e.path);return g("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(G,{name:"close",size:10})}):null]})}o(qi,"AttachmentCh\
ip");var Kt=An(null),Bn=new Map,sn=new Map,Wi=new Set,nr=new Set,Vl=ge(0),ef=200,Yl=32*1024*1024,ey=15e3,ps={state:"loading"},tf={state:"none"},Gi=0,Hl=0,Ql=!1,nf=o((e,t,n)=>JSON.stringify([n,e,t]),"assetK\
ey"),Xl=o(e=>Bn.get(e)??sn.get(e),"findAsset"),rf=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>ey,"expired");function Zl(e){let t=sn.get(e);t&&(Gi-=t.bytes,sn.delete(e),Wi.delete(e))}o(Zl,"dropCachedAsse\
t");function ty(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),i=sn.size<ef&&Gi+r<=Yl;if(!(r>Yl||!e.listeners.size&&!i))for(e.bytes=r,sn.set(e.key,e),
e.listeners.size||Wi.add(e.key),Gi+=r;sn.size>ef||Gi>Yl;)Zl(Wi.values().next().value??sn.keys().next().value)}o(ty,"keepCachedAsset");async function ny(e){let{path:t,version:n,root:r}=e,i=tf;try{let s=typeof n==
"string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,c=await Oe(xu,{path:t,root:r,...l?{version:l}:s?{at:s}:{}},2e4);i=c?.ok&&typeof c.
dataUrl=="string"?{state:"ok",asset:c}:{state:"none",code:c?.code??null}}catch{}if(Bn.get(e.key)===e&&!(!e.listeners.size&&(Bn.delete(e.key),i.state!=="ok"))){e.result=i,e.failedAt=i.state==="ok"?0:Date.
now(),ty(e);for(let s of e.listeners)s(i)}}o(ny,"loadAsset");function ry(){for(Ql=!1;Hl<4&&nr.size;){let e=nr.values().next().value;if(nr.delete(e),!e.listeners.size){Bn.delete(e.key);continue}Hl+=1,ny(
e).finally(()=>{Hl-=1,of()})}}o(ry,"pumpAssets");function of(){!Ql&&nr.size&&(Ql=!0,queueMicrotask(ry))}o(of,"scheduleAssetPump");function Jl(e,t,n,r){let i=nf(e,t,n),s=Xl(i),l=rf(s);if(s?l?(Zl(i),s.result=
ps,s.failedAt=0,nr.add(s)):sn.delete(i)&&(sn.set(i,s),Wi.delete(i)):(s={key:i,path:e,version:t,root:n,listeners:new Set,result:ps,failedAt:0},nr.add(s)),Bn.set(i,s),s.listeners.add(r),of(),l)for(let c of s.
listeners)c(s.result);else s.result!==ps&&r(s.result);return()=>{s.listeners.delete(r),s.listeners.size||queueMicrotask(()=>{s.listeners.size||Bn.get(i)!==s||(nr.delete(s)||s.result!==ps)&&Bn.delete(i)})}}
o(Jl,"subscribeAsset");function bo(...e){let t=new Set(e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,i]of sn)n(i)&&Zl(r);for(let[r,i]of Bn)n(i)&&(Bn.delete(
r),nr.delete(i));Vl.set(Vl.get()+1)}o(bo,"forgetAsset");function _l(){return oe(Vl)}o(_l,"usePutBack");function Ut(e,t){let n=_l(),r=Fe(Kt),i=e?nf(e,t,r):null,s=i?rf(Xl(i)):!1,l=be(c=>e?Jl(e,t,r,c):()=>{},
[e,t,r,n,s]);return gu(l,()=>i?Xl(i)?.result??ps:tf)}o(Ut,"useAsset");function rr(e,t){let n=Fe(Kt),r=Ut(e,t),{state:i,asset:s}=r,l=F(null);ke(()=>{i!=="loading"&&(l.current=i==="ok"?{path:e,version:t,
root:n,asset:s}:null)},[e,t,n,i,s]);let c=l.current;return i==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(rr,"useAssetPreview");var sf=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),af=new WeakMap;function or(e,t){let n=t?t.join(","):"plain",r=af.get(e);if(r||(r=new Map,af.set(e,r)),r.has(n))return r.get(n);let i=document.
createElement("canvas");i.width=e.naturalWidth,i.height=e.naturalHeight;let s=i.getContext("2d");if(!s)return e;s.drawImage(e,0,0);try{let l=s.getImageData(0,0,i.width,i.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&sf.has(p)){let f=d[sf.get(p)];c[u]=f>>16&
255,c[u+1]=f>>8&255,c[u+2]=f&255}}s.putImageData(l,0,0)}catch{}return r.set(n,i),i}o(or,"paintSheet");function $l(e){return e<16?0:e/2-8}o($l,"spriteOriginX");function Ir(e,t,n,{width:r,height:i,left:s,
top:l,scale:c,flip:d=!1}){let u=$l(r);for(let p of n??[]){let f=u+(Number(p.x)||0),m=Number(p.y)||0,h=!!p.flipX!==d,b=d?r-f-8:f,A=i-16-m;e.save(),e.translate(s+(b+(h?8:0))*c,l+(A+(p.flipY?16:0))*c),e.
scale(h?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(Ir,"drawSpriteFrame");function lf(e){let t=e?.animations??[],n=o(r=>r.some(i=>i.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let i=t.find(s=>s.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(i&&n(i.frames))return{
...r,frames:i.frames,flip:!0}}return null}).filter(Boolean)}o(lf,"spriteAnimations");function zi(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(zi,"spriteFrameMs");function cf(e,t){
return Object.assign(e,{naturalHeight:t.naturalHeight,naturalWidth:t.naturalWidth})}o(cf,"canvasImage");function fs({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:i,asset:s}=rr(e.path,e.version);return i==="none"?null:i==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${s.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${s.name} · ${s.width}×${s.height}`,
type:"button",children:a(Cn,{animate:n==="lg",loaded:s})})}o(fs,"AssetThumb");function df({loaded:e,animate:t=!1,className:n="cs-b-spr"}){let r=F(null),i=ec(e.dataUrl),s=e.sprite,l=s.moving?.frames?.length>
1?s.moving:null,c=t&&l?l.frames:null,[d,u]=M(0),p=zi(s.animSpeed);U(()=>{if(!c)return;let A=setInterval(()=>u(x=>(x+1)%c.length),p);return()=>clearInterval(A)},[c?.length,p]);let f=c?c[d%c.length]:s.standing?.
tiles,m=c?!!l.flip:!!s.standing?.flip,h=s.canvasWidth??s.frameWidth??16,b=s.canvasHeight??s.frameHeight??16;return ke(()=>{let A=r.current,x=A?.getContext?.("2d");if(!x||!i)return;let K=4;A.width=h*K,
A.height=b*K,x.imageSmoothingEnabled=!1,x.clearRect(0,0,A.width,A.height);let w=or(i,s.palette??null);f?.length?Ir(x,w,f,{flip:m,height:b,left:0,scale:K,top:0,width:h}):x.drawImage(w,0,0,s.frameWidth??
h,s.frameHeight??b,0,0,h*K,b*K)},[i,f,m,h,b,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:n,ref:r,style:{aspectRatio:`${h} / ${b}`}})}o(df,"SpriteImage");function Cn({loaded:e,animate:t=!1}){
return e.sprite?a(df,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Cn,"SheetFrame");function uf({asset:e,className:t,fallback:n=null}){let{state:r,asset:i}=Ut(e.path,e.version);
return r!=="ok"?n:i.sprite?a(df,{className:t?`cs-b-spr ${t}`:"cs-b-spr",loaded:i}):a("img",{alt:"",className:t,draggable:!1,src:i.dataUrl})}o(uf,"AssetImage");function pf({assets:e,onOpen:t,size:n="sm",
max:r=6,freshFrom:i=null}){if(!e.length)return null;let s=e.slice(-r);return g("span",{className:"cs-b-strip",children:[...s.map(l=>a(fs,{asset:l,fresh:i!=null&&l.at!=null&&l.at>=i,onOpen:t,size:n},`${l.
path}#${l.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(pf,"AssetStrip");function ec(e){let[t,n]=M(null);return U(()=>{if(!e){n(null);return}
let r=!0,i=document.createElement("img");return i.onload=()=>r&&n(i),i.src=e,()=>{r=!1}},[e]),t}o(ec,"useImage");function ff({image:e,frame:t,scale:n,className:r}){let i=F(null);return ke(()=>{let s=i.
current;if(!s||!e||!t?.w||!t?.h)return;let l=s.getContext?.("2d");l&&(s.width=t.w*n,s.height=t.h*n,l.imageSmoothingEnabled=!1,l.clearRect(0,0,s.width,s.height),l.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,
t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{className:r,ref:i})}o(ff,"FrameCanvas");function mf(e,t=16){try{let n=document.createElement("canvas");n.width=Math.min(e.naturalWidth,512),n.height=Math.
min(e.naturalHeight,512);let r=n.getContext("2d");if(!r)return[];r.drawImage(e,0,0);let{data:i}=r.getImageData(0,0,n.width,n.height),s=new Map;for(let l=0;l<i.length;l+=4){if(i[l+3]<128)continue;let c=`\
#${[i[l],i[l+1],i[l+2]].map(d=>d.toString(16).padStart(2,"0")).join("")}`;if(s.set(c,(s.get(c)??0)+1),s.size>Math.max(64,t))break}return[...s].sort((l,c)=>c[1]-l[1]).slice(0,t).map(([l])=>l)}catch{return[]}}
o(mf,"imagePalette");var hf=/(^|\s)@([^\s@]{0,40})$/,tc=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later"),oy={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",image:"\
Image"};function gf({items:e,query:t,index:n,onPick:r,onHover:i}){return g("div",{className:"cs-b-mention",role:"listbox",children:[g("div",{className:"cs-b-mention-head",children:[a("span",{className:"\
cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((s,l)=>g("button",{"aria-selecte\
d":l===n,className:"cs-b-mention-row",onClick:o(()=>r(s),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>i(l),"onMouseEnter"),role:"option",type:"button",children:[a(sy,
{asset:{path:s.path,version:`list:${s.modifiedAt}`}}),a("b",{children:s.name}),a("span",{className:"cs-faint",children:oy[s.kind]??"Image"})]},s.path)):e?a("p",{className:"cs-small cs-faint",children:t?
"No asset matches that.":`No pictures yet. They show up here as ${se} draws them.`}):null]})}o(gf,"MentionPicker");function bf(e,t){let[n,r]=M(null);return U(()=>{if(!e){r(!1);return}let i=!0;return Oe(
yu,{game:e},2e4).then(s=>i&&r(s?.ok&&Array.isArray(s.assets)?s.assets:!1)).catch(()=>i&&r(!1)),()=>{i=!1}},[e,t]),n}o(bf,"useProjectAssets");function sy({asset:e,size:t="sm",animate:n=!1}){let{state:r,
asset:i}=Ut(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th ${t}${r==="loading"?" loading":""}`,children:r==="ok"?a(Cn,{animate:n,loaded:i}):null})}o(sy,"AssetTile");function Fi(e,t,n=""){let r=er.get(),i=r[e];er.set({...r,[e]:{seq:(i?.seq??0)+1,text:n,attach:t}})}o(Fi,"attachToBuild");function xf({busy:e,disabled:t,placeholder:n,onSend:r,onStop:i,stored:s=null,status:l=null,
picker:c=null,game:d=null,fresh:u=!1,ask:p=null}){let[f,m]=M(""),[h,b]=M([]),[A,x]=M(null),[K,w]=M(0),E=oe(er)[s??""]??null,v=F(null),S=bf(A&&d?d.id:null,A?"open":"closed"),N=(A?.query??"").toLowerCase(),
R=Array.isArray(S)?S.filter(k=>!N||String(k.name).toLowerCase().includes(N)||String(k.file??"").toLowerCase().includes(N)).slice(0,8):S===!1?[]:null;U(()=>{if(E&&!E.used){er.set({...er.get(),[s??""]:{
...E,used:!0}}),E.attach?.length&&b(y=>Cl(y,E.attach)),E.text&&m(y=>y.trim()?`${y.trimEnd()}
${E.text}`:E.text);let k=o(()=>v.current?.focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(k):k()}},[E?.seq,s]),ke(()=>{let k=v.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(k.scrollHeight,200)}px`)},[f]);let C=o((k,y)=>{let I=d?hf.exec(k.slice(0,y??k.length)):null;I?(x({start:(y??k.length)-I[2].length-1,query:I[2]}),w(0)):x(null)},"track"),B=o(k=>{if(!k||
!A||t)return;let y=v.current,I=y?.selectionStart??f.length,D=`${f.slice(0,A.start)}${f.slice(I)}`.replace(/^\s+$/,"");m(D),b(W=>Cl(W,[{path:k.path,name:k.name}])),x(null),tc(()=>{y?.focus?.(),y?.setSelectionRange?.(
A.start,A.start)})},"choose"),T=o(()=>{let k=v.current,y=k?.selectionStart??f.length,I=f.slice(0,y),D=I&&!/\s$/.test(I)?" @":"@",W=`${I}${D}${f.slice(y)}`;m(W),x({start:y+D.length-1,query:""}),w(0),tc(
()=>{k?.focus?.(),k?.setSelectionRange?.(y+D.length,y+D.length)})},"openPicker"),O=o(async()=>{let k=f.trim();!k&&!h.length||t||u&&!await r(k,h)||(m(""),b([]),x(null),u||r(k,h))},"send");return p?g("d\
iv",{className:"cs-b-comp asking",children:[l,p,e?a("div",{className:"cs-b-comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(st,{label:`Stop ${se}`,children:g("button",{"aria-label":"Stop",
className:"cs-b-stop",onClick:i,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):g("div",{className:"cs-b-comp",children:[l,A&&d&&!t?a(gf,{index:K,
items:R,onHover:w,onPick:B,query:A.query}):null,h.length?a("div",{className:"cs-b-chips",children:h.map(k=>a(qi,{item:k,disabled:t,onRemove:o(y=>b(I=>I.filter(D=>$n(D)!==$n(y))),"onRemove")},$n(k)))}):
null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>x(null),"onBlur"),onChange:o(k=>{m(k.target.value),C(k.target.value,k.target.selectionStart)},"onChange"),onKeyDown:o(k=>{if(A&&
d){let y=R?.length??0;if(k.key==="Escape"){k.preventDefault(),x(null);return}if(y&&(k.key==="ArrowDown"||k.key==="ArrowUp")){k.preventDefault(),w(I=>(I+(k.key==="ArrowDown"?1:y-1))%y);return}if(y&&(k.
key==="Enter"||k.key==="Tab")&&!k.shiftKey){k.preventDefault(),B(R[Math.min(K,y-1)]);return}}k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),O())},"onKeyDown"),placeholder:n,
ref:v,rows:1,value:f}),g("div",{className:"cs-b-comp-row",children:[d?a(st,{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:g(q,{"aria-label":"\
Mention an asset",disabled:t,onClick:T,size:"sm",variant:"ghost",children:["@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(st,{label:`Stop ${se}`,
children:g("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:i,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"\
cs-b-send",disabled:t||!f.trim()&&!h.length,onClick:O,type:"button",children:[a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(xf,"BuildComposer");var Dr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],ji=o(e=>Dr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),
"effortLabel");function nt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(s,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(s,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,
"");let r=[];for(let s of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(s)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${s}`:r.push(s)}return{name:r.map(s=>/^gpt$/i.test(s)?"GPT":/^[a-z]/.test(
s)?s[0].toUpperCase()+s.slice(1):s).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(nt,"modelName");var Af=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"pro\
viderMark");function Rn(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,i)=>[r.slug,n.filter(s=>s===n[i]).length>
1?n[i]+(t[i][1]??"").toLowerCase():n[i]]))}o(Rn,"providerMarks");var yf=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),nc=o((e,t,n="a file")=>r=>{let i=it(r?.path??r?.file_path)||n;return[`${e} ${i}`,`${t} ${i}`]},"fileWords"),
iy={music:"music",sound:"sound","music sound":"music and sound"},ay=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(i=>i?.kind))].sort(),n=t.filter(i=>i==="music"||i==="sound"),r=n.
length===0?"art":n.length===t.length?iy[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),ly={project_create:["Creating the project","Created the project"],
project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:ay,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
"Writing music","Wrote music"],asset_update:["Updating the art","Updated the art"],asset_delete:["Removing art","Removed art"],sprite_edit:["Tuning a sprite","Tuned a sprite"],sprite_inspect:["Looking\
 at a sprite","Looked at a sprite"],sprite_preview:["Previewing a sprite","Previewed a sprite"],sprite_contact_sheet:["Laying out the animation","Laid out the animation"],palette_create:["Making a pal\
ette","Made a palette"],palette_update:["Changing a palette","Changed a palette"],palette_assign:["Colouring the scene","Coloured the scene"],palette_paint:["Painting colours","Painted colours"],palette_inspect:[
"Looking at the palettes","Looked at the palettes"],graphics_analyze:["Checking the graphics limits","Checked the graphics limits"],graphics_analyze_scene:["Checking the scene’s graphics","Checked t\
he scene’s graphics"],graphics_preview_scene:["Rendering the scene","Rendered the scene"],collision_edit:["Drawing walls","Drew walls"],collision_inspect:["Checking walls","Checked walls"],variable_set:[
"Setting a variable","Set a variable"],variable_inspect:["Reading a variable","Read a variable"],variable_delete:["Removing a variable","Removed a variable"],settings_update:["Changing game settings",
"Changed game settings"],engine_field_update:["Tuning the engine","Tuned the engine"],engine_field_inspect:["Reading engine settings","Read engine settings"],tilemap_atlas_create:["Making a tile set",
"Made a tile set"],tilemap_create:["Building the map","Built the map"],tilemap_edit:["Editing the map","Edited the map"],tilemap_compile:["Compiling the map","Compiled the map"],tilemap_inspect:["Chec\
king the map","Checked the map"],world_dependencies:["Tracing how scenes connect","Traced how scenes connect"],rom_build:["Building the game","Built the game"],rom_inspect:["Checking the ROM","Checked\
 the ROM"],web_build:["Building the playable copy","Built the playable copy"],web_preview:["Getting the player ready","Got the player ready"],web_preview_close:["Closing the player","Closed the player"],
present_game:["Handing you the game","Handed you the game"],emulator_run:["Starting the emulator","Started the emulator"],emulator_replay:["Replaying the playtest","Replayed the playtest"],emulator_step:[
"Playing the game","Played the game"],emulator_observe:["Looking at the screen","Looked at the screen"],emulator_inspect:["Reading the game’s memory","Read the game’s memory"],emulator_audio:["Che\
cking game audio","Checked game audio"],emulator_debug:["Checking the game state","Checked the game state"],emulator_checkpoint:["Saving a checkpoint","Saved a checkpoint"],emulator_clip:["Recording a\
 clip","Recorded a clip"],emulator_review:["Reviewing the playtest","Reviewed the playtest"],emulator_recording:["Saving the recording","Saved the recording"],emulator_status:["Checking the emulator",
"Checked the emulator"],emulator_close:["Closing the emulator","Closed the emulator"],toolchain_prepare:["Installing the toolchain","Installed the toolchain"],toolchain_doctor:["Checking the toolchain",
"Checked the toolchain"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"],game_info:["Writing the game card","Wrote the game card"],playtest:["Running the test plan","\
Ran the test plan"],game_publish:["Working with GitHub","Worked with GitHub"],device:["Checking the Chromatic","Checked the Chromatic"],device_capture:["Opening the Chromatic feed","Opened the Chromat\
ic feed"],play:["Streaming to the Chromatic","Streamed to the Chromatic"],flash:["Writing the cartridge","Wrote the cartridge"],setup:["Setting up the Chromatic","Set up the Chromatic"],skill_view:o(e=>[
`Reading the ${yf(e)} guide`,`Read the ${yf(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:nc("Writing","Wrote"),
patch:nc("Editing","Edited"),read_file:nc("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=it(e?.image_url)||"an image";return[`Looking at ${t}`,`\
Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Li=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status","build_report"]),rc=new Set(["rom_build","web_build","web_preview","present_game"]),_e=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTo\
ol");function wt(e){let t=_e(e.name),n=ly[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;let i=t.replace(/[_.]/g," ");
return[`Using ${i}`,`Used ${i}`]}o(wt,"stepWords");function wf(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;if(_e(e.name)==="terminal"&&
e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(wf,"stepDetail");function vf(e,t){return typeof e!="string"||!/\.(png|gif|jpe?g|webp)$/i.test(e)?null:ho(e)?e.replace(/^file:\/\//,
""):go(t,e)}o(vf,"imagePath");function kf(e,t){return e.state!=="done"||!_e(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>vf(n,t)).filter(n=>n&&Mn(n)==="Playtest frame")}o(kf,"capture\
dFrames");function Kf(e,t){let n=[],r=o(i=>{let s=vf(i,t);s&&!n.includes(s)&&n.push(s)},"add");r(e.image);for(let i of e.info?.images??[])r(i);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);
for(let i of e.info?.assetPaths??[])r(i);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Kf,"stepImages");function Mn(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.
test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(Mn,"ass\
etKind");var cy=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Ef(e,t){let n=[],r=0;for(let i of String(e??"").matchAll(cy)){let s=i[2].trim().replace(/^file:\/\//,""),l=ho(s)?
s:go(t,s);l&&(n.push({type:"text",text:e.slice(r,i.index)}),n.push({type:"image",path:l,line:i[0]}),r=i.index+i[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(i=>i.type===
"image"||i.text.trim())}o(Ef,"replySegments");function ms(e,t){return e.flatMap(n=>Ef(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Mn(r.path),step:"In th\
e reply",at:n.at??null})))}o(ms,"replyAssets");function dy({asset:e,line:t,onOpen:n,featured:r}){let i=to(),{state:s,code:l,asset:c}=rr(e.path,e.version);if(s==="none")return Jo?a(Jo,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(s==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return g("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:i,onClick:o(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Cn,{loaded:c})}),g("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(dy,"ReplyImage");var sr=ni(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let i=Ef(e.text,t),s=ms(
[e],t),l=[];return i.forEach((c,d)=>{if(c.type==="image"){let u=s.find(m=>m.path===c.path),p=a(dy,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),f=l[l.length-1];f?.images?f.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(Jo?a(Jo,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));function Sf(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(Sf,"ago");function an(e,t=1e3){let[n,
r]=M(()=>Date.now());return U(()=>{if(!e)return;r(Date.now());let i=setInterval(()=>r(Date.now()),t);return()=>clearInterval(i)},[e,t]),n}o(an,"useNow");function xo(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(xo,"spanWords");function Ao(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Ao,"clock");function ln(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(ln,"timeOfDa\
y");var uy={failed:"error",stopped:"debug-stop",unknown:"question"};function Yi({tool:e,assets:t,onOpenAsset:n,freshFrom:r,named:i=!1}){let[s,l]=wt(e),c=e.state==="running",d=wf(e),u=typeof e.progress?.percent==
"number"?Math.max(0,Math.min(100,e.progress.percent)):null;return g("div",{className:"cs-b-tool","data-state":e.state,children:[g("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-\
ico",children:c?a("i",{className:"cs-b-spin"}):a(G,{name:uy[e.state]??"check",size:12})}),a("span",{className:c?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:c?s:e.state==="failed"?`${s} fai\
led`:l}),i?a("code",{className:"cs-b-tool-id",children:_e(e.name)}):null,d?a("span",{className:"cs-b-tool-detail",title:d,children:d}):null,t.length?a(pf,{assets:t,freshFrom:r,onOpen:n,size:"xs"}):null,
a("span",{className:"cs-grow"}),c?null:typeof e.duration=="number"&&e.duration>=1?a("span",{className:"cs-b-dur",children:xo(e.duration*1e3)}):null]}),u!=null&&c?a("div",{className:"cs-b-bar",children:a(
"i",{style:{width:`${u}%`}})}):null]})}o(Yi,"StepRow");function yo(e){let t=[],n=null;return e.forEach((r,i)=>{r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${i}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0)}),t}o(yo,"deriveTurns");function Hi(e,t){let n=[],r=[],i=[],s=null,l=null,c=null,d=e.items.some(N=>N.kind==="clarify");for(let N of e.items)if((N.kind===
"assistant"||N.kind==="thought")&&!N.held&&N.text.trim())n.push({type:N.kind==="thought"?"thought":"text",item:N});else if(N.kind==="tools")for(let R of N.tools){let C=_e(R.name),B=C==="build_report"&&
R.state!=="failed"?R.info?.report??R.report:null;B&&(l=B,c=R.info?.reportedAt??R.finishedAt??R.startedAt??null),!Li.has(C)&&!(C==="clarify"&&d)&&n.push({type:"step",tool:R})}else N.kind==="clarify"||N.
kind==="approval"?N.answered?n.push({type:"asked",item:N}):r.push(N):N.kind==="error"?i.push(N):N.kind==="end"&&(s=N);let u=n.length;for(;s&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(N=>N.type!==
"text"),f=p===-1||p>=u?u:p,m=Math.max(f,n.slice(0,u).findLastIndex(N=>N.type!=="text")+1),h=n.slice(0,f),b=n.slice(m,u),A=[...n.slice(f,m),...n.slice(u)].map(N=>N.type==="text"?{type:"note",item:N.item}:
N),x=A.filter(N=>N.type==="step").map(N=>N.tool),K=[],w=[];for(let N of x){let R=kf(N,t),C=new Map;for(let B of Kf(N,t)){let T=K.findIndex(y=>y.path===B),O=fy.test(_e(N.name))&&(T===-1||K[T].looked);T!==
-1&&K.splice(T,1);let k={path:B,version:N.id,kind:Mn(B),step:wt(N)[1],at:N.startedAt??null,looked:O};K.push(k),C.set(B,k),!R.length&&!O&&k.kind==="Playtest frame"&&w.push(k)}for(let B of R)w.push(C.get(
B))}let E=x.filter(N=>rc.has(_e(N.name))),v=E[E.length-1]??null,S=[...x].reverse().find(N=>_e(N.name)==="present_game"&&N.state==="done")??null;return{intro:h.map(N=>N.item),outro:b.map(N=>N.item),replies:n.
filter(N=>N.type==="text").map(N=>N.item),entries:A,steps:x,prompts:r,errors:i,end:s,assets:K,frames:w,built:E.some(N=>N.state==="done"),buildFailed:v?.state==="failed"?v.info?.error??"The build faile\
d.":null,buildState:sc(oc(e)),report:l,reportAt:c,note:S?.info?.note??null,unfinished:Tl(l?.unfinished,S?.info?.unfinished),running:x.find(N=>N.state==="running")??null}}o(Hi,"turnParts");var py=new Set(
["rom_build","web_build"]);function oc(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)py.has(_e(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}o(oc,
"lastCompile");function sc(e){return e?e.state==="done"?"built":e.state:null}o(sc,"compileState");function Nf(e){return _e(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}o(Nf,"isGameBu\
ild");function Vi(e){let t=[];return e.forEach((n,r)=>{let i=oc(n),s=sc(i);if(!s)return;let l=null,c=null,d=null,u=n.user?.at??null,p=null;for(let m of n.items)if(m.kind==="end")d=m.at??d,u=u??m.startedAt??
null;else if(m.kind==="tools")for(let h of m.tools){_e(h.name)==="build_report"&&h.state!=="failed"?l=h.info?.report??h.report??l:_e(h.name)==="present_game"&&h.state==="done"&&(c=h.info?.unfinished??
null);for(let b of h.state==="failed"?[]:h.info?.images??[])Mn(b)==="Playtest frame"&&(p={path:b,version:h.id,kind:"Playtest frame"});u=u??h.startedAt??null}let f=String(n.user?.text??"").trim().split(
`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:s,title:l?.title??(f?f.length>48?`${f.slice(0,47)}…`:f:`Build ${t.length+1}`),startAt:u,endAt:d,unfinished:!!Tl(l?.unfinished,c),buildRef:Nf(i)?i.info?.
buildRef??null:null,resultCall:Nf(i)?i.resultCall??null:null,thumb:p})}),t}o(Vi,"buildHistory");function Bf(e){let t=sc(oc(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.
some(r=>r.state==="done"&&rc.has(_e(r.name))))}o(Bf,"turnBuilt");var fy=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Qi(e,t){let n=e.assets.
filter(r=>!r.looked&&r.kind!=="Playtest frame");for(let r of ms(e.replies,t))r.kind!=="Playtest frame"&&!n.some(i=>i.path===r.path)&&n.push(r);return n}o(Qi,"madeAssets");var my=o(e=>e.name===_n&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Rf=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(my):[]),"spawnSteps"),Xi=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Cf=o((e,t)=>!!Xi(e)&&Xi(e).slice(0,400)===Xi(t).slice(0,400),"sameGoal");function Mf(e,t,n,{found:r=null,task:i=null,result:s=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:i?.status??s?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Xi(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??s?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??i?.summary??s?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??i?.duration??s?.duration??null,waited:d.state==="running",live:!!r,noticed:!!i}}o(Mf,"helperOf");function hy(e,{live:t,claimed:n,named:r,notices:i}){let s=e.info?.helpers??
null,l=new Set([s?.delegationId,...s?.units.map(h=>h.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:s?.goals??[],d=Math.max(c.length,s?.results.length??
0,s?.subagentIds.length??0),u=s?.delegationId??null,p=e.gatewayId??e.id,f=[];for(let h=0;h<d;h++){let b=s?.refused.find(N=>N.index===h)??null,A=s?.results.find(N=>N.index===h)??b,x=s?.subagentIds[h]??
A?.subagentId??null,K=c[h]??"",w=o(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?Cf(N.goal,K):N.taskIndex===h):(N.taskIndex==null||N.taskIndex===h)&&Cf(N.goal,K)),"matc\
hes"),E=b?null:t.find(N=>!n.has(N.id)&&w(N))??null;E&&n.add(E.id);let v=s?Ei(i,s,h):null,S={delegationId:u,callId:p,index:h,goal:K};f.push(Mf(`${e.id}:${h}`,h,K,{found:E,task:v,result:A,id:x,origin:S,
tool:e}))}return(!!s||f.some(h=>h.live||h.noticed))&&f.length?{stepId:e.id,ids:l,delegation:s,helpers:f}:null}o(hy,"spawnHelpers");function gy(e,t){let n=e.find(i=>i.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(i=>i.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(i=>i.index===r)??null}o(gy,"noticedHelper");function by(e){let t=e.flatMap(Rf).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(i=>i.subagentId)]:[]});return new Set(t.filter(Boolean))}o(by,"namedIds");function Zi(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:by(e),notices:Ki(e.map(d=>d.user).filter(Boolean))},i=new Map;for(let d of[...e].reverse()){let u=Rf(d).reverse().map(p=>hy(p,r)).filter(Boolean).reverse();
u.length&&i.set(d.key,u)}let s=[...i.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>Mf(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=i.get(d.key)??[],p=[...u.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],f=d.user?.notice?{...d.user.notice,helper:gy(s,d.user.notice)}:null;(p.length||f)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(m=>m.stepId),notice:f})}return c}o(
Zi,"helperGroups");var xy=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Ji(e,t){let n=[...e.values()].
flatMap(i=>i.helpers);if(t?.id)return n.find(i=>i.id===t.id)??null;let r=t?.origin?n.filter(i=>i.origin&&xy(i.origin,t.origin)):[];return r.length===1?r[0]:null}o(Ji,"findHelper");function Pf(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(s=>s.type!=="step"||!n.has(s.tool.id)),i=e.steps.filter(s=>!n.has(s.id));return{...e,entries:r,steps:i,running:i.find(s=>s.state==="running")??null}}o(Pf,
"withoutHelperSteps");var Tf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1ElEQVR42qWYbWiVZRjHf+c552w7czm3qSsLp2wOsbZelJwv","y4gE5yCCohWtMCrqSxb1oYJKCBIK6kMUReQgSXohoqiQXlFKzGjarHxbrtZctpatbe7\
lbOecpy//e1zePWfTeuDhOee5X67/","9fa/rvuJMfMVB3JAaN6VAyuBdcAaoBr4C+gGDgGfAHuAUbNH9ixkEZthLCYwAJcB9cD5wAngMPAzsAy4DbjH7BcK2HbgJWD4","XEDls4q71ktjZyV3DwLbgHmat1wgQgl2834CNmhO8H/AXCANLYisgFlwfwIbtaYa6NL7S\
d1u3Z3/BZSbvAHoMUIzERYKjcDQ","gFoLpAUiqzljuhvOBZSbdKsRMgGcNv9zEjIB/KLfLwC3AO8AddrjWQ94D/Am0AJUmPicEcxG4AjQJ6scBvql8bAn5BXgCa07","D/hCwR1T4HcDb8iFW4yyz0xnpbg2CIX8EoFYBJwCngMuBL4FngZelJX2AluV2o8Dm+SOXqB\
dcRUCB4CDQAlQDFwP3AS8Bfwt","UGEUIIArgN3Al8qM48Ax4DXgd4EFOAm8C4wAcwW6ASgEGoEO4HuBeA8oBVo1JwHUCvjeKEAJvZgL3A+MyxrLBXAhkARScluh","4ZkTiq9Sk3kx4GrgawnrF3f1aK8RzWmRtdPGQ2dcTWLagYhMsoHZmyfbLPfsk/bHDC+556jWT\
8qaPudNBVYjUGYsZktFzizs","NOwdmjG7V63JokGle7FiMiXgCeBaY+1/bbJQAyltFBj+CaRRJfCdCdiMAeXXuouBGtFAHJgjD9hyNS2gmOdLJ6RdnJPU3Abg","UwlJ6hnodoLmKKBzwCygAJht3OVkLgXmS2bMBjXAb2YgNEL6gHtV1WtlofdVVIsVlI7Z6z2lAqN\
cIOsPiF5CAa8F/tD4GYV3","hSaN69kFPKzsc9dVwDfAUeBl8ZO7apRBNv56RRcu6E+KTlwFCE19S1geCrQ4rhajV+n9gwpsh+YO6dmq+FkrVu+XtndrXUyU","8DawH6iSywrE3guMF/qAD6JS35m3BbhdaXtQfJLQggSwBGgDHlCDVqR1SxQjzkKZiMKcE2EOGSse8\
OIvb7O2A/hcvRBm0Wy5","qsxT5PKItiTqdzfwq3k/DCy2e9kCF8oKgTTer4xKmA2H5NIBr2Iv9rpLX0H3e55qGLJciZJhao5fcV0DllJNq1Qlj5k7MD53","gurOst8qVCyljew1UbGDEVJimJWIcmJJ0D3rzf8wDxgXyHFlma0SgauFiYiF5bJMtdJ5TPWpOyLmstK\
4xos1H0hMQV8ki0+a","8Tq1O11AYDcIDKBZwCpps1ocVOHFg3tWeoHZJT7zrwm5qsKMpyVrddQpKG5YN1TwNYpjouLNzV9lXJVWFzkSUecG9D6jvdOq","izkdJgDigdi43GTIIj1Lgbu0uNBwUdxr7GoMyH3A63liM6V94qKPcdMPXam4zQbmgOd8vcwQWqss4E4RG\
XOayJlOwdWsbuBJ","xYrNwiEDxoFMyWI5KVXl3NCkvsUF4EovxduAG0WSNwOP6U5pvMwAalax7PB4KRUR6EkFd0ZAp6hjUFZKAjeY4BudpjsMdaIA","eNDMa9a7nV7PFOahjkOSFZqTCbv04rhZsMNU6oypRxkBdtX6DhVR18J+KKDZaRSxgDpNh/GqTdOPzUeEh+T\
zStWdnPG9a8yS","+t8mRX7UXs1ya5CHGEOPw0rM3iUO0CllzyPSeL6astNqQRLmRGFLzIjc9SiwWWntuCVnQLgkiHlfR0JzisWSZQHwfMTJdCvw","lXeiyBr3LjXrUZ/zkVk/FvEdYCDP94GcDqIkFA+bdUbfIndtB65R4Zs0LnI1p0r99RGtB7hIMbZT3LVCibFL8\
VguzisSM1eZ","9jamYj7lz6T5KNUuV7kGardnnZxh8gU6VG5TIqxXb/SZGNtP9xLgOlmj0+x1VGORpaNJXyqeAi5VQ+9/hHIb7dG9SdYuF5j7","vNNx3DsQNimrMjoerXMe+AfFIDoJML+CnwAAAABJRU5ErkJggg=="].join("");var Of=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAGjElEQVR42p2Ya4xdVRXHf+vOTOv0RTtTKILpIy0Eqx3UEktb","WgyhSUuNftCkEEElEtEPYgIflARpopGIiTESiMQAiVWCGmNiIiGAGgw2WANqFXkIFIc\
WpTw6LX3embn355e1J5vDnVLcycne","5+y11157Pf5r7RO8Q1P7gG5EWH0bAtYAFwPrgeXAAWAUeAp4CNgZEccKj4jocAotTiJIABER3Xz/EDACnAnsA54GXgRWAlcB","11b8TMF2AD+MiMPvRqjptFLGm9SH1K5vbYfUu9XTk261+lTOdSq659XNSdP6v4VR36vua\
AjRScFq4V5XL8s1y9U9+X0in7Lu","C+9aqEKsblb3VptO9tCQ1YZWQl2ktlOITtIcz+fCUxaqEuYz1Sbj6pHqvZubjKv/zvHt6hXqL9VVyeN7DcH3qj9Tt6nDaqSP","vqMwl6nPqPtTK0+rr+WJDzc2+ZF6c66bq/5evSo3O1MdVe9LE26vDvvdk2mpX42I6KrDwHz\
gTuBK4BXgB8DncvwrYH9G1Ang","O8BR9ZYM+1XAB4EFSfd94FXgMWChuhXYDGxR74iIUbVVorgZ3qjr1dk5vkT9orpRXap+XP2G+ln1GnVlauH96suVn6lekTwu","zfed2b+g/jHNfkMzmqc0FBGqC4GvAifUx4HVwEeAxcAAMAi0gZkVzuwDjgCnAd18AviY+iegB\
byW2LU3eR1Nmm3qHUA7LWRT","S1vUA+qY07e9qY3uNPMFe3apj6n/qnCp9Mdy/YS6oZeWimNtSNv35+m72ZNjgD7guTxht6Jr8jo3aQI4BBwHZgFvpKY7uc+l","lbbfxmRxTgwmo1a+T+Z4AlgE/A14vZqzMlfN+APAinT0vgyWA410dVKByolqrXSBJ4Dx9KMWcCH\
wcG4ykH0rn7LRfGBOrp8N","zADmAcfyW9nzPPWM9OEpTOrP/j8pTBGqbLIf+FJm9XNTQ7/OpDorHZ0M55HGoVrV4Vqp/TFgOGnmJ89Xc75TO/UF6XQnst+j","fi2jr9BsVP+sPqveqZ5dza1Qj1ZobgbAK5XT/zcTbckAVvmtf8pkCU6PA9/KsHw+zTEL+KTaSpX+A\
/hJnup84DZ1JBG3+FQx","/z7g58CPcwwwlBqq/WhN048KKLYSrbcl1nw57X8MuCjV2QcsA24E/p4IvDsiTqjnALvTLMXRSzh3KvP9E1iSPhbpAqsBe2FR","VON71d+pm4rAmaPmqWerCxo58MM9ypJe41H1per7YXVZzWsqwaW39+fEOcBfIuJhtT8iuhFhRLwZES9\
HxFipKHP5sgqfelWj","ZXw6cDDHk6mpkZqmmXE7mewGgUfVRcDcUi7k06rgvmy06hRLrpkJA+1q7/VvyWW1yVJLcypkJSLGmtVKj/FI9e40tXqBk77E","tpIXN6RVumr091g4lKi8HFihHgd2RcRo0+cioqPOSFSmAZC1IJEB8h5gbiI/lXaXRsQetdWqnLlVCTQbW\
JunWQdszHqpdv7S","L0ofKjz2ZL3UbONpquFqvp17rXub31XF/eaMgIPqBnV+rwqvol9bRU1bvbkBkiXCxvL7ZPJu5wWhq+4oPFvqwrz4lQhZmv1p","wDURcVCdCURGYV8KU06zopJzF/DTRrBElbhnptbnpZbaOf9RdVZEdFrlglcluZUV8l6pro2IdkR0ImIy+05\
1gMVVzhoFvpm+","Ujv3m5UwRcjBzAzdPNSSYvMtWbeQobymyv4t4B7103lhvFy9Sb0JGEwzLqgE2prJcncDlwZ7OPpAOvdkCrqq+MIh9Vp1QP1U","Jr52Vd1N1+7L9ddXdFvz2wONOrvZulUl2c7x9iLQI1URXtq9VaaerC6KkylwydZXq7+oStjf5NWn48lbEei5q\
sK4qw7TB6uf","CDekzRcBLzUSZSnMBvL9HuCFTJqtNNnlPTJADZrFhzqZOgrvOUWgNxKxvw5cDZyRRdkR4Mmc6zYAr5MOeX1E3AhcV5UW7cp3","TNpO5Ze1cMPVt4lishnqbT1uprfkPaq+UXQq855X1md/lnp/tf54j/8AY9P8H+iqt5Z72ThwnXo7sD3NtQO4JBP\
fRGWiVp5+","SdbXz+R6gPdlxDyQGf2CTBeP5M13CFiYkLAueXSrdPPoVE5SB8pPKfUJ9cmU/q/qHxra6VZIflb+F7o7A2FT1ka/TcQebKD7","HPUT6q3p0IXXsznXM3VsyT8V31bPV1/s8ROqW12Td6qfTxQfSmG+UvGt0b2+mN6VUXtAvbikp/8BXZzVLVhZOMcAA\
AAASUVO","RK5CYII="].join("");var ic=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">%0A  <rect width="32" he','ight="32" rx="7" fill="%23f9f7f5"/>%0A  <g transform="translate(3.2 3.\
2) scale(0.301176)">%0A   ',' <path d="M81.7059 54.1818C78.5142 54.6039 55.4095 56.7847 55.4095 56.7847C55.4095 56.7847 73.55',"55 41.8118 75.8594 40.0496L72.5652 32.0864L53.2692 51.3455C47.3171 57.28\
57 49.3284 62.1476 57.73","76 62.1466L85 62.1447L81.7059 54.1818ZM12.4348 32.0864L9.14057 40.0496C11.4445 41.8118 29.5906 5","6.7847 29.5906 56.7847C29.5906 56.7847 6.48583 54.6039 3.29425 54.1818L3.8\
147e-06 62.1447L27.262","5 62.1466C35.6717 62.1476 37.683 57.2857 31.7308 51.3455L12.4348 32.0864ZM58.7645 22.8534L48.344","5 48.046C45.1308 55.8169 39.8694 55.8169 36.6556 48.046L26.2356 22.8534H34.8\
532C35.6009 25.6561 ",'42.5 48.1476 42.5 48.1476C42.5 48.1476 49.3169 25.9641 50.147 22.8534H58.7645Z" fill="%23280016"',"/>%0A  </g>%0A</svg>%0A"].join("");var If=["data:image/svg+xml,",'<svg width="1024" height="730" viewBox="0 0 1024 730" fill="none" xmlns="http://www.w3.org/2000/','svg">%0A<path d="M795.893 0C915.776 0 1012.95 97.9963 1012.95 218.88C1\
012.95 339.764 915.776 437',".76 795.893 437.76L1011.2 654.869C1038.55 682.447 1019.18 729.6 980.504 729.6H361.77C161.97 729.","6 0 566.273 0 364.8C0 163.327 161.97 0 361.77 0L795.893 0ZM361.77 145.92\
C241.89 145.92 144.708 2","43.916 144.708 364.8C144.708 485.684 241.89 583.68 361.77 583.68C481.649 583.68 578.831 485.684 ",'578.831 364.8C578.831 243.916 481.649 145.92 361.77 145.92Z" fill="%237624\
F4"/>%0A</svg>%0A'].join("");var Df=["data:image/svg+xml,",'<svg width="1024" height="730" viewBox="0 0 1024 730" fill="none" xmlns="http://www.w3.org/2000/','svg">%0A<path d="M795.893 0C915.776 0 1012.95 97.9963 1012.95 218.88C1\
012.95 339.764 915.776 437',".76 795.893 437.76L1011.2 654.869C1038.55 682.447 1019.18 729.6 980.504 729.6H361.77C161.97 729.","6 0 566.273 0 364.8C0 163.327 161.97 0 361.77 0L795.893 0ZM361.77 145.92\
C241.89 145.92 144.708 2","43.916 144.708 364.8C144.708 485.684 241.89 583.68 361.77 583.68C481.649 583.68 578.831 485.684 ",'578.831 364.8C578.831 243.916 481.649 145.92 361.77 145.92Z" fill="%23C8FF\
00"/>%0A</svg>%0A'].join("");var ac=["data:image/svg+xml,",'<svg width="24" height="15" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">%','0A<path d="M24 14.8323V14.8326H14.3246L9.16716 9.67507V14.8326H0V14.83\
14L9.16716 5.66422V0H9.167','74L24 14.8323Z" fill="black"/>%0A</svg>%0A'].join("");var lc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFnklEQVR42r2YTWwdZxWGn++bGceOXcdOUggISFuElMobQoyE","UFGVIBCgogpVQiqJhMSCClQoYpFNViy7QCzYAItKqI0XBFVFiHaBBFkQWNhxo0JRq9I\
mpWnt1n+X6+v7O3NeFjOeO3OZe2M7","ErOZq3PnfOed8/Oec8YxcD15sTaP0wVJp0m4X6YpEErkkGZkgAkklN9TmaTCncL/qmESApkagpsktuzj5PIzL55aKtp3uz8u","Xly7p+mjX2J6vOLAkuGRYExkhvvPmZAGdDOZzBZareSJK1fnGjmgDMyfMZ2pBDPiwLsBU\
9BdanXt7JWrcw0PkHnmTP7w/wtM","3978eOB/AeCevFibBy2WQlBSTj1WJasEU8qlDEyFrJwOqa6RzIc4XVBSBuOdODROpuyQwEMGYlcmgEwnvTe3DXlwBvIOYkN7","BIMJD+dDS/QZVwBz4kOeH//wCJOTnv1eqys9Fp7ZIO6mhiwRK7c71DfjajBFL6deP+2ddF9\
eKSbmTkUHAgNw4iMRx46F+Vs7","xPR0QHVuDoIRMh7wMo0Xhcs3OqyuJvsGI8Gbr3dYe7+XG056YnOtNyTZVVEUGnfff2q9JunIEELLKmR49Qyrsr1UXoXuVigp","GqVclN3/QMT5b88ycbgf0iAA54qu+l/vJbH425/qLF+r52C6bePdW23iuGQjCjFFewEjE1/7+\
jSfuG/sQPn15W/M8vfFRu6h","KPJMzwRsvm/FMI55mcJyKxgeptdebXPQ69Yb7X6YJCwRrYYN5lQUIrlBMhzWMP/4hzo3FptMTLg0T5TGKApd/hzskiGk3VTE","PfHerTZJ3H/BuCt6HSvZwHDhsE6NiakpxyOPHmF6JkiNS4SRIwxdxobFvFFebUlPLF3b5s1/NnN\
+m5wKWF/pksRWWfK7snAY","GEk8+tgMD39x6kAhevDTh/nZpXewJDt32hN3EjZWbSgYTITDwGCiXksOnDOtHcMKOSNLPVdBhiWaCIslP8gNv3++xsrtLkeP","90PmA8fYmMNlIZMKzJg9020bryw22Frr5TnTaRrbtbiylxVlYVEIYv6zExy/N8iNBQE5AMn186UAJ\
u4Y/1jeYWO1mx4MdFvG","9lYPs9GNdVAWFsv7S1+Z4pvnZw/MMz//ye1SWFYDsbna3TMYBL5I9VNT/sA5c2jcE3hXGjUCz97BZC0rLE5zL/2uTuDh2PEw","C4cIQ0cUury+pcEWIZJYvPzXbdZXO3nF9NoJGyu9kV2+SlZi6WYj4Te/3ixVQhQ6Tnw0wrtMKcurwFM\
esjKu2a2q7diIxkhf","Rg4zo9MUNgKMsqRWztYDnOQEl57+GCc/eWj/44jBb3+1wmvLjZxSWjsxN1/dQVVgUpDymOLKVcZg4rA/EBgA5+Hkpyb6Iw1i","fMLjYRgYZPRCiR6mqGqu2anHPP/sOp8/O40P0jxybmDkUDWg+mbMX17aoNvqM3NtrUc82DrKy0XXfeext\
/oD2p0GquLwdYeB","fdhgX62b5+NWKKm7l1Vm1IHfvfRxHvrqLEHghoawttZj4af/5oN3O2DCTGyudFi52Sp6rOcxte4GzOQ9AQ8/cnQkGICZeyPm","Pjedn+GAox8ew6lUZS0v4+29gNEQ2U4t5sa1+h2TvN1MeP36dnpGpvufD4qtRZDoZoh0XaYv3HG7LA5xBZl\
JPP2DfzEx6dN+","Z/35qFhR7Z2YuJtumruVF/cGBjS55TBJkste7kejd/RqMEXOatbj8hpepTt0DU9fxGEL/tkXTy0JLYzePPa05JUN7xOMZM+9","sH7uugdotZInZFoauXlYxZJnQ8Bon54Ri4e8/x5k3xCuXJ1rtGOdlely2fDekv1uwEj2XOQ5d2XtbKP0BW33+\
tZDr5xxjgtK","OI10EtORwhg6ux8yzHuiacv6IGuY3pb0soPLL6yfu160/18IDPttLLHKFwAAAABJRU5ErkJggg=="].join("");var Uf=["data:image/svg+xml,",'<svg width="92" height="64" viewBox="0 0 92 64" fill="none" xmlns="http://www.w3.org/2000/svg">%','0A<path d="M66.4915 0H52.5029L78.0115 64H92.0001L66.4915 0Z" fill="%23\
141413"/>%0A<path d="M26.0',"8 0L0.571472 64H14.8343L20.0512 50.56H46.7374L51.9543 64H66.2172L40.7086 0H26.08ZM24.6647 38.674",'3L33.3943 16.1829L42.1239 38.6743H24.6647Z" fill="%23141413"/>%0A</svg>%\
0A'].join("");var qf=["data:image/svg+xml,",'<svg width="92" height="64" viewBox="0 0 92 64" fill="none" xmlns="http://www.w3.org/2000/svg">%','0A<path d="M65.92 0H51.9314L77.44 64H91.4286L65.92 0Z" fill="%23FAF9F5\
"/>%0A<path d="M25.5086 0L',"0 64H14.2629L19.4798 50.56H46.166L51.3829 64H65.6457L40.1371 0H25.5086ZM24.0933 38.6743L32.8229 ",'16.1829L41.5525 38.6743H24.0933Z" fill="%23FAF9F5"/>%0A</svg>%0A'].join(
"");var cc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHBklEQVR42rWYf3BU1RXHP+e+TUjAYFFUAkgbJdkElELpWBlR","oR2czghURx4bpGUcxTJjC5VqsglM66IWslGLYse21im2tTXJ2jJIS51SCtoWtKgjyo9\
swo9p6wBhCBUdk7A/7ukf+zbZLJtf","CPef9+695577ffec8z3nPmEQrblm4TOiMk9hny+Zv3Tik7852Zdsa617hU1S4q+P/IvzaGYggWgwUCkqK4ASgXnWia3qS3Z/","lTvGWtmHmLeaawLuRQEEfCGzo3Dv4aB7aS5BnzH3gFwJICrzLwogQXdlDRUlRJbmklW4v\
medjV4UQGXhpjcU/tJrY5UVO0Kz","fDnAj0m/W5FzALVWLx4fDQZ2twQDp6PVgQfO12T4xH4HONuzMRPGdl614BxAmjIXgDUczJw7smrRVVYS24EbFUYh1LdWLx7f","L6D9IfeSg0H3+tbQ4pGZ4xPrIoeA9VlrqxWk18mJpgF1teW3NXefTGjxyHjSvgaUZYgXJJy\
Ozj4B7QjN8vk6zasG877tTBxt","CVbe3ttMnWtBj2cMTWutDtzZPe+6DsjlXveD2aGdifS47Yg3AlN7O5xuq1i3qX0gk830npcpuqWlemFdaiMor3/1ExGzqveJ","8KiGQgagpYwxgOM597vdp1MiP0Lk61n7nFDMff360OzQzgSq23u7hARbrpE/Rx9aNBqgtKD81\
4K8kyEzubXrQABArDM+Y+V7","AM3VlQtUpDprz7hF7iqvbzg2oFOb4XkB4MUsV52DY9+NBt2ZEgpZq7YqK+IeUdd1bJKr02OOlfdaa91JIrqRbD+Dqopww66+","aSYXO9dUBlD9OZBJgAlB15QWTlrb0nVwM8rcDNstQRgJ+hPAOsn84qQT2wFMyqKFV8rCTe6Qech\
f19BoRaaC/i0z+hV5rKXz","wDasPA0kMky0HLWjvd7JhBN7LhsMcNhBlw5MxP00BYnWLFwmKvVAUcbMcZARwMhuy8E2gdv6UBVTlZvK6xve/kyAuj8t6E6I","Y37Rz4YDtR/7w40PZVJEtISJGDNFlOsUJgsUI7JBBqtRQVqDgW8rPAlcMgQwHwGzVCgTy1cw3KDKd\
IHhOWTflAOrvlnsJONT","EU5pwp7Kczh9bThyps/a6GG3BJ+zUVRv5cK1ToG3FOolGgy8DtySJWCB0wL/UzgDfITSLsJxFf0Qa04iWgtUnMfmCkRFeMda","3sbRPclhumdyKBJL5U30ByAvKBRnmMIAoxVGZ3qbevSM6FAAxFD2iPBPLH+PJ+yuyesjpwft1O/X3D1\
qhMaLVMiPw6VGKRSR","AkFM0uMlg4zC6nIVrhsAzFmFPwr6H5CTKqkvEYih2i5Iu6i2x9Vpbxtx7Ojs0M6EDPW8o6vdcSTM48CSQZQvn3r5rWAQqj8w","xlYOGtDeh781osAXr1LVqu4IEf6N8vl+lp2xIneYJEkx9laL3Cwwozen9Y6ZAQFpKGSiXQfuEZXHgLFpU\
wj6OMgUBddjbV8f","Kj4RdG5ZuOmNdJlT3DFmKuhMEb0FuMmrwztFtX8eaq5Z9FVR+1RmLaMquw16nwousMYbfhT4YT+quhC521/XsCmnG9QuKk+K","c2bS2peO5wTUXD2/SKRwPZBZs3yqsNpfWPFsc+eBOQbZChiU5wXeVOGXwGZVuVJEZ6QtLUhC0elAUkW/W17\
X9LMhJddoVeXN","IoV7s8BsF3GmlIcbnznU0TrWIC95a/cXDe9YqZIuTfVDYIXHYwBftEod8AfAEZWfRmsqQ4MG9N+VbiFG/wqUpJ0S4f6ycOOc","srrfHdkfcvOTJJtI8VNn0qFybGhLB6jfC+cTXgLd2M0rok8nYvZ+UQ17Nn8kGgxs0D7yaK6wPQScEvQVfHayv\
67xhTQn+rrM","+h5z6PcmrW3c5207NcWZciJ144gFgTZP3zhfvnmqrL6pRkSWAXFgeUsw8GLuq9Rg+ScYWAL8yus2+MONiwAO1t55ubH5p1Jf","p/NLw01bUgERcEVp6vl0vd2/rmlra607I2lNg8AEYPOxwrYF6QvBoO9lrTWV04C0Mx4yhb5lPVkv78sZl8MT6ff\
yusaI5zvp","yeePPnjH50rXRXariX0J9E/AN4o7rrh2SBfF/Svdy6zq74FCUol2QWnotx/3KDDTu2tppwcQQJ5jHsg0XWxYQT1AxbpN7WXh","pnnG2lnl9ZHokADlDTMbgBKFDrBz/eHGvVmFQfqE9Gxesi1z5pq1L7dh9F4vwwP6tcxcXfpE5PUhX6VVmQLEEHOXP\
xz5R478","fIP3PJ0uIXrV5+uatqros2mG/8w/G4oKO24UcSrK615+7ZxwXF15NTDOg36iLx3+w/p9R2yp6fh42oD/EQYSSPEMR3LNJeIk","RYgDeUCfgCQSSXp0ckF+WPXZyusbjqE8qCq7sbLmQtSy/wdYQsgp+B/9aQAAAABJRU5ErkJggg=="].join("");var Gf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFXklEQVR42qWYeWxUVRTGfzMthRJpi+KWEJYYlQpStQQ3xEgN","oqEYG1fUmKitRmlcgok7+ocaFDHBKouoAdcooiaCKJqgMWKAuCGopEUR0CpIStCCXeb\
5z3ebL9c3w6g3eZk3dz33O+d855yX","obiWBXL6nQacB5wEDAH+ADYDHwFvAL8DGaBEazP6zelJ+J8tbHwu8Ik2zPf8ANxUxH6ZfIOZIpGZCTymvu3AK8AG4FdgEDAG","uASo1ZyXgGXASKAc2CcU1+k9CNb7b5DJ6vc6Q+AJqSlfexToKoDgj8AsoCo6oyg1ZYFRu\
lEC3GXjpUCZqfMw4D7gJ83tBdYD","8yXkc8B3JthGQzNbDDL99P6MNnjTBCmJNrkC+MYOeweYYMKGViaH+FzzdgGnHEwo3+QYoAPoAcbJ3kptfAKwygTZAFyYsmf/","aN/BwAqt2QxUau9MPmFGA4vlvgnwpW4QFgw35BKgXUZfbiiGVh6pOSBfaajekwJG359GoRI\
Oy8ljQjtChhnGFwIjUmCvESe1","AbdIXcGrw3uDGfpA9/ogzO120PPAU3pfZAedrL4OYFJ0+yDwbKAz8q51wNRofrl4KwEmxpeqk2ckwP2GVgIssI3GCLWtKeq5","3g5IgBeAGcD31rdclwrtVe3X5PuVyUUTYJ5Bd2uKQCeqb5shWwessUM/BM6xNYcCDwJ7NX4Ae\
FxcNEd9MzW3H/KMRAxcaQc1","FxCoVWgtSSG/pcBRKWHiBOBlm/etHCYRkn0ILRRss9U5oIBAY6XaTrtxt8hvrqm9Q0Q5KEW1k4GPI8epc+daq4EG3aaQQDVR","aHhbHBXaqSLGML5JMS42/oxQCVHgRc8QtkSW3j8SaKGpcayIci9wcUQbJRF77zXBVgKn58kgwrx\
rw+AX6jg/UtkMwdliLlmj","uVvtpiV5UoudEn6fqWY+MMxCCcANtmdl1txydMTcA7T5JHlNDthvwg20g7AkLJHtlOr/RRIkA9wIfCY1d2vOYhn3SJlNn4Tr","dVCpFo8HdhjsC4B63XpbzK72npFA7Vo3XGNnW8RvjrRxt4RfgvKb7ZrYGME5FHhSQiTyrh5TWRyD3\
Jt+0ZpRxsDP6uDGSKBA","PWuzwG7gIQ3MkaF1aZMdus0Z8p5yCTAYuFJres2oe9R3jTit23LpEhGfR/aQX+/3YBzym0Ba+xQQS1Nu3QB8ZWp8FzgzSkne","t/EDwPE2Hoi0KbLT6er/wA+cakaZAJ8CU1LUMRC4E9hjc1v0hP+/6dbdBxEoUExYO9cPusMi80bb/DW\
FjNjNDxeh5aLQ0QIc","K7dPgOMKCJRVhrArMLYnXsGQ3wNOU5XRKaZdCzys3DlUCuOUC4X1q4CzxF/bIlXnK4VyCjtDVNetcYSa3fUsVCyz27cCtymN","SCwNvTxSbUZelhNaMUJXmxMlwF8KO/+g8UShpCy64QUW88KzB7gXqEgx/npVtAlQbf1L1fc08Lrt1eiyB\
MgHGR/Vmxqzlqvc","rIC5xGzD3bhaKa+jV2UCLY9sbqehm5pTz9LEr8UjQZDSqIqIPa8KeCBKwuYCR5rQ/SxM/azxEfnKoHDLKqP3Fcr2XOiyFAOd","LiTCrd+yesuFnih02oGj8zB9aulcKzcMJVBDhEpQ5WSlq4nFwmkpKUk4cLWV4wH5oqrWIJQzcpuYfJ7sZ5O\
NbVH+fUhUZrua","H7FqdZi0UXRdHyZWKAq3Fvh40CV+yteGKqCG+ZcerHTOFCCuXgsVtYraFQoJbcBVehCay2RLf8qYxwOXifS6xHOL/stnGPJk","g2mtKaq70p7VFoBLijm0mDlZ80SvFhLRQ4PCRrVSiN2KhyslkH/8Ktj+Bpo61yAZ1ur8AAAAAElFTkSuQmCC"].
join("");var Wf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1klEQVR42qWYeYjVVRTHv/e9mdGRdNzKBDEjTM0tG8ksFTds","wYWGzLIiqLQwhxYM2q0/KrQyMMs0K7SsyKUCNcsWlchQKc20NLXMLMsFZUxNx/fpn3P\
ldPnNm5EOPH6/d5dzz/2e/RfUAAJy","IYQCkJM0UtKVki6W1FrSEUlbJK2StCiEcAAIkvK2PdizIKkQQkD/h4C8PYcCX1KcfgYm1MfPBM6k0EBkJkl61oZ3S3pH0npJ","f0pqKqmbpNGSKm3NfEkLJZ0vqVxSjaG4NoRQEwULIZw6E2Ry9rzdIfAC0LrInqnAiSII/\
gJMBpr7MxqkJiAHdAZqjNlDbr4E","KHPqbAU8Bvxqa08B64CZJuTrwI9OsE1AZYOEMkFK7f1VY/C+EyTvmQA3At+7w5YA/aKwbl0ZMBL4xtbtAy4pKpRnAlwAHAJq","gd5AAErcfD9guRNkPTAqg2ejhG8LYKnt2QJUGO9Qlzd1BeYAB2zTBkMt2Px5DjmAvcAkoDy\
i6HiWJ2qOyFc4VB9JwfDCjDNU","IhWA+W7dOWaYkWYBHVLYgZ7AImAHcA9QZuPBvVc5Q28S570w97uD3gBesvfZ7qBeNnYIGOxv7wSeAhxNvGstMDxBq9ziFsCA","/1wKGGKeAfC4QwvgFceom6G2M0M9d7gDAN4EJgJb3dhioJfb867xG3+an1n/Otsw3UF7b4ZA3\
W1sl0N2CLDSHfoZMMjtaQk8","CRy2+ePA80Bz4Dkbm2RrSwWMssHdZmzxoOoiAm03tOZmBL95wLlpmgAuAt52634whwGY6BGaZbBNscHGRQTqYao96m580oLf","NKf2QxYom2aodhiwOnGcIaedC1hjE1WmqmIC9UxSw4dAbzffxwJjpM3A6AzjD2ZfMQu8ZWN5Ads\
SS2+UCDTLqbGHBcrDwHVJ","qskn0fuwE2wZ0LeOCiKuuy1OfmsDVycqm2hwznAppaet3elums8qLYA9JnyNU81MoH1MJfa8M/IEKnKStkpCUtck6je28mQw","MCiEUJB0zOZyQBMrtgpuTyGEgNlOic1dK2mm8bpL0tem5pOmwjmSNlipUpWT9IUtHmOBqdZuuVrSH\
kldJH1uttRJ0qlidZTL","SUgqlfRTCGGCpIF2+baS+tplSqwmWmDrBwpobS4PMC6Bsx3wokGPeVdtVFlGQvbe9Ift6exqq9dMdeMS84ihZ00uhLBf0lPG","5zlgaAjhhFWLv4UQqiVdLmmJVX95SS2AmyQphHAqGnUIodYOuFVShaSTpsaCCV5q6HoU5Uyh3BdjMWj\
VWEIsybh1FbDRec9H","wBVJSfKJmz8OdHLzMZDGVNHYHGOsjX/qY8NwgzPSV8BVGTGkCfAgcNCtnWG/SH8BxyxoFhMohpi4d5o/6AGXmTc55u8B3VM3","B862gFZIUscMoKO5PcCFRQTKWYWwL0bsnNNnmT0/lnSZdRlHrZtYAzwtqZXrFHpL6uD2L5fUP4QwUdIuc\
/u6KA8ECyVTrb9b","JWmlR6japJybpIqF7vbbgfusjMCVoTcktU4wLysAHTMQusX+x2z/D9AnK4xjqaQsMeZrXM6LdBB4FGiWYfwjgCO2rosbn2dj","LwMLHK9xPrnGUN/UxaMRrlOIMaQUuNsS5txoG75AB7oA8xP0mjuBFic2tyeiW1dNPdkWfgdUOEH87RtleF5\
z4ImkCJsGtHFC","l7rq8Xeb75DZBsVbGuPY0C0FWiaJsywjVYw1JCJ9EPutROgBhs5eoG1WpK+rda40N4wtUJVHxalymJWrkdYBI9OSxKG/Irbj","DvlcQ/v5yiQi77BIPt3sZ7Ob22b191lJm+3V/IzrVtubNnJn+pGhGfCwuXpddMLiU1282llCjXR9ff18qKulj\
gHQmrhKSZ0l","NbNEuEPSzfaTpI32+WWLpL8ltZF0qaQxFvROSKoOIcw+488wiaHn61kzPum7smhFTMD18av3g5UruHKubMB+sTqskFQlqb8V","c+WS9kvaJGlZCGGF//hV33n/AiTQL8b0eEBSAAAAAElFTkSuQmCC"].join("");var zf=["data:image/svg+xml,",'<svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/200','0/svg">%0A<path d="M395.479 633.828L735.91 381.105C752.599 368.715 776\
.454 373.548 784.406 392.7',"92C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.27","7L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776\
 672.843 927.708 535.937"," 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1",'021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916" fill="%230A\
0A0A"/>%0A<path d="M32',"5.226 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634",".026 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C53\
3.19 86.9942 367.693"," 115.465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739",' 828.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.\
339" fill="%230A0A','0A"/>%0A</svg>%0A'].join("");var Ff=["data:image/svg+xml,",'<svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/200','0/svg">%0A<path d="M395.479 633.828L735.91 381.105C752.599 368.715 776\
.454 373.548 784.406 392.7',"92C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.27","7L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776\
 672.843 927.708 535.937"," 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1",'021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916" fill="white\
"/>%0A<path d="M325.22',"6 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634.026"," 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C533.19\
 86.9942 367.693 115",".465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739 828",'.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.339"\
 fill="white"/>%0A',"</svg>%0A"].join("");var dc=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="17.5 27.7 135.6 135.6">%0A  <path fill="%23082D','FF" d="M130.06,43.66h-33.37c0-1.42-.37-2.84-1.1-4.11l-4.47-7.74c-1.47-\
2.54-4.18-4.11-7.12-4.11h-',"8.93c-2.94,0-5.65,1.57-7.12,4.11l-13.68,23.69c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74c1.47,2.54,4.","18,4.11,7.12,4.11h64.19c2.94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1\
.47-5.67,0-8.22l-4.47-7.",'74c-1.47-2.54-4.18-4.11-7.12-4.11Z" />%0A  <path fill="%23082DFF" d="M19.75,83.66l16.68,28.9c-1.',"23.71-2.27,1.74-3.01,3.01l-4.47,7.74c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74\
c1.47,2.54,4.18,4.11,7",".12,4.11h27.35c2.94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1.47-5.67,0-8.22l-32.1-55.59c-1.47","-2.54-4.18-4.11-7.12-4.11h-8.93c-2.94,0-5.65,1.57-7.12,4.11l-4.47,7.74c-1.47\
,2.54-1.47,5.67,0,8.",'22Z" />%0A  <path fill="%23082DFF" d="M109.55,159.19l16.68-28.9c1.23.71,2.64,1.1,4.11,1.1h8.93c2',".94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1.47-5.67,0-8.22l-13.68-23.69c-1\
.47-2.54-4.18-4.11","-7.12-4.11h-8.93c-2.94,0-5.65,1.57-7.12,4.11l-32.1,55.59c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74c1",'.47,2.54,4.18,4.11,7.12,4.11h8.93c2.94,0,5.65-1.57,7.12-4.11Z" />%0A</svg>%0A'].
join("");var uc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABU0lEQVR42u2XMW6DMBSGP1DkNb1BjpAr0KkeLCU5QejKkt6g","OUJygpITJJEY2MoVeoP0Bu3KQpdHh8rBJgLRqvwTwvb7f377vWeChyfDkAgZGKOAUcC\
kfsjLbAlsgbljzb1WprAN5GUWAa+O","9W/AVitz+nYgL7MUOHqQ76+RA8jY3hFjDhyFk6BKiIEXx6JP4KSViX1sleBLYOqY+hhUCRdgZhl8B05AUdvVFrKtkYixcgRV","QmVTppVJuzxseZlZnbZlwblrcjkfKXD2ERD3mHWxU4BW5qMvdlvsSYs9jORA+aBoStebB\
Aj5c4v5xd8qxR5Ifb8KuHQuQCtz","aRP45m6Yl9ldX3bbYodXrO4LqY+AhZRNeijFi5/vf0UzGrQdh9IkDo6JU2Cdl9nOg3wHrD3ID1qZNJQUi4GVXJeasJGS3FSu","Nx5XslXtZjD+GY0C/r2AL3Dbem2/HdotAAAAAElFTkSuQmCC"].join("");var pc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAGa0lEQVR42u2YW0hUXRvH/2vtPTOKhxoNOqAdpDxkMXWRKRaG","Qd11pNCLRMmBssI0IngLQiksESOqq0KoICw6EUkYk5CR4qECKyzsQi9KxXJm0HLj7L3\
/3823NzOvWn0fvbxdtGDBXouHZ//2","s571f9baAsAYgFj8Hu2rxG/W/gD9AfrlQEKI6Q2lhKIov/TlqqpOed8UIJKQUkaAAIBpmjAM45cC6boOkjMDWREwTRNSSggh","YJomhBBYu3YtvF4vhBBQVRWKokBVVRtYSglVVSPmLBtFUexujV0uF8rLy7FkyZKIlZHWQ\
AiB6Oho3Lt3D7t27YJpmiCJmpoa","nDhxApmZmSgoKLC/zDAM6LpuA5umCV3XI+YsG8Mw7G6NY2JiUFRUhMWLF09JlTEAlFISAAsLC2kYBlNTU7lnzx6GQiGmp6fT","4/GwtLSULpeLJ0+e5JMnT9jY2MjU1FQCYFZWFu/cucP79+8zNzeXAFhUVMRjx47x8ePHLCk\
pYVlZGZubm7l9+3YCYEVFBZOT","kwmAQggCGLeBwqGOHj3K/v5+DgwMcNOmTQTAyspK9vb2Mj4+npcuXeKWLVt4+/Zt+nw+pqSk0O/3s66ujjU1NQwGg0xLS+Ob","N2/Y1dXF6upqkuStW7d47tw5TkxMMCUlhV++fLH9K4oyPZAQgrNmzSJJ9vT02Mb79+/ny5cvC\
YBer5d3795lZ2cnu7q6WFNT","w6dPn9Ly09zczLNnz7KlpYXFxcUEwKGhIebl5REAR0dHuW7dOvb29jI/Pz8CSIZvd5IgCZ/Ph6tXr0LTNFy+fBmGYUBRFAQC","AZSUlKC+vh4XLlyAz+eDqqrQdR0Oh8POAafTaeeL0+mEoiiYmJhAdHQ0nE4nNE2bsrtsKQhPaik\
lbty4AbfbjeLiYqSkpKCv","rw/t7e0IhUJwu90QQiAUCiEjIwNbt27F3Llz0dDQAK/XiytXrmBychIrV67E3r17sWPHDjgcDhiGgcTERDgcDpimiYSEBDgc","DsyePTviQwBAAfCXEMJJEomJiUhNTUV5eTmCwSD8fj+ePXuG5ORkdHd3o7+/Hw0NDdB1HdnZ2bh58\
yZaWlrg8/nQ1NSE9evX","IyoqCvv27cO7d+8wOTmJ9vZ2DA8PY3x8HG1tbfD7/RgbG8Pz58/x6dMndHR0IBAIWDwhMdN5yIqaaZo/FDhruX809zPnIfXv","ThRFgWmatg5ZYknS1hZL8i1YwzAgpYxQddM0oSgKSMI0TaiqCsMwQNJ+VhTFnrMZwiM0U1SklNNGYCY\
7y9ZSewvqf46Q5UxK","aTsIf56u5n3PLnz8d9iZmp3UAJCYmIg5c+YgGAxG1LKFCxfCMAzEx8cjJiYGiqJg/vz5CAQC9lKZpomkpCQoioLJyUlIKeHx","eJCbmwuXy4XBwcGfiVAIAMYshc7Pz6emaczJybFFbs2aNfT7/dy4cSOrqqp4/vx5pqWlUdM0btiwwbbze\
DwcHR1laWkpAXD5","8uUcGBhgT08PR0ZGeO3aNTqdTgohrDIxXR+fUssqKipIkqtWreLq1asZDAap6zo3b97M06dPs7GxkQBYVlZGkszOzmZmZiY/","f/5MXddZWFjI3bt30+v1ct68eQTAZcuWcXBwkNXV1eGqPC2QDF//vLw8hEIhVFZWorOzEx0dHaiqqsKLFy8\
QFxcH0zQRCASQ","kZEBl8uFgwcPorW1Fa9evcKZM2fQ2toKt9uNw4cPIzY2FkNDQ3C5XOjr68OhQ4dQUFDwQylRw0u/x+PBgQMHkJaWZqtqfX09","ioqK7CTWNA1Lly7FkSNHkJSUBCEEEhISUFdXh23bttk79ePHjxEHPIfDgaioqAgJmS7BI3aZpml2otbW1k7ZH\
ZajUCgEv98P","KSUuXrwYccT99u0bmpqacOrUKTx69AhjY2MQQiAuLg7Xr1+fsju/e6ZWFAXR0dEwTRNOpxOqqtrP4SdFIQSioqJs8XO5XLb4","ud1u1NbWYnBwEG/fvsXDhw/x+vVrdHd34/jx49+FsYVRCBFLEgsWLMCiRYvQ3t5uLyNJ5OTk4MOHD4iPj4eqqhg\
ZGUF6ejra","2toiykRWVhaGh4cxMDAAANi5cydWrFiB9+/f48GDB5iYmPiRDn0V/8Td/v+sY9PXMinllNuFVd/CozadXXi+Wb4suJ+9sYg/","fz/+3O1/AdDvBCVVANp/FZv/MowAoP0HbVq+SmcMIWQAAAAASUVORK5CYII="].join("");var fc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADN0lEQVR42u3XW4hWVRgG4GfN5DQahYqVWjMTzaa8qCAy/AsL","oahIw6Kxk246QdFpgm4SKogwCLv7KaIDFhhZTAcyootqOkK7IJq6qtzaWFGIhzCkccy\
Z3YXrz800/7gnBW9m3e13fet73/Ud","1lo7FEXhaI4WR3lMCQiTsu4tpuMmLMMinBR9bMeX2IgN6uGvIy+gt1iFJzH3EJbb8aB6ePHICOgtpuFZ3DrO7DBGMX2cuXW4","Uz3sP9waeG4M+Rbcgw710K4eZqAD9+Knkt1tce1hRKC3uBGvlJAXcJ962NvEvh3P4JYSm\
qqHlycvoLdowyDmReR59XBHhZSF","GP6GiG3oUg/Dk03BdSXyX3B/pWKthwJ3R/E/4HssbGZ+zASulpbdqoehyh1TD0N6i9OjmEnWQJafgxW2HH8ZjrO3dZ+5Q++Z","Pfy0WvJbJQHri/lYhQsxC7vxLfqk4bvxBWT5rFhA1zdx+zeewGNqyf4mxNPwCFZjWhM/r+E\
uafjjoIAsn4ePcUaF/X2EFWrJ","zjHkM/AmLq/g40cskYbfgywP+BSL42QRW+9V/IoFsaguKjnIcYVasjmSn4h3cX7J5jM8FclOjZFdWYr657g4yPKr8VYER3Ct","WvL2mLoIeABrS50zoJacG8n7cVZpxWqslY4pwvXFcryB1ohcE2T5RlwVgcfVkoebBi7Ll2MDd\
mGJTd17Y0qSaDGK26XhpQkK","dA0eil/vBFm+E7Mj0KWW/Dxh9rL8POy2qXsE76O7VKQrpaHvEB3Sia3xa1eQ5Y0w7VNLjq3YZkks2lNK5D3SsLHi+mG0NU7C","PRFuk+UzKyw+G5+UyIdw5STIZzbIsacFA6XpGyqQ92N+wwGWScMHk3jWlDkGWuLB0BhrZHnShHx\
RbK05EfkTl0pDf2XqA6lb","Uz6UgixvjxdGVwR34FG8rpZsiwsXxz4/oWSzVBq+qkh8Mnqi38YGtmJB4yS8AB+O87IZMtK62WBnt9GW8ty+mPsqo21cv1wi","DV+U74KF6MNp/2IjrZts7egw0tp+BB/Cg7Fjvv7vbXggHTejx0jrHIOdZ47Z+f8dO/BNPHHXSQ8+T\
sLUr9mUgKMt4B+B4voP","aiZMiQAAAABJRU5ErkJggg=="].join("");var mc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAALJElEQVR42u1XZ1hU1xZd597pFEea2JUgikQFFcWORnyxRU1g","EoNPTbHHSsSokRFjrDEqRI3RaLA7o8byhNiw0hEFRFEQEB0VAZEZBphy734/SHmmfIn\
f86frzz3fvufss87Z+zt7beAVXuH/","A3vRBURgej1xYWGa55zoAEAPAGG/2sPCNNDrdT+P9dDrf/+P0OBHR4wx8aWdinsJPnQ6Hf+CN0QMYLRxIzl37IHOg4PCCXkD","GPyqwIqqYPDqiDsJ+5FXngApslH6qBWWLwhB0aa9SLjqgRk7ZiB7+WKckLrDq1sO3h/8O\
Z4eTyWXt0K5itsx5e4dmucTEWP/","PFRhPGN6wUYfD6oo8Dx37f5BZHVvjhFX6nE22IrOyWp4tSxATtZISKQV8HB1xIPa43jcdwjkFQqoZJdRpuyKoFwVbqdXwmF0","Ou7WT4Kr1z64po2pDnCNGtU2wOky+2fXqZWltIjmsyyw7boB//VDkHE/GRjZGXXrM0FTfIG\
tJrCPsiC9OBxwKgY8mgKJD4Be","HNASwJkswKsH0K0MiG0PzG4GHDsIDAmDpT7TyUH6cOjaOZG6SPY3Cczp9WAaDYQGixRUuHJskmnR9D0JUuYyo22f9keegAbZ","UPTYiHNKsq+u5PjdGcRe68NgrBPgkMvj/jigcaIA1paDimd4VE8wV4twl0rBTDarqZuP9Atr+\
BKXdlFfSn5PQqttyNHoaIgN","ma9CztadC8d20yhbVzg7f4Sc3jsCrD0AOQxjZ35m8z0oa/Ogij9SkPNaywAK/3e1HR/5ADZiVHgPbMCbdqTtAnzfAm4kCSg3","AgMHAZm5gLqTDcUCISihgt15/RIPAM8RunFDK3u9U7QVBNAdyM3taOzhS7Vzvm65vMvgE8DoUDN\
+OF9xEXcgn9zOxDdnU1YB","PAABbwOIGSffsT3GuurcVepqtBCvUsN6rwSywYOAG2mAmwvQJQCoMQNyCSCzA4IUOPM2h9AnMjxHaABB8jqLtm4DXNTxDgF7","682HrlzzVqtRbVjjlvON++ygSMxKtQcnxfu7BaHefJghLofqzJfGMH9Xn/m9mn+ZyPqzRNqN3sfyE\
OAh+vwUOLvK5eCmcvvD","IiZp05NQXgAY8oB2HQELBxg5wC4A7X9yQZF3PwDx4HQ6HQ8GXGQquz13/6LSfCSkWs1nb7lCHHcj/IuV/Z/4ejhjJkNqHWNy","W3Xk3jciarDCluy6urjlGKWX6yHFOucNsZ/Va5Km0+fRWEfqmDnIWNL/9vDlT/1XNO8ASYcugAqAKAA\
1TwEFB/AiwAuAuxLo","06QCO/ee+i1UUgA+JsXWw6f9aclx0LcnZlcQ9Qr4ObH5lMT7PSeWTkkOPaq+PfJe/7yGp1AOKrgcXHZP0feQiaUs+BbC/P94","07Ejm68RXXf4xXfaYkyKzAINOACKOQYxNhu0KRv04VbQmvMcRWTB8r6pA8UuWBcFAJhdu7dX8HpsOVkJe\
mc/KlQG7mOaSXJA","iYG0edBBA1L/fRfilq2q+lXfvn3dUIW4gYRBoN8eaCJIs8c0D5qZgrsrrijoSJVL+oe+Ra1X33J1AhiGL8a0U2UwztgJ23tx","EEN/BM07BFqWxKjPdljijnsQ0YgGQrqStbQiBaQ5yItp6Uhs2IAk57cdittrGkif73Kgi7owExECASA2SNt\
1WkIHyiT+h5Ir","Nz+eTJBCBxkAfEeSmQt/hG1eiidlXxkWS0RswRmvRgAw+AxOb7nGaOUl2DetAU06A4o+zygmEZa5qW1o2/q5UQDAOa3b9kmN","I49mdYSNbeUK2koqHIVjSsDd8UmJ5y3GALHe2k3XjTE+Q3t+gOSTuNOO3q5V9qMp4oTlXh9E7GCwURjJ9UlrE\
89tsUd078pJ","Klo9zujcJ/4rxhitDymq1n2Kac0d0dNeTLWn3CCUtAM1sQNOKqC4GHAiCfz8HBvq4ryTd073LBdKHLzE+qDc9kGfD46fysaw","Z20L8oahzkfeVVJnD/FiAAQsDb4gzM1PEaw1ZRL3S2QaIk/zClqNtdFJ6w/nN94wMHAIWh+5LGbv4kIGMoZ7tIx\
8Ywqdp9on","ss3V16WOvu1bqxRZkHXvyFiBBUJeCWBpBvCORni1udZA6FYRK7DkaXdanL2VfG2O1ZEfPpoIrd+zxeX3fbdjRsFdOE78yS8t","9SYFMcbotEIuVzAIN4dAtvIQk7wbgk/NZfNC7pca0OMG0v1ONXsDTc+Yl795OOizd+ekOPH2LbozhB7DRa6u8F+r3\
gzH0nPH","UD2uKfjqKmDEM6DGQigtsjcQ0mpJ0m/c0l1OJ2sz0z2ZvGtjrl94CTpy41nxWBwd0cTAZxrdHqpxa/HRB9XUPi/QvVziqeDz","jZAf8CbujkUFicrN0vu1qOx+oxCyaPejSr/wDYEBCw4clz7YqLx6vRZtgt+pW2iYNXnkqO8WzmEsem69up/KDdNLA2E\
q9Ibo","YOZg5xS/E2hzoVzRAqmlHujcSoZnWo10oI2J19FEcPh+k8Nltb86wPa4vNwrYVTE+RbG6TWm0+KJd0Bz0ifxnP/MiPG+vZOJ","mjhPRmEP5V6JXhYgqOUKguEEtp2dTbMfMHmdVrtQ5jddL9M0uVkDAKO2s90DfWnsI7kbP8Hqr+3Y++yyn6t5GE9EjAD1i\
KNI","25cLCk9glZFTlUEAYAS5+eWOiY7Nhjj8NIr/TKAZHyHywh5kfJQDmloIOhuH1Hu53GIHOffrqX/5Hrx8e8Ksh432rLnGaH0i","ahcnu1Fm4uCoPxZVDnjmDJdpEciYlQ86fQ6Pvp7v3F07oKHEEKFNJOGDkurxl1IK+1/Yt2vQxahqZA7RcTfWVEkoZL+cDhT\
h","yUiTPCRwQGvP/6VMRPzovY96lAvTLsUe6EwzTylJt4nZ25yENeaqD9WUfhn1B8Wo1YKLjmZiUwOp5us8rxQPcgxo3KpQbH2A","pX8YpFrkGrD9caWLFdrc1Te5MoKsixXSDUww84XZoaF+NZv3TNg3c0HkPl8GU4NHGciQ3Nd2pzsOGZd9nd1pQ0BVXr3EWVFL",
"UiUEB2cmSc8i6/Rgd5leG6j9Pi5+GfujGAvjNRq9QEQuabuWfrLW++ac8Mc/Nb77ugmKMl/E9/NbPT2umRGNGtlHjDZISpK+","j2/bl11/TkdtI5cPJi6ZffPkFvaeX/ASZj2MjMtA/zeAhBMQhg3muNQ8kRkrGIb0ImsRc5WNNXfR+vdPXPb30vUMddo2xb3P","n\
Mtfbfwx08ccvhPJvxP2DASn8O+yg54I05K/2IILu/a3uHWozJum7wTtuA37sC9gO3yfE0euAW3LA02LAy2MB31zldHUA7Bo","K32InvxJyJ5Xi8T0+qVSjSbaCgCOTIUIylNwEzsFtutmOe8ZKtoTrnMSi0oUDBUk+DaVysqfSXjPVnUozRfRxAXWyloGF0il","JLe\
xyhqGNi6Euw+A1u0ZDDcJzVrxyK4WrP0lHtIxrbpFeXWKX/6XHQxjjDSaaCsRcTod+JqDtXw02tZXFdaIZUNt/NLHglxq","tPFNlYJMZhKVrdQW3pBvhrtMRP1joJEjZFKRZBaLlamdCdWVIjzcCU8rCO5qEeYaglJhh7uMOFVlHaswkcMLtUE6nY7XaDTC","g3M7e\
m8xPTk73GOd/ZohQmJ12w73JkORm16AkOECdId9Ef7OSRw5Pgn9gr9CUf6nkCu3w81zKHLS7yBkmAjdkYY5Px6fJPZ8","YxNrax6b17PjmlC9XmfAi3euxFEYKYnClJRMStLNVZKOlLSOlESlSgoiJdFcJYWRkkrDGuzJfzFnAimIwpSkI/7ltJsvEUQv","3ta/wiv\
8Gf4LLGRRbhEQvgEAAAAASUVORK5CYII="].join("");var hc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAG60lEQVR42u2YXWxcRxWAv7l37/7/eHdt73rXzp8TO3YcJyZu","TOIotkSBQKoClQpqVSoeQEJVeUB94JlKRUKIVqAKCZBAqOWnaqWK0lYQUCE0TpMKJ07\
sOHET4xj/rZ31ene9d9e792d4sGvh","1HbjhL7lSPdlZs7MN2fOOTPnwn25L/cm4m4VpZQq0Ak0AAnAASwAw8CAEKJ8N/M67gLkEPA0hv4Z/vP6LOn+IoVxG0WF4B6V","6q4ADSd3SinfAn4mhOj7RCwkpUwCPyJ1up13v1Fg8WY7qmLh0aZwO/LYUqFshigZ9UiWi\
BwcpPcPOwg1XQKeEkJM/N+ApJSH","KWde4s3uNPlrXdQGzlMXcqEp+wHn2sHoGOYgE1kXmeI+6k+8x4N/akVxPCGEOHXPQFLKXrLDP+ePhxy4pUlLjY1Q9t6RWQ27","nyszSdTIDI8MJ3BXP/lxUOJjYBrRp97m1R1+ql0TbI+2Ab4tut0s12YzlD0mj6XqUV09Qoj\
BLQNJKQXS7ON3tX7cS5KmmmbA","dXchyQJD0zq+A2N86V9BoFMIYa43VNlkmq9y8VkTK9fAnurEXcMsbzvMvniBTP9Rpv6mAF/fuoWMYj8vBRLsiYwQ8vR82J4t","qLzwShXhgM1TX8ni1OQavYHrLn57KkhvR5GTR/W1k05lz5Bx+nn8lh9oEkLIO8pDUsomRl+2E\
XaQkOeBlUYAXv5LgDf7/AA0","NVT44pG1iz7762rGUw7+ccFDT0cJv9sCCSgC4qE6pid2sTg2Q2BnF3DuTo/sYYZfLFLjHwS82BLGUjCTYUedQSRo882HczQm","jY8ofvn4Ig91F0jUWHhdNkzPw83U8oZU0YhHG2f4JzeA3q1k6mayV6Ps9KZXD9algdvJQ0d1ejt\
K+D32uopPnsgjJRSXBIoC","uJwgxPIHEPVNMHNaAQ5vBSiJqYdx+vPLQAKS1audG8GsOqYAn2fFPaqDaztdDovMrB+IbyXKQkg7gCrWjaxcQeX7v4oy9O+1","3YYJfz7n46evhjem1VSBWXRvFLUbWWgRRc1jy3VvbM0heeusjzfO+NldX6FlewV9SWHguotMXqV7/\
9LGQJYlcfiWgMWtAN3A","GY6RLthIeQ6HalAXbAUcWHLK67abj7WX1NMDXtJzGiN5FacChcKywT97WAewsOU1VNGAxGA6P4xhOSmbEYItWWD0joCklFGg","jXBbjpm/9xDxXkKvhMgUsxhWCMNqpdZ3/pnHHF1m2sELeRVbs1ErCuWYyQ/qTE4e1SVj8xdI6w+gqWk\
0NY8qwjhUk1ypnW1d","/wQ6pJTbhRDjmyZGKeXrvLY3Rn7kCAA7o6eJ+joZTs0ihElLrUb/ZD0HEkO2rnUofw3CuBPcEtpKcFwH07zA5ek2DjVMczVV","AjRa4wnmCmcZzzwIQFVrH49ccQOHhRD2uhaSUgr0iU7yI/UcSL5PsVJibL6DkHuElpiLkVkNIXZQF+hjb\
L5Kaaq1eDSr3rYn","k7G0i2ToPIJuJFfZGzMw7GEms5+iufYdXJqHy8PdlFJpPPE6YGqjKPOh+X1AhfGMiyr3Lg4k57iR9iClJOSdZV4/TbJqD4XK","Nub1dz/iBGn9DEUjSTzYTFp/h4h3HikrjN5y05FcIOBuZDyjAWVUtxMIbRb2Jxh4bhCXmqbGn2VotohenqE\
lFueWPk8ieBCP","5gZi7I9/wNh8NxXr/VXtinWem5ljtCVGEdTi1QIkggdJ6zn2xuoplKe5mlqk1l/Aqc5z6YeXgC9sBiTw12uYdgi35qQtvg1b","WKTyl4kHeoAAXuenV2K/k53RPq7fiq5qfzAXozF6Fk05BIDX2YUkSDxwnJncCAib1ngjbs2JaQfwJRy3M9wOV\
GApa+FQCli2","xeRCP5pQiAePrZ8+vbUUK41AGShRMnYQcteuO7YudAghBZML/di2jaqUqOQsoLAZUI66njBlK8qSYdIQbkdTA4C17iLFyhwu","dZrl+xw0NYVuzGyUEnFqQerD+ykYBoYVId4TBbIbhr2UUgBvc/03Uc5+OwrlGLHAADUBDafaCHx4PBUq5kWGUm1\
Y9tonrark","2Be/gsvRuVoASJnGsEeZK5SZzXciXDMc++UCjU84gCNCiKXN8pAL+C7S+h7XfnGNoedhcbQNpB9F6DiUBQwrgkSw62vnOfx8","K8VUHiEE3kSY954e5OZrXUAFp5rFsP1IGQFRILR7iH3PCJq/1Y5QXgSeE0Lk7vRNHQYeBR5H2kdYGJxk4fI85ayJu\
9ZJ/ed2","4wyfA77zP34ggB9TWfg8k6fGWJor46rSCLdHCO/fhlAuAr8HXhFCTN9LXeYB2lfK5giQBi4KIcY2GJ9YKbNjK5foJHBJCLF4","/+/Fffmk5b8qjcJ3D2n9EAAAAABJRU5ErkJggg=="].join("");var gc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAIZ0lEQVR42s2YbaxcRRnHf8/MnHN2977f2t6+oSUEsSBF0ooY","EtEPGKN8MIa9CA0QE1JMAPElaKIJy2pCIgbfICSCUYEophtionwo+NI0JobEVGiiJsR\
iI5S2t9JyX/bt7JmZxw+7t7297W2L","kOhsJmdPzjlzfvPMM/P/z4H/syLnfacu3qvv0FtF/7tHd1YtWjPvdCSqO9W+tQjVaoZ6PZ44//WOCiFPYRNjjMPsJsZPOYIr","q8LEWUF8B3GHae19TIrzB9KaQeqRWs3wkQM3EuUzppDLTSiPJX5CsnyKUmcDpc5Gsu5an\
B/DxXI0MQn9Ns1Kw64IIpaj6vnp","i9+Qh1EV5OTwuRVhnr1xM9k/HydJrhEREIMUKSZmWFPByjBWRrC2go1lDBlizi/FxLDBDnPlBx5QeUnkh1TV0pAAy7tSG8Ds","uu19lNLfUU6uod0LNItAL0QpVKVApSdqCqNSoBRR8UHVe9UiqnrOWUOBDz0iyleurWmpD6N\
yaoQUgbpyWbUM/ilK2XqaeYGY","pH/dgAiIHfTDIGIQLCKDa+c5aQUsHoA18zAJHEJPG+yqQVDGspsZzrbR7HlEkqUJcOIoOjjXQWK8tRmsiheLAIemJjm2NJvN","SehGHKw1n0WjIsu6K6BEVAJRPNEUg+pBIhAHjZ4VLqoSbEqCASPct+seyampWVyX3InOC8ru2\
8YhvJ88CopZfIGKILoIUxBN","TjQdgun0/0uBGAvRIJgTDS4DUZtiEYieP0vkm3/5ujw7mGVxpVlWAiaJemp7qqgoanwfwLbxrol1TWwYwsQMUYMRAewACkCi","KtE4nLUQevxV4TsvHeBpHpOCmpqlMKcDLfQ8qe1gSQnLVitVlEg0Od62sck8NlSwMcOo6/MHxcQ\
UolGwwVjnrMP4bnwlFuYh","2+OJvXVpA1Sraht1CcvH9FSgwyNzvKf1D5zbSvARsEvXNCQQTUFwLYqYYtIUi8WJorZAimEllKKzFWvdqCuanYO+Z36geefH","++oTs4uS0ZiW0GicDnMSSFB0p0WmC3Zt30Vit9HxenIOLg5hRE1B1A6a9Ke7c4Es6WjZz8YRO2KH0\
nHbWzBHevnYo2uyw489","+8UPz4hArbbb1esfDY3pM4OcLh395ILf3LqeNO4jMasoYlgaJRCsGhIShjRlTMs6SSmuc2W7YWQY23JvhO7Y46Om8+iDn9xx","sP+M7c9AFN2J5W+o1InnZz8WZeO57TeQuQY+go++n6kiBshEGBHR1c7EC1NjL51MmSx0LovpT2xXH/7\
C1Y8cANj/3JY1E/HA","RaNJr6TBtBPj9st1C8f6r8GsBHX60rqzapluBHbdtJ00eYSSG6fjMUXUxEQdN8imYZEtE8KFsehMWXlyVbDf+/Tmn78M8MIz","H7ti49Chu4fd7HUp3XeXSwWhG8DzquTuOTNnH5Rb5/drFSsNwltT++dvuhiT3CvoJ1IrF0xksMkWXJr51\
y7J4vPrjH341kt2","7gN4/Omvbl7jjt8zlRy8ZcPI8Urij2HjgmamExO8KYkK0cFRN9+bKd2V3XvkqTNFamXxWYwUwO6b3lUudNP61IxsTqS51bnX","6h964gjAjp/9/qLRonn3anfocxtH/j1a8f9ilTsUVqVHZdQeM0O2SUqO8zFK20TXTp05XsHPuBuSbx94Zjn\
U2dWwVjNc9nc5","AbakXP/9V97tQ3rnkGvdPjmUT1b8QSbMobA2O2jWZq/KmvR1ViVHGDVvUqFFWgRMR+DNJCRzFRuPZsfssfIVPLnvEH1pjmf2","Q0tLvR5BZeuP9iZ7P7+tQOGDDx5Ya/3UHce68c5ypbw6FMfpzs6GMbfGhBRrJeKkRyo5GV1S0yMlYHs9JAeTJ\
9a3jE9iaVWM","7LBQ050YplcyaMt8b2Nawt47KLZ+TcfCeLg9BLnHlMwFoYCFVu4Tyaw341a8RVASCkqmQ0VaDGmTiu1QigVJF2gBrQTpJELL","qHbd9Qp1mSZoP0rqzgbSmJaw8UtaXr2a2yJ82WX2YvXQ6+JFgzXiXIEZiKrigmfOd6mYBUaZpRVn6Zomhc8JbYg\
LEdNMoJkY","2la0Zy6a+/jV4zz/wvGVLWxNTWNaQrWqdv82biZwr824XAP4DkH6tsSpWCKKKHgSerFEhwodRmgzRiuO0/ZjdHUO3+sQW4rO","B5g30HbQtVDYZCzR8spaNrACW+v6qf0l7jOOqzDgu30QEezpWzXTNzk4ipiRU6bLEN0wTK7DeD+Mz1vEZkQXemhTo\
G2hZ8FL","i146d0agalVtQyRc+S29hQpPmghhBZAz7SFVDRFDCI4QUjwlgq8QeiVip4y2CmgKtBW6ElFnRHWf7NnTXGp2BvKp0mhIuPoh","LaulRkBDDz8AMefjkhVBo0GDRQsH3QRtJehCBgtpv7YTyB3ijRKtoPo0ANdea2VgNZc6RkJgTOCC6OFcUTkNSRWjYAI\
YDyYX","bNdgOw5pOeg6yC1aUDixic/9XhfdL7SfJmFZhAY+c4x5hcPiUIUw8O/n+EWVGNTEoDYUmvhCk9xr2vXqOlFtO6rtEiUn0JOQ","SZJEH18PxO2yZ0+X++8XWWLE+0AiWq2q3XuHtIHv2gxjHU4ccrZqHGKtFWcTSYyRDJFyjDIcvAwXXkaKIEOFylAQM4GzQ\
zax","0cc/FsJ1pd1/ellrNSNLt+unSodKf+hEr3xA7xLL7RpYSzxzFgkRiYohkkRPJbbtaDEvq7tvsD4/zAWtg2zsvM66zoxO9o6/","OR66LzrNf5X99g+/7Esldvr81F4FRKmq3XIVpaR57k3XOiBvHpEpZphihrXMsGVmhimOMDUzw4J9w7931658if80i9r1tj6\
V","vJ2iYLRatXoOQT/LRZW3CXBK8/KOfOn6H5T/AFHnWOqHp7fcAAAAAElFTkSuQmCC"].join("");var bc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFDElEQVR42u2YW2yURRTHf2e++XapUJVL0QeCdzDBSxBKJEpo","2bZEEhMvocbLg6gxgg9egICXQAsoJCKJxmui6IvWtN4SE6Fla31QiriggRAFMRA0GjZ\
QgS2wu9/sd3xgG6DsLqVrNFHPy87O","/M+Zf86cy8wH/8u/TX6/ZWLVbzWTRpVrZ9rzqaqapiNntSOlFpM1E4Zhz9uniqqXGXtxx7ajgyFT05QcZvzz9gFqI0PHdiyU","onZMKUOHKzIBSlKUZMo75gbrnYoRVQGQBJJeFFeWqxVET/Gki3v3BnF7xG3w7immUxCjK\
qjK2fYzAzhTFdBTpuqASoT6Empn","YkQUES2LkIIkY9WvJmPVr+hZ4q20m1VmrEgtjz2XWlYWoZ6G6jHAPODR/HhQMrP5yHBEnlHk2ZtXHho+aELZrOcVGveXCa2z","IxNaZ0eKrbc3XdCjcJ/CfV89deEfpfa05daXqa2zK4Iw3AlozTv3j/9yzrvpQriuZ4a9PxB\
7plxC2Yq0AD4QyQw9KuUWxrIJ","bbn1s2PHjbnquDFXdTe2HS9WGH2VncY3Oxte0KF/6ZGpyK8oKPJL39yOxrbefunZiwBCCoBo5SjC3HCArEtXAUf/MkLWuGYX","2nXWuM19c5M+uHMugm6566M3ALwwtzzw/N3WuRYAk0MHWjRKErKBd1C93GFAPVIHAKQWB25jH\
2bKx7ePDLO8hsLU1tmt3Y1t","PTKTJAQvFbIZcaWplYyhqq+/TilmvGKuHv3ljl4AbWd0ttN/XNsZDbD5jk8OispCFV3Q3djWUwhjLDrgEzgb4KLOb/af1qc8","+7SoPuaMvQTcEwDf3v3h6lIY41TDvF9CK1IWof0zpjxiJNSqzsSbAGqkRUK9Qo209GGu/PyWKMD\
uWesyxTB9Erq0DPo+9Gts","ysgIegAgau3IC9q7ewoWRg13oeiw45XjChXGhqbUaOfLfgDjeZfEF1fsG5CHVBHXaZ9SlZRvg9eldvPB/bEpi5BQC5EB0Fxw","EeKNAUgPOXQxsLc/pqOpMjljRe9CDDa+uGKfdmED588V0UobcytFTsbYaR5KfxEd74W5H/N/E6GaB\
6L12e2nxccG7x4VeV1E","H7GxXMuNLbdd6sTbA2A1d9mmuz/d2x9zqn5mQ+RaI+FaYDJALvTGDWnI/FQwy6K1mV3AGiAEJhsJE0HcLtEE/smaJ+OA8/O/","Ra4tZ2I0gR/E7RIjYSJPJgTWROszu4umvQjq17n5CNMQfgQiQLM7bLdm4341gP3DLddQqu1Bt6JoHPT\
DZOKR69whuwloBiKC","/gzU+XVu/qnHVbQO+TG30Ro3EaUZCFCuEXRjELerqMKPNAQJaSRXNFMayUUaggSXY4JOu8gQfgvcADjgZS+Xu96vc13nVBil","lrRf75rUSDXwXT4BFuWctz3osNNPBvXQnnxvOpofn7gFbPBvdIfs9yir8p7eoSI3+XXuMZlZvJcNqMNoA\
t8dtk+iLMsbDwV9","y/Ny86WW3ur37rxcfKObG9v26EYq3DG7FFgAeHmvvGizbqnMIlPWu6y/ZNoj1xgvXAtUn1DWPSrykB9zXwAEHfYmDG8D4/Mq","21RkTiQWbB3oHud8cdcurHN2AcJSYAiggr6Wz655eZtplGZr3eoTzXjgMuiXRLoreqUX5t5Cmd5vqTtU82C\
0PvvD3/7uV0Wy","cf/hIG5TQdweCzrtIm3F+8c/SOh6Ruh6Rvz/aeY/KX8Cl5Q2QEQE2CQAAAAASUVORK5CYII="].join("");var xc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAbCAYAAAAULC3gAAAEnUlEQVR42q2XW2xUVRSGv393SlsqCiRUixE0kipIghHQkKjx","QQOUTuuDiFyUWFOUThusSghqsL6UmFQxTDuYisYYEUy90JlixVYRNSoPXmPUlEQwEJB\
W641LWzpn+TBTHKYz7dSyns45a2Xt","f6/9r3+vI8Zo/nU2zXkUWZRoTjcfNzcrmugvqbL75XmzIqGs9Znk8w3nvK3WfOO7mO3EVCfygT4zjjrI9uTdiWkZA3aVBxh0","MElfAX8l5pDZg0hFC2ts894t6hkJkFLuutJuluwRg0VAXgYbO51rurQ5pJNDcgW8k0C+o\
NOkDZEGWkCWHLfkIZvtsmzTeRVa","WmkX9cprAFttozu5caeNAiAJkAlsHLEKFmH2TknAXm5t5IHaWnNfdnO9wWWCeWCPAWfOVai03CZYnn0E3PA/6fQLnlZHtml/","UoUOAjOSDqYC7FHg2qQc7W5wJ5Znu8YABmA6ztpLKu2+pCq9NTTUXkwBBqQ3HEBpFSuBYsZ\
u2ZK94g/YhnNr+NwW4AQjs/n7","3Gxel3+NjSfbOoHLuYAm9Hi4UZsHmwRZCzA5TWd1elkqad2qg04+Fl1oMDESW50/YJvAFAnpUzndniLsCFgdZzSvdasOxnTI","eWWYAA7Hztv1mLxCmebHOZU9BlhP+wN2nWQ15p2/aed0R0tQHUOE0UzzYgKmZ8Mh1zBUBrgHb\
G0GhD8FtgNTAaIUiDeM7jaz","JcDvSSVMySsHFMQVY8j5Nod0MtKo7ZFGNxfTCuDXYQAdRm53boGWOaeFSZqUD0xLePfGeRxKB+jieMyM4bYfCWlnVrZmmtGR","JuRqzPP3dnt1LUF1CFUMk64zlaoDOEFXvLQLRmLE7uf159QBFUv2agp3LmixxBSAcKN2Cd5MySz\
ZJ+nWcAbH4s8zStfaNSOB","amrS2ZwTrhx4L4X7SjPdsnSNXRKjSazth7a5ezctILAD/yH37s2kd5qbFR1wWgb8kMJ9VW+2feMPRLdK1pTC/9uAaEtfIXPt","CdK9trTcJmQCqi2ov+VpOdCXqlKgajPmpjiwprag+tIC6h/PhwktOdnL8zZmqjLhbfoO9NQohKnH8\
1z9cAHu/XqdMrNgguSv","91fa/ExXyO2iHtiX0XViqtizTX8MCwjgbI4Lcq7b8CHbXVZpVyQHlwXsptJA9LWSarsxkU+SVgHdI6AJhUN6eyTQDmDvFvXI","U3lsjgJgqifbVxywosTgqKPX0Ep59oW/Kvrc4mrLAQg36Jih5UBvmnXaC/vdw5lU0SXwYQ+yZxKFLgv\
73F9lKwY/tAb1bVwY","hanG59mBsmqbBdDaqA/k6S6gPwWRDx3PozCzKSHJSgLROqGN5187fOakltiQbzXA9AT3GUNP5k2hoblW/SUBKxa2A5iYlDoq","CEdNT+wJ6cfRDvmVyOozHPAHMx03s/0OjhgqAgqBOUBO4h2GaVUkpJ2jAgSwpNJmOtlLwAJGZ12SKsINC\
peW24RoDkU+H5MG","oM+Dn9qC6h71b1CilQbsVpOtw1gYv7XT2c+GXjCP7SO19pgAJf405p9gTpZjjhnZiIkY/8hxVB5ft4R05EJMmv8Cvz3NNPhm","uNMAAAAASUVORK5CYII="].join("");var Ac=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADpUlEQVR42s2YT0jqWRTHv/enTqGBv0W6+Jn9mQjCR4s2LVwF","tYz5s5DqiQlBUNQsok0pFYRkiwIXMTEIEfxKKadZDNg+qEUt2szwKzKSMA17UhI9q9G\
fd1ZP3jyeV9Mx31ne+73nfLjn3nMv","B/jGjHw5QCltTSaT1lQqZeI4TlWJoNlsNq1WqyWe532EkIuvAlFKFbe3t79Go9EfRVHUx2IxUsmdEASB2my2Dw0NDX/qdLpR","Qoj8H6B4PP7b9va21ev1at4yRSMjIx8HBgb8er1+BAC4T2mKRqM/vTUMAHi9Xk0kEvmBU\
tqWA0omk+9FUdRV6yCLoqi7u7uz","5oBSqZQpEomQagFdXV2Rp6end5+nTJXJZKp21WVZBqVUBQBKltBsNqO9vb0opwcHB7i4uMDg4CBqamry6tLpNHw+H2RZ/uo8","E6inpwcWi6UgzOXlJba2tmC32zE5OcnUejyevDC5lJVjz8/PmJmZQUtLCyYmJpjak5MTbGx\
sMDXMHdrd3cXR0VHeeUopJElC","IpGAz+eDSpW/sD8+PsLhcCCbzZYOJEkSJEkquEsOhwNtbW1MjcvlQiwWK+ir7JSZzWb09/czNcFgEHt7e0X5KwuI53m4XC4Q","kr+ExeNxuN3uon2WBbSwsID6+nrWqw6n04mHh4fKA1ksFnR3dzM16+vrOD4+fpXfkoCMRiOmp\
qaYmtPTU6ytrb3a96uBFAoF","lpaWoFarmbVpenoa6XS68kDj4+Po6OhgapaXlxEOh0s6Cq8C6uzsxPDwMFNzeHiIQCBQ8kUpGqiurg5utxscl3/J/f09Zmdn","QSmtPJDD4YAgCMxnZG5uDolEoqxCWxRQb28v+vr6mJqdnR3s7++X/TdSFhLo9XrMz88zNeFwGCs\
rKzAYDDCZTMzKfX19zXwf","mUAcx2FxcRFarTavJpPJwOl0oqmpCaIoora2lgkfCARKB7Lb7ejq6mIGWF1dxfn5Ofx+f0GYslKmUCiQyWTg8XjyLn55eYHf","70drayuCwWBRAc/OzkoDkmUZoigWFSQUCiEUCv0vH34OAAghaaVSiWqZQqEAISSdA1Kr1VJjY2O2W\
kDNzc1Uo9H8lQPieX7L","ZrMlqgU0NDT0ged53+cpuxQE4Y+xsbHHt4YZHR39KAjC7qe2zJftmNWbm5ufNzc3dZFIhKskiNFozFqt1oTBYPhdp9P9QgjJ","5mtYfZ9MJt+nUql3HMd9V6GG1T8ajeZvrVbrI4SE8S3bv2DFadQ9pNEdAAAAAElFTkSuQmCC"].join(
"");var jf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACMAAAAkCAYAAAAD3IPhAAAB8UlEQVR42tXXO0gcQRjA8f+sogGFiEFyRLBKlUrEaKz0yoQc","VhohQvARsbILWuQIhGCrportFYEgWORRWAgiRjBNBAshRTrBbS6KRkRxx2aEQ3d3dm/\
25cI2u/P47cx8O99Ahi6RRqf3PsjW","GhizJDkpWbeLfEEImTgmNysfyQt+Ak0Vjz/bRfEyccz99/IrgsKNKZL0WSksjE63x1LQbqWwZO64Gh3+WBkJpLV9yUot8BGo","rxwxYBo4DNlgP/DM491v4JNqfQPBAzVlZSFZbbzLvD0lnKvOr98PQ0JeAOcebR0DfUEbM\
sUM+kD+A/kwX2WC0Y1IPuziqRYz","FNXUmGJ0kN5qwyosZgS48Kh3CPSYxHgYzKgP5AB4YvrDCYrRQbqj+PsFwYz5QP4BXVH9inWY8aQgOsxrDeRx1JuUF2YCcDze","l8E9FYgD880HIoG5uLZvWeVdAhqygpHALtCeFYwETlX+YyWFWfOJqsp11hI35p0qlwf2NGV\
t4GlcmOK1si3AD00dB1gA6qLE","zPicQt8AZxrUFtARBeZtgHrdwN8Ao7QMDAPNcaedTcBSwCBY1DVmGo4HwADwCjgx7SuqQ1xJ7VU7Jo1EeaLcVZneolorqWJQ","UzWp8uDvYVG1wKbL8fbIEPULKABtwHOV92xzm65LEs9vRwINrIEAAAAASUVORK5CYII="].join(
"");var Lf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACMAAAAkCAYAAAAD3IPhAAACCElEQVR42tXXO2gUQRjA8f93BhUUDEowKFhZWQVJTFKZKxWD","lQ9QEI2KlZ3EwiCI2PqoTJtCEMHCR2EhBFFBGwWLgIWd4DUxQQ2i5P42VwS9vdu93Xs\
45e7MN7+dmW9mB3qoRDc63Xbdnetg","qiSDyovKDPeJsOOYwRvucZVXQP+ax/cqM3Gi45jt13xEMPnPFMlEqQsLY7jeY4OhUheWzMa6xiofSz2SSPNf5FmfegfYsHbE","gOmIWM4STT0MHEx4/S4i7taivyTYUZuyxZDnm7dwq3Ixqli/7M4IOab+Toj1XZ1IGygXR\
j3aAPJDLWf5qpYxKUakTMYhbgmj","Hi9kavJiUkD2t5RTWTHqaXU1od2yOt5ygmfBqGcaQJbUsVy7TVpMCsho7q0vDUadagD5qu4rZB9uhlHPdgTSDKOeawIZKfSE","SsKo59VqwvtFdbjw4zKhs8cNIKo323J223qZUzf1CkZ1QR3qFYzqT3VaLXUKM98gq9aus4F\
2Y67W6pXVz03qVtQD7cLM/FV3","QH3apE1Vva2uLxJzOaF+qJfUX01Qb9S9RWCupGg3qn5KMUoP1ZPq1nb/dvarD1ImwWyzeLnSMSKWIuIIcApYydtXIZe4iJgD","hoEPeeIUdqOMiAVgDJgFql3F1EArEXEBGAeeZEX1Aa/rXG+/5US9BSbVXcAhYAR4z/9U/gDr5\
LJX+I+e9QAAAABJRU5ErkJg","gg=="].join("");var yc=["data:image/svg+xml,",'<?xml version="1.0" encoding="UTF-8"?>%0A<svg id="_%E5%9B%BE%E5%B1%82_1" data-name="%E5%9B%BE%E5','%B1%82 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">%0A  \
<defs>%0A    <style>%0A   ','   .cls-1 {%0A        fill: %23fff;%0A      }%0A    </style>%0A  </defs>%0A  <path class="cls-1"',' d="M10,0C4.48,0,0,4.48,0,10s4.48,10,10,10,10-4.48,10-10S15.52,0,10,0ZM7\
.3,16.34h-3.65v-3.65h3.6',"5v3.65ZM11.82,16.34h-3.65v-3.65h3.65v3.65ZM11.82,11.83h-3.65v-3.66h3.65v3.66ZM11.82,7.31h-3.65v-",'3.65h3.65v3.65ZM16.34,7.31h-3.65v-3.66h3.65v3.66Z"/>%0A  <rect x="3.65" y=\
"12.69" width="3.65" h','eight="3.65"/>%0A  <rect x="8.17" y="12.69" width="3.65" height="3.65"/>%0A  <rect x="8.17" y="8','.17" width="3.65" height="3.66"/>%0A  <rect x="8.17" y="3.66" width="3.65" h\
eight="3.65"/>%0A  <','rect x="12.69" y="3.65" width="3.65" height="3.66"/>%0A</svg>'].join("");var wc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1klEQVR42t2YSYgdRRjHf7V091syeU4m0Uw0MYtGcCFuMYo3","8eBFxYMKXgyIZxEVRETx4tGjByEHPal4ETwEby4XjQQ3cAsuUbLMJDPJmHlbV1d5+Kp\
n+m0ziSCKDUV3v+qu+tf///2//uqp","EELgP3Ro/mOH/TsvBSCE2OJ9eShAKzkr9Q8DCoD3oLVMyjoTOi/P6UsApibFUMlCuVIfBgf+5Rx8cQK+PwPzHSgCbEjh6hbc","thVuvByaiTxbVN4NQcZTlwKoCGDU6H3u4d1v4K2j8PHv0O0BRUSvYzPSrp2Bh66HJ2+Ba\
6ZHJx6eY12GLjg40YbpFLbU4KM/","4LkP4cgxIAcSkU4BykQwCnxsFNJaLXjmTnjhLgFxsgOba9C0F8GQj1q9eQpe/Q6OzcGshns2wXvfQm8BjBZAvojBHFbBrLBk","QSegDbgY9Qf2QG7g6BLs3QTP74PHd4zKtwLIx7F+7MB1nwId2GHh+BywKCB0H3wvMlRKpSq\
tZCoBUrlXKehU2MHCzAyc9dL3","/X1wXXN17gGXlT9sz+CNG2BfEz6bg6dOQ5JB7iSw8atyrPicCKbKVgQYLBQGbApew+4WvH0z/NqF7bXRZDiiZF3Dk9vgXA73","/wBBgUPOK5OHITuqyqqGGYtSOgU6gyNn4ZsleHrP4DATM3URhIQXj8FcB0wK3lTksJVrVXFWx\
WErz5hB9wVAJfDSj3C8I6/7","tQAFxIqLDt5dANUAn8SYsJWWDJ1NjJlkqOlBgMGAtnChC++cjEYKawAqOz+5APOAyiBkQD22GpDFc3ldbekQsHRoIZExlcDh","hRh6alA6O8wQwOe96A4geMmuAx8riwSWH7K7GQJQlS6C8UqY+noZlhxstGsAKo8TAUJdekMEoeI\
5GKA/5DQ9xvZ6CEw12IGl","HObzVUBqHKDy69zTkGawx8KigrMK8krSU30IJUN+vKsGmNODYEo1en7UqYOSxY6NCjYa2J7ANg1/apgzMG9gOYWQR8kKUD6m","hDBG+3EVQczcBpgyg0RMlGxnAkpDlkDdwBYLVxo4n8DpHsz34byDXiExtpK1/ZgzlWslk4cCtiawJ\
V2nHiqR3l2D15SAahoB","hYGZBGZTWOrDOQdnHJzJ4XwB/aKSxd0QmEqc6VjK7J+Gmh78bIwA0vH9/ZmwNO/h8hSyEpSGnoUNFqZy2ORgq5W8dcrBfAGF","i4srIMQBVZQuWHBRpkdmV1ONniRZWTXUFRzcAC8vwjWJAEgtpFquGxYafVjOBWgzh5aBjQ7+0NDWIkv\
JUogBnlhIFdzTggdm","VhPxmiWsjuMcnILDXfi5gCkLTkMjE2B1I1K2E2j2YclCPYeag1YOpywsFpAHWWBNwYyBzQZmLLyyRxY3zM5YQKVhmgpuzuDQ","Euy00DAwpSFRYDXULdRyYauZi4SXFbAph60O2h66XuqhuhJHJRp2N2Bvc9RdEyvGIqaTD9pw/5ywcUcCe\
1O4KoFpLWCtF1ny","AnoO2g66BSw76Dgpd3NfqcsRVlyA21vwxLbB6mVNhgDeaAtVvQA/ObhMQ0ML/XUN1oI10PDgLEx56HvoOnFcEe+dj+bzq1un","nztwsgfbssEsPfZbVlrwPKs18+kAvxXQLARMQEqSaQOJgZoFFYSRfiH5qeNj0gzyW9eDK/scLBcXsXNVMYU\
A3JXJymwU9LiH","3xz8msNuAzs0LMdkZ4w4qJHIVmhLBgeaMJNJXV23UDMSe20vzprNLnIrXVaizzbhzrp8b4ocFvrwSwGP1uHhOtxkYcELE70Q","F6KgULDZiiHubUpGXvKwkItMbQcPboYNZlSuidug8sFOgEPL8FVXYuixKbglkf4LAV5fFtddYUTKRIk0t1phs\
awIv+1I3OCl","Vt9VHw9m3Z3ruBd8hdov+/B+R4K9peVTcK2B/akE56QxApe4c62+WJS5KSYxPTToqQKO5dI3a2CXnbwI1tlGrwvoYv58UPDv","/x0znNWrwNS/CWhSDfa/+gftL+WCQe8Wa1o9AAAAAElFTkSuQmCC"].join("");var vc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAIGklEQVR42p1YXUhU6xp+vrXGtMkOgo05ppRYcKRsxkpOhCBq","BrqtxiACdTdCHOquuqidUEmF3XjTz9XZe2eBUVdRQWFmEBhpkxV2TrOzuhLnnO1PopW\
NM7N+nnPR+mYvx7GyFxasWd/3vu8z","7//3CXyDSKpCCMP22wtgG4AtAP4OwA1gqbX8CcCfAAYB9AK4L4QYmE/WgoikIKlY7ykkG2Kx2ENN06L8TtI0LRqLxR7quv4z","yRRLlkJSLBSMYnv3kRywK9J13SCpkzQTMJjWo1t77PSSpC+Zju8CQzKd5K92HF1dXcaLF\
y++aDbNeS0j154/f8779+9L8JJ+","I5n+XaBsYFaQ7JXWMAzD2Lt3LwEQANvb20mShmHMASO/Xbp0Kb7f7/dT13XDZrVekjlfBWUDk03yD5KMxWIaSd67d48AWF1d","zYKCAi5dupRjY2M0TZOxWIyaplHTNMZiMZqmydHRUaanp7OgoIA1NTUEwM7OTtplWjrcSUH\
JACbpJNln/VNN179YuqmpiUII","joyMsKOjgwB45cqVeV12+fJlAuDVq1c5NjZGIQSbmppk/NEwDAnqiaUzHugOC5MQQpgkLwDYDEBXFMVBEgDw7NkzuFwuLF++","HFu2bAEABAIB1NfX4+7duwgGgwCAtWvXora2Fk+fPgUAbN68GcuWLYPL5UJ/fz8AQFEUCCEcA\
HQA/wBwXgjxT8tKBEnVslKt","zFZ7YGqaRrfbTY/HQ03TODY2RpfLxdzcXK5evToeJ/JZs2YN8/Ly6HK5ODY2Rk3T6PF46Ha7qWlaYkJIS/0k65QCwCSZCqDN","EjrLn6ZpQtd1KIoCh8MBl8uFjIwMhEIhTExMoLW1FYFAAIFAAGfOnMH79+8xPDyMjIwMuFwuOBw\
OKIoCXddhmmZi6Mp61GZh","MGUMNcrUTpa+RUVFzM7OZltbG/1+Px0OB71eL4eHh+fEz/DwML1eL1VVpd/vZ1tbG91uN9evXz9fuZA6G2CrnD2yoNnBmKbJ","cDjM4uLiWW5xOp0cGPhSK6PRKHVdp67rjEa/FPGXL1/S6XTO4tm4cSPD4XBcbgIg08KggKSHZDTRM\
oZhUNd17ty5kwBYVVXF","zs5OBoNBvn79+pt1aHBwkK9evWJnZyerqqoIgDt27KCmaTQMI5mloiS9IHlUyrK1BpLkuXPn4oVtvmr8tUpt/+33+wmAFy9e","nKUjQfcvIHnL7ktp0unpaWZnZ3PFihUMh8MkyUgkEneRtIb8x/Z3uRaNRhmJREiS09PTzMnJYU5ODj9\
//pzoOonuFkgO2hpj","XFlfXx8B8NixY/H0T+aaZJS4Jnmbm5sJgE+ePEm0kkQ2qADITkhBAMDQ0BCEEPB6vSAJVVXR29uL8+fPIxwOQ1EUvHv3DocP","H0ZFRQUqKytx6NAhvHnzBoqiIBwO48KFC3j8+DFUVQVJeL1eCCEwNDQ0X/q7HQD+lqy3paSkAABisRhII\
hqNYs+ePQiFQvB4","PAiFQti3bx9KSkpQVlYGknj06BGKiorQ3t6OvLw8HDx4ELm5uXj79i1SU1OhaRoAQFXV+fr7UiTONNLcwWCQAFhfXx83+4ED","B7h9+3bevn2bANjR0THHXbLX3blzh7W1tdy/f3/cZQ0NDQTAYDA4n9tNkPyQLEsMw2B5eTlVVWVXV9es9aa\
mJtbV1ZEkx8fH","6fV6WVpayk+fPpEkfT5fvJlK6u7upqqqrKysjCdBEppSrBkYVgEDABiGAUVR0NjYCMMwcP36dQBAJBKBaZqYmppCZmYmACAz","MxMejwfFxcVIT08HALhcLkxNTcE0TUQiEQDAtWvXYBgGGhsboShKYhuRukfmpL29jpSXlzM1NZWDg4NyliFJ3\
rx5kwDY3d0d","zxbJ8+DBAwLgjRs3ZvEMDg4yNTWVFRUVyWrVrLT/xV6cpClHRkaoqiqrqqpm+VsKOn36NBctWsSSkhLu2rWLdXV1LCkpYUpK","Ck+dOjVrr+TdunUrVVXl6OhoYgzJl6MKgC4AscQuPz4+DsMwsGHDBpCMm1gIAZI4ceIEBgYG4PP5kJWVhezsbPh\
8PgwMDODk","yZMgCSFEfGIgiU2bNsEwDIyPjydml2Jh6HIA+DeAAIBSq/2rUogQAkuWLIkLxl/THAzDQGFhIQoLC+fkrmmaUBRlDo/T6Yzz","2siwAAUA/EcRQpgA/pVYGBcvXgySCIVCcYF2UlU1PivZn/nAAEAoFAJJOJ3OZIXxVyGEKefpVDnYywCbmZlhVlYW8\
/PzZ40j","CyU7X35+PrOysjgzMyNjyLDq4GsLg7CPsD/91Xq+FLLjx48TAM+ePZusQ38XycBtbW0lADY3N9v7m2yQtfERVghhkFSEEHcB","/A7AQVIHgOrqagghEAgE8KMkDwr9/f0QQqCmpkZ+161DxiUhxB0Lg5HsGPREWuro0aMEwJ6enh+2kOTp6ekhAB45csR\
umb7E","Y1Cyg6JbxtO6deu0zMzMuM9/NIZkTGZmZrKoqEizXPkHyezEg6JiywTTMtufALaGw+G+qakpx6pVq8y0tDRTloGFkhACpmki","LS3NXLlypTk5OemIRCJ9iqJUCSFGLJ3mHEAJoP43PT29bXJy8ve0tDTF2mfEjykLI1PWmrS0NGViYuK3jx8/bhNC/DcRz\
LzU","0tISB1pWVuabmZl5mZg8ttNCsisZ3T6jk2Q4HB4oLS31JdPx3RdWksm6sPqZ5MPEE8o3KGrxNMgLq5aWloVfWNlp9+7dagJQ","r3VSuWXN4x9slvpgfbtl7fF+TVYy+j9ZUlhWiGd8cgAAAABJRU5ErkJggg=="].join("");var kc=["data:image/svg+xml,",'<svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/sv','g">%0A<rect width="140" height="140" rx="16" fill="url(%23paint0_linea\
r_11734_16342)"/>%0A<path ','d="M69.9184 20L18.4663 110.622H30.3901L75.9619 30.5141L69.9184 20Z" fill="%2317CFCF"/>%0A<path d','="M85.7622 48.0376L36.2703 110.788H49.5008L91.1524 57.8841L85.5989 48.03\
76H85.7622Z" fill="%2317','CFCF"/>%0A<path d="M106.506 84.42L101.279 75.241L55.2175 110.622H72.3682L106.506 84.42Z" fill="%','2317CFCF"/>%0A<path d="M115.98 101.109L79.5554 110.622H121.534L116.144 101\
.109H115.98Z" fill="%2','317CFCF"/>%0A<defs>%0A<linearGradient id="paint0_linear_11734_16342" x1="70" y1="0" x2="70" y2="','140" gradientUnits="userSpaceOnUse">%0A<stop stop-color="%23314040"/>%0A<sto\
p offset="1"/>%0A</l',"inearGradient>%0A</defs>%0A</svg>%0A"].join("");var Kc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACl0lEQVR42u1WPUskQRSsft06s4KCzi6IoxsIRgYmgqF/QvwP","gqEYCJuY+AsMTMz9SM0FwVAQE8FATWRYVBZlnd3Z7vcuuHPA05lzF+9uuZsHDQPv0VN\
dVVPTCoCgj4rQZ1UAKgAVgP47QKbn","kxBBKfVhT0TAzD3tq/otqbtiSCkFrTWcc1heXsbS0hKccyCilBUiwsHBAQ4PD9PZbkt6Wdvb25JVOzs7AkCMMV3v2xVDo6Oj","8DwPnU4HnufBWgvnHIwxaDQaiOMYAwMDuLm56VmyXA8REbTWYGZUq1WcnJygVCqBmTEyM\
pIau9FoYHFxEXd3dzDG4OnpCdZa","KKUgIl0b/lNUTkxMZErUbDZlbGxMepX/l5K9nmxubg6zs7OI4xgzMzOpQZVSuLq6wtnZGTzPQxRFaLfbIPoea1NTU1hYWAAz","p9HAzDDG4PLyEufn5x+yl8kQEQkA2dvbe8dGp9MREZHV1dX3p/th4vX19Uw29/f3cw2fm9R\
a62ydJTu+rLVgZiRJ8s4veXtm","5tDry7a2tnB0dIQ4jjE9PY3NzU0QEZgZKysrmJ+fh+/7qNfr2NjYQLvdhlLqzWJm1Go1XF9fw/d9XFxcAEBuPn3KbOPj45ky","xHEsQRCks2tra2kvSRIJw/BrcoiIYIwBM2NoaAhRFMH3fTjnMDw8nLLw/PyMSqWSpnar1cLj4\
yOUUmg2myiVSjDGgIhSOb8k","qcvlsoRhKEEQyO7urlhrpdVqibVW6vW63N7eShRFUqvVJAgCmZyclHK5/PuS+v7+Pn1+eXmB1jo1aaVSSXthGOLh4eHP/lxP","T09RrVaRJAm01hAROOcwODiI4+PjN7N5X+S/df34ma28C1o3rPQ1Q8UlvwBUACoA/e36BitOKWk\
7TYLyAAAAAElFTkSuQmCC"].join("");var Ec=["data:image/svg+xml,",'<?xml version="1.0" encoding="UTF-8"?>%0A<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" ve','rsion="1.1" viewBox="0 0 32 32">%0A  <rect width="32" height="32" fill\
="%23FFDD00"/>%0A  <g fill','="%23000000">%0A    <path d="M23,26v-2h3v-5l-2-2h-4v2h-3v5l2,2h4ZM20,20h3v3h-3v-3Z"/>%0A    <rec','t x="12" y="17" width="3" height="3"/>%0A    <polygon points="26 12 23 1\
2 23 9 20 6 17 6 17 9 20',' 9 20 12 17 12 17 15 26 15 26 12"/>%0A    <path d="M0,0v32h32V0H0ZM29,29H3V3h26v26Z"/>%0A    <po','lygon points="15 26 15 23 9 23 9 17 6 17 6 23.1875 8.8125 26 15 26"/>%0A  \
  <rect x="12" y="6" w','idth="3" height="3"/>%0A    <polygon points="9 12 12 12 12 15 15 15 15 12 12 9 9 9 9 6 6 6 6 15 ','9 15 9 12"/>%0A  </g>%0A</svg>%0A'].join("");var Yf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAo0lEQVR42u3YMQoDIRAF0FFG0+opzF28QtpcKnWuk35Pod1C","MoymCqTLriwhZP/vhIH/ihFBQ2/pvfta652+mBjjwRjzeJ0t/VgAAujvQLxidrLWnkZ\
KWmtXIjpuDZpDCLcRUCllxg4BhGv/","KSLic86XkRIR8c65bUGqykR0HgGp6rQUhB0CCCCAAAJoN689M/uU0jRUwuyXzhp8NmCpAdob6AmLYSsrbN4XNgAAAABJRU5E","rkJggg=="].join("");var Hf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAp0lEQVR42u3YMQoDIRAF0DGupvEOtgFvY502l0qd66QRBqw9","gywkMpgqkC4bWULI/t8Jwn/FiKiil4QQbK31Rl+Mc27PzPfnekc/FoAA+jvQ9MHe3Hs\
/jpQopS5EdFgbNJdSriMg7/2MGQII","x/5djDE2pXQeKYkx2tbauiCt9UREpxGQ1jovBWGGAAIIIIAA2sxtLyKWmfNIiYjYxQ8CfDZgqAHaGugBijwvtIzxkAIAAAAA","SUVORK5CYII="].join("");var Sc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAE3UlEQVR42u2Yf0zUdRjHX9+T44cgcOBxiUL8UEo4EPAkPEmE","EivQzTVnK3VTtD9sZmvr19pCo9mmuZa2mgq2BihuubLSBJGJJilKzPOEEs/jhx4eIHc\
g4P2mP5LLC8U7w+XKz1/ffb/P8/m8","9jzvz+fzfB9BKN86xEM0RDxk4xHQ/wMoPjCUwsQ5ZMsiGScI/x5QsNiHT1PmsT9jEUaLiXXTUtDkreYLxbPMDp00JkBeblEL","AvnRcgoT59Bg7CSlogST3cbW3+sJFHuzMDyWfco8In/Y5fRRhMj4KDED3c1+3mw4htFqH\
psITZsg4fT8l8kMi2CDupbWgT5M","dpvze5/VQllrE6K/pW532gI+b27AYDHx1vRZY5eyReExHNRpWXbqEFdv9rs9sYCAAAgeaswtDd24Q7hfjU1ipkR2V5+VdYfZ","mjKP2IBgtjSdeTCi1t0c4FdDJwCpkjDC/fzvanu2R0+1vo0ijcpt/bgt6uFRb9BTb9A/0HN\
oVCB50ERejIgDoPJaK+d7uwFI","CAplrnQKJS2NTluZrz+XcvNd/Md7ebnY3DdQqLcvhUkZZEqn8J7qBADlyjxquq6gG7zBiugE1tVXc7Jb5/TRmwaYerD4ngvK","fMdjtJgxO+zuAxXIlQzarKRUlCAWiRiwWTnc0cKmpAxyJkWhqCylz2rxOB0b5UpWRMUjEgTyj\
n/rjPg9gbxFImo623kjLpU1","sYkoKsvotZqp6WwnwEt8Rxipz3jO5LwyKtATE0KQffclK6MTWB4Vz9vnjruvoaK0HEpamkg/sodeqxmJty9LI58kWSIlKViK","ytjlYm+wmFha++OoQDsU89k+MxuFRMaHF055Jup19dWUtjYB8Lh/INVZS9hxSUV522/snZ3Lpsb\
TlN36DmAbcnC5v3dUoMU/","H2BJRBwl2kZquq54BtR729nROtCHsmovetMgAEeuteI3ztVV4u3LPmXeiHmsDgcF6lo0/Ub6bVa+0l7wfJdZHA4ywyKouNaK","5dZu8BJE5MfIKb6sxuywu+ySrLAIBu02dmlUI+aaGhBMuTKXNXWVOGBEqt0C2qiupTApg4YFy3n33\
HFCvH0pkCvZoK51sZvs","F8CW5ExiAoIw221U6dtGzFWlbyNbFsnX6c//qU3NebY3N3gGdN1iYu3ZKuRBE9k5az4Wh52nj5Y7L1exSMT6uFTWTk3m48bT","LDulpmfxa7xz261usJjZeStiMl9/8usqANg8Y67nQMND3dvN/vaLAE6YrLAIPkvN4mS3DkVlKT0WEwA\
OhjBY/tJdYeIcJ9A3","7RcpTluAAM53Y3KXLQyP4f2EdFbVVXC2x/VOG7RZXRb7ICHd+by9uYFjne0AdzwM7xvop44WDnZocQyN/m+5Pi6VUB8/Xo9L","YdvFBrdAPCo/Joh9nGfNMMyskMf4JDlzhG1ysJRVMXKePlrO6phEZgRLx7ZA+153mdzwaErTX2CyXwCBY\
m+2pWZTnJbDgauX","Rtg7bqsYgXtG0+OUNd8w8NSRPeRHyznxzEv4iMaxW6tGUVmGxWF3FvnDC6uMXRRpzrM5eS47NCq3U+UsfT1pNgSLfSiQz+a5","SdEUaVRkSKeQIgnjUIeWEu0Ffrne8Y8LNOF+uh/xgaEsi5pOlb6Nms527ENj10ARHrVjHgH914D+AMyf6Qf\
a+31XAAAAAElF","TkSuQmCC"].join("");var Nc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADSklEQVR42u2YTWgVVxTH/+e+ecl7JppgKSJKYgJV/CBqWwwk","GEVBSyUgra3iM4hiC0p3Iq0bFbOui9qt1J0gdONCwQ+eKLQSibGKGlrUhyboI6J5H7k\
zmXn3nC40NbbGN1+hGy/cxcyce/jN","Oeee+d8B3o93Dwq78MSJwZmplPlFBJsBJP79/MkTPfjTsTstrKhteHjnn379WmFgslmx0mnvHIDOqWz6rt1qSKiaWmHvAoBm","v75VuPg439u26bRtg6nmw4fFmUpZqLHSTR3tlzZMW4TOni19qLU5WM0u/9RJKZUEALiuH\
AZwflqAtDYHIFRXzW6sTAl6BWQ7","5pNpSdnp04/TWvM32jaoMivGECllQSkLFVdqv919e0PsEXrxIv01xDRWsxOhAlHyA5q0hwtl/s5P2qxg6fL2QKp3CmZ4E/Uz","MZ4/q3TFGqHe3uFFWnOnH1tjmJV603U+7zb8/OPQwu4t80Ym329qQpGITGAg1zF7xGcjrVS\
YReSf6xl1luzd15prXlDX/+C+","rp9s++A+7gBYFgjoyJGsVSyYHr/wpsIi8vKllYLsP7Awl0onWkpl523mSwOnLJ+ftxFSmeMfSDABtGbd7JzrmRbXM/E1RnuM","eyRA8bNhiDAAoPWjhlSh5CK2Tp3J/DVLa7c7yG405nWEbMerd8YpPqDiqPOVQGYEAWIWI/wSq\
Fh0QRQj0Jiu9FBwUWMzj3tE","yWSp7AXSOO8E6ui40WxrszqMHvCMezeZUMvtMVMtQsY3kC57O8JKFMPer5ZKLndsrqYDh4KkLBNWUSaS7nE2NUd1matEiM74","Ampr+/1jAIvDAuVyu0bnzz054miTwtRAQ8ryen0BJURlJLTifvUJ4fHLtpbPgLd2sd8Uq8zla10\
jPoBECfVtjXqCqK+pPejY","/FxkUhEJHkPxlesDXVcBEl+njpVtfesFcjECy72bt9qXhFmoplBY2/+vc9l/gNYuyKaE8EVEvyY2oMKs9CYAjRGBRmMDEqFM","5LgT3Y0FaMWKgUYQPo/MI5yNBYjY/RJAbUSevEpaZ2IBEsi2yOkS+qG//1MdUw1RewQUJqJDN2+vO\
hnftic6BaAURGUAeATg","FJhWD/yxqvf9H67pHn8DjTCGevdDfW4AAAAASUVORK5CYII="].join("");var Vf=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" width="115" height="100" fill="none" viewBox="0 0 115 10','0"><path fill="black" fill-rule="evenodd" d="M57.5 0 115 100H0z" clip-\
rule="evenodd" style="fill',':black;fill-opacity:1;"/></svg>'].join("");var Qf=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" width="115" height="100" fill="none" viewBox="0 0 115 10','0"><path fill="white" fill-rule="evenodd" d="M57.5 0 115 100H0z" clip-\
rule="evenodd" style="fill',':white;fill-opacity:1;"/></svg>'].join("");var Xf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADlElEQVR42u2YQUgqXRTHj2mI1RRuAhdFJrmrTfbCyFVJEEEE","kpvaBEEQCdImc2GLolWLhIgg3AVRuBAiTASNAkEiqaDQRWkEkmGFlZqS/7er5ht9jV/\
5fS7egbO4M+cefjPzP+feOwIAoDKy","Cioz+wv0FyifBYNB2tvbKx+g5eVl8ng85QGUzWZpa2uLIpFIeQA5nU6Kx+O8gQgltLe3N3R2doKIIBaLkUgkvpxTUiCHwwEi","eneHw/HlnIpSV9dnOzo6+n811NHRwRpLpdL/TkPBYBAmkwm/fv3C5OQkkskkcrkc+vv7I\
RAIMDg4iGQyWToNPTw8wOFwYHZ2","FiqViqUVIsLExMR77OPjI++8RQNlMhnMzc1BIpFwID67WCxGNpst+kFFxWji9vaWhoaGyOfzFYxhGIZkMhlptVoSiUTFC48v","udvtRmNjI+dNKJVKrKys4OrqCqlU6tta/BLo4OAAer0eAoGABSIUCjEzM/MjEF8CBQIBGAw\
GNDc359WHQqHA/v5+SZopB+jk","5ASVlZV5Qaqrq2E2m3mV748BhUIhDgjDMDAYDIhGoyi15f1kAwMDEIlEaG9vx9LSUlF95Lsm+O4xKBaLkd1up0gkQgBIoVCQ","SqWitra20pb9P+3w8BB6vb6g3iQSCVpbW7G+vs4pmLW1NWxubuLi4uJ7nfrs7AwWiwUtLS1/7\
NKfvb6+npVDo9Gw7vf29iIW","i/EDen19hcvlwtTUFORyOW+Iz97Q0MDKOTo6yonp6elBLpcrDOTz+TA2Noba2lrO5KqqqqKAtFotK7fZbM4b5/V6uRu0+/t7","GhkZIbVaTTabjRKJBEtvRqORXl5eyGg08tYowzCscTqdzhsXCATYG7RwOExqtZo2NjYKJu/q6iI\
iou7ubt5ANzc3rPHx8XHe","OIFA8AGUSCSor6+PQqHQj+8a/X4/Wa1Wury8JKvVSl6vN2+cUqn8KPvV1VVeetje3gYA2O3292s6nQ6pVAoulws6na5gG/iT","MwyDp6enD1F7PJ731VwkEmF6ehqxWAzPz8+Yn59/n7izs8MBcjqdLNFGo1EsLCygqamJN5DJZOKWv\
dvtxuLiIs7PzzlVZ7PZ","YLFYkE6nAQB+vx9CoRBSqRTxeLzgmWx3dxfDw8Ooq6vLC1JRUYHx8XHWzvJfLx13d3dUU1NDEomE13H69PSUwuEwXV9fUyaT","IZlMRhqNhuRyOVvc5fZL7zeyVkucJxIGGAAAAABJRU5ErkJggg=="].join("");var Zf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADl0lEQVR42u2YTUgyXRTHz0SaklkYWotQCbKCkIqKoOgDkWrj","os9FqwoiWhi0CgpyYbUKMYQgahMtDDdBtChbVWihK1cp2dcm2vRpJjX5fzYv9czr2GO\
W7+viOTCLO3Pm8Lv3/s+Zc4chIlAa","WQalmf0F+gvEZ6WlpdTW1pY+QGNjY9Ta2poeQAKBgHp7e0mlUqUHUHt7O+Xn5ycMRP8UxpRcGRkZODw8BABEIhHk5OQk8l7q","gAwGA343g8Hw50mkOrt+t5qamv9XQx6PhzO+vb397zSk0WgwOzuLo6Mj2Gw2iMViMAyDr\
a0tRKNRbGxsQCwWp05DeXl5MBgM","mJmZgcfjwb9tcXHx3Tc3N/crsb8GIhAIMD09jXA4jM8sEokgMzMzmckm7lxQUACXy/UpyMPDA/x+P2w2W7Lbn5ijTqfDxcVF","DIDf78fo6CjUajVEItFP6PFzh8bGRtjtdkSjUQ4Iy7KYm5v7KYjPgSorK2G1WhEMBnm35eT\
kBE1NTakqqNwbWq0WLy8vvCCh","UAhmsznR9P0ZoJKSEl6hWq1WFBYWphIk/pZtbm7i9fUVXq8X4+PjX60j37qY7x6DFAoFdXV1kUqlIoZhKBgMktfrJZ/PRyzL","JhUzqZk0NDTAbrfH1Vs4HIbP58PQ0FBMwgwPD6Ovrw9lZWXfK4wVFRUwmUwIBAJI1K6vrzkx9\
vb2OM+dTifkcnliQEKhEHq9","HgsLCzg9PUUydnl5yYm5uroa47O7uwuGYeID1dfXY2VlBff39zEvPz09fQloZ2eHE9tsNvP6NTc3xzZoMpmM1tbWyO120+Dg","IEmlUo7YLBYLZWdnk8ViSVigj4+PnLFIJOL1q6qq4jZoarWa3G439ff3xw3ucrmIiOjg4CBhoKK\
iIs64urqaP7OADyCpVErb","29uk0Wh+vGusq6sjo9FIxcXFZDQaqaWlhdcvEAh8wI2MjCSkh+7ubhAROjs73+85HA6IRCLo9Xo4HI64ZeBPLYtEIvnQ0PHx","8fuSsSxL8/PzpFAoSCKR0NTU1Dv58/NzzMyWl5cpEomQ0+mknp4eUiqVNDk5Sefn5wmvos1mo1Aox\
C2MOp0OExMTKC8vj8m6","gYEBmEwmZGVlgYhQW1sLlmVxc3MDmUwW90zW0dGB9fV13N3d8a7M29sblpaWOJ1l0p8OuVxOoVCId9X4jtNarZbUajUplUoS","CoV0dXVF+/v7dHZ2xvFl0u2X3i8S9iHoH7Th8gAAAABJRU5ErkJggg=="].join("");var Bc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAG4klEQVR42s1YX0wTaxb/zbRQRmrLwEoKen3gRogECQmY6C6J","WZMbYwhKFJ9cow/gLrz5YIgSYgMEdMX4sImLoiYSBcQskYCShgrZgPiHshhJVtyqxZa\
UagullDLTDjtnH9bOFTqw3t17dU9y","kuk3v/N9v57zfeec+RioyIULF35rMpn+kJqampuUlPSrxMRETq/XxxuNRo1Wq2UMBgOD/yCyLGNhYYEikQgFg0EpGAyGl5aW","BJ/P5/Z6vc9nZmYu1dTU2FfbrZj40qVLv9uzZ8+f8vPzkwDg/fv3ePfuHfx+P+bm5uD3+\
+H3+yHLMr5E4uPjwfO8osnJycjO","zkZKSgqWl5cxMDDw1mazlVZXV7+IMb569eplURTJ4XBQRUUFpaamEoBfRLOysqi2tpYCgQB5PJ7lpqamQyvIXL58+ZgoitTX","10d6vf4XI7JaMzIyyG63k8vlkurr679TCNlsNr/D4fiqZKKak5NDkiRRZ2fnXwEAjY2Ne4m\
IKioqvjqZqLa1tZHb7V42m80s","m56e/nsiQldX17obdOPGjTCZTGAYBl8qcXFxSEtLQ0JCwrq4rq4upKWlafR6/SE2NTU11+Vy4cOHD6rggoICDA0NIRAIYGZm","BlNTUygrK1t3AZ1Oh4sXL8Lr9cLtdiMQCKCjowMmk0kV//z5cwAAz/M/4MmTJ96BgQFVVxYUF\
FAoFCI1OXPmjKoNwzDU29ur","amO324nneVU7URSpo6PDiomJicV79+6pgoaGhoiISBAEMpvNdPLkSbLb7UREFA6HKT09Pcbm4MGDCoFHjx7RiRMn6MaNG8pY","Q0OD6loej4fu379vg8PhiFy7di0GYDAYSJZlIiIym83KeF5enjL5sWPHYuyam5uJiOjjx4/EcZw\
ybrVaiYhofHxcldCrV6/I","YrH8gzUYDFq/3x8T14SEBGUDu91uZXxiYkJ5TklJibFLTk4GALx9+xaCICjj0Tk2bNiguo/8fj84jtOzHMcxS0tLMQCv1wun","0wkAOH36NPLy8sAwDIjox7qzzomL4uLi4lBcXIwjR45Ec54qPhQKQafTxUMURaqpqVF1Y1lZGf2cI\
ooi5ebmqq5lsVjo2bNn","syzLsmsWy+vXr+Ps2bOIRCL4X8Xn8+Hw4cN4+fLlmt0By7KMdj1CnzI5bt26hb179yI9PR0sy6KxsREA0Nvbi+Hh4RX4o0eP","YseOHXA6nbhy5QokScLU1BT6+/sRDAbXbVcYhmEgyzJVVVV9cZpnWVYJwalTp2Led3Z2EhHRyMjITyo\
fPT09NDY2Ns+u3qjf","SqIhY/8fyHwuLBGBZdlvT+Tfe5m0n1y1JpBhGBw4cAD79+9HcnLyitxz/Phx7N69ewU++jszMxOdnZ0AAKfTibt372J0dHRd","QkREiEQiVF1drbrRdDrdmoXyp4osyytK0Grt6+uj0dHRuXU9VF9fj6KiopjMnZ+fDwCYnp6OaVsyMjLA8\
zxCoRAmJyfBsiwy","MzORmJiIc+fOYWxsDD09PWuGDKFQSJW5Vqul+fl5IiKyWq1Kofxvjv2WLVvI7XYTEVFfX5+qh6xWKz19+tTHLi4uygaDIYbx","pk2bYDQaAQC3b99WCqVWq11xVNeqYZ/jpqen8eDBAwDAtm3bVKNhNBohCILABoNBied51eobDocBAIWFhcr\
4vn37lOdoCD+X","6elpAEB2djY2b96sFNhdu3YBADwejyohnuchCEIQL168WOju7lZ1Y3t7uxKe/v5+am1tJUEQlH5H7Stl586dSh/ldruppaWF","JiYmlHkqKytV15qdnaWurq4nePz4sWdoaEgVZDKZlA5xddUuKipa88SYzWbVk9bT00MajSYGr9FoSJIkam9vf\
4ju7u6/+Xy+","NSfneZ4aGhpofHycJicn6c6dO2u2EJ9rcXExPXz4kN68eUPDw8NUWVmpSgYAZWdnExFRc3PzH9HS0vJnIqKsrKxv9l1WXl5O","RETnz5//Nerq6rZJkkS1tbXfjNDg4CBNTk7+2O9aLJY3gUCAMjIyvjqZkpISIiK6efPmTQBgP/W5pYIg/NNisSA\
nJ+erFdSS","khK0trZibGzM73Q6K1e8bGpqOuRyuSRJkqitrY1KS0tp69atP6s3NBoNbd++ncrLy2lwcJCIiGw221xdXd33qhdW9fX132Vm","Zt4uLCz8TVpamgYAwuEw5ufnlcuqUCi04o8IggBRFAEAer0ecXFxMRk4emGVlJQEjUYDAHj9+rU4MjLS7nQ6K81ms\
6hKKCpm","s5nV6/WHeJ7/ITEx8fuEhIQkjuMMHMfpdTqdbjWe4zidLMtyOByWVr8TBGFJEIRFURQDgiDMLiws/D0QCPylqqrqqdra/wL9","sVACZcHr7AAAAABJRU5ErkJggg=="].join("");var Cc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAK8UlEQVR42rWYe4xd1XXGf2ufx33OjM3DzxIXxzW4bkUgEREl","qQJqYyAVjeqMSeQKCAGmtE2ayMzD4xmfOfYM88IhrlrwJIFS12qqGUDUUniVR9KioBI\
kHvFEpgHzELEx4OC5c1/nufrHnWuP","B1IaV93S+eOefc/ea6/9rW99awmnPVRA9Otf18zi3+KLYrEqVp4b6pQn58//pqvKaZmiKgAD4yxVw32OzaWqoEAY8P0LVvMX","09Oo76O/qVHmdIzp6MAWEU2V0UKRS4OAKIpI4oiktY0bDxziet+XdGICu+Gp//2wF242M\
ID185+j7e3QOKWkAJ6nZv16REQS","IPI8zSfC5bUKKYIFGIU4ikjU8Ceqeo+IRHPf2gMDJCINb01OqgUwBbQDmzaRNj0pCzGx0GLPU9M0CqD327o8nsH61HqO/Ox1","XrFtzokjQLBUiXJ5rFqNqcEu+XLPbbomE/CW70t93qkF+fXXKPP/1DOsi12Hb6Qplzo2b9b\
qTIz0yk8B+ob1QjvDjanyJVLa","YotzrYSbWlvxZ2ZIASyDyeagWuZzqZDLZng4qHNA4Ad1uDdf5W3fl7R3TDc6hq9oiiuG/f6t8n1QaSBOVQToGWGRa/N4ocBF","YQiWBXFMGIV83lhMK7zbtgiCOtTr/CIWLnuvyDtLZ5iwLDYjuALvhyEjQz0y1jeqV7ku/+Jma\
Mlk4di7vDTYLRf0j2pvvshQ","koAquC7Mlrh7sJub2tsx4nlq+77EfePaWSwwVp4lELAVkmwON6jzXF25PAv3WTYWyt2zyv5dnVJpurnvDj0vA8tLIf813i2H","m9fc7enH3BY22RbXhxGPpy7DdsSbIthpQoo0rsjNYIcBf7CzS56x16+nASblU3FMAtgIFooJA1S\
V841idvbIhg/yENw8gT3Y","IS8DLwNMTKjT0SHRnFFvArfPPWy7TT/vFnCDOolII6AUYmNIUC4EnrGnpxs4SlNesywsIFDFALFtY0UhR7M1gu1j2iGGJAz4","1+Ft8m7jtlVEJPI8zTqtnNm3RX45z5hGdN6uay2XPw0CfmpHHIpjEIOiJAqCoih2Khxqhn0KKlhM1\
GrckC9wdlAHY+FkshCE","+CbLspZF7IkjQNneP673nuUyJCJB36j+DTZ/FSmL/Dv01bCG5/fKYzvH9dxIGUmVKxa30PpencN+r6zsH9W9LYu4tlpuEGm+","gJk9zn+UcjzleWpkfmj3DesFdoYdccxFjsXbYcSeoR65+1u7NFdM6LcsNufyfEwVamWWx8KGliL31mu\
QJuBmII5J4oh1xvCZ","pSu4572jgPB8EnKH38W+gQEySYF+Y/FnojhieDQT0Ld1q7zfDLATpNgkLm+3tvIryr4v6Snvd+kZqlyTJgQvn8s/nvc6L7ku","50cBCYKdKlGhgFutssfK0ykRtyQxBw+WeXTKl3A+13meZstFrJPB8SE86HlqL/zdzFuep+4pcxOa7x/VI\
97tmvaNato/pto3","qvHgbo37xvShhYTX3t5g5/Z2tZprfti+H/DQtjH9uIFPGMMR/1b5yfwPe4Z1ccahPU5xhjq5s2+Mh/NFNlTLBMxRRVsbbmmG","b6I8mcnxz1HEC6L8g98pTza9cLOn+ZUtfDYFJ3iPZ0ZG5Fhz/1MxNKrdjsN2MeQ1hVR5GPjz9ecw89LrbLc\
trsvkWOXYMFti","XRhgMll+lMlydpKAbUOlzLPHM/zh4pBNbYvZm8SQJFCt8MDOLtnYP6yftDLsM4bzATTlrTTmJr9LHvE8NdI+qdbUJkn6x/XK","bJaHgjqkSowibYuwSse5ywg7ckWOGAPlWQ4nCf9k1xj0fSn3DOvqXIYbFFaK8Hwx5XtbtkjN89RO8lxlWVzrO\
FwZ1PnJ0UVc","teQ4B/IF1larxACuix2FlIyyzu/miN0+l3U15RogTVJSI9gqpJVZEoVrqkp3UmKj5ZAXeGyoR9454dmtcgjoW0iavi8xsB/Y","792pSw4+zbG1n+TTbrZhjMwpjSAgzudprdX4I5C95n+SaimIgOSrJLHyQtbwtN/ZMAZgYICPFF+Tk2pRZc3vXsy\
ZdhO6ulBj","ndRmJ9Et3C/CdUYQhVgULRZxZkvcT46zWvK8Wg/RgV36UJJy18FneUREkt5BXZ7Jc50IKxPlRWbY6/sSbhnXQh6+duANNheK","XFye5cWy4ZJCyKF8ntXVKhFAxsUJ6lTV8ATM8VAT1NtGddB16LZsbFVIYn6ksBFDqjEPWDaXFVugXoOwwjmJkLMdn\
spkWJmm","DYVQKfP00Ve4fOnH+eqSFUxUZqFepxZHTAx2y7f6x/QS22GfZViNQJrwThhwy2CPPNDertYHBNrWIf09x+ZCy+Kwd6s8cQpf","fEc/Q8wNSUJ6ziJueWuG+/IFrq6UCeYSctrahlsu8Q3H8GBqsScMeT6N2Te8TQ42D35zt7YtPZPLxeCW6vz7d/rkyCl\
hP5+g","5sDYILNJtSbbSUVEJyfV2rRJkubcrl2aO57wqmWxNI4REUSVJJuFIODRnV3yhQ9buxnVC3HWXPtDU8f4uBY65yh9/nuA/lH9","bGpwLljFj3/2OtOOw5owQgWsZuqoVZhIIvxMkZE45EWTMun3yFvz08PEhDqHD2OdlLeNuVOJcUTX2Q4DScqFluGdIGTP8\
FbZ","53lqNM81YnGTCJe5WahU+W2TsqGljYlKBTQFx2lETK3KOsflkqXLuWfmOEQR78Uhu3d0MdTRgb1sDT1i2KjgIDxSixkY75ZZ","VRVpGIN6I6xUi2dzeZbPyQ8cByqzfMWyeDKT42gmA6UZklT5YRRxw0ivHNs2rH22y82qtFrCG1GMN9gtD/bcpme6Nt9UYVN\
r","K2tLx3llZ7f8Tv+Yfq+llRtr1Ub05/IwW+IJq8JVQHxCwvaP6mC+yLY5gDooietihyG/qNh8opCywzJkSLjH75IX5l+n52mr","XeDsxyu88WNf4lME2t9pkRpXBBEvWDZqGV5RJSZFVBCUJJfDqdbZMNQlj52QsCqsTZKGhJVGjSVxA94rMiHZwa3SeSpASURO",
"SNYSUFooYX91Bo7/11IG7gPwxvQK20aDABHBksa+KUJihDXAYyckLMLztk07EMztmzgublDnUKbOTN+oXi2GyJT5t0YkNkDY","0UG0bVxXFfIsKc1wqKNDjs3zUNA9om2FLFeGdaZJORBGJMbCpGkjXyKQplgoLza0vaqIQM9tnOE6PJUv8vth0CC5JCENIv4Y","e\
K2lwKEwhDjiOZTvSoW7+RwmfZZv2w5fVaUowtthyI6hHrnLu13P0oRODF9qaWN16X1e29ktq/vHdaBQwIsachg3A+USe3d0","cf3AAE3F2DjtlnFdUoAtCBdbwi/nJOzTw3fq4mqZvzfCF1vayMUxzIQsswKub1vESGkGVFHbRtwMlMt82rZYt2wF9x5/H6KI","w1H\
I3+7sYkxEdPuobhaLzZriqvCgKXPnCXX6USXufID2jep5xnAtSlUq7EryTDsOq6II5GQpbdeq7LUMXcZhexrzUhBy/0iv","HGtWpx9dSs8jx6kpzPQ0un49MjUFU1OSgIrnIfNrfM/TbFLgVdtiWZyAgFElyeagXuehwS65eqGEbazVYOapuW5De/uvbTZ8","9PA8N\
XMywfi+hP2j+oNiK1+eLRGJYFShpRWrNMtfDnWxZ/du3OXLidvn0s//W8OqSaa9u1hhp+x3XS5K58RTGLDPVPkaEJ9O","w0pOv6PXwFznqLbkDJvEsCpN+c+dnfLD/0tL778BRdXNEFW7gpoAAAAASUVORK5CYII="].join("");var Rc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHzklEQVR42u2Xa4xdVRXHf2vtc869d95DaqnSgKBWmaLhkRIV","SYkEYhXlkcyEgEpEM6TlQweQgLRye7EIQUhFIEgVIgGi9oagJIqN4RU+EAXKsxBU3i1\
paemUmc7ce885ey8/nMvY6dwC4hc/","sL6c5Oxz1v6vx17//4aP7CP730zee9mEYXTO6zoBxN7Xe9WUxfvssRmjJuG/hzps7kOvm8l7rm8wB9YxGVHHrIBQF8/y1wbJ","9ERc9zHESTdZazfWeIxp9wB3yhRVU2rYrGxVTREJgOcK+wyOk4lZRKBFxmZy7mdEtswAl\
9mZlrlgxADhvB2jaHQh4hahEYiD","kAM55NmzmL+O9QfePgOiJmGvZ5kylyMsRxiYtUvgTQI38iTXUZd05p+5gNopXLG5G/v4L3GVs/ENyLMWFoAgoIaK4soxmkBo","/JrJLWPceeQUVYuoSU7VFlLhd0QcR7NdAwcEIKMIthtospEJvsNVsmPvTMmc5p03/lvi7mG\
ab2dgEFVitAxtX+TT4NMUVaF8","QEw6cR8Tu87krkUTVG0eFf6C4xhagJID9xF4GjgEx0k4FtCkRTclGuFhIj2VS5go0iNWgBiuK3XxHLB9FVHXMM2dGYYQ9cXk","2XPkUz8kZGeRTl1JsK0kvQlmQnNnRqlvGX0DN1Pd2UeZX+E4hhRDeZ3AKVzGqayWH7NavkvOs\
XjqVCgxRYsuXYrnWkSMepEQ","YXiDoz7iWb57CYRHyFsxhEDSH5G37iZ763vcdvjkTGXPfe0TlHpuIa6cQvqOBxVEle7yJgZ6jsKAiJ3ASfxInmaDOTYjLMYY","EU/VIkrcQcSZNENKWWNSTme1/JEN5mSmqUa3baTUezKN8ZSkNyHkD/H2i1+n/uUGo4/HjL8cGBo\
WapJzwesVGuXfU+r+Jq13","PCJKVBZ6uzy9SWCK01grf2bUYtZLNmtU1MVTtQGS8DeUTyOqGI/T5HjW0Cp66AdbjyfpepCsYagTJJ4kS5dy64JnZpzs6/Sc","VwboHryfyB1NticAOZWBhJ7kp1zhVs00+dxhWby/wr5NhTtokpMQkXM6q+QPRQ+VKucQVxwinqTP4\
dM7uHXBMyy1aBYYgLp4","hs1x+6G78ZPn4rMJ1AmIkuewfccgIDxP50m+Bo+ZMP7G3WQ8ieIAQ/k+gHLR5Hzi6KtYCyIXE6YzYrkNTDiB9x7xn1rYw2CX","w3vAlGxPoNy1nBVvLZsBPoes2g287uAGxr0kCC0gcCxX2WEKYQlRshAyT6VPiUuPsuPhZwE6c44JQxh\
V6yHnF/SXuiklBiiY","tcFdy+hL/QytsY4UUW/7SXmAjKLHlHlkfFGJyl8hTmJcnBOXQPyD1Ec8VTpz0QaKQxBzCQlHk+IZ7EtBW6BKPp2T9ByOdo9R","q4XO5Cy+zQib8GzFIQhKwrGKRkMFQlHEQxQ9BdCxB6qmjIjnGjsSx0U0yKng6InWgatRHhAwSPcEXDzG6\
NbPFZubdgyuJntQ","/jUzyQmfV8wvwjy4OMan06i9AsDQvoBMWIxwi8XkrEOpoChNthFxPTu33UC65yWiSkTIPFF5gMitLWZdB5lTbYM0/okCHiPX","QxVlAWqQlMHF42TdWwv0+wCq4hgRz05GKXECLTJKKIGfMybbqR+xhzy7DBeDOKE1kRNVzuD8bad1bPB3dZK\
wDQWMQGCe4lw/","6gIxEGuDjMmO0RTEeRhClZScmIgWL5BxA1VThs2xa8Hd5PmfiHsjxAKYEHWvZflrgwxh2F4NvnkG0G4KwWMIPYqoIFrQrKhx","wLuZaeuUwolSNSVmHQkfIwuGQ1Cq1GSaxRQnry6erHE5lk8RxY7QyohLQ0S9l1KTwJoOB8Xw7ScIpigTKNJG2\
QX0FUe1Hc16","islaYpQS32KajLLG5GykyT1FoxOoSWDYHOsP2kTIb6LUX6jC1mQgKa9kbNfx1CQv1CKwGKNqimegPe2UwDtKxIvECB5PzAIi","jgAxrifhFos5TzJq9iUcPyPFozgC0ygX/4ca2tmsU4i0MHU1vvU8pZ4IMY9QIq7cyMpXBtoEmzDOu8JsCR5QFMe\
rivAEMaB4","IhzKBYxazEppcZ5krLWjibkL6CHgqaAEruZSeZYN5mYPzzawmw8ZJ/gLQQLqlLzhiZIvkBz4G1Zs76EmaTvQ41BOIsUTAcpj","Qs2WkXAvebtoCUrOQwQ2IizEhbMRHSAlo4uYJg9Q4RQmaLEG21cTFwTcljRju9bRNThGYzxHVSj1OcifIOT34OJ+k\
ugcHPMJ","5EQogTOEUYv5JPdQ4htMkwKOBEfcHlYtwJNSIsF4mQZLqcmWTgJ9zvVp8M0SfQP3Uu46kcZEilNHqdsRS3GIMiCElF5NSHmE","Msu0rVfGyHiZLhIER0bKFE0atPAYXSQYb2CMUJMtDJvbP5h26YbWGOsPmsbCWWTpI/T0JbjIkTUyGtMNGs0meeopa0I\
athNz","PhfLlBRjXQJVO5gK1yDha6j2EwEeCGES9K9McRE1eXWOPnq/i2JNAiue62Hwsz9BOQuJ5hO3132eIvJ3gltJTTYxbE5m/Qhw","pR1B4Cgc/aRMEfEkq+WpOd99UNu7tKsahxJsCZLML0RH+gL/qDzaVpH7+K6azvBLp0j3t/ZBQW3Y303WZG/f+yM9nXW1+\
1B3","8f0ExkMKJzCjKD5o+T+y/1f7Nw+CfER3e5ZUAAAAAElFTkSuQmCC"].join("");var Mc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACWklEQVR42u2Yy08TURTGvzt3hmljQRa2pkIyXTgJKzQSu6AJ","CQs0wVZ84AO3+h9oNHVBdIHuWBlZKJpoWLGAhpr42EB0QaIsaBc1QiA0aJpISZTWEmb\
mjgsJk4HSB3Y6RHt2d+aem1++87hn","hnzR23TsI+Owz6wGVAP654D4ch3m5igSnzm4D+nw+1VQaiPQ4KADz56L0Dc7l+RjGHqUheRjBf0SCYpk0ghGe0BFvSt/+yOl","NsZYjKLvmmvH8+ZmhkhkDQ5xd98HD50YGanbWo+PZSDL2t5yiDGC6WkesThFf38OHR2q6\
f3yMofRUbE6Sb20RHG2x4XrNw4g","maS4cnkDQ4+z6Lu6YdoXiQjVAQrfdWJxceeWm7fW4fEwU47Mz3PWAqVXOczO5i8hp0NH70WzShMTddYCraZJQcdg0JxL0VcC","GCPWAelFak+SNLS2GpWSSnH4+Ina26lDQXPYohUI218BdXcrEARDyrfveOTWiX1AjY06AgE\
jlzIZgqlJwd7LNRRUtlUbby9Q","Z6eChnojbO8/CFhJk8oDkRLPFEWg65ShkqYBb14XC5tu7TwUCm1rktHC1eY5bDFQ2wkG7xHjKonHKWZm8udSoF3FwQaLgThO","R+iMWaV79x348dMc9+PHVAwM/KrsxLibnetRMDzsgLYp1MICRe8lF053KZCPahgfW4Mss+rN1\
JKP4fwFs0rfvnJ48VKE/6Ra","EkxBhZqaGJ4+yW6tvd7iB4bDOax8J5ic+lNlPA/cuZ0rOuLuaYQt90MglSJoadHgdpd3PKn9bKgB1YD+N6DfCFTBlSkXm/EA","AAAASUVORK5CYII="].join("");var Pc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHoElEQVR42q2Yf4xdRRXHP+fMve++3S7ttt0WCnS3hXZtENBq","TVpTBQwINRjRBoxaE6IYCBEjMcYETEr1D7URkYYEEv7BQIIiGkmBGCMY5EdKaUuppYV\
2u+2Wti6w3W4L7Hvv3jtz/OO+1+5u","33bXLZNMsnmz98x3vud7zpwzwgRj7Vp03ToCwPbt506be2HSlSduqQ+2IjL5tJktQqRDBBEYCnBAjB3Bu1dx6WvBZN/CmX1D","DVv33IOJYOPtJ+MtmCGND3fuvKRtxgWVaxG7DpFlgi1UJy0gLgR0hB0DTMW8N2oEDqO87\
j3PfZiGpy89t69/rO1JAWp8YIbs","P7bgi5HTH6radUmibRjk3gih2N7GmJW6RVVwTlAHleGQB3gF44HeY2HjVQv7quOBkvFcdHDokllC7TYk3NbSqvPT1AieYFZ8","IzI+u/VDWX0DU4cmiTBcseMQHg0hvq+rfW9vM1DSjJlDwxfPzzL7VSx8K4pE89xCfU2Ywqi\
DM+dQVahl9gKR/qRr2r6taw1d","J4VGRwFqgOkdXNDlnN6bxLI6eMN7THRqQJoBE4GkLFKp2iYL3NHV3rtlJCgZCebwie4O7/MHkrJ8M8vOmpVRmhr5u0BIyqLV","qr0kVG+5cMaRtxsY9OQ/PoHzIb3dRdyY52ZnAwbAuWKOI3pNUwtJwkqfJ3fvGVg0vUGMrl2Li\
mB913ReKSK3Ood6P7Fox2NF","FbIMtrwa6D9iJMnpoBAIAclyzMWsLpfspoa4BeD1Y13tHeIebZkm11eGLYigU3VTFMHwh/DLu2q4CO68u8TsDiHPmrovlFtE","qxX/n2Dhhq72g70K0C5ulXN8KUvNzpQsJzPUwdCQ0XcgsPGvOff/OuO9d40oasIUaK1qFkXuUiH\
6jhmiu9+ffY7DVsWJtNZP","cdYRtX+f0X/EsAD/fi7nnf0FIJroyQyLY0SFqw8MdXVpEsoXibLUwllyY8UGWQrbXsv54IShCu0zYdYcKTJ7c/uS5wZiS2KV","y1VbSstE6PTBzi7HAHEMB/uMl//l8XkBYH6X49zzBO/HuUwFKdZkjg/uc1EkslzEWoKfuruswU4GT\
z+Z0bMn4CJwCMuWK21t","kKani7oxQoC4hCDhMsXC5YLoWWZgSgm8+LznqSdzzIpNzjtfWLbcTSgFEbAAFqRbDVkUPGpT9FgIUC7D27uMPzycMfC+Ecfg","Paz4guPixUqeT86OWbhACbQzxSRoBuUW6N1n3P+blB1bPUkZKhXoXKB89RsRrdOgLodJXDVyTpNgnMS\
HBi4Gp/DG1sADv03Z","9JInScDn0NYmrPl+zKeWKVk6MZhTrhOLDI4KzDlDsTbK185BqQSDA/CPZz1/fixlz+5QgPGFFlZ/O+IrNziytM6OTgyqWLeh","yKBHhdkGrpmO4hhcVPg4z+D4ELyx1bPxLzmvvOipDBtJmToTwo1rIm77cYn2mXIy9PPM8Gdym4E6IfhwK\
EJkm4ktw8Q1Q/1u","v3H4oDEwYPTuDezc7nlzR+DogFEqFYA/+hDmzBXW3FJi1dccgwPwXn9ApLDRMVdoaS3c2QyUNSJNdG9k3jYFWBPHUsoys0Yu","Mivc03/E2LA+ZfebnuDrTGhxiWZZ4b7lKx0331pi4SLh4Q0Zm1/2xKVTwr/2esf3bo9pbZXT8tGpCsGCGdu\
j2IetFmmvcyzN","stHseA+XL1W++4OYDeuNnrfCSRfOmqUsXqJ8/grHyisdRweMdT+r8cI/84KZei3hPbzT56lW4eZbY9pnydioMxchllm/mW6J","fIfvkxO6GfjM2IgzKwxevcoRRSWeeiJjervwiUsc3UuUrouE2R3Cjm3G3/6U4zO44ppoFAMC5Dns22Ns2xy46\
sturNssikSy","Grta4miHABw43nl9JNFjUcT0NAVtUkM7VwhbpGBI6skszwvXCRDFo8rUUfoIoZhRNLrG1iICQ5bZT7tm7r9PAXR6eC5gT6lD","dJwGztezbTBIa1CrFUCg0FEp4aSIVeuhrvW/pQASl04rHK1UEvE5m1ti/0cANUM65VDFgm6oVa0nTtAQmoCqn5J\
wauMG9Q3X","NlhoNhs5ahQ7EVKt2nFM753bdvC/Zog2OtQFM/dtFeP3aS3U4hhpNHqnJS8ZP7FNNMe2QyKIiX/E2qvPNhpQHXG5iasMP+KD","PGRmVr+BjY951MFYXBJJa+GZFhfWd8qhSv1QRRvUqPjnzXv3I5XsF3kmDyH1GsUIHycYdUhcQqsVe0ZV75wz7Z0jI\
1tqHUG5","mSGd7YcG+aD889yH3wVvw3EiaoY1c+H/A6RRO2OEtGaPl8rRHfNn9O4d299HY3RQbxB3De407pr+wcK3Qs1+FMdcJiJkmZmB","McGDQ/1ONCi0Eseoc1Ct0SfBHrYT2YPzOvcP1nvCMOnnGIC+oxd/UuJwixNuimM9XxV80fMXUTcCgFBUVqJF3oqcYAZ\
ZascC","bDTVBy9s7dksQpj0c8xIUCNZO1zpXOFT93WBz6qyWGAOIok6UJWTidIHI3jLVeQoWG/mZbsLbKwc7X6+u/vvtSk9WI3HFsDh","wXmdpm3dHlsMfkGkzEWkDRGxEIZDbgOC9kXO9eT4PT3Te/dfJeRjnwfHG/8D3+UOFxJxVWMAAAAASUVORK5CYII="].join(
"");var Tc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACMUlEQVR42uWXz2sTQRTHv2927bYFoQiCf4BHEUGkB8VfIDZo","q6XgrYpWPKhIrIgXwYCCSKDosUIokosELz1YPShCQQyCZxElWMFLUUSx3TTZma8HIXT\
bdbMVZ0jxHd8MzIf3fbzvG4HDmH7B","rYZ4vyKtfcGWwQPyBQB8l0A6wvGE9Ozgod8wzoGosR1ELZZUeIhODrHSK9PcWPfQn+HxbyeOypvlOSuShcSwRHzQ7p4h7wGw","D0RtDjND8cWomZU5O01t8BHk/VRogvVFmUWnR6yu5TL3Q5kBJy8bNTU6Ku9SJSOZh5ZjL\
mYkiWLSQQuoUmFXuMCDjpSpnjot","X1OBGg10Gy1jLmgU8AHrJRKHRWmSe8SYu3YMTebOnFcjfzpOnENsmmED7LRksdW0Uz95pCMHWsIBn6wZKPLUbls9Mj+P73/t","9pMF9uoAgQ2weoD6+LiEa/Iy3cNHAHM2gIImzwIoZQaaKrB70Zh9tpZHpb2nmXsIAH762CY\
Gb63QUGoXrsvn9TsYCwWqPqNH","nNiIMnOXCl2vUyXr081dpKo4+Rpp7wqAdCCtJSd0I5Hy1OP2Td2UTxTecYAT5m+vXtI6u6mL+egIBUPtTVtq1ya8f17FVZIZ","g4sABjL8YYo2KhQDmrjMnqWG3puxtjPWgX4swQvITEv+Ju2/xP8Qsmxxkltj0SuBbI7NJPDcj\
dKG566AWpLdPNncAS39jK+K","Ya/2qy4r1AKikaGEtfXZ1bIsuAT6BWjLzQUZUjTlAAAAAElFTkSuQmCC"].join("");var Ay={nous:{name:"Nous Research",light:Tf,dark:Of,source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{name:"Fireworks \
AI",light:ic,dark:ic,source:"https://fireworks.ai/icon.svg"},openrouter:{name:"OpenRouter",light:If,dark:Df,source:"https://openrouter.ai/brand"},novita:{name:"Novita AI",light:ac,dark:ac,plate:"dark",
source:"https://novita.ai/logo/logo_small.svg"},lmstudio:{name:"LM Studio",light:lc,dark:lc,source:"https://lmstudio.ai/brand"},anthropic:{name:"Anthropic",light:Uf,dark:qf,source:"https://www.anthrop\
ic.com/press-kit"},claude:{name:"Claude",light:cc,dark:cc,source:"https://www.anthropic.com/press-kit"},openai:{name:"OpenAI",light:Gf,dark:Wf,source:"https://openai.com/brand/"},xai:{name:"xAI (Grok)",
light:zf,dark:Ff,source:"https://x.ai/legal/brand-guidelines"},qwen:{name:"Qwen",light:dc,dark:dc,plate:"dark",source:"https://github.com/QwenLM/qwen-code"},alibabacloud:{name:"Alibaba Cloud",light:uc,
dark:uc,source:"https://www.alibabacloud.com/"},xiaomimimo:{name:"Xiaomi MiMo",light:pc,dark:pc,source:"https://platform.xiaomimimo.com/"},tencentcloud:{name:"Tencent Cloud",light:fc,dark:fc,source:"h\
ttps://cloud.tencent.com/"},nvidia:{name:"NVIDIA",light:mc,dark:mc,source:"https://www.nvidia.com/"},huggingface:{name:"Hugging Face",light:hc,dark:hc,source:"https://huggingface.co/brand"},gemini:{name:"\
Google AI Studio",light:gc,dark:gc,source:"https://aistudio.google.com/"},vertexai:{name:"Google Cloud Vertex AI",light:bc,dark:bc,source:"https://cloud.google.com/icons"},deepseek:{name:"DeepSeek",light:xc,
dark:xc,source:"https://github.com/deepseek-ai/awesome-deepseek-integration/tree/main/docs/_logo%20svg"},zai:{name:"Z.AI",light:Ac,dark:Ac,source:"https://z.ai/"},kimi:{name:"Kimi (Moonshot AI)",light:jf,
dark:Lf,source:"https://moonshotai.github.io/Branding-Guide/scenarios/04-k-only/"},stepfun:{name:"StepFun",light:yc,dark:yc,plate:"light",source:"https://www.stepfun.com/"},minimax:{name:"MiniMax",light:wc,
dark:wc,source:"https://agent.minimax.io/"},ollama:{name:"Ollama",light:vc,dark:vc,source:"https://ollama.com/"},arcee:{name:"Arcee AI",light:kc,dark:kc,source:"https://www.arcee.ai/"},gmi:{name:"GMI \
Cloud",light:Kc,dark:Kc,source:"https://www.gmicloud.ai/"},kilocode:{name:"Kilo Code",light:Ec,dark:Ec,source:"https://kilo.ai/"},opencode:{name:"OpenCode",light:Yf,dark:Hf,source:"https://opencode.ai\
/brand"},bedrock:{name:"Amazon Bedrock",light:Sc,dark:Sc,source:"https://aws.amazon.com/architecture/icons/"},azurefoundry:{name:"Microsoft Foundry",light:Nc,dark:Nc,source:"https://learn.microsoft.co\
m/en-us/azure/architecture/icons/"},vercel:{name:"Vercel",light:Vf,dark:Qf,source:"https://vercel.com/geist/brands"},actual:{name:"Actual",light:Xf,dark:Zf,source:"https://actual.inc/favicon.svg"},commandcode:{
name:"Command Code",light:Bc,dark:Bc,source:"https://commandcode.ai/brand"},deepinfra:{name:"DeepInfra",light:Cc,dark:Cc,source:"https://deepinfra.com/media-center"},meta:{name:"Meta",light:Rc,dark:Rc,
source:"https://dev.meta.ai/"},nebius:{name:"Nebius",light:Mc,dark:Mc,source:"https://nebius.com/"},ramp:{name:"Ramp",light:Pc,dark:Pc,source:"https://router.com/"},upstage:{name:"Upstage",light:Tc,dark:Tc,
source:"https://www.upstage.ai/resources/brand-resource-center"}},yy={nous:["nous"],fireworks:["fireworks","fireworks-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:[
"lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],
tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-co\
ding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:[
"bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alibaba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alib\
aba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","co\
mmandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfa\
ctory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["solar","upstage"]},wy=new Map(Object.entries(yy).flatMap(([e,t])=>t.map(n=>[n,e]))),wo=o(e=>Ay[wy.get(
String(e??"").toLowerCase())]??null,"providerLogo");function qt({slug:e,letters:t,className:n}){let r=wo(e),i=hu().renderedMode==="dark";return r?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${r.plate===(i?"dark":"light")?" plate":""}`,"data-bra\
nd":r.name,children:a("img",{alt:"",draggable:!1,src:i?r.dark:r.light})}):a("span",{"aria-hidden":!0,className:n,children:t})}o(qt,"ProviderMark");function hs(e,t=!0){let n=oe(P.state.gateway);return xe({queryKey:[j,"models",e??"profile"],queryFn:o(()=>Ue("model.options",e?{session_id:e}:{},3e4),"queryFn"),enabled:t&&n==="open",staleTime:5*6e4,refetchOnWindowFocus:!1,
retry:1})}o(hs,"useModelOptions");var vy=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function ky(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let i=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(i.length===1)return i[0].slug??null;let s=r.split("/").pop().toLowerCase();return vy.find(([l])=>l.test(s))?.[1]??null}o(ky,"helperProvider");var Ky=o(()=>null,"NO\
NE"),gs=An(Ky);function _i(e){let n=hs(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,i=e?.info?.provider??null;return pe(()=>{let s={model:r,provider:i};return l=>ky(l,s,Array.isArray(n)?n:
[])},[r,i,n])}o(_i,"useHelperProviders");var Jf=o(e=>Fe(gs)(e),"useHelperProvider");function Ur({status:e,model:t=null}){let n=Jf(t);return g("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[wo(n)?a(qt,{className:"cs-b-hp-logo",slug:n}):a(G,{name:"hubot",size:13}),a("i",{className:"\
cs-b-hp-dot","data-status":e})]})}o(Ur,"HelperAvatar");var _f="buildHelperWidth",$i=320,nm=420,$f=16,em=o(e=>Number.isInteger(e)&&e>=$i?e:null,"saved"),tm=o((e,t)=>Math.round(Math.max($i,Math.min(e,t-nm))),"fitWidth");function rm(e){let[t,n]=M(()=>{try{return em(
e?.storage?.get?.(_f,null))}catch{return null}}),r=be((i,s=!0)=>{let l=em(i);if(n(l),!!s)try{e?.storage?.set?.(_f,l)}catch{}},[]);return[t,r]}o(rm,"useHelperWidth");var om=o(e=>e?{"--cs-hp-w":`${e}px`}:
void 0,"widthStyle");function Ey(e){let[t,n]=M({now:null,max:null});return ke(()=>{let r=e.current,i=r?.parentElement,s=r?.closest(".cs-b");if(!i||!s)return;let l=o(()=>{let d=Math.round(i.getBoundingClientRect().
width),u=Math.max($i,s.clientWidth-nm);n(p=>p.now===d&&p.max===u?p:{now:d,max:u})},"read");if(l(),typeof ResizeObserver!="function")return;let c=new ResizeObserver(l);return c.observe(i),c.observe(s),
()=>c.disconnect()},[]),t}o(Ey,"useBounds");function sm({width:e,onWidth:t}){let n=F(null),r=F(null),[i,s]=M(!1),l=Ey(n),c=o(()=>{let u=r.current;u?.last&&u.last!==u.width?t(u.last,!0):u?.last&&t(u.saved,
!1),r.current=null,s(!1)},"end"),d=o(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"measure");return a("div",{"aria-lab\
el":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":$i,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":i?"true":void 0,ref:n,role:"separator",
tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(u=>{let p=u.key==="ArrowLeft"?$f:u.key==="ArrowRight"?-$f:0;if(p&&!r.current){u.preventDefault();let{room:f,width:m}=d(u.currentTarget),
h=tm(m+p,f);h!==m&&t(h)}},"onKeyDown"),onPointerDown:o(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,...d(u.currentTarget),saved:e,last:null},
s(!0))},"onPointerDown"),onPointerMove:o(u=>{let p=r.current;p&&(p.last=tm(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),onPointerUp:c,onPointerCancel:c})}o(sm,
"PanelEdge");var ea={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function im({name:e,text:t},n){let r=wt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(it(t))?`${r} · ${t}`:r}o(im,"toolLine");function am(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?im(t,!t.done):t?.text??""}o(am,"helperLine");function lm(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>im(n,t&&r===e.tail.length-1))}o(lm,"helperTail");function Pn(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(Pn,"helperElapsed");function cm(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>Pn(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let i=Math.min(...n),s=e.map(l=>l.startedAt&&Pn(l,t)!=null?l.startedAt+Pn(l,t):null).filter(Boolean);return s.length?Math.max(...s)-i:null}
o(cm,"groupElapsed");var ir=o(e=>e==null?"":xo(e),"elapsedWords");var Sy=2500,Ny=10,By=[],dm=[];function Cy(e,t,n,r){let[i,s]=M([]);return U(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=o(async()=>{let f=!0;try{for(let m=0;m<Ny;m++){let h=await Xp(e,n,d);if(l)return;
if(h&&typeof h.available!="boolean"){f=!1;break}if(!h?.available||(u=h.reset?[...h.rows??[]]:[...u,...h.rows??[]],d=h.next_cursor??d,s(u),!h.rows?.length))break}}catch(m){f=!le(m).notLoaded}!l&&r&&f&&
(c=setTimeout(p,Sy))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),i}o(Cy,"useHelperTranscript");function Ry(e,t){let n=[],r=[],i=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-step\
s",children:r.map(s=>a(Yi,{assets:By,tool:s},s.id))},`s${n.length}`)),r=[])},"endRun");for(let s of e)s.kind==="assistant"?(i(),n.push(a(sr,{featuredPaths:dm,item:s,onOpenAsset:null,root:t},`a${n.length}`))):
s.kind==="tools"&&r.push(...s.tools.filter(l=>!Li.has(_e(l.name))));return i(),n}o(Ry,"transcriptBlocks");function um({chat:e,stored:t,picked:n,width:r,onWidth:i}){let s=Fe(Kt),l=e?.items,c=e?.helpers,
d=pe(()=>yo(l??[]),[l]),u=pe(()=>Ji(Zi(d,c),n),[d,c,n]),p=u?.status==="working",f=an(p),m=_i(e),h=Cy(t,e?.runtime??null,u?.id??null,p),b=pe(()=>Ii(h,p).filter(E=>E.kind!=="user"),[h,p]),A=F(null),x=F(
!0);if(ke(()=>{x.current&&A.current&&(A.current.scrollTop=A.current.scrollHeight)},[b]),U(()=>{u||Mi()},[u]),!u)return null;let K=ea[u.status],w=ir(Pn(u,f));return a(gs.Provider,{value:m,children:g("a\
side",{"aria-label":u.title,className:"cs-b-hp-panel",children:[a(sm,{onWidth:i,width:r}),g("div",{className:"cs-b-hp-panel-head",children:[a(Ur,{model:u.model,status:u.status}),g("span",{className:"c\
s-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${nt(u.model).name}`:"Helper"})]}),K?a("span",{className:"c\
s-b-hp-word","data-status":u.status,children:K}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Mi,type:"button",children:a(G,{name:"close",size:14})})]}),g("div",{className:"cs-b\
-hp-panel-body",onScroll:o(E=>{let v=E.currentTarget;x.current=v.scrollHeight-v.scrollTop-v.clientHeight<48},"onScroll"),ref:A,children:[u.goal?g("div",{className:"cs-b-hp-task",children:[a("b",{children:"\
Task"}),u.goal]}):null,...Ry(b,s),!p&&u.summary&&!b.some(E=>E.kind==="assistant")?a(sr,{featuredPaths:dm,item:{text:u.summary},onOpenAsset:null,root:s},"summary"):null]}),g("div",{className:"cs-b-hp-p\
anel-foot",children:[p?a("i",{className:"cs-b-spin"}):a(Ur,{model:u.model,status:u.status}),a("span",{children:[K,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(q,{onClick:o(
()=>{Oi(t,[u.id])},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(q,{onClick:Mi,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(um,"HelperPanel");var Et="*starred",cn=o((e,t)=>`${e}:${t}`,"starKey");function bs(e,t,n,r){return pe(()=>{let i=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||nt(c).name.toLowerCase().includes(n)).map(c=>i(l,c))})).filter(l=>l.rows.length);if(t===Et)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(cn(l.slug,c))).map(c=>i(l,c)))}];let s=e.find(l=>l.slug===t);return s?[{name:null,rows:s.models.map(l=>i(s,l))}]:[]},[e,t,n,r])}o(bs,"useModelRows");function xs({providers:e,marks:t,
tab:n,onTab:r,onConnect:i}){let s=o((l,c,d,u={})=>g("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return g("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[s(Et,"Starred",a(G,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>s(l.slug,l.name,a(qt,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),i?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:i,title:"Connect another provider",type:"button",children:a(
G,{name:"add",size:14})}):null]})}o(xs,"ProviderRail");function My({row:e,mark:t,on:n,many:r,closed:i,starred:s,withProvider:l,onChoose:c,onStar:d}){let u=nt(e.model);return g("div",{className:`cs-b-m\
p-item${n?" on":""}${s?" starred":""}`,children:[g("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:i,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(G,{name:"check",size:11}):null}):null,a(qt,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?g("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(G,{name:"check",size:12})}):null]}),a("button",{"aria-label":s?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":s,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:s?"Unstar":"Star",type:"button",children:a(G,{name:s?"star-full":"star-empty",size:12})})]})}o(My,"ModelRow");function As({groups:e,
marks:t,head:n,search:r,query:i,setQuery:s,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:f,onStar:m,empty:h,withProvider:b}){let A=e[0]?.rows[0];return g("div",{className:"cs-b-mp-models",
children:[g("label",{className:"cs-b-mp-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>s(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&A&&!(u&&!c(A))&&(x.preventDefault(),f(A))},"onKeyDown"),placeholder:l,ref:r,value:i})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(K=>a(My,{closed:u&&!c(K),many:d,
mark:t.get(K.provider),on:c(K),onChoose:f,onStar:m,row:K,starred:p.has(cn(K.provider,K.model)),withProvider:b},cn(K.provider,K.model)))]):a("p",{className:"cs-faint",children:h})})]})}o(As,"ModelList");
var vo=o(e=>()=>{e(),P.navigate?.("/settings?tab=providers")},"connectProvider");var Py="Quicker replies. Uses more of your plan",Ty={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1};function pm(e,t,n,r,i){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===t:n===0)?0:-1,onKeyDown:o(
s=>{let l=Ty[s.key];if(!l||i)return;s.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),s.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"onKeyDown")}}o(pm,"radioProp\
s");function fm({caps:e,shown:t,disabled:n,narrow:r,onEffort:i}){let s=e?e.reasoning===!1:!1,l=Dr.filter(([d])=>d!=="none"||e?.can_disable_reasoning!==!1),c=Dr.find(([d])=>d===t.effort);return g("div",
{className:"cs-b-mp-effort",children:[g("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:nt(t.model).name}):
null]}),a("div",{"aria-label":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],f)=>g("button",{...pm(l.map(([m])=>m),t.effort,f,m=>m!==t.effort&&i(m),n||s),"aria-checked":t.
effort===d,disabled:n||s,onClick:o(()=>d!==t.effort&&i(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(G,{name:"check",size:12},"check"):null]},d))}),r?null:g("div",{className:"\
cs-b-mp-enote",children:s?[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(fm,"Ef\
fortColumn");function mm({speed:e,fast:t,held:n,narrow:r,disabled:i,onFast:s,onManage:l}){return g("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-\
speed",role:"radiogroup",children:[["normal",!1,"Standard","Standard speed"],["fast",!0,[a(G,{name:"zap",size:11},"zap"),"Fast"],Py]].map(([c,d,u,p],f)=>a("button",{...pm(["normal","fast"],t?"fast":"n\
ormal",f,m=>m==="fast"!==t&&s(m==="fast"),i),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:i,onClick:o(()=>d!==t&&s(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):
null,a("span",{className:"cs-grow"}),n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${se} finishes this turn`}):g("button",{className:"cs-b-mp-manage",onClick:l,
type:"button",children:[r?"Providers":"Manage providers",a(G,{name:"chevron-right",size:11},"go")]})]})}o(mm,"SpeedBar");var Oy=560,Iy=500,Dy=440;function Uy(e){let t=0,n=window.innerWidth||1200,r=null;for(let i=e.parentElement;i&&i!==document.body;i=i.parentElement){let s=i.getBoundingClientRect();if(s.width>0&&getComputedStyle(
i).overflowX!=="visible"){t=Math.max(t,s.left),n=Math.min(n,s.right),r=i;break}}return{start:t,end:n,clip:r}}o(Uy,"panelArea");function ta(e){let[t,n]=M(()=>{try{let i=e?.storage?.get?.("buildModelSta\
rs",[]);return new Set(Array.isArray(i)?i:[])}catch{return new Set}});return[t,o(i=>{let s=new Set(t);s.has(i)?s.delete(i):s.add(i),n(s);try{e?.storage?.set?.("buildModelStars",[...s])}catch{}},"toggl\
e")]}o(ta,"useModelStars");function hm({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:i=null,options:s,onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:f=!1,up:m=!0,draft:h=!1}){
let[b,A]=M(!1),[x,K]=M(null),[w,E]=M(""),[v,S]=ta(e),N=F(null),R=F(null),C=s?.data,B=pe(()=>Array.isArray(C?.providers)?C.providers.filter(V=>V?.authenticated&&Array.isArray(V.models)&&V.models.length):
[],[C]),T=h?null:C,O={model:n?.model??t?.model??T?.model??null,provider:n?.provider??t?.provider??T?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},k=pe(()=>Rn(B),[B]),y=B.find(
V=>V.slug===O.provider)??null,I=!!(C&&O.provider&&!y&&Array.isArray(C.providers)),D=y?.capabilities?.[O.model]??null,W=x===Et||B.find(V=>V.slug===x)?x:y?.slug??B[0]?.slug??null,L=B.find(V=>V.slug===W)??
null,Q=w.trim().toLowerCase(),te=!Q&&W===O.provider&&Pi(O.provider,D),H=bs(B,W,Q,v),re=O.model?nt(O.model).name:"Default model",[J,ie]=M(null),ce=!!(J&&J.width<Iy),ye=!!(J&&J.width<Dy);ke(()=>{if(!b||
!N.current?.getBoundingClientRect){ie(null);return}let V=o(()=>{if(!N.current)return null;let Me=N.current.getBoundingClientRect().left,{start:Ce,end:we,clip:St}=Uy(N.current),Re=Math.min(Oy,we-Ce-24),
Ve=Math.max(Ce+12-Me,Math.min(0,we-12-Me-Re));return ie(Nt=>Nt&&Nt.left===Ve&&Nt.width===Re?Nt:{left:Ve,width:Re}),St},"measure"),de=V(),Te=typeof ResizeObserver=="function"&&de?new ResizeObserver(()=>V()):
null;return Te?.observe(de),window.addEventListener("resize",V),()=>{Te?.disconnect(),window.removeEventListener("resize",V)}},[b]),U(()=>{if(!b)return;E(""),K(null);let V=o(()=>R.current?.focus?.(),"\
focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(V):V();let de=o(Me=>{N.current&&!N.current.contains(Me.target)&&A(!1)},"away"),Te=o(Me=>{Me.key==="Escape"&&(Me.preventDefault(),
A(!1))},"key");return document.addEventListener("mousedown",de),window.addEventListener("keydown",Te),()=>{document.removeEventListener("mousedown",de),window.removeEventListener("keydown",Te)}},[b]),
U(()=>{i&&A(!0)},[i?.message]);let ee=o(V=>{A(!1),!f&&(h||V.model!==O.model||V.provider!==O.provider)&&l({model:V.model,provider:V.provider,...O.fast&&!Pi(V.provider,V.caps)?{fast:!1}:{}},V)},"choose"),
Pe=o(()=>A(!1),"close"),z=L?L.total_models??L.models.length:0,ne=Q?null:W===Et?[a("b",{children:"Starred"},"b"),ce?null:a("span",{children:"· from every provider"},"n")]:L?[a("b",{title:L.name,children:L.
name},"b"),a("span",{children:ce?`· ${z}`:`· ${z} ${z===1?"model":"models"}`},"n")]:null,$=Q?"No model matches.":W===Et?"Star a model with its ☆ to keep it here.":!C&&!s?.isError?"Loading…":s?.isError?
"Could not list the models.":"No provider is connected.";return g("div",{className:"cs-b-mp",ref:N,children:[g("button",{"aria-expanded":b,"aria-haspopup":"dialog",className:`cs-b-mp-chip${b?" open":""}${I?
" warn":""}`,disabled:f,onClick:o(()=>A(!b),"onClick"),title:O.model?`${O.model} · ${y?.name??O.provider??""}`:"Model and effort",type:"button",children:[I?a(G,{name:"warning",size:12}):a(qt,{className:"\
cs-b-mp-mark",letters:k.get(y?.slug)??Af(O.provider),slug:O.provider}),a("span",{className:"cs-b-mp-name",children:I?`${O.provider} is signed out`:re}),I?null:a("span",{className:"cs-b-mp-dot",children:"\
·"}),I?null:a("span",{className:"cs-b-mp-effortname",children:ji(O.effort)}),!I&&O.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(G,{name:"za\
p",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${se} finishes this turn`,children:"next message"}):null,a(G,{name:"chevron-down",size:11})]}),b?g("div",{"aria-label":"Mo\
del and effort",className:`cs-b-mp-pop${m?" up":""}${ce?" narrow":""}${ye?" tiny":""}`,role:"dialog",style:J?{left:J.left,width:J.width}:void 0,children:[i?g("div",{className:"cs-b-mp-confirm",children:[
a("span",{className:"cs-grow",children:i.message}),a(q,{onClick:u,size:"sm",children:"Use it"}),a(q,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,g("div",{className:"cs-b-mp-body",children:[
a(xs,{marks:k,onConnect:vo(Pe),onTab:o(V=>{K(V),E("")},"onTab"),providers:B,tab:Q?null:W}),a(As,{empty:$,groups:H,head:ne,marks:k,onChoose:ee,onStar:o(V=>S(cn(V.provider,V.model)),"onStar"),placeholder:"\
Search models",query:w,search:R,setQuery:E,picked:o(V=>V.model===O.model&&V.provider===O.provider,"picked"),stars:v,withProvider:!Q&&W===Et}),a(fm,{caps:D,disabled:f,narrow:ce,onEffort:c,shown:O})]}),
a(mm,{disabled:f||!!i,fast:O.fast,held:r,narrow:ce,onFast:o(V=>d(V,{model:O.model,provider:O.provider}),"onFast"),onManage:vo(Pe),speed:te})]}):null]})}o(hm,"ModelPicker");function gm({ctx:e,stored:t,
chat:n,disabled:r}){let i=hs(n?.runtime??null);return a(hm,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(
()=>Vp(t),"onCancelConfirm"),onConfirm:o(()=>{Nn(t,{confirmed:!0})},"onConfirm"),onEffort:o(s=>{Ti(t,{effort:s})},"onEffort"),onFast:o(s=>{Ti(t,{fast:s})},"onFast"),onPick:o((s,l)=>{Ti(t,{...s,fastOk:Pi(
l.provider,l.caps)})},"onPick"),options:i,value:n?.info??null})}o(gm,"ChatModelPicker");function Oc({ctx:e,pick:t,onPick:n,options:r,up:i=!0,disabled:s=!1}){return a(hm,{ctx:e,draft:!0,disabled:s,up:i,
onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(Oc,"DraftModelPicker");function bm(e,t){let n=hs(null,t),
[r,i]=M(()=>{try{let c=e.storage.get("buildModel",null);return c&&typeof c=="object"?c:{}}catch{return{}}}),s=o(c=>{i(c);try{e.storage.set("buildModel",c)}catch{}},"update"),l=[r,n.data].find(c=>c?.model&&
c?.provider&&c.provider!=="auto");return[{...r,model:l?.model,provider:l?.provider},s,n]}o(bm,"useDraftPick");var Ic=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function ys(e){return`Build ${Ic(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(ys,"buildPrompt");var ko={node:"https://nodejs.org/",firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-qu\
ickstart-guide-By1iOlcMg",releases:"https://github.com/ThePickle31/hermretro/releases"};function ws({ctx:e,href:t,children:n,variant:r="link"}){return g(q,{onClick:o(()=>{e.os.openExternal(t)},"onClic\
k"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(G,{name:"link-external",size:12})]})}o(ws,"ExternalLink");function xm({command:e}){return g("div",{style:{...Kl.row,gap:4},children:[a("code",
{className:"font-mono",style:Kl.code,children:e}),a(ei,{appearance:"icon",label:"Copy command",text:e})]})}o(xm,"CommandLine");function $e({children:e}){return a("p",{className:"cs-lede",children:e})}o($e,"Lede");function ar({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(ar,
"Small");function Am({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Am,"Facts");function ym({ctx:e}){return g("footer",{className:"cs-foot",children:[g("div",{className:"cs-row",style:{gap:16},children:[a(ws,{ctx:e,href:ko.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(ym,"Footer");function Ko({number:e,label:t,title:n,lede:r,children:i}){return g("div",{className:"cs-page-head",children:[g("div",{className:"cs-col",children:[
t?g("p",{className:"cs-eyebrow",children:[a("span",{className:"cs-accent",children:e}),t]}):null,a("h2",{className:"cs-word cs-title",children:n}),r?a($e,{children:r}):null]}),i?a("div",{className:"cs\
-row",children:i}):null]})}o(Ko,"PageHead");function Eo({run:e,disabled:t,icon:n,title:r,variant:i="outline",children:s}){let[l,c]=M(!1);return a(st,{label:r??s,children:a("span",{style:{display:"inli\
ne-flex"},children:g(q,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:i,"aria-label":n&&typeof s=="string"?s:void 0,children:[n?a(G,{name:l?"loadin\
g":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:s}):s]})})})}o(Eo,"AsyncButton");var wm="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function ze({children:e,quiet:t=!1}){return g("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[g("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:wm,pathLength:100}),a("path",{className:"run",d:wm,pathLength:100})]}),a("span",{children:e})]})}
o(ze,"Working");function Dc(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Dc,"playableSha");function qy(e){return e?.web?.buildId??Dc(e)}o(qy,"playableIdentity");function So(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=qy(e),i=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!i?r:null}o(So,"playableUpdate");function vm(e,t){return t?.isError?le(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Capabilities › Plugins, switch it off and on) and press Refresh.":Je(t.error,"run the player"):e?.
id===lt&&t?.data?.error?String(t.data.error):null}o(vm,"playerFailure");function No({game:e,gameError:t,player:n,onRefresh:r,refreshing:i}){let s=t||vm(e,n);return s?g("div",{className:"cs-rp-note",role:"\
alert",children:[g("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:s})]}),g(q,{disabled:i,onClick:r,size:"sm",variant:"outline",children:[a(G,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(No,"PlayerNotice");function Bo({game:e,gameError:t,player:n,visible:r,frameRef:i,stageRef:s,frameKey:l,onLoad:c,ctx:d,query:u=""}){let p=null;if(e){let f=n?.data;vm(e,n)?p=a("di\
v",{"aria-hidden":!0,className:"cs-rp-void"}):f?.error?p=g("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a($e,{children:f.error}),dt(e)?null:
a(Eo,{icon:"comment-discussion",run:o(()=>nn(d,e,ys(e)),"run"),variant:"default",children:"Build it in chat"})]}):f?.url?p=a(uu,{onLoad:c,ref:i,sandbox:"allow-scripts allow-downloads",src:u?`${f.url}?${u}`:
f.url,title:`${e.title} in ModRetro's Chromatic player`},l):p=a("div",{className:"cs-rp-msg",children:a(ze,{children:`Starting the player for ${e.title}…`})})}else t||(p=a("div",{className:"cs-rp-ms\
g",children:a(ze,{quiet:!0,children:"Reading your games…"})}));return a("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off",ref:s,children:p})}o(Bo,"PlayerStage");function Co({
where:e,onBring:t}){return a("div",{className:"cs-rp-stage",children:g("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a($e,{children:"The game runs in one\
 place at a time. Bringing it here starts it again from the title screen."}),g(q,{onClick:t,size:"sm",variant:"default",children:[a(G,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(Co,"PlayerA\
way");var km=0,vs=An(!0),Ro=An({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Km=ge(null),Sm=ge(null),Nm=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function Gy(e,t,n,{
promise:r,expectedCount:i},{target:s,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||P.state.gateway.get()!=="open"||!t.isActive()||Nm(t)!==i||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>s.route?P.requestProfile(s.route,Kr,c,d):P.request(Kr,c,d),"queryFn")}).catch(
()=>{})}o(Gy,"recoverOpen");function Bm(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),i=e.getQueryCache().findAll(
{queryKey:[j,"player"],predicate:r});if(!i.length)return;let s=new WeakMap(i.map(l=>[l,{promise:l.promise,expectedCount:Nm(l)+ +(l.state.fetchStatus!=="idle")}]));Sm.set({target:t,isCurrent:n,attempts:s})}
o(Bm,"recoverPlayerOpens");function Em(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Em,"unavailable");function Mo({scope:e,id:t,reload:n,enabled:r,game:i,queryFn:s,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let p=Fe(vs)&&d,f=De(),m=oe(Sm);oe(P.state.connectionId??Km),oe(P.state.profile??Km);let h=Be(),[b,A]=M(null),[x,K]=M(()=>({target:c,visit:h,id:t,reload:n,enabled:r,empty:Em(i,null),
key:++km})),w=b?.key===x.key?b:null,E=Em(i,w),v=l&&p?So(i,w):null,N=x.visit!==h&&(!w||c===null&&x.visit.connectionId!==h.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==E||
v&&v!==x.build,R=N?{target:c,visit:h,id:t,reload:n,enabled:r,empty:E,build:v,key:++km}:x;N&&K(R);let C=pe(()=>[j,"player",...e?[e]:[],t,n,R.key],[e,t,n,R.key]),B=xe({queryKey:C,queryFn:s,enabled:r&&p,
staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:T,buildId:O,romSha256:k,builtAt:y}=B.data??{};return U(()=>{if(!r||!p||!m)return;let I=f.getQueryCache().find({queryKey:C,exact:!0}),
D=m.attempts.get(I);D&&(m.attempts.delete(I),Gy(f,I,t,D,m))},[r,p,m,f,C,t]),U(()=>{r&&T&&A({key:R.key,url:T,buildId:O,romSha256:k,builtAt:y})},[R.key,r,T,O,k,y]),B}o(Mo,"usePlayerQuery");var dn=ge(null),un=o(e=>{dn.get()!==e&&dn.set(e)},"claimLive"),lr=o(e=>{dn.get()===e&&dn.set(null)},"releaseLive");var Wy={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Uc(e){return String(e??"").replace(/^game-/,"")||"frame"}o(Uc,"targetKind");function na(e,t){let n=Uc(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":Wy[n]??"Part of the screen"}o(na,"targetLabel");function Cm(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(Cm,"targetRect");async function Po(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await yt(Iu,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Je(n,"save screenshots")}}}o(Po,"saveCapture");function zy(e,t,n){let r=t.target??{},i=String(r.role??"").replace(/^game-/,""),s=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${i?` (${i})`:""}.`];return t.note&&s.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&s.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&s.push(`Screenshot: ${n}`),s.join(`
`)}o(zy,"annotationText");async function ra(e,t,n,r=()=>!0){if(!t||dt(t)||!r())return;let{path:i,failure:s}=await Po(t,typeof n.image=="string"?n.image:"");r()&&(await nn(e,t,zy(t,n,i),r),s&&P.notify(
{kind:"warning",message:`The screenshot was not saved: ${s}`}))}o(ra,"annotateGame");async function oa(e,t,n,r=()=>!0){if(!t||dt(t)||!r())return;let i=await n();if(!r())return;let{path:s,failure:l}=await Po(
t,i);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,s?`Screenshot: ${s}`:null].filter(Boolean).join(`
`)+`
`;await nn(e,t,c,r),l&&P.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(oa,"askAboutGame");function Rm(e){let[t,n]=M({}),r=e.frame.annotating;return U(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:be((i,s)=>n(l=>({...l,[i]:s})),[]),start:o(()=>e.send(tt.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(tt.ANNOTATE,{on:!1}),"cancel"),setColor:o((i,s,l)=>e.send(tt.MARK_COLOR,{id:i,index:s,value:l}),"setColor"),remove:o(i=>e.send(tt.MARK_REMOVE,{id:i}),"remove")}}o(Rm,"useA\
nnotate");function Mm(e){let t=Cm(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(Mm,"markPosition");function Fy(e,t,n){let r=(e.colors??[]).some((s,l)=>s!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Uc(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(Fy,"markDetail");async function Pm({bridge:e,game:t,stored:n,build:r,notes:i,canUseBackend:s,
sameFrame:l,defer:c}){if(!s())return;let d=await e.takeMarks();if(!l())return;if(!d){P.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=o(async()=>{if(l()&&(s()&&(u??=await Po(t,d.image)),!!l())){if(!s()){c(p);return}jy({stored:n,build:r,notes:i,taken:d,capture:u})}},"submit");await p()}
o(Pm,"sendMarks");function jy({stored:e,build:t,notes:n,taken:r,capture:i}){let{path:s,failure:l}=i,c=s||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:s??"",name:`${p.n} · ${na(p.
name,p.role)}`,image:p.image,detail:Fy(p,s,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Fi(e,d,u),l&&P.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(jy,"attachMarks");var Tm={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function To(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),i=r.indexOf(e.target),s=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Tm[e.key]&&r.length?r[(i+Tm[e.key]+r.length)%r.length]:null;return s?(e.preventDefault(),s.focus(),s):null}o(To,"moveFocus");var Om="[role^=menuitem]";function qc({label:e,icon:t,text:n=null,items:r,onPick:i,disabled:s=!1}){let[l,c]=M(!1),d=F(null),u=F(null),p=o((f=!0)=>{c(!1),f&&u.current?.focus()},"close");return U(()=>{if(!l)
return;let f=o(h=>{d.current?.contains(h.target)||c(!1)},"away"),m=o(h=>{h.key==="Escape"&&(h.stopPropagation(),p())},"escape");return d.current?.querySelector(Om)?.focus(),window.addEventListener("po\
interdown",f,!0),window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("pointerdown",f,!0),window.removeEventListener("keydown",m,!0)}},[l]),g("span",{className:"cs-ip-menu",ref:d,children:[
g("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:s,onClick:o(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(G,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(f=>f.key==="Tab"?p(!1):To(f,f.currentTarget,Om),"onKeyDown"),role:"menu",children:r.map(f=>g("button",{"aria\
-checked":f.checked??void 0,className:"cs-ip-pop-row",disabled:f.disabled,onClick:o(()=>{p(),i(f.id)},"onClick"),role:f.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[f.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:f.swatch}}):f.icon?a(G,{name:f.icon,size:13}):null,a("span",{children:f.label}),f.checked?a(G,{name:"check",size:12}):null]},f.id))}):null]})}o(qc,"BarMe\
nu");var Oo=Object.freeze(["fit",2,3,4]),Ly=o(e=>({width:Sl*e,height:yp*e}),"screenAt"),Yy=o(e=>{let t=Sl*e/vp;return{width:t,height:t/wp}},"deviceAt");function Hy(e,t){let n=1;for(;n<12;){let r=e(n+1);if(r.
width>t.width||r.height>t.height)break;n+=1}return n}o(Hy,"largestStep");function Im(e,t,n){let r=e==="device"?Yy:Ly,i=Hy(r,n),s=t==="fit"||e==="device"?i:Math.min(Number(t)||i,i);return{...r(s),step:s,
fits:Oo.filter(l=>l==="fit"||l<=i)}}o(Im,"playerSize");var Vy=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel");function rt({icon:e,label:t,text:n=null,onClick:r,pressed:i,disabled:s=!1,primary:l=!1,local:c=!1}){return g("button",{"aria-label":t,"aria-pressed":i,
"data-player-local":c||void 0,className:`cs-ip-btn${l?" primary":""}`,disabled:s,onClick:r,title:t,type:"button",children:[a(G,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}
o(rt,"BarButton");function Qy({scale:e,fits:t,onScale:n}){return a("span",{"aria-label":"Size",className:"cs-ip-seg",onKeyDown:o(i=>{let s=To(i,i.currentTarget,"[role=radio]");s&&n(Oo[Number(s.dataset.
index)])},"pick"),role:"radiogroup",children:Oo.map((i,s)=>a("button",{"aria-checked":i===e,"data-index":s,disabled:!t.includes(i),onClick:o(()=>n(i),"onClick"),role:"radio",tabIndex:i===e?0:-1,title:i===
"fit"?"As big as fits, in whole steps":`${i} times the Game Boy screen`,type:"button",children:Vy(i)},String(i)))})}o(Qy,"ScalePicker");function Dm({title:e,hint:t,prefs:n,setPrefs:r,skins:i,finish:s,
fits:l,frame:c,ready:d,panelToggle:u,onAnnotate:p,onShot:f,onMore:m,onFull:h,onClose:b}){let A=i.find(x=>x.id===s);return g("div",{className:"cs-ip-bar",children:[a("span",{className:d&&!c.paused?"cs-\
b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:`Playing ${e}`}),a("span",{className:"cs-faint cs-ip-hint",children:t}),a("span",{className:"cs-grow"}),n.view==="device"?A?a(qc,{icon:"\
symbol-color",items:i.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===A.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:A.name}):null:a(Qy,{fits:l,onScale:o(x=>r({
scale:x}),"onScale"),scale:n.scale}),a(rt,{icon:"device-mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="devi\
ce",text:"Chromatic"}),u,a("span",{className:"cs-ip-sep"}),a(rt,{disabled:!d,icon:"inspect",label:`Annotate: point at things in the game for ${se}`,onClick:p,text:"Annotate"}),a(rt,{disabled:!d,icon:c.
muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press("sound"),"onClick")}),a(rt,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",
local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(rt,{disabled:!d,icon:"device-camera",label:"Screenshot into the game's captures",onClick:f}),a(qc,{disabled:!d,icon:"ellipsis",items:[{id:"restart",
icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record a video"}],label:"More",onPick:m}),a(rt,{disabled:!d,icon:"\
screen-full",label:"Full screen",local:!0,onClick:h}),a(rt,{icon:"close",label:"Close the game",local:!0,onClick:b})]})}o(Dm,"ControlBar");function Um({title:e,count:t,busy:n,onCancel:r,onDone:i}){return g("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(G,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(rt,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(rt,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:i,primary:!0,
text:"Add to message"})]})}o(Um,"AnnotateBar");function Xy({mark:e,onColor:t}){let n=F(null),r=o((s,l)=>{let c=n.current===null;n.current={index:s,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),i=(e.colors??[]).some((s,l)=>s!==e.original?.[l]);return g("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((s,l)=>g("label",{className:s!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${s}`,children:[a("i",{style:{background:s}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:s})]},l)),i?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((s,l)=>s!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(Xy,"Colors");function Zy({mark:e,note:t,onNote:n,onColor:r,onRemove:i,onCancel:s}){return g("li",{className:"cs-ip-mark",children:[g("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,g("div",{className:"cs-ip-mark-name",children:[a("b",{children:na(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:Mm(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>i(e.id),"onClick"),type:"button",children:a(G,{name:"close",size:12})})]}),e.colors?.length?
a(Xy,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&s()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(Zy,"MarkCard");function qm({layout:e,annotate:t}){return g("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(Zy,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${se}. Change its colours here to try them on the frozen frame.`})]})}o(
qm,"AnnotatePanel");var Jy=[["← ↑ ↓ →","move"],["Z","A"],["X","B"],["Enter","Start"],["Shift","Select"]];function Gc({className:e="cs-ip-keys"}){return a("div",{className:e,children:Jy.map(([t,n])=>g("span",{children:[
a("kbd",{children:t}),` ${n}`]},n))})}o(Gc,"KeyHints");var _y={untested:`${se} didn’t test this`,review:"Needs your review",failed:`Failed in ${se}’s test`,reported:`Reported · ${se} is on it`};function $y({
item:e,build:t,asking:n,onToggle:r,onWorked:i,onWrong:s}){let l=e.state==="fixed"?`Fixed in #${t} · check it again`:_y[e.state];return g("li",{className:"cs-ip-check","data-state":e.state,children:[g(
"label",{children:[a("input",{checked:e.state==="done",disabled:e.state==="reported",onChange:o(c=>r(e,c.target.checked),"onChange"),type:"checkbox"}),g("span",{children:[a("span",{className:"cs-ip-ch\
eck-text",children:e.text}),l?a("em",{children:l}):null]})]}),n?g("div",{className:"cs-ip-ask",role:"group","aria-label":`What happened with ${e.text}`,children:[a("span",{children:"What happened?"}),
g("div",{className:"cs-row",children:[a(rt,{icon:"check",label:"It worked",onClick:o(()=>i(e),"onClick"),text:"It worked"}),a(rt,{icon:"comment-discussion",label:`Something's wrong: tell ${se}`,onClick:o(
()=>s(e),"onClick"),primary:!0,text:"Something’s wrong"})]})]}):null]})}o($y,"CheckItem");var e1=new Set(["untested","review","failed","fixed"]);function t1({playtest:e,build:t,onWrong:n}){let[r,i]=M(
null),s=o((l,c)=>{c&&e1.has(l.state)?i(r===l.key?null:l.key):e.tick(l.key,c)},"toggle");return a("ul",{className:"cs-ip-checks",children:e.items.map(l=>a($y,{asking:r===l.key,build:t,item:l,onToggle:s,
onWorked:o(c=>{i(null),e.tick(c.key,!0)},"onWorked"),onWrong:o(c=>{i(null),n(c)},"onWrong")},l.key))})}o(t1,"Checklist");function n1({ready:e,onAsk:t,onAnnotate:n,onShot:r}){return g("div",{className:"\
cs-row cs-ip-moment",children:[a(rt,{disabled:!e,icon:"comment-discussion",label:`Ask ${se} about what the game shows now`,onClick:t,primary:!0,text:`Ask ${se}`}),a(rt,{disabled:!e,icon:"inspect",label:"\
Annotate",onClick:n,text:"Annotate"}),a(rt,{disabled:!e,icon:"device-camera",label:"Screenshot",onClick:r})]})}o(n1,"Moment");var sa=o(({children:e,extra:t=null})=>g("div",{className:"cs-ip-sh",children:[
a("span",{children:e}),t]}),"Heading");function Gm({layout:e,note:t,playtest:n,build:r,ready:i,onWrong:s,onAsk:l,onAnnotate:c,onShot:d}){let[u,p]=M(n.items.length?"try":t?"note":"controls"),f=to(),{done:m,
total:h}=n.counts,b={note:t?g("div",{className:"cs-ip-sec",children:[e==="side"?a(sa,{children:`${se}’s note`}):null,a("p",{className:"cs-ip-note",children:t})]}):null,try:h?g("div",{className:"cs-i\
p-sec",children:[e==="side"?a(sa,{extra:a("b",{className:"cs-ip-count",children:`${m}/${h}`}),children:"Try this"}):null,a(t1,{build:r,onWrong:s,playtest:n})]}):null,controls:g("div",{className:"cs-ip\
-sec",children:[e==="side"?a(sa,{children:"Controls"}):null,a(Gc,{className:"cs-ip-keys stacked"})]})},A=g("div",{className:"cs-ip-sec",children:[e==="side"?a(sa,{children:"This moment"}):null,a(n1,{onAnnotate:c,
onAsk:l,onShot:d,ready:i})]});if(e==="side")return g("aside",{"aria-label":"Play-test",className:"cs-ip-panel",children:[b.note,b.try,b.controls,A]});let x=[["try",h?`Try this · ${m}/${h}`:null],["no\
te",t?"Note":null],["controls","Controls"]].filter(([,w])=>w),K=b[u]?u:x[0][0];return g("div",{"aria-label":"Play-test",className:"cs-ip-panel tabs",children:[a("div",{"aria-label":"Play-test",className:"\
cs-ip-tabs",onKeyDown:o(w=>{let E=To(w,w.currentTarget,"[role=tab]");E&&p(E.dataset.tab)},"onKeyDown"),role:"tablist",children:x.map(([w,E])=>a("button",{"aria-controls":`${f}-panel`,"aria-selected":w===
K,"data-tab":w,id:`${f}-${w}`,onClick:o(()=>p(w),"onClick"),role:"tab",tabIndex:w===K?0:-1,type:"button",children:E},w))}),a("div",{"aria-labelledby":`${f}-${K}`,id:`${f}-panel`,role:"tabpanel",children:b[K]}),
A]})}o(Gm,"PlaytestPanel");function Wm({counts:e,onOpen:t}){let n=e.complete;return g("button",{"aria-label":"Open the play-test panel",className:"cs-ip-fold",onClick:t,type:"button",children:[a(G,{name:"\
checklist",size:14}),e.total?a("span",{className:n?"cs-ip-pill ok":"cs-ip-pill",children:n?"✓":String(e.left)}):null,a("span",{className:"cs-ip-vt",children:n?"All checked":e.total?`Play-test · ${e.
left} left`:"Play-test"})]})}o(Wm,"FoldedPanel");var zm="inlinePlayer",Fm={view:"screen",scale:"fit",finish:"",panel:!0};function jm(e){let t={...Fm,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Oo.includes(t.scale)?
t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Fm.finish,panel:t.panel!==!1}}o(jm,"clean");function Lm(e){let[t,n]=M(()=>jm(e.storage.get(zm,null))),r=be(i=>n(s=>{let l=jm({...s,
...i});return e.storage.set(zm,l),l}),[]);return[t,r]}o(Lm,"usePlayerPrefs");async function Ym({game:e,stored:t,image:n,text:r,canUseBackend:i}){if(!t||!i())return;let{path:s,failure:l}=await Po(e,n);i()&&(s?Fi(t,[{key:s,path:s,name:"this frame"}],r):(uo(t,r),P.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(Ym,"attachFrame");async function Hm({bridge:e,game:t,stored:n,playtest:r,item:i,canUseBackend:s}){s()&&(r.report(i.key,i.text),await Ym({game:t,
stored:n,canUseBackend:s,image:await e.snap(),text:`When I tried “${i.text}”, `}))}o(Hm,"reportCheck");async function Vm({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await Ym({game:t,stored:n,
canUseBackend:r,image:await e.snap(),text:`About what ${t.title} shows here: `})}o(Vm,"askAboutMoment");var r1=12,Qm=o(e=>String(e).trim().toLowerCase(),"keyOf"),o1={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},Xm={failed:0,untested:1,review:1,todo:2};function s1(e){
let t=o((i,s)=>(i??[]).map(l=>({key:Qm(l),text:l,state:s})),"lines"),n=(e?.checks??[]).map(i=>({key:`#${Qm(i.id)}`,text:as(i),state:o1[i.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(i=>i.key&&!r.has(i.key)&&r.add(i.key)).sort((i,s)=>Xm[i.state]-Xm[s.state])}o(s1,"reportChecks");var Wc=o(()=>({ticks:{},reported:{}}),"emptyBuild");function Zm(e,t,n={}){
let r=n[t]??Wc(),i=[],s=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([f,m])=>Number(f)>=Number(l)&&Number(f)<t&&m.
ticks?.[d])&&!s.has(d)&&(s.add(d),i.push({key:d,text:u,state:r.ticks[d]?"done":"fixed",from:Number(l)}));for(let l of s1(e)){if(s.has(l.key))continue;s.add(l.key);let c=r.ticks[l.key]?"done":r.reported[l.
key]?"reported":l.state;i.push({key:l.key,text:l.text,state:c})}return i}o(Zm,"checklist");function Jm(e,t,n,r){let i=e[t]??Wc(),s={...i.ticks};return r?s[n]=!0:delete s[n],$m({...e,[t]:{...i,ticks:s}})}
o(Jm,"withTick");function _m(e,t,n,r){let i=e[t]??Wc(),s={...i.ticks};return delete s[n],$m({...e,[t]:{ticks:s,reported:{...i.reported,[n]:r}}})}o(_m,"withReport");function $m(e){let t=Object.keys(e).
map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,r1).map(n=>[n,e[n]]))}o($m,"trim");function eh(e){let t=e.filter(r=>r.state==="done").length,n=e.filter(r=>r.state!=="done"&&r.state!==
"reported").length;return{done:t,total:e.length,left:n,complete:e.length>0&&t===e.length}}o(eh,"progress");var nh="playtest",i1=40,th=o(e=>{let t=e.storage.get(nh,null);return t&&typeof t=="object"?t:{}},"readAll");function rh(e,t,n,r){let[i,s]=M(()=>th(e)[t]??{}),l=be(d=>{let u=th(e),p=d(u[t]??{}),f=Object.
entries(u).filter(([m])=>m!==t);e.storage.set(nh,Object.fromEntries([...f.slice(-(i1-1)),[t,p]])),s(p)},[t]),c=pe(()=>n?Zm(r,n,i):[],[r,n,i]);return{items:c,counts:eh(c),tick:be((d,u)=>l(p=>Jm(p,n,d,u)),
[l,n]),report:be((d,u)=>l(p=>_m(p,n,d,u)),[l,n])}}o(rh,"usePlaytest");var a1=300,l1=34,c1=16,d1=760,u1=.74;function p1(e){let[t,n]=M({width:0,height:typeof window>"u"?800:window.innerHeight});return ke(()=>{let r=e.current;if(!r)return;let i=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),s=typeof ResizeObserver=="function"?new ResizeObserver(i):null;return s?.observe(r),window.addEventListener("resize",i),i(),()=>{s?.disconnect(),window.removeEventListener(
"resize",i)}},[]),t}o(p1,"useRoom");function f1(e){let[t,n]=M(!1);return U(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscree\
nchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(f1,"useFullScreen");function Io({ctx:e,game:t,stored:n,note:r,report:i,build:s,onClose:l,onFrame:c}){let d=`build:${t.id}`,u=oe(
dn),p=u===d,f=Fe(mi);U(()=>{(u===null||u==="page")&&un(d)},[u,d]),U(()=>()=>lr(d),[d]);let[m,h]=M(0),[b,A]=Lm(e),x=f(),K=Fe(vs)&&x,{key:w,canUseBackend:E}=Fe(Ro),v=Mo({scope:"build",id:t.id,reload:m,game:t,
queryFn:hi(t.id,f),enabled:p,canRequest:x,followBuild:!0,target:w}),S=F(null),N=F(null),R=be(Re=>{N.current=Re,c(Re)},[c]),C=F(null),B=`${w}:${t.id}:${v.data?.buildId??v.data?.romSha256}:${m}`,T=p&&v.
data?.url?`${B}:${v.data.url}`:null,O=F([]);U(()=>{let Re=O.current.filter(Ve=>Ve.frame===N.current);if(O.current=K?[]:Re,K)for(let Ve of Re)Ve.submit()},[T,K]);let k=ao({ctx:e,frameKey:T,frameRef:N,scopeRef:S,
visible:p}),y=Rm(k),I=rh(e,t.id,s?.n??null,i),[D,W]=M(()=>I.counts.left>0||b.panel&&!I.counts.complete),[L,Q]=M(!1),te=p1(S),H=f1(C),re=te.width>0&&te.width<d1,J=y.active||D,ie=I.counts.complete;U(()=>{
ie&&W(!1)},[ie]),U(()=>{if(!y.active)return;let Re=o(Ve=>{Ve.key==="Escape"&&!Ve.target?.closest?.("textarea, input")&&y.cancel()},"escape");return window.addEventListener("keydown",Re),()=>window.removeEventListener(
"keydown",Re)},[y.active]);let ce=v.data?.skins??[],ye=ce.some(Re=>Re.id===b.finish)?b.finish:v.data?.skin??"",ee=pe(()=>`view=${b.view}&color=${ye}`,[T]),Pe=!!v.data?.url&&k.frame.ready,z=o(()=>{k.send(
tt.VIEW,{view:b.view}),k.send(tt.FINISH,{id:ye})},"sync");U(()=>{Pe&&z()},[Pe,b.view,ye]);let ne=re?0:J?a1:l1,$=H?{width:screen.width,height:screen.height}:{width:Math.max(160,te.width-ne-2*c1),height:Math.
max(144,Math.round(te.height*u1))},V=Im(b.view,b.scale,$),de=o(()=>{W(!D),A({panel:!D})},"togglePanel"),Te={onAsk:o(()=>{Vm({bridge:k,game:t,stored:n,canUseBackend:E})},"onAsk"),onAnnotate:y.start,onShot:o(
()=>k.press("screenshot"),"onShot")},Me=o(async()=>{let Re=N.current;if(Re){Q(!0);try{await Pm({bridge:k,build:s?.n??null,game:t,notes:y.notes,stored:n,canUseBackend:E,sameFrame:o(()=>N.current===Re,"\
sameFrame"),defer:o(Ve=>O.current.push({frame:Re,submit:Ve}),"defer")})}finally{Q(!1)}}},"done"),Ce=y.active?a(qm,{annotate:y,layout:re?"tabs":"side"}):D?a(Gm,{...Te,build:s?.n??null,layout:re?"tabs":
"side",note:r,onWrong:o(Re=>{Hm({bridge:k,game:t,item:Re,playtest:I,stored:n,canUseBackend:E})},"onWrong"),playtest:I,ready:Pe}):re?null:a(Wm,{counts:I.counts,onOpen:de}),we=y.active?a(Um,{busy:L,count:y.
marks.length,onCancel:y.cancel,onDone:o(()=>{Me()},"onDone"),title:t.title}):a(Dm,{...Te,fits:V.fits,finish:ye,frame:k.frame,hint:k.focused?"keys go to the game":"click the game to play",onClose:l,onFull:o(
()=>{C.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Re=>Re==="restart"?k.press("restart"):k.press("record-video"),"onMore"),panelToggle:a(rt,{icon:"checklist",label:"Play-test p\
anel",onClick:de,pressed:D,text:"Play-test"}),prefs:b,ready:Pe,setPrefs:A,skins:ce,title:t.title}),St=p?g("div",{className:"cs-ip-stage",children:[a(No,{game:t,onRefresh:o(()=>h(Re=>Re+1),"onRefresh"),
player:v,refreshing:v.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,ref:C,children:a("div",{className:"cs-ip-fit",style:{width:`${V.width}px`,height:`${V.height}px`},children:a(Bo,
{ctx:e,frameKey:B,frameRef:R,game:t,player:v,query:ee,visible:!0})})})]}):a(Co,{onBring:o(()=>un(d),"onBring"),where:"Playing beside the chat"});return g("div",{"aria-label":`Play ${t.title}`,className:re?
"cs-ip narrow":"cs-ip",ref:S,children:[we,g("div",{className:"cs-ip-body",children:[St,re?null:Ce]}),re?Ce:null,J?null:a(Gc,{})]})}o(Io,"InlinePlayer");var ia=new Map,ks;function m1(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return ks??=new IntersectionObserver(n=>{for(let r of n)ia.get(r.target)?.(r.isIntersecting)}),ia.set(e,t),ks.
observe(e),()=>{ia.delete(e),ks.unobserve(e),ia.size||(ks.disconnect(),ks=null)}}o(m1,"observe");var h1={get:o(()=>null,"get")};function zc(e,t){let n=oe(P.state.profile??h1),r=et().selection?.profile??
n,i=e?.imageVersion,s=e?.id,l=xe({queryKey:[j,"gameImage",r,s,i],queryFn:o(async()=>{let c=await yt(Wu,{id:s,version:i});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game \
image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&s&&i),staleTime:1/0,refetchInterval:o(c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","N\
O_GAME","INVALID"].includes(d?.code),"retry")});return i?l.data??null:e?{thumb:e.thumb,cover:e.cover}:null}o(zc,"useGameImage");function cr(e){let t=F(null),[n,r]=M(!1),i=!!e?.imageVersion;return U(()=>{
if(i&&t.current)return m1(t.current,r)},[i]),[t,zc(e,n)]}o(cr,"useVisibleGameImage");function oh({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(oh,"Screen");function sh(e,t){let n=(e?.web??e?.rom)?.builtAt;return!!(t?.startAt&&n&&n*1e3>=t.startAt-2e3)}o(sh,"playsBuild");function Tn(e,t=!1){return!!(e?.webExport&&Dc(e)||t&&e?.rom)}o(Tn,"canPlayInBuild");function g1({
game:e}){let[t,n]=cr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(oh,{className:"cs-b-pc-img",game:e,image:n})})}o(g1,"PlayScreen");function qr({game:e,state:t,onPlay:n}){let r=t==="re\
ady";return g("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"the game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(
g1,{game:e})}),r?g("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(G,{name:"play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready y\
et"})]})}o(qr,"PlayCard");function ih(e=null,t=void 0){let n=ge(Number.isFinite(t)?t:void 0),r=null,i=o(()=>(n.get()==null&&!r&&(r=Oe(si,{cursorOnly:!0},3e3).then(s=>{n.set(s?.ok&&Number.isFinite(s.now)?s.now:null)}).catch(s=>n.
set(le(s).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:co.get(),since:n,capture:i,startedChat:e}}o(ih,"selectionState");async function Fc(e,t){let n=ih(e,t);return await n.
capture(),n}o(Fc,"playerSelection");function aa(){let e=ge(ih()),t=ge(null),n=null,r=o(i=>{n=null,e.set(i)},"accept");return{state:e,mountedGame:t,accept:r,async choose(i){let s=i?Fc():null;if(n=s,s){
let l=await s;n===s&&(r(l),i())}}}}o(aa,"createBuildPlayerVisit");function ah({state:e,mountedGame:t},n,r,i){let s=n?.id,l=oe(t),c=be(w=>t.set(w?s:null),[t,s]),{openFor:d,since:u,capture:p}=oe(e),f=oe(
u),m=oe(co),h=m[s],b=h?.fromHistory?h:null;U(()=>{p()},[p,b]),U(()=>{if(!s||r?.busy||r?.opening)return;let w=e.get(),E=h&&h.seq>(w.seen[s]?.seq??0),v=w.startedChat&&[h?.sessionId,h?.conversationId].some(
N=>N===w.startedChat||Dt.get(N)===w.startedChat),S=Number.isFinite(h?.t)?typeof f=="number"&&h.t>f:!b&&f!==void 0;w.since===u&&E&&(v||S)&&e.set({...w,openFor:s,seen:m})},[e,s,m,h,b,u,f,r?.busy,r?.opening]);
let A=f!==void 0,x=i&&!r?.busy&&!r?.opening&&!r?.missing&&!r?.failure;return{playerOpen:!!(A&&x&&s&&d===s&&Tn(n,l===s)),onFrame:c,onPlay:o(()=>s&&e.set({...e.get(),openFor:s}),"onPlay"),onClosePlayer:o(
()=>e.set({...e.get(),openFor:null,seen:co.get()}),"onClosePlayer")}}o(ah,"useInlinePlayer");function lh({chat:e,onStop:t}){let n=an(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),i=[...e.items].reverse().find(f=>f.kind==="tools"&&f.tools.some(m=>m.state==="running")),s=i?[...i.
tools].reverse().find(f=>f.state==="running"):null,l=e.waiting||e.items.some(f=>(f.kind==="clarify"||f.kind==="approval")&&!f.answered),c=s&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(s.name),d="",u,p=null;return l?(d="wait",u=`${se} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=s?`${se} is ${wt(s)[0].replace(/^./,f=>f.toLowerCase())}`:e.activity==="writing"?`${se} is writing`:e.activity==="compacting"?`${se} is tidying up the conversation`:e.activity==="prepa\
ring"?`${se} is getting the next step ready`:`${se} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${se} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:g("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Ao(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(q,{onClick:o(()=>Or(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(q,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(lh,"BuildStatus");var b1=new Set(["project_create","project_create_blank","project_select"]);function ch(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(b1.has(_e(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(ch,"rootOf");var jc=o(e=>Ci(e)&&!e.assetChange,"canSendAssetChange"),Lc=o(e=>!!(e?.busy||e?.assetChange),"assetRestoreBlocked");async function dh(e,t,n,r){if(!jc(Ke.get()[e]))return!1;let i={path:r[0].path,text:n};
Ae(e,p=>({...p,assetChange:i}));let s=!1,l=!1,c=null,d=o(()=>{let p=Ke.get()[e];s||=p.items.at(-1)?.assetChange===i,l||=s&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&bo(i.path),Ae(e,f=>({...f,assetChange:null,
...c?{lastAssetChange:i}:{}})))},"finish"),u=Ke.listen(d);try{return c=await Tr(e,t,n,r,{assetChange:i,mustLand:!0}),c}finally{c??=!1,d()}}o(dh,"sendAssetChange");var Ks=Symbol("live image");function uh({path:e,original:t,edit:n,info:r,onRefresh:i,root:s,canRestore:l}){let c=pe(()=>({}),[s,e,t,n]),[d,u]=M({scope:c,picked:null}),[p,f]=M(!1);d.scope!==c&&u({scope:c,
picked:null});let m=be(C=>{u(B=>B.scope===c?{scope:c,picked:C}:B)},[c]),h=be(()=>m(Ks),[m]),b=(d.scope===c?d.picked:null)??(n?Ks:null),{state:A,asset:x}=Ut(e,b===Ks?null:b?`kept:${b}`:t),K=r?.versions??
[],w=K.find(C=>C.current)?.id??null,E=(b===Ks?null:b)??x?.versionId??null,v=K.find(C=>C.id===E)??null,S=v?K.indexOf(v)+1:null,N=b!==Ks&&!!(v&&w&&v.id!==w);return{currentId:w,loaded:x,older:N,restore:o(
async()=>{if(!(!v||p||!l())){f(!0);try{let C=await Oe(oi,{path:e,root:s,version:v.id},2e4);if(!C?.ok)throw new Error(C?.error??"It could not be restored.");bo(e,C.path),h(),P.notify({kind:"success",message:`\
v${S} is back in the game. Build again to play it.`}),i()}catch(C){P.notify({kind:"error",message:C instanceof Error?C.message:String(C)})}finally{f(!1)}}},"restore"),restoring:p,setPicked:m,showLive:h,
shownEntry:v,shownId:E,shownNumber:S,state:A,versions:K}}o(uh,"useVersionHistory");function Es(e){return e?.at?ln(e.at):""}o(Es,"versionTime");function x1({path:e,entry:t,number:n,selected:r,onPick:i}){
let{state:s,asset:l}=Ut(e,`kept:${t.id}`);return g("button",{"aria-label":`Version ${n}${t.current?", in the game now":""}`,"aria-pressed":r,className:`cs-v-ver${r?" on":""}`,onClick:o(()=>i(t.id),"on\
Click"),title:`v${n} · ${Es(t)}${t.current?" · in the game now":""}`,type:"button",children:[s==="ok"?a(Cn,{loaded:l}):a("span",{className:"cs-v-ver-ph"}),a("b",{children:`v${n}`}),t.current?a("i",{
"aria-hidden":!0,className:"cs-v-now"}):null]})}o(x1,"VersionThumb");function ph({path:e,version:t,working:n}){let{versions:r,shownId:i,setPicked:s}=t;return r.length?g("div",{className:"cs-v-vers",children:[
a("span",{className:"cs-eyebrow",children:"Versions"}),...r.map((l,c)=>a(x1,{entry:l,number:c+1,onPick:s,path:e,selected:l.id===i},l.id)),n?g("span",{className:"cs-v-ver pending",title:"Being made now",
children:[a("span",{className:"cs-b-spin"}),a("b",{children:`v${r.length+1}`})]}):null]}):null}o(ph,"VersionHistory");function fh({asset:e,checks:t,copyColour:n,gameColours:r,info:i,kind:s,palette:l,setGameColours:c,version:d,restoreBlocked:u}){let{currentId:p,older:f,restore:m,restoring:h,setPicked:b,shownEntry:A,shownNumber:x,
versions:K}=d,w=e.step||e.at?g("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:e.step==="In the reply"?`Shown by ${se}`:`Made by ${se}`}),e.ask?a("span",{className:"\
cs-v-quote",children:`“${e.ask.length>140?`${e.ask.slice(0,140)}…`:e.ask}”`}):null,a("span",{className:"cs-faint",children:[e.at?ln(e.at):"",e.step&&e.step!=="In the reply"?e.step:""].filter(Boolean).
join(" · ")})]}):null;return[f?g("div",{className:"cs-v-note",children:[a("span",{children:`This is v${x} from ${Es(A)}. The game uses v${K.findIndex(E=>E.current)+1}.`}),g("div",{className:"cs-row",
style:{gap:6},children:[a(q,{disabled:h||u,onClick:o(()=>{m()},"onClick"),size:"sm",children:h?"Restoring…":`Restore v${x}`}),a(q,{onClick:o(()=>b(p),"onClick"),size:"sm",variant:"ghost",children:"S\
how the current one"})]})]},"older"):null,w?a("div",{children:w},"made"):null,s==="sprite"&&i?.palette?g("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"In-game\
 palette"}),g("div",{className:"cs-row",style:{gap:8},children:[a("div",{className:"cs-v-pal",children:i.palette.colors.map((E,v)=>a("button",{onClick:o(()=>{n(E)},"onClick"),style:{background:E},title:`${E}${v===
2?" (not used by sprites)":""}`,type:"button"},v))}),i.palette.name?a("span",{className:"cs-tag",children:i.palette.name}):null]}),g("label",{className:"cs-v-toggle",children:[a("input",{checked:r,onChange:o(
E=>c(E.target.checked),"onChange"),type:"checkbox"}),"Show it in these colours"]})]},"palette"):null,l.length?g("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:`\
Colours in the file · ${l.length}${l.length>=32?"+":""}`}),a("div",{className:"cs-v-sw",children:l.map(E=>a("button",{onClick:o(()=>{n(E)},"onClick"),style:{background:E},title:`${E} · click to copy`,
type:"button"},E))})]},"colours"):null,t.length?g("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Checks"}),...t.map((E,v)=>g("span",{className:`cs-v-check${E.ok?
"":" bad"}`,children:[a(G,{name:E.ok?"check":"warning",size:12}),E.text]},v))]},"checks"):null,s==="cover"?g("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Sho\
wn on"}),a("span",{className:"cs-v-text",children:"Its Games page card and the Build page"})]},"shown"):i?.usedIn?g("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"\
Used in"}),...i.usedIn.length?i.usedIn.map(E=>g("span",{className:"cs-v-text",children:[a("b",{children:E.scene}),` · ${E.count>1?`${E.count}: `:""}${E.as.join(", ")}`]},E.sceneId)):[a("span",{className:"\
cs-faint",children:"Not placed in any scene yet"},"none")]]},"used"):null]}o(fh,"AssetDetails");function mh({active:e,area:t,asks:n,change:r,disabled:i,image:s,kind:l,loaded:c,name:d,onArea:u,onSend:p,path:f,progress:m,shownView:h,version:b}){let[A,x]=M(""),[K,w]=M(!0),E=F(null),{older:v,shownEntry:S,
shownNumber:N}=b,R=e&&!r;if(U(()=>{R&&E.current?.focus()},[R]),!e)return null;let C=o(async()=>{let B=A.trim();if(!B||!p||i)return;let T=[];t&&s&&T.push(`Only change the area from (${t.x}, ${t.y}) to \
(${t.x+t.w-1}, ${t.y+t.h-1}), in pixels of the ${s.naturalWidth}×${s.naturalHeight} image. Keep everything outside it exactly as it is.`),v&&S&&T.push(`Start from version ${N} (from ${Es(S)}), kept a\
t ${S.file}. The file in the game is a newer version.`),K&&(l==="sprite"||l==="background")&&T.push("When it is done, build the game and show it to me with chromatic_present_game.");let O=T.length?`${B}\


${T.map(k=>`- ${k}`).join(`
`)}`:B;await p(O,t?`${B} (the marked area)`:B,[{path:f,name:c?.name??it(f)}])&&x("")},"send");return r?[g("div",{className:"cs-v-card",children:[a("span",{className:"cs-faint",children:"You asked"}),a(
"span",{className:"cs-v-text",children:r.text})]},"asked"),g("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Progress"}),...(m.length?m:[]).map(B=>g("span",{className:`\
cs-v-step ${B.state}`,children:[B.state==="running"?a("span",{className:"cs-b-spin"}):a(G,{name:B.state==="failed"?"error":"check",size:12}),wt(B)[B.state==="running"?0:1]]},B.id)),m.length?null:a("sp\
an",{className:"cs-faint",children:"Starting…"})]},"progress"),a("span",{className:"cs-grow"},"grow"),a("span",{className:"cs-faint",children:"You can close this. The new version shows up here and i\
n the chat."},"close")]:[a("textarea",{className:"cs-v-input",disabled:!p,onChange:o(B=>x(B.target.value),"onChange"),onKeyDown:o(B=>{B.key==="Enter"&&!B.shiftKey&&!B.nativeEvent?.isComposing&&(B.preventDefault(),
C())},"onKeyDown"),placeholder:p?`What should ${se} change in ${d}?`:"Open this game’s conversation to ask for changes.",ref:E,rows:4,value:A},"input"),t?g("div",{className:"cs-row cs-v-sec",style:{
gap:6},children:[a("span",{className:"cs-v-text",children:`Only the marked area · ${t.w}×${t.h}`}),a("span",{className:"cs-grow"}),a(q,{onClick:o(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"\
Clear"})]},"area"):h==="Image"||h==="Sheet"?a("span",{className:"cs-faint",children:"Drag on the picture to change just one area."},"area"):null,v?a("span",{className:"cs-faint",children:`It starts fr\
om v${N}, the version shown.`},"from"):null,l==="sprite"||l==="background"?g("label",{className:"cs-v-toggle",children:[a("input",{checked:K,onChange:o(B=>w(B.target.checked),"onChange"),type:"checkbo\
x"}),"Build and show the game after"]},"rebuild"):null,g(q,{disabled:!p||i||!A.trim(),onClick:o(()=>{C()},"onClick"),size:"sm",children:[`Send to ${se}`,a("span",{className:"cs-v-kbd",children:"↵"})]},
"send"),a("span",{className:"cs-grow"},"grow"),n.length?g("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Asked before"}),...n.slice(-4).map((B,T)=>a("span",{className:"\
cs-faint",title:B,children:`“${B.length>80?`${B.slice(0,80)}…`:B}”`},T))]},"asks"):null]}o(mh,"ChangeForm");function hh(e,t,n){if(!e)return[];let r=e.naturalWidth,i=e.naturalHeight,s=[];try{let l=document.createElement("canvas");l.width=r,l.height=i;let c=l.getContext("2d");c.drawImage(e,0,0);let{data:d}=c.
getImageData(0,0,r,i),u=o((m,h)=>{let b=(h*r+m)*4;return d[b+3]<128?-1:d[b]<<16|d[b+1]<<8|d[b+2]},"colour"),p=o((m,h,b)=>{let A=0,x=0,K=new Set;for(let w=0;w+h<=i;w+=h)for(let E=0;E+m<=r;E+=m){let v=new Set,
S="";for(let N=w;N<w+h;N+=1)for(let R=E;R<E+m;R+=1){let C=u(R,N);S+=`${C},`,b(C)||v.add(C)}K.add(S),A=Math.max(A,v.size),x+=v.size>(b===f?4:3)?1:0}return{worst:A,over:x,unique:K.size}},"tileColours"),
f=o(()=>!1,"noSkip");if(t==="sprite"){let m=p(8,16,b=>b===-1||b===6684416||b>>16<130&&(b>>8&255)>215&&(b&255)<80);s.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more than 3\
 colours (the hardware shows 3 + transparent)`}:{ok:!0,text:`At most ${m.worst} colours per 8×16 tile`});let h=n?.sprite;if(h){let b=h.canvasWidth%8===0&&h.canvasHeight%16===0,A=h.canvasWidth/8*Math.
max(1,h.canvasHeight/16);s.push(b?{ok:!0,text:`${A} hardware ${A===1?"object":"objects"} per frame (8×16 mode)`}:{ok:!1,text:`Frame is ${h.canvasWidth}×${h.canvasHeight}: not a multiple of 8×16`}),
h.numTiles!=null&&s.push({ok:!0,text:`${h.numTiles} tiles in video memory`})}}else if(t==="background"){let m=p(8,8,f);s.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more t\
han 4 colours`}:{ok:!0,text:`At most ${m.worst} colours per 8×8 tile`}),s.push(m.unique>192?{ok:!1,text:`${m.unique} unique tiles (keep it at 192 or fewer)`}:{ok:!0,text:`${m.unique} unique tiles of \
192`})}else if(t==="cover"){let m=new Set,h=!1;for(let b=0;b<i;b+=1)for(let A=0;A<r;A+=1){let x=u(A,b);x===-1?h=!0:m.add(x)}s.push(r===160&&i===144?{ok:!0,text:"160×144, the Chromatic screen size"}:{
ok:!1,text:`${r}×${i}: covers are 160×144`}),s.push(m.size<=32?{ok:!0,text:`${m.size} colours (32 at most)`}:{ok:!1,text:`${m.size} colours: covers use 32 at most`}),s.push(h?{ok:!1,text:"Has transp\
arent pixels: covers are opaque"}:{ok:!0,text:"Opaque"})}}catch{return[]}return s}o(hh,"artChecks");var Yc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};function gh(e,t,n){let r=Fe(Kt),[i,s]=M(null);return U(()=>{if(!e){
s(null);return}let l=!0;return Oe(Au,{path:e,root:r},2e4).then(c=>l&&s(c?.ok?{path:e,root:r,answer:c}:null)).catch(()=>l&&s(null)),()=>{l=!1}},[e,r,t,n]),i&&i.path===e&&i.root===r?i.answer:null}o(gh,"\
useAssetInfo");function bh(e,t){let n=Fe(Kt),r=_l(),[i,s]=M({}),l=e.join(`
`);return U(()=>{let c=!0;s({});let d=e.map(u=>Jl(u,t,n,({asset:p})=>{if(!p)return;let f=document.createElement("img");f.onload=()=>c&&s(m=>({...m,[u]:f})),f.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),i}o(bh,"useImages");function xh({scene:e,scale:t,highlight:n,refresh:r}){let i=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],s=bh(i,`scene:${r}`),l=F(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ke(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let f=e.background?
s[e.background]:null;f&&p.drawImage(f,0,0,f.naturalWidth*t,f.naturalHeight*t);for(let m of e.actors??[]){let h=s[m.sprite];if(!h)continue;let b=(Number(m.x)||0)*8-$l(m.canvasWidth),A=((Number(m.y)||0)+
1)*8-m.canvasHeight;Ir(p,or(h,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:b*t,scale:t,top:A*t,width:m.canvasWidth}),n&&m.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(b*t-3,A*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),p.restore())}},[e,s,t,n,r,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(xh,"SceneCanvas");function Ah({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",i=e?.src??null;return g("div",{className:"cs-v-ingame",children:[g("figure",{children:[g("div",{className:"cs-v-gcard",children:[i?a("img",{alt:"",
src:i}):a("span",{className:"cs-v-ver-ph"}),g("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,
n?.genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(s=>a("span",{className:"cs-tag",children:s},s))}):null]})]}),a("figcaption",{children:"Games page"})]}),g("figure",{children:[
g("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:i?a("img",{alt:"",src:i}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),g("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),g("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(Ah,"CoverInGame");function la({image:e,sprite:t,tiles:n,flip:r,scale:i,colors:s,under:l=null}){let c=F(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return ke(()=>{let p=c.current,f=p?.getContext?.("2d");if(!f||!e)return;
p.width=d*i,p.height=u*i,f.imageSmoothingEnabled=!1,f.clearRect(0,0,p.width,p.height);let m=or(e,s);l&&(f.globalAlpha=.28,Ir(f,m,l,{flip:r,height:u,left:0,scale:i,top:0,width:d}),f.globalAlpha=1),Ir(f,
m,n,{flip:r,height:u,left:0,scale:i,top:0,width:d})},[e,n,l,r,i,s?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}o(la,"SpriteFrameCanvas");var Ss=[1,2,3,4,6,8,12,16];function yh(e){let[t,n]=M({width:0,height:0});return ke(()=>{let r=e.current;if(!r)return;let i=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");if(i(),typeof ResizeObserver>
"u")return;let s=new ResizeObserver(i);return s.observe(r),()=>s.disconnect()},[]),t}o(yh,"useBoxSize");function wh(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let i=Math.min((e.width-r)/t,(e.
height-r)/n);return i>=1?Math.min(16,Math.floor(i)):Math.max(.1,i)}o(wh,"fitScale");function vh({image:e,scale:t,grid:n,gridSize:r=[8,8],area:i,onArea:s,picking:l}){let c=F(null),d=e?e.naturalWidth:0,
u=e?e.naturalHeight:0,p=o(f=>{let m=f.currentTarget.getBoundingClientRect();return{x:Math.max(0,Math.min(d,Math.round((f.clientX-m.left)/t))),y:Math.max(0,Math.min(u,Math.round((f.clientY-m.top)/t)))}},
"point");return g("div",{className:`cs-v-canvas${l?" picking":""}`,onPointerDown:l?f=>{f.currentTarget.setPointerCapture?.(f.pointerId),c.current=p(f),s({x:c.current.x,y:c.current.y,w:0,h:0})}:void 0,
onPointerMove:l?f=>{if(!c.current)return;let m=p(f);s({x:Math.min(m.x,c.current.x),y:Math.min(m.y,c.current.y),w:Math.abs(m.x-c.current.x),h:Math.abs(m.y-c.current.y)})}:void 0,onPointerUp:l?()=>{c.current=
null,s(f=>f&&f.w>=2&&f.h>=2?f:null)}:void 0,style:{height:`${u*t}px`,width:`${d*t}px`},children:[e?a(ff,{frame:{x:0,y:0,w:d,h:u},image:e,scale:t}):null,n&&t>=2?a("span",{"aria-hidden":!0,className:"cs\
-v-grid",style:{backgroundSize:`${r[0]*t}px ${r[1]*t}px`}}):null,i?a("span",{"aria-hidden":!0,className:"cs-v-area",style:{height:`${i.h*t}px`,left:`${i.x*t}px`,top:`${i.y*t}px`,width:`${i.w*t}px`},children:a(
"em",{children:`${i.w}×${i.h} at ${i.x}, ${i.y}`})}):null]})}o(vh,"ImageStage");function kh({area:e,children:t,kind:n,picking:r,running:i,shownView:s,stageRef:l,working:c,playback:d,scenePicker:u}){let p=F(null),{animation:f,animations:m,colors:h,frame:b,frames:A,image:x,onion:K,
playing:w,setAnimationIndex:E,setFrame:v,setOnion:S,setPlaying:N,sprite:R}=d,{scene:C,scenes:B,setSceneIndex:T}=u,O=[];return s==="Animation"&&m.length&&O.push(a("div",{className:"cs-v-float tl",children:m.
map((k,y)=>a("button",{"aria-pressed":k===f,className:`cs-v-chip${k===f?" on":""}`,onClick:o(()=>E(y),"onClick"),type:"button",children:k.name},k.slot))},"anims"),g("div",{className:"cs-v-float tr",children:[
a("button",{"aria-label":w?"Pause":"Play",className:"cs-v-chip",onClick:o(()=>N(k=>!k),"onClick"),type:"button",children:a(G,{name:w?"debug-pause":"play",size:12})}),a("span",{className:"cs-v-chip qui\
et",title:"The speed the game plays it at",children:R?.animSpeed!=null&&Number(R.animSpeed)<255?`${Math.round(60/(Number(R.animSpeed)+1)*10)/10} fps`:"Not animated in game"}),a("button",{"aria-pressed":K,
className:`cs-v-chip${K?" on":""}`,onClick:o(()=>S(k=>!k),"onClick"),type:"button",children:"Onion skin"})]},"play"),A.length>1?a("div",{className:"cs-v-float bottom",children:A.map((k,y)=>a("button",
{"aria-label":`Frame ${y+1}`,"aria-pressed":y===b,className:`cs-v-frame${y===b?" on":""}`,onClick:o(()=>{N(!1),v(y)},"onClick"),type:"button",children:a(la,{colors:h,flip:f.flip,image:x,scale:Math.max(
1,Math.floor(36/Math.max(R.canvasWidth,R.canvasHeight))),sprite:R,tiles:k})},y))},"frames"):null),s==="In game"&&n!=="cover"&&B.length&&O.push(g("div",{className:"cs-v-float tl",children:[...B.map((k,y)=>a(
"button",{"aria-pressed":k===C,className:`cs-v-chip${k===C?" on":""}`,onClick:o(()=>T(y),"onClick"),type:"button",children:k.name},k.id??y))]},"scenes"),a("span",{className:"cs-v-float br cs-v-chip qu\
iet",children:"As the scene starts, from the project files"},"note")),r&&!e&&O.push(a("span",{className:"cs-v-float bottom cs-v-chip quiet",children:"Drag on the picture to mark the area to change"},"\
hint")),c&&O.push(g("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:i?`${se}: ${wt(i)[0]}`:`${se} is working on it`})]},"working")),g("div",{className:`c\
s-v-stage${n==="sprite"&&s!=="In game"?" checker":""}`,children:[a("div",{className:`cs-v-scroll${r?"":" pannable"}`,onPointerDown:o(k=>{let y=l.current;r||k.button!==0||!y||y.scrollWidth<=y.clientWidth&&
y.scrollHeight<=y.clientHeight||(p.current={x:k.clientX,y:k.clientY,left:y.scrollLeft,top:y.scrollTop},y.setPointerCapture?.(k.pointerId))},"onPointerDown"),onPointerMove:o(k=>{let y=l.current;p.current&&
y&&(y.scrollLeft=p.current.left-(k.clientX-p.current.x),y.scrollTop=p.current.top-(k.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"\
cs-v-stage-in",children:t})}),...O]})}o(kh,"StageViewport");function Kh({ctx:e,assets:t,index:n,onIndex:r,onClose:i,onSend:s,opener:l,chat:c,root:d,game:u,stored:p,turns:f}){let m=t[n],h=m?.path??null,[b,A]=M(0),x=c?.lastAssetChange,[K,w]=M(()=>({last:x,byPath:new Map}));
x&&K.last!==x&&w({last:x,byPath:new Map(K.byPath).set(x.path,x)});let E=K.byPath.get(h),v=gh(h,b,E),S=Ut(h,m?.version),N=uh({path:h,original:m?.version,edit:E,info:v,root:d,canRestore:o(()=>!Lc(Ke.get()[p]),
"canRestore"),onRefresh:o(()=>A(Z=>Z+1),"onRefresh")}),{state:R,loaded:C,shownNumber:B}=N,T=ec(C?.dataUrl),O=v?.kind??(C?.sprite?"sprite":S.asset?.kind)??"image",k=v?.sprite??null,y=pe(()=>lf(k),[k]),
I=v?.scenes??[],D=O==="cover"?["Image","In game"]:O==="sprite"?[...y.length?["Animation"]:[],"Sheet",...I.length?["In game"]:[]]:O==="background"&&I.length?["Image","In game"]:["Image"],[W,L]=M(null),
Q=D.includes(W)?W:D[0],[te,H]=M("Details"),[re,J]=M("fit"),[ie,ce]=M(!1),[ye,ee]=M(null),[Pe,z]=M(!0),[ne,$]=M(0),[V,de]=M(0),[Te,Me]=M(!0),[Ce,we]=M(!1),[St,Re]=M(0),Ve=F(null),Nt=yh(Ve),Jt=F(null),wr=pe(
()=>T?mf(T,32):[],[T]),Wt=pe(()=>hh(T,O,v),[T,O,v]),Bt=k?.name||C?.sprite?.name||C?.name||it(h??""),hn=y[Math.min(ne,Math.max(0,y.length-1))]??null,Qe=hn?.frames??[],ot=zi(k?.animSpeed),je=Pe?v?.palette?.
colors:null,Ct=c?.assetChange,Rt=Ct?.path===h,vr=N.restoring||!jc(c),Ln=[...new Set(t.filter(Z=>Z.path===h&&Z.ask).map(Z=>Z.ask))];U(()=>{L(null),ee(null),de(0),$(0),Re(0),J("fit")},[h,m?.version]),U(
()=>de(0),[ne]),U(()=>{if(!y.length)return;let Z=y.findIndex(fe=>/walk|run|moving/i.test(fe.name)&&fe.frames.length>1);$(Z===-1?Math.max(0,y.findIndex(fe=>fe.frames.length>1)):Z)},[y]),U(()=>{if(Q!=="\
Animation"||!Te||Qe.length<2)return;let Z=setInterval(()=>de(fe=>(fe+1)%Qe.length),ot);return()=>clearInterval(Z)},[Q,Te,Qe.length,ot]),U(()=>{te!=="Change"&&ee(null)},[te]),ke(()=>{let Z=l??document.
activeElement,fe=Jt.current;return fe?.focus({preventScroll:!0}),()=>{let bt=document.activeElement;Z?.isConnected&&(fe?.contains(bt)||bt===document.body)&&Z.focus({preventScroll:!0})}},[l]);let zt=I[Math.
min(St,Math.max(0,I.length-1))]??null,Yn=T?.naturalWidth??0,Hn=T?.naturalHeight??0;Q==="Animation"&&k?(Yn=k.canvasWidth,Hn=k.canvasHeight):Q==="In game"&&zt&&(Yn=(Number(zt.width)||20)*8,Hn=(Number(zt.
height)||18)*8);let Vn=wh(Nt,Yn,Hn,Q==="Animation"?140:48),gt=re==="fit"?Vn:re,Le=Q!=="In game"||O!=="cover";if(U(()=>{let Z=o(fe=>{let bt=/^(TEXTAREA|INPUT|SELECT)$/.test(fe.target?.tagName??"");if(fe.
key==="Escape")fe.preventDefault(),ye?ee(null):i();else{if(bt)return;fe.key==="ArrowRight"&&t.length>1?(fe.preventDefault(),r((n+1)%t.length)):fe.key==="ArrowLeft"&&t.length>1?(fe.preventDefault(),r((n-
1+t.length)%t.length)):(fe.key===","||fe.key===".")&&Q==="Animation"&&Qe.length>1?(fe.preventDefault(),Me(!1),de(Ze=>(Ze+(fe.key==="."?1:Qe.length-1))%Qe.length)):fe.key===" "&&Q==="Animation"&&!fe.target?.
closest?.("button")?(fe.preventDefault(),Me(Ze=>!Ze)):fe.key==="+"||fe.key==="="?J(Ze=>Ss.find(We=>We>(Ze==="fit"?gt:Ze))??16):fe.key==="-"&&J(Ze=>[...Ss].reverse().find(We=>We<(Ze==="fit"?gt:Ze))??1)}},
"onKey");return window.addEventListener("keydown",Z),()=>window.removeEventListener("keydown",Z)},[ye,t.length,gt,Qe.length,n,i,r,Q]),U(()=>{let Z=Ve.current;if(!Z||!Le)return;let fe=o(bt=>{bt.preventDefault(),
J(Ze=>{let We=Ze==="fit"?gt:Ze;return bt.deltaY<0?Ss.find(xn=>xn>We)??16:[...Ss].reverse().find(xn=>xn<We)??1})},"onWheel");return Z.addEventListener("wheel",fe,{passive:!1}),()=>Z.removeEventListener(
"wheel",fe)},[Le,gt]),!m)return null;let vt=o(async()=>{if(!await e.os?.revealPath?.(h).catch(()=>!1)){let fe=await e.os?.writeClipboard?.(h).catch(()=>!1);P.notify({kind:"info",message:fe?"The file i\
s on the computer running Hermes. Its path is copied.":h})}},"reveal"),Mt=o(async()=>{try{let Z=await(await fetch(C.dataUrl)).blob();await navigator.clipboard.write([new ClipboardItem({[Z.type]:Z})]),
P.notify({kind:"success",message:"Image copied"})}catch{let Z=await e.os?.writeClipboard?.(h).catch(()=>!1);P.notify({kind:"info",message:Z?"The image could not be copied, so its path was.":"The image\
 could not be copied."})}},"copyImage"),gn=o(async Z=>{let fe=await e.os?.writeClipboard?.(Z).catch(()=>!1);P.notify({kind:fe?"success":"info",message:fe?`${Z} copied`:Z})},"copyColour"),bn=Rt?f.findLast(
Z=>Z.user?.assetChange===Ct):null,X=bn?Hi(bn,d).steps.slice(-6):[],ue=X.find(Z=>Z.state==="running")??null,Ne=te==="Change"&&(Q==="Image"||Q==="Sheet")&&!Rt,Se;if(R==="loading"||!T&&R!=="none")Se=a("s\
pan",{className:"cs-b-th lg loading"});else if(!T)Se=a("p",{className:"cs-small",children:"This picture could not be loaded."});else if(Q==="Animation"&&hn){let Z=Qe[Math.min(V,Qe.length-1)]??[],fe=Ce&&
Qe.length>1?Qe[(V+Qe.length-1)%Qe.length]:null;Se=a(la,{colors:je,flip:hn.flip,image:T,scale:gt,sprite:k,tiles:Z,under:fe})}else if(Q==="In game"&&O==="cover")Se=a(Ah,{game:u,image:T});else if(Q==="In\
 game"&&zt)Se=a(xh,{highlight:O==="sprite"?k?.id:null,refresh:b,scale:gt,scene:zt});else{let Z=O==="sprite"&&je?or(T,je):null;Se=a(vh,{area:ye,grid:ie,gridSize:O==="sprite"?[8,16]:[8,8],image:Z&&Z!==T?
cf(Z,T):T,onArea:ee,picking:Ne,scale:gt})}return a("div",{className:"cs-b-dim",onClick:i,children:g("div",{"aria-label":`${Bt}, ${Yc[O]??"Image"}`,"aria-modal":"true",className:"cs-v",onClick:o(Z=>Z.stopPropagation(),
"onClick"),ref:Jt,role:"dialog",tabIndex:-1,children:[g("div",{className:"cs-v-top",children:[a("span",{className:"cs-eyebrow",children:Yc[O]??"Image"}),a("b",{className:"cs-v-name",title:h,children:Bt}),
a("span",{className:"cs-faint cs-b-ell",title:h,children:[v?.relative??C?.relative??C?.name??"",C?`${C.width}×${C.height}`:"",O==="sprite"&&k?`${y.length} ${y.length===1?"animation":"animations"} of ${k.
canvasWidth}×${k.canvasHeight}`:"",B?`v${B}`:""].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),D.length>1?a("div",{className:"cs-v-seg",role:"tablist",children:D.map(Z=>a("button",{"\
aria-selected":Z===Q,className:Z===Q?"on":"",onClick:o(()=>L(Z),"onClick"),role:"tab",type:"button",children:Z},Z))}):null,Le?g("div",{className:"cs-v-zoom",children:[a("button",{className:`cs-v-chip${re===
"fit"?" on":""}`,onClick:o(()=>J("fit"),"onClick"),title:"Fit (the biggest whole zoom that fits)",type:"button",children:"Fit"}),...[1,2,3,4,8].map(Z=>a("button",{className:`cs-v-chip${re===Z?" on":""}`,
onClick:o(()=>J(Z),"onClick"),type:"button",children:`${Z}×`},Z)),Q==="Image"||Q==="Sheet"?a("button",{"aria-pressed":ie,className:`cs-v-chip${ie?" on":""}`,onClick:o(()=>ce(Z=>!Z),"onClick"),title:O===
"sprite"?"8×16 tile grid":"8×8 tile grid",type:"button",children:a(G,{name:"symbol-numeric",size:12})}):null]}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:i,type:"button",children:a(
G,{name:"close",size:14})})]}),g("div",{className:"cs-v-body",children:[a(kh,{area:ye,kind:O,picking:Ne,running:ue,shownView:Q,stageRef:Ve,working:Rt,playback:{animation:hn,animations:y,colors:je,frame:V,
frames:Qe,image:T,onion:Ce,playing:Te,setAnimationIndex:$,setFrame:de,setOnion:we,setPlaying:Me,sprite:k},scenePicker:{scene:zt,scenes:I,setSceneIndex:Re},children:Se}),g("div",{className:"cs-v-side",
children:[a("div",{className:"cs-v-tabs",role:"tablist",children:["Details","Change"].map(Z=>g("button",{"aria-selected":te===Z,className:te===Z?"on":"",onClick:o(()=>H(Z),"onClick"),role:"tab",type:"\
button",children:[Z,Z==="Change"&&Rt?a("span",{className:"cs-b-spin"}):null]},Z))}),g("div",{className:"cs-v-pane",children:[te==="Details"?a(fh,{asset:m,checks:Wt,copyColour:gn,gameColours:Pe,info:v,
kind:O,palette:wr,setGameColours:z,version:N,restoreBlocked:Lc(c)}):null,a(mh,{active:te==="Change",area:ye,asks:Ln,change:Rt?Ct:null,disabled:vr,image:T,kind:O,loaded:C,name:Bt,onArea:ee,onSend:s,path:h,
progress:X,shownView:Q,version:N},h)]})]})]}),g("div",{className:"cs-v-foot",children:[a(ph,{path:h,version:N,working:Rt}),a("span",{className:"cs-grow"}),t.length>1?a("span",{className:"cs-faint cs-v\
-nav",children:`← → other pictures · ${n+1} of ${t.length}`}):null,g(q,{onClick:o(()=>{vt()},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"folder-opened",size:13}),"Show in folder"]}),
C?g(q,{onClick:o(()=>{Mt()},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"copy",size:13}),"Copy image"]}):null]})]})})}o(Kh,"AssetViewer");var A1={added:"+",changed:"~",removed:"−"};function Eh(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),i=r&&(ho(r)?r:go(t,r));return i?{path:i,version:n,kind:Mn(i),step:e.text}:null}o(Eh,"changeImage");
function Sh(e,t){let n=Qi(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),i=(e.report?.changes??[]).map(p=>({...p,image:Eh(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),s=i.find(p=>p.kind!==
"removed"&&/\.(png|gif|jpe?g|webp)$/i.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...i.filter(p=>p.kind==="changed"&&p.image).
map(p=>p.image.path),...n.map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([s,...n.map(p=>p.path)])].filter(p=>p&&!i.some(f=>f.image?.path===p)).slice(0,6);return{
changes:[...i,...d.map(p=>({kind:"changed",text:it(p),unlisted:!0,image:Eh({asset:p,text:it(p)},t,c)}))],edited:l,primary:s}}o(Sh,"buildCardArt");function y1({path:e,from:t,to:n,actions:r,alone:i=!1,onOpen:s,
onSend:l}){let c=t?`reply:${t}`:null,d=n?`reply:${n}`:null,u=rr(t?e:null,c),p=rr(e,d),f=Fe(Kt),[m,h]=M(null),b=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!b&&!i)return null;let A=p.asset.sprite?.
name||p.asset.name,x=o(async()=>{h("busy");try{let E=await Oe(oi,{path:e,root:f,version:u.asset.versionId},2e4);if(!E?.ok)throw new Error(E?.error??"It could not be put back.");bo(e,E.path),h("undone")}catch(E){
h(null),P.notify({kind:"error",message:`Could not undo ${A}: ${le(E).message}`})}},"undo"),K=o((E,v,S)=>a("button",{"aria-label":b?`Look closer at ${v.toLowerCase()} version of ${A}`:`Look closer at ${A}`,
className:S?"cs-b-ba-side now":"cs-b-ba-side",onClick:o(N=>s?.({path:e,version:S?d:c,kind:Mn(e),step:v},N.currentTarget),"onClick"),type:"button",children:a(Cn,{loaded:E})}),"side"),w=b&&r&&m!=="kept";
return g("div",{className:"cs-b-ba",children:[g("div",{className:"cs-b-ba-pair",children:[b?K(u.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,K(p.
asset,b?"After":A,!0),b?null:a("span",{className:"cs-b-ba-cap",children:A}),w&&m!=="undone"?a(q,{disabled:m==="busy",onClick:o(()=>h("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,
w&&m!=="undone"?a(q,{disabled:m==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),w&&m==="undone"?g("div",{className:"cs-row",children:[
a("span",{className:"cs-small cs-grow",children:`Put back the earlier ${A}. Rebuild to see it in the game.`}),a(q,{onClick:o(()=>l?.(`I put back the earlier version of ${it(e)}. Please build the game \
again.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(y1,"BeforeAfter");function Nh({change:e,onOpen:t}){return g("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-\
b-bc-mark",children:A1[e.kind]??"~"}),e.image?a(fs,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Nh,"ChangeRow");function w1({change:e,onOpen:t}){let{state:n}=rr(e.image.path,
e.image.version);return n==="none"?null:a(Nh,{change:e,onOpen:t})}o(w1,"UnlistedRow");function v1({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?w1:
Nh,{change:n,onOpen:t},r))})}o(v1,"ChangeList");function Bh({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(G,{name:e,size:13})})}o(Bh,"Mark");function Hc({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((i,s)=>g("li",{children:[a(Bh,{icon:e,tone:t}),a("span",{children:i})]},s))})}o(Hc,"Lines");function Do({
heading:e,wide:t=!1,children:n}){return g("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Do,"Section");function Ch({art:e,primary:t,replay:n,play:r,
build:i,parts:s,report:l,at:c,isLast:d,chatBusy:u,onOpenAsset:p,onSend:f,playLabel:m}){let[h,b]=M(!1),A=i?.state==="failed",{changes:x,edited:K}=e,{tested:w,failed:E,untested:v}=Mp(l),S=l?.notes??[],N=l?.
difficulty,R=s.unfinished,C=A?`Build #${i.n} didn’t finish`:l?.title??i?.title??(t?it(t):"Done"),B=l?.summary,T=[...new Set([t,...K])].filter(Boolean),O=[[w.length,"check","ok","play-tested"],[E.length,
"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[S.length,"warning","warn",S.length===1?"note":"notes"]].filter(([y])=>y),k=B||x.length||O.length||N||R||n;return g("div",{className:A?
"cs-b-bc bad":"cs-b-bc","data-build":i?.n??void 0,children:[A?null:r,g("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",children:C}),A?null:g("div",{className:"cs-b-bc-meta",
children:[a("span",{children:[i?`Build #${i.n}`:null,c?ln(c):null].filter(Boolean).join(" · ")}),i?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,R?a("span",{className:"cs-b-bc-unfini\
shed",children:"Unfinished"}):null,m]}),A&&s.buildFailed?a("pre",{className:"cs-b-cmd",children:s.buildFailed}):null,r&&s.note?a("p",{className:"cs-b-bc-note",children:s.note}):null,...T.map(y=>a(y1,{
actions:d&&!u,alone:!i&&y===t,from:s.startedAt,onOpen:p,onSend:f,path:y,to:s.endedAt},y)),O.length?a("ul",{className:"cs-b-bc-counts",children:O.map(([y,I,D,W])=>g("li",{children:[a(Bh,{icon:I,tone:D}),
a("b",{children:y}),a("span",{children:W})]},W))}):null,A&&d&&!u?a("div",{className:"cs-row",children:a(q,{onClick:o(()=>f?.("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"\
outline",children:`Ask ${se} to fix it`})}):null,k?g("button",{"aria-expanded":h,className:"cs-b-link cs-b-bc-more",onClick:o(()=>b(!h),"onClick"),type:"button",children:["Details",a(G,{name:h?"chevro\
n-down":"chevron-right",size:11})]}):null]}),h?g("div",{className:"cs-b-bc-details",children:[B?a("p",{className:"cs-b-bc-sum cs-b-bc-wide",children:B}):null,R?g("div",{className:"cs-b-bc-unfinished-w\
hy cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[R.reason,R.notCurrent,...R.notVerified].filter(Boolean).map((y,I)=>a("p",{children:y},I))]}):null,x.length?a(Do,
{heading:x.every(y=>y.kind==="added")?"Made":"Changed",wide:!0,children:a(v1,{changes:x,onOpen:p})}):null,n?a("div",{className:"cs-b-bc-wide",children:n}):null,w.length?a(Do,{heading:"Play-tested",wide:!0,
children:a(Hc,{icon:"check",lines:w,tone:"ok"})}):null,E.length?a(Do,{heading:"Failed",wide:!0,children:a(Hc,{icon:"close",lines:E,tone:"bad"})}):null,v.length?a(Do,{heading:"Not tested",children:a(Hc,
{icon:"circle-large",lines:v,one:!0})}):null,S.length?a(Do,{heading:"You might notice",children:S.map((y,I)=>a("p",{children:y},I))}):null,N?a(Do,{heading:"Difficulty",children:a("p",{children:N})}):null]}):
null]})}o(Ch,"BuildCard");function Rh({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-steps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>uo(
e,n),"onClick"),type:"button",children:n},n))})}o(Rh,"NextSteps");function Mh({frames:e,onOpen:t}){let[n,r]=M(0),[i,s]=M(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Ut(c.path,c.version),u=l===e.length-1;return U(()=>{if(!i||d==="loading")return;if(d==="none"){s(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):s(!1)},350);return()=>clearTimeout(p)},[i,l,e.length,d]),g("div",{className:"cs-b-replay",children:[a(fs,{asset:c,onOpen:t,size:"lg"}),g("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?g("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(p=>{s(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),g("button",{className:"cs-b-link",onClick:o(()=>{!i&&u&&r(0),s(!i)},"onClick"),type:"button",children:[a(G,{name:i?"debug-pause":"play",size:12}),i?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
o(Mh,"FrameReplay");function Ph({helper:e,now:t}){let n=Pn(e,t),r=lm(e),i=[e.model?["Model",nt(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",ir(n)]:null].filter(Boolean);return g("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),i.length?a("dl",{children:i.flatMap(([s,l])=>[a("dt",{children:s},`t${s}`),a("dd",{children:l},`d${s}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Ph,"HelperCard");function ca({helper:e,now:t,selected:n=!1,onOpen:r=null,card:i=!0,title:s=e.title,line:l=am(e),time:c=null}){let[d,u]=M(!1),p=ea[e.status];return g("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>u(
!0),"onMouseEnter"),onMouseLeave:o(()=>u(!1),"onMouseLeave"),children:[g("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>u(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>u(!0),
"onFocus"),type:"button",children:[a(Ur,{model:e.model,status:e.status}),g("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:s}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??ir(Pn(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
G,{name:"chevron-right",size:12})})]}),d&&i?a(Ph,{helper:e,now:t}):null]})}o(ca,"HelperRow");function k1({helpers:e}){let t=o(i=>e.filter(s=>s.status===i).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([i])=>i).map(([i,s])=>`${i}\
 ${s}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?g("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(k1,"Summary");function Th({helpers:e,stored:t,picked:n=null}){
let[r,i]=M(!1),s=e.some(d=>d.status==="working"),l=an(s),c=e.map(d=>a(ca,{helper:d,now:l,onOpen:o(()=>Ri(t,d),"onOpen"),selected:d===n},d.key));return g("div",{className:"cs-b-hp-group","data-settled":s?
void 0:"true",children:e.length===1?c:[g("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>i(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(Ur,{model:d.model,status:d.status},d.key))}),g("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(k1,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:ir(cm(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(G,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Th,"HelperGroup");function Oh({notice:e,at:t,stored:n}){let i=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(ca,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:i,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Ri(n,e.helper):null,time:ln(t),title:i})})}o(Oh,"HelperNotice");function Ih({helpers:e,stored:t}){let[n,r]=M(!1),i=e.map(l=>l.id).filter(Boolean),s=o(async()=>{r(!0);try{await Oi(t,i)}finally{r(!1)}},"stop");return g("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),i.length?a(q,{disabled:n,onClick:o(()=>{s()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Ih,"HelperWaiting");function da({since:e}){let t=an(!!e);return e?Ao(t-e):""}o(da,"Elapsed");var ua=/\s*\((recommended|suggested)\)\s*$/i;function K1({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[i,s]=M({}),[l,c]=M({}),[d,u]=M(!1),p=r.every(b=>i[b.qid]),f=o((b,A)=>s(x=>({...x,[b]:A})),"pick"),m=F(null);U(()=>{let b=o(A=>{let x=A.target;if(A.metaKey||A.ctrlKey||A.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let K=Number(A.key),w=r.find(v=>!i[v.qid])??r[r.length-1],E=Array.isArray(w?.choices)?w.choices:[];K>=1&&K<=E.length&&(A.preventDefault(),f(w.qid,E[K-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[i]);let h=o(async()=>{u(!0);try{await Ll(e,t,i)}finally{u(!1)}},"send");return g("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((b,A)=>g("div",{className:"cs-b-q",children:[g("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${A+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,K)=>{let w=ua.test(x),E=x.replace(ua,"");return g("button",{"aria-pressed":i[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>f(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:K+1}),a("span",{className:"cs-grow",children:E}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let K=x.target.value;c(w=>({...w,[b.qid]:K})),f(b.qid,K.trim()?K:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),g("div",{className:"cs-row",children:[a(q,{disabled:!p||d,onClick:o(()=>{h()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${se} is waiting for you`}),a(q,{onClick:o(()=>Or(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(K1,"BuildQuestions");function Dh({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",i=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(s=>ds[s]);return g("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[g("div",{className:"cs-row",children:[a(G,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${se} needs your OK`:`${se} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?g("div",{className:"cs-row",children:[...i.map(s=>a(q,
{onClick:o(()=>{Ll(e,t,s)},"onClick"),size:"sm",variant:s==="deny"?"ghost":"outline",children:ds[s]},s)),a("span",{className:"cs-grow"}),a(q,{onClick:o(()=>Or(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(K1,{item:t,stored:e})]})}o(Dh,"BuildPromptCard");var E1=[];function S1({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":"cs-b-tool cs-b-note",children:g("div",{className:"cs-b-tool-line cs-b-said",children:[
a("span",{className:"cs-b-ico",children:a(G,{name:t?"ellipsis":"comment",size:12})}),t?a("span",{className:"cs-b-said-text",children:e.text.trim()}):a(sr,{featuredPaths:E1,item:e,onOpenAsset:r,root:n})]})})}
o(S1,"Said");function N1({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return g("div",{className:"cs-b-tool","data-state":"done",children:[
g("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(G,{name:"check",size:12})}),a("span",{className:"cs-b-tool-name",children:e.kind==="approval"?"You answered an a\
pproval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).replace(ua,"")},r))}):null]})}o(N1,"Answered");function Uh({
at:e,since:t,children:n}){return g("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Ao(e-t):""}),n]})}o(Uh,"TraceRow");function B1({assets:e,max:t=4}){let n=e.slice(
-t);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:n.map(r=>a("span",{className:"cs-b-stack-i",children:a(uf,{asset:r})},`${r.path}#${r.version}`))})}o(B1,"AssetStack");function qh({
parts:e,live:t,startedAt:n,endedAt:r,status:i,root:s,onOpenAsset:l}){let c=to(),[d,u]=M(null),p=d?.live===t?d.shown:t,f=e.steps.length,m=t?Date.now()-4e3:null,h=t?a("i",{className:"cs-b-spin"}):a(G,{name:i===
"interrupted"?"debug-stop":i==="error"?"error":"check",size:12}),b=n&&r?xo(r-n):null,A=t?e.running?wt(e.running)[0]:"Working…":i==="interrupted"?"Stopped":null,x=f?`${f} ${f===1?"step":"steps"}`:t?null:
e.entries.every(E=>E.type==="thought")?"Thought":"Activity",K=new Map;for(let E of e.assets){let v=K.get(E.version)??[];v.push(E),K.set(E.version,v)}let w=Qi(e,s);return g("div",{className:`cs-b-wk${t?
" live":""}`,"data-open":p?"true":"false",children:[g("div",{className:"cs-b-wk-row",children:[g("button",{"aria-expanded":p,title:p?"Hide steps":"Show steps",className:"cs-b-wk-head",onClick:o(()=>u(
{live:t,shown:!p}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${i??""}`,children:h}),A?a("b",{children:A}):null,x?a("span",{children:x}):null,t?a("span",{className:"cs-b-dur",children:a(
da,{since:n})}):b?a("span",{className:"cs-b-dur",children:b}):null,a(G,{name:p?"chevron-down":"chevron-right",size:12})]}),w.length&&!p?g("button",{"aria-label":`See the ${w.length===1?"picture":`${w.
length} pictures`} this made`,className:"cs-b-wk-assets",id:c,onClick:o(E=>l?.(w[0],E.currentTarget),"onClick"),type:"button",children:[a(B1,{assets:w}),a("span",{children:`${w.length} ${w.length===1?
"asset":"assets"}`})]}):null]}),p&&e.entries.length?a("div",{className:"cs-b-wk-body",children:e.entries.map((E,v)=>E.type==="step"?a(Uh,{at:E.tool.startedAt,since:n,children:a(Yi,{assets:K.get(E.tool.
id)??[],freshFrom:m,named:!0,onOpenAsset:l,tool:E.tool})},E.tool.id??`step${v}`):a(Uh,{at:E.item.at,since:n,children:E.type==="asked"?a(N1,{item:E.item}):a(S1,{item:E.item,onOpenAsset:l,root:s,thought:E.
type==="thought"})},`${E.type}${v}`))}):null]})}o(qh,"Worked");function Gh({user:e,notice:t=null,stored:n}){return e.notice?a(Oh,{at:e.at,notice:t??e.notice,stored:n}):g("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(qi,{item:r},$n(r)))}):null,a("span",{children:e.text})]})}o(Gh,"UserMessage");function C1({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:i,latestBuild:s,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:f,onPlay:m,onClosePlayer:h,onFrame:b,onOpenAsset:A,onSend:x,isLast:K,helpers:w=null,pickedHelper:E=null}){let v=w?.helpers??[],S=Pf(Hi(e,d),w?.stepIds??
[]),N=v.filter(V=>V.status==="working"&&(V.waited||!t)),R=e.user,C=S.end,B=C?.at??null,T=t||e.items.length>0,O=R?.at??C?.startedAt??null,k=S.entries.length>0||t,y=C?.status==="complete"&&l?.state==="f\
ailed"?"error":C?.status??null,I=S.report,D=!t&&(l||I),W=t?null:Sh(S,d),L=l?.state==="failed"?null:W?.primary,Q=S.frames,te=Q.at(-1)??null,H=[...S.assets];for(let V of[...Q,...ms(S.replies,d),...W?.changes.
map(de=>de.image)??[]])V&&!H.some(de=>de.path===V.path&&de.version===V.version)&&H.push(V);R?.text&&H.forEach((V,de)=>{H[de]={...V,ask:R.text}});let re=F(null);re.current={assets:H,ask:R?.text};let J=be(
(V,de)=>{let{assets:Te,ask:Me}=re.current,Ce=Te.findIndex(we=>we.path===V.path&&we.version===V.version);Ce===-1?A([...Te,{...V,ask:Me}],Te.length,de):A(Te,Ce,de)},[A]),ie=f&&!i,ce=!t&&l?.state!=="fail\
ed"&&!L&&te?a(Mh,{frames:Q,onOpen:J}):null,ye=L?l?[]:[L]:ce?Q.map(V=>V.path):[],ee=null,Pe=null;s&&c?i?Pe=D?a("span",{children:`Playable again when ${se} finishes`}):null:ie?ee=a(Io,{build:l,ctx:u,game:c,
note:S.note,onClose:h,onFrame:b,report:I,stored:p},`player:${c.id}`):Tn(c)?ee=a(qr,{game:c,onPlay:m,state:"ready"}):ee=a(qr,{game:c,state:"unplayable"}):l?.state==="built"&&!t&&(Pe=a("span",{children:"\
Earlier build"}));let z=ie||D||L?null:ee,ne=D||L?a(Ch,{art:W,primary:L,replay:ce,play:ie?null:ee,at:B,build:l,chatBusy:i,isLast:K,onOpenAsset:J,onSend:x,parts:{...S,startedAt:O??null,endedAt:C?.at??null},
playLabel:Pe,report:I}):ce,$=S.outro.map((V,de)=>a(sr,{item:V,featuredPaths:ye,onOpenAsset:J,root:d},`o${de}`));return g("div",{className:"cs-b-turn-body",children:[R?a(Gh,{notice:w?.notice,stored:p,user:R}):
null,...e.items.filter(V=>V.kind==="user"&&V.followup).map((V,de)=>a(Gh,{user:V},V.submission??`followup${de}`)),T?g("div",{className:"cs-b-her",children:[R?.model&&r&&(R.model!==r.model||(R.effort??"")!==
(r.effort??""))?a("div",{className:"cs-b-who",children:`${nt(R.model).name}${R.effort?` · ${ji(R.effort)}`:""}`}):null,...S.intro.map((V,de)=>a(sr,{item:V,featuredPaths:ye,onOpenAsset:J,root:d},`i${de}`)),
k?a(qh,{endedAt:C?.at??null,live:t,onOpenAsset:J,parts:S,root:d,startedAt:O??n??(t?Date.now():null),status:y},"worked"):null,v.length?a(Th,{helpers:v,picked:E,stored:p},"helpers"):null,N.length?a(Ih,{
helpers:N,stored:p},"waiting"):null,...$,ne,ie?ee:null,z&&S.note?g("div",{className:"cs-b-bc",children:[z,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:S.note})})]}):
z,...S.errors.map((V,de)=>g("div",{className:"cs-b-card bad",children:[g("div",{className:"cs-row",children:[a(G,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"c\
s-small",children:V.text}),K&&!i&&V.resend?a("div",{className:"cs-row",children:a(q,{onClick:o(()=>x(V.resend.text,V.resend.shown,V.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"\
Try again"})}):null]},`e${de}`)),S.buildFailed&&!t&&!D?g("div",{className:"cs-b-card bad",children:[g("div",{className:"cs-row",children:[a(G,{name:"error",size:14}),a("b",{children:"The build failed"})]}),
a("p",{className:"cs-small",children:S.buildFailed}),K&&!i?a("div",{className:"cs-row",children:a(q,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"o\
utline",children:`Ask ${se} to fix it`})}):null]}):null,C?.status==="interrupted"&&K&&!i?g("div",{className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the l\
ast build still plays."}),a(q,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,K&&!i&&!t?a(Rh,{stored:p,suggestions:I?.suggestions}):
null]}):null]})}o(C1,"TurnBody");function R1(e){let{turn:t,build:n,isLast:r,live:i,expanded:s,onToggleBuild:l,playerOpen:c,chatBusy:d,game:u,onPlay:p}=e,f=!!(n&&!r),m=c&&!d,h=!f||s||m,b=o(()=>{m&&e.onClosePlayer(),
(!m||s)&&l(t.key)},"toggle");return g("section",{className:"cs-b-turn","data-history":f||void 0,"data-live":i||void 0,"data-turn":t.key,children:[f?g("div",{className:"cs-b-history",children:[g("butto\
n",{"aria-expanded":h,className:"cs-b-history-row",onClick:b,type:"button",children:[a("span",{className:"cs-b-history-number",children:`#${n.n}`}),a("span",{className:"cs-b-history-title",children:n.
title}),n.state==="failed"?a("span",{className:"cs-b-history-failed",children:"Failed"}):null,n.state==="unknown"?a("span",{className:"cs-faint",children:"Outcome unknown"}):null,a(G,{name:h?"chevron-\
down":"chevron-right",size:12})]}),!h&&!d&&Tn(u)?a("button",{className:"cs-b-link cs-b-history-play",onClick:p,type:"button",children:sh(u,n)?`Play build #${n.n}`:"Play"}):null]}):null,h?a(C1,{...e}):
null]})}o(R1,"TurnView");var M1=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Wh=ni(R1,(e,t)=>M1(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===
t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===
t.isLast&&e.expanded===t.expanded&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===
t.onFrame&&e.onOpenAsset===t.onOpenAsset);var pa=40;function zh({ctx:e,chat:t,stored:n,game:r,playerOpen:i,onPlay:s,onClosePlayer:l,onFrame:c,onSend:d,empty:u,focusTurn:p=null,onFocusHandled:f}){let m=t?.items??[],h=pe(()=>yo(m),[m]),b=F(new Map),
A=pe(()=>{let z=new Map;for(let ne of Vi(h)){let $=JSON.stringify(ne),V=b.current.get(ne.key),de=V&&V.sig===$?V.build:ne;b.current.set(ne.key,{sig:$,build:de}),z.set(ne.index,de)}return z},[h]),x=F(new Map),
K=pe(()=>{let z=new Map;for(let[ne,$]of Zi(h,t?.helpers)){let V=JSON.stringify($),de=x.current.get(ne);x.current.set(ne,de&&de.sig===V?de:{sig:V,bundle:$}),z.set(ne,x.current.get(ne).bundle)}return z},
[h,t?.helpers]),w=oe(po),E=pe(()=>w?.stored===n?Ji(K,w):null,[K,w,n]),v=Fe(Kt),S=F(null),N=F(!0),[R,C]=M(!1),[B,T]=M(pa),[O,k]=M(null),[y,I]=M(()=>new Set),D=be(z=>{N.current=!1,I(ne=>{let $=new Set(ne);
return $.has(z)?$.delete(z):$.add(z),$})},[]),W=!!t?.busy;ke(()=>{N.current=!0,T(pa),C(!1),k(null)},[n]);let L=F(null);ke(()=>{let z=S.current;z&&(L.current!=null?(z.scrollTop=z.scrollHeight-L.current,
L.current=null):N.current?z.scrollTop=z.scrollHeight:C(!0))},[m,t?.queued,B]),U(()=>{let z=S.current,ne=z?.firstElementChild;if(!ne||typeof ResizeObserver!="function")return;let $=new ResizeObserver(()=>{
N.current&&L.current==null&&(z.scrollTop=z.scrollHeight)});return $.observe(ne),()=>$.disconnect()},[n]);let Q=o(()=>{let z=S.current;if(!z)return;let ne=z.scrollHeight-z.scrollTop-z.clientHeight<64;N.
current=ne,ne&&R&&C(!1)},"onScroll"),te=o(()=>{let z=S.current;N.current=!0,C(!1),z?.scrollTo?.({behavior:"smooth",top:z.scrollHeight})},"jump"),[H,re]=M(null);U(()=>{if(!p)return;let z=h.findIndex($=>$.
key===p.key);if(z===-1)return;if(z<h.length-B){T(h.length-z);return}if(A.has(z)&&z<h.length-1&&!y.has(p.key)){N.current=!1,I($=>new Set($).add(p.key));return}let ne=S.current?.querySelector?.(`[data-t\
urn="${p.key}"]`);ne&&(f(null),N.current=!1,ne.scrollIntoView?.({behavior:"smooth",block:"start"}),re({node:ne}))},[p,B,y,A,h,f]),U(()=>{if(!H)return;let{node:z}=H;z.setAttribute("data-flash","true");
let ne=setTimeout(()=>z.removeAttribute("data-flash"),1600);return()=>{clearTimeout(ne),z.removeAttribute("data-flash")}},[H]);let J=be((z,ne,$)=>k({assets:z,index:ne,opener:$}),[]),ie=pe(()=>{for(let z=h.
length-1;z>=0;z-=1)if(Bf(h[z]))return z;return-1},[h]),ce=Math.max(0,h.length-B),ye=h.length-1,ee=pe(()=>{let z=[],ne=null;return h.forEach(($,V)=>{z[V]=ne,$.user?.model&&(ne={model:$.user.model,effort:$.
user.effort??""})}),z},[h]),Pe=_i(t);return a(gs.Provider,{value:Pe,children:g("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:Q,ref:S,children:g("div",{className:"cs-b-\
col",children:[ce>0?a("div",{className:"cs-b-earlier",children:a(q,{onClick:o(()=>{let z=S.current;L.current=z?z.scrollHeight-z.scrollTop:null,T(ne=>ne+pa)},"onClick"),size:"sm",variant:"ghost",children:`\
Show ${Math.min(ce,pa)} earlier messages`})},"earlier"):null,h.length?null:u,...h.slice(ce).map((z,ne)=>{let $=ce+ne;return a(Wh,{build:A.get($)??null,chatBusy:W,ctx:e,game:$===ie?r:null,isLast:$===ye,
expanded:y.has(z.key),helpers:K.get(z.key)??null,pickedHelper:K.get(z.key)?.helpers.includes(E)?E:null,onToggleBuild:D,latestBuild:$===ie,live:W&&$===ye,turnStartedAt:W&&$===ye?t?.turnStartedAt??null:
null,previousModel:ee[$]??null,onClosePlayer:l,onFrame:c,onOpenAsset:J,onPlay:s,onSend:d,playerOpen:$===ie&&i,root:v,stored:n,turn:z},z.key)}),...Wl(t).map((z,ne)=>g("div",{className:"cs-b-user queued",
children:[a("span",{className:"cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${se} reads this when it finishes`}),a("span",{children:z.text})]},`q${ne}`)),t?.lost?.
length&&!W?a(P1,{chat:t,stored:n},"lost"):null,ie===-1&&(i||Tn(r))&&h.length&&!W?a("div",{className:"cs-b-her",children:i?a(Io,{ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(
qr,{game:r,onPlay:s,state:"ready"})}):null]})}),R?g("button",{className:"cs-b-jump",onClick:te,type:"button",children:[a(G,{name:"arrow-down",size:12}),"Latest"]}):null,O?a(Kh,{assets:O.assets,chat:t,
ctx:e,game:r,index:O.index,onClose:o(()=>k(null),"onClose"),onIndex:o(z=>k(ne=>({...ne,index:z})),"onIndex"),onSend:n?(...z)=>dh(n,...z):null,opener:O.opener,root:v,stored:n,turns:h}):null]})})}o(zh,"\
Transcript");function P1({chat:e,stored:t}){let n=Wl(e).length,r=xi();return g("div",{className:"cs-b-card warn",children:[g("div",{className:"cs-row",children:[a(G,{name:"debug-pause",size:14}),a("b",
{children:`${se} stopped partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${se} was working, so its last turn did not finish. What it already made is kept. ${n?`Conti\
nue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to have ${se} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("\
div",{className:"cs-row",children:a(q,{disabled:!!(e.resuming||r),onClick:o(()=>{$p(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(P1,"LostTurnCard");var Fh="Ask the user a few quick questions in one short message, offering sensible defaults. Once they have answered, reply with a short list of what you will make (concept, controls, core loop, rooms\
 or levels, characters, how to win and lose, art and colours, what is left out) and end your turn: change the list whenever the user asks, and create nothing until they approve it. Once the user appro\
ves the list, create the project, save the approved list in it as docs/game/FIRST-BUILD.md and build all of it in one go. Before presenting, check every item against the build: keep building while any\
 is missing, and name in the build report only an item no tool can make. Then playtest it yourself using chromatic_emulator_run and chromatic_emulator_step; fill in its game card with chromatic_game_i\
nfo; show it with chromatic_present_game in the hermretro emulator; end the turn with chromatic_build_report.",jh="Plan it first: load hermretro:game-planning, interview the user briefly, create the p\
roject, write the game brief, backlog and test plan into it, and wait for the user to approve the brief before authoring or building. Record the approval in the brief. Once the user approves the brief\
, build everything in its scope in one go, then check the test plan against the build before presenting. Then playtest it yourself using chromatic_emulator_run and chromatic_emulator_step; fill in its\
 game card with chromatic_game_info; show it with chromatic_present_game in the hermretro emulator; end the turn with chromatic_build_report.";async function Gr(e){try{let t=await Oe(Pu,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}catch(t){if(le(t).notLoaded)return null;throw t}}o(
Gr,"buildRpc");function Lh({name:e,idea:t,plan:n}){let r=t.trim()||"a small game",i=e.trim();return`Use hermretro to ${n?"help me plan":"make"} a new Game Boy Color game${i?` called "${i}"`:""}: ${r}.\
 ${n?jh:Fh}`}o(Lh,"newGamePrompt");function Yh({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,i=[...e].reverse().find(c=>c.state==="built")??null,s="quiet",l;return t?.busy?g("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(da,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(s="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(s="warn",l=i?`Edited since build #${i.n}`:"Edited since the last build"):i?(s="good",l=`Build #${i.n} · up to date`):n.state==="ready"?(s="good",l="Built · up to date"):n.state==="failed"?
(s="bad",l="The last build failed"):l="No builds yet":l="Setting up",g("span",{className:`cs-b-pill ${s}`,children:[s==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(Yh,"BuildPill");var T1=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Hh({builds:e,busy:t,game:n,stored:r,onShow:i,onRestore:s}){let[l,c]=M(!1),[d,u]=M(null),[p,f]=M(null),[m,h]=M(!1),b=F(null);U(()=>{
if(!l){f(null);return}let v=!0;u(null),Ai(n.id,r).then(R=>v&&u(R)).catch(()=>v&&u(!1));let S=o(R=>{b.current&&!b.current.contains(R.target)&&c(!1)},"onDown"),N=o(R=>{R.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",S),window.addEventListener("keydown",N),()=>{v=!1,window.removeEventListener("mousedown",S),window.removeEventListener("keydown",N)}},[l,n.id,r,e]);let A=e[e.
length-1]??null,x=[...e].reverse().map(v=>({build:v,snapshot:yi(v,d),key:v.key})),K=x.find(({build:v,snapshot:S})=>v.state==="built"||v.state==="unknown"&&S)?.build??null,w=new Set(x.map(v=>v.snapshot?.
id)),E=[];for(let v of Array.isArray(d)?d:[]){let S=String(v.id),N=v.builds?.length||v.reason==="build"&&!v.buildRefs?.length,R=v.reason==="before-restore"||Number.isFinite(v.backup?.at),C=Number.isFinite(
v.backup?.at)?v.backup.at:v.at,B=new Date(C);(R||N&&!w.has(S))&&Number.isFinite(C)&&Number.isFinite(B.getTime())&&E.push({key:`snapshot:${S}`,snapshot:{id:S},at:C,savedAt:T1.format(B),backup:R})}return x.
push(...E.sort((v,S)=>S.at-v.at)),g("div",{className:"cs-b-swwrap",ref:b,children:[g(q,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(G,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(G,{name:"chevron-down",size:11})]}),l?g("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:v,snapshot:S,key:N,savedAt:R,
backup:C})=>{let B=v===A,T=v===K,O=!v||v.state!=="failed"&&!(T&&B&&n.state!=="changed"),k=S?.id===p?.snapshot.id&&S?.buildRef===p?.snapshot.buildRef,y=v?.title??(C?"Before-restore backup":"Saved snaps\
hot"),I=v?`build #${v.n}`:`${y.toLowerCase()} from ${R}`,D=v?[v.endAt?ln(v.endAt):null,v.unfinished?"unfinished":null,v.state==="failed"?"didn’t finish":v.state==="unknown"&&!S?"outcome unknown":T?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${R} · ${S.id}`:R;return g("div",{className:B?"cs-b-brow on":"cs-b-brow",children:[v?a("span",{className:`\
cs-b-bn${v.state==="failed"?" bad":B?"":" old"}`,children:`#${v.n}`}):a(G,{name:"history",size:16}),g("span",{className:"cs-col cs-grow",children:[a("b",{children:y}),a("small",{children:D})]}),p?.key===
N?g("span",{className:"cs-b-brow-acts",children:[a(q,{"aria-label":m?"Restoring…":`Restore ${I}`,disabled:m||t||!k||!O,onClick:o(async()=>{h(!0);try{await s(S,I,v?.title)&&c(!1)}finally{h(!1)}},"onC\
lick"),size:"sm",children:m?"Restoring…":v?`Restore #${v.n}`:"Restore snapshot"}),a(q,{disabled:m,onClick:o(()=>f(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):g("span",{className:"\
cs-b-brow-acts",children:[v?a(q,{onClick:o(()=>{c(!1),i(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,O?a(st,{label:t?`Wait until ${se} finishes`:S?`Put the game back to ${I}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(q,{disabled:t||m||!S,onClick:o(
()=>f({key:N,snapshot:S}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(Hh,"BuildsMenu");async function Vh(e,t,n,r,i,s){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Oe(Tu,{game:e,...t},6e4)}catch(d){return s(),P.notify({kind:"error",message:`Could not confirm restore of ${n}: ${le(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){s();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return P.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return s(),P.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return P.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;s();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await i(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return P.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${le(d).message}`}),!0}return P.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(Vh,"restoreProjectBuild");var O1="/settings?tab=providers";function I1(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(I1,"noProviderReady");function Qh(){
let e=oe(P.state.gateway),t=xe({queryKey:[j,"models","profile"],queryFn:o(()=>Ue("model.options",{},3e4),"queryFn"),enabled:e==="open",staleTime:5*6e4,refetchOnMount:"always",refetchOnWindowFocus:!1,retry:1});
return t.isFetching||!I1(t.data)?null:g("div",{className:"cs-b-provider",role:"status",children:[a(G,{name:"warning",size:14}),g("span",{className:"cs-grow",children:[a("b",{children:`No model provide\
r is signed in for the ${ve} profile yet.`}),` ${se} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${ve}.`]}),g(q,{onClick:o(
()=>P.navigate?.(O1),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:"settings-gear",size:14}),"Open provider settings"]})]})}o(Qh,"ProviderNotice");var On=ge({idea:"",plan:!1,seq:0,rev:0}),Ns=ge(!1),Xh="buildNewGame",Vc=null,D1=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,seq:Number.isFinite(e?.seq)?e.seq:0,rev:Number.isFinite(
e?.rev)?e.rev:0}),"clean");function U1(e){try{Vc?.set(Xh,e.idea||e.plan?{idea:e.idea,plan:e.plan}:null)}catch{}}o(U1,"save");function Zh(e){Vc=e?.storage??null;try{let t=Vc?.get(Xh,null);t&&typeof t==
"object"&&On.set({...D1(t),seq:On.get().seq,rev:On.get().rev})}catch{}}o(Zh,"restoreNewGameDraft");function fa(e){let t=On.get(),n={...t,...e,rev:t.rev+1};On.set(n),U1(n)}o(fa,"editNewGameDraft");function Jh(e){
On.get().rev===e&&fa({idea:"",plan:!1})}o(Jh,"clearNewGameDraft");var q1=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Start a project for the brief,\
 backlog and test plan. Approve the brief before authoring begins.",ends:"Ends with a plan to review"}],_h=0;function $h({onStart:e,picker:t=null,updating:n=!1}){let r=oe(On),i=r.idea,s=r.plan?"plan":
"build",l=o(m=>fa({idea:m}),"setIdea"),c=o(m=>fa({plan:m==="plan"}),"setMode"),d=oe(Ns),u=F(null);U(()=>{let m=u.current;r.seq&&r.seq!==_h&&m&&(_h=r.seq,m.focus?.(),m.setSelectionRange?.(m.value.length,
m.value.length))},[r.seq]),ke(()=>{let m=u.current;m&&(m.style.height="auto",m.style.height=`${Math.min(Math.max(m.scrollHeight,66),220)}px`)},[i]);let p=o(async()=>{if(Ns.get()||!i.trim()||n)return;let{
rev:m}=On.get();Ns.set(!0);try{await e({idea:i,name:"",plan:s==="plan"})===!0&&Jh(m)}finally{Ns.set(!1)}},"start"),f=o(m=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(m.key)){m.preventDefault();
let h=s==="build"?"plan":"build";c(h),m.currentTarget.parentElement?.querySelector(`[data-mode="${h}"]`)?.focus?.()}},"onModeKey");return g("section",{className:"cs-b-new",children:[g("h1",{className:"\
cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),g("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:d,onChange:o(
m=>l(m.target.value),"onChange"),onKeyDown:o(m=>{m.key==="Enter"&&!m.shiftKey&&!m.nativeEvent?.isComposing&&(m.preventDefault(),p())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the \
lamp lit through one stormy night…",ref:u,rows:3,value:i}),g("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-label":s==="plan"?"Start planning":"Start \
building",className:"cs-b-send",disabled:d||n||!i.trim(),onClick:o(()=>{p()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":s==="plan"?"Start planning":"Start building",type:"b\
utton",children:[a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(Qh,{},"providers"),a("div",{"aria-label":"How to start",className:"\
cs-b-opts",role:"radiogroup",children:q1.map(m=>g("button",{"aria-checked":s===m.id,className:s===m.id?"cs-b-opt on":"cs-b-opt","data-mode":m.id,onClick:o(()=>c(m.id),"onClick"),onKeyDown:f,role:"radi\
o",tabIndex:s===m.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),g("span",{children:[a("b",{children:m.title}),a("span",{children:m.text}),a("em",{children:m.ends})]})]},
m.id))})]})}o($h,"BuildNewGame");var Uo=[],Qc=new Set,eg=o(()=>{for(let e of Qc)e()},"changed");function Xc(){return Uo.length?Uo[Uo.length-1].id:null}o(Xc,"wantedBackground");function tg(e){return Qc.add(e),()=>Qc.delete(e)}o(tg,"on\
BackgroundChange");function ma({id:e}){return ke(()=>{let t={id:e};return Uo.push(t),eg(),()=>{Uo.splice(Uo.indexOf(t),1),eg()}},[e]),null}o(ma,"Background");var ng=`
/* games: Shelf of real cartridges */
.cs-dev { align-items: center; background: var(--ui-bg-quaternary); display: flex; flex-wrap: wrap; gap: 8px 14px; padding: 11px 14px; }
.cs-dev .dot { background: var(--ui-text-quaternary); flex: none; height: 8px; width: 8px; }
.cs-dev.on .dot { background: var(--ui-green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 22%, transparent); }
.cs-dev .nm { color: var(--ui-text-primary); font-weight: 600; }
.cs-shelf { display: grid; gap: clamp(18px, 2.2cqi, 36px) clamp(16px, 2cqi, 30px); grid-template-columns: repeat(auto-fill, minmax(min(100%, clamp(200px, 15cqi, 300px)), 1fr)); }
.cs-gcard { display: grid; gap: 10px; grid-template-rows: auto 1fr auto; min-width: 0; }
.cs-cart { all: unset; aspect-ratio: 299 / 340; container-type: inline-size; cursor: pointer; display: block; position: relative; transition: transform .16s ease; width: 100%; }
.cs-cart::before { background: var(--cs-cart) center / 100% 100% no-repeat; content: ''; inset: 0; position: absolute; }
.cs-gcard:hover .cs-cart, .cs-cart:focus-visible { transform: translateY(-5px) rotate(-1deg); }
.cs-cart:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 4px; }
.cs-cart .slot { border-radius: 1.5cqw; display: grid; height: 56.76%; left: 13.38%; overflow: hidden; place-items: center; position: absolute; top: 28.82%; width: 73.24%; }
.cs-cart .slot img { display: block; height: 100%; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-cart .ph { align-content: center; background: var(--ui-bg-elevated); color: var(--ui-text-tertiary); display: grid; font: 700 5cqw/1.3 ${_}; gap: 3cqw; height: 100%; letter-spacing: .06em; padding\
: 6cqw; text-align: center; text-transform: uppercase; width: 100%; }
.cs-cart .ph small { color: var(--ui-text-quaternary); font-size: 3.6cqw; }
.cs-cart .hov { display: grid; inset: 0; opacity: 0; place-items: center; position: absolute; transition: opacity .15s; }
.cs-gcard:hover .cs-cart .hov, .cs-cart:focus-visible .hov { opacity: 1; }
.cs-cart .hov span { background: var(--ui-accent); border-radius: 50%; color: var(--ui-bg-editor); display: grid; height: 18cqw; place-items: center; width: 18cqw; }
.cs-cart.ghost::before { filter: grayscale(1); opacity: .28; }
.cs-cart.ghost .slot { color: var(--ui-text-secondary); }
.cs-gcard .info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.cs-gcard h3 { font: 700 20px/1 ${Zn}; letter-spacing: .03em; margin: 0; overflow: hidden; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
.cs-gtag { color: var(--ui-text-secondary); font-size: 12px; line-height: 1.4; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-meta { color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 11px ${_}; gap: 4px 12px; }
.cs-gtag.none { color: var(--ui-text-quaternary); font-style: italic; }
.cs-gtag.bad { color: var(--ui-red); }
.cs-gline { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 11px ${_}; gap: 4px 12px; min-height: 18px; }
.cs-gst { align-items: center; display: inline-flex; font: 700 10px/1 ${_}; gap: 6px; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
.cs-gst i { background: currentColor; border-radius: 50%; height: 7px; width: 7px; }
.cs-gst.good { color: var(--ui-green); } .cs-gst.warn { color: var(--ui-yellow); } .cs-gst.bad { color: var(--ui-red); } .cs-gst.quiet { color: var(--ui-text-tertiary); }
.cs-cart .nocover { align-items: center; background: color-mix(in srgb, black 72%, transparent); border-radius: 1cqw; bottom: 17.5%; color: white; display: inline-flex; font: 700 3.4cqw/1 ${_}; gap: 1\
.4cqw; letter-spacing: .08em; padding: 1.4cqw 2.2cqw; position: absolute; right: 16%; text-transform: uppercase; }
.cs-split { display: inline-flex; position: relative; }
.cs-split > button, .cs-split > span > button { align-items: center; appearance: none; border: 1px solid transparent; cursor: pointer; display: inline-flex; font: 500 12.5px/1 inherit; gap: 6px; heigh\
t: 30px; padding: 0 12px; white-space: nowrap; }
.cs-split .main { border-radius: 6px 0 0 6px; }
.cs-split .caret { border-radius: 0 6px 6px 0; padding: 0 8px; }
.cs-split .solid { background: var(--ui-accent); color: var(--ui-bg-editor); }
.cs-split .caret.solid { border-left-color: color-mix(in srgb, var(--ui-bg-editor) 35%, transparent); }
.cs-split .solid:hover:not(:disabled) { filter: brightness(1.08); }
.cs-split .outline { background: transparent; border-color: var(--ui-stroke-secondary); color: var(--ui-text-primary); }
.cs-split .caret.outline { border-left-width: 0; }
.cs-split .outline:hover:not(:disabled) { background: var(--ui-bg-quaternary); }
.cs-split button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-split button:disabled { cursor: default; opacity: .6; }
.cs-gmenu { animation: cs-b-in .1s ease-out; background: linear-gradient(var(--ui-bg-tertiary, var(--ui-bg-secondary)), var(--ui-bg-tertiary, var(--ui-bg-secondary))), var(--ui-bg-editor); border-radi\
us: 8px; box-shadow: 0 0 0 1px var(--ui-stroke-secondary), 0 12px 30px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; gap: 1px; left: 0; min-width: 230px; padding: \
4px; position: absolute; top: calc(100% + 6px); z-index: 40; }
.cs-gmenu button { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 5px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; font-s\
ize: 12.5px; gap: 9px; outline: none; padding: 7px 9px; text-align: left; white-space: nowrap; }
.cs-gmenu button:hover:not(:disabled), .cs-gmenu button:focus-visible { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-gmenu button:disabled { color: var(--ui-text-quaternary); cursor: default; }
.cs-gmenu em { color: var(--ui-text-quaternary); font-size: 11px; font-style: normal; margin-left: auto; padding-left: 12px; }
.cs-hwchip { align-items: center; appearance: none; background: transparent; border: 1px solid var(--ui-stroke-tertiary); border-radius: 999px; color: var(--ui-text-secondary); display: inline-flex; f\
ont: 700 10.5px/1 ${_}; gap: 8px; letter-spacing: .08em; padding: 7px 11px; text-transform: uppercase; white-space: nowrap; }
button.cs-hwchip { cursor: pointer; }
button.cs-hwchip:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-hwchip i { background: var(--ui-text-quaternary); border-radius: 50%; height: 7px; width: 7px; }
.cs-hwchip.on i { background: var(--ui-green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 22%, transparent); }
.cs-empty { align-items: start; display: grid; gap: 48px; grid-template-columns: minmax(0, 560px) minmax(0, 1fr); }
.cs-empty > .cs-col { gap: 16px; }
.cs-empty > .cs-art { max-width: 340px; }
.cs-gfolder { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 10px; margin-top: 8px; min-width: 0; }
.cs-gfolder > .cs-mono { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`;var rg=`
/* games: My games, and the Install on Chromatic and Delete dialogs (device/, delete/) */
.cs-mine { display: flex; flex-direction: column; gap: 14px; }
.cs-sr { clip: rect(0 0 0 0); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
.cs-flash .cs-col { gap: 10px; }
.cs-flash-facts { display: grid; gap: 6px 14px; grid-template-columns: max-content minmax(0, 1fr); margin: 0; }
.cs-flash-fact { display: contents; }
.cs-flash-fact dt { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-flash-fact dd { color: var(--ui-text-primary); font-size: 12.5px; margin: 0; min-width: 0; }
.cs-flash-fact dd.mono { font: 11.5px ${_}; overflow-wrap: anywhere; }
.cs-flash-warn { color: var(--ui-yellow); font-size: 12.5px; margin: 0; }
.cs-flash-notes { color: var(--ui-text-secondary); display: flex; flex-direction: column; font-size: 12px; gap: 4px; margin: 0; padding-left: 16px; }
.cs-flash-devices { display: flex; flex-direction: column; gap: 6px; }
.cs-delete .cs-why { font-size: 11px; font-style: normal; margin-left: 8px; opacity: .8; }
`;async function In(e,t={},n){try{return await Oe(Uu,{action:e,...t},n)}catch(r){return{ok:!1,error:Je(r,"install on your Chromatic")}}}o(In,"askDevice");var Zc=ge(0),Jc=ge(0),Bs=new Map,G1=["scanning","dispatching","flashing"],W1={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},z1=o(
()=>Zc.set(Zc.get()+1),"followFlashes"),og=o(()=>Jc.set(Jc.get()+1),"forgetDeviceStatus");function sg(e){e?.requestId&&Bs.set(e.requestId,Ht(e)?"following":"told"),z1()}o(sg,"followFlash");var Ht=o(e=>!!e&&
e.phase!=="settled","writing");function ha(e){return Ht(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":W1[e?.outcome]??null}o(ha,"flashLabel");function ig(e){e.outcome===
"succeeded"?P.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&P.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(ig,"tell");function F1(e){for(let t of e){let n=Bs.get(t.requestId);Ht(t)?n!=="told"&&Bs.set(t.requestId,"following"):n==="following"&&(Bs.set(t.requestId,"told"),ig(t))}}o(F1,
"observe");function _c(e){let t=De(),n=oe(Zc),r=oe(Jc),i=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),s=xe({queryKey:[j,"deviceInstall",r],queryFn:o(()=>In("status"),"queryFn"),enabled:n>
0||i.some(Ht),refetchInterval:o(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(Ht)||G1.includes(p?.session?.state)||i.some(Ht)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=s.data?.ok===!0?Object.values(s.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...i,...l].map(u=>[u.game,u]));return U(()=>{n>0&&s.refetch?.()},[n]),U(()=>{F1(l),l.some(u=>u.phase==="\
settled"&&Bs.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[j,"games"]})},[s.data]),{ops:c,check:o(async u=>{let p=await In("check",{game:u.id});p.ok!==!0?P.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?P.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&ig(p.record),t.invalidateQueries({queryKey:[
j,"games"]}),s.refetch?.()},"check")}}o(_c,"useDeviceOps");function ag(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(ag,"Art");async function j1(e,t){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let r=await e.os?.writeClipboard?.(t).catch(()=>!1);P.notify({kind:"info",message:r?"The games folder is on the computer running H\
ermes. Its path is copied.":t})}}o(j1,"openFolder");function lg({ctx:e,path:t}){return typeof t!="string"||!t?null:g("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Ga\
mes folder"}),a("span",{className:"cs-mono",title:t,children:t}),g(q,{onClick:o(()=>{j1(e,t)},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"folder-opened",size:14}),"Open games folder"]})]})}
o(lg,"GamesFolder");function L1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,i,s){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${i}: one page hosts each slot`);e.set(r,{owner:i,doc:s}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,i,s){
if(n(r),typeof i!="function")throw new Error(`${s} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(i)},contributions(r){return n(r),t.get(r)}}}o(L1,"createSlots");var $c=L1();
function ga({name:e,props:t={},slots:n=$c}){let r=n.contributions(e);return r.length?r.map((i,s)=>a(i,{...t},`${e}:${s}`)):null}o(ga,"Slot");function Cs({game:e,...t}){let[n,r]=cr(e);return a(qo,{...t,image:r,imageRef:n})}o(Cs,"Cartridge");function qo({image:e,imageRef:t,title:n,note:r=null,label:i,disabled:s=!1,play:l=!1,onClick:c,className:d=""}){
let u=e?.thumb,p=e?.cover;return g("button",{"aria-label":i??n,className:d?`cs-cart ${d}`:"cs-cart",disabled:s,onClick:c,ref:t,type:"button",children:[a("span",{className:"slot",children:u?a("img",{alt:p?
`${n} cover art`:`${n} title screen`,draggable:!1,src:u}):g("span",{className:"ph",children:[n,r?a("small",{children:r},"note"):null]})},"slot"),u&&!p?g("span",{className:"nocover",children:[a(G,{name:"\
sparkle",size:9}),"No cover"]},"nocover"):null,l?a("span",{className:"hov",children:a("span",{children:a(G,{name:"play",size:22})})},"hov"):null]})}o(qo,"CartridgeButton");var Wr=ge(null),cg=o(()=>oe(Wr),"useFlash"),Y1={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function ba(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?Y1[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(ba,"installBlocked");var ed=o(e=>Wr.get()===e,"current");function Go(e,t){let n={...e,...t};return Wr.set(n),n}o(Go,"show");async function Rs(e,t){let n=Go({surface:t,game:e},{step:"finding"}),r=await In(
"devices",{game:e.id},12e4);if(!ed(n)){r.session&&In("cancel",{session:r.session});return}let i=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!i.length){r.ok===!0||r.code==="NO_DEVICE"?Go(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(Wr.set(null),P.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let s=Go(n,{step:"choose",session:r.session,devices:i,diagnostics:r.
diagnostics??[]});i.length===1&&await td(s,i[0].choice)}o(Rs,"startFlash");async function td(e,t){let n=Go(e,{step:"reading"}),r=await In("confirm",{session:e.session,choice:t});if(ed(n)){if(r.ok!==!0){
xa(),P.notify({kind:"error",message:r.error||"The game could not be read."});return}Go(n,{step:"confirm",facts:r})}}o(td,"chooseDevice");async function dg(e){let t=Go(e,{step:"sending"}),n=await In("f\
lash",{session:e.session,confirm:e.facts.confirm});ed(t)&&Wr.set(null),sg(n.record),n.ok!==!0&&P.notify({kind:"error",message:n.error||"Install failed."})}o(dg,"confirmFlash");function xa(){let e=Wr.get();
!e||e.step==="sending"||(Wr.set(null),e.session&&In("cancel",{session:e.session}))}o(xa,"closeFlash");var ug="gameJobs",Ms=ge(null),nd=new Set,zr=ge({}),Fr=ge(0),H1={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},pr=o(e=>H1[e?.kind]??"Working…","jobLabel"),
He=o(e=>e?.state==="running","running");function pg(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof P.onEvent=="function"?P.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&rd(e,n.
payload)}),t("plugin.hermretro.updates",()=>Fr.set(Fr.get()+1)))}o(pg,"watchJobs");function rd(e,t){let n=zr.get()[t.id];zr.set({...zr.get(),[t.id]:t}),!He(t)&&n?.state!==t.state&&(Fr.set(Fr.get()+1),
V1(t),Q1(e,t))}o(rd,"record");function V1(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";vn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&vn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(V1,"removed");function Q1(e,t){dr(e)[t.id]&&(t.state==="failed"&&P.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
P.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&ur(e,t.id))}o(Q1,"settle");function dr(e){return Ms.get()===null&&Ms.set(e.storage.get(ug,{})??{}),Ms.get()}o(dr,"started");
function od(e,t){e.storage.set(ug,t),Ms.set(t)}o(od,"keep");function ur(e,t){let{[t]:n,...r}=dr(e);od(e,r)}o(ur,"forget");function sd(e){return dr(e),oe(Ms)}o(sd,"useStarted");async function fr(e,t,n){
let r=kr();od(e,{...dr(e),[r]:{method:t,params:n}}),nd.add(r);let i;try{i=await Oe(t,{...n,requestId:r})}catch(s){return s instanceof en||le(s).notLoaded?(ur(e,r),{error:Je(s,"install games")}):{requestId:r}}finally{
X1(e,r)}return i?.ok===!0&&i.job?(rd(e,i.job),{job:i.job}):(ur(e,r),{error:i?.error||"The change could not start."})}o(fr,"startJob");function X1(e,t){nd.delete(t);let n=dr(e)[t];n&&od(e,{...dr(e),[t]:{
...n,sentAt:Date.now()}})}o(X1,"sent");function Z1(e,t,n){return!nd.has(t)&&(dr(e)[t]?.sentAt??0)<n}o(Z1,"couldSee");function fg(e,t,n){let r=De(),i=oe(zr),s=oe(Fr),l=sd(e),d=Object.keys(l??{}).some(p=>!i[p])||
Object.values(i).some(He)||(n??[]).some(p=>He(p.job)),u=xe({queryKey:[j,"gameJobs",t],queryFn:o(async()=>{let p=Date.now();return{...await Oe(ju,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return U(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))return;let p=new Set(u.data.jobs.map(b=>b.id)),f=u.data.askedAt??0,m=o(b=>!p.has(b)&&Z1(e,b,f),"\
gone");for(let b of u.data.jobs)rd(e,b);for(let b of Object.keys(dr(e)))m(b)&&ur(e,b);let h=Object.values(zr.get()).filter(b=>He(b)&&m(b.id));h.length&&(zr.set(Object.fromEntries(Object.entries(zr.get()).
filter(([b])=>!h.some(A=>A.id===b)))),Fr.set(Fr.get()+1))},[u.data]),U(()=>{s&&(r.invalidateQueries({queryKey:[j,"games"]}),r.invalidateQueries({queryKey:[j,"gameBuildStatus"]}))},[s]),i}o(fg,"useJobs");
function mr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&He(r))??n}o(mr,"jobFor");var J1=36e5;function mg(e){let t=De(),n=xe({queryKey:[j,"gameUpdates",e],queryFn:o(()=>Oe(Yu,{}),"queryFn"),refetchOnMount:"always",refetchInterval:J1,refetchOnWindowFocus:!1,retry:!1});U(()=>{n.data&&
t.invalidateQueries({queryKey:[j,"games"]})},[n.data])}o(mg,"useUpdateCheck");function hg(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(hg,"updateLabel");function pt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,i=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${i}`:i}o(pt,"formatBytes");var _1={gbstudio:"GB Studio",gbdk:"GBDK"},jr={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function id(e,{kind:t=!0,now:n=Date.now()}={}){return[t?_1[e.kind]??e.kind??null:null,e.rom?.size?pt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Sf(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(id,"gameMeta");function gg(e){return`The last build of ${Ic(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(gg,"fixPrompt");var xg="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",bg={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function $1(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:dt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>nn(e,t,gg(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>nn(e,t,ys(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${se} shows it beside the chat when it is built.`,run:o(()=>nn(e,t,ys(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o($1,"primaryAction");async function ew(e,t){let n=t.projectRoot;if(!await e.os?.revealPath?.(n).catch(()=>!1)){let i=await e.os?.writeClipboard?.(n).catch(()=>!1);
P.notify({kind:"info",message:i?"The game is on the computer running Hermes. Its folder path is copied.":n})}}o(ew,"revealGame");function tw(e,t,n){let r=e.install;if(!r||!t)return[];let i=r.previous;
return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):null,i?n("history",i.version?`Go back to ${i.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(
e)):null]}o(tw,"changeRows");function nw({ctx:e,game:t,image:n,busy:r,changes:i,deviceOp:s,hardwareOn:l,onInstall:c,onCheck:d,onDelete:u,onPlay:p,onMakeCover:f}){let[m,h]=M(!1),[b,A]=M(!1),x=F(null),K=t.
displayTitle||t.title,w=$1(e,t,p),E=!["failed","unbuilt","romChanged"].includes(t.state),v=t.card??null,S=n?.cover??t.cover,N=v?.complete&&(t.imageVersion?S:!0),R=!dt(t),C=ba(t,{hardwareOn:l,busy:r});
U(()=>{if(!m)return;let k=o(()=>[...x.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),y=o(D=>{x.current&&!x.current.contains(D.target)&&h(!1)},"onDown"),I=o(D=>{if(D.key===
"Escape")h(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(D.key==="ArrowDown"||D.key==="ArrowUp"){let W=k(),L=W.indexOf(document.activeElement);D.preventDefault(),W[(L+(D.key==="A\
rrowDown"?1:W.length-1))%W.length]?.focus?.()}},"onKey");return k()[0]?.focus?.(),window.addEventListener("mousedown",y),window.addEventListener("keydown",I),()=>{window.removeEventListener("mousedown",
y),window.removeEventListener("keydown",I)}},[m]);let B=o(async k=>{h(!1),A(!0);try{await k()}finally{A(!1)}},"run"),T=o((k,y,I,{disabled:D=!1,why:W}={})=>g("button",{disabled:D,onClick:o(()=>{B(I)},"\
onClick"),role:"menuitem",title:W,type:"button",children:[a(G,{name:k,size:13}),a("span",{children:y}),W&&D?a("em",{children:W}):null]},y),"item"),O=[...tw(t,i,T),t.state==="changed"&&t.webExport?T("p\
lay","Play last build",()=>p(t.id)):null,E?T("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!C,why:C??void 0}):null,s?.outcome==="unknown"&&d?T("question","Check",()=>d(t)):null,R?T("co\
mment-discussion","Open its chat",()=>nn(e,t)):null,R&&!N&&f?T("sparkle",S?"Finish card":"Make cover art",()=>f(t)):null,t.projectRoot?T("folder-opened","Show in folder",()=>ew(e,t)):null,u?T("trash",
"Delete",()=>u(t),{disabled:r,why:r?"Busy":void 0}):null,a(ga,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:T}},"more")].filter(Boolean);return g("div",{className:"cs-split",ref:x,children:[
a(st,{label:w.title,children:g("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{B(w.run)},"onClick"),type:"button",children:[a(G,{name:w.icon,size:13}),w.label]})}),
a("button",{"aria-expanded":m,"aria-haspopup":"menu","aria-label":`More for ${K}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>h(!m),"onClick"),type:"button",children:a(G,{name:"chevr\
on-down",size:12})}),m&&!r?a("div",{"aria-label":`${K} actions`,className:"cs-gmenu",role:"menu",children:O}):null]})}o(nw,"GameActions");function rw({layout:e}){let t=[...e?.problems??[],...e?.warnings??
[]];return t.length?g("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(rw,"LayoutTag");function ow({folders:e}){return e?.length?g("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(ow,"DuplicateTag");var sw={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function iw({game:e,job:t,deviceOp:n}){if(He(t))return g("span",{className:"\
cs-gst change warn",children:[a("i",{}),pr(t)]});let r=ha(n),i=o((s,l)=>g("span",{className:`cs-gst change ${s}`,children:[a("i",{}),l]}),"tag");return Ht(n)?i("warn",r):n?.outcome==="unknown"?i("bad",
r):e.install?.update?.available?i("good",hg(e.install.update)):r?i(sw[n.outcome]??"bad",r):null}o(iw,"ChangeTag");function Ag({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:i=null,hardwareOn:s,onInstall:l,
onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let[f,m]=cr(t),h=t.displayTitle||t.title,b=t.card??null,A=He(n)||Ht(i),x=!["unbuilt","failed","romChanged"].includes(t.state),K=x&&!A,[w,E]=bg[t.state]??(t.
state==="unchecked"?[]:bg.unbuilt),v=E?id(t,{kind:!1}):[],S=v[v.length-1];return g("article",{className:"cs-gcard",children:[a(qo,{disabled:!K,image:m,imageRef:f,label:K?`Play ${h}`:h,note:x?"Title sc\
reen after first play":"No build yet",onClick:o(()=>u(t.id),"onClick"),play:K,title:h}),g("div",{className:"info",children:[a("h3",{title:h,children:h}),t.state==="failed"&&t.error?a("p",{className:"c\
s-gtag bad",title:t.error,children:t.error}):b?.tagline?a("p",{className:"cs-gtag",title:[b.description||b.tagline,b.genres?.length?b.genres.join(" · "):null].filter(Boolean).join(`
`),children:b.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),g("div",{className:"cs-gline",title:v.join(" · "),children:[E?g("span",{className:`cs-gst ${w}`,children:[a("i",
{}),E]}):null,a("span",{children:S}),a(iw,{deviceOp:i,game:t,job:n}),a(rw,{layout:t.layout}),a(ow,{folders:t.duplicateId})]})]}),a(nw,{ctx:e,game:t,image:m,busy:A,changes:r,deviceOp:i,hardwareOn:s,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}o(Ag,"GameCard");var hr=ge(null),aw={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function wg(e){let t={
game:e,plan:null};hr.set(t);let n;try{n=await Oe(es,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Je(r,"delete games")}}if(hr.get()===t){if(n?.ok!==!0){hr.set(null),P.notify({kind:"error",message:n?.
error||"The game could not be read."});return}hr.set({game:e,plan:n})}}o(wg,"askDelete");var yg=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function lw(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:aw[e.code]??"Not now"}o(lw,"why");function vg({ctx:e}){let t=oe(hr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",i=o(async l=>{hr.
set(null);let c=await fr(e,es,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&P.notify({kind:"error",message:c.error})},"choose"),s=n?n.choices.map(l=>{let c=lw(l,n);return a(q,{disabled:!!c,
onClick:o(()=>{i(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?g("span",{children:[yg(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):yg(l.part,
n.choices.length===1)},l.part)}):[];return a(_t,{open:!!t,onOpenChange:o(l=>{l||hr.set(null)},"onOpenChange"),children:t?g($t,{className:"cs-delete",children:[a(Tt,{children:a(Ot,{children:`Delete ${r}\
?`})}),n?null:a(ze,{quiet:!0,children:"Reading the game…"}),a(Pt,{children:[...s,a(q,{onClick:o(()=>hr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(vg,
"DeleteDialog");var kg=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function cw(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(cw,"lastFlashedLine");function Aa({label:e,value:t,mono:n=!1}){return g("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Aa,"Fact");function ya({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(ya,"Notes");function dw(e){if(e.step==="finding")return a(ze,{children:"Looking for your Chromatic…"});if(e.step==="none")return g("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(ya,{diagnostics:e.diagnostics})]});if(e.step==="choose")return g("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(q,{onClick:o(()=>{td(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:kg(t)},t.choice))}),a(ya,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return g("div",{className:"cs-col",children:[g("dl",{className:"cs-flash-facts",children:[a(Aa,{label:"Version",value:t.version??"—"}),a(Aa,{label:"Device",value:kg(t.device)}),
a(Aa,{label:"ROM size",value:pt(t.sizeBytes,{unit:"KB"})}),a(Aa,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:cw(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(ya,{diagnostics:e.diagnostics})]})}return g("div",{className:"cs-col",children:[a(ze,{children:"Re\
ading the game…"}),a(ya,{diagnostics:e.diagnostics})]})}o(dw,"body");function uw(e){let t=a(q,{disabled:e.step==="sending",onClick:xa,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(q,{onClick:o(()=>{Rs(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(q,{disabled:e.step==="sendin\
g",onClick:o(()=>{dg(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(uw,"actions");function ad({surface:e}){let t=cg(),n=!!(t&&t.surface===e);return a(_t,{open:n,onOpenChange:o(
r=>{r||xa()},"onOpenChange"),children:n?g($t,{className:"cs-flash",children:[a(Tt,{children:a(Ot,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),dw(t),a(Pt,{children:uw(t)})]}):null})}
o(ad,"FlashDialog");var pw=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function fw(e,t,n){let r=t.expect?.baseline??{},i=e?mr(n,e):null;return!e||He(i)&&i.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(fw,"changedSince");function Kg({ctx:e,jobs:t,games:n}){let r=sd(e),i=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,s=i?n.find(d=>d.id===i.game)??
null:null,l=i?fw(s,i,t):!1;U(()=>{i&&l&&ur(e,i.id)},[i?.id,l]);let c=o(async d=>{let u=r[i.id];if(ur(e,i.id),d==="keep_mine"||!u)return;let p=await fr(e,u.method,{...u.params,choice:d,expect:i.expect});
p.error&&P.notify({kind:"error",message:p.error})},"choose");return a(_t,{open:!!(i&&!l),onOpenChange:o(d=>{!d&&i&&ur(e,i.id)},"onOpenChange"),children:g($t,{className:"cs-dl-choice",children:[a(Tt,{children:a(
Ot,{children:"You edited this game"})}),a(Pt,{children:pw.map(([d,u])=>a(q,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:u},d))})]})})}o(Kg,"ChoiceDia\
log");var mw=66e4;function Eg(){let[e,t]=M(""),[n,r]=M(null),[i,s]=M(null),l=F(""),c=F(0);return{link:e,change:o(p=>{l.current=p,t(p),s(f=>f&&f.link!==p.trim()?null:f)},"change"),reading:n,read:o(async()=>{
let p=l.current.trim();if(!p)return;let f=++c.current,m;r(p);try{m={link:p,answer:await Oe(zu,{link:p},mw)}}catch(h){m={link:p,error:Je(h,"read game links")}}f===c.current&&(r(null),l.current.trim()===
p&&s(m))},"read"),review:i,close:o(()=>s(null),"close")}}o(Eg,"useLinkReview");function Sg({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return g("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(q,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(Sg,"LinkBox");function hw(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(hw,"blocker");var gw=60,Ng=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function bw(e,t){return[...e].length>gw?"Too long":t.some(n=>Ng(n)===Ng(e))?"Taken":null}o(bw,"titleBlocker");var xw=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function ld({title:e,
items:t}){return t.length?g("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(ld,"List");function Aw({changes:e,plan:t}){let n=t.chats?.length??0;
return g("div",{className:"cs-dl-changes",children:[a(ld,{items:[...e.deleted,...n?[xw(n,"chat")]:[]],title:"Deleted"}),a(ld,{items:e.replaced,title:"Replaced"}),a(ld,{items:e.added,title:"Added"})]})}
o(Aw,"Changes");function Bg({conflict:e,mode:t,onChoose:n,onClose:r}){let[i,s]=M(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=i?.plan,[p,f]=M(()=>new Set);U(()=>f(new Set),[e]),U(()=>io("game\
s.removed",E=>{E?.left&&f(v=>new Set(v).add(E.id))}),[]);let m=o(()=>{s(null),r()},"close"),h=o(E=>{s(null),n(E)},"choose"),b=o(async()=>{let E={plan:null};s(E);let v;try{v=await Oe(es,{action:"plan",
id:l.id})}catch(S){v={ok:!1,error:Je(S,"overwrite games")}}if(v?.ok!==!0){m(),P.notify({kind:"error",message:v?.error||"The game could not be read."});return}s(S=>S===E?{plan:v}:S)},"overwrite"),A=o(()=>[
a(Tt,{children:a(Ot,{children:`You already have ${l.title}`})},"head"),a(Pt,{children:[a(q,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(q,{onClick:o(
()=>s({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(q,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let E=u?hw(
u):null;return[a(Tt,{children:a(Ot,{children:`Overwrite ${l.title}?`})},"head"),u?a(Aw,{changes:d,plan:u},"changes"):a(ze,{quiet:!0,children:"Reading the game…"},"reading"),a(Pt,{children:[a(q,{disabled:!u||
!!E,onClick:o(()=>h({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:E??void 0,variant:"destructive",children:E?g("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:E})]}):"Overwrite"},"overwrite"),a(q,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),K=o(()=>{let E=i.title.trim(),v=bw(E,c.taken.filter(R=>!p.
has(R.id)).map(R=>R.title)),S=!!E&&!v,N=o(()=>{S&&h({choice:"rename",holder:l.id,title:E})},"submit");return[a(Tt,{children:a(Ot,{children:"Rename"})},"head"),a(ti,{"aria-label":"Title",autoFocus:!0,onChange:o(
R=>s({title:R.target.value}),"onChange"),onFocus:o(R=>R.target.select(),"onFocus"),onKeyDown:o(R=>{R.key==="Enter"&&!R.nativeEvent?.isComposing&&(R.preventDefault(),N())},"onKeyDown"),value:i.title},"\
title"),a(Pt,{children:[a(q,{disabled:!S,onClick:N,size:"sm",title:v??void 0,variant:"default",children:v?g("span",{children:["Rename",a("em",{className:"cs-why",children:v})]}):"Rename"},"rename"),a(
q,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(_t,{open:!!(t&&d),onOpenChange:o(E=>{E||m()},"onOpenChange"),children:t&&d?a($t,{className:"cs-dl\
-conflict",children:o(()=>i===null?A():"title"in i?K():x(),"shown")()}):null})}o(Bg,"ConflictDialog");var Cg=[["game","Install game"],["game+source","Install game + source"]];function Rg(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(Rg,"blocker");var cd=o(e=>pt(e,e<1e6?{unit:"KB"}:{}),"bytes");function yw(e,t){let n=o(i=>e.modes?.[i]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
cd(n(t.mode)):null:[n("game")?cd(n("game")):null,r?`${cd(r)} with source`:null].filter(Boolean).join(", ")||null}o(yw,"sizes");function ww(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let i=r.message??r.code;return t.has(i)?!1:t.add(i)})}o(ww,"findings");function Mg({ctx:e,answer:t,jobs:n,games:r,onClose:i}){let[s,
l]=M(null),[c,d]=M(null),u=s?n[s.requestId]:null,p=Object.values(n).find(B=>B.kind==="install"&&B.game===t.id&&He(B))??null,m=(t.alreadyInstalled??[]).find(B=>B.sameSource)??null,h=m?null:t.conflict??
null,b=m?.id??h?.holder.id,A=b?r.find(B=>B.id===b):null,x=A?mr(n,A):null,K=u?.state==="failed"&&u.error?.code==="SOURCE_MOVED",w=He(u)||He(x)||!!p;U(()=>{(u?.state==="succeeded"||u?.state==="needsChoi\
ce")&&i()},[u?.state]);let E=o(async(B,T={})=>{let O={source:t.source,commit:t.commit,mode:B,title:t.title,identity:t.id,...T},k=await fr(e,Fu,O);k.error?P.notify({kind:"error",message:k.error}):l({requestId:k.
job?.id??k.requestId,mode:B})},"install"),v=o((B,T,O,k)=>a("span",{title:O??void 0,children:a(q,{disabled:!!O||w||K,onClick:k,size:"sm",variant:B==="game"?"default":"outline",children:He(u)&&s?.mode===
B?pr(u):T})},B),"button"),S=!!m&&m.ref===t.source?.ref&&m.commit===t.commit,N=m?[S?v("installed","Installed","This version is installed.",null):v(m.mode,"Update",Rg(t.modes?.[m.mode]),()=>E(m.mode,{holder:m.
id}))]:Cg.map(([B,T])=>v(B,T,Rg(t.modes?.[B]),()=>h?d(B):E(B))),R=S?[]:m?[m.mode]:Cg.map(([B])=>B),C=t.containsCode&&R.includes("game+source")?g("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return g("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,g("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,yw(t,m),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:ww(t).map(B=>a("li",{children:B.message},B.message??B.code))}),g("div",{className:"cs-dl-actions",children:[...N,p&&!(He(u)&&p.id===u.id)?g("span",{className:"cs-g\
st",children:[a("i",{}),pr(p)]},"job"):null,C,a(q,{disabled:w,onClick:i,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),h?a(Bg,{conflict:h,mode:c,onChoose:o(B=>{let T=c;d(null),E(T,{conflict:B})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(Mg,"ReviewCard");async function dd(e,t,n){let r=await fr(e,t,n);r.error&&P.notify({kind:"error",message:r.error})}o(dd,"changeGame");var Pg=o(e=>({update:o(t=>dd(e,ul,{id:t.id}),"update"),goBack:o(t=>dd(e,Gu,{id:t.id}),
"goBack"),reinstall:o(t=>dd(e,ul,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function vw({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(vw,"Read");function kw({job:e}){return g("article",{className:"cs-gcard",children:[a(Cs,{disabled:!0,game:null,label:e.title,title:e.title}),g("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:g("span",{className:"cs-gst warn",children:[a("i",{}),pr(e)]})})]})]})}o(kw,"Installing");function Kw({jobs:e,games:t}){let n=Object.
fromEntries(t.map(i=>[i.id,i.displayTitle||i.title])),r=[...t.map(i=>mr(e,i)),...Object.values(e).filter(i=>i.kind==="install")].filter(He).map(i=>`${n[i.game]??i.title}: ${pr(i)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(Kw,"Announcer");function Tg({ctx:e,cards:t=[],games:n,jobs:r}){let i=Eg(),s=i.review?.answer?.ok?i.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&He(c)&&c.game!==s?.id);return g("section",{"aria-label":"Downloaded",className:"cs-dl",children:[g("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(Sg,{review:i})]}),a(vw,{review:i}),s?a(Mg,{ctx:e,answer:s,games:n,jobs:r,onClose:i.close},`${i.review.link}:${s.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(kw,{job:c},c.id))]}):null,a(Kg,{ctx:e,games:n,jobs:r}),a(Kw,{games:n,jobs:r})]})}o(Tg,"Downloaded");function Ew({hardwareOn:e,onSetUpDevice:t}){return e?g("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):g("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(q,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(Ew,"DeviceStrip");function Og({ctx:e,game:t,hardwareOn:n,label:r="Install"}){let{ops:i}=_c([t]),s=ba(t,{hardwareOn:n,busy:He(t.job)||Ht(i[t.id]??t.deviceOp)});return[a(Eo,{
disabled:!!s,icon:"desktop-download",run:o(()=>Rs(t,"bar"),"run"),title:s??void 0,variant:"outline",children:r},"install"),a(ad,{surface:"bar"},"dialog")]}o(Og,"InstallButton");function Sw({hardwareOn:e,
onSetUpDevice:t}){return e?g("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):g("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}o(Sw,"DeviceChip");function Nw({games:e,ops:t}){let n=e.map(r=>[r,ha(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,i])=>`${r.displayTitle||r.title}: ${i}`).join(". ")})}o(Nw,"FlashAnnouncer");function Bw({onNewGame:e}){return g("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:g("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(G,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),g("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}o(Bw,"NewGameCard");function Cw({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:i,hardwareOn:s,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:u}){
let p=t.data?.games,f=a(lg,{ctx:e,path:t.data?.gamesDir},"folder"),m=Pg(e),h=g(q,{onClick:c,size:"sm",variant:"default",children:[a(G,{name:"add",size:14}),"New game"]}),b=[a(ad,{surface:"shelf"},"fla\
sh"),a(vg,{ctx:e},"delete"),a(Nw,{games:p??[],ops:r.ops},"announce")],A=o(w=>a(Ag,{ctx:e,game:w,job:mr(n,w),changes:m,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:s,onCheck:r.check,onDelete:wg,onInstall:o(
E=>Rs(E,"shelf"),"onInstall"),onMakeCover:u,onPlay:l},w.id),"card"),x=a(Tg,{ctx:e,cards:(p??[]).filter(w=>w.section==="downloaded").map(A),games:p??[],jobs:n},"downloaded"),K=i?a($e,{children:i}):null;
return i&&!p?.length?[a(Ko,{title:"Your games"},"head"),g("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:K}),a("div",{children:h})]},"err")]:p?p.length?
[a(Ko,{title:"Your games",children:[a(Sw,{hardwareOn:s,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:h},"new")]},"head"),K?a("div",{role:"alert",children:K},"err"):null,g("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),g("div",{className:"cs-shelf",children:[...p.filter(w=>w.section!=="downloaded").map(A),
a(Bw,{onNewGame:c},"new")]})]},"mine"),x,f,...b]:[a(Ew,{hardwareOn:s,onSetUpDevice:d},"dev"),g("div",{className:"cs-empty",children:[g("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a($e,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(q,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),f]}),a(ag,{})]},"e\
mpty"),x,...b]:[a(Ko,{title:"Your games"},"head"),a(ze,{quiet:!0,children:"Reading your games…"},"wait")]}o(Cw,"GamesPage");function Ig({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=fg(e.ctx,e.viaProfile,e.games.data?.games),i=_c(e.games.data?.games);return mg(e.viaProfile),a(Cw,{ctx:e.ctx,games:e.games,jobs:r,device:i,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(s=>{vn("games.coverRequested",{game:s,prompt:xg}),e.go("build",s.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(Ig,"Games");var Dg=`
/* games: the Downloaded section (install/) */
.cs-dl { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.cs-dl-head { align-items: center; display: flex; flex-wrap: wrap; gap: 10px 18px; }
.cs-dl-title { font: 700 13px/1 ${_}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
.cs-dl-link { align-items: center; display: flex; flex: 1 1 320px; gap: 8px; max-width: 560px; min-width: 0; }
.cs-dl-link input { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 6px; color: var(--ui-text-primary); flex: 1; font: 12.5px ${_}; height: 30px; min-w\
idth: 0; padding: 0 10px; }
.cs-dl-link input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-dl-review { align-items: start; background: var(--ui-bg-quaternary); border-radius: 8px; display: grid; gap: 16px; grid-template-columns: auto minmax(0, 1fr); max-width: 720px; padding: 14px; }
.cs-dl-review .cover { height: 144px; image-rendering: pixelated; width: 160px; }
.cs-dl-review h3 { font: 700 20px/1 ${Zn}; letter-spacing: .03em; margin: 0; text-transform: uppercase; }
.cs-dl-meta { color: var(--ui-text-tertiary); font: 11.5px ${_}; margin: 0; }
.cs-dl-findings { color: var(--ui-text-secondary); display: flex; flex-direction: column; font-size: 12px; gap: 4px; margin: 0; padding-left: 16px; }
.cs-dl-findings:empty { display: none; }
.cs-dl-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px 10px; margin-top: 4px; }
.cs-gline .cs-gst.change { line-height: 1.3; white-space: normal; }
.cs-gline .cs-gst.change i { flex: none; }
.cs-dl .cs-sr { clip: rect(0 0 0 0); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
.cs-dl-conflict .cs-why { font-size: 11px; font-style: normal; margin-left: 8px; opacity: .8; }
.cs-dl-changes { display: flex; flex-direction: column; gap: 12px; max-height: 50vh; overflow-y: auto; }
.cs-dl-changes h4 { font: 700 11px/1 ${_}; letter-spacing: .08em; margin: 0 0 6px; text-transform: uppercase; }
.cs-dl-changes ul { color: var(--ui-text-secondary); display: flex; flex-direction: column; font: 12px ${_}; gap: 2px; margin: 0; overflow-wrap: anywhere; padding-left: 16px; }
@container (max-width: 520px) { .cs-dl-review { grid-template-columns: 1fr; } }
`;var Ug={id:"games",label:"Games",Page:Ig,css:[ng,Dg,rg],register:pg,listens:{"games.removed":og},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[Og]}};function qg({game:e}){let[t,n]=cr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(G,{name:e?"game":"sparkle",size:12})})}o(qg,"SwitcherThumb");function Gg(e,t,n,r){let i=o((s,l)=>s?.waiting?"Needs your answer":s?.busy?`${se} is working…`:s?.unread?"New reply":l,"s\
ub");return[...t.map(s=>{let l=n[s.storedId]??null;return{key:`pending:${s.storedId}`,title:s.name||"New game",sub:i(l,"Setting up…"),state:l,game:null,pending:s,stored:s.storedId}}),...e.filter(s=>s.
buildSession||s.id===r).map(s=>{let l=s.buildSession?n[s.buildSession]??null:null,c=!!s.buildSession&&s.session?.thisProfile!==!1;return{key:s.id,title:s.title,sub:s.buildSession?i(l,(jr[s.state]??jr.
unbuilt)[1]):"New editing chat",state:l,game:s,stored:c?s.buildSession:null}})]}o(Gg,"switcherEntries");var ud=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${se} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),Rw=o(e=>(jr[e.state]??jr.unbuilt)[1],"libraryWhen");function Wg({
entries:e,library:t,selected:n,title:r,onSelect:i,onOpenChat:s,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=o(()=>{},"onRequestSeen")}){let[p,f]=M(!1),[m,h]=M("menu");U(()=>{d&&(h(d.view==="lib\
rary"&&t.length?"library":"menu"),f(!0),u())},[d?.seq]);let[b,A]=M(""),[x,K]=M(null),w=F(null),E=F(null),v=e.filter(H=>H.key!==n),S=v.filter(H=>H.state?.waiting).length,N=v.filter(H=>H.state?.busy&&!H.
state?.waiting).length,R=v.some(H=>H.state?.unread),C=b.trim().toLowerCase(),B=C?t.filter(H=>H.title.toLowerCase().includes(C)):t,T=o(()=>{f(!1),h("menu"),A(""),K(null)},"close");U(()=>{if(!p)return;let H=o(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),re=o(ie=>{w.current&&!w.current.contains(ie.target)?T():x&&!ie.target.closest?.(".cs-b-ct\
x")&&K(null)},"away"),J=o(ie=>{if(ie.key==="Escape")ie.preventDefault(),x?K(null):m==="library"?(h("menu"),A("")):(T(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(ie.key==="ArrowDown"||
ie.key==="ArrowUp"){let ce=H(),ye=ce.indexOf(document.activeElement);ie.preventDefault(),ce[(ye+(ie.key==="ArrowDown"?1:-1)+ce.length)%ce.length]?.focus?.()}},"key");return document.addEventListener("\
mousedown",re),window.addEventListener("keydown",J),()=>{document.removeEventListener("mousedown",re),window.removeEventListener("keydown",J)}},[p,m,!!x]),U(()=>{if(p)if(x)w.current?.querySelector?.("\
.cs-b-ctx button:not(:disabled)")?.focus?.();else if(m==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let H=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];
(H.find(re=>re.getAttribute("aria-current")==="true")??H[0])?.focus?.()}},[p,m,x?.key]);let O=o(H=>{T(),i(H)},"pick"),k=o((H,re,J)=>{if(!H.stored)return;let ie=E.current?.getBoundingClientRect?.();K({
key:H.key,x:ie?re-ie.left:16,y:ie?J-ie.top:16})},"openMenuAt"),y=x?e.find(H=>H.key===x.key):null,I=y?g("div",{"aria-label":`${y.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.
x,200),top:x.y},children:[g("button",{onClick:o(()=>{T(),s(y.stored)},"onClick"),role:"menuitem",type:"button",children:[a(G,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),g("button",
{className:"danger",disabled:!!y.state?.busy,onClick:o(()=>{T(),y.pending?c(y.pending):l(y.game)},"onClick"),role:"menuitem",title:y.state?.busy?`Wait for ${se} to finish first`:void 0,type:"button",children:[
a(G,{name:"close",size:12}),y.pending?"Discard":"Stop editing"]})]}):null,W=e.filter(H=>H.game).map(H=>H.title),L=W.length?W.length===1?`${W[0]} is already open above.`:W.length===2?`${W[0]} and ${W[1]}\
 are already open above.`:`${W.length} games you’re editing are already open above.`:null,Q=[g("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>O("new"),
"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(G,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?g("button",{"aria-haspopu\
p":"menu",className:"cs-b-game cs-b-sw-new",onClick:o(()=>h("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(G,{name:"edit",size:12})}),
g("span",{className:"nm",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(G,{name:"chevron-right",size:13})})]},
"edit"):null,e.length?a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((H,re)=>g("button",{"aria-current":n===H.key?"true":void 0,
className:`cs-b-game${H.state?.waiting?" wait":""}`,onClick:o(()=>O(H.key),"onClick"),onContextMenu:o(J=>{H.stored&&(J.preventDefault(),k(H,J.clientX,J.clientY))},"onContextMenu"),onKeyDown:o(J=>{if(H.
stored&&(J.key==="ContextMenu"||J.shiftKey&&J.key==="F10")){J.preventDefault();let ie=J.currentTarget.getBoundingClientRect();k(H,ie.left+40,ie.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[
a(qg,{game:H.game}),g("span",{className:"nm",children:[a("b",{children:H.title}),a("small",{children:H.sub})]}),ud(H.state),re<9?g("span",{className:"cs-b-sw-key",children:["Ctrl ",re+1]}):null]},H.key))},
"list"),e.length||t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],te=[g("button",{className:"cs-b-sw-back",onClick:o(()=>{h("men\
u"),A("")},"onClick"),type:"button",children:[a(G,{name:"chevron-left",size:13}),"Edit a game"]},"back"),g("label",{className:"cs-b-sw-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-l\
abel":"Search your games",onChange:o(H=>A(H.target.value),"onChange"),onKeyDown:o(H=>{H.key==="Enter"&&B[0]&&(H.preventDefault(),O(B[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"\
search"),a("div",{className:"cs-b-sw-list",children:B.map(H=>g("button",{className:"cs-b-game",onClick:o(()=>O(H.id),"onClick"),role:"menuitem",type:"button",children:[a(qg,{game:H}),g("span",{className:"\
nm",children:[a("b",{children:H.title}),a("small",{children:Rw(H)})]}),a("span",{className:"go",children:"Start editing"})]},H.id))},"shelf"),B.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?
"No game by that name.":"Every game is already open above."},"none"),L?a("p",{className:"cs-b-sw-foot",children:L},"foot"):null];return g("div",{className:"cs-b-swwrap",ref:w,children:[g("button",{"ar\
ia-expanded":p,"aria-haspopup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:o(()=>p?T():f(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),
a(G,{name:"chevron-down",size:14})]}),S?a("button",{className:"cs-b-needs",onClick:o(()=>f(!0),"onClick"),title:v.filter(H=>H.state?.waiting).map(H=>H.title).join(", "),type:"button",children:`${S} ne\
eds you`}):N?g("span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):R?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?g("div",
{"aria-label":m==="library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:E,role:"menu",children:[...m==="library"?te:Q,I]}):null]})}o(Wg,"BuildSwitcher");var pd=126,zg=560;function Mw(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,i)=>({entry:r,index:i})).sort((r,i)=>t(r.entry)-
t(i.entry)||n(i.entry)-n(r.entry)||r.index-i.index).map(r=>r.entry)}o(Mw,"shelfOrder");function Pw(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(Pw,"labelNote");function Tw(e,t,n){let r=Math.max(1,Math.floor((e+26)/pd));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(Tw,"shelfFit");function Fg({entries:e,others:t,onSelect:n,onAll:r}){let i=F(
null),[s,l]=M({width:5*pd,height:zg});U(()=>{let p=i.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let f=o(()=>l({width:Math.min(p.clientWidth-48,8*pd),height:p.clientHeight}),
"measure"),m=new ResizeObserver(f);return m.observe(p),f(),()=>m.disconnect()},[]);let c=Mw(e);if(!c.length||s.height<zg)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:i});let d=c.slice(
0,Tw(s.width,c.length,t.length>0)),u=c.length-d.length+t.length;return g("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:i,children:[...d.map(p=>g("div",{className:`cs-b-\
shelf-cart${p.state?.waiting?" wait":""}`,children:[a(Cs,{game:p.game,label:`${p.title}, ${p.sub}`,note:Pw(p.game),onClick:o(()=>n(p.key),"onClick"),title:p.title}),g("span",{className:"cap",children:[
a("b",{title:p.title,children:p.title}),g("small",{children:[ud(p.state),p.sub]})]})]},p.key)),u?g("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"\
cs-b-shelf-more",onClick:o(()=>r(c.length>d.length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),g("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.
length?"With your library":"Being worked on"})]})]},"all"):null]})}o(Fg,"CartShelf");var Ps=o(e=>e?.code===-32601,"buildStatusUnsupported");async function Ts(e,t){let n=await e(qu,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read \
the game build.")}o(Ts,"readGameBuildStatus");async function jg(e){try{return await Ts(yt,e)}catch(r){if(!Ps(r))throw r}let t=await Br();if(Array.isArray(t.unavailable)&&t.unavailable.includes(e))throw new Error(
"Could not read the game build.");return{ok:!0,game:t.games.find(r=>r?.id===e)??null,device:t.device}}o(jg,"readSideBuildStatus");function Lg(e,t,n){let[r]=M(()=>{if(t!==null)return t;try{return e.storage.get("buildSelected","new")||"new"}catch{return"new"}}),i=t??r;return U(()=>{if(t===null){n(i);return}try{e.storage.set("build\
Selected",t)}catch{}},[e,n,i,t]),i}o(Lg,"useBuildSelection");function Yg(e,t){let n=Array.isArray(t),r=xe({queryKey:[j,"buildSelectionStatus",e],queryFn:o(()=>Ts(yt,e),"queryFn"),enabled:!!e&&!n,retry:!1});
if(!e)return{removed:!1,error:null};let i=n?!t.includes(e):r.data?.code==="NO_GAME"&&!r.isError&&!r.isFetching,s=n||r.isError||!!r.data&&!r.isFetching;return{removed:i,error:s&&!i?"Could not read the \
selected game.":null}}o(Yg,"useMissingBuildGame");function Hg({ctx:e,games:t,selection:n,onSelect:r,pendingGames:i,localPending:s,changePending:l,loaded:c,libraryError:d,unavailable:u,onLibraryChanged:p,playerVisit:f,backendReady:m=!0,updating:h=!1}){
let b=oe(Ke),A=oe(po),[x,K]=rm(e),w=oe(tr),[E,v]=M({bound:{},released:{}}),S=Lg(e,n,r),N=pe(()=>t.map(X=>{let ue=X.session&&E.released[X.id]!==X.session.storedId?X.session:null,Ne=E.bound[X.id],Se=ue?.
storedId,Z=(!Se||Se===Ne?.replaces?Ne?.stored:null)??Se??null;return{...X,session:ue,title:X.displayTitle||X.title,buildSession:Z}}),[t,E.bound,E.released]),R=pe(()=>[...Array.isArray(i)?i:[],...s.filter(
X=>!(i??[]).some(ue=>ue.storedId===X.storedId))].filter(X=>!N.some(ue=>ue.buildSession===X.storedId)),[i,s,N]),C=S.startsWith("pending:")?S.slice(8):null,B=C?N.find(X=>X.buildSession===C):null;U(()=>{
B&&r(B.id)},[B?.id]),U(()=>{R.some(X=>b[X.storedId]?.busy===!1)&&p()},[R.map(X=>b[X.storedId]?.busy).join(",")]);let T=B??N.find(X=>X.id===S)??null,O=R.find(X=>X.storedId===C)??null,k=S!=="new"&&!T&&!O,
y=Yg(c&&k&&!C?S:null,u),I=c&&k&&(C?!b[C]?.busy:y.removed),D=k&&(!c||!C);U(()=>{I&&V("new")},[I,S]),U(()=>(Bi.set(T?.id??null),()=>Bi.set(null)),[T?.id]);let W=!!(T?.session&&T.session.thisProfile===!1),
L=W?null:T?.buildSession??O?.storedId??null,Q=L?b[L]:null,[te,H]=M({}),re=T&&L&&te[T.id]===L?L:null,J=!!(T&&!W&&(!L||re));U(()=>{H(X=>{let ue=Object.entries(X).filter(([Ne,Se])=>N.some(Z=>Z.id===Ne&&Z.
buildSession===Se));return ue.length===Object.keys(X).length?X:Object.fromEntries(ue)})},[N]);let[ie,ce,ye]=bm(e,S==="new"||J),ee=w.has(T?.id);U(()=>{L&&Q?.runtime&&jp(L,Q.runtime),!(!L||Q?.runtime||Q?.
opening||Q?.failure||Q?.deleted)&&(T?.session?.storedId===L&&T.session.exists===!1?Ae(L,X=>X.missing?X:{...X,missing:!0}):Ui(L,T?.id))},[L,Q?.runtime]),U(()=>{L&&Q&&!Q.busy&&(Q.lastCompleteAt??0)>(Q.seenAt??
0)&&Ae(L,X=>({...X,seenAt:Date.now()}))},[L,Q?.lastCompleteAt,Q?.busy]);let{onClosePlayer:Pe,onFrame:z,onPlay:ne,playerOpen:$}=ah(f,T,Q,!D&&!W),V=o(X=>{m&&f.choose(X===S?null:()=>r(X))},"select"),de=o(
()=>ut()?(P.notify({kind:"warning",message:Lt}),!0):!1,"refuseWhileUpdating"),Te=o(async({idea:X,name:ue,plan:Ne})=>{if(de())return!1;let Se=null;try{Se=await Fl(ue.trim()||"New game",ie);let Z=await Gr(
{action:"start",stored:Se,name:ue.trim()||null,plan:Ne}),fe=await Fc(Se,Z?.pending?.createdAt),bt=Z?X.trim():Lh({idea:X,name:ue,plan:Ne});if(!await Tr(Se,bt,X.trim(),[],{mustLand:!0}))return Gr({action:"\
cancel",stored:Se}).catch(()=>{}),ut()||P.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Ze={storedId:Se,name:ue.trim()||null,createdAt:Date.
now()/1e3};return l(We=>[...We,Ze]),f.accept(fe),r(`pending:${Se}`),p(),!0}catch(Z){return P.notify({kind:"error",message:`Could not start the conversation: ${le(Z).message}`}),Se&&Gr({action:"cancel",
stored:Se}).catch(()=>{}),!1}},"startGame"),Me=o(async X=>{try{await Gr({action:"cancel",stored:X.storedId})}catch(ue){P.notify({kind:"error",message:`Could not discard it: ${le(ue).message}`});return}
l(ue=>ue.filter(Ne=>Ne.storedId!==X.storedId)),V("new"),p()},"discard"),Ce=J?null:L,we=Ce?Q:null,St=we?.items??null,Re=E.bound[T?.id],Ve=Re&&Re.stored===L?Re.replaces??T.id:L??T?.id??"",[Nt,Jt]=M(null),
[wr,Wt]=M(null),Bt=F(null);we?.busy||(Bt.current=St);let hn=pe(()=>Vi(yo(Bt.current??[])),[Bt.current]),Qe=o(async(X,ue=[],Ne=X,Se)=>{if(de())return!1;let Z=f.state.get().capture();if(!J)return Z&&await Z,
L?Tr(L,X,Ne,ue,Se):!1;let{id:fe,title:bt,projectRoot:Ze}=T;if(tr.get().has(fe))return!1;tr.set(new Set([...tr.get(),fe]));try{let We=await Fl(bt,ie);if(de())return!1;let[xn]=await Promise.all([Gr({action:"\
bind",game:fe,stored:We,...re?{replace:re}:{}}),Z]);return v(eo=>({...eo,bound:{...eo.bound,[fe]:{stored:We,replaces:L}}})),p(),await Tr(We,xn?X:`Work on my existing hermretro game "${bt}" at ${Ze} (s\
elect that project first). ${X}`,Ne,ue,Se)}catch(We){return P.notify({kind:"error",message:`Could not start the conversation: ${le(We).message}`}),!1}finally{tr.set(new Set([...tr.get()].filter(We=>We!==
fe)))}},"send"),ot=o(()=>{T&&L&&Q?.missing&&!tr.get().has(T.id)&&H(X=>({...X,[T.id]:L}))},"startOver"),je=o(async X=>{let ue=X?.buildSession;if(ue){try{await Gr({action:"unbind",game:X.id,stored:ue})}catch(Ne){
P.notify({kind:"error",message:`Could not stop editing ${X.title}: ${le(Ne).message}`});return}Ue("session.set_hidden",{session_id:ue,hidden:!1}).catch(Ne=>console.warn("[hermretro] could not show the\
 old conversation in the sidebar:",le(Ne).message)),v(Ne=>{let Se={...Ne.bound};return delete Se[X.id],{...Ne,bound:Se,released:{...Ne.released,[X.id]:ue}}}),S===X.id&&V("new"),p()}},"stopEditing"),Ct=F(
{key:"",value:{}}),Rt=pe(()=>{let X={};for(let[Ne,Se]of Object.entries(b))X[Ne]={busy:!!Se?.busy,waiting:!!Se?.items?.some(Z=>(Z.kind==="clarify"||Z.kind==="approval")&&!Z.answered),unread:Ne!==L&&(Se?.
lastCompleteAt??0)>(Se?.seenAt??0)};let ue=JSON.stringify(X);return ue!==Ct.current.key&&(Ct.current={key:ue,value:X}),Ct.current.value},[b,L]),vr=T?.title??O?.name??(D?"Build":"New game"),Ln=pe(()=>Gg(
N,R,Rt,S),[N,R,Rt,S]),zt=pe(()=>N.filter(X=>!X.buildSession&&X.id!==S),[N,S]);U(()=>{if(!m)return;let X=o(ue=>{if(!(ue.ctrlKey||ue.metaKey)||ue.altKey||ue.shiftKey||!/^[1-9]$/.test(ue.key))return;let Ne=Ln[Number(
ue.key)-1];Ne&&(ue.preventDefault(),V(Ne.key))},"onKey");return window.addEventListener("keydown",X),()=>window.removeEventListener("keydown",X)},[Ln,m]);let Yn=a(Wg,{entries:Ln,library:zt,onRequestSeen:o(
()=>Wt(null),"onRequestSeen"),request:wr,onDiscard:o(X=>Me(X),"onDiscard"),onOpenChat:Or,onSelect:V,onStop:je,selected:S,title:vr}),Hn=S==="new"?a("header",{className:"cs-b-head",children:Yn}):g("head\
er",{className:"cs-b-head",children:[Yn,a(Yh,{builds:hn,chat:we,game:T}),a("span",{className:"cs-grow"}),T&&!W?a(Hh,{builds:hn,busy:!!(we?.busy||we?.opening||we?.missing||we?.failure||ee||h),game:T,stored:Ce,
onRestore:o((X,ue,Ne)=>!de()&&Vh(T.id,X,ue,Ne,(Se,Z)=>Qe(Se,[],Z,{mustLand:!0}),p),"onRestore"),onShow:o(X=>Jt({key:X,stored:Ce}),"onShow")},T.id):null,O&&!we?.busy?a(q,{onClick:o(()=>{Me(O)},"onClick"),
size:"sm",variant:"ghost",children:"Discard"}):null]}),Vn=we?.busy?we.items?.find(X=>(X.kind==="clarify"||X.kind==="approval")&&!X.answered)??null:null,gt=a("div",{className:"cs-b-hello",children:g("d\
iv",{className:"cs-col",children:[a("p",{className:"cs-small",children:Q?.opening?"Opening the conversation…":`Tell ${se} what to make or change in ${vr}.`}),Q?.opening?a("div",{className:"cs-b-skel",
children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),Le=d||y.error,vt=Le?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:Le},"library-error"):null,Mt;D?Mt=Le?null:a("d\
iv",{className:"cs-b-empty",children:a(ze,{quiet:!0,children:"Reading your games…"})}):W?Mt=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is\
 in the ${T.session.profileName?`“${T.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):we?.missing?Mt=g("div",{className:"cs-b-empty",children:[
a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),T?a(q,{disabled:ee,onClick:ot,size:"sm",children:"Start a new conversation"}):null]}):
we?.failure?Mt=g("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${we.failure}`}),a(q,{onClick:o(()=>{us(Ce)},"onClick"),size:"sm",variant:"\
outline",children:"Try again"})]}):!we?.items?.length&&!we?.busy?Mt=a("div",{className:"cs-b-tx",children:g("div",{className:"cs-b-col",children:[gt,($||Tn(T))&&!Q?.opening?a("div",{className:"cs-b-he\
r",children:$?a(Io,{ctx:e,game:T,note:null,onClose:Pe,onFrame:z,stored:Ce},`player:${T.id}`):a(qr,{game:T,onPlay:ne,state:"ready"})}):null]})}):Mt=a(zh,{chat:we,ctx:e,empty:gt,game:T,onClosePlayer:Pe,
onFrame:z,onPlay:ne,onSend:o((X,ue,Ne)=>{Qe(X,Ne??[],ue??X)},"onSend"),focusTurn:Nt?.stored===Ce?Nt:null,onFocusHandled:Jt,playerOpen:$,stored:Ce},Ce??"none");let gn=S==="new"?g("div",{className:"cs-b\
-chat cs-b-attract",children:[a(ma,{id:"platformer"},"level"),Hn,vt,a($h,{onStart:Te,updating:h,picker:a(Oc,{ctx:e,onPick:ce,options:ye,pick:ie,up:!1})},"new"),a(Fg,{entries:Ln,onAll:o(X=>Wt(ue=>({view:X,
seq:(ue?.seq??0)+1})),"onAll"),onSelect:V,others:zt},"shelf")]}):g("div",{className:"cs-b-chat",children:[Hn,vt,Mt,!D&&a(xf,{busy:!!we?.busy,game:T,fresh:J,disabled:!!(!m||h||ee||W||we?.opening||we?.missing||
we?.failure||!J&&!we?.runtime),onSend:Qe,onStop:o(()=>{jl(Ce)},"onStop"),picker:W||we?.missing?null:J?a(Oc,{ctx:e,disabled:ee||h,onPick:ce,options:ye,pick:ie}):Ce?a(gm,{chat:we,ctx:e,disabled:!we?.runtime,
stored:Ce}):null,placeholder:h?"hermretro is updating. You can send again in a moment.":ee?"Starting the conversation…":we?.busy?`Reply to ${se}…`:`Tell ${se} what to change in ${vr}…`,status:we?
a(lh,{chat:{...we,stored:Ce},onStop:o(()=>{jl(Ce)},"onStop")}):null,ask:Vn&&Ce?a(Dh,{item:Vn,stored:Ce},Vn.requestId??"prompt"):null,stored:Ce},`composer:${Ve}`)]}),bn=S!=="new"&&we&&A?.stored===Ce?a(
um,{chat:we,onWidth:K,picked:A,stored:Ce,width:x},`helper:${Ce}:${A.key}`):null;return a(Kt.Provider,{value:ch(T,we?.items??[]),children:g("div",{className:"cs-b","data-helper":bn?"true":void 0,style:bn?
om(x):void 0,children:[gn,bn]})})}o(Hg,"BuildPage");async function Ow(e){if(ut())throw new Error(Lt);let{data:t}=await At(ai,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(Ow,"createStudioProf\
ile");var fd=null;function md(e){return fd??=Ow(e).finally(()=>{fd=null}),fd}o(md,"createStudioProfileOnce");var va=[j,"install"],Os="installStartPending",Vg="start_admitted",Iw=6e4,Dw=new Set(["idle","running","done","failed","cancelled","interrupted"]),Qt="The install status could not be confirmed.",Uw="Th\
e game tools are being installed.";function Wo(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&Dw.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r||e.legacy_progress===!0&&!Object.hasOwn(n,"run_id"))}o(Wo,"confirmedInstall");function Vt(e){return e.storage.get(Os,null)}o(Vt,"pendingSt\
art");function Xg(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Xg,"validAdmission");function gr(e,t){return typeof e=="number"?e===t:Xg(e)&&e.boot_id===
t?.boot_id&&e.deadline===t?.deadline}o(gr,"sameAdmission");function hd(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(hd,"installBusy");async function Qg(e,t,n=!1){
let r;try{let s={action:"status"};t&&(s.admission=t.admission),n&&(s.retire_legacy=!0);let{data:l}=await At(yn,s,3e4);if(Wo(l))return l;r=l}catch(s){let{message:l,notLoaded:c}=le(s);r={error:l,unsupported:c}}
let i=e.getQueryData(va);return{...i,...r,ok:!1,install:i?.install,legacy_progress:i?.legacy_progress,code:r?.code,expired_admission:void 0,unsupported:!!r?.unsupported,error:r?.error||Qt}}o(Qg,"fetch\
Install");function wa(e,t){return e&&t?.ok===!0&&gr(e.admission,t.expired_admission)}o(wa,"expired");function gd({ctx:e,enabled:t,polling:n}){let r=De(),i=F(!1),[s,l]=M(null),c=Vt(e),d=xe({queryKey:va,
queryFn:o(()=>Qg(r,Vt(e)),"queryFn"),enabled:t,refetchInterval:t?E=>{let v=E?.state?E.state.data:E;return Vt(e)||v?.ok===!1||hd(v)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&Wo(d.data),p=hd(
d.data),f=!d.isError&&d.data?.code==="BROKER_LEGACY"&&!p,m=c&&!wa(c,d.data),h=s===!0||!!m&&gr(s,c.admission),b=d.isError?le(d.error).message:d.data?.error,A=m&&(c.error||Qt)||!u&&(b||d.data&&Qt)||null,
x=!m&&!p&&(u||f);return U(()=>{wa(c,d.data)&&gr(c.admission,Vt(e)?.admission)&&e.storage.set(Os,null)},[e,c,d.data]),{...d,busy:p,canStart:x,start:o(async()=>{if(!t||!x||i.current||Vt(e)||ut())return null;
i.current=!0,l(!0);let E=null;try{let{data:v}=await At(yn,{action:"prepare_start"},3e4);if(v?.ok!==!0||!Xg(v.admission))return{ok:!1,error:v?.error||Qt};if(Vt(e)||ut())return null;if(e.storage.set(Os,
{admission:v.admission}),!gr(v.admission,Vt(e)?.admission))return{ok:!1,error:Qt};E=v.admission}catch(v){return{ok:!1,error:le(v).message||Qt}}finally{i.current=!1,l(E)}try{let v;try{v=(await At(yn,{action:Vg,
admission:E},Iw)).data}catch(R){v={error:le(R).message}}let S=gr(E,v?.admission)&&Wo(v,!0),N=v?.ok===!1&&(gr(E,v.admission)&&typeof v.code=="string"&&!!v.code&&v.code!=="UNAVAILABLE"||v.error===`Unkno\
wn action '${Vg}'.`);if(!gr(E,Vt(e)?.admission))return null;if(S){if(await r.cancelQueries({queryKey:va}),!gr(E,Vt(e)?.admission))return null;r.setQueryData(va,v)}if(S||N)e.storage.set(Os,null);else{let R=v?.
error||Qt;e.storage.set(Os,{admission:E,error:R}),v={...v,ok:!1,code:"UNAVAILABLE",error:R}}return d.refetch?.(),v}finally{l(v=>v===E?null:v)}},"start"),starting:h,unavailable:A,confirmIdle:o(async()=>{
let E=Vt(e),v=await Qg(r,E,!0),S=Vt(e);return i.current||hd(v)?Uw:E&&!wa(E,v)||S&&!wa(S,v)?S?.error||E?.error||Qt:Wo(v)?null:v.error},"confirmIdle"),updateBlock:f&&!m?null:A||(u?null:Qt)}}o(gd,"useIns\
tall");var Zg=["firmware","devmode","devicecli","hardware"],qw=["profile","toolchain",...Zg],Gw={profile:"Create the hermretro profile",toolchain:"Install the game toolchain",firmware:"Update your Chromatic",
devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},ka={firmware:"firmwareDone",devmode:"devmodeDone"};function Is(e){let[t,n]=M(()=>{try{
return{...e.storage.get("setup",{})??{}}}catch{return{}}});return[t,o(i=>n(s=>{let l={...s,...i};try{e.storage.set("setup",l)}catch{}return l}),"update")]}o(Is,"useSetupMemory");function Jg(e,t){let n=t.data,r=e.engine??{};return t.isError||n&&!n.ok?"error":n?(n.missing_required??[]).length||!r.present||r.verified===!1?"todo":"done":"checking"}o(Jg,"toolchainState");function Ds({
backend:e,status:t,doctor:n,memory:r}){let i=e==="ok"?t.data:null,s=i?.deps?.device_cli,l={profile:i?!i.profile||i.profile.is_studio&&i.profile.studio?.claude_login?.signed_in!==!1?"done":"todo":"wait\
ing",toolchain:i?cp(i.node).ok?Jg(i,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:s?s.state==="installed"||s.state==="bundled"?"done":s.state===
"unsupported"?"blocked":"todo":"waiting",hardware:i?i.hardware_enabled?"done":"todo":"waiting"};return qw.map(c=>{let d=Zg.includes(c),u=d&&r.hardwareSkipped&&l[c]!=="done"?"skipped":l[c];return{id:c,
title:Gw[c],hardware:d,manual:c in ka,state:u,complete:u==="done"||u==="skipped"}})}o(Ds,"computeSteps");var bd={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Develo\
per Mode",devicecli:"Device software",hardware:"Hardware tools"};var _g=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
y6sFLPF9IbsRJb8RIb8UeLlIwO6ei","pcAUIDwZcuVugX4HDiEaJ0Q2T3kA//9/f3//AP8AAAA0VJUvTIkrMlItRXdGOFlCZrU6XKNFVnM+UHcqKlH+2ZQdKFA+YatJ","aJZoSWJWQV2hg5dmW4cpOmUeMFdHbcIOGDF0U2r956NKcckSHkqUhY7ZmYtTY3lsd4hSR\
2krZHWReZDjp45PWoeomo3yx5Jr","pKP+4ZdvZ4vqtpBqaXcLFi0MFy+NZ3ILFSxmRV2zpJEMFy4XITv+86hNEj1kAAAAYHRSTlMe/+ce/17//5z////y///T//0d","5KRc/xck/wz//1jOnZMF/7MD/0VhhAECAQD+/v7///7+///+//7+/v/////+//77///+///\
///////////////////9wsf9P","//+Q+/+RVpqaAAAkVUlEQVR42u2dC0MaydL3HVxR1OBqErPJZvfsOe/zvFenZ2AG5KYoJCFACLhhiUSj3/9bvNX37pmeK+S2","a+8G0SDhN/+q6qrunu6Nk39Y23gAfgB+AH4AfgB+AH4AfgB+AP5egP/fb0//WcC/vH79++/7v\
x1tHv3yjwD+5V+vSbusXj75","7enTfwDwa639/uTJ06PNzc1/CvAlFbu6//Tp1ubfHvgSt9dV8gUsfP8JqP33A/5Nist5+f9E62r16eZ3beIZgTd/V8yZMler","mJOwkq/42ZOtra2/B/B/qQb9mkh7yVm1dlnd39nZ+g7Fzgh8FBT4NZc4onkeiL354wL/i6nLQtY\
ldtvLGF7aDnZA7R8V+JIC","C4OOAG7iP6R5XpNKfXCATfzZjwZc5cgsQEfpS4gZs2yevQMm/uKHAcadUpWqy7vfy0uDC3N9PY7sgdDQsNwAfXBwsPOt4ll2","4Mvqa8kb58DNJgaX4jYJMEP3bNs++BbxLDOwyK2YNV9G0zKBVUzxlTDD/ySevXjx4vsEPvrXa27HT\
N4ofZvMonnY8oLNtgmx","TaSG9tW67I2siTROJ6uvuQPH9kbSmo3EsrFvQO2tZ98ZMO2QqkzkuIyDalwltCZkCauxH2DqzS9o4nkUFt3RJY/ITE/CRn/E","ablhG0zajmnoi8WzTMBPeHym7kueeE3Nhllo4oGZPQZphcZx1Die7fz72YtvCHzALfk1rQ+qAWAKLcG\
iHNj2ZLSKafQVa87P","MgH/7lWV/og8NBmWatlBC6bfN3X/TQEsuRFWe/OrA//ye9UmBa/SHYFUIl2WYbkqoOlHDqub5MQmEz+gBefXA376+tLzqP+K","Lon6o+7HTenEekBOG7Li22rxLBMw+K5NvFcFxiChIqEZ0+2uwKrFs80Xm18Y+LfXgliMaxCCZjXgsibkN\
XCG2k52tTMAH/2O","02hi1HJAgwI3DamUsdlfhnrziwD/QuYbSNwKAtOuVo9OXwFVukj6rDQLMMuuVKO2GTA1ZY/9815EgDYnVWtTenPNwE9ZUgkx","SiAbgHOIidBaqPeP1gr8X7/zBNoWvVCT/EMsQDWreYHXJHYrDfFGlpjFcqym7QVcmAEzE+aWzBiQ/ZVaq3X\
4bJ0mffma14O2","bQT2EP2O97XSb9dks4nA3cfP1gf82+vwEKXuwhSTADfDiQZhRl8W2LlIJN7IMiR9ySqk15casLBomlUSaonmydD0haVutdyG","8/jFuoB3qqEhjqYGzHy3KSIXYsBIjUkuQ/4C6GDSjYvu4401AT/xQiM6WlfLvms2hZUHU2fEQKnSvK3VpBsN1\
7leD/DTS8+u","pgb2TLWCAEbYvJFLnrprhIZ36wLwv9cEXBW9UdXswrYI0k1J6XmiZ6KPLtMVUMXHpKKvizp2rCA18NYlSyojgHkqWQ3FLMTM","mPbJHpeUAFNKKrO7RrF3IuuJjdTLlSA+e/oAVjOYLHs8ZmGFkSlmEWsmpDa1bAXelq69BuSDo9WAj2hS6YVcODQ\
+R3/Y5HGa","+znrhxG2afgjeikkfi4T60zUXjNTZr2RvlTCQ3a2AVgzbOWDsCRTKRAoNeKwAWDGiERsw66NUgA3IzLrF6sAb9I+SYvUXtpq","FX/hwIj3wW4Q2OXEIbFj3z4CGLVaxqwrLfC/eAHsydkGL2P0JNRIdsVSRwrsuiobEm7PXmMU14scJIvIrNMC79OkU\
jdqL2vt","p/gnC9JI5tk2i2dSXRnv2F8EuGHwMDpjw4mmgTgLMOuKZDXsGetZFFvps7SDxzBp4rZOhDSX5mmKbuKJwE6YOCXw0b7S+QaT","acVokd5ianwRs9Rs05a/JIHF14Dc0KKBkd2yGxcXbiiz3kidZ/FxLD3DbLI6H4nPa2gRLs1hXAU7NOyjfeUXgxPHKNx\
q1QC4","63xeAVidHFWWr5Ci0LajaCO4keq6BDsQs5Bq9IHiEqUBdrHCeYG3LqsmYjYdTGaT0kFHqi3qijAwD+ooDOzFuDAo7LhOYSMP","8NGBZwam/3l8MpjkGmZQ13VdNwobBeE97SIgmqCGgL1Y4O4qwEpS6WmrsTy5+sxT1ySx0o9AuloT8TZuyNYLxipkAoYKL\
Rp4","ChbtuI1PuUz6l2rTNiziUKZIPQ1YhjI3onHsuA7MDrg50vqDeOBWa3px0eh2e/mAcTFsR6/SoUtXgvNLNqeOZHajqXWBRccl","XQDRwYaoqECAL/ICH+G0I1T+N3m1JBZz6MuweA0RSy0dO25OwgDMBkijgUmvlBP43/skydCjlqeO5LCpltBCHS8wAhPPHG3\
h","ro2UwRJcTcN/zdg8q0uAr/MlHqEUS9aGsgjWpviVRTqevTq1kmaxAjMeeEqDdLfxOVdq+VStlMJJpYIsrJhNuESPtsWGsoSa","kEJ7TRtFxywAbnTdu3zAT6qhpJIVufCerB/xTKWqlzBnaIpjyQbOOyUv2vWn2IUx8MdVgIlR076IAnff4AZXsuu6eYcYI8WO",
"z81obqKUk4bEEj5XIVd5+H+eKLVhUyjsoV7jDWsNQo1WGFDO5Nfh8tmcSTfyAT9VIpUnXdjrvgm0RuMxaI3Sz/rmCuJipNN1","44Gd1YFFpCaj7Y/fGFoDU3PPzmPibmKPLZPzqPSUZ9KrA7NemI5IN95ENmzibqDgW4OFi/SMPouMarT6N2TSqYA3n4RXQ5P3","1\
RDro4aJehWx3YQWN61m0zxrIxewYfU3iVk6ncOfUNQGfsRP6g4O4uvVGsW4rwR21wTcpFl0s6tIiTkpn7lh6rVpjZKuH+LD","HfmAj8ICkzTqMeaLZpSwdYXaXQd10lsgPFOMFb7OBfwkeH8Oc+F6I1V748+1q1KnFp47UUnxohYBdrrhPCs7MF0LTd43Wt16","Vzf\
n9Vp4mqUAeC1A1+2tCtzkyCRmOX6Uxr6VRv16fQULT1Y4NzAfg28KYFr5d7tWNEsjdVvJwmNjFgB/ygO8FfDfKgd+08jR","6kTaOnmQzVmv1gzYuLwlK7BwYc9djTHcIvprlBMY8qxcwJvBIN1kxb8VLTHHS2Q0Uq8azWQmnQ9YHaOkvAQY1UOMGdEya50e","uEYz6\
Y1cwE1tsqHJXNhz33TnlNH8ycd+PO/4P04OC091Efg8Wi8ncJOv3SHqcuBufWyRD+aOjJ/XtxIU7ua38ARsCuzmA/6/","T7T7Kasi7XCyu6fhZ6NWmt/sdsPFL0qMWfmAX+yzSRXl7naaWGbmtcYGw3aTrhC7TA7XOtGoccwiLuxc5zLpA977asAeqq9F","4ajXOY6\
D//BHh7I7TlcdVogcwGtdYOC7T3mWLR1xcatsEpjHrIxY3ai/5XiCsa5y6k3R2o0ERmwezZhnJQPvsPyKzfQ3RWJp","gHpDDNeJsWfH8rmlMtAcjVw/FJdYRsyjZQJWtiGxdWBHEA66Jg25LuR/vxJST7xFJmg3DrhLM+mNPMBPquLu4KYapKWsc4tn","HCMnGG2UT\
8jpAh/8Mb4Ij31r4VfgeWrqupOwMN6wnCUV8CaXlYcsNkmqxCyqESdN8MKAtm9ms8XitFws37/6UC4+L3Xo26X4","1W4kL5lHaziGaaU0wFt8wpvty8Filu0yZ9XCTWof5KY8vn316v4e/ryi7f6++DgKty5+lQauBODuKsBioEPctAJB2v+PNNNs","7ueMHWwRfr1\
UxpQfTk/hf2gf4JvT2WI8n8oeqR52DtwqFTemG7adi7zAz7aq6rIGviKLJJZTwQsROAvwSxyxHR8r+oqiyobF","9nmMk3jsoQKNPaD46h+ACxs5gDeFA4u7+mViKRSbJlh0UJ8uaPacmPFpqMEPreelMeVkjBWnXgm2uDyLVP+GWZZUwFW+hUFT","TSxRqF+J4/X1G\
I2ttHN7/yokL2v39/e7j1U4p79wArzd5Oo/J3AzCMxjVoYQNX9ZdxQrrdSdRdko7yn35dNiXUF0RoN6WmAk","Fmh9zgO8FdrMgKcdSQasJhP0scKstFLvz6Ll5Xa9qKjEQYErblSNiOgsi9PtbeQB3lE7JSlwCJj2THUVV3BWKvrHdSrF+xh9","GXG5oxEbgCNjlk3\
m/nMCB/ar8EQx7IicONQJVypaxAm2egd4PnyIBcZWfdsx/z65ACge2DyPlgy8eVCV264olYMdDLzxiNrP","nUo/3p5Fn7yrCOvwt2FXFCVk0jmBt7SNSETaYSPWMUZaXIB37stX1LEDnyY2bPQdfhnlxWTv8zJ6pT2dVnKdjyd5geX2lASY","rIirpG9Y/vFYAS6+S\
gMMKQiN1EarGSfMsjjGWZYUwFVts5kmvxGrm4E3YNJ1p5zCoqlRz+pR7+rmmlZKBD7CQdqThT9PLO0M","AteteV1xZKfzPJW+xKhPF1HvGhuz6HBHLmCxb2FTLA5OBHbqmg06L7nIY+yMJKVMCwxGnREYJWXS8cCbYj87uT0WWSEVa8Jj","ZslqOozTKwunS2k9mNr\
0/W3Ev5KQScOi0uuTfMByBz+2hDQyZjk8QFlKCFfFHuMrUT9N58FM4pmZd5wE7OYDPhBbgeEbgqVF","dwVfqL9IauNX6YEhUC/qkTELmW/+iptHSwHMVruzxd8i7YjNMqJbf1xZpLZoIvFz+CVrbACOvx/NuCItJbAnt2rEGqOMQVpr","Vr/+PBvwfb8ynozjYhbKM\
I+WBLwpwhWhbaaJWQmdcv32Pj0wTi+VX+6Qhw58GSPlbtsM82hJwDtNsd8bv6WBrFMOXvGxwehC","L4GH5dvdZTGLwh9elTms1saR93Ci2Hm0VMD6rRvkjUPAk2TgOX5Y7hbfvn3//q+rtMD3xY7Kyp+PkR3pwrAdD3bhjye5FfZC","wC9zm3S9Mj69+uv927fFv66\
u+GBlbAFxqwBjSxIKG1eCIDKPFjmtlAC8KbYwFDth2/YqMavS7lT693ikEqCBOlFq0hFLfbEl","kWeubdgMgdz4sRLwlicsuqkKPI3iGczNP++wh07xbfHt1Wn5FKp/EBeoi4Q6UmsA3lUUFq6MbMOaALIIkwXpnMBN1YObAng+","Mef0Ly0dWPmEzP/GbfDiIjBSa\
TGloI7sloIRi7iw7sPihgA38vasFMCbW8GQxRLLyVkgSLH+ojLphz6b/JDn4w553eyeejFl","pCM91K3ZT/RxnkplHnpXkwtTYJFnfc6xF8+mpwOLWzImZ2fHBJJJKCSoGNQQH3I0Bgde9itlOmCp2PMHwn1FqOl1+CBiFnRL","fd8EbEcDR8+jJQGHNyMlLnx2dqZ\
ddClB2xp3Ylplwqz3FRAG7Tms9SmpljoGkzYN0boSuLsCsLobNrPoFgBP2sqn6AvK8QI/","HUdRV0bzTn8JSO/fDm6pkB8YI1OW/IRq/f49hLf75wouedv2uHOjujAKANNi+O5TDuCd0KkM9CbHOQCfHY8r4eDZ6ZBquFA3","G3aFVsowwnP1aNkXCQjXWir7gVyGv\
0D8v86WfQh343a7jf/QdmNKKulNPXxRaeEkL7A8k4JumERd+Gxw1g/zdMb1Qq9QKI0O","jcBQD3d2d5ftfhmYHj3qX10JZTk0VZZpDR58tdyFl5wpsO0KoAdWpiHVhWOnlRKAm+oRFJ7YGQsDB4yaaNvr1UvOYs+yrLJR","4srcunlL8o2f905/frT7nNvze9pNMQO\
/YinJFR7hgVylD9dIaYv2zdiYdqwMvHnQDO2Sha/rdECABwGcQs9/XijvlfxZp3DX","q4doX46xYeJcugjAVz8/ejTmyp71j5VeSQlmV29BTnAYidvpWxg4HLMQA57STPo6B/CW4VAGGqQJ8UC36Uqv55cO9/Y6hUK9","V+j1QJo2DjEQY+ChAjIt+uObMTzv7z463\
fsZFF4y6/350XL3lEcqnnZ9+FA+/esMX55d1aDb8AZYYWUbKiQFdkX1v7EisK3s","9TanwJB80KBZ4cCF3qLs3/WcvfJh7+6ud8eEgSg+mcxA0t1+u7MEgD4FfvToLW6PTstAPPjAIhXvnMnqAHiH3V3Ng0lTlx/q","QTrmfrQUwE3hvJ4aHkZn1KTPJtBRVCZWhXy\
eSt3vWYMCaNvz96y70p5VcNjnO4bXPsJeu2xXdt+/f1989OoVAPdvTzEek3t2","daV0xYT6tEj74CDvWG7mEXBhN2keLQ54c4eft6Egy5iFkZcdbmSVdmGxV9jrlDoAXBhYTu92r9TrkL+dDACYhKlH/XEfV8Tv","IUaDC7/FjKc/lwn9cZEYOE+7wJ5xCD9bLtvBd\
jM23U2s9kpuXCYdDewpO4ErvPaZaBP8z9/gD2H1eyWr1+mVS8BLZC5ZVo/Y","cxtfmhmVsY+/H4MXP4fnUERgHX9+VYa/Wp69ZY0kYtieTxek0uh3QsBaqYT0bpjMo919PMkJLPYwlG/e4rhTKJo6BPemPen3","CtbgrlR0Slap5AA0/F/HF2NJem3mtbsQyUb9zvj\
luN/epQnWW6r9I557COgizdXb4Ta2Dfs2IWrRCdNKscC2F9gMnMcs0kY+","/APj8Rigbvr98bjXOxwMyoVeea+8t1e+Beie029je8amQL12uZRydXbL5VdlSDV+JpeizxIQiNVFRl3cXe62TW1f2woRaS68","AvCBtg24AEY4Zg0GU9+t4TYet8+hzQG4tz0EW97j0\
IXeeH7Ors7gbRm7bX9y3GlTZLhMlcouXoP3Aeu7u6CMEKnwGN8VGfl6","X3z/dmkAVrbKQ3zskgPTTDqm+k8G5jLznUjBRAcTkLdG2/ScAHd7tDkQne+gN15YEK3xX9A+e4Cj1HIJCemN8sn7t3gpT3H3","eX9W1uz5VbEN0e0MoCOAlU23smbSscCefkgQSTsAeC5\
wazWXEM/rBQpcAnu29vZKt4OeQy4Fi+mDfn95jI1bJV70b/qn9+UF","WcJElMX2TIIZ2DM4RB8/tA29Uqhf0hPLPNstb/GNR3SLJjHLl7w11yfEd9hpcbsDa94rl/cW9TnVngFPjin6sRJuB5Ob9nOr","zJaWwmq0MhTKbCS3CBl1cXmTKmatBXgneCSSZ7OYNVF5g\
Rhr7PfKC6pxHXit0l4JhnTOVWLR+jrES5xrzoqn97PlrNxvLwkj","6a2LxfdFg8C4G9ZLB4RkYpmcSccDB7bZwHmWas/cqknMoq0ABr03K/XOeZtPNN5BiGEEEewlRHqI9/+RV+OmDZMURWsyoVZ9","Ix+QYb9aCjxlmfTdSV5gQ6809YO8tZo/xcCOc0dsGoBLBed\
cEg804EkQuG98ir8bSJOY4+8n4ZilZtIoeR4tGnhL2UdF3T3Y","dsO8JHKNiQkTRz4sOc78fCqYjwM2HbRR49P2zfKMVCkDHOj6Fg5hFrkk+gZLSAvSdsI8WgywYZskuoV/zdR8fwqePO3We3Wa","Wlp7Vn3KgCdnmsZnjEsFnffbwevQl65wjP+238cZDjRa/dNN5\
g29krMGYC8RGEIXQPsgb5llWf9tTaO8eEJNk3rzDXmc9xcj","rGEff4cf+0v1l3bbfdF87sJIORSFj1jS+9E+Zgfe3Ik6OKYW3Vy30et1Srd7s97YKbyUXjxRYbHaRC1rOYGQtHsGcblPgdqj","BX5yfq7jYmIJzBNLzapFYklW0X7KHrQ2Dbsi8d1UXTdCZUi/cJg\
u3N3V5/NzpQmLnszBDObzCXAfH3NDx4FYNPoL/UmwL5PN","tEcaUoCTEsu0wKxU+snabvm4bnB9P6Sww/PL8bnWWJweTKZujXw0H2MOJiJ+HzOJ+/w3pgEvWJqBEQpU/0707VnxwEdmYLT/","E27W9qjlh7T273hf7Li+TnxMoy3v0Vx/PoLLMD+f0BFfLrJ6jSZRE\
iub84rdrLV5tIRzPMzAkS68bQHwr78S6n0KXfOZQcvk","w61NdWI86AH2LL2dX5E5I5v0zwPXSI/sEyVmaeNZSBmxTJ5WSg/MEkv8jrUSpv6VSr1NpaYU3d4drv3rTo9l2LJRe1ZTcJXs","eDI/D7YIo/ZNpRJSp5Uan9eoMF5MCPsbOIf+9vZPrGEDJ8y+XyiV756\
XZlYPZNe9GFccvp6dyW4rTBsmPpNBOiJm4Uw6aR4t","CnjzIJBI82KYr38n2zoclqiBY+ptbNpu4Xm5sLc3wvSuJvF8Mgll4P55fNMVPpvs9nehqS4cDNKs+t/IDrxlsmgUuFmJYB/6","mBqYQeSpAwO1nb29OdZS55mODRk4Tc/OyYOBfjII5CuYt2/aiFypDeHso\
cLJisBKnuWGb9kB+3YOh6C06zv+oeXDCAANxhqx","75qzM0xNkjR3GgLWiw4gFsCqvkgHdtz6ysCMOQKYQm9jo4YEGo9Hl7mzKgK7MfkZhw8BnwUbaOyHRjsQCix2yAHMXFg9dkR3","4XCzfv1pWLirk6qhy/opLtrUj+FVw1h81AKNj5fTqNrQFfejfcwBHLUbbDT\
w4U+/bt/1DofQC3d5GubH2bO5yNRCtkw+BuwP","DIbHJJYpppWyANuhmKVZNQ7Y1k8wx1LY5hkJYJ9PQd9a2jYG4u0/t7dH83nAqCeMfcI31lY3Ts8wrZQR2I2/qdInvdQ2TcO2","CTTQptUXS3yOgUnD1MymceoJnXgLag4OjCIVzgd8kA9Y9s2/soxkf1iLrK0iv\
PhP2ba3rcEA4875XoeTCdJONtGB6TaHhfUA","J7iw1k0dAjVPw36C5DOmogwlI/M/g217xG3Ed1tTvVeiYvMgTbY5TI5ZScCevJwp7xemadhQpmG4zkjpxa3t7e0AcU0Z9Uf6","WQhInQpPM61kBt4y7IecELPM2Ic1loZBS6kxRPb5/r7KvK3+ogSW4ztoZeCdfC5\
stm+IZf+9TZLtWhp/xl3Tu9r29rsDrrQR","mJ37Y8qkvymw0BrnJT5pSdTudPqu9ud27d272rvDfaDeV19uB4/QQ4G5/8b1SWbgX3YixrOc/K0GXbQvWi2Oedp69+7Pg3e0","kVzbYNGhicOU00pG4C17hSAdZdnb266vtyipz4dgzu84sPYiH8m0Q45K65n0dwDcW\
DwXlGT0uubGQfvv3m3/KYDH2l+hwGk8","CIUWaH1aB7C3kgu7i8EAOOH/4WwwAle2BiNCSy+BWwtYOI5ZNSNwTemFhdZZM+kQ8AtzzEJZgUFG9xAecbFbW8wGC0AtDazZ","bFAa3JYAFX4Agg/9Wk3V2gXWP+OAlVOXUGBaqZE4y2IC3rRjxrPSN91hh6PBbIbzTHi\
6YBZ9i9lLs9vZQjXwMQEWJq1ZdE3G","aCTXd8iJQ2eNwChd3gFuJIGHQxmhwG9vrSH3YvKj4S20gb8YLdRLA8CH24cm3pqvHOork2mxQCt6m8PswPQf6ibvRuO7wp6x","rKN9hrEY1mqLgT+YWSOCTx4WAyKuKy4K+fLu3UFEzFJ6JWV6SWTSaWNWEHjHeNgRsR83y\
Y3dFrHMQ7c1ag1V3cBwIV651m1x","Bk47mix8dzAoaVZvzQYMePvPWhKwmg6JaaVG8rRSBmAlkYvsfw4Vpx3uj0b+SFKDnBZxZQuAZ9BuIX7NLM3NObB04bHWb/HI","jIIL4dcPbLtIn3CPiMtanNr3B9w9h4PSUNgy6aFGgyG+CkoiQk0axD3kLvyO+78Ss5DSBct\
zTuI2DE8A3jywI24KCi5gdWN4","W1jg0bAmGAdg1MMh8NdKWHa35tf8YCtZHF0D5tSuG8o7lFW06ebRDMBbkWeWaRsfk6QdU3d5tqwCEFxovj8YLWDqBdx1WLyF","4QvQCtuzNQjRDoe4T5aAPJNWmh0GDtyelTitlAWYn16PQmeLgldfUPfdbykErf3BwB9Zs1sIW\
LNSbQFGDEkX1nc4sgRbjZnz","4JamYfR94A+EeBb4htRmfNuwAu/LAvOZOnVGWqR4FFIBJh0x9L/DgcX6IezLoO+iJrPpRWkxo6TDEpg9U35E3mefdmvQu41a","2GTsqCWHYh4tB3CEC5sOTVaPCWbf1ES6MWyJPhi8VjFVfCUUUx3Nbkn+ASmoW6Niwm+CMwxHLew\
UXOR9+BrolZC6Io3GrLuN","7MCZzoEyUbewXZNeqSVtVs0sfDWzqtWGYOuzUc1nsYw6wz55hLAHNsP79FrCotKLFPNoKwDLmWiT1C0iFEkgS0ORWJRwuYBT","ymFNK4wJJY5lo0DHRq8ZQfdFJq0d2hKYR3uWGXjLtvOcaqdJTS8B7JdK+hroj0T9cAvxeYE9eaTlY\
UOL5SbWMBC5W8oLbT3v","QNoCLZJY1q+zAx/Ydu6j/LQz3Ng3YMbDhVASzNe6LeFeeTab1KSVl9hIjquGvGAzLTkMzKNtnHwlYM2+kSY8fu6H3BjkxJeh","Bl6KMy8IWTAqsJD+jgNWi2RrMicPBWm9+m+kq/7XCCxTPYVaZEfhxIoAMysfzmBsAArkkdqPs2jPgp8\
fGbMyTCuFgLcyHJaR","RWpXdls6MfHt24W/wOY8HIG5g6ZDHZq9VHb5SNx1qGbSuYB31nb+j0atungAekTDUk084JjcEsAk3xruBxLL0HCHQ4+D/4bA","AWg+EqVmKLxSxkM9fnSDCzDUM2lkuj3rwkkz6RAEFgN43heg5sy6feMBPVoJG7yc1B9azNJK4ezzaEHgr\
fXqq6TcAhqJrpoa","uMtZoT4etlrB7kh+L37dVjxZLCr9JsDIlG9rbiyPSA9JPYR4PYN51dEwwrSDtWF4Hq2w8S0V5r4bPFXWAE2lHs6gXhpo9oyd","lwW1UCaNUGBaqdu4PvmWwMgNHJ+rJZ/KwfAiQ2lR+x4G7HkYrv717XeyzKMFgTcP1k4sh7UjoNXMlBxZoNq\
xHP0M9Ep6Jp0f","eOsLAAd6JXXwwA10W+G+GvfE0oUDt9EG5tE+Zgc+OXrSWi+xEFb9GlrqrL1Gz8CHbBAAofDKcDWxdNLmWYFceo3ESD8OGqGo","M9C1AI5QMC0b4uGOmvEc8Sy3Z0WOS/9vfDyT3Vonsd5JhddKekGpNfuHCqulDJ4hZaoly+1Z0fPDf3QxMqZeS\
9fEXBTFH3If","NHBbScuQHCJF4Xk0m52elXR7VjTwsz8cGPF07dWhVYmDnVNUxaWGMnahVGs37VVChztSTTqYV/EAMaRqMJ3uriq1iEZ2Gn2N","CTjSBxOQkkjnmFaKWIn37A+YT7iA1UYw2+vaK0htiFvp62otQUH61LBe/V+sCnyy8b8acA4bX0Uo7Lu1ArFt2qo\
gw7gRPhMO","2dqOtMrtWRky6Yi7Szc+FcjRc4CNpcaH701zQHvdWHlTlSOBYX9b3F2qrFeCo3c+n6wEDD/+/PlzAZYOYmYCDRbu1mzGjHIY","9QqjRlpsVkaOsk4rJe1Nu/Hp0/VjegK0w6jheSuL1O5K+uqbSCFbBHxlWinl/Whpz2qBv/38+RqkpuZN7FuEshS6K\
F1TtJRa","sqnOhcp10fqL1Hk0Oq2UOpNOdWj6ycbHj9eACszMqeG5S6WeJkitzkDFGLDxHFalVPDUCQcUqP7xirSTtQLjl0H7H4Veo6tI","3XWSQxnSTpVNPF82+lBSFLgOWjHspA/SJ+lfiRuWmkSybpcqLaSOyZ3WMWgkBqORaXOWLwdMpP6ff9DwheP3BXmaMZT\
FhWX9","bujoX9JW0X5JYNYglN2RY2KZ1M5F186Qn6DkCYzAGLT2BQXn0T6dfGlgaJ8+iVDGOy1u36uUHciO2hBdjNEiOcsyzTKPtiIw","te+PsK8DEZrFb3zIpgxlKGsyGRHEUfC+4VzzaKsDM6k/EvumUtNQ1pWhDKV1YITC3yFtCbNhU7huytuz1gpMtf5YeEzCl\
xLK","7FbLgK0MZcakkJHdNQrGrIssacfagKnUn695KGP1pQhl6c0aGSVXR/BEZtliiWXvWwGzUNZrMKkveCgzS52pt5Kr/7VFpd8e","mL4lC2WivpShLLEkSpy2CizQ+g6ARSjrwemIrsy/+VBCoKcx51W63xp3duDHhXULJ98DMOu1HpOkjNeXjgxl+YrizPtnf1V\
g","Hso+FxwWyhpsqKxmDmUoQuzV70f7msB0KAGHMjp+4vCig0utd1ChkVwPsdsrlVfxxNL5ToHpP7RxfV1wlKyMDCWIUBZYWGgO","Z0gHtrOsSPvawHwoIThUpoQy/f5+pA1D29qtw+r9aE7vOwZmoez68V2dZ2UNOuqvFB1I3x4sGMtR7nm0bwQs6kvYicrhPTV8",
"8gttqAxF5+B8PibzPNo3BWajorS+dFn+3dDqS8PMKq8ptPvRPv8owGxU9LpQ0IbKQPYpCWUHwbPvxDeZtjn8roDVUVE6VOaE","hsoMKVjOebTvBliMit6lGyoTwx0/MLAMZdqoKADVakqlpe9Fm+H2rO8VmNSXn/4goUxKjeWcsgiOkFoMZ86zvkNgJrU+lEAK","T\
EVqmqwkno/2AwGT+hJCWZ1CO43AqChuNXrT8N8GGNoLfVTUoQUm5N9krZFDNwzf+BsBi/qS2rfLpMbrdiBZgS+ZM+kfAlgO","lZHOmmdlDbpeqfD3BCaf9NP1x4+swAT7hmgGOjf+vsAiK6NDCa5Lho4yDeD9iMByggcHsEbveuPvD8xDGR5M+Lxx8k8BZmKf","/LO\
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var $g=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Ka=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],br="update",Xt="updatePending",Ww=3e5;function Gt(e,t,n,r){return e.route?P.requestProfile(
e.route,t,n,r):P.request(t,n,r)}o(Gt,"requestOn");async function xd(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=P.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof P.profileRoutes!="function"||typeof P.requestProfile!="function")return null;let i=(await P.profileRoutes().catch(()=>[])??[]).find(s=>Ge(s)===t);return i?{route:i,profile:t}:
null}o(xd,"installTarget");async function Ea(e=!1){let t=Be(),n=ct();if(n)return{route:n.route,profile:ve,owner:t};if(typeof P.profileRoutes!="function"||typeof P.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let i=(await P.profileRoutes()??[]).find(s=>Ge(s)===ve&&(s.connectionId??"local")===(t.connectionId??"local"));if(i)return{route:i,
profile:ve,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Ea,"studioReloadTarget");var zw=new Set(["starting","working","waiting","streaming"]);async function Zt(e){
if(!e)return[];let t=await Gt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>zw.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(Zt,"busyChats");function zo(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(zo,"busySentence");function eb(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===j||n?.key===j)??null}o(eb,"pluginRow");async function Sa(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Sa,"refreshDesktopHalf");async function Fw(e){if(e.owner&&e.owner!==Be())return!1;let t=e.route;if(!t?.connectionId){let i=e.owner;if(!i||typeof P.profileRoutes!="function")return!1;
let s=Ge(t)??e.profile??i.profile;if(t=(await P.profileRoutes())?.find(c=>c.connectionId===(i.connectionId??"local")&&Ge(c)===s),!t||i!==Be())return!1}let n=o(i=>P.requestProfile(t,"plugins.manage",{action:"\
toggle",name:j,enable:i},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let i=0;i<2&&!r?.ok;i+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(Fw,"reloadStudio");async function tb({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i=o(()=>{},"onWaiting"),
waitMs:s=2e3,checkTries:l=5}){if(e&&t.profile===ve&&e.profile!==ve){let d=await r();if(d)return{ok:!1,error:d};let u;try{u=await Gt(e,ai,{},24e4)}catch(p){u={ok:!1,error:String(p?.message??p)}}if(!u?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??"no answer"})`}}for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;u&&i(u),await new Promise(p=>globalThis.setTimeout(p,s))}i(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await Fw(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(tb,"loadIntoStudio");async function Na({install:e,studio:t,options:n={},resume:r=!1,busy:i=o(async()=>[],"busy"),
confirmInstallIdle:s,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:u=o(()=>{},"refused"),remember:p=o(()=>{},"remember"),waitMs:f=2e3,checkTries:m=5}){
let h;try{h=await i()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(h.length)return{kind:"busy",chats:h};let b=await s();if(b)return{
kind:"failed",error:b};l(0),d();let A=o(w=>(r||u(),w),"refuse"),x;try{x=await Gt(e,"plugins.manage",{action:"update",name:j,...n},Ww)}catch(w){let E=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?A({kind:"failed",error:E}):{kind:"partial",error:`Hermes's answer was lost (${E}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return A(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return A(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return A({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return A({kind:"current"});let K=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await tb({install:e,studio:t,busy:i,confirmInstallIdle:s,onWaiting:c,waitMs:f,checkTries:m});if(!w.ok)return{kind:"partial",error:w.error};K=!w.reloaded||K}return l(
2),p({result:"updated",restart:K,at:Date.now()}),{kind:"updated",restart:K,pageRefreshed:await Sa()}}o(Na,"runUpdate");async function Ba({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:i=o(()=>{},"loadedNow"),onWaiting:s,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Could not check whether a game is being built (${String(p?.message??p)}\
)`}}if(d.length)return{kind:"busy",chats:d};let u=await tb({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s,waitMs:l,checkTries:c});return u.ok?u.reloaded?(i(),{kind:"reloaded",pageRefreshed:await Sa()}):
{kind:"restart"}:{kind:"failed",error:u.error}}o(Ba,"runReload");function jw(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,browser:e?.browser,source:e?.source})}o(jw,"requir\
eAnswer");function Lr({owner:e,route:t,revision:n}){return e===Be()&&tn(e,t,n)}o(Lr,"bindingCurrent");function Ca(e){return e?.state==="repair_profile"||e?.profile_state==="owned"&&!e.studio_route&&["\
installing","verify","connect","repair"].includes(e.state)}o(Ca,"repairable");async function Lw(e,t,n={},r=6e4){let{route:i}=e,s=o(()=>Lr(e),"current");if(!s())throw new Error("The studio connection c\
hanged.");let l=i?await P.requestProfile(i,t,n,r):await P.request(t,n,r);if(!s())throw new Error("The studio connection changed.");return l}o(Lw,"readAt");async function ft(e,t,n,r){return jw(await Lw(
e,t,n,r))}o(ft,"requestAt");async function Ra(e){let t=It.get(),n={owner:e,revision:t,route:null},r;try{if(r=await ft(n,Xn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(l){
if(!le(l).notLoaded)throw l}let s=((typeof P.profileRoutes=="function"?await P.profileRoutes():[])??[]).filter(l=>!l?.connectionId||l.connectionId===(e.connectionId??"local")).sort((l,c)=>+(Ge(c)===ve)-
+(Ge(l)===ve));for(let l of s){if(r&&Ge(l)!==ve)continue;let c={owner:e,revision:t,route:l},d;try{d=await ft(c,Xn)}catch(u){if(le(u).notLoaded)continue;throw u}if(!(r&&d.installation!==r.installation)&&
(d.studio_route||!r))return{...c,data:d}}if(r)return{...n,data:r};for(let l of[...s.filter(c=>Ge(c)===ve),null,...s.filter(c=>Ge(c)!==ve)]){let c={owner:e,revision:t,route:l};try{let d=await ft(c,xt,{
sync:!1});if(d.plugin?.id==="hermretro"){let u=Ge(l)??d.profile?.name??e.profile,p=s.find(f=>f.connectionId===(e.connectionId??"local")&&f.targetProfile===u&&f.profile===(l?.profile??e.profile));return{
...c,activationRoute:p,data:{state:"legacy",status:d}}}}catch(d){if(!le(d).notLoaded)throw d}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Ra,"readFirstRun");async function Yw(e){let{status:t}=e.data,n=Ge(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ve)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error("Restart Hermes to load the updated plugin.");let i={profile:n,route:r},s=await Ba({install:null,studio:i,busy:o(()=>Zt(i),"busy"),loadedNow:o(
()=>{if(!Lr(e))throw new Error("The studio connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await ft({...e,route:r},yn,{action:"status"});return Wo(l)?l.install.state==="runnin\
g"||l.install.elsewhere||l.install.worker_left?"The game tools are being installed.":null:Qt},"confirmInstallIdle")});if(s.kind==="busy")throw new Error(zo(s.chats,"reload"));if(s.kind==="failed")throw new Error(
s.error);if(s.kind==="restart")throw new Error("Restart Hermes to load the updated plugin.")}o(Yw,"activate");function nb({binding:e,reload:t}){let[n,r]=M(!1),[i,s]=M(""),l=o(async()=>{r(!0);try{await Yw(
e),Lr(e)&&t()}catch(c){Lr(e)&&s(c.message)}finally{r(!1)}},"load");return g("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),i&&a("p",{role:"alert",children:i}),
e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>P.navigate(ro),"onClick"),children:"Open plugin settings"}),a("but\
ton",{disabled:n,onClick:t,children:"Check again"})]})}o(nb,"LegacyGateway");var Hw={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"};function Ma({request:e,onDone:t}){let[n,r]=M(null),[i,s]=M({}),[l,c]=M({}),
[d,u]=M(null),[p,f]=M(""),[m,h]=M(""),[b,A]=M(""),[x,K]=M(!1),[w,E]=M(0),[v,S]=M(null);U(()=>{let y=!0;return r(null),s({}),c({}),h(""),S(null),A(""),e("discover_providers").then(I=>{y&&(u(I.model_revision),
r(I.providers))},I=>{y&&A(I.message)}),()=>{y=!1}},[e,w]);let N=o(y=>y.sources.find(I=>I.id===l[y.provider])??y.sources.find(I=>I.kind!=="unavailable")??y.sources[0],"sourceFor"),R=(n??[]).filter(y=>i[y.
provider]).map(N).filter(y=>y.kind!=="unavailable"),C=R.flatMap(y=>y.models.map(I=>({source:y.id,model:I}))),B=C.find(y=>JSON.stringify(y)===m),T=o(async y=>{K(!0),A("");try{y==="skip_providers"?await e(
y):await e(y,{source:v?.source,sources:R.map(I=>I.id),default_model:B?{...B,revision:d}:null},y==="provider_sign_in"?315e3:void 0),t()}catch(I){A(I.message),S(I.code==="SIGN_IN_REQUIRED"?I:null)}finally{
K(!1)}},"perform"),O=o(()=>{S(null),A("")},"revise"),k=(n??[]).filter(y=>y.label.toLowerCase().includes(p.trim().toLowerCase()));return g("section",{className:"cs-fr-providers","aria-label":"Model pro\
viders",children:[g("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),n&&a("span",{children:`${n.length} found`})]}),n?.length>6&&a("input",{type:"search",placeholder:"\
Find a provider…","aria-label":"Find a provider",value:p,onChange:o(y=>f(y.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:k.map(y=>{let I=N(y),D=!!i[y.provider],W=wo(y.provider);
return g("div",{className:"cs-fr-row","data-picked":D||void 0,children:[W?g("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:W.light}),a("img",{alt:"",src:W.dark??W.light})]}):
a("b",{"aria-hidden":!0,children:y.label.slice(0,1)}),g("div",{children:[a("strong",{children:y.label}),y.sources.length>1?a("select",{"aria-label":`Source for ${y.label}`,disabled:x,value:I.id,onChange:o(
L=>{O(),c({...l,[y.provider]:L.target.value})},"onChange"),children:y.sources.map(L=>a("option",{value:L.id,children:L.profile},L.id))}):a("small",{children:I.profile})]}),a("small",{title:I.reason||void 0,
children:Hw[I.kind]}),a("button",{type:"button",disabled:x||I.kind==="unavailable","aria-label":`${D?"Remove":"Add"} ${y.label}`,"aria-pressed":D,onClick:o(()=>{O(),s({...i,[y.provider]:!D})},"onClick"),
children:I.kind==="unavailable"?"–":D?"✓":"+"})]},y.provider)})}),n&&!k.length&&a("p",{children:n.length?"No matching providers":"No provider connections found"}),!n&&!b&&a("p",{role:"status",children:"\
Finding providers…"}),!!C.length&&g("label",{className:"cs-fr-model",children:["Default model",g("select",{value:B?m:"",disabled:x,onChange:o(y=>h(y.target.value),"onChange"),children:[a("option",{value:"",
children:"Choose a model"}),...C.map(y=>a("option",{value:JSON.stringify(y),children:y.model},JSON.stringify(y)))]})]}),b&&a("p",{role:"alert",children:b}),g("div",{className:"cs-fr-actions",children:[
v?.browser&&a("button",{type:"button",disabled:x,onClick:o(()=>{T("provider_sign_in")},"onClick"),children:"Sign in"}),n&&a("button",{type:"button",className:"cs-fr-primary",disabled:x||n.length>0&&!R.
length,onClick:o(()=>{T("import_providers")},"onClick"),children:n.length?`Import ${R.length||""} provider${R.length===1?"":"s"}`:"Continue"}),b&&a("button",{type:"button",disabled:x,onClick:o(()=>{O(),
E(y=>y+1)},"onClick"),children:"Refresh"}),a("button",{type:"button",disabled:x,onClick:o(()=>{T("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Ma,"ProviderPicker");var Pa=`
.cs-pad.cs-fr-pad { padding:0; gap:0; min-height:100%; }
.cs-fr { color:var(--ui-text-primary); container-type:inline-size; display:flex; flex:1; min-height:min(530px,100dvh); isolation:isolate; }
.cs-fr-manual { width:100%; min-width:0; display:flex; flex-direction:column; margin:0 auto; padding:clamp(20px,4cqi,52px); position:relative; isolation:isolate; }
.cs-fr-manual:before { content:""; position:absolute; inset:0; z-index:-1; pointer-events:none; opacity:var(--cs-fr-veil,1); transition:opacity 1.3s linear; background:linear-gradient(to bottom,color-\
mix(in srgb,var(--ui-bg-editor) 97%,transparent) 5%,color-mix(in srgb,var(--ui-bg-editor) 83%,transparent) 64%,transparent); }
.cs-fr-title { font:700 clamp(25px,4.5cqi,52px)/1 system-ui,sans-serif; letter-spacing:-.055em; display:flex; align-items:baseline; gap:.21em; margin:0; border-bottom:3px solid var(--ui-text-secondary\
); padding-bottom:.5em; }
.cs-fr-title span { background:currentColor; image-rendering:pixelated; mask-repeat:no-repeat; mask-size:contain; mask-position:left bottom; width:5.35em; height:1.06em; }
.cs-fr-title:after { content:''; margin-left:auto; align-self:center; width:1.6em; height:.46em; background:repeating-linear-gradient(120deg,var(--ui-accent) 0 4px,transparent 4px 8px); }
.cs-fr-columns { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.15fr); gap:clamp(16px,4cqi,50px); align-items:center; flex:1; padding-block:24px; }
.cs-fr-cart { display:block; margin:auto; width:clamp(112px,27cqi,340px); max-height:37vh; object-fit:contain; image-rendering:pixelated; }
.cs-fr h2 { font:700 17px/1.3 system-ui,sans-serif; margin:0; }
.cs-fr p { margin:.25em 0 .75em; color:var(--ui-text-secondary); line-height:1.45; }
.cs-fr-intro section { border-bottom:1px solid var(--ui-stroke-secondary); margin-bottom:10px; }
.cs-fr-spec,.cs-fr-actions,.cs-fr-model,.cs-fr-list-head,.cs-fr-progress { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.cs-fr-spec { justify-content:space-between; }.cs-fr-spec span,.cs-fr small,.cs-fr-list-head span { font-size:11px; color:var(--ui-text-secondary); }
.cs-fr button,.cs-fr select,.cs-fr input { font:inherit; color:var(--ui-text-primary); background:var(--ui-bg-secondary); border:1px solid var(--ui-stroke-secondary); border-radius:3px; }
.cs-fr button { cursor:pointer; padding:7px 12px; font-weight:650; }.cs-fr button:disabled { opacity:.52; cursor:default; }
.cs-fr button.cs-fr-primary { background:var(--ui-accent); color:var(--ui-bg-editor); }
.cs-fr :is(button,select,input):focus-visible { outline:2px solid var(--ui-accent); outline-offset:2px; }
.cs-fr-providers { min-width:0; }.cs-fr-list-head { justify-content:space-between; border-bottom:2px solid currentColor; padding-bottom:6px; }
.cs-fr-list { max-height:clamp(135px,37vh,360px); overflow-y:auto; overscroll-behavior:contain; scrollbar-gutter:stable; }
.cs-fr-row { display:grid; grid-template-columns:20px minmax(0,1fr) auto 29px; align-items:center; gap:9px; padding:6px 1px; border-bottom:1px solid var(--ui-stroke-secondary); }
.cs-fr-row strong,.cs-fr-row small { display:block; }.cs-fr-logo img { width:18px; height:18px; object-fit:contain; }.cs-fr-logo img+img { display:none; }
[data-hermes-mode=dark] .cs-fr-logo img:first-child {display:none} [data-hermes-mode=dark] .cs-fr-logo img+img {display:block}
.cs-fr-row button { padding:3px; color:var(--ui-accent); }.cs-fr-row[data-picked] button { background:var(--ui-accent); color:var(--ui-bg-editor); }
.cs-fr select { max-width:100%; font-size:12px; }.cs-fr input { margin-top:8px; width:100%; padding:5px; }
.cs-fr-model { margin-block:8px; justify-content:space-between; font-size:12px; }.cs-fr-actions { margin-top:8px; }
.cs-fr-progress { border-top:1px solid var(--ui-stroke-secondary); padding-top:12px; }.cs-fr-progress div { flex:1; display:grid; grid-template-columns:1fr auto; font:12px monospace; }
.cs-fr progress { grid-column:1/-1; width:100%; height:6px; accent-color:var(--ui-accent); }
.cs-fr-pad:has(.cs-fr-ready) canvas { opacity:.93; transition:opacity .8s ease; }
.cs-fr-pad:has(.cs-fr-ready) { background:transparent; }
.cs-fr[data-scene=arrival] { pointer-events:none; }
.cs-fr-ready { position:absolute; top:55%; width:100%; text-align:center; margin:0; color:var(--ui-text-primary); font:800 clamp(25px,5cqi,62px)/1.1 system-ui,sans-serif; letter-spacing:-.05em; text-s\
hadow:0 2px 0 var(--ui-bg-editor); animation:cs-fr-finish 7.5s both; }
@keyframes cs-fr-finish { 0%,100% {opacity:0} 12%,87% {opacity:1} }
@container(max-width:520px) { .cs-fr-columns {grid-template-columns:1fr;gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}.cs-fr-list{max-height:30vh} }
@media(prefers-reduced-motion:reduce) { .cs-fr-ready {animation:none} }
`;var Vw=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."]],Qw={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the em\
ulator"},Xw={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile a\
lready uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function Zw({manifest:e,begin:t,busy:n}){return g("div",{className:"cs-fr-intro",children:[...Vw.map(([r,i])=>g(
"section",{children:[a("h2",{children:r}),a("p",{children:i})]},r)),g("div",{className:"cs-fr-spec",children:[e&&a("span",{children:`${pt(e.bytes,{approx:!0})} download · ${pt(e.disk_bytes,{approx:!0})}\
 on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(Zw,"Welcome");function Ad({flow:e}){let[t,n]=M(!1),[r,i]=M(""),s=o(async m=>{if(!t){n(!0),i(
"");try{await m(),e.reload()}catch(h){i(h.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,u=Number.isFinite(d?.fraction)?Math.round(d.fraction*100):null,p=l==="installing",f=l==="arriva\
l";return g("main",{className:"cs-fr","data-scene":l,style:p&&u!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,u))/100)}:void 0,children:[a("style",{children:Pa}),a(ma,{id:"platformer"}),
f?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):g("div",{className:"cs-fr-manual",children:[g("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"\
img","aria-label":"HermRetro",style:{maskImage:`url("${$g}")`}})]}),g("div",{className:"cs-fr-columns",children:[a("img",{src:_g,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(Zw,{manifest:c.manifest,
busy:t,begin:o(()=>s(()=>e.request("begin")),"begin")}):l==="legacy"?a(nb,{binding:e.binding,reload:e.reload}):p&&c.provider_decision==="pending"?a(Ma,{request:e.request,onDone:e.reload},c.session):g(
"section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:Xw[l]??(p?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),p&&!e.retry&&a("p",
{children:d?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),Ca(c)&&a("button",{disabled:t,onClick:o(()=>s(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repa\
ir studio profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a("p",{role:"alert",children:r}),p&&g("footer",{className:"\
cs-fr-progress",children:[g("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${Qw[d.current]??d.current}`:d.state==="done"?"Game tools ins\
talled":"Installing game tools"}),a("b",{children:u===null?"":`${u}%`}),a("progress",{max:100,value:u??void 0,"aria-label":"Game tools installed"})]}),e.retry?a("button",{disabled:t,onClick:o(()=>s(()=>e.
request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,onClick:o(()=>s(e.cancel),"onClick"),children:"\
Pause"})]})]})]})}o(Ad,"FirstRunScreen");var Jw={get:Be,listen(e){let t=P.state.connectionId?.listen?.(e),n=P.state.profile?.listen?.(e);return()=>{t?.(),n?.()}}},_w=new Set(["failed","cancelled","interrupted"]),$w={state:"checking"};function yd(){
let e=oe(P.state.gateway),t=oe(It),n=oe(Jw),r=F(null),[i,s]=M(null),[l,c]=M(0),d=be(()=>c(x=>x+1),[]),u=be(async(x,K={},w)=>{let E=r.current;if(!E||E.owner!==n)throw new Error("Reconnect to the curren\
t studio.");let{session:v,operation:S,snapshot:N}=E.data;if(x==="maintain"&&(!E.data.studio_route||!E.data.completed||(await Zt(E)).length))throw Object.assign(new Error("The studio is in use."),{code:"\
STUDIO_BUSY"});return ft(E,Xn,{session:v,operation:S,snapshot:N,...K,action:x},w)},[n]),p=F(null),f=F(null),m=F(null);U(()=>{let x=!0,K,w,E=o(N=>{x&&s({owner:n,revision:t,...N})},"publish"),v=o(N=>{x&&
(K=setTimeout(S,N))},"later");async function S(){let N=!1;try{let R=w?{...w,data:await ft(w,Xn)}:await Ra(n);if(!x)return;if(w){let y=w.data;if(R.data.state===y.state&&R.data.snapshot===y.snapshot&&R.
data.session===y.session&&R.data.operation===y.operation){E({state:"error",data:R.data,error:"Studio verification could not be confirmed."}),v(4e3);return}w=null}r.current=R;let C=R.data,B=C.state;if(B===
"ready"&&C.studio_route){p.current===C.session&&m.current!==C.session?(E({data:C,state:"arrival"}),K=setTimeout(()=>{m.current=C.session,v(0)},7500)):(E({data:C,state:B,arrived:m.current===C.session}),
v(3e4));return}if(["welcome","conflict","legacy","repair_profile"].includes(B)){E({data:C,state:B}),v(4e3);return}if(!C.completed&&C.session&&C.provider_decision!=="legacy"&&(p.current=C.session),B===
"recover"||B==="installing"&&C.profile_state==="missing"){E({data:C,state:"profile"}),await u("profile"),v(0);return}if(B==="verify"||B==="connect"){E({data:C,state:"connect"}),C.studio_route&&(N=!0,await u(
"verify")),v(C.studio_route?0:1800);return}if(!["installing","repair"].includes(B))throw new Error("Reconnect to the updated HermRetro plugin.");let T=(await ft(R,yn,{action:"status"})).install;if(!x)
return;if(!T||typeof T.state!="string")throw new Error("The installer could not be reached.");let O=T.state==="running"||T.elsewhere||T.worker_left;if(!O&&B==="repair"&&!C.repair_paused&&f.current!==C.
operation){f.current=C.operation;let y=await u("retry_install",{automatic:!0});f.current=y.operation??C.operation,v(0);return}!O&&B==="installing"&&(!C.admitted||T.run_id!==C.operation)&&(T=(await u("\
install")).install);let k=!O&&(_w.has(T.state)||B==="repair");if(E({data:C,state:"installing",progress:T,retry:k}),k){v(4e3);return}T.state==="done"&&C.studio_route&&C.provider_decision!=="pending"&&!O?
(N=!0,await u("verify"),v(0)):v(1500)}catch(R){if(R.code==="SETUP_CHANGED"||R.code==="INSTALL_IN_PROGRESS")v(1500);else if(x){let C=r.current,B=C?.owner===n&&C.revision===t?C.data:null;s(T=>T?.owner===
n&&T.revision===t&&!N&&T.state==="installing"&&T.data.session===B?.session&&T.data.operation===B?.operation?T:{owner:n,revision:t,state:"error",error:R.message,data:B}),N&&!R.answered&&(w=C),(!N||w)&&
v(4e3)}}}return o(S,"tick"),e==="open"&&S(),()=>{x=!1,clearTimeout(K)}},[e,n,t,l,u]);let h=i?.owner===n&&i.revision===t,b=h?i:$w,A=!h&&i?.state==="ready";return{...b,reconciling:A,state:e==="open"||b.
state==="ready"?b.state:"offline",request:u,reload:d,binding:h?r.current:null,cancel:o(async()=>{let x=r.current;if(!x||b.progress?.run_id!==x.data.operation)throw new Error("This install changed.");await ft(
x,yn,{action:"cancel",run_id:x.data.operation}),d()},"cancel")}}o(yd,"useFirstRun");var DO={done:{icon:"pass-filled",color:kt.good,label:"Done"},todo:{icon:"circle-large-outline",color:kt.warn,label:"To do"},optional:{icon:"circle-large-outline",color:kt.quaternary,label:"Optional"},
waiting:{icon:"circle-large-outline",color:kt.quaternary,label:"Waiting"},checking:{icon:"loading",color:kt.tertiary,label:"Checking",spinning:!0},error:{icon:"error",color:kt.bad,label:"Problem"},skipped:{
icon:"dash",color:kt.quaternary,label:"Skipped"},blocked:{icon:"circle-slash",color:kt.warn,label:"Not available"}};function rb({tone:e="",children:t}){return g("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(rb,"Chip");function ev({ctx:e,prompt:t,chat:n,primaryLabel:r="Use in chat",primaryVariant:i="secondary"}){let[s,l]=M(!1),c=o(async()=>{if(!s){l(!0);try{await kl(e,t,n)}finally{l(!1)}}},"run");return g("div",{className:"\
cs-actions",children:[g(q,{disabled:s,onClick:o(()=>{c()},"onClick"),size:"sm",variant:i,children:[a(G,{name:s?"loading":"comment-discussion",size:14,spinning:s}),r]}),a(ei,{buttonSize:"sm",buttonVariant:"\
outline",label:"Copy",text:t})]})}o(ev,"PromptActions");function ob({ctx:e,prompt:t,chat:n,label:r}){return g("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),
a(ev,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(ob,"PromptBlock");var tv="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function ib({step:e,update:t}){return e.state==="done"?a(q,{onClick:o(()=>t({[ka[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):g(q,{onClick:o(()=>t({[ka[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(G,{name:"check",size:14}),"I've done this"]})}o(
ib,"Confirm");function ab({ctx:e,step:t,update:n}){return g("div",{className:"cs-content",children:[a($e,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),g("div",{className:"cs-actions",children:[a(ws,{ctx:e,href:ko.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(ib,{step:t,update:n})]})]})}o(ab,"FirmwareBody");function sb({keys:e}){return g("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(sb,"Keys");function lb({step:e,update:t}){return g("div",{className:"cs-content",children:[a($e,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),g("div",{className:"cs-row",style:{gap:10},children:[a(sb,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(sb,{keys:["⌘","I"]})]}),a(ar,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),g("div",{className:"cs-warnline",children:[a("span",{children:a(
G,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(ib,{step:e,update:t})})]})}
o(lb,"DevModeBody");function cb({ctx:e,step:t,status:n,chat:r}){let i=n.data?.deps?.device_cli;return i?t.state==="done"?a($e,{children:`ModRetro Chromatic CLI${i.version?` ${i.version}`:""} is instal\
led in hermretro's folder.`}):i.state==="unsupported"?a(ar,{tone:"warn",children:i.detail||"ModRetro does not publish its device software for this computer."}):g("div",{className:"cs-content",children:[
a($e,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Am,{rows:[["Source",g("span",{children:["ModRetro's npm package, checked against pinned hashes. ",i.terms?a(ws,{ctx:e,href:i.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(ob,{ctx:e,chat:r,label:"Install in chat",prompt:tv})]}):a(ar,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(cb,"DeviceSoftwareBody");var nv=["Detect the device","Stream","Flash a cartridge","Capture"];function db({step:e}){let t=e.
state==="done";return g("div",{className:"cs-content",children:[a($e,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:nv.map(n=>a(rb,{tone:t?"good":"",children:n},n))}),a(ar,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:g(q,{onClick:o(()=>P.navigate(_o),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(G,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(db,"HardwareBody");function ub({status:e,removeTools:t}){let n=De(),[r,i]=M("idle"),s=xi(),l=o(async()=>{if(ut()){P.notify({kind:"error",message:Lt}),i("idle");return}i("working");try{let c=t?await t():(await At(ii,{},12e4)).
data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");P.notify({kind:"success",message:`Downloaded tools removed (${pt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),
i("idle")}catch(c){let{message:d,notLoaded:u}=le(c);P.notify({kind:"error",message:u?"This hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),i("idle")}finally{
e.refetch?.(),n.resetQueries({queryKey:Nr})}},"remove");return g("div",{className:"cs-col",style:{gap:8},children:[r==="confirm"?g("div",{className:"cs-actions",children:[a("span",{children:"Delete th\
e downloaded tools? Your games stay. Building again needs a new install (about a minute)."}),a(q,{disabled:s,onClick:o(()=>{l()},"onClick"),size:"sm",variant:"destructive",children:"Remove"}),a(q,{onClick:o(
()=>i("idle"),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(q,{disabled:r==="working"||s,onClick:o(()=>i("confirm"),"onClick"),size:"sm",variant:"ghost",children:r===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(ub,"RemoveTools");var pb=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
6G1heHAAPQAkAAAO1AAAACBuYW1l","Djgh+gAADvQAAADGcG9zdP+zAFAAAA+8AAAAIAAEAfECvAAFAAAB9AH0AAAASwH0AfQAAAFeAFABaAAAAAAAAAAAAAAAAAAA","AAEAAAAAAAAAAAAAAABOT05FACAAIAB6AyD/OAAAAyAAyAAAAAEAAAAAAtAC0AAAACAAAQ\
AAAAEAAwABAAAADAAEAMAAAAAs","ACAABAAMACAAIQAiACYAJwApACoAKwAsAC0ALgAvADkAOwA9AD8AWgBbAF0AXwB6//8AAAAgACEAIgAmACcAKAAqACsALAAt","AC4ALwAwADoAPQA/AEEAWwBdAF8AYf///+EABgAJAA0AAwAIAAoAB//9////+gAA/+z/8//4\
/+f/wf/c/9v/1/+hAAEAAAAA","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAHgAtAACwAPAAAxETM1IRUzESMRIxERMzUj","UAFAUKCgoKACgFBQ/YABQP7AAZDwAAADAAAAAAHgAtAACwAPABMAADERIRUzFSMVMxUjFSczNS\
M1MzUjAZBQUFBQ8KCgoKAC","0FDwUPBQUPBQ8AABAAAAAAHgAtAAEwAANREzNSEVMxUjNSMRMzUzFSMVITVQAUBQoKCgoFD+wFACMFBQoKD90KCgUFAAAgAA","AAAB4ALQAAcACwAAMREhFTMRIxUnMxEjAZBQUPCgoALQUP3QUFACMAABAAAAAAHgAtAACwAAMREh\
FSEVMxUjFSEVAeD+wPDw","AUAC0FDwUPBQAAABAAAAAAHgAtAACQAAMREhFSEVMxUjEQHg/sDw8ALQUPBQ/sAAAAEAAAAAAeAC0AATAAA1ETM1IRUzFSM1","IxEzNSM1MxEhNVABQFCgoKBQ8P5wUAIwUFCgoP3Q8FD+cFAAAAEAAAAAAeAC0AALAAAxETMRMxEzES\
MRIxGgoKCgoALQ/sAB","QP0wAUD+wAAAAQAAAAABQALQAAsAADE1MxEjNSEVIxEzFVBQAUBQUFACMFBQ/dBQAAEAAAAAAeAC0AANAAA1NTMVMxEjNSER","IxUhNaCgoAFAUP7AUPDwAjBQ/YBQUAABAAAAAAHgAtAAGwAAMREzFTM1MzUzFSMVIxUjFTMVMxUzFSM1\
IzUjFaBQUKBQUFBQ","UFCgUFAC0PCgUFCgUFBQoFBQoPAAAQAAAAAB4ALQAAUAADERMxEhFaABQALQ/YBQAAEAAAAAAjAC0AATAAAxETMVMxUzNTM1","MxEjESMVIzUjEaBQUFCgoFBQUALQUKCgUP0wAZBQUP5wAAABAAAAAAHgAtAADwAAMREzFTMVMzUzESMRIz\
UjEaBQUKCgUFAC","0FCg8P0wAUBQ/nAAAAIAAAAAAeAC0AALAA8AADURMzUhFTMRIxUhNTMzESNQAUBQUP7AUKCgUAIwUFD90FBQAjAAAAIAAAAA","AeAC0AAJAA0AADERIRUzFSMVIxERMzUjAZBQUPCgoALQUPBQ/sABkPAAAAEAAAAAAeAC0AAXAAA1ETM1IRUz\
ESMVMxUjNSM1","MxEjETMVIzVQAUBQUFCgUFCgUKBQAjBQUP5woFBQ8AFA/dBQUAAAAgAAAAAB4ALQABMAFwAAMREhFTMVIxUjFTMVMxUjNSM1","IxURMzUjAZBQUFBQUKBQUKCgAtBQ8FBQoFBQoPABkPAAAQAAAAAB4ALQABsAADU1MxUzNSM1IzUzNSEVMxUjNS\
MVMxUzFSMV","ITWgoPBQUAFAUKCg8FBQ/sBQoKDwUPBQUKCg8FDwUFAAAQAAAAAB4ALQAAcAABE1IRUjESMRAeCgoAKAUFD9gAKAAAEAAAAA","AeAC0AALAAA1ETMRMxEzESMVITWgoKBQ/sBQAoD9gAKA/YBQUAAAAQAAAAAB4ALQAA8AADURMxEzETMRIxUjFSM1\
IzWgoKBQ","UKBQ8AHg/iAB4P4goFBQoAABAAAAAAIwAtAAEwAAMREzETM1MxUzETMRIzUjNSMVIxWgUFBQoKBQUFAC0P5wUFABkP0wUKCg","UAAAAQAAAAAB4ALQABsAADE1MzUzNSM1IzUzFTM1MxUjFSMVMxUzFSM1IxVQUFBQoKCgUFBQUKCg8FBQUPDw8PBQUF\
Dw8PAA","AAEAAAAAAeAC0AAPAAARNTMVMzUzFSMVIxEjESM1oKCgUFCgUAHg8PDw8FD+cAGQUAAAAQAAAAAB4ALQABcAADE1MzUzNTM1","MzUhNSEVIxUjFSMVIxUhFVBQUFD+wAHgUFBQUAFA8FBQUKBQ8FBQUKBQAAMAAAAAAeAC0AALABEAFwAANREzNSEVMxEj\
FSE1","MzM1IxUjNTM1MzUjUAFAUFD+wFCgUFBQUKBQAjBQUP3QUFDwUKBQoAABAAAAAAFAAtAACwAAMTUzESM1MzUzETMVUFBQoFBQ","AZCgUP2AUAAAAQAAAAAB4ALQABkAADE1MzUzNTM1IxUjNTM1IRUzFSMVIxUjFSEVUFCgoKBQAUBQUKBQAUDwUFDwoKBQUP\
BQ","UKBQAAABAAAAAAHgAtAAEwAAMTUhNSM1MzUhNSEVMxUjFTMVIxUBQPDw/sABkFBQUFBQ8FDwUFDwUPBQAAIAAAAAAeAC0AAP","ABMAADU1MzUzNTM1MxEzFSMVIzUnMzUjUFBQoFBQoFBQUPCgUKBQ/nBQ8PBQUAABAAAAAAHgAtAAEwAANTUzFTMRIREhFSEV",
"MxUzESMVITWgoP7AAeD+wPBQUP7AUKCgAUABQFCgUP7AUFAAAAIAAAAAAeAC0AAPABMAADURMzUhFSMVMxUzFSMVITUzMzUj","UAFA8PBQUP7AUKCgUAIwUFDwUPBQUPAAAAEAAAAAAeAC0AARAAARNSEVIxUjFSMRIxEzNTM1MzUB4FBQUKBQUFACgFDwUFD+","w\
AFAUFCgAAMAAAAAAeAC0AATABcAGwAANTUzNSM1MzUhFTMVIxUzFSMVITUzMzUjNTM1I1BQUAFAUFBQUP7AUKCgoKBQ8FDw","UFDwUPBQUPBQ8AACAAAAAAHgAtAADwATAAARNTM1IRUzESMVITUzNSM1MzM1I1ABQFBQ/sDw8FCgoAGQ8FBQ/dBQUPBQ8AAC","AAA\
AAAHgAtAAEQAVAAARNTM1IRUzFSMVIxUjNTM1IxURNTMVUAFAUFBQoKCgoAHgoFBQ8FBQoPCg/iBQUAAAAgAAAAAAoALQ","AAMABwAAMTUzFScRMxGgoKBQUPAB4P4gAAEAAAAAAKAAUAADAAAxNTMVoFBQAAABAAAAAACgAPAABQAAMTUzFSMVoFDwoFAA","AAEAA\
AGQAKAC0AAFAAARETMVIxWgUAGQAUDwUAACAAABkAGQAtAABQALAAARETMVIxUzETMVIxWgUKCgUAGQAUDwUAFA8FAA","AAEAAAFAAUABkAADAAARNSEVAUABQFBQAAIAAABQAKACgAADAAcAADU1MxUDNTMVoKCgUPDwAUDw8AACAAAAAACgAoAABQAJ","AAAxETM\
VIxUDNTMVoFBQoAFA8FABkPDwAAEAAAAAAeAC0AATAAAxNTM1MzUzNTM1MxUjFSMVIxUjFVBQUFCgUFBQUPBQUFDw","8FBQUPAAAAEAAAAAAUAC0AATAAA1NTM1MzUzFSMVIxUzFTMVIzUjNVBQoFBQUFCgUPDwoFBQoPCgUFCgAAEAAAAAAUAC0AAT","AAAxNTM1M\
zUjNSM1MxUzFTMVIxUjFVBQUFCgUFBQUFCg8KBQUKDwoFAAAAEAAABQAeACgAALAAARNTM1MxUzFSMVIzWgoKCg","oAFAUPDwUPDwAAACAAAAAAHgAtAAHQAhAAA1NTM1IzUzNTMVMxUjFTM1MxEjNSM1IzUjFTMVIzUTMzUjUFBQ8FBQUFBQUFBQ","oPBQUFBQ8KC\
gUFCgoFD+cFCgUPBQUAGQoAAAAQAAAFAB4AKAABsAADU1MzUjNTM1IzUzFTM1MxUjFTMVIxUzFSM1IxVQUFBQ","oKCgUFBQUKCgUKBQUFCgoKCgUFBQoKCgAAIAAADwAeAB4AADAAcAADU1IRUlNSEVAeD+IAHg8FBQoFBQAAEAAAAAAeAAUAAD","AAAxNSEVAeBQU\
AABAAAAAAFAAtAABwAAMREhFSMRMxUBQKCgAtBQ/dBQAAEAAAAAAUAC0AAHAAAxNTMRIzUhEaCgAUBQAjBQ","/TAAAAABAAAAAQAAV1Vtf18PPPUACwPoAAAAAAAAAAAAAAAAAAAAAAAAAAACMALQAAEACAACAAEAAAAAAAEAAAMg/zgAAAKA","AAAAUAIwAAEAAAA\
AAAAAAAAAAAAAAAA5APAAAADwAAACMAAAAjAAAAIwAAACMAAAAjAAAAIwAAACMAAAAjAAAAGQAAACMAAA","AjAAAAIwAAACgAAAAjAAAAIwAAACMAAAAjAAAAIwAAACMAAAAjAAAAIwAAACMAAAAoAAAAIwAAACMAAAAjAAAAIwAAABkAAA","AjAAAAIwAAACMAAAA\
jAAAAIwAAACMAAAAjAAAAIwAAACMAAAAPAAAADwAAAA8AAAAPAAAAHgAAABkAAAAPAAAADwAAACMAAA","AZAAAAGQAAACMAAAAjAAAAIwAAACMAAAAjAAAAGQAAABkAAAAAAAAAAAAAAAAAAAAAAANgAAAHIAAACsAAAA2AAAAQIAAAEo","AAABZAAAAZAAAAG4AAA\
B5gAAAiwAAAJIAAACggAAArQAAALqAAADGgAAA14AAAOgAAAD6AAABAoAAAQ2AAAEaAAABKIAAATo","AAAFGgAABVoAAAWgAAAFyAAABgwAAAZEAAAGfgAABrwAAAb4AAAHLgAAB3oAAAe2AAAH9gAACBgAAAguAAAISAAACGQAAAiQ","AAAIqAAACMoAAAjwAAAJJ\
gAACVwAAAmSAAAJugAAChIAAApYAAAKfAAACpIAAAqyAAAK0gABAAAAOQAiAAMAAAAAAAIAAAAA","AAAAAAAAAAAAAAAAAAAABQBCAAMAAQQJAAEAHgAAAAMAAQQJAAIADgAeAAMAAQQJAAMAHgAsAAMAAQQJAAQAHgBKAAMAAQQJ","AAYAHABoAEgAZQByAG0AcgB\
lAHQAcgBvACAAUABpAHgAZQBsAFIAZQBnAHUAbABhAHIASABlAHIAbQByAGUAdAByAG8AIABQ","AGkAeABlAGwASABlAHIAbQByAGUAdAByAG8AIABQAGkAeABlAGwASABlAHIAbQByAGUAdAByAG8AUABpAHgAZQBsAAAAAwAA","AAAAAP+wAFAAAAAAAAAAAAAAA\
AAAAAAAAAAAAA=="].join("");var Ta=`
@font-face { font-display: block; font-family: 'Hermretro Pixel'; font-weight: 100 900; src: url(${pb}) format('truetype'); }
.cs-page { container-type: inline-size; box-sizing: border-box; color: var(--ui-text-primary); display: flex; flex-direction: column; font-size: 13px; line-height: 1.55; min-height: 100%; overflow-x: \
clip; position: relative; width: 100%; }
.cs-page *, .cs-page *::before, .cs-page *::after { box-sizing: border-box; }
.cs-eyebrow { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 700 10.5px/1.3 ${_}; gap: 4px 10px; letter-spacing: .14em; margin: 0; text-transform: uppercase\
; }
.cs-accent { color: var(--ui-accent); }
.cs-word { color: var(--ui-text-primary); font-family: ${Zn}; font-weight: 700; line-height: .92; margin: 0; text-transform: uppercase; text-wrap: balance; }
.cs-title { font-size: clamp(28px, 3.4cqi, 60px); }
.cs-lede { color: var(--ui-text-secondary); font-size: 14px; line-height: 1.6; margin: 0; max-width: 62ch; text-wrap: pretty; }
.cs-small { color: var(--ui-text-tertiary); font-size: 12px; line-height: 1.55; margin: 0; }
.cs-faint { color: var(--ui-text-quaternary); font-size: 11.5px; line-height: 1.5; margin: 0; overflow-wrap: anywhere; }
.cs-mono { font-family: ${_}; }
.cs-row { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-col { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.cs-grow { flex: 1; }
.cs-error { color: var(--ui-red); font: 12px/1.5 ${_}; margin: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
.cs-warn { color: var(--ui-yellow); }
.cs-bad { color: var(--ui-red); }
.cs-good { color: var(--ui-green); }
.cs-facts { display: grid; gap: 9px 22px; grid-template-columns: max-content 1fr; margin: 0; }
.cs-facts dt { color: var(--ui-text-tertiary); font: 700 10px/2 ${_}; letter-spacing: .12em; text-transform: uppercase; }
.cs-facts dd { color: var(--ui-text-secondary); margin: 0; }
.cs-foot { border-top: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 10px; padding-top: 16px; }
.cs-screen { aspect-ratio: 10 / 9; background: var(--ui-bg-tertiary); display: block; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-screen.ph { align-content: center; color: var(--ui-text-quaternary); display: grid; font: 700 10px/1.4 ${_}; letter-spacing: .1em; padding: 10px; text-align: center; text-transform: uppercase; }
.cs-link { all: unset; color: var(--ui-accent); cursor: pointer; font: 700 10px ${_}; letter-spacing: .12em; text-transform: uppercase; }
.cs-link:hover { text-decoration: underline; text-underline-offset: 3px; }
.cs-link:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
`;var Oa=`
.cs-glyph .cs-dash { animation: cs-dash 1s linear infinite; }
@keyframes cs-dash { to { stroke-dashoffset: -10; } }
`;var fb=`
.cs-stage { display: flex; flex-direction: column; gap: 22px; min-width: 0; }
.cs-stage-head { display: flex; flex-direction: column; gap: 14px; }
.cs-content { display: flex; flex-direction: column; gap: 18px; }
.cs-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-kbd { background: transparent; border: 1px solid var(--ui-stroke-tertiary); border-bottom-width: 3px; color: var(--ui-text-primary); display: inline-grid; font: 700 12px ${_}; height: 30px; min-wi\
dth: 30px; padding: 0 8px; place-items: center; }
.cs-warnline { align-items: flex-start; color: var(--ui-text-primary); display: flex; font-weight: 500; gap: 10px; }
.cs-warnline > span:first-child { color: var(--ui-yellow); display: inline-flex; padding-top: 2px; }
.cs-choice { border-bottom: 1px solid var(--ui-stroke-tertiary); border-top: 1px solid var(--ui-stroke-tertiary); display: grid; grid-template-columns: 1fr 1fr; }
.cs-choice > div { display: flex; flex-direction: column; gap: 8px; padding: 20px 24px 22px 0; }
.cs-choice > div + div { border-left: 1px solid var(--ui-stroke-tertiary); padding-left: 24px; padding-right: 0; }
.cs-choice h3 { color: var(--ui-text-primary); font-size: 16px; font-weight: 600; margin: 0; }
.cs-choice .cs-actions { margin-top: auto; padding-top: 8px; }
`;var rv={firmware:ab,devmode:lb,devicecli:cb,hardware:db};function wd({ctx:e}){let[t,n]=M(null),[r,i]=M(""),[s,l]=M(!1),[c,d]=M(!1),[u,p]=Is(e),f=oe(P.state.connectionId),m=oe(P.state.profile),h=F(null),
b=F(0),A=be(async()=>{let C=++b.current;try{let B=await Ra(Be()),T,O;B.data.completed&&B.data.studio_route&&(T=await ft(B,xt,{sync:!1}),O=await ft(B,$o)),C===b.current&&(h.current=B,n({first:B.data,data:T,
report:O}),i(""))}catch(B){C===b.current&&i(B.message)}},[]);U(()=>(h.current=null,n(null),d(!1),A(),()=>{b.current++}),[A,f,m]);let x=be((C,B={},T)=>{let O=h.current,{session:k,snapshot:y,operation:I}=O.
data;return ft(O,Xn,{session:k,snapshot:y,operation:I,...B,action:C},T)},[]),K=o(async C=>{l(!0);try{await C(),await A()}catch(B){i(B.message)}finally{l(!1)}},"act"),w=h.current,E=w?.data.studio_route?
{target:{profile:w.route?"hermretro":null,chatRoute:w.route},canUseBackend:o(()=>h.current===w&&Lr(w),"canUseBackend")}:void 0,v={data:t?.data,refetch:A},S={data:t?.report},N=(t?.report?.components??[]).
filter(C=>C.detected),R=Ds({backend:t?.data?"ok":"checking",status:v,doctor:S,memory:u});return g("section",{className:"cs-maintenance",children:[a("style",{children:Ta+Oa+fb+Pa}),a("h3",{className:"c\
s-rst-head",children:"Studio maintenance"}),r&&a("p",{role:"alert",children:r}),t?.data&&a("p",{children:[t.data.plugin?.version&&`HermRetro ${t.data.plugin.version}`,...N.map(C=>`${C.label??C.id} ${C.
detected}`)].filter(Boolean).join(" · ")}),a(q,{disabled:s,onClick:o(()=>{K(async()=>{t?.first.studio_route&&t.first.completed&&await x("verify")})},"onClick"),children:"Check again"}),t?.first.state===
"repair"&&a(q,{disabled:s,onClick:o(()=>{K(()=>x("retry_install"))},"onClick"),children:"Repair game tools"}),Ca(t?.first)&&a(q,{disabled:s,onClick:o(()=>{K(()=>x("repair_profile",{},24e4))},"onClick"),
children:"Repair studio profile"}),t?.first.completed&&t.first.studio_route&&g("div",{children:[c?a(Ma,{request:x,onDone:o(()=>{d(!1),A()},"onDone")}):a(q,{disabled:s,onClick:o(()=>{K(async()=>{await x(
"manage_providers"),d(!0)})},"onClick"),children:"Manage model providers"}),a(ub,{status:v,removeTools:o(()=>ft(h.current,ii,{},12e4),"removeTools")}),g("details",{open:u.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...R.filter(C=>C.hardware).map(C=>g("section",{children:[a("h4",{children:C.title}),a(rv[C.id],{ctx:e,step:C,status:v,update:p,chat:E})]},C.id))]})]})]})}
o(wd,"SetupSettings");function mb({status:e}){let t=e.data?.profile,[n,r]=M(!1),[i,s]=M(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),s(null);try{await md(t),P.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){s(String(u?.message??u))}finally{r(!1)}}},"repair");return g("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a($e,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(ze,{children:l?"Repairing the profile…":"Creating the profile…"}):g("div",{className:"cs-col",children:[
c?a(ze,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(q,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),i?a("p",{className:"cs-error",children:i}):null]})}o(mb,"StudioNeeded");function hb(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(hb,"blockRetainedControls");function ov(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Nl(e)||hb(e)}o(ov,"blockRetainedKeys");function gb({shell:e}){let t=pe(()=>e.gameList.filter(i=>!dt(i)),[e.gameList]);if(!e.retainingBuild&&!ct())return a(
mb,{status:e.status},"studio-needed");let n=a(Hg,{ctx:e.ctx,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,
changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,
unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?hb:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?ov:void 0,onSubmitCapture:r,
style:{display:"contents"},children:n})}o(gb,"Build");var Ia=new Map,Fo=null,sv=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function vd(){Fo=null;let e=[...Ia];Ia.clear();
for(let[t,n]of e){Ae(t,i=>n.reduce(_p,i));let r=Ke.get()[t];r&&!r.busy&&r.heldPick&&Nn(t),n.some(i=>i.type==="message.start"||i.type==="tool.start"||i.type==="tool.generating")&&mo(t)}}o(vd,"flushChat\
Events");function iv(e,t){let n=Ia.get(e);if(n?n.push(t):Ia.set(e,[t]),!sv.has(t.type)){Fo&&Fo.cancel(),vd();return}if(!Fo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let i=requestAnimationFrame(vd);Fo={cancel:o(()=>cancelAnimationFrame(i),"cancel")}}else{let i=setTimeout(vd,50);Fo={cancel:o(()=>clearTimeout(i),"cancel")}}}o(iv,"queueChatEvent");var kd=[];
function bb(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof P.onEvent=="function"?P.onEvent:null;for(let n of kd)try{n?.()}catch{}if(kd=[],!!t)for(let n of zp)kd.push(t(n,r=>{let i=Dt.get(r?.session_id);
if(i){if(r.type==="session.replay_gap"){us(i);return}iv(i,r)}}))}o(bb,"watchBuildChats");var xb=`
/* status and the message box */
.cs-b-comp { align-self: center; background: var(--ui-bg-secondary); border-radius: 16px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); box-sizing: border-box; display: flex; flex-direction:\
 column; gap: 8px; margin: 0 clamp(14px, 3cqi, 28px) 16px; max-width: var(--cs-b-width); padding: 9px 9px 9px 14px; width: calc(100% - 2 * clamp(14px, 3cqi, 28px)); }
.cs-b-comp.asking { gap: 4px; padding: 10px 10px 8px 12px; }
.cs-b-comp:focus-within { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 60%, var(--ui-stroke-secondary)); }
.cs-b-comp textarea { background: transparent; border: 0; color: var(--ui-text-primary); font: inherit; font-size: 13.5px; line-height: 1.5; max-height: 200px; min-height: 22px; outline: none; padding\
: 4px 0; resize: none; }
.cs-b-send, .cs-b-stop { align-items: center; appearance: none; border: 0; border-radius: 50%; cursor: pointer; display: inline-flex; flex: none; height: 30px; justify-content: center; transition: opa\
city .15s ease, transform .1s ease; width: 30px; }
.cs-b-send { background: var(--ui-accent); color: white; }
.cs-b-send:disabled { background: var(--ui-bg-quaternary); color: var(--ui-text-quaternary); cursor: default; }
.cs-b-send:not(:disabled):active, .cs-b-stop:active { transform: scale(.94); }
.cs-b-stop { background: var(--ui-text-primary); }
.cs-b-stop i { background: var(--ui-bg-editor); border-radius: 2px; height: 10px; width: 10px; }
.cs-b-status { align-items: center; animation: cs-b-in .18s ease-out; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 8px; margin: -1px -1px 0\
 -6px; padding: 0 0 8px; }
.cs-b-status b { color: var(--ui-text-primary); font-weight: 600; }
.cs-b-status.wait b { color: var(--ui-yellow); }
.cs-b-status.stuck b { color: var(--ui-red); }
.cs-b-pulse { animation: cs-b-pulse 1.6s infinite; background: var(--ui-green); border-radius: 50%; flex: none; height: 7px; width: 7px; }
.cs-b-pulse.wait { animation-name: cs-b-pulse-y; background: var(--ui-yellow); }
.cs-b-pulse.off { animation: none; background: var(--ui-text-quaternary); }
@keyframes cs-b-pulse { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--ui-green) 55%, transparent); } 70%, 100% { box-shadow: 0 0 0 7px transparent; } }
@keyframes cs-b-pulse-y { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--ui-yellow) 55%, transparent); } 70%, 100% { box-shadow: 0 0 0 7px transparent; } }
`;var Ab=`
/* @ assets */
.cs-b-comp { position: relative; }
.cs-b-chip.mention { background: color-mix(in srgb, var(--ui-accent) 15%, transparent); box-shadow: none; color: var(--ui-accent); }
.cs-b-mention { animation: cs-b-in .12s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 12px; bottom: calc(100% + 6px); box-s\
hadow: 0 0 0 1px var(--ui-stroke-secondary), 0 18px 48px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; gap: 1px; left: 0; max-height: min(50svh, 380px); overflow-y\
: auto; padding: 6px; position: absolute; width: min(340px, 100%); z-index: 30; }
.cs-b-mention-head { align-items: center; display: flex; font-size: 11px; justify-content: space-between; padding: 4px 6px 6px; }
.cs-b-mention-row { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 7px; color: inherit; cursor: pointer; display: flex; font: inherit; font-size: 12.5px; gap\
: 9px; padding: 5px 6px; text-align: left; }
.cs-b-mention-row b { flex: 1; font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-mention-row span.cs-faint { font-size: 11px; }
.cs-b-mention-row[aria-selected='true'] { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); }
.cs-b-mention-row .cs-b-th { cursor: inherit; height: 28px; width: 28px; }
.cs-b-mention p { margin: 6px; }
`;var yb=`
/* model and effort: the button under the message box */
.cs-b-mp { position: relative; min-width: 0; }
.cs-b-mp-chip { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 8px; color: var(--ui-text-secondary); cursor: pointer; display: inline-flex; font: inherit; fo\
nt-size: 12px; gap: 6px; max-width: 100%; min-width: 0; padding: 4px 8px 4px 5px; transition: background .12s ease, color .12s ease; white-space: nowrap; }
.cs-b-mp-chip:hover, .cs-b-mp-chip.open { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-mp-chip.open { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); }
.cs-b-mp-chip:disabled { cursor: default; opacity: .55; }
.cs-b-mp-chip.warn { color: var(--ui-yellow); }
.cs-b-mp-name { overflow: hidden; text-overflow: ellipsis; }
.cs-b-mp-dot { color: var(--ui-text-quaternary); }
.cs-b-mp-next { border: 1px solid color-mix(in srgb, var(--ui-accent) 50%, transparent); border-radius: 4px; color: var(--ui-accent); font-size: 10px; line-height: 15px; padding: 0 5px; }
.cs-b-mp-mark { align-items: center; background: color-mix(in srgb, var(--ui-accent) 22%, var(--ui-bg-quaternary)); border-radius: 4px; color: var(--ui-text-primary); display: inline-flex; flex: none;\
 font: 800 9px/1 var(--dt-font-sans, inherit); height: 16px; justify-content: center; width: 16px; }
.cs-b-logo { align-items: center; background: none; display: inline-flex; justify-content: center; }
.cs-b-logo img { display: block; max-height: 100%; max-width: 100%; object-fit: contain; }
.cs-b-logo.plate { background: var(--ui-text-primary); border-radius: 4px; padding: 2px; }
.cs-b-mp-pmark { display: inline-flex; }
.cs-b-mp-pmark.cs-b-logo { height: 18px; width: 18px; }
.cs-b-mp-glyph.cs-b-logo { height: 14px; }
.cs-b-mp-bolt { align-items: center; color: var(--ui-yellow); display: inline-flex; flex: none; }
/* the panel: provider rail | models | effort, and the speed bar along the bottom */
.cs-b-mp-pop { animation: cs-b-in .14s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 12px; box-shadow: 0 0 0 1px var(--ui-s\
troke-secondary), 0 18px 48px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; left: 0; max-width: calc(100vw - 24px); overflow: hidden; position: absolute; top: calc\
(100% + 6px); width: 560px; z-index: 30; }
.cs-b-mp-pop.up { bottom: calc(100% + 8px); top: auto; }
.cs-b-mp-body { display: flex; height: 304px; min-height: 0; }
.cs-b-mp-rail { align-items: center; border-right: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; flex-direction: column; gap: 4px; overflow-y: auto; padding: 8px 0; scrollbar-width: \
none; width: 46px; }
.cs-b-mp-tile { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 7px; color: var(--ui-text-tertiary); cursor: pointer; display: flex; flex: none; font: 800 12p\
x/1 var(--dt-font-sans, inherit); height: 30px; justify-content: center; position: relative; width: 30px; }
.cs-b-mp-tile:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-mp-tile[aria-pressed='true'] { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-mp-tile[aria-pressed='true']::before { background: var(--ui-accent); border-radius: 0 2px 2px 0; content: ''; height: 18px; left: -8px; position: absolute; top: 6px; width: 2px; }
.cs-b-mp-sep { background: var(--ui-stroke-tertiary); flex: none; height: 1px; margin: 2px 0; width: 22px; }
.cs-b-mp-models { display: flex; flex: 1; flex-direction: column; min-width: 0; }
.cs-b-mp-search { align-items: center; border-bottom: 1px solid var(--ui-stroke-secondary); color: var(--ui-text-quaternary); display: flex; gap: 8px; margin: 8px 10px 2px; padding: 5px 6px; }
.cs-b-mp-search:focus-within { border-bottom-color: var(--ui-accent); }
.cs-b-mp-search input { background: transparent; border: 0; color: var(--ui-text-primary); flex: 1; font: inherit; font-size: 13px; min-width: 0; outline: none; }
.cs-b-mp-head { color: var(--ui-text-quaternary); display: flex; flex-wrap: wrap; font-size: 11px; gap: 0 5px; min-width: 0; padding: 6px 16px 2px; }
.cs-b-mp-head b { color: var(--ui-text-secondary); font-weight: 600; min-width: 0; overflow-wrap: anywhere; }
.cs-b-mp-head span { white-space: nowrap; }
.cs-b-mp-list { display: flex; flex: 1; flex-direction: column; gap: 1px; min-height: 0; -webkit-mask-image: linear-gradient(black calc(100% - 28px), transparent); mask-image: linear-gradient(black ca\
lc(100% - 28px), transparent); overflow-y: auto; overscroll-behavior: contain; padding: 4px 8px 24px; }
.cs-b-mp-list > .cs-faint { margin: 0; padding: 10px 8px; }
.cs-b-mp-group { color: var(--ui-text-quaternary); flex: none; font: 700 9.5px/1.3 var(--dt-font-mono, ui-monospace, monospace); letter-spacing: .12em; padding: 8px 8px 3px; text-transform: uppercase;\
 }
.cs-b-mp-item { align-items: center; border-radius: 7px; display: flex; flex: none; min-width: 0; }
.cs-b-mp-item:hover { background: var(--ui-bg-quaternary); }
.cs-b-mp-item.on { background: color-mix(in srgb, var(--ui-accent) 12%, transparent); }
.cs-b-mp-row { align-items: center; appearance: none; background: transparent; border: 0; color: var(--ui-text-primary); cursor: pointer; display: flex; flex: 1; font: inherit; font-size: 13px; gap: 8\
px; min-width: 0; padding: 6px 4px 6px 8px; text-align: left; }
.cs-b-mp-glyph { color: var(--ui-text-quaternary); flex: none; font: 800 10px/1 var(--dt-font-sans, inherit); text-align: center; width: 16px; }
.cs-b-mp-label { min-width: 0; overflow-wrap: anywhere; }
.cs-b-mp-tag { border: 1px solid var(--ui-stroke-secondary); border-radius: 4px; color: var(--ui-text-tertiary); flex: none; font-size: 10px; line-height: 15px; padding: 0 5px; }
.cs-b-mp-tick { align-items: center; border: 1px solid var(--ui-stroke-secondary); border-radius: 4px; color: var(--ui-bg-secondary); display: inline-flex; flex: none; height: 14px; justify-content: c\
enter; width: 14px; }
.cs-b-mp-row[aria-selected='true'] .cs-b-mp-tick { background: var(--ui-accent); border-color: var(--ui-accent); }
.cs-b-mp-row:disabled { cursor: default; opacity: .45; }
.cs-b-mp-check { color: var(--ui-text-secondary); display: inline-flex; flex: none; }
.cs-b-mp-label.two { display: flex; flex-direction: column; white-space: normal; }
.cs-b-mp-label.two > span { overflow-wrap: anywhere; }
.cs-b-mp-from { color: var(--ui-text-quaternary); font-size: 11px; line-height: 1.3; }
.cs-b-mp-star { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 5px; color: var(--ui-text-quaternary); cursor: pointer; display: inline-flex; flex: none; heig\
ht: 24px; justify-content: center; margin-right: 4px; opacity: 0; width: 24px; }
.cs-b-mp-item:hover .cs-b-mp-star, .cs-b-mp-item.on .cs-b-mp-star, .cs-b-mp-star:focus-visible, .cs-b-mp-item.starred .cs-b-mp-star { opacity: 1; }
.cs-b-mp-star:hover { color: var(--ui-text-primary); }
.cs-b-mp-item.starred .cs-b-mp-star { color: var(--ui-yellow); }
.cs-b-mp-effort { border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; flex-direction: column; min-height: 0; padding: 8px 0 0; width: 172px; }
.cs-b-mp-ehead { align-items: baseline; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 0 8px; padding: 5px 14px 6px; }
.cs-b-mp-emodel { color: var(--ui-text-quaternary); font-size: 11px; margin-left: auto; min-width: 0; overflow-wrap: anywhere; text-align: right; }
.cs-b-mp-levels { display: flex; flex-direction: column; }
.cs-b-mp-levels button { align-items: center; appearance: none; background: transparent; border: 0; color: var(--ui-text-primary); cursor: pointer; display: flex; font: inherit; font-size: 13px; justi\
fy-content: space-between; padding: 5px 14px; text-align: left; white-space: nowrap; }
.cs-b-mp-levels button:hover:not(:disabled) { background: var(--ui-bg-quaternary); }
.cs-b-mp-levels button[aria-checked='true'] { background: color-mix(in srgb, var(--ui-accent) 10%, transparent); }
.cs-b-mp-levels button:disabled { color: var(--ui-text-quaternary); cursor: default; }
.cs-b-mp-enote { border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-tertiary); font-size: 11px; line-height: 1.35; margin-top: auto; padding: 8px 14px 10px; }
.cs-b-mp-enote b { color: var(--ui-text-primary); display: block; font-size: 12px; font-weight: 500; }
.cs-b-mp-bar { align-items: center; border-top: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 10px; min-height: 44px; padding: 7px 10px; }
.cs-b-seg { background: var(--ui-bg-quaternary); border-radius: 8px; display: flex; gap: 2px; padding: 2px; }
.cs-b-seg button { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; font: inherit; \
font-size: 12px; gap: 4px; padding: 4px 10px; transition: background .12s ease, color .12s ease; white-space: nowrap; }
.cs-b-seg button:hover:not(:disabled) { color: var(--ui-text-primary); }
.cs-b-seg button[aria-checked='true'] { background: var(--ui-bg-secondary); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); }
.cs-b-seg button.cs-b-mp-fast[aria-checked='true'] { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 55%, transparent); color: var(--ui-yellow); }
.cs-b-seg button:disabled { cursor: default; opacity: .5; }
.cs-b-mp-manage { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; font: inherit; f\
ont-size: 12px; gap: 4px; padding: 4px 6px; white-space: nowrap; }
.cs-b-mp-manage:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-mp-held { color: var(--ui-text-tertiary); font-size: 11.5px; white-space: nowrap; }
.cs-b-mp-confirm { align-items: center; background: color-mix(in srgb, var(--ui-yellow) 10%, var(--ui-bg-secondary)); border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; font-size: 12px\
; gap: 8px; padding: 8px 12px; }
.cs-b-mp-pop.narrow .cs-b-mp-effort { width: 120px; }
.cs-b-mp-pop.narrow .cs-b-mp-emodel { display: none; }
/* too narrow for three columns: Effort moves under the models as a wrapping row */
.cs-b-mp-pop.tiny .cs-b-mp-body { flex-wrap: wrap; height: auto; }
.cs-b-mp-pop.tiny .cs-b-mp-rail, .cs-b-mp-pop.tiny .cs-b-mp-models { height: 250px; }
.cs-b-mp-pop.tiny .cs-b-mp-effort { border-left: 0; border-top: 1px solid var(--ui-stroke-tertiary); flex-basis: 100%; padding: 4px 8px 8px; width: auto; }
.cs-b-mp-pop.tiny .cs-b-mp-ehead { padding: 4px 6px; }
.cs-b-mp-pop.tiny .cs-b-mp-levels { flex-direction: row; flex-wrap: wrap; gap: 2px; }
.cs-b-mp-pop.tiny .cs-b-mp-levels button { border-radius: 6px; gap: 4px; justify-content: center; padding: 4px 8px; }
.cs-b-comp-row { align-items: center; display: flex; gap: 8px; min-width: 0; }
@container (max-width: 560px) { .cs-b-mp-name, .cs-b-mp-dot { display: none; } }
.cs-sr { clip: rect(0 0 0 0); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
.cs-b-link { appearance: none; background: none; border: 0; color: var(--ui-accent); cursor: pointer; font: inherit; font-size: 12px; padding: 0; }
`;var wb=`
/* the header: the game title and switcher (switcher.js), status pill and Builds menu (builds-menu.js) */
.cs-b-swwrap { align-items: center; display: flex; gap: 10px; min-width: 0; position: relative; }
.cs-b-sw { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 8px; color: var(--ui-text-primary); cursor: pointer; display: inline-flex; gap: 8px; margin-left: -\
8px; min-width: 0; padding: 3px 8px; transition: background .12s ease; }
.cs-b-sw:hover, .cs-b-sw.open { background: var(--ui-bg-quaternary); }
.cs-b-sw h2 { margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-sw > i { color: var(--ui-text-tertiary); }
.cs-b-sw-pop { animation: cs-b-in .14s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 12px; box-shadow: 0 0 0 1px var(--ui-s\
troke-secondary), 0 18px 48px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; gap: 2px; left: -8px; max-width: calc(100vw - 24px); padding: 6px; position: absolute; \
top: calc(100% + 6px); width: 340px; z-index: 30; }
.cs-b-sw-pop > .cs-eyebrow { padding: 8px 8px 2px; }
.cs-b-sw-list { display: flex; flex-direction: column; gap: 2px; max-height: min(60svh, 460px); overflow-y: auto; overscroll-behavior: contain; }
.cs-b-sw-pop .cs-b-game { outline: none; width: 100%; }
.cs-b-sw-new { color: var(--ui-accent); }
.cs-b-sw-thumb { align-items: center; aspect-ratio: 160 / 144; background: var(--ui-bg-quaternary); border-radius: 4px; color: var(--ui-text-tertiary); display: inline-flex; flex: none; font-size: 0; \
height: 28px; image-rendering: pixelated; justify-content: center; object-fit: cover; overflow: hidden; width: auto; }
.cs-b-sw-thumb.add { background: transparent; border: 1px dashed var(--ui-stroke-secondary); color: var(--ui-accent); }
.cs-b-sw-key { color: var(--ui-text-quaternary); flex: none; font: 600 10px var(--dt-font-mono, ui-monospace, monospace); margin-left: 4px; }
.cs-b-sw-empty { margin: 0; padding: 8px; }
.cs-b-sw-pop.lib { width: 400px; }
.cs-b-sw-thumb.edit { background: transparent; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-accent); }
.cs-b-sw-go { color: var(--ui-text-tertiary); flex: none; }
.cs-b-sw-back { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-text-primary); cursor: pointer; display: flex; font: inherit; font-weight\
: 600; gap: 8px; outline: none; padding: 6px 8px; text-align: left; }
.cs-b-sw-back > i { color: var(--ui-text-tertiary); }
.cs-b-sw-back:hover, .cs-b-sw-back:focus-visible { background: var(--ui-bg-quaternary); }
.cs-b-sw-search { align-items: center; background: var(--ui-bg-editor); border-radius: 7px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-quaternary); display: flex; gap\
: 8px; margin: 2px 2px 4px; padding: 6px 9px; }
.cs-b-sw-search:focus-within { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-b-sw-search input { background: transparent; border: 0; color: var(--ui-text-primary); flex: 1; font: inherit; font-size: 12.5px; min-width: 0; outline: none; }
.cs-b-sw-pop .cs-b-game .go { color: var(--ui-accent); flex: none; font-size: 11.5px; opacity: 0; }
.cs-b-sw-pop .cs-b-game:hover .go, .cs-b-sw-pop .cs-b-game:focus-visible .go { opacity: 1; }
.cs-b-sw-foot { border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-quaternary); font-size: 11px; margin: 4px 0 0; padding: 7px 8px 3px; }
.cs-b-needs { appearance: none; background: var(--ui-yellow); border: 0; border-radius: 999px; color: var(--ui-bg-editor); cursor: pointer; flex: none; font: 700 11px/18px inherit; padding: 0 9px; whi\
te-space: nowrap; }
.cs-b-others { align-items: center; color: var(--ui-text-tertiary); display: inline-flex; flex: none; font-size: 11.5px; gap: 6px; white-space: nowrap; }
.cs-b-otherdot { background: var(--ui-accent); border-radius: 50%; box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-accent) 25%, transparent); flex: none; height: 7px; width: 7px; }
.cs-b-ctx { animation: cs-b-in .1s ease-out; background: linear-gradient(var(--ui-bg-tertiary, var(--ui-bg-secondary)), var(--ui-bg-tertiary, var(--ui-bg-secondary))), var(--ui-bg-editor); border-radi\
us: 8px; box-shadow: 0 0 0 1px var(--ui-stroke-secondary), 0 12px 30px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; gap: 1px; min-width: 180px; padding: 4px; posi\
tion: absolute; z-index: 40; }
.cs-b-ctx button { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 5px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; font-s\
ize: 12px; gap: 8px; outline: none; padding: 6px 9px; text-align: left; }
.cs-b-ctx button:hover:not(:disabled), .cs-b-ctx button:focus-visible { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-ctx button.danger { color: var(--ui-red); }
.cs-b-ctx button:disabled { cursor: default; opacity: .45; }
.cs-b-ctx hr { border: 0; border-top: 1px solid var(--ui-stroke-tertiary); margin: 3px 2px; }
.cs-b-pill { align-items: center; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-tertiary); display: inline-flex; flex: none; font-size: 11.5px; gap\
: 6px; padding: 2px 10px; white-space: nowrap; }
.cs-b-pill-dot { background: currentColor; border-radius: 50%; flex: none; height: 7px; width: 7px; }
.cs-b-pill.good { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-green) 35%, transparent); color: var(--ui-green); }
.cs-b-pill.warn { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 35%, transparent); color: var(--ui-yellow); }
.cs-b-pill.bad { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-red) 40%, transparent); color: var(--ui-red); }
.cs-b-pill.busy { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 40%, transparent); color: var(--ui-accent); font-variant-numeric: tabular-nums; }
.cs-b-pill .cs-b-spin { height: 8px; width: 8px; }
.cs-b-sw-pop.cs-b-builds { left: auto; right: 0; width: 420px; }
.cs-b-brow { align-items: center; border-radius: 8px; display: flex; gap: 10px; padding: 7px 8px; }
.cs-b-brow.on { background: var(--ui-bg-quaternary); }
.cs-b-brow .cs-col { gap: 0; min-width: 0; }
.cs-b-brow b { font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-brow small { color: var(--ui-text-quaternary); font-size: 11px; }
.cs-b-brow-acts { display: flex; flex: none; gap: 4px; }
`;var vb=`
/* the conversation */
.cs-b-chat { display: flex; flex-direction: column; min-height: 0; min-width: 0; position: relative; }
.cs-b-head { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; display: flex; flex: none; gap: 10px; height: 50px; padding: 8px clamp(14px, 3cqi, 28px); \
width: 100%; }
.cs-b-head .cs-word { font-size: 22px; }
.cs-top-profile { align-items: center; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-tertiary); cursor: default; display: inline-flex; font-size: 1\
1px; gap: 5px; margin-left: 10px; padding: 1px 9px 1px 7px; white-space: nowrap; }
.cs-b-txwrap { display: flex; flex: 1; flex-direction: column; min-height: 0; position: relative; }
.cs-b-tx { flex: 1; -webkit-mask-image: linear-gradient(transparent, black 18px); mask-image: linear-gradient(transparent, black 18px); min-height: 0; overflow-anchor: none; overflow-y: auto; overscro\
ll-behavior: contain; scrollbar-gutter: stable; }
.cs-b-chat { --cs-b-width: 46rem; }
.cs-b-col { box-sizing: border-box; display: flex; flex-direction: column; margin: 0 auto; max-width: calc(var(--cs-b-width) + 2 * clamp(14px, 3cqi, 28px)); padding: 22px clamp(14px, 3cqi, 28px) 18px;\
 width: 100%; }
.cs-b-earlier { display: flex; justify-content: center; }
.cs-b-turn, .cs-b-turn-body { display: flex; flex-direction: column; min-width: 0; }
.cs-b-turn-body { gap: 14px; }
.cs-b-turn + .cs-b-turn, .cs-b-turn + .cs-b-user, .cs-b-earlier { margin-block-start: 18px; }
.cs-b-turn[data-history] + .cs-b-turn[data-history] { margin-block-start: 0; }
.cs-b-history { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 8px; }
.cs-b-history-row { align-items: center; appearance: none; background: transparent; border: 0; color: var(--ui-text-tertiary); cursor: pointer; display: flex; flex: 1; font: inherit; font-size: 12px; \
gap: 10px; min-height: 30px; min-width: 0; padding: 3px 2px; text-align: start; }
.cs-b-history-row:hover, .cs-b-history-row:focus-visible { color: var(--ui-text-primary); }
.cs-b-history-number { color: var(--ui-accent); font-variant-numeric: tabular-nums; }
.cs-b-history-title { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-history-failed { color: var(--ui-red); }
.cs-b-history + .cs-b-turn-body { margin-block: 12px 18px; }
.cs-b-turn:not([data-live]) { contain: layout style; }
.cs-b-user { align-self: flex-end; animation: cs-b-in .18s ease-out; background: var(--ui-bg-quaternary); border-radius: 16px 16px 4px 16px; display: flex; flex-direction: column; gap: 6px; line-heigh\
t: 1.55; max-width: min(78%, 640px); overflow-wrap: anywhere; padding: 9px 14px; white-space: pre-wrap; }
.cs-b-user.queued { background: transparent; border: 1px dashed var(--ui-stroke-secondary); color: var(--ui-text-secondary); }
.cs-b-qlabel { color: var(--ui-text-quaternary); font-size: 11px; }
.cs-b-her { animation: cs-b-in .2s ease-out; display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.cs-b-who { color: var(--ui-text-quaternary); font-size: 11.5px; }
.cs-b-agent { color: var(--ui-text-primary); line-height: 1.65; min-width: 0; overflow-wrap: anywhere; }
/* Hermes Desktop turns selection off for its whole window and back on only in its own chat: the words here are the
   user's to copy too. Buttons inside stay unselectable (Desktop's own rule on them). */
.cs-b-user, .cs-b-agent, .cs-b-card p, .cs-b-qt { -webkit-user-select: text; user-select: text; }
/* The app un-does Typography's margins only inside its own chat ([data-slot='aui_assistant-message-content']).
   Here its \`.prose :where(img) { margin: 2em 0 }\` would slide a MEDIA: image down out of its reserved frame,
   over the next paragraph, and \`.prose :where(p)\` would space paragraphs looser than the chat. */
.cs-b-agent .aui-md :where(p, [data-tool-media-paragraph]) { margin-block: var(--paragraph-gap, 0.7rem) 0; }
.cs-b-agent .aui-md > :first-child { margin-top: 0; }
.cs-b-agent .aui-md [data-slot='aui_markdown-image'] img { margin: 0; }
@keyframes cs-b-in { from { opacity: 0; transform: translateY(4px); } }
`;var kb=`
.cs-b[data-helper] { grid-template-columns: minmax(0, 1fr) clamp(320px, var(--cs-hp-w, min(420px, 45%)), max(320px, calc(100% - 420px))); }
.cs-b-hp-panel { border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; min-height: 0; min-width: 0; position: relative; }
.cs-b-hp-edge { bottom: 0; cursor: col-resize; left: -4px; position: absolute; top: 0; touch-action: none; width: 7px; z-index: 2; }
.cs-b-hp-edge::after { background: var(--ui-accent); bottom: 0; content: ''; left: 3px; opacity: 0; position: absolute; top: 0; transition: opacity .12s; width: 2px; }
.cs-b-hp-edge:hover::after, .cs-b-hp-edge:focus-visible::after, .cs-b-hp-edge[data-dragging]::after { opacity: 1; }
.cs-b-hp-edge:focus-visible { outline: none; }
.cs-b:has(.cs-b-hp-edge[data-dragging]) { cursor: col-resize; user-select: none; -webkit-user-select: none; }
.cs-b-hp-panel-head { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; display: flex; flex: none; gap: 10px; height: ${50}px; padding: 4px 16px; }
.cs-b-hp-panel-head .cs-b-hp-main { gap: 1px; }
.cs-b-hp-x { align-items: center; appearance: none; background: none; border: 0; border-radius: 6px; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; padding: 4px; }
.cs-b-hp-x:hover { color: var(--ui-text-primary); }
.cs-b-hp-panel-body { display: flex; flex: 1; flex-direction: column; gap: 12px; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 16px; }
.cs-b-hp-task { background: var(--ui-bg-quaternary); border-radius: 10px; color: var(--ui-text-secondary); font-size: 12px; line-height: 1.55; overflow-wrap: anywhere; padding: 9px 12px; white-space: \
pre-wrap; -webkit-user-select: text; user-select: text; }
.cs-b-hp-task b { color: var(--ui-text-tertiary); display: block; font-size: 10.5px; font-weight: 600; letter-spacing: .04em; margin-bottom: 3px; text-transform: uppercase; }
.cs-b-hp-steps { display: flex; flex-direction: column; gap: 2px; }
.cs-b-hp-panel-foot { align-items: center; border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-tertiary); display: flex; font-size: 11.5px; gap: 10px; padding: 10px 16px; }
@container (max-width: 760px) {
  .cs-b[data-helper] { grid-template-columns: minmax(0, 1fr); }
  .cs-b[data-helper] > .cs-b-chat { display: none; }
  .cs-b-hp-panel { border-left: 0; }
  .cs-b-hp-edge { display: none; }
}
`;var Kb=`
/* New Game: the Build page's composer, centred, with the two ways to start under it (centred only while it fits:
   "safe" starts it at the top when it is taller than the area, so scrolling reaches the title) */
.cs-b-new { box-sizing: border-box; display: flex; flex: 1; flex-direction: column; gap: 18px; justify-content: safe center; margin: 0 auto; max-width: 680px; min-height: 0; overflow: auto; padding: 2\
4px clamp(14px, 3cqi, 28px); width: 100%; }
.cs-b-new .cs-title { margin: 0; text-align: center; }
.cs-b-new .cs-b-comp { margin: 0; max-width: none; width: 100%; }
.cs-b-new .cs-b-comp textarea { max-height: 220px; min-height: 66px; }
.cs-b-opts { display: grid; gap: 10px; grid-template-columns: 1fr 1fr; }
@container (max-width: 560px) { .cs-b-opts { grid-template-columns: 1fr; } }
.cs-b-opt { align-items: flex-start; background: transparent; border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: inherit; cursor: pointer; display: flex; font: inherit; gap: 10p\
x; padding: 12px 14px; text-align: left; }
.cs-b-opt:hover { box-shadow: inset 0 0 0 1px var(--ui-stroke-primary, var(--ui-text-tertiary)); }
.cs-b-opt:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-b-opt.on { background: color-mix(in srgb, var(--ui-accent) 8%, transparent); box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-b-opt-dot { border-radius: 50%; box-shadow: inset 0 0 0 1px var(--ui-text-tertiary); flex: none; height: 12px; margin-top: 3px; width: 12px; }
.cs-b-opt.on .cs-b-opt-dot { background: radial-gradient(var(--ui-accent) 42%, transparent 48%); box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-b-opt b { color: var(--ui-text-primary); display: block; font-size: 13.5px; font-weight: 600; }
.cs-b-opt span span { color: var(--ui-text-tertiary); display: block; font-size: 12.5px; line-height: 1.45; margin-top: 2px; }
.cs-b-opt em { color: var(--ui-text-quaternary, var(--ui-text-tertiary)); display: block; font: 700 10px/1.3 ${_}; font-style: normal; letter-spacing: .1em; margin-top: 7px; text-transform: uppercase;\
 }
/* No signed-in model provider in the studio profile: one frosted line with the way to fix it */
.cs-b-provider { align-items: center; -webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: var(--cs-at-glass, var(--ui-bg-tertiary)); box-shadow: ins\
et 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 55%, transparent); color: var(--ui-text-secondary); display: flex; flex-wrap: wrap; font-size: 12.5px; gap: 10px; line-height: 1.45; padding: 10px 12px\
; position: relative; z-index: 1; }
.cs-b-provider > span { flex: 1 1 260px; min-width: 0; }
.cs-b-provider > i { flex: none; }
.cs-b-provider b { color: var(--ui-text-primary); font-weight: 600; }
.cs-b-provider > i:first-child { color: var(--ui-yellow); }
`;var Eb=`
/* the game, resting beside the newest build: its picture, Play at the corner */
.cs-b-pc { animation: cs-b-in .2s ease-out; display: flex; flex: none; flex-direction: column; gap: 6px; max-width: 100%; position: relative; width: 208px; }
.cs-b-pc-screen { appearance: none; background: none; border: 0; border-radius: 8px; cursor: pointer; display: block; overflow: hidden; padding: 0; width: 100%; }
.cs-b-pc-screen:disabled { cursor: default; opacity: .62; }
.cs-b-pc-img { aspect-ratio: 160 / 144; display: block; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-b-pc-go { align-items: center; appearance: none; backdrop-filter: blur(6px); background: color-mix(in srgb, black 62%, transparent); border: 0; border-radius: 999px; bottom: 8px; color: white; cur\
sor: pointer; display: inline-flex; font: inherit; font-size: 12.5px; font-weight: 600; gap: 6px; left: 8px; padding: 6px 13px 6px 10px; position: absolute; transition: background .12s ease; }
.cs-b-pc-go:hover { background: color-mix(in srgb, black 78%, transparent); }
.cs-b-pc-wait { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-b-old { color: var(--ui-text-quaternary); font-size: 11.5px; margin: 0; }
.cs-b-live { background: var(--ui-text-quaternary); border-radius: 50%; flex: none; height: 7px; transition: background .2s ease; width: 7px; }
.cs-b-live.on { animation: cs-b-pulse 1.6s infinite; background: var(--ui-green); }

/* the inline player */
.cs-ip { animation: cs-b-in .22s ease-out; background: color-mix(in srgb, var(--ui-bg-editor) 70%, black); border-radius: 12px; box-shadow: 0 0 0 1px color-mix(in srgb, var(--ui-accent) 55%, transpare\
nt), 0 14px 36px color-mix(in srgb, black 35%, transparent); container-type: inline-size; display: flex; flex-direction: column; overflow: hidden; }
.cs-ip-bar { align-items: center; background: var(--ui-bg-secondary); border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 4px; min-height: 40px; padding: 5px 8px 5px 12px; white-sp\
ace: nowrap; }
.cs-ip-bar.annotating { background: color-mix(in srgb, var(--ui-accent) 14%, var(--ui-bg-secondary)); }
.cs-ip-title { font-size: 12.5px; margin-left: 4px; overflow: hidden; text-overflow: ellipsis; }
.cs-ip-hint { font-size: 12px; margin-left: 6px; overflow: hidden; text-overflow: ellipsis; }
.cs-ip-hint.marked { color: var(--ui-accent); font-weight: 600; }
.cs-ip-ann-ic { color: var(--ui-accent); display: inline-flex; }
.cs-ip-sep { background: var(--ui-stroke-secondary); height: 16px; margin: 0 4px; width: 1px; }
.cs-ip-btn { align-items: center; background: none; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: inline-flex; flex: none; font: inherit; font-size: 12px; g\
ap: 5px; height: 28px; padding: 0 7px; }
.cs-ip-btn:hover:not(:disabled) { background: var(--ui-bg-tertiary); color: var(--ui-text-primary); }
.cs-ip-btn:disabled { cursor: default; opacity: .45; }
.cs-ip-btn[aria-pressed=true] { background: color-mix(in srgb, var(--ui-accent) 18%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 55%, transparent); color: var(--ui-te\
xt-primary); }
.cs-ip-btn.primary { background: var(--ui-accent); color: white; }
.cs-ip-btn.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--ui-accent) 85%, white); color: white; }
.cs-ip-seg { border: 1px solid var(--ui-stroke-secondary); border-radius: 7px; display: inline-flex; flex: none; overflow: hidden; }
.cs-ip-seg button { background: none; border: 0; color: var(--ui-text-secondary); cursor: pointer; font: 600 11px ${_}; height: 24px; padding: 0 7px; }
.cs-ip-seg button[aria-checked=true] { background: var(--ui-accent); color: white; }
.cs-ip-seg button:disabled { cursor: default; opacity: .4; }
.cs-ip-menu { flex: none; position: relative; }
.cs-ip-pop { background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 9px; box-shadow: 0 0 0 1px var(--ui-stroke-secondary), 0 12px 30px color-m\
ix(in srgb, black 35%, transparent); display: flex; flex-direction: column; max-height: 300px; min-width: 170px; overflow-y: auto; padding: 4px; position: absolute; right: 0; top: calc(100% + 6px); z-\
index: 20; }
.cs-ip-pop-row { align-items: center; background: none; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; font-size: 12.5px; gap: 8px; padd\
ing: 6px 8px; text-align: left; }
.cs-ip-pop-row:hover { background: var(--ui-bg-tertiary); color: var(--ui-text-primary); }
.cs-ip-pop-row > span { flex: 1; }
.cs-ip-swatch { border-radius: 4px; box-shadow: inset 0 0 0 1px color-mix(in srgb, white 25%, transparent); display: block; height: 14px; width: 14px; }
.cs-ip-body { display: flex; min-height: 0; }
.cs-ip-stage { align-items: center; background: radial-gradient(ellipse at center, color-mix(in srgb, var(--ui-bg-editor) 85%, black), color-mix(in srgb, var(--ui-bg-editor) 55%, black) 75%); display:\
 flex; flex: 1; flex-direction: column; justify-content: center; min-width: 0; padding: 16px; }
.cs-ip-screen { flex: none; max-width: 100%; position: relative; }
.cs-ip-screen[data-view=screen] { border-radius: 4px; box-shadow: 0 0 0 1px color-mix(in srgb, white 8%, transparent), 0 20px 50px color-mix(in srgb, black 55%, transparent); overflow: hidden; }
.cs-ip-screen:fullscreen { align-items: center; background: black; border-radius: 0; display: flex; height: 100%; justify-content: center; width: 100%; }
.cs-ip-fit { flex: none; max-width: 100%; }
.cs-ip-fit > .cs-rp-stage { height: 100%; width: 100%; }
.cs-ip-panel { background: var(--ui-bg-secondary); border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; flex-direction: column; gap: 4px; font-size: 12.5px; overflow-y: auto; p\
adding: 12px 14px; width: 300px; }
.cs-ip-panel.tabs { border-left: 0; border-top: 1px solid var(--ui-stroke-tertiary); padding-top: 0; width: auto; }
.cs-ip-sec { display: flex; flex-direction: column; gap: 6px; }
.cs-ip-sh { align-items: center; color: var(--ui-text-quaternary); display: flex; font: 700 10px ${_}; justify-content: space-between; letter-spacing: .08em; margin-top: 10px; text-transform: uppercas\
e; }
.cs-ip-sec:first-child .cs-ip-sh, .cs-ip-panel > .cs-ip-sh:first-child { margin-top: 0; }
.cs-ip-count { color: var(--ui-green); }
.cs-ip-note { color: var(--ui-text-secondary); line-height: 1.45; margin: 0; }
.cs-ip-checks, .cs-ip-marks { display: flex; flex-direction: column; gap: 8px; list-style: none; margin: 0; padding: 0; }
.cs-ip-check label { align-items: flex-start; color: var(--ui-text-secondary); cursor: pointer; display: flex; gap: 8px; }
.cs-ip-check input { accent-color: var(--ui-accent); flex: none; margin: 2px 0 0; }
.cs-ip-check label > span { display: flex; flex-direction: column; gap: 1px; }
.cs-ip-check em { font-size: 11px; font-style: normal; }
.cs-ip-check[data-state=done] .cs-ip-check-text { color: var(--ui-text-quaternary); text-decoration: line-through; }
.cs-ip-check[data-state=untested] em, .cs-ip-check[data-state=review] em { color: var(--ui-yellow); }
.cs-ip-check[data-state=failed] em { color: var(--ui-red); }
.cs-ip-check[data-state=reported] em { color: var(--ui-accent); }
.cs-ip-check[data-state=fixed] em { color: var(--ui-green); }
.cs-ip-ask { background: color-mix(in srgb, var(--ui-yellow) 7%, transparent); border-radius: 8px; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 40%, transparent); color: var(--ui-te\
xt-secondary); display: flex; flex-direction: column; gap: 6px; margin: 6px 0 0 22px; padding: 8px; }
.cs-ip-keys { background: var(--ui-bg-secondary); border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-quaternary); display: flex; flex-wrap: wrap; font-size: 11px; gap: 14px; padding\
: 6px 12px; }
.cs-ip-keys.stacked { background: none; border: 0; flex-direction: column; gap: 5px; padding: 0; }
.cs-ip-keys kbd { border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 3px; color: var(--ui-text-tertiary); font: 600 10px ${_}; padding: 0 4px; }
.cs-ip-moment { flex-wrap: wrap; gap: 4px; }
.cs-ip-tabs { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; margin: 0 -14px 8px; padding: 0 6px; }
.cs-ip-tabs button { background: none; border: 0; color: var(--ui-text-secondary); cursor: pointer; font: inherit; font-size: 12px; padding: 8px 10px; }
.cs-ip-tabs button[aria-selected=true] { box-shadow: inset 0 -2px var(--ui-accent); color: var(--ui-text-primary); }
.cs-ip-fold { align-items: center; background: var(--ui-bg-secondary); border: 0; border-left: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-secondary); cursor: pointer; display: flex; fle\
x: none; flex-direction: column; gap: 10px; padding: 12px 0; width: 34px; }
.cs-ip-fold:hover { color: var(--ui-text-primary); }
.cs-ip-pill { background: var(--ui-yellow); border-radius: 999px; color: black; font: 700 10px ${_}; padding: 2px 5px; }
.cs-ip-pill.ok { background: var(--ui-green); }
.cs-ip-vt { font-size: 12px; writing-mode: vertical-rl; }
.cs-ip-mark { border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 8px; padding: 8px; }
.cs-ip-mark-head { align-items: center; display: flex; gap: 8px; }
.cs-ip-n { background: var(--ui-accent); border-radius: 50%; color: white; display: grid; flex: none; font: 700 10.5px ${_}; height: 18px; place-items: center; width: 18px; }
.cs-ip-crop { border-radius: 5px; box-shadow: 0 0 0 1px var(--ui-stroke-secondary); flex: none; height: 44px; image-rendering: pixelated; object-fit: contain; width: 44px; }
.cs-ip-mark-name { display: flex; flex: 1; flex-direction: column; min-width: 0; }
.cs-ip-mark-name span { font-size: 11px; }
.cs-ip-colors { align-items: center; display: flex; gap: 6px; }
.cs-ip-swatch-in { border-radius: 6px; cursor: pointer; display: block; height: 24px; position: relative; width: 24px; }
.cs-ip-swatch-in i { border-radius: 6px; box-shadow: inset 0 0 0 1px color-mix(in srgb, white 22%, transparent); display: block; height: 100%; width: 100%; }
.cs-ip-swatch-in.changed { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-ip-swatch-in input { cursor: pointer; height: 100%; inset: 0; opacity: 0; position: absolute; width: 100%; }
.cs-ip-mark-note { background: var(--ui-bg-editor); border: 1px solid var(--ui-stroke-secondary); border-radius: 7px; color: var(--ui-text-primary); font: inherit; font-size: 12.5px; padding: 6px 8px;\
 resize: vertical; }
.cs-ip-mark-note:focus { border-color: var(--ui-accent); outline: none; }
@container (max-width: 640px) { .cs-ip-lbl, .cs-ip-hint { display: none; } }
@media (prefers-reduced-motion: reduce) { .cs-ip, .cs-b-pc, .cs-b-live.on { animation: none; } }
`;var Sb=`
/* a build: the game's picture, with its name, number and counts beside it; no box around it */
.cs-b-bc { align-items: flex-start; animation: cs-b-in .2s ease-out; display: flex; flex-wrap: wrap; gap: 14px 18px; min-width: 0; }
.cs-b-bc.bad { border-left: 2px solid color-mix(in srgb, var(--ui-red) 70%, transparent); padding-left: 12px; }
.cs-b-bc-info { align-items: flex-start; display: flex; flex: 1 1 220px; flex-direction: column; gap: 8px; min-width: 0; }
.cs-b-bc-title { color: var(--ui-text-primary); font-size: 14.5px; font-weight: 600; line-height: 1.35; min-width: 0; overflow-wrap: anywhere; }
.cs-b-bc.bad .cs-b-bc-title { color: var(--ui-red); }
.cs-b-bc-meta { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 4px 10px; margin-top: -5px; }
.cs-b-bn { border-radius: 5px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); flex: none; font: 700 10.5px/1 ${_}; padding: 4px 6px; }
.cs-b-bn.old { color: var(--ui-text-tertiary); }
.cs-b-bn.bad { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-red) 55%, transparent); color: var(--ui-red); }
.cs-b-bn.live { box-shadow: inset 0 0 0 1px var(--ui-accent); color: var(--ui-accent); }
.cs-b-bc-unfinished { border-radius: 5px; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 45%, transparent); color: var(--ui-yellow); flex: none; font-size: 11px; font-weight: 600; pad\
ding: 2px 6px; }
.cs-b-bc-unfinished-why .cs-eyebrow { color: var(--ui-yellow); }
.cs-b-bc-note { color: var(--ui-text-secondary); font-size: 12.5px; line-height: 1.45; margin: 0; }
.cs-b-bc .cs-b-cmd { align-self: stretch; }
.cs-b-bc-counts, .cs-b-bc-lines { color: var(--ui-text-tertiary); display: grid; gap: 6px 20px; list-style: none; margin: 0; padding: 0; }
.cs-b-bc-counts { font-size: 13px; }
.cs-b-bc-counts li, .cs-b-bc-lines li { align-items: flex-start; display: flex; gap: 8px; min-width: 0; }
.cs-b-bc-counts b { color: var(--ui-text-primary); font-weight: 600; margin-right: -3px; }
.cs-b-bc-lines { color: var(--ui-text-secondary); grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr)); line-height: 20px; margin-top: 6px; }
.cs-b-bc-lines.one { grid-template-columns: 1fr; }
.cs-b-bc-ico { align-items: center; color: var(--ui-text-tertiary); display: inline-flex; flex: none; height: 20px; justify-content: center; width: 14px; }
.cs-b-bc-ico.ok { color: var(--ui-green); } .cs-b-bc-ico.bad { color: var(--ui-red); } .cs-b-bc-ico.warn { color: var(--ui-yellow); }
.cs-b-bc-more { align-items: center; display: inline-flex; font-size: 13px; gap: 3px; }
.cs-b-bc-details { align-self: stretch; border-left: 2px solid var(--ui-stroke-tertiary); display: grid; flex: 1 1 100%; font-size: 12.5px; gap: 14px 20px; grid-template-columns: repeat(auto-fit, minm\
ax(min(240px, 100%), 1fr)); margin-left: 2px; padding: 2px 0 2px 14px; }
.cs-b-bc-wide { grid-column: 1 / -1; }
.cs-b-bc-details p { color: var(--ui-text-secondary); line-height: 1.5; margin: 6px 0 0; }
.cs-b-bc-details .cs-b-bc-sum { margin: 0; }
.cs-b-bc-changes { display: flex; flex-wrap: wrap; font-size: 12.5px; gap: 8px 20px; list-style: none; margin: 6px 0 0; padding: 0; }
.cs-b-bc-changes li { align-items: center; color: var(--ui-text-secondary); display: flex; gap: 8px; min-width: 0; }
.cs-b-bc-mark { color: var(--ui-yellow); flex: none; font: 700 12px ${_}; text-align: center; width: 10px; }
.cs-b-bc-changes li[data-kind='added'] .cs-b-bc-mark { color: var(--ui-green); }
.cs-b-bc-changes li[data-kind='removed'] .cs-b-bc-mark { color: var(--ui-red); }
.cs-b-ba { display: flex; flex-direction: column; gap: 8px; }
.cs-b-ba-pair { align-items: center; display: flex; flex-wrap: wrap; gap: 8px 10px; }
.cs-b-ba-side { align-items: center; appearance: none; background: repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px; border: 0; border-radius: 8px; bo\
x-shadow: inset 0 0 0 1px var(--ui-stroke-tertiary); box-sizing: border-box; cursor: zoom-in; display: flex; flex: none; height: 52px; justify-content: center; padding: 4px; width: 52px; }
.cs-b-ba-side:not(.now) { opacity: .72; }
.cs-b-ba-side img, .cs-b-ba-side .cs-b-spr { height: 100%; image-rendering: pixelated; max-height: 100%; max-width: 100%; object-fit: contain; width: auto; }
.cs-b-ba-cap { color: var(--ui-text-secondary); font-size: 12px; }
.cs-b-ba-arrow { color: var(--ui-text-quaternary); flex: none; font-size: 15px; }
.cs-b-ba-side.now + .cs-button, .cs-b-ba-side.now + button { margin-left: 8px; }
.cs-b-replay { align-items: center; display: flex; flex-wrap: wrap; gap: 16px; max-width: 565px; }
.cs-b-replay .cs-b-th { aspect-ratio: 160 / 144; height: auto; max-width: 100%; padding: 0; width: 160px; }
.cs-b-replay .cs-b-th img { image-rendering: pixelated; object-fit: contain; }
.cs-b-replay .cs-b-link { align-items: center; align-self: flex-start; display: inline-flex; gap: 4px; }
.cs-b-replay input { accent-color: var(--ui-accent); max-width: 120px; }
/* next steps (a reply's suggestions): on the user's side, as messages not yet sent */
.cs-b-next-steps { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
.cs-b-sugg-chip { appearance: none; background: transparent; border: 1px dashed var(--ui-stroke-secondary); border-radius: 14px; color: var(--ui-text-secondary); cursor: pointer; font: inherit; font-s\
ize: 13px; line-height: 1.4; padding: 6px 13px; text-align: left; transition: border-color .12s ease, color .12s ease; }
.cs-b-sugg-chip:hover:not(:disabled) { border-color: var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-sugg-chip:disabled { cursor: default; opacity: .5; }
`;var Nb=`
/* cards */
.cs-b-card { animation: cs-b-in .2s ease-out; border-radius: 12px; display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; }
/* a question or an approval, asked in the message box: no box of its own */
.cs-b-comp .cs-b-card.ask, .cs-b-comp .cs-b-card.warn { animation: none; gap: 8px; padding: 2px 0; }
.cs-b-comp .cs-b-card > .cs-row:first-child { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-b-comp .cs-b-card > .cs-row:first-child b { font-weight: 500; }
.cs-b-card.warn > .cs-row:first-child > i { color: var(--ui-yellow); }
/* in the thread (something went wrong, a turn that stopped): a rule beside it, no fill */
.cs-b-card.bad, .cs-b-tx .cs-b-card.warn { border-left: 2px solid color-mix(in srgb, var(--ui-red) 70%, transparent); border-radius: 0; gap: 6px; padding: 2px 0 2px 12px; }
.cs-b-tx .cs-b-card.warn { border-left-color: color-mix(in srgb, var(--ui-yellow) 70%, transparent); }
.cs-b-card.bad > .cs-row > i { color: var(--ui-red); }
.cs-b-card p { margin: 0; }
.cs-b-qs { display: flex; flex-direction: column; gap: 14px; }
.cs-b-q { display: flex; flex-direction: column; gap: 7px; }
.cs-b-qt { font-weight: 600; margin: 0; }
.cs-b-choices { display: flex; flex-direction: column; gap: 2px; }
.cs-b-choice { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 8px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; gap: 10px;\
 padding: 6px 8px; text-align: left; transition: background .12s ease, color .12s ease; }
.cs-b-choice:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-choice kbd { border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 3px; color: var(--ui-text-tertiary); font: 600 10px ${_}; padding: 0 4px; }
.cs-b-choice[aria-pressed='true'] { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-choice[aria-pressed='true'] kbd { border-color: var(--ui-text-secondary); color: var(--ui-text-primary); }
.cs-b-sugg { color: var(--ui-text-quaternary); flex: none; font-size: 11.5px; }
.cs-b-own { background: transparent; border: 0; color: var(--ui-text-primary); font: inherit; outline: none; padding: 6px 8px 2px 36px; }
.cs-b-own::placeholder { color: var(--ui-text-quaternary); }
.cs-b-own:focus-visible { border-radius: 6px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); }
.cs-b-cmd { background: var(--ui-bg-quaternary); border-radius: 6px; font: 11px/1.5 ${_}; margin: 0; overflow: auto; padding: 8px 10px; white-space: pre-wrap; }
.cs-b-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.cs-b-chip { align-items: center; background: var(--ui-bg-secondary); border-radius: 999px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); display: inline-fle\
x; font-size: 11.5px; gap: 5px; max-width: 100%; overflow: hidden; padding: 2px 9px; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-chip.pic { padding-left: 3px; }
.cs-b-chip.pic img { border-radius: 4px; display: block; flex: none; height: 20px; image-rendering: pixelated; object-fit: contain; width: 20px; }
.cs-b-tool .cs-b-chips { padding-left: 22px; }
.cs-b-stopped { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 10px; }

/* empty and loading */
.cs-b-empty { align-content: center; display: grid; flex: 1; gap: 12px; justify-items: start; padding: 24px; }
.cs-b-hello { padding: 30px 0 4px; }
.cs-b-skel { display: flex; flex-direction: column; gap: 10px; margin-top: 18px; }
.cs-b-skel i { animation: cs-b-skel 1.2s ease-in-out infinite; background: var(--ui-bg-quaternary); border-radius: 8px; display: block; height: 14px; }
.cs-b-skel i:nth-child(1) { align-self: flex-end; height: 34px; width: 46%; } .cs-b-skel i:nth-child(2) { width: 82%; } .cs-b-skel i:nth-child(3) { width: 64%; }
.cs-b-jump { align-items: center; appearance: none; background: var(--ui-bg-secondary); border: 0; border-radius: 999px; bottom: 12px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary), 0 6px 18p\
x color-mix(in srgb, black 30%, transparent); color: var(--ui-text-primary); cursor: pointer; display: inline-flex; font: inherit; font-size: 12px; gap: 6px; left: 50%; padding: 5px 12px; position: ab\
solute; transform: translateX(-50%); }
`;var Bb=`
.cs-b-hp-group { border: 1px solid var(--ui-stroke-tertiary); border-radius: 10px; display: flex; flex-direction: column; transition: opacity .2s; }
.cs-b-hp-group[data-settled] { opacity: .6; }
.cs-b-hp-group[data-settled]:hover, .cs-b-hp-group[data-settled]:focus-within { opacity: 1; }
.cs-b-hp-item { position: relative; }
/* The open card stays over what follows the group (a faded group is a layer of its own). */
.cs-b-hp-group:has(.cs-b-hp-card) { opacity: 1; position: relative; z-index: 2; }
.cs-b-hp-head, .cs-b-hp-row { align-items: center; appearance: none; background: none; border: 0; border-radius: 9px; color: inherit; cursor: pointer; display: flex; font: inherit; gap: 10px; padding:\
 8px 12px; text-align: start; width: 100%; }
.cs-b-hp-head:hover, .cs-b-hp-row:hover:not(:disabled) { background: color-mix(in srgb, var(--ui-text-primary) 4%, transparent); }
.cs-b-hp-row:disabled { cursor: default; }
.cs-b-hp-row:disabled .cs-b-hp-chev { visibility: hidden; }
.cs-b-hp-head + .cs-b-hp-item, .cs-b-hp-item + .cs-b-hp-item { border-top: 1px solid var(--ui-stroke-tertiary); }
.cs-b-hp-head[aria-expanded='true'] { border-radius: 9px 9px 0 0; }
.cs-b-hp-head + .cs-b-hp-item .cs-b-hp-row, .cs-b-hp-item + .cs-b-hp-item .cs-b-hp-row { border-radius: 0; }
.cs-b-hp-item:last-child .cs-b-hp-row { border-end-end-radius: 9px; border-end-start-radius: 9px; }
.cs-b-hp-row[aria-pressed='true'] { background: color-mix(in srgb, var(--ui-accent) 9%, transparent); }
.cs-b-hp-stack { display: flex; flex: none; }
.cs-b-hp-stack .cs-b-hp-av + .cs-b-hp-av { margin-left: -7px; }
.cs-b-hp-av { align-items: center; background: var(--ui-bg-quaternary); border-radius: 50%; box-shadow: 0 0 0 2px var(--ui-bg-editor); color: var(--ui-text-secondary); display: inline-flex; flex: none\
; height: 24px; justify-content: center; position: relative; width: 24px; }
.cs-b-hp-logo.cs-b-logo { height: 14px; width: 14px; }
.cs-b-hp-logo.cs-b-logo.plate { box-sizing: border-box; height: 16px; width: 16px; }
.cs-b-hp-dot { border-radius: 50%; bottom: -1px; box-shadow: 0 0 0 2px var(--ui-bg-editor); height: 7px; position: absolute; right: -1px; width: 7px; background: var(--ui-text-quaternary); }
.cs-b-hp-dot[data-status='working'] { animation: cs-b-hp-pulse 1.4s ease-in-out infinite; background: var(--ui-accent); }
.cs-b-hp-dot[data-status='done'] { background: var(--ui-green); }
.cs-b-hp-dot[data-status='failed'] { background: var(--ui-red); }
@keyframes cs-b-hp-pulse { 50% { opacity: .35; } }
.cs-b-hp-main { display: flex; flex: 1; flex-direction: column; min-width: 0; }
.cs-b-hp-title { color: var(--ui-text-primary); font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-hp-line, .cs-b-hp-sum { color: var(--ui-text-tertiary); font-size: 11.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-hp-sum b { color: var(--ui-accent); font-weight: 600; }
.cs-b-hp-word { color: var(--ui-text-tertiary); flex: none; font-size: 11px; }
.cs-b-hp-word[data-status='working'] { color: var(--ui-accent); }
.cs-b-hp-word[data-status='done'] { color: var(--ui-green); }
.cs-b-hp-word[data-status='failed'] { color: var(--ui-red); }
.cs-b-hp-time { color: var(--ui-text-quaternary); flex: none; font-size: 11px; font-variant-numeric: tabular-nums; min-width: 44px; text-align: right; }
.cs-b-hp-chev { color: var(--ui-text-quaternary); display: inline-flex; flex: none; }
.cs-b-hp-card { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 10px; box-shadow: 0 10px 30px color-mix(in srgb, var(--ui-bg-editor) 60%, transparent);\
 display: flex; flex-direction: column; font-size: 11.5px; gap: 6px; padding: 10px 12px; pointer-events: none; position: absolute; right: 24px; top: calc(100% - 6px); width: min(300px, 80%); z-index: \
3; }
.cs-b-hp-card dl { display: grid; gap: 3px 10px; grid-template-columns: auto 1fr; margin: 0; }
.cs-b-hp-card dt { color: var(--ui-text-quaternary); }
.cs-b-hp-card dd { color: var(--ui-text-secondary); margin: 0; }
.cs-b-hp-card pre { background: var(--ui-bg-quaternary); border-radius: 6px; color: var(--ui-text-secondary); font: 10.5px/1.5 var(--dt-font-mono, monospace); margin: 2px 0 0; overflow: hidden; paddin\
g: 6px 8px; white-space: pre-wrap; }
.cs-b-hp-wait { align-items: center; color: var(--ui-text-secondary); display: flex; font-size: 12px; gap: 8px; }
@media (prefers-reduced-motion: reduce) {
  .cs-b-hp-dot[data-status='working'] { animation: none; }
  .cs-b-hp-group { transition: none; }
}
`;var Cb=`
/* a turn's trace */
.cs-b-wk { container-type: inline-size; display: flex; flex-direction: column; }
.cs-b-wk-row { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 8px; }
.cs-b-wk-head { align-items: center; align-self: flex-start; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-text-tertiary); cursor: pointer; display: inline-\
flex; flex-wrap: wrap; font: inherit; font-size: 12px; gap: 7px; margin-left: -6px; max-width: 100%; padding: 4px 8px 4px 6px; transition: background .12s ease, color .12s ease; }
.cs-b-wk-head:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-secondary); }
.cs-b-wk-head b { color: var(--ui-text-secondary); font-weight: 600; }
.cs-b-ico { align-items: center; color: var(--ui-green); display: inline-flex; flex: none; height: 14px; justify-content: center; width: 14px; }
.cs-b-ico.interrupted { color: var(--ui-text-tertiary); } .cs-b-ico.error { color: var(--ui-red); }
.cs-b-wk-body { border-left: 2px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 3px; margin: 6px 0 2px 6px; padding-left: 10px; }
.cs-b-wk.live .cs-b-wk-body { border-left-color: color-mix(in srgb, var(--ui-accent) 55%, transparent); }
.cs-b-tr { align-items: start; display: grid; gap: 0 10px; grid-template-columns: 5ch minmax(0, 1fr); }
/* a narrow chat (a helper's panel beside it): a step's command or detail takes its own line */
@container (max-width: 520px) {
  .cs-b-tr .cs-b-tool-line:not(.cs-b-said) { flex-wrap: wrap; row-gap: 0; }
  .cs-b-tr .cs-b-tool-detail { flex-basis: 100%; order: 1; padding-left: 22px; }
}
.cs-b-tr-at { color: var(--ui-text-quaternary); font: 10.5px/20px ${_}; font-variant-numeric: tabular-nums; padding-top: 3px; text-align: right; white-space: nowrap; }
.cs-b-tool { animation: cs-b-in .16s ease-out; color: var(--ui-text-tertiary); display: flex; flex-direction: column; font-size: 12.5px; gap: 5px; padding: 3px 0; }
.cs-b-tool-line { align-items: center; display: flex; gap: 8px; min-height: 20px; min-width: 0; }
.cs-b-tool[data-state='running'] { color: var(--ui-text-primary); }
.cs-b-tool[data-state='running'] .cs-b-ico { color: var(--ui-accent); }
.cs-b-tool[data-state='failed'] .cs-b-ico { color: var(--ui-red); }
.cs-b-tool[data-state='stopped'] .cs-b-ico { color: var(--ui-text-quaternary); }
.cs-b-tool-name { flex: none; }
.cs-b-tr .cs-b-tool-name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-tool-id { color: var(--ui-text-quaternary); flex: none; font: 11px ${_}; }
.cs-b-said { align-items: flex-start; }
.cs-b-said .cs-b-ico { color: var(--ui-text-quaternary); height: 20px; }
.cs-b-said-text { line-height: 20px; min-width: 0; overflow-wrap: anywhere; -webkit-user-select: text; user-select: text; white-space: pre-wrap; }
/* a note is a reply at the trace's size: the host's Markdown reads its size and leading from these two */
.cs-b-note .cs-b-agent { --conversation-text-font-size: 12.5px; --dt-line-height: 20px; flex: 1; }
.cs-b-note .aui-md { color: var(--ui-text-secondary); }
.cs-b-note .aui-md > * > :first-child { margin-top: 0; }
.cs-b-tool-detail { color: var(--ui-text-quaternary); flex: 0 1 auto; font-size: 11.5px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-tr .cs-b-tool-detail { font: 11px ${_}; }
.cs-b-tool[data-state='failed'] .cs-b-tool-detail { color: var(--ui-red); font-family: inherit; white-space: normal; }
.cs-b-dur { color: var(--ui-text-quaternary); flex: none; font: 600 10.5px ${_}; font-variant-numeric: tabular-nums; }
.cs-b-bar { background: var(--ui-bg-quaternary); border-radius: 2px; height: 3px; margin-left: 22px; max-width: 220px; overflow: hidden; }
.cs-b-bar i { background: var(--ui-accent); display: block; height: 100%; transition: width .3s ease; }
.cs-b-shimmer { animation: cs-b-sheen 2.2s linear infinite; background: linear-gradient(90deg, var(--ui-text-secondary) 0%, var(--ui-text-primary) 40%, var(--ui-text-secondary) 60%) 0 0 / 200% 100%; -\
webkit-background-clip: text; background-clip: text; color: transparent; }
@keyframes cs-b-sheen { to { background-position: -200% 0; } }
.cs-b-wk-assets { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-accent); cursor: pointer; display: inline-flex; font: inherit; font-siz\
e: 12px; gap: 7px; padding: 3px 7px 3px 4px; transition: background .12s ease; }
.cs-b-wk-assets:hover { background: var(--ui-bg-quaternary); }
.cs-b-stack { align-items: center; display: inline-flex; }
.cs-b-stack-i { background: repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%, var(--ui-bg-secondary) 0 50%) 0 0 / 6px 6px; border-radius: 4px; box-shadow: 0 0 0 1.5px var(--ui-bg-editor); displa\
y: inline-flex; height: 20px; overflow: hidden; width: 20px; }
.cs-b-stack-i + .cs-b-stack-i { margin-left: -6px; }
.cs-b-stack-i img { height: 100%; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-b-rimgs { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 4px; }
.cs-b-rchip { align-items: center; appearance: none; background: var(--ui-bg-secondary); border: 0; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: inherit; cursor: \
zoom-in; display: inline-flex; font: inherit; gap: 9px; max-width: 280px; min-width: 0; padding: 5px 12px 5px 5px; text-align: left; transition: box-shadow .15s ease; }
.cs-b-rchip:hover { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-b-rchip .cs-col { gap: 0; line-height: 1.35; min-width: 0; }
.cs-b-rchip b { font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-rchip .cs-col > span { color: var(--ui-text-tertiary); font-size: 11px; }
.cs-b-rchip.loading { animation: cs-b-skel 1.2s ease-in-out infinite; background: var(--ui-bg-quaternary); height: 50px; width: 180px; }
.cs-b-rchip .cs-b-th { pointer-events: none; }
.cs-b-turn[data-flash] .cs-b-her { animation: cs-b-flash 1.6s ease-out; border-radius: 10px; }
@keyframes cs-b-flash { 0%, 40% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--ui-accent) 16%, transparent); background: color-mix(in srgb, var(--ui-accent) 6%, transparent); } }
.cs-b-badge { background: var(--ui-accent); border-radius: 999px; color: var(--ui-bg-editor); font-size: 10px; font-weight: 700; line-height: 16px; padding: 0 6px; }
`;var Rb=`
/* the asset viewer */
.cs-b-dim { align-items: center; animation: cs-b-fade .15s ease-out; background: color-mix(in srgb, var(--ui-bg-editor) 78%, transparent); backdrop-filter: blur(3px); display: flex; inset: 0; justify-\
content: center; padding: 20px; position: absolute; z-index: 20; }
@keyframes cs-b-fade { from { opacity: 0; } }
.cs-b-lb { animation: cs-b-in .18s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 14px; box-shadow: 0 0 0 1px var(--ui-strok\
e-secondary), 0 24px 60px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; max-height: 100%; max-width: 640px; outline: none; overflow: hidden; width: 100%; }
.cs-b-lb-top { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 10px; min-width: 0; padding: 10px 14px; }
.cs-b-ell { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-lb-body { display: flex; flex-wrap: wrap; gap: 16px; overflow: auto; padding: 16px; }
.cs-b-stage { align-items: center; background: repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 16px 16px; border-radius: 10px; display: flex; flex: none; heigh\
t: 240px; justify-content: center; width: 240px; }
.cs-b-stage canvas { image-rendering: pixelated; max-height: 228px; max-width: 228px; }
.cs-b-lb-side { display: flex; flex: 1; flex-direction: column; gap: 12px; min-width: 200px; }
.cs-b-frames { display: grid; gap: 6px; grid-template-columns: repeat(auto-fill, minmax(44px, 1fr)); }
.cs-b-frames button { align-items: center; appearance: none; aspect-ratio: 1; background: var(--ui-bg-quaternary); border: 0; border-radius: 6px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary)\
; cursor: pointer; display: flex; justify-content: center; padding: 2px; }
.cs-b-frames button[aria-pressed='true'] { box-shadow: inset 0 0 0 2px var(--ui-accent); }
.cs-b-frames canvas { image-rendering: pixelated; max-height: 100%; max-width: 100%; }
.cs-b-pal { display: flex; flex-wrap: wrap; gap: 4px; }
.cs-b-pal i { border-radius: 4px; box-shadow: inset 0 0 0 1px color-mix(in srgb, black 25%, transparent); height: 22px; width: 22px; }
.cs-b-lb-foot { align-items: center; border-top: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; gap: 8px; padding: 10px 14px; }
.cs-b-x { align-items: center; appearance: none; background: none; border: 0; border-radius: 4px; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; padding: 3px; }
.cs-b-x:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-v { animation: cs-b-in .18s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 14px; box-shadow: 0 0 0 1px var(--ui-stroke-s\
econdary), 0 24px 60px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; height: min(760px, 100%); max-width: 1180px; outline: none; overflow: hidden; width: 100%; }
.cs-v-top { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; gap: 8px 10px; min-width: 0; padding: 9px 12px 9px 14px; }
.cs-v-name { flex: none; max-width: 28ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-v-top .cs-b-ell { flex: 1 1 120px; min-width: 0; }
.cs-v-seg { background: var(--ui-bg-editor); border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-tertiary); display: inline-flex; gap: 2px; padding: 2px; }
.cs-v-seg button { appearance: none; background: none; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; font: inherit; font-size: 12px; padding: 3px 11px; white-space: \
nowrap; }
.cs-v-seg button:hover { color: var(--ui-text-primary); }
.cs-v-seg button.on { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); font-weight: 600; }
.cs-v-zoom { align-items: center; display: inline-flex; gap: 4px; }
.cs-v-chip { align-items: center; appearance: none; background: var(--ui-bg-secondary); border: 0; border-radius: 99px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-sec\
ondary); cursor: pointer; display: inline-flex; font: inherit; font-size: 11.5px; gap: 4px; line-height: 1.5; padding: 1px 9px; white-space: nowrap; }
.cs-v-chip:hover { color: var(--ui-text-primary); }
.cs-v-chip.on { background: var(--ui-accent); box-shadow: none; color: var(--ui-bg-editor); }
.cs-v-chip.quiet { cursor: default; }
.cs-v-body { display: grid; flex: 1; grid-template-columns: minmax(0, 1fr) 300px; min-height: 0; }
.cs-v-stage { background: var(--ui-bg-editor); min-height: 0; min-width: 0; overflow: hidden; position: relative; }
.cs-v-stage.checker { background: repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 16px 16px; }
.cs-v-scroll { inset: 0; overflow: auto; position: absolute; }
.cs-v-scroll.pannable { cursor: grab; }
.cs-v-scroll.pannable:active { cursor: grabbing; }
.cs-v-stage-in { align-items: center; box-sizing: border-box; display: flex; justify-content: center; min-height: 100%; min-width: 100%; padding: 44px 24px 64px; width: max-content; }
.cs-v-canvas { flex: none; position: relative; }
.cs-v-canvas canvas, .cs-v-px { display: block; image-rendering: pixelated; }
.cs-v-canvas.picking { cursor: crosshair; touch-action: none; }
.cs-v-grid { background-image: linear-gradient(color-mix(in srgb, white 22%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, white 22%, transparent) 1px, transparent 1px)\
; inset: 0; mix-blend-mode: difference; pointer-events: none; position: absolute; }
.cs-v-area { background: color-mix(in srgb, var(--ui-yellow) 10%, transparent); border: 2px dashed var(--ui-yellow); border-radius: 3px; box-sizing: border-box; pointer-events: none; position: absolut\
e; }
.cs-v-area em { background: var(--ui-yellow); border-radius: 99px; color: black; font-size: 11px; font-style: normal; left: -2px; padding: 1px 8px; position: absolute; top: -24px; white-space: nowrap;\
 }
.cs-v-float { align-items: center; display: flex; flex-wrap: wrap; gap: 5px; max-width: calc(100% - 24px); position: absolute; z-index: 1; }
.cs-v-float.tl { left: 12px; top: 10px; }
.cs-v-float.tr { right: 12px; top: 10px; }
.cs-v-float.br { bottom: 10px; right: 12px; }
.cs-v-float.bottom { bottom: 12px; justify-content: center; left: 50%; transform: translateX(-50%); }
.cs-v-tl-wide .cs-v-float.tl { max-width: 60%; }
.cs-v-frame { align-items: center; appearance: none; background: var(--ui-bg-secondary); border: 0; border-radius: 6px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); cursor: pointer; display\
: inline-flex; justify-content: center; min-height: 40px; min-width: 40px; padding: 2px; }
.cs-v-frame.on { box-shadow: inset 0 0 0 2px var(--ui-accent); }
.cs-v-working { align-items: center; background: var(--ui-bg-secondary); border-radius: 10px; bottom: 16px; box-shadow: 0 0 0 1px var(--ui-accent), 0 8px 24px color-mix(in srgb, black 35%, transparent\
); display: flex; gap: 10px; left: 50%; padding: 8px 14px; position: absolute; transform: translateX(-50%); white-space: nowrap; z-index: 2; }
.cs-v-side { border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; min-height: 0; }
.cs-v-tabs { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; }
.cs-v-tabs button { align-items: center; appearance: none; background: none; border: 0; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; flex: 1; font: inherit; font-size: 12.5px\
; gap: 6px; justify-content: center; padding: 9px 0; }
.cs-v-tabs button:hover { color: var(--ui-text-primary); }
.cs-v-tabs button.on { box-shadow: inset 0 -2px 0 var(--ui-accent); color: var(--ui-text-primary); font-weight: 600; }
.cs-v-pane { display: flex; flex: 1; flex-direction: column; gap: 14px; min-height: 0; overflow: auto; padding: 14px; }
.cs-v-sec { gap: 6px; }
.cs-v-text { color: var(--ui-text-primary); font-size: 12.5px; line-height: 1.5; overflow-wrap: anywhere; }
.cs-v-quote { color: var(--ui-text-primary); font-size: 12.5px; line-height: 1.5; }
.cs-v-note { background: color-mix(in srgb, var(--ui-yellow) 12%, transparent); border-radius: 8px; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 35%, transparent); color: var(--ui-t\
ext-primary); display: flex; flex-direction: column; font-size: 12px; gap: 8px; padding: 9px 10px; }
.cs-v-card { background: var(--ui-bg-quaternary); border-radius: 8px; display: flex; flex-direction: column; gap: 3px; padding: 9px 10px; }
.cs-v-pal { display: inline-flex; }
.cs-v-pal button, .cs-v-sw button { appearance: none; border: 0; box-shadow: inset 0 0 0 1px color-mix(in srgb, black 25%, transparent); cursor: copy; height: 22px; padding: 0; width: 22px; }
.cs-v-pal button:first-child { border-radius: 5px 0 0 5px; }
.cs-v-pal button:last-child { border-radius: 0 5px 5px 0; }
.cs-v-sw { display: flex; flex-wrap: wrap; gap: 4px; }
.cs-v-sw button { border-radius: 4px; height: 19px; width: 19px; }
.cs-v-sw button:hover, .cs-v-pal button:hover { outline: 2px solid var(--ui-accent); outline-offset: 1px; position: relative; }
.cs-v-check { align-items: flex-start; color: var(--ui-text-primary); display: flex; font-size: 12px; gap: 6px; line-height: 1.45; }
.cs-v-check > :first-child { color: var(--ui-green); flex: none; margin-top: 2px; }
.cs-v-check.bad > :first-child { color: var(--ui-yellow); }
.cs-v-step { align-items: center; color: var(--ui-text-primary); display: flex; font-size: 12px; gap: 7px; }
.cs-v-step > :first-child { color: var(--ui-green); flex: none; }
.cs-v-step.failed > :first-child { color: var(--ui-red); }
.cs-v-toggle { align-items: center; color: var(--ui-text-secondary); cursor: pointer; display: flex; font-size: 12px; gap: 7px; }
.cs-v-toggle input { accent-color: var(--ui-accent); margin: 0; }
.cs-v-input { background: var(--ui-bg-editor); border: 0; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); font: inherit; font-size: 13px; lin\
e-height: 1.5; min-height: 96px; outline: none; padding: 9px 10px; resize: vertical; }
.cs-v-input:focus { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-v-kbd { margin-left: 6px; opacity: .7; }
.cs-v-foot { align-items: center; border-top: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 10px; min-height: 62px; padding: 7px 14px; }
.cs-v-vers { align-items: center; display: flex; gap: 8px; min-width: 0; overflow-x: auto; padding: 3px; }
.cs-v-ver { align-items: center; appearance: none; background: repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 8px 8px; border: 0; border-radius: 5px; box-shad\
ow: inset 0 0 0 1px var(--ui-stroke-secondary); cursor: pointer; display: inline-flex; flex: none; height: 44px; justify-content: center; opacity: .6; overflow: hidden; padding: 0; position: relative;\
 transition: opacity .15s ease; width: 50px; }
.cs-v-ver:hover { opacity: .9; }
.cs-v-ver.on { box-shadow: 0 0 0 2px var(--ui-accent); opacity: 1; }
.cs-v-ver img { height: 100%; image-rendering: pixelated; object-fit: contain; width: 100%; }
.cs-v-ver b { background: color-mix(in srgb, black 70%, transparent); border-radius: 3px; bottom: 2px; color: white; font-size: 9.5px; left: 2px; line-height: 1.3; padding: 0 4px; position: absolute; \
}
.cs-v-ver .cs-v-now { background: var(--ui-green); border-radius: 50%; box-shadow: 0 0 0 2px var(--ui-bg-secondary); height: 7px; position: absolute; right: 3px; top: 3px; width: 7px; }
.cs-v-ver.pending { background: none; box-shadow: inset 0 0 0 1px var(--ui-accent); cursor: default; opacity: 1; }
.cs-v-ver-ph { background: var(--ui-bg-quaternary); display: block; height: 100%; width: 100%; }
.cs-v-ingame { align-items: center; display: flex; flex-wrap: wrap; gap: 36px; justify-content: center; }
.cs-v-ingame figure { align-items: center; display: flex; flex-direction: column; gap: 8px; margin: 0; }
.cs-v-ingame figcaption { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-v-gcard { background: var(--ui-bg-secondary); border-radius: 12px; box-shadow: 0 0 0 1px var(--ui-stroke-secondary); overflow: hidden; width: 230px; }
.cs-v-gcard img, .cs-v-gcard .cs-v-ver-ph { aspect-ratio: 160 / 144; display: block; height: auto; image-rendering: pixelated; width: 100%; }
.cs-v-device { background: linear-gradient(color-mix(in srgb, var(--ui-accent) 62%, black), color-mix(in srgb, var(--ui-accent) 40%, black)); border-radius: 20px 20px 52px 20px; box-shadow: inset 0 0 \
0 3px color-mix(in srgb, white 8%, transparent); display: flex; flex-direction: column; height: 350px; padding: 24px 26px; width: 240px; }
.cs-v-device-screen { aspect-ratio: 160 / 144; background: color-mix(in srgb, black 88%, white); border-radius: 9px; box-sizing: content-box; padding: 12px; }
.cs-v-device-screen img { display: block; height: 100%; image-rendering: pixelated; width: 100%; }
.cs-v-device-name { color: color-mix(in srgb, white 82%, var(--ui-accent)); font: 700 12px/1 system-ui, sans-serif; letter-spacing: .18em; margin-top: 12px; text-align: center; }
.cs-v-device-pad { align-items: center; display: flex; justify-content: space-between; margin-top: auto; padding: 0 4px 6px; }
.cs-v-device-pad .dpad { background: linear-gradient(var(--cs-v-dpad), var(--cs-v-dpad)) center / 20px 62px no-repeat, linear-gradient(var(--cs-v-dpad), var(--cs-v-dpad)) center / 62px 20px no-repeat;\
 --cs-v-dpad: color-mix(in srgb, black 86%, white); display: block; height: 62px; width: 62px; }
.cs-v-device-pad span { display: flex; gap: 9px; }
.cs-v-device-pad span i { background: var(--ui-red); border-radius: 50%; display: block; height: 27px; width: 27px; }
.cs-v-device-pad span i:last-child { margin-top: -24px; }
@container (max-width: 820px) {
  .cs-v-body { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(260px, 1fr) minmax(0, auto); }
  .cs-v-side { border-left: 0; border-top: 1px solid var(--ui-stroke-tertiary); max-height: 46%; }
  .cs-v-zoom, .cs-v-nav { display: none; }
}
@media (prefers-reduced-motion: reduce) { .cs-v { animation: none; } }
`;function Mb({game:e,prompt:t}){if(dt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;uo(n?e.session.storedId:"",t)}o(Mb,"coverRequested");var Pb={id:"build",label:"Build",
Page:gb,pad:"build",css:[mp,Kb,vb,Cb,up,Rb,Eb,Nb,xb,yb,Sb,wb,Ab,pp,gp,Bb,kb,fp],register:o(e=>{bb(e),Zh(e)},"register"),listens:{"games.coverRequested":Mb,"games.chatPromptRequested":Mb,"emulator.pres\
ented":o(e=>Wp(e),"emulator.presented"),"games.removed":o(e=>Lp(e?.deleted),"games.removed")}};function lv({game:e,open:t}){let n=xe({queryKey:[j,"captures",e?.id??null],queryFn:o(()=>yt(Du,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(ar,{children:Je(n.error,"list captures")}):r.length?r.map(i=>g("figure",{children:[i.kind==="screenshot"||/\.png$/i.test(i.path??
"")?a("img",{alt:"",src:i.url}):a("video",{controls:!0,src:i.url}),a("figcaption",{title:i.path,children:String(i.path??"").split("/").pop()})]},i.path??i.url)):a(ar,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(lv,"Captures");function Da({ctx:e,game:t,player:n,focused:r,hardwareOn:i,rebuilt:s,capturesOpen:l,
onAsk:c,onToggleCaptures:d,onFull:u,onReload:p,onLater:f,backendReady:m=!0}){let h=t?.id===lt;return[s?g("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),g("span",{children:[
a("b",{children:`Hermes rebuilt ${t.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),g(q,{onClick:p,size:"sm",
variant:"default",children:[a(G,{name:"refresh",size:14}),"Load the new build"]}),a(q,{onClick:f,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null,g("div",{className:"cs-rp-bar",children:[
a("span",{className:"cs-grow"}),a(st,{label:"Lit while the player has keyboard focus. Keys typed on this page also reach the game.",children:g("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[
a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),m&&t&&!h?a(ga,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:i}}):null,dt(t)?null:a(Eo,{disabled:!m||!n?.data?.url,icon:"c\
omment-discussion",run:c,title:"Puts this frame and a note into the game's chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(st,{label:"Screenshots and videos of this game",children:a("span",{
style:{display:"inline-flex"},children:g(q,{"aria-label":"Captures",disabled:!m||!t,onClick:d,size:"sm",variant:l?"secondary":"ghost",children:[a(G,{name:"device-camera",size:14}),a("span",{className:"\
cs-lbl",children:"Captures"})]})})}),a(st,{label:"Full screen",children:a("span",{style:{display:"inline-flex"},children:a(q,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:u,size:"sm",variant:"\
ghost",children:a(G,{name:"screen-full",size:14})})})})]},"bar"),a(lv,{game:t,open:m&&l},"caps")]}o(Da,"EmulatorBar");var Tb=`
.cs-bg[data-bg=platformer] canvas { bottom: 0; filter: saturate(.78); image-rendering: pixelated; image-rendering: crisp-edges; left: 0; opacity: .4; position: absolute; }
`;function Ua(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Ua,"rngOf");var Xe=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),mt=32;function Ob(e){let t=Math.ceil(e.W/mt)+1,n=Math.ceil((e.H+64)/mt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),i=o((s,l)=>{let c=Math.max(0,Math.
floor(l.x/mt)),d=Math.min(t-1,Math.floor((l.x+l.w)/mt)),u=Math.max(0,Math.floor((l.y+64)/mt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/mt));for(let f=u;f<=p;f++)for(let m=c;m<=d;m++)s[f*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let s of e.solids)i(e.sGrid,s);for(let s of e.oneways)s.mover||i(e.oGrid,s);e.stamp=0}o(Ob,"indexColliders");function Yr(e,t,n,r){let i=[],s=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/mt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/mt)),d=Math.max(0,Math.floor((n.y-8+64)/mt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/mt));for(let p=d;p<=u;p++)for(let f=l;f<=
c;f++)for(let m of t[p*e.gw+f])m._st!==s&&(m._st=s,i.push(m));if(r)for(let p of r)i.push(p);return i}o(Yr,"near");function ht(e,t,n,r=.25){let i=null,s=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Yr(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Yr(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)Xe(t,m)&&(t.vx>0&&u+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&u>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,f=t.y;t.y+=t.vy;for(let m of c)Xe(t,m)&&(t.vy>0&&p<=m.y+.01?(t.y=m.y-t.h,t.vy=0,i=m):t.vy<0&&f>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,s=m));if(!n&&t.vy>=0)for(let m of d){let h=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&p<=h+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=h&&(t.y=h-t.h,t.vy=0,i=m)}return{ground:i,bumped:s,wall:l}}o(ht,"physStep");function Ib(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let i of Yr(e,e.sGrid,r))if(t>=i.x&&t<i.x+i.w&&n>=i.y&&n<i.y+i.h)return!0;for(let i of Yr(e,e.oGrid,r))if(t>=i.x&&t<i.x+i.w&&n>=i.y&&n<i.y+4)return!0;return!1}o(Ib,"solidAt");var Hr=2,Db=1e3/60,cv=150,dv=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function uv(e,t){let n=t.getBoundingClientRect(),r=[];for(let i of e.querySelectorAll("[data-at-flat]")){if(i.
getAttribute?.("data-at-flat")==="arrival")continue;let s=i.getBoundingClientRect();s.width>=4&&r.push([Math.floor((s.left-n.left)/Hr),Math.ceil((s.right-n.left)/Hr)])}return r}o(uv,"flatSpans");function Ub({
host:e,canvasEl:t,makeWorld:n,env:r,seed:i}){let{raf:s,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:f,motion:m,isHidden:h,onVisibilityChange:b,onThemeChange:A}=r,x=null,K="",w="",
E="",v=null,S=null,N=null,R=0,C=null,B=null,T=o(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*Hr}px`);let O=o(()=>{v!==null&&l(v),v=null,N=null},"pause"),k=o(te=>{if(v=null,h()||
T()){O();return}R+=Math.min(100,te-(N??te)),N=te;let H=0;for(;R>=Db&&H<4;)x.step(),R-=Db,H++;H&&x.render(),v=s(k)},"frame"),y=o(()=>{if(S=null,h())return;let te=e.getBoundingClientRect();if(te.width<40||
te.height<40){O();return}let H=Math.ceil(te.width/Hr),re=Math.ceil(te.height/Hr),J=!!e.querySelector?.('[data-at-flat="arrival"]'),ie=uv(e,t),ce=JSON.stringify(ie),ye=gi(e,p),ee=dv(ye.rgb);if(ye.css!==
E&&e.style.setProperty("--cs-at-bg",ye.css),E=ye.css,!x||x.W!==H||x.H!==re||K!==ce){let Pe=x;if(x=n(i),x.build(H,re,{flat:ie}),K=ce,t.style.width=`${H*Hr}px`,t.style.height=`${re*Hr}px`,x.attach(t,ee),
T())for(let z=0;z<90;z++)x.step();Pe&&Object.assign(x,{score:Pe.score,coinsGot:Pe.coinsGot}),(J||Pe?.arriving)&&(x.arrive(),x.arriving=J),x.render()}else w!==ee&&(x.setPalette(ee),x.render());!!x.arriving!==
J&&(J&&x.arrive(),x.arriving=J,x.render()),w=ee,!T()&&v===null&&(v=s(k))},"sync"),I=o((te,H=!x)=>{h()||S!==null||C||(H?C=u(()=>{C=null,y()}):S=c(y,te))},"schedule"),D=o(()=>{C?.(),C=null,S!==null&&d(S),
S=null},"cancelSync"),W=o(()=>{(h()||T())&&O(),!C&&(D(),I(0))},"motionChanged"),L=o(()=>{if(h())O(),B?.(),B=null;else if(!B){let te=f("data-at-flat",()=>I(cv)),H=A(()=>I(0));B=o(()=>{te(),H()},"unwatc\
hPage")}D(),I(0,!0)},"visibilityChanged"),Q=b(L);return m?.addEventListener("change",W),L(),()=>{O(),D(),B?.(),Q(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty("--cs-at-ground"),m?.removeEventListener(
"change",W)}}o(Ub,"runAttract");function Gb(e){let t=[],n=o(s=>s>=1&&s<=8,"isTop");for(let s=0;s<e.rows;s++){let l=0;for(;l<e.cols;){let c=e.at(l,s);if(n(c)&&!n(e.at(l,s-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,s))&&!n(e.at(d+1,s-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+s*24}),l=d+1}else l++}}let r=[];for(let s of t){let l=Math.max(0,s.x0),c=Math.min(e.W,s.x1);c-l>=12&&r.push({...s,x0:l,x1:c})}let i=[];for(let s of r)for(let l of pv(
e,s))l.id=i.length,i.push(l);e.surfaces=i}o(Gb,"buildSurfaces");function pv(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of Yr(e,e.sGrid,d))if(Xe(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),i=Math.min(t.x1-4,e.W-10/2-1),s=[],l=null;for(let c=Math.ceil(r);c<=i+1;c++){let d=c<=i&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&s.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!s.length&&i<r&&n((t.x0+t.x1)/2)&&s.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),s}o(pv,"standRuns");function fv(e,t){let n=o((s,l)=>{let c={x:s-10/2,
y:l-28,w:10,h:28-.5};for(let d of Yr(e,e.sGrid,c))if(Xe(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),i=Math.min(t.x1-4,e.W-10/2-1);for(i<r&&(r=i=(t.x0+t.x1)/2);r<=i&&!n(r,t.y);)r++;for(;i>=
r&&!n(i,t.y);)i--;return t.l=r,t.r=i,i>=r}o(fv,"trimSpan");function Qr(e,t,n){let r=null;for(let i of e.surfaces)Math.abs(i.y-n)<.6&&t>=i.x0-10/2&&t<=i.x1+10/2&&(!r||t>=i.x0&&t<=i.x1)&&(r=i);return r}
o(Qr,"surfaceAt");function Dn(e,t,n,r,i){let s={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,s.y+28),!u&&p>0&&s.vy>=-.5&&(s.vy=-5.2,u=!0);let f=s.x+10/2,m=Math.abs(i-f)>1.2?Math.sign(i-f):0;s.vx=m*1.4;let h=ht(e,s,c>0||!1,.25);if(c>0&&c--,s.y>e.H+10)return null;if(h.ground){if(h.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(p===0)continue;return{s:Qr(e,s.x+10/2,s.y+28),frames:p,rise:n-d}}l=!0}return null}o(Dn,"simulate");function Wb(e,t,n,r){let i={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},s=[];for(let l=0;l<200;l++){let c=i.x+10/2;i.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=ht(e,i,!1,.25);if(i.y>e.groundY+10)return null;if(s.push({x:i.x+10/2,y:i.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:s}return null}o(Wb,"trail");function Ed(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let i=0;i<200;i++){let s=r.x+10/2;r.vx=Math.abs(n-s)>1.2?Math.sign(n-s)*1.4:
0;let l=ht(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Qr(e,r.x+10/2,r.y+28)}return null}o(Ed,"landsFrom");var qb=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function zb(e,t){let n=new Map,r=o((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let f=c.frames+24+(p==="walk"?0:p==="djump"?16:6),m=n.get(c.s.id);(!m||f<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:f})},
"keep"),i=new Set([Math.round(t.l),Math.round(t.r)]),s=Math.max(16,(t.r-t.l)/9);for(let c=t.l+s;c<t.r-6;c+=s)i.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of i){for(let d of qb)r(Dn(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of qb)r(Dn(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Dn(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Dn(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}o(zb,"edgesFor");function Ga(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(i=>!i.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Ga,"withoutMovers");function Fb(e){Ga(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,zb(e,t))})}o(Fb,"buildEdges");function jb(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of Xr(e,d.id).dist.keys())c.add(
u);return c},"reach"),i=o(c=>Math.round((c-e.oy)/24),"rowOf"),s=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(S=>!d.has(S.id)&&!s.has(S.id)).sort((S,N)=>N.y-S.y);if(!u.length)break;let p=u[0],
f=i(p.y),m=Math.floor(p.x0/24),h=Math.ceil(p.x1/24)-1,b=null,A=o((S,N)=>{if(S>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let R=N;R<N+3;R++)if(!t(R,S)||e.at(R,S)!==0||e.at(R,S-1)!==0||e.at(R,S-2)!==0||e.
at(R,S+1)!==0||R>0&&e.at(R-1,S)!==0&&R===N||e.at(R+1,S)!==0&&R===N+2)return!1;return!0},"tryAt");for(let S of[3,2]){for(let N of[m-1,h-1,m-3,h+1,Math.floor((m+h)/2)-1,m-4,h+2])if(A(f+S,N)){b={r:f+S,c:N};
break}if(b)break}if(!b){s.add(p.id);continue}let{r:x,c:K}=b;for(let S=K;S<K+3;S++)e.grid[x*e.cols+S]=5;let w={x:K*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let E=e.gw;for(let S=Math.
max(0,Math.floor((w.y+64)/mt));S<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/mt));S++)for(let N=Math.max(0,Math.floor(w.x/mt));N<=Math.min(E-1,Math.floor((w.x+w.w)/mt));N++)e.oGrid[S*E+N].push(w);let v={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!fv(e,v)){s.add(p.id);continue}e.surfaces.push(v),Ga(e,()=>{for(let S of e.surfaces)(S===v||Math.abs(S.y-v.y)<160&&S.x1>v.x0-160&&S.x0<v.x1+160)&&e.edges.
set(S.id,zb(e,S))}),l++}return l}o(jb,"connect");function Xr(e,t){let n=new Map([[t,0]]),r=new Map,i=new Set;for(;;){let s=null,l=1/0;for(let[c,d]of n)!i.has(c)&&d<l&&(l=d,s=c);if(s===null)break;i.add(
s);for(let c of e.edges.get(s)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:s,e:c}))}}return{dist:n,prev:r}}o(Xr,"shortest");function Lb(e,t,n){let r=n,i=null,s=0;for(;r!==
t&&s++<200;){let l=e.prev.get(r);if(!l)return null;i=l.e,r=l.from}return i}o(Lb,"firstEdge");function Yb(e,t){let n=e.W,r=e.H,i=e.cols;e.coinSpots=[],e.arcs=[];let s=o(b=>{for(let A of e.solids)if(Xe({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},A))return!0;for(let A of e.oneways)if(!A.mover&&Xe({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},A))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(A=>Math.hypot(A.x-b.x,A.y-b.y)<l),"crowded"),d=o((b,A)=>{let x=[];for(let K of b){
let w={x:K.x,y:K.y,w:12,h:16};if(s(w)||c(w))return null;x.push(K)}for(let K of x)A&&(K.arc=A),e.coinSpots.push(K);return x},"add"),u=e.surfaces.map(b=>b.id).sort(()=>t()-.5),p=Math.max(3,Math.round(i/
5));Ga(e,()=>{for(let b of u){if(e.arcs.length>=p)break;let A=e.surfaces[b],x=(e.edges.get(b)||[]).filter(K=>K.mode==="jump"&&Math.abs(K.lx-K.tx)>=40&&e.surfaces[K.to].y<=A.y+4).sort(()=>t()-.5);for(let K of x){
let w=Wb(e,K.tx,A.y,K.lx);if(!w)continue;let E=[],v=null;for(let B of w)(!v||Math.hypot(B.x-v.x,B.y-v.y)>=30)&&(E.push({x:Math.round(B.x)-6,y:Math.round(B.y)-8}),v=B);let S=E.slice(1,-1).filter(B=>!s(
{x:B.x,y:B.y,w:12,h:16}));if(S.length<3)continue;let N=Math.floor((S.length-Math.min(4,S.length))/2),R={from:b,to:K.to,tx:K.tx,lx:K.lx,coins:[]},C=d(S.slice(N,N+Math.min(4,S.length)),R);if(C){R.coins=
C,e.arcs.push(R);break}}}});let f=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&m[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of m)b.sort(()=>t()-
.5);let h=[];for(let b=0;m.some(A=>A.length);b++){let A=m[b%4];A.length&&h.push(A.shift())}for(let b of h){if(e.coinSpots.length>=f)break;if(e.arcs.some(K=>K.from===b.id||K.to===b.id)&&t()<(l<50?.2:.6))
continue;let A=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/A;for(let K=0;K<A&&e.coinSpots.length<f;K++){let w=b.l+K*x,E=w+x,v=E-w>=90&&t()<.6?3:2,S=30,N=t()<.25?52:0,R=(v-1)*S,C=w+R/2+t()*Math.max(
0,E-w-R);d(Array.from({length:v},(B,T)=>({x:Math.round(C+(T-(v-1)/2)*S)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let A={x:b.x,y:b.y,w:12,h:16},x=null;for(let E of e.surfaces)
b.x+6>=E.l-1&&b.x+6<=E.r+1&&E.y>=b.y+16&&(!x||E.y<x.y)&&(x=E);if(!x)return!1;let K={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(Xe(K,A))return!0;let w={...K,vy:-6.6};for(let E=0;E<90;E++){if(ht(e,w,
!1),Xe(w,A))return!0;if(w.vy===0&&E>2)break}return!1})}o(Yb,"placeCoins");function Hb(e,t,n,{flat:r=[]}={}){let i=Ua(n),s=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(s*l),u=o((k,y)=>k<0||k>=s||y<0||y>=l?0:d[y*s+k],"at"),p=o((k,y,I)=>{k>=0&&k<s&&
y>=0&&y<l&&(d[y*s+k]=I)},"set"),f=o(k=>c+k*24,"cellY"),m=o((k,y)=>y>=1,"free"),h=l-2;for(let k=0;k<s;k++)p(k,h,1),p(k,h+1,2);let b=new Uint8Array(s),A=o((k,y)=>{for(let I=Math.max(0,k);I<=Math.min(s-1,
y);I++)b[I]=1},"claim"),x=o((k,y)=>{for(let I=k;I<=y;I++)if(I<2||I>s-3||b[I])return!1;return!0},"open"),K=[],w=o((k,y,I)=>{for(let D=1;D<=I;D++)p(k,h-D,6),p(k+1,h-D,6);K.push({c:k,dir:y,h:I,x:k*24,y:f(
h-I),timer:60+Math.floor(i()*300)}),A(k-1,k+2)},"pipe");for(let[k,y]of r)A(Math.floor(k/24)-1,Math.ceil(y/24));if(s>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),A(0,4)),!b[s-3]&&!b[s-2]&&(w(s-3,-1,2),A(s-5,s-1));
let k=Math.floor(s/26);for(let y=0;y<k*3&&K.length<2+k;y++){let I=4+Math.floor(i()*(s-8));x(I-1,I+2)&&w(I,i()<.5?-1:1,2)}}let E=[];if(s>=14){let k=Math.max(1,Math.round(s/18));for(let y=0;y<k*6&&E.length<
k;y++){let D=3+Math.floor(i()*(s-6-2));if(x(D-2,D+2+1)){for(let W=D;W<D+2;W++)p(W,h,0),p(W,h+1,0);E.push({c0:D,c1:D+2-1}),A(D-2,D+2+1)}}}if(l>=9){let k=Math.floor(s/22);for(let y=0,I=0;y<k*6&&I<k;y++){
let D=2+Math.floor(i()*2),W=3+Math.floor(i()*(s-6-2*D));if(x(W-1,W+2*D)){for(let L=0;L<D;L++)for(let Q=0;Q<=L;Q++)p(W+L,h-1-Q,8),p(W+2*D-1-L,h-1-Q,8);A(W-1,W+2*D),I++}}}if(l>=18){let k=Math.floor(s/30);
for(let y=0,I=0;y<k*8&&I<k;y++){let D=4+Math.floor(i()*Math.min(6,l/4)),W=4+Math.floor(i()*(s-9)),L=x(W-1,W+2);for(let Q=1;Q<=D+2&&L;Q++)for(let te=W-1;te<=W+2;te++)(!m(te,h-Q)||u(te,h-Q)!==0)&&(L=!1);
if(L){for(let Q=1;Q<=D;Q++)p(W,h-Q,8),p(W+1,h-Q,8);p(W-1,h-D,5),p(W+2,h-D,5),A(W-1,W+2),I++}}}let v=[],S=o((k,y,I=3)=>{for(let D=0;D<=I;D++)if(u(k,y+D)!==0&&D>0)return!1;return u(k,y)===0},"clear");{let k=[];
for(let y=h-3;y>=1;y-=3)k.push(y);k[k.length-1]>1&&k.push(1),k.forEach((y,I)=>{let D=I===k.length-1,W=(I%2?0:3)+Math.floor(i()*2),L="";for(;W<s;){let Q=D?3+Math.floor(i()*3):3+Math.floor(i()*2),te=[];
for(let ee=W;ee<Math.min(s,W+Q);ee++)te.push(ee);let H=o(ee=>u(ee,y-1)===0&&(y<2||u(ee,y-2)===0),"head"),re=te.filter(ee=>m(ee,y)&&u(ee,y)===0&&H(ee)&&S(ee,y,2)),J=te.filter(ee=>m(ee,y)&&u(ee,y)===0&&
H(ee)&&S(ee,y,2)),ie=i();(D||I===0)&&(ie=0);let ce=ie<.52?"ledge":ie<.84?"brick":"qline";ce===L&&ce!=="ledge"&&(ce="ledge"),ce==="island"&&(y>h-4||J.length<3||J.some(ee=>!m(ee,y+1)||u(ee,y+1)!==0))&&(ce=
"ledge"),(ce==="brick"||ce==="qline")&&J.length<3&&(ce="ledge");let ye=!1;if(ce==="ledge")for(let ee of re)p(ee,y,5),ye=!0;else if(ce==="brick"){for(let Pe of J)p(Pe,y,3);let ee=J[1+Math.floor(i()*(J.
length-2))];p(ee,y,4),ye=!0}else if(ce==="island"){for(let ee of J)p(ee,y,1),p(ee,y+1,2);ye=!0}else{for(let ee=0;ee<J.length;ee+=2)p(J[ee],y,4);ye=!0}ye&&(L=ce),W+=Q+(ye?2+Math.floor(i()*2):1)}})}let N=[];
if(e>=300&&l>=8)for(let k of[1,-1]){let y=Math.max(4,Math.floor(s/4)),I=[];for(let L=3;L<h-3;L++)for(let Q=0;Q<y;Q++){let te=k>0?s-1-Q:Q;(u(te,L)===5||u(te,L)===3)&&u(te,L-1)===0&&u(te-k,L-1)===0&&m(te,
L-1)&&I.push([te,L])}if(!I.length)continue;let[D,W]=I[Math.floor(i()*I.length)];p(D,W-1,7),N.push({c:D,r:W-1,x:D*24,y:f(W-1),timer:100+Math.floor(i()*200),dir:-k})}let R=null;if(s>=18){for(let k=s-5;k>
s-11;k--)if(u(k,h)===1&&u(k,h-1)===0&&u(k+1,h-1)===0){R={x:k*24+11,y:f(h),h:Math.min(5,h-2)*24};break}}for(let k of E){let y=h-3,I=k.c0*24-40,D=(k.c1+1)*24-8+48;for(let W=Math.floor(I/24)-1;W<=Math.ceil(
D/24);W++)for(let L of[y,y-1])u(W,L)===5&&p(W,L,0);for(let W=Math.floor(I/24)-2;W<=Math.ceil(D/24)+1;W++)for(let L of[y-2,y-3])(u(W,L)===3||u(W,L)===4)&&p(W,L,5)}let C=[],B=[];for(let k=0;k<l;k++){let y=0;
for(;y<s;){let I=u(y,k);if(I===1||I===2||I===3||I===6||I===7||I===8){let D=y;for(;D+1<s&&[1,2,3,6,7,8].includes(u(D+1,k));)D++;C.push({x:y*24,y:f(k),w:(D-y+1)*24,h:24,kind:"tile"}),y=D+1}else if(I===4){
let D={c:y,r:k,x:y*24,y:f(k),active:!0,bump:0,reset:0};v.push(D),C.push({x:D.x,y:D.y,w:24,h:24,kind:"block",ref:D}),y++}else if(I===5){let D=y;for(;D+1<s&&u(D+1,k)===5;)D++;B.push({x:y*24,y:f(k),w:(D-
y+1)*24,h:8,kind:"ledge"}),y=D+1}else y++}}let T=[];for(let k of E){let y=f(h-3);if(y<48)continue;let I=k.c0*24-40,D=(k.c1+1)*24-8,W={x:I,y,w:48,h:8,x0:I,x1:D,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};T.
push(W),B.push(W)}let O={W:e,H:t,cols:s,rows:l,oy:c,gTop:h,grid:d,at:u,solids:C,oneways:B,surfaces:[],edges:new Map,blocks:v,pipes:K,pits:E,movers:T,cannons:N,flag:R,rng:i,groundY:f(h)};Ob(O),Gb(O),Fb(
O),O.steps=jb(O,m),Yb(O,i),O.decos=[];for(let k=0;k<s;k++){if(u(k,h)!==1||u(k,h-1)!==0)continue;let y=i();y<.22?O.decos.push({type:"bush",x:k*24,y:O.groundY}):y<.36?O.decos.push({type:"flower",x:k*24+
4,y:O.groundY,ph:Math.floor(i()*60)}):y<.42&&O.decos.push({type:"tree",x:k*24,y:O.groundY})}return O}o(Hb,"buildLevel");var Vb={pickGoal(e){let t=this.L,n=this.girl,r=Xr(t,e.id),i=[],s=o((f,m,h)=>{let b=null;for(let A of t.surfaces)f>=A.x0-2&&f<=A.x1+2&&A.y>=m&&A.y-m<=h&&(!b||A.y<b.y)&&(b=A);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let f of this.coins){if(!f.on||f.arc||f.loose&&!f.rest||f.skipUntil>this.frame)continue;let m=s(f.x+6,f.y+16,70);if(!m)continue;let h=r.dist.get(m.id);h!==void 0&&i.push({kind:"\
coin",ref:f,s:m,x:f.x+6,jump:f.y+16<m.y-28+2,w:(f.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:h,far:c>.5})}for(let f of t.arcs){let m=f.live.filter(b=>b.on).length;if(!m||f.skipUntil>this.frame)continue;let h=r.
dist.get(f.from);h!==void 0&&i.push({kind:"arc",ref:f,s:t.surfaces[f.from],x:f.tx,jump:!1,w:(.5+.35*m)*(1+2*c),cost:h,far:c>.5})}for(let f of t.blocks){if(!f.active||f.skipUntil>this.frame)continue;let m=s(
f.x+24/2,f.y+24,70);if(!m)continue;let h=r.dist.get(m.id);h!==void 0&&i.push({kind:"block",ref:f,s:m,x:f.x+24/2,jump:!0,w:1.3,cost:h})}for(let f of this.items){let m=s(f.x+11,f.y+f.h-1,40);if(!m)continue;
let h=r.dist.get(m.id);h!==void 0&&i.push({kind:"item",ref:f,s:m,x:f.x+11,jump:!1,w:4,cost:h})}let d=t.surfaces.filter(f=>f!==e&&r.dist.has(f.id));for(let f of d){let m=this.frame-(n.seen.get(f.id)??-1e9),
h=Math.min(1,m/2400);if(h<.25)continue;let b=Math.abs(f.y-t.groundY)<1,A=(t.groundY-f.y)/t.groundY;i.push({kind:"wander",s:f,x:f.l+this.rng()*(f.r-f.l),jump:!1,w:h*(b?1.5:1+.35*A),cost:r.dist.get(f.id),
far:!0})}let u=null,p=-1;for(let f of i){if((f.kind==="block"||f.kind==="coin")&&Math.abs(Math.max(f.s.l,Math.min(f.s.r,f.x))-f.x)>(f.kind==="block"?6:8))continue;let m=f.w*(.6+this.rng()*.8)/(1+f.cost/
(f.far?520:140));m>p&&(p=m,u=f)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,i="jump"){let s=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=i!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let f=l.x+10/2;l.vx=Math.abs(n-f)>1.2?Math.sign(n-f)*1.4:0;let m=l.y+28,h=ht(s,l,!1);if(r.path){let b=r.
path(p+1);u.x=b.x-2,u.y=b.y}else u.x+=r.vx;if(!d&&Xe(l,u)){if(!(r.stompable&&l.vy>0&&m<=u.y+3))return!1;d=!0}if(h.ground&&p>0){let b=r.path?r.path(p+10):null,A=b?{x:b.x-2,y:b.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!Xe(l,A))&&!!Qr(s,l.x+10/2,l.y+28)}if(l.y>s.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,i=n.y+28;for(let s of this.enemies)if(s.state==="walk"&&
Math.abs(s.x+s.w/2-r)<110&&Math.abs(s.y+s.h-i)<64&&!this.safeJump(r,i,e,{x:s.x,y:s.y,w:s.w,h:s.h,vx:s.vx,path:this.enemyPath(s),stompable:s.kind!=="spiny"},t))return!1;for(let s of this.bullets)if(Math.
abs(s.x+8-r)<120&&Math.abs(s.y-i)<140&&!this.safeJump(r,i,e,{x:s.x,y:s.y,w:s.w,h:s.h,vx:s.vx,stompable:!0},t))return!1;for(let s of this.bats){if(s.dead)continue;let l=o(d=>({x:s.x+1+s.vx*d,y:s.baseY+
Math.sin((s.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>i-170&&c.y<i+20&&!this.safeJump(r,i,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let i=t-(r.x+8);if(Math.sign(i)===Math.sign(r.vx)&&Math.abs(i)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Ed(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Ed(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let i=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let s=Math.sign(t-i)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!s&&Math.sign(i-t)===Math.sign(e.vx)&&e.vx!==0;if(s&&Math.abs(i-t)<64||l&&Math.abs(i-t)<32){let c=Math.sign(i-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?i+r.vx*22:i+c,alt:[i+c,i+r.vx*22,i+c*1.6,t],stomp:d,from:i,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let i=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(i-t)<64&&Math.sign(t-i)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:i,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let i=r.x+11,s=r.baseY+Math.sin(r.t*.045)*20;if(s+12>e.y-4&&s<n&&Math.abs(i-t)<64&&Math.
sign(t-i)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:i,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Qr(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let i=e.ground&&!e.ground.mover?Qr(this.L,t,n):null;if(!i){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Dn(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let s=Xr(this.L,i.id),l=this.L.surfaces.filter(c=>s.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:s.dist.get(c.id)},e.goalT=900,e.paths=s,e.pathsFrom=i.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,i=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,i)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,i))}else if(e.ground){
let c=e.ground.mover?null:Qr(t,r,i),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let f of p)if(d.box?this.safeJump(r,i,f,d.box):(()=>{let m=Dn(
t,r,i,"jump",f);return m&&m.s&&m.rise>=d.need})()){u=f;break}if(u===null&&!e.retreat){let f=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(f-r)>8&&(e.retreat=50,e.retreatTo=f)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let f=p.
x-r;Math.abs(f)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(f)}else{e.pathsFrom!==c.id&&(e.paths=Xr(t,c.id),e.pathsFrom=c.id);let f=Lb(
e.paths,c.id,p.s.id);f?Math.abs(f.tx-r)<=1.4?(e.x=f.tx-10/2,e.wait>0?e.wait--:f.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(f.lx,f.mode))?e.wait=6:(this.startExec(f.mode,f.lx),n=Math.abs(f.lx-r)>1.2?
Math.sign(f.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(f.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,f=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[f*56,f*28,0,-f*28,-f*56,f*84,-f*84]:[f*56,f*34],h=!1;for(let b of m){let A=Dn(t,r,i,"jump",r+b);if(A&&A.s){this.startExec("jump",r+b),e.ride=0,h=!0;break}}if(!h&&e.ride>120)for(let b of[
f*40,-f*40,f*70,-f*70]){let A=Dn(t,r,i,"walk",r+b);if(A&&A.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let s=ht(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=s.ground,e.dist=(e.dist||0)+Math.abs(e.vx),s.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),s.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,s.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),s.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),s.bumped&&s.bumped.kind==="block"&&this.bumpBlock(s.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&Xe(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)Xe(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var Qb={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,i={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},s=!1;for(let l=0;l<80;l++){let c=ht(t,i,!1);if(c.
wall)break;if(c.ground){s=Math.abs(i.y-e.y)<30;break}}s||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=ht(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let i=0;i<t;i++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=i=>r[Math.min(r.length-1,Math.max(0,i-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let s of e.pipes)if(!(--s.timer>0)&&(s.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-s.x-14)<40&&Math.abs(l.y-s.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:s.x+24-d[0]/2,y:s.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*s.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:s.y,hopT:40+Math.floor(n()*60),dir:s.dir})}let i=e.surfaces.filter(s=>s.x1-s.x0>=72&&
s.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&i.length&&!this.enemies.some(s=>s.dropped)){let s=i[Math.floor(n()*i.length)],l={x:s.x0,w:s.x1-s.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let s of this.enemies){if(s.t++,s.state==="emerge"){s.y-=.35,s.y+s.h<=s.pipeY&&(s.y=s.
pipeY-s.h,s.state="walk",s.noTurn=90);continue}if(s.noTurn>0&&s.noTurn--,s.state==="squish"){s.t>30&&(s.dead=!0);continue}if(s.state==="flip"){s.vy+=.25,s.y+=s.vy,s.x+=s.vx,s.y>this.H+20&&(s.dead=!0);
continue}if(s.state==="leave"){s.x+=s.vx,++s.leaveT>50&&(s.dead=!0);continue}if(s.kind==="blob"&&(this.blobStep(s),s.dead))continue;let l=s.kind==="blob"?s.res:ht(e,s,!1);if(l.wall&&s.t>500&&e.pipes.some(
c=>s.y+s.h>c.y&&s.y<c.y+c.h*24&&(s.vx>0?Math.abs(s.x+s.w-c.x)<3:Math.abs(s.x-c.x-48)<3))){s.state="leave",s.leaveT=0;continue}if(l.wall&&s.kind!=="blob"&&(s.vx=-s.vx),e.tunnel&&l.ground&&Math.abs(s.y+
s.h-e.groundY)<1){let c=s.vx>0?s.x+s.w:s.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(s.x+s.w>e.tunnel.x0&&s.x<e.tunnel.x1&&s.inTunnel)&&(s.vx=-s.vx,s.x+=s.vx*2,s.kind==="blob"&&(s.dir=-(s.dir||1))),s.inTunnel=s.
x+s.w>e.tunnel.x0&&s.x<e.tunnel.x1}if(l.ground&&s.edgeTurn&&!(s.noTurn>0)&&s.kind!=="blob"){let c=s.vx>0?s.x+s.w+1:s.x-1;Ib(e,c,s.y+s.h+1)||(s.vx=-s.vx)}s.y>e.groundY+16&&(s.dead=!0,this.parts.push({type:"\
splash",x:s.x+10,y:e.groundY+14,t:0,life:22})),Xe(t,s)&&(s.kind!=="spiny"&&t.vy>0&&t.y+28-s.y<11?(this.kill(s,!1),t.vy=-4.2,this.sparkle(s.x+7,s.y),this.replanAir()):t.power>0?this.kill(s,!0):t.inv===
0&&this.hit(!1,s.kind))}for(let s=0;s<this.enemies.length;s++)for(let l=s+1;l<this.enemies.length;l++){let c=this.enemies[s],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!Xe(c,d)||Math.abs(
c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies=this.enemies.filter(s=>!s.dead);for(let s of this.bats){if(s.dead){--s.dead===0&&(s.x=s.vx>0?-16:
this.W+2,s.t=0);continue}s.t++,s.x+=s.vx,s.x>this.W+20&&(s.x=-20),s.x<-20&&(s.x=this.W+20);let l={x:s.x+1,y:s.baseY+Math.sin(s.t*.045)*20,w:20,h:12};Xe(t,l)&&(t.vy>0&&t.y+28-l.y<10?(s.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(s.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let s of e.cannons)--s.timer>0||(s.timer=200+
Math.floor(n()*220),this.bullets.push({x:s.dir<0?s.x-17:s.x+27,y:s.y+5,vx:1*s.dir,w:16,h:11}),this.parts.push({type:"dust",x:s.dir<0?s.x-4:s.x+28,y:s.y+10,vx:.3*s.dir,vy:-.2,t:0,life:14}));for(let s of this.
bullets)s.x+=s.vx,Xe(t,s)&&(t.vy>0&&t.y+28-s.y<9?(s.dead=!0,t.vy=-4.2,this.addScore(200,s.x,s.y),this.replanAir()):t.power>0?s.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(s.x<-20||s.x>this.W+20)&&(s.dead=
!0);this.bullets=this.bullets.filter(s=>!s.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Xb={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Wa={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Xb,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Xb,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var mv=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Sd=mv.map(e=>[...e].reverse().join("")),hv=22,za=12,Fa=15,Nd=o(([e,t])=>[hv-1-e,t],"ngM"),Bd={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Nd),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Nd),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Nd)},Zb=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],gv={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function $b(){return Array.from({length:40},()=>Array(30).fill("."))}o($b,"ngGrid");function Un(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(Un,"ngPut");function qs(e,t,n,r){t.forEach((i,s)=>{for(let l=0;l<i.length;l++)i[l]!=="."&&Un(e,n+l,r+s,i[l])})}o(qs,"ngStamp");function Cd(e,t,n,r,i,s){t=Math.round(t),n=Math.round(n),r=Math.round(r),
i=Math.round(i);let l=Math.abs(r-t),c=-Math.abs(i-n),d=t<r?1:-1,u=n<i?1:-1,p=l+c;for(;Un(e,t,n,s),!(t===r&&n===i);){let f=2*p;f>=c&&(p+=c,t+=d),f<=l&&(p+=l,n+=u)}}o(Cd,"ngLine");function Gs(e,t,n,r,i,s){
Cd(e,t,n,r,i,s),Cd(e,t+1,n,r+1,i,s)}o(Gs,"ngThick");var ja=o(e=>e*Math.PI/180,"ngRad");function Jb(e,t,n,r,i,s){let l=e+Math.sin(ja(n))*i,c=t+Math.cos(ja(n))*i,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(ja(
d))*s,ey:c+Math.cos(ja(d))*s}}o(Jb,"ngLimb");function ex(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([i,s])=>e[n+s]&&e[n+s][r+i]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(ex,"ngOutline");function La(e,t,n=()=>!0){let r=$b();t(r),ex(r);for(let i=0;i<40;i++)for(let s=0;s<30;s++)r[i][s]!=="."&&n(s,i,r[i][s])&&(e[i][s]=r[i][s])}o(La,"n\
gLayer");var Zr={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function _b(e){let t=$b(),n=14,r=3,i=4,s=38-r-i+(e.bob||0),l=["b","f"].map(C=>{let[B,T]=e.legs[C];return{k:C,...Jb(n+(C==="f"?1:-2),s,B,-T,
r,i)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;s+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,u=s-2,p=u-Zb.length,f=p+1,m=n-za+d,h=p-Sd.length+1+(e.lag||0),b=o(C=>{let B=n+d+(C==="\
f"?Zr.dx:-Zr.dx),[T,O]=e.arms[C];return{sx:B,...Jb(B,f+1,T,O,Zr.upper,Zr.fore)}},"arm"),A=o((C,B)=>{let T=Zr.thick?Gs:Cd,O=Zr.ink||"W";T(C,B.sx,f+1,B.kx,B.ky,O),T(C,B.kx,B.ky,B.ex,B.ey,O),Zr.hand&&Un(
C,B.ex,B.ey+1,"W")},"drawArm"),x=o((C,B,T)=>{let O=Math.round(B.ex),k=Math.round(B.ey)+1;for(let y=-1;y<=(T?2:1);y++)Un(C,O+y,k,"K");Un(C,O,k-1,"K"),Un(C,O+1,k-1,"K")},"shoe"),K=Sd.slice(Fa),w=K.map(C=>C.
slice(0,za-1)),E=K.map(C=>".".repeat(za-1)+C.slice(za-1));qs(t,w,m,h+Fa);let v=b("b");La(t,C=>A(C,v));let S=l[0];La(t,C=>{Gs(C,n-2,s,S.kx,S.ky,"W"),Gs(C,S.kx,S.ky,S.ex,S.ey,"W")}),x(t,S,!1),qs(t,gv[e.
skirt||"still"],n-6,u),qs(t,Zb,n-5+d,p);let N=l[1];if(La(t,C=>{Gs(C,n+1,s+1,N.kx,N.ky,"W"),Gs(C,N.kx,N.ky,N.ex,N.ey,"W")},(C,B,T)=>!(T==="K"&&B<s+1)),x(t,N,!0),qs(t,Sd.slice(0,Fa),m,h),qs(t,E,m,h+Fa),
e.blink)for(let[C,B]of Bd.open)Un(t,m+C,h+B,"W");if(e.eyes==="x"){for(let[C,B]of Bd.hurtW)Un(t,m+C,h+B,"W");for(let[C,B]of Bd.hurtK)Un(t,m+C,h+B,"K")}let R=b("f");return La(t,C=>A(C,R)),ex(t),t.map(C=>C.
join(""))}o(_b,"ngDraw");var bv=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,i=o(s=>[38*Math.sin(s),12+62*Math.max(0,Math.cos(s))*(.6+.4*Math.max(0,Math.sin(s)+.4))],"leg");e.run.push({legs:{f:i(r),b:i(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function tx(){let e={};for(let[t,n]of Object.entries(bv))e[t]=Array.isArray(n)?n.
map(_b):_b(n);return e}o(tx,"ngFrames");var nx=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],rx=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],ox=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Rd=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],sx=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],ix=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Md=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],ax=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var lx=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],cx=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],dx=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],ux=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],px=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],fx=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Wn(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(Wn,"canvas");function Gn(e,t){let n=Wn(e[0].length,e.length),r=n.getContext("2d");return e.forEach((i,s)=>{for(let l=0;l<
i.length;l++){let c=i[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,s,1,1))}}),n}o(Gn,"sprite");function xv(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),i=e.width,s=e.height,
l=o((d,u)=>d>=0&&u>=0&&d<i&&u<s&&r.data[(u*i+d)*4+3]>0,"on"),c=[];for(let d=0;d<s;d++)for(let u=0;u<i;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}o(xv,"outlined");function qn(e,t){let n=Gn(e,t);return[n,mx(n)]}o(qn,"pair");function mx(e){let t=Wn(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(mx,"flipped");var Av=tx();function hx(e){let t=Wa[e],n=o((s,l)=>{let c=s[0].length+2,d=Gn([".".repeat(c),...s.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
xv(d,t.girlLine),[d,mx(d)]},"pairO"),r=o(s=>Object.fromEntries(Object.entries(Av).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,s)):n(c,s)])),"set"),i=r(t.girl);return i.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:i,bug:lx.map(s=>qn(s,t.bug)),bugFlat:qn(cx,t.bug),spiny:dx.map(s=>qn(s,t.spiny)),blob:ux.map(s=>qn(s,t.blob)),blobFlat:qn(px,t.blob),bat:fx.map(s=>qn(s,t.bat)),bullet:qn(rx,t.bullet),cannon:qn(
sx,t.cannon),coin:nx.map(s=>Gn(s,t.coin)),coinHud:Gn(ix,t.coin),wing:qn(ox,t.wing),heart:Gn(Md,{K:t.hud[0],R:t.hud[2]}),heartOff:Gn(Md,{K:t.hud[0],R:t.hud[4]}),spark:ax.map(s=>Gn(s,{W:t.spark})),q:Gn(
Rd,{K:t.block[3]}),qHi:Gn(Rd,{K:t.block[2]})}}o(hx,"makeSprites");var yv={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},wv={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Ws=new Map;function gx(e,t){return Ws.has(e)||(Ws.size>300&&Ws.clear(),Ws.set(e,t())),
Ws.get(e)}o(gx,"remember");function Ya(e,t){return gx(`t|${e}|${t}`,()=>{let n=Wn(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((i,s)=>{(yv[i]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(s*6+u,d,1,1)})}),n})}o(Ya,"pixelText");function bx(e,t){return gx(`s|${e}|${t}`,()=>{let n=Wn(e.length*4+2,7),r=n.getContext("2d");for(let i=0;i<e.length;i++){
let s=wv[e[i]];if(s)for(let l=0;l<15;l++){if(s[l]!=="1")continue;let c=i*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(bx,"smal\
lText");function xx(e,t){let n=e.p,r=e.W,i=e.H-10,s=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,i,r,10),t.fillStyle=n.hud[4],t.fillRect(0,i,r,1);let l=6;for(let h=0;h<3;h++)t.drawImage(h<e.hearts?s.heart:
s.heartOff,l,i+2),l+=9;l+=6,t.drawImage(s.coinHud,l,i+1),l+=10;let c=Ya("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,i+2),l+=c.width+6;let d=Ya("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Ya("DEMO PLAY",n.hud[3]),p=Ya("WORLD 1-1",n.hud[1]),f=r-6-u.width;e.frame%70<48&&t.drawImage(u,f,i+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<f-8&&t.drawImage(d,m,i+2),r>420&&
l+14+p.width<m-12&&t.drawImage(p,l+14,i+2)}o(xx,"drawHud");var vv=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),Ax={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=Wa[e],this.spr=hx(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,i=Wn(t,n+2),s=i.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);s.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],s.fillRect(c,l,1,1)}return i},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let i=this.bg=Wn(n,r),s=i.getContext("2d");{let f=t.sky.length,m=s.createImageData(n,r),h=t.sky.map(vv);for(let b=0;b<
r;b++){let A=b/r*f,x=Math.min(f-1,Math.floor(A)),K=A-x;for(let w=0;w<n;w++){let E=x;x<f-1&&K>.78&&(E=(w+b)%2===0?x+1:x),x<f-1&&K>.9&&(E=x+1-((w+b*3)%4===0?1:0));let v=(b*n+w)*4,S=h[E];m.data[v]=S[0],m.
data[v+1]=S[1],m.data[v+2]=S[2],m.data[v+3]=255}}if(s.putImageData(m,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let A=b/4%2*2;A<n;A+=4)s.fillStyle=t.dither,s.fillRect(A,b,1,1);if(t.moon){let b=Math.round(
n*.84),A=Math.round(Math.min(40,r*.14));s.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let K=-9;K<=9;K++)K*K+x*x<=81&&(K+4)**2+(x-2)**2>40&&s.fillRect(b+K,A+x,1,1)}}if(this.stars=[],t.stars){let f=Math.
round(n*r/1500);for(let m=0;m<f;m++){let h=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:h<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:h>.96})}}let l=e.groundY,c=o((f,m,h,b,A,x)=>{s.fillStyle=x;for(let K=0;K<n;K++){let w=Math.round(m+f*(.5+.5*Math.sin(K*h+A))+f*.35*Math.sin(K*b+A*2));s.fillRect(K,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=Wn(n,r),u=d.getContext("2d"),p=o(f=>f===1||f===2||f===3||f===4||f===6||f===7||
f===8,"isSolidTop");for(let f of e.decos)f.type==="tree"&&this.drawTree(u,f.x,f.y);for(let f=0;f<e.rows;f++)for(let m=0;m<e.cols;m++){let h=e.at(m,f),b=m*24,A=e.oy+f*24;h===1?this.drawGround(u,b,A,!p(
e.at(m,f-1)),e.at(m-1,f)===0,e.at(m+1,f)===0):h===2?this.drawDirt(u,b,A,e.at(m-1,f)===0,e.at(m+1,f)===0,f<e.gTop&&e.at(m,f+1)===0):h===3?this.drawBrick(u,b,A):h===5?this.drawLedge(u,b,A,e.at(m-1,f)!==
5,e.at(m+1,f)!==5):h===8&&this.drawStone(u,b,A)}for(let f of e.pipes)this.drawPipe(u,f.x,f.y,f.h);for(let f of e.cannons)this.drawCannon(u,f.x,f.y,f.dir);e.flag&&this.drawPole(u,e.flag);for(let f of e.
decos)f.type==="bush"&&this.drawBush(u,f.x,f.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.spr,i=this.frame;e.imageSmoothingEnabled=!1,e.clearRect(0,0,this.W,this.H),e.drawImage(this.bg,0,0);for(let l of this.
stars){let c=l.tw?(i+l.ph)%l.per:999,d=c<48;e.fillStyle=d?c>16&&c<32?"#ffffff":n.cloud[0]:l.lvl?n.cloud[1]:n.sky[Math.min(n.sky.length-1,1)],e.fillRect(l.x,l.y,1,1),d&&l.glint&&c>20&&c<28&&(e.fillStyle=
n.cloud[1],e.fillRect(l.x-1,l.y,1,1),e.fillRect(l.x+1,l.y,1,1),e.fillRect(l.x,l.y-1,1,1),e.fillRect(l.x,l.y+1,1,1))}for(let l of this.clouds)e.drawImage(l.c||(l.c=this.cloudCanvas(l)),Math.round(l.x),
Math.round(l.y));for(let l of this.enemies)(l.state==="emerge"||l.state==="leave")&&this.drawEnemy(e,l);if(e.drawImage(this.tiles,0,0),t.flag){let l=t.flag.x+2,c=t.flag.y-t.flag.h+2;for(let d=0;d<24;d++){
let u=Math.round(Math.sin(i*.12-d*.5)*1.5*(d/18));this.px(e,d<1?n.hud[0]:n.block[0],l+d,c+u,1,18-Math.floor(d/2)),this.px(e,n.hud[0],l+d,c+u+18-Math.floor(d/2),1,1),this.px(e,n.hud[0],l+d,c+u-1,1,1)}e.
drawImage(this.spr.q,l+5,c+2)}for(let l of t.movers){this.drawLedgeLive(e,Math.round(l.x),l.y,l.w),e.fillStyle=n.ledge[2];for(let c=l.x0;c<l.x1+l.w;c+=6)e.fillRect(Math.round(c),l.y+12,2,1)}for(let l of t.
blocks){let c=l.y-(l.bump>0?Math.round(Math.sin((8-l.bump)/8*Math.PI)*4):0);if(l.active){this.px(e,n.block[3],l.x,c,24,24),this.px(e,n.block[0],l.x+1,c+1,22,22),this.px(e,n.block[2],l.x+1,c+1,22,1),this.
px(e,n.block[2],l.x+1,c+1,1,22),this.px(e,n.block[1],l.x+1,c+24-2,22,1),this.px(e,n.block[1],l.x+24-2,c+1,1,22);for(let[u,p]of[[3,3],[20,3],[3,20],[20,20]])this.px(e,n.block[3],l.x+u,c+p,1,1);let d=(i>>
4)%6===0;e.drawImage(d?r.qHi:r.q,l.x+7,c+5)}else{this.px(e,n.used[1],l.x,c,24,24),this.px(e,n.used[0],l.x+1,c+1,22,22);for(let[d,u]of[[4,4],[19,4],[4,19],[19,19]])this.px(e,n.used[1],l.x+d,c+u,2,2)}}for(let l of t.
pits){let c=l.c0*24,d=(l.c1-l.c0+1)*24,u=t.groundY+14;this.px(e,n.water[0],c,u,d,this.H-u);for(let p=0;p<d;p++)(p+(i>>3))%6<2&&this.px(e,n.water[1],c+p,u,1,1);for(let p=0;p<d;p+=1)(p*3+(i>>4))%11===0&&
this.px(e,n.water[1],c+p,u+4,2,1)}for(let l of t.decos)if(l.type==="flower"){let c=i+l.ph>>5&1;this.px(e,n.deco[1],l.x+4,l.y-6,1,6),this.px(e,n.deco[1],l.x+5,l.y-3,2,1),this.px(e,n.deco[2],l.x+2+c,l.y-
10,5,4),this.px(e,n.deco[2],l.x+3+c,l.y-11,3,6),this.px(e,n.deco[3],l.x+4+c,l.y-9,1,2)}for(let l of this.items){let c=i>>3&1;e.drawImage(r.wing[0],Math.round(l.x),Math.round(l.y)-c)}for(let l of this.
coins){if(!l.on||l.loose&&l.life<120&&i&4)continue;let c=[0,0,1,2,3][(i+(l.x*7+l.y*3)>>3)%5];e.drawImage(r.coin[c],Math.round(l.x),Math.round(l.y))}for(let l of this.enemies)l.state==="emerge"||l.state===
"leave"||this.drawEnemy(e,l);for(let l of this.bats){if(l.dead)continue;let c=l.baseY+Math.sin(l.t*.045)*20;e.drawImage(r.bat[(l.t>>3)%4][l.vx>0?0:1],Math.round(l.x),Math.round(c))}for(let l of this.bullets)
e.drawImage(r.bullet[l.vx<0?0:1],Math.round(l.x),Math.round(l.y));let s=this.girl;if(this.arriving){let l=s.x+10/2;for(let c=0;c<5;c++){let d=Math.PI*(.12+.76*c/4);e.drawImage(r.coin[((i>>3)+c)%r.coin.
length],Math.round(l+42*Math.cos(d)-6),Math.round(s.y-10-22*Math.sin(d)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(l-18),Math.round(s.y+28+2),36,2)}if(!(s.inv>0&&i&4&&s.power<=0)){let c=s.stun>0||s.
power>0&&(i>>2)%2?r.girl.inv:r.girl,d;this.arriving?d=c.cheer[i>>4&1]:s.stun>0?d=c.hurt:s.ground?s.cheerT>0?d=c.cheer[s.cheerT>>3&1]:s.landT>0?d=c.land:s.skidT>0&&s.vx!==0?d=c.skid:s.vx!==0?d=c.run[Math.
floor((s.dist||0)/3)%8]:d=s.blinkT<8?c.blink:c.idle[(i>>4)%4]:d=s.vy<-1.6?c.jumpUp:s.vy<.9?c.jumpTop:c.fall[i>>3&1];let u=s.spin>0&&!s.ground&&(s.spin>>2)%2?-s.face:s.face;s.spin>0&&!s.stun&&!s.ground&&
(d=c.jumpTop);let p=d[u>0?0:1];e.drawImage(p,Math.round(s.x+10/2-p.width/2),Math.round(s.y+28-p.height+1))}for(let l of this.parts)if(!(l.t<0)){if(l.type==="spark")e.drawImage(r.spark[Math.min(2,Math.
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(bx(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||xx(this,e)},px(e,t,n,r,i=1,s=1){e.fillStyle=t,e.fillRect(n,r,i,s)},
drawGround(e,t,n,r,i,s){let l=this.p;if(this.drawDirt(e,t,n,i,s),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],t+
c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);i&&this.px(e,l.grass[2],t,n,1,6),s&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,i,s){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),s){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let d=1;d<24;d+=3)this.px(e,l.dirt[2],t+d,n+24,1,1+d%2)}let c=[[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],
[20,21],[12,22]];for(let[d,u]of c)this.px(e,l.dirt[1],t+d,n+u,2,1),this.px(e,l.dirt[2],t+d,n+u+1,1,1);r&&this.px(e,l.dirt[2],t,n,1,24),i&&this.px(e,l.dirt[2],t+24-1,n,1,24)},drawBrick(e,t,n){let r=this.
p;this.px(e,r.brick[0],t,n,24,24),this.px(e,r.brick[1],t,n+11,24,1),this.px(e,r.brick[1],t,n+23,24,1),this.px(e,r.brick[1],t+11,n,1,11),this.px(e,r.brick[1],t+23,n,1,11),this.px(e,r.brick[1],t+5,n+12,
1,11),this.px(e,r.brick[1],t+17,n+12,1,11),this.px(e,r.brick[2],t,n,11,1),this.px(e,r.brick[2],t+12,n,11,1),this.px(e,r.brick[2],t,n+12,5,1),this.px(e,r.brick[2],t+6,n+12,11,1),this.px(e,r.brick[2],t+
18,n+12,5,1)},drawLedge(e,t,n,r,i){let s=this.p;this.px(e,s.ledge[0],t,n,24,1),this.px(e,s.ledge[1],t,n+1,24,6),this.px(e,s.ledge[2],t,n+7,24,1),this.px(e,s.ledge[0],t,n+2,24,1);for(let l=3;l<24;l+=8)
this.px(e,s.ledge[2],t+l,n+4,2,2),this.px(e,s.ledge[0],t+l,n+4,1,1);r&&(this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+3,n+8,3,4),this.px(e,s.ledge[2],t+4,n+12,1,2)),i&&(this.px(e,s.ledge[2],t+24-
1,n,1,8),this.px(e,s.ledge[2],t+24-6,n+8,3,4),this.px(e,s.ledge[2],t+24-5,n+12,1,2))},drawPipe(e,t,n,r=2){let i=this.p,s=48,l=12,c=r*24-l;this.px(e,i.pipe[3],t,n,s,l),this.px(e,i.pipe[0],t+1,n+1,s-2,l-
2),this.px(e,i.pipe[2],t+5,n+1,4,l-2),this.px(e,i.pipe[1],t+s-9,n+1,7,l-2),this.px(e,i.pipe[3],t+3,n+l,s-6,c),this.px(e,i.pipe[0],t+4,n+l,s-8,c),this.px(e,i.pipe[2],t+8,n+l,4,c),this.px(e,i.pipe[1],t+
s-13,n+l,7,c)},drawCannon(e,t,n,r=-1){e.drawImage(this.spr.cannon[r<0?0:1],r<0?t-2:t,n)},drawStone(e,t,n){let r=this.p;this.px(e,r.dirt[2],t,n,24,24),this.px(e,r.ledge[1],t+1,n+1,22,22),this.px(e,r.ledge[0],
t+1,n+1,22,1),this.px(e,r.ledge[0],t+1,n+1,1,22),this.px(e,r.ledge[2],t+2,n+24-2,21,1),this.px(e,r.ledge[2],t+24-2,n+2,1,21),this.px(e,r.ledge[0],t+5,n+5,3,3),this.px(e,r.ledge[2],t+15,n+14,3,3)},drawPole(e,t){
let n=this.p;this.px(e,n.dirt[2],t.x-4,t.y-8,10,8),this.px(e,n.ledge[1],t.x-3,t.y-7,8,6),this.px(e,n.hud[0],t.x,t.y-t.h,2,t.h-8),this.px(e,n.ledge[0],t.x,t.y-t.h,1,t.h-8),this.px(e,n.hud[0],t.x-2,t.y-
t.h-5,6,6),this.px(e,n.block[0],t.x-1,t.y-t.h-4,4,4),this.px(e,n.block[2],t.x-1,t.y-t.h-4,1,1)},drawBush(e,t,n){let r=this.p;["......DDDDD.............","...DDDLLLDDD....DDD.....","..DLLLLDDDDDD..DLLL\
DD...",".DLLLDDDDDDDDDDLLDDDDDD.","DLLDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD"].forEach((s,l)=>{for(let c=0;c<24;c++){let d=s[c];d!=="."&&this.px(e,d==="L"?r.deco[0]:
r.deco[1],t+c,n-7+l,1,1)}})},drawTree(e,t,n){let r=this.p;this.px(e,r.dirt[2],t+6,n-22,4,22);for(let i=-40;i<-16;i++)for(let s=-6;s<22;s++){let l=s-8,c=i+28;l*l/160+c*c/120<=1&&this.px(e,c>4||l>6?r.deco[1]:
r.deco[0],t+s,n+i)}},drawEnemy(e,t){let n=this.spr,r=t.kind||"bug",i=(r==="blob"?t.dir||1:t.vx)>0?0:1,s=Math.round(t.x-1),l=Math.round(t.y+t.h),c;if(r==="bug"?c=t.state==="squish"?n.bugFlat[i]:n.bug[t.
state==="flip"?0:(t.t>>3)%4][i]:r==="spiny"?c=n.spiny[t.state==="flip"?0:t.t>>3&1][i]:c=t.state==="squish"?n.blobFlat[i]:n.blob[t.state==="flip"?0:t.ground?t.landT>0||t.hopT<10?1:0:2][i],t.state==="fl\
ip"){e.save(),e.translate(s,l),e.scale(1,-1),e.drawImage(c,0,0),e.restore();return}e.drawImage(c,s,l-c.height+(t.state==="squish"?0:r==="bug"?1:0))},drawLedgeLive(e,t,n,r){let i=this.p;this.px(e,i.ledge[0],
t,n,r,1),this.px(e,i.ledge[1],t,n+1,r,6),this.px(e,i.ledge[0],t,n+2,r,1),this.px(e,i.ledge[2],t,n+7,r,1),this.px(e,i.ledge[2],t,n,1,8),this.px(e,i.ledge[2],t+r-1,n,1,8);for(let s=4;s<r-2;s+=8)this.px(
e,i.ledge[2],t+s,n+4,2,2)}};var zs=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Ua(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Hb(t,n,this.seed,r);let i=this.L;this.coins=i.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of i.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let s=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<s;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=i.surfaces.filter(u=>Math.abs(u.y-i.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||i.surfaces[0];this.spawnSurface=
c;let d=Xr(i,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let i=this.
rng,s=26+Math.floor(i()*26),l=10+Math.floor(i()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+i()*(s-12),cy:l-4-i()*(l-8),r:4+i()*(l*.55)});return c.push({cx:s/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:s,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(ht(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(zs.prototype,Vb,Qb,Ax);var yx={id:"platformer",css:[Tb],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let i=Ub({host:e,canvasEl:r,
makeWorld:o(s=>new zs(s),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{i(),r.remove()}}};var Ha=[yx];var wx=`
@container (max-width: 1000px) {
  .cs-setup { grid-template-columns: clamp(180px, 13cqi, 240px) minmax(0, 1fr); }
  .cs-setup > .cs-flyer { display: none; }
  .cs-empty { grid-template-columns: 1fr; }
  .cs-empty > .cs-art { display: none; }
}
/* Narrow main pane (an emulator tab docked beside it, a small window): the header stays one row.
   The segments tighten, the update chip keeps only its dot, the wordmark goes and, as
   a last resort, the segments scroll sideways. The player bar stops wrapping the same way and, below
   560px, its buttons keep only their icons (each has a tooltip and an aria-label). */
@container (max-width: 900px) {
  .cs-top { gap: 16px; }
  .cs-seg { min-width: 0; overflow-x: auto; scrollbar-width: none; }
  .cs-seg button { padding: 7px 11px; }
  .cs-top-end { width: auto; }
  .cs-top-end .cs-lbl { display: none; }
}
@container (max-width: 700px) {
  .cs-rp-bar { flex-wrap: nowrap; gap: 2px; overflow-x: auto; scrollbar-width: none; }
}
@container (max-width: 600px) {
  .cs-brand { display: none; }
  .cs-top { gap: 8px; padding-left: 12px; padding-right: 8px; }
  .cs-seg { flex: 1 1 auto; margin: 0; }
  .cs-seg button { flex: 1 0 auto; gap: 5px; justify-content: center; letter-spacing: .06em; padding: 7px 8px; }
}
@container (max-width: 560px) {
  .cs-rp-bar .cs-lbl { display: none; }
  .cs-rp-focus { padding: 0 6px; }
}
@container (max-width: 760px) {
  .cs-setup, .cs-page-head { grid-template-columns: 1fr; }
  .cs-rail { position: static; }
  .cs-rail-item, .cs-rail-group { display: none; }
  .cs-meter { margin-top: 0; }
  .cs-choice { grid-template-columns: 1fr; }
  .cs-choice > div + div { border-left: 0; border-top: 1px solid var(--ui-stroke-tertiary); padding-left: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .cs-lem .run, .cs-glyph .cs-dash, .cs-reload .dot, .cs-flyer * { animation: none !important; }
  .cs-flyer .wing.r { transform: rotate(-10deg); }
  .cs-flyer .wing.l { transform: rotate(10deg); }
  .cs-cart { transition: none; }
}
`;var vx=`
/* The flying Chromatic: the body and one wing drawn twice (the left one mirrored), each a 1-bit
   mask painted in the accent colour. Wings beat around the point where they meet the case; the
   whole thing lifts on each downstroke and drifts slowly, tilted like the old winged art. */
.cs-flyer { aspect-ratio: 100 / 108; container-type: inline-size; justify-self: center; margin-top: -6px; max-width: 460px; pointer-events: none; position: relative; width: 100%; }
.cs-flyer .drift, .cs-flyer .lift, .cs-flyer .tilt { inset: 0; position: absolute; }
.cs-flyer .drift { animation: cs-fly-drift 5.4s ease-in-out infinite; }
.cs-flyer .lift { animation: cs-fly-lift .9s ease-in-out infinite; }
.cs-flyer .tilt { transform: perspective(160cqi) translateX(-4cqi) scale(.82) rotateY(-14deg) rotateX(6deg) rotateZ(16deg); transform-style: preserve-3d; }
.cs-flyer .ink { background: var(--ui-accent); inset: 0; position: absolute; -webkit-mask: var(--m) center / 100% 100% no-repeat; mask: var(--m) center / 100% 100% no-repeat; }
.cs-flyer .body { height: 55.9cqi; left: 35cqi; position: absolute; top: 30cqi; width: 30cqi; z-index: 2; }
.cs-flyer .body .ink { --m: var(--cs-fly-body); }
.cs-flyer .wing { height: 41.4cqi; position: absolute; top: 11.6cqi; width: 42cqi; z-index: 1; }
.cs-flyer .wing .ink { --m: var(--cs-fly-wing); }
.cs-flyer .wing.r { animation: cs-flap-r .9s cubic-bezier(.45, 0, .3, 1) infinite; left: 60.7cqi; transform-origin: 3% 87.8%; }
.cs-flyer .wing.l { animation: cs-flap-l .9s cubic-bezier(.45, 0, .3, 1) infinite; left: -2.7cqi; transform-origin: 97% 87.8%; }
.cs-flyer .wing.l .ink { transform: scaleX(-1); }
.cs-flyer .shadow { animation: cs-fly-shadow 5.4s ease-in-out infinite; background: radial-gradient(closest-side, color-mix(in srgb, var(--ui-accent) 38%, transparent), transparent); height: 6cqi; lef\
t: 24cqi; position: absolute; top: 98cqi; width: 46cqi; }
@keyframes cs-flap-r { 0%, 100% { transform: rotate(-28deg); } 42% { transform: rotate(20deg) scaleY(.8); } }
@keyframes cs-flap-l { 0%, 100% { transform: rotate(28deg); } 42% { transform: rotate(-20deg) scaleY(.8); } }
@keyframes cs-fly-lift { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2.4cqi); } }
@keyframes cs-fly-drift { 0%, 100% { transform: translateY(0) rotate(-1.5deg); } 50% { transform: translateY(-7cqi) rotate(1.5deg); } }
@keyframes cs-fly-shadow { 0%, 100% { opacity: .9; transform: scaleX(1); } 50% { opacity: .45; transform: scaleX(.7); } }
`;var kx=`
.cs-watch { align-items: center; animation: cs-watch-in .2s ease-out .3s backwards; background: var(--ui-bg-quaternary); color: var(--ui-text-secondary); display: flex; gap: 12px; padding: 11px 14px; \
}
.cs-watch.quiet { background: transparent; color: var(--ui-text-tertiary); font-size: 12px; gap: 8px; padding: 0; }
.cs-lem { flex: none; height: 18px; width: 34px; }
.cs-watch.quiet .cs-lem { height: 12px; width: 24px; }
.cs-lem path { fill: none; }
.cs-lem .track { stroke: var(--ui-stroke-tertiary); stroke-width: .07; }
.cs-lem .run { animation: cs-lem 1.4s linear infinite; stroke: var(--ui-accent); stroke-dasharray: 18 82; stroke-linecap: round; stroke-width: .11; }
@keyframes cs-watch-in { from { opacity: 0; } }
@keyframes cs-lem { to { stroke-dashoffset: -100; } }
`;var Kx=`
@media (prefers-reduced-motion:no-preference) {
  .cs-page[data-first-run-handoff] .cs-b-new { animation:cs-first-game-enter .65s ease-out both }
  @keyframes cs-first-game-enter { from {opacity:0} to {opacity:1} }
}

/* header: wordmark, one segmented control, the update chip */
.cs-refresh { border:0; background:transparent; color:var(--ui-text-secondary); cursor:pointer; padding:4px; }
.cs-top { align-items: center; background: var(--ui-bg-editor); border-bottom: 1px solid var(--ui-stroke-tertiary); display: grid; gap: 24px; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\
 padding: 14px clamp(16px, 3.5cqi, 64px); position: sticky; top: 0; z-index: 10; }
.cs-brand { all: unset; color: var(--ui-text-primary); cursor: pointer; font: 700 18px/.9 ${Zn}; letter-spacing: .04em; text-transform: uppercase; white-space: nowrap; }
.cs-brand span { color: var(--ui-accent); }
.cs-brand:hover span { text-decoration: underline; text-underline-offset: 4px; }
.cs-brand:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 4px; }
.cs-seg { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: inline-flex; margin: 0 auto; }
.cs-seg button { align-items: center; appearance: none; background: transparent; border: 0; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; font: 700 10.5px/1 ${_}; gap: 7px; le\
tter-spacing: .12em; padding: 7px 16px; text-transform: uppercase; white-space: nowrap; }
.cs-seg button + button { box-shadow: inset 1px 0 0 var(--ui-stroke-secondary); }
.cs-seg button:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-seg button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-seg button[aria-current] { background: var(--ui-accent); box-shadow: none; color: var(--ui-bg-editor); }
.cs-seg .pip { background: var(--ui-yellow); height: 6px; width: 6px; }
.cs-seg .live { background: var(--ui-green); border-radius: 50%; box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 25%, transparent); height: 6px; width: 6px; }
.cs-seg button[aria-current] .pip, .cs-seg button[aria-current] .live { background: var(--ui-bg-editor); box-shadow: none; }
.cs-top-start { align-items: center; display: flex; min-width: 0; }
.cs-top-end { display: flex; justify-content: flex-end; justify-self: end; }
.cs-pad { display: flex; flex: 1; flex-direction: column; gap: 28px; isolation: isolate; padding: 26px clamp(16px, 3.5cqi, 64px) 36px; position: relative; }
/* the page's background (background-layer.js): behind everything in the page area */
.cs-bg { inset: 0; overflow: hidden; pointer-events: none; position: absolute; z-index: -1; }
.cs-bg[hidden] { display: none !important; }
.cs-pad.flush { gap: 0; padding: 0; }
.cs-chip { align-items: center; background: var(--ui-bg-quaternary); color: var(--ui-text-secondary); display: inline-flex; font: 400 11px/1 ${_}; gap: 6px; padding: 5px 8px; white-space: nowrap; }
.cs-chip > i { background: var(--ui-text-quaternary); display: block; flex: none; height: 6px; width: 6px; }
.cs-chip.good > i { background: var(--ui-green); }
.cs-chip.warn > i { background: var(--ui-yellow); }
.cs-chip.bad > i { background: var(--ui-red); }
.cs-chip.accent > i { background: var(--ui-accent); }
.cs-tag { font: 700 9.5px/1 ${_}; letter-spacing: .1em; padding: 4px 6px; text-transform: uppercase; white-space: nowrap; }
.cs-tag.good { background: color-mix(in srgb, var(--ui-green) 13%, transparent); color: var(--ui-green); }
.cs-tag.warn { background: color-mix(in srgb, var(--ui-yellow) 12%, transparent); color: var(--ui-yellow); }
.cs-tag.bad { background: color-mix(in srgb, var(--ui-red) 13%, transparent); color: var(--ui-red); }
.cs-tag.quiet { box-shadow: inset 0 0 0 1px var(--ui-stroke-tertiary); color: var(--ui-text-tertiary); }
.cs-tag.accent { background: var(--ui-bg-secondary); color: var(--ui-accent); }
.cs-art { aspect-ratio: 3 / 4; background: var(--ui-accent); flex: none; justify-self: center; max-width: 440px; pointer-events: none; width: 100%;
  -webkit-mask: var(--cs-hermes) center top / contain no-repeat, linear-gradient(currentColor 0 74%, transparent); -webkit-mask-composite: source-in;
  mask: var(--cs-hermes) center top / contain no-repeat, linear-gradient(currentColor 0 74%, transparent); mask-composite: intersect; }
.cs-page-head { align-items: end; display: grid; gap: 16px 28px; grid-template-columns: minmax(0, 1fr) auto; }
.cs-page-head > .cs-col { gap: 12px; }
.cs-key { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-tertiary); font: 700 10px ${_}; padding: 2px 5px; }
.cs-note { align-items: center; display: flex; flex-wrap: wrap; gap: 10px; }
/* a page's tab bar (app/page-view.js), for pages that declare tabs */
.cs-tabs { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 4px; margin-top: -10px; }
.cs-tabs button { appearance: none; background: none; border: 0; border-bottom: 2px solid transparent; color: var(--ui-text-tertiary); cursor: pointer; font: 700 10.5px/1 ${_}; letter-spacing: .12em; \
padding: 8px 12px; text-transform: uppercase; }
.cs-tabs button:hover { color: var(--ui-text-primary); }
.cs-tabs button.on { border-bottom-color: var(--ui-accent); color: var(--ui-text-primary); }
.cs-tabs button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-tab-body { display: contents; }
`;var Ex=`
.cs-top-end { align-items: center; gap: 10px; }
.cs-upd { position: relative; }
.cs-upd-chip { appearance: none; border: 0; color: var(--ui-text-primary); cursor: pointer; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.cs-upd-chip.accent { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 45%, transparent); }
.cs-upd-chip.accent > i { box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-accent) 25%, transparent); }
.cs-upd-chip.good { background: color-mix(in srgb, var(--ui-green) 13%, transparent); }
.cs-upd-chip.warn { background: color-mix(in srgb, var(--ui-yellow) 12%, transparent); }
.cs-upd-chip.bad { background: color-mix(in srgb, var(--ui-red) 12%, transparent); }
.cs-upd-chip:hover { filter: brightness(1.15); }
.cs-upd-chip:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-upd-scrim { align-items: center; background: color-mix(in srgb, black 55%, transparent); backdrop-filter: blur(2px); display: flex; inset: 0; justify-content: center; padding: 24px; position: fixe\
d; z-index: 80; }
.cs-upd-dlg { background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 10px;
  box-shadow: 0 0 0 1px var(--ui-stroke-secondary), 0 24px 60px color-mix(in srgb, black 55%, transparent); display: flex; flex-direction: column;
  max-height: min(640px, calc(100vh - 48px)); overflow: hidden; width: min(520px, 100%); }
.cs-upd-card { bottom: 20px; position: fixed; right: 20px; width: min(380px, calc(100vw - 32px)); z-index: 70; }
.cs-upd-card .cs-upd-dlg { max-height: min(460px, calc(100vh - 120px)); width: 100%; }
.cs-upd-head { display: flex; flex-direction: column; gap: 10px; padding: 22px 24px 16px; position: relative; }
.cs-upd-head h2 { font-size: 30px; padding-right: 24px; }
.cs-upd-card .cs-upd-head { padding: 16px 18px 12px; }
.cs-upd-card .cs-upd-head h2 { font-size: 22px; }
.cs-upd-head h2 span { color: var(--ui-accent); }
.cs-upd-ver { align-items: center; color: var(--ui-text-secondary); display: flex; font: 700 11px ${_}; gap: 8px; letter-spacing: .1em; }
.cs-upd-ver b { background: color-mix(in srgb, var(--ui-accent) 16%, transparent); border-radius: 4px; color: var(--ui-text-primary); padding: 3px 7px; }
.cs-upd-x { appearance: none; background: none; border: 0; color: var(--ui-text-tertiary); cursor: pointer; position: absolute; right: 14px; top: 14px; }
.cs-upd-x:hover { color: var(--ui-text-primary); }
.cs-upd-notes, .cs-upd-body { border-top: 1px solid var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 18px; min-height: 0; overflow: auto; padding: 16px 24px 18px; }
.cs-upd-body { gap: 10px; }
.cs-upd-card .cs-upd-notes { padding: 12px 18px 14px; }
.cs-upd-text { color: var(--ui-text-secondary); font-size: 13.5px; line-height: 1.45; margin: 0; }
.cs-upd-rel { display: flex; flex-direction: column; gap: 10px; }
.cs-upd-rel + .cs-upd-rel { border-top: 1px dashed var(--ui-stroke-secondary); padding-top: 16px; }
.cs-upd-relh { align-items: baseline; display: flex; gap: 10px; }
.cs-upd-relh b { color: var(--ui-text-primary); font: 700 12px ${_}; letter-spacing: .08em; }
.cs-upd-relh span { color: var(--ui-text-tertiary); font: 11px ${_}; }
.cs-upd-grp { display: flex; flex-direction: column; gap: 6px; }
.cs-upd-tag { align-self: flex-start; border-radius: 3px; font: 700 9.5px ${_}; letter-spacing: .14em; padding: 2px 6px; text-transform: uppercase; }
.cs-upd-tag[data-kind=new] { background: color-mix(in srgb, var(--ui-accent) 16%, transparent); color: var(--ui-accent); }
.cs-upd-tag[data-kind=fixed] { background: color-mix(in srgb, var(--ui-green) 14%, transparent); color: var(--ui-green); }
.cs-upd-grp ul { display: flex; flex-direction: column; gap: 5px; margin: 0; padding-left: 18px; }
.cs-upd-grp li { color: var(--ui-text-secondary); font-size: 13.5px; line-height: 1.45; }
.cs-upd-link { align-self: flex-start; margin: 0 24px 12px; }
.cs-upd-foot { align-items: center; border-top: 1px solid var(--ui-stroke-secondary); display: flex; flex-wrap: wrap; gap: 10px; padding: 14px 24px; }
.cs-upd-card .cs-upd-foot { padding: 12px 18px; }
.cs-upd-fill { flex: 1; }
.cs-upd-note { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-upd-ok { align-items: center; color: var(--ui-green); display: flex; font: 700 11px ${_}; gap: 8px; letter-spacing: .12em; text-transform: uppercase; }
.cs-upd-bar { background: var(--ui-bg-quaternary); height: 3px; overflow: hidden; }
.cs-upd-bar i { background: var(--ui-accent); display: block; height: 100%; transition: width .3s; }
.cs-upd-wait { align-items: flex-start; background: color-mix(in srgb, var(--ui-yellow) 10%, transparent); border-radius: 6px; color: var(--ui-text-primary); display: flex; font-size: 13px; gap: 8px; \
line-height: 1.45; margin: 0 24px 14px; padding: 9px 11px; }
.cs-upd-card .cs-upd-wait { margin: 0 18px 12px; }
.cs-upd-wait > :first-child { color: var(--ui-yellow); flex: none; margin-top: 2px; }
.cs-upd-steps { border-top: 1px solid var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 8px; list-style: none; margin: 0; padding: 16px 24px 18px; }
.cs-upd-steps li { align-items: center; color: var(--ui-text-tertiary); display: flex; font-size: 13.5px; gap: 10px; }
.cs-upd-steps li > i { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: block; height: 13px; width: 13px; }
.cs-upd-steps li[data-state=done] { color: var(--ui-text-secondary); }
.cs-upd-steps li[data-state=done] > :first-child { color: var(--ui-green); }
.cs-upd-steps li[data-state=now] { color: var(--ui-text-primary); font-weight: 600; }
.cs-upd-pre { background: var(--ui-bg-quaternary); font: 11.5px/1.5 ${_}; margin: 0; max-height: 160px; overflow: auto; padding: 8px 10px; white-space: pre-wrap; }
`;var Sx="";function kv(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Ta,Kx,Ex,vx,Oa,kx,...Ha.flatMap(n=>n.css??[]),...e.flatMap(t),wx].join("")}o(kv,"composeStyles");
function Nx(e){Sx=kv(e)}o(Nx,"installPageStyles");function Va(){return a("style",{children:Sx})}o(Va,"PageStyle");var Bx=ge(!0),zn=ge(0),Fs=ge({}),Jr=new Map,Pd=new Set,Td=o(e=>`side:${e}`,"sideSurface"),Cx=o(e=>`${j}.emulator.${e}`,"sideKey");function Qa(e,t){if(!t||typeof P.openWorkspace!="function")return!1;let n=Cx(t.id),r=Td(t.id);un(r);try{let i=P.openWorkspace(n,{dock:{pane:"workspace",pos:"right"},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(Kv,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Jr.delete(t.id),lr(r)},"onClose")});return Jr.set(t.id,typeof i=="function"?i:()=>{}),!0}catch(i){
return lr(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(Qa,"openSideEmulator");function Kv({ctx:e,initialGame:t,paneId:n}){let r=t.id,i=r===lt,
s=Td(r),l=oe(dn),c=oe(zn),[d]=M(()=>typeof P.paneVisibility=="function"?P.paneVisibility(n):Bx),u=oe(d)!==!1,p=l===s,f=p&&u&&!i;U(()=>{l===null&&u&&un(s)},[l,u]),U(()=>()=>lr(s),[]);let m=xe({queryKey:[
j,"gameBuildStatus","side",r],queryFn:o(()=>jg(r),"queryFn"),enabled:f,refetchInterval:f?5e3:!1,staleTime:2e3,retry:!1}),h=F({checking:f,tick:c}),b=m.data?.code==="NO_GAME",A=m.data?.summary===!0;U(()=>io(
"games.removed",re=>re?.id===r&&void m.refetch?.()),[r]),U(()=>{if(!b)return;if(A&&!m.isError&&!m.isFetching){Jr.get(r)?.();return}if(A)return;let re=!1;return Br().then(J=>{let ie=J.games.some(ce=>ce?.
id===r)||(J.unavailable??[]).includes(r);!re&&!ie&&Jr.get(r)?.()}).catch(()=>{}),()=>{re=!0}},[b,A,m.isError,m.isFetching]),U(()=>{let re=h.current;h.current={checking:f,tick:c},f&&(!re.checking||c!==
re.tick)&&m.refetch?.({cancelRefetch:re.checking})},[f,c]);let x=i?ri:m.data?.game??(m.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[K,w]=M(0),[E,v]=M(null),[S,N]=M(!1),R=oe(Fs)[r]??null,C=F(R?.seq??
0),[B,T]=M(null);U(()=>{let re=R?.seq??0;re!==C.current&&(C.current=re,v(null),w(J=>J+1))},[R?.seq]);let O=R?.note&&B!==R.seq?R.note:null,k=Mo({scope:"side",id:r,reload:K,game:m.data?.game,queryFn:o(async()=>(await At(
Kr,{id:r},3e4)).data,"queryFn"),enabled:p}),y=F(null),I=F(null),D=F(null),W=m.isError?null:So(m.data?.game,k.data),L=!!(p&&W&&E!==W),Q=p&&k.data?.url?`${r}:${K}:${k.data.url}`:null,te=ao({ctx:e,frameKey:Q,
frameRef:y,onAnnotate:o(re=>ra(e,x,re),"onAnnotate"),scopeRef:D,visible:p&&u}),H=!!m.data?.device?.hardwareEnabled;return g("div",{className:"cs-page cs-side","data-page":"emulator",ref:D,children:[a(
Va,{},"style"),...p?[a(Da,{capturesOpen:S,ctx:e,focused:te.focused,game:x,hardwareOn:H,onAsk:o(()=>oa(e,x,te.snap),"onAsk"),onFull:o(()=>{I.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onLater:o(
()=>v(W),"onLater"),onReload:o(()=>w(re=>re+1),"onReload"),onToggleCaptures:o(()=>N(re=>!re),"onToggleCaptures"),player:k,rebuilt:L},"bar"),O?g("div",{className:"cs-side-note",role:"note",children:[a(
G,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:O}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>T(R.seq),"onClick"),title:"Dismiss",type:"\
button",children:a(G,{name:"close",size:12})})]},"note"):null,a(No,{game:x,onRefresh:o(()=>w(re=>re+1),"onRefresh"),player:k,refreshing:k.isFetching},"notice"),a(Bo,{ctx:e,frameKey:Q,frameRef:y,game:x,
player:k,stageRef:I,visible:!0},"player")]:[a(Co,{onBring:o(()=>un(s),"onBring"),where:"Playing in hermretro"},"away")]]})}o(Kv,"SideEmulator");function Rx({ctx:e,game:t,canMovePlayer:n}){let r=typeof P.openWorkspace=="function";return g("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?g(q,{onClick:o(()=>{n()&&Qa(e,t)},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"split-horizontal",size:14}),
"Open beside the chat"]}):null]})}o(Rx,"SideEmulatorRow");function Ev(e){let t=e?.name==="tool_call"?on(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==os||e.error)return null;let n=En(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(Ev,"presentedGame");function Mx(e,{gameId:t,title:n,note:r,presentedAt:i},{fromBuild:s=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${i??""}`;if(i!=null&&
Pd.has(u))return!1;Pd.add(u);let p=Fs.get();if(Number.isFinite(i)&&p[t]?.t!=null&&i<p[t].t)return!1;let m={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:i??null};return Fs.set(
{...p,[t]:m}),vn("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),zn.set(zn.get()+1),s||Dl()===t?!1:Qa(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(Mx,"presentGame");
function Px(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof P.onEvent=="function"?P.onEvent:null;if(!t)return;let n=performance.now(),r=null,i=null;t("tool.complete",s=>{let l=s?.payload;if(!l||
s.replayed)return;let d=(l.name==="tool_call"?on(l.tool_id??null,"tool_call",l.args)[0]:null)?.name??l.name;if(Kp.has(d))zn.set(zn.get()+1);else if(d===os){let u=Ev(l);u&&Mx(e,u,{fromBuild:u.buildConversation===
!0||ls(s.session_id),sessionId:s.session_id})}}),t("message.complete",s=>{if(s?.replayed)return;i?.();let l=o(async()=>{zn.set(zn.get()+1);let d,u=r;try{d=(await At(si,{since:u??0})).data}catch{return}
if(!d?.ok)return;Number.isFinite(d.now)&&(r=Math.max(r??0,d.now-1));let p=u??(Number.isFinite(d.now)?d.now-(performance.now()-n)/1e3-5:0),f=Array.isArray(d.presentations)?d.presentations:[],m=new Map;
for(let h of f)h&&typeof h.gameId=="string"&&h.thisProfile!==!1&&h.t>p&&m.set(h.gameId,h);for(let h of m.values()){let b=h.buildConversation===!0||ls(h.sessionId)||ls(h.conversationId);Mx(e,{gameId:h.
gameId,title:h.title,note:h.note,presentedAt:h.t},{fromBuild:b,fromHistory:!0,sessionId:h.sessionId,conversationId:h.conversationId})}},"run"),c=e.setTimeout?.(()=>{l()},600);i=typeof c=="function"?c:
null}),e.onDispose?.(()=>{for(let s of[...Jr.values()])try{s()}catch{}})}o(Px,"watchBuilds");function Tx({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:i}=Fe(Ro);return[a(Da,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&i,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onLater:r.later,onReload:r.reload,onToggleCaptures:r.toggleCaptures,player:r.query,rebuilt:r.rebuilt},"bar"),a(No,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,
player:r.query,refreshing:r.query.isFetching},"notice")]}o(Tx,"Emulator");var Ox=`
/* emulator: bar above ModRetro's real player */
.cs-reload { align-items: center; background: var(--ui-bg-secondary); color: var(--ui-text-primary); display: flex; flex-wrap: wrap; gap: 12px; padding: 10px clamp(12px, 2cqi, 32px); }
.cs-reload .dot { animation: cs-pulse 1.2s ease-in-out infinite; background: var(--ui-accent); flex: none; height: 8px; width: 8px; }
@keyframes cs-pulse { 50% { opacity: .3; } }
.cs-rp-bar { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; gap: 6px; padding: 8px clamp(12px, 2cqi, 32px); }
.cs-rp-focus { align-items: center; color: var(--ui-text-quaternary); display: inline-flex; font: 700 9.5px ${_}; gap: 6px; letter-spacing: .1em; padding: 0 8px; text-transform: uppercase; }
.cs-rp-focus i { background: var(--ui-text-quaternary); border-radius: 50%; height: 7px; width: 7px; }
.cs-rp-focus.on { color: var(--ui-green); }
.cs-rp-focus.on i { background: var(--ui-green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 25%, transparent); }
.cs-rp-caps { background: var(--ui-bg-quaternary); border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 12px; overflow-x: auto; padding: 12px clamp(12px, 2cqi, 32px); }
.cs-rp-caps figure { display: flex; flex: none; flex-direction: column; gap: 4px; margin: 0; }
.cs-rp-caps img, .cs-rp-caps video { background: var(--ui-bg-tertiary); height: 120px; image-rendering: pixelated; }
.cs-rp-caps figcaption { color: var(--ui-text-tertiary); font: 10px ${_}; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-rp-stage { height: max(560px, calc(100svh - 150px)); position: relative; }
.cs-rp-stage.off { height: 600px; left: -99999px; pointer-events: none; position: absolute; top: 0; visibility: hidden; width: 900px; }
.cs-rp-stage > iframe { border: 0; display: block; height: 100%; width: 100%; }
.cs-rp-stage:fullscreen { background: var(--ui-bg-editor); }
.cs-rp-note { align-items: center; background: var(--ui-bg-secondary); border-left: 2px solid var(--ui-red); display: flex; flex-wrap: wrap; gap: 8px 14px; margin: 10px clamp(12px, 2cqi, 32px) 0; padd\
ing: 10px 14px; }
.cs-rp-note > div { display: grid; flex: 1 1 320px; gap: 2px; min-width: 0; }
.cs-rp-note b { color: var(--ui-text-primary); font-size: 13px; }
.cs-rp-note span { color: var(--ui-text-secondary); font-size: 12px; line-height: 1.45; }
.cs-rp-void { background: var(--ui-bg-quaternary); height: 100%; opacity: .5; }
.cs-pad.flush > .cs-rp-stage:not(.off) { height: max(500px, calc(100svh - 230px)); }
.cs-rp-foot { align-items: center; border-top: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; gap: 6px 12px; padding: 6px clamp(12px, 2cqi, 32px); }
.cs-rp-hint { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-side-note { align-items: center; background: var(--ui-bg-secondary); border-bottom: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-secondary); display: flex; font-size: 12px; gap: 8px; \
line-height: 1.4; padding: 5px clamp(10px, 2cqi, 20px); }
.cs-side-note > i { color: var(--ui-accent); flex: none; }
.cs-side-note-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.cs-side-note-x { background: none; border: 0; border-radius: 4px; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; flex: none; padding: 2px; }
.cs-side-note-x:hover { color: var(--ui-text-primary); }
.cs-rp-msg.cs-rp-away { justify-items: center; text-align: center; }
.cs-rp-away .cs-eyebrow { justify-content: center; }
.cs-side { height: 100%; min-height: 0; overflow: hidden auto; }
.cs-side .cs-rp-stage { flex: 1 1 auto; height: auto; min-height: 360px; }
.cs-side .cs-rp-bar, .cs-side .cs-reload { padding-left: 10px; padding-right: 10px; }
.cs-side .cs-rp-note { margin: 8px 10px 0; }
.cs-rp-msg { align-content: center; display: grid; gap: 14px; height: 100%; justify-items: start; margin: 0 auto; max-width: 560px; padding: 24px; }
`;function Sv({shell:e,canMovePlayer:t}){return a(Rx,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(Sv,"BelowPlayer");function Nv({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(Nv,"EmulatorBadge");var Ix={id:"emulator",label:"Emulator",Page:Tx,Badge:Nv,pad:"flush",BelowPlayer:Sv,css:[Ox],register:Px,events:{"emulator.pres\
ented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversation to decide \
when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in the emulator t\
ab beside the chat. Props: { ctx, game, hardwareOn }."}};var Id={waiting:"Waiting",running:"Working",finished:"Finished",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},_r=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");
function jo(e){if(!_r(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(jo,"duration");var Ls=o(e=>_r(
e)?`$${e.toFixed(2)}`:"—","usd"),pn=o(e=>_r(e)?e.toLocaleString("en-US"):"—","count");function Dx(e){return _r(e)?e<1e4?pn(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(1)}M`:"—"}o(Dx,"com\
pact");function Lo(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Lo,"batchTitle");var Yo=o(e=>_r(e.started)?new Date(e.started*1e3).toLocaleString("en-US",{month:"short",day:"numer\
ic",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),js=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:jo},{key:"cost",label:"Cost",of:o(e=>e.result?.cost?.usd,"of"),show:Ls},{key:"\
tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:pn},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:pn},{key:"builds",label:"Builds",of:o(e=>e.result?.builds,
"of"),show:pn}],Od=o((e,t)=>_r(e.of(t))?e.of(t):null,"reported");function Dd(e,t){let n=t.filter(r=>r.state==="finished"&&r.game?.made&&Od(e,r)!==null);return n.length?n.reduce((r,i)=>e.of(i)<e.of(r)?
i:r):null}o(Dd,"best");function Ux(e,t,n){let r=Math.max(0,...n.map(s=>Od(e,s)??0)),i=Od(e,t);return i===null||r===0?0:i/r}o(Ux,"share");var Bv=[{label:"Fastest",metric:js[0]},{label:"Cheapest to fini\
sh",metric:js[1]},{label:"Fewest mistakes",metric:js[3]}],qx=o(e=>Bv.map(({label:t,metric:n})=>({label:t,run:Dd(n,e),metric:n})).filter(t=>t.run).map(({label:t,run:n,metric:r})=>({label:t,run:n,value:r.
show(r.of(n))})),"verdicts");function Gx(e){let t=new Map;for(let n of e)for(let[r,i]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(_r(i)?i:0));return[...t.entries()].sort((n,r)=>r[1]-n[1]||
n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(Gx,"toolRows");function Cv({target:e,store:t,batch:n,run:r}){let i=xe({enabled:!!(r.result&&r.game?.made),queryKey:[j,"benchmarkCover",e.key,t,n,r.folder],queryFn:o(()=>e.call(vu,{store:t,batch:n,run:r.folder}),"que\
ryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(Cv,"useCover");function Wx(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"prov\
ider"),r=[c=>nt(c.model).name,c=>c.model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],i=new Map(e.map(c=>[c.folder,0])),s=o(c=>r[i.get(c.
folder)](c),"label"),l=o(()=>e.filter(c=>i.get(c.folder)<r.length-1&&e.some(d=>d!==c&&s(d)===s(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>i.set(d.folder,i.get(d.folder)+1));return new Map(
e.map(c=>[c.folder,s(c)]))}o(Wx,"runLabels");function Xa({target:e,store:t,batch:n,run:r,label:i,onClick:s}){let l=Cv({target:e,store:t,batch:n,run:r}),c=!!r.game?.made,d=r.state==="running"||r.state===
"waiting";return a(qo,{className:c||r.state==="running"?"":"ghost",image:l?{thumb:l,cover:!0}:null,label:i,onClick:s,title:c?r.game.title??i:d?Id[r.state]:"No game"})}o(Xa,"RunCart");function Za({run:e,
label:t,catalog:n,marks:r}){let i=n.providers.find(s=>s.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),g("span",{className:"cs-bm-by",children:[a(qt,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),i?.name??e.provider]},"by")]}o(Za,"RunName");var Ja=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Id[e.state]??e.state}),"RunState");function Ar({call:e,store:t,reread:n}){let[r,i]=M(!1),[s,l]=M(null);return{busy:r,problem:s,forget:o(()=>l(null),"forget"),ask:o(async(d,u)=>{i(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{i(!1)}return null},"ask")}}o(Ar,"useStoreChange");function Rv({runs:e,labels:t}){let n=qx(e);return n.length?a("div",{className:"cs-bm-wins",children:n.map(r=>g("div",{children:[a("small",{children:r.label}),a("b",{children:t.get(r.run.folder)}),a("s\
pan",{children:r.value})]},r.label))}):null}o(Rv,"Verdicts");function Mv(e,t){return e.state==="running"?typeof e.started=="number"?jo(Math.max(0,t/1e3-e.started)):"":e.result?[jo(e.result.seconds),Ls(
e.result.cost?.usd)].join(" · "):""}o(Mv,"took");function Pv({runs:e}){return js.map(t=>{let n=Dd(t,e);return g("tr",{children:[a("th",{className:"cs-bm-label",scope:"row",children:t.label}),...e.map(
r=>a("td",{children:g("div",{className:r===n?"cs-bm-cell best":"cs-bm-cell",children:[a("b",{children:t.show(t.of(r))}),a("i",{style:{width:`${Math.round(Ux(t,r,e)*100)}%`}})]})},r.folder))]},t.key)})}
o(Pv,"Compare");function Tv({runs:e,labels:t}){let n=Gx(e);return n.length?g("table",{className:"cs-bm-tools",children:[a("caption",{className:"cs-bm-label",children:"Tools"}),a("thead",{children:g("t\
r",{children:[a("td",{}),...e.map(r=>a("th",{scope:"col",children:t.get(r.folder)},r.folder))]})}),a("tbody",{children:n.map(r=>g("tr",{children:[a("th",{scope:"row",children:r.name}),...r.counts.map(
(i,s)=>a("td",{children:i||""},e[s].folder))]},r.name))})]}):null}o(Tv,"Tools");function zx({target:e,store:t,batch:n,labels:r,catalog:i,marks:s,onBack:l,onRun:c,refresh:d,reread:u}){let p=Ar({call:e.
call,store:t,reread:u}),f=n.state==="running",m=an(f),{runs:h}=n,b=h.filter(x=>!["waiting","running"].includes(x.state)).length,A=o(async()=>{await p.ask(Cu,{batch:n.id}),d()},"stop");return g("div",{
className:"cs-bm-batch",children:[g("div",{className:"cs-bm-top",children:[a(q,{onClick:l,size:"sm",variant:"ghost",children:"‹ Benchmark"}),a("h2",{className:"cs-word cs-title",children:Lo(n)}),a("\
span",{className:"cs-bm-note",children:Yo(n)}),a("span",{className:"cs-bm-grow"}),a("span",{className:"cs-bm-state","data-state":n.state,children:f?`Running · ${Math.min(b+1,h.length)} of ${h.length}`:
n.state}),f?a(q,{disabled:p.busy,onClick:A,size:"sm",variant:"outline",children:"Stop"}):null]}),p.problem?a("p",{className:"cs-bm-note",role:"alert",children:p.problem}):null,f?null:a(Rv,{labels:r,runs:h}),
a("div",{className:"cs-bm-scroll",children:g("table",{className:"cs-bm-grid",children:[a("thead",{children:g("tr",{children:[a("td",{}),...h.map(x=>a("th",{scope:"col",children:g("div",{className:"cs-\
bm-run-col","data-state":x.state,children:[a(Xa,{batch:n.id,label:r.get(x.folder),onClick:o(()=>c(x.folder),"onClick"),run:x,store:t,target:e}),a(Za,{catalog:i,label:r.get(x.folder),marks:s,run:x}),a(
Ja,{run:x}),a("span",{className:"cs-bm-note",children:Mv(x,m)})]})},x.folder))]})}),f?null:a("tbody",{children:Pv({runs:h})})]})}),f?null:a("div",{className:"cs-bm-scroll",children:a(Tv,{labels:r,runs:h})})]})}
o(zx,"BatchView");var Ov="custom";function _a(e){let t=xe({queryKey:[j,"benchmarkModels",e.key],queryFn:o(()=>e.call("model.options",{}),"queryFn"),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return pe(
()=>{let r=Array.isArray(n)?n.filter(s=>s?.authenticated&&s.slug!==Ov&&Array.isArray(s.models)&&s.models.length):[],i=Array.isArray(n);return{providers:r,known:i,failed:t.isError,available:o(s=>{let l=r.
find(c=>c.slug===s.provider);return!i||!!(l&&(l.models.includes(s.model)||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(_a,"useCatalog");function Ud({batches:e,onOpen:t}){return e.length?g("section",{className:"cs-bm-history",children:[a("h3",{className:"cs-bm-label",children:"Earlier"}),a("ol",{children:e.map(n=>a("li",{children:g("bu\
tton",{onClick:o(()=>t(n.id),"onClick"),type:"button",children:[a("b",{children:Lo(n)}),a("span",{children:Yo(n)}),a("span",{className:"cs-bm-grow"}),a("span",{className:"cs-bm-state","data-state":n.state,
children:n.state==="running"?"Running":`${n.runs.filter(r=>r.state==="finished").length} of ${n.runs.length} finished`})]})},n.id))})]}):null}o(Ud,"History");var Iv=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Ho=o(({label:e,value:t})=>g("div",{children:[a("b",{children:t}),a("s\
mall",{children:e})]}),"Fact");function Fx({label:e,rows:t}){return g("table",{className:"cs-bm-kv",children:[a("caption",{className:"cs-bm-label",children:e}),a("tbody",{children:t.map(([n,r])=>g("tr",
{children:[a("th",{scope:"row",children:n}),a("td",{children:r})]},n))})]})}o(Fx,"Table");function jx({target:e,store:t,batch:n,run:r,label:i,catalog:s,marks:l,onBack:c}){let d=r.result,u=Object.entries(
d?.tools??{}).sort((p,f)=>f[1]-p[1]||p[0].localeCompare(f[0]));return g("div",{className:"cs-bm-one",children:[a("div",{className:"cs-bm-top",children:a(q,{onClick:c,size:"sm",variant:"ghost",children:`\
‹ ${Lo(n)} · ${Yo(n)}`})}),g("div",{className:"cs-bm-two",children:[a("div",{className:"cs-bm-run-col",children:a(Xa,{batch:n.id,label:i,run:r,store:t,target:e})}),g("div",{className:"cs-bm-about",
children:[g("div",{className:"cs-bm-run-col",children:[a(Za,{catalog:s,label:i,marks:l,run:r}),a(Ja,{run:r})]}),d?.error?a("p",{className:"cs-bm-note",role:"alert",children:d.error}):null,d?g("div",{className:"\
cs-bm-facts",children:[a(Ho,{label:"Time",value:jo(d.seconds)}),a(Ho,{label:d.cost?.status==="estimated"?"Cost, estimated":"Cost",value:Ls(d.cost?.usd)}),a(Ho,{label:"Model calls",value:pn(d.calls)}),
a(Ho,{label:"Tool calls",value:pn(d.tool_calls)}),a(Ho,{label:"Mistakes",value:pn(d.tool_errors)}),a(Ho,{label:"Builds",value:pn(d.builds)})]}):null]})]}),d?g("div",{className:"cs-bm-cols",children:[a(
Fx,{label:"Tokens",rows:Iv.map(([p,f])=>[p,Dx(d.tokens?.[f])])}),u.length?a(Fx,{label:"Tools",rows:u.map(([p,f])=>[p,pn(f)])}):null]}):null]})}o(jx,"RunView");var Dv=600,Uv=new Set(["STORE_CHANGED","FLAG_OFF"]),Vo={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Lx=o(e=>Object.keys(Vo).find(t=>Vo[t].fields.includes(e)),"groupOf"),qv={prompt:null,text:"",models:[],
effort:"high"},qd=new Map;function Gv(e,t){let n=new Set,r=new Set,i={...qv,...t},s=null,l={...i,problem:s,taken:0,alone:0},c=null,d=o(()=>{},"reread"),u=!1,p=!1,f=!1,m=0,h=0,b=0,A=0,x=null,K=o(()=>{l=
{...i,problem:s,taken:h,alone:b},n.forEach(S=>S())},"show"),w=o(S=>{let N=JSON.stringify(i.models);for(let[R,{fields:C}]of Object.entries(Vo))r.has(R)||(i={...i,...Object.fromEntries(C.filter(B=>B in S).
map(B=>[B,S[B]]))});h+=JSON.stringify(i.models)===N?0:1},"refresh");async function E(){if(p){f=!0;return}if(u||!c||!r.size)return;let S=[...r],N=Object.fromEntries(S.flatMap(B=>Vo[B].fields.map(T=>[T,
i[T]]))),R=[];r.clear(),p=!0,f=!1;try{let B=await c(Mu,{store:e,...N});if(B?.ok){s=null,R=S.filter(O=>!Vo[O].fields.every(k=>k in B.setup)||!Vo[O].kept(B.setup,N));let T=h;w(Object.fromEntries(Object.
entries(B.setup).filter(([O])=>!S.includes(Lx(O))))),b=h===T?b:Date.now()}else R=S,Uv.has(B?.code)?(u=!0,d()):s=B?.error||"The benchmark could not be saved.";K()}catch{R=S}finally{p=!1,A=Date.now()}let C=r.
size>0||f;R.forEach(B=>r.add(B)),C&&E()}o(E,"send");let v=o(()=>{clearTimeout(x),x=setTimeout(()=>{E()},Dv)},"later");return{get:o(()=>l,"get"),listen:o(S=>(n.add(S),()=>n.delete(S)),"listen"),change:o(
S=>{m+="prompt"in S?1:0,Object.keys(S).forEach(N=>r.add(Lx(N))),i={...i,...S},K(),v()},"change"),choices:o(()=>m,"choices"),flush:o(()=>{clearTimeout(x),E()},"flush"),reach:o((S,N)=>{c=S,d=N},"reach"),
answered:o((S,N)=>{u=!1,!p&&N>A&&(w(S),K()),r.size&&v()},"answered")}}o(Gv,"makeDraft");function Yx(e,t){let n=JSON.stringify([e,t.store]);return qd.has(n)||qd.set(n,Gv(t.store,t.setup)),qd.get(n)}o(Yx,
"draftFor");function Hx({ctx:e,catalog:t,models:n,full:r,settingsHere:i,onToggle:s}){let[l,c]=M(null),[d,u]=M(""),[p,f]=ta(e),m=F(null),{providers:h}=t,b=pe(()=>Rn(h),[h]),A=pe(()=>new Set(n.map(R=>cn(R.provider,
R.model))),[n]),x=l===Et||h.find(R=>R.slug===l)?l:h[0]?.slug??null,K=h.find(R=>R.slug===x)??null,w=d.trim().toLowerCase(),E=bs(h,x,w,p),v=K?K.total_models??K.models.length:0,S=w?null:x===Et?[a("b",{children:"\
Starred"},"b")]:K?[a("b",{title:K.name,children:K.name},"b"),a("span",{children:`· ${v} ${v===1?"model":"models"}`},"n")]:null,N=w?"No model matches.":x===Et?"No starred models.":t.failed?"Could not \
list the models.":t.known?"No provider is connected.":"Loading…";return g("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:[a(xs,{marks:b,onConnect:i?vo(()=>{}):null,onTab:o(
R=>{c(R),u("")},"onTab"),providers:h,tab:w?null:x}),a(As,{empty:N,full:r,groups:E,head:S,many:!0,marks:b,onChoose:o(R=>s({provider:R.provider,model:R.model}),"onChoose"),onStar:o(R=>f(cn(R.provider,R.
model)),"onStar"),picked:o(R=>A.has(cn(R.provider,R.model)),"picked"),placeholder:"Search models",query:d,search:m,setQuery:u,stars:p,withProvider:!w&&x===Et})]})}o(Hx,"ModelPanel");var Wv=80;function $a({what:e,items:t,chosen:n,savable:r,changed:i,busy:s,off:l=!1,onChoose:c,onSave:d,onDelete:u,children:p}){let[f,m]=M(null),h=`${e[0].toUpperCase()}${e.slice(1)}`,b=o(async(x,K)=>{
await d(x,K)&&m(null)},"save"),A=f===null?[n?a(q,{disabled:s||l,onClick:u,size:"sm",variant:"ghost",children:"Delete"},"delete"):null,a(q,{disabled:s||l||!r||n!==null&&!i,onClick:o(()=>n?void b(n.name,
n.id):m(""),"onClick"),size:"sm",variant:"outline",children:n?"Save changes":`Save ${e}`},"save")]:[a("input",{"aria-label":`${h} name`,autoFocus:!0,maxLength:Wv,onChange:o(x=>m(x.target.value),"onCha\
nge"),onKeyDown:o(x=>{x.key==="Enter"&&f.trim()&&!s&&!l?b(f,null):x.key==="Escape"&&m(null)},"onKeyDown"),placeholder:`${h} name`,value:f},"name"),a(q,{onClick:o(()=>m(null),"onClick"),size:"sm",variant:"\
ghost",children:"Cancel"},"cancel"),a(q,{disabled:s||l||!f.trim(),onClick:o(()=>{b(f,null)},"onClick"),size:"sm",children:"Save"},"save")];return g("div",{className:"cs-bm-bar",children:[g("select",{"\
aria-label":`Saved ${e}`,disabled:s||l,onChange:o(x=>{m(null),c(x.target.value||null)},"onChange"),value:n?.id??"",children:[a("option",{value:"",children:`Unsaved ${e}`},"none"),...t.map(x=>a("option",
{value:x.id,children:x.name},x.id))]}),p,a("span",{className:"cs-bm-grow"}),...A]})}o($a,"SavedBar");var Vx=24,Qx=o((e,t)=>e.length===t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function zv({pair:e,mark:t,provider:n,missing:r,onRemove:i}){let{name:s}=nt(e.
model);return g("span",{className:`cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",
title:"Not available",children:a(G,{name:"warning",size:12})}):a(qt,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:s}),a("button",{"aria-label":`\
Remove ${s}`,onClick:i,title:"Remove",type:"button",children:a(G,{name:"close",size:11})})]})}o(zv,"ModelChip");function Xx({ctx:e,target:t,state:n,kept:r,draft:i,catalog:s,call:l,reread:c,show:d}){let u=n.
lineups??[],{models:p,effort:f}=i,m=Ar({call:l,store:n.store,reread:c}),[h,b]=M(!1),[A,x]=M(null),K=n.lineups!==null&&n.asked>=i.alone,w=K?u.find(C=>A?C.id===A.id:Qx(C.models,p))??null:null;U(()=>{x(null),
n.asked<i.alone&&c()},[i.taken]);let E=pe(()=>Rn(s.providers),[s.providers]),v=o(C=>{let B=p.filter(T=>T.provider!==C.provider||T.model!==C.model);(B.length<p.length||p.length<Vx)&&(x({id:w?.id??null}),
r.change({models:B.length<p.length?B:[...p,C]}))},"toggle"),S=o(async(C,B)=>{let T=await m.ask(Ku,{id:B,name:C,models:p});return T&&(d({lineups:T.lineups}),x({id:T.lineup})),!!T},"save"),N=o(async()=>{
let C=await m.ask(ku,{id:w.id});C&&(d({lineups:C.lineups}),x({id:null}))},"remove"),R=o(C=>{let B=u.find(T=>T.id===C);m.forget(),x({id:B?.id??null}),B&&r.change({models:B.models})},"choose");return g(
"div",{className:"cs-bm-box cs-bm-models",children:[g("div",{className:"cs-bm-head",children:[a("h3",{children:"Models"}),a("span",{className:"cs-bm-count",children:p.length?String(p.length):null}),a(
"span",{className:"cs-bm-grow"}),a("span",{className:"cs-bm-label",id:"cs-bm-effort",children:"Effort"}),a("div",{"aria-labelledby":"cs-bm-effort",className:"cs-bm-effort",role:"radiogroup",children:Dr.
map(([C,B])=>a("button",{"aria-checked":C===f,onClick:o(()=>r.change({effort:C}),"onClick"),role:"radio",type:"button",children:B},C))})]}),g("div",{"aria-label":"Lineup",className:"cs-bm-chips",role:"\
group",children:[...p.map(C=>a(zv,{mark:E.get(C.provider)??C.provider.slice(0,1).toUpperCase(),missing:!s.available(C),onRemove:o(()=>v(C),"onRemove"),pair:C,provider:s.providers.find(B=>B.slug===C.provider)},
`${C.provider}:${C.model}`)),g(q,{"aria-expanded":h,onClick:o(()=>b(!h),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:h?"chevron-up":"add",size:12}),h?"Done":"Add models"]})]}),h?a(Hx,{catalog:s,
ctx:e,full:p.length>=Vx,models:p,onToggle:v,settingsHere:t.here}):null,a($a,{busy:m.busy,changed:w?!Qx(w.models,p):!0,chosen:w,items:u,off:!K,onChoose:R,onDelete:N,onSave:S,savable:p.length>0,what:"li\
neup"}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.problem}):null]})}o(Xx,"ModelsBox");var Fv=8e3;function Zx({state:e,kept:t,draft:n,call:r,reread:i,show:s}){let{prompts:l}=e,c=Ar({call:r,store:e.store,reread:i}),d=l.find(h=>h.id===n.prompt)??null,u=o(async(h,b)=>{let A=t.choices(),x=await c.
ask(Su,{id:b,name:h,text:n.text});return x&&(s({prompts:x.prompts}),t.choices()===A&&t.change({prompt:x.prompt})),!!x},"save"),p=o(async()=>{let{id:h}=d,b=await c.ask(Eu,{id:h});b&&(s({prompts:b.prompts}),
t.get().prompt===h&&t.change({prompt:null}))},"remove"),f=o(h=>{let b=l.find(A=>A.id===h);c.forget(),t.change(b?{prompt:b.id,text:b.text}:{prompt:null})},"choose"),m=c.problem||n.problem;return g("div",
{className:"cs-bm-box cs-bm-prompt",children:[a("textarea",{"aria-label":"Prompt",maxLength:Fv,onChange:o(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",rows:6,
value:n.text}),a($a,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:f,onDelete:p,onSave:u,savable:!!n.text.trim(),what:"prompt"}),m?a("p",{className:"cs-bm-note",role:"alert",children:m}):
null]})}o(Zx,"PromptBox");function Jx({target:e,state:t,draft:n,reread:r,runs:i}){let s=Ar({call:e.call,store:t.store,reread:r}),l=t.prompts.find(d=>d.id===n.prompt&&d.text===n.text),c=o(async()=>{let d={text:n.text,models:n.models,
effort:n.effort},u=await s.ask(Bu,{request:i.requestFor(JSON.stringify(d)),prompt:{name:l?.name??null,text:n.text},models:n.models,effort:n.effort});u?i.started(u.batch):i.refresh()},"run");return g("\
div",{className:"cs-bm-run",children:[a("div",{className:"cs-bm-bar",children:a(q,{disabled:s.busy||i.running||!i.ready||!n.text.trim()||!n.models.length,onClick:c,size:"sm",children:"Run"})}),s.problem?
a("p",{className:"cs-bm-note",role:"alert",children:s.problem}):null]})}o(Jx,"RunBox");function _x({ctx:e,target:t,state:n,reread:r,show:i,runs:s}){let l=Yx(t.key,n),c=oe(l),d=_a(t),u={call:t.call,draft:c,kept:l,reread:r,show:i,state:n};U(()=>l.reach(t.call,r)),U(()=>l.answered(n.setup,
n.asked),[l,n.setup,n.asked]),U(()=>()=>l.flush(),[l]);let p="models"in n.setup;return[a(Zx,u,"prompt"),p?a(Xx,{...u,catalog:d,ctx:e,target:t},"models"):null,p?a(Jx,{draft:c,reread:r,runs:s,state:n,target:t},
"run"):null]}o(_x,"Setup");function $x(){let e=Be(),t=ct(),n=t?.route??null;return{here:!!t&&!n,key:JSON.stringify([n?.connectionId??e.connectionId,!!t]),call:o(async(r,i={})=>{if(!t)throw new en;if(Be()!==e)throw new Error("Th\
e connection changed.");return n?P.requestProfile(n,r,i):P.request(r,i)},"call")}}o($x,"benchmarkTarget");var e0=2e3,jv="plugin.hermretro.benchmark";function t0({target:e,store:t,open:n}){let r=xe({queryKey:[j,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Ru,{store:t}),"queryFn"),refetchInterval:o(u=>u.state.
data?.batches?.some(p=>p.state==="running")?e0:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=xe({enabled:!!n,queryKey:[j,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Nu,{store:t,batch:n}),
"queryFn"),refetchInterval:o(u=>u.state.data?.batch?.state==="running"?e0:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=r.refetch,l=i.refetch,c=o(()=>{s(),n&&l()},"refresh");U(()=>typeof P.
onEvent=="function"?P.onEvent(jv,c):void 0,[s,l,n]);let d=i.data?.batch?.state;return U(()=>{d&&d!=="running"&&s()},[d,s]),{history:r,batch:i,refresh:c}}o(t0,"useWatch");var Lv=o(()=>kr().replaceAll("-","").slice(0,16),"requestId");function Yv({shell:e,target:t,state:n,reread:r,show:i,head:s}){let[l,c]=M(void 0),d=F(null),[u]=M(()=>Date.now()),p=_a(t),f=pe(()=>Rn(p.providers),
[p.providers]),{history:m,batch:h,refresh:b}=t0({target:t,store:n.store,open:l?.batch??null}),A=m.data?.ok?m.data.batches:null,x=A?.find(N=>N.state==="running")??null,K=!!A&&m.dataUpdatedAt>=u;U(()=>{
l===void 0&&K&&c(x?{batch:x.id}:null)},[l,K,x]);let w=l&&h.data?.ok&&h.data.batch.id===l.batch?h.data.batch:null,E=w&&l.run?w.runs.find(N=>N.folder===l.run):null,v={catalog:p,marks:f,store:n.store,target:t},
S=pe(()=>Wx(w?.runs??[],p),[w,p]);if(E)return a(jx,{...v,batch:w,label:S.get(E.folder),onBack:o(()=>c({batch:w.id}),"onBack"),run:E},"run");if(w)return a(zx,{...v,batch:w,labels:S,onBack:o(()=>c(null),
"onBack"),onRun:o(N=>c({batch:w.id,run:N}),"onRun"),refresh:b,reread:r},"batch");if(l){let N=h.data?.error||h.error?.message;return N?[s,a("p",{className:"cs-bm-note",role:"alert",children:N},"note"),
a(Ud,{batches:A??[],onOpen:o(R=>c({batch:R}),"onOpen")},"history")]:[s,a(ze,{quiet:!0,children:"Reading the batch…"},"wait")]}return[s,a(_x,{ctx:e.ctx,target:t,state:n,reread:r,show:i,runs:{ready:K,
running:!!x,requestFor:o(N=>(d.current?.asked!==N&&(d.current={asked:N,request:Lv()}),d.current.request),"requestFor"),started:o(N=>{d.current=null,b(),c({batch:N.id})},"started"),refresh:b}},"setup"),
a(Ud,{batches:A??[],onOpen:o(N=>c({batch:N}),"onOpen")},"history")]}o(Yv,"Views");function n0({shell:e}){let t=De(),n=$x(),r=[j,"benchmark",n.key],i=xe({queryKey:r,queryFn:o(async()=>{let l=Date.now();
return{...await n.call(wu),asked:l}},"queryFn"),refetchOnWindowFocus:!1,retry:1}),s=a(Ko,{title:"Benchmark"},"head");return i.data?.ok?a(Yv,{head:s,shell:e,target:n,state:i.data,reread:o(()=>{i.refetch()},
"reread"),show:o(l=>t.setQueryData(r,c=>c?.ok?{...c,...l}:c),"show")},`${n.key} ${i.data.store}`):i.data||i.isError?[s,a("p",{className:"cs-bm-note",role:"alert",children:i.data?.error||i.error?.message||
"The benchmark could not be read."},"note")]:[s,a(ze,{quiet:!0,children:"Reading your prompts…"},"wait")]}o(n0,"Benchmark");var r0=`
/* benchmark: the prompt box and the models box */
.cs-bm-box { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; display: flex; flex-direction: column; gap: 10px; max-width: 860px; padding: 14px 16\
px 12px; }
.cs-bm-box + .cs-bm-box { margin-top: 14px; }
.cs-bm-prompt:focus-within { border-color: var(--ui-accent); }
.cs-bm-prompt textarea { background: none; border: 0; color: var(--ui-text-primary); font: inherit; font-size: 14px; line-height: 1.55; min-height: 120px; outline: none; padding: 0; resize: vertical; \
width: 100%; }
.cs-bm-prompt textarea::placeholder, .cs-bm-bar input::placeholder { color: var(--ui-text-quaternary); }
.cs-bm-bar { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-bar select, .cs-bm-bar input { background: var(--ui-bg-quaternary); border: 1px solid transparent; border-radius: 6px; color: var(--ui-text-primary); font: inherit; font-size: 13px; height: 30p\
x; max-width: 260px; min-width: 0; padding: 0 10px; }
.cs-bm-bar input { flex: 1 1 160px; font: 12.5px ${_}; }
.cs-bm-bar select:focus-visible, .cs-bm-bar input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-grow { flex: 1; }
.cs-bm-note { color: var(--ui-text-secondary); font-size: 13px; margin: 0; }
/* the models box: its heading with the effort, the lineup's chips, the panel that adds models */
.cs-bm-head { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-head h3, .cs-bm-label { color: var(--ui-text-tertiary); font: 700 11px/1 ${_}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
.cs-bm-count { color: var(--ui-text-quaternary); font: 700 11px/1 ${_}; }
.cs-bm-effort { background: var(--ui-bg-quaternary); border-radius: 7px; display: flex; flex-wrap: wrap; padding: 2px; }
.cs-bm-effort button { appearance: none; background: transparent; border: 0; border-radius: 5px; color: var(--ui-text-tertiary); cursor: pointer; font: inherit; font-size: 12px; padding: 3px 9px; }
.cs-bm-effort button:hover { color: var(--ui-text-primary); }
.cs-bm-effort button[aria-checked='true'] { background: var(--ui-bg-secondary); box-shadow: 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); }
.cs-bm-chips { align-items: center; display: flex; flex-wrap: wrap; gap: 6px; }
.cs-bm-chip { align-items: center; background: var(--ui-bg-quaternary); border-radius: 7px; color: var(--ui-text-primary); display: inline-flex; font-size: 13px; gap: 7px; max-width: 100%; min-width: \
0; padding: 4px 4px 4px 8px; }
.cs-bm-chip-mark { align-items: center; color: var(--ui-text-tertiary); display: inline-flex; flex: none; font: 800 10px/1 var(--dt-font-sans, inherit); height: 14px; justify-content: center; min-widt\
h: 14px; }
.cs-bm-chip-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-chip.missing { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 55%, transparent); }
.cs-bm-chip.missing .cs-bm-chip-mark { color: var(--ui-yellow); }
.cs-bm-chip button { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 5px; color: var(--ui-text-quaternary); cursor: pointer; display: inline-flex; height: 20p\
x; justify-content: center; width: 20px; }
.cs-bm-chip button:hover { background: var(--ui-bg-secondary); color: var(--ui-text-primary); }
.cs-bm-panel { border: 1px solid var(--ui-stroke-tertiary); border-radius: 10px; display: flex; height: 320px; min-height: 0; overflow: hidden; }
/* running: the Run bar, then the batches run before */
.cs-bm-run { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; max-width: 860px; }
.cs-bm-state { color: var(--ui-text-tertiary); font: 700 11px/1 ${_}; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
.cs-bm-state[data-state='running'] { color: var(--ui-accent); }
.cs-bm-state[data-state='finished'] { color: var(--ui-green); }
.cs-bm-state[data-state='failed'], .cs-bm-state[data-state='interrupted'] { color: var(--ui-red); }
.cs-bm-state[data-state='stopped'] { color: var(--ui-yellow); }
.cs-bm-history { margin-top: 30px; max-width: 860px; }
.cs-bm-history ol { display: flex; flex-direction: column; gap: 2px; list-style: none; margin: 10px 0 0; padding: 0; }
.cs-bm-history button { align-items: baseline; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit;\
 font-size: 13px; gap: 10px; padding: 7px 10px; text-align: left; width: 100%; }
.cs-bm-history button:hover, .cs-bm-history li:nth-child(odd) button { background: var(--ui-bg-secondary); }
.cs-bm-history button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-history b { color: var(--ui-text-primary); font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* one batch: its head, the verdicts, a column per model, the tools */
.cs-bm-batch, .cs-bm-one { display: flex; flex-direction: column; gap: 22px; }
.cs-bm-top { align-items: center; display: flex; flex-wrap: wrap; gap: 12px; }
.cs-bm-top .cs-title { font-size: clamp(22px, 2.6cqi, 40px); }
.cs-bm-wins { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); max-width: 860px; }
.cs-bm-wins > div { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 10px; display: flex; flex-direction: column; gap: 5px; padding: 12px 14px; }
.cs-bm-wins small, .cs-bm-facts small { color: var(--ui-text-tertiary); font: 700 10.5px/1 ${_}; letter-spacing: .08em; text-transform: uppercase; }
.cs-bm-wins b { color: var(--ui-text-primary); font-size: 15px; }
.cs-bm-wins span { color: var(--ui-accent); font: 700 13px/1 ${_}; }
.cs-bm-scroll { max-width: 100%; overflow-x: auto; padding-bottom: 6px; }
.cs-bm-grid { border-collapse: separate; border-spacing: 18px 12px; margin: -12px -18px; }
.cs-bm-grid th, .cs-bm-grid td { font-weight: 400; padding: 0; text-align: left; vertical-align: middle; }
.cs-bm-grid thead th { max-width: 200px; min-width: 140px; vertical-align: top; width: 200px; }
.cs-bm-grid tbody th { white-space: nowrap; }
.cs-bm-run-col { align-items: flex-start; display: flex; flex-direction: column; gap: 6px; min-width: 0; padding-bottom: 8px; }
.cs-bm-model { color: var(--ui-text-primary); font-size: 14px; font-weight: 700; margin-top: 6px; overflow-wrap: anywhere; }
.cs-bm-by { align-items: center; color: var(--ui-text-tertiary); display: inline-flex; font-size: 12px; gap: 6px; }
.cs-bm-cell { display: flex; flex-direction: column; gap: 5px; }
.cs-bm-cell b { color: var(--ui-text-primary); font: 600 13px/1 ${_}; }
.cs-bm-cell i { background: var(--ui-stroke-secondary); border-radius: 2px; display: block; height: 3px; min-width: 2px; }
.cs-bm-cell.best b { color: var(--ui-accent); }
.cs-bm-cell.best i { background: var(--ui-accent); }
.cs-bm-tools, .cs-bm-kv { border-collapse: collapse; font-size: 12.5px; }
.cs-bm-tools caption, .cs-bm-kv caption { padding-bottom: 8px; text-align: left; }
.cs-bm-tools th, .cs-bm-tools td, .cs-bm-kv th, .cs-bm-kv td { border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-secondary); font-weight: 400; padding: 5px 18px 5px 0; text-align: \
left; white-space: nowrap; }
.cs-bm-tools thead th { border-top: 0; color: var(--ui-text-primary); font-weight: 600; }
.cs-bm-tools thead td { border-top: 0; }
.cs-bm-tools tbody th, .cs-bm-kv th { font: 12px ${_}; }
.cs-bm-tools td, .cs-bm-kv td { color: var(--ui-text-primary); font: 12px ${_}; text-align: right; }
/* one run */
.cs-bm-two { align-items: flex-start; display: grid; gap: 28px; grid-template-columns: minmax(140px, 220px) minmax(0, 1fr); max-width: 860px; }
.cs-bm-about { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.cs-bm-facts { display: grid; gap: 14px 22px; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); }
.cs-bm-facts > div { display: flex; flex-direction: column; gap: 6px; }
.cs-bm-facts b { color: var(--ui-text-primary); font: 600 20px/1 ${_}; }
.cs-bm-cols { align-items: flex-start; display: flex; flex-wrap: wrap; gap: 28px 48px; }
`;var o0={id:"benchmark",label:"Benchmark",Page:n0,css:[r0],flag:"benchmark"};var Gd=[Pb,Ug,Ix,o0];var s0=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!1}}),i0=o(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var Hv=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","css","events","listens","slots","contributes","register","flag"]),Vv=new Set(["id","label","Page","css","events","listens","slot\
s","contributes","flag"]),a0=/^[a-z][a-z0-9-]*$/,Qv=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Qo=o(e=>typeof e=="function","isFunction");function Xv(e,t=s0){let n=[],r=new Set,i={events:new Set,slots:new Set},
s=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+1}`);return}
(!a0.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!Qo(l.Page)&&u.length>0&&u.every(
m=>m?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),s.push(...l0(l,d,Hv,n,t,p).map(
m=>({...m,owner:l.id}))),!Qo(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let f=new Set;for(let m of u){let h=`${d} (tab ${m?.id})`;(!a0.test(m?.id??"")||f.has(m.id))&&n.
push(`${h}: tab id must be a unique lowercase name within the page`),Qo(m?.Page)||n.push(`${h}: a tab needs a Page component`),f.add(m?.id),s.push(...l0(m??{},h,Vv,n,t,p||m?.flag!=null).map(b=>({...b,
owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of s.filter(p=>p.kind==="events"||p.kind==="slots"))!Qv.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}.<name>" (t\
he owning page's id, a dot, a camelCase name)`):i[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),i[l].add(c);for(let{kind:l,name:c,where:d,value:u}of s)l==="listens"&&
!i.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Qo(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="contributes"&&!i.
slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(Qo))&&n.push(`${d}: contributes["${c}"] must be a list of c\
omponents`);return n}o(Xv,"pageProblems");function l0(e,t,n,r,i,s){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!="string"||!e.
label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","register"])e[c]!=null&&!Qo(e[c])&&r.push(`${t}: ${c} must be a function`);if(e.flag!=null&&
(typeof e.flag!="string"||!Object.hasOwn(i,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(i).join(", ")||"none"})`),s)for(let c of["listens","contr\
ibutes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag ships`);e.css!=null&&!(Array.
isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])for(let[d,u]of Object.entries(
e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,name:d,value:u,where:t});return l}
o(l0,"describe");function Zv(e,{events:t,slots:n}){let r=Xv(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md, "Adding to the page"`);let i=e.flatMap(s=>[{owner:s.id,item:s},...(s.tabs??[]).map(l=>({owner:s.id,item:l}))]);for(let{owner:s,item:l}of i)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,s,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,s,d));for(let{owner:s,item:l}of i)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,s)));return{pages:e,listeners:i.flatMap(({owner:s,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:s}))),registers:e.filter(s=>s.register).map(s=>s.
register)}}o(Zv,"wirePages");var zd=Zv(Gd,{events:ts,slots:$c});Nx(Gd);var c0=zd.pages,d0=o(e=>c0.find(t=>t.id===e)??null,"pageById");function u0(e,t=c0){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let i=r.tabs?.filter(n);return!i||i.length===r.tabs.length?[r]:i.length||r.Page?[{...r,tabs:i}]:[]})}o(u0,"visiblePages");var Wd=[];function p0(e){Wd.forEach(t=>t()),Wd=
[];for(let t of zd.registers)t(e);for(let{name:t,fn:n}of zd.listeners)Wd.push(ts.on(t,r=>n(r,e)))}o(p0,"startPages");var f0=`
.cs-rst-page { display: flex; flex-direction: column; gap: 8px; }
.cs-rst-head { color: var(--ui-text-tertiary); font-size: 11.5px; font-weight: 600; letter-spacing: .06em; margin: 8px 0 0; text-transform: uppercase; }
.cs-rst-card { border-radius: 8px; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-red) 40%, transparent); padding: 0 14px; }
.cs-rst-dlg { width: min(560px, calc(100vw - 32px)); }
.cs-rst-parts { display: flex; flex-direction: column; gap: 6px; list-style: none; margin: 0; padding: 0; }
.cs-rst-part { align-items: center; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; gap: 12px; padding: 9px 12px; }
.cs-rst-name { display: flex; flex: 1; flex-direction: column; min-width: 0; }
.cs-rst-name b { color: var(--ui-text-primary); font-weight: 500; }
.cs-rst-name span { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-rst-part > :last-child { flex: none; width: 140px; }
.cs-rst-cols { display: grid; gap: 16px; grid-template-columns: 1fr 1fr; }
.cs-rst-col h4 { font-size: 11.5px; letter-spacing: .06em; margin: 0 0 4px; text-transform: uppercase; }
.cs-rst-col[data-kind=delete] h4 { color: var(--ui-red); }
.cs-rst-col[data-kind=keep] h4 { color: var(--ui-green); }
.cs-rst-col ul, .cs-rst-steps { list-style: none; margin: 0; padding: 0; }
.cs-rst-col li { border-bottom: 1px dashed var(--ui-stroke-secondary); display: flex; font-size: 12.5px; justify-content: space-between; padding: 5px 2px; }
.cs-rst-col li span:last-child, .cs-rst-done dd { color: var(--ui-text-tertiary); }
.cs-rst-type { display: flex; flex-direction: column; gap: 6px; margin-top: 14px; }
.cs-rst-type > span { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-rst-type b { color: var(--ui-text-primary); }
.cs-rst-bar { background: var(--ui-bg-quaternary); border-radius: 99px; height: 4px; margin-bottom: 12px; overflow: hidden; }
.cs-rst-bar i { background: var(--ui-red); display: block; height: 100%; transition: width .3s; }
.cs-rst-steps { display: flex; flex-direction: column; gap: 8px; }
.cs-rst-steps li { align-items: center; color: var(--ui-text-tertiary); display: flex; font-size: 13px; gap: 10px; }
.cs-rst-steps li > i { border-radius: 50%; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: block; height: 13px; width: 13px; }
.cs-rst-steps li[data-state=done] { color: var(--ui-text-secondary); }
.cs-rst-steps li[data-state=done] > :first-child { color: var(--ui-green); }
.cs-rst-steps li[data-state=now] { color: var(--ui-text-primary); font-weight: 600; }
.cs-rst-done { margin: 0; }
.cs-rst-done div { border-bottom: 1px dashed var(--ui-stroke-secondary); display: flex; font-size: 12.5px; gap: 16px; justify-content: space-between; padding: 6px 2px; }
.cs-rst-done dd { margin: 0; text-align: right; }
.cs-rst-done [data-error] dd, .cs-rst-note[data-error] { color: var(--ui-red); }
.cs-rst-note { align-items: center; color: var(--ui-text-secondary); display: flex; gap: 8px; margin: 0; }
.cs-rst-foot .cs-rst-left { margin-right: auto; }
@media (max-width: 520px) { .cs-rst-cols { grid-template-columns: 1fr; } .cs-rst-part > :last-child { width: 120px; } }
`;var $r=[{id:"games",label:"Games"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"Plugin settings"},{id:"toolchain",
label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],el=Object.fromEntries($r.map(e=>[e.id,e.id==="games"?"keep":"delete"]));function Hs(e){return e?.route?.connectionId||P.activeConnectionId?.()||
"local"}o(Hs,"connectionOf");function Ld(){try{return P.state.profile?.get?.()??null}catch{return null}}o(Ld,"appProfile");var Ys="resetDone",m0=["history","logs","games","chats","settings","toolchain"],
Jv=6e5,jd=o(e=>$r.find(t=>t.id===e)?.label??e,"label");function h0(e,t={}){let n={...e},r={};for(let[l,c]of Object.entries(t))c&&(n[l]="keep",r[l]=c);let i=o((l,c,d)=>{n[l]==="delete"&&!r[c]&&(n[c]="d\
elete",r[c]=d)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio profile"),i("ga\
mes","history","Deleted with Games");let s={};return n.games==="delete"&&n.logs!=="delete"&&!r.logs&&(s.logs="Game captures go with Games"),n.chats==="delete"&&n.history!=="delete"&&!r.history&&(s.history=
"Numbered builds go with the chats"),{choices:n,forced:r,notes:s}}o(h0,"settleChoices");function Yd(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[{id:"stop",label:"\
Stopping the studio"},...m0.filter(t).map(n=>({id:n,label:jd(n)})),...t("profile")?[{id:"profile",label:jd("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Yd,"resetSteps");async function _v(e,t){
if(typeof P.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await P.deleteProfile(e.route??ve),_u(t,e.route)}o(_v,"delete\
StudioProfile");async function Fd(e,t){let n=await Gt(e,Qu,{part:t},Jv);if(!n?.ok)throw Object.assign(new Error(n?.error||`${jd(t)} could not be deleted.`),{removed:Number(n?.removed_bytes)||0,partly:!!n?.
partly});return Number(n.removed_bytes)||0}o(Fd,"backendPart");function g0(e){try{let t=e.storage.get(Ys,null);return t&&typeof t=="object"?t:null}catch{return null}}o(g0,"pendingReset");function Hd(e){
yr(e,Ys,null)}o(Hd,"forgetReset");function $v(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Hs(t)}o($v,"sameInstall");function ek(e,t){try{return e.storage.get(t,null)}catch{return null}}
o(ek,"stored");function yr(e,t,n){try{e.storage.set(t,n)}catch{}}o(yr,"remember");async function b0({ctx:e,choices:t,here:n,ambient:r,target:i,studio:s,install:l,version:c,onStep:d=o(()=>{},"onStep")}){
let u=Be(),p=Yd(t),f=new Set,m=o(()=>$r.filter(A=>!f.has(A.id)).map(A=>A.label),"kept"),h={deleted:0,kept:m(),failed:null,update:null,from:c,here:n,ambient:r,install:l},b=t.profile==="delete";for(let[
A,x]of p.entries()){d(A);try{if(x.id!=="update"&&!f.has("profile")){let K=await Zt(s);if(K.length)throw new Error(zo(K,"reset hermretro"))}if(x.id==="stop")await Fd(i,"stop");else if(m0.includes(x.id))
h.deleted+=await Fd(i,x.id);else if(x.id==="profile")await _v(s,u),f.add("profile").add("chats").add("history").add("settings"),h.kept=m(),h.ambient===ve&&(h.ambient="default"),l&&await Fd(l,"links");else if(l){
let K=ek(e,Xt);if(K&&!$v(K,l))throw new Error("Another hermretro update is unfinished. Finish it on the hermretro page first.");let w=o(E=>yr(e,Xt,{at:Date.now(),error:E,connectionId:Hs(l),profile:l.profile}),
"mark");yr(e,Ys,h),h.update=await Na({install:l,resume:!!K,studio:b?null:s,busy:o(()=>Zt(b?null:s),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>w(null),"installed"),
refused:o(()=>yr(e,Xt,null),"refused"),remember:o(E=>{yr(e,Xt,null),yr(e,br,{...E,from:c}),yr(e,Ys,{...h,update:{kind:"updated",restart:E.restart}})},"remember")}),h.update.kind==="partial"&&w(h.update.
error??null)}}catch(K){h.failed={step:x.label,error:String(K?.message??K)},h.deleted+=K?.removed??0,K?.partly&&(f.add(x.id),h.kept=m());break}x.id!=="stop"&&x.id!=="update"&&(f.add(x.id),h.kept=m())}return h.
update&&yr(e,Ys,h),h}o(b0,"runReset");var tk=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],A0="reset";function nk(e,t){let n=t[e]??{},r=n.bytes>0?pt(n.bytes):null;return e==="games"?[`${n.count??0} ${n.count===1?"game":"games"}`,
r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}o(nk,"detail");function rk({reset:e}){let{parts:t}=e.context;
return a("ul",{className:"cs-rst-parts",children:$r.map(({id:n,label:r})=>g("li",{className:"cs-rst-part",children:[g("div",{className:"cs-rst-name",children:[a("b",{children:r}),a("span",{children:[nk(
n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(fu,{"aria-label":r,disabled:!!e.forced[n],onChange:o(i=>e.choose(n,i),"onChange"),options:tk,
sizing:"equal",value:e.choices[n]})})]},n))})}o(rk,"Choose");function x0({title:e,kind:t,ids:n,parts:r,notes:i={}}){return g("div",{className:"cs-rst-col","data-kind":t,children:[a("h4",{children:e}),
a("ul",{children:n.map(s=>g("li",{children:[a("span",{children:$r.find(l=>l.id===s).label}),a("span",{children:i[s]??(r[s]?.bytes>0?pt(r[s].bytes):"")})]},s))})]})}o(x0,"Column");function ok({reset:e}){
let t=$r.map(r=>r.id),{parts:n}=e.context;return g("div",{className:"cs-rst-confirm",children:[g("div",{className:"cs-rst-cols",children:[a(x0,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]===
"delete"),parts:n}),a(x0,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),g("label",{className:"cs-rst-type",children:[g("span",{children:["Type ",a("b",{children:A0})]}),
a(ti,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(ok,"Confirm");function sk({reset:e}){return g("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",
{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>g("li",{"data-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(G,
{name:"check",size:13}):n===e.step?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(sk,"Steps");function ik(e,t,n){switch(e?.kind){case"updated":return e.restart?"Updated. R\
estart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The update needs your review on the hermretro page";case"busy":
return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}o(ik,"versionLine");function ak({reset:e}){let{summary:t}=e,
n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",pt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["Version",ik(t.update,t.from,e.version)]].filter(([,r])=>r);return a(
"dl",{className:"cs-rst-done",children:n.map(([r,i])=>g("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),a("dd",{children:i})]},r))})}o(ak,"Done");function lk(e){switch(e.
phase){case"loading":return g("p",{className:"cs-rst-note",children:[a(G,{name:"loading",size:13,spinning:!0}),"Reading what hermretro keeps…"]});case"failed":return a("p",{className:"cs-rst-note","\
data-error":"",children:e.error});case"choose":return a(rk,{reset:e});case"confirm":return a(ok,{reset:e});case"running":return a(sk,{reset:e});default:return a(ak,{reset:e})}}o(lk,"body");function ck(e){
let t=a(q,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.phase){case"choose":return[a(q,{className:"cs-rst-left",onClick:e.
deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(q,{onClick:e.confirm,size:"sm",variant:"destructive",children:"Continue"},"go")];case"confirm":return[a(q,{className:"cs-\
rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(q,{disabled:e.typed.trim().toLowerCase()!==A0,onClick:e.run,size:"sm",variant:"destructive",children:"Reset"},"go")];case"\
running":return[];case"done":return[t,a(q,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"Reload & restart gateway"},"restart")];default:
return[t]}}o(ck,"footer");var dk={running:"Resetting hermretro",done:"hermretro is reset"};function y0({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.summary?.failed;return a(_t,{open:e.phase!==
"closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:g($t,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(Tt,{children:a(Ot,{children:n?"The reset stopped":dk[e.phase]??"Fact\
ory reset hermretro"})}),lk(e),a(Pt,{className:"cs-rst-foot",children:ck(e)})]})})}o(y0,"ResetDialog");var uk="No studio profile",pk="Not made by hermretro";async function Vd(e,t){let r=(typeof P.profileRoutes=="function"?await P.profileRoutes()??[]:[]).find(i=>Ge(i)===e&&(i.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Vd,"profileOn");async function w0(e,t,n=[]){let i=(typeof P.profileRoutes=="function"?await P.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Ge),
s=[...new Set([ve,t,...i].filter(l=>l&&!n.includes(l)))];for(let l of s){let c=await Vd(l,e);if(c)try{let d=await Gt(c,xt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(w0,"\
statusOn");async function v0(e){let t;try{t=await Gt(e,pl,{},12e4)}catch(n){throw le(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(v0,"readPlan");async function fk(){let e=Hs({route:null}),t=Ld(),n=await w0(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:i}=n,s=r.profile?.studio??{},l=!!(r.profile?.is_studio||s.exists&&s.ours&&s.installed),c=l?i.profile===ve?i:await Vd(ve,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??i,u=await v0(d),p=!l&&!!s.exists;if(c&&!u.parts.profile?.ours){let K=await w0(e,t,[ve]);if(!K)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,p=!0,{status:r,answered:i}=K,d=i,u=await v0(d)}let f=r.plugin?.installed_in??null,m=f?.linked?null:f?.profile??null,h=m?await Vd(m,e):null;if(m&&
!h)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let b=h?await Gt(h,pl,{},12e4).then(K=>!!K?.ok,()=>!1):!1,A=c?null:p?pk:uk,x=!!f?.linked||f?.profile===
ve;return{here:e,ambient:t,target:d,studio:c,install:h,version:r.plugin?.version??null,parts:u.parts,locked:{chats:A,profile:A??(x?"hermretro is installed here":u.parts.profile?.holds?"Holds your game\
s":typeof P.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:u.parts.toolchain?.custom?"A folder you chose":null}}}o(fk,"readContext");
function k0(e){let t=De(),[n,r]=M(()=>{let x=g0(e);return x?{phase:"done",summary:x}:{phase:"closed"}}),[i,s]=M(el),[l,c]=M(!1),[d,u]=M(""),p=n.context??null,f=h0(i,p?.locked);U(()=>{if(n.phase!=="loa\
ding")return;let x=!0;return fk().then(K=>x&&r({phase:"choose",context:K}),K=>x&&r({phase:"failed",error:String(K?.message??K)})),()=>{x=!1}},[n.phase]);let m=n.phase==="done"&&n.summary?.update?.kind===
"updated";U(()=>{if(!m||n.version)return;let x=n.summary?.install;x&&Gt(x,xt,{sync:!1},6e4).then(K=>K?.plugin?.version&&r(w=>({...w,version:K.plugin.version})),()=>{})},[m]);let h=o(async()=>{let x=Yd(
f.choices);r(w=>({...w,phase:"running",steps:x,step:0})),jt(!0);let K;try{K=await b0({ctx:e,choices:f.choices,...p,onStep:o(w=>r(E=>({...E,step:w})),"onStep")})}finally{jt(!1),f.choices.toolchain==="d\
elete"&&t.resetQueries({queryKey:Nr})}r(w=>({...w,phase:"done",summary:K}))},"run"),b=o(()=>{n.phase!=="running"&&(Hd(e),s(el),u(""),r({phase:"closed"}))},"close"),A=o(async()=>{c(!0);try{let x=n.summary?.
here??n.context?.here,K=n.summary?.ambient??n.context?.ambient;if(x&&Hs({route:null})!==x||K&&Ld()!==K)throw new Error("Hermes is on another connection now.");await P.restartGateway()!==!1&&(Hd(e),await Sa())}catch(x){
P.notify({kind:"error",message:`The gateway did not restart: ${String(x?.message??x)}`})}finally{c(!1)}},"restart");return{...n,choices:f.choices,forced:f.forced,notes:f.notes,typed:d,type:u,choose:o(
(x,K)=>s(w=>({...w,[x]:K})),"choose"),deleteAll:o(()=>s(Object.fromEntries(Object.keys(el).map(x=>[x,"delete"]))),"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(()=>r(x=>({...x,phase:"\
confirm"})),"confirm"),back:o(()=>{u(""),r(x=>({...x,phase:"choose"}))},"back"),close:b,run:o(()=>{h()},"run"),canRestart:typeof P.restartGateway=="function",restarting:l,restart:o(()=>{A()},"restart")}}
o(k0,"useReset");function K0({ctx:e}){let t=k0(e);return g("div",{className:"cs-rst-page",children:[a("style",{children:f0}),a(wd,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(lu,{title:"Factory reset",action:a(q,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(y0,{reset:t})]})}o(K0,"SettingsPage");var E0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASsAAAFUCAYAAAB80BqgAACvQUlEQVR4nO39245lS3bm+YVHxN55TmaSTCaTWaoSUI8gQPfq","ggqtrlapBaEBPYAE6CWoC/Vj9AsIaEGFLqABAf0M6vu6KECiwEoeM5knMjN37HBhOP3\
n/MfYc/khzoc1gAVfvuacNu0w7LNv","DBtmdvFf/9f/x6///d///f/i5z//+X/z6NGjH11cXDy+uLh49Pjx40eXl5dXn/nf3/l88cUXj377298++ta3vvVo5GJ+fPTo","6cXFxY8eP3782Zdffnn1/Hz+4R/+4dHnn38urS8uLi5+cnFx8Wweef78+dPnz5//6MmTJ\
589f/78i8ePH//kyy+/fPbkyZPL","58+fz/VHT548mb8Xjx8/fvrs2bMfffbZZ5/N+ydNMmnPvdd5uXovmbyMTDpz39OnTx/95je/uSmf+/199uzZC2ldv3/+/eLZ","s2c/efz48bPPP//8ctIYUc6578mTJxd///d//3Tq8Wtf+9qU6So9aahHz8z3ua5enjx58uw\
fi/OP5Zlr85myyst8pKl91NXI","3Dv1I//q5xvf+MbFb3/726u8PXr06LPWz5MnT754/vz5Ty4vL5/Ny6eO5pl5R+v4us2uPtWPSeMb3/jGvHdU4enl5eXVO9Tr","yOjL17/+9Zv8Vp98plzabvTh8vLySlceP358Odd/97vfPfrss89eaN/IxbNnz670aXRw6mHun\
7w9ffr0qnxPnz4dvbtUnuuy","3zw7dTPPTvmfPXt2pY9ffPHFs6997WuX9EgbKoN2ffr06cVU3ePHj3/07Nmzz3afmTr+4osvrvTnun88ffr06Y9+97vffTb1","Mm22ynV1/6NHj549fTpV+o/5bX3N/ddpXUxiX3zxxY+eP39+1bbSSn3etNn0ya997Wu9/sWXX35\
5VddTNfRs7tN3rtvx+fSB","3/72t4MVP/nhD3/4229961t//t/9d//33z16C3LxX/6X/7t/+fOf//y//cY3vvG//Pzzz7++lWkUaBTkutGvlG5+GxmworwD","KE+fTlvdVODVc9MInr1u7OejMJP2l19+efH8+fOrZ64b4/kAlfeMss075trvfve7i88+++zxfJ9rU\
9kaop2WQrUz+U2lTyNo","kD47/88759npfDoIcLy8vHz+xRdfXE65dCxpzn2jdM+ePbt48uTJ42sQuir33DdpzG+Tb/dfK/nV9ef/KFdK6TPvlA7wCIDf","5MFHvSvzyLxn0pn3TB2Ofrp2/d6b90/de5+8qt8RbThlAWjX7XjzfaraO6Q/Qo/aXjqdeyddAHmtMze\
6ot20+VyXXvX5yy+/","fDxp0L3kaxTtnyrmWicAwAw0l5eXV+2mTaa9p03m+tTh3GsAAR5pv6skR0fnunQNTtdteZUHADPvK6ipq7TPgMNl2/YiYDU6","+vd///dXz33961+/+N3vfvdYGvSgYDWfeUbeRjfUN+Xb4Ob7yPW9X/zud7/7yc9//vPfPn369P/7ox/96\
P/y3//3/8//3zTJ","ozcsT3/1q1/9888+++yfP3ny5OuTn3YWHZFiTqbn+3wwLMCg45dJaNi5Z5jIdWGvAGc+o1AU5rpyHw8QlZlhOhSiI5C0OzK7","V34otI7gmSoUxZW2/LpPJ528TxpR8JtOOEA1nWneP528nfOXv/zl1d/530gsj2FFN/VCOUaZymQKsPK5Bxe\
jZjs/oNyinq8B","+oVOjqGVec59UxeAYv4aOOjJFnmYezBaZQFyHViU/fr7VWe+qpw8N3/lo+LZ+V0bXYP05Pex9m15fJcX9XWdh8dzz+QdOIVJ","XX3Kaufv3/3d393k03X6OeXRP7THNYt7gcWmfa4Una5dpq3nY9CY95Xpy4t7/T/pTHup0/ahGWDb72oVjHj/l\
19++eRrX/va","v/jBD37w7C/+4i8e/fSnP/0nE+cNy+PPPvvsT588efLjL774YnjqVaE13HQyQDUyDRfT5QWFUTkqgjL6fRq8DGtXvor/5je/","Wer8AuAU5DyngrGMAQ2djiJoRCyvIyWmgkntDxOMAmvASV8djAIAY+zsmg1e/V5gBhzz3nk/UFQHytn68X1knmH\
eXJteN2lN","uspfcJIvwKM+dfwpYweDKZPOtsFirgOqMlt141NGXcBVBp1kvisDM3FEfY2oF6DWDqt9ABQdZC4qb/WojLh5k4/W2+RJHtWj","8ldH6M/cP7ou/8o8OqK+9Zl5bt7HpUEP1FGff3rdFvN3m8LKscsjPeacdNSpd+nTAHx00kBl4Cpj++KLL8aGffKd7\
3znCnzf","llz5mS4uLj4zMk/GjC7TAFCbAqgcijGNoyEwBY1e34wRSmNJCzAWyVWwd/qd4qsgTE+F+1vzrqYFJaPsQA/LkrcCLiAAfDq1","3+s/ACxlX+qrygPkKeqUlRJ6pgpXFjbPM8+mXTAgnW/77CryVTb0q1/96qbNW2fTrpS3zLadHMhrB4MHxVe/9ReOzPv\
aIWKK","3Pwty5p7paUuyny1PcY1AnSBWMEau3DduwrG9WnWL9jBetLhA51ngJH6UeYOyHVHbKZJpEHfMKLPMmj7W2Zn0CbKOPU9z899","097Y2BZtpg3p/DxLf9zXPLwtGZr9eHeGmoEKX/9CO4ZCtdLmOqc6BQIEv/71r19omDIyisSEAm7yw9dklDHK1XdTBRupC\
cv/","5J7SdYrWkRto+1uKXKYwMmVT5l1n8dfdjKJNb7MD1/uOmk2l8SPDRr0DazthVrwApvOO+qVq8k9dK4dn3Ff/SQeLKjPd6GBh","pK7yM6cw1M2m5z3f+c53buq1g4Qy7cFAp9ssDONV71vKWNT9HpDq6thtU6BoPxoZ8K/JWTNVmj7Vr23FfBlWNu1uAqYTTt4\
/","AqRYHQOQ8zFY9VOzvOapeqivUfqDH4/ektw4QnUaAo1HuaZStlmiECoWsKnQzVCYJzpmlQ+db2XoBFhNWVv9YOMjKJuoz0MD","KWP9bW1Qecns0NVv47yUf88qMyXTseZDMUrHlQc4MLWHkWAt5MgfUoUvVa+Tt/5FAHE04slHmU6BQdrtmOrL70ZaZdSGTFNl",
"mHcYeJpP5S7zkl9lnjbbeqZzMn2bxw5gAEd+6HYd3oCs4F9W5X9gQScMosAJsxzx/jJCOodVGRy9n4nacnYAHT3R5s8zABUI","seK2cftB62jy/P3vf/+FNigQ6//1s0lPm8jHtW6O4vzov/qv/g9fmel4EzJO1atSASYjlwbQCTVO0b4jl/urPPX3zDMqCDho","H\
CDQxtr+LKajyjNbVT8IBdBQcw9fkjQ0qA7SkbrMrL6czprUOcw3Me8YYJPvmsz1oZRFeL7mgk5eBjGiDkbJ6vCvedY2UI6y","B87kmkUjfGxlBtJT9oJodWCuzcd7O1DolMxUoFS/nHcAQYBbXdKu0tCeOnD1c/v+Cvx7cNWWBd2ayfMephdQcU29zbvGUpA3","6QI\
g/ar+s80Eh8HKP2sC6GvHzvJ+eV0fHQS0nfcblApcJRAAtmAk323/zaT06+u+OwWcEJU/nXCRqZJHb1hGm38yMS1HDdjp","dXZzM68TdoZKBzEiqBROPgrme5V1pA1gFNShWsEafEbbsg/SfJeee3/9SlXk7RfQMTGvMqaONBQEy9r2vY+yteOO1J/hO7Bn","Hk8dT\
Hm1i5FQvnRKbLR03WgI8Oe60d5kw9w7IyhHNwU1oPAD1UFfP82IUJN2HIDh/5rb8tXBYIDCzKPZPIBZ349Oq76nHL/4","xS9unMLYkkkJ+lSw9o6253TmMomaZS2r9tL+805ssW1Sfam51T6jv00/kd9J73vf+95JF8fFdT9o3wCILRO9r7XSawWh3Y9a","LyUG133\
qsx239yZlpiuvArw+//zzL2tOadA9Elc00nSkVqYK1ak4krdjeVdK7XP09sgHg91oeKzhyPTZfgUKXKZQ88jIWZCp","o70spmxKB9/11HwBKApefwUF6Gxl67mTE97Z8mFhFBdbqonUiQFAhWHWD9k2rOknLSzRuwvE4s1G6qvsSK/T7DToX9sEM6E7","WE7NWB1x8\
jlguX1P7bDS7fvLXsS2qXf5YfIZQLAxYMdS0I6tzw6+6tUA0MmFgrc6anteLqIw+lcWv/sGi6ATBvpYB7r5DUhW","98u8lLeft+2zmtnAv8CsFLKjQCsNRW2lGdkAVj8Uvd/39HHNSUqokjo6G33amSiYmav6iOR5O68pkpG7rAoz0qDSvA72fMF8","qFIwK43aBRI\
gOUIRvW93RMpTc8V9NUk740URsTQxXlgENtxYoU4c1BQrgzVQFDTVo3fVXNd+zX/bvuZGHdLz++RtymQGuLN0","ZazKXIDjf8Gg1LlyABDtCpzryNbhsbaWq3qojdQFQNCmfInz++iMSYOyoZroBUnt1sFIHjabex6/oDYq8xG9b4WJWWP1XpZa","pluwal7L5AC8d\
7xNGWb1xxO6UIrY0by+ng1o7YyUuv6oOvZMh7tPI7cRVaQRukFvjbWpImrIzjqpYCMvE0oD18TixNTwnOTt","yHvEcb2mzQjGph63T2/EyK3O6g/gw2J6ehbIGSmPTHYAtNlK66cdFEPSiSlt2UZj7ApS0vVcO5V62ZMSHURGOnvZODW/Sa/h","Jd5d8BDCwPRRB+p\
Hx6yLQkhO8499dqBsPUz6A6at45rI8m7wAVzVD3UAXCaOkc5Xd9q36ut6nEFFug3HKUPXT7SfesZwC0h1","G9CTmp7qsG23+8bbkFkf86ezlmsiUzsNzXlYn8QUQlxNnX2Uge9DgWpuqLwi/C6o9xMdsD6S+l0mPfnpyEPK/Oqk1IAFG6ap","ka0A0XTb+KXGRkdKL\
t9Mhe2wHCkoFdyNlnsio2WkLABM+xyZC5hGO690KD4lLrhuR3zrqUC6AVp+yxal2XpoXXhGfZUl0aGG","NlSv1CUgUSfaRXvJi7JjqwbHkTLrMmc+McBYPSyYVv+8Sx5GtMPcj33VNVEmur9/cV2+DiLyPLpX3179jNKoO0B7ixETM8aE","r392pAOiuuuSprchj7e\
DrJVjdKz5RGFqchWBjyKYhSVwNt63gCr8b/7mb076zDrVXnqLUdW03O/cMzNHDtQj5sCk0hnKUDox","II86Vum0TkKJ1PP2afQDdOtPpEwjOmpn0ijUEbsZ2QqpDgGSTtigzPpoWh51yvQBLNvnqbPU5K8ulZF1iU/DTrQBUC/ojhTo","faRdU7ODU1kq/W69lclqD\
/rcdth9SH7oA1DYg506q7/tyIS8XEto5i8TuvoPUPWBMuhOStAdAF323tnU9pH5DNBd52Ey/OQ1","fG71f80q9as1YaXrMlonXOOgti9CpRc0apZBbb6Xmli742wwmXu//e1vX1WuUclsj9FpC4U2sqj87Tvpe7A+CqyB66xspPjc","w5e1fXFGQLS6ZlkBS6cZ2T4\
krHTnuZMaZTk1v7afUL5av74bjYUZSBeLrvmobO3gyq89Cqh8SgUL75Zef6ND8lyz1b01AeuP","qrnsOWCi/PJX1tcwh9a9NqbfrWtgPGbcZnfAGaDrV9pwdKbhHnsALeirZ+35eRZTb1DZfib1QnfV0W6LsshOIOnnxYXO8BtE","fvnLX37+q1/96l/823/7v597X\
ujAu6/twXJZQbNgfHb9+Mm///f/7p+myR89mgr6x1Xi//l//m/+w9OnT//lb3/72xszsPS1","tu9mN1Z91+wpjZ705nrDASjjAFB3P5jPTDt32QLlwsTQ9kmTQ5IC67D1uVWZAZwlDu4pC5BefV3eKe/bPNEpjZSiwussrc9B","Op0ZnbqQD6N0/W8GizIg9QEY1VV\
NJL97pjFPZQra6sj5rWNsZtJo8Jqxm2Eog7TbkdRJO1jrqKbLuCR0cLo5bakz1Sxtvdd/","U3CQfn1BnUwBZB0sOnu7daxOb32h+m7gN3AXLIBOTfC6RDrIfR7HtnI2DKX9YQON9upkDN3oRIMBDOjWFVBWPNd+/etf/+43","v/nNn3/22WdX2wtp/+pvdWIz87iCZ\
teH2RLnKjph/p9dQL71rW89++53v/uTf/fv/h+/ufjP/rP/9RVYzcLEPVOkQkrjSwON","8AWFjowdxSgRU1DD18+gYhtf451lC/WpACIVfdTZKY6GoQw6JJAoqFYBAXN9JpQGCMrP3M9EsaXJ/F+abqQD0t7VWSgAVVNW","J8MaOirKRzvI7jAdxQvQysw8aHxdR3J\
gjEWZHS4bkbZOIVq/rEVHVYb9vX7PMsTtPAdYwmK0Tzt5BzL10XV27TTaA6Boq3ZW","faMdrZ2v7AUglLEUwNt2k0YHOf2gA8bz+Irrf2qbFqz0lQ4S2lS8nn3GvLP6uK2nMqGaybPtk+2N9NkO8tui6O/SvG77QdGr","Pbymin7961/Plkw/+e53v/unf/iHf/j/v\
mr5o05LqZgHnfZV2RWKpVO0sLWtNTCzC0sBbI3NkR5lqRPcc/OumaLtLEYZ4qbz","DcHwW/0FZYXSMDKpByO9Dq288imoUbmq/DoqltOJBs/UFOg722nUeX1ke9ZSnXlWnVeplBW4qMdOh6vDSQOb2TqwR2V1Y9JB","Gt61d6noqL3bpyZ8/UhmeelCR3UmTJmHwU2\
HbJ7VJzZtQJBn7UHn6sPpTLX81WXhWtuuDmyDvIG2PqdOzjy//r/10HptHpWv","fjjtxRSd/zvjr99pt+axwFg95rNShupmg547gJQRsnauB/h5+F9cm35X13/zm9/8z37xi1/8377+9a//n65eMmITr1YEICtF","PEXv6svpqAHwal4VnTUSlK1Ttx0SIxO0WadmE\
boR720sjVFwoRi+S7tmyYgONyvWa4Ipczfqkxdlb+ctw2k8E9kjTs21bRpR","MO0F9DqzVSf2djyb2doO5/luQOj6OvU0EdWdeClL0kHr4Pe/Z+ShM4p27sBCa4LWxyKvnaWrP9NvOrE6wrgmPVv2tN17f8Fi","L8IGtF1b2IkGerwZFF3X7vSxOuiZDvQ1Ob/MzKp\
n6iemL9vE8i7AoX8BtM3UWDW2iqKX1U2yB8e2AV3YltjGl+lT8nB9fTZX","eDKfZ8+ePfnGN77x9W9+85t/8stf/vJrj3U2a9y2uaHCjYK+t6E9q9AQc/43NVr03oUvm9BYmFx9BmbiqqzYgOcaJa5T1oxt","+VBuaTcPexQv2yqQzTuZeAX1rmOkyDWpylB1xPoy6\
p+a+4e2e5cyNgaOYMJlDupRFHwBULjDMEXxR/VDdWTdPp+Wq/e7R1k6","aHSjvoKasgO2vd6ukxbWJLqvg1/ZvbIWpOXLoIatu0+egTFp++8AVPpVn5XBVfnbfzrgtY4L7t0CugB9uSya+iSVRx36NJ5P","+US/j8hH+5R8bOsISOlz9MjAViAr0TEIVj/dr3/5rXV\
9rStf+/LLL390tTtgqegUog+qpJpZpdMaD+X1MhUo/sO9Zo/aIVH6","KnYrwr38RMwZSqXTaRymCv+DCu+yg7IUDUbBKLbIapXfpRaeN2LrKEC7fiiBgu6hlBS0I5+0dBZ1qvNuRQSyBXVg1Nmb+hiq","XOpifrdLAnAD+tpa23F2UyoLY4F+l0oZFLA7gxcdK7Mo6\
AGzdlDMVVspD6a2TeGyoj14GCSrOzWX2rGxswJeWbm64vsxo8pq","UQd7sqIkQHkAxPRD28p49nnMXO3SYOyWqRZOLSDPd31uQUI5AXGJAj328bz0seLqjPbDVBEEH7P53b9OW133kSfXe+796QSF","3jTA7Bs0tGw+3/3ud1+wues3aoW3E9TEUnEdpXallcIWpNz\
XvLUCa2LoxF0f1S15VUAbhGI2AI7SYiSlwzoQ31MVGiC3HuTb","LgntVPUnlB5X2bCH1g/RgdQ9qc9MR1XnnQDoBETT7qjKRFPu0YcyInnkFAd80uCDMCmhbAVtv20mv1ls/SWNZeuIvwFKu3Tg","3ANhAamALQ97AqaTEfU7SaNugfGhVt+VQThInehjxtqKqDO+B\
XnpPg+7wQ5/9rOfvQAe1dFtGR0RhQr9NLBoYyC2TUG6qI9v","Jt72bL3VRKaLgz3d0QIhusaUqwXTcyjGC4WYhyZ+5Kc//emj3//93/9KJ+KENOqN8Bl0yYDKLoNQKAqDKnZ6tH6z3UDtkGV+","rYCaI8R9fEjSbnhBWYZ0ONEBTTtaAVbYgfdikmYDd10UlJtOG7r\
1WP/Esu+/cl87v3bpkhoDSp9tZ8b8tKuOWwX1bP0o7egF","2wGtsuaCawHbdQyFLrXOKXCn6aXZwFdtiokelbfpHQFlB5R2zKZVAAUUBT4dmM9MndFNs70d4OlJdXiX5fL6/q4tVac1P9tX","gFsBvPWub1YHN/utYLh1o3TlQO+rfhFlElKi3ypHZ0iv+/rjqzirJ\
0+e/MvxxNdhaqfIYVg6mwLWXu0UcCk7gOso2EpSuBZi","O4zrfJbmHpFPVUjzceq33VnftWyF2Pl76PX9f0fCo+tbdvp7NN7p3SV35f+hz98ld6X/0Po5lf8OEKc658vktwP1fdK76/5t","xTS/ZaUFxPbdzijXXQBcrYfc2zZt1grk64JqHGQnrK7dOl/+5je/+Y9\
XkNyMlZb9/Oc/v/oMVd0NU8ZwNMLX7OhuinxORp7K","9v/cJs3PKeAqOPWZjpLvkzw0Pw8Fm7vuf1XwetPg81B5aPq7s285dW33jVPvvy3to8F1///8jvwdvbNyql81/52x3f7ngkwZ","qDx2YmBParFMihkjfuM+qNVRrLl6n4yUEnvRbIE6YDWR5b/3e7/3FdRuR\
Pi+Jp2GHjSAsjNxzVRNiaNKPTJ3ajbe1nAbpI4U","403KXcr6UHB5KPM6eudD7n8ok7vr+Tcle3B6mWe3vG8s/GXkyHWwhdVT/9MelOpTbn882uamPmZEyDNcULCn7prtbrm6v8gJ","0diSDckfP9awrf0ydnJ9HV7AZHStvheFrYyjsT6tI0p7yv9wHwXdDsL3TR4\
KVm/a7LorvbdtBr5pOTVIvq78bjPxTQ8ulwf3","3+b+ACx8jY2/bFQAEBoRzM1va2a2+3zBgsbsNcwBWYIN/FXbhfO00/KldPxHIzO7Mc7mcbr/0R/90QurzbtERVp8WXuGip/L","fXVgcnybkagzuuB1inG9DmXccpcP41XNnv38BulTDPBl5U37jF7FRLmPvGr6p\
+rb5y7wvU/7VQzkI9tdclse71tPF4mF3JNK","I9vnu6XO+IZSyOP4nsyGu4efymG6yI3vjfo3CQZ4uHmOgobn//GPi/WED4Dsysxka3bansOsG4nZdXC2a5lE5/+9Ql8FFWwq","KkQGeqBET4ot+/F9OwP7t413H+V62Y7/ppnA9rHdNgq/jLxvTOZNyhEwnHJ+v4r\
ZeJc8xOG+B/T7+BifZBb9vkxX3dQvtGPM","atrpx90TTRwVC8vMJDDSv1lpZVadXe/+WJ3Ew8gEmF+dremiKeM6t+YG08jzv/Pbxo8FkBpQp7LF3jT2qRXazHU6VkMdmXVH","DbcV4XWbd4152Y19nzzdJa+b2bzu9z1UHpq/h97/kPzvTl8Wciofp67fV07FLt12f\
ctt+byt/rauHrHxHTzsN/cjHuqurGg+","WNNMuO09vEb4nLqVUl1CDXHyjmKG/NfCsLvpFSg2tGD7k0SDd1HjANb8nfP6xgFvhwEvqN27xSLaxtgo5NEylCMAOjKTfL+L","9r4sOPh75KDf975Jed0+rHftQ3qTYDWylyK9a5/i6zCjL6L7Ddo+Zcmc+h8oNBaLf7l\
BnXbMIEy59uN51oLornLxDoSnltt8","H9LjgA/Ehex1j1dg1a142wlFLCuI9UPju5oXDOsaH9YAloIVgIqQI13KYtagEbPs1DKsXdkqRsUXuY9o/6sq131o+33v3Q3d","SPeauq+Sn4eC06s6yF9VXub9zJWHmD1vSh7aHq/DQX+bf/OUP7cEpLN9NckAzdbH6atm/\
QuG3WNuu1eKJd0/DeGZ9wyGSG8v","++ricCRq5MpnhV3VIdZlGX2RRPmwBh0nrAGV25T7aEW6zrrDGJpBinmfwLcdZdxrb6qz3WYCnlLKAm1Z5Kn8bnlVU/ehYPiu","mdeWbVacys9mwqfkbbDhNykX92zPAhY2BfBr/hWsyrY8I8SgjvSu2pj7/O6ZLvrWd/m4gCZ\
BWGp6Fp9mW+MXnGYcZt22BbrV","cT73ju06MVgDWGMedn3QUQR630Xhtt2tQ96mSEcKe8pkfJ1y3/RO3VdGsJcl3Cf9D71zvQ6hM1t3jnTg6P+Hyl16eN/n7zPQ","PNQnd3HP+7fbpAHZZvXrq3bf3qmibhusqjvG1toR0d7Qpq7RHemaR+/vbhebZT1llnXVcxcH7\
wIUjOxvNKbhANaYhHPfoOZ8","Zm3hXmcGKY9MuL7rqDHa2Eej5uv2UZySUw72nd8jH0JjSjaY35X/hzLFVzVT3jdw3K6Fo/pv2+w1bQ9dTvM65FX8mq/DR3lx","sNXTSMEes2r7nwJDa/kaO8nFM/87+Nd7ujB/7y7RdqwltQHrZp2ozHaasZ1mU++iMOSbUIb5O07\
3+T6ZmhgNVJCJCHnraEML","Vcw283alqYjasrV379PA9/URKf9D7t/vaTpj9/t+BE53KfZ9zcROCZ9K4771dOo998nP0TtPAXzZ0m3m9G111jSP2uvIrXAb","87qrfA8Bk/vc+9DlS89PzFb3+U00qssFK5+Shb5j+lrDFaS31/gZEFoWIKmv85GVEMlvgapLdK5YV\
2cAOvIcMSsKNcKMmf+H","VVmqM9+HbXUaVIaBXANJUcWagB0JWqmlmXXKFejaSJWdVn87Je00r+ovuguIXscoeldarfueuvOy7zplhj0ExBr4e6rd+9up","/PTdp8r/UDP7PmW5DVhPyX3vfZ064f/tex5pH9qyl8h0cOkZCX43UB7NzGNY0uxn9LJ76XE52e7pKu0\
Bl7k4jMhOkd0cjbBB","Zbi7ANqkbu4ZH5bZw+6qwMREN4HZTGvOfkmVje4qonbzVtA+e/T3to60G2EzhyOlAe6CZnv/bfIyfpNdtqN0mtcOEvueBt6d","ylcHjNsUeefrFIjdh/3ssml/8Xh3zf49ZAA40peHpPuy950q623XX1aeH9SXPt19uADNkT7Qg+402jz2f\
AH+2C6v22l2jyzL","coojLDfPj9gMcOTpmGuzgdeEIYzDfIDH1sF1lO+dFrEb9ipbtjMNmw0xTbrQscFgm4UdoX9H4d2R9vO7oaRzm+yR+TaKLd27","zM/bGMGryi7XKYZ1Vx73tVP+ndfZoaRzlxlz1JmO7n3Z97wLOQWYD83jxR2MqAJ89t5td1kXtSxq5nVDzG5\
o0LMYd16x+84+","sqwM/CVJc30IzdXuv/NlHOGzjGYYjswM6nWHybk2wNZZwh4F76U1E7vhnQxZg9gQ/m1bq4xtAm6fRgHtqGKKyl0i4LpnCpzy","alRnCjdwVp7lAWirqy5bqEL432Aw9+5dNqW3gbmr2DWsAcS7lM0yKOUYxtxZSKNXtwHejlJl7V7otpztKNq4M\
eX3v7xrt71Q","torvnnnehnTcE3Shrod2pLb5/CZt9dCOQ3d2O+1VGOreLpym8e/q1Fs4laW3p+r73TuOzN8vk1/lQSIaOFm9PsVo21/l7yjg","WVrbd9QBhI40Yt2+V+7jp+qGg33fdtZ7vn3iKp15+YDVJDYmHFAqMMmI9T8KzAZF7apcYjKs+XOPQqosB6VuRnN\
fYbLu2QwN","A2wobeNLWhmN+ShblGZtd//7riH3jhFtELOsjfBlRuqsfhfpr3xVrvnrPL7JD0DdnbZBuDNbqwN7v3T6XP2TwGhE3npCirrs","ZAll6wgqPaCoXulSz5fbkysFqf4tAKmzbr8LjPd2I54Zsb2w+7qpXAfVbstMd2p1bH9vwdB7Lfrdx5v13sYj7WtDK\
D7LCT5+","l7e5bqncXWClXo9Ci/b9+nm3ftnSAf9o4OgGnNpNX6jvuoOudtX+BsSrPdinEmxhPFvB2HObwlt93cLW869hbCtBVC5l6Gm3","7QRHZttD5BSNnfeV+TXGo1KTdQJcdcwB745syjIxZRqbQlL6MouCkPw4ctw9U2cF8d2wBS55d/rzgPx0BAqA4U1HLAu\
Zckz7","2XO+naEKW5YlLbO689ukU/Ni0msHLCDwSSi7wYSuTEebvOtsnT2a+u3yq4JWGXx/l2/tWUajw+1dAKzSmHvloQy1ddvBbDPg","lt/AWCY8dW/n3e6i6dODQXtwSafyL7OouAuCRwcc4NEzGm9zPUjjLtn5rCOd7vh/6sgJ61h7zbweUKG+6gLqwS/6UNv7B\
qwo","0nTUkfFf/fVf//XVdjDW9bSDjWBdE8kOyPpyAAUM91YZClBT4mXkNmqu0lRSF1C2QWoOlPm0A3WkqHlGafbCTaP9DgNR+erC","MWgdcTvCVjn73qlPu7n2lGBK1Chg67bKCsqGWhcd4caH2QNIayY1fq6mGUXb211rD3kYvcGEeghHTaayS3VsCr1/297aerd\
X","TRLpyKt8yjOwYrK4RncA6Y4laro1bQag5v8BFQv8C9zY8e7oR6Dy+Loe1PWkPWWatHuYh/asVP86MJ0yZ9VjgzjrXuhAUkbY","g2f3ljDdt70m517BMsKHdbM8SEOouOkAf/AHf3D1wF/+5V9esazapYPkA2YUgbK1sP3UZkX9/A5AytIeIqdGjzbs9p1sml2l",
"1kCdIan/SPlsW4H1dM0TP1Q7SJkjttcOSXl7DmBH6Y7i2Bif1cziHt3TZVLyCthb/zWR1Ed/a/lrUnXwMuioh522NEYwSQy1","Zq4yM2/NQum4/nItNB8FZu3SwaMdo+yQ3hXo2g7YF0DuQFOXB/2mS9M+A8iYp3Lz5Wz2Km+TxvSxOpoLDiP+6nfYmIM55HG3","7\
ykL5mjZi7+1fuj3PrCjy3S0dcvXNux1OsVnViID9AqsV3FWI3W+jhKN/O3f/u3VZyLTKftUuJ0WZHpPbVYhaj5BT6No/TQv","I33fkTgIdPI7CjEmWFlKG0ZF6UjyVN+TCiejHKNY259Q392m8kbknoSicfy296YvUOg02JjZW6aORlbuSWvo+XScGWTmHRzu","R0o\
LCORhn/9WdkeYV1MXJmWa9wKGfCmnmR7K2pmq+d+kT+ukrLCmm3bq1kQ7nqwjPMc5c2/nV50UgDBUPrdKmcHkna9K/c3A","Qgdv2MJ1f5g0rSIp+9++oMt1lLzBX/88Ysqn5Oh6f6tbQnsBrW6uCTc8s/OO/TqarfVc0Kvfr2TiZrJuEoD2ZhfmMwD1z/7Z","P7u6e\
UwNDsgqqkKNQqm0FhoFRAcpSoFqd8yHyG1AdUSZO0NZpdyKM7/V8bvjfDqiapQ98lHqplnHfusPwNRkKlvoO0fc594x","1za47pkuaznl+4hV+X10YjpWzSh6sdte/ewZ0l0fBW96Me8bENUpCooAsP6fAmTZTx3p2/m+zXNlKcPuYt3eVyd9Tb4NIKd0","D7htXcc\
+zTR29ta9ZTStu4t11ibmsv1Jr0v4bzsT6Xv9qwDTQG/goavYbs3nbT3ssu2JjMfo+CjbjIzzo+0g5pr1fgNYfFNQ","vQ3ujLyNzG0Esm3W7R96HUBV5ZMPALJN1XaEfq9SFWBa4Uwtz+lkpcWlx9unALgNBJvx9bt8UaA6mo8czqXW89usLOBDLNtR","J/a+Bh5tJ\
59tVlHE1sdR3gucNSXk2T01DZpe63Objerd6H9bx61uYj31L931ad3fJrUuPIs5lam042vjfraOf5lTq7FxAHxU","zodI9c//HUDVfWdNx1em3aozfUZM1ZS/ANY2bP1vS2w+V+EOFjIDrHl5j2Yfp/v4sCbB8WE5/rtsgYIApFJfDaGDczw3Xqvx","T/eV24DKdQo\
FoSfvPcJaB63/YZupI+JCOspqDCDYUafAVz9HO247zXaeb6VpmQqA28HbcgPZ1vP8HdZkn+vN1lynLDfLHNbm","/VXmgtRmXXflveyldbGd7GVR20e1gW6D4x6QAEDLDlQ2ELcsHXCPdLVs7AjQ5xnO8OrCZlA1h1qui3UgLClh2OU/qoemURP6","yMLpQNJVGvVN9\
rkOJPpK2SR3xQbEmr67but4f2pqdRIzuzS/mQZVyQNaY29P8OiEOZjSFoPRAMU2ch2oKqr7WMnQUZzUq0p9","TVPZziXrNbFg8kWhdBCsoXSYopvxLFBdVeo1tTd6N6xAw3m+e4BthSOt01LpdqSaXS335JnvxOAz/0++zRJ6dkwyyiiWa3xK","TLbO+smXmZ9TsvW\
hLKCKrxytH0DvHdIoePJ77YHpCFxJAatMp3XYgVa6baOd9gbQlqXgcFQvkza/2RFYduC8XOaSDu7k69vK","XSYr7k7ZT0nN4pqpdFceGmrCXbC3QCrTHMHQbpbTxCfI7dA8XwWFdqUzJyB6T5ntpjAhDeOobeyKzimOCsU3C9hYrS5+3BX+","Mqbgfa5TzskDdtfRG\
zB1ZJA/HWc7jkfEzDCPGwms0gFkWVMVfjOD+wC2Tl520s7sL3CZvIxfcczAuWayAUBzegLByYupcM5k","nar7F3VU9Nttiu+e0vt2mJZ9/p+82YKoo3VNsQYll0FJQ7laxwX7IwBpXuW3HW+zn6PnCd0DJJ6v3k/603fq6D9K++JANwzE","8nOb/iivZzp4Hk1ytY3\
pyg5eLcMqs2bm7noYkc4GS2BmcO/s9chTjWxWZv7aVA91M4Jy0M4M4VwfRWqsC5PIC1tJrvf/+3bO","lxVoD3TEJgErM2XKiA11hFVZVc6CQWdHmbPj+/PbgISRoqOshkbB2xmOlL6sqR20oFc/QTuaQcReQ8Ou7EHGkT71MibgtJ8B","Rf58b/kbZ9W1YHflnY7UJ\
3WkA/ObkXvy6DfgatSd+q3J06nxIwFmNUc24PbeAl63UaJb+952PvU0uqB/bbMMEDTo+kguVpkM","VnydZfinxDPqTn3dZtlsvQKuR8xUnXQJ1vbZmriaZ/m5lW2n14H/Cvzqu1FpU5gBogGkedhpFqNgRudhV7N/1Tw7v9XxB2n5","hqYARkedTaY9d1dF30c2S6k\
jXER1R1llasfAomryVAFLg3flYmFApI7Emh4AtCZD8956oSTu84zlUHa3KFts/moeDViNCT/P","TZvxQZoC9/5Roi5TamxcR9rNpAwIu7yuSb++iyPwKqD3/+pp26ZxPn7bAC69MhS63vcemXeb8XnHbdufyM+kz5E+gDX9oDrY","jlm2TLb5N9LrBZD63u7DyEeAz\
Mg229RH/YU1BetPaqBrQWakDAsWjBjQ94SbSHj1p2xPj+x0HXVG4AGkuXGUWzQvfxWGxQbm","v+IfoVgqptGrCjOj+W3091Wl4CmmZjv5Cm46UjvAVpKO5EdrpqrQNTe3kumsgkxrVnmffDF7xIyVAQoF2OWuUklv2tC7hrEM","gM0ECv8V8Cpl78jd2beayDpMBft\
TnwIgC350TUfYMs8CgdZfJ3bKMFtvmzmpC8Au3x1Qbpvo8c5532ZCQJ2ZxJc25VUvXakh","f9Ls0h73dp3lKeDsBMddVop0OrvdNt1S9qZciEYnbhpKoz7FZNacKwuXH7pdX2Nj7wqQV2DlITFXDfAawJotZOa7NWcjA17z","7DCscbr/4R/+4ZWDdp6fZ9joO2Kdc\
mNYggT5ye4rbZxTrKwoX8q7zbyO5Oz/jtxkPzMVapHwTlP+urh559/fzij2d0A7zBb4","u04ZLNxtYK56LmOVnwEnHXXAqrs/jtIxhWvqNhzgyDe2t/UYoSejMxYNA5yaUN1apPWMMY1e8BfuOuwof1S/R4NL2Vo74X1X","UTRSfTOgqSe+3ZZRO0xZ3LuPuar/UWc\
/GoQuDthVB8VNPI6kM5IGns2qpKEc3reXhp1a58eqqXXVgbOLo2s1GPS648tN3ZQ9","dEsV/4+MP2M6JRY194+STWUPSE1ic21YWEeLjv71HekYm2K+buGXqmLVb3YEjkbqTmUfmQGlr23cjjD9vUynppq/He12eqPk","jY3S0fihavdjMx1xK3wF7p3OBQiltf0u6\
rFl2Xk/YiRzfdK0A6RnMaHRqfrxWm46ssF2j+Cn6nfLZmXAwLPtB7exlJrMW7AI","M1ztqEBZZ5/fTb5s5jv1NbIHwCOpL+g+g/2uuwLWlrJPg3yZnrb3e9cAjkz7tj9NebFOZTdI1O2wBxdlfKxhRoGNMkZaSiMO","y2we1JzP/M5nNWCFvXip79AbewNoIxy6W7Y\
zsoU4df9G6rKkIyU8AknP1ucCcDtidUapFd33VBHqSykDmu/qoGVreR1dtLdZ","qalX86yddrNDLIci9v1bGVsfvteXpv2237GmcNkTvxNns1mkG4WMOVjfW1mxa77Xods6Vp6Wf3fWTkacYr+bMR8JdtM+oqNN","py3Tkqdpv64eqanbOt56/+XaMsiMbXVSGtW3k\
TGxtg9Q6FKBhn7QjZr/I7Civjl+Ye2KcZVReX/LgkmOTDpCUWCG71dgNS+w","fUhnpupgA0y2JVHgqaQx/8ZxyyySSdOk0LQdqQGND5HbRhojwba/NdiRXb47WHcnaMdpJ9mzZBtMlXs74Gs+tNNjSqccvNqk","s5VTz3f5+o46lnxjV8z1RsQX4DtVXad92YB1dn1\
fTYQRrG1klH/Y4lFb9jlKvtuogKv+KHw76BHY+G5mePS+enl0r+/ys+PN","qgfAt070zgKSXc/cIvqaPO64sedZKC5PwGgPlNsiqD4qy7amlAWo97vJAvoqZEndOwyVb6thCMqp3epnLMNtfwJkAPjp0cij","cBIzW2OP9jH55gWOkp97J6M//vGPbzqB0a40svS5C\
3K99y7Ku/P3MnIEWlVu+eUf6hYzKrPKYqp/d5CO8MpWs2l3jDoTq3zK","ylSjJGh1Y6PuIx0FOdON/DX1iO1LtGd9XNJrB9gdB4MG4F1zqTwbFMo8Kf596pcpcmTCN13/HznuN4vaDK3m0JFoQ6CzA4HL","8v3unnHGW0Gis9Yf9DTxkHPdZIX/y5h23VT/1L+6bej\
R1rWGNBRcvGszOXXQHSbq91QPXAvqlI5gidhm071xsKuY/ZctaRRu","WMMoe6f557tFtduMakBhA0BP+RheRqD2DjBtY+0RbitqV+lLS+P1NxMDLW8btOXvSNaocI2zt1c5qg8Ml2N9JjGYRqfY6RGA","GTgmvQasmiTYz5upUfbtoN0L1E/lnf4Y9EbqAx3RMeURm\
zd617zdbJaeekcHxua/A4ddOTpQ7Hzv+thmFaFb3jG6Lgh5LI+J","BzvyI9ZkHP8hhlUCwRf0NPXOXKoZ5ZmGsTTv9S1i6nWsuzaAaaKgS8mATpm48lR/taP3N6RG/oov26QFqJ1dvUpn+1NkDLqL","RZkKHNY0QDWKPQ0gXmKUrzMrwKKjwlSMGQC7hvp9hxLcV45\
8DCqc8uxRoWXtc+4VdmE0Lw3uyK2jTn1oVGmPdBQtixT93/yX","wbUudj47Izj3T2eY8JE+f1TuzXSO2Mkpsa8UYNtgL1+l8N7bkV6dAWvLPcY8HF3yLIerTjvXpo47EKlf71Ank88xLzn05aOd","qiBXd0SZyZEZVZ1relv/fOYeZZ12styrO6+WQdIxs+z7nZeZq\
AIOHQR2v2t/ELxsLzUgzU/t/QUc5ltjxjoRxNpqO8hrBxZ9","qe0knwWi4pB3ef9Nn55MmSY0ausUYiwkMhU9SjYvH4CaUW+Ug++EqaeyIWgbs76gZubIn3SkKEffT0kb4Oj5o47FNKiZBojM","8NShzIfh7467KjgUpOoXrB+sI2KBRBmwB9O705nrP9rl7gC0/Tk\
bqPbvTCVg23ZtB6sJdpT3djbhKvPcsNLN5tVvncj0SNiA","a3229bvbWvvKU4G1k0G36UbNuPqRjsDbc9qqrKlT8T7Wau5F9Xti4fH14K/zYzjMeXktywMQZVWu1e9X/RidsulgWRt3gIFh","s0x1Uh+U97fvb5bFtdF0+NNeGKxRxtrJI20QCjn/Dzh1Ye5sIWM3U\
Scz96UabtJgj+/R/ohWvw4xatQU3Y7RKjAzS362eVVA","o4wFEffU1DgC4SorvxPlaWcH5PJUMwg9t+99fR86ex2UZWlVFv+PtIOSKk39Ul332fzo/EyxHVxrxASAIvHbPtss7qBX32Ed","/dobGOzytoyd/BlRb1s32vGxwjqdj5hXWav6w0qVdVsS9MyMbPXuyL0\
w0vouC1HuDoxtb6zKIOR6mZlNDLQFBsXKKgDpNyMC","i7HiDmLYnTx31r7lEjhuQJvvk+4VIMugHS8rHF18DBBeZ5tnhloOw5qwBevsdiUp7I5U3aB1X7Z05HM6erbOcMi945/6bP1K","fHB1PLfBO3qVylepfC8ItRN1dq22etnUVjaNXFOgStL69I6CTJ8/qtv9/\
3y6e6i068vczEp9AYM9ohfE93IX7KEdusrd+uXf","6trEprnLtEFrm/gbwLcp2cHXVjqkdb6fv/G5ZLa6Aw+pxbF18/JgcFdf+tjuR+7t7rdCXoQ6NP9lffSvkykdUF2rrlsc3XaW","bn1x9SvrH2WOnZ3Uzlfv+C/+i//tf3j8+PG//O1vf/tkfthT/xqzYfItSE2\
48cfYTmYWyc53lc9HUYddnZEWTp+SeQ+bmwJU","eVVgFfRNsLXbpPXURm6DVu7K3xGgvEk5Mn3eJ7mrPo4GsVP3HF0/aqO75Lb0Xrdc3PIOOqa/tX8yXbFkFsdRHxpgc5jHSE3k","Ts4QM5QGwg6YDfQc2YOBfPWwiwp31LNnz778xS9+8R8fj4N2WJGYCKNVO9ueO\
kXp6q8ZGTNw2NUwE6M9NiUArgyho8NtHaPM","YI9m/bztzr2lCtJRcORd5+0+UpaxB6cPQU4B0JFv6ej3D6GNTsmRj4vwbRWo2l9qgg1Q8YttVr99qtItUah517hCQNp88v12","gwFYMvjiPFEAeMXXZ4+qKcj4n2qaqQT+KY68TsG6hkIOPcakzABevSgI3MWrnX4\
/Wp8EpEo5S43J+wAKwNf3+4z075MYOTvr","9j7JZqK3MdWHANApwHoIM38bbf187c5BdqhQ/cydbeOrq9ujJttMeHRWf5trdex7HjDpy3aiBUDeqb9X5tnusFArjSVVM/Lp","sKH5Z8yw+fvDH/7w6gHnm3Umje3b6xIm24kNWWsjmzWUiVPMqpWyC7rT3yPFuwCH7\
S846jyvKqfSeR3l5feqj+l9krvK+LJ1","cOq5V63Tu8D1VdP8MjtfdFbUwF5/av2L0mmYi4kvTvQhF1132lAEjImPqY74OuHrlpGPil04sPhOoiBG/f1q873ZImR+ELg2","VFB8BAd7MzffmXlG4wYnyhQHNdR0T5fecMhuPxnWNlJHZO3y7cB812zgdXfu1w249/H\
53GaOnzKzTv3/0PzfxWruy3pett7u","ApfN3nddlXXclccj2QPyHnS/XIuNO/PeZzsTuNmWVQRlYw7atf60Fk7fWfJiQ0eExdYxRzOxGJowBe/2vPwBOWUBhNK4Ojdw","EvjBD35w9cNsBzOJOUa9wXiljHXajXQWQUXtoLLtcDNLx0/WWTMFLUjVHi6dJRvw3je5j\
/Le5Ri+z70PTfu2dxw9e5vJ9LrA","6r7yNln0XRMkD51AuSv9nc7lLfq+QwDcv5mY/nYDANcrCpCDmo4NyPS8d1gpAA/4uuqsPwrRaHv1fd3/jttoBM5csTqdfi7O","di8j1veND8tL6rjblUIaY9Spy/pyyrSg7N6zp+lpiFLWU2D1IchtHet9L0/bVhveZu6+SWb\
4JpnVfQeMU+D0upjdXfL8JWZr","O2MnYr79WpuaOKvvWj+FB3ShIUmdFdy/SXezrrp5EKTGO/o87eyP467/4i/+4sokHPmjP/qjFyK4d+XWi1/Q2fR0r5IfsbSi","m+lXNrMqrb3Nx9Xn3zd5Waft65BXYVYjOxizZs/Rs6+LWdyW3hGzetV6u+/z983P63r3xQOZ3\
RaAY90if7VYQgymfbfMqgDi","/TWJG0Tb3Vs6qNEbwGiNLX8ZC6zBxOTKDJyErduDtpPgxD/MTOGf/Mmf3Gy+N+YhpGS6CcWXoe1g7/Yj1hmyT5mGfFcVAWbS","2A7CV+18W04xxoc+f1s697ln319m+Sryqs93sBHk111E7wN23bdoDzhH/i8A2XrrIKZDdMKmzuZ\
3Ibe1/V333Pbc5QlrZqSW","BuLQiauabzPrZ5lWl7nUIupuGCUK0hKPufVZ/XfJjTTqEupKkK6QMHknuBzDuzID54cBIlsSAy6LR+faT37ykysUtiXM3ra0","iKkwOtn85YwHUI2qrll4pLxHn5dp8PsIqlqn3kOkJu+pUReTBNx3yY74fhV5E+DuufswHGXx/a731\
aTQkQpWm3lL19rV9y2o","tfI6dPfxtS6NCBHa4FFGI7So20SX4XRwGOnqjfl+s+zl2ldlAq7rgXdoBHOx29sQfV568sM9xAHv2aeT+SnwgJILEG9MwAka","nWh0Owy4pzsfkmZUJcz/3QajPic2rIDUvWPoKaB62Ya+q7N2EuG+z1Rq+x+JTtcZkLukZX9Vs/Z1g3t\
3ijBRc984oX4/JXcN","TK2Tdpb6Ot4nt8B9TeWXMWsv14nLfWbSs2FB9yObGb3GVO39+LuflWPaAIlBpDN9I8CnjNinDvgSnAaLd11iN0a8srzmoaGF","E8Uu8hylnr9zbe4Zp/vEXThmvjOFbNsC1fxmvWH3gyqK11G710kp+ClWdSSvqoylzC8jd+WvLKn19RB28\
T4xKyz5yIQ/Sq9s","9b7lua38HVTKIpxQ9C5Nwbchz3P47tZd9aEf26jP2QlimTCZo+hzwFLnd/f/ggHAi+VU07wR78xO7aQPdN1u262hGVc6hopN","YQaQJnSBz4rTfQr353/+51fXJoFhXJxgjV6VIWAH3PYBnyOiU7EsG9IJRNuj8H1G4leR18FcTs1qkprGrY/\
bOu2m9LuzY61H","YH+U1uuUAsh9fFZ7qn3LUf63P6S/1zzcfppX9T8qH1Nnb2b3MnLksyq4TDs6LKJHeJ1675MVTqQePGerl64WcQao57vdke2f","RmxesLe1brgB0xIrG9HXuX2QDPtptT8X9EaAnPwzA+n9U36quYB2zUzgFLQyke3jbJ9rk/jsub63q61y6DxYW\
HcE1CgQXWM4","sFOFbRv3VeUu5X3dnfmud2jIBsV1HeZt+SmjPaL+H6Ps8tWUONp7/1WF7r6uQfKofTpjVkA+MoEvDiyPulbokrMl+bFqplUs","aSkoFzy7oSSGNelM2upe3hrAiWl3IO2urJheI/C1Ydcda0/veFo/AxCa3RMcLY7qCRyda7On1SQ0cViNwdqmgUK\
Vaop0tUth","fVnWEo7M9bKp+yjMXWbc+9iZ94zJbX45nadTwXuG5TZ502b0m5JT+d4j732fe4i87GTLfaR+3zqT7/JvXaygSvuZ80tZOrNn","0O+SgtWUd/oghjXkAtHoHlfYWVev0GnpcQN1DXFPa+osruudqbwBK3sxo3HjaB8QGh+WUIVBXx1lTMA51NQx2HN9x\
AwM4IGo","qKnMmUVwTzMrUHQyOe+cCtoBYrdV9NH3V5VTab2Ojt1tXrdpeKpzbNO4U/Wtow8JsMl925d0Bvll2uMuB3wPe3hdkxw7ffnf","S862CXhxMMuHPQHsRqYDsZG9MqTv6OLkzq6O2CoG69eHG5pQNtjZP3neZxp0A8LOOnLcI0cjZYQ3oQtMOFRsQGJs2wG\
rYVi2","n52XD4gM+5r7xyScQgy4DQp3FoY/qye5QGIfQWD15XSmYXxnCmu7iPmICasDsWBYZUBny2A05pQVUHdNlClh9QIYuiSotnal","SwaqWF2a0MWfDbyTNnNwOzaruAWtOjtbRqOesxo9O/U37eU9DcLzvipRgVRd1C9kJle9FESNptsx2+lq7+3obJa6I23z1\
hAa","K/flhy6odwtsOzNFd7ozpYFjR3FXPznvd5R2zSxto4w65vbxKdeuNybWyHRuevUkPqqeAl7A7s4Ze2Ki5pX+zo/UmbrWtTZE","PvaSmupfgQrr58PSt3qaTmMu3V8QtBHfjWnZafQqlM36ByQGtAaQmrjTVYaBTYIcd81kX0R2wyoYxapCa0g7LGr8aUDxJTp\
b","9+Jqw4uQRV/b2Ttdq8HFhGGJVTazHYCuo0AVs6sClK2TEJP/+Z8pzPQdxaFwwKYjbzuCeuP4NTNUxdWx6t8C7vVzdQSmnNJr","Jy7gVcHlve1mcKNfMzljgfxewNpOJ5oZCGof79PJaiKMu0KH5shtGxtk+4w2nGu2NVLnOiyHM4BkfRgU5KX1UPal/RqmUsDh",
"12k7eb6zxUB1ZLtGAIS21weqC/W7dZDlRxrp1jDq3eGn3S6aLnt3Z/JsUmCSoGsDC0D0qwTAPa1/+b0xdxvWzsHVF89vGNYA","lsIOOM3LmIvz/FxXAT0frg1VmlpfTQNM5aFITSlUogJpIJ1x759jZO0mgRRZmb3DdC4lO9prWj6q9Mqwf6uSlFWVGosr6bRu","f\
QNlo3sqtw5NAF3TxfbMVaYCsIEAy+q0Mp+FPBb0+s6WtR0RuDsIYWaFlblgpiwje5FtY35IR3VOYR3TgNuNIZX7lA/IoAKY","Cs70ZzNKdTcfezd5bweTRmbTqbJ3HddvBauy8fadZ+kj1bFaFEdM9Gi53FybvmtHX33BqVUFRO22CYUyAlT9x28biNrX2pa1","7LB\
lA+mNWdvMd0pzXqpAo2hj8g1gzeioAmzWNbOEc81LNUDNPxms+VDz81RlltJ6TqExOLTZO7djbu8h3mtlQ0db1biHcpsx","3QGgbVDp1zRpQ3dEmjqfNDsTWBOnkxftrFXA0n8srTMt3jVt6Lr3dF8yHY/i9bSV+g3bgervBA4GiNZr9yzClNoG/R/gAvX6","8hpov\
E0m7+pEzV6TWpDvO6RT318ngLrSQketa+Fo9rb6VnBR1vYXs/LVl4Li8wAdE7CDZgeeI2umjL0+renPdA94IhqtN38N","mvRcXpAUgxQXgj41bVJroTuw1Fnfg3tdu5mVbKVRRJ57W6HOi4dqzwsGiSniVMxkaNYODnDNTOH8pqO00jRwZ/8o7jyznYAd","WWW66w8\
LJu7vqL7t74JbGUY7Uf0hzSsAxHYoLGXviFg22bwYuTtacI5q/J7VNtLlT0acDRgUi3KXQZoZks9S9nZadY1B6TyN","WC4wVgHF8bQTUN527o7+1TmKC+CM1q2fMrKyu4J/TU6sslsz930dBNte8krngbl2GNFePUuAAMu+j17RX2WhEz3tqe0rry/4","bJ7+Y3nNl\
HPX0Bft5T6DiPruIFMm0xUmfI/bqlG/jXIvqOpbXVIHI5y2tMM0dt/l2tmnM90MDDVjaj5JQCEmIeuKBpTmd7OE","c9+ENQh12P4SaWxROaV66HQVUsW5V0CpfB+NeAUd5dnO0oKp0ZNSbf9WfQkjY5dTxE45t7w6On+PvHWXiU44NK8UqBMJRl4H","sbp3aHsnCmo\
2KmuDGjtiUhz+CaDgPX1WuzDHq7TSow8+gg7LWvxV3xS55rzrxIiPUWyw68DEHJF+y13W33QwA6yypqA6UV7v","MgFgwFJO+aKXtQraSQHq6NLuwNVNzz2+rpuymx2T1MHcbJ/v2ki+1Lm2lH5Bvnpas76DQ/3Eu8+VqXapXvVQXRfQO9Crw6vl","Nh6oE9hI20qey\
h0GNebEOExn/ytTkXP/+Kz4YGp+FIS26IQobXdjmL+2s8BIOrNUE6hm1DYv+q5WZAGrldIRrgqjPPObk3aU","D1jULJBWOwlHNF9JzYLOoBKmVhVUmkzpXiu7oZwtn9GwpoV05l6js85RYKsSceLuBbCdYVTGlh8IUfaahHSw76wPqvWi02GO","joHTgbkr+u4yjJr\
v7XBlQuq/4CNOsLFGm713VrZSXSqwtIN28NyA9TzmW9u3u5qol1oE9S3WpK6bhqtkTyLQGwC9TWV+bm1f","3Wq+5Zl7yUBSK8HAIl9m+W+smVbmRsWCw/w/CtAlOLPIGWU3ItU/VSpJKff7OiIWqaG3PGjAMUM1YgMCVVjNoY329UNo0P3p","vQU7DVrFLBXWaWvKt\
QMA0voC/e3IVKUuINdsUUfqyRHlTACjVM2vAq9678in7nQ2IygQ3UDXWbIN/PwYc6+gQu0LsJUP86Ls","6p3SAuZJC1sqyGKhPTlcx/McPw5wavsxXaRFh+srLNvrjHBnu8rIlU+7lTW1Hdpn6uv0bAey53GAbxNq6puProMs8NSXtW1Z","eS0X/UN5lV1+sX0kBrv\
Uv9vX/F/AlV6BzW90vb5BA9sN+MoUBN3+GPTby1W8qeABjwJDZ3M0eBVEwYy6LWiVABChjiqaCagT","7fiTKg9lapk2KJelNC/SUA/16Wxzc56dSQj1WIDY9jclbYeqUpcJFWR0LAqhftVbY6VqIhlodufRQTfTrMk2UlOtfhBpzW/d","j189UmidqWYBPaqPjXlcH\
2IHgpqh8i1/ylrABdz0FzOTLtYBdHXgTgw1ffls+EZ1lO4bnOio93eyon4oHbOg2MG34PXbdZx6","2VKd0thOzUNmvrx4x9Ep0Ef+0Pbrrhf0qe67fwaq+onrrqkFs0mS+jbA3eja0ewb5ZkZPhVUlNNoE2s1LxQcWtNo7gdyEFvj","NyTAKA2QNuioPAXqSLgVodR\
U4/mtHbDmgErZDkXsRAdoPJXK7ChJaWvTy/N01qmbbaK1EQuyBRFOZspEIQXJ1hm/meQRc1I3","PW3IuxvHpLOrlw4MylpmOcJc9Rw2qn3MEFE+YNLyVQoqnamd+4GhTxVdhyoQ1h/TgdFghFFs08sOBc3HnqnV8fwtuwUUYv3o","rbbcJqP6ll4Ba6R6W90V2zTSg\
UcdlhnTN32kA9C2Mvpuz5cEAGr9DMMrQ9MWylS3gTJuYIY3nbB4rCP6sbYxZJSgBDoSjg9r","MjgmIV/FrtyOGHwJTLw2rs5k+rkMoaOVCtM5NsJXWeXbO2pPA4P6DTqad5tV7EGZWokdccSAVYB768KoTunKNDo1PN8BS8G1","gZ1tt3agBmpipNIvu6Gs9Xcokyh\
/Zaq/cDtPmSmNUsagdfZOkXfqHeBV2pGnM/JpqOd2vPppgKHZNmmYvS4z9uzWIXkX71PT","RP3W0pDGlJ3jvP6h1mtBpe3RgcyAIf1n6XcAU3k3u+nAvPWwAFaWVFAvQ6orZKR9tvVAj8xUzj1mUjsrXeADlrV8NmApyzXI","v7h+yAg3/9dZTlyf32zIhTWM093iZ\
iNxR6L53yZ/pc3iQ7q8pYXy27yv0+cjaKyRF1gCofqfaqcXYDDKjvJzbZSu/pUGG/pN","Ho2qAux24xtR+xvFqe1es2B3hpoeXV5EsTnHPbuZlfbtINDtrOt3qKJ2YgF7bMeiJy/4F3LGHKAENB0Y284b5GuiY+0UWT31","fRS7Zah5XTPeu6s3ntvgB5zrj9GRJl9\
md6Vdn2vTUyYdu6ZsnfatD+8aKVujX9hu/W4jBqgOwCUd6q+z7wXKti/RlkiL+7yb","/slDTVDpVp/LhPv+DVY3MWj/6l/96//w2Wef/cuLi4snbbwGCFIafhGN53+dym4Ms6avTMwIYfGzChcOYdSYjm5UNjLWWd6p","7EqVoSLvrTjK7PvI0bPSvU0oTE3BSn1Fp\
9Ldo+n+vWU7Gi23nCqL9x75PF42vfs+u5X/VH1sZW06NfX2aE92/ez7ANr2FZ16","Z9+9v0v/yMe40zj1/37/KX3ZcnmwALt6YpA+qoedtkFFXgycBmaDeZceleEZpIAUq6imMxAvuB+Vt1bA5MdytOfPn3/5s5/9","7D8+neUyk4kJQyjDACIdJczc7BEDY5gFztY\
KQlvOvpExAWXAwaml04RZIgalirH9RPdtfN/bafbfUw166vet3Kc60e6kW6GV","aT+/81fT6nXKUb5G9mh3dM9d0jJQ6NsAZ+dr11Wf2+B0ZEpKZ+dl339Up0fguTu+fnBqwLwPmJ4arO4jlw84fGRLmT3WDKSc","E1CfqH7eiZ0dNAwzGroCsLBy+S5Z8JHmpGO52\
I3pawX+X/3VX12BjUWd2x8gYSaBjBeQpoCTBoDpKa3ob2mszGvsRs+y+4Hm","9iccNf4Gj1L2AtepDngbGJ2Su0yZ+zKHU2k3vw8FqX3/fUH5tjzd9/mmU/NWW7cjHL3ziFn1+xG435W/I7PsVWQz8yMmt8t1","Kp93MeJTslmU3wqgPkf1XQBn1Yhr7DMAjeuAr6u\
zxXy7mJW8lc3WVeG9I9Ke+wVcC36+cfVweI+/aVjRPAQgVH7XmxW8ascP","4DVjgIlNawp/ZMdwYG+ccpMP08+lkA+RNtRITb/+dpuZ9TIK/RAmcpcybybwMp2snfyuvD0UDO/KV/NvBHf/XWCzgfrIxLmr","Lo7Kdwqsbiv7XWDRjrmvHeXxrkHkrnIcvf+2QXjXf\
0VbzMdkyoQjCcXRL/nURvgDSzzcy2850qVEnjkyvbd7YvDHZn/a7MrE","nH9mRm/EgmQ2aqcU53/T5SPd2qKOcs40znIsbWRPdxf8UMapqC5fEVulckw539Y4rQjv7shO6vw+9fx2Ur8ueZn0NB65z2h8","mx/kPiP+kTzUNNzmzn7uFBs9apd2uvv48G7Lx8sw1Zq\
iR0B6H7kvUPZ9l3Fk+7/O6iOGf5cPrAO6ewS2Op5PXwQ2+jmW1EkO","z+4+5i8fmH4/sn1ljvvynpGbSTVMw55AA1h/+Zd/ebXWz5TjZHQyr/N7QYPDvLhTmcDFyn4zWGbcPG8mZhz0rQyF7BFdXcx8","l7I1SPE2FnBXpze72eUer1NOlaUm1ENlm56n/FL3SeNUP\
b8qeN8FNq/LXLst/SPZHX/fexQT9pD0j95zm/R9F4lsv+099wFi","/bOMy6z3/D7Wkn3qOtOqz9ZC2ibhyNyL1ABFM4+N83Mvn1kDpunY1cQc1uSInvE5DbuarYvn+55VwDJa2WhczUIsq6MBx3ln","TQCcCNsWrP6N+TusaxfyIWB1ipGdEgGBD3nn65bX2WEf6sN\
6WQbysvk59c77DEz3kYeYfreZb9t02a6G+6T/0DxeHPw1kJX5","A5NT9eg3/X6slh2wDLD4ngoYpIDUd9Z62XkZ6XrYLXOvvdU6UN+E6DC/vGTCDv7gD/7g6qYBLCewttDMvq7yx7hURIM453PE","Skx12oqmiyj7vgGps5zlLG9HClj2l6qju+4cfX+Ez7lA6l6/A\
dYGs3byTHzmvBdJuAlabuYkNLbqBHeOOJG5+0ChfKY3oTKQ","4YgTQGbdFcByv7R89khhKQ8T9SxnOcubl4ILYfUI8OWbAlhMQRjR5W/Mxq6dbBxmd2BAjMRaDcZgeE8biT43C/yadX/zkFnC","kQGNTeO2g26k4fU28++mdfVHiVA9miUwjXoqGPQsZznL65Gaaqc\
mf7p+8shvh/Bsc3HSFhLFgirICSzt+8V7ef4qzgp4CN5q","ENaA0yQ0zGoAa+5z2EF3noSSk6FxkjtNhYlYMNoLKovSW4ZVneUsZ3mzskMfClYFMf6pRu1vkGNVddXC9PnZsNP9HOzdAaLg","1OBnM5FXzApYCKdHw9iLjpKfl81M4R//8R/fmG/ACrPCyswA2IKi+\
353rdJdAXrOJNwybO8sZznLq8veeGDkroko/bc+ar8z","37pVMkd7944HWF1H6L2NBjCjOHLlYB/pPtPonJCC8V+N033+d8DpZIpduveckknBZAUl+1t351Do6931oR19Ji9nOctZXk0E","fh6J/tt4qAKTGbqR+rtH7JxiBQvTEMERZ2VXDDGZrC4hDHtPqxfmELv\
EZqQO8zH/hunMi8csHBNtn2VWJLU9xA7KdA06K2SX","1JRmnvrMWsaznOUsLycTR7n7FNmsynebKM51gFTwYqX1WeFMe4eFkW5P4xlmHyutlthX4gk4uxov1YNNhRKMKdZg0mFM2ywE","Zl42EfDdmnXHjnSpzn2W1wzjO5uEZznLw0Ro0inRPxsPafKtwLbNtS6CR\
nS6M8kGtq43HGngNUArmJ4MyS4Sdi+biWidlzg0","gtN9xB7lolTrAxvpXjgN2UcPm8H7LqWYip/wirOc5SyvBlSnVjl09r7bDJsdrJUkbpKl1S2mOrPXNMVbehd/V4NMr1gWh9eI","HRJ6JNHIXrD4wx/+8IplzbMz+zc+LLZmo167lo2ZB527d/a2ee+7nKENcJa\
znOX19ZMdntTlc3tDAuyo/bnxU/q1fm7ybpug","nOv93mj4Kwe7jHU7Wi/s2jyOb0dyTeEn4xPW4OQRiMp5ZiU28w8d3Ch+9Pchn1kadJaznOVYXrZ/7OU6cKEAMySFdWWCrSfg","YFfArb7ukhbpOozGO8ljM3mlZQ5i8MDeglUGB7DMKIzT3Y4LKB87ltNMYXfIQ\
kFnZ/Ahcgass5zl7fULu6H0AJiRrkIhtZr2","1truldapzRkf20J4O8MxIsxKwsAH6Ewc1ji6596Jw7IgGXs6onoNODtlHz+UWflYJnSWs5zl0ZX1c9fM+tFs4JHou8iNvefn","NwelmJAzm1eC0r3pusOqsKe9LdXOyxVYVYp04qF6Qi8gs7hx/g5A/PjHP7561iZ\
8I+zWPiv2qn6ymoWvQ86AdZazPHql8B6D","f4HFqhUgw+TrbN5YW2MS1rLaG182pnLWITvYAph1obS8XN2/pxUBUBGUB78vs1MCG3Ze+Ed/9EdXSO43QZ9mAbA0G8fLyOsE","KnIGrLN8yvKHryEOcW8H1dn7OuABUo/UY4Ex6xqmALwQH2dtWmqz99giTwtWAAb7a\
byFEPpuVdxYifnrGKpuwqdQ0LlrhhqH","8SZkYsDGl3aWs3xK8gevcXZcn21slRm9bUYOfggj6sqVvXVUpfFY3cTzyG/9ArPaC5Pr5EL5MKTGWPSebtQlc9LuIRONbN8R","s69TTq0vPMtZPkb5veuQopf5EN+7oV5PbeYCgh3cO3tHhi6v4fZp7Gad7PVRnfKfXcV\
Z7SUxXXZjZrDieg8vbOAntmQWsUcw","WZXtfXt20MzhbWsDH/o5m4Rn+dTX+j1UOqPH6mJdOb2qVpd7ERmTdlxF7d8lLmKx5t4ewcektK7wqi83g4256tHd3aAfm+rZ","gAW7yRx/FIDCuMRbuXa0FvBN+bDOYQ1n+ZjlW9/61mtNbweF+tsDIurWOWm65UR0adiNZ\
cShM11TyJlfMvMVsOrx6JBv7zXV","Ax48w6EOHeuEA2Y3+yivE2W21Cx83Z8zYJ3lY5RvX59O9aalIIUlCXGaKICGLLW/jxz16QJYQXDIjkOQRbtfuZ2amW6cxWfl","0EL0DqBNRoFWZwKaCc/zhfV0Z9d3XMWbYlbkbBKe5WOS776hLb8LJO2PAGj7pvmxEBQgNlL\
w2oHn8AKhEfdZE/Nmco4J13P8","bDVcs8wCxnr4UTqZ3cFhpiEdO99ZRr6sI+fem3K2kzPDOsvHwqguX6PlQQpQ7fONt+pWxPp/g0BLPka2893hynN9sMWBxk57","FojO1LwCOBmqf6qHJ9Z0g4BAhnQz+KlABekm8ICNyQhFZXYD1JsGrPP2Mmf5kOX33uAs97ZsO\
MS5duwCLOgTwZm+P+bgdv2M","WSfUQRo9h3Qf7TW/D8aIhIdFNwuZu0ufRciQD1C53rgraAn9arfuv/NxgIQMtBLetpxNwrN8iPL973//3ktoHvIh+//+jkWN","MOVgyGwbVd9U97jawecsObuCMhH5ygWKeu8V0alX3zKY2fale8yMYEMjFjl3/xpsqmuC9trCMjg\
F7arrdyFnwDrLhyTff4tr","XwEWd86Ifq0v2x6qS252oHkJzMj8P33fMpv52Lu9W0u5xkq7AisOMQeaijgdFjTif7Rt7nMefacbG2eBPU16Fih2qrKHI55C","8rclZ8A6y4cgv/+Wt0GqE/0UM+rC5DrEPTf3IzAjCA6/uMNM+b+Ql24rNXKFLc2cFdPARQZv20WhD\
jpsi007mbULgwKKz2oc","xfsgZ8A6y/ssv/8O9mvb/bzbjZd0FITgBj/XjXM821BJFxbsE55n2Z698KR1hS87c305lmTnhRdC3+Of8tnnfY0UZbsDg2e9","rwV50+ELtynEHDl2lrO8T/KudsK9ONggs0GaHOfubTQ7f/aIsAauIqQFc5IG3/kQnImz8h73fyWCvX8\
lKD7Kli/d+qUfZiE2","xRxEEznPON7KrN6lGVg5hzWc5X2Sd7ll98Xqk2VIdk/p4cUj3TGhDIpvq77rAhey4/u4oFwDWlfHx0NEiTHResbX3kgL4NiJ","Qch8KR00nZiKeSmf2KTnNBxh9wpXc/NdyfkQirO8L8dlvU25XGba0aRXT1dviJKwJlggznKkh0jczOzFu\
rI8D+7siTdY8Bj1","chEqNjq94AQRicwBqEafis+yo6AFzV3FTd4XZkXOh1Cc5V3vR/U6Az4vHxgUehTnyE2EkDDvXNsuHNbUdrA7mdlzQKvRBw13","uJm860tqlvluz2SmIGSFliONs1KI7t7QwC9+sFbGjvF4X8Qm+Gc5y9uU9+0A34u4h6b/joVkkgyj6hK7xmd\
2JQzGJapAesCq","cVXu62YHT7e/CWo62HSjL1Ts3leAC0Or558MuxLtynz8EGSicjkAz3KWt+EzfVcxh4/XRpmbODDf5ndAJaxhcMFi5oY4NC1W","2fivLFSGGdKFDfCozv2vHHLqwR4goSAo3bzA+YBQEhBJw1qfsjXsrAsaIeueFXyf5OzDOsunwKgu14nJI1hPt\
3GytEawKLbF","EsOgRrrUTnoDVCN7N2FEyAwgX9gNXjSzO3ZKxmV+AKonUDTcvtHtQuy7uLHBYQo+m3jVt/U+y9mHdZaPGajuI/ppDz0u2eje","VEAO+alTHkgNaHWnFhEEZWHee/W3man/asdQbYYFpOrvMhWpIHW2N2hUhivvI6Pacgass3yqQDUy/XYIyzbd9HG\
LmPdGB/xT","Bab6qLqsxnssyQFgh0GhtREBEGfZOJx7ok3X/aFqtiQVxT7PdSsYjjbrCxtH8SHI2SQ8y4ccnnCbdIau//e6voxFsZbqHGfG","NRpAf69rSKiTcIa5Z9iW092ZmEjRU8ti9gbwqBzflYcb2NVw+KM4LOlxrheRgV53fPhQ5AxYZ3ldzvSjI6felVxcg\
1SDOrs9","VOKdbrBgO897QIRtXkzUlbwwHR3LB/j2PuyTLsb2lFk30niIsp4RjKiZ684LNfnQPEFjfFcYlJlD6dYJ/6HIGbDO8qr6877K","xdreac9ONlShgLa3O+e7bhQBfIAtltcgPbPNzFzjG39h/SEKBr26fo9fqmyqixOt36ljzHSkzNv+uH6vBno17Q9N3me\
FO8v7","Kx+C3lysBcy77+6wAvf1cJmacdYYuz4YMVsyj2upK2QGc5iaB4cs/1PgZ2lg90WfGwETQBsWNgAn8Gt7+hWw2yFLG1J+6GD1","oSjeWd4f+VD05XL1yYYvdEZ/B3f3WK2ey2AzzwaIDibweXepToNHZ6nezQnxPUarL2aydY/1ES9pPIV4iBEs6mjGr/6pr\
j9q","xewK+BDkbBKe5b4+qvdZty/CpkowbFs+wufc+Knu9CtEyV7qXUYzvzmPgd+6e2LNtR4BWNIz8tQNRyhpXxmZhHD7WC2O+O4K","2B0WRrpRX8HKDoENJPsQ5QxYZ7lLPz4UucgymIo+vzfdHGnf7o4KsGIHgx9ZUwNewGyHUV0xqwGLxj4QmTW9OPdhWfue+Yy\
T","TNR6F0fvXRtaaIxts7oPVc6AdZZTevExyMXajK8siwxejMvIARHuraP+lMtnnOt9V2M7ryIWdoi9m7rAsCgJhCpD7was+K4K","THxhezuYmokfOquqnAHrLB+S6VcpuBytT8SSkIzGUnWrqR3WIM27dgje6xG7md/IlYNdYm7g8EL5Glbf1dV2EFUQW8h0VbVF",
"zj/72c9ugKtrgfYi4Q+lYT+FkfQsn+5GjhcH7Ef/74xetzLugQ8j3EFCGnbQOdeSiISafZ2Ik+bj24CCuYb11I7lWBdtKviz","ofUj6OBQw273ALDMGnxscgasT1s+1vZ/eu2L3tu5jJQx2f+Ow31EfGVjNbtS5i65MxKzNK9OtTraOqMHxLArBQRelQGyUsaP","T\
T5WhT3Lp9nuF2vfO5sR2FyTfxupMeEGuPrbWFVWtdg6/S55XFp2SmQQmo5wtjv7q6jafZX3DGI/M9tY39jHKB+r4p7l02nv","y+u+KfC75tkIMqOPW3azJ+oGlKwpnBhNe67XNXSbPO26nw0Y3eal04lOn+DPwqh6pHTZUtcFOcmZI66UUME/NuA6O90/DflQ","dk+\
4SxpyxH/EHbSX4ojB6l5WXSuI4DQuS7yVVS585DsPDRi/wqHbmJWlNQWU+czLRnYUap1l0HRvTyqade/B/rHLxzjinuXj","cKbfJd3CpUdsdendCLOugIbsfOc737nBgj7bDfj2kryv5OO2TNb7Dz3ne8FqvltFDbC6IBpgddZQIKqMllp+zHIGrI9TPlag","ehwgO\
gIPZhw/taUyPgNQFiSbiNvL745khzDc5Oe2zHKMd00Px3ljsbZXH+WrjdogMXvbQGIs7FOQM2B9XPIpnOR9kcNK98Z6","JTRlU8xDrqQu1+la4rqZ7nL/3BozYFdACXYdT8+rH9nbx3C0NYZibx/jtx7n49qHtmXMQzdc++u//ut3nY2zvKJ87ED1PH7q","HWNpV5b\
p/w1JsCHnXgFTK6prjfe2x2VV/X6FE7dl1strZ+4tIEgXM6OBc89MbXapTuOsABz03dtQfMzyR3/0R4/+6q/+6l1n","4ywvKR+r6Uf2UplOxOm/QhZYSTbtdG+PmGdFmVzT/yt7l4eNAXeC1V5QiPGIPh10HUAyW7DRuNHsWFUdafWF7QMTP3b54Q9/","+Ogv//Iv3\
3U2zvJA+VRM+Yv02QaHd6PN9tWevGwvPHtalZUBvM4ctu+fAqxbwWpv1SDcAOWbv3MG2A764umHpJv6oZTN9D5r","8FMAq5E//uM/fvQXf/EX7zobZ/nEwhPuI+2DSAdLa+9JZ1cFhAWZabTB3DNO9/nuoFTYwp10GwZcLWTm6NoOLv6mSdRiZezK","2YHoHUQVkiA\
Go3tf1UHvN+/Zx3Z9Kg73kXMc1ochnxJQEf1VPNQIYiG+sv11x0l2TbEYTYxtA9relqbxXFf44KYjJtOV08BH","mELNtu5h01lB4Aawagdz3AO792nj/Hchn4pp8aHK+3QKzdsSTIo/qrGRBSz4wJyzK+hmSV0DPL6s7RO7S252XTi1kHBnxku7","/WjDEMReFJzGp\
zUfFSBOa5iZANJPxey7Tc6A9X7KpwhUFcAjFMF+6nxUdQ1NP+/xfAW0WlA75Ok+s/8PYlac4TebYV0vsbGY","caQOtx6EaCdRoDbpDWgVCM9yBqz3TT5loHq8ZuyKBz1PtEtjOnO4zcHOGHY79Xvnh0l3itnM9TIgGcKoBH96fuidldcWOc8p","Fg4+7UxgwxjOzOq\
f5Myw3g/5lIFqRJ+06NjxWtOv+bIIZvXtb3/7CidsV74BqUHmrh2B25YrQnPyalZVs0WZb37nk+pCZEtp","LE7sgaldN7jR+Cwvyhmw3q186kA1wtfcU5OxosECfur2ZYebzn32U/c7S8usYdcN14F/Sm4Fqy5i3vamKNV5AebVmAmMy3Ka","kYLT/ty2VuhTlTNgv\
Rv5FGf9jqQzcayj+a0n1Fj7hyEBJKAFgOzSIqLdxJtNDXb/35bWla/80S3SxcWT2PimxFCN8O53alKE","au3akcmUI+O7vvDMrO6OlP7bv/3bO+46y+uST5lRXWYFSb9PXxVP2VAEwGSTAlHtXZFSwtM1gj1/Abht2cHht4LVoKDTbyTc","uKwuoeFsd8INO7TAZcP\
4HXPFYd9o2bPD/Z/kvJbw7cinDFRHot82zGj+n8DOAS/XkRaMS793SMz878R3LKobder/O86q7qI7","mVVXQ2NUwGRAh8N8xD22LIW8ENNsYGf+GjDaAyTuG3fxKcl5LeGbN/3OvtN/lPbpEf1elPlYWHsFyj68WB/3e0MVLHYWRD6f","X/7yl4/ukged1FATDjB1f\
RCnepfQYGCc7FjTkZO9WyF/jIdIvKr8yZ/8yaP/9J/+07vOxkfpGzwD1aMXZuhIt4eqf5lZp992","uyfpdKUKVsUV1HWGPcnmNrkVEYqGWFA3hbdHVZffeK6xWRt53cN0VCAmo3CJsxx3rLMP69M81+9dgFU3JeDGaSR7TTdmIqvK","dWAleLT7te/33Sb3drDX6ba\
Dv3bUellW72+I/hRiQh+8Y8denOW0nAHr9e1Hdda1r0r76GZUNieYw17GHHQfdtWYzZ49Civg","g7XEDYfaDv4HOdgLOqV3AkkJRN3UTiY51TjbpqDSZruefVQPkzNgvfpuF2d5UfRpa/s6Y8/sm748fZZV1cMfmHhMPv17wh7E","X47o650dLDHaPjN/n94XKF5Y/\
ZyN3gWAjYzHXzS7QjIPa+N2g66Jv/j5z39+HuFeQs6A9fKTFee4vtPSXUGJsKT6m5iF8EMI","w/T3sZoEjlor6Nniw6ldFo7kTi82kOFY3xHrfrMq23Xf2amdNZjMT0hEge4sLydnwHp4eMLZ9LtdavLtuhoQGmmIgnAkfV+/","ZmGRvQOLOK3tMiK3moG1FSXe/da\
B0KZzdbIpKB9WZxDdP2Yg57t37piKs1n4sGn3v/mbv3nAE5+mzM6sZ7nf8rq9xYvrXS4D","ZEQG6Ot17ejbJuVKblxnWt4lV5vv3SacZjsqFdiItRoA6lrB0r3uzd5K6RToGZxeTc6AdbucGdX9pZhw9B0QAZ6xkgBQZ/nr","5z5y2gMxk293yePbQEJIAWf53p9Go\
GhBpzspFEGZjTsdwHUGq1eX85q2YzlHpr+66J8FKguQxVCOr6qLn7eVxHfFVGw0ew9P","PSU3JzIfidkAjrNtrm1bUyZ7VPQIEJt0LG62oyA0PsvrkTNgvShnoHp90pgr/Z+DneVlpUq3Od7uHc+XBN3FrK4Ijy/9kfTI","rNqkI425sGMgcANg6OHc41TnxlqggY3\
POjOsV5czYP2jnIHq9cree87aYWTDlucj+retYLqbaC2uTWwq2wS9lVltG3XL3nyr","e6rLaBcpT4YtqUEJzzsvvBn51AHrDFSvXwBNd13pZFtJSQ89hQ3IjB2CuZhM3FWOcOnxbRcBicwcXS/Fw8K6yZZM14km82ew","erPyqQLWGajenLTPdykenBDJ7r7xY4nPE\
uYwE3F2aBHCUGZ1ikDda6fQUyZaEXM+k4nuUwM1HXTYWYIzWL0d+dQA6wxUr082","mdihTV1C5/ceVrp3YQBk/u/M4H3kKTZ0xJz2/jI7XspvMiHeomfbl3V1i9Orl1+biS38OWDv9cunEtYwa/1OndJ0lrvFkpcu","nasgGibLhjHxWXeFS1lT+zus6CJmRGZbcDu\
S/QoIG0G6t2kAPHsvmh5OuguFFm6g6/YvEBktrB18ljcHWB/zbg1nRvXqcrMG","L+xof3pKVWOtGjwO1KRRB7vzAu08iuCw0kS5H2HC0x3w6QUj3Zeq8RDC6U1PmsIcMUM4JqFIdZvxSZuNWoZ1n/1szvJq8rEu","zTlvnPd6pabe/t3s3qwD9h027A34BjsGK5x0Y\
9unbsJ5ZHF1l4avHHJaWrYzV4YkU92WuPusN6yhq6+7j43Fzy3cOc7q7cnH","dgjFp+aTe5diJ9/pz7MBQSPUnbGAfen789uwqPnbQ5AHwMRj1Txk/h2d0H6z3OZoLVDD4wHOPkQCmM3LvvWtb10xqsnkFEYa","tWdH5l7Lc0aah5qYZ3kz8rH4sM6m3+uVTTqQFWB\
iac302+KCSbQNOt0ptLGV+7CYxnOSjUdX992VeaynXn8fv42Ik9iBoNiT","XRnMCgyN3OL+s//qzcuHzkjOQPXmpUvmCjpISVeyEH1f7BQw0q8577Ev2HCfiZEXwGqHJzQz/d6XyExPuJiM8FNxoM/vA1B7","rWAFoJ39V29HPtQO/6Hm+0OXr11vtKePN+ATEen6Y\
JvxEaAH+PT1+xKUe21r3PWApBRxXjwZc3S8++Z/U5tzz3wXvbrTG+Hf","GpT93ve+9/DaPMuD5Z//83/+6M/+7M8+mJo7A9XbkzrOd6A3s60n33RDA9s/cbJ3wTNXUa23Ix/Vlqc10zZ4eCFnmAw28tSi","ZEwKmlqk3PPGGlK/fWC1l+3Pfpa3Ix/KMV9noHq7Any\
wIH6r6bvICozY1lBdRXPfWFXjpx5QE5MJH3pw8m3y9LbZOEDTbU67","EV+Xz4w4+WKu/93f/d2jb3/721e/1yE31+yBtcGxh6PeB2nP8npnCX/605++t1V6Bqq3LyUS+xwGv/l/99dGBlgH/Ktf/eom","KoCV1dCHu+Tx0X7LlXmBmAqAs736dlzo0hsFZfLZxlg8x\
VGk+nkG8N0fS/W+Mr+zvB/SNb5m+E8BzcYMgaTzzEQLOKZvrw08","JU+7L/IWL5iXDjuyF9WgounJQcc5kgdCKoxIVb8N4ImxGkEfKwrdMIezfNpH1Z8Z1buTL6+ZE3cN1037LhxgGla6HrhbSLnW","3VnuIzfLbU7ecL3up7N7nOj9HzryOY3vqvvbdMMupmX3c+/\
1I+f7Wd6evC9xWGegerfyeM3kWbnSmKkdR1mGVIDa6wWRGpNz","24y8dYuYI9mhCg2P3zuG2uIUuHVHwG7CNd8djqgwR2sMz/Jpx2Gdgerdy+McHQ90AIz+LiD8KKC8kegOM63JN9Zal/DcmR8J","H4HT/uwtYXZQmNmBMiwAJYOmMYHYeaeF91feFWCcfVTvhzzPe\
l79XhS7SACAVBYGD6wr1t/dh4EV7O7jrz7JrI6CQLv8ZjMr","TMnCRYueG54g1krBCpLn9YHvp7xtwDoD1fsjX2RHFKDzne9858o5bka/B0RsscKlafRaj5e/T/9/ettK63r6Ocnn/8kshzmn","uUz3LEAg1UWOfFZF5pG9b9Z5yc37Iz/+8Y9f2A3yaBO2XuuKeab\
E/OWELRPfAcJnX+W7k8u0YbeHGtF2FjJPn+bOGemaXv6p","+qPhwoBc7xV3tSfUqkPydauhWFbF78S/NC8tMLmfh59N60h5m3WZVdgbbp3B6f2Ud+FLPAPWu5XLWEsdkEamPwMZM/62fukW","MT3kuCdgwYD6vfbJzafkXg72gsnRNORIdwO9SvgajLoCe+9Kukfks\
7xf8q4GkLMuvJ/y+eef3xAVQFNQEuHeHYA3i+7/BcT7","DFB3MitMqtvBCAjd7KjgNIDWY+KlxVScNHtk9FlBz1I568Pbl8s7TrOa2TtxU9N3hS2NNApd/3etrqSamBgZi+1BYNXN8HZg","JpOvezC7r/vVFJRGnGMvQ+I0hk6O72vPJCjU2eH+7qR7jb1Lqd/iLG9\
P6o/0F6uiF2MC6vNdIzx9WZD47tuNteIKwriO1hZu","0HwBrAAJWtfTVsVSNbEeCCHTErd4UXqccvWBeG5n6uyzeHfyvvkOz4D19uVyTbZx11gec3TIzFwXS2USrdueN+SBZcbndV9y","8gJYdYO9bl1cQNqBoHWeNabKOiC/c665R4Ybl3VeYvNuhbPzfZP7Tm2f5\
fVKJ9c20zKIsJiEJHV5Tg9/KI44c6FtWv/4KXl8","yj4FRj1ZdSMpBgZ1STfjGtnXjtI9+yjerbzvKwjeN8b3KcjlcnqXPY2+zI6hBTNxlPN9TEHSJXhMQB+BpveRmwj2HY0+Mgl1","25dSP6EIZgW6hSm7tWDEpu09I4123+h9lrcj7ztQfWj5/FjkIiQCoFjLN/5\
mriKm4T5+ay9+xqbqaqprqP1+B6WPPL2Nglnr","B5BQPxkWNNbAzu2H2r4tuzeciuM4y9uVDw0AOG7P8vplz+yT9uWp+2FUyEhdRzbcHClA9Tg/wIZhjWBr99p87xRYSVj06t4/","fT8r892J4eol1yhrE66CV6PYz/J25UMDKnLq6LizvN4I9iMne0+12Rtx1keFU\
WFcAGo25Jw98ph/QiHuHbpwCixKASEroOJI","lwnefpvJt2D9mLrc4RFnwHq70r3yP0S5a2ujs7y8tK+3jhERJKSbE0y/F5oAgBpLadLNhJv0HkJYnu7o8/qNjuzQev+JdYGb","fYlqHalPivnIJ3bfCNazvB45WnT6IQqn7llerzTAU4gBtmRBcpfMWfBc4mEdoQX\
QwpjsOuyAmb1d8kjxoL8/7qzfltqcgGhe","wuMvk5RG5nqNoIX8VnW01+F+ljcrHwtQkbPevFk5WqXCIhIzNaLfW47H3+00G6DDdOQDP4qzKnGpg/1WhBCCYFU0v5Tz//ii","ZmagRz8XZTvrB+TOPod3Ix8bUJEzYL0Z2XGWBZHGWDUeyyEQgMwuLbaM4tPCvPbmm\
3fGWR2dJiNj/FLW981fR8OP2PIBWJWh","bdPRthH8XXXIdVbxLK9fPlRn+n3lHO7yZuQuF82e/R886FZRAsdr6nUR80gPrTmahbx5zo+9uUAlvgq76mLFue/Xv/71Cwcc","MvfMILq2T2FlBkqnp+GcZ3per3zsQEXOgPV6hc9aVEA30xth9pHpw7/85S9vltu434J\
le9/1lBub+N0lV8Tnthtq2nnZ0cLl","BnpJGBvDvDzXFdZATKXcFW5/lk9v1u+hctafl5cjp3ZDleavI+RHGjPVUCQRAdKEFeNQR2KsFS5pOcrPCw72ZvK2QpgNIIJF","+6KeZHGKHQGls5/hzcvH6qO6S86A9XqkQFNrq+EHjSJAPHxKaqqLQG8Hkt8ltzrY92LjQ\
cZu/s7BLpMyDI1NcW62ZT+b7o91","Bq/XK58qUJGzPr267FUm9W1baofI6Nt2Ah3Tb363oyine31YDTQ9Aqv929Uhp7dRsHmxoK9OU2JQRV427DYfBYg1hmvPIojn","2IconuXh8qn4qO6Sxvmd5f5Sl4y+CGCQkPb9HdjdOrdVlL7ummc7ebd319iuplu1uomNFEh\
Eq3YtkOhWDnSZ79IbBej+7XXe","SeO+64XO8qKox7P8U32cAevVpAHitaC4fb7//e9fxVI1ULT+64Yzib3is2IqaqO95Mf7rqIK7sqoh2VOQnZi6DFb3WkUQrqv","wIcOSsvHeqPzjODLyadu+p2S8+LnV3ewz2csn2FJsEA//bu/+7ureznfgdl8BsS6wgXweJbJe\
B9L6itgteMf5uWTCYkLnedg","7wERQhMcNT0CbT0/v4to7Ypt16C1589yfzkzqtPSwfYsDxOANaDSPewEhvJfIyGzK4Ptj7vub+/Swiw8NZh0w4Sr+9ij6FmV","vhvouQcgSQBbqpOstK+zBaJYFVYGu9ym643Ocj85M6r7yRmwHi76aSfBOM+3v2kvzfOdD3uec19\
PxXkhPGHt6FLL6/Fty196","5Ba7ctuUjubZ20HYWmZkIt4BXR33ndo8j3ovJ/axPsv95Lx19v1lr9217q/koqdZWQ88W8AQeMByKlB5/radV17Y9eGuzGJE","9dabvRONLpOTidmvpkdvjdg+Ym85UR8WttbPWW6XodvnaP+Hy5lhvZw4BKKEpYfJICd7Fram4/4IM\
GV9ndLnKxxC2U7FpTD3","JtHul3y0PYSjeszk+c3MYX1X3Sb5zKweLufZ0leTM8O6W/baXf15pJZR1/rVl1XTsMv3GvpgC5nbHOwv7Lpw2+ZXjbVC+Ro3","BVnZppPBWS8IxEoDG0A2nQ2bKhX0zrOcljNQvR45B44+TIBNgcrvdlyw60JPt+rql8Zq1dF+NHh8JSg\
UszkKxNyMy1FaDQrt","FjAFrG5z2mN5RvYSnR0MdpbTcp4lfb1iFvss/yQlH+2vNsrskrkNNPa0Y4UhIjbb64nsnWS7V+jCpnIvXAx7AiqNTt+7MLSw","+xBE0tlFAMVn5dmzHMsZqN6MnPdXOx1nVdlR5nDAsrsBpGFWGNgW7qBuflB82RjyFWbVoM59sY5uiMrrz\
97stsX7Wb8X6Fxz","eIT1g+2IZ8D6qpyB6s3Kmd1/VfZkV3dfqWU00nipbgFVa4priN+roQn3WWVwdbrNyKn1gQSjGsGCOjvonsZWSMMswvaNeb6h","+eTst/onOcdRvR351HXucmFB/0dORvapNnuNb3EBJtSCA2jFi5G9LtBfoHY1G3hKuvtn/Uyc4+5BAzEALMC\
LyqxEqW+TssfQ","n+Wf5AxUZ3nXchGw2rv6tv/3PIbxT1n58s1vfvNmUqhszY4uDT7vO7/ilrrtBlsYC7VH4SY8oZlrDEWX6owMOInBqrl3ymw8","yz/JGajejXzqa1MvV5yjfi1IXBjSiLirstKuhul2UHs2cWQ73PvOLS+AVV/KlBO01ZgJGW88hcyV1nVZDdrHL\
Oy9pZhn+Uc5","A9W7lU95lvDyIHgTm+rpVQ6T6ZKcYVBAjftnQpmELFjc3BPeLcMj2wx9wcHeNYGdFRQi3+U2FirXb9W1gJ4rek4awM3yEGnO","ouj+Xxv1U5UzcL8f8qnNEl4un9WedOgWxr2fm2gAx8QZYOJY704tYxb6rXV818qCW83APZXIsVbQKjDZh0pmCTu\
XyTgZnUL1","iK+zXDfImWG+V3IU0vOpOdhHEIie+deN9BqTCYCmn/NbTX/HuIawYGzd/+4uOQlWRzEPtTN1qp5e07gL9/XkGyex2nlhRMHP","gPXpHe7wocinZhJexv+srzs9nRm3LTC+rPmM2UdemM27ZmZz/WVWYXwFrPbavxYA4EzG2JiDkhzu7gFGItn3Kcytk\
KOwhU9R","zj6q91s4gj8FuQwI6a/8UV0yx/Tjx27wOPASl2m3YDOHVsN0C6l7RbB3EWIpIPDiXEPpulUMJ7vgzr2wUVRrzwprOIRTWc0Y","dhbxU5Ezm/ow5FPbIvnxNRiZFLMkrzN9wAcQATW7qTTsCchNeo7lql9s+6phEoD8ymxgb4KIEkaFIWHNFlTQrF+3Ne4\
OoZ1h","2Bntuz8Vx+anzig/NPmUAOvxtZOcdWR2D3NCOvZOCsIVRuwuugEJMUFeGrt1Sq4WMp+6CU3rNsZMt75EGpzuWBhWxd4dgbae","kxb0RSc/BYU4m34fpnyse7pfHjjYOwPYTfcQkBHAI5bKte985zsv3MtkLI6U5BzloXKv4CYUcAeMEi8X/IWFdfYQZZTJh\
t+b","FTxawvOxyhmoPmz52Dfwu7hmP7s/YlXcOl1GV7/2EBwLl8ei4qPi35buPpL+KB9w506wgqQTyb4daEW/HeTVVdVzzXn3pZJH","C6P73Mcq5/CEj0M+ZsC6DPPx3caaPYMBGDVKHRsTriC9ufbd7373xp81sncKvc0UvPVE5q7X42grRWz8FPa0I16lI7j0Y2/\
k","u+QMVB+XfEo7jj6+JinABtnYR/ABsZGad/Pb+L+LEyNH5ORwuc1tLAbANMzefuqQtDOJULU2aVdPdyahv/fvxyxnoPo45VMZ","fC/ji27/Zg5iVPa26rI74UvOFezJVvft+yeZVSNUMSsBntvGROW6WyjTr8dPC2/oLIB3fexyBqqPWz4VhvUP//APL/qRrife",
"+J1NsjmwuA51hMcsY8HsPvL41Crr/t4QA3EVDZLDwPi1GjTG22+x4xRm7pfxU4sWPyY5A9WnIR8bYD257uclFkzBTpzBgQGo","YU97M4MRINVr0t07LpCv3CehvdSmAZzirXbs1NEz8+KuoK6UUdlaolOXjW7/WDbz/1jKcZZPb8fRy8RE6ttcPQI/TY5NmMLP","f\
/7zFzYk2OsH+be6W+j8JqDUJNwpuTndpvZnzbO9TqhBmz2zfgDHmiHPbimLqvP+Y2VVH9tIe5ZPa4C6zGRZNyIY8Z0JyDzc","DKyxkw1P6jId5GRHsG+5YVY7HKHLbbqZ1o6z6Fohy2tEvG/x7N4SAqvy/m4386HKOY7q05aPgWFdLiJhV5UhJQ0/mr7693//","9y8\
A09F3z/NnjdtoFjXXGd93b+C6Aqsew9UMzosm8R2SUJDqYmSg0xc34nWes61xpzQ7M7BnCz9EOfuozvIxzRJeXgOH+Koh","I504s8sCSwu5EcLgPmELjSzwe3dq6Hsrdx4fXyDh2e/UY0EF0LBNa0Z2k76uC2pI/8cgZ6A6y8cCWJfZRA+oDIOqKThBntOX","f/GLX\
3wFXLr1sQm5ri8eEQI1oDam5EsHhQIbf7tMBjo2Y92j6miP9dJiYIVhfQxrAc9AdZYj+VBdGo8z8zdl+NWvfvWCa2iE","k73O8s74CWcyocY9UitrzMDtNjqK//wKWNVW7GLjLi7eYNS91vvdNQXsJnwdcQp0H6qcgeosHxNgXa59q7o4ebYlHr/VyPw1","i9ddGnr\
aFStLf+fzhg1Aa7uPTpqBZVH+307wSbQoCC3ROCCF8tUUZO/KIAfdXp7zIcZdnZ3pZ/lYTcKL4IK+aVGykANWVreI","YUUNXvB3bevJ3le1sMgOX7oKKt0O8EoXFounEG5fgLLURjTrFKab53WBs2j47sDQ43pk7EPxYZ0Z1Vk+th1HL28hCuOz0udF","q4/ouwCrY\
Q4Na8Kg9HlL947ycKsZ2JlAAAThupUD8Gn81V51LeMWQBcMG7NhGU4r6UNhVWegOsunpDfPEwnQgPDp/7WybNgJ","Q07tFoqN/fKXv3whCuCUdfUUZTuKCwFEjUKtqeflpXkNewBoe0fRRsN3lnEv83mf5Wz6neVT2nH0cm1t3H7Or4WAsJ5GamnV","B+73kQG2Rq+\
f6vtP9yzdFoBTc7GOse4AulERutppVLAoVO0ez0eM7X2VD3VkPMv7Je/bjqOXa2vxzv5Pv7RjQg8/7vmhTrZh","iQHkbiHTybXOGJ46kq/+slun4Pa6vzrC569IVj4t+1Z1Q/kCnV0CN807mqZ8X+UMVGf5VGYJL7PUrgA20lUnwpD2pFpjMVlj","3WKKCI+4Sw7B6\
sgc6zakDaFnl9r6BeLKwJUX/9rxboqy+7k3/fddzkB1lk9Jry4PyEpn8fmny8B6KrstpSx8FrY0MtYWBuYd","t8mDmRVaZ6YP1ZuXTuzF/N7FjZtZoZHzd0er7pCJ903e5xHwLB++vI+Adbn6Jx9bJ95ObUk8/b/saZt+foMfR0HkWx7f5dQq","hcOEICwTsAxLRhu\
Sz6neAtfJ3lmC5ud9+PzVX/3VGajO8skNiBeZucegbLC3+6r7GqW+Z/6GnOx1v05n71Fd+/2VW+G8bKeL","j2uvbj8WM3H+t8keJjWrrBXoKN6kB66+Dw03QHWWs3yqgaOX1/20M/XcQY2R7KRYT2cWp9kZw/q0EKDbfFYlUY9vQzK/FZia","cL387E/XAc7PfvazK\
4Dqbgunpv3fVxPwLGd5m/I+DNQjDe7spBjgQTYaulAzseZiw6MazsSEHJ/WlsMtYk5JwaoR6mVRtV0J","EBs2Nb4shWxs1VH4fSNe3/Xo8ikdX3+W90/eB4b19NpHbV2g2Tx9AyHpxNr0d4uZG3s14r7p++7bIU+3yVUqjSDvDJ0XipHa","SOvFMl+qWCRupCtq6Nm\
amu/LXlZnoDrL+yDvi9P98jrIs34sJGX8ToiLGX/PFLSAEkY1y3ZswldgPlr2R26dDfQSjrAeQNqg","MXQPKJnerE1K7AqoAt63aPVzZPpZ3id5l4D1PE5vfb6BrEdxkrONTM9aEI/Zvdfb52HAfaL5X6iJo4XMFU60Mq9uI9GV1xYr","z+9mDqGo37oB3/sg78tId\
pazvA9Lcy4PgkI7E8j3xJnOsW530BG+7m4d5Ui+EatYtivpiF3dyqxMWW4zsXukN2zB/cCne1iZ","9sTG5v9Jt3u5v0s5A9VZ3md5+g4G0h1nVTfN9PNvf/vbN0BkN4ZuaLBXtQCgEpduc3zq3eTxbRvbTwJdUtNpyJ6+LDgUmO09","3Ud61pjfu/j51Nlhb0POQHW\
WD0GeviPA0nf1cz6rwQVm3O///u/fMMAeL18rylKbHsOFrHQy7xQO3BoUarGyROYlXfsHYGSM","v6e7AzbmovEW3f50+7XeppyB6iwfkjx9S4BVf9TIPri0MZfwoMHjMICrSMxlWdYOdbpLvlLyMiKJNsZqphxlYN8rHkvAJ89/","o9iJuCvvfBes6gxUZ/kQ5Wl8P\
m8DqABS4yvhwsj0+zngtPvelSnxYW8pmN1HboVpmRqQEdjZZTbMPaZk96Xq0ppuLg+wakbu","05jfhpyB6iwfsnx2EKf4OkGqgOO3mnYsKv220epMxEascym5dzvv72NZPS0F21TMoYReIMP1UfU8QDOAXTYzwiFvRGiwmDiN","0kLvO8tZznJaLt6gRXLKLKvr58g\
Jr9/X99Qj4jv5Vn/5fcrxGNM5CvFn+jHvBhnZnn3JRsmebtGZRPvdcMTtadGmd5aznOXl","QeV1yNFa3e6mYCaQn2ozsa4pHtzg/+6x8cWAu+RW+mIacpBxGBaneHdQ2KevQlwmY9cBNbzBSc87hqOLI1+3vE8xXWc5y/vM","sC4CIPU/EazIfQANq4IbvdcsYncR7\
fvukqc9BnojY1dXS3h+s01xM+GZHQQ6IuhLAFkPTqyTft4xy3q6SPJ1ydFCybOc5WOR","izcAWBtkHAyhL+/dGDq7X0tpXD0IDtzg/3oQsyo6ku1vmhfNC22uN9IV142vQgu7IVd/a/iC/wWG1Tx8nT6rHlhxlrN8rHLx","mgFru2a6q0LBaW/7guh044KGJ5UYiWC\
vW+iU3Gun0O5bNcK8a/h8My8TjaXqJl6c9UDraKfA1yXnRcln+ZTk4g1vAoBUeNcm","JjCBA52v61vf+tYLTA07Ozrh/ZTcuZAZsEDMRrPLfNcLlXF1OnIKwRR7WwGgZ9PvLJ+iXLzFXUtYRSNd++t/34/iwrpp5312","Cj0JVhCyf4EWuieTe3OtBpJ2S5luOVOUf\
RMO9Xe9zcxZzvIu5eIN6b9JshHre+t/KvgAqMEK2xrXBdQtZY42Tdjy+NReVhIA","MAWUmlbWBnXP9ZqPFjOWlaGHewHjUR5eRs4xWmc5y6MXTLP7fI6Aov2+hKIR7TYpAFo2LEBSdh8fYan1+K67APZOn5WEBqCg","ppNp5vvM3rFRHRvNjh0zzMEQc8/YrfPcUej\
965Kz6XeWs/yTvE5fsBn8Bn53XbC+1yDwMqyRgmOX7d2HCd65RYwwAxno3lXM","wm5HPIGjMg+VAVo32+tx0a+Ltp4Z1VnO8uYAq7N6Xcg8Mv25y2/a/0e6W0OZHKvtPgTm1vgAgaAoHpNQQKdMdquXUkgxV56b","7xD3tj2mX8YUPAPVWc5yWm7bCuplBXCJnzLxN\
qdYCUno2uEdf4VVdRv0lwar7ks1UlOw8VJ8USOAq3tdtXD+in7vzgsvK2eg","OstZXi9gHZGFnkhTtgaIhDGNdVVfd/1SjXLvwacstS7j25hwZ+hCN4f3nTQKXSHm7+waaMav20x0ac1RoV/GsX4GqrOc5c2Y","hJsNNYibxWSzA4HcDfIGSo6O7zI9bqCH9Plbcw5\
MIF7PA3Ot6wO9fGhgD5hoIBhRCWzeM1Cd5SzvF2A9uZ7Vs3i5G+XVcoIH","mwl1/ytrhd1329mIp6ysW3ONOWFVR1OSdbj5PmClEI2x2syqIQ/kvqD1vhwEeZazfIjyJJbOno3rUrtaUyLN2/e6ONkEGoKi","bzMLT4VK3Fee7nU/ZH6z6d6OVAdaPPhAp+YgBO2sn\
0JhVPOZ610Q6e9t5t27PvzxLGf5FHxYFznnr4GfO+5S/+Wv7onsiMxE","BPz617++2dPu+9///s0MYpfp9d0PcrCXxlk+w+bs2h6MqoeWthDu6Srrrh+yUHpsWxmf/49AyQnPZznLWd4cYCExAyxjKZUx","mXjjm2qfBnBcRiyu7i481we4ukvwDmU6zOttFzdj6jY\
PI+xY20Zs59teoCyKXdqNwagfrHtl+Ux63/ve9x7eGmc5y1keLEcM","iv+qmNAtnmpO9uzAkpTGZNbMfOWg0GYKmkJIe1Y1FL9mou1kmgn74QCyTlWOdItjhWIunuUsZ3k7ghFx0cznu9/97s1uK91v","DrsCOj39qhtpFsTsW4fY3HfvupNmYP1PEraIsaiL5s1nz\
LgpoCBScVmNrxBQ6vfJ7Jh2c/+EPFh36Pr4xfz2t3/7tw+q9KGa","r0N+8pOfvJZ0znKWD0H+4A/+4Orv9M05yHT64BwLr1+zdmAAUPPMSEMTBIgyB+dZS/YeYgbe6rOajACcHrtToOpROoK/mIQN","Ku3GfMy8huUPYM1xPgNY3/nOd27u8e4BORVXZlapU89JsHv\
24a5ZiFLZyUdnNV4mcPW29x1NId9nlkQ+eqKIZ482YPP/0STK","TnfSmsFpZnC6tKqzQkcmQK+VMXte8PBeatEZ4p2nXZbb6ms/d5+2um89PaTddz7uI63Hh7z3y1eYaGra7b/aXKxkT7TqTivS","qF8bmWlsJUzwP2BroOh9yjry9LaGLUgNqNieuIg6io3aUUYLl\
o/2qGFGmmmkkFMJf/iHf/jor/7qr15wpHcz+kH3rehHjWCW","EtjtYNa7RLpAt7T3IXJbwOtRfu6bxw4AbaNTMWv37TQo/bQrUOkOjnvKWdug+nyYO4j4KD8Goz0hc1ud3NUG9bGOdGXFUV2c","Au/7Dmyn8nCXnMrTQ9v/VUS7FSz0bf1sTllmUc3v069/+ctf3iy\
X0886kcbhDiucD6rvm0Tbfey1nBsIVNC3KgNlHhFqP9cG","le1106O1iqadKZDeAN8Pf/jDR3/91399E6+FebF/O9qfalz3Tac7iiO5r2jMfRLPfeU25TvK/21lOpJ2Xh39CBTrQ7gtj/Ux","9Ngk99WXuNkUf2Tv2e8vkzpql/sA+BEj6LX9vtsGic2kXhbkHyqvw\
ty2vAygkqO6H+tmZIiD3+e+HgaDlIzUDdRtjnvyMjMQ","u0ZwBif6jgcxq6OCe0mnKPfmWx3dOdlqqgGOxmiNP6kmQ3cZ/MEPfvDopz/96dVnAGs+DTztthI6BoAqW7trgWS3uujJN3vE","KavQ4bfptRt/K8FOpwxx37fvx1AAd/PStHqUtzYB7vdR6nZy3wGR9/Z\
3dT6jpTMjd9mFpmBR9W+W8dbc7CL36mbbvIPIqbrv","c0eHgr4OcJJ+t/c9xRi2fu1+dwRiZc2Xy/Su7h+x3/uUx44H02/m71g0fNQjQhdcF67k0OO+o+sBe74gnFAnJT7cNfexXG6C","Qm9rDAUvk9qdb7MClQCgemiDQgMKnRCojSIPso8TbkBtQKtTpqTRtN224\
sgsOhphC1A1W3ZZ6qPZgOO5+yxhOGI/GyB259z3","7/TqH5LXMpjO4Ox0un/+kdnO/C1I7/y17KfqrKcjHdVf26NgexQs3Dzs/Oz39pkNwC/DaI/MRs+qyxHs9BSTvS3/pwD08hYW","3rIbFDYz3s/u/jx5HbOvPmVg1D5SH1RPZO+g2AiBEgd4ML+PT7QHJd/rROb\
bkBi13wWVMc71PeJ25FfATnF2oWN9QhDXyDsA","NTMT8/vY0fLnnQWoApcOUNanjD3KXkdq7IeRQF50RuXpOiiME6vYnd0oROqjASQzao0MSPdwWPf2/k5ytI2UEXiULU49Foi3","2G52FHN3Lg7WBgK2/iY9rLdHr1UP1InBat43o/dmhQ06Ljs/1eE82/zQAR1qs\
40jNlPdv8+As5/dppRB1SRPxe9lmru+9mC8","++azgIvffWp9bBN7pEybTsyklfjJ6om+08HYTKC63lYCPWpf9l51s3WDOXifSaxbfVYtdNcJluoqXLd72IrQjiLTFGooJ99S","r/vNLMQ490bJgV1D/72j3xVc5zXSCYPgHNRJdXj0tmaNyrVUoMxt8uqk6rtGh86\
2NE3XdFL522aPPHf0w0rVUxWYQmjH3Rl1","bCC08w+094JU+QMO2ooCa0vgT2/m2gw+8j2/T92NDOhN2pPWAJpyVRe7RQlW0Pzs9ihYtX4eyqhO3U+/mJnCbFgVpwb/GUC4","K27rnHPf1IX6efbs2Qt620FTGwIVZ3segVWXurWvdFUJUNpMFcB0AHNtD0B9znvr1\
7QhJyvrXucGymwboRVMkXWQoncVuTQY","IEHazURUisYAdtLsIYoaZe7tSFIaK9+tuPqvahaVhXVTwS71YZLoWPNsqeuAJzteuqXeHc3VQ5mZPEyacw+/D0W3cwUQpWzS","s8FZNz2cZ8W6qfc9waFtlU+eAI5O533qhg5orxHhDQUjzxQgfZRPu3V2uUHG2qa6udt\
u3m1GquZ/R/eyL+1r613BiMqLGXfw","mBUT44ao/0wanp/Bdr6ri/rROph2KYoyTp0DoaONAzogf7Hqpj7TznpPfro+T55qbjd6vEDWNb+sDnXu3YBfWRq6VHdOmVhn","CH3fANhB4NQAclWCU+heVmL0Ll0HXO2EtWlVsv+rkJRbwXSgFmAr/c5PzaI631W4hjSK7\
04l3w5ZVOFd89hDM5qvUc6CsLLX","B4UOS2szpSoKM9A7GpNUs7pMaQNKFc2oaW/sHs6xGWOVu1v7tGzarZ9tVnVA2v4IbdlOqP3n79RnXQ57EPIOpiR9OYqS3s5+","ddPyD6AxYee7Nm8npksF9REBjfLWfZq0E6eysgLJAoh9oF7okDGHGhrwLOC7n9muBYNWnd2\
3SdPVV8q0AJe/6r5+qjIjzIsP","uu2jHPSx5xDeJYd3qQwAsOld76sidVQrI9GZeh8U3sretHvYxHZ+U5KyCqNkOzbz7KhCLKbsyHGbaKAeSgGwlLUjhZiSUm+s","qKCtvGWRRz6msgRKMCPpCNNHR5Uu5jH3lW7P86KGDTDjO2h+R+SleT3qJC3DliM/kfTnnRvIj\
1jViLLy7Rk8R+hCTTMBjcxR","7I6OcCArf/2O8/1nP/vZDfgOk7bKoqCMkXaypkxMW8yn7o+6SGpV+L5Z2sUts52ErtenpCx04ej51luDQU9FlRtkDEBlS/3o","K3VXnALcU++pjt1r1wUvoeylll6KLaDDzDiNo2PV8VjUbwN3RC+Vdr0dvL8ZJY3QpdwNVqREKnI\
EkPSssyO/kJFAB66DfvsQ","OuPJtAQKe8sddVBTYE/nymMnEEgdojrqNqm0w7xjgFp+ulicomKJQPgIrNoGlZrjR4oHrKbz2EWyHYY+Kb/3Tr3N/eO7bFyf","wcz/TKGmtScl6gTXMQtWOlqZKp2qm0Cdy6uOOP9PPgGqPGGF7UP0s79rG/rz+fVAdCTquWZy2eRRc\
Gzzqj8YeGdWEOgpY9km","JlVrw7X5wICaojtcwSBaQL5LHitE7dcqXX1OVYDt1+pR0JRPA3i+C5WBn3cfmUhGS5VvRC1IdVTWuPU7bJOlQIlZ8RNRForY","TqezT6X/3d/93Qu+sbKiNuhE+2qw5rdUe5tG8/5pbJ2nDa38dYLOtQa/Ap92GsqBUTD1mCoWnc/H967\
/Ui/K0E99UtssVMb+","Lo0CYX/rYKDDeh5z7sxnHbZV/M2SBSJKm5ldJqOea670cBT112VO2ky9uW5pmPQx2b2NEpeCtLhNOuHi+cvr61wV2hdz9r/2","H2Bsm6vngrt2q2k2g8J86mOkew1nqNXU/l8C0/7Z9lIH0izr3vhyA1Zefgp5AY0X1TxQ0JpqAE5D6Jw6Z\
UeSmnbS8hflbgFr","GhW1pYUZGeWAQFlHwWUa2Ptqg3eUKcBp3FkzWCdiWQSQLqOkdN7remcH+7/0yiyAUoFDWhhcR/ypu7YdYNt+RHXUcpTl3pey","v4xss+EumfzwxSjPZkMmcGYgom8mQtT7UVgJmXoZoNm+SoBU30z9hGVWdYOQaRt5aIcEPMpG97G+3XZfj0O\
/Az8GyNT0XNnz","9jnO76PLdVHs05P1Cwyt7E6905n28Za9ro0OzHCjJOg2eYHXt8O1c2NOG9Q0qE62pzTLHjCejmgqs2l2pqGFVuCOEPwRNTHk","FUjy72zE5r9oJ+2sTEdAdaGBlbuj/vw2imR0qonbzlSFVh86HWUd/4hBpKNZWV//Tl7ELnVNVlkq/90GM0qjD\
ssQPfcmAati","YCgb3UJ/ukNH63Y6cRnRpOXgXe27TVQybTAdddLurFxji/gh6XmtiqbtHmXZcUvu7acDvr5hMHsSkuC+3b+ORP/t95qYYpyU","hV6XTLA86mKQD3mf3+gv/fee23QHeN1HNx530epIO7WOrCIaqAekdKIRyl9/lv/r+5A+FrQZltFQYTSwEIA2TKf\
16/TUwPP/","OLTrF6AM+yDG5kO9tMOj4TqE53QgI2cVo2ZF/Vutp83QOqJ3xJr0uwWP8qp7SmmUVWcYobJiedjHZlnkbYFU5bZ3iskaKaOy","578y9sg4g1Kn/jvoVea6GTr1i6k0DIcMA+tAtH1FnQ0EoNs0Ljh3cqNAoA2fX28eMGKWl87Ql/qGJh3mp0Gqn0kXQ\
1N38oPJ","nXIF1HopAXG95KEEYX/cf+QP3Xrx+Mj3oINyCspUGVdnX4r2Eu4M4Ahqu6Oct6lzRKHLKnTeMqeyB0pWnwJAbGXq0FiS6ev5","bRoQ8NSmNnoYJSlKO3uBRoApRe+9pej+r4lghC1F7mhfAJ/7+CcKjtu0VrZhYROcCbCOmMyp0W6bbreZcdWH+0oVvYD\
zi1/8","4uq7+LZ2gM3oDSZln63juhDqVvDO1jG/5tz/N3/zNy+EJ2D2XdIkkNbgRU/ov+c7aGlbg5B76J9yPrlmKQDEJAk91nelb0B2","XVB1GdL8Vn8VQNVPgVbZVMFPvY7+zSqTuoSAa1lYfYTKVXO2erblzvUFQIHyUSAvaAOr0JobpYUarr+bjm4jeFfT9yk7A\
2pl","IRpp0/HG/TS9UWxRz53tHFueIhqVa7J1R0SdgNK18rG8rlSXl+4V5r3btq/Tdgvwmk7B/1bA7EJz4DX3WbA66y8nX6bjd11v","8HgZeRVm5r0zUcGX1I6ubI0p84xr2/+o8zcWqKDQd+uo6k97YcL1E2m3tnN1sQNTB/l+WBPar+bXl7EmALB81FoZ0V/5yUa\
A","YK2ltrW6qO8UOHKXzD1Map8BN5MXyia/1entwxqpmXtqwKvF9/g2hUS7zQo0gMv9R7auDJcW86GU0uqo9UNBdTNmLZyMTwWJ","ddKp+XyqsEbgjgIFWg00o4KRsuxHehpzTylTSOm1HpSvwKbBNVCXTmjg1t3eTbGN2QGgSy86KFCymhmN6h8lm1NGpp2xEfW8",
"FedlAOtVTch2lNlWt6Zs21G5AFbj71pv9SF2Vnhkg1Xz3k7X/Zk6O02Xa/65v4GRdLtWRAFCGUbqgnl+DVAzyPB1MgX50YCd","2cWRhrDsyaD9/u2rHOk2TcC3FoBJLXpfS0c9ln1ua6xB00fStG6NsypSd1q4yK9gHVU6kyIze3alDKvTvu3UVTr5mWu2sFBg","i\
rbjkjqClDnsawWcEf+71tF6pP4OoMBk3v6GBiCWzfm/PqUNFsMk6scocLYNalJ4b0d3+aw/Z28pPexFW/T5V2FVuy2a5n2A","zOzTMED5VQd8k63Dmr/Mo7arjgVgpHlbBHWX7oy0U9ZUawAqVjuDjTzX7Kw+llmdCuVp/7pIGenCgFVn4PXXzS65O7b/FMBi","cfJ\
QC0ZebG8MeA0S8x6n4Iizan7qLyYdRPbs7JGO3HlgRDtIO63KbLDadFgdtNPENU8UoPfXiVzKroJKO41a9Qe0cuu4Uwn1","H0x+makajClaKtwOU/OhDSfvgLhr+YzwOzZKWpRHfdRsVWe17bHbnU+dEpjV9KtydKAoU53rswbOLpD1Lbin5jN6fwQ2pfXt","CMq2v\
2+pWcI8nbwBF+zXrOc2f1qfu0NjFxg7p3xn1OpgFpPVsrYeqgdlyepornOA+127tv/YEddzZdLy57mL+H7qh8Q+a2oC","z4av1M1Bl9Vny6lM9ftOGg32dK156SRGB1L9qfFUbQ//kwI5ucr3o1ukvhada4/YCs9nUiDiT2on7f9GrEaaH/kaurylsykq","oE5JFbv\
fiTKr5N6vPPILzBrAVlCgWG0YCg5c5xrTSmeoWaaMZQAU1DPMbp1XA+5gPsqGiagPHa8sUbkFKErn937v96468Diy","6yAtgJwCmQ02VfKHMrS6BgZAMShtQS9GDFzKVUDe9cpUIh0UdZZOGnWdYjsMxtIpeR2t+qLjApj6PDvoDFOhx9Kw7rRm0mex","buSz7/AsA\
GkYziYC9BYrrEXRcnpPB0bgon904JPfowmb+b/R+/oDJ3zDSqpLff5OB/uROUS63kdj8PNYmNrZj3YwmWwntQNB","aTp62kZX2aTARFk6m2Ekq93cmZVtPhIMCN3tth9ASrDmdoq3vOpxA1BZ1Ig8lxIrsyl1HRKoalhllE7rBFC7l2gfrGD8V9bE","dRa4wCWvR7L\
BaTO5fe8WeZ5ZLo5bIDIMZJtR9QEqs/rREetyKIA2yNYgWf08yl/fXTOldVMdKCNrfexwnXk//7AZZ+nWT/zk","ujxYo3r2DjtxADhWxFwbnx9LRr8FuhhWLZoO9GU6NQ3lq5ZX+1pNSb+XPdanvX2GpAPKrQuZgcLc3K1OVViVgXLvjoMK17Gr","YKWPqHlHI3EgI\
wIuVazvc31GYNKp6ablvZyb/Aym+xv0Vmen5yha2WNnMjpataI9a12keurIvE2r5r8mXel672/IQk240nRK","SVGte2u5Jo0xu2Y50TCsfajsZmd78DoCaiNtfWutnw0K894BJou9Cx7apjN5bS910OnyMndlqCnaOpcnZvxRx2mAqDxUPzyH","GWGv3tGOWvCsaaY\
s/i8L/Pr1yUN1jUjb73yi9H+en73VaxV0xpye0Wk6RKe73IsOyad66zbVtS7K8AFly1niUOxR35WrOKuj","UUQFaAwUVoHqR6iNS2m9zAimUVR8Z0x2HjqDZdO9ZlyBO3J4747j2na+yi3ozbXOyLUsexM3itkZIo1S52RHPHnRifZIqU4b","dW6k3+ZfF19v/9Yub\
30u2F/NhLKJmgfDsHruYke97nSwpZ2yqwt0qq1nNTPn+/jM7Llfx3fLJH3tKX8tB6akc0zZR48aYV3z","x/vb2aonrvNtzsQHQNHWBj/14P31ZVV33de6V/++l1VcrE0EO0tIf7vqY1sN9YP1fXs2znvoS03uDnSYfkGXLxlWtJ43G5bm","bUxd+dx/s5BZhqtQnZa\
tc3s7HWWmINaO3NGb41L6nt2MaI8udV6Xoo4S1iQqoyrFVCnywdGqY1GUOjRNU+t4e+qbGVHTrqOR","/BQIKGtNym6lUyUtTW+nkfd2Fh2tCuCZrknraEcJmpZO9yd/8idX5cNsy3Da9vs396qnI72qyKudKJwZuU2RMszmu/o5op0K","kthGncUGpDKIo7yZtGib8\
QsKSxmh1wbk+bvjDZmmQMSW1nRFQKbBXxkLrBVlx9gBAV3QdrUSus4WmBdA9bWaxPN30hr3wLxr","BrE9owjUml71pINNTcj6fm+TqzY7UrZWRmez2ukKSJtdGZnqL2hnhMAjBTNIr3HaAADA6nJp1l/U2aL6Fso4SsGPGr6gahQx","w7YVpp1Fg2JcHe07UqqXLht\
ShwBb/dXp2BkwHcIkho/y1RntswG7IIr96lwmCybKfUDESUSto7Kio89+zzYby6Yd3TYDT827","Dl7SqylTxs5JuyeCbENzlN+bTpC1d5W99nSzke520SU97XzVf75P5qGdZw0+llPVEd522tLZwprgAHE+wgnaZk1zD7TqQzxX","2XjXB9eywOhah/RIX+paV+6eA\
uttQm/unA3syDUv7wZoCtKXtkP2uSptzcWOdJvaUkppead7tp+H9Pk2Uh2cgAHb2SOY0YWP","pKEG6sZ98zunaIG6UlDrs7u+bINS0K/idwuO1oXRzAzk0cyYdzeupQ74Oqzn+VHY2dvI8iPluK/03lP1AQgFfRr96/uqb7AO","X52sjJIpzSwCAq13A4G6PxqIms9\
JQ+fdpq103NuJna5llPcOUEBtO5npdn2ZX55YqOye6nQB2aJs0q1cmMjdukYe5zeDlvx1","dp+esnhGOlFVS8BHPgU716l/H716wcHeSvd/bXd/G99TU22kDEtH34g80pG+jmT37W1Myoh0uI56VYjmZU9Bl10VOClYn6fI","3ZcI8FJYW5bUTMREG2RXX0FNnLK5A\
qx6BCJ8Yt0mpiZaB4QGSHqPshnV22Hn+iiQfd+VnZk938efxH+oPqonm62Q/laGNGl7","F0d+fZ01JctM6yPS9psVj8i3gzR1RCYIPSwQlNG51oBKenqkOx0gxTjVDK2vRtm2f8p7tU/L+SQ620Ft69JmsXShAZxM1+p5","9aV5KcjX/HbQg9CSAnUHT4doqPvJQ83\
fMt675M7QBZmFripmV7jRGcBA4i46LbPYDcVXorJ1LDMc0B7iS3Pbx6XgAISy6Kju","pRRlW42jKZPryFcGWAegv1U0DVpHYhXOiDNSVkCZpA8Umw/1tX2J2wwjKDhzdZvJRtgrxcjU+8RgzWdmlCxNann3eypHSgio","Rjcm3Q0QBjofA17LC2Q2YDBpB1x7xJN7q\
8sdEOnlNuPakbfUzK5PreaqTiofzP8Cl4mT1vv2fz3OCeOdUJnvZsrL3Lqcp+np","C3tyaWTv2nrUfnSlO5Yog8HcfbW0yu7nI4zCvXfJ1Ttuu6Gnj+h89THVTKvfSSY1+NGIq2FuW+6AkXUkrtOyimrUpQzbz1a2","4lSRViLfRkfpTtGXsqobtndHdL6uI9O3ClC\
Q2tO5RivA2ZFWh6rDnLLsbW2Mvh3tJ82e8FIF4ojGegeYrG0bx/fcP6EFM1uo","3uiDct1G6YEq82GASgfCYKWjHDoXXVLOIz9TAUP9dEaxy1XK5g0c2KS0AJp0tim2AaxnKCpHTVj52kysbV/TvYPf83XKcc3i","gsRRfdNR+aNzu19iVnTQwNS+3He1bRAD+TT4q\
c8uwRGDibV6ZsvWowcxq4KTTOsgKsUMiYx3Z4F23Ppi/NYlNNufpQJbYXMP","U0iFdeU6u5gi6Yzdo7sgowPI22ZWvnMGt040Fmpb/4ERv2BVgKvjVkdWXkBapSvQAXEg1LieDiLeU1Nb+3YQKdvbU/0//vGP","r8zAmRXaSnUbuyLqHPgBAyBR53iBGUsZpmR3DMG\
T3fFAOatXdcKXlQIg71H30mlEfE24o3L7aAcAN3m0X5QyFOA6qNEj1/ke","W7eX6zBhbKp1r/21nTJ3kKs5OWKSqu/phIu+uWOm9JtOBFU/G9/mN4DLQurk0F3yuI2wbUcLJEul6/QVZey6jo7G1/dktFfJ","Onad3q14v5Xy15TSmaB7j7LCiAqu9WPt3QiUXYNR6\
B2U6PmCZ0fiApRG2LsBqCf0uL66soUy1prg22Qs4yh761IJZa6j08DA","JFSPNZv7PHAY/9Lc89Of/vQrna3A3Q5Z/ZqAU7NDBrZ5n21q2t50SfvVbwnU6/D2jvr4BlzbodqZ+qnp13pigtd3VL1R961/","s491oDc+bftpysLb9gZTA9FFXC/apvmURgc2z9BD7dn\
fsPfO2G2zTd3VssDUt86UsbXe6K8VCXtwuBOsJHokRhuIT8HaIBgI","YNqjN8Wrk7GFAIruN33LlsY4ClzzrFlJnba0uKPt3ppmN8x2nAKNmmAFsflrNT3Aa0ep83WPHMychkIUzCmysmsXQK/+OuIq","O1ZZpe1UufYr8ACKKhEHvnpQx7OGbQBq0vzRj3509fv4s\
Gqi7nYvo5vP+JGGUTEpO+OqnB35RwDPkWxA95v29781aQbRAtMe","NJTBdenqiNrPM70Xq9r50wcMWu1H3jfXtQ9QoRcGvacJQemgXCugjIzeyAsAN/BX7+jz9sFun5f8WJHRcta3Wga4SZB3dAOB","bdIfyc1OoUXNUv92LiNETQUnseisQKIdraaUhulMxmZfMl+\
WUqdig9064paZbd+aJQKd2anfpSZTTTQdpesKR6m6i+r2PRS8","Wr/NszwB5JqkAvMoWJWmo1apdRmYdAu+nKjz2wAP4ATg8laTyUBRZZ//J60//uM/vrp/fFjaeito233abExxs3QF4Jq0uy42","OLUj00N6uf1v0sfy2wZlUd3LvXqk3btd9c6PshVkOzB6f8NFR\
HjPb+IG62YoyGxXyeX1PmTK2HvFVW13SfswnXS6+WZ72q/l","o7Pq2cLybfFg8AXS6oa20Y6Ncj9q71vBqrLtZQ4zGUHhoLoK2YtwKU3T36MuRjUyDQGdpTXX64vpaKzQ9TcVlPp8R47t96HY","fUfNC8rH/Ou2yNIC5PIlP1VkDdoJAApbCl7ArAmtnNtHx38zMuk\
7+KDPbUetjq4jtSPUh8QMKRsd5/g42ue7ZTkbnKUzDGye","nViq+d3x69j59rHVzNLJfG+5gUAH0Jod2nnHlLlnszA6N9e1kfLUDDMglVkZPCwNA5D0Rp0UHPwuDzXV1EcH9Yvrj2j/vpee","iWEqy9fu9Td7Tv+ouUe4NgDTNsWl36BQ9a4dpV8sqaVSLLkTrIDKR\
jYvKIsqG/EyjdsKU/GTpqA0yqVhGv9R5PaB4HW4UigN","qbN3poZS7cbcIQlAos7ITpe3Qhs172/9bTqlLV/VXxWEUpptc23eZYq9DKqd/6axrkFLVLJ3znfR/TVDtVN9etpMeQEbkOsa","wo7GZZxz3/iepmMOaM3/w9a0I+WbNESnO5i0O1f6v7OAZT1TnnnOZEb\
F86Sdp8BwxHItyhcSoUPWt6Qjzd8uCq65WbeG9JRF","Wo1lqiXQunIStvapq+QUo/7d8tkpb8MoWkcFcuUAQvpAB166xjdtkNE/C3CYVs1y/bpExYCojI3zO5INni9sa7zZVZ1fMltF","gPyAppVjWl/j1qle5TKlXkZSe7umAZAAOCq7yK0C6tup6VeQnf9b0d7Zf\
NaMUEa7HHT2qp2mo5r6VV+Asn6Bfu992wRwj0BH","v+s4Zp7qB2n9G1WrPKazgVlNAPlpvloejGsY0/ijMCzv5h4Yp7xn7dXkHV1epV4abOi+MubWR9u/s2Md2YFbwWUEmNAHoF+T","sn6/OtHr/2k9q6vNhtrm8iqfdL9+Te2/J1Cera2x21/8vl0L9LaDIHeG50c\
PxpeoruSZ7rePMTUL4Fs/tm4fTdq0X9+bWZFN","BasIG+VkQAeQOaNGwagOOI3ifaPklnPIdH0LLRQ6jkk1NqOmQv92/dWeWUTFt/lXB7z81vem8auEBcQ6PssI+pu0u39RfW9H","UjOkCrw7C4CW55rTNQWVcR9Vpt3U1fbtKbffZxcC6wgFjnL0DlB1cqTt37ps/\
RhAxPoINzkyMztQdF1oI/0L3nxMZeT+dnDF","+jogtrPRm/6/fbWdOKoZWdYrfe3ajR/Lbp+HiQCZLfqJJUyNMm9eq4/Snn4o30R9SUf9OAS15u0R0SnLP2KmtaRu0/mbOpXp","I2mnnO98Vh0BmYGdGt4UWaVQiB6goGO4XgDYo4eOeRQXonHr+MMG2xGBmjPzdM4\
6YXvabStTuWxyVrqrXABA3RVECsSdseyI","q/PUtG0+dDJp8VXVL0GhMdCaEh1xR+mcgKIN6nhmzmMdVcr63kZmVP7BD35wo6BGaqBT5VQvTGxl9N4OLOpK5/BsfaP0oM7x","zcx1vK0j2t5z6rx75ncQLkOr07zxVPS6C50FSAJNOqsuAbpZtrYnc+9p4sLKpOhRz\
bxtbdQ/VZdDWf/M9ja9uhO0jzT5qaTb","JXXtq2Vb6r2Dsu+nTMEX8Kj/bIRkGwOsLug1eqGtdSyOjLK6t45UjVT2VT9SlY+iO9usI5f8FWxLg6VZkNQ4RqwqdAHJu6Vd","xZjPKCbndf0FfEObbamrydMARKe4CzDywrR2vVRcHdcs0Tma16OFx529ZOo4MKLmVTu\
to7sa+iCNMmsMawBrWNb4mejMiPcB","Gn4Q5xaSmq+A1TKrsqEGA9ctUR+hgafX6rJQJ1121QmjzlJrZ7or/T5HB9RNgZ8O2liQK0GZgXZPPCopeJLJI/1CW3QRcmeG","lWHSmPT56gxy9athf9Utv9U6oif1T9fBXrfJNmHhyPbDHel4+5b7nvrnyMwzogKV7Uvoq\
GXkaEN3Pyjpl04WhWsKeK4go7Eo","dkd4ldAZIpWgIhtSUGBu2TEM5ZUvZcOevHdPUdduVw5K2YZlXui49a+VedQ0LQDVidrdPtWPPHZkMxrq4GVO7Qh7rWVFvfgu","L3sAMdtXxiq/1Yv5GNSqE21n5ZFnnZsZq246ctNbJq76bTnVrXQLeAXMI0DyfunQ4+qPCYe\
amgYtYMFU4wIxY63/9OyB52Ew","AKH1pa4aJlG9bx2ro/YZYFdW1feq45p+Zap93nekwPNlae0rp0zALXPXSc8WqgsZZxRsbETZy5HUpCsdrK+hz3tfo33NVBWE","GiIBzBrMWGf6tq1rjnQm5aZCljKi4O1wTbczjAWGjqb8F0Y4jdY8UtICb80PzKZsyrYlyraX2\
5Riy6uDE+yFpWzbV3YfWj7S","bUKUTxt19GVWUVrA2Kn5IxMG8Gn7zhrrtH7nbvDXO+sXciBnO5QlPN6t3Wqid8Apg62JpC3oyinRwQvQBSpt0cmfL8M2AcV8","7zIhz85vJjLq//JM0zbbJy0DQ5n0BiLt6LfRQ4cClwBgYkcm33Y3tO/sPnktz0c7fzJAvunXzR3\
Z3lcHLHtqwqWJKn/7baA4","RavJ08YAijtCvSyk6C9vXQ1eE2uD4nb662AFViMbAOhooqHQcvR5pJ1NPWmUdoSWaXf+zp4OYPNndMar+2HVhG3oQIFb7JV6","rzk09czRXt+VdtURpOl6o/EnzR6MW9+T39vp1ddez1nlbr0x+TpgdPABWv5iE92/v/qsU7X+lbEsA\
hhVZ9puBbmyYwMLYG3e","6bj2oW/qsfFf8nUR530tBWZiB03364t1u8h/JwXa7rU29Fm/1WVgoqLbwBz5oSzKV2fCkjpA3SGjID+5+Ff/6l//ry4vL//b","J0+e/M8vLi4Oh1MmYDt/zYAqkmsFv1LvDQiVNoA0C3QUwfWaYFgTQGKPM8eaPtOuOyfMc9ORu1zAqKR\
hKabyyGsVXsO348lv","BwJA3FCLzu7tAQMbAGTtaO3EVTxRyiNlAxRXPZUZ1OdDOV2rS6DKW18igLcQVh00iLgzU8xACt9r0t9+qbaPuq3JcUraBvPd","QSMGmprd6owZWvbonpqNpN9bV9oVs2391nTFJjH6gs6zNfhXx+l1Gb260ueqp/UJtszbcb8H037vLhPy2\
YFTu8uzugTU+tRc","n5UQ0/8OcOHLJ0+e/H8ePXr0f3782Wef/dnjx4//bCY0tklY23YUv5WwFaCMp8xGhWEGRpM2eD+klelTaq0BmIlT4PonjNYU","gq8A0Gg8I4VgTYrbTu5Tu7+OTKNwp6d7DY2WT52s7AEVrz9mvjPtKCUnaFni/rvNlFOmHt9Glbymu/R22tp\
YUKURGdioHyZK","27Sjbv1MZTplMgCoYNl8TZqdhe1n6w992O2xmXoZeydDhM0UzMr+DDY1312Txy4eLjOqm8H7ClRfHuwYq15qIrePKiu3ym4/","Ojt/Z3JEGnSmflXArIyOle8171a/2qeDY5mkuu0mlZVrPfjts2fP/uzrX//6nz39/PPP//zRo0d/+vz58//m0\
aNH//zRo0c/","nvpTWV9++eXF8+fPb5bl1AGsQuaFY7d2G9dTglobUZqx+n2K0mQrlC04dAR7UmnY/i2tVQ6srMcb1c/iHkqJZchf0zqq7Jbv","yA73zm0qSmtvrwNQujjbKKwslNjZexs8tMFW3vohvLOMcjNJ9V0zQv7Kjgq0u47UbR3FNY2nnNOJ+F/mN+npyBT\
d75X9vjLd","+T51JJ1Tn7K6fc6gjrddD/Ssg18ZTB392r67EBT86O1FnNpz3cqAzXzcWz1qG3cQtq/b/Fafb9Np3V3n5/k3vvGNy2uXwsWT","J0+udm7ZLLMDnt+ryxucLy8vn19cXFyuPvPb58+f/0+fffbZ//Vb3/rWn1+l/G/+zb/9+pdffvnj58+fD1j96aNHj\
2ZZ/ZR0","ro+2/uji4uIzyt1o384eqaA9DWmEakMd2amepcidtdl0dY+U0zHFX1FInZnCdKlHR8DdoGSbgR3dqiDbDGyM1M6vvzoJlsQ0","rZJYooI9MpnksU7XmoQ1N7E2Z8lReEyxdVi/i9F7Dx71e9Qd0JF0t1dH1pqBrVO6ROk7i9jBo+Xdu0wc6VOlroUCMsC\
vDvf+","WguAf+qSmS0PR66N6gv9atyY93Zw3fk9Svsi21UXxCqecZ9npF1da9nrB1xA98Xz589/8vnnnz+7rvshO4MVn3UwPWUGbsaX","/vnFb3/725/85je/efb8+XMFfX55efmTp0+f/un3vve9/+l//B//X//QFn78r//1/+bz58+f/2gyMeUYRnV5eTmZ+dOLi\
4sf","XV5e3m+O8YQcNeZD5Egh3+b7T+WjCvuQ9x/dv30gtz3/Kvl91TSP3lFge5l0j+qnafaeozrav21mu1nKm6iHj1ieX0/GjQU2","f0eusCHk5u5Evrqjxk26X3zxxU+uGda0zeU3v/nNZ59//vlP/of/4d9fmU//f28B5rINcwryAAAAAElFTkSuQmCC"].join(
"");var S0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAIvAQMAAAD0z3QFAAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAOMpJREFU","eNqNvHlAE1f3Pv7MJMiACHHHlaioCC60te7KqFQjbojEBVzoXrUqXVQUJXGpUu2Ctlh\
bbcVWKosobUVUxIxIW9xRQVCWxB3Z","EmVJQjJzfn/g9nl/L3m/959A5uTeszz3nHPvuXeAZ61bAv5fWozp/4mM9/x/IsuscPSUff6H3GEnMjBtXezflr6ubehp+/By","1/avrwhCjWuX9lpg9QxAU6qlUgDQUHPTUUvNBIARAK65ZwUAgHk5FNPMS3dAJjtqgR1qv\
55b1f3Zdwj+FeuFF2Teq5tgglUE","K1sA+ODGWMu8OYc+MW/QeR1+2RsNG7LOAARpIW+lC7ltR/EKADJfS01ap7yXMrP7zDsUmyInDgS6cl9Ondf87RAiIjK+ogcN","PXWesnwCD3mnxjWAaoQWkNcdkLeqlF4hY5leBj4TbWcC/fhn32mffY5/1YLN1P6Qy3lBFrn\
+m+JKarztD6UBtpQXVK0rZ/14","k6E+2mC8L4eshCzP1CwEqrJfUaxOC3A8Gwf2ThsO7ebMMR5fY4BUmzLjvp4ACFECmbQwtFNibIFzLDBBvmrz0qw1JJ5XksAE","EGWXpBSqC9OWpp6qWZy9//Jxr02sJ5DDHXxXR2KAWUOa1OVv0b+vDrp/v75EE5vAgeHbXdl5J\
AGAsa1Qefhmwek77szR2UlM","hDl7vO7jPL9lFzfr/rVAwLDzi8mmiSadtPgMNRz99RWFKPSiSOOVHDABU7YESFI2Uf1pHZGuKPsVsjnxf9wyKRI4sDHy4acN","T8QJgNtUADweEq0UqRmFn11ekJNuNgHgf0RvHVGmMWn8ErGmsoZOExGZbXoisum+/3WI4HyWA4S\
enuMEAGC3dwAA9Kh8oA7q","mviRxwob7b8w/9C5c3mewLSe43oOBtBBqWkCvIFSfb5SqeXYIzbXRB2J5m33BA7ILQ3ouVMdodzYmQgY4r3r58ZnSqtucN+v","Ec3f3jPEgo3V8lieslgnhUz9jmjv3BKli0lYD/vxiGsudzp/PA+QKgXIfrnU7gJ95bokfH+R9YN+i\
tTwn5iKp11n7GY3915w","3okv+vFN4zFdPfjSYXKlglVhC8Yp0fc/8KZE4NZ7eRyQv6hnf3LQpImbhViwn+CujyO3wEzfolCC1YyHY5c1gkuPBLs98kvH","rqq7vzIS8nhnNDokay8wKoCX2clhq5P4PZAd6DyRcdgba/cuPS27L10b75iswvSeHblr5UQUQ0QSERG\
tbB5KrzE/G9TilJMH","8MFLiMxkLCejjYiIbGYiEkk0EhmJiJqeqDhAWJNNRM0UmaQjUUNkthERbSAyE5G1jPcBQpaIRHoijVlnJD3ZbKTX6MhM5udO","VqyxqID8sGySyKhrZkUiMxGRnohEIo3eZiNrYeRHQHB4GRlJI5JERBozUblIRHqSyEZEOtKLNZEqQJif3\
cyaWSQ9EWmIRNIR","6YjKSENE1rJIFRC8sOwFZp7phIhIsj3/S7wc6Qk20rYP2kjCei1OgnmOFi0jtxuiJACwKy3+wKz5Y0kis43MRpKIqNysJ5Eo","+nlnZmthBAcI3eY/k00is9moI9pAehsZmxkWbSQWCPOA8aXZNiPpifQ6IpJIo2lW/jMNkc5als8B+T9lk0Q\
a0mmI9BJJNvEZ","57TSSERGsp73VwGz9mYTEels1GjW6YziCwzoichIZBNrIn2A/J8e60mkGBKfmVZPRHrSkUg6ifRE1sJgDrIKb/trOKscD8Zg","bMsKcPew5ioV1AsMEs7y7gw2jCp2K8W1nzNITyKRXnqBFLLpKNqsb/7PnhzpA9nje12HuDFPK7h2EgtLK1hyl\
QCrxAS5O8MC","xNj+KL5kf25TUbeGzBIZRR2V22rJTLSCiEhjM4plJhXAh5WRRM1OVC+R7pkxmyFMZh1Za/x9mhFiJBuJlFVu02ebiTRHs5oh","pTeLRCSuiuQAPuxWLelbnqY669vp8yBLqK4fBYWJa2n+KUUh55id1d7xBKIULRARJLkhgQeE8DIHKQjVkHV5sA9\
YrTQPPCwt","9GZpB5iUALu9Vy5gaSmPyoNJLpeZICuxywfYW7XEm9LgaUu3uJWym564SXJDi47GC1BAAPuNh5y1tJgwmjZgS4QhGBB8j5kd","+HEyW5cLKsjuvtWvr0HRoh+H3O4VJS9lY65YoLQLLTJncIqDAPALTpPGke+1luWpgJzbGSS1zJ1RY682+IDhu7w3w\
dQib/pe","aAq14QSEpQWOHb71cQQHVqt/7NCRa+XrDcGAsO4kkZjVUl9m0VomcJAZqscorQ9eb6EvyYkR3xl1vxQ5Yccc8yaW8T5gY8gF","EBwwZ3sPBsgSrgzoB68Ww1aU/OevB94vBT8/W3wWT/77mOIMwQes9omdJXtL+rWAtXtBCdld+Rv9xPqW5p8cEH0/zbW\
zMUMe","Q96isWCHrBo8WO01AFjfElmuRewOAyDMz3gZxv5L04uX81QAH3basXpPDBI4IGdpNpFodGCFa7wK4OdnOHAONiNZ3xc8wWqf","cFJAS74BcsUZ+YfwB6tVmlmmRbdlEibYekEAqzW6oGXbKwLAfAIesrttfPtaZL1anqiMct39ajaGnO1cWcs4stu/55QAH\
5ZB","5Y5hKXCQJVT369UWdrYFETjYNqV4l8ru1gzwfWXF+B+NA8Suo76vZ2M82gInWpJUEAR5G60/wIe/SaIj3ixvCxyYnMyJE0EO","UjjrAC/uBBtzTcQJpsUslAAgH6y2rZxULfoaYgBo/SG76/pGbzgzLRrBzp4zpNshrHvwMir//7ErkeWyyQcM75Jlszzq1bI\
I","UuQN7gSEMC05ms5kTRN8ILvrx43ToqW0XLLKxV/SFaUQgrJfycL+i/OtOctzYOP8PWFtce1vMCjcDiMYEKZoiRy5/Gfeskun","sQz8uZYXDItH3S9l47p3YUxo0QoE+wEYILtdtYPhLC0xxzAQb9oLSiEsFB2yRuISnoPM1Kf8DfBaviU/KM8aM+p+KYQpHUjn",
"yIdYq3hPsJs6MODvtiSC3VAub4Q/kB+e7Bjk1vEGDmxkD7nEOlxo6cCD1d7KY8neMpVAbwoGyO5yk/yeuDpIpRj/gbmlbAzk","UEDhwIl01wqQGfz1k1uef0QMUxJUUIqcmX3J5kBUm+UO7wM2xnUP7jsQtR4GGJ5FZ0dZo8VbUIHdpB8KraBsuTu5CwyAEJbt","M\
HrorAt5FWQG94YABzY4w0u+w7bYkRMkt5mppbTGRiR+LMyDTP/Go5XyFrfVWJhYD6y3Q1gAR7tlROvu8CowE0ZMnOCANwtn","XXWDO8HGXBsDSC2ScQZ5AWcAu2lwLqip5e6UEqIMgBCm/B8Z1wOVCqyWve8IuwbIPdOVQE6xkqSWJ6ooWi8VcwDf9JhsLc8/","jV6\
sedsTsl+r7vdiuZZiFniFrek6SmX6okF9TJwDwIkfKCpKIQTVOMabWHPCB5gwJJtIp2kx2TZaK2wccOW1JeIri+H/orfL","azlg2oh4MjuCpfjYygH/eIlE0Q7wZp225Ctg2ujs/5Uen3QHu45VOsxAsUUubADm9MgmkhxNwClrXcCu6DkGZG15AloYb2wB","G8Pmw\
tpyVECs3I5vtEzOvHO9HYK8qWDfg9dld9oM6gNEqv47VW0biK5XkpuQ000UbTaHcWGtOy970EYIufu0ZTcodBvzz4In","yB0HIk1Vi+HUtvb8WjeemXTzydOWJSAwUqT94Sf4Z6g3OUbI47VuEeyWigc406LvNZiA+8wmnl2njMaEFuOCUgH5PhIUmNG9","IxGVtDy\
1rDVWDyWTsy7PKtlbspZdjqarf3TsjQnd+zqaMSLZa+Z7RTA564qrWl7cwYTtJkXhLkzo/sX/QO9yq5s/kxtpqIKW","byGIm/J56eKTmwwCuzs52twkstasdU9H7pgOksPwbK+xfuuPSWNcyMFEFclacNLDwK4zjAa4Fs3AGvCjMBbMpMbLjcS0pBLp","qUKqRt92T\
G5kvq1lIJkUaJo9qOAeArsnO8wZyfrY5p6Af8bIyeYgzOg31Kydmc6o6q89dbR01jaFdu97Hbn7OpBDvVkfn/QS","EDjGiTRrWiQy28SPrdMEXOiucqBdm56sl9e68wga4+QQIBrrcuu3PHKHdiDSt4RLI5H4eKS7gGn7XP4H3qZbZwjIHeNNpHGQ","XIrV1tZaTNv\
XhvQtK6ScrOdPTgEujNkiiS2LqjFbP7b6AaoxAxyyphdr5u8ALu2TO1h9iBJZp6wdDAQe69u8/dyipNVWNyDX","zhHpHUhqX7JEBXlMEwNB0LaMS/H+QAHMpQ6BJcRYuJZ9yOduHlEI3OLieAKK509yYGMhY+yO8mN7H14BBKIvUc3KFtVL1vc/","4oBL4ByqVxIvn\
fCBfB0cFgSIsR1obQAuwMnBDoZERuvjKB8gECpHDt9G4sdPfYAraEN6R1s61vNLVEAg5P9jWVEzzwf4B1Mc","Ckrix4ZYIJDp0DKOiHRG6/m8YuASO4U0jhIWa814rpk3m4PAoBM/Pu8JXALzP3KkL/lnkhpbRKVNJOvljRxwScv8j/23jwUV","EAinF7v//21ikbX\
wrCdkSb+aGeUWtJTWKCB+UWkvRWC3tY6G3EDi+fEccKWLSI70a7Qu5znIytq0HSBB1nLuLg5Lq69ntyKY","WEcVrc33KBIIHN3RYW5J1pqzHHCpCTbHejufzwF8cRRRlqPePn7iCTYuoS0o0EH2gztzTcB7NiUZWwa5mezvn+eAf0pcHe05","aMiaW5EE8DY5ORS16\
fLIeYBwq9AxQk5Wm2IB3iY6XAc0ikvmcUBO2Mn/ET4un/ABeGs26RyHj2JPMEK3rq4tL7ElVhgV6mY8","gQlN2Y7DrrjEygFCeMb/4O3Sj55gtb9wjvybCehlMAE5Ja+R2QF6SZx2i4M8psticKhvOdGz3TIoKljtTicgKq7lZFsWqDQB","vO2xYxGaqk8+2+91kPv\
YyDbllifYmJ31yG95800OsQomQAgT6ZVa438ZdNBJDuBtOx3zZlHe8gRybnVwACQjkXX8SQ4yfW3Q","cLi1uKdq4iSfrnvsz9Cr07/I9f7TILayk57AhHUnSSIbmW2SnshstJFZR6QxPweN9LTkFgcItuxnuaCOdM1TTDJHE+mN0RSt","NxPVFZ7kAP5kxsuzPBJRs\
yO26YmohEQiY8PeW55ATmVD8yOb+HIn41WzmEtOcpDpHxaPADciV5nTCxbv5nySj30lk286RwNP","Q3jc95X9EB2ZnwsrEZHGSHR/2C0OmFASTyJpbETmRjKTvvkn5Ua90agjGxmp4tOTnoBgPUn0f+KzRBrS0IZn9UxdxdGTHMCf","yniWbOr0/+f0ku6Z1FdW35o\
H5NzKJs2LxyLZiERb+SsHnvQrkjiAt71wDhrJSERmYzP/EhFpJKJfaovnATmPs4myoo3NVtC/","XE48N/DxK0t8AP62tTlO6ohsRBJpdKR/VcFjyos5ICf662fl6RcG0JCo15mfu9Dl+rw8ILAJL3767DCC+GJMkUiKPpPEAYZ5","wc9JpOasWXw5q4xE9h/HRcWC3\
ZXQF4CEOAgbQR4AywImEE7Y5YgDxGUjVQrgygn85wLs//h729EYQQWE3JYTZeuJGp8/0JFO","9wx6RFRXLZ3lgEvrdtKrdS9NM4MvYsCj0kY+FjJDidfYOwpwMCgAU55noEXOEcNYOMCgAFB8/bVe9cdwYXTZc/NpjNJz6Opf","WDn+kE1QAUEjs4nMzQXwZ09eRYo\
UcLX8LAdcGHSaSG9+HrX+c/7bbdsWCbFg14ksoOSghR0AEmBqrlCQHYAB4ohYQAFcGPSL","xkb6V/ppPqRha7bYPck58ywHVouzkENJpHxeg2Mgb67ZsRJwsJybrOWBK33LAohIb/y/i1exWdXSaxZniY8FQgdf8mp+lml+","RcJnH5alkR7lZz2BK+Nqvm3ZB/5mF\
ZzXCbFAaP/Bb/9nkvWi1buLWmfprAq4MuQHS8ub39G/w32FEAv5VrzuvPzB7EO+Ec7F","CU7BTPLq6nZt7lCDMK2B2gZWdQizvgYBuDKkQkMNnz3UUf/neLui0RPpHi/UmFdpauHROJ4Du8WjfaNF9G8lwFDGR6deNxvs","TaK+xGQRH2hrmsbsgTlPowWEIYc1+ow\
b1ebwM+aqtDLdirQjV0rWUHbNGrFQU2CXw81d4IAJwz+bYfv0txYUIrSCghX2AJf6","VhgCHjrLfabUC2vrLIsUTVNMkwVn+WDVSOXdPlp3KHcIsWC3e8bvr/vJjskrfC+YF0WcNsVkpp8C7KYTZJDK0Yh+x1154EJ/","825RRzoNraSn5sM98RFMMt4Z7hiBCEbbC\
rw/5wmEDtY3FOmJGsg5a81CS09EIYHhndEdI2BgtK2g4sBBvn3WbleN1djWdUHw","UIxOtwPwZwE8hQn5LACLzGTxZD/GB7S4cQtOHDxxJdclWA5AKWklKKCAQkIrcKJSCVYrtTMtrFthmmTynGC2yAETTGxzZoEE","oAkW7okC7C4WM3+RdXDZ8VXxmSV5djR3wkL\
RfEBSQkHbR3FgVzSy45XuZU5yuXnCL0e0AF72JgAshnvfSYB8PZcs28oMPv1Z","yePGpqUdJxVUTenwfbskW4cCn2/iq9h5w6f6WQSgYMjTM/tvmy2xGltD9jLdC0fyoj3tJ8RCvoJKa0/Oci2WW7aY7J/1qu7w","6klORG2R7xjhIgDXhxRJe+70sv5UVpORvWwlR\
es1RBoxejHRYqox2iQdCRwwYXBjCZkYIh2tXLa4Kcus0a8gnYaqbGVnShop","mjTS+D1AzqCYGt3bfY205tTtxrSjROaVVLKBFulWNtmIom1EkqACQvvqY8pN40mUzBnhK+3bSJ9ZRLYy402pUaqVKDyTas9y","wD9DNMtWNKRmFy2rCV8tlvaXZdg0KavNR2xUaNS\
Um4miY4Q9YIIazpxkxrjBLi+xd7Heq55W9++Qqj34qqSzlK/8VbK4vus1","wfmELDG595R2HqjKPtj+4NS8i66H3/a98ed7vaVeO5hht+ZT5SetopbITzPT7p02dat4a8G8zqLJ3glL5126/61cLOIe+eZf","WvBorCAUrmQnW3BzbJVUEtPn6BrdsUzxjDhXVmQPj\
Fior6VV5TfFclu0Pv+MkARZ4ZMLTpZ2u7fKP/ytsPfgGz2ur49obNt5","78RvW6V9mPYnvfPNoE9zv7cjZ7CmSSpac6bo0FGSkr5e9m1mfaAh5t+i7MwzYWbp0VRj8BnBB8yEauFosVPy9X8mbBwywLmd","Ql4KJQA9JSwq976VUf3ua98FTrJAGLR58borvbKMJbf\
JpiFiJPei2qfeKzdkLvI0x2SmGusbBQ4I6cucsUtrioio1qiv6iNb","1H3yO+8oN5SL5Z41N23RazS1Z33ArnbFyL+Y2CSmFbV17nzCFBrH4522ra7rPk14uzJJwAfafDIAfIBMtBWRCfAwRpfd6+Mn","fSuRZh31sKWOEm9mZmWusgkqIH+QS9EKkrS+CUxMhk6jI\
x0tftCk25C9eHGYOaYkmvS1ggpQDTlks2WkOxMJMWds75L02xhn","IbKn8/7oxhE1xoVZ4RvO8CpACKDGTL0hRiuzO9PRe2a65/7ee3Whh3oYF3mWf/dBFhlJUIEJLrtu8GLkZTNP9v98dt/0a4+c","Q4qr1B+VrK4dHWhrupTwnfHaLu4E8gL+aThqd0ewTy+DppY\
O93p0ZE7M07K54prFo8vNl9PETLPgCfCDZBpN0wjt0QK3ERoq","l8wp2XOrV705N2ulnqrONN7MEhep8oDrQ5g0k+LetwlDHn2j6CHpaYOeVmuIVp/J0izUZCylZY0CB5m+vupQ3LCyXvMr3Ba6","v9mxl+uBQeXsuoNdAn7t2PFTf6XLvSUPn9wvlUetlCIMJ8bHy\
sZ8Kb7brs3qJgAKRPp1mNz55vvvIHncnx45HBA8ZOrxVetN","zkRf9dywXm9vQyRV3DhOb5pvNzQ2SVXLNzQKHJAXUFSqrxH2AfdnGKU1ix99S3SHttEym3FVVlhx4XHzIn4ewA+ix4ZxOQpg","4NemgA3kJWbpiaiyKHsVlYvUVJLdKKiA/ACjLWK/Kh0Y2veuR4D\
e+F1bTh8mldcapeXLFuv1y81nBA4yQ2XD0G6/mPunQ1Y5","o/xz42vDZ45Qqc2d/q7cOH/pZLf2jE+bqvulbFQ77earxRIAs/bfjx4NQwfIZbgwd+jIXx/47Xdh+i5sDwDBbRjzt/qDCcBY","v8xz+hv9iahGa6YzBm9bpURUozvCc4AQ4NQw5N9fE4AOP3xbpG8i/\
c+Xy7v2vF11zj5Kl5orsy1sFFRg40xSDhQsgN6C0u3O","+7pjn9X1fPBHx4JLsr6dQif8vKVdHgxgo7jv+QjYATziUS0c4FHxlVjrfdU/DqN9NzBn4ib7QwnwQ4zmIT8cTADTb2rRxTI4","USPV6aLNZ4btvZpq+pQ5tEwSOCB/MB3/bcivCVD2CL/W+t96tCZ69LZ\
YdmXdZCM98LDPajglzAMbxVwd+5q/ABhc/J29T3Yz","NHgWbfPSdD1CHczCz2l7pzq9BRMgjN1sK1ypSoC2x8yao9kISIDkgXFkf5potg8w4O6G1TwHBPeX1TUsnpAA9JvesDjABB3P","6t16lqesajI/uQiMDDjDq4C8HswdUdqeAPT4XSJNkxan0NPLC6hqsjivB\
nr+Ui6owEa1YxmWGgG4HGRI6aTB1Hq7kgAWTRmt","gIrXEpAPNg6K+1ophQec52ubTLYzoq1bLiLLdLFw8e8AiPP84Q95pGJPK2VVsQAwrZRNfMy/E+rdtI1xx6QMmNsoAaR7XgPY","ONOI01OH+QCgH/7psWejeKS1wdDqyZkcJ1t573RAtBuRDzbKHe1uFHgCwOP\
iCsHMTjnqlXBPkZIa/drACgOwibPCHxCGUHuW","cU0AOl1wYv66HZBVQnqMI3tTfN1GLVi83ch7go2TIvtIsq4AOoeNhqHnhm4l603gwW5+RzQDEjpUaP3BRrHf1jpNH8wDOBIy","kWfPPRq5WXleAnI+snwNALouAMAHLBqo2H44Aei0VIlb1jE3z1QZq6ykW0xXd\
wLAsHKBA/LH2j/mveUGYFDK93Gq2zFVN6mO","SmqNM2l/FQCuq1mYB3kUG1kqoJcAMDe1qGl9lhd9OHhy5/bQPh6ABY9gAoRB9lt6W7kB6EyZMR+bxqSuiF5PV8ulP0xSOQB0","WSNwQHBAaQ7QLgHwzQeT27SfyCj19CJ7MZt6AYC8RwyvAhtl7H4FHScKwL0vQgj\
a7pLF/Y93IjLFzmkFbgDsdhMABI+2ntIQ","CYAHkWWORvqia/RyIrq3uiHlNgBFd7OgAhsp15kZhuGBJwzjboJ13YPPZ8AuHF7yvtoOIHLwNhiA4MHWHS9v9ryjISJRNOvt","Y23ZKdcBoMcKQQXk9b/1shrL9N6QZru3zYNiDILXsjU3AaCrmecgq66vOfuiUsXsS\
ho5pmLx6Tsbfip9c6up23eAQt74dn0B","hMF1IS9T+sq1N/dVbdumW+nztqlqzQVACU+joAK7xyqdeDnoyZxQ/0b7NvvXPVyPTH2XkeMuNjl/qQCElbM7vCT7a1TNvotF","c3Rr/ajOa00VWB7DagVPyDfV5PZ5OWgj81GQ5+GT/b8oZMYccY/BOAH2ts02rQt9QeX\
018iUSw+KjhZVn4Dzh4U1WgCravM4","sJtcdS8r5/bGCefyW5nSD5UkoWngT5bmancUgNwVdZ1e5e34vjvbnDMLtcDjwlUCgKrGaz5gvzqLcS+vPlmYg28Y7M79jmmB","Hb4blLFgKs6blEDekM9eSuqUsTZtv1F/lNoBGFV5KgJwKTIKHNgoSftyE8kunR0w1m7xK\
A4EYIjXzQOa8knLg41jXz0d0pNJ","Pt3BZ3z/mwDqsibKAXmSFvmQGervXntxB4Nh+2luvEbG8zdKIW+19zXrj9hXsbNvaSmE4Tc6vaK3ABJLijTl8wC0io/pBnZk","9hGBAxvX2PPloPaHvMn4q7dfpygA48/PjzJISUwweLCR7KaXu0HkItbsW/tnYYUBUJymiv0\
9htSNL4YANg5bX14PYVyALY9m","DOxlAkyYcISZcHWo9CN4sJEeBteXqboZpnPu96eSAgCObH86qS6cnQkB8tjHysYXZHKhzRvItPqXmwD03HmCGlZ5SwPn8CeQ","P2RtyouTjy4PNToxc1WNNQIAczSjj9MpL+mIwAH8WGvq4JM6LeBB9Nmkhhp9WUnWcgMA5rKmv\
0mhEUnwAfL7FycmbJ0SAXSP","w6SDGpKo8ag1AuAYY1EfnY3Km3sbbN9KRFrAj0gKpIjevQOasiMAMGnR/eqImmoFFdg4xh5AEiIAOXA6VoqQ8+PePy0AULJD","xWNAtAAB4Aefvjx7booBGL48rLDaWPn7O6sbxQgAG2eY+xuN1oZGwRPIHyLNi19KBmCwPm3pEpu\
GiMo2KAHIVpZGrTRXVe3m","VWAjSWorVO0WACbepzKiNBI4/otNi40KKOO3JRhaV3eAAOQHlA9k1EsNwKAffGNvkWReQaIYCUCmeUT7NasWFvCeAN/v6MCU","0CID0H9pcsiNpje6T/1x/+l0yCFzvqo3ks3oK3BAvm/mMPn2+AigTXKg01+1fXrYXL6pzdcCztqfl\
z8y68YV8CpA1Xdhe687","0xOAwSn77x36vU+P1ju9zkQBaBU5rn3mGemyL88Bgm/mXsOpoQZgUGJkQP+H5g3LssulPQA83IbettVUH9wleEIeZ7HU6mrm","CMAdp8VzE35E1IIJ9j+OAVCGfPSO4j3peLDWBAiuWZcDGtURQNA1neXqwz49wl081gwEp+gSue7k45r\
KQjWvAhunvOtywumi","FrgfdlqerwVC47754B1Emba4IfBz92U31BAAoffRO8Xi9gSgzW4j7Zf+WkMZevMhAK9TnWQ9WvkwnueAkNbqqohxFxKAgW+Z","vBaVEBHZVt7QAuLm9dLCph9mBfGeYFd4vRPbf9Y6AOxHf0YtPmh+9O5g+TedIhSM3myW9jW0/3Ep/MFuK\
q7f7JLfCoC93Oc4","O7eNHe5fjmqtMLUq2+y64fNTGct2Q4A8poIEL7oGQJavCiv1km1Bo+J+qyAMj5lELpuMg44pO82rkG9StvFXJXXKAqNfdHoy","t6cHQmdWz2bnp7X7CacOCr9eGXDpqQlsTNFvZ0wgHh5d81VPst+T/TiFfzKZPd3hQV71lxtHqI+aC7ooII9\
7vHDYBUiAf82x","oeGd82velV+NzW4cObDStcAQKvMpeZpa5bxHHnXbpUnwaSNBaDNJWVYw2qTluyhH53w8Nf67D9YpK/Y2vPu2KwdZ9cMfEIhz","hnz4zBx6YWGBS06f3g/nk98ktZ/f9rwurYO4njcCTyPPle2bMPeLBGBQt/Pu++dmVa35ZM/wxcR4GFfXkVfhe\
UznVZBVN7h3","XHr+Snq95OEXcY+bFnjhvYBr15d5a6JkPerbmtI6Dhba5NrZSK5X9w60XWtXPs7x6NnU3YzT/3449ngEkPHjQ6dP659w0PJg","99wm1VdKM2C4OqLVukcHh3Sy9qiRB+2D5Pfha7WtIsZG1WoBCL7je5CY+4eC6diP9B16jA0rP5x5MfSoUadeNlw\
6Ojs5rj/P","QWb6d6M9pInNb/yiY8CJGeLxP3r5c18NHHL4+Edv+apv9Olgr73svuWwLCHXcueOZeXw8qLYNR92f32yR4fu071rB3SrPWQ5","lhG0R3/5pMuX35ciuP/44V7nvy0iEv/1OGfxX5POF85NC1lcZl4+MCU1tOuRvCCeA5M/snPZuci/pn2Vpdjdwbh/R\
tsLHT95","PDtXcnu4Cq33TL72T9tTvbkT8qheP9wed2lMuwniiQJ33MqcluSf14N5P6fLuOvpDxb4XJnb6goANtYmb7WRnWt2+nZHISNW","/PznoD2J4X5bOidfO+ATnlgcaHP9EgAbxc79qfhJfVD/W/Y59nuD9x0dklSXpg4doD6YWMiFeU5zGnARABsrvvtbUtx\
CW9G7","FUPPdan5c98OmWcvv9ObKlc2TmyQQs6mHl6gAJjg8w+vlHcY296k2VhvWRna5mKt17sJHfw0G4P0c8Go29XEZ+fmReF2n8LG","sqUE32vWk9mnGmY8qZjSsFw9LPXmuiFDk9PmuB5pOjM+D0xglX/3oVze20qXfwbV1izeeDbMk6vIHx3p9LM8PaWv/1/m3\
7je","w5PY9V6bYv7pM88rZPudTXXfHfrl0T3OpSRVJQbd6WBUh6eFdzygXJwOVuuxf8vIG4+Q9l76j99UFbPTB3L6fhRr6WIx+1ft","rqu7oKqdBbDa8VrdoOxBAkhpuTCfWTSgHr3O//BHxCWF2OfmOLdP3otoMgKstrvb3aaJUwfjSSsp6jAl/qAk/On8SdJ15gw\
7","jQmVDJvXJwEoOD2uZ+3NkvCsox7bjlcWjs2ofPp0/5SdKambn9RIJNKjbecqToD9+ARj+nDxT+/9xSt4p88iOju39nf5zf1v","v6RAyFhGxvSHMioY7MY8XhGfOCJ1gwH2e9NTuuxzWtLoGUqr5jVv6IHhYiJ4sDtxHBej0ybeMNRu6eG3O7urtrds5yVxWRIi",
"PHRmMbtYmpCsAM6eHu1+O1U8XmRss+202ovuxRQ9GHc7TR197o4BAOu89Z5BBfBjevZMC/NNXTTT2Tn1iAlOAVQJvMm3Pjve","BAAem88ZPIF8CeMaa8oyio5qPd4M127y3U/nJ4RPOp5saG0kIjILzrdVYNcdgPRX33/jQ05AOXLjD3UT/XF57caqeigsJcfn","L\
Oy2QImHWiBvsY9YRETS8coAdeSeNuoPpQFBLvIStWX/7ZSU30dlPfXK9wEba8q2x8xxnaPu0VrX7+lnu12mXPdb6vTzb3Od","Daf8WmcIv7ga0iMAYQjZUpc3itItst/M8+xwbymjDubc+BANjfINSumaRqRUAcFv0L3yjG5c6se0NiuuzQT0DUsRnMe7dguQ","Pij\
MCBoUShLPAXkD6EpyWJXn7cboukKlxwBd18S3eOcm+nu/vSBF/ebtUwF2QQVZqaVyrXl9xoSn3/a+7HrDUJ4Ytfvdqfu9","ZmmjJ6xzHf1m1d753hW5pcj349YVqsMzb6caRt3Uwk33NLkjD/eF1nTnoAy1OjXjrDPvA5nhmjD9fPjsgY/fjN8b+zi/c67q","xpyq/\
OHthPEeqobBNwZaK1w+KyiV7fvnXnB1r4qcI5LqU/WNfP9/v95fMyndf1+b+yN/6nJ8ss/94/HLcu0yU3XM1T4XOjd6","uhxeW941Xbi+WP7mV4+HF0VsnNTJYwB79/IbNRe9S+VRE7SrCv2j56nN7DbFITb4Wvm4YpPTzJAj3QuTwlNblSzOcgIgK221","w2vg+UE\
uIzLfeUNmuyXs8kgr7PewY66y/t1OTYNSkzOGrU7NtcvSUy8b0l7P7XLMONbX+0RDTZ6575OPrJ/GyXt1O9yzIXSL","pG+86V3KRt1TjGubOILDe33/eS8iOhhcRdhZ/wTYK8Q5rh7x+R1yM7QAhAFT5qQYj6V0eDPt3J0vhgCdp0zZPgcIHzTgvYaw","5Gkdbmbwn\
pCZatM6n3nHWkBLRj4tqHv7V3zPsj9vOYjaGarbNd8Ib7da9++O0lLkuXS5nUE14dS4bMOdvpFA16AvLxuAboM2","pBhtjWvTSn/lObCxvY7Nbpy4JBRy3+LY9GDAqfXdTgnAlrGDA1v9mcsEG0+CB4TeyYUbxqY2HK/Up354FcBxtUoCMNxXOnhE","un379L6U8Z6\
Qma59HFv2Za/jUSdN83oP2QTcO+DkuwVM7172tOqFd2+3+eWPNt1L2Sil3CVzWdwHT29Pn15RD7ADUxMqAGd/","7bvu+luzPLsNH6QVgGCX81lbjSUd282KPfqJAeDs1z/RArLyFHNQcseOqyYXpvCeYCN7aSt65e995On8lhObANhqtmzVAm6/","8DuXpRWe7fj+A\
Qb+YOPuQFk6JZl5eivLEq0Fuu+a0wAw/mJOn/jQ0TOrpy4+BAHyqML5Wt5VDLlnL1gxEIDSljwQoHHD2IZl","CV8Ae3/0haICwR7nq35wmXeRjNLjOADWr79MB5iyfwrVvilqtXpQYZCggjzSsDbe1DZ3WGvnr/AmILvftvNooBPz45X+2qqG","CPjM66vNg8z0aOt\
vnTLckne2DjV/ZoJ73rS7pemQ583kb3bOnnuksPPoIRfl1WzUQ48FFvXIxtt9khU8MHiULT8YWH5cHFqU","7ZxWOCshvRIGINjzYd0POmkeEymrigAarKN2RIAxX9L53k75PXlqWGJKCq+CPHKS6XE9n2GWDN+O6QvZwxP+PdUJrf569Nvh","qwmKakXVH8F2CJDHK\
eKLc3caTjMm9vFqtL7xySfp/yL2WNKqxb2me2QEuzYcbgX+hDxqZog8Z+eKhzDRNQEeKW8uvtY67sgb","r68cQqefzExtdG0I3iuAjaUy3zHcUyXAjovDIs/tnUw+yA7xqEth62ZnhHpFGJygABspHtNWWDwiADLwLp/O3peq85Yxj+Z9","rU6enjw11bchVav1B4I\
7P9IQmRvCGsLTip1rXcYV7K7tTHJNxpzEkETfRHVoSiHPgdUaTYOj8e5bU9FucucRrn4BRae/fthj","aHRHW3pJYlKDWn2wEAAC228vS1MXmYIMTkdsjabzTd9PHWUvPlejTvNNUQ9Q9w1J7M17QvbL4LXrjkilore3YdUXR7P2qg+7","z/D1TrLKdOHH1XdmG8M3Z\
r5eWgq+/ZaHZRR/veN9v5KAR1FX00K/39Z4WHNyd8bS5DkZYWm+qb15DsjptP1985yrn/9690vj","Vatsvtq3qpd1s3RzyZSOoYlBiUEFhzNVHBh+4ueBN9nYzntSI6aNN25dXF/z3eDknUsWjXftd2d/67/XMbu9GvMsyO2szhSN","X33S1sDesbgFpGTMY46errr\
58P03Q4PifQv8poRmCBwQ0j5lr9a5PrrcTDY9SblBv9GbS/tkdUm5kJIxIDQ55GBKyts+YFfL","8HqH3afmv/uETekOa9vww/jorW89LieVJBUOUieHf2Gv0BsgK62Yd2/YrrZCUnX+gYfGun5K8refs/27fM2Sz7KDf5t7YEH2","0Kn3S9k4mXe7zvdZQMtadrb7S\
eOcME8ZgzevJu5drk6cunzZ1SBoDYCq/e91n++1RyACtir17aLsUbIHRb+mdUpcmhIS71s4","INy3kOfACHO+cm5rlF0Yyl80nUow7H0nIfE6t0fo9OTUbtvflTd9Zx1x/iD2BBsnMnuVx6Y5FXRMGbOgePeC66tkXDh+qgq6","WZVYOdd37pHbN7QGMHkzdi47XfR\
kgl9N+FK/Dy+UVXSXWhsyPW1HdHtaNyTNOjoxe3qveRWy0opfz9ZxHxX8ws13yt3Z79L9","ka7MpvZuR4p3pB58PPfg6FPF0qY3Stk42fGSkUN/34N05kDAW/i26xN2xdgnfurVUA8Ynhx2vnVGyAwtZIaKH3cOyexrzX47","fJT+tcTixba2Fx50/PWmvv2fBbbRu\
1ameNfdPVYq23dwh3v19KDGqX+vd/HefIM5Eiw/O75mmN+/JRFPyDr10L6P7ekDC2Qm","y5qad2fI7iTM+MDr2E9jJ0ypUrxRUZXR+dH7P86+fGqGMnLIzEGZ1RDe2NyrE7XRE9GKLCOpjzexTVm7UkKSgxVQaBVKbeLc","8SoguP0bPhPf3p4E+e6MR8ZVhQseq+v\
e+k6dFnroWWG0a3Jz5pAZkvxHdl1qyuzKXye1Vaesn9rQtCklJHXxM7LcObwK4OV6","7476zNUSWcW7m19LC9cMf7h0V3yi7/5ndfnKeJ4DG+v7vRT/7Y0/0g5/7i7okBYiJDlXofCLlASYSvXYCFshlJBV5z5qVere","T1znO2Vy1chHc65M4G/lehXsvjbdPa7dg\
FPjXeUH13xvh+CXmZM83J7uzTgvM1/NktKuUteGXYV9wwI0NbZsY8yZBym8Cghu","pR/Qbq97PJL6pA03Uljlu1L0ol2+F3bpSs6UN5LNeFfNc2Aje5h6/ZCzdWyT8+geeVeNs5bFh3z2CClVxeXf/3H1ccn9KzI1","lECI66GlHb6SMjqG/FVTuDq1tmpl6+MrvvM\
LCpr57KjW+RCBg3x1vinrm1WGVsK8pJKIVdtdDVz98iXZR0saRLscEiuxYxO1","/AkmOGtbFfv5jh94MF/cTpqR4OqpGPnDW+0PutnSm7eg2nbpVFzBRnY2s4sauxjQUd1H2WbIjo1BaxuS4NQm+PlZipHRMEFm","uhYVevDuWy7OrTNCQ5a86/tdRcqHWfVuA3772\
Oa/Qa2t8vkwrc67lMkLO/yHlkzb8p0OPDXFetbM9vyi+uzeLvuXfe9mcmpd","qE0tXP9TcQX41muWRVd/0O7PDN9/Fko3M5ZpbFXzdxUkDlCHZatvFqoz1M17Nb0vjk0cNLpwatDNspSpaUv1PFYd/65v0PfJ","gb+mDOgbGpQcyqvA8BenBbYfeOeUftbvfz2pJtt\
9j7FhG451dW2sPHDfTVP/VLluW3yeBXm9LlyxDZ9+PTXs+NURqRmpnkX1","n7jtUvuFHH2Gt/gQ3hNs1OM2Xqrf7/RJuRjv95G6r6/pSS9sRsOhkOcXg2fOgwlsrGfVSO24WxvV6a0Lp57pfvO1/gIkLJt7","SIAJgklrZw4AYLUyZrq81G2Mn1rtpom97/v2Le3jQ\
W2/H7Akwq5YwedH3W8TDgXYqDt4KGz1uafefLhddIceW896tOpS6NEm","fLX289W7Vo9+5Fl3DP5ASJ/2uY2dVpWpQ1K+qTxSmOFZWfjkp12JQdd1TbRKv9JW9vQLngPy+mdPKgoorU1JSaVl6ieLu+ho","1tffhR1LHGvM1JNkpLthAgdZaZdZDeds+nPd/FJVr52\
c+ubE12J/ePPi1aNPQ+u9PbM3dikzn8uUV8v+3NDK+dyNvsxk9fRz","fwQ5/+LtEVdiM55Joox1bZ28Q3r1/n3cxQK7TG/q3frtJPOSOxPPbxr56x2vwPj9r7mUrJlTWX9v06fcBtO69MZGebU8auoN","zxL2DcOIDfMvZez6/tJMAz3qiMJBoY0RQCROw08kA2Smh\
5/Wn74foJvQLUYd8Hf96LLems736upfi7F5+3WVD5ZHrehx8b6d","yZuQ2/iOqYM46UFs3ae673LRNW7B1Y+6/RxZcdIUaXSD7rjvstgTsvu1db2T5QvuPLhbZF1dNdWvo8ucj9w9Wnf7zdt3UHx5","7nlf25yvcu3ydarxI7v9XVY2ITu4T8fL5fuXqZfCqcIW75f\
ayRCpe5vJnJVKigqZ+a45Lulmxx8/aX1U+rEsL6IL/48lJLtz","5ZyR0X12XEx8kEKzC4vt8o/+/CDxt811Xu2PdA7vMb42qsJegUJF1bUad2oGUidYAJmhRtW3S82DJbGT3bxGMQWDs3aSH/Ow","c9W7vf2fXUPc51Zfz8ZajLNTts9ZbD90uvvrfV16cpED24mom\
BijbL4fCc+EbSaA7/RwZergRRlZh49Kr3GTj5OG6OmutKWJ","ARRNEq2yNagFHyDvO7/JRcfCI35OnW1+Y0/h51olhM67UuJ9dbVmc7hNr3vgO54DeNcipuqnRa/PqEy7+KT7v3O0SqDdruSg","+LG2Go2k1yyu/13wBCPM7hI6PN69z5Jvy1OGfji49pIpLuIvjWf\
KnI4mRc927haX+3k3Yy3sLsvA/NyS0lOfBH38Bz5Hb/gD","3qhqTDFcGfbzpbDKDbIUKMCudkZ+U+3xLgv0AWVbn4w8wNQz/v3RgVNrN7l+EXjIc0tZCAD5JkuwZ2WD+73duw6/007o4f1+","PvKzhx4uSv6oefGPydP8LEBuu3z/VczqT47VzKl8wv3boAXQdVfKP\
4nP6wQd4uEJ+TeWispRpW37PJgQmnipEVYAGG/KUWdE","PivXjC/AiHR2NWd5FPjj5bdnb0ib0YEpOwMAgmLugVE/paTE+4bE+6r/hAHseouPLMVH+HJY3qGek+ZSXwDoxhxadjyooirD","Z272OmRCCxR0+oh5sGyISD831oTbVq7RAsq9u5JdQ1LUPseSA5N949v\
BHzJDSZ+ijRSYYPTrkvXRO1Gu/T3/jtswps26dqlz","qxPvhP45JyP2d87EruOaxLLf7/erSogcp3r/uzeEPMJYU6o6cWJS8KDwr2dddv6GeLBx5vlpW5k31qaNvJhy4qenO3kBEbkK","9YDwG3OPzvxiw6o3rJwMQG67DMpeMGjH9+2zlu89ZT2sBbB411uJviFBv\
4XE+yaGpCSBh+xpcWPrBq+rx878MODaF/VJUU4J","QPXY7Hthrx8xhexY5t45pfju3gR55NmOB5xkWb127Utx7fLumDXtAXSjjZUdD3xhSxx03Nm8cEcjII9rmDz8/qJ/pz24ah4Y","3OMTDx7AIya6Vf8gW+LSJ2mzN/6R3leAbF9K5frG+HY9TeYSfUPJpDONAjC\
967qCsB05YU5pRTUfH866N06Q1RSLRV/kdJGX","nH4iKxrrXv9WAvA4Tesa//PcjPO8WX3YNfrQabCRzCfHPkiQEjrWv7NYOecPCADsuzzSosMKa2b/G7pcvYxnAVaLo2mzKS2/","9Vdnu1xbOlPkAY5Hp8U/TU1Vnwx/68FlX+wAkOPnD3llYndjye+r3j/1cIEWQ\
Oddz0MMGSBHJ4CN0Yel/B5Rczik38amsx0u","tQOg7c4sYZ61sNuh7DBAvmv2TQ2j7PLFT3e77h+f+FkOD2g706j5Asuf/fCmTul7OGnaMbArysL3jtYkhnkP9v77jO/0SgHA","RLw/wDc70VudUhPxMF0uALjSfg411errEovSPvyg8M/PtQC67ezLhgXGqrQMM62\
t1jUdQBBu75oagfapWWXzh6V9MEkAJ++5","q+L5+VO/o2irBNhN3Peef0WgISTQy7VX3rQeAixjxmDcvbem/j7XKcj3QCJG8gCrbdrXetpVqp+fmrSv/E2n7uAg/M1sVn3I","yes+cRsa/jGCIgBcaL4VwwLMptXxal4LIDTO+9l5OikWzAAtwG5/VnGWqPEs88Gvv\
dmQlEK3nzweMAzDbOyrSIDMVwvg2b1e","OZOqkqkCB/BKANC6tPVNSUnx/fKdWLj0A4CgF4fklYwbFM1TfWtf/sVty977AOC9/3iNjRYAAts8v5SZxHw5AgB6P6sBMmoV","E4y2z6idn/eW1Mk7AgCGPvtdG2qQ1pBZYyQi2lwTUGjTTLp1ev3DirYCAJl5UrElbum\
8H29d8zn90LRbttzne4yaYzArJ31u","OcePcum0/7IAwFPZ/BZMl2XVTMSsjnwCAP92HnwnWcS81kxOBfsNAMjrP+365DAZ7uC7R+g4PfesAUCw/zbIib/UhANfsinN","r+g8ceRUTyfLd/DdNvf6d5usEbYVp3u2O6peWD/kstTePqv197EAINvo0otpd/Ct7eGBj\
AIs/3XYURuv7By4CTwPbe90D+3z","NzE8e1EBx8jhyfMA5FsVPN98rtj1eUU3wPFlCMOzN6awSWBSPFWJ2nzIRABuaEjVxPNg0pvUrRt8BwIA/j81XV9RxbRU7QAA","AABJRU5ErkJggg=="].join("");var N0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAVQAAAFPAQMAAAAoTaSuAAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAHl1JREFU","eNqNW2lYE2fXPjOZJJOwDauIApMYNCACKqhVlgGhBlwKMUG0LtSlVVxKF6t1Y0CsqH0\
tUqi+2r6NFFqIIGhFqSLErcWlikoQ","KWhUVBaRsEQQQub70ff7vgIJML/v677u55z7Wc8ZgJF8GAAAoCPCTgMA1gixHgBgRo8IilQCgAU1Il52FQB4kSPi5VcBwCTN","iHh97gPANdWIeNUFAMgxChvJ0JLuAaD8Eenlyi4AcEpHpNcGOQzAPTaiXMwDDMBCGjsSr\
A8AwJg8cgRYVoasHcCHE4uMwGS5","uQuWQs3DlhHEzP7iwh+BdVPZNgIN4UHflwOi3QSs4bGLnadblpuxr28ZwdDGq6lCsMnNVw2vgffZxZtaECIc1fAazFDNpMua","wraCqOF5fe0RDiA3yzpHoEHu3VxAoRmzRg8fB47a7g+vH1jfaP90GjYXnKLm23bg8Kv+ya/\
DSpjsJzXLhMm+py8M78nj/+5y","VcLoT75rHj4Tbr+JrXEkq+aX6OFNdmCKSuLIsvVIz4Phxjb6+rlRmdVICGRMHFYv/viwzQrKIei977FhsQWzlB/LY/kTTkXC","cLlAgs29d+rNt3zb2/1xzjBYTk+fu+zlv72jnRWzC4db9b6+QWEcdNzR1NzY4ULmNzUHIjELj\
zWoTDVczD5zmcn+TaRdGfps","GgyDRVvi8zsgXn5n/4brb4aRYPHuZmDDBzc+VIgODGuyGSoK+FcEfzogMoCh1501j+7vuKK/OKfOJexw5dB6Ee85+hhAHSbb","T8v5WjJ0jtllm/qEWWjEgzjdHWo4k0WvoQDC1VPdIDp1GD+Mbo643En2peY6dT8YVT603gKrG1V\
kbd7b22+uHDow9N6NBOZm","HK9P8jpVfV1/ZphdiPPAIxWESOPia5S9SDW0Xssz/oVWz235IRs7sU3Vl4Zc+9Zw54/yKmHVxY5+uuq3Y9y+oeRmvJssRhUz","TrwjTOZ/B86KIXg5eMW4jta8q7cN7GPzq2vEYUPEzEbubH+tj/n1uXcpcw+D6UMaR3YVJckJsj8k+\
yLu+kDzUPub8u1pJg+3","94rCd2iwpT8ph5DL8rhdBAL0dPRUaz4aTHGK4oeIbtVoaS4maIxpyCJ59rRF9BBz3lEWtw/wf01alWEN5GyYeUJjWu+qNztd","Ig3d65rPxipUeOcaba/pTBx9tgkBIn/TO9bWJFWMqNebjgMn7MoxLHuqm+UU1dES0asOD59Vpn1+Zqa\
SwJZEP8sGAYLEWqqj","TZ93IrIuMD4WN/ecaFZ+xEyINQtENKZyjMxiP897+lnU9vr478C6TrW0u402pZeTZ295p/7ms8vt7z9veO1977qGGWUqcRyb","3SFmyZrTNbd9R02/uv23K41x+SaNU71dIkl9tshFmSEGIW6pVI6lTfH+8N12+bmas3EWzL9cHrdu6HnmS\
XBNYFln6F3o9feu","bfXWPr/RzcPcy9rdt5nAmq/89Ny32HPR6HefXf/07oygDzY6PrhmImbsPX+8eYXZfhY0HU1fCo8u70ttHWdiLUHqOi/uWFU7","7eiyrqo6gHX24cUCOxPrA3e23rGr8ONy6Tyzh51VxI2YiLl1ZyuNY8c+RHev4uVFRXs1591KrJ0dG+9zXVt\
tXO4u7gqdXL6/","1l++jsIwZK/bmklJ3Sb0fsF2bdQtvpt+rjMf99dHZ7j5fXZRYVwva2bvgUTi1nKf1jGhdcXwcOV1sK9By43GzFxwmRPEvHMr","5v0cNL6A7F3UtKDd2se43AAkoUu9iL11Z5GEFgO2UfSrMOKsxjhWM7cTj8s7f6lp/z0h0ALtwnn5bDlldGwsQ\
fUryaXbbe+q","NEkfQubTouIXHQFs49csS+wXCgl4vjQwV5RBwqTHvB2VEXYnaKP7pmMLrz20Y7X6wMfi05Qe7REzH331iZ3x81msh1uIeFfX","FV1uKBGJwcoTt+vDNzwwbpzkDAtrm1nLrEqV7iEo2Kq9ZtjQtp7GfS6OHRuasrMh8JpcgQPCFZ16qkBT8oyeNcy\
cJtuQpb8o","L27rKOqmFfqPHaYG//xDudEzwTuvEpJrdxrKfyokGk6q6I7mUlF535dCo2ejuHybe2mgd50kF0kwMKuJb1cq0GWxxvZYZH3j","wTejkJbY4taNNf58dPui4rUrI0XG50SPL8stlHu/77xUkoLT2wpcrEMP8SYZvW264M0LcgoFiwwPRFlAf6rb+kmEA\
BOFGU3x","l39010WHImVd8eWIRGT14MqNKElkxAmjmbjhIujNiOIyjw8KKYDzJ13cRRhCOhiVu8MH5WwmuX1xHdUpSMSb7vZsqULCv2XU","ZJkaGq2kXQ1K8WpU4ndi9z6bcIJzd4bROREFGEsZUaZWf5chQR/sCFSGKoGIKAQjeVPf5L84Z3F35o8bXhaAx54p3Et\
bnsyZ","Oe6CwsjQSlkgQGvoIEZtL5WqS7l7RBkiN7GNCgafYbgODxTeV1+lxr7qJJ1zirc/qV+Ud3uTF6M3kgvLl9syQ1jpmKHpZJTg","KTNb5yHxCwXisLH3Eo/RWu4LM/MAhNneofPbXCtPOC8vwTozjE53mJZNTYo4zGwOE1S0qHTuYZGgIKgjxuZEIvbDEhvL3\
MU9","SmW+1XKre1nirDQ8GIuFwTHjWFL1G8YufvnByWOsP5D1R/8ytN57RZXzCigYNIdGed4OKzyzYVrPc+BbThrX7ge7agz7umdR","RsbmiHs5GP7NqX90SSVoCfaPHePS9J/yrtSbxobGKFPislC1kNh7rvkCopNHuolxEty2/uOl6f+ydtnzTUs2Y3XyzMEmrws\
u","Cl3so4uOVJKmwZghKSX3Ef2NdL+Uq/sYeppyw4UoIBTQQAzeU3I3H2/K4Sgpheuy7lFN7iIlnqoAQghIyeD3rJ8qWbIklwo7","2NtFM9HqiHAKIwBLAc69Qd65X9YXNem0+e3N+qx31n1aZPuzVlr3yhB4q2Hm/fsDDclYrXO5C9sihODakHAszC0cL6QRBFTw",
"fNGgDFeUGbbLkGa5BN21u69JmZoZggPQXJq7/94gQyoMrL6UvbVKAXbeu+Z8pdIOzwbwcIEAacFA7Cy2amxAZNDTuyngxmzK","dw+T0JCMIFqoVyoH5mJCd0igw9y6uRNeUUG9q++78u7WoF+zxlZwN3VZDBxaLWYn4HzT2ORBA9O1LS0bx2mgCCt4h688OXBo","k\
fx9OCthkcdV0ox5PyJ8SVgICU4wA63P9agdmGFJoyh7nK4vi0zawvRlZ4lScYxgB6uc+fbyzwd4kss/kWb26sYcw9pdqYaH","BS0uZ7buaOutCr42PcDPcQDvmGsLc7G9vZs9hDyr1/lFoXapAAAN3jyPHGX3AOxOp4bQ1FF16ek0BPW8qIlCgRQTSKZWlLwn","YuA\
BXNPFJSmruKZgIo5pWeyhlGRiCFgtw1I2R3oMWKKQ9NoYHAoYj3RAmLNKZSQAULCLthkX4d064ETAjWyrp31ddXIqnXOg","TxeRHQyEg1mFQPKDmCYG8FqG78URy7KNEWmsneN7FwglgGGIIUWS9CRTvkjVP8eeMSUSTQf15tjZvqm2Hrv4+QTSur/phxaH","gCZn7\
wFD27i7L+Jr5K+WUGDdwJ0Wh5FhINexIw/cbZDSE+n+vJ+s61m/ibPGr07U/mCmbfO87pRFBue8zz0DunrNkqP6h6HY","O/GS6rXCKRXpsRM7ZYiEdyRK5f6yRG1qOJzov56xPqi+Ad5h39xffSej70fdmJnjfnqRrLVwX/67nvR7e7r/oaxcISZcG0O5","jEFtg/h\
5FZFWRdkfd5vdDZejwjzoN495AU/0W+ptRutlrRETxyI3D875pcrxA/4bF/01LltX2U/DzI/27vz+cvv8ssWzyry+","Oofcr2nK0VnsYrk0FCPQWtH/XoVOfH9DIr6fYHThYmRXWfQFQxaUlYs9UBvMY0CKb7Pzs/YIulbTTfZSBJg65g0NZQ3CDEih","xHT/XQjJc\
9LKItnVqehmpUQBjIEGhGmyl4WmC1BLs/60VpEr9iKw7+dQvC5MhE1sAhjFKN1D+MLjAImd/bHOkXofClinSFon","3gdIZHiCoSkzQ5aZIqFAbN4fO+Wn49cJ0uFWyrimJFKyV84wcnFuhIDIFOAoKoF+8ZXv+PWdvB5DsVKLNwb8MCsD3v/Wokja","YVMXWc102dX\
34/1TQqYRrPM5Im62DYBr6+Zmt3X2/CRrPgqUVNOPF5ms2OlV88LZ2nWx710NE/+u2ycbzVu/vLKA1RuveBCp","+Kd3WJsmn0JagpYrt/YcLv6jzVDWwhjyKzU8nyu9qGvDFvqf+xsavKpa3/UyZzQx+7cHhZbMdH5Z/q+LD3vfHkMbmi36H7gs","Pe0X5Fr0zJVgT\
YpUf1dmU4YsK1sswymUJBLL+4fMKdI+YRNTiWRa6exwrqHldJPyNKTxEDuAJBhw7PSp+IK5D1MUzNtltIV6","BVMX7sdXSkJxAAw8/uuG/42DQ0jF1pY5AR/C7HZX/Gaet8D6L/HlR4872JYc/YYV0K+Oc+XSZoe1u/NJqHp8duJRx+kq5maH","5kNvmBWv1X/br/I\
D0L2P9+hx9qoeOD52VlpgyG2zt5O2V3xqSN2qIjUhOf2wyG9soQfp7zTesObgp/9p2KLGuqWf27vEFnbT","+3g49NPL0k6P5KoM730/WoBxDp5za8mp/enDc4+e3gHN6773+judG4oUWSnFCLS3SHmhqbZFcp5ERKOAAyBf9K9UAUdCuf44","R+HIevrdgvbaTzCy7\
1jt+f2c7m6we3V5wFrmJDZTJ/St8ZkY6ZRhHRo6SrYPFaYgAICguwee+Bwibdd90Ko1d82ZLyEJ4CqV","UYSAUhBAkF4Dd1dPcsUvldtcftdne6bxAbV6a5cSCgAoDzDtQGykypshE64wf8ksgynKmmFWonSoDQEAZrvrBmBrEhN6csU5","BvU6lhgwKqGv54w74JB\
IQ+mu1gGCD6Hxk6TTUrfE2Y2jsgAUBdFNtIBMJiILmFwbql8ukFos6cmUqqfOq/68U/guuP54AmNe","tFeUdrMPRYnblhT2i+/OTerZZ/xKO+40kq+I1JfIR44HPVcfCDaXVLFPLu//motGCH4+Q6nRACGN36m3S+hiKtDXFxnGUCNL","5tn8r96/5ybLXZ1t99xam\
2Fbo2kzj1Uwl6jjH/REP3ga9PjtZFaz6p/+ZdlBQeFa0VpJ7XLmF5ktXBwTuWIFx+XOigeLP5qu","pvvxss16s8LeXtzyKLiiTcL49+6KD3vmYe/JyyrsQu58VdVvGpvH2kczhuJvmTZ0QpbS2uX1SWWlsqyPAsRMsm/AFcuMmpAf","1JjweEkJz1mK0s7n5Dfk0tD\
sst5OBYjeh34azH2Xj9VUKl6toXGro3CptPZ6W2GlO5wElBMx+wtdf0vSy5td7xXILdVlTRIM","2MuVOXJ7d3c5D9+D8/X/F9n/0j+57nMsxv4I5FecD8TQsBOXK/3GfJA/fcaxGUeK+2sY/fK19pJ9O7b4o/A43zL6i8o31XUl","d4NYVQ1vnFrHVPbDjmmA53ILh\
Df93+JtgXqQjgqme9ku/hYJ8ehXSZZr+5+g0InyhLtcabBaePweBVYyZS4PhMKsMBGJusX3","n5uuz2FZwIUZXarK1nMqFbHvUM7l6eveT669AJDy9nF/+840P7yl8/nDp5HqUGE6jS2T8vdg6QpM7k7hwpgBVncB78c9vfW+","cAPdDxS6LTdKSFP8EACCxr0H3Ix\
nwPxNSv8zRxKbcsh0MpHhp6Qc91WI0wCwtN0D7wrWMwtapikxaEeQYNH6mxUihEARQABF","4P/rTX/nYmzrnjMN9c3SCdw5tmVjZO5uLj/6cH4h9lK7rOQDT+ozke03lV96HHj0SEiTVoxhCQEiFABBAeMXDuB9xOv8/vys","2LOC+cvp1QDIfK1kqYFKYSzB8MXA2\
407krAoN06Yp8u9kQpchmm7B7g1AAAFqwY+EPjyHxcwRXhw3J+xKOzuyi/xJ1GwQ4Ek","Ux0H1VWQNqZmZiK5edpWBXCXdxXs/VsbRiCDnrccfwlgWo5KsY3hYyNhXFe+/EmDDSAUTVvCoOctX3PXnZsXUJG+P/+BA2vJ","m74d/kDTQAA6uNRjTZw8ep5Lg4e1tQQ\
sW054nLBSAQCQ8M9729+6zLTH7VoDYjGz6d8excIv8icq7wWSAKBFBr8V2VsHrJi2","V0bYpRGzWAHqJUplcZAGgMRd+h21/nvVtdjQphfGTLkteP0KlmgJmLm9KKkMxWoGl06cBcsf3Qp7l1ocjnMZg06W67HuSZ3h","6b/6jHRXtEwLWLrhydQ7JRjGAOKWmrP+m\
46HnKsNLCNYG/TplZjHhgM9qW1JTOs9h698J9+MZXlLB1wq/i71bXnzYfj4Gd/m","vNtrVlGfg5YwArMjFkudp8QOxpp39378zkLHyZnHrvadNDccsFSFvPm6exvvT0USPbhObfHHwh6aVXMVWBdXLF0pwoWi7Ir2","UGTO4KKFhXDOZxN04uMtsYAs2t7qk+hmbW0\
z08JaKv5+8ANqisP9OdWAyJdQrJo/5UcIIiUlha0px5Nkg/RyepazllEhTyS6","TNbLu6e/XB740yTtgoPciQ+dzw/0AwPvyII3Pn068SVhB+2NN/0Pvn/6xZlVhepRCwZrwBcc6jlXiCzJ6F6uk9eU1AP/EEpK","sDS7vMGv/7TXXUNNxeyskASmJ0sePYNNYu72K\
En20/tfXqRsYZHnRU6Re1CXfqH0xEEKSIDIfeAeY6R0taygNu1wXwRW1sfw","5LI/AMESJRjwPQYXethhFwyvlXObslHnskWiXI9T5QA4goQGhxQa0bDizmfh45bsV3zT1JvGz43RohgkEwLcY/DLMwcb+3y+","7EAjCe8tUzfkpP8cSAAFSUDIVYNyYTF9rorTWb3\
v8fWirMon14DzuYACQkvomB30QP923bJ9QdSSQV/Q6hDxC+VXdj86kxot","fH4w2MgLGzj9nEshnclgW5W/NJgvPaUHoEgUOQiD5rweDp36MjYVuyjudi0lGiVVJ47RoNIwzIvBWJQ6LRlPFzx9rMGhqblq","2rLf/xNLAsGoSozMoS7nuuzO1oWBPlc6YhY/VHDWd\
7fxtwKsW0QN5kXskSkbHmGeJfpnKOO//OXGmoczwBxRU4M19DF2nzoQ","VYfK2QbH2+Dz1WfSKbJSeMPUGCsssJnzM/CgomSCtUseUYigvFB5GTM7X2NkfTAEkoGhNwy6kvhLn/h9pWdI1suKtt8vNDka","e9XH38v3gu2LVwNyNjf0JIoilFpaYbwI4ZTCju6iAlp\
sgLtR47EoGE+3d/eIMY61g4XXZjU1+UUB0rv6kDsNSMi7WQUm6pOI","d3RL2U5lPjkuv1AUoQEJbh1lbbx0bg3cLpm6JXwhzW36jec+A0OEErsIrfH+GLQsoUrp52ZXwSmaR4bm0TgmCCM9jXa3dVoq","zG8qqLqFOe4k/rwdpSG4vHWbxTqjHVDoxFOVOU48OGw4f\
wJ4tjSC24S4yQd2OPzNy8v7BX6YeSyzGIgmOLxVw3Rv+v3ZGeNV","E6ys6h7pFJlj2yWPVmGyUwA4SRsP2geRATE56RZsgs1USjU2aB4giI1HiFGsDHHJu4p4USG2b5X7oyB3OgUYIIHGC00wKUuT","7uJOIKX3pMWAhmsA8LTfjWLLrV2lWtQVJNDVyJ+HHXLTQjC\
ELzWKpdEV4d1gkZWMP44LngaYTSACKFZstA6hCA5o3nHIRYVS","ujPKb4HcdyIZ8Aij1RiEWlvKKKkxCwl010NUrkJJuZagVqmM5QLVOAVH+4HQsg0WdXxzETc8L7vVXfGAMpo38ro2lp/ZEskw","oxtOzchBx3xxrL6zx3gBmB2kW7Jpc99igKJo3NoTUMHhMYzxQ\
h5bcqnGz89Vt5QOqTkRjH0HwOPRg08kKAAAt5qyeEaJr0mg","1A4tc7EniS3+Kr2Jjh7APzng5FHznUqglGam2KvATmSqtWc0wm6yy5idG65CdB7l6J4GCGYZ6ftgAQCIGzhg9+uyW/NO3p1E","Fj8wL7tXzy45AiYaA92en3JClGkasypZIY2fBBAaKX2iAAAzJBt\
HzUqQQEFUN9PZkOjPTkZekiawSyPe/mrYXu1uu92TuV6Y","UJrpz/AIE1jzLzoFL9/EJs7bXfFg6gvaZWo30qUxPjZkRl7slWuGXOfvt/o4fLpdJ/tRa79x1OAiDwIALAun1sncq14Wnc+q","P7nXKE/kuV1aftq4BsynKmNFB1PaY/7qUdyCKmCm97plmuodwE7Pl\
8Xb2R5353bFIfJYzI5tvEgKABas+dprhGO4RXfi6bev","YgvjyVXLTHZ80Nx3JYX+3KsiVksN5iYDPMVodZAFAOJf+vj8qyftR1uUz2p/chttcikIVJngjQc3A5HwF7PODqmTE9hZABuj","yzQKAIvR1fr00gpD92vGcZHP2AwSa9WY6C5Gujj/xu6/497TZqDw3vK\
3jecogauJSjiL5MqacnqlPblp0JRBgagQ8EITvKyV","ZbpjN7yinxTmIKyLcU80OPQoTOjl7rpl/mela13mrQSGqH7zGMsKCaowwWvV4Sj93vBkLtuxme528gWnmw/xIyam2xQAg4WZ","mr8pU4X0pLkjiP1dTGVCwzS77J0/Tus4rO8AUHVMdWU2un9jqoPsLhIxa\
yWrSKSmVEiLOIvGbWbrTXRvI3eYvyT1UPTK3p4W","3o07rYStpPGODxawWkWfz73Q+nlg6tz4JL6QuIA+e2283QIFM+qJQcbeq11pW09Bcqch1VBXYcqRTiR66etxfUfdlcdjbNeT","biogHE10BgKpGV/yW4O2eNTEgmv+1LoWDCb7mMJ6oDtDno+9/p6qo6f9YNm\
oL/LgisaUhnZwGtXJeZ3OuqeYw8SVCz8l4Wvj","SAz5jm2WvgY5dxbSrj4D2PEh8RSOmGrbWk02WRy0l4/jXLebYMjORL0oCDWhFyNXHhj9MKdzzbXDvrV1fyYZnpej9SawjGhf","bp6nD6/cV1drWdvlmTbjN84rUy2SFF0wf7xOAO1H9rN6s04DrqVTTI2Nqry+/\
tvYdYbGU2W7TvvIg1k3wFTextJO/3rIjlFQ","PTkiRLdwHqALLuOmUowskFZbKq2R/DAUqascTxHea010paGjXN8eqWLWT50tfgEs63+xVVNWqwkTvL7IxD3v6bMIgZw+hBQt","QUgwM5VhFMw+3ELBRp/Vi9NbYUaXeyzPgTaBxaa9Vo3b4jJdsyNqwx5oaKgmul6\
a5DU0ngl3L6tdy4kR3QTB+z8XIgEm+9cW","f8sssM9CCU42UImVOUmZGJhsA13L2zldF53qaOUeQiJNMjoS2JTJsfU5pz72/RwbO9pKw7kVklYNs0zq3bAfCMNb/TibBd4K","fVC61wbymslpoQ25Mb48F87p2BTFinbDMSAVpqweUzZOJJbQ/wlaVRtY+rWNf2OzF\
kx0Y6GdT1kVm3YZVI9O5akYMud6DYJG","mtKgKpqji7O9rI5Iosxd85JpVIWYakVlrf3+cfW01x3cgnZz2HL6jJ0akc8z5bOeDg2lKvuol9YXti2BVbU9U7tN7W2gGG8R","FnkwOsMG87F66CHwoR1CTOat4r26rGKvtFsZYprT8iuRAns1JnkzJ+hEMTOVWaEYYeW\
rJj3B/S+T3rlkUxTi2mxjl5aOc9XS","QxwSNSkB+aDJ6o75DxXCQAPODmC6bAuCGJMa5rvlEtNkPDhuDpzcSVFYsmle1M6NmfJKPibjo89xHvX8Y8sSTqzJjtXJb46t","iTxuNlr/k4F9eMrPq+F2qymfYQ1Tl8WsrhKUBpUCIh0/XmbPmAwDq69VMefjR72cLD02v\
uti68K+pRqT/vVZQvqUhyMIJFGu","sn3mNg4qk2EAgSjV7S5JX0KDwV6BylQs0/8XoFY+h3oSOrNWWVLAa7P0oZxzTWOfvGgdq925zDl+N+08qv3n2CZPk1iEyFnb","53e2G4h4lVNcCesH1MW0Xt5a8KMISpFKxXatxtwVCGX63wZWbO2HZ8tVACqfp33mDytYlEl\
etPdyaRk4JqoiKau+KO1Bid40","LwCORStwICMhQZoKqD9Km44D6F12XMVTgKBKYq5jVrZ76SF4OVguiQHiA4G58wgQvYYheMH2bbKectWSAbnRWmyrEIb6I8Q5","2RfDwAd2ZtmTIIKheA1Xr5H6sSRAW5+PBuKHxDKxi8uxBg0FczrqU6B4SCyUPSb0JJSDsGRpN\
VYLQ38VJeBIbgNdCnGKzBkG","G+qJ4lCLKNOwEtRxqCgAgJWntKEJbi2YNLZQQ1UPzWs3hTJHHhyQx0Jxl2IYDRZPQImcaJUWkzgfho4D6H7UxKNllm+QRsWQ","P3qwAIBRafQb/9xBul/rrBwOC4DHzxX43nq45ELDcBoA6sjIB+tfMs0+MPyHAmsBKy2WDSP7OqF\
BBSP+XIcD/A8v1ejmzCkW","tAAAAABJRU5ErkJggg=="].join("");var B0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
WNK2ebsvR1BBUrNySZIZsMW0hFTVQ","ZkAr9hmVYcZZzvV/MQOiDPW8/M8LPnC4znX9rn35XQP8f/9h/2//D/qHV7zPmE03H8m9Iw2t+78dKlTs9qjXk/rVRvwtM96n","7roFXSf7G64VraaIvzubwov0tVC7+gIAMGCpd2i3VuS6/uJ6A2PovEXxz0SZS2cn4pQTk\
Ax/RxRLz5c2QALg+dGbePm4yj6G","in8Eu6ZM4ZBj8Dzie4B1MhVccZchdrHgEbC917OllnaYXUHKfyIKP/9CRftACZDgg2jnJ6ZKe5gq1Cldbwq+Dc5R2qzdW8D/","g7Er5SqyueI9mNS9myflaXNcrFrqpCj5Vtq083qZUCD+PVGmxlFC1AT1Pzhj68q+N7TWLlk\
wvZAdo//dbCOJ610YAICB06xa","PUWw/xAIYjSyk0hiPKhYrnc1VK8kC3xbehfqNuHCkJGWIHglwsPlE5vKcZDc+eQBY3vxBYAz/hTZP41lDBYABEDt0+oUZuul","VD3p1P+g/IOOhaVEBgAQudtld/MU3z+b5XJBUKsBgwuCCQAQ0ANbdKnZ7c6z8LeY0l09DbNK3\
2wjLxhEj0bn9uRhOX3SqG+/","lYUtPU2pdvOQheQK6n5qxeweLNBb0UNed8md0mJlAP6Dekok+oNivdkV1V2nKa6e7q9qspJW7iTKA1C+Zr+dqAt8ZMAKO3WS","sQOzNFt8GF9gX2f6X4iAijykAq27hJ56lcacvpZD7dOhXUkSIOAAVrn392RhQGLdpCUOi8K5q9g\
EwE8am0yLe4L1/2Dew2Wf","749pnaFZBogJDFJbLT2g1CHFJFOHSevWaPoCEBFJNpOvoJ+as/d4HS2I858mMQqoQynHRxDwk6Iem2X9wW0dlx1uAoe0HK/5","3Wp5SsxI1H/6Ls3cET5+P/pDQY7rvpxGiIqZ9V2qo2kSE38E/0Y/on0+wF6fYL5sNpFZw8WzT6GSI\
XLn94SSGMo5pdeRo0iH","rEToYCSz43YgHmCsIUyggao28hIbyRSxRLaW23VqB8joF3Ed+CNkuZSfsvrDYCqf1+LLBee3BdtM1DpeQGz48Q9VRJTbw+sB","VLdazo4ppA0NsIAZ+uMixtVH5yPuyC3ffa+mIZJFwv1Z/XNvqC77DE/u7OvlsRXNxhPANzFXzZL8v+t\
95bjgSd8Ylw3UhANA","chOVnjvqM4pEr3st0qUslgAwyVa9bK30EUMkODY632Dd+AaAwk7iM+sKfecty4pkUj7PA8AEp5bIJN6OjYMaOOtySeKjowsB","nGRl7Yd1Bl/YAiX7QfIrSgCA1+XUjhIfMBILJfvuX7Vv78wUAcQ6yP2y70TCjN16kgZOjgOAAHm5uZv3M\
V4DsXMu8fiwy6eN","djoTlQtMGrYk+Hvf6VCxpcRRTUWT1wMIsGr39VYIuWa6SUz3SODFpdm95VTHQWfjiIQ1UAPDD9w45COfcwAQ9jy5s6RYEQB7","2VgLAKIP3d972QkA/gDYL9pc3YrRmzp1AQFBa9nwYsnGQRj8acsmyAi53d54O2DyP+kGULlfqH+9XXECQIo\
vdYXu1BIRUZES","EWWOoi6p3uoLuOuax3SSCMKlicPWgPeZVH8l78cSoNQusHRTafcEq+gKeqH3bTFl5gK5PtM9dX0svP6GyUc1CNHQRcLFIcSx","v/Yy1JYeRA2Al3mqkcCUWx4BLL5LZCIi0jvdMUSWZLPBd0fi+VUSv2HnAsEXLIaelQMnA34rAFi4H4f+e3iHw\
OCRcT4oioCK","iOiS/ngCYyAii8/6gvOAuZv6VZxG3XkiV4pPmxQRStTkvMRX2KR5yTaS1b0UaMFEbu0BmKhheUwZuQt6adccgNM1gYHEK01J","09npvfVaRF+nkmk0HHr5dCld6wVMRWTNIYsD7hj9yzn0uy8YCVAQURmRewo53GVEvfV4CjJrb2hN9K5bazMSkdh\
b20N0bYk9","mYiaT+vJrfPNKQGgLX6Fy4CjSYbeq+RUJ7mQQ0TuYeTQkwlAhg+w+13kUuqJzlUy1EBk6aX2DaUcyiOiVzUaqtKSHb47HwUR","mYlobxb0Tj21+0LFAyB6VSZqEks0OUTku/BlAK0stxIdKOS2L+0VDICNiKh9FZSROUTUAgBsTyEzTisRWSGwJ5eSj\
VwAWF0v","ruXUARj+CJWSC0y8T6JERLaLiGC5D5znyQ4fWuUzAHKTvlUrctClUh419NryykRVNnsYo55Aeuq1YZSJ9E2XFnKcmExElt7A","yFFm1DjKDBuEj4nI1KuJENmKqNTEYRppZanXAQUZ5dNkXZ64bTkRdaqwR0cQKpvNWVqjXDT+FOl9chDuCZc5dDZVQXu\
2Bcjk","K9SrvWcrJzG0jtIS+5HDV/fRyfzPGGWPxrtJDfjz72Y5T+QHQcKAkilQ35LXbgEj4KV2lwSHNtkOAIYMny35IyQ7KxVG+k1r","1pvgUyDexDAnm9FShVvbZui91YohstVDT2mkv+F7mAAAaIA81wndQ6JdvPo3YAD7Dg3fPf1uXu7VPHgg1CiXH4zHGua6p\
6pk","e2Jj7IBNsPSjFyy/SEH5JgCQ1RZf7gyte6FjOxP/qLFW+ruukowlUwuQ/lpHfe8nA0Du+Q4RYaxe7GUeMhoAz6A6LzcLX77W","tysg31pxcS4AYoWMFwJK6p8amdBXBICIFp/2xtC+qqNiWD27UbodXSdOFhwYoqYqf2V/rqhXJtUAGDpXtkRUcgHh0i1HujV\
/","gKFXW2eGK6Ecd+thesjtvFUjhvF83O2CuG1MFlFXX3Z1y+fWzkhJgi8bGNPcdlBkGnhdD4HdAlbX8qf9CtT23FtSTw9eVTVy","FRg5rPeJAg/wUM0/P79IdAq9T1gEAFBVuQ+y2NP7sIYBCxGhTR2XJuWmsr1OzBSQYQDylMEPmFDe2wgRIXYA4A8pf973acDV",
"HpVnJzavFFtfHzE7ItgieUTF+EhYAPjQeeWXspO+6VUcXimHntMunQxvMSDyNzXP3CITeuPQrDb+J07yTc1jupC2ntII1/nx","swGoYQEY8kFXQkzR1qrxRVl/N4DlWQZ3NOSYM80GNW43y5sCj5IJca2VzulZ3WzW0gPMxHOA0xKGE0IWbp9Jsjd5sbvgqk5g","E\
xy5KR7nMPkY6LEQ1NBWBso6bBB754EDgPzGUNkONrf3mWoQIOI/NQrmCyCl1yDueYEsCuPJNVwWEv5uTs/Y5o+lepGJYD1q","VfdWDzYweRbw2QP3mf7GaVTmRtbogjq8mLIiIPVS6fExzpeZ+XRW8tcca701n3YzJMGUqvMftPuL62317RUY5uB9J0oB4i/B","Lvf\
Ua4baxMshq+b2QlNiyPYCNNkMgCf/Vb6zN09VUE67lMgCQOTod6ZJ3dTFdgMLovdzpZihANCa+6Pd0z76qFZsWx3w1GLK","TFVoRS9io2NLsqXJHuO5M3AriT66WKgZudnYCsajoTUZe1QGXwJR+1166b0fQJ4e5vRvxTqf3YwY07rkUmnne+xw5US7L2xi","zIl7L\
3wqyZ7jkOmRhc+ZfInNWr23eZbHCyRAmZSFr3tmZ2L+3NDsnjA2F8yqkrN0I2iWqrK8J1HOr7JxmrPUk7zfi42QT9U0","j5V6YHMNrBjj/8fnEwBILcerH4p+4D6br1nN00MPb/3yYQFgEKzZnuh626hr99EUNxXHF6/2nwcoRCKSeSZVTtjfA5vCcr6t","+BP7aHi\
joKzd81dCz4o89NmEsYksLICylohoMtk/lT/pWUZtWl1YCGQD7F4iktv05f70aI8gslzMGjIe2A8oZxGRXGMmA7X3","0INVo1RnSXgYCDhGRO7LdMpElHW7J1cDJQIQDvidIiJ5Cu105NGF2zh94HHNnWy8hACAawHgnth670NNiL7tunDt4GN94386","KzUC6nYAj\
HH5c3WXDKpbaeZMViMMwPB0IHgaLSVnxnMvBoYvIqk7NtXlaaPwQDxw/gcgbDoKJEc59MuXGugWomFTnD+hejYA","G0AGQFLmy8qVihXMLZFkCatj2INeN3qklMjWjD+jYp+I7BxJcgDAzKozUeou7zuXbjDgg7FCKqq++1ahjRvAQ73XW0Bpprbu","bZ6PHVuE7WG\
LhG5nC5x1vx2W/M6pOM0rSn0UsmT5tJ3d3w0seI8CQN4LnkeRuUzua58BL9mDn+C7CyTm85+AzLWbPDxM6IiI","5XMBg/3XzzP4bmD3pM0DjoTONgAAV8E2a7fZme0VrGVdfXeXeTtEBtC825NHUnXKLPBUK9693nFkUlFXgcGMGB5jAAb+yMkA","Ozp56tnLiTuq7\
vn+qxWUcfWLm/I4IABAeDEAcEzeLM3BWUWSoDTwJw633Dwbd+hZALjvfQDgIsc7lB1hmaviWYNr2fvdGiSV","B9sQBgDUE6sW7NWUHJAEzoBvkugmNv7QPABY9C4AhFUUP5LwbJ+fdPEQsO6FbsEr5gALAOkoBDAebOvMcw1gwT7D5Gq8BscC","IGs0AHYutxhAJmj\
9lLU/SX6ZLFHuQdfN6PvIaR4Aw4gcwAwGU/LKuQZwUC7GvzT5Nx1/TJEAgCviCwF2M5g5JQsmI0xUpkCn","9BqcAsDsih8AqD8bUAQobEam7yVXXJT9TGzwFfXgqrSizrOx0wQAHW89AyA4vDLssagZLzOfjb4IsWmveDOdy9s9jALA4GnN","NQsOGZ3OFgwZBCGxW\
9tuzQQANcsDSJtVrperlpL5VTX7Ebazpa6bE9ftEgCxUASwts0s28hINrmQ26JOGV9+E6y126XehleJ","qklPtLeSfQdD4oxd4yRFx2ZP1gXAfGZOJVu+OYfkLPZJ5DKpji4tXM4DAIkAoEltwPERlR2GayaZUVfFR63qMpArGwGAEwAo","KrXUbK52syW6LL9Q6MJ\
yyrrAJosABLUEQCX2a0o6uEjPJ0pqdqL0LFta0xWci5muXkkpccMnOWd2FErSaEbFpcTO+qETLKSp","QA0w4QAQIrGF6efMclwiErh3pZEbDzd2YSsSusJhgI5PH+5ckneWk1LwuKGIyWnuDOZ3aFgR4AQBQHQlk7BzQalNUyxEcSrd","ixElbskrEHaKbAC3ot4Ew\
FY4bM7RcUn1zyY0qZEaV+Fi5U65yUezJHAFjwHA8Nz5lglDPu6b0fxfNb67K5UtZzvB4q6NlOCy","HwEA271f1vXZeN9zzN1Xd2Dg1QMd47tqrQd3A1CrCyUACw/9dy+9YnNrjj7ezrGW/RsSO4M0UrN4IChcBIAl7iFUpS9bkAW2","hRu6f2TEfeTdL8DDyv4A19c\
AAI1MDSM9NqR0FIh3mU5orX9InWDsBCPgcgMAPuiAssopMH+ImMu5cNx/Y1f980oVD4SniAKA","2iNACdB3o5ppgd/Dd/PRXXNJ7b/T1Sz/sj8A5uBZRCYCMY2Z7CGOHXRg4wdakzcMdjw2FfCz2gBg9Nt49ak4OKvmfBUNLq78","U2a3yXu29RQncuTMlgDmx3+x5\
RcA6/3B2/6E+5dHVzxg6GwHnNkFYN+6CgCKmoXqe5YBKmrRL8TQiMkRn2k7E7S8gwEfPD9b","ANhio8ZoB1TkmHOY9/P/T3hJWWfW6ji9A7HB7dsAqGwLmrR2wO9slraYG4wDCdO6xOtfMJutW4W/IIE+ndyRZwCYWlH3M2cM","++aGqyu+dWQVv0NfdQziJPifibI\
M3A/Iw/a/E71MaX74nuldWvAff24x5fbZ9xYQsr5BPWQx4P5t3i8z+KDwIz/vMnRiu/HM","TpGFfep+wJEzxoATAJUUXW8R2t/lR70gdoL5TcmrlPfwew0ihq7/wpC0H6BI/9ZNJvXW+qsDb8atKk5CknUHB0w9bG0fJwII","nn/soHrY6nk79+i7RqTFhQIi5arJE\
sqq9dadAOCnn9tSoNS1z8ruahblxrFAqG2eBFajrSqr9awM1CwR+6U/v3eqtvNsTMVl","oN1v4VkJUUkDvn0fAFAZ/uy3ljE5T07pIupcsloCY3Omq7lEOmq2e0br1pfXJLEvNmZ3Vavac9kAQ5psBGjmnPcMPxX6sqa4","wLXP70h6urOXoeYjbYtB9OZWS5+f1jE\
vqQEoXG2vh0Q+X197cmSG1yylDuMeoIOtiUqc3jAz4TcPX9fuW9a6dm3/tZ91Rctn","0wC88edjDXJzzNCv1QAgs32HXVu35oXVk9RdYBGPiADFfSZMD/vqq1Ee2z9y8vxd1c4IeW/XNkCqYzcPaN1N+iGRbtIbAIAn","Ojt8gP/3iGjrwvYtEwWAORmTvPmjNtFjE\
hL99IyV4dDxfRfYaDIBBmZo6LmS8+He6HqEGbmciEVUTVcdwreIBght74UmHdsL","Ang7+Av4Jbgj5AQaMm5OeZ/lwKQ6O+xvZOfQCm9jQ5XwC/wQrKYzWppcKUEgE/fdsu/32LECCAfUTiyOcHZEIJS5uUJxbwog","2tJzqyZdQAPQJgGAzoW+HBRVXWBMoQjG4M8\
WzjZLMAGcBJFgsdNLPKwjxK7R8kEAOW6SsqVkl0fPAqhBgCoFiSM6R5NqWSkC","lSzC90HtAkACq8OKtxqFFYsxsKEzqIbKVQCTTDLWizkWMCKkMBFaxxokZ0E5tbNRiXHPBJBDsm4ItCbwALvWwKZSFvoJ2Dlx","fycLN57iwVZCnvdHGkxw6DB0J0Ig3a1W5eKFc\
zdLpCoAH5BjVaw/GZCNyIzNEvuQ8QpUoj9//kIntk9WCmBPoEM77DGcZg6L","rXMPIZrTtQBptgHGeK9OBVKY4FcJR/zR4WgbnLKHWTXKED9w4ZnC628LtTuHdlZSxdsA6MmwKquU4lclSog4DG7R0na2j8pa","OGJFZyUlFYhg+tFZsDmkTtgBpM3Cib+OnRYZbTY\
X3uElao+XT0AxHXt46X568KE1SNDvGpKbuig605DzbcuJzmHB8o28CCaV","4tk4uhRfJAFgmVU/OGcCy6HmnvaC5aelASiVUcisXOm9EVfvPr6gfXvcaF6xbVhnJRVRCHB610Ym0eb2FwFgGLvteMdeIEtX","emV458VeOgQw0+zg2UvLMzx7V3Gvr3JUZyIA+nal6\
BGv+YeMXKjmuYUHMgfkPwGoIcddltnL7/2OAJXo/6QXW7sAgC01sXyf","Yqtn4hEUGLPWVlwgrCGaOM7T3jPVb2wA4vRNIjve1u6xVf7t0FNuzWQoiKihAIACzKt5uwD7wIu6R5/a9Oj1ryFYEHVyXEfx","ODbj+9nRNwL9iwGA6Vi9XgBrzAAzYloDAF5E2JOppU5\
NtpqVoHCe8Wx0Vu/6wIQE08VVg4dPbxWBqBNQ/Sx8xkFOCanC8DX9","JABQWJUcGIWrgGNL5hg8LISN1mrN83eD1Z6XY6pEgAWuf7pFUg2Tj7omvhHeCKDQhMGBptKQB53jZF0CcyXR4sHmF84LYxvV","4QHFhyVIEMYhfoFWT6e/ECD1qzPQCYAFLk24z/7MuZqUt\
gdhP1sgoeE8gtK0MH340Tz1ruGfBIgJAAPVZZ3ffsO0sjZ//w8j","0wQTt8VaMvxa/OiEcyvVVLlKqk+6xIGDK+D7qwZ/Jcs90ED6ySnrRr985wl2r8rfEjPrvxdw7qUJ/3MPwIJjqh9F/+xRb32f","68rZt270yYWt9j6F600m4bvpKAr4ufKvAQCgatqkhn9aHFY\
nbl6xWWCF7CyxxtZGbc7EyZnoH6RqH+yJIecWYwytw9YkQ37J","s481PVFVyTVcdTXWD+w4wl8f+HVAkQRA1ToJiGJFJmD8m45NQmxaZBZzkMr15o6N28ey7zA3iCSwAK8QcUfqldT7Taew743n","Gh+uxnhDjNiw9ojfqbgl773XubtXBZzmJC5gc5I1URqrSRBjq\
ynHRm27NQzz6MlcLUkAFK25vCKTFRhhck777sSNPDdKQfpa","KnNqsoq4sGciPGCqjiIECP5YE7B7WnP2zuGT0niFhkhPtaf3smlj93+y1W0AC5fSgaZc/4y3PmT4Jqb0mTNnMqVig0s09V/t","3qWvid2pZgEF2LyTx/p+NeBr+xF75AxFUsgA28WzibFhFSn14SW\
vq1395c2L63QcEHnkqcPlYdjYZ//pL5Mk+rmRX1nBRqcY","xLfo0w8zxZ0/eBeFdX4ZfIGaD//R2FGiGcJnaJ6Wyak3u4sTN/BxcxN+TTWAhRxm6nPRceTag6/N+uSvk0j66I8qo15SiGpH","cuzhAdFubsdsASxgER6a/9iV/D/3LnpwwIORY+fmoSJNal1sUV00z\
vnzO0MDPwoAGDdzWs1KEWsTM+hY3sHM7enFNqfWTUTV","bxxIF/Pev6NNB4CpfrxIKlRjsiaSWo8t3BmWmNh0zH3OSO7WyVUJYXe/F2k1gQHjigqtHTzw2cVjJ307sf+Vj6yB2OX0b2PV","eKXq6aZrLTMymhsEgLkWt1FczWLc/AlkPdpRHL8xaV8r1RjJXaPJyxQ\
fSHvHaQILqJoPVX3mN/wnMRD+d3xXctfhUbZWVx8B","bJ/spoDJ2vh7ORM4oJn/vXnR1+knAv1Nrs8WbTagJWAg96M9C2//PuPjQ59ExHhCjXR3tF/jydqWP6YcndR/0PcJDdF//JVA","DwFCgCK5eNHhP5Ou6jiw116JMl55KL3/g8WSa9hXMZUwb0oSN2eJGPBlf\
fRIQ3BByDZwkP30Cf0nfNc4IvQucC9slD9oUL0D","y2MA/tSeSzxYerrgz1iwYKns/vlf5A1SDjwt1W5ivmiY/smLHwrbDUDc+8r3Y/8tp+oABdjZbXutw76Z1RA7LTOslLlHGVjX","4NaEDhZwaKhu2qd1U7ee9jewkPv/d8GNo9OOB//nHdifHPpVkPWhsOl0hwE\
YP+TRBAWnXa2WwII1zz0c8P4ZXEv8F1RX2J8P","H2htLGLekwDXe8dCcEea7ojH3mI1kwLeS2wqXUnkPNx6+PC2JUlysZ7IbJ0w5+BsRWoOwEBxWrLO/LjhTv6Xs4AlpCJ5o99g","87/v+Q2StqL4yfjocU/HpANQWCOKN0Rs1lwrthFplzbnXGLGxriLiYiaimual\
zGpUwFAsWenJmN8dunMUiJqrj1mXarMyrHt","ICKi6oXHXGkf1wIsMMYSFXyeGVoYtAw4G9v/5D3u/bncl4Dkyrs4buQKwzU1ACgOaqa+sTlRX2wkIlpurd7nn0Z/rX+VSolq","ZtrsTKkNABRNmqNZxSUdVXlGIjM9beWxlppHkEzkPlrqbhd/dQAscJUZ6KDi56u\
yddCrW94+M0q9Dk2zwUzH0XvvXM0ZZEYC","oLAeXDJkvF5uNRORUa7dloVk9w8bSC6V6ejhw5Y0T3OkaDMeKN5b7Jy2kojo1XZ2P7aef48l6kMyLSA7fpUNYIHgN4fC/172","6eUA8HKtaj9Mf9o3QG4HY1+Ya0cUAwAKmeZrNIfbjFotuW1UoDQpaNbmVSQnEbmXk\
kX3poeo83B18T53WR4R2cgVmyytl83r","XyNZRWS8VGphnjN6Lk3lppIleqveTFRO9QiWhrkOMUpbWyAREbVLpzwhmupOffFgyh93/QIagXI8yTS4dOtDeIsLJJvtLt1b","ni8skLvqkENu1ROR+2mol3I57ftYFZX382x0oYS8c6QLQ55lfhQBeeZHuPuy0tSyS44\
3RHuHZYWjyXvD3dFqW1BDZrJVN/gz","2eFUN4ifaJ7qwXYVebL3hnvW0jmkJT3Jh6FTZgdSwSao9ImeXTLTtuEu747JK2VU1nqJyLxA5Pz2TNN/Mx1ba9dMJCKiev5L","L5i77NKhNiIix0WluKmolBgBd5XflUxERI1ingtgAYkd+Pu4YAMAZWSw+H7DfqgW4/n7z\
3lW922VJz3YtI6jNXtLiYjc8eP8","771bL3OLmUGuiGSZiKgu80vvjpDl6vLTE2EBrs8Js315VZSD9ysGt94ZyhgAMPbPPIWZM3DrzKVuVALOTSGxR4YANsltupqR","BhGAnMV4selznT9eIRG4NKDpyshMuOxCWMwnW45BAnB1sXdWvlwTXkJERO70g7pARQxdECS\
kjtK5jUYiMiXMNAAsQNfv3/+1","BKDhibGWN0nAh41S/MBnTrwqCADqpzOeGklRXTclQ3IBuz43ha9jRVhGo3bw7tGrj1gARG+SJYAFyp9L+hngIJ9/WD03O1Jy","SnopxNr6eT7PA+Du/MNbbA/RlBIROerMuwXDYFoirkbGsnxTe/KvRPRbwAhPm/LI5kNERNRRn\
H9WseZ1ucnAgrdMSbfoPyMi","kzDCQ7Q+csjXAEmqUysXFrxVwDRXsFh25aNUfl48gGuJYd62YuyWUYBDuvYvNmSDOsteRcCGLcp0y4fXAIQ8ZvR2Rm63nshG","7gkdO0at0tZO4Hh2w4+/r7X0O0VEv6U/ZfC2Y2Yi+oEopxr1SrqUBDWYNTsft5S8SUSmrGTP2ex\
QA7gAl6lP+vfh+O9/GHCx","8ouiXZoJoH6sqtvdB5mgMJTVNGTS/IZQtUux3lzAu+oAKEoaPFpwAYBDgsOQ8MBVnXv7iVHg8/OVvL0lVgJqIq96x3QAcApg","Uw8OW48Wv1EXBfuOEwxvt1fnA0NaB97cy5JVRDecM02p9It6dAHGBRauS26IrUsl0m3q/BYVEdlDi\
Y5+24c1ymPiE0QJ7wpv","ppoiTTLRt8X9vJMkrY0MMSTblZlvai2j1c8wiI1+JjjVElenJdqW3YktVU9IJbclAslUb8n8jWGYOydvTG0IM+mJvtMM85gl","TCluAHKAIa0Suy0zFo2jzKtthwz2lDCdASZYJK9nqV0A2vPLQyRIJhN7kikLlX538UZzrogh1k1SZ/N\
sQioddk8oIzl5Fbt2","Js8+AAWZ/C2lREXZgaJnStAOE0Dt7pPfZsiFY5k1z91QxT6R2I5+djUwKM35oujdIpAQIyfXzSJalo+ADy5w3MMs2Sr9F5dq","3UWaYZ2jtRVADE0NILpx2c75RS4Oi7BHks2UYS8lqhj/ppcFrAGAc9skNDXBFZSYcr1l2YOwmH5yFUn4N\
XCNeNNCBDSWSHjh","pAWOgbgj0rIYvOBYY5dwb9UrhptgIsbOgCO54AQGxQvm6/8SAZOMKKDsmW/E7neUU7LwU75hscCPMozq7w/ICcioBPiTnKE7","2FOgSa6tgmnyMOkJYwQgNwzKHwTcqDxx25KfKafetQrpZyC+RkSnTNzX/0POjPd/lrphqwU+FYwuUh7/lc1\
6B7CcNYnSCXCP","6Kd2x2YjVxK9Xgew5yCuJTKeb1CO8ScaP35nd2w87JtQeI1T93lZWV8O6L5teKRuEDAm965b7+u/Flu5Ra4X75ODok/AXe6y","/CK2Ah/l/tqNqJbk81S0KILFzgQlVGS/8aUpPWYk2dZrpki3bKGdaok9GpCgjMwStr9Lja+WVPLJG4l0G093k\
1sDDO0XRx19","7EKoNcuaI8E/vwBRln4Smr56r9vZopBqmDFSPMmMnWC4V6GmHxtHWRqC5gHTfl9467dvlgx+Z9D7ilC9UAs1Ejg5YbSpj4SY","Ra+ju4U4N59Ou/DSiNXvMwzUznkuueEK2wL7t/vevcVCYOurdIhzy/P0z6ul9iOGNZaLd7ASX96yUequ02vh0/c\
U6pInlygz","efcrw64cN+32K9TSidVt3W5jgY53B+w+cCXrqf918rFlTZV3JBie45cBR89Udt/loLOBP85n0t2aROWOyRaFeewPlTpVZKp5","1ZD8m9g4YMeoGjH7uHtEYvDFGf5Bf6W7rr6sbhXVfeZIN8F44H69X+LedTVnzl6v7GDaDpfzMaPsGw3Yc2ZVd12t1\
Lojxw3t","11RQGL92CtHF0Ne3CSo2ldaycnfx/ifFnTZrcFTex4aFp0a5IC5DzGKoTHhtd7fdkBhnPl2dkRaR2rRZDGR/JdcD/QJdGYFr","9Mb0HOq2JKB4ARfCHpo4cb4Vd8zIbHA9fNrBBtlDFlf+cMzVjWh7M/rnvfP51qdmM+yOgo4iV5Afk8VfV5sqpG7XlDH\
N02RN","7sZEd8ZmbFqdai+sH6kgg8KwlRKo2+pSTKtePvlG/GvuOA0y+ftl1A/tRwbl2hjjNnJ2I9ooUMeAoXciQaPkgx6XGVNICxLk","WSnCLnDdwPrrZHZO+ewbRxyK0R3G5QGshYdd/qPSMA8t3bZTQiREjzsXo+izhR0wICa90pBAUPsPXCyYcE3q7jHnJeyeV\
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Vs={hermes:B0,cart:E0,chromBody:S0,chromWing:N0};function C0({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:i,readMetadata:s,selectedId:l}){let c=[j,"games",r,i],d=JSON.stringify(c),[u,p]=M(null);u&&e&&(u.scope!==d||u.id!==l)&&p(
null);let f=o(v=>({enabled:e&&v,refetchInterval:v?3e4:!1,refetchOnWindowFocus:v,staleTime:2e3,retry:!1}),"rules"),m=xe({...f(t),queryKey:[...c,"catalog"],queryFn:o(v=>s(v,S=>Br(S,{catalog:!0})),"query\
Fn")}),h=xe({...f(n&&!t),queryKey:c,queryFn:o(v=>s(v,Br),"queryFn"),placeholderData:o(()=>m.data,"placeholderData")}),b=!m.data&&h.data?{...m,data:h.data}:m,A=Array.isArray(h.data?.games)?h.data.games:
[],x=(h.data??m.data)?.demo,K={...ri,...x&&typeof x=="object"?x:{},id:lt},w=u?.scope===d&&u.id===l?m.data?.games.find(v=>v.id===l):null;return{games:h,demo:K,gameList:A,shelf:t?b:h,catalogPick:w,seedPlay:o(
v=>p({id:v,scope:d}),"seedPlay")}}o(C0,"useGamesShelf");var R0=o(e=>[Sr[1],Nr[1]].includes(e.queryKey[1]),"backendQuery");async function M0(e,t,n){if(!n())return;let r=Be(),i=Ju({rescan:!0}),s=o(()=>et()===i,"current");if(await e.invalidateQueries({queryKey:[
j],predicate:R0,refetchType:"none"}),!s())return;let l=await t.refetch?.();if(s()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=o(()=>s()&&tn(r,c.route,
d)&&xl(r,c),"routeCurrent");e.prefetchQuery(yl(l.data)),Bm(e,c,u)}e.invalidateQueries({queryKey:[j],predicate:o(c=>!R0(c)&&c.queryKey[1]!=="player","predicate")})}}o(M0,"refreshStudio");function P0(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let i=r.getContext("2d");i.imageSmoothingEnabled=!1,i.drawImage(
n,0,0,160,144);let s=i.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<s.length&&!l;c+=4)l=s[c]!==s[0]||s[c+1]!==s[1]||s[c+2]!==s[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(P0,"shrinkFrame");function T0({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:i,snap:s,canUseBackend:l}){let[c,d]=M(null),u=F(null),p=F(new Set),f=De();return ke(()=>{if(!r||!i||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let m=u.current,h=0,b,A=o(w=>w===h&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async w=>{
if(!A(w))return;let E=await s(),v=A(w)?await P0(E):"";if(A(w)){if(!v){m.attempts+=1,K();return}p.current.add(r);try{await yt(Lu,{id:r,png:v}),f.invalidateQueries({queryKey:[j,"games"]})}catch(S){console.
warn("[hermretro] title screen not saved:",le(S).message)}}},"capture"),K=o(()=>{let w=++h;b?.(),A(w)&&m.attempts<4&&!p.current.has(r)&&(b=e.setTimeout(()=>{x(w)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",K),K(),()=>{h+=1,b?.(),document.removeEventListener("visibilitychange",K)}},[e,t,n,r,c,i,f,s]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}o(
T0,"useTitleScreen");var mk=ge(null),nl="emulatorGame";function O0(e){try{let t=e.storage.get(nl,null);return typeof t=="string"&&t?t:null}catch{return null}}o(O0,"pickedGame");function I0({frameRef:e,target:t,profile:n,selection:r,
game:i,absent:s}){let l=F(null),c=l.current,d=c&&c.frame===e?.current&&c.target===t&&c.selection===r;return ke(()=>{let u=e?.current;u&&i&&i.id===r.id?l.current={frame:u,target:t,profile:n,selection:r,
game:i}:(!u||!d||s)&&(l.current=null)}),i??(d&&c.profile!==n&&!s?c.game:null)}o(I0,"useMountedGame");function Qs(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,i=n?t.profile:e.profile;return{
route:n,connection:r,key:JSON.stringify([r,i]),viaProfile:n?i:null}}o(Qs,"playerBackend");var tl=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function D0({backend:e,canOpenPlayer:t,
status:n,page:r,buildPlayer:i}){let s=De(),l=F(null),c=F(!1),d=F(null),u=Be(),p=et().selection,f=Qs(u,p),m=n.data?.routeRevision??0,h=e==="ok",b=h&&t()&&tn(u,f.route,m),A=h||e==="checking",x=l.current,
K=x&&tn(x.owner,x.route,x.revision),w=K&&x.key===f.key,E=w||K&&x.owner===u&&x.connection===f.connection&&!!x.route!=!!f.route,v=K&&(A&&x.owner===u||(p?.route?w:u.connectionId===x.owner.connectionId&&(x.
route||u.profile===x.owner.profile))),S=b?{...f,owner:u,revision:m,frameKey:E?x.frameKey:JSON.stringify([f.key,m]),token:w?x.token:{}}:(A||e==="failed")&&v?x:null,N=b;ke(()=>(l.current=S,c.current=N,()=>{
c.current=!1}),[S,N]);let R=oe(dn),C=R==="page",B=F(null),T=oe(i?.mountedGame??mk),O=!N&&!!(S&&C&&B.current),k=!N&&!!(S&&r==="build"&&i&&(T||d.current===i));ke(()=>{d.current=k?i:null},[k,i]);let y=o(
()=>!!(S&&u===Be()&&l.current?.token===S.token&&tn(S.owner,S.route,S.revision)),"stillCurrent"),I=o(()=>Qs(u,et().selection).key===S.key,"onServingBackend"),D=o(()=>c.current&&y()&&t()&&I(),"canUseBac\
kend"),W=o(()=>{if(!y()||!tl(S,l.current))return!1;let te=P.state.focusedSessionId.get()??null,H=s.getQueryData([...Sr,te,u.profile,u.connectionId]);return H?.routeVisit!==u.stamp||tl(S,Qs(u,H.doctorTarget))},
"metadataCurrent");return{liveOwner:R,pageLive:C,frameRef:B,buildFrame:T,retainingEmulator:O,retainingBuild:k,canUseBackend:D,actionsReady:N,canMovePlayer:o(()=>W()&&tl(S,Qs(u,et().selection)),"canMov\
ePlayer"),readMetadata:o((te,H)=>Al(te,W,()=>H((re,J)=>{let ie=Qs(u,et().selection),ce=tl(S,ie)?ie.route:S.route;return ce?P.requestProfile(ce,re,J):P.request(re,J)})),"readMetadata"),canHandoff:!!(S&&
f.key===S.key),playerTarget:S?.frameKey??"null",gamesProfile:S?.viaProfile??null,metadataScope:S?.key??null}}o(D0,"usePlayerContinuity");var U0={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function q0({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[i,s]=U0[n]??U0.idle;return a("span",{className:"cs-upd",children:g("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${s}`,className:`cs-chip cs-upd-chip ${i}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:s,type:"button",children:[n==="updating"?a(G,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:s})]})})}o(q0,"UpdateChip");function G0({pages:e,nav:t,onGo:n,onRefresh:r,viaProfile:i=null,update:s=null}){let l=t.page;return g("header",{className:"cs-top",children:[g("div",{className:"cs-top-start",children:[g("button",{"ar\
ia-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),i?a(st,{label:`Showing the "${i}" profile, where he\
rmretro is switched on.`,children:g("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(G,{name:"account",size:12}),i]})}):null]}),
a("nav",{"aria-label":"Studio pages",className:"cs-seg",children:e.map(({id:c,label:d,Badge:u})=>g("button",{"aria-current":l===c?"page":void 0,onClick:o(()=>n(c),"onClick"),type:"button",children:[d,
u?a(u,{nav:t}):null]},c))}),g("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:g("span",{children:[a(G,{name:"\
refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),s?a(q0,{update:s}):null]})]})}o(G0,"StudioNav");function W0({backend:e,status:t,gateway:n,onRefresh:r,refreshing:i}){let s=a("div",{className:"cs-actions",children:g(q,{disabled:i,onClick:r,size:"sm",variant:"default",children:[a(G,{name:"refresh",
size:14,spinning:i}),"Refresh"]})}),l="Checking hermretro…",c=a(ze,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(ze,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=g("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),s]});else if(e==="failed")l="Could not read hermretro's status",c=g("div",{className:"cs-content",children:[a($e,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:le(t.error).message||"Unknown error"}),s]});else if(e==="unavailable"){let{message:d,notLoaded:u}=le(t.error);l=
"hermretro is not switched on in any profile",c=g("div",{className:"cs-content",children:[a($e,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Capabilities → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:g(q,{onClick:o(()=>P.navigate(ro),"onClick"),
size:"sm",variant:"default",children:[a(G,{name:"extensions",size:14}),"Open Capabilities → Plugins"]})}),g("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(xm,{command:bu})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:g("div",{className:"cs-stage",style:{display:"contents"},children:[g("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(W0,"NotRunning");var Qd=new Map(Ha.map(e=>[e.id,e]));function hk(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(i=>n.requestAnimationFrame(i),"raf"),caf:o(i=>n.cancelAnimationFrame(i),"caf"),setTimer:o(
(i,s)=>n.setTimeout(i,s),"setTimer"),clearTimer:o(i=>n.clearTimeout(i),"clearTimer"),afterPaint:o(i=>{let s=null,l=new n.ResizeObserver(()=>{l.disconnect(),s=n.setTimeout(i,0)});return l.observe(r),()=>{
l.disconnect(),s!==null&&n.clearTimeout(s)}},"afterPaint"),getStyle:o(i=>n.getComputedStyle(i),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(i=>{let s=new n.MutationObserver(i);return s.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",i),()=>{s.disconnect(),t.removeEventListener(
"visibilitychange",i)}},"onVisibilityChange"),onThemeChange:o(i=>{let s=new n.MutationObserver(i),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&i()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];s.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)s.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",i),()=>{s.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",i)}},"onThemeChange"),observeLayout:o((i,s)=>{let l=`[${i}]`,c=n.ResizeObserver&&new n.ResizeObserver(s),d=new Set,u=o(()=>{let m=new Set(r.querySelectorAll(l));for(let h of d)m.has(h)||(c?.unobserve(
h),d.delete(h));for(let h of m)d.has(h)||(c?.observe(h),d.add(h))},"collect"),p=o(m=>m.matches?.(l)||m.querySelector?.(l),"hasMarker"),f=new n.MutationObserver(m=>{m.some(h=>h.type==="attributes"||[...h.
addedNodes,...h.removedNodes].some(p))&&(u(),s())});return c?.observe(r),u(),f.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[i]}),()=>{f.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(hk,"browserEnv");function gk({background:e,shown:t}){let n=F(null);return ke(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:hk(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(gk,"BackgroundSlot");function z0(){let[e,t]=M(Xc),[n,r]=M([]);ke(()=>{let s=o(()=>t(Xc()),"update");return s(),tg(s)},[]),e&&!Qd.has(e)&&console.warn(`[hermre\
tro] no background "${e}" (page/backgrounds/index.js lists them)`);let i=e&&Qd.has(e)&&!n.includes(e)?[...n,e]:n;return ke(()=>{i!==n&&r(i)}),i.map(s=>a(gk,{background:Qd.get(s),shown:s===e},s))}o(z0,
"BackgroundLayer");function bk(e,t){try{let n=e?.storage?.get?.(`tab:${t.id}`,null);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}catch{return t.tabs[0]?.id??null}}o(bk,"storedTab");function xk({page:e,shell:t}){let[
n,r]=M(()=>bk(t.ctx,e)),i=e.tabs.find(l=>l.id===n)??e.tabs[0],s=o(l=>{r(l);try{t.ctx?.storage?.set?.(`tab:${e.id}`,l)}catch{}},"pick");return[i?a("div",{"aria-label":`${e.label} tabs`,className:"cs-ta\
bs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===i.id,className:l.id===i.id?"on":"",onClick:o(()=>s(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tab\
s"):null,e.Page?a(e.Page,{shell:t,tab:i?.id??null},"page"):null,i?g("div",{className:"cs-tab-body",role:"tabpanel",children:[a(i.Page,{shell:t},i.id)]},"tab"):null]}o(xk,"TabbedPage");function F0({page:e,
shell:t}){return Array.isArray(e.tabs)?a(xk,{page:e,shell:t}):a(e.Page,{shell:t})}o(F0,"PageView");function j0({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:i}){let s=De();U(()=>{let l=o(async()=>{let c=await n?.(),d=c?.data;(Ps(c?.error)||d?.code==="NO_GAME"&&!d.summary)&&i()&&
r?.()},"refetchEmulator");return io("games.removed",c=>{let d={queryKey:[j,"games"]},u=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===void 0,"firstCatalog");s.cancelQueries({...d,predicate:u}),s.invalidateQueries(
d),s.invalidateQueries({queryKey:[j,"gameBuildStatus"]}),!(!c?.id||!i())&&(c.id===t?r?.():c.id===e&&l())})},[s,e,t,n,r,i])}o(j0,"useRemovedGames");var Ak=[["new","New"],["fixed","Fixed"]];function yk({release:e,dated:t}){let n=Ak.map(([i,s])=>[i,s,e.notes.filter(l=>l.kind===i)]).filter(([,,i])=>i.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return g("section",{className:"cs-upd-rel",children:[t?g("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([i,s,l])=>g("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":i,children:s}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},i))]})}o(yk,
"Release");function Xs({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(yk,{dated:t.length>1,release:n},n.version))}):null}o(
Xs,"ReleaseNotes");function fn({title:e,accent:t=null,from:n=null,to:r=null,onClose:i=null}){return g("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),g("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?g("div",{className:"cs-upd-ver",children:[n,a(G,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,i?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:i,type:"button",children:a(G,{name:"close",size:16})}):null]})}o(fn,"UpdateHead");var mn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),Fn=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Zs({text:e}){return e?g("p",{className:"cs-upd-wait",role:"status",children:[a(G,{name:"clock",size:13}),e]}):null}o(Zs,"WaitLine");function rl({
update:e}){return e.queued?a(q,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(q,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(rl,"UpdateButton");function L0({update:e}){let t=F(null),{card:n,later:r}=e,i=F(r);return i.current=r,U(()=>{if(!n)return;let s=o(c=>{t.current?.contains(c.target)||i.current()},"away"),l=o(c=>{c.key==="Escape"&&i.current()},
"escape");return window.addEventListener("pointerdown",s,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",s,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(fn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Xs,{releases:e.notes},"n"),a(Zs,{text:e.blocked},"w"),a(mn,{children:[a(q,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(Fn,{},"fill"),a(rl,{update:e},"go")]},"f")]})}):
null}o(L0,"UpdateCard");function wk({step:e,waiting:t}){let n=t?.length?Ka.map((r,i)=>i===1?`Waiting for "${t[0]}" to finish building`:r):Ka;return a("ol",{className:"cs-upd-steps",children:n.map((r,i)=>g("li",{"data-state":i<
e?"done":i===e?"now":"todo",children:[i<e?a(G,{name:"check",size:13}):i===e?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(wk,"Steps");function vk({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(vk,"Findings");var ol=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function kk(e,t){let n={from:e.version,to:e.latest},r=a(q,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Capabilities → Plugins"},"plugins");switch(e.phase){case"updating":return[a(fn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Ka.length*100}%`}})},"bar"),a(wk,{step:e.step,waiting:e.waiting},"s"),a(mn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(fn,{title:"\
Review the new version",onClose:t,...n},"h"),g("div",{className:"cs-upd-body",children:[ol(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(vk,{review:e.review},"f"):null]},"b"),a(mn,{children:[a(q,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(Fn,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(fn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ol(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
mn,{children:[r,a(Fn,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(fn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:ol(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Zs,{text:e.blocked},"w"),a(mn,{children:[r,a(Fn,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(fn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ol(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(mn,{children:[a(Fn,{},"fill"),a(q,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(fn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Xs,{releases:e.
installedNotes},"n"),a(mn,{children:[g("span",{className:"cs-upd-ok",children:[a(G,{name:"check",size:13}),"Ready to use"]},"ok"),a(Fn,{},"fill"),a(q,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(fn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Xs,{releases:e.notes},"n"),e.notes.length?null:g(q,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(G,{name:"link-external",size:12})]},"new"),a(Zs,{text:e.blocked},"w"),a(mn,{children:[a(q,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(Fn,{},"fill"),a(rl,{update:e},"go")]},"f")]}}o(kk,"content");var Kk='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Y0({
update:e}){let{open:t,phase:n,setOpen:r}=e,i=n!=="updating",s=o(()=>r(!1),"close"),l=F(null),c=t&&!(n==="idle"&&!e.ready);return U(()=>{if(!c)return;let d=document.activeElement,u=o(()=>[...l.current?.
querySelectorAll(Kk)??[]],"inside");(u()[0]??l.current)?.focus();let p=o(f=>{if(f.key!=="Tab")return;let m=u();if(!m.length){f.preventDefault();return}let h=m.indexOf(document.activeElement),b=f.shiftKey?
h<=0?m.length-1:h-1:h===-1||h===m.length-1?0:h+1;f.preventDefault(),m[b].focus()},"tab");return window.addEventListener("keydown",p,!0),()=>{window.removeEventListener("keydown",p,!0),d?.focus?.()}},[
c]),U(()=>{if(!c||!i)return;let d=o(u=>{u.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,i]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{i&&d.target===d.currentTarget&&s()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:kk(e,i?s:null)})}):null}o(Y0,"UpdateDialog");function H0({maintain:e,running:t,ready:n,revision:r,enabled:i,blocked:s,busy:l,phase:c,sampledAt:d,confirmInstallIdle:u,queryClient:p}){let f=F(null),[m,h]=M(0);return U(()=>{!e||!t||!n||!r||!i||s||l.
current||c!=="idle"||f.current===r||(f.current=r,l.current=!0,jt(!0),(async()=>{let b=null;try{if(await u()){f.current=null;return}b=[j,"status"];let A=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(A.result)?[j]:null}catch{f.current=null}finally{l.current=!1,jt(!1),h(A=>A+1),b&&p.invalidateQueries({queryKey:b})}})())},[t,n,r,d,s,c,e,i]),m}o(H0,"useMaintenance");function V0(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(V0,"parts");function Q0(e,t){let[n,r]=[V0(e),V0(t)];if(!n||!r)return!1;let i=n.findIndex(
(s,l)=>s!==r[l]);return i!==-1&&n[i]>r[i]}o(Q0,"isNewer");function Xd(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Q0(r.version,t)&&(!n||!Q0(r.version,n)))}o(Xd,"releasesBetween");var sl=30*6e4,Ek=15*6e4,Sk=5e3,Nk=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),X0="updateLater";function _d(e,t){try{return e.storage.get(t,null)}catch{
return null}}o(_d,"stored");function Zd(e){let t=_d(e,Xt);return t&&typeof t=="object"?t:null}o(Zd,"pendingUpdate");function Bk(e){let t=_d(e,br);return t&&jn(e,br,null),t&&Date.now()-Number(t.at??0)<
Ek?t:null}o(Bk,"takeMarker");function jn(e,t,n){try{e.storage.set(t,n)}catch{}}o(jn,"remember");function Ck(e,t){return t?"The game tools are being installed. The update starts as soon as that finishe\
s.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}o(Ck,"queuedSentence");var Jd={
hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Z0({ctx:e,status:t,running:n,installing:r=!1,installError:i=null,confirmInstallIdle:s,maintain:l}){let c=De(),d=t.data?.plugin?.installed_in??
null,u=d&&!d.linked?d.profile??null:null,p=t.data?.plugin?.version??null,f=xe({queryKey:[j,"plugin-update",u],queryFn:o(async()=>{let z=await xd(d);return z?{target:z,row:eb(await Gt(z,"plugins.manage",
{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!u,refetchInterval:sl,staleTime:sl/2,refetchOnWindowFocus:!1,retry:!1}),m=xe({queryKey:[j,"releases"],queryFn:o(async()=>(await At(
Vu,{},3e4)).data,"queryFn"),enabled:n&&!!u,refetchInterval:sl,staleTime:sl/2,refetchOnWindowFocus:!1,retry:!1}),[h,b]=M(()=>{let z=Bk(e);if(z)return{phase:z.restart?"restart":"done",step:0,announce:!!z.
restart,restartFor:"hermes",from:z.from??null};let ne=Zd(e);return ne?{phase:"partial",step:0,error:ne.error??null}:{phase:"idle",step:0}}),[A,x]=M(()=>h.phase==="done"),[K,w]=M(()=>_d(e,X0)),E=!!t.data?.
restart_needed,v=F(!1),S=F({tried:!1,after:-1}),N=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);U(()=>{h.announce&&P.notify({kind:"warning",message:`hermretro was updated. ${Jd.hermes}\
 to finish loading it.`})},[]);let R=f.data?.row??null,C=f.data?.target??null,B=m.data?.ok?m.data.releases:[],T=Xd(B,p),O=T[0]?.version??null,k=!!C&&(R?.update_available===!0||T.length>0&&!!R&&!R.pinned_sha),
y=R?.update_target??null,I=!!(K&&(O&&K.version===O||y&&K.target===y||!O&&!y&&K.version===null)),D=n&&E&&!!d&&!d.linked,W=xe({queryKey:[j,"update-busy"],queryFn:o(async()=>Zt(await Ea(N)),"queryFn"),enabled:n&&
(k&&h.phase==="idle"||h.phase==="partial"||D),refetchInterval:Sk,retry:!1}),L=h.raced&&(W.dataUpdatedAt??0)>h.racedAt,Q=!L&&h.raced||(Array.isArray(W.data)?W.data:[]);U(()=>{L&&b(z=>({...z,raced:void 0,
racedAt:void 0}))},[L]);let te=o(z=>r?Nk(z):i||(Q.length?zo(Q,z):null),"blockedFor"),H=te("update"),re=H0({maintain:l,running:n,ready:k,revision:y??O,blocked:H,busy:v,phase:h.phase,enabled:!E&&t.data?.
auto_update&&!d?.linked&&!R?.pinned_sha&&Array.isArray(W.data),sampledAt:W.dataUpdatedAt,confirmInstallIdle:s,queryClient:c}),J=o(()=>{let z={version:O,target:y};w(z),jn(e,X0,z)},"later"),ie=o(async(z={})=>{
if(v.current||!C)return;if(x(!0),H){i||b(de=>({...de,queued:z}));return}v.current=!0,jt(!0),b({phase:"updating",step:0});let ne=!!Zd(e),$;try{let de=null;try{de=await Ea(N)}catch(Te){$={kind:"failed",
error:`Could not reach the hermretro profile (${String(Te?.message??Te)})`}}$??=await Na({install:C,studio:de,options:z,resume:ne,busy:o(()=>Zt(de),"busy"),confirmInstallIdle:s,onStep:o(Te=>b(Me=>({...Me,
step:Te})),"onStep"),onWaiting:o(Te=>b(Me=>({...Me,waiting:Te})),"onWaiting"),installed:o(()=>jn(e,Xt,{at:Date.now(),error:null}),"installed"),refused:o(()=>jn(e,Xt,null),"refused"),remember:o(Te=>{jn(
e,Xt,null),jn(e,br,{...Te,from:p})},"remember")})}finally{v.current=!1,jt(!1)}c.invalidateQueries({queryKey:[j]}),$.kind==="partial"||Zd(e)&&["failed","blocked"].includes($.kind)?(jn(e,Xt,{at:Date.now(),
error:$.error??null}),b({phase:"partial",step:0,error:$.error??null})):$.kind==="updated"?b({phase:$.restart||!$.pageRefreshed?"restart":"done",step:2,restartFor:$.restart?"hermes":"app",from:p}):$.kind===
"current"?(b({phase:"idle",step:0}),x(!1),J(),P.notify({kind:"success",message:"hermretro is already up to date."})):$.kind==="busy"?b(de=>({phase:ne?"partial":"idle",step:0,error:ne?de.error??null:null,
queued:ne?!1:z,raced:$.chats,racedAt:W.dataUpdatedAt??0})):$.kind==="review"?b({phase:"review",step:0,review:$}):b({phase:"failed",step:0,error:$.error})},"start"),ce=o(async()=>{if(v.current)return;v.
current=!0,jt(!0),b({phase:"updating",step:1});let z;try{let ne=null;try{let V=Be();ne=await Ea(N)??{...V.discovery.selection,owner:V}}catch(V){z={kind:"failed",error:`Could not reach the hermretro pr\
ofile (${String(V?.message??V)})`}}let $=await xd(d);!z&&!$&&u&&u!==ve&&(z={kind:"failed",error:`Could not reach the ${u} profile, where hermretro is installed`}),z??=await Ba({install:$,studio:ne,busy:o(
()=>Zt(ne),"busy"),confirmInstallIdle:s,loadedNow:o(()=>jn(e,br,{result:"updated",restart:!1,at:Date.now(),from:p}),"loadedNow")})}finally{v.current=!1,jt(!1)}(z.kind!=="reloaded"||!z.pageRefreshed)&&
jn(e,br,null),z.kind==="busy"?(S.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):z.kind==="failed"?b({phase:"partial",step:0,error:z.error,reloadOnly:!0}):b({phase:z.kind==="reloaded"&&z.
pageRefreshed?"done":"restart",step:2,restartFor:z.kind==="restart"?"hermes":"app",from:p}),c.invalidateQueries({queryKey:[j]})},"reload"),ye=D&&["idle","failed"].includes(h.phase)&&Array.isArray(W.data)&&
(W.dataUpdatedAt??0)>S.current.after&&!te("reload");U(()=>{E||(S.current={tried:!1,after:-1})},[E]),U(()=>{ye&&!S.current.tried&&!v.current&&(S.current={...S.current,tried:!0},ce())},[ye,re]),U(()=>{h.
queued&&h.phase==="idle"&&!H&&!v.current&&ie(h.queued)},[h.queued,h.phase,H]);let ee=h.phase,Pe=o(()=>b(z=>z.phase==="done"?{phase:"idle",step:0}:z),"finished");return{visible:ee!=="idle"||k,ready:k,card:k&&
ee==="idle"&&!h.queued&&!A&&!I,checked:!!R,linked:!!d?.linked,phase:ee,step:h.step,blocked:h.queued&&H&&!i?Ck(Q,r):H,queued:!!h.queued,queueable:!i,waiting:h.waiting??null,error:h.error??null,review:h.
review??null,version:p,latest:O,notes:T,installedNotes:h.from?Xd(B,h.from,p):B.filter(z=>z.version===p),restartAdvice:Jd[h.restartFor]??Jd.hermes,open:A,setOpen:o(z=>{x(z),z||Pe()},"setOpen"),start:o(
()=>{ie()},"start"),finish:o(()=>{h.reloadOnly?ce():ie()},"finish"),agree:o(()=>{ie(h.review?.retry??{})},"agree"),cancel:o(()=>{b({phase:"idle",step:0}),x(!1)},"cancel"),later:J,whatsNew:o(()=>{e.os?.
openExternal?.(ko.releases)},"whatsNew"),openPlugins:o(()=>P.navigate(ro),"openPlugins")}}o(Z0,"usePluginUpdate");function $d(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?aa():null}}o($d,"pageVisit");function J0({ctx:e}){let[t,n]=M({fast:!0,pollDoctor:!1}),
r=yd(),i=lp({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(vs.Provider,{value:i.backend==="ok",children:a(mi.Provider,{value:i.canOpenPlayer,children:a(Rk,{ctx:e,backendState:i,setPolling:n,
flow:r})})})}o(J0,"StudioPage");function Rk({ctx:e,backendState:t,setPolling:n,flow:r}){let i=De(),[s,l]=Is(e),[{page:c,buildSelection:d,buildPending:u,buildPlayer:p,visit:f},m]=M(()=>{let ae="build";
try{ae=e.storage.get("page","build")}catch{}return $d(d0(ae)?ae:"build",0)}),h=be(ae=>{m(qe=>qe.page==="build"&&qe.visit===f?ae(qe):qe)},[f]),b=be(ae=>{h(qe=>qe.buildSelection===ae?qe:{...qe,buildSelection:ae})},
[h]),A=o(ae=>{h(qe=>({...qe,buildPending:ae(qe.buildPending)}))},"changeBuildPending"),{backend:x,canOpenPlayer:K,doctor:w,gateway:E,isCurrentGateway:v,status:S}=t,N=S.isFetching||w.isFetching,R=x==="\
ok",C=Ds({backend:x,doctor:w,memory:s,status:S}),B=R?S.data.via_profile??null:null;R&&(et().ambientStudio=!B&&!!S.data.profile?.is_studio);let T=F(null);(T.current===null||S.data&&!S.isFetching)&&(T.current=
i0(S.data));let O=u0(T.current),k=O.find(ae=>ae.id===c)??O[0],y=k.id;R&&y!==c&&m(ae=>ae.page===c?$d(y,ae.visit+1):ae);let I=!!S.data?.hardware_enabled,D=R&&(!!w.data||w.isError),W=r.state!=="ready"&&!r.
reconciling,L=C.find(ae=>ae.id==="toolchain"),Q=R&&L?.state==="todo",te=r.state==="ready"&&R,H=gd({ctx:e,enabled:te,polling:te&&Q}),re=H.data?.install?.state??null,J=!!H.data?.install?.elsewhere,ie=Z0(
{ctx:e,installing:H.starting||H.busy,installError:H.updateBlock,confirmInstallIdle:H.confirmIdle,maintain:r.request,running:te,status:S}),ce=F(J),ye=H.data?.install?.finished_at??null,ee=te&&re==="don\
e"?`${H.data?.install?.run_id??""}@${ye??""}`:null,Pe=F(null),z=F({fetching:!1,at:0,answerAt:0});U(()=>{let ae=z.current;w.isFetching&&!ae.fetching?ae.at=Date.now():!w.isFetching&&ae.fetching&&(ae.answerAt=
ae.at),ae.fetching=!!w.isFetching},[w.isFetching]),U(()=>{let ae=ce.current;ce.current=J,te&&ae&&!J&&w.refetch?.()},[J,te]),U(()=>{if(!ee||Pe.current===ee)return;let ae=Number(ye)*1e3||0,qe=z.current,
Ft=qe.answerAt||Math.max(w.dataUpdatedAt??0,w.errorUpdatedAt??0),iA=w.isFetching?qe.at>=ae:!!(w.data||w.isError)&&Ft>=ae;Pe.current=ee,(!ae||!iA)&&w.refetch?.()},[ee,w.isFetching]),U(()=>{let ae=L&&L.
state!=="done"&&L.state!=="checking",qe={fast:!!ae,pollDoctor:!!ae&&J};n(Ft=>Ft.fast===qe.fast&&Ft.pollDoctor===qe.pollDoctor?Ft:qe)},[L?.state,J]);let ne=o((ae,qe=null)=>{if(O.some(Ft=>Ft.id===ae)){m(
Ft=>ae===Ft.page&&qe===null?Ft:$d(ae,Ft.visit+1,qe));try{e.storage.set("page",ae)}catch{}}},"go"),$=F(ne);$.current=ne,U(()=>dp((ae,qe)=>$.current(ae,qe)),[]),U(()=>{r.state==="arrival"&&$.current("bu\
ild","new")},[r.state]);let V=o(()=>M0(i,S,v),"refresh"),de=o(()=>{l({hardwareSkipped:!1,hardwareWanted:!0}),P.navigate(_o)},"setUpDevice"),{liveOwner:Te,pageLive:Me,frameRef:Ce,buildFrame:we,playerTarget:St,
gamesProfile:Re,metadataScope:Ve,readMetadata:Nt,retainingEmulator:Jt,retainingBuild:wr,actionsReady:Wt,canUseBackend:Bt,canHandoff:hn,canMovePlayer:Qe}=D0({backend:x,canOpenPlayer:K,status:S,page:y,buildPlayer:p}),
ot=y==="emulator",[je,Ct]=M(()=>({id:O0(e),reload:0})),[Rt,vr]=M(!1),[Ln,zt]=M(null),[Yn,Hn]=M(!1),Vn=!!(je.id&&je.id!==lt),gt=Wt&&Vn,Le=xe({queryKey:[j,"gameBuildStatus",Re,je.id,Ve],queryFn:o(ae=>Nt(
ae,qe=>Ts(qe,je.id)),"queryFn"),enabled:gt,refetchInterval:gt&&ot&&Me?5e3:!1,refetchOnWindowFocus:ot&&Me,retry:!1}),vt=Le.data?.game,Mt=!!(vt&&"imageVersion"in vt),gn=Ps(Le.error),bn=vt&&!Mt||Le.data?.
code==="NO_GAME"&&!Le.data.summary,X=y==="games"||y==="build"||ot&&(gn||bn),{games:ue,shelf:Ne,demo:Se,gameList:Z,catalogPick:fe,seedPlay:bt}=C0({enabled:Wt,showingGames:y==="games",usingShelf:!!X,gamesProfile:Re,
metadataScope:Ve,readMetadata:Nt,selectedId:je.id});j0({emulator:Jt?je.id:null,inline:wr?we:null,refetchBuild:Le.refetch,refetchShelf:ue.refetch,isCurrentGateway:v});let Ze=Ne.isError?Je(Ne.error,"lis\
t your games"):null,We=Z.find(ae=>ae.id===je.id),xn=Array.isArray(ue.data?.unavailable)&&ue.data.unavailable.includes(je.id),eo=ue.data?.ok===!0&&!ue.isFetching&&!ue.isError,_0=Le.data?.code==="NO_GAM\
E"&&!Le.isFetching&&!Le.isError,il=Vn&&(R||Jt)&&_0&&(Le.data.summary===!0||eo&&!We&&!xn),Js=il||je.id===lt||!je.id?Se:vt?{...fe??We,...vt}:fe??We??null,at=I0({frameRef:Me?Ce:null,target:St,profile:Re,
selection:je,game:Js,absent:gn&&eo&&!We&&!xn}),eu=at?null:Le.isError?Je(Le.error,"read the game build"):Ze;U(()=>{if(il){Ct(ae=>({id:null,reload:ae.reload}));try{e.storage.set(nl,null)}catch{}}},[il,je.
id]),U(()=>{ot&&at&&vr(!0)},[ot,at?.id]),U(()=>{ot&&R&&Te===null&&un("page")},[ot,R,Te]),U(()=>()=>lr("page"),[]);let Qn=Mo({id:at?.id??null,reload:je.reload,game:vt,queryFn:hi(at?.id,()=>!!Js&&K()),enabled:(R||
Jt)&&Rt&&!!at&&Me,canRequest:Wt&&!!Js,target:St}),tu=F(null),$0=gn&&!ue.isError&&ue.data?.ok===!0?We:null,al=So(Le.isError?$0:vt,Qn.data),eA=!!(Me&&al&&Ln!==al),ll=R&&!W&&(Rt||ot),Xo=(ll||Jt)&&Me&&at&&
Qn.data?.url&&!Qn.isError&&!Qn.data.error?`${St}:${at.id}:${je.reload}:${Qn.data.url}`:null,_s=!!(ll||Xo)&&Me&&ot,nu=wr||!R&&_s,Zo=ao({ctx:e,frameKey:Xo,frameRef:Ce,onAnnotate:o(ae=>ra(e,at,ae,Bt),"on\
Annotate"),visible:_s}),tA=o(()=>oa(e,at,Zo.snap,Bt),"ask"),cl=Mt&&!gn?Le.isError?null:vt:(gn||bn)&&eo&&!xn?We:null,ru=zc(cl,Wt&&ot&&Me),nA=Wt&&ot&&Me&&cl?.id===at?.id&&ru&&!ru.thumb?cl?.id:null,rA=_s&&
Zo.frame.ready&&!Zo.frame.paused,oA=T0({ctx:e,frameKey:Xo,frameRef:Ce,gameId:nA,playing:rA,snap:Zo.snap,canUseBackend:Bt}),ou={ctx:e,page:y,go:ne,refresh:V,refreshing:N,backend:x,doctor:w,gateway:E,status:S,
viaProfile:B,install:H,pluginUpdate:ie,hardwareOn:I,setUpDevice:de,buildSelection:d,buildPending:u,buildPlayer:p,retainingBuild:wr,changeBuildPending:A,selectBuild:b,games:Ne,gameList:Z,libraryError:Ze,
gamesChanged:o(()=>{i.invalidateQueries({queryKey:[j,"games"]})},"gamesChanged"),play:o(ae=>{bt(ae),Ct(qe=>({id:ae,reload:qe.reload+1}));try{e.storage.set(nl,ae)}catch{}ne("emulator")},"play"),player:{
game:at,gameError:eu,query:Qn,focused:Zo.focused,rebuilt:eA,capturesOpen:Yn,ask:tA,fullScreen:o(()=>{tu.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>zt(al),"later"),reload:o(
()=>Ct(ae=>({id:at.id,reload:ae.reload+1})),"reload"),refresh:o(()=>{V(),Ct(ae=>({id:ae.id,reload:ae.reload+1}))},"refresh"),toggleCaptures:o(()=>Hn(ae=>!ae),"toggleCaptures")}},su=!W&&(R||nu),iu=R?null:
a(W0,{backend:x,gateway:E,onRefresh:V,refreshing:N,status:S},"off"),sA=su?a(Ro.Provider,{value:{key:St,actionsReady:Wt,canUseBackend:Bt},children:a(F0,{page:k,shell:ou},y)},"page"):W?a(Ad,{flow:r},"fi\
rst-run"):iu,$s=W?"cs-fr-pad":su?k.pad??null:null,dl=R&&D&&!W?C.find(ae=>!ae.hardware&&!ae.complete):null,au=ll||Xo?Me?a(Bo,{ctx:e,frameKey:Xo,frameRef:Ce,game:at,gameError:eu,onLoad:oA,player:Qn,stageRef:tu,
visible:_s},"player"):ot?a(Co,{onBring:o(()=>un("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(pu,{className:"h-full",style:{height:"100%"},children:g("div",{className:"\
cs-page","data-page":y,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${Vs.hermes}")`,"--cs-cart":`url("${Vs.
cart}")`,"--cs-fly-body":`url("${Vs.chromBody}")`,"--cs-fly-wing":`url("${Vs.chromWing}")`},children:[a(Va,{},"style"),!W&&a(L0,{update:ie},"update-card"),!W&&a(Y0,{update:ie},"update-dialog"),W?null:
a(G0,{nav:{page:y,playing:!!(au&&at&&Qn.data?.url)},onGo:ne,onRefresh:V,pages:O,update:ie,viaProfile:B},"nav"),g("div",{className:$s?`cs-pad ${$s}`:"cs-pad",children:[a(z0,{},"background"),dl?g("div",
{className:"cs-repair",role:"status",children:[a(G,{name:"warning",size:14}),a("span",{children:`${bd[dl.id]} needs attention: ${dl.title.toLowerCase()} again to keep building games.`}),a(q,{onClick:o(
()=>P.navigate(_o),"onClick"),size:"sm",variant:"outline",children:"Repair"})]},"repair"):null,sA,W?null:au,!W&&$s&&hn&&Js&&k.BelowPlayer?a(k.BelowPlayer,{shell:ou,canMovePlayer:Qe},"side"):null,!W&&nu?
iu:null,$s?null:a(ym,{ctx:e},"foot")]},"pad")]})})}o(Rk,"StudioContents");var jj={id:j,name:"hermretro",register(e){ap(e),p0(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(K0,{ctx:e}),"render")}),e.registerMany([{id:"page",area:du,data:{
path:no},render:o(()=>a(J0,{ctx:e}),"render")},{id:"nav",area:mu,order:60,data:{codicon:"game",label:"HermRetro",path:no}},{id:"open",area:cu,data:{id:`${j}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>P.navigate(no),"run")}}])}};export{jj as default};
