/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 d47c5ae610af4de322972bbe4347d7e41fa524cc5ed60daa8d4313f14492676b
 * body: sha256 3d113f0ea4b1f3f3a47671c1b844dedf645f2f24447788dfaff7124ea002b716
 */
var d1=Object.defineProperty;var o=(e,t)=>d1(e,"name",{value:t,configurable:!0});import{atom as fe,Button as L,Codicon as j,CopyButton as ea,Dialog as Tt,DialogContent as Pt,DialogFooter as _t,DialogHeader as bt,DialogTitle as xt,host as I,Input as ta,ListRow as Lu,MessageTextContent as js,
PALETTE_AREA as ju,randomUuid as Zr,ROUTES_AREA as zu,SandboxedFrame as Uu,ScrollArea as $u,SegmentedControl as Wu,SIDEBAR_NAV_AREA as qu,Tip as yt,useQuery as be,useQueryClient as _e,useTheme as Hu,useValue as Z}from"@hermes/plugin-sdk";
import{createContext as qt,memo as xr,useCallback as ge,useContext as ze,useEffect as D,useId as _o,useLayoutEffect as he,useMemo as ce,useRef as G,useState as R,useSyncExternalStore as Yu}from"react";
import{jsx as a,jsxs as f}from"react/jsx-runtime";var U="hermretro",Io="/hermretro",vt="demo",na={id:vt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ee="hermretro",Qu=`hermes plugins enable ${U}`,Do=`/settings?tab=plugins&agent=${U}&profi\
le=${Ee}`,ra="/settings?tab=providers",Oo=`/capabilities?tab=plugins&plugin=${U}`,re="HermRetro";var pe=Object.freeze({asset:`plugin.${U}.asset`,asset_info:`plugin.${U}.asset_info`,asset_restore:`plugin.${U}.asset_restore`,assets:`plugin.${U}.assets`,benchmark:`plugin.${U}.benchmark`,benchmark_batch_delete:`\
plugin.${U}.benchmark_batch_delete`,benchmark_compare:`plugin.${U}.benchmark_compare`,benchmark_cover:`plugin.${U}.benchmark_cover`,benchmark_export:`plugin.${U}.benchmark_export`,benchmark_keep:`plug\
in.${U}.benchmark_keep`,benchmark_lineup_delete:`plugin.${U}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${U}.benchmark_lineup_save`,benchmark_play:`plugin.${U}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${U}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${U}.benchmark_prompt_save`,benchmark_rate:`plugin.${U}.benchmark_rate`,benchmark_run:`plugin.${U}.benchmark_run`,benchmark_run_start:`\
plugin.${U}.benchmark_run_start`,benchmark_run_stop:`plugin.${U}.benchmark_run_stop`,benchmark_runs:`plugin.${U}.benchmark_runs`,benchmark_setup_save:`plugin.${U}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${U}.benchmark_timeline`,benchmark_transcript:`plugin.${U}.benchmark_transcript`,build:`plugin.${U}.build`,build_restore:`plugin.${U}.build_restore`,builds:`plugin.${U}.builds`,capture_image:`p\
lugin.${U}.capture_image`,captures:`plugin.${U}.captures`,device_install:`plugin.${U}.device_install`,doctor:`plugin.${U}.doctor`,first_run:`plugin.${U}.first_run`,game_build_status:`plugin.${U}.game_\
build_status`,game_delete:`plugin.${U}.game_delete`,game_go_back:`plugin.${U}.game_go_back`,game_image:`plugin.${U}.game_image`,game_inspect:`plugin.${U}.game_inspect`,game_install:`plugin.${U}.game_i\
nstall`,game_jobs:`plugin.${U}.game_jobs`,game_thumb:`plugin.${U}.game_thumb`,game_update:`plugin.${U}.game_update`,game_updates:`plugin.${U}.game_updates`,games:`plugin.${U}.games`,install:`plugin.${U}\
.install`,page_art:`plugin.${U}.page_art`,player:`plugin.${U}.player`,plugin_setting:`plugin.${U}.plugin_setting`,presentations:`plugin.${U}.presentations`,releases:`plugin.${U}.releases`,remove_tools:`\
plugin.${U}.remove_tools`,reset:`plugin.${U}.reset`,reset_plan:`plugin.${U}.reset_plan`,skins_folder:`plugin.${U}.skins_folder`,status:`plugin.${U}.status`,studio_claude_sign_in:`plugin.${U}.studio_cl\
aude_sign_in`,studio_profile:`plugin.${U}.studio_profile`}),Vu=pe.asset,Ju=pe.asset_info,oa=pe.asset_restore,Xu=pe.assets,Zu=pe.benchmark,em=pe.benchmark_batch_delete,tm=pe.benchmark_compare,nm=pe.benchmark_cover,
rm=pe.benchmark_export,om=pe.benchmark_keep,sm=pe.benchmark_lineup_delete,im=pe.benchmark_lineup_save,am=pe.benchmark_play,lm=pe.benchmark_prompt_delete,cm=pe.benchmark_prompt_save,dm=pe.benchmark_rate,
pm=pe.benchmark_run,sa=pe.benchmark_run_start,um=pe.benchmark_run_stop,mm=pe.benchmark_runs,fm=pe.benchmark_setup_save,hm=pe.benchmark_timeline,Yc=pe.benchmark_transcript,gm=pe.build,bm=pe.build_restore,
xm=pe.builds,ym=pe.capture_image,wm=pe.captures,vm=pe.device_install,zs=pe.doctor,$n=pe.first_run,Am=pe.game_build_status,Us=pe.game_delete,km=pe.game_go_back,Em=pe.game_image,Sm=pe.game_inspect,Km=pe.
game_install,Nm=pe.game_jobs,Cm=pe.game_thumb,Qc=pe.game_update,Bm=pe.game_updates,Rm=pe.games,Wn=pe.install,Mm=pe.page_art,qn=pe.player,Tm=pe.plugin_setting,ia=pe.presentations,Pm=pe.releases,$s=pe.remove_tools,
_m=pe.reset,Vc=pe.reset_plan,Im=pe.skins_folder,At=pe.status,Dm=pe.studio_claude_sign_in,aa=pe.studio_profile;var eo,p1=0,la,Ht=fe(0),Go=new Map,Hn=new Map;function Om(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Om,"newDiscovery");function Fo(){try{return I.state.
profile?.get?.()??null}catch{return null}}o(Fo,"activeProfile");var Lo=o(()=>I.activeConnectionId?.()??I.state.connectionId?.get()??null,"ambientConnection");function Ie(){let e=Lo(),t=Fo();if(eo?.connectionId!==
e||eo?.profile!==t){let n=eo,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?Go.set(n.key,s):Go.delete(n.key)}eo={connectionId:e,profile:t,
key:r,id:++p1,stamp:Symbol(),discovery:Om(Go.get(r))},n&&la?.(n)}return eo}o(Ie,"routingVisit");var pa={get:Ie,listen(e){let t=I.state.connectionId?.listen?.(e),n=I.state.profile?.listen?.(e);return()=>{
t?.(),n?.()}}};function Gm(e,t){la=t;let n=I.state.connectionId?.listen?.(Ie),r=I.state.profile?.listen?.(Ie);e.onDispose?.(()=>{n?.(),r?.();let s=eo;eo=void 0,la=void 0,Go.clear();for(let{pending:i}of Hn.
values())for(let l of i)l();Hn.clear(),s&&t(s)})}o(Gm,"watchRouting");var it=o(()=>Ie().discovery,"currentRouting");function Fm({owner:e=Ie(),rescan:t=!1}={}){if(e!==Ie())return null;let{ambientStudio:n,
scannedAt:r}=e.discovery;return e.discovery=Om(null,t?0:r,n),la?.(e),e.discovery}o(Fm,"forgetRoute");var Jc=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),ca=o((e,t)=>Jc(t?.connectionId??e.connectionId,
qe(t)??e.profile),"targetRouteKey"),da=o((e,t)=>(Hn.get(e)?.deletedAt??0)>t,"deletedAfter"),vn=o((e,t,n=0)=>!da(ca(e,t),n),"routeStillPresent");async function Xc(e,t,n={},r,s=Ht.get()){let i=ca(e,t),l=o(
()=>!da(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Hn.get(i)??{deletedAt:0,pending:new Set};Hn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.add(p);let u;
try{let h=t?I.requestProfile(t,At,n,r):I.request(At,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Hn.get(i)===c&&Hn.delete(i)}return{
data:u,stillPresent:l,revision:s}}o(Xc,"readRouteStatus");function Lm(e,t){let n=Ie(),r=Jc(t?.connectionId??e.connectionId,qe(t)??Ee),s=Hn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=Ht.get()+1,
Hn.set(r,s);let i=o((c,d)=>c?.route&&Jc(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Go)i(d)&&Go.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=
0;for(let c of s.pending)c();Ht.set(s.deletedAt)}o(Lm,"forgetDeletedStudio");var wn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. \
Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function mt(){let{selection:e,ambientStudio:t}=it();return e?.profile===Ee?e:t||Fo()===Ee?{route:null,profile:null}:null}o(mt,"studi\
oTarget");var jm=3e4;function qe(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}o(qe,"routeProfile");async function u1(e,t){if(typeof I.profileRoutes!="function"||typeof I.requestProfile!=
"function")return[];let n=await I.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(s=>+(qe(s)===Ee)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(
i)-r(s))}o(u1,"profileRoutes");async function*zm(e,t,n){let r=Ht.get(),s=new Set;for(;t();){let i=Ht.get(),l=await u1(e,t),c=n?l.filter(d=>qe(d)===Ee):l.filter(d=>(d?.profile??qe(d))!==e.profile||e.connectionId&&
d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;let p=ca(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await Xc(e,d,{},void 0,r),m=n?u?.ok&&u.profile?.is_studio:
u&&typeof u=="object"&&"ok"in u;h()&&m&&(yield{data:u,route:d,profile:qe(d),stillPresent:h,revision:r})}catch{}if(n&&!da(p,r))return}}if(!c.some(d=>da(ca(e,d),i)))return}}o(zm,"probeRoutes");async function Zc(e){
let{value:t}=await e.next();if(!t)return null;let n;return{...t,resume:o(()=>n??=Zc(e),"resume")}}o(Zc,"nextCandidate");function Um(e,t){return Zc(zm(e,t,!1))}o(Um,"findRoute");function $m(e,t){return Zc(
zm(e,t,!0))}o($m,"readStudioRoute");var fa=qt(()=>!0);function de(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(de,"describeRequestError");var Wm=fe(
null);function Hm(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Fo(),connectionId:Lo()}}o(Hm,"backendTarget");async function ed(e,t,n,r,s=null,i=null){let l=Hm(
s,i);return t===At?{...await Xc(e,s,n,r),profile:i,target:l}:{data:s?await I.requestProfile(s,t,n,r):await I.request(t,n,r),profile:i,target:l}}o(ed,"requestBackend");function It(e,t={},n){let r=Ie(),
s=r.discovery;return Ym(r,s,()=>it()===s,e,t,n)}o(It,"callBackend");function qm(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(qm,"keepFallbackProbe");async function m1(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<jm)return;t.scannedAt=Date.now(),qm(t,Um(e,()=>it()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
qm(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(m1,"discoverFallback");async function Ym(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Ee)try{return await ed(e,r,s,i,l.route,l.profile)}catch(d){if(!de(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await ed(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===At&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!de(d).notLoaded||!n()||!t.selection?.route&&(await m1(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await ed(e,r,s,i,p.route,p.profile)}catch(u){throw de(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Ym,"callDiscoveredBackend");async function f1(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Ym(e,t,n,At,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ee){
let p=t.adoption??={first:$m(e,()=>it()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Ee&&(t.scan=null,t.selection={route:u.route,profile:Ee}),t.selection.route===u.route))return{data:{...u.data,via_profile:Ee,doctorTarget:Hm(u.
route,Ee)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(f1,"fetchStatus");var An=[U,"status"],
to=[U,"doctor"],ua;function td(e,t){return!t?.doctorTarget||vn(e,t.doctorTarget.route,t.routeRevision)}o(td,"statusTargetPresent");function nd(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&
t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(nd,"statusMatchesSelection");function Qm(e){
Gm(e,n=>{ua?.cancelQueries({queryKey:An,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})});let t=Ht.listen(()=>{ua?.invalidateQueries({queryKey:An,predicate:o(({queryKey:n,
state:r})=>!td({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})});e.onDispose?.(()=>{t(),ua=void 0})}o(Qm,"startBackend");function ma({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(ma,"cancelQuery");async function h1(e,t,n){let r=Ie();if(r.profile!==t||r.connectionId!==n)return ma(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>it()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await f1(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?{...d.data,routeVisit:r.stamp,routeRevision:d.revision}:d.data}return null}o(h1,"fetchStatusForQuery");async function Ws(e,t,n){if(!t())return ma(e),null;try{let r=await n();return t()?
r:null}finally{t()||ma(e)}}o(Ws,"fetchWhileCurrent");async function g1(e,t){if(e?.route)return I.requestProfile(e.route,zs,{},6e4);if(!e)throw new Error("The toolchain profile is unavailable.");return Ws(
t,()=>e.profile===Fo()&&e.connectionId===Lo(),()=>I.request(zs,{},6e4))}o(g1,"fetchDoctor");function rd(e,t=Fo()){let n=e?.doctorTarget;return{queryKey:[...to,n?.profile??e?.via_profile??e?.profile?.name??
t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>g1(n,r),"queryFn"),staleTime:o(r=>r.state.status==="success"&&r.state.data?.ok&&r.state.data.missing_required?.
length===0?6e4:0,"staleTime"),retry:!1}}o(rd,"doctorQueryOptions");function b1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),"settled"),s=e.getQueryCache().findAll({queryKey:An}).
filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(b1,"lastStatus");function Vm({fast:e,pollDoctor:t,enabled:n=!0}){let r=_e();
D(()=>{ua=r},[r]);let s=Z(I.state.gateway);Z(I.state.connectionId??Wm),Z(I.state.profile??Wm),Z(Ht);let i=Ie(),{connectionId:l,profile:c}=i,d=Z(I.state.focusedSessionId),p=s==="open",u=o(()=>i===Ie(),
"isCurrentGateway"),h=[...An,d??null,c,l],m=be({queryKey:h,queryFn:o(S=>h1(S,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,placeholderData:o(()=>b1(r,c,l),"placeholderData"),retry:!1}),
g=m.data,b=!!g?.ok,y=g?.doctorTarget,x=o(()=>u()&&n&&p&&b&&!m.isError&&td(i,g)&&(!y||nd(i,y)&&(g.routeVisit===i.stamp||!!y.route)),"canOpenPlayer"),A=!!(y&&td(i,g)&&(y.route||y.connectionId===l&&y.profile===
c)),w=be({...rd(m.data,c),enabled:n&&p&&b&&!m.isError&&A,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),v="checking";return p?m.isError?v=de(m.error).notLoaded?"unavailable":
"failed":m.data&&!m.data.ok?v="error":b&&(v="ok"):v="offline",{backend:v,canOpenPlayer:x,connected:p,doctor:w,gateway:s,isCurrentGateway:u,status:m,statusKey:h}}o(Vm,"useBackend");async function at(e,t={},n){
let r=it().selection?.route;return r?I.requestProfile(r,e,t,n):I.request(e,t,n)}o(at,"callStudio");function ha(e,t){let n=Ie();return r=>n!==Ie()||!t()?(ma(r),null):at(qn,{id:e},3e4)}o(ha,"studioPlaye\
rRequest");async function od(e=at,{catalog:t=!1}={}){let n=await e(Rm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.games))throw new Error(n?.error||"The games list could not\
 be read.");return n}o(od,"readGamesShelf");async function De(e,t={},n){let r=mt();if(!r)throw new wn;return r.route?I.requestProfile(r.route,e,t,n):I.request(e,t,n)}o(De,"callStudioOnly");function Ye(e,t){
let{message:n,notLoaded:r}=de(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}o(Ye,"studioError");function Ue(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(Ue,"stored");function Ne(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Ne,"remember");function x1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(x1,"createEv\
ents");var qs=x1(),jo=o((e,t)=>qs.on(e,t),"on"),Yn=o((e,t)=>qs.emit(e,t),"emit");var Hs=null;function Jm(e){return Hs=e,()=>{Hs===e&&(Hs=null)}}o(Jm,"lendGo");async function id(e,t){try{return await I.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(id,"insertText");
async function y1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await id(t,n))return!0}return!1}o(y1,"insertWhenMount\
ed");function ga(e,t){return{target:{profile:e?Ee:null,chatRoute:e},canUseBackend:t}}o(ga,"studioChat");var sd=o(()=>I.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function ad(e,t,{
fresh:n=!1,target:r=mt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);I.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await id(null,t)){sd();return}if(!s())return;
let c=I.state.focusedSessionId.get();if(c&&await id(c,t)){sd();return}}if(!s())return;if(typeof I.newChat=="function")try{if(await(i?I.newChat(r.chatRoute??i):I.newChat()),await y1(e,"new",t,s)){sd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);I.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(ad,"sendPromptToChat");var kt=o(e=>!!e&&e.id!==vt&&e.source!==!0,"chatless");function kn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
vt)return n?ad(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!kt(t)){if(n&&Yn("games.chatPromptRequested",{game:t,prompt:n}),Hs){Hs("build",t.id);return}Ne(e,"page","build")&&Ne(e,"buildSelected",t.id),I.
navigate(Io)}}}o(kn,"openGameChat");var Xm=`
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
.cs-b-th.screen { aspect-ratio: 160 / 144; border-radius: 4px; height: auto; width: 100%; }
.cs-b-th.fresh { animation: cs-b-pop .35s ease-out; box-shadow: inset 0 0 0 1px var(--ui-accent), 0 0 0 3px color-mix(in srgb, var(--ui-accent) 22%, transparent); }
.cs-b-th.loading { animation: cs-b-skel 1.2s ease-in-out infinite; background: var(--ui-bg-quaternary); cursor: default; }
@keyframes cs-b-pop { from { opacity: 0; transform: scale(.85); } }
@keyframes cs-b-skel { 50% { opacity: .45; } }
`;var Zm=`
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
`;var ef=`
@container (max-width: 640px) {
  .cs-b-sw-pop.cs-b-builds { width: min(420px, calc(100cqi - 24px)); }
  .cs-b-ba-pair { gap: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .cs-b-spin, .cs-b-shimmer, .cs-b-pulse, .cs-b-live.on, .cs-b-game .dot.wait, .cs-b-th.loading, .cs-b-skel i { animation: none; }
  .cs-b-shimmer { color: var(--ui-text-primary); }
  .cs-b-user, .cs-b-her, .cs-b-tool, .cs-b-card, .cs-b-pc, .cs-b-dim, .cs-b-status, .cs-b-th.fresh { animation: none; }
  .cs-b-mp-pop, .cs-b-sw-pop, .cs-b-ctx, .cs-b-bc, .cs-b-mention, .cs-b-rchip.loading { animation: none; }
  .cs-b-wk-fold { transition: none; }
}
`;var tf=`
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
.cs-b-game .dot.new { background: var(--ui-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-accent) 25%, transparent); height: 7px; width: 7px; }
.cs-b-game .dot.wait { animation: cs-b-pulse-y 1.6s infinite; background: var(--ui-yellow); height: 7px; width: 7px; }
.cs-b-spin { animation: cs-b-spin .9s linear infinite; border: 2px solid var(--ui-accent); border-radius: 50%; border-right-color: transparent; display: inline-block; flex: none; height: 10px; width: \
10px; }
@keyframes cs-b-spin { to { transform: rotate(360deg); } }
`;var ld={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},X="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Qe="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var nf="96px",rf=`
/* --cs-at-ground comes from the platformer background */
.cs-b-attract > .cs-b-shelf, .cs-b-attract > .cs-b-shelf-probe { position: absolute; }
.cs-b-shelf-probe { height: 0; width: 0; }
.cs-b-attract { --cs-b-cap: 38px; }
/* the cartridges' bottoms on the ground's top; their captions hang below it, over the ground, at a fixed height */
.cs-b-shelf { align-items: flex-end; bottom: calc(var(--cs-at-ground, ${nf}) - var(--cs-b-cap)); display: flex; gap: 26px; left: 50%; pointer-events: none; transform: translateX(-50%); }
.cs-b-attract:has(> .cs-b-shelf) .cs-b-new { padding-bottom: calc(var(--cs-at-ground, ${nf}) + 140px); }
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
(--ui-text-tertiary)); border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: grid; font: 700 18px ${X}; justify-content: center; width: 100px; }
.cs-b-shelf-more:hover, .cs-b-shelf-more:focus-visible { border-color: var(--ui-accent); color: var(--ui-accent); }
.cs-b-shelf-more:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 4px; }
`;function ba(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(ba,"backgroundOf");var w1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,v1=/^#[0-9a-f]{6}$/i;var yr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Ys=o(e=>typeof e=="string"&&e.length<=4e6&&w1.test(e)?e:"","cleanImage"),of=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&v1.test(t)):null,"cleanColors");function sf(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[yr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:yr(
n,600)]))}o(sf,"cleanMetadata");function A1(e,t){let n=of(e?.colors),r=of(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:yr(e?.id,200),name:yr(e?.name,120),role:yr(e?.role,40),
metadata:sf(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Ys(e?.image)}}o(A1,"cleanMark");var cd=o(e=>Array.isArray(e)?e.slice(0,20).map(A1).filter(t=>t.id):[],"cleanMarks");function af(e){
return{target:{name:yr(e?.target?.name,120),role:yr(e?.target?.role,40),metadata:sf(e?.target?.metadata)},note:yr(e?.note,2e3),image:Ys(e?.image)}}o(af,"cleanNote");var Ft=fe(null),xa=new Set;function ya(e){let t=[...xa].map(n=>n()).filter(Boolean);t.length?Promise.all(t.map(({kept:n})=>n)).then(n=>n.every(Boolean)?e():t.forEach(({resume:r})=>r())):e()}o(ya,"afte\
rSaves");var Yt=o(e=>{Ft.get()!==e&&ya(()=>Ft.set(e))},"claimLive"),En=o(e=>{Ft.get()===e&&Ft.set(null)},"releaseLive"),wa=o((e,t)=>Ft.get()===e?ya(t):t(),"leaveLive");var et=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Qt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks-taken",FLUSHED:"\
flushed"}),B2=Object.freeze(["full","screen","device"]),R2=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),dd=160,lf=144,cf=850/1440,df=.621177;var E1=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","z","Z","x","X","Enter","p","P"]),S1="input, textarea, select, [contenteditable]",K1="button, a[href], [role=button], [role=tab], [role=r\
adio], [role=menuitem], [role=menuitemradio]",N1="[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",pf=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),C1=2500;function B1(e){
let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||"#3d7bff",background:ba(e.parentElement,getComputedStyle).css,ink:t.color}}o(B1,"appColours");function R1({accent:e,background:t,
ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cgv-background:${t}!important;--cgv-ink:${n}!important}`}o(R1,"themeCss");function pd(e){let t=e.target;return!E1.has(e.key)||e.metaKey||
e.ctrlKey||e.altKey||t?.closest?.(S1)?!1:e.key==="Enter"?!t?.closest?.(K1):!e.key.startsWith("Arrow")||!t?.closest?.(N1)}o(pd,"forwardsGameKey");function wr({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,
scopeRef:s=null,frameKey:i=null}){let[l,c]=R(!1),[d,p]=R(pf),[u,h]=R([]),m=G(new Map),g=G(0),b=G({}),y=G(!s),x=G(!1),A=G(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let w=ge(B=>{try{t.current?.
contentWindow?.postMessage(B,"*")}catch{}},[]),v=ge((B,_={})=>w({cs:"cmd",..._,type:B}),[]),S=ge(()=>v(b.current.visible?et.RELEASE:et.HOLD),[]),K=G(""),N=ge(B=>{let _=t.current?R1(B1(t.current)):"";_&&
!(B&&_===K.current)&&(K.current=_,v(et.THEME,{css:_}))},[]),C=ge(()=>{for(let[B,_]of A.current)v(et.KEY,{key:B,code:_,down:!1});A.current.clear()},[]),P=ge(()=>{p(pf),h([]),A.current.clear(),x.current=
!1;for(let B of m.current.values())B();m.current.clear()},[]);D(P,[i,P]),D(()=>{if(!s)return;let B=o(_=>{y.current=!!(s.current&&_.target&&s.current.contains(_.target)),y.current||C()},"arm");return window.
addEventListener("pointerdown",B,!0),window.addEventListener("focusin",B,!0),()=>{window.removeEventListener("pointerdown",B,!0),window.removeEventListener("focusin",B,!0)}},[]);let k=ge((B,_,F=C1)=>new Promise(
O=>{let q=++g.current;m.current.set(q,(z=_)=>O(z)),v(B,{id:q}),e.setTimeout(()=>{m.current.has(q)&&(m.current.delete(q),O(_))},F)}),[]);D(()=>{let B=o((O,q)=>{let z=m.current.get(O);z&&(m.current.delete(
O),z(q))},"answer"),_={[Qt.LISTENING]:O=>{P(),x.current=O.saves===!0,S(),N(!1)},[Qt.FOCUS]:O=>c(!!O.value),[Qt.SNAP]:O=>B(O.id,Ys(O.url)),[Qt.STATE]:O=>{N(!1),p({key:b.current.frameKey,ready:!0,paused:!!O.
paused,muted:!!O.muted,annotating:!!O.annotating,recording:!!O.recording})},[Qt.MARKS]:O=>h(cd(O.marks)),[Qt.TAKEN]:O=>B(O.id,{image:Ys(O.image),marks:cd(O.marks)}),[Qt.FLUSHED]:O=>B(O.id,O.kept===!0),
[Qt.NOTE]:O=>{b.current.onAnnotate?.(af(O))},[Qt.LOG]:O=>O.level==="error"&&console.warn("[Chromatic player]",String(O.text??"").slice(0,500))},F=o(O=>{let q=t.current,z=O.data;q&&O.source===q.contentWindow&&
z&&typeof z=="object"&&_[z.cs]?.(z)},"onMessage");return window.addEventListener("message",F),()=>window.removeEventListener("message",F)},[]),D(()=>{if(!n)return;let B=o(_=>{let F=_.type==="keydown";
if(!F&&A.current.has(_.key)){A.current.delete(_.key),v(et.KEY,{key:_.key,code:_.code,down:!1});return}!t.current||!y.current||!pd(_)||(_.preventDefault(),_.repeat||(F&&A.current.set(_.key,_.code),v(et.
KEY,{key:_.key,code:_.code,down:F})))},"forward");return window.addEventListener("keydown",B),window.addEventListener("keyup",B),window.addEventListener("blur",C),()=>{window.removeEventListener("keyd\
own",B),window.removeEventListener("keyup",B),window.removeEventListener("blur",C),C()}},[n]),D(()=>{if(typeof MutationObserver!="function")return;let B=new MutationObserver(()=>N(!0));return B.observe(
document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>B.disconnect()},[]),D(S,[n,i]),D(()=>{let B=o(()=>x.current?{kept:k(et.FLUSH,!1),
resume:o(()=>v(et.RESUME),"resume")}:null,"save");return xa.add(B),()=>xa.delete(B)},[]);let E=ge(B=>v(et.PRESS,{action:B}),[]),T=ge(()=>k(et.SNAP,""),[]),M=ge(()=>k(et.MARKS_TAKE,null,1e4),[]);return{
focused:l,frame:{...d,ready:d.ready&&d.key===i,press:E},marks:u,snap:T,send:v,press:E,takeMarks:M}}o(wr,"usePlayerBridge");var ud=fe(!1);function Et(){return!!ud.get()}o(Et,"isUpdating");function va(){return!!Z(ud)}o(va,"useUpdating");function an(e){ud.set(!!e)}o(an,"setUpdating");var ln="hermretro is updating. You can st\
art again in a moment.";var vr=o(e=>e.key??e.path,"attachmentKey");function md(e,t){let n=new Set(e.map(vr));return[...e,...t.filter(r=>!n.has(vr(r)))]}o(md,"mergeAttachments");var uf=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var Qs="chromatic_present_game",no="chromatic_rom_build",mf=new Set([no,"chromatic_web_preview"]),Aa="chromatic_build_report",Ar="delegate_task";var ka=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],hd="async_delegation_complete",M1=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Fe=o(e=>typeof e=="string"?e:"","text"),cn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Qn=o((e,t=220)=>{let n=Fe(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Vs(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Vs,"helperStatus");var hf=o(e=>e.status!=="working","settled");function T1(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(T1,"withTail");
function P1(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(P1,"activityOf");function gf(e={},t,n=Date.now()){let r=t.payload??{},s=Fe(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&hf(i))return e;let c=t.type==="subagent.complete",d=c?Vs(Fe(r.status),!0):
"working",p=t.type==="subagent.tool"&&Fe(r.tool_name)?{name:r.tool_name,text:Qn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Qn(r.text)?{text:Qn(r.
text)}:null,h=cn(r.duration_seconds),m={id:s,parentId:Fe(r.parent_id)||i?.parentId||null,depth:cn(r.depth)??i?.depth??1,goal:Fe(r.goal)||i?.goal||"",model:Fe(r.model)||i?.model||null,delegationId:Fe(r.
delegation_id)||i?.delegationId||null,childSession:Fe(r.child_session_id)||i?.childSession||null,taskIndex:cn(r.task_index)??i?.taskIndex??0,taskCount:cn(r.task_count)??i?.taskCount??1,status:d,activity:P1(
i?.activity??null,t.type,p,u),tail:p?T1(i?.tail??[],p):i?.tail??[],summary:c&&Qn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:m},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}o(gf,"reduceHelpers");function bf(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Fe(s?.subagent_id),l=r[i];
if(!i||l&&hf(l))continue;let c=Vs(Fe(s.status)),d=cn(s.started_at),p=Fe(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Fe(s.parent_id)||l?.parentId||null,depth:cn(s.depth)??l?.depth??1,goal:Fe(s.goal)||l?.goal||"",model:Fe(s.model)||l?.model||null,delegationId:Fe(s.delegation_id)||l?.delegationId||null,childSession:Fe(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(bf,"rosterHelpers");function ff(e,t){return{
index:cn(e.task_index)??t,status:Vs(Fe(e.status)||(e.error?"failed":"completed"),!0),summary:Qn(e.summary||e.error,400)||null,duration:cn(e.duration_seconds),subagentId:Fe(e.subagent_id)||null,model:Fe(
e.model)||null}}o(ff,"outcomeOf");var fd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function xf(e){if(!e||typeof e!="object")return null;let t=fd(e.results),n=Fe(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Qn(d,400)):[],s=fd(e.refused).map(ff),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Fe(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:fd(e.units).
map(d=>({delegationId:Fe(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>cn(p)!=null):[]})),results:t.map(ff)}}o(xf,"delegationOf");var _1={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},I1=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,D1=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function O1(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(O1,"metadataOf");function G1(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(D1)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Vs(l[2],!0),summary:Qn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Vs(t,!0),summary:Qn(
r,400)||null,duration:s?Number(s):null}]:[]}o(G1,"noticeTasks");function Ea(e){return e?.display_kind?e.display_kind===hd:M1.test(Fe(e?.text??e?.content))}o(Ea,"isHelperNotice");function Sa(e,t=Fe(e?.
text)||Fe(e?.content)){let n=O1(e),r=Fe(e?.display_text)||Fe(n.display_text),s=I1.exec(r.trim()),i=G1(t),l=cn(n.task_count)??(i.length||1),d=(cn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?_1[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Fe(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Qn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Sa,"helperNotice");function Ka(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Ka,"noticesOf");function Na(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Na,"noticedTask");var F1=new Set(["added","changed","removed"]),L1=new Set(["passed","failed","not run","blocked","needs review"]),j1=100,z1=9,U1=160,Sn=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Js=o((e,t,n)=>Array.isArray(e)?e.map(r=>Sn(r,n)).filter(Boolean).slice(0,t):[],"lines");function gd(e,t,n=null){let r=Sn(e,U1);return r?{reason:r,notVerified:Js(t,8,300),notCurrent:Sn(n,300)}:null}
o(gd,"normalizeUnfinished");function bd(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(bd,"mergeUnfinished");function xd(e){if(!e||typeof e!="object")return null;let t=Sn(e.title,60),n=Sn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Sn(s?.id,z1),text:Sn(s?.text,100),result:L1.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,j1);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:F1.has(s?.kind)?s.kind:"changed",text:Sn(s?.text,140),asset:Sn(s?.asset,4096)})).filter(s=>s.text).slice(0,8),tested:Js(e.tested,6,100),untested:Js(e.untested,6,100),checks:r,difficulty:Sn(e.difficulty,
240),notes:Js(e.notes,3,200),suggestions:Js(e.suggestions,4,60),unfinished:gd(e.unfinished,e.notVerified)}}o(xd,"normalizeReport");var Xs=o(e=>`${e.id} · ${e.text}`,"checkLine");function yf(e){let t=e?.
checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Xs)],failed:t.filter(r=>r.result==="failed").map(Xs),untested:[...e?.untested??[],...t.
filter(r=>!n.has(r.result)).map(r=>`${Xs(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(yf,"reportLines");var zo=o((e,t)=>String(e??"")===Aa?xd(t):null,"reportOf");function dn(e){if(e&&typeof e=="object")return e._multimodal?dn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(dn,"toolResultObject");function vf(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(vf,"toolBuildRef");function Af(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Af,"jsonValue");function wf(e){let t=Af(e);return t&&typeof t=="object"?t:null}o(wf,"callArgs");function Vt(e,t,n){let r=wf(n);if(t==="to\
ol_call"){let s=Af(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:wf(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(Vt,"unwrapCalls");function Ca(e){let t=dn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Ca,"toolFailed");function $1(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o($1,
"engineError");var W1=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],q1=16;function ro(e){
if(!e||typeof e!="object")return null;let t={};for(let n of W1){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,q1).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(ro,"stepArgs");function Ba(e,t,n=!0){let r=dn(t),s=n&&e===no?vf(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Aa&&i.ok===!0?xd(i.report):null,
u=String(e??"")===Qs&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===Ar?xf(i):null;return{error:(c(i.error)??$1(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?gd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}o(Ba,"stepInfo");function Vn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Vn,"withInfo");var Ra=fe(null),Uo=fe({});function Ef({gameId:e,...t}){Uo.set({...Uo.get(),[e]:t})}o(Ef,"notePresented");var yd=o(()=>Ra.get(),"buildShowing"),kr=fe({});function $o(e,t){let n=kr.get();kr.set({...n,[e]:{
seq:(n[e]?.seq??0)+1,text:t}})}o($o,"injectBuildDraft");var Ce=fe({}),Ma=o(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Er=fe(new Set),Jt=new Map,Zs=o(e=>Jt.
has(e),"isBuildSession"),kf=new Map,Sf=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating",
"tool.start","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...ka],Wo=fe(null),Ta=o((e,{key:t,id:n,
origin:r})=>Wo.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Pa=o(()=>Wo.set(null),"closeHelperPanel"),Kf=o(()=>typeof Zr=="function"?Zr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.
random().toString(16).slice(2)}`,"newId");async function wd(){let e=mt()?.route;if(!e||typeof I.retainProfile!="function")return;let t=qe(e)??"default";if(!kf.has(t))try{kf.set(t,await I.retainProfile(
e,{spawnPriority:"foreground"}))}catch(n){console.warn("[hermretro] could not keep the studio profile connection open:",de(n).message)}}o(wd,"retainChatRoute");async function $e(e,t={},n){let r=mt();if(!r)
throw new wn;let{route:s}=r;return s?I.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):I.request(e,t,n)}o($e,"chatRequest");function Nf(e=[]){let t=new Set(e);for(let[n,r]of Jt)t.has(r)&&Jt.delete(
n);for(let n of t)Ce.get()[n]&&Se(n,r=>({...r,runtime:null,opening:!1,busy:!1,missing:!0,deleted:!0}))}o(Nf,"forgetDeletedChats");function Se(e,t){let n=Ce.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ce.set({...n,[e]:s})}o(Se,"patchChat");var vd=new Set(["openai-codex","openai-api"]),qo=o((e,t)=>vd.has(e)&&t?.fast===!0,"hasFastMode"),_a=o((e,t)=>({model:t.model,provider:t.provider,...e&&!qo(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e"),Cf=new Map;async function Ia(e,t){let n=Ce.get()[e];return n?.runtime?(Se(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Jn(e)):{ok:!1}}o(Ia,"pickBuildModel");async function Jn(e,{
confirmed:t=!1}={}){let n=Ce.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Se(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await $e("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Se(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Se(e,c=>Vn(c,{model:r.model,provider:r.provider}))}r.effort&&(await $e("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),Se(e,l=>Vn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await $e("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),Se(e,l=>Vn(l,{fast:s}))),Se(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Ce.get()[e];return i?.heldPick&&!i.busy&&Jn(e),{ok:!0}}catch(s){
let{message:i}=de(s);return Cf.set(e,Date.now()),Se(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),I.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(Jn,"applyB\
uildPick");async function Bf(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ce.get()[e];if((Cf.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await Jn(e)}return{ok:!0}}o(Bf,"settleBuildPick");function Rf(e){Se(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Rf,"cancelBuildPick");var H1=200;function Y1(e){let t=Ka(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Ar&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Na(t,
s,i)))}))}o(Y1,"helpersMayRun");async function Mf(e){let t=Ce.get()[e];if(!(!t?.runtime||!Y1(t.items??[])))try{let n=await $e("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Se(e,
r=>({...r,helpers:bf(r.helpers,n.subagents)}))}catch{}}o(Mf,"refreshHelpers");async function Da(e,t){let n=Ce.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>$e("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>de(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&I.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(Da,"stopHelpers");async function Tf(e,t,n=null){let r=Ce.get()[e]?.runtime;return r?$e("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:H1,...n?{cursor:n}:{}}):
null}o(Tf,"readHelperTranscript");var Q1=new Set(["signature","projection","data","type"]);function Ad(e,t){if(Array.isArray(e))e.forEach(n=>Ad(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))Q1.has(n)||Ad(r,t)}}o(Ad,"nestedReasoning");function V1(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),Ad(s,r);return n.join(`

`)}o(V1,"detailsText");function Pf(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Pf,"displayRows");function _f(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??V1(n?.reasoning_details)}o(_f,"storedThough\
t");function kd(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(kd,"settledThoughts");function If(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(If,"thoughtBeforeWords");function J1(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(J1,"messageText");function X1(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(X1,"matchingStep");function Xn(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Pf(n),c=new Map,d=!1,p=null,u=0,h=0,m=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=o((x,A,w,v,S)=>{let K={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:ro(x.args),report:zo(x.name,x.args),state:x.name===no?"unknown":"done",startedAt:A},N=i[i.length-1];return r&&Object.assign(K,{sent:x.args,call:`${v}:${w}`,member:S}),N?.kind==="to\
ols"?N.tools.push(K):i.push({kind:"tools",tools:[K]}),K},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let A=J1(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,v=w===null?null:w*1e3;if(x.role==="user"){if(!A.trim())continue;if(Ea({...x,text:A})){let K=Sa(x,A);b(),i.push({kind:"user",text:K.title,at:v,notice:K});continue}let S=x.display_kind===
"steer";S||b(),i.push({kind:"user",text:A,at:v,followup:S})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:v,took:v&&m?(v-m)/1e3:null});let S=_f(x,l);S&&i.push({kind:"thought",
open:!1,held:!0,text:S,at:v}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:v});for(let K of Array.isArray(x.tool_calls)?x.tool_calls:[]){let N=K?.id??null,C=K?.function?.name??K?.name,P=g?.get(
N)??0,k=Vt(N,C,K?.function?.arguments??K?.args).map((E,T)=>y(E,v,N,P,T));g?.set(N,P+1),N&&c.set(N,{name:C,steps:k,finished:new Set})}}else if(x.role==="tool"){d=!0;let S=x.tool_call_id??null,K=x.name??
x.tool_name,N=c.get(S),C=Vt(S,K,x.args),P=A||x.content,k=dn(P),E=Ca({result:k}),T=C.length===1&&(!N||N.steps.length===1),M=N?.name==="tool_call"&&C.length===1&&["tool_call","tool"].includes(C[0].name),
B;M&&(T||E)?B=N.steps.filter(_=>!N.finished.has(_)):B=C.map((_,F)=>{let O=X1(N,_,F,C.length)??y(_,v,S,(g?.get(S)??0)-1);return O.args=O.args??ro(_.args),r&&(O.sent=O.sent??_.args),O});for(let _ of B)_.
finishedAt=v,v&&_.startedAt&&(_.duration=Math.max(0,(v-_.startedAt)/1e3)),T&&typeof S=="string"&&w!==null&&(_.resultCall={id:S,timestamp:w}),P&&(r&&(_.returned=P),_.info=Ba(_.name,P,T)??_.info,E?_.state=
"failed":_.state==="unknown"&&(_.info?.buildRef||k?.ok===!0||k?.structuredContent?.success===!0)&&(_.state="done")),N?.steps.includes(_)&&N.finished.add(_);N&&(M||N.finished.size===N.steps.length)&&c.
delete(S)}v&&(p=v),s&&(m=v)}if(t)for(let[x,{steps:A,finished:w}]of c)for(let v of A.filter(S=>!w.has(S)))Object.assign(v,{state:"running",callId:x,turn:null});else b();return i}o(Xn,"historyItems");async function Oa(e,t){let n=await De(xm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(Oa,"requestBuildSnapshots");function Ga(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(Ga,"snapshotFor");var Z1=400;async function Df(e){let t=(await $e("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Df,"thoughtsShown");async function eA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===no&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await Oa(t,e).catch(()=>!1);return new Set(
r.filter(i=>Ga(i,s)))}o(eA,"confirmedBuilds");function Of(e,t,n,r){return[r.some(s=>s.held)?Df(n).then(s=>({shown:s,confirmed:new Set})):null,eA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Of,"historyAnswers");function Gf(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ce.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,Z1);Promise.all(t).then(r)})}o(Gf,"answersSo\
on");function Ff(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:kd(r,t)}o(
Ff,"answered");async function Lf(e,t){if(!Ce.get()[e]?.items.some(r=>r.held))return;let n=await Df(t);n!==null&&Se(e,r=>({...r,items:kd(r.items,n)}))}o(Lf,"settleThoughts");var Ho=o(e=>e.items[e.items.length-1],"lastItem");function Je(e){let t=Ho(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(Je,"sea\
lText");function jf(e,t,n,r){let s=Ho(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...Je(e).items,{kind:t,open:!0,text:n,at:r}]}}o(jf,"appendTe\
xt");function Ed(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Ed,"updateTool");function oo(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(oo,"touched");function tA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Ar&&r.state==="running"))return!0}return!1}o(tA,"waitsOnHelpers");function ei(e,t){return e.activity===t?e:{...e,activity:t}}o(ei,"withActi\
vity");function so(e,t,n=Date.now()){let r=Je(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
so,"endTurn");function Fa(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(Fa,"lostTurns");function zf(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Ea(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(zf,"queuedTurns");var Sd=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Uf(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Ho(e)?.kind===
"end"))return e;if(ka.includes(t.type)){let i=gf(e.helpers,t,s);return i===e.helpers?e:tA(e)?oo({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||Ho(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===hd){let d=Sa(n);e={...Je(e),items:[...Je(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...Je(e),items:[...Je(e).items,d],queued:c}}return{...Je(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return Je(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?oo(ei({...jf(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?oo(ei(i?jf(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?oo({...e,items:If(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?oo(ei(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?ei(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?Je(e):{...Je(e),items:[...Je(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?oo(ei(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&Ed(e,n.tool_id,p=>p)!==e)return e;let i=Je(e),l=Vt(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:ro(p.args),report:zo(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=Ho(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return oo(Ed(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=Vt(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??ro(n.args),report:p.report??zo(p.name,i[0]?.args),state:Ca(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Ba(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=Ed(e,n.tool_id,l);return{...c!==
e?c:{...Je(e),items:[...Je(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:ro(p.args),report:zo(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&Ho(e)?.kind==="end")return e;let i=Je(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),so(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...Je(e),waiting:!0,lastEventAt:s,items:[...Je(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Vn(e,n);if(!Array.isArray(n.pending))return i;let l=Fa(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...Je(e),items:[...Je(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?so(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(Uf,"reduceChat");var Kd=new Map;function nA(e){return!!(e?.busy&&e.items.some(t=>t.kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(nA,"toolRunning");function rA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.
items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method===
"approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}
o(rA,"mergeOpenRequests");async function oA(e){Kd.delete(e);let t=Ce.get()[e];if(!(!t?.runtime||!t.busy)){try{let n=await $e("session.resume",{session_id:e,omit_messages:!0}),r=(Array.isArray(n?.open_requests)?
n.open_requests:[]).filter(s=>s&&typeof s.id=="string"&&(s.method==="clarify"||s.method==="approval"));Se(e,s=>{let i=rA(s,r);return n?.running===!1&&!r.length&&i.busy?so(i,"complete"):i}),Se(e,s=>s.unreachable?
{...s,unreachable:0}:s),!Ce.get()[e]?.busy&&Ce.get()[e]?.heldPick&&Jn(e)}catch{Se(e,n=>({...n,unreachable:(n.unreachable??0)+1}))}Ce.get()[e]?.busy&&Yo(e,nA(Ce.get()[e])?2500:4e3)}}o(oA,"checkOpenRequ\
ests");function Yo(e,t=1200){Kd.has(e)||Kd.set(e,setTimeout(()=>{oA(e)},t))}o(Yo,"schedulePromptCheck");var ti={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function La(e,t){let n=Ce.get()[e];if(!(n?.runtime||n?.opening)){t??=n?.game,Se(e,r=>({...r,game:t,opening:!0,failure:null})),await wd();try{let r=await $e("session.resume",{session_id:e,display_projection:!0},
6e4),s=r?.session_id;s&&Jt.set(s,e);let i=typeof r?.running=="boolean"?r.running:!!Ce.get()[e]?.busy,l=r?.pending??r?.info?.pending_submissions,c=Date.now(),d=Xn(r?.messages,i,r?.display_messages),p=!i&&
!n?.items?.length;Se(e,h=>({...Vn(h,r?.info),runtime:s,opening:p,unsettled:p,items:d,queued:zf(l,c),lost:Fa(l),lostFailure:null,missing:!1,busy:i,turn:null,activity:i?h.activity??"thinking":null,turnStartedAt:i?
h.turnStartedAt??Date.now():null,lastEventAt:Date.now(),unreachable:0})),Mf(e);let u=Of(e,t,s,d);for(let h of u)h.then(m=>Se(e,g=>({...g,items:Ff(g.items,m)})));p&&(await Gf(e,u),Se(e,h=>({...h,opening:!1,
unsettled:!1})))}catch(r){let{message:s}=de(r),i=r?.code===4007||/^session not found$/i.test(s.trim());Se(e,l=>({...l,opening:!1,unsettled:!1,failure:s,missing:i}))}}}o(La,"openBuildChat");async function ni(e){
if(Ce.get()[e]?.opening)return;for(let[r,s]of Jt)s===e&&Jt.delete(r);Se(e,r=>({...r,runtime:null,seq:null,epoch:null,segments:{},failure:null})),await La(e);let n=Ce.get()[e];n?.runtime&&n.busy&&Yo(e)}
o(ni,"reopenBuildChat");async function Nd(e,t=null){await wd();let n={...t?.model&&t?.provider?{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="bo\
olean"&&vd.has(t?.provider)?{fast:t.fast}:{}},r=await $e("session.create",{hidden:!0,source:"gui",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("\
Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.
provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for the new conversation. Your message was not sent.`);return Jt.set(i,s),Se(s,c=>({...Vn(c,l),runtime:i,title:e,
items:[]})),s}o(Nd,"createBuildChat");async function io(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null}={}){if(Et())return I.notify({kind:"warning",message:ln}),!1;if(!Ce.get()[e]?.runtime&&(await La(
e),Et()))return I.notify({kind:"warning",message:ln}),!1;let l=Ce.get()[e],c=l?.runtime&&!l.busy&&l.heldPick?await Bf(e):{ok:!0},d=Ce.get()[e];if(i&&(d?.assetChange!==i||!Ma(d)))return!1;let p=Date.now(),
u=!!d?.runtime,h=!!d?.lost?.length,m=!!d?.busy||h,g=Kf();if(Se(e,b=>({...b,busy:u&&!h,activity:u&&!h?"thinking":b.activity,turnStartedAt:u&&!h?b.busy&&b.turnStartedAt?b.turnStartedAt:p:b.turnStartedAt,
lastEventAt:p,items:[...Je(b).items,{kind:"user",text:n,at:p,submission:g,followup:!!b.busy,...i?{assetChange:i}:{},...b.info?.model?{model:b.info.model,effort:b.info.effort??""}:{},...r.length?{attachments:r}:
{}}]})),!d?.runtime)return Se(e,b=>({...b,items:[...b.items,{kind:"error",text:"This conversation could not be opened, so the message was not sent."}]})),!s;if(!c.ok)return Se(e,b=>so({...b,items:[...b.
items,{kind:"error",text:"The model change did not go through, so the message was not sent.",resend:{text:t,shown:n,attachments:r}}]},"error")),!s;Yo(e);try{let b=r.length?`${r.map(uf).join(`
`)}
${t}`:t,y=await $e("prompt.submit",{session_id:d.runtime,submission_id:g,text:b});m&&(y?.status==="queued"||y?.status==="streaming")&&Se(e,x=>{let A=x.items.findIndex(N=>N.submission===g);if(A===-1)return x;
let w={...x.items[A],followup:!1},v=x.items.filter(N=>N.submission!==g);if(y.status==="queued")return{...x,items:v,queued:[...x.queued??[],w]};let S=v.findIndex((N,C)=>C>=A&&N.kind==="end"),K=S===-1?A:
S+1;return{...x,items:[...v.slice(0,K),w,...v.slice(K)]}})}catch(b){let{message:y}=de(b);return Se(e,x=>so({...x,items:[...x.items,{kind:"error",text:y,resend:{text:t,shown:n,attachments:r}}]},"error")),
/not.?found|4007|unknown session/i.test(y)&&ni(e),!s}return!0}o(io,"sendBuildChat");async function Cd(e){let t=Ce.get()[e];t?.runtime&&await $e("session.interrupt",{session_id:t.runtime}).catch(()=>{})}
o(Cd,"stopBuildChat");async function $f(e){let t=Ce.get()[e];if(!(!t?.runtime||t.resuming)){if(Et()){I.notify({kind:"warning",message:ln});return}Se(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await $e(
"session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??n?.info?.pending_submissions??[];for(let l of Fa(s)){if(Et()){Se(e,c=>({...c,resuming:!1})),I.notify({kind:"\
warning",message:ln});return}await $e("prompt.resolve_unknown",{session_id:r,admission_id:l.id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Se(e,l=>({...l,lost:[],resuming:!1})),i||await io(
e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){Se(e,r=>({...r,resuming:!1,lostFailure:de(n).message}))}}}o($f,"resumeBuildChat");async function Bd(e,t,n){
let r=Ce.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await $e("clarify.lock",{request_id:t.requestId,question_id:l,
answer:c??""})}catch(l){if(!de(l).notLoaded)throw l;if((await $e("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=$e("approval.respond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=$e("clarify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),c=typeof n=="string"?[ti[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));Se(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,
answered:l,answers:c}:p)}))}catch(l){I.notify({kind:"error",message:`Could not answer Hermes: ${de(l).message}`})}}o(Bd,"answerBuildPrompt");function Kn(e){let t=mt();t&&typeof I.openSession=="functio\
n"&&I.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>I.notify({kind:"error",message:`Could not open the chat: ${de(n).message}`}))}o(Kn,"openInFullChat");var Rd=new Map;function ri(e,t){let[n,r]=R(()=>e!=null&&Rd.has(e)?Rd.get(e):t);return[n,o(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Rd.set(e,c),c}),"set")]}o(ri,"useKeptState");var wt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Qo=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Vo=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function ja({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||wt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(j,{name:"close",size:10})}):null]})}o(ja,"AttachmentCh\
ip");var Lt=qt(null),Dd=qt(!1),Zn=new Map,Nn=new Map,Ua=new Set,Sr=new Set,Pd=fe(0),Wf=200,Md=32*1024*1024,sA=15e3,oi={state:"loading"},qf={state:"none"},za=0,Td=0,_d=!1,Hf=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Id=o(e=>Zn.get(e)??Nn.get(e),"findAsset"),Yf=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>sA,"expired");function Od(e){let t=Nn.get(e);t&&(za-=t.bytes,Nn.delete(e),Ua.delete(e))}o(Od,"dropCac\
hedAsset");function iA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Nn.size<Wf&&za+r<=Md;if(!(r>Md||!e.listeners.size&&!s))for(e.bytes=r,Nn.set(e.
key,e),e.listeners.size||Ua.add(e.key),za+=r;Nn.size>Wf||za>Md;)Od(Ua.values().next().value??Nn.keys().next().value)}o(iA,"keepCachedAsset");async function aA(e){let{path:t,version:n,root:r}=e,s=qf;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,c=await De(Vu,{path:t,root:r,...l?{version:l}:i?{at:i}:{}},2e4);s=
c?.ok&&typeof c.dataUrl=="string"?{state:"ok",asset:c}:{state:"none",code:c?.code??null}}catch{}if(Zn.get(e.key)===e&&!(!e.listeners.size&&(Zn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state===
"ok"?0:Date.now(),iA(e);for(let i of e.listeners)i(s)}}o(aA,"loadAsset");function lA(){for(_d=!1;Td<4&&Sr.size;){let e=Sr.values().next().value;if(Sr.delete(e),!e.listeners.size){Zn.delete(e.key);continue}
Td+=1,aA(e).finally(()=>{Td-=1,Qf()})}}o(lA,"pumpAssets");function Qf(){!_d&&Sr.size&&(_d=!0,queueMicrotask(lA))}o(Qf,"scheduleAssetPump");function Gd(e,t,n,r){let s=Hf(e,t,n),i=Id(s),l=Yf(i);if(i?l?(Od(
s),i.result=oi,i.failedAt=0,Sr.add(i)):Nn.delete(s)&&(Nn.set(s,i),Ua.delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:oi,failedAt:0},Sr.add(i)),Zn.set(s,i),i.listeners.add(r),Qf(),
l)for(let c of i.listeners)c(i.result);else i.result!==oi&&r(i.result);return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Zn.get(s)!==i||(Sr.delete(i)||i.result!==
oi)&&Zn.delete(s)})}}o(Gd,"subscribeAsset");function Jo(...e){let t=new Set(e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Nn)n(s)&&Od(r);for(let[r,s]of Zn)
n(s)&&(Zn.delete(r),Sr.delete(s));Pd.set(Pd.get()+1)}o(Jo,"forgetAsset");function Fd(){return Z(Pd)}o(Fd,"usePutBack");function Xt(e,t){let n=Fd(),r=ze(Lt),s=ze(Dd),i=e?Hf(e,t,r):null,l=i&&!s?Yf(Id(i)):
!1,c=ge(d=>e&&!s?Gd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Yu(c,()=>i?Id(i)?.result??oi:qf)}o(Xt,"useAsset");function Kr(e,t){let n=ze(Lt),r=Xt(e,t),{state:s,asset:i}=r,l=G(null);he(()=>{s!=="loading"&&
(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Kr,"useAssetPrevie\
w");var Vf=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Jf=new WeakMap;function Nr(e,t){let n=t?t.join(","):"plain",r=Jf.get(e);if(r||(r=new Map,Jf.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&Vf.has(u)){let h=d[Vf.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Nr,"paintSheet");function Ld(e){return e<16?0:e/2-8}o(Ld,"spriteOriginX");function ao(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Ld(r);for(let u of n??[]){let h=p+(Number(u.x)||0),m=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,y=s-16-m;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(ao,"drawSpriteFrame");function Xf(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(Xf,"spriteAnimations");function $a(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o($a,"spriteFrameMs");function Zf(e,t){
return Object.assign(e,{naturalHeight:t.naturalHeight,naturalWidth:t.naturalWidth})}o(Zf,"canvasImage");function lo({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Kr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Cn,{animate:n==="lg",loaded:i})})}o(lo,"AssetThumb");function cA({loaded:e,animate:t=!1}){let n=G(null),r=zd(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=R(0),p=$a(s.animSpeed);D(()=>{if(!l)return;let b=setInterval(()=>d(y=>(y+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,m=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return he(()=>{let b=n.current,y=b?.getContext?.("2d");if(!y||!r)return;let x=4;b.width=m*x,b.height=g*
x,y.imageSmoothingEnabled=!1,y.clearRect(0,0,b.width,b.height);let A=Nr(r,s.palette??null);u?.length?ao(y,A,u,{flip:h,height:g,left:0,scale:x,top:0,width:m}):y.drawImage(A,0,0,s.frameWidth??m,s.frameHeight??
g,0,0,m*x,g*x)},[r,u,h,m,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${m} / ${g}`}})}o(cA,"SpriteImage");function Cn({loaded:e,animate:t=!1}){return e.
sprite?a(cA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Cn,"SheetFrame");function eh({asset:e}){let{state:t,asset:n}=Xt(e.path,e.version);return t==="ok"?a(Cn,{loaded:n}):null}
o(eh,"AssetImage");function th({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(lo,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(th,"AssetStrip");var jd=new WeakMap;
function zd(e,t=null){let[n,r]=R(()=>(t&&jd.get(t))??null);return D(()=>{let s=(t&&jd.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&jd.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(zd,"useImage");function nh({image:e,frame:t,scale:n}){let r=G(null);return he(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(nh,"FrameCanvas");function rh(e,t=16){
try{let n=document.createElement("canvas");n.width=Math.min(e.naturalWidth,512),n.height=Math.min(e.naturalHeight,512);let r=n.getContext("2d");if(!r)return[];r.drawImage(e,0,0);let{data:s}=r.getImageData(
0,0,n.width,n.height),i=new Map;for(let l=0;l<s.length;l+=4){if(s[l+3]<128)continue;let c=`#${[s[l],s[l+1],s[l+2]].map(d=>d.toString(16).padStart(2,"0")).join("")}`;if(i.set(c,(i.get(c)??0)+1),i.size>
Math.max(64,t))break}return[...i].sort((l,c)=>c[1]-l[1]).slice(0,t).map(([l])=>l)}catch{return[]}}o(rh,"imagePalette");var oh=/(^|\s)@([^\s@]{0,40})$/,Ud=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later"),dA={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",image:"\
Image"};function sh({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[a("span",{className:"\
cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("button",{"aria-selecte\
d":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"button",children:[a(pA,
{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:dA[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-small cs-faint",children:t?
"No asset matches that.":`No pictures yet. They show up here as ${re} draws them.`}):null]})}o(sh,"MentionPicker");function Wa(e,t){let[n,r]=R(null);return D(()=>{if(!e){r(!1);return}let s=!0;return De(
Xu,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Wa,"useProjectAssets");function pA({asset:e}){let{state:t,asset:n}=Xt(e.path,e.version);
return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Cn,{loaded:n}):null})}o(pA,"AssetTile");function qa(e,t,n=""){let r=kr.get(),s=r[e];kr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}o(qa,"attachToBuild");function ih({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,
picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:m=null}){let[g,b]=ri(m&&`draft:${m}`,""),[y,x]=ri(m&&`attached:${m}`,[]),[A,w]=R(null),[v,S]=R(0),K=Z(kr)[i??""]??null,N=G(null),
C=Wa(A&&d?d.id:null,A?"open":"closed"),P=(A?.query??"").toLowerCase(),k=Array.isArray(C)?C.filter(_=>!P||String(_.name).toLowerCase().includes(P)||String(_.file??"").toLowerCase().includes(P)).slice(0,
8):C===!1?[]:null;D(()=>{if(K&&!K.used){kr.set({...kr.get(),[i??""]:{...K,used:!0}}),K.attach?.length&&x(F=>md(F,K.attach)),K.text&&b(F=>F.trim()?`${F.trimEnd()}
${K.text}`:K.text);let _=o(()=>N.current?.focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(_):_()}},[K?.seq,i]),he(()=>{let _=N.current;_&&(_.style.height="auto",_.style.
height=`${Math.min(_.scrollHeight,200)}px`)},[g]);let E=o((_,F)=>{let O=d?oh.exec(_.slice(0,F??_.length)):null;O?(w({start:(F??_.length)-O[2].length-1,query:O[2]}),S(0)):w(null)},"track"),T=o(_=>{if(!_||
!A||t)return;let F=N.current,O=F?.selectionStart??g.length,q=`${g.slice(0,A.start)}${g.slice(O)}`.replace(/^\s+$/,"");b(q),x(z=>md(z,[{path:_.path,name:_.name}])),w(null),Ud(()=>{F?.focus?.(),F?.setSelectionRange?.(
A.start,A.start)})},"choose"),M=o(()=>{let _=N.current,F=_?.selectionStart??g.length,O=g.slice(0,F),q=O&&!/\s$/.test(O)?" @":"@",z=`${O}${q}${g.slice(F)}`;b(z),w({start:F+q.length-1,query:""}),S(0),Ud(
()=>{_?.focus?.(),_?.setSelectionRange?.(F+q.length,F+q.length)})},"openPicker"),B=o(async()=>{let _=g.trim();!_&&!y.length||t||p&&!await r(_,y)||(b(""),x([]),w(null),p||r(_,y))},"send");return u?f("d\
iv",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(yt,{label:`Stop ${re}`,children:f("button",{"aria-label":"Stop",
className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,h,A&&d&&!t?a(sh,{index:v,
items:k,onHover:S,onPick:T,query:A.query}):null,y.length?a("div",{className:"cs-b-chips",children:y.map(_=>a(ja,{item:_,disabled:t,onRemove:o(F=>x(O=>O.filter(q=>vr(q)!==vr(F))),"onRemove")},vr(_)))}):
null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),"onBlur"),onChange:o(_=>{b(_.target.value),E(_.target.value,_.target.selectionStart)},"onChange"),onKeyDown:o(_=>{if(A&&
d){let F=k?.length??0;if(_.key==="Escape"){_.preventDefault(),w(null);return}if(F&&(_.key==="ArrowDown"||_.key==="ArrowUp")){_.preventDefault(),S(O=>(O+(_.key==="ArrowDown"?1:F-1))%F);return}if(F&&(_.
key==="Enter"||_.key==="Tab")&&!_.shiftKey){_.preventDefault(),T(k[Math.min(v,F-1)]);return}}_.key==="Enter"&&!_.shiftKey&&!_.nativeEvent?.isComposing&&(_.preventDefault(),B())},"onKeyDown"),placeholder:n,
ref:N,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(yt,{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(L,{"aria-label":"\
Mention an asset",disabled:t,onClick:M,size:"sm",variant:"ghost",children:["@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(yt,{label:`Stop ${re}`,
children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"\
cs-b-send",disabled:t||!g.trim()&&!y.length,onClick:B,type:"button",children:[a(j,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(ih,"BuildComposer");var Bn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Cr=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),Br=o(e=>Bn.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),Rr=o(e=>Bn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function Xe(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(Xe,"modelName");var Xo=o(e=>{let{name:t,tags:n}=Xe(e);return[t,...n].join(" ")},"modelTitle"),ah=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function er(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(er,"providerMarks");var lh=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),$d=o((e,t,n="a file")=>r=>{let s=wt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
uA={music:"music",sound:"sound","music sound":"music and sound"},mA=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?uA[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),fA={project_create:["Creating the project","Created the project"],
project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:mA,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
"Writing music","Wrote music"],asset_update:["Updating the art","Updated the art"],asset_delete:["Removing art","Removed art"],sprite_edit:["Tuning a sprite","Tuned a sprite"],sprite_inspect:["Looking\
 at a sprite","Looked at a sprite"],sprite_preview:["Previewing a sprite","Previewed a sprite"],sprite_contact_sheet:["Laying out the animation","Laid out the animation"],palette_create:["Making a pal\
ette","Made a palette"],palette_update:["Changing a palette","Changed a palette"],palette_assign:["Colouring the scene","Coloured the scene"],palette_paint:["Painting colours","Painted colours"],palette_inspect:[
"Looking at the palettes","Looked at the palettes"],graphics_analyze:["Checking the graphics limits","Checked the graphics limits"],graphics_reduce:["Fitting a picture","Fitted a picture"],graphics_to_c:[
"Making a picture into C","Made a picture into C"],graphics_analyze_scene:["Checking the scene’s graphics","Checked the scene’s graphics"],graphics_preview_scene:["Rendering the scene","Rendered t\
he scene"],collision_edit:["Drawing walls","Drew walls"],collision_inspect:["Checking walls","Checked walls"],variable_set:["Setting a variable","Set a variable"],variable_inspect:["Reading a variable",
"Read a variable"],variable_delete:["Removing a variable","Removed a variable"],settings_update:["Changing game settings","Changed game settings"],engine_field_update:["Tuning the engine","Tuned the e\
ngine"],engine_field_inspect:["Reading engine settings","Read engine settings"],tilemap_atlas_create:["Making a tile set","Made a tile set"],tilemap_create:["Building the map","Built the map"],tilemap_edit:[
"Editing the map","Edited the map"],tilemap_compile:["Compiling the map","Compiled the map"],tilemap_inspect:["Checking the map","Checked the map"],world_dependencies:["Tracing how scenes connect","Tr\
aced how scenes connect"],rom_build:["Building the game","Built the game"],rom_inspect:["Checking the ROM","Checked the ROM"],web_build:["Building the playable copy","Built the playable copy"],web_preview:[
"Getting the player ready","Got the player ready"],web_preview_close:["Closing the player","Closed the player"],present_game:["Handing you the game","Handed you the game"],emulator_run:["Starting the \
emulator","Started the emulator"],emulator_replay:["Replaying the playtest","Replayed the playtest"],emulator_step:["Playing the game","Played the game"],emulator_observe:["Looking at the screen","Loo\
ked at the screen"],emulator_inspect:["Reading the game’s memory","Read the game’s memory"],emulator_audio:["Checking game audio","Checked game audio"],emulator_debug:["Checking the game state","C\
hecked the game state"],emulator_checkpoint:["Saving a checkpoint","Saved a checkpoint"],emulator_clip:["Recording a clip","Recorded a clip"],emulator_review:["Reviewing the playtest","Reviewed the pl\
aytest"],emulator_recording:["Saving the recording","Saved the recording"],emulator_status:["Checking the emulator","Checked the emulator"],emulator_close:["Closing the emulator","Closed the emulator"],
toolchain_prepare:["Installing the toolchain","Installed the toolchain"],toolchain_doctor:["Checking the toolchain","Checked the toolchain"],studio_device_cli:["Setting up the Chromatic tools","Set up\
 the Chromatic tools"],game_info:["Writing the game card","Wrote the game card"],playtest:["Running the test plan","Ran the test plan"],game_publish:["Working with GitHub","Worked with GitHub"],device:[
"Checking the Chromatic","Checked the Chromatic"],device_capture:["Opening the Chromatic feed","Opened the Chromatic feed"],play:["Streaming to the Chromatic","Streamed to the Chromatic"],flash:["Writ\
ing the cartridge","Wrote the cartridge"],setup:["Setting up the Chromatic","Set up the Chromatic"],skill_view:o(e=>[`Reading the ${lh(e)} guide`,`Read the ${lh(e)} guide`],"skill_view"),terminal:["Ru\
nning a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:$d("Writing","Wrote"),patch:$d("Editing","Edited"),read_file:$d("Reading","Read"),search_files:["Searchi\
ng the files","Searched the files"],vision_analyze:o(e=>{let t=wt(e?.image_url)||"an image";return[`Looking at ${t}`,`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the \
web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:["Handing a task to a helper","A helper finished a task"],image_generate:[
"Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you\
 ${t===1?"a question":`${t} questions`}`]},"clarify")},Ha=new Set(["tool_describe","tool_search","todo","memory","skill_manage","skills_list","session_search","tool_call","session_status","build_repor\
t","plan_ask","plan_review","plan_progress"]),Wd=new Set(["rom_build","web_build","web_preview","present_game"]),ot=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function st(e){let t=ot(e.
name),n=fA[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}
o(st,"stepWords");function ch(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;if(ot(e.name)==="terminal"&&e.args?.command)return e.args.command.
split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(ch,"stepDetail");function dh(e,t){return typeof e!="string"||!/\.(png|gif|jpe?g|webp)$/i.test(e)?null:Qo(e)?e.replace(/^file:\/\//,
""):Vo(t,e)}o(dh,"imagePath");function ph(e,t){return e.state!=="done"||!ot(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>dh(n,t)).filter(n=>n&&tr(n)==="Playtest frame")}o(ph,"capture\
dFrames");function uh(e,t){let n=[],r=o(s=>{let i=dh(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);
for(let s of e.info?.assetPaths??[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(uh,"stepImages");function tr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.
test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(tr,"ass\
etKind");var hA=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function mh(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(hA)){let i=s[2].trim().replace(/^file:\/\//,""),l=Qo(i)?
i:Vo(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(mh,"replySegments");function si(e,t){return e.flatMap(n=>mh(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:tr(r.path),step:"In th\
e reply",at:n.at??null})))}o(si,"replyAssets");function gA({asset:e,line:t,onOpen:n,featured:r}){let s=_o(),{state:i,code:l,asset:c}=Kr(e.path,e.version);if(i==="none")return js?a(js,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Cn,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(gA,"ReplyImage");var Zt=xr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=mh(e.text,t),i=si(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(m=>m.path===c.path),u=a(gA,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(js?a(js,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Mr=qt({aside:null,quiet:!1,tail:null}),ii=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],Rn=Object.fromEntries(ii),co=["style","title","cover"],Ya="Approved: ",bA=new RegExp(`^${Ya}(${ii.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),fh=o(e=>bA.test(e),"isApproval");function hh(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(hh,"planStep");var gh=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function nr(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(nr,"deriveTurns");function po(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(N=>N.kind==="clarify");for(let N of e.items)if((N.
kind==="assistant"||N.kind==="thought")&&!N.held&&N.text.trim())n.push({type:N.kind==="thought"?"thought":"text",item:N});else if(N.kind==="tools")for(let C of N.tools){let P=ot(C.name),k=P==="build_r\
eport"&&C.state!=="failed"?C.info?.report??C.report:null;k&&(l=k,c=C.info?.reportedAt??C.finishedAt??C.startedAt??null),!Ha.has(P)&&!(P==="clarify"&&d)&&n.push({type:"step",tool:C})}else N.kind==="cla\
rify"||N.kind==="approval"?N.answered?n.push({type:"asked",item:N}):r.push(N):N.kind==="error"?s.push(N):N.kind==="end"&&(i=N);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
N=>N.type!=="text"),h=u===-1||u>=p?p:u,m=Math.max(h,n.slice(0,p).findLastIndex(N=>N.type!=="text")+1),g=n.slice(0,h),b=n.slice(m,p),y=[...n.slice(h,m),...n.slice(p)].map(N=>N.type==="text"?{type:"note",
item:N.item}:N),x=y.filter(N=>N.type==="step").map(N=>N.tool),A=[],w=[];for(let N of x){let C=ph(N,t),P=new Map;for(let k of uh(N,t)){let E=A.findIndex(B=>B.path===k),T=yA.test(ot(N.name))&&(E===-1||A[E].
looked);E!==-1&&A.splice(E,1);let M={path:k,version:N.id,kind:tr(k),step:st(N)[1],at:N.startedAt??null,looked:T};A.push(M),P.set(k,M),!C.length&&!T&&M.kind==="Playtest frame"&&w.push(M)}for(let k of C)
w.push(P.get(k))}let v=x.filter(N=>Wd.has(ot(N.name))),S=v[v.length-1]??null,K=[...x].reverse().find(N=>ot(N.name)==="present_game"&&N.state==="done")??null;return{intro:g.map(N=>N.item),outro:b.map(N=>N.
item),replies:n.filter(N=>N.type==="text").map(N=>N.item),entries:y,steps:x,prompts:r,errors:s,end:i,assets:A,frames:w,built:v.some(N=>N.state==="done"),buildFailed:S?.state==="failed"?S.info?.error??
"The build failed.":null,buildState:Hd(qd(e)),report:l,reportAt:c,note:K?.info?.note??null,unfinished:bd(l?.unfinished,K?.info?.unfinished),running:x.find(N=>N.state==="running")??null}}o(po,"turnPart\
s");var xA=new Set(["rom_build","web_build"]);function qd(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)xA.has(ot(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(qd,"lastCompile");function Hd(e){return e?e.state==="done"?"built":e.state:null}o(Hd,"compileState");function bh(e){return ot(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(bh,"isGameBuild");function Qa(e){let t=[];return e.forEach((n,r)=>{let s=qd(n),i=Hd(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind===
"tools")for(let g of m.tools){ot(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:ot(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])tr(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=fh(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!bd(l?.unfinished,c),buildRef:bh(s)?s.info?.buildRef??
null:null,resultCall:bh(s)?s.resultCall??null:null,thumb:p})}),t}o(Qa,"buildHistory");function xh(e){let t=Hd(qd(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Wd.has(ot(r.name))))}o(xh,"turnBuilt");var yA=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Va(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of si(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Va,"madeAssets");function yh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(yh,"ago");function en(e,t=1e3){let[n,
r]=R(()=>Date.now());return D(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(en,"useNow");function Zo(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(Zo,"spanWords");function es(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(es,"clock");function Mn(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(Mn,"timeOfDa\
y");var wA={failed:"error",stopped:"debug-stop",unknown:"question"},vA=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),uo=xr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=st(t),d=t.state==="running",p=ch(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(j,{name:wA[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:ot(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(th,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Zo(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),vA);var AA=[],kA=[];function wh(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(uo,{assets:AA,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Zt,{featuredPaths:kA,item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Ha.has(ot(l.name))));return s(),n}o(wh,"workBlo\
cks");var EA=o(e=>e.name===Ar&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Ah=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(EA):[]),"spawnSteps"),Ja=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),vh=o((e,t)=>!!Ja(e)&&Ja(e).slice(0,400)===Ja(t).slice(0,400),"sameGoal");function kh(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Ja(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(kh,"helperOf");function SA(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(N=>N.index===g)??null,y=i?.results.find(N=>N.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,A=c[g]??"",w=o(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?vh(N.goal,A):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&vh(N.goal,A)),"matc\
hes"),v=b?null:t.find(N=>!n.has(N.id)&&w(N))??null;v&&n.add(v.id);let S=i?Na(s,i,g):null,K={delegationId:p,callId:u,index:g,goal:A};h.push(kh(`${e.id}:${g}`,g,A,{found:v,task:S,result:y,id:x,origin:K,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(SA,"spawnHelpers");function KA(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(KA,"noticedHelper");function NA(e){let t=e.flatMap(Ah).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(NA,"namedIds");function Xa(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:NA(e),notices:Ka(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=Ah(d).reverse().map(u=>SA(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>kh(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:KA(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(m=>m.stepId),notice:h})}return c}o(
Xa,"helperGroups");var CA=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Za(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&CA(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Za,"findHelper");function Eh(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(Eh,
"withoutHelperSteps");var BA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
name:"Fireworks AI",light:"fireworks.svg",dark:"fireworks.svg",source:"https://fireworks.ai/icon.svg"},openrouter:{name:"OpenRouter",light:"openrouter.svg",dark:"openrouter-dark.svg",source:"https://o\
penrouter.ai/brand"},novita:{name:"Novita AI",light:"novita.svg",dark:"novita.svg",plate:"dark",source:"https://novita.ai/logo/logo_small.svg"},lmstudio:{name:"LM Studio",light:"lmstudio.png",dark:"lm\
studio.png",source:"https://lmstudio.ai/brand"},anthropic:{name:"Anthropic",light:"anthropic.svg",dark:"anthropic-dark.svg",source:"https://www.anthropic.com/press-kit"},claude:{name:"Claude",light:"c\
laude.png",dark:"claude.png",source:"https://www.anthropic.com/press-kit"},openai:{name:"OpenAI",light:"openai.png",dark:"openai-dark.png",source:"https://openai.com/brand/"},xai:{name:"xAI (Grok)",light:"\
xai.svg",dark:"xai-dark.svg",source:"https://x.ai/legal/brand-guidelines"},qwen:{name:"Qwen",light:"qwen.svg",dark:"qwen.svg",plate:"dark",source:"https://github.com/QwenLM/qwen-code"},alibabacloud:{name:"\
Alibaba Cloud",light:"alibabacloud.png",dark:"alibabacloud.png",source:"https://www.alibabacloud.com/"},xiaomimimo:{name:"Xiaomi MiMo",light:"xiaomimimo.png",dark:"xiaomimimo.png",source:"https://plat\
form.xiaomimimo.com/"},tencentcloud:{name:"Tencent Cloud",light:"tencentcloud.png",dark:"tencentcloud.png",source:"https://cloud.tencent.com/"},nvidia:{name:"NVIDIA",light:"nvidia.png",dark:"nvidia.pn\
g",source:"https://www.nvidia.com/"},huggingface:{name:"Hugging Face",light:"huggingface.png",dark:"huggingface.png",source:"https://huggingface.co/brand"},gemini:{name:"Google AI Studio",light:"gemin\
i.png",dark:"gemini.png",source:"https://aistudio.google.com/"},vertexai:{name:"Google Cloud Vertex AI",light:"vertexai.png",dark:"vertexai.png",source:"https://cloud.google.com/icons"},deepseek:{name:"\
DeepSeek",light:"deepseek.png",dark:"deepseek.png",source:"https://github.com/deepseek-ai/awesome-deepseek-integration/tree/main/docs/_logo%20svg"},zai:{name:"Z.AI",light:"zai.png",dark:"zai.png",source:"\
https://z.ai/"},kimi:{name:"Kimi (Moonshot AI)",light:"kimi.png",dark:"kimi-dark.png",source:"https://moonshotai.github.io/Branding-Guide/scenarios/04-k-only/"},stepfun:{name:"StepFun",light:"stepfun.\
svg",dark:"stepfun.svg",plate:"light",source:"https://www.stepfun.com/"},minimax:{name:"MiniMax",light:"minimax.png",dark:"minimax.png",source:"https://agent.minimax.io/"},ollama:{name:"Ollama",light:"\
ollama.png",dark:"ollama.png",source:"https://ollama.com/"},arcee:{name:"Arcee AI",light:"arcee.svg",dark:"arcee.svg",source:"https://www.arcee.ai/"},gmi:{name:"GMI Cloud",light:"gmi.png",dark:"gmi.pn\
g",source:"https://www.gmicloud.ai/"},kilocode:{name:"Kilo Code",light:"kilocode.svg",dark:"kilocode.svg",source:"https://kilo.ai/"},opencode:{name:"OpenCode",light:"opencode.png",dark:"opencode-dark.\
png",source:"https://opencode.ai/brand"},bedrock:{name:"Amazon Bedrock",light:"bedrock.png",dark:"bedrock.png",source:"https://aws.amazon.com/architecture/icons/"},azurefoundry:{name:"Microsoft Foundr\
y",light:"azurefoundry.png",dark:"azurefoundry.png",source:"https://learn.microsoft.com/en-us/azure/architecture/icons/"},vercel:{name:"Vercel",light:"vercel.svg",dark:"vercel-dark.svg",source:"https:\
//vercel.com/geist/brands"},actual:{name:"Actual",light:"actual.png",dark:"actual-dark.png",source:"https://actual.inc/favicon.svg"},commandcode:{name:"Command Code",light:"commandcode.png",dark:"comm\
andcode.png",source:"https://commandcode.ai/brand"},deepinfra:{name:"DeepInfra",light:"deepinfra.png",dark:"deepinfra.png",source:"https://deepinfra.com/media-center"},meta:{name:"Meta",light:"meta.pn\
g",dark:"meta.png",source:"https://dev.meta.ai/"},nebius:{name:"Nebius",light:"nebius.png",dark:"nebius.png",source:"https://nebius.com/"},ramp:{name:"Ramp",light:"ramp.png",dark:"ramp.png",source:"ht\
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},RA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},MA=new Map(Object.entries(RA).flatMap(([e,t])=>t.map(n=>[n,e]))),Sh=o(e=>BA[MA.get(String(e??"").toLowerCase())]??null,"providerBrand");var TA=[`${U}-session`,"page-art"];function mo(e=null){let{data:t}=be({queryKey:TA,queryFn:o(()=>e(Mm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(mo,"usePageArt");function el(e){let t=mo()?.logos,n=Sh(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(el,"useProvider\
Logo");function jt({slug:e,letters:t,className:n,fallback:r}){let s=el(e),i=Hu().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(jt,"ProviderMark");var Kh=5e3,Nh="modelCatalogs",PA=4,Yd=new Map,Qd=null,ai=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),tl=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Vd=o((e,t)=>tl(e).find(n=>n?.slug===
t.slug),"rowOf");function Ch(e){Qd=e??null,Yd.clear()}o(Ch,"keepCatalogs");function Bh(){let e=Ue(Qd,Nh);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Bh,"saved");var Rh=o(e=>Yd.get(e)??{providers:Bh().
find(([t])=>t===e)?.[1]},"settledOn");function Mh(e,t){let n=ai(e),r=ai(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Mh,"keepListed");function _A(e,t){let n=Rh(e),r=tl(t).map(s=>s.total_models>ai(s).length?Mh(Vd(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Yd.set(e,{providers:r}),Ne(Qd,Nh,[...Bh().filter(([s])=>s!==e).slice(1-PA),[e,r]])}o(_A,"settle");var IA=o((e,t)=>tl(
t).length?{...t,providers:t.providers.map(n=>Mh(Vd(e,n),n))}:t,"keepModels"),DA=o((e,t)=>tl(t).some(n=>ai(Vd(e,n)).some(r=>!ai(n).includes(r))),"leavesOut");function li(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Rh(l),since:null},u=await r(),h=p.since!==null,m=h&&c-p.
since<Kh;return h&&!m&&!DA(p.first,u)?(s?.promise===i&&_A(l,u),{answer:u,source:l,since:null}):{answer:IA(p.answer,u),source:l,since:m?p.since:Date.now(),first:m?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Kh:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(li,"catalogRead");var Th=o(()=>mt()?.route?.connectionId??Lo(),"answering");function Tr(e,t=!0,n={}){let r=Z(I.state.gateway),s=Th(),i=li(_e(),[U,"models",s,e??"profile"],()=>s,()=>$e("model.options",e?{session_id:e}:{},
3e4));return be({...i,queryFn:o(l=>Ws(l,()=>Th()===s,i.queryFn),"queryFn"),enabled:t&&r==="open",staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,...n})}o(Tr,"useModelOptions");var OA=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function GA(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return OA.find(([l])=>l.test(i))?.[1]??null}o(GA,"helperProvider");var FA=o(()=>null,"NO\
NE"),ci=qt(FA);function nl(e){let n=Tr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return ce(()=>{let i={model:r,provider:s};return l=>GA(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(nl,"useHelperProviders");var Ph=o(e=>ze(ci)(e),"useHelperProvider");function fo({status:e,model:t=null}){let n=Ph(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(jt,{className:"cs-b-hp-logo",slug:n,fallback:a(j,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(fo,"HelperAvatar");var _h="buildHelperWidth",rl=320,Gh=420,Ih=16,Dh=o(e=>Number.isInteger(e)&&e>=rl?e:null,"saved"),Oh=o((e,t)=>Math.round(Math.max(rl,Math.min(e,t-Gh))),"fitWidth");function Fh(e){let[t,n]=R(()=>Dh(Ue(e,
_h))),r=ge((s,i=!0)=>{let l=Dh(s);n(l),i&&Ne(e,_h,l)},[]);return[t,r]}o(Fh,"useHelperWidth");var Lh=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function LA(e){let[t,n]=R({now:null,max:null});return he(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let d=Math.round(s.getBoundingClientRect().width),p=Math.max(rl,i.clientWidth-Gh);n(u=>u.now===d&&u.max===p?
u:{now:d,max:p})},"read");if(l(),typeof ResizeObserver!="function")return;let c=new ResizeObserver(l);return c.observe(s),c.observe(i),()=>c.disconnect()},[]),t}o(LA,"useBounds");function jh({width:e,
onWidth:t}){let n=G(null),r=G(null),[s,i]=R(!1),l=LA(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs\
-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"measure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.
max??void 0,"aria-valuemin":rl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"true":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(
p=>{let u=p.key==="ArrowLeft"?Ih:p.key==="ArrowRight"?-Ih:0;if(u&&!r.current){p.preventDefault();let{room:h,width:m}=d(p.currentTarget),g=Oh(m+u,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===
0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&
(u.last=Oh(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),onPointerUp:c,onPointerCancel:c})}o(jh,"PanelEdge");var ol={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function zh({name:e,text:t},n){let r=st({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(wt(t))?`${r} · ${t}`:r}o(zh,"toolLine");function Uh(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?zh(t,!t.done):t?.text??""}o(Uh,"helperLine");function $h(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>zh(n,t&&r===e.tail.length-1))}o($h,"helperTail");function rr(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(rr,"helperElapsed");function Wh(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>rr(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&rr(l,t)!=null?l.startedAt+rr(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(Wh,"groupElapsed");var Pr=o(e=>e==null?"":Zo(e),"elapsedWords");var jA=2500,zA=10,UA=[];function $A(e,t,n,r){let[s,i]=R([]);return D(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let m=0;m<zA;m++){let g=await Tf(e,n,d);if(l)return;if(g&&
typeof g.available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(m){h=!de(m).notLoaded}!l&&r&&h&&(c=setTimeout(
u,jA))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o($A,"useHelperTranscript");function qh({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=ze(Lt),l=e?.items,c=e?.helpers,d=ce(()=>nr(
l??[]),[l]),p=ce(()=>Za(Xa(d,c),n),[d,c,n]),u=p?.status==="working",h=en(u),m=nl(e),g=$A(t,e?.runtime??null,p?.id??null,u),b=ce(()=>Xn(g,u).filter(v=>v.kind!=="user"),[g,u]),y=G(null),x=G(!0);if(he(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),D(()=>{p||Pa()},[p]),!p)return null;let A=ol[p.status],w=Pr(rr(p,h));return a(ci.Provider,{value:m,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(jh,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(fo,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${Xe(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Pa,type:"button",children:a(j,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
v=>{let S=v.currentTarget;x.current=S.scrollHeight-S.scrollTop-S.clientHeight<48},"onScroll"),ref:y,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...wh(b,i),!u&&p.summary&&!b.some(v=>v.kind==="assistant")?a(Zt,{featuredPaths:UA,item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(fo,{model:p.model,status:p.status}),a("span",{children:[A,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(L,{onClick:o(()=>{Da(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(L,{onClick:Pa,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(qh,"HelperPanel");var Yh="buildModel",Jd=fe({saves:0,unsaved:null});function WA(e){let t=Ue(e,Yh);return t&&typeof t=="object"?t:{}}o(WA,"saved");function qA(e,t){Jd.set({saves:Jd.get().saves+1,unsaved:Ne(e,Yh,t)?null:
t})}o(qA,"save");var HA=o((e,t)=>!e||!Cr(e)&&Br(e).some(([n])=>n===t),"effortAllowed");function Hh({effort:e,...t},n){return e&&HA(n,e)?{...t,effort:e}:t}o(Hh,"withEffort");var sl=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),il=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Xd=o((e,t,n)=>il(e,t)?.capabilities?.[n]??null,"modelCaps"),al=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function Zd(e,t){let{unsaved:n}=Z(Jd),r=Tr(null,t),s=n??WA(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=sl(r.data),c=Xd(l,i?.provider,i?.model),d=Hh({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!al(u,r)||qA(e,Hh(u,Xd(l,u.provider,u.model)))},"update"),r]}o(Zd,"useDraftPick");function ts(e){let[t,n,r]=Zd(e,!0),s=ce(
()=>sl(r.data),[r.data]),i=il(s,t.provider)?.slug??t.provider,l=Xd(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:qo(i,l),effortOpen:al(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,..._a(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(ts,"useNewChatModel");var zt="*starred",Tn=o((e,t)=>`${e}:${t}`,"starKey");function di(e,t,n,r){return ce(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||Xe(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===zt)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Tn(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(di,"useModelRows");function pi({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(zt,"Starred",a(j,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(jt,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
j,{name:"add",size:14})}):null]})}o(pi,"ProviderRail");function YA({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=Xe(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(j,{name:"check",size:11}):null}):null,a(jt,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(j,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(j,{name:i?"star-full":"star-empty",size:12})})]})}o(YA,"ModelRow");function ui({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:m,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(j,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&y&&!(p&&!c(y))&&(x.preventDefault(),h(y))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(A=>a(YA,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:h,onStar:m,row:A,starred:u.has(Tn(A.provider,A.model)),withProvider:b},Tn(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(ui,"ModelList");
var ns=o(e=>()=>{e(),I.navigate?.("/settings?tab=providers")},"connectProvider");var QA="Quicker replies. Uses more of your plan",VA={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1};function mi(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===t:n===0)?0:-1,onKeyDown:o(
i=>{let l=VA[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"onKeyDown")}}o(mi,"radioProp\
s");function Qh({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Cr(e),l=Br(e),c=Bn.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effort",children:[f("div",{className:"cs-b-mp-ehe\
ad",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:Xe(t.model).name}):null]}),a("div",{"aria-label":"Effort",className:"cs-b-mp-levels",role:"\
radiogroup",children:l.map(([d,p,u],h)=>f("button",{...mi(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&s(m),n||i),"aria-checked":t.effort===d,disabled:n||i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"\
radio",title:u,type:"button",children:[p,t.effort===d?a(j,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?[a("b",{children:"Fixed"},"b"),"This model h\
as a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Qh,"EffortColumn");function Vh({speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,
onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[["normal",!1,"Standard","Standard speed"],
["fast",!0,[a(j,{name:"zap",size:11},"zap"),"Fast"],QA]].map(([c,d,p,u],h)=>a("button",{...mi(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="fast"),s),"aria-checked":t===d,className:d?
"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),n?a("span",{className:"cs-b-mp-held",children:r?
"Switches after this turn":`Switches when ${re} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Providers":"Manage providers",a(j,{name:"chevron-right",
size:11},"go")]})]})}o(Vh,"SpeedBar");var JA=560,XA=500,ZA=440;function ek(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(ek,"panelArea");function ll(e){let[t,n]=R(()=>{let s=Ue(e,"buildModelStars",[]);return new Set(
Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Ne(e,"buildModelStars",[...i])},"toggle")]}o(ll,"useModelStars");function Jh({ctx:e,value:t,pending:n=null,waiting:r=!1,
confirm:s=null,options:i,onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:b=!1}){let[y,x]=R(!1),[A,w]=R(null),[v,S]=R(""),[K,N]=ll(e),C=G(null),
P=G(null),k=i?.data,E=ce(()=>sl(k),[k]),T=b?null:k,M={model:n?.model??t?.model??T?.model??null,provider:n?.provider??t?.provider??T?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??
!1},B=ce(()=>er(E),[E]),_=il(E,M.provider),F=_?.slug??M.provider,O=!!(k&&M.provider&&!_&&Array.isArray(k.providers)),q=_?.capabilities?.[M.model]??null,z=A===zt||E.find(ne=>ne.slug===A)?A:_?.slug??E[0]?.
slug??null,H=E.find(ne=>ne.slug===z)??null,$=v.trim().toLowerCase(),le=!$&&z===F&&qo(F,q),V=di(E,z,$,K),J=M.model?Xe(M.model).name:"Default model",[oe,we]=R(null),se=!!(oe&&oe.width<XA),Oe=!!(oe&&oe.width<
ZA);he(()=>{if(!y||!C.current?.getBoundingClientRect){we(null);return}let ne=o(()=>{if(!C.current)return null;let Ke=C.current.getBoundingClientRect().left,{start:Te,end:xe,clip:dt}=ek(C.current),rt=Math.
min(JA,xe-Te-24),Bt=Math.max(Te+12-Ke,Math.min(0,xe-12-Ke-rt));return we(gt=>gt&&gt.left===Bt&&gt.width===rt?gt:{left:Bt,width:rt}),dt},"measure"),Ge=ne(),ye=typeof ResizeObserver=="function"&&Ge?new ResizeObserver(
()=>ne()):null;return ye?.observe(Ge),window.addEventListener("resize",ne),()=>{ye?.disconnect(),window.removeEventListener("resize",ne)}},[y]),D(()=>{if(!y)return;S(""),w(null);let ne=o(()=>P.current?.
focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(ne):ne();let Ge=o(Ke=>{C.current&&!C.current.contains(Ke.target)&&x(!1)},"away"),ye=o(Ke=>{Ke.key==="Escape"&&(Ke.preventDefault(),
x(!1))},"key");return document.addEventListener("mousedown",Ge),window.addEventListener("keydown",ye),()=>{document.removeEventListener("mousedown",Ge),window.removeEventListener("keydown",ye)}},[y]),
D(()=>{s&&x(!0)},[s?.message]);let ae=o(ne=>{x(!1),!h&&(b||ne.model!==M.model||ne.provider!==F)&&l(_a(M.fast,ne),ne)},"choose"),Q=o(()=>x(!1),"close"),te=H?H.total_models??H.models.length:0,ue=$?null:
z===zt?[a("b",{children:"Starred"},"b"),se?null:a("span",{children:"· from every provider"},"n")]:H?[a("b",{title:H.name,children:H.name},"b"),a("span",{children:se?`· ${te}`:`· ${te} ${te===1?"mod\
el":"models"}`},"n")]:null,ke=$?"No model matches.":z===zt?"Star a model with its ☆ to keep it here.":!k&&!i?.isError?"Loading…":i?.isError?"Could not list the models.":"No provider is connected.";
return f("div",{className:"cs-b-mp",ref:C,children:[f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${O?" warn":""}`,disabled:h,onClick:o(()=>x(!y),"onClic\
k"),title:M.model?`${M.model} · ${_?.name??M.provider??""}`:"Model and effort",type:"button",children:[O?a(j,{name:"warning",size:12}):a(jt,{className:"cs-b-mp-mark",letters:B.get(_?.slug)??ah(F),slug:F}),
a("span",{className:"cs-b-mp-name",children:O?`${M.provider} is signed out`:J}),O?null:a("span",{className:"cs-b-mp-dot",children:"·"}),O?null:a("span",{className:"cs-b-mp-effortname",children:Rr(M.effort)}),
!O&&M.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(j,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${re}\
 finishes this turn`,children:"next message"}):null,a(j,{name:"chevron-down",size:11})]}),y?f("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${se?" narrow":""}${Oe?" tiny":""}`,
role:"dialog",style:oe?{left:oe.left,width:oe.width}:void 0,children:[s?f("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(L,{onClick:p,size:"sm",children:"\
Use it"}),a(L,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs-b-mp-body",children:[a(pi,{marks:B,onConnect:ns(Q),onTab:o(ne=>{w(ne),S("")},"onTab"),providers:E,
tab:$?null:z}),a(ui,{empty:ke,groups:V,head:ue,marks:B,onChoose:ae,onStar:o(ne=>N(Tn(ne.provider,ne.model)),"onStar"),placeholder:"Search models",query:v,search:P,setQuery:S,picked:o(ne=>ne.model===M.
model&&ne.provider===F,"picked"),stars:K,withProvider:!$&&z===zt}),a(Qh,{caps:q,disabled:h||m,narrow:se,onEffort:c,shown:M})]}),a(Vh,{disabled:h||!!s,fast:M.fast,held:r,narrow:se,onFast:o(ne=>d(ne,{model:M.
model,provider:M.provider}),"onFast"),onManage:ns(Q),speed:le})]}):null]})}o(Jh,"ModelPicker");function Xh({ctx:e,stored:t,chat:n,disabled:r}){let s=Tr(n?.runtime??null);return a(Jh,{ctx:e,confirm:n?.
pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Rf(t),"onCancelConfirm"),onConfirm:o(()=>{Jn(t,{confirmed:!0})},"onCon\
firm"),onEffort:o(i=>{Ia(t,{effort:i})},"onEffort"),onFast:o(i=>{Ia(t,{fast:i})},"onFast"),onPick:o((i,l)=>{Ia(t,{...i,fastOk:qo(l.provider,l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Xh,"C\
hatModelPicker");function ep({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Jh,{ctx:e,draft:!0,disabled:i,effortLocked:!al(t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(
l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(ep,"DraftModelPicker");var tp=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function fi(e){return`Build ${tp(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(fi,"buildPrompt");var rs={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function hi({ctx:e,href:t,children:n,variant:r="link"}){return f(L,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(j,{name:"link-external",size:12})]})}o(hi,"ExternalLink");function Zh({command:e}){return f("div",{style:{...ld.row,gap:4},children:[a("code",{className:"font-mono",style:ld.code,children:e}),
a(ea,{appearance:"icon",label:"Copy command",text:e})]})}o(Zh,"CommandLine");async function Pn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
I.notify({kind:"info",message:s?n:t})}}o(Pn,"revealOrCopy");function eg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(hi,{ctx:e,href:rs.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(eg,"Footer");function cl({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(cl,"PageHead");function os({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=R(!1);return a(yt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(L,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(j,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(os,"AsyncButton");function ft({children:e}){return a("p",{className:"cs-lede",children:e})}o(ft,"Lede");function _r({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(_r,
"Small");function tg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(tg,"Facts");var ng="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Le({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:ng,pathLength:100}),a("path",{className:"run",d:ng,pathLength:100})]}),a("span",{children:e})]})}
o(Le,"Working");function np(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(np,"playableSha");function tk(e){return e?.web?.buildId??np(e)}o(tk,"playableIdentity");function ss(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=tk(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(ss,"playableUpdate");function og(e,t){return t?.isError?de(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Ye(t.error,"run the player"):e?.
id===vt&&t?.data?.error?String(t.data.error):null}o(og,"playerFailure");function Ir({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||og(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(L,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(j,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Ir,"PlayerNotice");function rg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Le,{children:`Starting the player for ${e.title}…`})})}o(rg,"Starting");
var nk=8e3;function rk(e,t){let[n,r]=R(null);return D(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),nk);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(rk,"useFrameShown");function Dr({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let m=rk(c??null,s),g=null;if(e){let b=n?.data;og(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(ft,{children:b.error}),kt(e)?null:a(os,{icon:"comme\
nt-discussion",run:o(()=>kn(p,e,fi(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[m?null:a(rg,{game:e},"starting"),a(Uu,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(rg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Le,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}o(Dr,"PlayerStage");function is({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(ft,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(L,{onClick:t,size:"sm",variant:"default",children:[a(j,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(is,"PlayerAway");var sg=0,gi=qt(!0),as=qt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),ig=fe(null),lg=fe(null),cg=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function ok(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||I.state.gateway.get()!=="open"||!t.isActive()||cg(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?I.requestProfile(i.route,qn,c,d):I.request(qn,c,d),"queryFn")}).catch(
()=>{})}o(ok,"recoverOpen");function dg(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[U,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:cg(l)+ +(l.state.fetchStatus!=="idle")}]));lg.set({target:t,isCurrent:n,attempts:i})}
o(dg,"recoverPlayerOpens");function ag(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(ag,"unavailable");function ls({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=ze(gi)&&d,h=_e(),m=Z(lg);Z(I.state.connectionId??ig),Z(I.state.profile??ig);let g=Ie(),[b,y]=R(null),[x,A]=R(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:ag(s,null),key:++sg})),
[w,v]=R(null),S=b?.key===x.key?b:null,K=ag(s,S),N=l&&u?ss(s,S):null,P=x.visit!==g&&(!S||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==
K||N&&N!==x.build,k=P&&r&&!!S&&w!==x.key,E=P&&!k?{target:c,visit:g,id:t,reload:n,enabled:r,empty:K,build:N,key:++sg}:x;E!==x&&A(E),D(()=>{k&&ya(()=>v(x.key))},[k,x.key,c,t,n,N]);let T=ce(()=>[U,"playe\
r",...e?[e]:[],E.id,E.reload,E.key],[e,E]),M=be({queryKey:T,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:B,buildId:_,romSha256:F,builtAt:O}=M.data??
{};return D(()=>{if(!r||!u||!m)return;let q=h.getQueryCache().find({queryKey:T,exact:!0}),z=m.attempts.get(q);z&&(m.attempts.delete(q),ok(h,q,E.id,z,m))},[r,u,m,h,T,E.id]),D(()=>{r&&B&&y({key:E.key,url:B,
buildId:_,romSha256:F,builtAt:O})},[E.key,r,B,_,F,O]),{player:M,opened:`${E.target}:${E.id}:${E.reload}`}}o(ls,"usePlayerQuery");var sk={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function rp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(rp,"targetKind");function dl(e,t){let n=rp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":sk[n]??"Part of the screen"}o(dl,"targetLabel");function pg(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(pg,"targetRect");async function cs(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await at(ym,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Ye(n,"save screenshots")}}}o(cs,"saveCapture");function ik(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(ik,"annotationText");async function pl(e,t,n,r=()=>!0){if(!t||kt(t)||!r())return;let{path:s,failure:i}=await cs(t,typeof n.image=="string"?n.image:"");r()&&(await kn(e,t,ik(t,n,s),r),i&&I.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(pl,"annotateGame");async function ul(e,t,n,r=()=>!0){if(!t||kt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await cs(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await kn(e,t,c,r),l&&I.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(ul,"askAboutGame");function ug(e){let[t,n]=R({}),r=e.frame.annotating;return D(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:ge((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(et.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(et.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(et.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(et.MARK_REMOVE,{id:s}),"remove")}}o(ug,"useA\
nnotate");function mg(e){let t=pg(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(mg,"markPosition");function ak(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${rp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(ak,"markDetail");async function fg({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){I.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await cs(t,d.image)),!!l())){if(!i()){c(u);return}lk({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(fg,"sendMarks");function lk({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${dl(u.
name,u.role)}`,image:u.image,detail:ak(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);qa(e,d,p),l&&I.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(lk,"attachMarks");var hg={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function or(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):hg[e.key]&&r.length?r[(s+hg[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(or,"moveFocus");var gg="[role^=menuitem]";function op({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=R(!1),d=G(null),p=G(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return D(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),m=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(gg)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",m,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(j,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):or(h,h.currentTarget,gg),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(j,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(j,{name:"check",size:12}):null]},h.id))}):null]})}o(op,"BarMe\
nu");var _n=Object.freeze(["fit",2,3,4]),ds=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),ck=o(e=>({width:dd*e,height:lf*e}),"screenAt"),dk=o(e=>{let t=dd*e/df;return{width:t,height:t/cf}},"deviceAt");function pk(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(pk,"largestStep");function bg(e,t,n){let r=e==="device"?dk:ck,s=pk(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:_n.filter(l=>l==="fit"||l<=s)}}o(bg,"playerSize");function lt({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(j,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(lt,"BarButton");function uk({scale:e,fits:t,onScale:n}){
return a("span",{"aria-label":"Size",className:"cs-ip-seg",onKeyDown:o(s=>{let i=or(s,s.currentTarget,"[role=radio]");i&&n(_n[Number(i.dataset.index)])},"pick"),role:"radiogroup",children:_n.map((s,i)=>a(
"button",{"aria-checked":s===e,"data-index":i,disabled:!t.includes(s),onClick:o(()=>n(s),"onClick"),role:"radio",tabIndex:s===e?0:-1,title:s==="fit"?"As big as fits, in whole steps":`${s} times the Ga\
me Boy screen`,type:"button",children:ds(s)},String(s)))})}o(uk,"ScalePicker");function xg({title:e,hint:t,prefs:n,setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,panelToggle:p,onAnnotate:u,onShot:h,
onMore:m,onFull:g,onClose:b}){let y=s.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:`\
Playing ${e}`}),a("span",{className:"cs-faint cs-ip-hint",children:t}),a("span",{className:"cs-grow"}),n.view==="device"?y?a(op,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,
checked:x.id===y.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:y.name}):null:a(uk,{fits:l,onScale:o(x=>r({scale:x}),"onScale"),scale:n.scale}),a(lt,{icon:"device-mobile",label:"\
Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device",text:"Chromatic"}),p,a("span",{className:"cs-ip-sep"}),a(lt,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${re}`,onClick:u,text:"Annotate"}),a(lt,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(
()=>c.press("sound"),"onClick")}),a(lt,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(lt,{disabled:!d,icon:"devic\
e-camera",label:"Screenshot into the game's captures",onClick:h}),a(op,{disabled:!d,icon:"ellipsis",items:[{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"d\
ebug-stop":"record",label:c.recording?"Stop recording":"Record a video"}],label:"More",onPick:m}),a(lt,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(lt,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(xg,"ControlBar");function yg({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(j,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(lt,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(lt,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(yg,"AnnotateBar");function mk({mark:e,onColor:t}){let n=G(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(mk,"Colors");function fk({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:dl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:mg(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(j,{name:"close",size:12})})]}),e.colors?.length?
a(mk,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(fk,"MarkCard");function wg({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(fk,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${re}. Change its colours here to try them on the frozen frame.`})]})}o(
wg,"AnnotatePanel");var hk=[["← ↑ ↓ →","move"],["Z","A"],["X","B"],["Enter","Start"],["P","Select"]];function fl({className:e="cs-ip-keys"}){return a("div",{className:e,children:hk.map(([t,n])=>f("span",{children:[
a("kbd",{children:t}),` ${n}`]},n))})}o(fl,"KeyHints");var gk={untested:`${re} didn’t test this`,review:"Needs your review",failed:`Failed in ${re}’s test`,reported:`Reported · ${re} is on it`};function bk({
item:e,build:t,asking:n,onToggle:r,onWorked:s,onWrong:i}){let l=e.state==="fixed"?`Fixed in #${t} · check it again`:gk[e.state];return f("li",{className:"cs-ip-check","data-state":e.state,children:[f(
"label",{children:[a("input",{checked:e.state==="done",disabled:e.state==="reported",onChange:o(c=>r(e,c.target.checked),"onChange"),type:"checkbox"}),f("span",{children:[a("span",{className:"cs-ip-ch\
eck-text",children:e.text}),l?a("em",{children:l}):null]})]}),n?f("div",{className:"cs-ip-ask",role:"group","aria-label":`What happened with ${e.text}`,children:[a("span",{children:"What happened?"}),
f("div",{className:"cs-row",children:[a(lt,{icon:"check",label:"It worked",onClick:o(()=>s(e),"onClick"),text:"It worked"}),a(lt,{icon:"comment-discussion",label:`Something's wrong: tell ${re}`,onClick:o(
()=>i(e),"onClick"),primary:!0,text:"Something’s wrong"})]})]}):null]})}o(bk,"CheckItem");var xk=new Set(["untested","review","failed","fixed"]);function yk({playtest:e,build:t,onWrong:n}){let[r,s]=R(
null),i=o((l,c)=>{c&&xk.has(l.state)?s(r===l.key?null:l.key):e.tick(l.key,c)},"toggle");return a("ul",{className:"cs-ip-checks",children:e.items.map(l=>a(bk,{asking:r===l.key,build:t,item:l,onToggle:i,
onWorked:o(c=>{s(null),e.tick(c.key,!0)},"onWorked"),onWrong:o(c=>{s(null),n(c)},"onWrong")},l.key))})}o(yk,"Checklist");function wk({ready:e,onAsk:t,onAnnotate:n,onShot:r}){return f("div",{className:"\
cs-row cs-ip-moment",children:[a(lt,{disabled:!e,icon:"comment-discussion",label:`Ask ${re} about what the game shows now`,onClick:t,primary:!0,text:`Ask ${re}`}),a(lt,{disabled:!e,icon:"inspect",label:"\
Annotate",onClick:n,text:"Annotate"}),a(lt,{disabled:!e,icon:"device-camera",label:"Screenshot",onClick:r})]})}o(wk,"Moment");var ml=o(({children:e,extra:t=null})=>f("div",{className:"cs-ip-sh",children:[
a("span",{children:e}),t]}),"Heading");function vg({layout:e,note:t,playtest:n,build:r,ready:s,onWrong:i,onAsk:l,onAnnotate:c,onShot:d}){let[p,u]=R(n.items.length?"try":t?"note":"controls"),h=_o(),{done:m,
total:g}=n.counts,b={note:t?f("div",{className:"cs-ip-sec",children:[e==="side"?a(ml,{children:`${re}’s note`}):null,a("p",{className:"cs-ip-note",children:t})]}):null,try:g?f("div",{className:"cs-i\
p-sec",children:[e==="side"?a(ml,{extra:a("b",{className:"cs-ip-count",children:`${m}/${g}`}),children:"Try this"}):null,a(yk,{build:r,onWrong:i,playtest:n})]}):null,controls:f("div",{className:"cs-ip\
-sec",children:[e==="side"?a(ml,{children:"Controls"}):null,a(fl,{className:"cs-ip-keys stacked"})]})},y=f("div",{className:"cs-ip-sec",children:[e==="side"?a(ml,{children:"This moment"}):null,a(wk,{onAnnotate:c,
onAsk:l,onShot:d,ready:s})]});if(e==="side")return f("aside",{"aria-label":"Play-test",className:"cs-ip-panel",children:[b.note,b.try,b.controls,y]});let x=[["try",g?`Try this · ${m}/${g}`:null],["no\
te",t?"Note":null],["controls","Controls"]].filter(([,w])=>w),A=b[p]?p:x[0][0];return f("div",{"aria-label":"Play-test",className:"cs-ip-panel tabs",children:[a("div",{"aria-label":"Play-test",className:"\
cs-ip-tabs",onKeyDown:o(w=>{let v=or(w,w.currentTarget,"[role=tab]");v&&u(v.dataset.tab)},"onKeyDown"),role:"tablist",children:x.map(([w,v])=>a("button",{"aria-controls":`${h}-panel`,"aria-selected":w===
A,"data-tab":w,id:`${h}-${w}`,onClick:o(()=>u(w),"onClick"),role:"tab",tabIndex:w===A?0:-1,type:"button",children:v},w))}),a("div",{"aria-labelledby":`${h}-${A}`,id:`${h}-panel`,role:"tabpanel",children:b[A]}),
y]})}o(vg,"PlaytestPanel");function Ag({counts:e,onOpen:t}){let n=e.complete;return f("button",{"aria-label":"Open the play-test panel",className:"cs-ip-fold",onClick:t,type:"button",children:[a(j,{name:"\
checklist",size:14}),e.total?a("span",{className:n?"cs-ip-pill ok":"cs-ip-pill",children:n?"✓":String(e.left)}):null,a("span",{className:"cs-ip-vt",children:n?"All checked":e.total?`Play-test · ${e.
left} left`:"Play-test"})]})}o(Ag,"FoldedPanel");var Sg="inlinePlayer",kg={view:"screen",scale:"fit",finish:"",panel:!0},sp=fe(null);function Kg(e){let t={...kg,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:_n.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:kg.finish,panel:t.panel!==!1}}o(Kg,"clean");var Eg=o(e=>sp.get()??Kg(e.storage.get(Sg,null)),"current");function ps(e){
let t=Z(sp)??Eg(e),n=ge(r=>{let s=Kg({...Eg(e),...r});e.storage.set(Sg,s),sp.set(s)},[]);return[t,n]}o(ps,"usePlayerPrefs");async function Ng({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await cs(e,n);s()&&(i?qa(t,[{key:i,path:i,name:"this frame"}],r):($o(t,r),I.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(Ng,"attachFrame");async function Cg({bridge:e,game:t,stored:n,playtest:r,item:s,canUseBackend:i}){i()&&(r.report(s.key,s.text),await Ng({game:t,
stored:n,canUseBackend:i,image:await e.snap(),text:`When I tried “${s.text}”, `}))}o(Cg,"reportCheck");async function Bg({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await Ng({game:t,stored:n,
canUseBackend:r,image:await e.snap(),text:`About what ${t.title} shows here: `})}o(Bg,"askAboutMoment");var vk=12,Rg=o(e=>String(e).trim().toLowerCase(),"keyOf"),Ak={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},Mg={failed:0,untested:1,review:1,todo:2};function kk(e){
let t=o((s,i)=>(s??[]).map(l=>({key:Rg(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${Rg(s.id)}`,text:Xs(s),state:Ak[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>Mg[s.state]-Mg[i.state])}o(kk,"reportChecks");var ip=o(()=>({ticks:{},reported:{}}),"emptyBuild");function Tg(e,t,n={}){
let r=n[t]??ip(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":"fixed",from:Number(l)}));for(let l of kk(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.key]?"done":r.reported[l.
key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(Tg,"checklist");function Pg(e,t,n,r){let s=e[t]??ip(),i={...s.ticks};return r?i[n]=!0:delete i[n],Ig({...e,[t]:{...s,ticks:i}})}
o(Pg,"withTick");function _g(e,t,n,r){let s=e[t]??ip(),i={...s.ticks};return delete i[n],Ig({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(_g,"withReport");function Ig(e){let t=Object.keys(e).
map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,vk).map(n=>[n,e[n]]))}o(Ig,"trim");function Dg(e){let t=e.filter(r=>r.state==="done").length,n=e.filter(r=>r.state!=="done"&&r.state!==
"reported").length;return{done:t,total:e.length,left:n,complete:e.length>0&&t===e.length}}o(Dg,"progress");var Gg="playtest",Ek=40,Og=o(e=>{let t=e.storage.get(Gg,null);return t&&typeof t=="object"?t:{}},"readAll");function Fg(e,t,n,r){let[s,i]=R(()=>Og(e)[t]??{}),l=ge(d=>{let p=Og(e),u=d(p[t]??{}),h=Object.
entries(p).filter(([m])=>m!==t);e.storage.set(Gg,Object.fromEntries([...h.slice(-(Ek-1)),[t,u]])),i(u)},[t]),c=ce(()=>n?Tg(r,n,s):[],[r,n,s]);return{items:c,counts:Dg(c),tick:ge((d,p)=>l(u=>Pg(u,n,d,p)),
[l,n]),report:ge((d,p)=>l(u=>_g(u,n,d,p)),[l,n])}}o(Fg,"usePlaytest");var Sk=300,Kk=220,Nk=34,Ck=16,Bk=760,Rk=.74;function Mk(e){let[t,n]=R({width:0,height:typeof window>"u"?800:window.innerHeight});return he(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=typeof ResizeObserver=="function"?new ResizeObserver(s):null;return i?.observe(r),window.addEventListener("resize",s),s(),()=>{i?.disconnect(),window.removeEventListener(
"resize",s)}},[]),t}o(Mk,"useRoom");function Tk(e){let[t,n]=R(!1);return D(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscree\
nchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(Tk,"useFullScreen");function us({ctx:e,game:t,stored:n,note:r,report:s,build:i,onClose:l,onFrame:c}){let d=`build:${t.id}`,p=Z(
Ft),u=p===d,h=ze(fa);D(()=>{(p===null||p==="page")&&Yt(d)},[p,d]),D(()=>()=>En(d),[d]);let[m,g]=R(0),[b,y]=ps(e),x=h(),A=ze(gi)&&x,{key:w,canUseBackend:v}=ze(as),{player:S,opened:K}=ls({scope:"build",
id:t.id,reload:m,game:t,queryFn:ha(t.id,h),enabled:u,canRequest:x,followBuild:!0,target:w}),N=G(null),C=G(null),P=ge(Re=>{C.current=Re,c(Re)},[c]),k=G(null),E=`${K}:${S.data?.buildId??S.data?.romSha256}`,
T=u&&S.data?.url?`${E}:${S.data.url}`:null,M=G([]);D(()=>{let Re=M.current.filter(Pe=>Pe.frame===C.current);if(M.current=A?[]:Re,A)for(let Pe of Re)Pe.submit()},[T,A]);let B=wr({ctx:e,frameKey:T,frameRef:C,
scopeRef:N,visible:u}),_=ug(B),F=Fg(e,t.id,i?.n??null,s),{aside:O}=ze(Mr),[q,z]=R(()=>!O&&(F.counts.left>0||b.panel&&!F.counts.complete)),[H,$]=R(!1),le=Mk(N),V=Tk(k),J=_.active||q,oe=!!O&&!J,we=!oe&&
le.width>0&&le.width<Bk,se=F.counts.complete,Oe=G(b.panel);D(()=>{Oe.current!==b.panel&&(Oe.current=b.panel,z(b.panel))},[b.panel]),D(()=>{se&&z(!1)},[se]),D(()=>{if(!_.active)return;let Re=o(Pe=>{Pe.
key==="Escape"&&!Pe.target?.closest?.("textarea, input")&&_.cancel()},"escape");return window.addEventListener("keydown",Re),()=>window.removeEventListener("keydown",Re)},[_.active]);let ae=S.data?.skins??
[],Q=G(null),te=o(Re=>ae.some(Pe=>Pe.id===Re),"has"),ue=Q.current?.frame===T?Q.current.id:null,ke=te(b.finish)?b.finish:ue??S.data?.skin??"";te(ke)&&(Q.current={frame:T,id:ke});let ne=ce(()=>`view=${b.
view}&color=${ke}`,[T]),Ge=!!S.data?.url&&B.frame.ready,ye=o(()=>{B.send(et.VIEW,{view:b.view}),B.send(et.FINISH,{id:ke})},"sync");D(()=>{Ge&&ye()},[Ge,b.view,ke]);let Ke=oe?Kk:we?0:J?Sk:Nk,Te=V?{width:screen.
width,height:screen.height}:{width:Math.max(160,le.width-Ke-2*Ck),height:Math.max(144,Math.round(le.height*Rk))},xe=bg(b.view,b.scale,Te);D(()=>{oe&&N.current?.scrollIntoView?.({block:"end"})},[oe,xe.
height]);let dt=o(()=>{z(!q),y({panel:!q})},"togglePanel"),rt={onAsk:o(()=>{Bg({bridge:B,game:t,stored:n,canUseBackend:v})},"onAsk"),onAnnotate:_.start,onShot:o(()=>B.press("screenshot"),"onShot")},Bt=o(
async()=>{let Re=C.current;if(Re){$(!0);try{await fg({bridge:B,build:i?.n??null,game:t,notes:_.notes,stored:n,canUseBackend:v,sameFrame:o(()=>C.current===Re,"sameFrame"),defer:o(Pe=>M.current.push({frame:Re,
submit:Pe}),"defer")})}finally{$(!1)}}},"done"),gt=_.active?a(wg,{annotate:_,layout:we?"tabs":"side"}):q?a(vg,{...rt,build:i?.n??null,layout:we?"tabs":"side",note:r,onWrong:o(Re=>{Cg({bridge:B,game:t,
item:Re,playtest:F,stored:n,canUseBackend:v})},"onWrong"),playtest:F,ready:Ge}):oe?f("div",{className:"cs-ip-aside",children:[a(fl,{}),O]}):we?null:a(Ag,{counts:F.counts,onOpen:dt}),nn=_.active?a(yg,{
busy:H,count:_.marks.length,onCancel:_.cancel,onDone:o(()=>{Bt()},"onDone"),title:t.title}):a(xg,{...rt,fits:xe.fits,finish:ke,frame:B.frame,hint:B.focused?"keys go to the game":"click the game to pla\
y",onClose:l,onFull:o(()=>{k.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Re=>Re==="restart"?B.press("restart"):B.press("record-video"),"onMore"),panelToggle:a(lt,{icon:"checkli\
st",label:"Play-test panel",onClick:dt,pressed:q,text:"Play-test"}),prefs:b,ready:Ge,setPrefs:y,skins:ae,title:t.title}),rn=u?f("div",{className:"cs-ip-stage",children:[a(Ir,{game:t,onRefresh:o(()=>g(
Re=>Re+1),"onRefresh"),player:S,refreshing:S.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,ref:k,children:a("div",{className:"cs-ip-fit",style:{width:`${xe.width}px`,height:`${xe.height}\
px`},children:a(Dr,{ctx:e,frameKey:E,frameRef:P,game:t,player:S,query:ne,ready:Ge,visible:!0})})})]}):a(is,{onBring:o(()=>Yt(d),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`\
Play ${t.title}`,className:we?"cs-ip narrow":"cs-ip",ref:N,children:[nn,f("div",{className:"cs-ip-body",children:[rn,we?null:gt]}),we?gt:null,J||oe?null:a(fl,{})]})}o(us,"InlinePlayer");var hl=new Map,bi;function Pk(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return bi??=new IntersectionObserver(n=>{for(let r of n)hl.get(r.target)?.(r.isIntersecting)}),hl.set(e,t),bi.
observe(e),()=>{hl.delete(e),bi.unobserve(e),hl.size||(bi.disconnect(),bi=null)}}o(Pk,"observe");function ms(e=!0){let t=G(null),[n,r]=R(!1);return D(()=>e&&t.current?Pk(t.current,r):void 0,[e]),[t,n]}
o(ms,"useOnScreen");var _k={get:o(()=>null,"get")};function Lg(e,t){let n=Z(I.state.profile??_k),r=it().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=be({queryKey:[U,"gameImage",r,i,s],queryFn:o(async()=>{let c=await at(
Em,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(Lg,"useGameImageQuery");function gl(e,t){return Lg(e,t).image}o(gl,"useGameImage");function Or(e){let[t,n]=ms(!!e?.imageVersion),{image:r,pending:s}=Lg(
e,n);return[t,r,s]}o(Or,"useVisibleGameImage");function jg({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(jg,"Screen");function In(e,t=!1){return!!(e?.webExport&&np(e)||t&&e?.rom)}o(In,"canPlayInBuild");function Ik({game:e}){let[t,n]=Or(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(jg,{className:"cs-b-p\
c-img",game:e,image:n})})}o(Ik,"PlayScreen");function ho({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(Ik,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(j,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(ho,"PlayCard");function zg(e=null,t=void 0){let n=fe(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=De(ia,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.
set(de(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Uo.get(),since:n,capture:s,startedChat:e}}o(zg,"selectionState");async function ap(e,t){let n=zg(e,t);return await n.
capture(),n}o(ap,"playerSelection");function bl(){let e=fe(zg()),t=fe(null),n=null,r=o(i=>wa(`build:${t.get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,
accept:s,leave:r,async choose(i){let l=i?ap():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}o(bl,"createBuildPlayerVisit");function Ug({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,c=Z(t),d=ge(v=>t.
set(v?l:null),[t,l]),{openFor:p,since:u,capture:h}=Z(e),m=Z(u),g=Z(Uo),b=g[l],y=b?.fromHistory?b:null;D(()=>{h()},[h,y]),D(()=>{if(!l||s?.busy||s?.opening)return;let v=e.get(),S=b&&b.seq>(v.seen[l]?.seq??
0),K=v.startedChat&&[b?.sessionId,b?.conversationId].some(C=>C===v.startedChat||Jt.get(C)===v.startedChat),N=Number.isFinite(b?.t)?typeof m=="number"&&b.t>m:!y&&m!==void 0;v.since===u&&S&&(K||N)&&e.set(
{...v,openFor:l,seen:g})},[e,l,g,b,y,u,m,s?.busy,s?.opening]);let x=m!==void 0,A=i&&!s?.busy&&!s?.opening&&!s?.missing&&!s?.failure;return{playerOpen:!!(x&&A&&l&&p===l&&In(r,c===l)),onFrame:d,onPlay:o(
()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.set({...e.get(),openFor:null,seen:Uo.get()})),"onClosePlayer")}}o(Ug,"useInlinePlayer");function $g({chat:e,onStop:t}){let n=en(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${re} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${re} is ${st(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${re} is writing`:e.activity==="compacting"?`${re} is tidying up the conversation`:e.activity==="prepa\
ring"?`${re} is getting the next step ready`:`${re} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${re} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:es(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(L,{onClick:o(()=>Kn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(L,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o($g,"BuildStatus");var Dk=new Set(["project_create","project_create_blank","project_select"]);function Wg(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(Dk.has(ot(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Wg,"rootOf");var lp=o(e=>Ma(e)&&!e.assetChange,"canSendAssetChange"),cp=o(e=>!!(e?.busy||e?.assetChange),"assetRestoreBlocked");async function qg(e,t,n,r){if(!lp(Ce.get()[e]))return!1;let s={path:r[0].path,text:n};
Se(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{let u=Ce.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Jo(s.path),Se(e,h=>({...h,assetChange:null,
...c?{lastAssetChange:s}:{}})))},"finish"),p=Ce.listen(d);try{return c=await io(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(qg,"sendAssetChange");var xi=Symbol("live image");function Hg({path:e,original:t,edit:n,info:r,onRefresh:s,root:i,canRestore:l}){let c=ce(()=>({}),[i,e,t,n]),[d,p]=R({scope:c,picked:null}),[u,h]=R(!1);d.scope!==c&&p({scope:c,
picked:null});let m=ge(P=>{p(k=>k.scope===c?{scope:c,picked:P}:k)},[c]),g=ge(()=>m(xi),[m]),b=(d.scope===c?d.picked:null)??(n?xi:null),{state:y,asset:x}=Xt(e,b===xi?null:b?`kept:${b}`:t),A=r?.versions??
[],w=A.find(P=>P.current)?.id??null,v=(b===xi?null:b)??x?.versionId??null,S=A.find(P=>P.id===v)??null,K=S?A.indexOf(S)+1:null,N=b!==xi&&!!(S&&w&&S.id!==w);return{currentId:w,loaded:x,older:N,restore:o(
async()=>{if(!(!S||u||!l())){h(!0);try{let P=await De(oa,{path:e,root:i,version:S.id},2e4);if(!P?.ok)throw new Error(P?.error??"It could not be restored.");Jo(e,P.path),g(),I.notify({kind:"success",message:`\
v${K} is back in the game. Build again to play it.`}),s()}catch(P){I.notify({kind:"error",message:P instanceof Error?P.message:String(P)})}finally{h(!1)}}},"restore"),restoring:u,setPicked:m,showLive:g,
shownEntry:S,shownId:v,shownNumber:K,state:y,versions:A}}o(Hg,"useVersionHistory");function yi(e){return e?.at?Mn(e.at):""}o(yi,"versionTime");function Ok({path:e,entry:t,number:n,selected:r,onPick:s}){
let{state:i,asset:l}=Xt(e,`kept:${t.id}`);return f("button",{"aria-label":`Version ${n}${t.current?", in the game now":""}`,"aria-pressed":r,className:`cs-v-ver${r?" on":""}`,onClick:o(()=>s(t.id),"on\
Click"),title:`v${n} · ${yi(t)}${t.current?" · in the game now":""}`,type:"button",children:[i==="ok"?a(Cn,{loaded:l}):a("span",{className:"cs-v-ver-ph"}),a("b",{children:`v${n}`}),t.current?a("i",{
"aria-hidden":!0,className:"cs-v-now"}):null]})}o(Ok,"VersionThumb");function Yg({path:e,version:t,working:n}){let{versions:r,shownId:s,setPicked:i}=t;return r.length?f("div",{className:"cs-v-vers",children:[
a("span",{className:"cs-eyebrow",children:"Versions"}),...r.map((l,c)=>a(Ok,{entry:l,number:c+1,onPick:i,path:e,selected:l.id===s},l.id)),n?f("span",{className:"cs-v-ver pending",title:"Being made now",
children:[a("span",{className:"cs-b-spin"}),a("b",{children:`v${r.length+1}`})]}):null]}):null}o(Yg,"VersionHistory");function Qg({asset:e,checks:t,copyColour:n,gameColours:r,info:s,kind:i,palette:l,setGameColours:c,version:d,restoreBlocked:p}){let{currentId:u,older:h,restore:m,restoring:g,setPicked:b,shownEntry:y,shownNumber:x,
versions:A}=d,w=e.step||e.at?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:e.step==="In the reply"?`Shown by ${re}`:`Made by ${re}`}),e.ask?a("span",{className:"\
cs-v-quote",children:`“${e.ask.length>140?`${e.ask.slice(0,140)}…`:e.ask}”`}):null,a("span",{className:"cs-faint",children:[e.at?Mn(e.at):"",e.step&&e.step!=="In the reply"?e.step:""].filter(Boolean).
join(" · ")})]}):null;return[h?f("div",{className:"cs-v-note",children:[a("span",{children:`This is v${x} from ${yi(y)}. The game uses v${A.findIndex(v=>v.current)+1}.`}),f("div",{className:"cs-row",
style:{gap:6},children:[a(L,{disabled:g||p,onClick:o(()=>{m()},"onClick"),size:"sm",children:g?"Restoring…":`Restore v${x}`}),a(L,{onClick:o(()=>b(u),"onClick"),size:"sm",variant:"ghost",children:"S\
how the current one"})]})]},"older"):null,w?a("div",{children:w},"made"):null,i==="sprite"&&s?.palette?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"In-game\
 palette"}),f("div",{className:"cs-row",style:{gap:8},children:[a("div",{className:"cs-v-pal",children:s.palette.colors.map((v,S)=>a("button",{onClick:o(()=>{n(v)},"onClick"),style:{background:v},title:`${v}${S===
2?" (not used by sprites)":""}`,type:"button"},S))}),s.palette.name?a("span",{className:"cs-tag",children:s.palette.name}):null]}),f("label",{className:"cs-v-toggle",children:[a("input",{checked:r,onChange:o(
v=>c(v.target.checked),"onChange"),type:"checkbox"}),"Show it in these colours"]})]},"palette"):null,l.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:`\
Colours in the file · ${l.length}${l.length>=32?"+":""}`}),a("div",{className:"cs-v-sw",children:l.map(v=>a("button",{onClick:o(()=>{n(v)},"onClick"),style:{background:v},title:`${v} · click to copy`,
type:"button"},v))})]},"colours"):null,t.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Checks"}),...t.map((v,S)=>f("span",{className:`cs-v-check${v.ok?
"":" bad"}`,children:[a(j,{name:v.ok?"check":"warning",size:12}),v.text]},S))]},"checks"):null,i==="cover"?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Sho\
wn on"}),a("span",{className:"cs-v-text",children:"Its Games page card and the Build page"})]},"shown"):s?.usedIn?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"\
Used in"}),...s.usedIn.length?s.usedIn.map(v=>f("span",{className:"cs-v-text",children:[a("b",{children:v.scene}),` · ${v.count>1?`${v.count}: `:""}${v.as.join(", ")}`]},v.sceneId)):[a("span",{className:"\
cs-faint",children:"Not placed in any scene yet"},"none")]]},"used"):null]}o(Qg,"AssetDetails");function Vg({active:e,area:t,asks:n,change:r,disabled:s,image:i,kind:l,loaded:c,name:d,onArea:p,onSend:u,path:h,progress:m,shownView:g,version:b}){let[y,x]=R(""),[A,w]=R(!0),v=G(null),{older:S,shownEntry:K,
shownNumber:N}=b,C=e&&!r;if(D(()=>{C&&v.current?.focus()},[C]),!e)return null;let P=o(async()=>{let k=y.trim();if(!k||!u||s)return;let E=[];t&&i&&E.push(`Only change the area from (${t.x}, ${t.y}) to \
(${t.x+t.w-1}, ${t.y+t.h-1}), in pixels of the ${i.naturalWidth}×${i.naturalHeight} image. Keep everything outside it exactly as it is.`),S&&K&&E.push(`Start from version ${N} (from ${yi(K)}), kept a\
t ${K.file}. The file in the game is a newer version.`),A&&(l==="sprite"||l==="background")&&E.push("When it is done, build the game and show it to me with chromatic_present_game.");let T=E.length?`${k}\


${E.map(M=>`- ${M}`).join(`
`)}`:k;await u(T,t?`${k} (the marked area)`:k,[{path:h,name:c?.name??wt(h)}])&&x("")},"send");return r?[f("div",{className:"cs-v-card",children:[a("span",{className:"cs-faint",children:"You asked"}),a(
"span",{className:"cs-v-text",children:r.text})]},"asked"),f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Progress"}),...(m.length?m:[]).map(k=>f("span",{className:`\
cs-v-step ${k.state}`,children:[k.state==="running"?a("span",{className:"cs-b-spin"}):a(j,{name:k.state==="failed"?"error":"check",size:12}),st(k)[k.state==="running"?0:1]]},k.id)),m.length?null:a("sp\
an",{className:"cs-faint",children:"Starting…"})]},"progress"),a("span",{className:"cs-grow"},"grow"),a("span",{className:"cs-faint",children:"You can close this. The new version shows up here and i\
n the chat."},"close")]:[a("textarea",{className:"cs-v-input",disabled:!u,onChange:o(k=>x(k.target.value),"onChange"),onKeyDown:o(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),
P())},"onKeyDown"),placeholder:u?`What should ${re} change in ${d}?`:"Open this game’s conversation to ask for changes.",ref:v,rows:4,value:y},"input"),t?f("div",{className:"cs-row cs-v-sec",style:{
gap:6},children:[a("span",{className:"cs-v-text",children:`Only the marked area · ${t.w}×${t.h}`}),a("span",{className:"cs-grow"}),a(L,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"ghost",children:"\
Clear"})]},"area"):g==="Image"||g==="Sheet"?a("span",{className:"cs-faint",children:"Drag on the picture to change just one area."},"area"):null,S?a("span",{className:"cs-faint",children:`It starts fr\
om v${N}, the version shown.`},"from"):null,l==="sprite"||l==="background"?f("label",{className:"cs-v-toggle",children:[a("input",{checked:A,onChange:o(k=>w(k.target.checked),"onChange"),type:"checkbo\
x"}),"Build and show the game after"]},"rebuild"):null,f(L,{disabled:!u||s||!y.trim(),onClick:o(()=>{P()},"onClick"),size:"sm",children:[`Send to ${re}`,a("span",{className:"cs-v-kbd",children:"↵"})]},
"send"),a("span",{className:"cs-grow"},"grow"),n.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Asked before"}),...n.slice(-4).map((k,E)=>a("span",{className:"\
cs-faint",title:k,children:`“${k.length>80?`${k.slice(0,80)}…`:k}”`},E))]},"asks"):null]}o(Vg,"ChangeForm");function Jg(e,t,n){if(!e)return[];let r=e.naturalWidth,s=e.naturalHeight,i=[];try{let l=document.createElement("canvas");l.width=r,l.height=s;let c=l.getContext("2d");c.drawImage(e,0,0);let{data:d}=c.
getImageData(0,0,r,s),p=o((m,g)=>{let b=(g*r+m)*4;return d[b+3]<128?-1:d[b]<<16|d[b+1]<<8|d[b+2]},"colour"),u=o((m,g,b)=>{let y=0,x=0,A=new Set;for(let w=0;w+g<=s;w+=g)for(let v=0;v+m<=r;v+=m){let S=new Set,
K="";for(let N=w;N<w+g;N+=1)for(let C=v;C<v+m;C+=1){let P=p(C,N);K+=`${P},`,b(P)||S.add(P)}A.add(K),y=Math.max(y,S.size),x+=S.size>(b===h?4:3)?1:0}return{worst:y,over:x,unique:A.size}},"tileColours"),
h=o(()=>!1,"noSkip");if(t==="sprite"){let m=u(8,16,b=>b===-1||b===6684416||b>>16<130&&(b>>8&255)>215&&(b&255)<80);i.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more than 3\
 colours (the hardware shows 3 + transparent)`}:{ok:!0,text:`At most ${m.worst} colours per 8×16 tile`});let g=n?.sprite;if(g){let b=g.canvasWidth%8===0&&g.canvasHeight%16===0,y=g.canvasWidth/8*Math.
max(1,g.canvasHeight/16);i.push(b?{ok:!0,text:`${y} hardware ${y===1?"object":"objects"} per frame (8×16 mode)`}:{ok:!1,text:`Frame is ${g.canvasWidth}×${g.canvasHeight}: not a multiple of 8×16`}),
g.numTiles!=null&&i.push({ok:!0,text:`${g.numTiles} tiles in video memory`})}}else if(t==="background"){let m=u(8,8,h);i.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more t\
han 4 colours`}:{ok:!0,text:`At most ${m.worst} colours per 8×8 tile`}),i.push(m.unique>192?{ok:!1,text:`${m.unique} unique tiles (keep it at 192 or fewer)`}:{ok:!0,text:`${m.unique} unique tiles of \
192`})}else if(t==="cover"){let m=new Set,g=!1;for(let b=0;b<s;b+=1)for(let y=0;y<r;y+=1){let x=p(y,b);x===-1?g=!0:m.add(x)}i.push(r===160&&s===144?{ok:!0,text:"160×144, the Chromatic screen size"}:{
ok:!1,text:`${r}×${s}: covers are 160×144`}),i.push(m.size<=32?{ok:!0,text:`${m.size} colours (32 at most)`}:{ok:!1,text:`${m.size} colours: covers use 32 at most`}),i.push(g?{ok:!1,text:"Has transp\
arent pixels: covers are opaque"}:{ok:!0,text:"Opaque"})}}catch{return[]}return i}o(Jg,"artChecks");var dp={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};function Xg(e,t,n){let r=ze(Lt),[s,i]=R(null);return D(()=>{if(!e){
i(null);return}let l=!0;return De(Ju,{path:e,root:r},2e4).then(c=>l&&i(c?.ok?{path:e,root:r,answer:c}:null)).catch(()=>l&&i(null)),()=>{l=!1}},[e,r,t,n]),s&&s.path===e&&s.root===r?s.answer:null}o(Xg,"\
useAssetInfo");function Zg(e,t){let n=ze(Lt),r=Fd(),[s,i]=R({}),l=e.join(`
`);return D(()=>{let c=!0;i({});let d=e.map(p=>Gd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Zg,"useImages");function eb({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Zg(s,`scene:${r}`),l=G(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return he(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let b=(Number(m.x)||0)*8-Ld(m.canvasWidth),y=((Number(m.y)||0)+
1)*8-m.canvasHeight;ao(u,Nr(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:b*t,scale:t,top:y*t,width:m.canvasWidth}),n&&m.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,y*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),u.restore())}},[e,i,t,n,r,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(eb,"SceneCanvas");function tb({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ver-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,
n?.genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(tb,"CoverInGame");function xl({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=G(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return he(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let m=Nr(e,i);l&&(h.globalAlpha=.28,ao(h,m,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),ao(h,
m,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(xl,"SpriteFrameCanvas");var wi=[1,2,3,4,6,8,12,16];function nb(e){let[t,n]=R({width:0,height:0});return he(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");if(s(),typeof ResizeObserver>
"u")return;let i=new ResizeObserver(s);return i.observe(r),()=>i.disconnect()},[]),t}o(nb,"useBoxSize");function rb(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min((e.width-r)/t,(e.
height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(rb,"fitScale");function ob({image:e,scale:t,grid:n,gridSize:r=[8,8],area:s,onArea:i,picking:l}){let c=G(null),d=e?e.naturalWidth:0,
p=e?e.naturalHeight:0,u=o(h=>{let m=h.currentTarget.getBoundingClientRect();return{x:Math.max(0,Math.min(d,Math.round((h.clientX-m.left)/t))),y:Math.max(0,Math.min(p,Math.round((h.clientY-m.top)/t)))}},
"point");return f("div",{className:`cs-v-canvas${l?" picking":""}`,onPointerDown:l?h=>{h.currentTarget.setPointerCapture?.(h.pointerId),c.current=u(h),i({x:c.current.x,y:c.current.y,w:0,h:0})}:void 0,
onPointerMove:l?h=>{if(!c.current)return;let m=u(h);i({x:Math.min(m.x,c.current.x),y:Math.min(m.y,c.current.y),w:Math.abs(m.x-c.current.x),h:Math.abs(m.y-c.current.y)})}:void 0,onPointerUp:l?()=>{c.current=
null,i(h=>h&&h.w>=2&&h.h>=2?h:null)}:void 0,style:{height:`${p*t}px`,width:`${d*t}px`},children:[e?a(nh,{frame:{x:0,y:0,w:d,h:p},image:e,scale:t}):null,n&&t>=2?a("span",{"aria-hidden":!0,className:"cs\
-v-grid",style:{backgroundSize:`${r[0]*t}px ${r[1]*t}px`}}):null,s?a("span",{"aria-hidden":!0,className:"cs-v-area",style:{height:`${s.h*t}px`,left:`${s.x*t}px`,top:`${s.y*t}px`,width:`${s.w*t}px`},children:a(
"em",{children:`${s.w}×${s.h} at ${s.x}, ${s.y}`})}):null]})}o(ob,"ImageStage");function sb({area:e,children:t,kind:n,picking:r,running:s,shownView:i,stageRef:l,working:c,playback:d,scenePicker:p}){let u=G(null),{animation:h,animations:m,colors:g,frame:b,frames:y,image:x,onion:A,
playing:w,setAnimationIndex:v,setFrame:S,setOnion:K,setPlaying:N,sprite:C}=d,{scene:P,scenes:k,setSceneIndex:E}=p,T=[];return i==="Animation"&&m.length&&T.push(a("div",{className:"cs-v-float tl",children:m.
map((M,B)=>a("button",{"aria-pressed":M===h,className:`cs-v-chip${M===h?" on":""}`,onClick:o(()=>v(B),"onClick"),type:"button",children:M.name},M.slot))},"anims"),f("div",{className:"cs-v-float tr",children:[
a("button",{"aria-label":w?"Pause":"Play",className:"cs-v-chip",onClick:o(()=>N(M=>!M),"onClick"),type:"button",children:a(j,{name:w?"debug-pause":"play",size:12})}),a("span",{className:"cs-v-chip qui\
et",title:"The speed the game plays it at",children:C?.animSpeed!=null&&Number(C.animSpeed)<255?`${Math.round(60/(Number(C.animSpeed)+1)*10)/10} fps`:"Not animated in game"}),a("button",{"aria-pressed":A,
className:`cs-v-chip${A?" on":""}`,onClick:o(()=>K(M=>!M),"onClick"),type:"button",children:"Onion skin"})]},"play"),y.length>1?a("div",{className:"cs-v-float bottom",children:y.map((M,B)=>a("button",
{"aria-label":`Frame ${B+1}`,"aria-pressed":B===b,className:`cs-v-frame${B===b?" on":""}`,onClick:o(()=>{N(!1),S(B)},"onClick"),type:"button",children:a(xl,{colors:g,flip:h.flip,image:x,scale:Math.max(
1,Math.floor(36/Math.max(C.canvasWidth,C.canvasHeight))),sprite:C,tiles:M})},B))},"frames"):null),i==="In game"&&n!=="cover"&&k.length&&T.push(f("div",{className:"cs-v-float tl",children:[...k.map((M,B)=>a(
"button",{"aria-pressed":M===P,className:`cs-v-chip${M===P?" on":""}`,onClick:o(()=>E(B),"onClick"),type:"button",children:M.name},M.id??B))]},"scenes"),a("span",{className:"cs-v-float br cs-v-chip qu\
iet",children:"As the scene starts, from the project files"},"note")),r&&!e&&T.push(a("span",{className:"cs-v-float bottom cs-v-chip quiet",children:"Drag on the picture to mark the area to change"},"\
hint")),c&&T.push(f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:s?`${re}: ${st(s)[0]}`:`${re} is working on it`})]},"working")),f("div",{className:`c\
s-v-stage${n==="sprite"&&i!=="In game"?" checker":""}`,children:[a("div",{className:`cs-v-scroll${r?"":" pannable"}`,onPointerDown:o(M=>{let B=l.current;r||M.button!==0||!B||B.scrollWidth<=B.clientWidth&&
B.scrollHeight<=B.clientHeight||(u.current={x:M.clientX,y:M.clientY,left:B.scrollLeft,top:B.scrollTop},B.setPointerCapture?.(M.pointerId))},"onPointerDown"),onPointerMove:o(M=>{let B=l.current;u.current&&
B&&(B.scrollLeft=u.current.left-(M.clientX-u.current.x),B.scrollTop=u.current.top-(M.clientY-u.current.y))},"onPointerMove"),onPointerUp:o(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"\
cs-v-stage-in",children:t})}),...T]})}o(sb,"StageViewport");function ib({ctx:e,assets:t,index:n,onIndex:r,onClose:s,onSend:i,opener:l,chat:c,root:d,game:p,stored:u,turns:h}){let m=t[n],g=m?.path??null,[b,y]=R(0),x=c?.lastAssetChange,[A,w]=R(()=>({last:x,byPath:new Map}));
x&&A.last!==x&&w({last:x,byPath:new Map(A.byPath).set(x.path,x)});let v=A.byPath.get(g),S=Xg(g,b,v),K=Xt(g,m?.version),N=Hg({path:g,original:m?.version,edit:v,info:S,root:d,canRestore:o(()=>!cp(Ce.get()[u]),
"canRestore"),onRefresh:o(()=>y(ee=>ee+1),"onRefresh")}),{state:C,loaded:P,shownNumber:k}=N,E=zd(P?.dataUrl),T=S?.kind??(P?.sprite?"sprite":K.asset?.kind)??"image",M=S?.sprite??null,B=ce(()=>Xf(M),[M]),
_=S?.scenes??[],F=T==="cover"?["Image","In game"]:T==="sprite"?[...B.length?["Animation"]:[],"Sheet",..._.length?["In game"]:[]]:T==="background"&&_.length?["Image","In game"]:["Image"],[O,q]=R(null),
z=F.includes(O)?O:F[0],[H,$]=R("Details"),[le,V]=R("fit"),[J,oe]=R(!1),[we,se]=R(null),[Oe,ae]=R(!0),[Q,te]=R(0),[ue,ke]=R(0),[ne,Ge]=R(!0),[ye,Ke]=R(!1),[Te,xe]=R(0),dt=G(null),rt=nb(dt),Bt=G(null),gt=ce(
()=>E?rh(E,32):[],[E]),nn=ce(()=>Jg(E,T,S),[E,T,S]),rn=M?.name||P?.sprite?.name||P?.name||wt(g??""),Re=B[Math.min(Q,Math.max(0,B.length-1))]??null,Pe=Re?.frames??[],Vr=$a(M?.animSpeed),on=Oe?S?.palette?.
colors:null,pt=c?.assetChange,Rt=pt?.path===g,zn=N.restoring||!lp(c),Mo=[...new Set(t.filter(ee=>ee.path===g&&ee.ask).map(ee=>ee.ask))];D(()=>{q(null),se(null),ke(0),te(0),xe(0),V("fit")},[g,m?.version]),
D(()=>ke(0),[Q]),D(()=>{if(!B.length)return;let ee=B.findIndex(W=>/walk|run|moving/i.test(W.name)&&W.frames.length>1);te(ee===-1?Math.max(0,B.findIndex(W=>W.frames.length>1)):ee)},[B]),D(()=>{if(z!=="\
Animation"||!ne||Pe.length<2)return;let ee=setInterval(()=>ke(W=>(W+1)%Pe.length),Vr);return()=>clearInterval(ee)},[z,ne,Pe.length,Vr]),D(()=>{H!=="Change"&&se(null)},[H]),he(()=>{let ee=l??document.activeElement,
W=Bt.current;return W?.focus({preventScroll:!0}),()=>{let me=document.activeElement;ee?.isConnected&&(W?.contains(me)||me===document.body)&&ee.focus({preventScroll:!0})}},[l]);let Gt=_[Math.min(Te,Math.
max(0,_.length-1))]??null,xn=E?.naturalWidth??0,fr=E?.naturalHeight??0;z==="Animation"&&M?(xn=M.canvasWidth,fr=M.canvasHeight):z==="In game"&&Gt&&(xn=(Number(Gt.width)||20)*8,fr=(Number(Gt.height)||18)*
8);let ut=rb(rt,xn,fr,z==="Animation"?140:48),He=le==="fit"?ut:le,Un=z!=="In game"||T!=="cover";if(D(()=>{let ee=o(W=>{let me=/^(TEXTAREA|INPUT|SELECT)$/.test(W.target?.tagName??"");if(W.key==="Escape")
W.preventDefault(),we?se(null):s();else{if(me)return;W.key==="ArrowRight"&&t.length>1?(W.preventDefault(),r((n+1)%t.length)):W.key==="ArrowLeft"&&t.length>1?(W.preventDefault(),r((n-1+t.length)%t.length)):
(W.key===","||W.key===".")&&z==="Animation"&&Pe.length>1?(W.preventDefault(),Ge(!1),ke(ve=>(ve+(W.key==="."?1:Pe.length-1))%Pe.length)):W.key===" "&&z==="Animation"&&!W.target?.closest?.("button")?(W.
preventDefault(),Ge(ve=>!ve)):W.key==="+"||W.key==="="?V(ve=>wi.find(Me=>Me>(ve==="fit"?He:ve))??16):W.key==="-"&&V(ve=>[...wi].reverse().find(Me=>Me<(ve==="fit"?He:ve))??1)}},"onKey");return window.addEventListener(
"keydown",ee),()=>window.removeEventListener("keydown",ee)},[we,t.length,He,Pe.length,n,s,r,z]),D(()=>{let ee=dt.current;if(!ee||!Un)return;let W=o(me=>{me.preventDefault(),V(ve=>{let Me=ve==="fit"?He:
ve;return me.deltaY<0?wi.find(We=>We>Me)??16:[...wi].reverse().find(We=>We<Me)??1})},"onWheel");return ee.addEventListener("wheel",W,{passive:!1}),()=>ee.removeEventListener("wheel",W)},[Un,He]),!m)return null;
let Jr=o(async()=>{try{let ee=await(await fetch(P.dataUrl)).blob();await navigator.clipboard.write([new ClipboardItem({[ee.type]:ee})]),I.notify({kind:"success",message:"Image copied"})}catch{let ee=await e.
os?.writeClipboard?.(g).catch(()=>!1);I.notify({kind:"info",message:ee?"The image could not be copied, so its path was.":"The image could not be copied."})}},"copyImage"),To=o(async ee=>{let W=await e.
os?.writeClipboard?.(ee).catch(()=>!1);I.notify({kind:W?"success":"info",message:W?`${ee} copied`:ee})},"copyColour"),hr=Rt?h.findLast(ee=>ee.user?.assetChange===pt):null,Xr=hr?po(hr,d).steps.slice(-6):
[],Ut=Xr.find(ee=>ee.state==="running")??null,gr=H==="Change"&&(z==="Image"||z==="Sheet")&&!Rt,$t;if(C==="loading"||!E&&C!=="none")$t=a("span",{className:"cs-b-th lg loading"});else if(!E)$t=a("p",{className:"\
cs-small",children:"This picture could not be loaded."});else if(z==="Animation"&&Re){let ee=Pe[Math.min(ue,Pe.length-1)]??[],W=ye&&Pe.length>1?Pe[(ue+Pe.length-1)%Pe.length]:null;$t=a(xl,{colors:on,flip:Re.
flip,image:E,scale:He,sprite:M,tiles:ee,under:W})}else if(z==="In game"&&T==="cover")$t=a(tb,{game:p,image:E});else if(z==="In game"&&Gt)$t=a(eb,{highlight:T==="sprite"?M?.id:null,refresh:b,scale:He,scene:Gt});else{
let ee=T==="sprite"&&on?Nr(E,on):null;$t=a(ob,{area:we,grid:J,gridSize:T==="sprite"?[8,16]:[8,8],image:ee&&ee!==E?Zf(ee,E):E,onArea:se,picking:gr,scale:He})}return a("div",{className:"cs-b-dim",onClick:s,
children:f("div",{"aria-label":`${rn}, ${dp[T]??"Image"}`,"aria-modal":"true",className:"cs-v",onClick:o(ee=>ee.stopPropagation(),"onClick"),ref:Bt,role:"dialog",tabIndex:-1,children:[f("div",{className:"\
cs-v-top",children:[a("span",{className:"cs-eyebrow",children:dp[T]??"Image"}),a("b",{className:"cs-v-name",title:g,children:rn}),a("span",{className:"cs-faint cs-b-ell",title:g,children:[S?.relative??
P?.relative??P?.name??"",P?`${P.width}×${P.height}`:"",T==="sprite"&&M?`${B.length} ${B.length===1?"animation":"animations"} of ${M.canvasWidth}×${M.canvasHeight}`:"",k?`v${k}`:""].filter(Boolean).join(
" · ")}),a("span",{className:"cs-grow"}),F.length>1?a("div",{className:"cs-v-seg",role:"tablist",children:F.map(ee=>a("button",{"aria-selected":ee===z,className:ee===z?"on":"",onClick:o(()=>q(ee),"on\
Click"),role:"tab",type:"button",children:ee},ee))}):null,Un?f("div",{className:"cs-v-zoom",children:[a("button",{className:`cs-v-chip${le==="fit"?" on":""}`,onClick:o(()=>V("fit"),"onClick"),title:"F\
it (the biggest whole zoom that fits)",type:"button",children:"Fit"}),...[1,2,3,4,8].map(ee=>a("button",{className:`cs-v-chip${le===ee?" on":""}`,onClick:o(()=>V(ee),"onClick"),type:"button",children:`${ee}\
×`},ee)),z==="Image"||z==="Sheet"?a("button",{"aria-pressed":J,className:`cs-v-chip${J?" on":""}`,onClick:o(()=>oe(ee=>!ee),"onClick"),title:T==="sprite"?"8×16 tile grid":"8×8 tile grid",type:"butt\
on",children:a(j,{name:"symbol-numeric",size:12})}):null]}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:s,type:"button",children:a(j,{name:"close",size:14})})]}),f("div",{className:"\
cs-v-body",children:[a(sb,{area:we,kind:T,picking:gr,running:Ut,shownView:z,stageRef:dt,working:Rt,playback:{animation:Re,animations:B,colors:on,frame:ue,frames:Pe,image:E,onion:ye,playing:ne,setAnimationIndex:te,
setFrame:ke,setOnion:Ke,setPlaying:Ge,sprite:M},scenePicker:{scene:Gt,scenes:_,setSceneIndex:xe},children:$t}),f("div",{className:"cs-v-side",children:[a("div",{className:"cs-v-tabs",role:"tablist",children:[
"Details","Change"].map(ee=>f("button",{"aria-selected":H===ee,className:H===ee?"on":"",onClick:o(()=>$(ee),"onClick"),role:"tab",type:"button",children:[ee,ee==="Change"&&Rt?a("span",{className:"cs-b\
-spin"}):null]},ee))}),f("div",{className:"cs-v-pane",children:[H==="Details"?a(Qg,{asset:m,checks:nn,copyColour:To,gameColours:Oe,info:S,kind:T,palette:gt,setGameColours:ae,version:N,restoreBlocked:cp(
c)}):null,a(Vg,{active:H==="Change",area:we,asks:Mo,change:Rt?pt:null,disabled:zn,image:E,kind:T,loaded:P,name:rn,onArea:se,onSend:i,path:g,progress:Xr,shownView:z,version:N},g)]})]})]}),f("div",{className:"\
cs-v-foot",children:[a(Yg,{path:g,version:N,working:Rt}),a("span",{className:"cs-grow"}),t.length>1?a("span",{className:"cs-faint cs-v-nav",children:`← → other pictures · ${n+1} of ${t.length}`}):
null,f(L,{onClick:o(()=>{Pn(e,g,"The file is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"folder-opened",size:13}),"Show in folder"]}),
P?f(L,{onClick:o(()=>{Jr()},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"copy",size:13}),"Copy image"]}):null]})]})})}o(ib,"AssetViewer");var Gk=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function ab(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(Gk)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(ab,"readingPlace");var yl=new Map;function lb(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
yl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):yl.delete(e)}o(lb,"keepPlace");function pp(e,t,n){let r=t.findIndex(s=>s.key===yl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(pp,"placeLimit");function cb(e,t){let n=yl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(cb,"returnToPlace");function db(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(db,"firstSend");function pb(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(pb,"settleEntries");var Fk={added:"+",changed:"~",removed:"−"};function ub(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Qo(r)?r:Vo(t,r));return s?{path:s,version:n,kind:tr(s),step:e.text}:null}o(ub,"changeImage");
function mb(e,t){let n=Va(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:ub(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&/\.(png|gif|jpe?g|webp)$/i.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).
map(u=>u.image.path),...n.map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{
changes:[...s,...d.map(u=>({kind:"changed",text:wt(u),unlisted:!0,image:ub({asset:u,text:wt(u)},t,c)}))],edited:l,primary:i}}o(mb,"buildCardArt");function Lk({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,
onSend:l}){let c=t?`reply:${t}`:null,d=n?`reply:${n}`:null,p=Kr(t?e:null,c),u=Kr(e,d),h=ze(Lt),[m,g]=R(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let y=u.asset.sprite?.
name||u.asset.name,x=o(async()=>{g("busy");try{let v=await De(oa,{path:e,root:h,version:p.asset.versionId},2e4);if(!v?.ok)throw new Error(v?.error??"It could not be put back.");Jo(e,v.path),g("undone")}catch(v){
g(null),I.notify({kind:"error",message:`Could not undo ${y}: ${de(v).message}`})}},"undo"),A=o((v,S,K)=>a("button",{"aria-label":b?`Look closer at ${S.toLowerCase()} version of ${y}`:`Look closer at ${y}`,
className:K?"cs-b-ba-side now":"cs-b-ba-side",onClick:o(N=>i?.({path:e,version:K?d:c,kind:tr(e),step:S},N.currentTarget),"onClick"),type:"button",children:a(Cn,{loaded:v})}),"side"),w=b&&r&&m!=="kept";
return f("div",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.
asset,b?"After":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&m!=="undone"?a(L,{disabled:m==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,
w&&m!=="undone"?a(L,{disabled:m==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),w&&m==="undone"?f("div",{className:"cs-row",children:[
a("span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(L,{onClick:o(()=>l?.(`I put back the earlier version of ${wt(e)}. Please build the game \
again.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(Lk,"BeforeAfter");function fb({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-\
b-bc-mark",children:Fk[e.kind]??"~"}),e.image?a(lo,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(fb,"ChangeRow");function jk({change:e,onOpen:t}){let{state:n}=Kr(e.image.path,
e.image.version);return n==="none"?null:a(fb,{change:e,onOpen:t})}o(jk,"UnlistedRow");function zk({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?jk:
fb,{change:n,onOpen:t},r))})}o(zk,"ChangeList");function hb({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(j,{name:e,size:13})})}o(hb,"Mark");function up({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a(hb,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(up,"Lines");function fs({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(fs,"Section");function gb({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:m,playLabel:g}){let[b,y]=R(!1),x=s?.state==="failed",{changes:A,edited:w}=e,{tested:v,failed:S,untested:K}=yf(l),N=l?.notes??
[],C=l?.difficulty,P=i.unfinished,k=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?wt(t):"Done"),E=l?.summary,T=[...new Set([t,...w])].filter(Boolean),M=[[v.length,"check","ok","play-tested"],
[S.length,"close","bad","failed"],[K.length,"circle-large",null,"not tested"],[N.length,"warning","warn",N.length===1?"note":"notes"]].filter(([O])=>O),B=E||A.length||M.length||C||P||n,_=T.map(O=>a(Lk,
{actions:d&&!u,alone:!s&&O===t,from:i.startedAt,onOpen:h,onSend:m,path:O,to:i.endedAt},O)),F=p&&!x;return f("div",{className:x?"cs-b-bc bad":F?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...F?_:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:F?k:void 0,children:k}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?Mn(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,P?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...F?[]:_,M.length?a("ul",{className:"cs-b-bc-counts",
children:M.map(([O,q,z,H])=>f("li",{children:[a(hb,{icon:q,tone:z}),a("b",{children:O}),a("span",{children:H})]},H))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(L,{onClick:o(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${re} to fix it`})}):null,B?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>y(!b),"onClick"),type:"button",children:["Details",a(j,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[E?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:E}):null,P?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[P.reason,P.notCurrent,...P.notVerified].
filter(Boolean).map((O,q)=>a("p",{children:O},q))]}):null,A.length?a(fs,{heading:A.every(O=>O.kind==="added")?"Made":"Changed",wide:!0,children:a(zk,{changes:A,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,v.length?a(fs,{heading:"Play-tested",wide:!0,children:a(up,{icon:"check",lines:v,tone:"ok"})}):null,S.length?a(fs,{heading:"Failed",wide:!0,children:a(up,{icon:"close",
lines:S,tone:"bad"})}):null,K.length?a(fs,{heading:"Not tested",children:a(up,{icon:"circle-large",lines:K,one:!0})}):null,N.length?a(fs,{heading:"You might notice",children:N.map((O,q)=>a("p",{children:O},
q))}):null,C?a(fs,{heading:"Difficulty",children:a("p",{children:C})}):null]}):null]})}o(gb,"BuildCard");function bb({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>$o(e,n),"onClick"),type:"button",children:n},n))})}o(bb,"NextSteps");function xb({frames:e,onOpen:t}){let[n,r]=R(0),[s,i]=R(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Xt(c.path,c.version),p=l===e.length-1;return D(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(lo,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(j,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(xb,"FrameReplay");function yb({helper:e,now:t}){let n=rr(e,t),r=$h(e),s=[e.model?["Model",Xe(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Pr(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(yb,"HelperCard");function wl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=Uh(e),time:c=null}){let[d,p]=R(!1),u=ol[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(fo,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Pr(rr(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
j,{name:"chevron-right",size:12})})]}),d&&s?a(yb,{helper:e,now:t}):null]})}o(wl,"HelperRow");function Uk({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(Uk,"Summary");function wb({helpers:e,stored:t,picked:n=null}){
let[r,s]=R(!1),i=e.some(d=>d.status==="working"),l=en(i),c=e.map(d=>a(wl,{helper:d,now:l,onOpen:o(()=>Ta(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(fo,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(Uk,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Pr(Wh(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(j,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(wb,"HelperGroup");function vb({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(wl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Ta(n,e.helper):null,time:Mn(t),title:s})})}o(vb,"HelperNotice");function Ab({helpers:e,stored:t}){let[n,r]=R(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await Da(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(L,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Ab,"HelperWaiting");var $k="800px 0px",kb=new WeakMap;function Wk(e,t){let n=e.closest(".cs-b-tx"),r=kb.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:$k})},kb.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(Wk,"whenNear");function Eb(){let e=G(null),[t,n]=R(
typeof IntersectionObserver!="function");return D(()=>t||!e.current?void 0:Wk(e.current,()=>n(!0)),[t]),[e,t]}o(Eb,"useNearView");function hs({since:e}){let t=en(!!e);return e?es(t-e):""}o(hs,"Elapsed");var qk=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Sb(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
qk()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(Sb,"useFoldBody");var vl=/\s*\((recommended|suggested)\)\s*$/i;function Hk({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=R({}),[l,c]=R({}),[d,p]=R(!1),u=r.every(b=>s[b.qid]),h=o((b,y)=>i(x=>({...x,[b]:y})),"pick"),m=G(null);D(()=>{let b=o(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let A=Number(y.key),w=r.find(S=>!s[S.qid])??r[r.length-1],v=Array.isArray(w?.choices)?w.choices:[];A>=1&&A<=v.length&&(y.preventDefault(),h(w.qid,v[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await Bd(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,A)=>{let w=vl.test(x),v=x.replace(vl,"");return f("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:v}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let A=x.target.value;c(w=>({...w,[b.qid]:A})),h(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(L,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${re} is waiting for you`}),a(L,{onClick:o(()=>Kn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(Hk,"BuildQuestions");function Kb({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ti[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(j,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${re} needs your OK`:`${re} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(L,
{onClick:o(()=>{Bd(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ti[i]},i)),a("span",{className:"cs-grow"}),a(L,{onClick:o(()=>Kn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(Hk,{item:t,stored:e})]})}o(Kb,"BuildPromptCard");var Yk=[],Al="cs-b-fold";function Qk({text:e}){let t=G(null),[n,r]=R(!1),[s,i]=R(!1),l=G(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");he(
()=>{(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),he(()=>{if(typeof ResizeObserver!="function")return;let h=new ResizeObserver(c);return h.observe(t.current),()=>h.disconnect()},[]);let d=o(()=>{
t.current.dispatchEvent(new window.CustomEvent(Al,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a("span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onCl\
ick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(Qk,
"Thought");function kl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[
a("span",{className:"cs-b-ico",children:a(j,{name:t?"thinking":"comment",size:12})}),t?a(Qk,{text:e.text.trim()}):a(Zt,{featuredPaths:Yk,item:e,onOpenAsset:r,root:n})]})})}o(kl,"Said");function Vk({item:e}){
let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f("div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-t\
ool-line",children:[a("span",{className:"cs-b-ico",children:a(j,{name:"check",size:12})}),a("span",{className:"cs-b-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),
t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).replace(vl,"")},r))}):null]})}o(Vk,"Answered");function go({at:e,since:t,children:n}){
return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?es(e-t):""}),n]})}o(go,"TraceRow");function Jk({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,
className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(eh,{asset:n})},`${n.path}#${n.version}`))})}o(Jk,"AssetStack");function vi({parts:e,live:t,startedAt:n,endedAt:r,
status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=_o(),[u,h]=ri(c&&`fold:${c}`,null),m=u?.live===t?u.shown:t&&!d,g=Sb(m&&e.entries.length>0),b=G(null),y=G(!1);he(()=>{let k=b.current?.parentElement.
nextElementSibling;!m&&y.current&&(y.current=!1,b.current.focus()),k&&(k.inert=!m)},[m]);let x=e.steps.length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(j,{name:s==="interrupted"?"de\
bug-stop":s==="error"?"error":"check",size:12}),v=n&&r?Zo(r-n):null,S=t?e.running?st(e.running)[0]:"Working…":s==="interrupted"?"Stopped":null,K=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(
k=>k.type==="thought")?"Thought":"Activity",N=new Map;for(let k of e.assets){let E=N.get(k.version)??[];E.push(k),N.set(k.version,E)}let C=Va(e,i),P=g.drawn?e.entries.map((k,E)=>k.type==="step"?a(go,{
at:k.tool.startedAt,since:n,children:a(uo,{assets:N.get(k.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,tool:k.tool})},k.tool.id??`step${E}`):a(go,{at:k.item.at,since:n,children:k.type==="asked"?a(Vk,
{item:k.item}):a(kl,{item:k.item,onOpenAsset:l,root:i,thought:k.type==="thought"})},`${k.type}${E}`)):null;return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("\
div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[
a("span",{className:`cs-b-ico ${s??""}`,children:w}),S?a("b",{children:S}):null,K?a("span",{children:K}):null,t?a("span",{className:"cs-b-dur",children:a(hs,{since:n})}):v?a("span",{className:"cs-b-du\
r",children:v}):null,a(j,{name:m?"chevron-down":"chevron-right",size:12})]}),C.length&&!m?f("button",{"aria-label":`See the ${C.length===1?"picture":`${C.length} pictures`} this made`,className:"cs-b-\
wk-assets",id:p,onClick:o(k=>l?.(C[0],k.currentTarget),"onClick"),type:"button",children:[a(Jk,{assets:C}),a("span",{children:`${C.length} ${C.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",
{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:o(()=>y.current=!1,"onBlur"),onFocus:o(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a(
"div",{children:a("div",{className:"cs-b-wk-body",children:P})})}):null]})}o(vi,"Worked");function Nb({user:e,notice:t=null,stored:n}){return e.notice?a(vb,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(ja,{item:r},vr(r)))}):null,a("span",{children:e.text})]})}o(Nb,"UserMessage");function Xk({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:A,helpers:w=null,pickedHelper:v=null}){let S=w?.helpers??[],K=Eh(po(e,d),w?.stepIds??
[]),N=S.filter(ye=>ye.status==="working"&&(ye.waited||!t)),C=e.user,P=K.end,k=P?.at??null,E=t||e.items.length>0,T=C?.at??P?.startedAt??null,M=ze(Mr).quiet,B=t||!M&&K.entries.length>0,_=P?.status==="co\
mplete"&&l?.state==="failed"?"error":P?.status??null,F=K.report,O=!t&&(l||F),q=t?null:mb(K,d),z=l?.state==="failed"?null:q?.primary,H=K.frames,$=H.at(-1)??null,le=[...K.assets];for(let ye of[...H,...si(
K.replies,d),...q?.changes.map(Ke=>Ke.image)??[]])ye&&!le.some(Ke=>Ke.path===ye.path&&Ke.version===ye.version)&&le.push(ye);C?.text&&le.forEach((ye,Ke)=>{le[Ke]={...ye,ask:C.text}});let V=G(null);V.current=
{assets:le,ask:C?.text};let J=ge((ye,Ke)=>{let{assets:Te,ask:xe}=V.current,dt=Te.findIndex(rt=>rt.path===ye.path&&rt.version===ye.version);dt===-1?y([...Te,{...ye,ask:xe}],Te.length,Ke):y(Te,dt,Ke)},[
y]),oe=h&&!s,[we,se]=Eb(),Oe=!t&&l?.state!=="failed"&&!z&&$?a(xb,{frames:H,onOpen:J}):null,ae=z?l?[]:[z]:Oe?H.map(ye=>ye.path):[],Q=null,te=null;i&&c&&(s?te=O?a("span",{children:`Playable again when ${re}\
 finishes`}):null:oe?Q=a(us,{build:l,ctx:p,game:c,note:K.note,onClose:g,onFrame:b,report:F,stored:u},`player:${c.id}`):In(c)?Q=a(ho,{game:c,onPlay:m,state:"ready"}):Q=a(ho,{game:c,state:"unplayable"}));
let ue=oe||O||z?null:Q,ke=O||z?a(gb,{art:q,primary:z,replay:Oe,play:oe?null:Q,at:k,build:l,chatBusy:s,isLast:A,line:!!l&&!i,onOpenAsset:J,onSend:x,parts:{...K,startedAt:T??null,endedAt:P?.at??null},playLabel:te,
report:F}):Oe,ne=K.outro.map((ye,Ke)=>a(Zt,{item:ye,featuredPaths:ae,onOpenAsset:J,root:d},`o${Ke}`)),Ge=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:we,children:[C?a(
Nb,{notice:w?.notice,stored:u,user:C}):null,...e.items.filter(ye=>ye.kind==="user"&&ye.followup).map((ye,Ke)=>a(Nb,{user:ye},ye.submission??`followup${Ke}`)),E?f("div",{className:"cs-b-her",children:[
C?.model&&r&&(C.model!==r.model||(C.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${Xe(C.model).name}${C.effort?` · ${Rr(C.effort)}`:""}`}):null,...K.intro.map((ye,Ke)=>a(Zt,{
item:ye,featuredPaths:ae,onOpenAsset:J,root:d},`i${Ke}`)),B?a(vi,{endedAt:P?.at??null,folded:M,foldKey:u&&`${u}:${e.key}`,live:t,onOpenAsset:J,parts:K,root:d,startedAt:T??n??(t?Date.now():null),status:_},
"worked"):null,S.length?a(wb,{helpers:S,picked:v,stored:u},"helpers"):null,N.length?a(Ab,{helpers:N,stored:u},"waiting"):null,...ne,ke,oe?Q:null,ue&&K.note?f("div",{className:"cs-b-bc",children:[ue,a(
"div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:K.note})})]}):ue,...K.errors.map((ye,Ke)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(j,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:ye.text}),A&&!s&&ye.resend?a("div",{className:"cs-row",children:a(L,{onClick:o(()=>x(ye.resend.
text,ye.resend.shown,ye.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Ke}`)),K.buildFailed&&!t&&!O?f("div",{className:"cs-b-card bad",children:[f("\
div",{className:"cs-row",children:[a(j,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:K.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(
L,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${re} to fix it`})}):null]}):null,P?.status==="interrupted"&&A&&!s?f("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(L,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,A&&!s&&!t?a(bb,{stored:u,suggestions:F?.suggestions}):null]}):null]});return a(Dd.Provider,{value:!se,children:Ge})}o(Xk,"TurnView");var Zk=o((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Cb=xr(Xk,(e,t)=>Zk(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var gs=40,Bb=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Rb({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let m=ze(Mr),g=t?.items??[],b=ce(()=>nr(g),[g]),y=G(new Map),x=ce(()=>{let Q=new Map;for(let te of Qa(b)){let ue=JSON.stringify(te),ke=y.current.get(te.key),ne=ke&&ke.sig===ue?ke.build:te;y.current.set(
te.key,{sig:ue,build:ne}),Q.set(te.index,ne)}return Q},[b]),A=G(new Map),w=ce(()=>{let Q=new Map;for(let[te,ue]of Xa(b,t?.helpers)){let ke=JSON.stringify(ue),ne=A.current.get(te);A.current.set(te,ne&&
ne.sig===ke?ne:{sig:ke,bundle:ue}),Q.set(te,A.current.get(te).bundle)}return Q},[b,t?.helpers]),v=Z(Wo),S=ce(()=>v?.stored===n?Za(w,v):null,[w,v,n]),K=ze(Lt),N=G(null),C=G(!0),[P,k]=R(!1),[E,T]=R(()=>pp(
n,b,gs)??gs),M=G(!1),[B,_]=R(null),F=!!t?.busy;he(()=>{let Q=pp(n,b,gs);M.current=Q!==null,C.current=Q===null,T(Q??gs),k(Q!==null),_(null)},[n]),he(()=>{db(g)||pb(N.current)},[n,E]);let O=G(null);he(()=>{
let Q=N.current;Q&&(M.current?(M.current=!1,cb(n,Q),z()):O.current!=null?(Q.scrollTop=Q.scrollHeight-O.current,O.current=null):C.current?Q.scrollTop=Q.scrollHeight:k(!0))},[g,t?.queued,E]);let q=G(null),
z=o(()=>{q.current=ab(N.current)},"noteReading");D(()=>{let Q=N.current,te=Q?.firstElementChild;if(!te||typeof ResizeObserver!="function")return;let ue=new ResizeObserver(()=>{let ne=q.current;O.current==
null&&(C.current?Q.scrollTop=Q.scrollHeight:ne?.node.isConnected&&(Q.scrollTop+=ne.node.getBoundingClientRect().top-Q.getBoundingClientRect().top-ne.offset,C.current=!!ne.closing&&Bb(Q),k(Ge=>Ge&&!C.current)))}),
ke=o(ne=>{C.current=!1,q.current={...ne.detail,node:ne.target,offset:ne.target.getBoundingClientRect().top-Q.getBoundingClientRect().top}},"hold");return ue.observe(te),Q.addEventListener(Al,ke),()=>{
ue.disconnect(),Q.removeEventListener(Al,ke)}},[n]);let H=o(()=>{let Q=N.current;Q&&(C.current=Bb(Q),z(),lb(n,Q,C.current),C.current&&P&&k(!1))},"onScroll"),$=o(()=>{let Q=N.current;C.current=!0,k(!1),
Q?.scrollTo?.({behavior:"smooth",top:Q.scrollHeight})},"jump"),[le,V]=R(null);D(()=>{if(!u)return;let Q=b.findIndex(ue=>ue.key===u.key);if(Q===-1)return;if(Q<b.length-E){T(b.length-Q);return}let te=N.
current?.querySelector?.(`[data-turn="${u.key}"]`);te&&(h(null),C.current=!1,te.scrollIntoView?.({block:"start"}),z(),V({node:te}))},[u,E,b,h]),D(()=>{if(!le)return;let{node:Q}=le;Q.setAttribute("data\
-flash","true");let te=setTimeout(()=>Q.removeAttribute("data-flash"),1600);return()=>{clearTimeout(te),Q.removeAttribute("data-flash")}},[le]);let J=ge((Q,te,ue)=>_({assets:Q,index:te,opener:ue}),[]),
oe=ce(()=>{for(let Q=b.length-1;Q>=0;Q-=1)if(xh(b[Q]))return Q;return-1},[b]),we=Math.max(0,b.length-E),se=b.length-1,Oe=ce(()=>{let Q=[],te=null;return b.forEach((ue,ke)=>{Q[ke]=te,ue.user?.model&&(te=
{model:ue.user.model,effort:ue.user.effort??""})}),Q},[b]),ae=nl(t);return a(ci.Provider,{value:ae,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:H,ref:N,children:f(
"div",{className:"cs-b-col",children:[we>0?a("div",{className:"cs-b-earlier",children:a(L,{onClick:o(()=>{let Q=N.current;O.current=Q?Q.scrollHeight-Q.scrollTop:null,T(te=>te+gs)},"onClick"),size:"sm",
variant:"ghost",children:`Show ${Math.min(we,gs)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(we).map((Q,te)=>{let ue=we+te;return a(Cb,{build:x.get(ue)??null,chatBusy:F,ctx:e,game:ue===
oe?r:null,isLast:ue===se,helpers:w.get(Q.key)??null,pickedHelper:w.get(Q.key)?.helpers.includes(S)?S:null,latestBuild:ue===oe,live:F&&ue===se,turnStartedAt:F&&ue===se?t?.turnStartedAt??null:null,previousModel:Oe[ue]??
null,onClosePlayer:l,onFrame:c,onOpenAsset:J,onPlay:i,onSend:d,playerOpen:ue===oe&&s,root:K,stored:n,turn:Q},Q.key)}),...Sd(t).map((Q,te)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${re} reads this when it finishes`}),a("span",{children:Q.text})]},`q${te}`)),t?.lost?.length&&!F?a(eE,{chat:t,stored:n},
"lost"):null,oe===-1&&(s||In(r))&&b.length&&!F?a("div",{className:"cs-b-her",children:s?a(us,{ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(ho,{game:r,onPlay:i,state:"ready"})}):
null,m.tail]})}),P?f("button",{className:"cs-b-jump",onClick:$,type:"button",children:[a(j,{name:"arrow-down",size:12}),"Latest"]}):null,B?a(ib,{assets:B.assets,chat:t,ctx:e,game:r,index:B.index,onClose:o(
()=>_(null),"onClose"),onIndex:o(Q=>_(te=>({...te,index:Q})),"onIndex"),onSend:n?(...Q)=>qg(n,...Q):null,opener:B.opener,root:K,stored:n,turns:b}):null]})})}o(Rb,"Transcript");function eE({chat:e,stored:t}){
let n=Sd(e).length,r=va();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(j,{name:"debug-pause",size:14}),a("b",{children:`${re} stopped partway through`})]}),
a("p",{className:"cs-small",children:`Hermes restarted while ${re} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n}\
 waiting messages`}.`:`Continue to have ${re} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(L,{disabled:!!(e.
resuming||r),onClick:o(()=>{$f(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(eE,"LostTurnCard");async function Dn(e){let t=await De(gm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Dn,"buildRpc");function Mb({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(hs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(Mb,"BuildPill");var tE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Tb({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=R(!1),[d,p]=R(null),[u,h]=R(null),[m,g]=R(!1),b=G(null);D(()=>{
if(!l){h(null);return}let S=!0;p(null),Oa(n.id,r).then(C=>S&&p(C)).catch(()=>S&&p(!1));let K=o(C=>{b.current&&!b.current.contains(C.target)&&c(!1)},"onDown"),N=o(C=>{C.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",K),window.addEventListener("keydown",N),()=>{S=!1,window.removeEventListener("mousedown",K),window.removeEventListener("keydown",N)}},[l,n.id,r,e]);let y=e[e.
length-1]??null,x=[...e].reverse().map(S=>({build:S,snapshot:Ga(S,d),key:S.key})),A=x.find(({build:S,snapshot:K})=>S.state==="built"||S.state==="unknown"&&K)?.build??null,w=new Set(x.map(S=>S.snapshot?.
id)),v=[];for(let S of Array.isArray(d)?d:[]){let K=String(S.id),N=S.builds?.length||S.reason==="build"&&!S.buildRefs?.length,C=S.reason==="before-restore"||Number.isFinite(S.backup?.at),P=Number.isFinite(
S.backup?.at)?S.backup.at:S.at,k=new Date(P);(C||N&&!w.has(K))&&Number.isFinite(P)&&Number.isFinite(k.getTime())&&v.push({key:`snapshot:${K}`,snapshot:{id:K},at:P,savedAt:tE.format(k),backup:C})}return x.
push(...v.sort((S,K)=>K.at-S.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(L,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(j,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(j,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:S,snapshot:K,key:N,savedAt:C,
backup:P})=>{let k=S===y,E=S===A,T=!S||S.state!=="failed"&&!(E&&k&&n.state!=="changed"),M=K?.id===u?.snapshot.id&&K?.buildRef===u?.snapshot.buildRef,B=S?.title??(P?"Before-restore backup":"Saved snaps\
hot"),_=S?`build #${S.n}`:`${B.toLowerCase()} from ${C}`,F=S?[S.endAt?Mn(S.endAt):null,S.unfinished?"unfinished":null,S.state==="failed"?"didn’t finish":S.state==="unknown"&&!K?"outcome unknown":E?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):P?`${C} · ${K.id}`:C;return f("div",{className:k?"cs-b-brow on":"cs-b-brow",children:[S?a("span",{className:`\
cs-b-bn${S.state==="failed"?" bad":k?"":" old"}`,children:`#${S.n}`}):a(j,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:B}),a("small",{children:F})]}),u?.key===
N?f("span",{className:"cs-b-brow-acts",children:[a(L,{"aria-label":m?"Restoring…":`Restore ${_}`,disabled:m||t||!M||!T,onClick:o(async()=>{g(!0);try{await i(K,_,S?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:m?"Restoring…":S?`Restore #${S.n}`:"Restore snapshot"}),a(L,{disabled:m,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[S?a(L,{onClick:o(()=>{c(!1),s(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,T?a(yt,{label:t?`Wait until ${re} finishes`:K?`Put the game back to ${_}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(L,{disabled:t||m||!K,onClick:o(
()=>h({key:N,snapshot:K}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(Tb,"BuildsMenu");async function Pb(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await De(bm,{game:e,...t},6e4)}catch(d){return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${de(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return I.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return I.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return I.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${de(d).message}`}),!0}return I.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(Pb,"restoreProjectBuild");var nE="/settings?tab=providers";function rE(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(rE,"noProviderReady");function _b(){
let e=Tr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!rE(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(j,{name:"warning",size:14}),f("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Ee} profile yet.`}),` ${re} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${Ee}.`]}),f(L,{onClick:o(()=>I.navigate?.(nE),"onClick"),size:"sm",variant:"outline",children:[a(j,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(_b,"ProviderNotice");var sr=fe({idea:"",plan:!1,rev:0}),ki=fe(!1),Ib="buildNewGame",Db="buildStartWith",bs=fe(!1),Ai=null,oE=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:
0}),"clean");function sE(e){Ne(Ai,Ib,e.idea||e.plan!==bs.get()?{idea:e.idea,plan:e.plan}:null)}o(sE,"save");function Ob(e){Ai=e??null;try{bs.set(Ai?.storage?.get(Db,null)==="plan");let t=Ai?.storage?.
get(Ib,null);sr.set({...oE(t&&typeof t=="object"?t:{plan:bs.get()}),rev:sr.get().rev})}catch{}}o(Ob,"restoreNewGameDraft");function Ei(e){let t=sr.get(),n={...t,...e,rev:t.rev+1};sr.set(n),sE(n)}o(Ei,
"editNewGameDraft");function Gb(e){sr.get().rev===e&&Ei({idea:"",plan:bs.get()})}o(Gb,"clearNewGameDraft");function El(){let e=o(t=>{bs.set(t),Ne(Ai,Db,t?"plan":"build"),sr.get().idea||Ei({plan:t})},"\
choose");return[Z(bs),e]}o(El,"useStartPlan");var iE=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Fb({onStart:e,picker:t=null,updating:n=!1}){let r=Z(sr),s=r.idea,i=r.plan?"plan":"build",l=o(m=>Ei({idea:m}),"setIdea"),
c=o(m=>Ei({plan:m==="plan"}),"setMode"),d=Z(ki),p=G(null);he(()=>{let m=p.current;m&&(m.style.height="auto",m.style.height=`${Math.min(Math.max(m.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(ki.
get()||!s.trim()||n)return;let{rev:m}=sr.get();ki.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&Gb(m)}finally{ki.set(!1)}},"start"),h=o(m=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(m.key)){m.preventDefault();let g=i==="build"?"plan":"build";c(g),m.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"\
cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(m=>l(m.target.value),"onChange"),onKeyDown:o(m=>{m.key==="Enter"&&!m.shiftKey&&!m.nativeEvent?.isComposing&&(m.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),f("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(j,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(_b,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:iE.map(m=>f("button",{"aria-checked":i===m.id,className:i===m.id?"cs-b-opt on":"cs-b-opt","data-mode":m.id,onClick:o(()=>c(
m.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===m.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:m.title}),a("span",{children:m.
text}),a("em",{children:m.ends})]})]},m.id))})]})}o(Fb,"BuildNewGame");var xs=[],mp=new Set,Lb=o(()=>{for(let e of mp)e()},"changed");function fp(){return xs.length?xs[xs.length-1].id:null}o(fp,"wantedBackground");function jb(e){return mp.add(e),()=>mp.delete(e)}o(jb,"on\
BackgroundChange");function ys({id:e}){return he(()=>{let t={id:e};return xs.push(t),Lb(),()=>{xs.splice(xs.indexOf(t),1),Lb()}},[e]),null}o(ys,"Background");var zb=`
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
.cs-cart .slot img.late { animation: cs-watch-in .2s ease-out; }
.cs-cart .ph { align-content: center; background: var(--ui-bg-elevated); color: var(--ui-text-tertiary); display: grid; font: 700 5cqw/1.3 ${X}; gap: 3cqw; height: 100%; letter-spacing: .06em; padding\
: 6cqw; text-align: center; text-transform: uppercase; width: 100%; }
.cs-cart .ph small { color: var(--ui-text-quaternary); font-size: 3.6cqw; }
.cs-cart .hov { display: grid; inset: 0; opacity: 0; place-items: center; position: absolute; transition: opacity .15s; }
.cs-gcard:hover .cs-cart .hov, .cs-cart:focus-visible .hov { opacity: 1; }
.cs-cart .hov span { background: var(--ui-accent); border-radius: 50%; color: var(--ui-bg-editor); display: grid; height: 18cqw; place-items: center; width: 18cqw; }
.cs-cart.ghost::before { filter: grayscale(1); opacity: .28; }
.cs-cart.ghost .slot { color: var(--ui-text-secondary); }
.cs-gcard .info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.cs-gcard h3 { font: 700 20px/1 ${Qe}; letter-spacing: .03em; margin: 0; overflow: hidden; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
.cs-gtag { color: var(--ui-text-secondary); font-size: 12px; line-height: 1.4; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-gtag.none { color: var(--ui-text-quaternary); font-style: italic; }
.cs-gtag.bad { color: var(--ui-red); }
.cs-gline { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 11px ${X}; gap: 4px 12px; min-height: 18px; }
.cs-gst { align-items: center; display: inline-flex; font: 700 10px/1 ${X}; gap: 6px; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
.cs-gst i { background: currentColor; border-radius: 50%; height: 7px; width: 7px; }
.cs-gst.good { color: var(--ui-green); } .cs-gst.warn { color: var(--ui-yellow); } .cs-gst.bad { color: var(--ui-red); } .cs-gst.quiet { color: var(--ui-text-tertiary); }
.cs-cart .nocover { align-items: center; background: color-mix(in srgb, black 72%, transparent); border-radius: 1cqw; bottom: 17.5%; color: white; display: inline-flex; font: 700 3.4cqw/1 ${X}; gap: 1\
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
ont: 700 10.5px/1 ${X}; gap: 8px; letter-spacing: .08em; padding: 7px 11px; text-transform: uppercase; white-space: nowrap; }
button.cs-hwchip { cursor: pointer; }
button.cs-hwchip:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-hwchip i { background: var(--ui-text-quaternary); border-radius: 50%; height: 7px; width: 7px; }
.cs-hwchip.on i { background: var(--ui-green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 22%, transparent); }
.cs-empty { align-items: start; display: grid; gap: 48px; grid-template-columns: minmax(0, 560px) minmax(0, 1fr); }
.cs-empty > .cs-col { gap: 16px; }
.cs-empty > .cs-art { max-width: 340px; }
.cs-gfolder { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 10px; margin-top: 8px; min-width: 0; }
.cs-gfolder > .cs-mono { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`;var Ub=`
.cs-mine { display: flex; flex-direction: column; gap: 14px; }
.cs-sr { clip: rect(0 0 0 0); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
.cs-flash .cs-col { gap: 10px; }
.cs-flash-facts { display: grid; gap: 6px 14px; grid-template-columns: max-content minmax(0, 1fr); margin: 0; }
.cs-flash-fact { display: contents; }
.cs-flash-fact dt { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-flash-fact dd { color: var(--ui-text-primary); font-size: 12.5px; margin: 0; min-width: 0; }
.cs-flash-fact dd.mono { font: 11.5px ${X}; overflow-wrap: anywhere; }
.cs-flash-warn { color: var(--ui-yellow); font-size: 12.5px; margin: 0; }
.cs-flash-notes { color: var(--ui-text-secondary); display: flex; flex-direction: column; font-size: 12px; gap: 4px; margin: 0; padding-left: 16px; }
.cs-flash-devices { display: flex; flex-direction: column; gap: 6px; }
.cs-delete .cs-why { font-size: 11px; font-style: normal; margin-left: 8px; opacity: .8; }
`;async function ir(e,t={},n){try{return await De(vm,{action:e,...t},n)}catch(r){return{ok:!1,error:Ye(r,"install on your Chromatic")}}}o(ir,"askDevice");var hp=fe(0),gp=fe(0),Si=new Map,aE=["scanning","dispatching","flashing"],lE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},cE=o(
()=>hp.set(hp.get()+1),"followFlashes"),$b=o(()=>gp.set(gp.get()+1),"forgetDeviceStatus");function Wb(e){e?.requestId&&Si.set(e.requestId,pn(e)?"following":"told"),cE()}o(Wb,"followFlash");var pn=o(e=>!!e&&
e.phase!=="settled","writing");function Sl(e){return pn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":lE[e?.outcome]??null}o(Sl,"flashLabel");function qb(e){e.outcome===
"succeeded"?I.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&I.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(qb,"tell");function dE(e){for(let t of e){let n=Si.get(t.requestId);pn(t)?n!=="told"&&Si.set(t.requestId,"following"):n==="following"&&(Si.set(t.requestId,"told"),qb(t))}}o(dE,
"observe");function bp(e){let t=_e(),n=Z(hp),r=Z(gp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=be({queryKey:[U,"deviceInstall",r],queryFn:o(()=>ir("status"),"queryFn"),enabled:n>
0||s.some(pn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(pn)||aE.includes(u?.session?.state)||s.some(pn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return D(()=>{n>0&&i.refetch?.()},[n]),D(()=>{dE(l),l.some(p=>p.phase==="\
settled"&&Si.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[U,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await ir("check",{game:p.id});u.ok!==!0?I.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?I.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&qb(u.record),t.invalidateQueries({queryKey:[
U,"games"]}),i.refetch?.()},"check")}}o(bp,"useDeviceOps");function Hb(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(Hb,"Art");function Yb({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(L,{onClick:o(()=>{Pn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(Yb,"GamesFolder");function pE(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(pE,"createSlots");var xp=pE();
function ws({name:e,props:t={},slots:n=xp}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(ws,"Slot");function bo({game:e,...t}){let[n,r,s]=Or(e);return a(On,{...t,image:r,imageRef:n,pending:s})}o(bo,"Cartridge");function On({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,m=G(!1);return m.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?f("span",{className:"nocover",children:[a(j,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(j,{name:"play",
size:22})})},"hov"):null]})}o(On,"CartridgeButton");var xo=fe(null),Qb=o(()=>Z(xo),"useFlash"),uE={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartr\
idge ROM"};function Kl(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?uE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Kl,"installBlocked");var yp=o(e=>xo.get()===e,"current");function vs(e,t){let n={...e,...t};return xo.set(n),n}o(vs,"show");async function Ki(e,t){let n=vs({surface:t,game:e},{step:"finding"}),r=await ir(
"devices",{game:e.id},12e4);if(!yp(n)){r.session&&ir("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?vs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(xo.set(null),I.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=vs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await wp(i,s[0].choice)}o(Ki,"startFlash");async function wp(e,t){let n=vs(e,{step:"reading"}),r=await ir("confirm",{session:e.session,choice:t});if(yp(n)){if(r.ok!==!0){
Nl(),I.notify({kind:"error",message:r.error||"The game could not be read."});return}vs(n,{step:"confirm",facts:r})}}o(wp,"chooseDevice");async function Vb(e){let t=vs(e,{step:"sending"}),n=await ir("f\
lash",{session:e.session,confirm:e.facts.confirm});yp(t)&&xo.set(null),Wb(n.record),n.ok!==!0&&I.notify({kind:"error",message:n.error||"Install failed."})}o(Vb,"confirmFlash");function Nl(){let e=xo.get();
!e||e.step==="sending"||(xo.set(null),e.session&&ir("cancel",{session:e.session}))}o(Nl,"closeFlash");var Jb="gameJobs",Ni=fe(null),vp=new Set,yo=fe({}),wo=fe(0),mE={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Lr=o(e=>mE[e?.kind]??"Working…","jobLabel"),
Ze=o(e=>e?.state==="running","running");function Xb(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Ap(e,n.
payload)}),t("plugin.hermretro.updates",()=>wo.set(wo.get()+1)))}o(Xb,"watchJobs");function Ap(e,t){let n=yo.get()[t.id];yo.set({...yo.get(),[t.id]:t}),!Ze(t)&&n?.state!==t.state&&(wo.set(wo.get()+1),
fE(t),hE(e,t))}o(Ap,"record");function fE(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Yn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Yn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(fE,"removed");function hE(e,t){Gr(e)[t.id]&&(t.state==="failed"&&I.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
I.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Fr(e,t.id))}o(hE,"settle");function Gr(e){return Ni.get()===null&&Ni.set(e.storage.get(Jb,{})??{}),Ni.get()}o(Gr,"started");
function kp(e,t){e.storage.set(Jb,t),Ni.set(t)}o(kp,"keep");function Fr(e,t){let{[t]:n,...r}=Gr(e);kp(e,r)}o(Fr,"forget");function Ep(e){return Gr(e),Z(Ni)}o(Ep,"useStarted");async function jr(e,t,n){
let r=Zr();kp(e,{...Gr(e),[r]:{method:t,params:n}}),vp.add(r);let s;try{s=await De(t,{...n,requestId:r})}catch(i){return i instanceof wn||de(i).notLoaded?(Fr(e,r),{error:Ye(i,"install games")}):{requestId:r}}finally{
gE(e,r)}return s?.ok===!0&&s.job?(Ap(e,s.job),{job:s.job}):(Fr(e,r),{error:s?.error||"The change could not start."})}o(jr,"startJob");function gE(e,t){vp.delete(t);let n=Gr(e)[t];n&&kp(e,{...Gr(e),[t]:{
...n,sentAt:Date.now()}})}o(gE,"sent");function bE(e,t,n){return!vp.has(t)&&(Gr(e)[t]?.sentAt??0)<n}o(bE,"couldSee");function Zb(e,t,n){let r=_e(),s=Z(yo),i=Z(wo),l=Ep(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(Ze)||(n??[]).some(u=>Ze(u.job)),p=be({queryKey:[U,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await De(Nm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return D(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),h=p.data.askedAt??0,m=o(b=>!u.has(b)&&bE(e,b,h),"\
gone");for(let b of p.data.jobs)Ap(e,b);for(let b of Object.keys(Gr(e)))m(b)&&Fr(e,b);let g=Object.values(yo.get()).filter(b=>Ze(b)&&m(b.id));g.length&&(yo.set(Object.fromEntries(Object.entries(yo.get()).
filter(([b])=>!g.some(y=>y.id===b)))),wo.set(wo.get()+1))},[p.data]),D(()=>{i&&(r.invalidateQueries({queryKey:[U,"games"]}),r.invalidateQueries({queryKey:[U,"gameBuildStatus"]}))},[i]),s}o(Zb,"useJobs");
function zr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Ze(r))??n}o(zr,"jobFor");var xE=36e5;function ex(e){let t=_e(),n=be({queryKey:[U,"gameUpdates",e],queryFn:o(()=>De(Bm,{}),"queryFn"),refetchOnMount:"always",refetchInterval:xE,refetchOnWindowFocus:!1,retry:!1});D(()=>{n.data&&
t.invalidateQueries({queryKey:[U,"games"]})},[n.data])}o(ex,"useUpdateCheck");function tx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(tx,"updateLabel");function St(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(St,"formatBytes");var Cl={gbstudio:"GB Studio",gbdk:"GBDK"},As={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function nx(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Cl[e.kind]??e.kind??null:null,e.rom?.size?St(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${yh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(nx,"gameMeta");function rx(e){return`The last build of ${tp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(rx,"fixPrompt");var sx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",ox={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function yE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:kt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>kn(e,t,rx(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>kn(e,t,fi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${re} shows it beside the chat when it is built.`,run:o(()=>kn(e,t,fi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(yE,"primaryAction");function wE(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(wE,"changeRows");function vE({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[m,g]=R(!1),[b,y]=R(!1),x=G(null),A=t.displayTitle||t.title,w=yE(e,t,u),v=!["failed","unbuilt","romChange\
d"].includes(t.state),S=t.card??null,K=n?.cover??t.cover,N=S?.complete&&(t.imageVersion?K:!0),C=!kt(t),P=Kl(t,{hardwareOn:l,busy:r});D(()=>{if(!m)return;let M=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),B=o(F=>{x.current&&!x.current.contains(F.target)&&g(!1)},"onDown"),_=o(F=>{if(F.key==="Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(F.
key==="ArrowDown"||F.key==="ArrowUp"){let O=M(),q=O.indexOf(document.activeElement);F.preventDefault(),O[(q+(F.key==="ArrowDown"?1:O.length-1))%O.length]?.focus?.()}},"onKey");return M()[0]?.focus?.(),
window.addEventListener("mousedown",B),window.addEventListener("keydown",_),()=>{window.removeEventListener("mousedown",B),window.removeEventListener("keydown",_)}},[m]);let k=o(async M=>{g(!1),y(!0);
try{await M()}finally{y(!1)}},"run"),E=o((M,B,_,{disabled:F=!1,why:O}={})=>f("button",{disabled:F,onClick:o(()=>{k(_)},"onClick"),role:"menuitem",title:O,type:"button",children:[a(j,{name:M,size:13}),
a("span",{children:B}),O&&F?a("em",{children:O}):null]},B),"item"),T=[...wE(t,s,E),t.state==="changed"&&t.webExport?E("play","Play last build",()=>u(t.id)):null,v?E("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!P,why:P??void 0}):null,i?.outcome==="unknown"&&d?E("question","Check",()=>d(t)):null,C?E("comment-discussion","Open its chat",()=>kn(e,t)):null,C&&!N&&h?E("sparkle",K?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?E("folder-opened","Show in folder",()=>Pn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?E("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(ws,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:E}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:x,
children:[a(yt,{label:w.title,children:f("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{k(w.run)},"onClick"),type:"button",children:[a(j,{name:w.icon,size:13}),
w.label]})}),a("button",{"aria-expanded":m,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!m),"onClick"),type:"button",children:a(j,
{name:"chevron-down",size:12})}),m&&!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"menu",children:T}):null]})}o(vE,"GameActions");function AE({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(AE,"LayoutTag");function kE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(kE,"DuplicateTag");var EE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function SE({game:e,job:t,deviceOp:n}){if(Ze(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),Lr(t)]});let r=Sl(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return pn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",tx(e.install.update)):r?s(EE[n.outcome]??"bad",r):null}o(SE,"ChangeTag");function ix({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,m,g]=Or(t),b=t.displayTitle||t.title,y=t.card??null,x=Ze(n)||pn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),w=A&&!x,[v,S]=ox[t.state]??
(t.state==="unchecked"?[]:ox.unbuilt),K=S?nx(t,{kind:!1}):[],N=K[K.length-1];return f("article",{className:"cs-gcard",children:[a(On,{disabled:!w,image:m,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):y?.tagline?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).join(`
`),children:y.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:K.join(" · "),children:[S?f("span",{className:`cs-gst ${v}`,children:[a("i",
{}),S]}):null,a("span",{children:N}),a(SE,{deviceOp:s,game:t,job:n}),a(AE,{layout:t.layout}),a(kE,{folders:t.duplicateId})]})]}),a(vE,{ctx:e,game:t,image:m,busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:u,onPlay:p})]})}o(ix,"GameCard");var Ur=fe(null),KE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function lx(e){let t={
game:e,plan:null};Ur.set(t);let n;try{n=await De(Us,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Ye(r,"delete games")}}if(Ur.get()===t){if(n?.ok!==!0){Ur.set(null),I.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Ur.set({game:e,plan:n})}}o(lx,"askDelete");var ax=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function NE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:KE[e.code]??"Not now"}o(NE,"why");function cx({ctx:e}){let t=Z(Ur),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Ur.
set(null);let c=await jr(e,Us,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&I.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=NE(l,n);return a(L,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[ax(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):ax(l.part,
n.choices.length===1)},l.part)}):[];return a(Tt,{open:!!t,onOpenChange:o(l=>{l||Ur.set(null)},"onOpenChange"),children:t?f(Pt,{className:"cs-delete",children:[a(bt,{children:a(xt,{children:`Delete ${r}\
?`})}),n?null:a(Le,{quiet:!0,children:"Reading the game…"}),a(_t,{children:[...i,a(L,{onClick:o(()=>Ur.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(cx,
"DeleteDialog");var dx=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function CE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(CE,"lastFlashedLine");function Bl({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Bl,"Fact");function Rl({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Rl,"Notes");function BE(e){if(e.step==="finding")return a(Le,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Rl,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(L,{onClick:o(()=>{wp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:dx(t)},t.choice))}),a(Rl,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Bl,{label:"Version",value:t.version??"—"}),a(Bl,{label:"Device",value:dx(t.device)}),
a(Bl,{label:"ROM size",value:St(t.sizeBytes,{unit:"KB"})}),a(Bl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:CE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Rl,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(Le,{children:"Re\
ading the game…"}),a(Rl,{diagnostics:e.diagnostics})]})}o(BE,"body");function RE(e){let t=a(L,{disabled:e.step==="sending",onClick:Nl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(L,{onClick:o(()=>{Ki(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(L,{disabled:e.step==="sendin\
g",onClick:o(()=>{Vb(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(RE,"actions");function Sp({surface:e}){let t=Qb(),n=!!(t&&t.surface===e);return a(Tt,{open:n,onOpenChange:o(
r=>{r||Nl()},"onOpenChange"),children:n?f(Pt,{className:"cs-flash",children:[a(bt,{children:a(xt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),BE(t),a(_t,{children:RE(t)})]}):null})}
o(Sp,"FlashDialog");var ME=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function TE(e,t,n){let r=t.expect?.baseline??{},s=e?zr(n,e):null;return!e||Ze(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(TE,"changedSince");function px({ctx:e,jobs:t,games:n}){let r=Ep(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?TE(i,s,t):!1;D(()=>{s&&l&&Fr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Fr(e,s.id),d==="keep_mine"||!p)return;let u=await jr(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&I.notify({kind:"error",message:u.error})},"choose");return a(Tt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Fr(e,s.id)},"onOpenChange"),children:f(Pt,{className:"cs-dl-choice",children:[a(bt,{children:a(
xt,{children:"You edited this game"})}),a(_t,{children:ME.map(([d,p])=>a(L,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(px,"ChoiceDia\
log");var PE=66e4;function ux(){let[e,t]=R(""),[n,r]=R(null),[s,i]=R(null),l=G(""),c=G(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,m;r(u);try{m={link:u,answer:await De(Sm,{link:u},PE)}}catch(g){m={link:u,error:Ye(g,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(m))},"read"),review:s,close:o(()=>i(null),"close")}}o(ux,"useLinkReview");function mx({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return f("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(L,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(mx,"LinkBox");function _E(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(_E,"blocker");var IE=60,fx=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function DE(e,t){return[...e].length>IE?"Too long":t.some(n=>fx(n)===fx(e))?"Taken":null}o(DE,"titleBlocker");var OE=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Kp({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Kp,"List");function GE({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Kp,{items:[...e.deleted,...n?[OE(n,"chat")]:[]],title:"Deleted"}),a(Kp,{items:e.replaced,title:"Replaced"}),a(Kp,{items:e.added,title:"Added"})]})}
o(GE,"Changes");function hx({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=R(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=R(()=>new Set);D(()=>h(new Set),[e]),D(()=>jo("game\
s.removed",v=>{v?.left&&h(S=>new Set(S).add(v.id))}),[]);let m=o(()=>{i(null),r()},"close"),g=o(v=>{i(null),n(v)},"choose"),b=o(async()=>{let v={plan:null};i(v);let S;try{S=await De(Us,{action:"plan",
id:l.id})}catch(K){S={ok:!1,error:Ye(K,"overwrite games")}}if(S?.ok!==!0){m(),I.notify({kind:"error",message:S?.error||"The game could not be read."});return}i(K=>K===v?{plan:S}:K)},"overwrite"),y=o(()=>[
a(bt,{children:a(xt,{children:`You already have ${l.title}`})},"head"),a(_t,{children:[a(L,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(L,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(L,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let v=p?_E(
p):null;return[a(bt,{children:a(xt,{children:`Overwrite ${l.title}?`})},"head"),p?a(GE,{changes:d,plan:p},"changes"):a(Le,{quiet:!0,children:"Reading the game…"},"reading"),a(_t,{children:[a(L,{disabled:!p||
!!v,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:v??void 0,variant:"destructive",children:v?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:v})]}):"Overwrite"},"overwrite"),a(L,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let v=s.title.trim(),S=DE(v,c.taken.filter(C=>!u.
has(C.id)).map(C=>C.title)),K=!!v&&!S,N=o(()=>{K&&g({choice:"rename",holder:l.id,title:v})},"submit");return[a(bt,{children:a(xt,{children:"Rename"})},"head"),a(ta,{"aria-label":"Title",autoFocus:!0,onChange:o(
C=>i({title:C.target.value}),"onChange"),onFocus:o(C=>C.target.select(),"onFocus"),onKeyDown:o(C=>{C.key==="Enter"&&!C.nativeEvent?.isComposing&&(C.preventDefault(),N())},"onKeyDown"),value:s.title},"\
title"),a(_t,{children:[a(L,{disabled:!K,onClick:N,size:"sm",title:S??void 0,variant:"default",children:S?f("span",{children:["Rename",a("em",{className:"cs-why",children:S})]}):"Rename"},"rename"),a(
L,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(Tt,{open:!!(t&&d),onOpenChange:o(v=>{v||m()},"onOpenChange"),children:t&&d?a(Pt,{className:"cs-dl\
-conflict",children:o(()=>s===null?y():"title"in s?A():x(),"shown")()}):null})}o(hx,"ConflictDialog");var gx=[["game","Install game"],["game+source","Install game + source"]];function bx(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(bx,"blocker");var Np=o(e=>St(e,e<1e6?{unit:"KB"}:{}),"bytes");function FE(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Np(n(t.mode)):null:[n("game")?Np(n("game")):null,r?`${Np(r)} with source`:null].filter(Boolean).join(", ")||null}o(FE,"sizes");function LE(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(LE,"findings");function xx({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=R(null),[c,d]=R(null),p=i?n[i.requestId]:null,u=Object.values(n).find(k=>k.kind==="install"&&k.game===t.id&&Ze(k))??null,m=(t.alreadyInstalled??[]).find(k=>k.sameSource)??null,g=m?null:t.conflict??
null,b=m?.id??g?.holder.id,y=b?r.find(k=>k.id===b):null,x=y?zr(n,y):null,A=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",w=Ze(p)||Ze(x)||!!u;D(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let v=o(async(k,E={})=>{let T={source:t.source,commit:t.commit,mode:k,title:t.title,identity:t.id,...E},M=await jr(e,Km,T);M.error?I.notify({kind:"error",message:M.error}):l({requestId:M.
job?.id??M.requestId,mode:k})},"install"),S=o((k,E,T,M)=>a("span",{title:T??void 0,children:a(L,{disabled:!!T||w||A,onClick:M,size:"sm",variant:k==="game"?"default":"outline",children:Ze(p)&&i?.mode===
k?Lr(p):E})},k),"button"),K=!!m&&m.ref===t.source?.ref&&m.commit===t.commit,N=m?[K?S("installed","Installed","This version is installed.",null):S(m.mode,"Update",bx(t.modes?.[m.mode]),()=>v(m.mode,{holder:m.
id}))]:gx.map(([k,E])=>S(k,E,bx(t.modes?.[k]),()=>g?d(k):v(k))),C=K?[]:m?[m.mode]:gx.map(([k])=>k),P=t.containsCode&&C.includes("game+source")?f("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return f("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,f("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,FE(t,m),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:LE(t).map(k=>a("li",{children:k.message},k.message??k.code))}),f("div",{className:"cs-dl-actions",children:[...N,u&&!(Ze(p)&&u.id===p.id)?f("span",{className:"cs-g\
st",children:[a("i",{}),Lr(u)]},"job"):null,P,a(L,{disabled:w,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(hx,{conflict:g,mode:c,onChoose:o(k=>{let E=c;d(null),v(E,{conflict:k})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(xx,"ReviewCard");async function Cp(e,t,n){let r=await jr(e,t,n);r.error&&I.notify({kind:"error",message:r.error})}o(Cp,"changeGame");var yx=o(e=>({update:o(t=>Cp(e,Qc,{id:t.id}),"update"),goBack:o(t=>Cp(e,km,{id:t.id}),
"goBack"),reinstall:o(t=>Cp(e,Qc,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function jE({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(jE,"Read");function zE({job:e}){return f("article",{className:"cs-gcard",children:[a(bo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),Lr(e)]})})]})]})}o(zE,"Installing");function UE({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>zr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(Ze).map(s=>`${n[s.game]??s.title}: ${Lr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(UE,"Announcer");function wx({ctx:e,cards:t=[],games:n,jobs:r}){let s=ux(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&Ze(c)&&c.game!==i?.id);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[f("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(mx,{review:s})]}),a(jE,{review:s}),i?a(xx,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(zE,{job:c},c.id))]}):null,a(px,{ctx:e,games:n,jobs:r}),a(UE,{games:n,jobs:r})]})}o(wx,"Downloaded");function $E({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(L,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o($E,"DeviceStrip");function vx({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=bp([e]),s=Kl(e,{hardwareOn:t,busy:Ze(e.job)||pn(r[e.id]??e.deviceOp)});return[a(os,{disabled:!!s,
icon:"desktop-download",run:o(()=>Ki(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Sp,{surface:"bar"},"dialog")]}o(vx,"InstallButton");function WE({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(WE,"DeviceChip");function qE({games:e,ops:t}){let n=e.map(r=>[r,Sl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(qE,"FlashAnnouncer");function HE({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(j,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(HE,"NewGameCard");function YE({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(Yb,{ctx:e,path:t.data?.gamesDir},"folder"),m=yx(e),g=f(L,{onClick:c,size:"sm",variant:"default",children:[a(j,{name:"add",size:14}),"New game"]}),b=[a(Sp,{surface:"shelf"},"flash"),a(cx,
{ctx:e},"delete"),a(qE,{games:u??[],ops:r.ops},"announce")],y=o(w=>a(ix,{ctx:e,game:w,job:zr(n,w),changes:m,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:lx,onInstall:o(
v=>Ki(v,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},w.id),"card"),x=a(wx,{ctx:e,cards:(u??[]).filter(w=>w.section==="downloaded").map(y),games:u??[],jobs:n},"downloaded"),A=s?a(ft,{children:s}):null;
return s&&!u?.length?[a(cl,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:A}),a("div",{children:g})]},"err")]:u?u.length?
[a(cl,{title:"Your games",children:[a(WE,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),A?a("div",{role:"alert",children:A},"err"):null,f("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(w=>w.section!=="downloaded").map(y),
a(HE,{onNewGame:c},"new")]})]},"mine"),x,h,...b]:[a($E,{hardwareOn:i,onSetUpDevice:d},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(ft,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(L,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(Hb,{})]},"e\
mpty"),x,...b]:[a(cl,{title:"Your games"},"head"),a(Le,{quiet:!0,children:"Reading your games…"},"wait")]}o(YE,"GamesPage");function Ax({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=Zb(e.ctx,e.viaProfile,e.games.data?.games),s=bp(e.games.data?.games);return ex(e.viaProfile),a(YE,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Yn("games.coverRequested",{game:i,prompt:sx}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(Ax,"Games");var kx=`
.cs-dl { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.cs-dl-head { align-items: center; display: flex; flex-wrap: wrap; gap: 10px 18px; }
.cs-dl-title { font: 700 13px/1 ${X}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
.cs-dl-link { align-items: center; display: flex; flex: 1 1 320px; gap: 8px; max-width: 560px; min-width: 0; }
.cs-dl-link input { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 6px; color: var(--ui-text-primary); flex: 1; font: 12.5px ${X}; height: 30px; min-w\
idth: 0; padding: 0 10px; }
.cs-dl-link input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-dl-review { align-items: start; background: var(--ui-bg-quaternary); border-radius: 8px; display: grid; gap: 16px; grid-template-columns: auto minmax(0, 1fr); max-width: 720px; padding: 14px; }
.cs-dl-review .cover { height: 144px; image-rendering: pixelated; width: 160px; }
.cs-dl-review h3 { font: 700 20px/1 ${Qe}; letter-spacing: .03em; margin: 0; text-transform: uppercase; }
.cs-dl-meta { color: var(--ui-text-tertiary); font: 11.5px ${X}; margin: 0; }
.cs-dl-findings { color: var(--ui-text-secondary); display: flex; flex-direction: column; font-size: 12px; gap: 4px; margin: 0; padding-left: 16px; }
.cs-dl-findings:empty { display: none; }
.cs-dl-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px 10px; margin-top: 4px; }
.cs-gline .cs-gst.change { line-height: 1.3; white-space: normal; }
.cs-gline .cs-gst.change i { flex: none; }
.cs-dl .cs-sr { clip: rect(0 0 0 0); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
.cs-dl-conflict .cs-why { font-size: 11px; font-style: normal; margin-left: 8px; opacity: .8; }
.cs-dl-changes { display: flex; flex-direction: column; gap: 12px; max-height: 50vh; overflow-y: auto; }
.cs-dl-changes h4 { font: 700 11px/1 ${X}; letter-spacing: .08em; margin: 0 0 6px; text-transform: uppercase; }
.cs-dl-changes ul { color: var(--ui-text-secondary); display: flex; flex-direction: column; font: 12px ${X}; gap: 2px; margin: 0; overflow-wrap: anywhere; padding-left: 16px; }
@container (max-width: 520px) { .cs-dl-review { grid-template-columns: 1fr; } }
`;var Ex={id:"games",label:"Games",Page:Ax,css:[zb,kx,Ub],register:Xb,listens:{"games.removed":$b},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[vx]}};function Sx({game:e}){let[t,n]=Or(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(j,{name:e?"game":"sparkle",size:12})})}o(Sx,"SwitcherThumb");function Kx(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${re} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(As[i.state]??As.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(Kx,"switcherEntries");var Bp=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${re} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),QE=o(e=>(As[e.state]??As.unbuilt)[1],"libraryWhen");function Nx({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=R(!1),[m,g]=R("menu");D(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,y]=R(""),[x,A]=R(null),w=G(null),v=G(null),S=e.filter($=>$.key!==n),K=S.filter($=>$.state?.waiting).length,N=S.filter($=>$.state?.busy&&!$.
state?.waiting).length,C=S.some($=>$.state?.unread),P=b.trim().toLowerCase(),k=P?t.filter($=>$.title.toLowerCase().includes(P)):t,E=o(()=>{h(!1),g("menu"),y(""),A(null)},"close");D(()=>{if(!u)return;let $=o(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),le=o(J=>{w.current&&!w.current.contains(J.target)?E():x&&!J.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),V=o(J=>{if(J.key==="Escape")J.preventDefault(),x?A(null):m==="library"?(g("menu"),y("")):(E(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(J.key==="ArrowDown"||J.key==="\
ArrowUp"){let oe=$(),we=oe.indexOf(document.activeElement);J.preventDefault(),oe[(we+(J.key==="ArrowDown"?1:-1)+oe.length)%oe.length]?.focus?.()}},"key");return document.addEventListener("mousedown",le),
window.addEventListener("keydown",V),()=>{document.removeEventListener("mousedown",le),window.removeEventListener("keydown",V)}},[u,m,!!x]),D(()=>{if(u)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(m==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let $=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];($.find(le=>le.
getAttribute("aria-current")==="true")??$[0])?.focus?.()}},[u,m,x?.key]);let T=o($=>{E(),s($)},"pick"),M=o(($,le,V)=>{if(!$.stored)return;let J=v.current?.getBoundingClientRect?.();A({key:$.key,x:J?le-
J.left:16,y:J?V-J.top:16})},"openMenuAt"),B=x?e.find($=>$.key===x.key):null,_=B?f("div",{"aria-label":`${B.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:o(()=>{E(),i(B.stored)},"onClick"),role:"menuitem",type:"button",children:[a(j,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!B.
state?.busy,onClick:o(()=>{E(),B.pending?c(B.pending):l(B.game)},"onClick"),role:"menuitem",title:B.state?.busy?`Wait for ${re} to finish first`:void 0,type:"button",children:[a(j,{name:"close",size:12}),
B.pending?"Discard":"Stop editing"]})]}):null,O=e.filter($=>$.game).map($=>$.title),q=O.length?O.length===1?`${O[0]} is already open above.`:O.length===2?`${O[0]} and ${O[1]} are already open above.`:
`${O.length} games you’re editing are already open above.`:null,z=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>T("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(j,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(j,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(j,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map(($,le)=>f("button",{"aria-current":n===$.key?"true":void 0,className:`cs-b-game${$.
state?.waiting?" wait":""}`,onClick:o(()=>T($.key),"onClick"),onContextMenu:o(V=>{$.stored&&(V.preventDefault(),M($,V.clientX,V.clientY))},"onContextMenu"),onKeyDown:o(V=>{if($.stored&&(V.key==="Conte\
xtMenu"||V.shiftKey&&V.key==="F10")){V.preventDefault();let J=V.currentTarget.getBoundingClientRect();M($,J.left+40,J.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Sx,{game:$.game}),
f("span",{className:"nm",children:[a("b",{children:$.title}),a("small",{children:$.sub})]}),Bp($.state),le<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",le+1]}):null]},$.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(j,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(j,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o($=>y($.target.value),"onChange"),onKeyDown:o($=>{$.key==="Enter"&&k[0]&&($.preventDefault(),T(k[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:k.map($=>f("button",{className:"cs-b-game",onClick:o(()=>T($.id),"onClick"),role:"menuitem",type:"button",children:[a(Sx,{game:$}),f("span",{className:"nm",children:[a("b",{children:$.
title}),a("small",{children:QE($)})]}),a("span",{className:"go",children:"Start editing"})]},$.id))},"shelf"),k.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:P?"No game by that name.":
"Every game is already open above."},"none"),q?a("p",{className:"cs-b-sw-foot",children:q},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?E():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(j,{name:"chevr\
on-down",size:14})]}),K?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:S.filter($=>$.state?.waiting).map($=>$.title).join(", "),type:"button",children:`${K} needs you`}):N?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):C?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:v,role:"menu",children:[...m==="library"?H:z,_]}):null]})}o(Nx,"BuildSwitcher");var Rp=126,Cx=560;function VE(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(VE,"shelfOrder");function JE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(JE,"labelNote");function XE(e,t,n){let r=Math.max(1,Math.floor((e+26)/Rp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(XE,"shelfFit");function Bx({entries:e,others:t,onSelect:n,onAll:r}){let s=G(
null),[i,l]=R({width:5*Rp,height:Cx});D(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*Rp),height:u.clientHeight}),
"measure"),m=new ResizeObserver(h);return m.observe(u),h(),()=>m.disconnect()},[]);let c=VE(e);if(!c.length||i.height<Cx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(
0,XE(i.width,c.length,t.length>0)),p=c.length-d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-\
shelf-cart${u.state?.waiting?" wait":""}`,children:[a(bo,{game:u.game,label:`${u.title}, ${u.sub}`,note:JE(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[
a("b",{title:u.title,children:u.title}),f("small",{children:[Bp(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"\
cs-b-shelf-more",onClick:o(()=>r(c.length>d.length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.
length?"With your library":"Being worked on"})]})]},"all"):null]})}o(Bx,"CartShelf");var ZE=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],Ml={height:176,width:264},Rx=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage");function eS({at:e,asset:t,text:n,onSave:r,onCancel:s}){let[i,l]=R(n);return f("form",{className:`cs-b-pm-note${e.up?" up":""}`,onSubmit:o(c=>{c.preventDefault(),r(i.trim())},"onSubm\
it"),style:{height:Ml.height,left:e.x,top:e.y},children:[a("span",{className:"cs-b-pm-eyebrow",children:`Note on ${t.name}`}),a("textarea",{"aria-label":`Note on ${t.name}`,autoFocus:!0,onChange:o(c=>l(
c.target.value),"onChange"),onKeyDown:o(c=>{c.key==="Escape"&&s()},"onKeyDown"),rows:3,value:i}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-\
pm-btn quiet",onClick:s,type:"button",children:"Cancel"}),a("button",{className:"cs-b-pm-btn go",type:"submit",children:n?"Save note":"Add note"})]})]})}o(eS,"NotePopover");function Mx({game:e,notes:t,
onNotes:n}){let r=Wa(e?.id,e?.sourceDigest),[s,i]=R(null),[l,c]=R(null),d=ZE.map(([g,b])=>[g,b,(r||[]).filter(y=>y.kind===g)]).filter(([,,g])=>g.length),p=d.find(([g])=>g===s)??d[0],u=o(g=>g.filter(b=>t[b.
path]).length,"noted"),h=o((g,b)=>{let y=g.currentTarget.closest(".cs-b-tx")?.getBoundingClientRect()??{bottom:window.innerHeight,right:window.innerWidth},x=g.clientY+Ml.height>y.bottom;c({asset:b,at:{
up:x,x:Math.max(8,Math.min(g.clientX,y.right-Ml.width-8)),y:x?g.clientY-Ml.height:g.clientY}})},"openNote"),m=o(g=>{let{[l.asset.path]:b,...y}=t;n(g?{...y,[l.asset.path]:{name:l.asset.name,text:g}}:y),
c(null)},"save");return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${d.reduce((g,[,,b])=>g+b.length,0)} pieces`:"Art"}),d.length>1?a("div",{className:"\
cs-b-pm-tabs",role:"tablist",children:d.map(([g,b,y])=>f("button",{"aria-selected":g===p[0],className:g===p[0]?"on":"",onClick:o(()=>i(g),"onClick"),role:"tab",type:"button",children:[b,a("b",{className:u(
y)?"note":"",children:u(y)?`${y.length} · ${u(y)} noted`:y.length})]},g))}):null,p?a("div",{className:"cs-b-pm-assets",children:p[2].map(g=>f("div",{className:`cs-b-pm-asset${t[g.path]?" noted":""}${l?.
asset.path===g.path?" open":""}`,onClickCapture:o(b=>{b.stopPropagation(),h(b,g)},"onClickCapture"),children:[a(lo,{asset:{path:g.path,version:`list:${g.modifiedAt}`},size:"lg"}),a("span",{children:g.
name})]},g.path))}):null,l?a(eS,{asset:l.asset,at:l.at,onCancel:o(()=>c(null),"onCancel"),onSave:m,text:t[l.asset.path]?.text??""},l.asset.path):null]})}o(Mx,"ArtCard");var tS={done:"Done",now:"Building",next:"Next"};function nS(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?st(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(nS,"doing");function rS({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(bo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[In(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(ws,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(rS,"Ready");function Tx({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(rS,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:nS(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(j,{name:"check",
size:12}):null,a("em",{children:tS[p.state]})]},u))})]})}o(Tx,"BuildProgress");function oS(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(oS,"sections");function Px({plan:e}){let t=co.map(n=>[n,e.approved.includes(n)?gh(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...oS(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Rn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${re}`})]})]})}o(Px,"PlanSheet");function _x({plan:e,work:t,onWork:n}){let r=ii.findIndex(([s])=>s===hh(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:ii.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(j,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(_x,"PlanTrack");var sS=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Ix({questions:e,onSend:t}){let[n,r]=R(0),[s,i]=R(()=>e.map(()=>"")),l=G(null),c=n===e.length-1;D(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,m)=>m===n?p:h);i(
u),c?t(sS(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Ix,"QuestionForm");function iS({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Rn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),Rn[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(iS,"SkipDialog");function Dx({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=R(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Rn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(iS,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Dx,"Revie\
wBar");var aS={"D-pad":["←","↑","↓","→"],Up:["↑","W"],Down:["↓","S"],Left:["←","A"],Right:["→","D"],A:["Z"],B:["X"],Start:["Enter"],Select:["P"]},Ox=o(e=>e.map(t=>a("kbd",{children:t},t)),"ke\
ys");function lS({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f(
"tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:Ox(aS[t.button]??[])}),a("td",{children:Ox([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mou\
se"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}o(lS,"Controls");var Gx=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("s\
pan",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Fx({brief:e}){return f("div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Br\
ief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Gx("How it plays",a("ul",{children:e.plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?Gx("Controls",a(lS,{controls:e.controls})):
null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Fx,"BriefCard");var cS="ABCDEFGHIJKL";function dS({stage:e,option:t}){return e==="cover"?a(On,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(dS,"Pictu\
re");function Lx({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Rn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(dS,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:cS[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Lx,"OptionsCard");function Mp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Mp,"LevelCard");function jx({plan:e,game:t,pick:n,onPick:r,notes:s,onNotes:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?
c.title?a(Fx,{brief:c}):null:l==="art"?a(Mx,{game:t,notes:s,onNotes:i}):l==="level"?c.tuning?.length?a(Mp,{tuning:c.tuning}):null:c.options?.length?a(Lx,{onPick:co.includes(l)?r:null,options:c.options,
pick:n,stage:l}):null}o(jx,"StageCard");function zx({children:e}){let t=G(null);return D(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(zx,
"PlanTail");function pS(e,t,n){let r=co.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Rn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Ya}${s}. Skip the rest of the reviews and build the\
 game.`:`${Ya}${s}.`}o(pS,"approvalMessage");function uS(e,t,n){let[r,s]=R(null),i=e?JSON.stringify(e):null,l=o(()=>i?Dn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return D(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(uS,"usePlan");function Ux({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,m]=uS(p,u,p&&u?r?.items?.length??0:0),[g,b]=R(!1),[y,x]=R(null),[A,w]=R({}),v=h?.shown??null;if(D(()=>{x(null),w({})},
[v]),D(()=>{p&&!u&&c()},[u]),!h)return null;let S=h,K=co.includes(v)?S.cards[v]?.options??[]:[],N=!!v&&!u,C=Object.keys(A).length,P=N&&v==="level"?S.cards.level?.tuning??[]:[],k=o(async T=>{let M=await Dn(
{action:"approve",...p,pick:y,rest:T,review:S.review,stage:v}).catch(()=>null);M?.ok?s(pS(S,y,T)):I.notify({kind:"error",message:M?.error??"Could not approve it."}),m()},"approve"),E=null;return S.building?
E=a(Tx,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:S}):N&&!(l&&P.length)&&(E=a(jx,{game:t,notes:A,onNotes:w,onPick:x,pick:y,plan:S})),{ask:S.questions.length&&!u?a(Ix,{onSend:o(T=>{s(T)},"o\
nSend"),questions:S.questions},S.questions.join(`
`)):null,placeholder:N?"Or say what to change…":null,review:N?a(Dx,{notes:C,onApprove:o(T=>{k(T)},"onApprove"),onNotes:o(()=>{s(Rx(A)),w({})},"onNotes"),plan:S,ready:!K.length||y!=null}):null,sheet:a(
Px,{plan:S}),track:a(_x,{onWork:o(()=>b(!g),"onWork"),plan:S,work:g}),view:{aside:P.length?a(Mp,{tuning:P}):null,quiet:!g,tail:E?a(zx,{children:E},S.building?"build":v):null}}}o(Ux,"usePlanSession");function $x(e,t,n){let[r]=R(()=>t!==null?t:Ue(e,"buildSelected","new")||"new"),s=t??r;return D(()=>{if(t===null){n(s);return}Ne(e,"buildSelected",t)},[e,n,s,t]),s}o($x,"useBuildSelection");function Wx({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:m=!1,backendReady:g=!0,
updating:b=!1}){let y=Z(Ce),x=Z(Wo),[A,w]=Fh(e),v=Z(Er),[S,K]=R({bound:{},released:{}}),N=$x(e,n,r),C=ce(()=>t.map(W=>{let me=W.session&&S.released[W.id]!==W.session.storedId?W.session:null,ve=S.bound[W.
id],Me=me?.storedId,We=(!Me||Me===ve?.replaces?ve?.stored:null)??Me??null;return{...W,session:me,title:W.displayTitle||W.title,buildSession:We}}),[t,S.bound,S.released]),P=ce(()=>[...Array.isArray(s)?
s:[],...i.filter(W=>!(s??[]).some(me=>me.storedId===W.storedId))].filter(W=>!C.some(me=>me.buildSession===W.storedId)),[s,i,C]),k=N.startsWith("pending:")?N.slice(8):null,E=k?C.find(W=>W.buildSession===
k):null;D(()=>{E&&r(E.id)},[E?.id]),D(()=>{P.some(W=>y[W.storedId]?.busy===!1)&&u()},[P.map(W=>y[W.storedId]?.busy).join(",")]);let T=E??C.find(W=>W.id===N)??null,M=P.find(W=>W.storedId===k)??null,B=N!==
"new"&&!T&&!M,_=c&&B&&!k&&p.includes(N),F=c&&B&&(k?!y[k]?.busy:!_),O=B&&(!c||!k);D(()=>{F&&ne("new")},[F,N]),D(()=>(Ra.set(T?.id??null),()=>Ra.set(null)),[T?.id]);let q=!!(T?.session&&T.session.thisProfile===
!1),z=q?null:T?.buildSession??M?.storedId??null,H=z?y[z]:null,[$,le]=R({}),V=T&&z&&$[T.id]===z?z:null,J=!!(T&&!q&&(!z||V));D(()=>{le(W=>{let me=Object.entries(W).filter(([ve,Me])=>C.some(We=>We.id===ve&&
We.buildSession===Me));return me.length===Object.keys(W).length?W:Object.fromEntries(me)})},[C]);let[oe,we,se]=Zd(e,N==="new"||J),Oe=v.has(T?.id),ae=!!(H?.opening||z&&!J&&!H?.runtime&&!H?.failure&&!H?.
missing&&!H?.deleted);D(()=>{z&&H?.runtime&&Lf(z,H.runtime)},[z]),D(()=>{!z||H?.runtime||H?.opening||H?.failure||H?.deleted||(T?.session?.storedId===z&&T.session.exists===!1?Se(z,W=>W.missing?W:{...W,
missing:!0}):La(z,T?.id))},[z,H?.runtime]),D(()=>{z&&H&&!H.busy&&(H.lastCompleteAt??0)>(H.seenAt??0)&&Se(z,W=>({...W,seenAt:Date.now()}))},[z,H?.lastCompleteAt,H?.busy]);let{onClosePlayer:Q,onFrame:te,
onPlay:ue,playerOpen:ke}=Ug(h,T,H,!O&&!q),ne=o(W=>{g&&h.choose(W===N?null:()=>r(W))},"select"),Ge=o(()=>Et()?(I.notify({kind:"warning",message:ln}),!0):!1,"refuseWhileUpdating"),ye=o(async({idea:W,name:me,
plan:ve})=>{if(Ge())return!1;let Me=null;try{Me=await Nd(me.trim()||"New game",oe);let We=await Dn({action:"start",stored:Me,name:me.trim()||null,plan:ve}),yn=await ap(Me,We?.pending?.createdAt);if(!await io(
Me,W.trim(),W.trim(),[],{mustLand:!0}))return Dn({action:"cancel",stored:Me}).catch(()=>{}),Et()||I.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first messag\
e."}),!1;let Gs={storedId:Me,name:me.trim()||null,createdAt:Date.now()/1e3};return l(Wt=>[...Wt,Gs]),h.accept(yn,()=>r(`pending:${Me}`)),u(),!0}catch(We){return I.notify({kind:"error",message:`Could n\
ot start the conversation: ${de(We).message}`}),Me&&Dn({action:"cancel",stored:Me}).catch(()=>{}),!1}},"startGame"),Ke=o(async W=>{try{await Dn({action:"cancel",stored:W.storedId})}catch(me){I.notify(
{kind:"error",message:`Could not discard it: ${de(me).message}`});return}l(me=>me.filter(ve=>ve.storedId!==W.storedId)),ne("new"),u()},"discard"),Te=J?null:z,xe=Te?H:null,dt=xe?.unsettled?null:xe?.items??
null,rt=S.bound[T?.id],Bt=rt&&rt.stored===z?rt.replaces??T.id:z??T?.id??"",[gt,nn]=R(null),[rn,Re]=R(null),Pe=G(null);(!xe?.busy||Pe.current===null)&&(Pe.current=dt);let Vr=ce(()=>Qa(nr(Pe.current??[])),
[Pe.current]),on=o(async(W,me=[],ve=W,Me)=>{if(Ge())return!1;let We=h.state.get().capture();if(!J)return We&&await We,z?io(z,W,ve,me,Me):!1;let{id:yn,title:Gs}=T;if(Er.get().has(yn))return!1;Er.set(new Set(
[...Er.get(),yn]));try{let Wt=await Nd(Gs,oe);return Ge()?!1:(await Promise.all([Dn({action:"bind",game:yn,stored:Wt,...V?{replace:V}:{}}),We]),K(Fs=>({...Fs,bound:{...Fs.bound,[yn]:{stored:Wt,replaces:z}}})),
u(),await io(Wt,W,ve,me,Me))}catch(Wt){return I.notify({kind:"error",message:`Could not start the conversation: ${de(Wt).message}`}),!1}finally{Er.set(new Set([...Er.get()].filter(Wt=>Wt!==yn)))}},"se\
nd"),pt=o(()=>{T&&z&&H?.missing&&!Er.get().has(T.id)&&le(W=>({...W,[T.id]:z}))},"startOver"),Rt=o(async W=>{let me=W?.buildSession;if(me){try{await Dn({action:"unbind",game:W.id,stored:me})}catch(ve){
I.notify({kind:"error",message:`Could not stop editing ${W.title}: ${de(ve).message}`});return}$e("session.set_hidden",{session_id:me,hidden:!1}).catch(ve=>console.warn("[hermretro] could not show the\
 old conversation in the sidebar:",de(ve).message)),K(ve=>{let Me={...ve.bound};return delete Me[W.id],{...ve,bound:Me,released:{...ve.released,[W.id]:me}}}),N===W.id&&ne("new"),u()}},"stopEditing"),zn=G(
{key:"",value:{}}),Mo=ce(()=>{let W={};for(let[ve,Me]of Object.entries(y))W[ve]={busy:!!Me?.busy,waiting:!!Me?.items?.some(We=>(We.kind==="clarify"||We.kind==="approval")&&!We.answered),unread:ve!==z&&
(Me?.lastCompleteAt??0)>(Me?.seenAt??0)};let me=JSON.stringify(W);return me!==zn.current.key&&(zn.current={key:me,value:W}),zn.current.value},[y,z]),Gt=T?.title??M?.name??(O?"Build":"New game"),xn=ce(
()=>Kx(C,P,Mo,N),[C,P,Mo,N]),fr=ce(()=>C.filter(W=>!W.buildSession&&W.id!==N),[C,N]);D(()=>{if(!g)return;let W=o(me=>{if(!(me.ctrlKey||me.metaKey)||me.altKey||me.shiftKey||!/^[1-9]$/.test(me.key))return;
let ve=xn[Number(me.key)-1];ve&&(me.preventDefault(),ne(ve.key))},"onKey");return window.addEventListener("keydown",W),()=>window.removeEventListener("keydown",W)},[xn,g]);let ut=a(Nx,{entries:xn,library:fr,
onRequestSeen:o(()=>Re(null),"onRequestSeen"),request:rn,onDiscard:o(W=>Ke(W),"onDiscard"),onOpenChat:Kn,onSelect:ne,onStop:Rt,selected:N,title:Gt}),He=Ux({chat:xe,ctx:e,game:T,hardwareOn:m,onLibraryChanged:u,
onPlay:ue,pending:M,playing:ke,send:o(W=>on(W),"send")}),Un=N==="new"?a("header",{className:"cs-b-head",children:ut}):f("header",{className:"cs-b-head",children:[ut,He?He.track:a(Mb,{builds:Vr,chat:xe,
game:T}),He?null:a("span",{className:"cs-grow"}),T&&!q?a(Tb,{builds:Vr,busy:!!(xe?.busy||xe?.opening||xe?.missing||xe?.failure||Oe||b),game:T,stored:Te,onRestore:o((W,me,ve)=>!Ge()&&Pb(T.id,W,me,ve,(Me,We)=>on(
Me,[],We,{mustLand:!0}),u),"onRestore"),onShow:o(W=>nn({key:W,stored:Te}),"onShow")},T.id):null,M&&!xe?.busy?a(L,{onClick:o(()=>{Ke(M)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),
Jr=xe?.busy?xe.items?.find(W=>(W.kind==="clarify"||W.kind==="approval")&&!W.answered)??null:null,To=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-\
small",children:ae?"Opening the conversation…":`Tell ${re} what to make or change in ${Gt}.`}),ae?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),hr=d||
(_?"Could not read the selected game.":null),Xr=hr?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:hr},"library-error"):null,Ut;O?Ut=hr?null:a("div",{className:"cs-b-empty",children:a(
Le,{quiet:!0,children:"Reading your games…"})}):q?Ut=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${T.session.profileName?`“${T.
session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):xe?.missing?Ut=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"\
This game’s conversation was removed from Hermes. The game itself is fine."}),T?a(L,{disabled:Oe,onClick:pt,size:"sm",children:"Start a new conversation"}):null]}):xe?.failure?Ut=f("div",{className:"\
cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${xe.failure}`}),a(L,{onClick:o(()=>{ni(Te)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):
(!xe?.items?.length||xe.unsettled)&&!xe?.busy?Ut=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[To,(ke||In(T))&&!ae?a("div",{className:"cs-b-her",children:ke?a(us,{ctx:e,
game:T,note:null,onClose:Q,onFrame:te,stored:Te},`player:${T.id}`):a(ho,{game:T,onPlay:ue,state:"ready"})}):null]})}):Ut=a(Rb,{chat:xe,ctx:e,empty:To,game:T,onClosePlayer:Q,onFrame:te,onPlay:ue,onSend:o(
(W,me,ve)=>{on(W,ve??[],me??W)},"onSend"),focusTurn:gt?.stored===Te?gt:null,onFocusHandled:nn,playerOpen:ke,stored:Te},Te??"none");let gr=!O&&a(ih,{busy:!!xe?.busy,game:T,fresh:J,disabled:!!(!g||b||Oe||
q||xe?.opening||xe?.missing||xe?.failure||!J&&!xe?.runtime),onSend:on,onStop:o(()=>{Cd(Te)},"onStop"),picker:q||xe?.missing?null:J?a(ep,{ctx:e,disabled:Oe||b,onPick:we,options:se,pick:oe}):Te?a(Xh,{chat:xe,
ctx:e,disabled:!xe?.runtime,stored:Te}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":Oe?"Starting the conversation…":xe?.busy?`Reply to ${re}…`:He?.placeholder??`Tel\
l ${re} what to change in ${Gt}…`,status:xe?a($g,{chat:{...xe,stored:Te},onStop:o(()=>{Cd(Te)},"onStop")}):null,ask:Jr&&Te?a(Kb,{item:Jr,stored:Te},Jr.requestId??"prompt"):He?.ask??null,review:He?.review??
null,stored:Te,draftKey:z??T?.id??null},`composer:${Bt}`),$t=N==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(ys,{id:"platformer"},"level"),Un,Xr,a(Fb,{onStart:ye,updating:b,picker:a(
ep,{ctx:e,onPick:we,options:se,pick:oe,up:!1})},"new"),a(Bx,{entries:xn,onAll:o(W=>Re(me=>({view:W,seq:(me?.seq??0)+1})),"onAll"),onSelect:ne,others:fr},"shelf")]}):f("div",{className:"cs-b-chat",children:[
Un,Xr,...He?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(Mr.Provider,{value:He.view,children:Ut},"body"),gr]},"main"),He.sheet]},"plan")]:[Ut,gr]]}),ee=N!==
"new"&&xe&&x?.stored===Te?a(qh,{chat:xe,onWidth:w,picked:x,stored:Te,width:A},`helper:${Te}:${x.key}`):null;return a(Lt.Provider,{value:Wg(T,xe?.items??[]),children:f("div",{className:"cs-b","data-hel\
per":ee?"true":void 0,style:ee?Lh(A):void 0,children:[$t,ee]})})}o(Wx,"BuildPage");async function mS(e){if(Et())throw new Error(ln);let{data:t}=await It(aa,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(mS,"createStudioProf\
ile");var Tp=null;function Pp(e){return Tp??=mS(e).finally(()=>{Tp=null}),Tp}o(Pp,"createStudioProfileOnce");var Pl=[U,"install"],Ci="installStartPending",qx="start_admitted",fS=6e4,hS=new Set(["idle","running","done","failed","cancelled","interrupted"]),mn="The install status could not be confirmed.",gS="Th\
e game tools are being installed.";function ks(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&hS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(ks,"confirmedInstall");function un(e){return e.storage.get(Ci,null)}o(un,"pendingStart");function Yx(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Yx,"validAdmission");function $r(e,t){return Yx(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o($r,"sameAdmission");function _p(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(_p,"installBusy");async function Hx(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await It(Wn,s,3e4);if(ks(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=de(s);n={error:i,unsupported:l}}let r=e.getQueryData(Pl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||mn}}o(Hx,"fetchInstall");function Tl(e,t){return e&&t?.ok===!0&&$r(e.admission,t.expired_admission)}o(Tl,"expired");function Ip({ctx:e,
enabled:t,polling:n}){let r=_e(),s=G(!1),[i,l]=R(null),c=un(e),d=be({queryKey:Pl,queryFn:o(()=>Hx(r,un(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let v=w?.state?w.state.data:w;return un(e)||v?.ok===
!1||_p(v)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&ks(d.data),u=_p(d.data),h=c&&!Tl(c,d.data),m=i===!0||!!h&&$r(i,c.admission),g=d.isError?de(d.error).message:d.data?.error,b=h&&(c.error||
mn)||!p&&(g||d.data&&mn)||null,y=!h&&!u&&p;return D(()=>{Tl(c,d.data)&&$r(c.admission,un(e)?.admission)&&e.storage.set(Ci,null)},[e,c,d.data]),{...d,busy:u,canStart:y,start:o(async()=>{if(!t||!y||s.current||
un(e)||Et())return null;s.current=!0,l(!0);let w=null;try{let{data:v}=await It(Wn,{action:"prepare_start"},3e4);if(v?.ok!==!0||!Yx(v.admission))return{ok:!1,error:v?.error||mn};if(un(e)||Et())return null;
if(e.storage.set(Ci,{admission:v.admission}),!$r(v.admission,un(e)?.admission))return{ok:!1,error:mn};w=v.admission}catch(v){return{ok:!1,error:de(v).message||mn}}finally{s.current=!1,l(w)}try{let v;try{
v=(await It(Wn,{action:qx,admission:w},fS)).data}catch(N){v={error:de(N).message}}let S=$r(w,v?.admission)&&ks(v,!0),K=v?.ok===!1&&($r(w,v.admission)&&typeof v.code=="string"&&!!v.code&&v.code!=="UNAV\
AILABLE"||v.error===`Unknown action '${qx}'.`);if(!$r(w,un(e)?.admission))return null;if(S){if(await r.cancelQueries({queryKey:Pl}),!$r(w,un(e)?.admission))return null;r.setQueryData(Pl,v)}if(S||K)e.storage.
set(Ci,null);else{let N=v?.error||mn;e.storage.set(Ci,{admission:w,error:N}),v={...v,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),v}finally{l(v=>v===w?null:v)}},"start"),starting:m,unavailable:b,
confirmIdle:o(async()=>{let w=un(e),v=await Hx(r,w),S=un(e);return s.current||_p(v)?gS:w&&!Tl(w,v)||S&&!Tl(S,v)?S?.error||w?.error||mn:ks(v)?null:v.error},"confirmIdle"),updateBlock:b||(p?null:mn)}}o(
Ip,"useInstall");function bS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(bS,"nodeState");var Qx=["firmware","devmode","devicecli","hardware"],xS=["profile","toolchain",...Qx],yS={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Es={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Bi(e){let[t,n]=R(()=>({...Ue(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Ne(e,"setup",l),l}),"update")]}o(Bi,"useSetupMemory");function wS(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(wS,
"toolchainState");function Ri({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?bS(s.node).ok?wS(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return xS.map(c=>({id:c,title:yS[c],hardware:Qx.includes(c),manual:c in Es,state:l[c],
complete:l[c]==="done"}))}o(Ri,"computeSteps");var Ss={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var vS=66e4;function AS(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(AS,"needsClaude");function kS(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(kS,"signInError");function Dp({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=R([]),l=G(null);he(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await at(Dm,{},vS);if(u?.claude_login?.signed_in!==!0)throw new Error(kS(u));let h=l.current;if(h?.scope!==p)return;I.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&I.notify({kind:"error",message:Ye(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(Dp,"useClaudeSignIn");
function ES(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Ss[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Ss[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>I.navigate(Do),"onClick"),children:"Repair"}}}o(ES,"ban\
nerParts");function Op({step:e,profile:t,signIn:n}){let{text:r,button:s}=ES(e,AS(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(j,{name:"warning",size:14}),a("span",{children:r}),
a(L,{...s,size:"sm",variant:"outline"})]})}o(Op,"RepairBanner");var Vx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Jx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var _l=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Wr="update",fn="updatePending",SS=3e5;function tn(e,t,n,r){return e.route?I.requestProfile(
e.route,t,n,r):I.request(t,n,r)}o(tn,"requestOn");async function Gp(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=I.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return null;let s=(await I.profileRoutes().catch(()=>[])??[]).find(i=>qe(i)===t);return s?{route:s,profile:t}:
null}o(Gp,"installTarget");async function Il(e=!1){let t=Ie(),n=mt();if(n)return{route:n.route,profile:Ee,owner:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await I.profileRoutes()??[]).find(i=>qe(i)===Ee&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Ee,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Il,"studioReloadTarget");var KS=new Set(["starting","working","waiting","streaming"]);async function hn(e){
if(!e)return[];let t=await tn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>KS.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(hn,"busyChats");function Ks(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Ks,"busySentence");function Xx(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===U||n?.key===U)??null}o(Xx,"pluginRow");async function Dl(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Dl,"refreshDesktopHalf");async function NS(e){if(e.owner&&e.owner!==Ie())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof I.profileRoutes!="function")return!1;
let i=qe(t)??e.profile??s.profile;if(t=(await I.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&qe(c)===i),!t||s!==Ie())return!1}let n=o(s=>I.requestProfile(t,"plugins.manage",{action:"\
toggle",name:U,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(NS,"reloadStudio");async function Zx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ee&&e.profile!==Ee){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await tn(e,aa,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await NS(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Zx,"loadIntoStudio");async function Ol({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:m=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=o(w=>(r||p(),w),"refuse"),x;try{x=await tn(e,"plugins.manage",{action:"update",name:U,...n},SS)}catch(w){let v=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?y({kind:"failed",error:v}):{kind:"partial",error:`Hermes's answer was lost (${v}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let A=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await Zx({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:m});if(!w.ok)return{kind:"partial",error:w.error};A=!w.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await Dl()}}o(Ol,"runUpdate");async function Gl({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Zx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Dl()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(Gl,"runReload");var Ns="Restart Hermes to load the updated plugin.";function CS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(CS,"requireAnswer");function vo({owner:e,route:t,revision:n}){return e===Ie()&&vn(e,t,n)}o(vo,"bindingCurrent");function Cs(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Cs,"repairable");async function BS(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>vo(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await I.requestProfile(s,t,n,r):await I.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(BS,"readAt");async function tt(e,t,n,r){
return CS(await BS(e,t,n,r))}o(tt,"requestAt");async function Fl(e){return!!(await tt(e,At,{sync:!1})).restart_needed}o(Fl,"restartNeeded");async function Ll(e){let t=Ht.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await tt(n,$n),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!de(c).notLoaded)throw c}let i=((typeof I.profileRoutes=="function"?await I.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(qe(d)===Ee)-+(qe(c)===Ee)),l=!1;for(let c of i){if(r&&qe(c)!==Ee)continue;let d={owner:e,revision:t,route:c},
p;try{p=await tt(d,$n)}catch(u){if(de(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&qe(c)===Ee};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>qe(d)===Ee),null,...i.filter(d=>qe(d)!==Ee)]){let d={owner:e,revision:t,route:c};try{let p=await tt(d,At,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=qe(c)??p.profile?.name??e.profile,h=i.find(m=>m.connectionId===(e.connectionId??"local")&&m.targetProfile===u&&m.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!de(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Ll,"readFirstRun");async function RS(e){let{status:t}=e.data,n=qe(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ee)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Ns);let s={profile:n,route:r},i=await Gl({install:null,studio:s,busy:o(()=>hn(s),"busy"),loadedNow:o(()=>{if(!vo(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await tt({...e,route:r},Wn,{action:"status"});return ks(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:mn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Ks(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Ns)}o(RS,"activate");function ey({binding:e,reload:t}){let[n,r]=R(!1),[s,i]=R(""),l=o(async()=>{r(!0);try{await RS(e),vo(e)&&t()}catch(c){vo(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>I.navigate(Oo),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(ey,"LegacyGateway");function jl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(jl,"ImageKeyForm");function Mi({id:e,label:t}){let n=el(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(Mi,"ProviderLogo");var Gn=o(e=>e.status==="ready","readyImage"),zl=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),ty=o(e=>e.default??e.models[0]?.id??"","defaultModel");function Ul({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=R(null),[i,l]=R(null),[c,d]=R(null),[p,u]=R(""),[h,m]=R(null),[g,b]=R({}),[y,x]=R(""),[A,w]=R(!1),[v,S]=R(0),K=G(null);D(()=>{if(!t)return;let E=!0;return s(null),l(null),m(null),
b({}),x(""),e("image_options").then(T=>{E&&(K.current=T.selected,s(T.providers),l((T.providers.find(M=>M.id===T.selected.provider&&Gn(M))??(n?T.providers.find(Gn):null))?.id??null))},T=>{E&&x(T.message)}),
()=>{E=!1}},[e,v,t]),D(()=>{if(!i)return;let E=!0;return d(null),u(""),e("image_models",{provider:i}).then(T=>{if(!E)return;let M=K.current.provider===i&&T.models.some(B=>B.id===K.current.model);d(T.models),
u(M?K.current.model:ty(T))},T=>{E&&x(T.message)}),()=>{E=!1}},[e,i]);let N=o(async E=>{w(!0),x("");try{return await E()}catch(T){x(T.message)}finally{w(!1)}},"run"),C=o(async(E,T,M=e)=>{await M("image\
_select",{provider:E,model:T}),K.current={provider:E,model:T}},"select"),P=o((E,T=e)=>N(async()=>{let M;for(let _ of E.keys)g[_]?.trim()&&(M=await T("image_key",{provider:E.id,name:_,value:g[_]}));if(!M)
return!1;s(M.providers),b({});let B=M.providers.some(_=>_.id===E.id&&Gn(_));return B&&m(null),B}),"saveKeys"),k=r?.find(E=>E.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:m,keys:g,setKeys:b,error:y,busy:A,run:N,saveKeys:P,chosen:k,others:(r??[]).filter(E=>E!==k),reload:o(()=>S(E=>E+1),"reload"),choose:o(E=>N(async()=>{await C(i,E),u(E)}),"choose"),use:o((E,T=e)=>N(
async()=>(await C(E,ty(await T("image_models",{provider:E})),T),l(E),!0)),"use")}}o(Ul,"useImagePicker");function $l({request:e,read:t,onDone:n,onCancel:r}){mo(t);let[s,i]=R(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:m,setAdding:g,keys:b,setKeys:y,error:x,busy:A,run:w,saveKeys:v,
chosen:S,others:K,reload:N}=Ul({request:e}),C=o(E=>Gn(E)?a("button",{type:"button",disabled:A,onClick:o(()=>d(E.id),"onClick"),children:"Use"}):f("span",{children:[!!E.keys.length&&m!==E.id&&a("button",
{type:"button",disabled:A,onClick:o(()=>{y({}),g(E.id)},"onClick"),children:"Add key"}),E.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>I.navigate(ra),"onClick"),children:"Sign in"})]}),
"actions"),P=o(E=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(Mi,{id:E.id,label:E.label}),a("strong",{children:E.label}),C(E)]},E.id),m===E.id&&a(jl,{row:E,keys:b,setKeys:y,busy:A,onSave:o(async()=>{
await v(E)&&d(E.id)},"onSave")},`${E.id}-key`)],"line"),k=o((E,T)=>T.length?[a("div",{className:"cs-fr-group",children:E},E),...T.flatMap(P)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Gn).length} ready`})]}),!l&&!x&&a(Le,{quiet:!0,
children:"Finding image providers…"}),S&&f("div",{className:"cs-fr-one",children:[a(Mi,{id:S.id,label:S.label}),f("div",{children:[a("strong",{children:S.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:A||!p,value:u,onChange:o(E=>h(E.target.value),"onChange"),children:(p??[]).map(E=>a("option",{value:E.id,children:zl(E)},E.id))})]}),S&&!!K.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${K.length} ${s?"⌄":"›"}`})]}),l&&(s||!S)&&a(
"div",{children:[...k("Ready",K.filter(Gn)),...k("Needs setup",K.filter(E=>!Gn(E)))]}),x&&a("p",{role:"alert",children:x}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:A||!S||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),x&&a("button",{type:"button",disabled:A,onClick:N,
children:"Refresh"}),r?a("button",{type:"button",disabled:A,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:A,onClick:o(()=>{w(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o($l,"ImagePicker");var Fp={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},Lp=o(e=>`${Fp[e.kind]} · ${e.profile}`,"sourceLabel"),Wl=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),ny=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function ql({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=R(null),[c,d]=R({}),[p,u]=R({}),[h,m]=R(null),[g,b]=R(""),[y,x]=R(""),[A,w]=R(!1),[v,S]=R(0),[K,N]=R(null),
[C,P]=R(!1),[k,E]=R(!1),T=G(null);D(()=>{if(!r)return;let z=!0;return l(null),d({}),u({}),b(""),N(null),x(""),P(!1),E(!1),t().then(H=>{if(H)throw new Error(Ns);return z&&e("manage_providers")}).then(H=>{
if(H){if(!H.visit)throw new Error(Ns);if(!z){s&&ny(e,H.visit);return}return T.current=H.visit,P(!0),e("discover_providers",{visit:H.visit}).then($=>{z&&(m($.model_revision),l($.providers))})}}).catch(
H=>{z&&x(H.message)}),()=>{z=!1,s&&T.current&&ny(e,T.current),T.current=null}},[e,v,r]);let M=o(z=>z.sources.find(H=>H.id===p[z.provider])??z.sources.find(H=>H.kind!=="unavailable")??z.sources[0],"sou\
rceFor"),B=(i??[]).filter(z=>c[z.provider]).map(M).filter(z=>z.kind!=="unavailable"),_=B.flatMap(z=>z.models.map(H=>({source:z.id,model:H}))),F=_.find(z=>JSON.stringify(z)===g),O=o(async z=>{let H=T.current;
if(H){w(!0),x("");try{z==="skip_providers"?await e(z,{visit:H}):await e(z,{visit:H,source:K?.source,sources:B.map($=>$.id),default_model:F?{...F,revision:h}:null},z==="provider_sign_in"?315e3:void 0),
T.current===H&&(T.current=null,P(!1)),n()}catch($){x($.message),N($.code==="SIGN_IN_REQUIRED"?$:null),$.code==="PROVIDERS_REOPENED"&&E(!0)}finally{w(!1)}}},"perform"),q=o(()=>{N(null),k||x("")},"revis\
e");return{rows:i,picked:c,model:g,setModel:b,error:y,busy:A,login:K,opened:C,sourceFor:M,selected:B,opts:_,choice:F,perform:O,toggle:o(z=>{q(),d({...c,[z]:!c[z]})},"toggle"),pickSource:o((z,H)=>{q(),
u({...p,[z]:H})},"pickSource"),reload:o(()=>{q(),S(z=>z+1)},"reload")}}o(ql,"useProviderPicker");function Hl({request:e,read:t,restartNeeded:n,onDone:r,skipOnLeave:s}){mo(t);let[i,l]=R(""),{rows:c,picked:d,model:p,setModel:u,error:h,busy:m,login:g,sourceFor:b,selected:y,opts:x,choice:A,perform:w,
toggle:v,pickSource:S,reload:K,opened:N}=ql({request:e,restartNeeded:n,onDone:r,skipOnLeave:s}),C=(c??[]).filter(P=>P.label.toLowerCase().includes(i.trim().toLowerCase()));return f("section",{className:"\
cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),c&&a("span",{children:`${c.length} found`})]}),c?.length>6&&
a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:o(P=>l(P.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:C.map(P=>{let k=b(
P),E=!!d[P.provider];return f("div",{className:"cs-fr-row","data-picked":E||void 0,children:[a(Mi,{id:P.provider,label:P.label}),f("div",{children:[a("strong",{children:P.label}),P.sources.length>1?a(
"select",{"aria-label":`Source for ${P.label}`,disabled:m,value:k.id,onChange:o(T=>S(P.provider,T.target.value),"onChange"),children:P.sources.map(T=>a("option",{value:T.id,children:T.profile},T.id))}):
a("small",{children:k.profile})]}),a("small",{title:k.reason||void 0,children:Fp[k.kind]}),a("button",{type:"button",disabled:m||k.kind==="unavailable","aria-label":`${E?"Remove":"Add"} ${P.label}`,"a\
ria-pressed":E,onClick:o(()=>v(P.provider),"onClick"),children:k.kind==="unavailable"?"–":E?"✓":"+"})]},P.provider)})}),c&&!C.length&&a("p",{children:c.length?"No matching providers":"No provider \
connections found"}),!c&&!h&&a("p",{role:"status",children:"Finding providers…"}),!!x.length&&f("label",{className:"cs-fr-model",children:["Default model",f("select",{value:A?p:"",disabled:m,onChange:o(
P=>u(P.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...x.map(P=>a("option",{value:JSON.stringify(P),children:P.model},JSON.stringify(P)))]})]}),h&&a("p",{role:"\
alert",children:h}),f("div",{className:"cs-fr-actions",children:[g?.browser&&a("button",{type:"button",disabled:m||!N,onClick:o(()=>{w("provider_sign_in")},"onClick"),children:"Sign in"}),c&&a("button",
{type:"button",className:"cs-fr-primary",disabled:m||!N||c.length>0&&!y.length,onClick:o(()=>{w("import_providers")},"onClick"),children:Wl(c,y)}),h&&a("button",{type:"button",disabled:m,onClick:K,children:"\
Refresh"}),a("button",{type:"button",disabled:m||!N,onClick:o(()=>{w("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Hl,"ProviderPicker");var Ti=`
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
:is(.cs-fr,.cs-fr-providers) h2 { font:700 17px/1.3 system-ui,sans-serif; margin:0; }
:is(.cs-fr,.cs-fr-providers) p { margin:.25em 0 .75em; color:var(--ui-text-secondary); line-height:1.45; }
.cs-fr-intro section { border-bottom:1px solid var(--ui-stroke-secondary); margin-bottom:10px; }
.cs-fr-spec,.cs-fr-actions,.cs-fr-model,.cs-fr-list-head,.cs-fr-progress { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.cs-fr-spec { justify-content:space-between; }.cs-fr-spec span,:is(.cs-fr,.cs-fr-providers) small,.cs-fr-list-head span { font-size:11px; color:var(--ui-text-secondary); }
:is(.cs-fr,.cs-fr-providers) :is(button,select,input) { font:inherit; color:var(--ui-text-primary); background:var(--ui-bg-secondary); border:1px solid var(--ui-stroke-secondary); border-radius:3px; }\

:is(.cs-fr,.cs-fr-providers) button { cursor:pointer; padding:7px 12px; font-weight:650; }:is(.cs-fr,.cs-fr-providers) button:disabled { opacity:.52; cursor:default; }
:is(.cs-fr,.cs-fr-providers) button.cs-fr-primary { background:var(--ui-accent); color:var(--ui-bg-editor); }
:is(.cs-fr,.cs-fr-providers) :is(button,select,input):focus-visible { outline:2px solid var(--ui-accent); outline-offset:2px; }
.cs-fr-providers { min-width:0; }.cs-maintenance .cs-fr-providers { margin-block:14px; }.cs-fr-list-head { justify-content:space-between; border-bottom:2px solid currentColor; padding-bottom:6px; }
.cs-fr-list { max-height:clamp(135px,37vh,360px); overflow-y:auto; overscroll-behavior:contain; scrollbar-gutter:stable; }
.cs-fr-row { display:grid; grid-template-columns:20px minmax(0,1fr) auto 29px; align-items:center; gap:9px; padding:6px 1px; border-bottom:1px solid var(--ui-stroke-secondary); }
.cs-fr-row strong,.cs-fr-row small { display:block; }.cs-fr-row > b { text-align:center; }.cs-fr-logo img { width:18px; height:18px; object-fit:contain; }.cs-fr-logo img+img { display:none; }
[data-hermes-mode=dark] .cs-fr-logo img:first-child {display:none} [data-hermes-mode=dark] .cs-fr-logo img+img {display:block}
.cs-fr-row button { padding:3px; color:var(--ui-accent); }.cs-fr-row[data-picked] button { background:var(--ui-accent); color:var(--ui-bg-editor); }
:is(.cs-fr,.cs-fr-providers) select { max-width:100%; font-size:12px; }:is(.cs-fr,.cs-fr-providers) input { margin-top:8px; width:100%; padding:5px; }
.cs-fr-model { margin-block:8px; justify-content:space-between; font-size:12px; }.cs-fr-actions { margin-top:8px; }
.cs-fr-one { display:grid; grid-template-columns:30px minmax(0,1fr) minmax(0,auto); gap:14px; align-items:center; padding:16px; margin-top:12px; border:1px solid var(--ui-stroke-secondary); border-rad\
ius:3px; background:color-mix(in srgb,var(--ui-bg-secondary) 72%,transparent); }
.cs-fr-one .cs-fr-logo img { width:28px; height:28px; }.cs-fr-one > b { font-size:18px; text-align:center; }.cs-fr-one strong { display:block; font-size:15px; }
.cs-fr-one small { font-size:11px; color:var(--ui-accent); }.cs-fr-one select { max-width:min(100%,280px); justify-self:end; }
.cs-fr-providers .cs-fr-toggle { display:flex; justify-content:space-between; align-items:center; width:100%; padding:11px 1px; border:0; border-bottom:1px solid var(--ui-stroke-secondary); border-rad\
ius:0; background:none; font:inherit; font-size:12px; font-weight:400; color:var(--ui-text-secondary); cursor:pointer; }
.cs-fr-group { font:700 11px/1 system-ui,sans-serif; letter-spacing:.07em; text-transform:uppercase; color:var(--ui-text-secondary); padding:14px 1px 5px; border-bottom:1px solid var(--ui-stroke-secon\
dary); }
.cs-fr-row.cs-fr-act { grid-template-columns:20px minmax(0,1fr) auto; min-height:39px; }.cs-fr-act > span:last-child { display:flex; gap:6px; }.cs-fr-row.cs-fr-act button { padding:3px 10px; font-size\
:12px; color:var(--ui-text-primary); }
.cs-fr-key { display:flex; gap:8px; align-items:center; padding:7px 1px 9px 30px; border-bottom:1px solid var(--ui-stroke-secondary); }
.cs-fr-providers .cs-fr-key input { margin:0; flex:1; min-width:0; width:auto; font:12px monospace; padding:6px 8px; }
.cs-fr-progress { border-top:1px solid var(--ui-stroke-secondary); padding-top:12px; }.cs-fr-progress div { flex:1; display:grid; grid-template-columns:1fr auto; font:12px monospace; }
.cs-fr progress { grid-column:1/-1; width:100%; height:6px; accent-color:var(--ui-accent); }
.cs-fr-pad:has(.cs-fr-ready) canvas { opacity:.93; transition:opacity .8s ease; }
.cs-fr-pad:has(.cs-fr-ready) { background:transparent; }
.cs-fr[data-scene=arrival] { pointer-events:none; }
.cs-fr[data-scene=checking] { align-items:center; justify-content:center; }
.cs-fr-ready { position:absolute; top:55%; width:100%; text-align:center; margin:0; color:var(--ui-text-primary); font:800 clamp(25px,5cqi,62px)/1.1 system-ui,sans-serif; letter-spacing:-.05em; text-s\
hadow:0 2px 0 var(--ui-bg-editor); animation:cs-fr-finish 7.5s both; }
@keyframes cs-fr-finish { 0%,100% {opacity:0} 12%,87% {opacity:1} }
@container(max-width:520px) { .cs-fr-columns {grid-template-columns:1fr;gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}.cs-fr-list{max-height:30vh} }
@media(prefers-reduced-motion:reduce) { .cs-fr-ready {animation:none} }
`;var MS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],TS={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},ry={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function PS({manifest:e,
begin:t,busy:n}){return f("div",{className:"cs-fr-intro",children:[...MS.map(([r,s])=>f("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),f("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${St(e.bytes,{approx:!0})} download · ${St(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(PS,
"Welcome");function jp({flow:e}){let[t,n]=R(!1),[r,s]=R(""),i=o(async m=>{if(!t){n(!0),s("");try{await m(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",h=l==="arrival";return l==="checking"?f("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:Ti}),a(Le,{quiet:!0,
children:ry.checking})]}):f("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:Ti}),a(ys,{id:"\
platformer"}),h?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${Jx}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:Vx,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(PS,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(ey,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(Hl,{request:e.request,read:e.read,restartNeeded:e.
restartNeeded,onDone:e.reload},c.session):u&&c.image_decision==="pending"?a($l,{request:e.request,read:e.read,onDone:e.reload},c.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"s\
tatus",children:ry[l]??(u?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Pre\
paring your game tools…"}),Cs(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",
{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a(
"p",{role:"alert",children:r}),u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${TS[d.
current]??d.current}`:d.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),
e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,
onClick:o(()=>i(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(jp,"FirstRunScreen");var _S=new Set(["failed","cancelled","interrupted"]),oy="Restart Hermes to finish.",sy=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),IS={state:"checking"},Bs=null;function zp(){
let e=Z(I.state.gateway),t=Z(Ht),n=Z(pa),r=G(null),[s,i]=R(null),[l,c]=R(0),d=ge(()=>c(v=>v+1),[]),p=ge(async(v,S={},K)=>{let N=r.current;if(!N||N.owner!==n)throw new Error("Reconnect to the current s\
tudio.");let{session:C,operation:P,snapshot:k}=N.data;if(v==="maintain"&&(!N.data.studio_route||!N.data.completed||(await hn(N)).length))throw Object.assign(new Error("The studio is in use."),{code:"S\
TUDIO_BUSY"});return tt(N,$n,{session:C,operation:P,snapshot:k,...S,action:v},K)},[n]),u=ge(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Fl(r.current)},
[n]),h=G(null),m=G(null),g=G(null);D(()=>{let v=!0,S,K,N=o(k=>{v&&i({owner:n,revision:t,...k})},"publish"),C=o(k=>{v&&(S=setTimeout(P,k))},"later");async function P(){let k=!1;try{let E=K?{...K,data:await tt(
K,$n)}:await Ll(n);if(!v)return;if(K){let O=K.data;if(E.data.state===O.state&&E.data.snapshot===O.snapshot&&E.data.session===O.session&&E.data.operation===O.operation){N({state:"error",data:E.data,error:"\
Studio verification could not be confirmed."}),C(4e3);return}K=null}r.current=E;let T=E.data,M=T.state;if((M!=="ready"||!T.studio_route)&&(Bs=null),M==="ready"&&T.studio_route){h.current===T.session&&
g.current!==T.session?(N({data:T,state:"arrival"}),S=setTimeout(()=>{g.current=T.session,C(0)},7500)):(Bs={owner:n,revision:t,data:T},N({data:T,state:M,arrived:g.current===T.session}),C(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(M)){N({data:T,state:M,shown:E}),C(4e3);return}if(!T.completed&&T.session&&T.provider_decision!=="legacy"&&(h.current=T.session),M==="recover"||
M==="installing"&&T.profile_state==="missing"){N({data:T,state:"profile"}),await p("profile"),C(0);return}if(M==="verify"||M==="connect"){if(E.stale){N({data:T,state:"error",error:oy}),C(1800);return}
N({data:T,state:"connect"}),T.studio_route&&(k=!0,await p("verify")),C(T.studio_route?0:1800);return}if(!["installing","repair"].includes(M))throw new Error("Reconnect to the updated HermRetro plugin.");
let B=(await tt(E,Wn,{action:"status"})).install;if(!v)return;if(!B||typeof B.state!="string")throw new Error("The installer could not be reached.");let _=B.state==="running"||B.elsewhere||B.worker_left;
if(!_&&M==="repair"&&!T.repair_paused&&m.current!==T.operation){m.current=T.operation;let O=await p("retry_install",{automatic:!0});m.current=O.operation??T.operation,C(0);return}!_&&M==="installing"&&
(!T.admitted||B.run_id!==T.operation)&&(B=(await p("install")).install);let F=!_&&(_S.has(B.state)||M==="repair");if(E.stale&&B.state==="done"&&!_&&!F&&!sy(T)){N({data:T,state:"error",error:oy}),C(1500);
return}if(N({data:T,state:"installing",progress:B,retry:F}),F){C(4e3);return}B.state==="done"&&T.studio_route&&!sy(T)&&!_?(k=!0,await p("verify"),C(0)):C(1500)}catch(E){if(E.code==="SETUP_CHANGED"||E.
code==="INSTALL_IN_PROGRESS")C(1500);else if(v){Bs=null;let T=r.current,M=T?.owner===n&&T.revision===t?T.data:null;i(B=>B?.owner===n&&B.revision===t&&!k&&B.state==="installing"&&B.data.session===M?.session&&
B.data.operation===M?.operation?B:{owner:n,revision:t,state:"error",error:E.message,data:M}),k&&!E.answered&&(K=T),(!k||K)&&C(4e3)}}}return o(P,"tick"),e==="open"&&P(),()=>{v=!1,clearTimeout(S)}},[e,n,
t,l,p]);let b=s?.owner===n&&s.revision===t,y=!s&&Bs?.owner===n&&Bs.revision===t,x=b?s:y?{data:Bs.data,state:"ready"}:IS,A=!b&&s?.state==="ready",w=b?r.current:null;return{...x,reconciling:A,state:e===
"open"||x.state==="ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:w,read:w?(v,S,K)=>tt(w,v,S,K):null,adopt:o(()=>tt(x.shown,$n,{action:"adopt",session:x.data.session,snapshot:x.data.
snapshot,adoptable:x.data.adoptable}),"adopt"),cancel:o(async()=>{let v=r.current;if(!v||x.progress?.run_id!==v.data.operation)throw new Error("This install changed.");await tt(v,Wn,{action:"cancel",run_id:v.
data.operation}),d()},"cancel")}}o(zp,"useFirstRun");function iy({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(iy,"Chip");function Up(e,t,n){let[r,s]=R(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await ad(e,t,n)}finally{s(!1)}}},"send")}}o(Up,"useSendPrompt");function DS({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=Up(e,t,n);return f("div",{className:"cs-actions",children:[f(L,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(j,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(ea,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(DS,"PromptActions");function ay({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(DS,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(ay,"PromptBlock");var $p="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function cy({step:e,update:t}){return e.state==="done"?a(L,{onClick:o(()=>t({[Es[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(L,{onClick:o(()=>t({[Es[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(j,{name:"check",size:14}),"I've done this"]})}o(
cy,"Confirm");function dy({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(ft,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(hi,{ctx:e,href:rs.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(cy,{step:t,update:n})]})]})}o(dy,"FirmwareBody");function ly({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(ly,"Keys");function py({step:e,update:t}){return f("div",{className:"cs-content",children:[a(ft,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(ly,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(ly,{keys:["⌘","I"]})]}),a(_r,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
j,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(cy,{step:e,update:t})})]})}
o(py,"DevModeBody");function uy({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(ft,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(_r,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(ft,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(tg,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(hi,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(ay,{ctx:e,chat:r,label:"Install in chat",prompt:$p})]}):a(_r,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(uy,"DeviceSoftwareBody");var OS=["Detect the device","Stream","Flash a cartridge","Capture"];function my({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(ft,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:OS.map(n=>a(iy,{tone:t?"good":"",children:n},n))}),a(_r,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(L,{onClick:o(()=>I.navigate(Do),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(j,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(my,"HardwareBody");var Wp="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function qp({status:e,removeTools:t}){let n=_e(),[r,s]=R("idle"),i=va(),l=o(async()=>{if(Et()){
I.notify({kind:"error",message:ln}),s("idle");return}s("working");try{let c=t?await t():(await It($s,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");I.notify({kind:"\
success",message:`Downloaded tools removed (${St(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=de(c);I.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:to})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(qp,"useRemoveTools");function fy({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=qp({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:Wp}),a(L,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(L,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(L,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(fy,"RemoveTools");function hy(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return tt(e,$n,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(hy,"sender");function qr({checks:e=!0}={}){let[t,n]=R(
null),[r,s]=R(""),[i,l]=R(!1),c=Z(I.state.connectionId),d=Z(I.state.profile),p=G(null),u=G(0),h=ge(async()=>{let w=++u.current;try{let v=await Ll(Ie()),S,K;e&&v.data.completed&&v.data.studio_route&&(S=
await tt(v,At,{sync:!1}),K=await tt(v,zs)),w===u.current&&(p.current=v,n({first:v.data,data:S,report:K}),s(""))}catch(v){w===u.current&&s(v.message)}},[e]);D(()=>(p.current=null,n(null),h(),()=>{u.current++}),
[h,c,d]);let m=ge((...w)=>hy(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(v){s(v.message)}finally{l(!1)}},"act"),b=ge(()=>Fl(p.current),[]),y=ge(()=>tt(p.current,$s,{},12e4),
[]),x=ge((w,v,S)=>tt(p.current,w,v,S),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:m,read:x,act:g,removeTools:y,hold:o(()=>{let w=p.current;return{request:hy(w),
removeTools:o(()=>tt(w,$s,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(qr,"useStudioSetup");var gy=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Yl=`
@font-face { font-display: block; font-family: 'Hermretro Pixel'; font-weight: 100 900; src: url(${gy}) format('truetype'); }
.cs-page { container-type: inline-size; box-sizing: border-box; color: var(--ui-text-primary); display: flex; flex-direction: column; font-size: 13px; line-height: 1.55; min-height: 100%; overflow-x: \
clip; position: relative; width: 100%; }
.cs-page *, .cs-page *::before, .cs-page *::after { box-sizing: border-box; }
.cs-eyebrow { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 700 10.5px/1.3 ${X}; gap: 4px 10px; letter-spacing: .14em; margin: 0; text-transform: uppercase\
; }
.cs-accent { color: var(--ui-accent); }
.cs-word { color: var(--ui-text-primary); font-family: ${Qe}; font-weight: 700; line-height: .92; margin: 0; text-transform: uppercase; text-wrap: balance; }
.cs-title { font-size: clamp(28px, 3.4cqi, 60px); }
.cs-lede { color: var(--ui-text-secondary); font-size: 14px; line-height: 1.6; margin: 0; max-width: 62ch; text-wrap: pretty; }
.cs-small { color: var(--ui-text-tertiary); font-size: 12px; line-height: 1.55; margin: 0; }
.cs-faint { color: var(--ui-text-quaternary); font-size: 11.5px; line-height: 1.5; margin: 0; overflow-wrap: anywhere; }
.cs-mono { font-family: ${X}; }
.cs-row { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-col { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.cs-grow { flex: 1; }
.cs-error { color: var(--ui-red); font: 12px/1.5 ${X}; margin: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
.cs-warn { color: var(--ui-yellow); }
.cs-bad { color: var(--ui-red); }
.cs-good { color: var(--ui-green); }
.cs-facts { display: grid; gap: 9px 22px; grid-template-columns: max-content 1fr; margin: 0; }
.cs-facts dt { color: var(--ui-text-tertiary); font: 700 10px/2 ${X}; letter-spacing: .12em; text-transform: uppercase; }
.cs-facts dd { color: var(--ui-text-secondary); margin: 0; }
.cs-foot { border-top: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 10px; padding-top: 16px; }
.cs-screen { aspect-ratio: 10 / 9; background: var(--ui-bg-tertiary); display: block; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-screen.ph { align-content: center; color: var(--ui-text-quaternary); display: grid; font: 700 10px/1.4 ${X}; letter-spacing: .1em; padding: 10px; text-align: center; text-transform: uppercase; }
`;var by=`
.cs-stage { display: flex; flex-direction: column; gap: 22px; min-width: 0; }
.cs-stage-head { display: flex; flex-direction: column; gap: 14px; }
.cs-content { display: flex; flex-direction: column; gap: 18px; }
.cs-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-kbd { background: transparent; border: 1px solid var(--ui-stroke-tertiary); border-bottom-width: 3px; color: var(--ui-text-primary); display: inline-grid; font: 700 12px ${X}; height: 30px; min-wi\
dth: 30px; padding: 0 8px; place-items: center; }
.cs-warnline { align-items: flex-start; color: var(--ui-text-primary); display: flex; font-weight: 500; gap: 10px; }
.cs-warnline > span:first-child { color: var(--ui-yellow); display: inline-flex; padding-top: 2px; }
`;var GS={firmware:dy,devmode:py,devicecli:uy,hardware:my};function Hp({ctx:e}){let[t,n]=R(!1),[r,s]=R(!1),[i,l]=Bi(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:m,refresh:g,request:b,read:y,
act:x,removeTools:A,restartNeeded:w}=qr();D(()=>{n(!1),s(!1)},[h,m]);let v=u.current,S=v?.data.studio_route?ga(v.route,()=>u.current===v&&vo(v)):void 0,K={data:c?.data,refetch:g},N={data:c?.report},C=(c?.
report?.components??[]).filter(k=>k.detected),P=Ri({backend:c?.data?"ok":"checking",status:K,doctor:N,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:Yl+by+Ti}),
a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...C.map(k=>`${k.
label??k.id} ${k.detected}`)].filter(Boolean).join(" · ")}),a(L,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),
c?.first.state==="repair"&&a(L,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),Cs(c?.first)&&a(L,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},
24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(Hl,{request:b,read:y,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{n(!1),g()},"onD\
one")}):a(L,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a($l,{request:b,read:y,onDone:o(()=>{s(!1),g()},"onDone"),
onCancel:o(()=>s(!1),"onCancel")}):a(L,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(fy,{status:K,removeTools:A}),f("details",{open:i.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...P.filter(k=>k.hardware).map(k=>f("section",{children:[a("h4",{children:k.title}),a(GS[k.id],{ctx:e,step:k,status:K,update:l,chat:S})]},k.id))]})]})]})}
o(Hp,"SetupSettings");function xy({status:e}){let t=e.data?.profile,[n,r]=R(!1),[s,i]=R(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await Pp(t),I.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(ft,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Le,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(Le,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(L,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(xy,"StudioNeeded");function yy(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(yy,"blockRetainedControls");function FS(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&pd(e)||yy(e)}o(FS,"blockRetainedKeys");function wy({shell:e}){let t=ce(()=>e.gameList.filter(s=>!kt(s)),[e.gameList]);if(!e.retainingBuild&&!mt())return a(
xy,{status:e.status},"studio-needed");let n=a(Wx,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,
localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,
selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?yy:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?FS:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(wy,"Build");var Ql=new Map,Rs=null,LS=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Yp(){Rs=null;let e=[...Ql];Ql.clear();
for(let[t,n]of e){Se(t,s=>n.reduce(Uf,s));let r=Ce.get()[t];r&&!r.busy&&r.heldPick&&Jn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&Yo(t)}}o(Yp,"flushChat\
Events");function jS(e,t){let n=Ql.get(e);if(n?n.push(t):Ql.set(e,[t]),!LS.has(t.type)){Rs&&Rs.cancel(),Yp();return}if(!Rs)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Yp);Rs={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Yp,50);Rs={cancel:o(()=>clearTimeout(s),"cancel")}}}o(jS,"queueChatEvent");var Qp=[];
function vy(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;for(let n of Qp)try{n?.()}catch{}if(Qp=[],!!t)for(let n of Sf)Qp.push(t(n,r=>{let s=Jt.get(r?.session_id);
if(s){if(r.type==="session.replay_gap"){ni(s);return}jS(s,r)}}))}o(vy,"watchBuildChats");var Ay=`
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
`;var ky=`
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
`;var Ey=`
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
`;var Sy=`
.cs-b-swwrap { align-items: center; display: flex; gap: 10px; min-width: 0; position: relative; }
.cs-b-sw { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 8px; color: var(--ui-text-primary); cursor: pointer; display: inline-flex; gap: 8px; margin-left: -\
8px; min-width: 0; padding: 3px 8px; transition: background .12s ease; }
.cs-b-sw:hover, .cs-b-sw.open { background: var(--ui-bg-quaternary); }
.cs-b-sw h2 { margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-sw > .codicon { color: var(--ui-text-tertiary); }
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
.cs-b-sw-back > .codicon { color: var(--ui-text-tertiary); }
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
`;var Ky=`
.cs-b-chat { display: flex; flex-direction: column; min-height: 0; min-width: 0; position: relative; }
.cs-b-head { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; display: flex; flex: none; gap: 10px; height: 50px; padding: 8px clamp(14px, 3cqi, 28px); \
width: 100%; }
.cs-b-head .cs-word { font-size: 22px; }
.cs-top-profile { align-items: center; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-tertiary); cursor: default; display: inline-flex; font-size: 1\
1px; gap: 5px; margin-left: 10px; min-width: 0; overflow: hidden; padding: 1px 9px 1px 7px; white-space: nowrap; }
.cs-top-profile > .codicon { flex: none; }
.cs-b-txwrap { display: flex; flex: 1; flex-direction: column; min-height: 0; position: relative; }
.cs-b-tx { flex: 1; -webkit-mask-image: linear-gradient(transparent, black 18px); mask-image: linear-gradient(transparent, black 18px); min-height: 0; overflow-anchor: none; overflow-y: auto; overscro\
ll-behavior: contain; scrollbar-gutter: stable; }
.cs-b-chat { --cs-b-width: 46rem; }
.cs-b-col { box-sizing: border-box; display: flex; flex-direction: column; margin: 0 auto; max-width: calc(var(--cs-b-width) + 2 * clamp(14px, 3cqi, 28px)); padding: 22px clamp(14px, 3cqi, 28px) 18px;\
 width: 100%; }
.cs-b-earlier { display: flex; justify-content: center; }
.cs-b-turn { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.cs-b-turn + .cs-b-turn, .cs-b-turn + .cs-b-user, .cs-b-earlier { margin-block-start: 18px; }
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
`;var Ny=`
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
`;var Cy=`
/* "safe" starts it at the top when it is taller than the area, so scrolling reaches the title */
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
.cs-b-opt em { color: var(--ui-text-quaternary, var(--ui-text-tertiary)); display: block; font: 700 10px/1.3 ${X}; font-style: normal; letter-spacing: .1em; margin-top: 7px; text-transform: uppercase;\
 }
.cs-b-provider { align-items: center; -webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: var(--cs-at-glass, var(--ui-bg-tertiary)); box-shadow: ins\
et 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 55%, transparent); color: var(--ui-text-secondary); display: flex; flex-wrap: wrap; font-size: 12.5px; gap: 10px; line-height: 1.45; padding: 10px 12px\
; position: relative; z-index: 1; }
.cs-b-provider > span { flex: 1 1 260px; min-width: 0; }
.cs-b-provider > .codicon { flex: none; }
.cs-b-provider b { color: var(--ui-text-primary); font-weight: 600; }
.cs-b-provider > .codicon:first-child { color: var(--ui-yellow); }
`;var By=`
.cs-b-pc { animation: cs-b-in .2s ease-out; display: flex; flex: none; flex-direction: column; gap: 6px; max-width: 100%; position: relative; width: 208px; }
.cs-b-pc-screen { appearance: none; background: none; border: 0; border-radius: 8px; cursor: pointer; display: block; overflow: hidden; padding: 0; width: 100%; }
.cs-b-pc-screen:disabled { cursor: default; opacity: .62; }
.cs-b-pc-img { aspect-ratio: 160 / 144; display: block; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-b-pc-go { align-items: center; appearance: none; backdrop-filter: blur(6px); background: color-mix(in srgb, black 62%, transparent); border: 0; border-radius: 999px; bottom: 8px; color: white; cur\
sor: pointer; display: inline-flex; font: inherit; font-size: 12.5px; font-weight: 600; gap: 6px; left: 8px; padding: 6px 13px 6px 10px; position: absolute; transition: background .12s ease; }
.cs-b-pc-go:hover { background: color-mix(in srgb, black 78%, transparent); }
.cs-b-pc-wait { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-b-live { background: var(--ui-text-quaternary); border-radius: 50%; flex: none; height: 7px; transition: background .2s ease; width: 7px; }
.cs-b-live.on { animation: cs-b-pulse 1.6s infinite; background: var(--ui-green); }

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
.cs-ip-seg button { background: none; border: 0; color: var(--ui-text-secondary); cursor: pointer; font: 600 11px ${X}; height: 24px; padding: 0 7px; }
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
.cs-ip-aside { border-left: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; display: flex; flex: none; flex-direction: column; gap: 12px; overflow-y: auto; padding: 12px; width: 220px; }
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
.cs-ip-sh { align-items: center; color: var(--ui-text-quaternary); display: flex; font: 700 10px ${X}; justify-content: space-between; letter-spacing: .08em; margin-top: 10px; text-transform: uppercas\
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
.cs-ip-keys kbd { border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 3px; color: var(--ui-text-tertiary); font: 600 10px ${X}; padding: 0 4px; }
.cs-ip-moment { flex-wrap: wrap; gap: 4px; }
.cs-ip-tabs { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; margin: 0 -14px 8px; padding: 0 6px; }
.cs-ip-tabs button { background: none; border: 0; color: var(--ui-text-secondary); cursor: pointer; font: inherit; font-size: 12px; padding: 8px 10px; }
.cs-ip-tabs button[aria-selected=true] { box-shadow: inset 0 -2px var(--ui-accent); color: var(--ui-text-primary); }
.cs-ip-fold { align-items: center; background: var(--ui-bg-secondary); border: 0; border-left: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-secondary); cursor: pointer; display: flex; fle\
x: none; flex-direction: column; gap: 10px; padding: 12px 0; width: 34px; }
.cs-ip-fold:hover { color: var(--ui-text-primary); }
.cs-ip-pill { background: var(--ui-yellow); border-radius: 999px; color: black; font: 700 10px ${X}; padding: 2px 5px; }
.cs-ip-pill.ok { background: var(--ui-green); }
.cs-ip-vt { font-size: 12px; writing-mode: vertical-rl; }
.cs-ip-mark { border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 8px; padding: 8px; }
.cs-ip-mark-head { align-items: center; display: flex; gap: 8px; }
.cs-ip-n { background: var(--ui-accent); border-radius: 50%; color: white; display: grid; flex: none; font: 700 10.5px ${X}; height: 18px; place-items: center; width: 18px; }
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
`;var Ry=`
.cs-b-bc { align-items: flex-start; animation: cs-b-in .2s ease-out; display: flex; flex-wrap: wrap; gap: 14px 18px; min-width: 0; }
.cs-b-bc.bad { border-left: 2px solid color-mix(in srgb, var(--ui-red) 70%, transparent); padding-left: 12px; }
.cs-b-bc-info { align-items: flex-start; display: flex; flex: 1 1 220px; flex-direction: column; gap: 8px; min-width: 0; }
.cs-b-bc-title { color: var(--ui-text-primary); font-size: 14.5px; font-weight: 600; line-height: 1.35; min-width: 0; overflow-wrap: anywhere; }
.cs-b-bc.bad .cs-b-bc-title { color: var(--ui-red); }
.cs-b-bc-meta { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 4px 10px; margin-top: -5px; }
.cs-b-bn { border-radius: 5px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); flex: none; font: 700 10.5px/1 ${X}; padding: 4px 6px; }
.cs-b-bn.old { color: var(--ui-text-tertiary); }
.cs-b-bn.bad { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-red) 55%, transparent); color: var(--ui-red); }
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
.cs-b-bc-mark { color: var(--ui-yellow); flex: none; font: 700 12px ${X}; text-align: center; width: 10px; }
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
.cs-b-ba-side.now + button { margin-left: 8px; }
.cs-b-replay { align-items: center; display: flex; flex-wrap: wrap; gap: 16px; max-width: 565px; }
.cs-b-replay .cs-b-th { aspect-ratio: 160 / 144; height: auto; max-width: 100%; padding: 0; width: 160px; }
.cs-b-replay .cs-b-th img { image-rendering: pixelated; object-fit: contain; }
.cs-b-replay .cs-b-link { align-items: center; align-self: flex-start; display: inline-flex; gap: 4px; }
.cs-b-replay input { accent-color: var(--ui-accent); max-width: 120px; }
.cs-b-bc.line { align-items: stretch; container-type: inline-size; flex-direction: column; flex-wrap: nowrap; gap: 10px; }
.cs-b-bc.line .cs-b-bc-info { align-items: baseline; flex: none; flex-direction: row; gap: 4px 20px; }
.cs-b-bc.line .cs-b-bc-info > * { flex: none; }
.cs-b-bc.line .cs-b-bc-title { flex: 0 1 auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-bc.line .cs-b-bc-meta { flex-wrap: nowrap; margin-top: 0; white-space: nowrap; }
.cs-b-bc.line .cs-b-bc-counts { display: flex; }
.cs-b-bc.line .cs-b-bc-counts li { white-space: nowrap; }
@container (max-width: 700px) {
  .cs-b-bc.line .cs-b-bc-info, .cs-b-bc.line .cs-b-bc-meta, .cs-b-bc.line .cs-b-bc-counts { flex-wrap: wrap; }
  .cs-b-bc.line .cs-b-bc-info > * { flex: 0 1 auto; max-width: 100%; }
  .cs-b-bc.line .cs-b-bc-title { white-space: normal; }
}
.cs-b-next-steps { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
.cs-b-sugg-chip { appearance: none; background: transparent; border: 1px dashed var(--ui-stroke-secondary); border-radius: 14px; color: var(--ui-text-secondary); cursor: pointer; font: inherit; font-s\
ize: 13px; line-height: 1.4; padding: 6px 13px; text-align: left; transition: border-color .12s ease, color .12s ease; }
.cs-b-sugg-chip:hover:not(:disabled) { border-color: var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-sugg-chip:disabled { cursor: default; opacity: .5; }
`;var My=`
.cs-b-card { animation: cs-b-in .2s ease-out; border-radius: 12px; display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; }
.cs-b-comp .cs-b-card.ask, .cs-b-comp .cs-b-card.warn { animation: none; gap: 8px; padding: 2px 0; }
.cs-b-comp .cs-b-card > .cs-row:first-child { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-b-comp .cs-b-card > .cs-row:first-child b { font-weight: 500; }
.cs-b-card.warn > .cs-row:first-child > .codicon { color: var(--ui-yellow); }
.cs-b-card.bad, .cs-b-tx .cs-b-card.warn { border-left: 2px solid color-mix(in srgb, var(--ui-red) 70%, transparent); border-radius: 0; gap: 6px; padding: 2px 0 2px 12px; }
.cs-b-tx .cs-b-card.warn { border-left-color: color-mix(in srgb, var(--ui-yellow) 70%, transparent); }
.cs-b-card.bad > .cs-row > .codicon { color: var(--ui-red); }
.cs-b-card p { margin: 0; }
.cs-b-qs { display: flex; flex-direction: column; gap: 14px; }
.cs-b-q { display: flex; flex-direction: column; gap: 7px; }
.cs-b-qt { font-weight: 600; margin: 0; }
.cs-b-choices { display: flex; flex-direction: column; gap: 2px; }
.cs-b-choice { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 8px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; gap: 10px;\
 padding: 6px 8px; text-align: left; transition: background .12s ease, color .12s ease; }
.cs-b-choice:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-choice kbd { border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 3px; color: var(--ui-text-tertiary); font: 600 10px ${X}; padding: 0 4px; }
.cs-b-choice[aria-pressed='true'] { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-choice[aria-pressed='true'] kbd { border-color: var(--ui-text-secondary); color: var(--ui-text-primary); }
.cs-b-sugg { color: var(--ui-text-quaternary); flex: none; font-size: 11.5px; }
.cs-b-own { background: transparent; border: 0; color: var(--ui-text-primary); font: inherit; outline: none; padding: 6px 8px 2px 36px; }
.cs-b-own::placeholder { color: var(--ui-text-quaternary); }
.cs-b-own:focus-visible { border-radius: 6px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); }
.cs-b-cmd { background: var(--ui-bg-quaternary); border-radius: 6px; font: 11px/1.5 ${X}; margin: 0; overflow: auto; padding: 8px 10px; white-space: pre-wrap; }
.cs-b-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.cs-b-chip { align-items: center; background: var(--ui-bg-secondary); border-radius: 999px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); display: inline-fle\
x; font-size: 11.5px; gap: 5px; max-width: 100%; overflow: hidden; padding: 2px 9px; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-chip.pic { padding-left: 3px; }
.cs-b-chip.pic img { border-radius: 4px; display: block; flex: none; height: 20px; image-rendering: pixelated; object-fit: contain; width: 20px; }
.cs-b-tool .cs-b-chips { padding-left: 22px; }
.cs-b-stopped { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 10px; }

.cs-b-empty { align-content: center; display: grid; flex: 1; gap: 12px; justify-items: start; padding: 24px; }
.cs-b-hello { padding: 30px 0 4px; }
.cs-b-skel { display: flex; flex-direction: column; gap: 10px; margin-top: 18px; }
.cs-b-skel i { animation: cs-b-skel 1.2s ease-in-out infinite; background: var(--ui-bg-quaternary); border-radius: 8px; display: block; height: 14px; }
.cs-b-skel i:nth-child(1) { align-self: flex-end; height: 34px; width: 46%; } .cs-b-skel i:nth-child(2) { width: 82%; } .cs-b-skel i:nth-child(3) { width: 64%; }
.cs-b-jump { align-items: center; appearance: none; background: var(--ui-bg-secondary); border: 0; border-radius: 999px; bottom: 12px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary), 0 6px 18p\
x color-mix(in srgb, black 30%, transparent); color: var(--ui-text-primary); cursor: pointer; display: inline-flex; font: inherit; font-size: 12px; gap: 6px; left: 50%; padding: 5px 12px; position: ab\
solute; transform: translateX(-50%); }
`;var Ty=`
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
`;var Py=`
.cs-b-wk { container-type: inline-size; display: flex; flex-direction: column; }
.cs-b-wk-row { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 8px; }
.cs-b-wk-head { align-items: center; align-self: flex-start; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-text-tertiary); cursor: pointer; display: inline-\
flex; flex-wrap: wrap; font: inherit; font-size: 12px; gap: 7px; margin-left: -6px; max-width: 100%; padding: 4px 8px 4px 6px; transition: background .12s ease, color .12s ease; }
.cs-b-wk-head:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-secondary); }
.cs-b-wk-head b { color: var(--ui-text-secondary); font-weight: 600; }
.cs-b-ico { align-items: center; color: var(--ui-green); display: inline-flex; flex: none; height: 14px; justify-content: center; width: 14px; }
.cs-b-ico.interrupted { color: var(--ui-text-tertiary); } .cs-b-ico.error { color: var(--ui-red); }
.cs-b-wk-body { border-left: 2px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 3px; margin: 6px 0 2px 6px; padding-left: 10px; }
/* the fold: a trace that opens or closes in view moves; one that is there when its turn is drawn does not */
.cs-b-wk-fold { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .18s ease; }
.cs-b-wk-fold[data-open='false'] { grid-template-rows: 0fr; }
.cs-b-wk-fold > div { min-height: 0; overflow: hidden; }
@starting-style { .cs-b-wk-fold.moved { grid-template-rows: 0fr; } }
.cs-b-wk.live .cs-b-wk-body { border-left-color: color-mix(in srgb, var(--ui-accent) 55%, transparent); }
.cs-b-tr { align-items: start; display: grid; gap: 0 10px; grid-template-columns: 5ch minmax(0, 1fr); }
@container (max-width: 520px) {
  .cs-b-tr .cs-b-tool-line:not(.cs-b-said) { flex-wrap: wrap; row-gap: 0; }
  .cs-b-tr .cs-b-tool-detail { flex-basis: 100%; order: 1; padding-left: 22px; }
}
.cs-b-tr-at { color: var(--ui-text-quaternary); font: 10.5px/20px ${X}; font-variant-numeric: tabular-nums; padding-top: 3px; text-align: right; white-space: nowrap; }
.cs-b-tool { animation: cs-b-in .16s ease-out; color: var(--ui-text-tertiary); display: flex; flex-direction: column; font-size: 12.5px; gap: 5px; padding: 3px 0; }
/* a note was the reply's own words until a step followed them: it is already there */
.cs-b-note { animation: none; }
.cs-b-tool-line { align-items: center; display: flex; gap: 8px; min-height: 20px; min-width: 0; }
.cs-b-tool[data-state='running'] { color: var(--ui-text-primary); }
.cs-b-tool[data-state='running'] .cs-b-ico { color: var(--ui-accent); }
.cs-b-tool[data-state='failed'] .cs-b-ico { color: var(--ui-red); }
.cs-b-tool[data-state='stopped'] .cs-b-ico { color: var(--ui-text-quaternary); }
.cs-b-tool-name { flex: none; }
.cs-b-tr .cs-b-tool-name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-tool-id { color: var(--ui-text-quaternary); flex: none; font: 11px ${X}; }
.cs-b-said { align-items: flex-start; }
.cs-b-said .cs-b-ico { color: var(--ui-text-quaternary); height: 20px; }
.cs-b-said-text { line-height: 20px; min-width: 0; overflow-wrap: anywhere; -webkit-user-select: text; user-select: text; white-space: pre-wrap; }
.cs-b-said-text[data-open='false'] { -webkit-box-orient: vertical; display: -webkit-box; -webkit-line-clamp: 2; overflow: hidden; }
.cs-b-said-text[role='button'] { border-radius: 4px; cursor: pointer; }
.cs-b-said-text[role='button']:hover { color: var(--ui-text-secondary); }
.cs-b-said-text[role='button']:focus-visible { outline: 1px solid var(--ui-accent); outline-offset: 2px; }
/* a note is a reply at the trace's size: the host's Markdown reads its size and leading from these two */
.cs-b-note .cs-b-agent { --conversation-text-font-size: 12.5px; --dt-line-height: 20px; flex: 1; }
.cs-b-note .aui-md { color: var(--ui-text-secondary); }
.cs-b-note .aui-md > * > :first-child { margin-top: 0; }
.cs-b-tool-detail { color: var(--ui-text-quaternary); flex: 0 1 auto; font-size: 11.5px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-tr .cs-b-tool-detail { font: 11px ${X}; }
.cs-b-tool[data-state='failed'] .cs-b-tool-detail { color: var(--ui-red); font-family: inherit; white-space: normal; }
.cs-b-dur { color: var(--ui-text-quaternary); flex: none; font: 600 10.5px ${X}; font-variant-numeric: tabular-nums; }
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
`;var _y=`
.cs-b-dim { align-items: center; animation: cs-b-fade .15s ease-out; background: color-mix(in srgb, var(--ui-bg-editor) 78%, transparent); backdrop-filter: blur(3px); display: flex; inset: 0; justify-\
content: center; padding: 20px; position: absolute; z-index: 20; }
@keyframes cs-b-fade { from { opacity: 0; } }
.cs-b-ell { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
`;var Iy=`
.cs-b-plan { display: flex; flex: 1; justify-content: center; min-height: 0; }
.cs-b-plan-main { display: flex; flex: 1; flex-direction: column; max-width: calc(var(--cs-b-width) + 120px); min-height: 0; min-width: 0; }
.cs-b-pm-head { align-items: center; container-type: inline-size; display: flex; flex: 1; gap: 12px; min-width: 0; }
.cs-b-pm-tag { color: var(--ui-accent); font: 700 10px/1 ${X}; letter-spacing: .14em; text-transform: uppercase; }
.cs-b-pm-track { display: flex; flex: 1; gap: 2px; list-style: none; margin: 0; min-width: 0; overflow: hidden; padding: 0; }
.cs-b-pm-track li { align-items: center; color: var(--ui-text-quaternary, var(--ui-text-tertiary)); display: flex; flex: none; font: 600 10px/1 ${X}; gap: 6px; letter-spacing: .08em; padding: 6px 8px;\
 text-transform: uppercase; }
.cs-b-pm-track li i { background: currentColor; display: block; height: 6px; opacity: .5; width: 6px; }
.cs-b-pm-track li.done { color: var(--ui-green); }
.cs-b-pm-track li.now { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: inset 0 0 0 1px var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-pm-track li.now i { background: var(--ui-accent); opacity: 1; }
.cs-b-pm-quiet { appearance: none; background: transparent; border: 0; color: var(--ui-text-tertiary); cursor: pointer; flex: none; font: inherit; font-size: 12.5px; padding: 6px 4px; }
.cs-b-pm-quiet:hover { color: var(--ui-text-primary); }
.cs-b-pm-eyebrow { color: var(--ui-text-tertiary); font: 700 10px/1 ${X}; letter-spacing: .14em; text-transform: uppercase; }
.cs-b-pm-tail { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; position: relative; }
.cs-b-pm-card { background: var(--ui-bg-secondary); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; font-size: 13.5px; gap: 12px; padding: 14px 16px; pos\
ition: relative; }
.cs-b-pm-card h3 { font: 400 20px/1.1 ${Qe}; letter-spacing: .02em; margin: 0; text-transform: uppercase; }
.cs-b-pm-card kbd { background: var(--ui-bg-editor); border-radius: 4px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); font: 600 11px/1 ${X}; margin-right: 4px; padding: 4px 6px; }
.cs-b-pm-brief > p { color: var(--ui-text-secondary); line-height: 1.55; margin: 0; }
.cs-b-pm-part { display: flex; flex-direction: column; gap: 8px; }
.cs-b-pm-part ul { display: flex; flex-direction: column; gap: 3px; line-height: 1.45; list-style: square; margin: 0; padding-left: 16px; }
.cs-b-pm-ctl { border-collapse: collapse; width: 100%; }
.cs-b-pm-ctl th { color: var(--ui-text-tertiary); font-size: 12px; font-weight: 400; padding: 0 0 6px; text-align: left; }
.cs-b-pm-ctl td { border-top: 1px solid var(--ui-stroke-tertiary); padding: 5px 0; }
.cs-b-pm-ctl td:first-child { width: 30%; }
.cs-b-pm-ctl td:nth-child(2) { width: 40%; }
.cs-b-pm-ctl td.wide { color: var(--ui-text-secondary); }
.cs-b-pm-rows { display: grid; gap: 7px 16px; grid-template-columns: max-content 1fr; margin: 0; }
.cs-b-pm-rows dt { color: var(--ui-text-tertiary); font-size: 12.5px; }
.cs-b-pm-rows dd { line-height: 1.45; margin: 0; }
.cs-b-pm-shots { display: grid; gap: 12px; grid-template-columns: repeat(3, 1fr); }
.cs-b-pm-shots.n1 { grid-template-columns: minmax(0, 320px); }
.cs-b-pm-shots.n2 { grid-template-columns: repeat(2, 1fr); }
.cs-b-pm-shot { appearance: none; background: transparent; border: 0; color: inherit; display: flex; flex-direction: column; font: inherit; gap: 7px; min-width: 0; padding: 0; text-align: left; }
button.cs-b-pm-shot { cursor: pointer; }
.cs-b-pm-shot > img { background: var(--ui-bg-editor); display: block; image-rendering: pixelated; width: 100%; }
.cs-b-pm-shot b { font-weight: 600; }
.cs-b-pm-shot > span { color: var(--ui-text-tertiary); font-size: 12.5px; line-height: 1.4; }
.cs-b-pm-shot.pick > img, .cs-b-pm-shot.pick > .cs-cart { outline: 2px solid var(--ui-accent); outline-offset: 3px; }
.cs-b-pm-shot .cs-cart { pointer-events: none; }
.cs-b-pm-letter { color: var(--ui-accent); font: 400 16px/1 ${Qe}; margin-right: 8px; }
.cs-b-pm-tabs { display: flex; flex-wrap: wrap; gap: 6px; }
.cs-b-pm-tabs button { appearance: none; background: transparent; border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); cursor: pointer; font: 600 11px/1 ${X}\
; padding: 7px 9px; }
.cs-b-pm-tabs button b { color: var(--ui-text-tertiary); font-weight: 400; margin-left: 6px; }
.cs-b-pm-tabs button b.note { color: var(--ui-yellow); }
.cs-b-pm-tabs button.on { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: inset 0 0 0 1px var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-pm-assets { display: grid; gap: 10px; grid-template-columns: repeat(4, 1fr); max-height: 330px; overflow-y: auto; }
.cs-b-pm-asset { align-items: center; background: var(--ui-bg-editor); box-shadow: inset 0 0 0 1px var(--ui-stroke-tertiary); cursor: pointer; display: flex; flex-direction: column; gap: 8px; min-widt\
h: 0; padding: 10px 8px 9px; }
.cs-b-pm-asset .cs-b-th { height: 64px; pointer-events: none; width: 100%; }
.cs-b-pm-asset > span { color: var(--ui-text-secondary); font-size: 12px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-pm-asset:hover, .cs-b-pm-asset.open { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-b-pm-asset.noted { box-shadow: inset 0 0 0 1px var(--ui-yellow); }
.cs-b-pm-note { animation: cs-b-pm-in .12s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 10px; box-shadow: 0 0 0 1px var(--\
ui-accent), 0 16px 40px color-mix(in srgb, var(--ui-bg-editor) 80%, transparent); box-sizing: border-box; display: flex; flex-direction: column; gap: 9px; padding: 11px 12px; position: fixed; transfor\
m-origin: top left; width: 264px; z-index: 40; }
.cs-b-pm-note.up { transform-origin: bottom left; }
.cs-b-pm-note.up::before { bottom: -5px; top: auto; }
.cs-b-pm-note textarea { flex: 1; min-height: 0; }
.cs-b-pm-note::before { background: var(--ui-accent); border-radius: 50%; content: ""; height: 9px; left: -5px; position: absolute; top: -5px; width: 9px; }
.cs-b-pm-note textarea, .cs-b-pm-one textarea { background: var(--ui-bg-editor); border: 0; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); f\
ont: inherit; font-size: 13.5px; line-height: 1.45; outline: none; padding: 9px 11px; resize: none; }
.cs-b-pm-note textarea:focus, .cs-b-pm-one textarea:focus { box-shadow: inset 0 0 0 1px var(--ui-accent); }
@keyframes cs-b-pm-in { from { opacity: 0; transform: scale(.94); } }
.cs-b-pm-row { align-items: center; display: flex; gap: 8px; }
.cs-b-pm-btn { appearance: none; background: transparent; border: 0; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); cursor: pointer; font: i\
nherit; font-size: 12.5px; font-weight: 600; line-height: 1; padding: 8px 13px; }
.cs-b-pm-btn.go { background: var(--ui-accent); box-shadow: none; color: var(--ui-bg-editor); }
.cs-b-pm-btn.quiet { box-shadow: none; color: var(--ui-text-tertiary); }
.cs-b-pm-btn.quiet:hover { color: var(--ui-text-primary); }
.cs-b-pm-btn:disabled { cursor: default; opacity: .45; }
.cs-b-pm-review { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 10px; margin: -2px -4px 0; padding: 0 0 9px 4px; }
.cs-b-pm-review > b { font: 400 15px/1 ${Qe}; letter-spacing: .03em; text-transform: uppercase; }
.cs-b-pm-veil { align-items: center; background: color-mix(in srgb, var(--ui-bg-editor) 84%, transparent); display: flex; inset: 0; justify-content: center; position: fixed; z-index: 40; }
.cs-b-pm-pop { animation: cs-b-pm-in .12s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 14px; box-shadow: 0 0 0 1px var(--u\
i-stroke-secondary), 0 30px 80px color-mix(in srgb, var(--ui-bg-editor) 80%, transparent); display: flex; flex-direction: column; gap: 16px; padding: 22px 24px; width: 380px; }
.cs-b-pm-pop h3 { font: 400 20px/1.15 ${Qe}; letter-spacing: .02em; margin: 0; text-transform: uppercase; }
.cs-b-pm-pop ul { color: var(--ui-text-secondary); display: flex; flex-direction: column; gap: 7px; list-style: none; margin: 0; padding: 0; }
.cs-b-pm-pop li { align-items: center; display: flex; gap: 9px; }
.cs-b-pm-pop li i { box-shadow: inset 0 0 0 1px var(--ui-text-tertiary); display: block; height: 6px; width: 6px; }
.cs-b-pm-form { display: flex; flex-direction: column; margin: -10px -10px -8px -12px; }
.cs-b-pm-one { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 14px; padding: 20px 20px 16px; }
.cs-b-pm-one label { font-size: 17px; line-height: 1.4; }
.cs-b-pm-one textarea { min-height: 84px; }
.cs-b-pm-foot { align-items: center; display: flex; gap: 8px; padding: 10px 12px 10px 16px; }
.cs-b-pm-dots { display: flex; gap: 5px; }
.cs-b-pm-dots i { background: var(--ui-stroke-secondary); display: block; height: 6px; width: 18px; }
.cs-b-pm-dots i.done { background: var(--ui-green); }
.cs-b-pm-dots i.now { background: var(--ui-accent); }
.cs-b-pm-sheet { background: var(--ui-bg-secondary); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); box-sizing: border-box; display: flex; flex: none; flex-direction: column; font-size: 13.5p\
x; gap: 16px; margin: 16px clamp(14px, 3cqi, 28px) 16px 0; overflow-y: auto; padding: 0 20px 16px; width: 340px; }
.cs-b-pm-sheet h3 { background: var(--ui-bg-secondary); border-bottom: 1px solid var(--ui-stroke-secondary); font: 400 17px/1 ${Qe}; letter-spacing: .03em; margin: 0 -20px; padding: 16px 20px 14px; po\
sition: sticky; text-transform: uppercase; top: 0; }
.cs-b-pm-sec { display: flex; flex-direction: column; gap: 6px; }
.cs-b-pm-sec p { align-items: baseline; display: flex; gap: 8px; line-height: 1.45; margin: 0; }
.cs-b-pm-sec p::before { background: var(--ui-accent); content: ""; flex: none; height: 5px; transform: translateY(-2px); width: 5px; }
.cs-b-pm-sec p.agent::before { background: var(--ui-text-quaternary, var(--ui-text-tertiary)); }
.cs-b-pm-sec p.open { color: var(--ui-text-quaternary, var(--ui-text-tertiary)); }
.cs-b-pm-sec p.open::before { background: transparent; box-shadow: inset 0 0 0 1px var(--ui-text-quaternary, var(--ui-text-tertiary)); }
.cs-b-pm-sec img { align-self: flex-start; height: 72px; image-rendering: pixelated; }
.cs-b-pm-key { border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-tertiary); display: flex; font-size: 11.5px; gap: 14px; margin-top: auto; padding-top: 12px; }
.cs-b-pm-key span::before { background: var(--ui-accent); content: ""; display: inline-block; height: 5px; margin-right: 6px; transform: translateY(-1px); width: 5px; }
.cs-b-pm-key span + span::before { background: var(--ui-text-quaternary, var(--ui-text-tertiary)); }
.cs-b-pm-spin { animation: cs-b-pm-spin .9s linear infinite; border: 2px solid color-mix(in srgb, var(--ui-accent) 30%, transparent); border-radius: 50%; border-top-color: var(--ui-accent); display: b\
lock; flex: none; height: 9px; width: 9px; }
@keyframes cs-b-pm-spin { to { transform: rotate(360deg); } }
.cs-b-pm-bar { background: var(--ui-stroke-tertiary); height: 6px; }
.cs-b-pm-bar i { background: var(--ui-accent); display: block; height: 100%; transition: width .3s ease; }
.cs-b-pm-bar i.on { animation: cs-b-pm-slide .8s linear infinite; background: repeating-linear-gradient(115deg, var(--ui-accent) 0 8px, color-mix(in srgb, var(--ui-accent) 62%, transparent) 8px 14px);\
 background-size: 28px 100%; }
@keyframes cs-b-pm-slide { to { background-position: 28px 0; } }
.cs-b-pm-jobs { display: flex; flex-direction: column; list-style: none; margin: 0; padding: 0; }
.cs-b-pm-jobs li { align-items: center; border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-tertiary); display: flex; gap: 12px; padding: 9px 0; }
.cs-b-pm-jobs li > div { display: flex; flex: 1; flex-direction: column; gap: 3px; min-width: 0; }
.cs-b-pm-jobs li small { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-b-pm-jobs li.done, .cs-b-pm-jobs li.now { color: var(--ui-text-primary); }
.cs-b-pm-jobs li em { font: 600 10px/1 ${X}; font-style: normal; letter-spacing: .1em; text-transform: uppercase; }
.cs-b-pm-jobs li.done em, .cs-b-pm-jobs li.done .codicon { color: var(--ui-green); }
.cs-b-pm-jobs li.now em { color: var(--ui-accent); }
.cs-b-pm-ready { display: grid; gap: 18px; grid-template-columns: 170px 1fr; }
.cs-b-pm-ready > div { display: flex; flex-direction: column; gap: 14px; }
.cs-b-pm-ready .cs-cart { pointer-events: none; }
@media (max-width: 1100px) { .cs-b-pm-sheet { display: none; } }
@container (max-width: 900px) { .cs-b-pm-track li:not(.now) { display: none; } }
@media (prefers-reduced-motion: reduce) { .cs-b-pm-spin, .cs-b-pm-bar i.on, .cs-b-pm-note, .cs-b-pm-pop { animation: none; } }
`;function Dy({game:e,prompt:t}){if(kt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;$o(n?e.session.storedId:"",t)}o(Dy,"coverRequested");var Oy={id:"build",label:"Build",
Page:wy,pad:"build",css:[tf,Cy,Ky,Py,Xm,_y,By,My,Ay,Ey,Ry,Sy,ky,Zm,rf,Ty,Ny,Iy,ef],register:o(e=>{vy(e),Ob(e),Ch(e)},"register"),listens:{"games.coverRequested":Dy,"games.chatPromptRequested":Dy,"emul\
ator.presented":o(e=>Ef(e),"emulator.presented"),"games.removed":o(e=>Nf(e?.deleted),"games.removed")}};async function Vl(e,t){let n=await e(Am,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Vl,"readGameBuildStatus");function US({game:e,open:t}){let n=be({queryKey:[U,"captures",e?.id??null],queryFn:o(()=>at(wm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(_r,{children:Ye(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(_r,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(US,"Captures");function Jl({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===vt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(yt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(ws,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,kt(t)?null:a(os,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(yt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(L,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(j,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(yt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(L,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(j,{name:"screen-full",size:14})})})})]},"bar"),a(US,{game:t,
open:p&&i},"caps")]}o(Jl,"EmulatorBar");function Xl({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(L,{onClick:n,size:"sm",
variant:"default",children:[a(j,{name:"refresh",size:14}),"Load the new build"]}),a(L,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Xl,"OverPlayer");var Gy=`
.cs-bg[data-bg=platformer] canvas { bottom: 0; filter: saturate(.78); image-rendering: pixelated; image-rendering: crisp-edges; left: 0; opacity: .4; position: absolute; }
`;function Zl(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Zl,"rngOf");var nt=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Kt=32;function Fy(e){let t=Math.ceil(e.W/Kt)+1,n=Math.ceil((e.H+64)/Kt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Kt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Kt)),p=Math.max(0,Math.floor((l.y+64)/Kt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Kt));for(let h=p;h<=u;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(Fy,"indexColliders");function Ao(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Kt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Kt)),d=Math.max(0,Math.floor((n.y-8+64)/Kt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Kt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let m of t[u*e.gw+h])m._st!==i&&(m._st=i,s.push(m));if(r)for(let u of r)s.push(u);return s}o(Ao,"near");function Nt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Ao(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Ao(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)nt(t,m)&&(t.vx>0&&p+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&p>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)nt(t,m)&&(t.vy>0&&u<=m.y+.01?(t.y=m.y-t.h,t.vy=0,s=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&u<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=m)}return{ground:s,bumped:i,wall:l}}o(Nt,"physStep");function Ly(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Ao(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Ao(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(Ly,"solidAt");var ko=2,jy=1e3/60,$S=150,WS=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function qS(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/ko),Math.ceil((i.right-n.left)/ko)])}return r}o(qS,"flatSpans");function zy({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,A="",w="",
v="",S=null,K=null,N=null,C=0,P=null,k=null,E=o(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ko}px`);let T=o(()=>{S!==null&&l(S),S=null,N=null},"pause"),M=o(H=>{if(S=null,g()||
E()){T();return}C+=Math.min(100,H-(N??H)),N=H;let $=0;for(;C>=jy&&$<4;)x.step(),C-=jy,$++;$&&x.render(),S=i(M)},"frame"),B=o(()=>{if(K=null,g())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){T();return}let $=Math.ceil(H.width/ko),le=Math.ceil(H.height/ko),V=!!e.querySelector?.('[data-at-flat="arrival"]'),J=qS(e,t),oe=JSON.stringify(J),we=ba(e,u),se=WS(we.rgb);if(we.
css!==v&&e.style.setProperty("--cs-at-bg",we.css),v=we.css,!x||x.W!==$||x.H!==le||A!==oe){let Oe=x;if(x=n(s),x.build($,le,{flat:J}),A=oe,t.style.width=`${$*ko}px`,t.style.height=`${le*ko}px`,x.attach(
t,se),E())for(let ae=0;ae<90;ae++)x.step();Oe&&Object.assign(x,{score:Oe.score,coinsGot:Oe.coinsGot}),(V||Oe?.arriving)&&(x.arrive(),x.arriving=V),x.render()}else w!==se&&(x.setPalette(se),x.render());
!!x.arriving!==V&&(V&&x.arrive(),x.arriving=V,x.render()),w=se,!E()&&S===null&&(S=i(M))},"sync"),_=o((H,$=!x)=>{g()||K!==null||P||($?P=p(()=>{P=null,B()}):K=c(B,H))},"schedule"),F=o(()=>{P?.(),P=null,
K!==null&&d(K),K=null},"cancelSync"),O=o(()=>{(g()||E())&&T(),!P&&(F(),_(0))},"motionChanged"),q=o(()=>{if(g())T(),e.style.removeProperty("--cs-at-bg"),v="",k?.(),k=null;else if(!k){let H=h("data-at-f\
lat",()=>_($S)),$=y(()=>_(0));k=o(()=>{H(),$()},"unwatchPage")}F(),_(0,!0)},"visibilityChanged"),z=b(q);return m?.addEventListener("change",O),q(),()=>{T(),F(),k?.(),z(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),m?.removeEventListener("change",O)}}o(zy,"runAttract");function $y(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of HS(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o($y,"buildSurfaces");function HS(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of Ao(e,e.sGrid,d))if(nt(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(HS,"standRuns");function YS(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of Ao(e,e.sGrid,c))if(nt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(YS,"trimSpan");function So(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(So,"surfaceAt");function ar(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,m=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=m*1.4;let g=Nt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(u===0)continue;return{s:So(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(ar,"simulate");function Wy(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Nt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(Wy,"trail");function Jp(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Nt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:So(e,r.x+10/2,r.y+28)}return null}o(Jp,"landsFrom");var Uy=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function qy(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of Uy)r(ar(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Uy)r(ar(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(ar(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(ar(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(qy,"edgesFor");function tc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(tc,"withoutMovers");function Hy(e){tc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,qy(e,t))})}o(Hy,"buildEdges");function Yy(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Ko(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(K=>!d.has(K.id)&&!i.has(K.id)).sort((K,N)=>N.y-K.y);if(!p.length)break;let u=p[0],
h=s(u.y),m=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,y=o((K,N)=>{if(K>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let C=N;C<N+3;C++)if(!t(C,K)||e.at(C,K)!==0||e.at(C,K-1)!==0||e.at(C,K-2)!==0||e.
at(C,K+1)!==0||C>0&&e.at(C-1,K)!==0&&C===N||e.at(C+1,K)!==0&&C===N+2)return!1;return!0},"tryAt");for(let K of[3,2]){for(let N of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(y(h+K,N)){b={r:h+K,c:N};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:A}=b;for(let K=A;K<A+3;K++)e.grid[x*e.cols+K]=5;let w={x:A*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let v=e.gw;for(let K=Math.
max(0,Math.floor((w.y+64)/Kt));K<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Kt));K++)for(let N=Math.max(0,Math.floor(w.x/Kt));N<=Math.min(v-1,Math.floor((w.x+w.w)/Kt));N++)e.oGrid[K*v+N].push(w);let S={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!YS(e,S)){i.add(u.id);continue}e.surfaces.push(S),tc(e,()=>{for(let K of e.surfaces)(K===S||Math.abs(K.y-S.y)<160&&K.x1>S.x0-160&&K.x0<S.x1+160)&&e.edges.
set(K.id,qy(e,K))}),l++}return l}o(Yy,"connect");function Ko(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Ko,"shortest");function Qy(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(Qy,"firstEdge");function Vy(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let y of e.solids)if(nt({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&nt({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=o((b,y)=>{let x=[];for(let A of b){
let w={x:A.x,y:A.y,w:12,h:16};if(i(w)||c(w))return null;x.push(A)}for(let A of x)y&&(A.arc=y),e.coinSpots.push(A);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));tc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=y.y+4).sort(()=>t()-.5);for(let A of x){
let w=Wy(e,A.tx,y.y,A.lx);if(!w)continue;let v=[],S=null;for(let k of w)(!S||Math.hypot(k.x-S.x,k.y-S.y)>=30)&&(v.push({x:Math.round(k.x)-6,y:Math.round(k.y)-8}),S=k);let K=v.slice(1,-1).filter(k=>!i(
{x:k.x,y:k.y,w:12,h:16}));if(K.length<3)continue;let N=Math.floor((K.length-Math.min(4,K.length))/2),C={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},P=d(K.slice(N,N+Math.min(4,K.length)),C);if(P){C.coins=
P,e.arcs.push(C);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&m[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of m)b.sort(()=>t()-
.5);let g=[];for(let b=0;m.some(y=>y.length);b++){let y=m[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let A=0;A<y&&e.coinSpots.length<h;A++){let w=b.l+A*x,v=w+x,S=v-w>=90&&t()<.6?3:2,K=30,N=t()<.25?52:0,C=(S-1)*K,P=w+C/2+t()*Math.max(
0,v-w-C);d(Array.from({length:S},(k,E)=>({x:Math.round(P+(E-(S-1)/2)*K)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let v of e.surfaces)
b.x+6>=v.l-1&&b.x+6<=v.r+1&&v.y>=b.y+16&&(!x||v.y<x.y)&&(x=v);if(!x)return!1;let A={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(nt(A,y))return!0;let w={...A,vy:-6.6};for(let v=0;v<90;v++){if(Nt(e,w,
!1),nt(w,y))return!0;if(w.vy===0&&v>2)break}return!1})}o(Vy,"placeCoins");function Jy(e,t,n,{flat:r=[]}={}){let s=Zl(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((M,B)=>M<0||M>=i||B<0||B>=l?0:d[B*i+M],"at"),u=o((M,B,_)=>{M>=0&&M<i&&
B>=0&&B<l&&(d[B*i+M]=_)},"set"),h=o(M=>c+M*24,"cellY"),m=o((M,B)=>B>=1,"free"),g=l-2;for(let M=0;M<i;M++)u(M,g,1),u(M,g+1,2);let b=new Uint8Array(i),y=o((M,B)=>{for(let _=Math.max(0,M);_<=Math.min(i-1,
B);_++)b[_]=1},"claim"),x=o((M,B)=>{for(let _=M;_<=B;_++)if(_<2||_>i-3||b[_])return!1;return!0},"open"),A=[],w=o((M,B,_)=>{for(let F=1;F<=_;F++)u(M,g-F,6),u(M+1,g-F,6);A.push({c:M,dir:B,h:_,x:M*24,y:h(
g-_),timer:60+Math.floor(s()*300)}),y(M-1,M+2)},"pipe");for(let[M,B]of r)y(Math.floor(M/24)-1,Math.ceil(B/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let M=Math.floor(i/26);for(let B=0;B<M*3&&A.length<2+M;B++){let _=4+Math.floor(s()*(i-8));x(_-1,_+2)&&w(_,s()<.5?-1:1,2)}}let v=[];if(i>=14){let M=Math.max(1,Math.round(i/18));for(let B=0;B<M*6&&v.length<
M;B++){let F=3+Math.floor(s()*(i-6-2));if(x(F-2,F+2+1)){for(let O=F;O<F+2;O++)u(O,g,0),u(O,g+1,0);v.push({c0:F,c1:F+2-1}),y(F-2,F+2+1)}}}if(l>=9){let M=Math.floor(i/22);for(let B=0,_=0;B<M*6&&_<M;B++){
let F=2+Math.floor(s()*2),O=3+Math.floor(s()*(i-6-2*F));if(x(O-1,O+2*F)){for(let q=0;q<F;q++)for(let z=0;z<=q;z++)u(O+q,g-1-z,8),u(O+2*F-1-q,g-1-z,8);y(O-1,O+2*F),_++}}}if(l>=18){let M=Math.floor(i/30);
for(let B=0,_=0;B<M*8&&_<M;B++){let F=4+Math.floor(s()*Math.min(6,l/4)),O=4+Math.floor(s()*(i-9)),q=x(O-1,O+2);for(let z=1;z<=F+2&&q;z++)for(let H=O-1;H<=O+2;H++)(!m(H,g-z)||p(H,g-z)!==0)&&(q=!1);if(q){
for(let z=1;z<=F;z++)u(O,g-z,8),u(O+1,g-z,8);u(O-1,g-F,5),u(O+2,g-F,5),y(O-1,O+2),_++}}}let S=[],K=o((M,B,_=3)=>{for(let F=0;F<=_;F++)if(p(M,B+F)!==0&&F>0)return!1;return p(M,B)===0},"clear");{let M=[];
for(let B=g-3;B>=1;B-=3)M.push(B);M[M.length-1]>1&&M.push(1),M.forEach((B,_)=>{let F=_===M.length-1,O=(_%2?0:3)+Math.floor(s()*2),q="";for(;O<i;){let z=F?3+Math.floor(s()*3):3+Math.floor(s()*2),H=[];for(let se=O;se<
Math.min(i,O+z);se++)H.push(se);let $=o(se=>p(se,B-1)===0&&(B<2||p(se,B-2)===0),"head"),le=H.filter(se=>m(se,B)&&p(se,B)===0&&$(se)&&K(se,B,2)),V=H.filter(se=>m(se,B)&&p(se,B)===0&&$(se)&&K(se,B,2)),J=s();
(F||_===0)&&(J=0);let oe=J<.52?"ledge":J<.84?"brick":"qline";oe===q&&oe!=="ledge"&&(oe="ledge"),oe==="island"&&(B>g-4||V.length<3||V.some(se=>!m(se,B+1)||p(se,B+1)!==0))&&(oe="ledge"),(oe==="brick"||oe===
"qline")&&V.length<3&&(oe="ledge");let we=!1;if(oe==="ledge")for(let se of le)u(se,B,5),we=!0;else if(oe==="brick"){for(let Oe of V)u(Oe,B,3);let se=V[1+Math.floor(s()*(V.length-2))];u(se,B,4),we=!0}else if(oe===
"island"){for(let se of V)u(se,B,1),u(se,B+1,2);we=!0}else{for(let se=0;se<V.length;se+=2)u(V[se],B,4);we=!0}we&&(q=oe),O+=z+(we?2+Math.floor(s()*2):1)}})}let N=[];if(e>=300&&l>=8)for(let M of[1,-1]){
let B=Math.max(4,Math.floor(i/4)),_=[];for(let q=3;q<g-3;q++)for(let z=0;z<B;z++){let H=M>0?i-1-z:z;(p(H,q)===5||p(H,q)===3)&&p(H,q-1)===0&&p(H-M,q-1)===0&&m(H,q-1)&&_.push([H,q])}if(!_.length)continue;
let[F,O]=_[Math.floor(s()*_.length)];u(F,O-1,7),N.push({c:F,r:O-1,x:F*24,y:h(O-1),timer:100+Math.floor(s()*200),dir:-M})}let C=null;if(i>=18){for(let M=i-5;M>i-11;M--)if(p(M,g)===1&&p(M,g-1)===0&&p(M+
1,g-1)===0){C={x:M*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let M of v){let B=g-3,_=M.c0*24-40,F=(M.c1+1)*24-8+48;for(let O=Math.floor(_/24)-1;O<=Math.ceil(F/24);O++)for(let q of[B,B-1])p(O,q)===
5&&u(O,q,0);for(let O=Math.floor(_/24)-2;O<=Math.ceil(F/24)+1;O++)for(let q of[B-2,B-3])(p(O,q)===3||p(O,q)===4)&&u(O,q,5)}let P=[],k=[];for(let M=0;M<l;M++){let B=0;for(;B<i;){let _=p(B,M);if(_===1||
_===2||_===3||_===6||_===7||_===8){let F=B;for(;F+1<i&&[1,2,3,6,7,8].includes(p(F+1,M));)F++;P.push({x:B*24,y:h(M),w:(F-B+1)*24,h:24,kind:"tile"}),B=F+1}else if(_===4){let F={c:B,r:M,x:B*24,y:h(M),active:!0,
bump:0,reset:0};S.push(F),P.push({x:F.x,y:F.y,w:24,h:24,kind:"block",ref:F}),B++}else if(_===5){let F=B;for(;F+1<i&&p(F+1,M)===5;)F++;k.push({x:B*24,y:h(M),w:(F-B+1)*24,h:8,kind:"ledge"}),B=F+1}else B++}}
let E=[];for(let M of v){let B=h(g-3);if(B<48)continue;let _=M.c0*24-40,F=(M.c1+1)*24-8,O={x:_,y:B,w:48,h:8,x0:_,x1:F,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};E.push(O),k.push(O)}let T={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:P,oneways:k,surfaces:[],edges:new Map,blocks:S,pipes:A,pits:v,movers:E,cannons:N,flag:C,rng:s,groundY:h(g)};Fy(T),$y(T),Hy(T),T.steps=Yy(T,m),Vy(T,s),T.decos=[];for(let M=0;M<
i;M++){if(p(M,g)!==1||p(M,g-1)!==0)continue;let B=s();B<.22?T.decos.push({type:"bush",x:M*24,y:T.groundY}):B<.36?T.decos.push({type:"flower",x:M*24+4,y:T.groundY,ph:Math.floor(s()*60)}):B<.42&&T.decos.
push({type:"tree",x:M*24,y:T.groundY})}return T}o(Jy,"buildLevel");var Xy={pickGoal(e){let t=this.L,n=this.girl,r=Ko(t,e.id),s=[],i=o((h,m,g)=>{let b=null;for(let y of t.surfaces)h>=y.x0-2&&h<=y.x1+2&&y.y>=m&&y.y-m<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let m=i(h.x+6,h.y+16,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:m,x:h.x+6,jump:h.y+16<m.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let m=h.live.filter(b=>b.on).length;if(!m||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*m)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let m=i(
h.x+24/2,h.y+24,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"block",ref:h,s:m,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let m=i(h.x+11,h.y+h.h-1,40);if(!m)continue;
let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"item",ref:h,s:m,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let m=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,m/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,y=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let m=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));m>u&&(u=m,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let m=l.y+28,g=Nt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&nt(l,p)){if(!(r.stompable&&l.vy>0&&m<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,y=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!nt(l,y))&&!!So(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Jp(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Jp(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:So(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?So(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=ar(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Ko(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:So(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let m=ar(
t,r,s,"jump",h);return m&&m.s&&m.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=Ko(t,c.id),e.pathsFrom=c.id);let h=Qy(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of m){let y=ar(t,r,s,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let y=ar(t,r,s,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Nt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&nt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)nt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var Zy={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Nt(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Nt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:Nt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;Ly(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),nt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!nt(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};nt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,nt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var e0={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},nc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:e0,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:e0,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var QS=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Xp=QS.map(e=>[...e].reverse().join("")),VS=22,rc=12,oc=15,Zp=o(([e,t])=>[VS-1-e,t],"ngM"),eu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Zp),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Zp),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Zp)},t0=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],JS={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function o0(){return Array.from({length:40},()=>Array(30).fill("."))}o(o0,"ngGrid");function lr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(lr,"ngPut");function _i(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&lr(e,n+l,r+i,s[l])})}o(_i,"ngStamp");function tu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;lr(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(tu,"ngLine");function Ii(e,t,n,r,s,i){
tu(e,t,n,r,s,i),tu(e,t+1,n,r+1,s,i)}o(Ii,"ngThick");var sc=o(e=>e*Math.PI/180,"ngRad");function n0(e,t,n,r,s,i){let l=e+Math.sin(sc(n))*s,c=t+Math.cos(sc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(sc(
d))*i,ey:c+Math.cos(sc(d))*i}}o(n0,"ngLimb");function s0(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(s0,"ngOutline");function ic(e,t,n=()=>!0){let r=o0();t(r),s0(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(ic,"n\
gLayer");var No={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function r0(e){let t=o0(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(P=>{let[k,E]=e.legs[P];return{k:P,...n0(n+(P==="f"?1:-2),i,k,-E,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(P=>P.ey)):-e.lift;i+=c;for(let P of l)P.ky+=c,P.ey+=c;let d=e.lean||0,p=i-2,u=p-t0.length,h=u+1,m=n-rc+d,g=u-Xp.length+1+(e.lag||0),b=o(P=>{let k=n+d+(P==="\
f"?No.dx:-No.dx),[E,T]=e.arms[P];return{sx:k,...n0(k,h+1,E,T,No.upper,No.fore)}},"arm"),y=o((P,k)=>{let E=No.thick?Ii:tu,T=No.ink||"W";E(P,k.sx,h+1,k.kx,k.ky,T),E(P,k.kx,k.ky,k.ex,k.ey,T),No.hand&&lr(
P,k.ex,k.ey+1,"W")},"drawArm"),x=o((P,k,E)=>{let T=Math.round(k.ex),M=Math.round(k.ey)+1;for(let B=-1;B<=(E?2:1);B++)lr(P,T+B,M,"K");lr(P,T,M-1,"K"),lr(P,T+1,M-1,"K")},"shoe"),A=Xp.slice(oc),w=A.map(P=>P.
slice(0,rc-1)),v=A.map(P=>".".repeat(rc-1)+P.slice(rc-1));_i(t,w,m,g+oc);let S=b("b");ic(t,P=>y(P,S));let K=l[0];ic(t,P=>{Ii(P,n-2,i,K.kx,K.ky,"W"),Ii(P,K.kx,K.ky,K.ex,K.ey,"W")}),x(t,K,!1),_i(t,JS[e.
skirt||"still"],n-6,p),_i(t,t0,n-5+d,u);let N=l[1];if(ic(t,P=>{Ii(P,n+1,i+1,N.kx,N.ky,"W"),Ii(P,N.kx,N.ky,N.ex,N.ey,"W")},(P,k,E)=>!(E==="K"&&k<i+1)),x(t,N,!0),_i(t,Xp.slice(0,oc),m,g),_i(t,v,m,g+oc),
e.blink)for(let[P,k]of eu.open)lr(t,m+P,g+k,"W");if(e.eyes==="x"){for(let[P,k]of eu.hurtW)lr(t,m+P,g+k,"W");for(let[P,k]of eu.hurtK)lr(t,m+P,g+k,"K")}let C=b("f");return ic(t,P=>y(P,C)),s0(t),t.map(P=>P.
join(""))}o(r0,"ngDraw");var XS=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function i0(){let e={};for(let[t,n]of Object.entries(XS))e[t]=Array.isArray(n)?n.
map(r0):r0(n);return e}o(i0,"ngFrames");var a0=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],l0=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],c0=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],nu=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],d0=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],p0=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],ru=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],u0=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var m0=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],f0=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],h0=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],g0=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],b0=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],x0=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function pr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(pr,"canvas");function dr(e,t){let n=pr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(dr,"sprite");function ZS(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(ZS,"outlined");function cr(e,t){let n=dr(e,t);return[n,y0(n)]}o(cr,"pair");function y0(e){let t=pr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(y0,"flipped");var eK=i0();function w0(e){let t=nc[e],n=o((i,l)=>{let c=i[0].length+2,d=dr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
ZS(d,t.girlLine),[d,y0(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(eK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:m0.map(i=>cr(i,t.bug)),bugFlat:cr(f0,t.bug),spiny:h0.map(i=>cr(i,t.spiny)),blob:g0.map(i=>cr(i,t.blob)),blobFlat:cr(b0,t.blob),bat:x0.map(i=>cr(i,t.bat)),bullet:cr(l0,t.bullet),cannon:cr(
d0,t.cannon),coin:a0.map(i=>dr(i,t.coin)),coinHud:dr(p0,t.coin),wing:cr(c0,t.wing),heart:dr(ru,{K:t.hud[0],R:t.hud[2]}),heartOff:dr(ru,{K:t.hud[0],R:t.hud[4]}),spark:u0.map(i=>dr(i,{W:t.spark})),q:dr(
nu,{K:t.block[3]}),qHi:dr(nu,{K:t.block[2]})}}o(w0,"makeSprites");var tK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},nK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Di=new Map;function v0(e,t){return Di.has(e)||(Di.size>300&&Di.clear(),Di.set(e,t())),
Di.get(e)}o(v0,"remember");function ac(e,t){return v0(`t|${e}|${t}`,()=>{let n=pr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(tK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(ac,"pixelText");function A0(e,t){return v0(`s|${e}|${t}`,()=>{let n=pr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=nK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(A0,"smal\
lText");function k0(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=ac("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=ac("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=ac("DEMO PLAY",n.hud[3]),u=ac("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,s+2),r>420&&
l+14+u.width<m-12&&t.drawImage(u,l+14,s+2)}o(k0,"drawHud");var rK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),E0={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=nc[e],this.spr=w0(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=pr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=pr(n,r),i=s.getContext("2d");{let h=t.sky.length,m=i.createImageData(n,r),g=t.sky.map(rK);for(let b=0;b<
r;b++){let y=b/r*h,x=Math.min(h-1,Math.floor(y)),A=y-x;for(let w=0;w<n;w++){let v=x;x<h-1&&A>.78&&(v=(w+b)%2===0?x+1:x),x<h-1&&A>.9&&(v=x+1-((w+b*3)%4===0?1:0));let S=(b*n+w)*4,K=g[v];m.data[S]=K[0],m.
data[S+1]=K[1],m.data[S+2]=K[2],m.data[S+3]=255}}if(i.putImageData(m,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let y=b/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,b,1,1);if(t.moon){let b=Math.round(
n*.84),y=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let A=-9;A<=9;A++)A*A+x*x<=81&&(A+4)**2+(x-2)**2>40&&i.fillRect(b+A,y+x,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let m=0;m<h;m++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((h,m,g,b,y,x)=>{i.fillStyle=x;for(let A=0;A<n;A++){let w=Math.round(m+h*(.5+.5*Math.sin(A*g+y))+h*.35*Math.sin(A*b+y*2));i.fillRect(A,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=pr(n,r),p=d.getContext("2d"),u=o(h=>h===1||h===2||h===3||h===4||h===6||h===7||
h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<e.rows;h++)for(let m=0;m<e.cols;m++){let g=e.at(m,h),b=m*24,y=e.oy+h*24;g===1?this.drawGround(p,b,y,!u(
e.at(m,h-1)),e.at(m-1,h)===0,e.at(m+1,h)===0):g===2?this.drawDirt(p,b,y,e.at(m-1,h)===0,e.at(m+1,h)===0,h<e.gTop&&e.at(m,h+1)===0):g===3?this.drawBrick(p,b,y):g===5?this.drawLedge(p,b,y,e.at(m-1,h)!==
5,e.at(m+1,h)!==5):g===8&&this.drawStone(p,b,y)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.
decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.spr,s=this.frame;e.imageSmoothingEnabled=!1,e.clearRect(0,0,this.W,this.H),e.drawImage(this.bg,0,0);for(let l of this.
stars){let c=l.tw?(s+l.ph)%l.per:999,d=c<48;e.fillStyle=d?c>16&&c<32?"#ffffff":n.cloud[0]:l.lvl?n.cloud[1]:n.sky[Math.min(n.sky.length-1,1)],e.fillRect(l.x,l.y,1,1),d&&l.glint&&c>20&&c<28&&(e.fillStyle=
n.cloud[1],e.fillRect(l.x-1,l.y,1,1),e.fillRect(l.x+1,l.y,1,1),e.fillRect(l.x,l.y-1,1,1),e.fillRect(l.x,l.y+1,1,1))}for(let l of this.clouds)e.drawImage(l.c||(l.c=this.cloudCanvas(l)),Math.round(l.x),
Math.round(l.y));for(let l of this.enemies)(l.state==="emerge"||l.state==="leave")&&this.drawEnemy(e,l);if(e.drawImage(this.tiles,0,0),t.flag){let l=t.flag.x+2,c=t.flag.y-t.flag.h+2;for(let d=0;d<24;d++){
let p=Math.round(Math.sin(s*.12-d*.5)*1.5*(d/18));this.px(e,d<1?n.hud[0]:n.block[0],l+d,c+p,1,18-Math.floor(d/2)),this.px(e,n.hud[0],l+d,c+p+18-Math.floor(d/2),1,1),this.px(e,n.hud[0],l+d,c+p-1,1,1)}e.
drawImage(this.spr.q,l+5,c+2)}for(let l of t.movers){this.drawLedgeLive(e,Math.round(l.x),l.y,l.w),e.fillStyle=n.ledge[2];for(let c=l.x0;c<l.x1+l.w;c+=6)e.fillRect(Math.round(c),l.y+12,2,1)}for(let l of t.
blocks){let c=l.y-(l.bump>0?Math.round(Math.sin((8-l.bump)/8*Math.PI)*4):0);if(l.active){this.px(e,n.block[3],l.x,c,24,24),this.px(e,n.block[0],l.x+1,c+1,22,22),this.px(e,n.block[2],l.x+1,c+1,22,1),this.
px(e,n.block[2],l.x+1,c+1,1,22),this.px(e,n.block[1],l.x+1,c+24-2,22,1),this.px(e,n.block[1],l.x+24-2,c+1,1,22);for(let[p,u]of[[3,3],[20,3],[3,20],[20,20]])this.px(e,n.block[3],l.x+p,c+u,1,1);let d=(s>>
4)%6===0;e.drawImage(d?r.qHi:r.q,l.x+7,c+5)}else{this.px(e,n.used[1],l.x,c,24,24),this.px(e,n.used[0],l.x+1,c+1,22,22);for(let[d,p]of[[4,4],[19,4],[4,19],[19,19]])this.px(e,n.used[1],l.x+d,c+p,2,2)}}for(let l of t.
pits){let c=l.c0*24,d=(l.c1-l.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],c,p,d,this.H-p);for(let u=0;u<d;u++)(u+(s>>3))%6<2&&this.px(e,n.water[1],c+u,p,1,1);for(let u=0;u<d;u+=1)(u*3+(s>>4))%11===0&&
this.px(e,n.water[1],c+u,p+4,2,1)}for(let l of t.decos)if(l.type==="flower"){let c=s+l.ph>>5&1;this.px(e,n.deco[1],l.x+4,l.y-6,1,6),this.px(e,n.deco[1],l.x+5,l.y-3,2,1),this.px(e,n.deco[2],l.x+2+c,l.y-
10,5,4),this.px(e,n.deco[2],l.x+3+c,l.y-11,3,6),this.px(e,n.deco[3],l.x+4+c,l.y-9,1,2)}for(let l of this.items){let c=s>>3&1;e.drawImage(r.wing[0],Math.round(l.x),Math.round(l.y)-c)}for(let l of this.
coins){if(!l.on||l.loose&&l.life<120&&s&4)continue;let c=[0,0,1,2,3][(s+(l.x*7+l.y*3)>>3)%5];e.drawImage(r.coin[c],Math.round(l.x),Math.round(l.y))}for(let l of this.enemies)l.state==="emerge"||l.state===
"leave"||this.drawEnemy(e,l);for(let l of this.bats){if(l.dead)continue;let c=l.baseY+Math.sin(l.t*.045)*20;e.drawImage(r.bat[(l.t>>3)%4][l.vx>0?0:1],Math.round(l.x),Math.round(c))}for(let l of this.bullets)
e.drawImage(r.bullet[l.vx<0?0:1],Math.round(l.x),Math.round(l.y));let i=this.girl;if(this.arriving){let l=i.x+10/2;for(let c=0;c<5;c++){let d=Math.PI*(.12+.76*c/4);e.drawImage(r.coin[((s>>3)+c)%r.coin.
length],Math.round(l+42*Math.cos(d)-6),Math.round(i.y-10-22*Math.sin(d)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(l-18),Math.round(i.y+28+2),36,2)}if(!(i.inv>0&&s&4&&i.power<=0)){let c=i.stun>0||i.
power>0&&(s>>2)%2?r.girl.inv:r.girl,d;this.arriving?d=c.cheer[s>>4&1]:i.stun>0?d=c.hurt:i.ground?i.cheerT>0?d=c.cheer[i.cheerT>>3&1]:i.landT>0?d=c.land:i.skidT>0&&i.vx!==0?d=c.skid:i.vx!==0?d=c.run[Math.
floor((i.dist||0)/3)%8]:d=i.blinkT<8?c.blink:c.idle[(s>>4)%4]:d=i.vy<-1.6?c.jumpUp:i.vy<.9?c.jumpTop:c.fall[s>>3&1];let p=i.spin>0&&!i.ground&&(i.spin>>2)%2?-i.face:i.face;i.spin>0&&!i.stun&&!i.ground&&
(d=c.jumpTop);let u=d[p>0?0:1];e.drawImage(u,Math.round(i.x+10/2-u.width/2),Math.round(i.y+28-u.height+1))}for(let l of this.parts)if(!(l.t<0)){if(l.type==="spark")e.drawImage(r.spark[Math.min(2,Math.
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(A0(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||k0(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
drawGround(e,t,n,r,s,i){let l=this.p;if(this.drawDirt(e,t,n,s,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],t+
c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);s&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,s,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let d=1;d<24;d+=3)this.px(e,l.dirt[2],t+d,n+24,1,1+d%2)}let c=[[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],
[20,21],[12,22]];for(let[d,p]of c)this.px(e,l.dirt[1],t+d,n+p,2,1),this.px(e,l.dirt[2],t+d,n+p+1,1,1);r&&this.px(e,l.dirt[2],t,n,1,24),s&&this.px(e,l.dirt[2],t+24-1,n,1,24)},drawBrick(e,t,n){let r=this.
p;this.px(e,r.brick[0],t,n,24,24),this.px(e,r.brick[1],t,n+11,24,1),this.px(e,r.brick[1],t,n+23,24,1),this.px(e,r.brick[1],t+11,n,1,11),this.px(e,r.brick[1],t+23,n,1,11),this.px(e,r.brick[1],t+5,n+12,
1,11),this.px(e,r.brick[1],t+17,n+12,1,11),this.px(e,r.brick[2],t,n,11,1),this.px(e,r.brick[2],t+12,n,11,1),this.px(e,r.brick[2],t,n+12,5,1),this.px(e,r.brick[2],t+6,n+12,11,1),this.px(e,r.brick[2],t+
18,n+12,5,1)},drawLedge(e,t,n,r,s){let i=this.p;this.px(e,i.ledge[0],t,n,24,1),this.px(e,i.ledge[1],t,n+1,24,6),this.px(e,i.ledge[2],t,n+7,24,1),this.px(e,i.ledge[0],t,n+2,24,1);for(let l=3;l<24;l+=8)
this.px(e,i.ledge[2],t+l,n+4,2,2),this.px(e,i.ledge[0],t+l,n+4,1,1);r&&(this.px(e,i.ledge[2],t,n,1,8),this.px(e,i.ledge[2],t+3,n+8,3,4),this.px(e,i.ledge[2],t+4,n+12,1,2)),s&&(this.px(e,i.ledge[2],t+24-
1,n,1,8),this.px(e,i.ledge[2],t+24-6,n+8,3,4),this.px(e,i.ledge[2],t+24-5,n+12,1,2))},drawPipe(e,t,n,r=2){let s=this.p,i=48,l=12,c=r*24-l;this.px(e,s.pipe[3],t,n,i,l),this.px(e,s.pipe[0],t+1,n+1,i-2,l-
2),this.px(e,s.pipe[2],t+5,n+1,4,l-2),this.px(e,s.pipe[1],t+i-9,n+1,7,l-2),this.px(e,s.pipe[3],t+3,n+l,i-6,c),this.px(e,s.pipe[0],t+4,n+l,i-8,c),this.px(e,s.pipe[2],t+8,n+l,4,c),this.px(e,s.pipe[1],t+
i-13,n+l,7,c)},drawCannon(e,t,n,r=-1){e.drawImage(this.spr.cannon[r<0?0:1],r<0?t-2:t,n)},drawStone(e,t,n){let r=this.p;this.px(e,r.dirt[2],t,n,24,24),this.px(e,r.ledge[1],t+1,n+1,22,22),this.px(e,r.ledge[0],
t+1,n+1,22,1),this.px(e,r.ledge[0],t+1,n+1,1,22),this.px(e,r.ledge[2],t+2,n+24-2,21,1),this.px(e,r.ledge[2],t+24-2,n+2,1,21),this.px(e,r.ledge[0],t+5,n+5,3,3),this.px(e,r.ledge[2],t+15,n+14,3,3)},drawPole(e,t){
let n=this.p;this.px(e,n.dirt[2],t.x-4,t.y-8,10,8),this.px(e,n.ledge[1],t.x-3,t.y-7,8,6),this.px(e,n.hud[0],t.x,t.y-t.h,2,t.h-8),this.px(e,n.ledge[0],t.x,t.y-t.h,1,t.h-8),this.px(e,n.hud[0],t.x-2,t.y-
t.h-5,6,6),this.px(e,n.block[0],t.x-1,t.y-t.h-4,4,4),this.px(e,n.block[2],t.x-1,t.y-t.h-4,1,1)},drawBush(e,t,n){let r=this.p;["......DDDDD.............","...DDDLLLDDD....DDD.....","..DLLLLDDDDDD..DLLL\
DD...",".DLLLDDDDDDDDDDLLDDDDDD.","DLLDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD"].forEach((i,l)=>{for(let c=0;c<24;c++){let d=i[c];d!=="."&&this.px(e,d==="L"?r.deco[0]:
r.deco[1],t+c,n-7+l,1,1)}})},drawTree(e,t,n){let r=this.p;this.px(e,r.dirt[2],t+6,n-22,4,22);for(let s=-40;s<-16;s++)for(let i=-6;i<22;i++){let l=i-8,c=s+28;l*l/160+c*c/120<=1&&this.px(e,c>4||l>6?r.deco[1]:
r.deco[0],t+i,n+s)}},drawEnemy(e,t){let n=this.spr,r=t.kind||"bug",s=(r==="blob"?t.dir||1:t.vx)>0?0:1,i=Math.round(t.x-1),l=Math.round(t.y+t.h),c;if(r==="bug"?c=t.state==="squish"?n.bugFlat[s]:n.bug[t.
state==="flip"?0:(t.t>>3)%4][s]:r==="spiny"?c=n.spiny[t.state==="flip"?0:t.t>>3&1][s]:c=t.state==="squish"?n.blobFlat[s]:n.blob[t.state==="flip"?0:t.ground?t.landT>0||t.hopT<10?1:0:2][s],t.state==="fl\
ip"){e.save(),e.translate(i,l),e.scale(1,-1),e.drawImage(c,0,0),e.restore();return}e.drawImage(c,i,l-c.height+(t.state==="squish"?0:r==="bug"?1:0))},drawLedgeLive(e,t,n,r){let s=this.p;this.px(e,s.ledge[0],
t,n,r,1),this.px(e,s.ledge[1],t,n+1,r,6),this.px(e,s.ledge[0],t,n+2,r,1),this.px(e,s.ledge[2],t,n+7,r,1),this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(
e,s.ledge[2],t+i,n+4,2,2)}};var Oi=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Zl(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Jy(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Ko(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Nt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Oi.prototype,Xy,Zy,E0);var S0={id:"platformer",css:[Gy],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=zy({host:e,canvasEl:r,
makeWorld:o(i=>new Oi(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var lc=[S0];var K0=`
@container (max-width: 1000px) {
  .cs-empty { grid-template-columns: 1fr; }
  .cs-empty > .cs-art { display: none; }
}
/* Below 560px the player bar's buttons keep only their icons: each has a tooltip and an aria-label. */
@container (max-width: 900px) {
  .cs-top { gap: 16px; }
  .cs-seg button { padding: 7px 11px; }
  .cs-top-end { width: auto; }
  .cs-top-end .cs-lbl { display: none; }
}
@container (max-width: 700px) {
  .cs-rp-bar { flex-wrap: nowrap; gap: 2px; overflow-x: auto; scrollbar-width: none; }
}
@container (max-width: 600px) {
  .cs-brand { display: none; }
  .cs-top { gap: 8px; grid-template-columns: auto minmax(0, 1fr) auto; padding-left: 12px; padding-right: 8px; }
  .cs-seg button { flex: 1 0 auto; gap: 5px; justify-content: center; letter-spacing: .06em; padding: 7px 8px; }
}
@container (max-width: 560px) {
  .cs-rp-bar .cs-lbl { display: none; }
  .cs-rp-focus { padding: 0 6px; }
}
@container (max-width: 760px) {
  .cs-page-head { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .cs-lem .run, .cs-reload .dot { animation: none !important; }
  .cs-cart { transition: none; }
}
`;var N0=`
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
`;var C0=`
.cs-opt-gear { align-items: center; appearance: none; background: transparent; border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-tertiary); cursor: pointer; displ\
ay: inline-flex; font: 700 10.5px/1 ${X}; gap: 8px; height: 28px; letter-spacing: .12em; padding: 0 12px; text-transform: uppercase; }
.cs-opt-gear:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-opt-gear:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-opt-gear[aria-pressed=true] { background: var(--ui-accent); box-shadow: none; color: var(--ui-bg-editor); }
.cs-pad.cs-opt-open > :not(.cs-bg):not(.cs-opt) { visibility: hidden; }
.cs-opt { inset: 0; pointer-events: none; position: absolute; }
.cs-opt-box { -webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--ui-bg-editor) 72%, transparent); box-shadow: inset 0 0 0 \
3px var(--ui-accent), 0 0 0 4px color-mix(in srgb, var(--ui-bg-editor) 70%, transparent); margin: 34px auto 0; max-width: 820px; outline: none; padding: 30px 40px; pointer-events: auto; position: stic\
ky; top: 92px; width: calc(100% - 48px); }
.cs-opt-box h2 { color: var(--ui-text-primary); font: 700 40px/1 ${Qe}; margin: 0 0 6px; text-align: center; text-transform: uppercase; }
.cs-opt-box h2 em { color: var(--ui-text-tertiary); font-style: normal; }
.cs-opt-tabs { display: flex; flex-wrap: wrap; gap: 18px; justify-content: center; margin: 18px 0 24px; }
.cs-opt-tabs button { appearance: none; background: none; border: 0; color: var(--ui-text-tertiary); cursor: pointer; font: 700 15px/1 ${Qe}; padding: 0; text-transform: uppercase; }
.cs-opt-tabs button:hover { color: var(--ui-text-primary); }
.cs-opt-tabs button[aria-selected=true] { color: var(--ui-accent); text-decoration: underline; text-underline-offset: 6px; }
.cs-opt-tabs.at button[aria-selected=true] { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--ui-accent) 14%, transparent); }
.cs-opt-body { display: grid; gap: 28px; grid-template-columns: minmax(0, 1fr); }
.cs-opt-body.aside { grid-template-columns: minmax(0, 1fr) 190px; }
.cs-opt-gap { height: 14px; }
.cs-opt-list { max-height: calc(41px * 12); min-height: 41px; overflow-y: auto; overscroll-behavior: contain; position: relative; scroll-snap-type: y mandatory; }
.cs-opt-list > .cs-opt-row { scroll-snap-align: start; }
.cs-opt-row { --cs-opt-mark: 26px; align-items: center; cursor: pointer; display: grid; font: 700 19px/1 ${Qe}; grid-template-columns: var(--cs-opt-mark) minmax(0, 1fr) minmax(0, max-content); height:\
 41px; padding: 0 6px; text-transform: uppercase; white-space: nowrap; }
.cs-opt-row.pick { grid-template-columns: var(--cs-opt-mark) minmax(50%, 1fr) minmax(0, max-content); }
.cs-opt-row > i { color: transparent; font-style: normal; }
.cs-opt-row > b { color: var(--ui-text-secondary); font-weight: 700; overflow: hidden; text-overflow: ellipsis; }
.cs-opt-row:has(> b > small) { height: auto; min-height: 41px; padding-block: 6px; }
.cs-opt-row > b > small { color: var(--ui-text-tertiary); display: block; font: 700 10.5px/1.3 ${X}; letter-spacing: .12em; margin-top: 4px; white-space: normal; }
.cs-opt-row > span { align-items: center; color: var(--ui-text-primary); display: inline-flex; gap: 14px; padding-left: 14px; }
.cs-opt-row button { appearance: none; background: none; border: 0; color: var(--ui-text-quaternary, var(--ui-text-tertiary)); cursor: pointer; font: inherit; padding: 0; }
.cs-opt-row > span.cs-opt-dim, .cs-opt-row > span.cs-opt-picked { display: block; overflow: hidden; text-overflow: ellipsis; }
.cs-opt-row > span.cs-opt-dim { color: var(--ui-text-tertiary); }
.cs-opt-row > span.cs-opt-picked, .cs-opt-row > span.cs-opt-good { color: var(--ui-green); }
.cs-opt-row > span.cs-opt-warn { color: var(--ui-yellow); }
.cs-opt-row.on { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); }
.cs-opt-row.on > i, .cs-opt-row.on button { color: var(--ui-accent); }
.cs-opt-row.on > b { color: var(--ui-text-primary); }
.cs-opt-row > span.cs-opt-danger, .cs-opt-row > span.cs-opt-danger button, .cs-opt-row:has(> span.cs-opt-danger) > b, .cs-opt-row.on:has(> span.cs-opt-danger) > i { color: var(--ui-red); }
.cs-opt-row.on:has(> span.cs-opt-danger) { background: color-mix(in srgb, var(--ui-red) 14%, transparent); }
.cs-opt-main { display: contents; }
.cs-opt-dlg { align-items: center; background: color-mix(in srgb, var(--ui-bg-editor) 55%, transparent); display: flex; inset: 0; justify-content: center; position: absolute; z-index: 1; }
.cs-opt-dlg-box { background: var(--ui-bg-editor); box-shadow: inset 0 0 0 3px var(--ui-red), 0 0 0 4px color-mix(in srgb, var(--ui-bg-editor) 70%, transparent); display: grid; gap: 22px; padding: 32p\
x 40px; text-align: center; width: min(440px, calc(100% - 32px)); }
.cs-opt-dlg h3 { color: var(--ui-text-primary); font: 700 26px/1 ${Qe}; margin: 0; text-transform: uppercase; }
.cs-opt-dlg p { color: var(--ui-text-secondary); font: 13px/1.5 ${X}; margin: 0; }
.cs-opt-dlg form { display: grid; gap: 14px; }
.cs-opt-dlg input { background: var(--ui-bg-tertiary); border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); font: 700 22px/1 ${Qe}; letter-spacing: .12em; \
outline: none; padding: 12px; text-align: center; text-transform: uppercase; width: 100%; }
.cs-opt-dlg input:focus { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-opt-dlg input[type=password] { font: 15px/1 ${X}; letter-spacing: normal; text-transform: none; }
.cs-opt-dlg-acts { display: flex; gap: 12px; justify-content: center; }
.cs-opt-dlg button { appearance: none; background: none; border: 0; color: var(--ui-text-primary); cursor: pointer; font: 700 19px/1 ${Qe}; padding: 10px 18px; text-transform: uppercase; }
.cs-opt-dlg button:hover, .cs-opt-dlg button:focus-visible { background: color-mix(in srgb, var(--ui-accent) 20%, transparent); outline: none; }
.cs-opt-dlg button.danger { color: var(--ui-red); }
.cs-opt-dlg button:disabled { cursor: default; opacity: .45; }
.cs-opt-foot { color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 700 10.5px/1 ${X}; gap: 20px; justify-content: center; letter-spacing: .12em; margin-top: 24px; text-transform: upp\
ercase; }
.cs-opt-foot kbd { background: var(--ui-bg-tertiary); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); font: inherit; margin-right: 6px; padding: 3px 6px; }
.cs-opt-aside { align-items: center; display: flex; justify-content: center; }
.cs-opt-device { aspect-ratio: 850 / 1440; filter: drop-shadow(0 6px 0 color-mix(in srgb, black 35%, transparent)); overflow: hidden; position: relative; width: 176px; }
.cs-opt-shell { left: -44.7059%; max-width: none; position: absolute; top: -5.20833%; width: 188.235%; }
.cs-opt-screen { aspect-ratio: 10 / 9; image-rendering: pixelated; left: 18.3529%; object-fit: contain; position: absolute; top: 11.5278%; width: 62.1177%; }
.cs-opt-device[data-skin^=transparent-] .cs-opt-screen { top: 10.75%; }
.cs-opt-device[data-skin=supply-co] .cs-opt-shell { height: 135.02%; left: -66.3%; top: -16.37%; width: 230.55%; }
.cs-opt-preview { aspect-ratio: 1230 / 776; box-shadow: 0 0 0 3px var(--ui-accent); justify-self: center; overflow: hidden; width: min(444px, 100%); }
.cs-opt-preview.blank { background: var(--ui-bg-editor); }
.cs-bg-frame { height: 100%; overflow: hidden; width: 100%; }
.cs-bg-preview { height: 776px; isolation: isolate; overflow: hidden; position: relative; transform-origin: 0 0; width: 1230px; }
@media (max-height: 820px) { .cs-opt-list { max-height: calc(41px * 8); } }
@media (max-height: 640px) { .cs-opt-list { max-height: calc(41px * 6); } }
@container (max-width: 600px) {
  .cs-opt-gear { padding: 0 7px; }
  .cs-opt-gear-label { display: none; }
  .cs-opt-box { padding: 24px 16px; width: calc(100% - 24px); }
  .cs-opt-box h2 { font-size: 30px; }
  .cs-opt-body.aside { grid-template-columns: minmax(0, 1fr); }
  .cs-opt-row { --cs-opt-mark: 20px; font-size: 15px; }
  .cs-opt-row > span { gap: 8px; }
}
`;var B0=`
@media (prefers-reduced-motion:no-preference) {
  .cs-page[data-first-run-handoff] .cs-b-new { animation:cs-first-game-enter .65s ease-out both }
  @keyframes cs-first-game-enter { from {opacity:0} to {opacity:1} }
}

.cs-refresh { border:0; background:transparent; color:var(--ui-text-secondary); cursor:pointer; padding:4px; }
.cs-top { align-items: center; background: var(--ui-bg-editor); border-bottom: 1px solid var(--ui-stroke-tertiary); display: grid; gap: 24px; grid-template-columns: minmax(max-content, 1fr) auto minma\
x(max-content, 1fr); padding: 14px clamp(16px, 3.5cqi, 64px); position: sticky; top: 0; z-index: 10; }
.cs-brand { all: unset; color: var(--ui-text-primary); cursor: pointer; font: 700 18px/.9 ${Qe}; letter-spacing: .04em; text-transform: uppercase; white-space: nowrap; }
.cs-brand span { color: var(--ui-accent); }
.cs-brand:hover span { text-decoration: underline; text-underline-offset: 4px; }
.cs-brand:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 4px; }
.cs-seg { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: inline-flex; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.cs-seg button { align-items: center; appearance: none; background: transparent; border: 0; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; font: 700 10.5px/1 ${X}; gap: 7px; le\
tter-spacing: .12em; padding: 7px 16px; text-transform: uppercase; white-space: nowrap; }
.cs-seg button + button { box-shadow: inset 1px 0 0 var(--ui-stroke-secondary); }
.cs-seg button:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-seg button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: -2px; }
.cs-seg button[aria-current] { background: var(--ui-accent); box-shadow: none; color: var(--ui-bg-editor); }
.cs-seg button[aria-current]:focus-visible { outline-color: var(--ui-bg-editor); }
.cs-seg .live { background: var(--ui-green); border-radius: 50%; box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 25%, transparent); height: 6px; width: 6px; }
.cs-seg button[aria-current] .live { background: var(--ui-bg-editor); box-shadow: none; }
.cs-top-start { align-items: center; display: flex; min-width: 0; }
.cs-top-end { align-items: center; display: flex; gap: 8px; justify-content: flex-end; justify-self: end; margin-right: var(--window-controls-right, 0px); }
.cs-pad { display: flex; flex: 1; flex-direction: column; gap: 28px; isolation: isolate; padding: 26px clamp(16px, 3.5cqi, 64px) 36px; position: relative; }
.cs-bg { inset: 0; overflow: hidden; pointer-events: none; position: absolute; z-index: -1; }
.cs-bg[hidden] { display: none !important; }
.cs-pad.flush { gap: 0; padding: 0; }
.cs-chip { align-items: center; background: var(--ui-bg-quaternary); color: var(--ui-text-secondary); display: inline-flex; font: 400 11px/1 ${X}; gap: 6px; padding: 5px 8px; white-space: nowrap; }
.cs-chip > i { background: var(--ui-text-quaternary); display: block; flex: none; height: 6px; width: 6px; }
.cs-chip.good > i { background: var(--ui-green); }
.cs-chip.warn > i { background: var(--ui-yellow); }
.cs-chip.bad > i { background: var(--ui-red); }
.cs-chip.accent > i { background: var(--ui-accent); }
.cs-tag { font: 700 9.5px/1 ${X}; letter-spacing: .1em; padding: 4px 6px; text-transform: uppercase; white-space: nowrap; }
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
.cs-tabs { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 4px; margin-top: -10px; }
.cs-tabs button { appearance: none; background: none; border: 0; border-bottom: 2px solid transparent; color: var(--ui-text-tertiary); cursor: pointer; font: 700 10.5px/1 ${X}; letter-spacing: .12em; \
padding: 8px 12px; text-transform: uppercase; }
.cs-tabs button:hover { color: var(--ui-text-primary); }
.cs-tabs button.on { border-bottom-color: var(--ui-accent); color: var(--ui-text-primary); }
.cs-tabs button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-tab-body { display: contents; }
`;var R0=`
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
.cs-upd-ver { align-items: center; color: var(--ui-text-secondary); display: flex; font: 700 11px ${X}; gap: 8px; letter-spacing: .1em; }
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
.cs-upd-relh b { color: var(--ui-text-primary); font: 700 12px ${X}; letter-spacing: .08em; }
.cs-upd-relh span { color: var(--ui-text-tertiary); font: 11px ${X}; }
.cs-upd-grp { display: flex; flex-direction: column; gap: 6px; }
.cs-upd-tag { align-self: flex-start; border-radius: 3px; font: 700 9.5px ${X}; letter-spacing: .14em; padding: 2px 6px; text-transform: uppercase; }
.cs-upd-tag[data-kind=new] { background: color-mix(in srgb, var(--ui-accent) 16%, transparent); color: var(--ui-accent); }
.cs-upd-tag[data-kind=fixed] { background: color-mix(in srgb, var(--ui-green) 14%, transparent); color: var(--ui-green); }
.cs-upd-grp ul { display: flex; flex-direction: column; gap: 5px; margin: 0; padding-left: 18px; }
.cs-upd-grp li { color: var(--ui-text-secondary); font-size: 13.5px; line-height: 1.45; }
.cs-upd-link { align-self: flex-start; margin: 0 24px 12px; }
.cs-upd-foot { align-items: center; border-top: 1px solid var(--ui-stroke-secondary); display: flex; flex-wrap: wrap; gap: 10px; padding: 14px 24px; }
.cs-upd-card .cs-upd-foot { padding: 12px 18px; }
.cs-upd-fill { flex: 1; }
.cs-upd-note { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-upd-ok { align-items: center; color: var(--ui-green); display: flex; font: 700 11px ${X}; gap: 8px; letter-spacing: .12em; text-transform: uppercase; }
.cs-upd-bar { background: var(--ui-bg-quaternary); height: 3px; overflow: hidden; }
.cs-upd-bar i { background: var(--ui-accent); display: block; height: 100%; transition: width .3s; }
.cs-upd-wait { align-items: flex-start; background: color-mix(in srgb, var(--ui-yellow) 10%, transparent); border-radius: 6px; color: var(--ui-text-primary); display: flex; font-size: 13px; gap: 8px; \
line-height: 1.45; margin: 0 24px 14px; padding: 9px 11px; }
.cs-upd-card .cs-upd-wait { margin: 0 18px 12px; }
.cs-upd-wait > :first-child { color: var(--ui-yellow); flex: none; margin-top: 2px; }
.cs-upd-steps { border-top: 1px solid var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 8px; list-style: none; margin: 0; padding: 16px 24px 18px; }
.cs-upd-steps li { align-items: center; color: var(--ui-text-tertiary); display: flex; font-size: 13.5px; gap: 10px; }
.cs-upd-steps li > :first-child { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: block; height: 13px; width: 13px; }
.cs-upd-steps li[data-state=done] { color: var(--ui-text-secondary); }
.cs-upd-steps li[data-state=done] > :first-child { color: var(--ui-green); }
.cs-upd-steps li[data-state=now] { color: var(--ui-text-primary); font-weight: 600; }
.cs-upd-pre { background: var(--ui-bg-quaternary); font: 11.5px/1.5 ${X}; margin: 0; max-height: 160px; overflow: auto; padding: 8px 10px; white-space: pre-wrap; }
`;var M0="";function oK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Yl,B0,R0,C0,N0,...lc.flatMap(n=>n.css??[]),...e.flatMap(t),K0].join("")}o(oK,"composeStyles");
function T0(e){M0=oK(e)}o(T0,"installPageStyles");function cc(){return a("style",{children:M0})}o(cc,"PageStyle");var P0=fe(!0),ur=fe(0),Gi=fe({}),dc=fe({}),Ms=new Map,ou=new Set,su=o(e=>`side:${e}`,"sideSurface"),_0=o(e=>`${U}.emulator.${e}`,"sideKey");var pc=o((e,t)=>dc.set({...dc.get(),[e]:t}),"wait");function uc(e,t){if(!t||typeof I.openWorkspace!="function")return!1;let n=_0(t.id),r=su(t.id),s=document.documentElement.dataset.shell==="portal";s?
pc(t.id,!0):Yt(r);try{let i=I.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(j,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(iK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Ms.delete(t.id),pc(t.id,!1),En(r)},"onClose")});return Ms.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return pc(t.id,!1),En(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(uc,"openSideEmulator");function sK(e){let[t,n]=R(typeof ResizeObserver!=
"function");return D(()=>{if(typeof ResizeObserver!="function")return;let r=new ResizeObserver(([s])=>n(s.contentRect.width>0));return r.observe(e.current),()=>r.disconnect()},[]),t}o(sK,"useOnScreen");
function iK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===vt,i=su(r),l=Z(Ft),c=Z(ur),[d]=R(()=>typeof I.paneVisibility=="function"?I.paneVisibility(n):P0),p=G(null),u=sK(p),h=Z(d)!==!1&&u,m=!!Z(dc)[r],
g=l===i,b=g&&h&&!s;D(()=>{h&&(m||l===null)&&(pc(r,!1),Yt(i))},[l,h,m]),D(()=>()=>En(i),[]);let y=be({queryKey:[U,"gameBuildStatus","side",r],queryFn:o(()=>Vl(at,r),"queryFn"),enabled:b,refetchInterval:b?
5e3:!1,staleTime:2e3,retry:!1}),x=G({checking:b,tick:c}),A=y.data?.code==="NO_GAME";D(()=>jo("games.removed",J=>J?.id===r&&void y.refetch?.()),[r]),D(()=>{A&&!y.isError&&!y.isFetching&&Ms.get(r)?.()},
[A,y.isError,y.isFetching]),D(()=>{let J=x.current;x.current={checking:b,tick:c},b&&(!J.checking||c!==J.tick)&&y.refetch?.({cancelRefetch:J.checking})},[b,c]);let w=s?na:y.data?.game??(y.data?.code===
"NO_GAME"?{id:r,title:t.title}:t),[v,S]=R(0),[K,N]=R(null),[C,P]=R(!1),k=Z(Gi)[r]??null,E=G(k?.seq??0),[T,M]=R(null);D(()=>{let J=k?.seq??0;J!==E.current&&(E.current=J,N(null),S(oe=>oe+1))},[k?.seq]);
let B=k?.note&&T!==k.seq?k.note:null,{player:_,opened:F}=ls({scope:"side",id:r,reload:v,game:y.data?.game,queryFn:o(async()=>(await It(qn,{id:r},3e4)).data,"queryFn"),enabled:g}),O=G(null),q=G(null),z=y.
isError?null:ss(y.data?.game,_.data),H=!!(g&&z&&K!==z),$=g&&_.data?.url?`${F}:${_.data.url}`:null,le=wr({ctx:e,frameKey:$,frameRef:O,onAnnotate:o(J=>pl(e,w,J),"onAnnotate"),scopeRef:p,visible:g&&h}),V=!!y.
data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulator",ref:p,children:[a(cc,{},"style"),...g?[a(Jl,{capturesOpen:C,ctx:e,focused:le.focused,game:w,hardwareOn:V,
onAsk:o(()=>ul(e,w,le.snap),"onAsk"),onFull:o(()=>{q.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onToggleCaptures:o(()=>P(J=>!J),"onToggleCaptures"),player:_},"bar"),B?f("div",{className:"\
cs-side-note",role:"note",children:[a(j,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:B}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>M(
k.seq),"onClick"),title:"Dismiss",type:"button",children:a(j,{name:"close",size:12})})]},"note"):null,a(Ir,{game:w,onRefresh:o(()=>S(J=>J+1),"onRefresh"),player:_,refreshing:_.isFetching},"notice"),a(
Dr,{ctx:e,frameKey:$,frameRef:O,game:w,player:_,ready:le.frame.ready,stageRef:q,visible:!0,over:a(Xl,{game:w,onLater:o(()=>N(z),"onLater"),onReload:o(()=>S(J=>J+1),"onReload"),rebuilt:H},"over")},"pla\
yer")]:[a(is,{onBring:o(()=>Yt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(iK,"SideEmulator");function I0({ctx:e,game:t,canMovePlayer:n}){let r=typeof I.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(L,{onClick:o(()=>{n()&&uc(e,t)&&document.documentElement.dataset.shell==="portal"&&wa("page",()=>I.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(I0,"SideEmulatorRow");function aK(e){let t=e?.name==="tool_call"?Vt(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Qs||e.error)return null;let n=dn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(aK,"presentedGame");function D0(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
ou.has(p))return!1;ou.add(p);let u=Gi.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let m={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Gi.set(
{...u,[t]:m}),Yn("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),ur.set(ur.get()+1),i||yd()===t?!1:uc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(D0,"presentGame");
function O0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;if(!t)return;let n=performance.now(),r=null,s=null;t("tool.complete",i=>{let l=i?.payload;if(!l||
i.replayed)return;let d=(l.name==="tool_call"?Vt(l.tool_id??null,"tool_call",l.args)[0]:null)?.name??l.name;if(mf.has(d))ur.set(ur.get()+1);else if(d===Qs){let p=aK(l);p&&D0(e,p,{fromBuild:p.buildConversation===
!0||Zs(i.session_id),sessionId:i.session_id})}}),t("message.complete",i=>{if(i?.replayed)return;s?.();let l=o(async()=>{ur.set(ur.get()+1);let d,p=r;try{d=(await It(ia,{since:p??0})).data}catch{return}
if(!d?.ok)return;Number.isFinite(d.now)&&(r=Math.max(r??0,d.now-1));let u=p??(Number.isFinite(d.now)?d.now-(performance.now()-n)/1e3-5:0),h=Array.isArray(d.presentations)?d.presentations:[],m=new Map;
for(let g of h)g&&typeof g.gameId=="string"&&g.thisProfile!==!1&&g.t>u&&m.set(g.gameId,g);for(let g of m.values()){let b=g.buildConversation===!0||Zs(g.sessionId)||Zs(g.conversationId);D0(e,{gameId:g.
gameId,title:g.title,note:g.note,presentedAt:g.t},{fromBuild:b,fromHistory:!0,sessionId:g.sessionId,conversationId:g.conversationId})}},"run"),c=e.setTimeout?.(()=>{l()},600);s=typeof c=="function"?c:
null}),e.onDispose?.(()=>{for(let i of[...Ms.values()])try{i()}catch{}})}o(O0,"watchBuilds");function G0({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=ze(as);return[a(Jl,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Ir,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(G0,"Emulator");function F0({shell:e}){let{player:t}=e;return a(Xl,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(F0,"EmulatorOverPlayer");var L0=`
.cs-rp-over { bottom: 0; display: flex; flex-direction: column; left: 0; position: absolute; right: 0; z-index: 2; }
.cs-reload { align-items: center; animation: cs-watch-in .2s ease-out; background: var(--ui-bg-secondary); box-shadow: 0 -1px 0 var(--ui-stroke-tertiary); color: var(--ui-text-primary); display: flex;\
 flex-wrap: wrap; gap: 12px; padding: 10px clamp(12px, 2cqi, 32px); }
.cs-reload .dot { animation: cs-pulse 1.2s ease-in-out infinite; background: var(--ui-accent); flex: none; height: 8px; width: 8px; }
@keyframes cs-pulse { 50% { opacity: .3; } }
.cs-rp-bar { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; gap: 6px; padding: 8px clamp(12px, 2cqi, 32px); }
.cs-rp-focus { align-items: center; color: var(--ui-text-quaternary); display: inline-flex; font: 700 9.5px ${X}; gap: 6px; letter-spacing: .1em; padding: 0 8px; text-transform: uppercase; }
.cs-rp-focus i { background: var(--ui-text-quaternary); border-radius: 50%; height: 7px; width: 7px; }
.cs-rp-focus.on { color: var(--ui-green); }
.cs-rp-focus.on i { background: var(--ui-green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 25%, transparent); }
.cs-rp-caps { animation: cs-watch-in .2s ease-out; background: var(--ui-bg-quaternary); border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 12px; overflow-x: auto; padding: 12px cl\
amp(12px, 2cqi, 32px); }
.cs-rp-caps figure { display: flex; flex: none; flex-direction: column; gap: 4px; margin: 0; }
.cs-rp-caps img, .cs-rp-caps video { aspect-ratio: auto 10 / 9; background: var(--ui-bg-tertiary); height: 120px; image-rendering: pixelated; }
.cs-rp-caps figcaption { color: var(--ui-text-tertiary); font: 10px ${X}; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-rp-stage { height: max(560px, calc(100svh - 150px)); position: relative; }
.cs-rp-stage.off { height: 600px; left: -99999px; pointer-events: none; position: absolute; top: 0; visibility: hidden; width: 900px; }
.cs-rp-stage > iframe { border: 0; display: block; height: 100%; opacity: 0; position: relative; width: 100%; }
.cs-rp-stage[data-shown] > iframe { opacity: 1; transition: opacity .15s ease-out; }
.cs-rp-starting { inset: 0; position: absolute; }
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
.cs-side-note > .codicon { color: var(--ui-accent); flex: none; }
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
`;function lK({shell:e,canMovePlayer:t}){return a(I0,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(lK,"BelowPlayer");function cK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(cK,"EmulatorBadge");var j0={id:"emulator",label:"Emulator",Page:G0,Badge:cK,pad:"flush",BelowPlayer:lK,OverPlayer:F0,css:[L0],register:O0,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Li={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Yr=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Co(e){if(!Yr(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Co,"d\
uration");var ji=o(e=>Yr(e)?`$${e.toFixed(2)}`:"—","usd"),ht=o(e=>Yr(e)?e.toLocaleString("en-US"):"—","count");function mc(e){return Yr(e)?e<1e4?ht(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(mc,"compact");function Ct(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Ct,"batchTitle");var au={gbdk:"GBDK",gbstudio:"GB Studio"},Fn=o(e=>Yr(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Dt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Co},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:ji},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:ht},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:ht},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:ht}],Fi=o((e,t)=>Yr(e.of(t))?e.of(t):null,"reported"),iu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),fc=o(e=>iu(e)===0,"isRanked");
function lu(e,t){let n=t.filter(r=>fc(r)&&Fi(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(lu,"best");function z0(e,t,n){let r=Math.max(0,...n.map(i=>Fi(e,i)??0)),s=Fi(e,t);
return s===null||r===0?0:s/r}o(z0,"share");function U0(e,t,n){let r=o(s=>Fi(t,s),"value");return[...e].sort((s,i)=>iu(s)-iu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(U0,"boardOrder");
var $0=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Yr(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function W0(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>Fi(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Dt[0]),usd:n(Dt[1])}}o(W0,"totals");var dK=[{label:"\
Fastest",metric:Dt[0]},{label:"Cheapest to finish",metric:Dt[1]},{label:"Fewest mistakes",metric:Dt[3]}],q0=o(e=>dK.map(({label:t,metric:n})=>({label:t,run:lu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function H0(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Yr(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(H0,"toolRows");function cu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Li.stopped:
`${t} of ${e.runs.length} finished`}}o(cu,"batchState");function hc({batch:e}){let{state:t,told:n}=cu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(hc,"BatchState");function du({target:e,store:t,batch:n,folder:r,enabled:s}){let i=be({enabled:s,queryKey:[U,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(nm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(du,"useCover");function gc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>Xe(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(gc,"run\
Labels");function Ts({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=du({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(On,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?Li[r.state]:"No game"})}o(Ts,"RunCart");function Ps({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(jt,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Ps,"RunName");var bc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Li[e.state]??e.state}),"RunState");function xc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=du({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=Xe(r.model);return a(
On,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(xc,"StripCart");function Y0({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=ms(),d=Ct(n),p=Fn(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(xc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(hc,{batch:n})]})}o(Y0,"BatchRow");function Ot({call:e,store:t,reread:n}){let[r,s]=R(!1),[i,l]=R(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Ot,"useStoreChange");function yc({target:e,store:t,reread:n,onDeleted:r}){let s=Ot({call:e.call,store:t,reread:n}),[i,l]=R(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(em,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(Tt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(Pt,{children:[a(bt,{children:a(xt,{children:`Delete ${i.title}?`})}),a(_t,{children:[a(L,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(L,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(yc,"useDeleteBatches");var pK=8;function Q0({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=R(null),u=(d??[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),h=o(y=>p(u.includes(
y)?u.filter(x=>x!==y):[...u,y]),"tick"),m=yc({target:e,store:t,reread:n,onDeleted:o(y=>{p(x=>x?.filter(A=>!y.includes(A))??null),c(y)},"onDeleted")}),g=o(()=>{let y=u.length===1?r.find(x=>x.id===u[0]):
null;m.ask(u,y?Ct(y):`${u.length} batches`)},"askDelete"),b=d?[a(L,{disabled:m.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(L,{disabled:u.
length<2||u.length>pK,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(L,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(L,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(L,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(Y0,{batch:y,onOpen:o(()=>i(y.id),"onOpen"),onTick:d?()=>h(y.id):null,store:t,target:e,ticked:u.includes(y.id)},y.id))}),m.dialog]})}o(
Q0,"AllBatches");var uK=5,V0=212,mK=40,fK=6,hK=o(e=>Math.max(0,Math.min(fK,Math.floor((e+mK)/V0)-1)),"stacksThatFit");function gK({target:e,store:t,batch:n,onOpen:r}){let[s,i]=ms(),l=Ct(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,uK).map(c=>a(xc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${Fn(n)}, ${cu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(hc,{batch:n})]})]})}o(gK,"BatchStack");function J0({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=G(null),[l,c]=R(5*V0);return D(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure"),u=new ResizeObserver(
p);return u.observe(d),p(),()=>u.disconnect()},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,hK(l)).map(d=>a(gK,{batch:d,onOpen:o(()=>r(d.id),
"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-til\
e",children:n.length}),a("b",{children:"All batches"})]},"all")]})}o(J0,"BatchShelf");var pu="benchmark",bK=2e4,xK=3e3,X0=o(()=>Yt(pu),"takePlayer"),zi=o(({onClick:e})=>f(L,{onClick:e,size:"sm",variant:"default",children:[a(j,{name:"play",size:14}),"Play"]}),"PlayButton");function Z0({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=Z(Ft)===pu,[d,p]=R(0),[u,h]=R(null),m=G(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};D(()=>()=>En(pu),[]);
let b=G(c);D(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=R({attempt:-1}),A=y.attempt===d?y:{isFetching:!0};D(()=>{let P=c;return P&&t.call(am,{store:n,batch:r.id,run:s.folder}).then(k=>({data:k?.
ok?k:{error:k?.error||"This game could not be played."}}),k=>({isError:!0,error:k})).then(k=>P&&x({attempt:d,...k})),()=>{P=!1}},[d,c]);let w=c&&A.data?.url?`${d}:${A.data.url}`:null,S=wr({ctx:e,frameKey:w,
frameRef:m,visible:c}).frame.ready,K=o(()=>p(P=>P+1),"again"),N=G({heard:!1,wait:null});D(()=>{let P=N.current={heard:!1,wait:null},k=o(E=>{m.current&&E.source===m.current.contentWindow&&E.data?.cs===
Qt.LISTENING&&(P.heard=!0)},"listen");return window.addEventListener("message",k),()=>{window.removeEventListener("message",k),clearTimeout(P.wait)}},[w]);let C=o(()=>{let P=N.current,k=o(()=>{P.heard||
h(w),P.heard=!1},"judge");clearTimeout(P.wait),P.heard?k():P.wait=setTimeout(k,xK)},"onLoad");return D(()=>{if(!w||S)return;let P=setTimeout(()=>h(w),bK);return()=>clearTimeout(P)},[w,S]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(L,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Ir,{game:g,onRefresh:K,
player:A,refreshing:A.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(zi,{onClick:K})]})}):a(Dr,{ctx:e,frameKey:w,frameRef:m,game:g,onLoad:C,player:A,ready:S,visible:!0})]})}o(Z0,"PlayView");var yK=[1,2,3,4,5];function wc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Ot({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(dm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:yK.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(wc,"Stars");var ew=o(e=>e.stopPropagation(),"keep"),wK={key:"time",down:!1};function vK({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(z0(e,t,n)*100)}%`}})})]})}o(vK,"Measure");function AK({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Dt.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(j,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(AK,"Head");function kK({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:ew,role:"cell",children:!i&&r.result?a(wc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:ew,role:"cell",children:r.game?.playable?a(zi,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(kK,"After");function tw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=wK,onSort:p,onRun:u,onPlay:h,refresh:m,reread:g}){let b=Dt.
find(w=>w.key===d.key),y=c?r:U0(r,b,d.down),x=new Map(Dt.map(w=>[w.key,c?null:lu(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(AK,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,v)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&fc(w)?v+1:""}),a("span",{role:"cell",children:a(Ts,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Ps,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(bc,{run:w})]}),...Dt.map(S=>a(vK,{metric:S,off:!c&&!fc(w),run:w,runs:r,top:x.get(S.key)===w},S.key)),a(kK,{batch:n,label:s.get(w.folder),onPlay:h,refresh:m,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(tw,"Board");var nw="Other",rw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],EK=o(e=>rw.find(([,t])=>t.test(e))?.[0]??nw,"kindOf"),SK=o(e=>e.reduce((t,n)=>t+n,0),"total");function ow(e){let t=H0(e);return[...rw.map(([n])=>n),nw].map(n=>({name:n,tools:t.
filter(r=>EK(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>SK(n.tools.map(i=>i.counts[s])))}))}o(ow,"toolKinds");var KK=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function NK({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(j,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:KK(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(NK,"kindRows");function sw({runs:e,labels:t,open:n=[],onOpen:r}){let s=ow(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>NK({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(sw,"ToolTable");function CK({target:e,store:t,batch:n,labels:r,onRun:s}){let i=q0(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(Ts,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(CK,"Verdicts");
function BK({batch:e,runs:t}){let n=W0(t),r=e.effort?Bn.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Co(n.seconds)],["Cost",
ji(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(BK,"Asked");function iw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:m,onRun:g,refresh:b,reread:y,again:x}){let A=Ot(
{call:t.call,store:n,reread:y}),w=yc({target:t,store:n,reread:y,onDeleted:h}),v=A.busy||w.busy,S=A.problem||w.problem,K=r.state==="running",N=en(K),{runs:C}=r,P=C.filter(B=>!["waiting","running"].includes(
B.state)).length,k=K?C.map(B=>$0(B,N)):C,E=o(async()=>{await A.ask(um,{batch:r.id}),b()},"stop"),T=o(async()=>{let B=await A.ask(rm,{batch:r.id});B&&await Pn(e,B.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),M=o(async()=>{let B=await A.ask(sa,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:C.
map(({provider:_,model:F})=>({provider:_,model:F})),effort:r.effort,turns:r.turns});B?x.started(B.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(L,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Ct(
r)}),a("span",{className:"cs-bm-note",children:Fn(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:K?`Running · ${Math.min(P+1,C.length)}\
 of ${C.length}`:r.state}),K?a(L,{disabled:v,onClick:E,size:"sm",variant:"outline",children:"Stop"}):null,K?null:a(L,{disabled:v,onClick:T,size:"sm",variant:"outline",children:"Export"}),K?null:a(L,{disabled:v,
onClick:o(()=>w.ask([r.id],Ct(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),K?null:a(L,{disabled:v||x.off,onClick:M,size:"sm",variant:"default",children:"Run again"})]})]}),a(BK,{batch:r,
runs:k})]}),S?a("p",{className:"cs-bm-note",role:"alert",children:S}):null,K?null:a(CK,{batch:r,labels:s,onRun:g,store:n,target:t}),a(tw,{batch:r,catalog:i,labels:s,marks:l,onPlay:m,onRun:g,onSort:o(B=>p(
{sort:B}),"onSort"),refresh:b,reread:y,running:K,runs:k,sort:c.sort,store:n,target:t}),K?null:a(sw,{labels:s,onOpen:o(B=>p({open:B}),"onOpen"),open:c.open,runs:C}),w.dialog]})}o(iw,"BatchView");var RK="custom";function vc(e){let t=be({...li(_e(),[U,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ce(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==RK&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(vc,"useCatalog");var lw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),cw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function MK(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Dt.map(c=>[c.key,
lw(l.map(c.of).filter(cw))])),rating:lw(i.map(c=>c.rating).filter(cw))}})}o(MK,"modelRows");var TK=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function dw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=be({queryKey:[U,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(tm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ce(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=ce(()=>MK(c??[]),[c]),p=ce(()=>gc([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(L,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:Ct(m)}),a("span",{className:"cs-bm-note",children:Fn(m)}),a("span",{className:"cs-bm-note",children:au[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Dt.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Ps,{catalog:r,label:p.get(m.run.folder),marks:s,run:m.run},"name"),a("span",{className:"cs-bm-note",children:au[m.kind]},"kind")]})}),a("td",{children:`${ht(m.finished)} of ${ht(
m.runs)}`}),...Dt.map(g=>a("td",{className:TK(d.filter(b=>b.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Le,{quiet:!0,children:"Reading the batches…"},"wait")]}o(dw,"CompareVie\
w");var PK=[],pw=o((e,t)=>e.map((n,r)=>a(Zt,{featuredPaths:PK,item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function uw({items:e,running:t}){let n=nr(e);return n.flatMap((r,s)=>{let i=po(r,null),
l=t&&s===n.length-1;return[...pw(i.intro,`i${r.key}`),i.entries.length||l?a(vi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.
end?.status??null},`w${r.key}`):null,...pw(i.outro,`o${r.key}`)]})}o(uw,"SimpleChat");var _K=6,IK=600,DK=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,uu=o(e=>e<10?`${e.toFixed(1)} s`:Co(e),"stepSeconds");function OK(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(OK,"sentCode");function GK(e){let t=dn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(GK,"returnedCode");function FK(e){let t=e.split(DK);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(FK,"colored");function mw({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=R(!1),c=e.split(`
`,_K).join(`
`).slice(0,IK),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?FK(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(mw,"Clamped");var fw=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),hw=xr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=R(null),h=p??{args:t,returned:n},m=OK(e,h.args),g=ce(()=>typeof h.returned=="string"&&h.returned?GK(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let y=await s();return u(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(hs,{since:c})]}):typeof d=="number"?a("span",{children:`took ${uu(d)}`}):null,g?a("span",{children:`returned ${mc(r??n.length)} characters`}):null]}),a(fw,
{label:"Sent",children:m?a(mw,{code:m,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(fw,{label:"Returned",children:a(mw,{bad:l==="failed",code:g,more:b})}):null]})});var LK=[];function jK(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(go,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(uo,{assets:LK,named:!0,tool:e}),a(hw,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(jK,"stepView");function zK(e){return a(go,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${uu(e.took)}`}):null]})},`call${e.number}`)}o(zK,"callView");function UK(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>jK(s,n,r)):e.kind==="call"?zK(e):e.kind==="thought"||e.
kind==="assistant"?a(go,{at:e.at,since:n,children:a(kl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(UK,"itemView");function gw({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>UK(s,i,n,r))})})}o(gw,"TechnicalChat");var $K=2e3,WK=200,qK=32e3,HK=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function YK(e){let{message:t,notLoaded:n}=de(e);return n||e?.code===4007||HK.test(t.trim())}o(YK,"ref\
used");function QK(e,t,n){let[r,s]=R([]),[i,l]=R(!1),c=G(e.call),d=G({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,D(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,m=0,g=o(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:WK,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=y?.rows??[];p.rows=y?.reset?[...x]:[...p.rows,...x],p.cursor=y?.next_cursor??p.cursor,s(p.rows),m=0,b=!x.length||!y?.next_cursor}}catch(y){
if(u)return;if(YK(y)){l(!0);return}m+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min($K*2**m,qK)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(QK,"useChatRows");var bw=[["s\
imple","Simple"],["technical","Technical"]],VK=bw.map(([e])=>e);function xw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=QK(e,t,n),d=ce(()=>Xn(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=R("simple"),m=G(null),g=G(!0);return he(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:bw.map(([b,y],x)=>a("button",{...mi(VK,u,x,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(uw,{items:d,running:n}):a(gw,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(xw,"LiveChat");async function JK(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Yc,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(JK,"readStored");function yw({target:e,store:t,batch:n,run:r}){
let s=G(e.call);s.current=e.call;let i=ce(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=be({enabled:!!(r.result&&r.watch),queryKey:[U,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>JK(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ce(()=>c?Xn(c.messages,!1,null,!0,!0):null,[c]),p=ge(async u=>{let h=await s.current(Yc,{...i,call:u.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:Vt(u.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:m.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(yw,"useStoredChat");function XK(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(XK,"clockAt");var ZK=o(e=>st({name:e})[1],"words");function ww({target:e,store:t,batch:n,run:r}){let s=be({enabled:!!r.result,queryKey:[U,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(hm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(ww,"useTimeline");function vw({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:XK(t.at)}),a("span",{children:ZK(t.tool)}),t.calls>1?a("small",{children:`×${ht(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${ht(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${ht(e.more)} more`}):null]}):null}o(vw,"Timeline");var eN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Aw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),ht(n)]),"byUse"),Bo=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function mu({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(mu,"List");function tN({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(Bo,{label:"Time",value:Co(t)}),a(Bo,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:ji(e.cost?.usd)}),a(Bo,{label:"Model calls",value:ht(e.calls)}),a(Bo,{label:"Tool calls",value:ht(e.tool_calls)}),a(Bo,{bad:e.tool_errors>0,label:"Mistakes",value:ht(e.tool_errors)}),a(Bo,
{label:"Builds",value:ht(e.builds)}),e.kind?a(Bo,{label:"Made with",value:Cl[e.kind]}):null]})}o(tN,"Facts");function kw({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=_e(),m=Ot({call:e.call,store:t,reread:u}),g=ww({target:e,store:t,batch:n.id,run:r}),b=yw({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",A=y??r.live,w=en(x),v=o(
async()=>{await m.ask(om,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[U,"games"]}),p())},"keep"),S=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,K=Aw(A?.tools),
N=Aw(g?.errors),C=a(vw,{data:g}),P=[r.game?.playable?a(zi,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(L,{disabled:m.busy||r.kept,onClick:v,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(L,{onClick:o(()=>Kn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(L,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Ct(n)} · ${Fn(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(Ts,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Ps,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
bc,{run:r}),y?a(wc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),P.length?a("div",{className:"cs-bm-bar",children:P}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),A?a(tN,{numbers:A,seconds:S}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(xw,{
fallback:C,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):C,f("aside",{className:"cs-bm-side",children:[A?a(mu,{label:"Tokens",rows:eN.map(([k,E])=>[k,mc(A.tokens?.[E])])}):
null,K.length?a(mu,{label:"Tools",rows:K}):null,N.length?a(mu,{label:"Mistakes",rows:N}):null]})]})]})}o(kw,"RunView");var nN=600,rN=new Set(["STORE_CHANGED","FLAG_OFF"]),Ui={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Ew=o(e=>Object.keys(Ui).find(t=>Ui[t].fields.includes(e)),"groupOf"),oN={prompt:null,text:"",models:[],
effort:"high"},fu=new Map;function sN(e,t){let n=new Set,r=new Set,s={...oN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,m=0,g=0,b=0,y=0,x=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(K=>K())},"show"),w=o(K=>{let N=JSON.stringify(s.models);for(let[C,{fields:P}]of Object.entries(Ui))r.has(C)||(s={...s,...Object.fromEntries(P.filter(k=>k in K).
map(k=>[k,K[k]]))});g+=JSON.stringify(s.models)===N?0:1},"refresh");async function v(){if(u){h=!0;return}if(p||!c||!r.size)return;let K=[...r],N=Object.fromEntries(K.flatMap(k=>Ui[k].fields.map(E=>[E,
s[E]]))),C=[];r.clear(),u=!0,h=!1;try{let k=await c(fm,{store:e,...N});if(k?.ok){i=null,C=K.filter(T=>!Ui[T].kept(k.setup,N));let E=g;w(Object.fromEntries(Object.entries(k.setup).filter(([T])=>!K.includes(
Ew(T))))),b=g===E?b:Date.now()}else C=K,rN.has(k?.code)?(p=!0,d()):i=k?.error||"The benchmark could not be saved.";A()}catch{C=K}finally{u=!1,y=Date.now()}let P=r.size>0||h;C.forEach(k=>r.add(k)),P&&v()}
o(v,"send");let S=o(()=>{clearTimeout(x),x=setTimeout(()=>{v()},nN)},"later");return{get:o(()=>l,"get"),listen:o(K=>(n.add(K),()=>n.delete(K)),"listen"),change:o(K=>{m+="prompt"in K?1:0,Object.keys(K).
forEach(N=>r.add(Ew(N))),s={...s,...K},A(),S()},"change"),choices:o(()=>m,"choices"),flush:o(()=>{clearTimeout(x),v()},"flush"),reach:o((K,N)=>{c=K,d=N},"reach"),answered:o((K,N)=>{p=!1,!u&&N>y&&(w(K),
A()),r.size&&S()},"answered")}}o(sN,"makeDraft");function Sw(e,t){let n=JSON.stringify([e,t.store]);return fu.has(n)||fu.set(n,sN(t.store,t.setup)),fu.get(n)}o(Sw,"draftFor");function $i({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
j,{name:"check",size:13}):null},"tick"),r]})}o($i,"MenuChoice");var hu="[role^=menuitem]";function Ac(){let[e,t]=R(!1),n=G(null),r=G(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return D(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(hu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Ac,"usePop");var kc=o(e=>e.target.matches(hu)?or(e,e.currentTarget,hu):null,"menuKeys");function Kw({effort:e,onChange:t}){let n=Ac(),r=Bn.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(j,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:kc,role:"menu",children:Bn.map(([i,l])=>a($i,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(Kw,"EffortMenu");function Nw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=R(null),[d,p]=R(""),[u,h]=ll(e),m=G(null),{providers:g}=t,b=ce(()=>er(g),[g]),y=ce(()=>new Set(n.map(C=>Tn(C.provider,
C.model))),[n]),x=l===zt||g.find(C=>C.slug===l)?l:g[0]?.slug??null,A=g.find(C=>C.slug===x)??null,w=d.trim().toLowerCase(),v=di(g,x,w,u),S=A?A.total_models??A.models.length:0,K=w?null:x===zt?[a("b",{children:"\
Starred"},"b")]:A?[a("b",{title:A.name,children:A.name},"b"),a("span",{children:`· ${S} ${S===1?"model":"models"}`},"n")]:null,N=w?"No model matches.":x===zt?"No starred models.":t.failed?"Could not \
list the models.":t.known?"No provider is connected.":"Loading…";return f("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:[a(pi,{marks:b,onConnect:s?ns(()=>{}):null,onTab:o(
C=>{c(C),p("")},"onTab"),providers:g,tab:w?null:x}),a(ui,{empty:N,full:r,groups:v,head:K,many:!0,marks:b,onChoose:o(C=>i({provider:C.provider,model:C.model}),"onChoose"),onStar:o(C=>h(Tn(C.provider,C.
model)),"onStar"),picked:o(C=>y.has(Tn(C.provider,C.model)),"picked"),placeholder:"Search models",query:d,search:m,setQuery:p,stars:u,withProvider:!w&&x===zt})]})}o(Nw,"ModelPanel");var iN=80;function Ec({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let m=Ac(),[g,b]=R(null),y=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,A=i||c;D(()=>{m.open||(b(null),h())},[m.open]);let w=o(async C=>{let P=m.opening(),k=await C;P()?k&&m.close():h()},"answered"),v=o((C,P)=>{w(p(C,P))},"save"),S=o(C=>{m.close(),d(C)},"\
choose"),K=o((C,P,k)=>f("button",{disabled:P,onClick:k,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),C]},C),"action"),N=g===null?[n?K("Save changes",A||!r||!s,()=>v(
n.name,n.id)):null,K("Save as new",A||!r,()=>b("")),n?K("Delete",A,()=>{w(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y} name`,autoFocus:!0,maxLength:iN,onChange:o(
C=>b(C.target.value),"onChange"),onKeyDown:o(C=>{C.key==="Enter"&&g.trim()&&!A&&v(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(L,{disabled:A||!g.trim(),onClick:o(()=>v(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(j,{name:"chevron-down",size:12})]}),m.open?f("div",{className:"cs-bm-menu",onKeyDown:kc,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(C=>a($i,{disabled:A,on:C.id===n?.id,onClick:o(()=>S(C.id),"onClick"),children:C.name},C.id)),a($i,{disabled:A,on:!n,onClick:o(()=>S(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),N,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(Ec,"SavedMenu");var Cw=24,aN=6,Rw=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(j,{name:"warning",size:12})}),"NotAvailable"),Bw=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function lN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=Xe(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Rw,{}):a(jt,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(j,{name:"close",size:11})})]})}o(lN,"ModelChip");function Mw({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=Ot({call:l,store:n.store,reread:c}),[m,g]=R(!1),b=G(null),[y,x]=R(null),A=n.lineups!==null&&n.asked>=s.alone,w=A?p.find(E=>y?E.id===y.id:Bw(E.models,
u))??null:null;D(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let v=ce(()=>er(i.providers),[i.providers]),S=o(E=>{let T=u.filter(M=>M.provider!==E.provider||M.model!==E.model);(T.length<u.length||u.length<
Cw)&&(x({id:w?.id??null}),r.change({models:T.length<u.length?T:[...u,E]}))},"toggle"),K=o(async(E,T)=>{let M=await h.ask(im,{id:T,name:E,models:u});return M&&(d({lineups:M.lineups}),x({id:M.lineup})),
!!M},"save"),N=o(async()=>{let E=await h.ask(sm,{id:w.id});return E&&(d({lineups:E.lineups}),x({id:null})),!!E},"remove"),C=o(E=>{let T=p.find(M=>M.id===E);x({id:T?.id??null}),T&&r.change({models:T.models})},
"choose"),P=o(E=>v.get(E.provider)??E.provider.slice(0,1).toUpperCase(),"mark"),k=o(E=>`${E.provider}:${E.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,aN).map(E=>a("i",{children:a(jt,{className:"cs-bm-chip-mark",letters:P(E),slug:E.
provider})},k(E)))},"marks"):null,u.every(i.available)?null:a(Rw,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(j,{name:"chevron-down",
size:12},"more")]},"pill"),a(Tt,{open:m,onOpenChange:g,children:m?f(Pt,{className:"cs-bm-sheet",onCloseAutoFocus:o(E=>{E.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(bt,{children:a(xt,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(Ec,{busy:h.busy,changed:w?!Bw(w.models,u):!0,chosen:w,items:p,off:!A,onChoose:C,onClosed:h.forget,onDelete:N,onSave:K,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(L,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(E=>a(lN,{mark:P(E),missing:!i.available(E),onRemove:o(()=>S(E),"onRemove"),pair:E,provider:i.providers.find(T=>T.slug===E.provider)},k(E)))}),a(
Nw,{catalog:i,ctx:e,full:u.length>=Cw,models:u,onToggle:S,settingsHere:t.here})]}):null},"sheet")]}o(Mw,"ModelsBox");var cN=8e3;function Tw({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Ot({call:r,store:e.store,reread:s}),d=l.find(m=>m.id===n.prompt)??null,p=o(async(m,g)=>{let b=t.choices(),y=await c.
ask(cm,{id:g,name:m,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),u=o(async()=>{let{id:m}=d,g=await c.ask(lm,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=o(m=>{let g=l.find(b=>b.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(Ec,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:cN,onChange:o(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(Tw,"PromptBox");function Pw({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(sa,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(L,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(j,{name:"play",size:13}),"Run"]})}o(Pw,"RunBox");function _w({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=Sw(t.key,n),c=Z(l),d=vc(t),p=Ot({call:t.call,reread:r,store:n.store});return D(()=>l.reach(t.call,r)),D(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),D(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(Tw,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
Mw,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(Kw,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(Pw,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(_w,"Setup");function Iw(){let e=Ie(),t=mt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new wn;if(Ie()!==e)throw new Error(
"The connection changed.");return n?I.requestProfile(n,s,i):I.request(s,i)},"call")}}o(Iw,"benchmarkTarget");var Dw=2e3,Sc="plugin.hermretro.benchmark";function Ow({target:e,store:t,open:n}){let r=be({queryKey:[U,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(mm,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?Dw:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=be({enabled:!!n,queryKey:[U,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(pm,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?Dw:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");D(()=>typeof I.
onEvent=="function"?I.onEvent(Sc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return D(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(Ow,"useWatch");var dN=o(()=>Zr().replaceAll("-","").slice(0,16),"requestId");function pN({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=R(void 0),[d,p]=R(null),[u,h]=R(null),[m,g]=R(!1),[b,y]=R({}),x=G(
null),[A]=R(()=>Date.now()),w=vc(t),v=ce(()=>er(w.providers),[w.providers]),{history:S,batch:K,refresh:N}=Ow({target:t,store:n.store,open:l?.batch??null}),C=S.data?.ok?S.data.batches:null,P=C?.find(V=>V.
state==="running")??null,k=!!C&&S.dataUpdatedAt>=A;D(()=>{l===void 0&&k&&c(P?{batch:P.id}:null)},[l,k,P]);let E=l&&K.data?.ok&&K.data.batch.id===l.batch?K.data.batch:null,T=E&&l.run?E.runs.find(V=>V.folder===
l.run):null,M={catalog:w,marks:v,store:n.store,target:t},B=o(V=>(x.current?.asked!==V&&(x.current={asked:V,request:dN()}),x.current.request),"requestFor"),_=o(V=>{x.current=null,N(),c({batch:V.id})},"\
started"),F=o(V=>{c(null),h(V)},"compare"),O=o(V=>{c(J=>J&&V.includes(J.batch)?null:J),p(J=>J&&V.includes(J.batch)?null:J),h(J=>J?.some(oe=>V.includes(oe))?null:J)},"close"),q=o(V=>{N(),O(V)},"left");
D(()=>typeof I.onEvent=="function"?I.onEvent(Sc,V=>V?.payload?.deleted&&O(V.payload.batches??[V.payload.batch])):void 0,[]),D(()=>{C&&!C.length&&g(!1)},[C]);let z=ce(()=>gc(E?.runs??[],w),[E,w]),H=m?"\
All batches":"Benchmark",$=d&&E?.id===d.batch?E.runs.find(V=>V.folder===d.run):null,le=o(V=>{X0(),p({batch:E.id,run:V})},"onPlay");if($)return a(Z0,{...M,back:T?z.get(T.folder):Ct(E),batch:E,ctx:e.ctx,
onBack:o(()=>p(null),"onBack"),run:$},`play ${$.folder}`);if(T)return a(kw,{...M,batch:E,label:z.get(T.folder),onBack:o(()=>c({batch:E.id}),"onBack"),onPlay:le,refresh:N,reread:r,run:T},"run");if(E)return a(
iw,{...M,again:{off:!!P,requestFor:B,started:_},arranged:b.batch===E.id?b:{},back:H,batch:E,ctx:e.ctx,labels:z,onArrange:o(V=>y(J=>({...J.batch===E.id?J:{},...V,batch:E.id})),"onArrange"),onBack:o(()=>c(
null),"onBack"),onDeleted:q,onPlay:le,onRun:o(V=>c({batch:E.id,run:V}),"onRun"),refresh:N,reread:r},"batch");if(u&&!l)return a(dw,{...M,ids:u,onBack:o(()=>h(null),"onBack")},"compare");if(l){let V=K.data?.
error||K.error?.message;return V?[a("div",{className:"cs-bm-top",children:a(L,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"cs-bm-note",role:"\
alert",children:V},"note")]:[i,a(Le,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&C?.length?a(Q0,{batches:C,onBack:o(()=>g(!1),"onBack"),onCompare:F,onDeleted:q,onOpen:o(V=>c({batch:V}),
"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(ys,{id:"platformer"},"level"),i,a(_w,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:k,running:!!P,
requestFor:B,started:_,refresh:N}},"setup"),C?.length?a(J0,{batches:C,onAll:o(()=>g(!0),"onAll"),onOpen:o(V=>c({batch:V}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(pN,"Views");var gu=o(e=>a(
"div",{className:"cs-bm",children:e}),"page");function Gw({shell:e}){let t=_e(),n=Iw(),r=[U,"benchmark",n.key],s=be({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Zu),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(D(()=>typeof I.onEvent=="function"?I.onEvent(Sc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return gu(a(pN,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?gu([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):gu([i,a(Le,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(Gw,"Benchmark");var Fw=`
/* the page's own padding: the shell gives none */
.cs-bm { --cs-bm-foot: 36px; --cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor)); --cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent); display: flex; flex: 1; flex-direction: colum\
n; gap: 28px; min-height: calc(100svh - 130px); padding: 26px clamp(16px, 3.5cqi, 64px) var(--cs-bm-foot); }
.cs-bm-bar { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-grow { flex: 1; }
.cs-bm-note { color: var(--ui-text-secondary); font-size: 13px; margin: 0; }
.cs-bm-label { color: var(--ui-text-tertiary); font: 700 11px/1 ${X}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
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
.cs-bm-state { color: var(--ui-text-tertiary); font: 700 11px/1 ${X}; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
.cs-bm-state[data-state='running'] { color: var(--ui-accent); }
.cs-bm-state[data-state='finished'] { color: var(--ui-green); }
.cs-bm-state[data-state='incomplete'] { color: var(--ui-yellow); }
.cs-bm-state[data-state='failed'], .cs-bm-state[data-state='interrupted'] { color: var(--ui-red); }
.cs-bm-state[data-state='stopped'] { color: var(--ui-yellow); }
.cs-bm-compared { display: flex; flex-direction: column; gap: 4px; list-style: none; margin: 0; padding: 0; }
.cs-bm-compared li { align-items: baseline; display: flex; gap: 10px; }
.cs-bm-compared b { color: var(--ui-text-primary); font-size: 14px; }
.cs-bm-models tbody th { font: inherit; white-space: normal; }
.cs-bm-models .cs-bm-run-col { padding: 2px 0; }
.cs-bm-models td.best { color: var(--ui-accent); font-weight: 700; }
.cs-bm-batch { display: flex; flex-direction: column; gap: 22px; }
.cs-bm-run-col > button:not(.cs-cart) { margin-top: 6px; }
.cs-bm-top { align-items: center; display: flex; flex-wrap: wrap; gap: 12px; }
.cs-bm-top .cs-title { font-size: clamp(22px, 2.6cqi, 40px); }
.cs-bm-scroll { max-width: 100%; overflow-x: auto; padding-bottom: 6px; }
.cs-bm-run-col { align-items: flex-start; display: flex; flex-direction: column; gap: 6px; min-width: 0; padding-bottom: 8px; }
.cs-bm-model { color: var(--ui-text-primary); font-size: 14px; font-weight: 700; margin-top: 6px; overflow-wrap: anywhere; }
.cs-bm-by { align-items: center; color: var(--ui-text-tertiary); display: inline-flex; font-size: 12px; gap: 6px; }
.cs-bm-tools { border-collapse: collapse; font-size: 12.5px; }
.cs-bm-tools th, .cs-bm-tools td { border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-secondary); font-weight: 400; padding: 5px 18px 5px 0; text-align: left; white-space: nowrap; }\

.cs-bm-tools thead th { border-top: 0; color: var(--ui-text-primary); font-weight: 600; }
.cs-bm-tools thead td { border-top: 0; }
.cs-bm-tools tbody th { font: 12px ${X}; }
.cs-bm-tools td { color: var(--ui-text-primary); font: 12px ${X}; text-align: right; }
.cs-bm-play { display: flex; flex-direction: column; gap: 14px; }
.cs-bm-bar { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; }
.cs-bm-stars { display: flex; flex-direction: column; gap: 6px; }
.cs-bm-stars [role=radiogroup] { display: inline-flex; gap: 1px; }
.cs-bm-stars button { appearance: none; background: transparent; border: 0; border-radius: 4px; color: var(--ui-stroke-secondary); cursor: pointer; font-size: 17px; line-height: 1; padding: 2px; }
.cs-bm-stars button.on { color: var(--ui-accent); }
.cs-bm-stars button:hover:not(:disabled) { color: var(--ui-text-primary); }
.cs-bm-stars button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-steps { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.cs-bm-steps ol { display: flex; flex-direction: column; list-style: none; margin: 0; padding: 0; }
.cs-bm-steps li { align-items: baseline; border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-primary); display: flex; font-size: 12.5px; gap: 12px; padding: 5px 0; }
.cs-bm-steps time { color: var(--ui-text-tertiary); flex: none; font: 12px ${X}; min-width: 52px; text-align: right; }
.cs-bm-steps small { color: var(--ui-text-tertiary); font: 12px ${X}; }
.cs-bm-steps small.bad { color: var(--ui-red); }
`;var Lw=`
.cs-bm-lead { display: flex; flex-direction: column; gap: 12px; }
.cs-bm-lead .cs-bm-top { gap: 10px; }
.cs-bm-named { align-items: center; display: flex; flex: 1 1 0; gap: 10px; min-width: min(100%, 320px); }
.cs-bm-named > * { flex: none; }
.cs-bm-named .cs-title { flex: 0 1 auto; margin: 0 4px 0 2px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 10px; margin-left: auto; }
.cs-bm-asked { align-items: center; border-block: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 28px; justify-content: space-between; padding: 12px 2px; }
.cs-bm-asked p { -webkit-box-orient: vertical; -webkit-line-clamp: 3; color: var(--ui-text-secondary); display: -webkit-box; font-size: 13.5px; line-height: 1.5; margin: 0; max-width: 68ch; overflow: \
hidden; white-space: pre-line; }
.cs-bm-asked dl { display: flex; flex: none; gap: 28px; margin: 0; }
.cs-bm-asked dt { color: var(--ui-text-tertiary); font-size: 11px; }
.cs-bm-asked dd { color: var(--ui-text-primary); font: 600 14px/1.3 ${X}; margin: 3px 0 0; white-space: nowrap; }
.cs-bm-wins { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
.cs-bm-wins > div { align-content: center; background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; column-gap: 14px; display: grid; grid-template-columns\
: 44px minmax(0, 1fr) auto; padding: 12px 16px 12px 12px; }
.cs-bm-wins .cs-cart { grid-row: span 2; }
.cs-bm-wins small { color: var(--ui-text-tertiary); font-size: 11.5px; grid-column: 2; }
.cs-bm-wins b { color: var(--ui-text-primary); font-size: 14.5px; font-weight: 700; grid-column: 2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-wins span { align-self: center; color: var(--ui-text-primary); font: 600 20px/1 ${X}; grid-column: 3; grid-row: 1 / span 2; letter-spacing: -.02em; }
.cs-bm-board { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; overflow-x: auto; }
.cs-bm-row { align-items: center; border-top: 1px solid var(--ui-stroke-tertiary); cursor: pointer; display: grid; gap: 0 18px; grid-template-columns: 18px 46px minmax(190px, 1.7fr) repeat(5, minmax(7\
0px, 1fr)) 96px 70px; min-width: 980px; padding: 9px 16px; }
.cs-bm-row:hover { background: color-mix(in srgb, var(--ui-text-primary) 4%, transparent); }
.cs-bm-row[data-state='not_run'] { opacity: .45; }
.cs-bm-row.head { border-top: 0; color: var(--ui-text-tertiary); cursor: default; font-size: 11.5px; }
.cs-bm-row.head:hover { background: none; }
.cs-bm-row.head button { align-items: center; appearance: none; background: none; border: 0; color: inherit; cursor: pointer; display: inline-flex; font: inherit; gap: 4px; justify-self: start; paddin\
g: 0; }
.cs-bm-row.head button:hover, .cs-bm-row.head button.on { color: var(--ui-text-primary); }
.cs-bm-row.head button.on { font-weight: 600; }
.cs-bm-row.head button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-bm-rank { color: var(--ui-text-quaternary); font: 700 18px/1 ${Qe}; text-align: center; }
.cs-bm-who { align-items: center; column-gap: 12px; display: grid; grid-template-columns: auto minmax(0, 1fr); min-width: 0; row-gap: 3px; }
.cs-bm-who .cs-bm-model { grid-column: 1 / -1; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-who .cs-bm-state { align-items: center; display: inline-flex; font: 600 11.5px/1.2 var(--dt-font-sans, inherit); gap: 6px; grid-column: 1; grid-row: 2; letter-spacing: 0; text-transform: none; \
}
.cs-bm-who .cs-bm-state::before { background: currentColor; border-radius: 50%; content: ''; height: 6px; width: 6px; }
.cs-bm-who .cs-bm-by { display: block; grid-column: 2; grid-row: 2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-who .cs-bm-chip-mark { margin-right: 6px; vertical-align: -2px; }
.cs-bm-measure { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.cs-bm-measure b { color: var(--ui-text-primary); font: 600 13px/1 ${X}; }
.cs-bm-measure i { background: color-mix(in srgb, var(--ui-text-primary) 7%, transparent); border-radius: 2px; display: block; height: 4px; }
.cs-bm-measure u { background: color-mix(in srgb, var(--ui-text-primary) 34%, transparent); border-radius: 2px; display: block; height: 100%; min-width: 2px; }
.cs-bm-measure.best u { background: var(--ui-accent); }
.cs-bm-measure.off b { color: var(--ui-text-tertiary); font-weight: 400; }
.cs-bm-measure.off u { background: color-mix(in srgb, var(--ui-text-primary) 16%, transparent); }
.cs-bm-row .cs-bm-stars button { font-size: 15px; padding: 1px; }
.cs-bm-row .cs-bm-stars [role=alert] { font-size: 11.5px; }
.cs-bm-error { color: var(--ui-red); font-size: 12px; grid-column: span 2; line-height: 1.4; }
.cs-bm-kinds { border-collapse: collapse; font-size: 13px; min-width: 100%; table-layout: fixed; width: calc(180px + var(--cs-bm-runs) * 120px); }
.cs-bm-kinds th, .cs-bm-kinds td { font-weight: 400; padding: 3px 0 3px 8px; text-align: right; }
.cs-bm-kinds th:first-child { padding-left: 0; text-align: left; width: 180px; }
.cs-bm-kinds thead th { color: var(--ui-text-tertiary); font-size: 11.5px; overflow: hidden; padding-block: 0 8px; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-kinds thead th:first-child { font-weight: 600; }
.cs-bm-kinds tbody th { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-kind { border-top: 1px solid var(--ui-stroke-tertiary); }
.cs-bm-kind button { align-items: center; appearance: none; background: none; border: 0; color: var(--ui-text-primary); cursor: pointer; display: inline-flex; font: inherit; gap: 6px; padding: 0; text\
-align: left; }
.cs-bm-kind button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-bm-kinds td span { border-radius: 5px; color: var(--ui-text-primary); display: block; font: 12px ${X}; min-height: 24px; padding: 5px 9px; }
.cs-bm-kind-tool code { color: var(--ui-text-tertiary); font: 11.5px ${X}; padding-left: 18px; }
.cs-bm-kind-tool td span { color: var(--ui-text-secondary); min-height: 0; padding-block: 2px; }
@container (max-width: 760px) {
  .cs-bm-asked { align-items: stretch; flex-direction: column; gap: 12px; }
  .cs-bm-asked dl { flex-wrap: wrap; gap: 12px 28px; }
}
`;var jw=`
.cs-bm-one { display: flex; flex-direction: column; gap: 16px; height: max(360px, calc(100svh - 152px)); }
.cs-bm-hero { align-items: center; display: grid; flex: none; gap: 22px; grid-template-columns: 78px minmax(180px, 1fr) auto; }
.cs-bm-who { align-items: flex-start; display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.cs-bm-who .cs-bm-model { font-size: 19px; margin: 0; }
.cs-bm-who .cs-bm-bar { margin-top: 4px; }
.cs-bm-standing { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 8px; }
.cs-bm-standing .cs-bm-state { font-family: inherit; font-size: 12px; font-weight: 600; letter-spacing: 0; line-height: 1.4; text-transform: none; }
.cs-bm-stats { display: flex; flex-wrap: wrap; row-gap: 12px; }
.cs-bm-stats > div { border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 5px; min-width: 104px; padding: 2px 20px; }
.cs-bm-stats b { color: var(--ui-text-primary); font: 600 24px/1 ${X}; letter-spacing: -.02em; }
.cs-bm-stats small { color: var(--ui-text-tertiary); font-size: 11.5px; }
.cs-bm-stats .bad b { color: var(--ui-red); }
.cs-bm-under { display: grid; flex: 1 0 160px; gap: 26px; grid-template-columns: minmax(0, 1fr) 216px; min-height: 0; }
.cs-bm-under > .cs-bm-steps { min-height: 0; overflow-y: auto; }
.cs-bm-side { display: flex; flex-direction: column; gap: 22px; grid-column: 2; min-height: 0; overflow-y: auto; }
.cs-bm-list { border-collapse: collapse; font-size: 12px; width: 100%; }
.cs-bm-list caption { color: var(--ui-text-tertiary); font-size: 11.5px; font-weight: 600; padding-bottom: 6px; text-align: left; }
.cs-bm-list th { color: var(--ui-text-secondary); font-weight: 400; max-width: 0; overflow: hidden; padding: 3px 12px 3px 0; text-align: left; text-overflow: ellipsis; white-space: nowrap; width: 100%\
; }
.cs-bm-list td { color: var(--ui-text-primary); font: 12px ${X}; padding: 3px 0; text-align: right; white-space: nowrap; }
.cs-bm-chat { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidde\
n; }
.cs-bm-chat-head { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; gap: 10px; padding: 8px 10px 8px 16px; }
.cs-bm-chat-head b { font-size: 12.5px; font-weight: 600; }
.cs-bm-chat-head .cs-bm-effort { margin-left: auto; }
.cs-bm-partial { color: var(--ui-text-tertiary); font-size: 11.5px; }
.cs-bm-chat-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 18px 20px 20px; }
.cs-bm-chat-body > .cs-b-turn { margin: 0 auto; max-width: 54rem; }
.cs-bm-step { display: flex; flex-direction: column; min-width: 0; }
.cs-bm-call { align-items: baseline; color: var(--ui-text-quaternary); display: flex; font: 10.5px ${X}; gap: 14px; padding: 10px 0 3px; }
.cs-bm-call b { color: var(--ui-text-secondary); font-weight: 600; }
.cs-bm-io { background: color-mix(in srgb, var(--ui-text-primary) 4%, transparent); border-radius: 6px; display: flex; flex-direction: column; gap: 6px; margin: 1px 0 6px 22px; padding: 8px 12px 9px; \
}
.cs-bm-io[data-state='failed'] { background: color-mix(in srgb, var(--ui-red) 8%, transparent); }
.cs-bm-io[data-state='running'] { background: color-mix(in srgb, var(--ui-accent) 9%, transparent); }
.cs-bm-io-meta { align-items: baseline; color: var(--ui-text-quaternary); display: flex; flex-wrap: wrap; font: 10.5px ${X}; gap: 2px 14px; }
.cs-bm-io-meta code { color: var(--ui-text-secondary); font: inherit; }
.cs-bm-io-pair { display: grid; gap: 0 12px; grid-template-columns: 58px minmax(0, 1fr); }
.cs-bm-io-pair > span { color: var(--ui-text-quaternary); font-size: 11px; line-height: 18.4px; }
.cs-bm-code { color: var(--ui-text-secondary); font: 11.5px/1.6 ${X}; margin: 0; overflow-wrap: anywhere; white-space: pre-wrap; -webkit-user-select: text; user-select: text; }
.cs-bm-code .k { color: var(--ui-text-primary); }
.cs-bm-code .s { color: color-mix(in srgb, var(--ui-green) 72%, var(--ui-text-primary)); }
.cs-bm-code .n { color: var(--ui-accent); }
.cs-bm-code.bad, .cs-bm-code.bad .s { color: color-mix(in srgb, var(--ui-red) 80%, var(--ui-text-primary)); }
.cs-bm-code.none { color: var(--ui-text-quaternary); }
.cs-bm-all { appearance: none; background: none; border: 0; color: var(--ui-accent); cursor: pointer; font: inherit; font-size: 11px; grid-column: 2; justify-self: start; padding: 2px 0 0; }
@container (max-width: 1000px) {
  .cs-bm-hero { grid-template-columns: 78px minmax(0, 1fr); }
  .cs-bm-stats { grid-column: 1 / -1; }
  .cs-bm-stats > div:first-child { border-left: 0; padding-left: 0; }
  .cs-bm-under { gap: 18px; grid-template-columns: minmax(0, 1fr) 168px; }
}
@container (max-width: 640px) {
  .cs-bm-under { flex-basis: 288px; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(160px, 1fr) auto; }
  .cs-bm-side { flex-direction: row; flex-wrap: wrap; gap: 16px 40px; grid-column: 1; max-height: 112px; }
  .cs-bm-side > * { flex: 1 1 200px; width: auto; }
}
`;var uN="96px",mN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",fN="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",zw=`
.cs-bm-setup { align-items: center; display: flex; flex: 1; flex-direction: column; gap: 28px; }
.cs-bm-setup > * { max-width: 780px; width: 100%; }
.cs-bm-title { margin-top: 18px; text-align: center; text-shadow: 0 2px 0 color-mix(in srgb, var(--cs-bm-page) 70%, black), 0 0 18px var(--cs-bm-page), 0 0 6px var(--cs-bm-page); }
.cs-bm-box { ${mN} border-radius: 20px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 10px; padding: 14px; position: relative; z-index: 1; }
.cs-bm-box:focus-within { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 70%, transparent); }
.cs-bm-prompt { align-items: flex-start; display: flex; flex-direction: column; gap: 6px; }
.cs-bm-prompt textarea { background: none; border: 0; box-sizing: border-box; color: var(--ui-text-primary); display: block; field-sizing: content; font: inherit; font-size: 16px; line-height: 1.65; m\
ax-height: min(420px, 38svh); min-height: 120px; outline: none; padding: 4px 12px 10px; resize: none; width: 100%; }
.cs-bm-prompt textarea::placeholder, .cs-bm-naming input::placeholder { color: var(--ui-text-quaternary); }
.cs-bm-foot { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-pop { display: inline-flex; max-width: 100%; position: relative; }
.cs-bm-name, .cs-bm-pill { align-items: center; appearance: none; border: 0; color: var(--ui-text-primary); cursor: pointer; display: inline-flex; font: inherit; max-width: 100%; min-width: 0; }
.cs-bm-name { background: transparent; border-radius: 8px; color: var(--ui-text-secondary); font-size: 13px; font-weight: 600; gap: 6px; padding: 5px 9px; }
.cs-bm-name:hover:not(:disabled), .cs-bm-name[aria-expanded='true'] { background: var(--cs-bm-soft); color: var(--ui-text-primary); }
.cs-bm-name:disabled { cursor: default; opacity: .5; }
.cs-bm-name > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-pill { background: var(--ui-bg-quaternary); border-radius: 999px; font-size: 13.5px; font-weight: 500; gap: 9px; height: 38px; padding: 0 14px; }
.cs-bm-pill:hover, .cs-bm-pill[aria-expanded='true'] { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); }
.cs-bm-pill > .codicon:last-child { color: var(--ui-text-tertiary); }
.cs-bm-name:focus-visible, .cs-bm-pill:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-marks { display: inline-flex; margin-left: -6px; }
.cs-bm-marks i { align-items: center; background: var(--ui-bg-elevated); border-radius: 50%; box-shadow: 0 0 0 2px var(--ui-bg-quaternary); display: inline-flex; height: 26px; justify-content: center;\
 width: 26px; }
.cs-bm-marks i + i { margin-left: -7px; }
.cs-bm-marks .cs-bm-chip-mark { height: 15px; min-width: 15px; }
.cs-bm-menu { ${fN} border: 1px solid var(--ui-stroke-secondary); border-radius: 14px; box-shadow: 0 18px 50px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; left: \
0; max-width: min(380px, calc(100cqi - 64px)); min-width: 230px; padding: 6px; position: absolute; top: calc(100% + 6px); z-index: 5; }
.cs-bm-choices { display: flex; flex-direction: column; max-height: 204px; overflow-y: auto; }
.cs-bm-menu.up { bottom: calc(100% + 6px); min-width: 170px; top: auto; }
.cs-bm-menu button[role^='menuitem'] { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 9px; color: var(--ui-text-primary); cursor: pointer; display: flex; fle\
x: none; font: inherit; font-size: 13.5px; gap: 8px; min-height: 34px; overflow-wrap: anywhere; padding: 6px 12px 6px 8px; text-align: left; }
.cs-bm-menu button[role^='menuitem']:hover:not(:disabled), .cs-bm-menu button[role^='menuitem']:focus-visible { background: var(--cs-bm-soft); outline: none; }
.cs-bm-menu button[role^='menuitem']:disabled { color: var(--ui-text-quaternary); cursor: default; }
.cs-bm-menu hr { border: 0; border-top: 1px solid var(--ui-stroke-tertiary); margin: 6px 4px; width: auto; }
.cs-bm-tick { color: var(--ui-accent); display: inline-flex; flex: none; width: 16px; }
.cs-bm-naming { align-items: center; display: flex; gap: 6px; padding: 2px; }
.cs-bm-naming input { background: var(--ui-bg-quaternary); border: 1px solid transparent; border-radius: 8px; color: var(--ui-text-primary); flex: 1; font: inherit; font-size: 13px; height: 32px; min-\
width: 0; padding: 0 10px; }
.cs-bm-menu .cs-bm-note { color: var(--ui-text-primary); overflow-wrap: anywhere; padding: 6px 8px 4px; }
.cs-bm-naming input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-sheet { max-width: none; width: min(720px, calc(100vw - 32px)); }
.cs-bm-sheet .cs-bm-panel { height: min(340px, 44svh); }
.cs-bm-shelf { --cs-bm-cap: 40px; align-items: flex-end; display: flex; gap: 40px; margin-bottom: calc(var(--cs-at-ground, ${uN}) - var(--cs-bm-cap) - var(--cs-bm-foot)); margin-top: auto; max-width: \
100%; padding-top: 12px; width: auto; }
.cs-bm-stack, .cs-bm-all-open { align-items: center; display: flex; flex: none; flex-direction: column; position: relative; text-align: center; }
.cs-bm-stack .cs-bm-strip { display: flex; transition: transform .16s ease; }
.cs-bm-stack .cs-cart { filter: drop-shadow(0 6px 6px color-mix(in srgb, black 45%, transparent)); width: 84px; }
.cs-bm-stack .cs-cart + .cs-cart { margin-left: -62px; }
.cs-bm-stack:has(.cs-bm-open:hover) .cs-bm-strip, .cs-bm-stack:has(.cs-bm-open:focus-visible) .cs-bm-strip { transform: translateY(-8px); }
@media (prefers-reduced-motion: reduce) { .cs-bm-stack .cs-bm-strip { transition: none; } }
.cs-bm-open, .cs-bm-all-open { appearance: none; background: transparent; border: 0; color: var(--ui-text-primary); cursor: pointer; font: inherit; padding: 0; }
.cs-bm-open::after { content: ''; inset: 0; position: absolute; z-index: 1; }
.cs-bm-open:focus-visible::after, .cs-bm-all-open:focus-visible { border-radius: 8px; outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-bm-open:focus-visible { outline: none; }
.cs-bm-stack .cs-bm-open, .cs-bm-all-open > b { align-items: center; box-sizing: border-box; display: flex; flex-direction: column; gap: 2px; height: var(--cs-bm-cap); padding-top: 4px; }
.cs-bm-stack b, .cs-bm-stack .cs-bm-state, .cs-bm-all-open > b { font-size: 12.5px; font-weight: 600; line-height: 17px; }
.cs-bm-stack b, .cs-bm-stack .cs-bm-state { background: color-mix(in srgb, var(--cs-bm-page) 80%, transparent); max-width: 160px; overflow: hidden; padding: 0 6px; text-overflow: ellipsis; white-space\
: nowrap; }
.cs-bm-stack .cs-bm-state, .cs-bm-listed .cs-bm-state { font-family: inherit; font-size: 11.5px; letter-spacing: normal; line-height: 15px; text-transform: none; }
.cs-bm-all-tile { align-items: center; aspect-ratio: 299 / 340; background: color-mix(in srgb, var(--cs-bm-page) 55%, transparent); border: 2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary)\
); border-radius: 6px; box-sizing: border-box; color: var(--ui-text-secondary); display: grid; font: 700 18px ${X}; justify-content: center; width: 84px; }
.cs-bm-all-open:hover .cs-bm-all-tile { border-color: var(--ui-accent); color: var(--ui-accent); }
.cs-bm-all-batches { align-self: center; display: flex; flex-direction: column; gap: 14px; max-width: 900px; min-width: 0; width: 100%; }
.cs-bm-rows { display: flex; flex-direction: column; list-style: none; margin: 0; padding: 0; }
.cs-bm-listed { align-items: center; border-radius: 10px; display: grid; gap: 20px; grid-template-columns: minmax(0, 1fr) fit-content(45%) 130px; padding: 13px 10px; position: relative; }
.cs-bm-listed.picking { grid-template-columns: auto minmax(0, 1fr) fit-content(45%) 130px; }
.cs-bm-listed + .cs-bm-listed { border-top: 1px solid var(--ui-stroke-tertiary); }
.cs-bm-listed:hover { background: var(--cs-bm-soft); }
.cs-bm-listed input { accent-color: var(--ui-accent); margin: 0; position: relative; z-index: 2; }
.cs-bm-listed .cs-bm-open { display: flex; flex-direction: column; min-width: 0; text-align: left; }
.cs-bm-listed .cs-bm-open b { font-size: 14.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-listed .cs-bm-open span { color: var(--ui-text-tertiary); font-size: 12.5px; }
.cs-bm-listed .cs-bm-strip { display: flex; flex-wrap: wrap; gap: 5px; justify-content: flex-end; }
.cs-bm-listed .cs-cart { width: 30px; }
.cs-bm-listed .cs-bm-state { font-weight: 600; text-align: right; }
`;var Uw={id:"benchmark",label:"Benchmark",Page:Gw,pad:"flush",css:[Fw,zw,Lw,jw],flag:"benchmark"};var bu=[Oy,Ex,j0,Uw];var $w=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),Ww=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var hN=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),gN=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),qw=/^[a-z][a-z0-9-]*$/,bN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,_s=o(e=>typeof e=="function","isFunction");function xN(e,t=$w){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!qw.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!_s(l.Page)&&p.length>
0&&p.every(m=>m?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Hw(l,d,
hN,n,t,u).map(m=>({...m,owner:l.id}))),!_s(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of p){let g=`${d} (tab ${m?.id})`;(!qw.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),_s(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(...Hw(m??{},g,gN,n,t,u||m?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!bN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!_s(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(_s))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(xN,"pageProblems");function Hw(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!_s(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(Hw,"describe");function yN(e,{events:t,slots:n}){let r=xN(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md, "Adding to the page"`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(yN,"wirePages");var yu=yN(bu,{events:qs,slots:xp});T0(bu);var Yw=yu.pages,Qw=o(e=>Yw.find(t=>t.id===e)??null,"pageById");function Vw(e,t=Yw){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(Vw,"visiblePages");var xu=[];function Jw(e){xu.forEach(t=>t()),xu=
[];for(let t of yu.registers)t(e);for(let{name:t,fn:n}of yu.listeners)xu.push(qs.on(t,r=>n(r,e)))}o(Jw,"startPages");var Kc=`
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
.cs-rst-steps li > :first-child { border-radius: 50%; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: block; height: 13px; width: 13px; }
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
`;var Ro=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],wN=["games","benchmark"],Nc=Object.fromEntries(Ro.map(e=>[e.id,wN.includes(e.id)?"keep":"delete"])),ku=o(
e=>Ro.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function qi(e){return e?.route?.connectionId||I.activeConnectionId?.()||"local"}o(qi,"connectionOf");function Eu(){try{return I.
state.profile?.get?.()??null}catch{return null}}o(Eu,"appProfile");var Wi="resetDone",vu=["history","logs","games","benchmark","chats","settings","toolchain"],vN=6e5,Au=o(e=>Ro.find(t=>t.id===e)?.label??
e,"label");function Xw(e,t={},n=Ro){let r={...e},s={};for(let{id:c}of Ro)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(Xw,"settleChoices");function Su(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...vu.filter(t).map(n=>({id:n,label:Au(n)})),...t("profile")?[{id:"profile",label:Au("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Su,"resetSteps");
async function AN(e,t){if(typeof I.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await I.deleteProfile(e.route??Ee),Lm(
t,e.route)}o(AN,"deleteStudioProfile");async function wu(e,t,n={}){let r=await tn(e,_m,{part:t,...n},vN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Au(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(wu,"backendPart");function Zw(e){let t=Ue(e,Wi);return t&&typeof t=="object"?t:null}o(Zw,"pendingReset");function Ku(e){Ne(
e,Wi,null)}o(Ku,"forgetReset");function kN(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===qi(t)}o(kN,"sameInstall");async function ev({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Ie(),h=Su(t),m=new Set,g=o(()=>ku(d).filter(x=>!m.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,A]of h.entries()){p(x);try{if(A.id!=="update"&&!m.has("profile")){let w=await hn(i);if(w.length)throw new Error(Ks(w,"reset hermretro"))}if(A.
id==="stop")await wu(s,"stop",{parts:h.map(w=>w.id).filter(w=>vu.includes(w))});else if(vu.includes(A.id))b.deleted+=await wu(s,A.id);else if(A.id==="profile")await AN(i,u),m.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ee&&(b.ambient="default"),l&&await wu(l,"links");else if(l){let w=Ue(e,fn);if(w&&!kN(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let v=o(S=>Ne(e,fn,{at:Date.now(),error:S,connectionId:qi(l),profile:l.profile}),"mark");Ne(e,Wi,b),b.update=await Ol({install:l,resume:!!w,studio:y?null:i,busy:o(
()=>hn(y?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>v(null),"installed"),refused:o(()=>Ne(e,fn,null),"refused"),remember:o(S=>{Ne(e,fn,null),Ne(e,Wr,{...S,
from:c}),Ne(e,Wi,{...b,update:{kind:"updated",restart:S.restart}})},"remember")}),b.update.kind==="partial"&&v(b.update.error??null)}}catch(w){b.failed={step:A.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(m.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(m.add(A.id),b.kept=g())}return b.update&&Ne(e,Wi,b),b}o(ev,"runReset");var Nu=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],nv="reset",Cc=o(e=>e.typed.trim().toLowerCase()===nv,"typedReset");function EN(e,t){let n=t[e]??{},r=n.bytes>0?St(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(EN,"detail");function SN({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[EN(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Wu,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Nu,sizing:"equal",value:e.choices[n]})})]},n))})}o(SN,"Choose");function tv({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:Ro.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?St(r[i].bytes):
"")})]},i))})]})}o(tv,"Column");function KN({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(tv,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(tv,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:nv})]}),a(ta,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(KN,"Confirm");function NN({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(j,{name:"check",size:13}):n===e.step?a(j,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(NN,"Steps");function CN(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(CN,"versionLine");function BN({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",St(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",CN(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(BN,"Done");function RN(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(j,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(SN,{reset:e});case"confirm":return a(KN,{reset:e});case"running":return a(NN,{
reset:e});default:return a(BN,{reset:e})}}o(RN,"body");function MN(e){let t=a(L,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(L,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(L,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(L,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(L,{disabled:!Cc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(L,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(MN,"footer");var TN={running:"Resetting hermretro",done:"hermretro is reset"};function Bc({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(Tt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(Pt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(bt,{children:a(
xt,{children:n?"The reset stopped":TN[e.phase]??"Factory reset hermretro"})}),RN(e),a(_t,{className:"cs-rst-foot",children:MN(e)})]})})}o(Bc,"ResetDialog");var PN="No studio profile",_N="Not made by hermretro";async function Cu(e,t){let r=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).find(s=>qe(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Cu,"profileOn");async function rv(e,t,n=[]){let s=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(qe),
i=[...new Set([Ee,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Cu(l,e);if(c)try{let d=await tn(c,At,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(rv,"\
statusOn");async function ov(e){let t;try{t=await tn(e,Vc,{},12e4)}catch(n){throw de(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(ov,"readPlan");async function IN(){let e=qi({route:null}),t=Eu(),n=await rv(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Ee?s:await Cu(Ee,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await ov(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await rv(e,t,[Ee]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await ov(d)}let h=r.plugin?.installed_in??null,m=h?.linked?null:h?.profile??null,g=m?await Cu(m,e):null;if(m&&
!g)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await tn(g,Vc,{},12e4).then(A=>!!A?.ok,()=>!1):!1,y=c?null:u?_N:PN,x=!!h?.linked||h?.profile===
Ee;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof I.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(IN,"readContext");
function Rc(e){let t=_e(),[n,r]=R(()=>{let A=Zw(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=R(Nc),[l,c]=R(!1),[d,p]=R(""),u=n.context??null,h=ku(u?.parts),m=Xw(s,u?.locked,h);D(()=>{
if(n.phase!=="loading")return;let A=!0;return IN().then(w=>A&&r({phase:"choose",context:w}),w=>A&&r({phase:"failed",error:String(w?.message??w)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";D(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&tn(A,At,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(v=>({...v,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=Su(m.choices);r(v=>({...v,phase:"running",steps:A,step:0})),an(!0);let w;try{w=await ev({ctx:e,choices:m.choices,...u,onStep:o(v=>r(S=>({...S,step:v})),"onStep")})}finally{an(!1),m.choices.toolchain===
"delete"&&t.resetQueries({queryKey:to})}r(v=>({...v,phase:"done",summary:w}))},"run"),y=o(()=>{n.phase!=="running"&&(Ku(e),i(Nc),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let A=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(A&&qi({route:null})!==A||w&&Eu()!==w)throw new Error("Hermes is on another connection now.");await I.restartGateway()!==!1&&(Ku(e),await Dl())}catch(A){
I.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.notes,typed:d,type:p,
choose:o((A,w)=>{p(""),i(v=>({...v,[A]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Nc).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:y,run:o(()=>{b()},"run"),canRestart:typeof I.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(Rc,"useReset");function sv({ctx:e}){let t=Rc(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Kc}),a(Hp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Lu,{title:"Factory reset",action:a(L,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Bc,{reset:t})]})}o(sv,"SettingsPage");var iv=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var av={hermes:iv};function lv({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[U,"games",r,s],d=JSON.stringify(c),[p,u]=R(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(S=>({enabled:e&&S,refetchInterval:S?3e4:!1,refetchOnWindowFocus:S,staleTime:2e3,retry:!1}),"rules"),m=be({...h(t),queryKey:[...c,"catalog"],queryFn:o(S=>i(S,K=>od(K,{catalog:!0})),"query\
Fn")}),g=be({...h(n&&!t),queryKey:c,queryFn:o(S=>i(S,od),"queryFn"),placeholderData:o(()=>m.data,"placeholderData")}),b=!m.data&&g.data?{...m,data:g.data}:m,y=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??m.data)?.demo,A={...na,...x&&typeof x=="object"?x:{},id:vt},w=p?.scope===d&&p.id===l?m.data?.games.find(S=>S.id===l):null;return{games:g,demo:A,gameList:y,shelf:t?b:g,catalogPick:w,seedPlay:o(
S=>u({id:S,scope:d}),"seedPlay")}}o(lv,"useGamesShelf");var cv=o(e=>[An[1],to[1]].includes(e.queryKey[1]),"backendQuery");async function dv(e,t,n){if(!n())return;let r=Ie(),s=Fm({rescan:!0}),i=o(()=>it()===s,"current");if(await e.invalidateQueries({queryKey:[
U],predicate:cv,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&vn(r,c.route,
d)&&nd(r,c),"routeCurrent");e.prefetchQuery(rd(l.data)),dg(e,c,p)}e.invalidateQueries({queryKey:[U],predicate:o(c=>!cv(c)&&c.queryKey[1]!=="player","predicate")})}}o(dv,"refreshStudio");function pv(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(pv,"shrinkFrame");function uv({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=R(null),p=G(null),u=G(new Set),h=_e();return he(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let m=p.current,g=0,b,y=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async w=>{
if(!y(w))return;let v=await i(),S=y(w)?await pv(v):"";if(y(w)){if(!S){m.attempts+=1,A();return}u.current.add(r);try{await at(Cm,{id:r,png:S}),h.invalidateQueries({queryKey:[U,"games"]})}catch(K){console.
warn("[hermretro] title screen not saved:",de(K).message)}}},"capture"),A=o(()=>{let w=++g;b?.(),y(w)&&m.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(w)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,h,i]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}o(
uv,"useTitleScreen");var DN=fe(null),Tc="emulatorGame";function mv(e){let t=Ue(e,Tc);return typeof t=="string"&&t?t:null}o(mv,"pickedGame");function fv({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=G(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return he(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(fv,"useMountedGame");function Hi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Hi,"playerBackend");var Mc=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function hv({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=_e(),l=G(null),c=G(!1),d=G(null),p=Ie(),u=it().selection,h=Hi(p,u),m=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&vn(p,h.route,m),y=g||e==="checking",x=l.current,A=x&&vn(x.owner,x.route,x.revision),
w=A&&x.key===h.key,v=w||A&&x.owner===p&&x.connection===h.connection&&!!x.route!=!!h.route,S=A&&(y&&x.owner===p||(u?.route?w:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
K=b?{...h,owner:p,revision:m,frameKey:v?x.frameKey:JSON.stringify([h.key,m]),token:w?x.token:{}}:(y||e==="failed")&&S?x:null,N=b;he(()=>(l.current=K,c.current=N,()=>{c.current=!1}),[K,N]);let C=Z(Ft),
P=C==="page",k=G(null),E=Z(s?.mountedGame??DN),T=!N&&!!(K&&P&&k.current),M=!N&&!!(K&&r==="build"&&s&&(E||d.current===s));he(()=>{d.current=M?s:null},[M,s]);let B=o(()=>!!(K&&p===Ie()&&l.current?.token===
K.token&&vn(K.owner,K.route,K.revision)),"stillCurrent"),_=o(()=>Hi(p,it().selection).key===K.key,"onServingBackend"),F=o(()=>c.current&&B()&&t()&&_(),"canUseBackend"),O=o(()=>{if(!B()||!Mc(K,l.current))
return!1;let H=I.state.focusedSessionId.get()??null,$=i.getQueryData([...An,H,p.profile,p.connectionId]);return $?.routeVisit!==p.stamp||Mc(K,Hi(p,$.doctorTarget))},"metadataCurrent");return{liveOwner:C,
pageLive:P,frameRef:k,buildFrame:E,retainingEmulator:T,retainingBuild:M,canUseBackend:F,actionsReady:N,canMovePlayer:o(()=>O()&&Mc(K,Hi(p,it().selection)),"canMovePlayer"),readMetadata:o((H,$)=>Ws(H,O,
()=>$((le,V)=>{let J=Hi(p,it().selection),oe=Mc(K,J)?J.route:K.route;return oe?I.requestProfile(oe,le,V):I.request(le,V)})),"readMetadata"),canHandoff:!!(K&&h.key===K.key),playerTarget:K?.frameKey??"n\
ull",gamesProfile:K?.viaProfile??null,metadataScope:K?.key??null}}o(hv,"usePlayerContinuity");function gv({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(j,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(gv,"SettingsButton");var bv={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function xv({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=bv[n]??bv.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(j,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(xv,"UpdateChip");function yv({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=G(null);return D(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),f("header",{className:"cs-top",children:[f("\
div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(yt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:f("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(j,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:h})=>f("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:f("span",{children:[a(j,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(xv,{update:l}):null,a(gv,{onToggle:s.toggle,open:s.open})]})]})}o(yv,
"StudioNav");function wv({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(L,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(j,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Le,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Le,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(ft,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:de(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=de(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(ft,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(L,{onClick:o(()=>I.navigate(Oo),"onClic\
k"),size:"sm",variant:"default",children:[a(j,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Zh,{command:Qu})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(wv,"NotRunning");var Av="background",Pc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],vv=fe(null);function ON(e){let t=Ue(e,Av);return Pc.some(n=>n.id===t)?t:Pc[0].id}o(ON,"storedLook");function _c(e){
let t=Z(vv)??ON(e),n=ge(r=>{e.storage.set(Av,r),vv.set(r)},[]);return[t,n]}o(_c,"useLook");var Ic=new Map(lc.map(e=>[e.id,e]));function GN(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(m=>m.matches?.(l)||m.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(GN,"browserEnv");function kv({background:e,shown:t}){let n=G(null);return he(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:GN(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(kv,"BackgroundSlot");var FN=1230;function Ev({id:e}){let t=G(null),[n,r]=R(0);return he(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/FN),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(kv,{background:Ic.get(e),shown:!0})})})}o(Ev,"BackgroundPreview");function Sv({ctx:e}){let[t]=_c(e),[n,r]=R(fp),s=t==="blank"?null:n,[i,l]=R([]);he(()=>{
let d=o(()=>r(fp()),"update");return d(),jb(d)},[]),s&&!Ic.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&Ic.has(s)&&!i.includes(s)?[...i,s]:i;
return he(()=>{c!==i&&l(c)}),c.map(d=>a(kv,{background:Ic.get(d),shown:d===s},d))}o(Sv,"BackgroundLayer");var LN=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Yi({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(Yi,"row");function ct({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Yi({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(ct,"choiceR\
ow");function Qi({on:e,set:t,...n}){return ct({...n,choices:LN,current:e,choose:t})}o(Qi,"toggleRow");function Ve({run:e,...t}){return{...Yi(t),open:e??null}}o(Ve,"actionRow");function Qr({screen:e,...t}){
return{...Yi(t),screen:e}}o(Qr,"screenRow");function gn(e){return Yi(e)}o(gn,"infoRow");function Is({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?ct(
{...c,choices:s,current:i,choose:l}):{};return{...Yi(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Is,"itemRow");function bn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=_e(),d=i?.[t],p=o(async u=>{let h=await De(Tm,{key:t,value:u}).catch(m=>({ok:!1,error:Ye(m,"change this sett\
ing")}));if(!h?.ok){I.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:An})},"set");return r?
Qi({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?gn({id:t,label:n,gap:s}):Qi({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(bn,"useHermesSetting");function jN(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(jN,"shown");function zN({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Es[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(zN,"action");function UN({studio:e}){let t=bn({studio:e,setting:"hardware_enabled",label:Ss.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>Ve({id:s.id,label:Ss[s.id],...jN(s),run:zN({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(UN,"useSetupRows");var Kv={
title:"Set up",useRows:UN};function $N({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[bn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),Qr({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:Kv})]}}o($N,"useChromaticRows");var Nv={id:"chromatic",label:"Chromatic",useRows:$N};function WN({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=ts(e),l=r.flatMap(c=>c.models.map(d=>Is({id:`${c.slug}:${d}`,label:Xo(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(WN,"useModelRows");var Cv={title:"Model",useRows:WN};var qN=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function HN(e){let t=Cr(e)?[]:Br(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Rr("")},...t]}o(HN,"efforts");function YN({ctx:e,studio:t}){
let[n,r]=El(),s=ts(e),i=bn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[ct({id:"start",label:"Start with",choices:qN,current:n,choose:r}),Qr({id:"mod\
el",label:"Model",value:s.pick.model?Xo(s.pick.model):"",screen:Cv}),s.effortOpen?ct({id:"effort",label:"Effort",choices:HN(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):gn({id:"effor\
t",label:"Effort"}),s.fastOffered&&Qi({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(YN,"useGameRows");var Bv={id:"game",label:"Game",useRows:YN};function QN({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[bn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),bn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(QN,"useLabsRows");var Rv={id:"labs",label:"Labs",useRows:QN};function VN({ctx:e}){let[t,n]=_c(e);return{rows:[ct({id:"background",label:"Background",choices:Pc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(Ev,{id:t},t)})}}o(VN,"useLookRows");var Mv={id:"look",label:"Look",useRows:VN};var JN=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],XN=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],ZN=_n.map(e=>({id:e,label:ds(e)}));async function eC(e){let t=await at(Im).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){I.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Pn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(eC,"openSkinsFolder");function tC({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(tC,"SkinArt");function nC({ctx:e,studio:t}){let[n,r]=ps(e),s=be({queryKey:[U,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(qn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=gl(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[ct({id:"view",label:"View",choices:JN,current:n.view,choose:o(d=>r({view:d}),"choose")}),ct({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),ct({id:"scale",label:"Scale",choices:ZN,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),ct({id:"panel",label:"Playtest panel",choices:XN,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),Ve({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{eC(e)},"run")})],beside:a(tC,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(nC,"usePlayerRows");var Tv={id:"player",label:"Player",useRows:nC};function Ds({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=G(null);D(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Ds,"OptionsDialog");function Pv({request:e,ready:t}){let[n,r]=R("");return D(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(Pv,"useImageProvider");function Os(e){D(()=>{e&&I.notify({kind:"error",message:e})},[e])}o(Os,"useNotifyError");var Dc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function rC(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>I.navigate(ra),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Gn(t))return Ve({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=Dc.find(d=>d.id===n.routes[t.id])??Dc[0];return Is(
{...l,value:c.label,verb:c.label,choose:c===Dc[0]?s:i,choices:Dc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?Ve({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?Ve({...l,value:"Sign in",run:i}):Ve(l)}o(rC,"otherRow");function oC({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:zl(l)}));return[gn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),ct({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(oC,"chosenRows");function sC({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Ds,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(jl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(sC,"KeyDialog");function iC(){let e=qr({checks:!1}),[t,n]=R({}),r=G(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=Ul(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(h=>({...h,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Os(e.error||l.error),
l.rows?{rows:[...oC(l),...l.others.map((p,u)=>rC(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(sC,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?Ve({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):gn({id:"finding",label:"Finding image providers…"})]}}o(iC,"useImagesRows");var _v={title:"Images",useRows:iC};function aC(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Is({id:t.provider,label:t.label,value:r?`Added · ${Lp(n)}`:Lp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(aC,"providerRow");function lC(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return ct({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(lC,"\
modelRow");function cC(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&Ve({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),Ve({id:"import",label:Wl(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&Ve({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(cC,"act\
ionRows");function dC({back:e}){let t=qr({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=ql({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return Os(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>aC(s,i)),s.opts.length>0&&lC(s),...cC(s)]}:{rows:[t.error||s.error?Ve({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):gn({id:"find\
ing",label:"Finding providers…"})]}}o(dC,"useProvidersRows");var Iv={title:"Providers",useRows:dC};var pC=["loading","choose","confirm"];function uC({reset:e}){let t=o(()=>Cc(e)&&e.run(),"go");return a(Ds,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!Cc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(uC,"TypeReset");
function mC({studio:e,back:t}){let{reset:n}=e,r=G(n),s=G(!1);return r.current=n,D(()=>(n.phase==="closed"&&n.open(),()=>pC.includes(r.current.phase)&&r.current.close()),[]),D(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>ct({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Nu,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),Ve({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Ve({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(uC,{reset:n})}}o(mC,"useResetRows");var Dv={title:"Reset",useRows:mC};function fC({removal:e}){return a(Ds,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Wp})})}o(fC,"RemoveDialog");function hC({studio:e}){let t=qr({checks:!1}),n=G(null),r=qp({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=Pv({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Os(
t.error),{rows:[bn({studio:e,setting:"auto_update",label:"Auto update"}),gn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&Qr({id:"providers",label:"Model providers",gap:!0,screen:Iv}),
l&&Qr({id:"images",label:"Image generation",value:c,screen:_v}),Ve({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),Cs(s)&&Ve({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&Ve({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),Qr({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:Dv})],dialog:r.state==="confirm"&&a(fC,{removal:r})}}o(hC,"useStudioRows");var Ov={id:"studio",label:"Studio",
useRows:hC};var Gv=[Bv,Tv,Mv,Nv,Ov,Rv];var gC=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Lv(e,t=!1,n=!1){return gC.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(Lv,"footHints");function bC({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(bC,"Value");var Fv=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function jv({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=G(
null);return he(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Fv(["Enter"," "]),onKeyUp:c===
t?void 0:Fv([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(bC,{row:l})]},l.id)])})}o(jv,"OptionRows");var Oc=-1;function xC(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(xC,"nextTab");function yC({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:m,onHover:g,onLeave:b}){let{rows:y,beside:x,below:A,dialog:w,start:v=0}=e.useRows({ctx:t,studio:n,back:u}),S=y.filter(Boolean).map((E,T)=>{let M=E.screen?()=>h(E.screen):E.open,B=E.change&&
(_=>{C(T),E.change(_)});return{...E,change:B,open:M&&(()=>{C(T),M(),m()})}}),K=p?s:s==null?v:Math.max(0,S.findIndex(E=>E.id===s)),N=S[K],C=o(E=>{i(p?E:S[E]?.id),c(!0)},"point"),P=o(E=>Math.max(p?Oc:0,
Math.min(S.length-1,K+E)),"next"),k=o(E=>P(E)!==K&&C(P(E)),"move");return d.current=(E,T)=>{if(E==="Escape")u();else if(l)if(E==="ArrowUp")k(-1);else if(E==="ArrowDown")k(1);else if(E==="ArrowLeft"||E===
"ArrowRight"){let M=E==="ArrowLeft"?-1:1;K===Oc?p(M):N?.change?.(M)}else if(E==="Enter"&&T)(N?.pick??N?.open)?.();else return!1;else return E==="ArrowUp"||E==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(jv,{at:l?K:null,onHover:o((E,T)=>{C(E),g(T)},"onHover"),onLeave:o(
E=>{c(!1),b(E)},"onLeave"),onPoint:C,rows:S}),x&&a("div",{className:"cs-opt-aside",children:x}),A]}),a("div",{className:"cs-opt-foot",children:Lv(S,!!p,!l).map(([E,T])=>f("span",{children:[a("kbd",{children:E}),
T]},T))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(E=>E.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(yC,"OptionsBody");function wC({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(wC,"Title");function zv({ctx:e,studio:t,
onClose:n,tabs:r=Gv}){let[s,i]=R(r[0].id),[l,c]=R(0),[{screens:d,lit:p},u]=R({screens:[],lit:!1}),h=G(null),m=G(null),g=G(!1),b=G(!1),y=G(null),x=r.find(k=>k.id===s),A=d.at(-1);D(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((k,E)=>{i(k),c(E),v(!1)},"pick"),v=o(k=>u(E=>({...E,lit:k})),"setLit"),S=o(k=>u(E=>({...E,screens:k(E.screens)})),"setScreens"),K=o(k=>{let E=!g.current;u(T=>{let M=k(
T.screens);return M===T.screens?T:{screens:M,lit:E}})},"turn"),N=o(k=>{w(k,Oc),h.current?.focus?.({preventScroll:!0})},"switchTab"),C=A?{at:A.at,onBack:o(()=>K(k=>k.at(-1)?.key===A.key?k.slice(0,-1):k),
"onBack"),setAt:o(k=>S(E=>[...E.slice(0,-1),{...E.at(-1),at:k}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(k=>N(xC(r,s,k)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:f("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(k=>{g.current=k.detail>0},"onClickCapture"),onFocus:o(k=>{y.current=b.current?k.target:null},"onFocus"),onKeyDown:o(k=>{g.current=!1,b.current=
!1,!(k.metaKey||k.ctrlKey||k.altKey||k.shiftKey)&&m.current?.(k.key,k.target===k.currentTarget)&&(v(!0),k.preventDefault(),k.stopPropagation(),k.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(wC,{screens:d}),a(yC,{...C,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===Oc?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(k=>a("button",{"aria-selected":k.id===s,onClick:o(()=>w(k.id,0),"onClick"),role:"tab",type:"button",children:k.label},k.id))}),ctx:e,
keys:m,lit:p,onHover:o(k=>{let E=h.current?.querySelector("button:focus");E&&!k.contains(E)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(k=>{let E=k.ownerDocument.activeElement;E===y.current&&
k.contains(E)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(k=>K(E=>[...E,{...k,at:null,key:Symbol(k.title)}]),"onOpen"),setLit:v,
studio:t},A?d.map(k=>k.title).join("/"):s)]})})}o(zv,"OptionsMenu");function vC(e,t){let n=Ue(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(vC,"storedTab");function AC({page:e,shell:t}){let[n,r]=R(()=>vC(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Ne(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(AC,"TabbedPage");function Uv({page:e,shell:t}){return Array.isArray(e.tabs)?a(AC,{page:e,shell:t}):a(e.Page,{shell:t})}
o(Uv,"PageView");function $v({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=_e();D(()=>jo("games.removed",l=>{let c={queryKey:[U,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[U,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o($v,"useRemovedGames");var kC=[["new","New"],["fixed","Fixed"]];function EC({release:e,dated:t}){let n=kC.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(EC,
"Release");function Vi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(EC,{dated:t.length>1,release:n},n.version))}):null}o(
Vi,"ReleaseNotes");function Ln({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(j,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(j,{name:"close",size:16})}):null]})}o(Ln,"UpdateHead");var jn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),mr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Ji({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(j,{name:"clock",size:13}),e]}):null}o(Ji,"WaitLine");function Gc({
update:e}){return e.queued?a(L,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(L,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Gc,"UpdateButton");function Wv({update:e}){let t=G(null),{card:n,later:r}=e,s=G(r);return s.current=r,D(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Ln,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Vi,{releases:e.notes},"n"),a(Ji,{text:e.blocked},"w"),a(jn,{children:[a(L,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(mr,{},"fill"),a(Gc,{update:e},"go")]},"f")]})}):
null}o(Wv,"UpdateCard");function SC({step:e,waiting:t}){let n=t?.length?_l.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):_l;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(j,{name:"check",size:13}):s===e?a(j,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(SC,"Steps");function KC({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(KC,"Findings");var Fc=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function NC(e,t){let n={from:e.version,to:e.latest},r=a(L,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Ln,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/_l.length*100}%`}})},"bar"),a(SC,{step:e.step,waiting:e.waiting},"s"),a(jn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Ln,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[Fc(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(KC,{review:e.review},"f"):null]},"b"),a(jn,{children:[a(L,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(mr,{},"fill"),a(L,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Ln,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Fc(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
jn,{children:[r,a(mr,{},"fill"),a(L,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Ln,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Fc(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Ji,{text:e.blocked},"w"),a(jn,{children:[r,a(mr,{},"fill"),a(L,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Ln,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Fc(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(jn,{children:[a(mr,{},"fill"),a(L,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Ln,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Vi,{releases:e.
installedNotes},"n"),a(jn,{children:[f("span",{className:"cs-upd-ok",children:[a(j,{name:"check",size:13}),"Ready to use"]},"ok"),a(mr,{},"fill"),a(L,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Ln,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Vi,{releases:e.notes},"n"),e.notes.length?null:f(L,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(j,{name:"link-external",size:12})]},"new"),a(Ji,{text:e.blocked},"w"),a(jn,{children:[a(L,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(mr,{},"fill"),a(Gc,{update:e},"go")]},"f")]}}o(NC,"content");var CC='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function qv({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=G(null),c=t&&!(n==="idle"&&!e.ready);return D(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(CC)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let m=p();if(!m.length){h.preventDefault();return}let g=m.indexOf(document.activeElement),b=h.shiftKey?
g<=0?m.length-1:g-1:g===-1||g===m.length-1?0:g+1;h.preventDefault(),m[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),D(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:NC(e,s?i:null)})}):null}o(qv,"UpdateDialog");function Hv({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=G(null),[m,g]=R(0);return D(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,an(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[U,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[U]:null}catch{h.current=null}finally{l.current=!1,an(!1),g(y=>y+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),m}o(Hv,"useMaintenance");function Yv(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Yv,"parts");function Qv(e,t){let[n,r]=[Yv(e),Yv(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(Qv,"isNewer");function Bu(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Qv(r.version,t)&&(!n||!Qv(r.version,n)))}o(Bu,"releasesBetween");var Lc=30*6e4,BC=15*6e4,RC=5e3,MC=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Vv="updateLater";function Ru(e){let t=Ue(e,fn);return t&&typeof t=="\
object"?t:null}o(Ru,"pendingUpdate");function TC(e){let t=Ue(e,Wr);return t&&Ne(e,Wr,null),t&&Date.now()-Number(t.at??0)<BC?t:null}o(TC,"takeMarker");function PC(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(PC,"queuedSentence");var Mu={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Jv({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=_e(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=be({queryKey:[U,"plugin-update",p],queryFn:o(async()=>{let ae=await Gp(
d);return ae?{target:ae,row:Xx(await tn(ae,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:Lc,staleTime:Lc/2,refetchOnWindowFocus:!1,retry:!1}),
m=be({queryKey:[U,"releases"],queryFn:o(async()=>(await It(Pm,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:Lc,staleTime:Lc/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=R(()=>{let ae=TC(e);if(ae)
return{phase:ae.restart?"restart":"done",step:0,announce:!!ae.restart,restartFor:"hermes",from:ae.from??null};let Q=Ru(e);return Q?{phase:"partial",step:0,error:Q.error??null}:{phase:"idle",step:0}}),
[y,x]=R(()=>g.phase==="done"),[A,w]=R(()=>Ue(e,Vv)),v=!!t.data?.restart_needed,S=G(!1),K=G({tried:!1,after:-1}),N=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);D(()=>{g.announce&&I.notify(
{kind:"warning",message:`hermretro was updated. ${Mu.hermes} to finish loading it.`})},[]);let C=h.data?.row??null,P=h.data?.target??null,k=m.data?.ok?m.data.releases:[],E=Bu(k,u),T=E[0]?.version??null,
M=!!P&&(C?.update_available===!0||E.length>0&&!!C&&!C.pinned_sha),B=C?.update_target??null,_=!!(A&&(T&&A.version===T||B&&A.target===B||!T&&!B&&A.version===null)),F=n&&v&&!!d&&!d.linked,O=be({queryKey:[
U,"update-busy"],queryFn:o(async()=>hn(await Il(N)),"queryFn"),enabled:n&&(M&&g.phase==="idle"||g.phase==="partial"||F),refetchInterval:RC,retry:!1}),q=g.raced&&(O.dataUpdatedAt??0)>g.racedAt,z=!q&&g.
raced||(Array.isArray(O.data)?O.data:[]);D(()=>{q&&b(ae=>({...ae,raced:void 0,racedAt:void 0}))},[q]);let H=o(ae=>r?MC(ae):s||(z.length?Ks(z,ae):null),"blockedFor"),$=H("update"),le=Hv({maintain:l,running:n,
ready:M,revision:B??T,blocked:$,busy:S,phase:g.phase,enabled:!v&&t.data?.auto_update&&!d?.linked&&!C?.pinned_sha&&Array.isArray(O.data),sampledAt:O.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),V=o(
()=>{let ae={version:T,target:B};w(ae),Ne(e,Vv,ae)},"later"),J=o(async(ae={})=>{if(S.current||!P)return;if(x(!0),$){s||b(ke=>({...ke,queued:ae}));return}S.current=!0,an(!0),b({phase:"updating",step:0});
let Q=!!Ru(e),te;try{let ke=null;try{ke=await Il(N)}catch(ne){te={kind:"failed",error:`Could not reach the hermretro profile (${String(ne?.message??ne)})`}}te??=await Ol({install:P,studio:ke,options:ae,
resume:Q,busy:o(()=>hn(ke),"busy"),confirmInstallIdle:i,onStep:o(ne=>b(Ge=>({...Ge,step:ne})),"onStep"),onWaiting:o(ne=>b(Ge=>({...Ge,waiting:ne})),"onWaiting"),installed:o(()=>Ne(e,fn,{at:Date.now(),
error:null}),"installed"),refused:o(()=>Ne(e,fn,null),"refused"),remember:o(ne=>{Ne(e,fn,null),Ne(e,Wr,{...ne,from:u})},"remember")})}finally{S.current=!1,an(!1)}c.invalidateQueries({queryKey:[U]}),te.
kind==="partial"||Ru(e)&&["failed","blocked"].includes(te.kind)?(Ne(e,fn,{at:Date.now(),error:te.error??null}),b({phase:"partial",step:0,error:te.error??null})):te.kind==="updated"?b({phase:te.restart||
!te.pageRefreshed?"restart":"done",step:2,restartFor:te.restart?"hermes":"app",from:u}):te.kind==="current"?(b({phase:"idle",step:0}),x(!1),V(),I.notify({kind:"success",message:"hermretro is already u\
p to date."})):te.kind==="busy"?b(ke=>({phase:Q?"partial":"idle",step:0,error:Q?ke.error??null:null,queued:Q?!1:ae,raced:te.chats,racedAt:O.dataUpdatedAt??0})):te.kind==="review"?b({phase:"review",step:0,
review:te}):b({phase:"failed",step:0,error:te.error})},"start"),oe=o(async()=>{if(S.current)return;S.current=!0,an(!0),b({phase:"updating",step:1});let ae;try{let Q=null;try{let ue=Ie();Q=await Il(N)??
{...ue.discovery.selection,owner:ue}}catch(ue){ae={kind:"failed",error:`Could not reach the hermretro profile (${String(ue?.message??ue)})`}}let te=await Gp(d);!ae&&!te&&p&&p!==Ee&&(ae={kind:"failed",
error:`Could not reach the ${p} profile, where hermretro is installed`}),ae??=await Gl({install:te,studio:Q,busy:o(()=>hn(Q),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Ne(e,Wr,{result:"updated",restart:!1,
at:Date.now(),from:u}),"loadedNow")})}finally{S.current=!1,an(!1)}(ae.kind!=="reloaded"||!ae.pageRefreshed)&&Ne(e,Wr,null),ae.kind==="busy"?(K.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):
ae.kind==="failed"?b({phase:"partial",step:0,error:ae.error,reloadOnly:!0}):b({phase:ae.kind==="reloaded"&&ae.pageRefreshed?"done":"restart",step:2,restartFor:ae.kind==="restart"?"hermes":"app",from:u}),
c.invalidateQueries({queryKey:[U]})},"reload"),we=F&&["idle","failed"].includes(g.phase)&&Array.isArray(O.data)&&(O.dataUpdatedAt??0)>K.current.after&&!H("reload");D(()=>{v||(K.current={tried:!1,after:-1})},
[v]),D(()=>{we&&!K.current.tried&&!S.current&&(K.current={...K.current,tried:!0},oe())},[we,le]),D(()=>{g.queued&&g.phase==="idle"&&!$&&!S.current&&J(g.queued)},[g.queued,g.phase,$]);let se=g.phase,Oe=o(
()=>b(ae=>ae.phase==="done"?{phase:"idle",step:0}:ae),"finished");return{visible:se!=="idle"||M,ready:M,card:M&&se==="idle"&&!g.queued&&!y&&!_,checked:!!C,linked:!!d?.linked,phase:se,step:g.step,blocked:g.
queued&&$&&!s?PC(z,r):$,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:T,notes:E,installedNotes:g.from?Bu(k,g.from,u):k.filter(ae=>ae.
version===u),restartAdvice:Mu[g.restartFor]??Mu.hermes,open:y,setOpen:o(ae=>{x(ae),ae||Oe()},"setOpen"),start:o(()=>{J()},"start"),finish:o(()=>{g.reloadOnly?oe():J()},"finish"),agree:o(()=>{J(g.review?.
retry??{})},"agree"),cancel:o(()=>{b({phase:"idle",step:0}),x(!1)},"cancel"),later:V,whatsNew:o(()=>{e.os?.openExternal?.(rs.releases)},"whatsNew"),openPlugins:o(()=>I.navigate(Oo),"openPlugins")}}o(Jv,
"usePluginUpdate");var _C=["failed","running","done"];function Xv({reset:e}){return _C.includes(e.phase)&&[a("style",{children:Kc},"style"),a(Bc,{reset:e},"dialog")]}o(Xv,"ResetRun");function Tu(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?bl():null}}o(Tu,"pageVisit");function Zv({ctx:e}){let[t,n]=R({fast:!0,pollDoctor:!1}),
r=zp(),s=Vm({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(gi.Provider,{value:s.backend==="ok",children:a(fa.Provider,{value:s.canOpenPlayer,children:a(IC,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(Zv,"StudioPage");function IC({ctx:e,backendState:t,setPolling:n,flow:r}){let s=_e(),[i,l]=Bi(e),[{page:c,buildSelection:d,buildPending:p,buildPlayer:u,visit:h},m]=R(()=>{let ie=Ue(e,"pa\
ge","build");return Tu(Qw(ie)?ie:"build",0)}),g=ge(ie=>{m(je=>je.page==="build"&&je.visit===h?ie(je):je)},[h]),b=ge(ie=>{g(je=>je.buildSelection===ie?je:{...je,buildSelection:ie})},[g]),y=o(ie=>{g(je=>({
...je,buildPending:ie(je.buildPending)}))},"changeBuildPending"),{backend:x,canOpenPlayer:A,doctor:w,gateway:v,isCurrentGateway:S,status:K,statusKey:N}=t,C=K.isFetching||w.isFetching,P=x==="ok",k=Ri({
backend:x,doctor:w,memory:i,status:K}),E=P?K.data.via_profile??null:null;P&&(it().ambientStudio=!E&&!!K.data.profile?.is_studio);let T=G(null);(T.current===null||K.data&&!K.isFetching)&&(T.current=Ww(
K.data));let M=Vw(T.current),B=M.find(ie=>ie.id===c)??M[0],_=B.id;P&&_!==c&&m(ie=>ie.page===c?Tu(_,ie.visit+1):ie);let F=!!K.data?.hardware_enabled,O=P&&(!!w.data||w.isError),q=r.state!=="ready"&&!r.reconciling,
z=k.find(ie=>ie.id==="toolchain"),H=P&&z?.state==="todo",$=r.state==="ready"&&P,le=Ip({ctx:e,enabled:$,polling:$&&H}),V=le.data?.install?.state??null,J=!!le.data?.install?.elsewhere,oe=Jv({ctx:e,installing:le.
starting||le.busy,installError:le.updateBlock,confirmInstallIdle:le.confirmIdle,maintain:r.request,running:$,status:K}),we=mo(P?at:null),se=G(J),Oe=le.data?.install?.finished_at??null,ae=$&&V==="done"?
`${le.data?.install?.run_id??""}@${Oe??""}`:null,Q=G(null),te=G({fetching:!1,at:0,answerAt:0});D(()=>{let ie=te.current;w.isFetching&&!ie.fetching?ie.at=Date.now():!w.isFetching&&ie.fetching&&(ie.answerAt=
ie.at),ie.fetching=!!w.isFetching},[w.isFetching]),D(()=>{let ie=se.current;se.current=J,$&&ie&&!J&&w.refetch?.()},[J,$]),D(()=>{if(!ae||Q.current===ae)return;let ie=Number(Oe)*1e3||0,je=te.current,sn=je.
answerAt||Math.max(w.dataUpdatedAt??0,w.errorUpdatedAt??0),c1=w.isFetching?je.at>=ie:!!(w.data||w.isError)&&sn>=ie;Q.current=ae,(!ie||!c1)&&w.refetch?.()},[ae,w.isFetching]),D(()=>{let ie=z&&z.state!==
"done"&&z.state!=="checking",je={fast:!!ie,pollDoctor:!!ie&&J};n(sn=>sn.fast===je.fast&&sn.pollDoctor===je.pollDoctor?sn:je)},[z?.state,J]);let ue=o((ie,je=null)=>{M.some(sn=>sn.id===ie)&&(m(sn=>ie===
sn.page&&je===null?sn:Tu(ie,sn.visit+1,je)),Ne(e,"page",ie))},"go"),ke=G(ue);ke.current=ue,D(()=>Jm((ie,je)=>ke.current(ie,je)),[]),D(()=>{r.state==="arrival"&&ke.current("build","new")},[r.state]);let ne=o(
()=>dv(s,K,S),"refresh"),Ge=o(()=>{l({hardwareWanted:!0}),I.navigate(Do)},"setUpDevice"),{liveOwner:ye,pageLive:Ke,frameRef:Te,buildFrame:xe,playerTarget:dt,gamesProfile:rt,metadataScope:Bt,readMetadata:gt,
retainingEmulator:nn,retainingBuild:rn,actionsReady:Re,canUseBackend:Pe,canHandoff:Vr,canMovePlayer:on}=hv({backend:x,canOpenPlayer:A,status:K,page:_,buildPlayer:u}),pt=_==="emulator",[Rt,zn]=R(!1),Mo=String(
Z(pa).id),Gt=Rc(e),xn=Dp({canUseBackend:Pe,ready:Re,scope:Bt,onSignedIn:ne}),fr=Up(e,$p,ga(K.data?.doctorTarget?.route??null,A)),[ut,He]=R(()=>({id:mv(e),reload:0})),[Un,Jr]=R(!1),[To,hr]=R(null),[Xr,
Ut]=R(!1),gr=!!(ut.id&&ut.id!==vt),$t=Re&&gr,ee=be({queryKey:[U,"gameBuildStatus",rt,ut.id,Bt],queryFn:o(ie=>gt(ie,je=>Vl(je,ut.id)),"queryFn"),enabled:$t,refetchInterval:$t&&pt&&Ke?5e3:!1,refetchOnWindowFocus:pt&&
Ke,retry:!1}),W=ee.data?.game,{games:me,shelf:ve,demo:Me,gameList:We,catalogPick:yn,seedPlay:Gs}=lv({enabled:Re,showingGames:_==="games",usingShelf:_==="games"||_==="build"||Rt,gamesProfile:rt,metadataScope:Bt,
readMetadata:gt,selectedId:ut.id});$v({emulator:nn?ut.id:null,inline:rn?xe:null,refetchBuild:ee.refetch,refetchShelf:me.refetch,isCurrentGateway:S});let Wt=ve.isError?Ye(ve.error,"list your games"):null,
Fs=We.find(ie=>ie.id===ut.id),e1=ee.data?.code==="NO_GAME"&&!ee.isFetching&&!ee.isError,jc=gr&&(P||nn)&&e1,Xi=jc||ut.id===vt||!ut.id?Me:W?{...yn??Fs,...W}:yn??Fs??null,Mt=fv({frameRef:Ke?Te:null,target:dt,
profile:rt,selection:ut,game:Xi}),Pu=Mt?null:ee.isError?Ye(ee.error,"read the game build"):Wt;D(()=>{jc&&(He(ie=>({id:null,reload:ie.reload})),Ne(e,Tc,null))},[jc,ut.id]),D(()=>{pt&&Mt&&Jr(!0)},[pt,Mt?.
id]),D(()=>{pt&&P&&ye===null&&Yt("page")},[pt,P,ye]),D(()=>()=>En("page"),[]);let{player:br,opened:t1}=ls({id:Mt?.id??null,reload:ut.reload,game:W,queryFn:ha(Mt?.id,()=>!!Xi&&A()),enabled:(P||nn)&&Un&&
!!Mt&&Ke,canRequest:Re&&!!Xi,target:dt}),_u=G(null),zc=ss(ee.isError?null:W,br.data),n1=!!(Ke&&zc&&To!==zc),Uc=P&&!q&&(Un||pt),Ls=(Uc||nn)&&Ke&&Mt&&br.data?.url&&!br.isError&&!br.data.error?`${t1}:${br.
data.url}`:null,Zi=!!(Uc||Ls)&&Ke&&pt,Iu=rn||!P&&Zi,Po=wr({ctx:e,frameKey:Ls,frameRef:Te,onAnnotate:o(ie=>pl(e,Mt,ie,Pe),"onAnnotate"),visible:Zi&&!Rt}),r1=o(()=>ul(e,Mt,Po.snap,Pe),"ask"),$c=ee.isError?
null:W,Du=gl($c,Re&&pt&&Ke),o1=Re&&pt&&Ke&&$c?.id===Mt?.id&&Du&&!Du.thumb?$c?.id:null,s1=Zi&&Po.frame.ready&&!Po.frame.paused,i1=uv({ctx:e,frameKey:Ls,frameRef:Te,gameId:o1,playing:s1,snap:Po.snap,canUseBackend:Pe}),
Wc={ctx:e,page:_,go:ue,refresh:ne,refreshing:C,backend:x,doctor:w,gateway:v,status:K,viaProfile:E,install:le,pluginUpdate:oe,hardwareOn:F,setUpDevice:Ge,buildSelection:d,buildPending:p,buildPlayer:u,retainingBuild:rn,
changeBuildPending:y,selectBuild:b,games:ve,gameList:We,libraryError:Wt,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[U,"games"]})},"gamesChanged"),play:o(ie=>{Gs(ie),He(je=>({id:ie,reload:je.reload+
1})),Ne(e,Tc,ie),ue("emulator")},"play"),player:{game:Mt,gameError:Pu,query:br,focused:Po.focused,rebuilt:n1,capturesOpen:Xr,ask:r1,fullScreen:o(()=>{_u.current?.requestFullscreen?.()?.catch?.(()=>{})},
"fullScreen"),later:o(()=>hr(zc),"later"),reload:o(()=>He(ie=>({id:Mt.id,reload:ie.reload+1})),"reload"),refresh:o(()=>{ne(),He(ie=>({id:ie.id,reload:ie.reload+1}))},"refresh"),toggleCaptures:o(()=>Ut(
ie=>!ie),"toggleCaptures")}},qc=!q&&(P||Iu),Ou=P?null:a(wv,{backend:x,gateway:v,onRefresh:ne,refreshing:C,status:K},"off"),a1=qc?a(as.Provider,{value:{key:dt,actionsReady:Re,canUseBackend:Pe},children:a(
Uv,{page:B,shell:Wc},_)},"page"):q?a(jp,{flow:r},"first-run"):Ou,Hc=q?"cs-fr-pad":qc?B.pad??null:null,Gu=P&&O&&!q?k.find(ie=>!ie.hardware&&!ie.complete):null,l1=qc&&B.OverPlayer?a(B.OverPlayer,{shell:Wc},
"over"):null,Fu=Uc||Ls?Ke?a(Dr,{ctx:e,frameKey:Ls,frameRef:Te,game:Mt,gameError:Pu,onLoad:i1,player:br,ready:Po.frame.ready,stageRef:_u,visible:Zi,over:l1},"player"):pt?a(is,{onBring:o(()=>Yt("page"),
"onBring"),where:"Playing beside the chat"},"player"):null:null;return a($u,{className:"h-full",style:{height:"100%"},children:f("div",{className:"cs-page","data-page":_,"data-first-run-handoff":r.arrived||
void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${av.hermes}")`,"--cs-cart":we?`url("${we.cart}")`:void 0},children:[a(cc,{},"style"),!q&&a(Wv,{update:oe},
"update-card"),!q&&a(qv,{update:oe},"update-dialog"),a(Xv,{reset:Gt},"reset-run"),q?null:a(yv,{nav:{page:_,playing:!!(Fu&&Mt&&br.data?.url)},onGo:o(ie=>{zn(!1),ue(ie)},"onGo"),onRefresh:ne,options:{open:Rt,
toggle:o(()=>zn(ie=>!ie),"toggle")},pages:M,update:oe,viaProfile:E},"nav"),f("div",{className:["cs-pad",Hc,!q&&Rt?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(Sv,{ctx:e},"background"),!q&&
Rt?a(zv,{ctx:e,onClose:o(()=>zn(!1),"onClose"),studio:{games:We,read:gt,ready:Re,scope:Bt,status:K.data,statusKey:N,steps:k,updateSetup:l,deviceSoftware:fr,reset:Gt}},Mo):null,Gu?a(Op,{step:Gu,profile:K.
data?.profile,signIn:xn},"repair"):null,a1,q?null:Fu,!q&&Hc&&Vr&&Xi&&B.BelowPlayer?a(B.BelowPlayer,{shell:Wc,canMovePlayer:on},"side"):null,!q&&Iu?Ou:null,Hc?null:a(eg,{ctx:e},"foot")]},"pad")]})})}o(
IC,"StudioContents");var Ete={id:U,name:"hermretro",register(e){Qm(e),Jw(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(sv,{ctx:e}),"render")}),e.registerMany([{id:"page",area:zu,data:{
path:Io},render:o(()=>a(Zv,{ctx:e}),"render")},{id:"nav",area:qu,order:60,data:{codicon:"game",label:"HermRetro",path:Io}},{id:"open",area:ju,data:{id:`${U}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>I.navigate(Io),"run")}}])}};export{Ete as default};
