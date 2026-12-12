/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 a4b6173667390957d5b6a79a3682aa73a80911fe3ff9559e7d2d9800877fd007
 * body: sha256 fdbd1161b12f62cc63bcf1f4eee7c4e76f783141413d08f8877f13decb30f38a
 */
var m1=Object.defineProperty;var o=(e,t)=>m1(e,"name",{value:t,configurable:!0});import{atom as me,Button as F,Codicon as L,CopyButton as na,Dialog as Rt,DialogContent as Mt,DialogFooter as Tt,DialogHeader as ft,DialogTitle as ht,host as I,Input as ra,ListRow as ju,MessageTextContent as Us,
PALETTE_AREA as zu,randomUuid as Zr,ROUTES_AREA as Uu,SandboxedFrame as $u,ScrollArea as Wu,SegmentedControl as qu,SIDEBAR_NAV_AREA as Hu,Tip as gt,useQuery as be,useQueryClient as Te,useTheme as Yu,useValue as Z}from"@hermes/plugin-sdk";
import{createContext as Ut,memo as br,useCallback as he,useContext as je,useEffect as D,useId as Io,useLayoutEffect as fe,useMemo as le,useRef as G,useState as M,useSyncExternalStore as Qu}from"react";
import{jsx as a,jsxs as f}from"react/jsx-runtime";var U="hermretro",Do="/hermretro",wt="demo",oa={id:wt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ke="hermretro",Vu=`hermes plugins enable ${U}`,Oo=`/settings?tab=plugins&agent=${U}&profi\
le=${ke}`,sa="/settings?tab=providers",Go=`/capabilities?tab=plugins&plugin=${U}`,re="HermRetro";var pe=Object.freeze({asset:`plugin.${U}.asset`,asset_info:`plugin.${U}.asset_info`,asset_restore:`plugin.${U}.asset_restore`,assets:`plugin.${U}.assets`,benchmark:`plugin.${U}.benchmark`,benchmark_batch_delete:`\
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
aude_sign_in`,studio_profile:`plugin.${U}.studio_profile`}),Ju=pe.asset,Xu=pe.asset_info,ia=pe.asset_restore,Zu=pe.assets,em=pe.benchmark,tm=pe.benchmark_batch_delete,nm=pe.benchmark_compare,rm=pe.benchmark_cover,
om=pe.benchmark_export,sm=pe.benchmark_keep,im=pe.benchmark_lineup_delete,am=pe.benchmark_lineup_save,lm=pe.benchmark_play,cm=pe.benchmark_prompt_delete,dm=pe.benchmark_prompt_save,pm=pe.benchmark_rate,
um=pe.benchmark_run,aa=pe.benchmark_run_start,mm=pe.benchmark_run_stop,fm=pe.benchmark_runs,hm=pe.benchmark_setup_save,gm=pe.benchmark_timeline,Qc=pe.benchmark_transcript,bm=pe.build,xm=pe.build_restore,
ym=pe.builds,wm=pe.capture_image,vm=pe.captures,Am=pe.device_install,$s=pe.doctor,jn=pe.first_run,km=pe.game_build_status,Ws=pe.game_delete,Em=pe.game_go_back,Sm=pe.game_image,Km=pe.game_inspect,Nm=pe.
game_install,Cm=pe.game_jobs,Bm=pe.game_thumb,Vc=pe.game_update,Rm=pe.game_updates,Mm=pe.games,zn=pe.install,Tm=pe.page_art,Un=pe.player,Pm=pe.plugin_setting,la=pe.presentations,_m=pe.releases,qs=pe.remove_tools,
Im=pe.reset,Jc=pe.reset_plan,Dm=pe.skins_folder,vt=pe.status,Om=pe.studio_claude_sign_in,ca=pe.studio_profile;var eo,f1=0,da,$t=me(0),Fo=new Map,$n=new Map;function Gm(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Gm,"newDiscovery");function Lo(){try{return I.state.
profile?.get?.()??null}catch{return null}}o(Lo,"activeProfile");var jo=o(()=>I.activeConnectionId?.()??I.state.connectionId?.get()??null,"ambientConnection");function Pe(){let e=jo(),t=Lo();if(eo?.connectionId!==
e||eo?.profile!==t){let n=eo,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?Fo.set(n.key,s):Fo.delete(n.key)}eo={connectionId:e,profile:t,
key:r,id:++f1,stamp:Symbol(),discovery:Gm(Fo.get(r))},n&&da?.(n)}return eo}o(Pe,"routingVisit");var ma={get:Pe,listen(e){let t=I.state.connectionId?.listen?.(e),n=I.state.profile?.listen?.(e);return()=>{
t?.(),n?.()}}};function Fm(e,t){da=t;let n=I.state.connectionId?.listen?.(Pe),r=I.state.profile?.listen?.(Pe);e.onDispose?.(()=>{n?.(),r?.();let s=eo;eo=void 0,da=void 0,Fo.clear();for(let{pending:i}of $n.
values())for(let l of i)l();$n.clear(),s&&t(s)})}o(Fm,"watchRouting");var st=o(()=>Pe().discovery,"currentRouting");function Lm({owner:e=Pe(),rescan:t=!1}={}){if(e!==Pe())return null;let{ambientStudio:n,
scannedAt:r}=e.discovery;return e.discovery=Gm(null,t?0:r,n),da?.(e),e.discovery}o(Lm,"forgetRoute");var Xc=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),pa=o((e,t)=>Xc(t?.connectionId??e.connectionId,
We(t)??e.profile),"targetRouteKey"),ua=o((e,t)=>($n.get(e)?.deletedAt??0)>t,"deletedAfter"),yn=o((e,t,n=0)=>!ua(pa(e,t),n),"routeStillPresent");async function Zc(e,t,n={},r,s=$t.get()){let i=pa(e,t),l=o(
()=>!ua(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=$n.get(i)??{deletedAt:0,pending:new Set};$n.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.add(p);let u;
try{let h=t?I.requestProfile(t,vt,n,r):I.request(vt,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&$n.get(i)===c&&$n.delete(i)}return{
data:u,stillPresent:l,revision:s}}o(Zc,"readRouteStatus");function jm(e,t){let n=Pe(),r=Xc(t?.connectionId??e.connectionId,We(t)??ke),s=$n.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=$t.get()+1,
$n.set(r,s);let i=o((c,d)=>c?.route&&Xc(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Fo)i(d)&&Fo.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=
0;for(let c of s.pending)c();$t.set(s.deletedAt)}o(jm,"forgetDeletedStudio");var xn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. \
Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function pt(){let{selection:e,ambientStudio:t}=st();return e?.profile===ke?e:t||Lo()===ke?{route:null,profile:null}:null}o(pt,"studi\
oTarget");var zm=3e4;function We(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}o(We,"routeProfile");async function h1(e,t){if(typeof I.profileRoutes!="function"||typeof I.requestProfile!=
"function")return[];let n=await I.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(s=>+(We(s)===ke)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(
i)-r(s))}o(h1,"profileRoutes");async function*Um(e,t,n){let r=$t.get(),s=new Set;for(;t();){let i=$t.get(),l=await h1(e,t),c=n?l.filter(d=>We(d)===ke):l.filter(d=>(d?.profile??We(d))!==e.profile||e.connectionId&&
d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;let p=pa(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await Zc(e,d,{},void 0,r),m=n?u?.ok&&u.profile?.is_studio:
u&&typeof u=="object"&&"ok"in u;h()&&m&&(yield{data:u,route:d,profile:We(d),stillPresent:h,revision:r})}catch{}if(n&&!ua(p,r))return}}if(!c.some(d=>ua(pa(e,d),i)))return}}o(Um,"probeRoutes");async function ed(e){
let{value:t}=await e.next();if(!t)return null;let n;return{...t,resume:o(()=>n??=ed(e),"resume")}}o(ed,"nextCandidate");function $m(e,t){return ed(Um(e,t,!1))}o($m,"findRoute");function Wm(e,t){return ed(
Um(e,t,!0))}o(Wm,"readStudioRoute");var ga=Ut(()=>!0);function ce(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ce,"describeRequestError");var qm=me(
null);function Ym(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Lo(),connectionId:jo()}}o(Ym,"backendTarget");async function td(e,t,n,r,s=null,i=null){let l=Ym(
s,i);return t===vt?{...await Zc(e,s,n,r),profile:i,target:l}:{data:s?await I.requestProfile(s,t,n,r):await I.request(t,n,r),profile:i,target:l}}o(td,"requestBackend");function Pt(e,t={},n){let r=Pe(),
s=r.discovery;return Qm(r,s,()=>st()===s,e,t,n)}o(Pt,"callBackend");function Hm(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Hm,"keepFallbackProbe");async function g1(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<zm)return;t.scannedAt=Date.now(),Hm(t,$m(e,()=>st()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
Hm(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(g1,"discoverFallback");async function Qm(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
ke)try{return await td(e,r,s,i,l.route,l.profile)}catch(d){if(!ce(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await td(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===vt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ce(d).notLoaded||!n()||!t.selection?.route&&(await g1(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await td(e,r,s,i,p.route,p.profile)}catch(u){throw ce(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Qm,"callDiscoveredBackend");async function b1(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Qm(e,t,n,vt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==ke){
let p=t.adoption??={first:Wm(e,()=>st()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==ke&&(t.scan=null,t.selection={route:u.route,profile:ke}),t.selection.route===u.route))return{data:{...u.data,via_profile:ke,doctorTarget:Ym(u.
route,ke)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(b1,"fetchStatus");var wn=[U,"status"],
to=[U,"doctor"],fa;function nd(e,t){return!t?.doctorTarget||yn(e,t.doctorTarget.route,t.routeRevision)}o(nd,"statusTargetPresent");function rd(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&
t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(rd,"statusMatchesSelection");function Vm(e){
Fm(e,n=>{fa?.cancelQueries({queryKey:wn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})});let t=$t.listen(()=>{fa?.invalidateQueries({queryKey:wn,predicate:o(({queryKey:n,
state:r})=>!nd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})});e.onDispose?.(()=>{t(),fa=void 0})}o(Vm,"startBackend");function ha({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(ha,"cancelQuery");async function x1(e,t,n){let r=Pe();if(r.profile!==t||r.connectionId!==n)return ha(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>st()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await b1(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?{...d.data,routeVisit:r.stamp,routeRevision:d.revision}:d.data}return null}o(x1,"fetchStatusForQuery");async function Hs(e,t,n){if(!t())return ha(e),null;try{let r=await n();return t()?
r:null}finally{t()||ha(e)}}o(Hs,"fetchWhileCurrent");async function y1(e,t){if(e?.route)return I.requestProfile(e.route,$s,{},6e4);if(!e)throw new Error("The toolchain profile is unavailable.");return Hs(
t,()=>e.profile===Lo()&&e.connectionId===jo(),()=>I.request($s,{},6e4))}o(y1,"fetchDoctor");function od(e,t=Lo()){let n=e?.doctorTarget;return{queryKey:[...to,n?.profile??e?.via_profile??e?.profile?.name??
t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>y1(n,r),"queryFn"),staleTime:o(r=>r.state.status==="success"&&r.state.data?.ok&&r.state.data.missing_required?.
length===0?6e4:0,"staleTime"),retry:!1}}o(od,"doctorQueryOptions");function w1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),"settled"),s=e.getQueryCache().findAll({queryKey:wn}).
filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(w1,"lastStatus");function Jm({fast:e,pollDoctor:t,enabled:n=!0}){let r=Te();
D(()=>{fa=r},[r]);let s=Z(I.state.gateway);Z(I.state.connectionId??qm),Z(I.state.profile??qm),Z($t);let i=Pe(),{connectionId:l,profile:c}=i,d=Z(I.state.focusedSessionId),p=s==="open",u=o(()=>i===Pe(),
"isCurrentGateway"),h=[...wn,d??null,c,l],m=be({queryKey:h,queryFn:o(K=>x1(K,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,placeholderData:o(()=>w1(r,c,l),"placeholderData"),retry:!1}),
g=m.data,b=!!g?.ok,y=g?.doctorTarget,x=o(()=>u()&&n&&p&&b&&!m.isError&&nd(i,g)&&(!y||rd(i,y)&&(g.routeVisit===i.stamp||!!y.route)),"canOpenPlayer"),E=!!(y&&nd(i,g)&&(y.route||y.connectionId===l&&y.profile===
c)),w=be({...od(m.data,c),enabled:n&&p&&b&&!m.isError&&E,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),v="checking";return p?m.isError?v=ce(m.error).notLoaded?"unavailable":
"failed":m.data&&!m.data.ok?v="error":b&&(v="ok"):v="offline",{backend:v,canOpenPlayer:x,connected:p,doctor:w,gateway:s,isCurrentGateway:u,status:m,statusKey:h}}o(Jm,"useBackend");async function it(e,t={},n){
let r=st().selection?.route;return r?I.requestProfile(r,e,t,n):I.request(e,t,n)}o(it,"callStudio");function ba(e,t){let n=Pe();return r=>n!==Pe()||!t()?(ha(r),null):it(Un,{id:e},3e4)}o(ba,"studioPlaye\
rRequest");async function sd(e=it,{catalog:t=!1}={}){let n=await e(Mm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.games))throw new Error(n?.error||"The games list could not\
 be read.");return n}o(sd,"readGamesShelf");async function De(e,t={},n){let r=pt();if(!r)throw new xn;return r.route?I.requestProfile(r.route,e,t,n):I.request(e,t,n)}o(De,"callStudioOnly");function Ye(e,t){
let{message:n,notLoaded:r}=ce(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}o(Ye,"studioError");function ze(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(ze,"stored");function Se(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Se,"remember");function v1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(v1,"createEv\
ents");var Ys=v1(),zo=o((e,t)=>Ys.on(e,t),"on"),Wn=o((e,t)=>Ys.emit(e,t),"emit");var Qs=null;function Xm(e){return Qs=e,()=>{Qs===e&&(Qs=null)}}o(Xm,"lendGo");async function ad(e,t){try{return await I.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(ad,"insertText");
async function A1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await ad(t,n))return!0}return!1}o(A1,"insertWhenMount\
ed");function xa(e,t){return{target:{profile:e?ke:null,chatRoute:e},canUseBackend:t}}o(xa,"studioChat");var id=o(()=>I.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function ld(e,t,{
fresh:n=!1,target:r=pt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);I.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await ad(null,t)){id();return}if(!s())return;
let c=I.state.focusedSessionId.get();if(c&&await ad(c,t)){id();return}}if(!s())return;if(typeof I.newChat=="function")try{if(await(i?I.newChat(r.chatRoute??i):I.newChat()),await A1(e,"new",t,s)){id();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);I.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(ld,"sendPromptToChat");var At=o(e=>!!e&&e.id!==wt&&e.source!==!0,"chatless");function vn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
wt)return n?ld(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!At(t)){if(n&&Wn("games.chatPromptRequested",{game:t,prompt:n}),Qs){Qs("build",t.id);return}Se(e,"page","build")&&Se(e,"buildSelected",t.id),I.
navigate(Do)}}}o(vn,"openGameChat");var Zm=`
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
`;var ef=`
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
`;var tf=`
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
`;var nf=`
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
`;var cd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},X="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Qe="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var rf="96px",of=`
/* --cs-at-ground comes from the platformer background */
.cs-b-attract > .cs-b-shelf, .cs-b-attract > .cs-b-shelf-probe { position: absolute; }
.cs-b-shelf-probe { height: 0; width: 0; }
.cs-b-attract { --cs-b-cap: 38px; }
/* the cartridges' bottoms on the ground's top; their captions hang below it, over the ground, at a fixed height */
.cs-b-shelf { align-items: flex-end; bottom: calc(var(--cs-at-ground, ${rf}) - var(--cs-b-cap)); display: flex; gap: 26px; left: 50%; pointer-events: none; transform: translateX(-50%); }
.cs-b-attract:has(> .cs-b-shelf) .cs-b-new { padding-bottom: calc(var(--cs-at-ground, ${rf}) + 140px); }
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
`;function ya(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(ya,"backgroundOf");var k1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,E1=/^#[0-9a-f]{6}$/i;var xr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Vs=o(e=>typeof e=="string"&&e.length<=4e6&&k1.test(e)?e:"","cleanImage"),sf=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&E1.test(t)):null,"cleanColors");function af(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[xr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:xr(
n,600)]))}o(af,"cleanMetadata");function S1(e,t){let n=sf(e?.colors),r=sf(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:xr(e?.id,200),name:xr(e?.name,120),role:xr(e?.role,40),
metadata:af(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Vs(e?.image)}}o(S1,"cleanMark");var dd=o(e=>Array.isArray(e)?e.slice(0,20).map(S1).filter(t=>t.id):[],"cleanMarks");function lf(e){
return{target:{name:xr(e?.target?.name,120),role:xr(e?.target?.role,40),metadata:af(e?.target?.metadata)},note:xr(e?.note,2e3),image:Vs(e?.image)}}o(lf,"cleanNote");var Ot=me(null),wa=new Set,Js=new Map;function va(e,t=()=>{}){let n=[...wa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(va,"afterSaves");var Wt=o((e,t=()=>{})=>{if(Ot.get()!==e&&!Js.has(e)){let n=o(s=>()=>{Js.delete(e),s()},
"settled"),r=va(n(()=>Ot.set(e)),n(t));r&&Js.set(e,r)}},"claimLive"),An=o(e=>{Js.get(e)?.(),Js.delete(e),Ot.get()===e&&Ot.set(null)},"releaseLive"),Uo=o((e,t)=>Ot.get()===e?va(t):t(),"leaveLive");var et=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),qt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks-taken",FLUSHED:"\
flushed"}),_2=Object.freeze(["full","screen","device"]),I2=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),pd=160,cf=144,df=850/1440,pf=.621177;var N1=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","z","Z","x","X","Enter","p","P"]),C1="input, textarea, select, [contenteditable]",B1="button, a[href], [role=button], [role=tab], [role=r\
adio], [role=menuitem], [role=menuitemradio]",R1="[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",uf=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),M1=2500;function T1(e){
let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||"#3d7bff",background:ya(e.parentElement,getComputedStyle).css,ink:t.color}}o(T1,"appColours");function P1({accent:e,background:t,
ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cgv-background:${t}!important;--cgv-ink:${n}!important}`}o(P1,"themeCss");function ud(e){let t=e.target;return!N1.has(e.key)||e.metaKey||
e.ctrlKey||e.altKey||t?.closest?.(C1)?!1:e.key==="Enter"?!t?.closest?.(B1):!e.key.startsWith("Arrow")||!t?.closest?.(R1)}o(ud,"forwardsGameKey");function yr({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,
scopeRef:s=null,frameKey:i=null}){let[l,c]=M(!1),[d,p]=M(uf),[u,h]=M([]),m=G(new Map),g=G(0),b=G({}),y=G(!s),x=G(!1),E=G(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let w=he(R=>{try{t.current?.
contentWindow?.postMessage(R,"*")}catch{}},[]),v=he((R,_={})=>w({cs:"cmd",..._,type:R}),[]),K=he(()=>v(b.current.visible?et.RELEASE:et.HOLD),[]),S=G(""),N=he(R=>{let _=t.current?P1(T1(t.current)):"";_&&
!(R&&_===S.current)&&(S.current=_,v(et.THEME,{css:_}))},[]),T=he(()=>{for(let[R,_]of E.current)v(et.KEY,{key:R,code:_,down:!1});E.current.clear()},[]),C=he(()=>{p(uf),h([]),E.current.clear(),x.current=
!1;for(let R of m.current.values())R();m.current.clear()},[]);D(C,[i,C]),D(()=>{if(!s)return;let R=o(_=>{y.current=!!(s.current&&_.target&&s.current.contains(_.target)),y.current||T()},"arm");return window.
addEventListener("pointerdown",R,!0),window.addEventListener("focusin",R,!0),()=>{window.removeEventListener("pointerdown",R,!0),window.removeEventListener("focusin",R,!0)}},[]);let A=he((R,_,j=M1)=>new Promise(
O=>{let $=++g.current;m.current.set($,(z=_)=>O(z)),v(R,{id:$}),e.setTimeout(()=>{m.current.has($)&&(m.current.delete($),O(_))},j)}),[]);D(()=>{let R=o((O,$)=>{let z=m.current.get(O);z&&(m.current.delete(
O),z($))},"answer"),_={[qt.LISTENING]:O=>{C(),x.current=O.saves===!0,K(),N(!1)},[qt.FOCUS]:O=>c(!!O.value),[qt.SNAP]:O=>R(O.id,Vs(O.url)),[qt.STATE]:O=>{N(!1),p({key:b.current.frameKey,ready:!0,paused:!!O.
paused,muted:!!O.muted,annotating:!!O.annotating,recording:!!O.recording})},[qt.MARKS]:O=>h(dd(O.marks)),[qt.TAKEN]:O=>R(O.id,{image:Vs(O.image),marks:dd(O.marks)}),[qt.FLUSHED]:O=>R(O.id,O.kept===!0),
[qt.NOTE]:O=>{b.current.onAnnotate?.(lf(O))},[qt.LOG]:O=>O.level==="error"&&console.warn("[Chromatic player]",String(O.text??"").slice(0,500))},j=o(O=>{let $=t.current,z=O.data;$&&O.source===$.contentWindow&&
z&&typeof z=="object"&&_[z.cs]?.(z)},"onMessage");return window.addEventListener("message",j),()=>window.removeEventListener("message",j)},[]),D(()=>{if(!n)return;let R=o(_=>{let j=_.type==="keydown";
if(!j&&E.current.has(_.key)){E.current.delete(_.key),v(et.KEY,{key:_.key,code:_.code,down:!1});return}!t.current||!y.current||!ud(_)||(_.preventDefault(),_.repeat||(j&&E.current.set(_.key,_.code),v(et.
KEY,{key:_.key,code:_.code,down:j})))},"forward");return window.addEventListener("keydown",R),window.addEventListener("keyup",R),window.addEventListener("blur",T),()=>{window.removeEventListener("keyd\
own",R),window.removeEventListener("keyup",R),window.removeEventListener("blur",T),T()}},[n]),D(()=>{if(typeof MutationObserver!="function")return;let R=new MutationObserver(()=>N(!0));return R.observe(
document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>R.disconnect()},[]),D(K,[n,i]),D(()=>{let R=o(()=>x.current?{kept:A(et.FLUSH,!1),
resume:o(()=>v(et.RESUME),"resume")}:null,"save");return wa.add(R),()=>wa.delete(R)},[]);let k=he(R=>v(et.PRESS,{action:R}),[]),B=he(()=>A(et.SNAP,""),[]),P=he(()=>A(et.MARKS_TAKE,null,1e4),[]);return{
focused:l,frame:{...d,ready:d.ready&&d.key===i,press:k},marks:u,snap:B,send:v,press:k,takeMarks:P}}o(yr,"usePlayerBridge");var md=me(!1);function kt(){return!!md.get()}o(kt,"isUpdating");function Aa(){return!!Z(md)}o(Aa,"useUpdating");function on(e){md.set(!!e)}o(on,"setUpdating");var sn="hermretro is updating. You can st\
art again in a moment.";var wr=o(e=>e.key??e.path,"attachmentKey");function fd(e,t){let n=new Set(e.map(wr));return[...e,...t.filter(r=>!n.has(wr(r)))]}o(fd,"mergeAttachments");var mf=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var Xs="chromatic_present_game",no="chromatic_rom_build",ff=new Set([no,"chromatic_web_preview"]),ka="chromatic_build_report",vr="delegate_task";var Ea=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],gd="async_delegation_complete",_1=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ge=o(e=>typeof e=="string"?e:"","text"),an=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),qn=o((e,t=220)=>{let n=Ge(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Zs(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Zs,"helperStatus");var gf=o(e=>e.status!=="working","settled");function I1(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(I1,"withTail");
function D1(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(D1,"activityOf");function bf(e={},t,n=Date.now()){let r=t.payload??{},s=Ge(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&gf(i))return e;let c=t.type==="subagent.complete",d=c?Zs(Ge(r.status),!0):
"working",p=t.type==="subagent.tool"&&Ge(r.tool_name)?{name:r.tool_name,text:qn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&qn(r.text)?{text:qn(r.
text)}:null,h=an(r.duration_seconds),m={id:s,parentId:Ge(r.parent_id)||i?.parentId||null,depth:an(r.depth)??i?.depth??1,goal:Ge(r.goal)||i?.goal||"",model:Ge(r.model)||i?.model||null,delegationId:Ge(r.
delegation_id)||i?.delegationId||null,childSession:Ge(r.child_session_id)||i?.childSession||null,taskIndex:an(r.task_index)??i?.taskIndex??0,taskCount:an(r.task_count)??i?.taskCount??1,status:d,activity:D1(
i?.activity??null,t.type,p,u),tail:p?I1(i?.tail??[],p):i?.tail??[],summary:c&&qn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:m},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}o(bf,"reduceHelpers");function xf(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Ge(s?.subagent_id),l=r[i];
if(!i||l&&gf(l))continue;let c=Zs(Ge(s.status)),d=an(s.started_at),p=Ge(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Ge(s.parent_id)||l?.parentId||null,depth:an(s.depth)??l?.depth??1,goal:Ge(s.goal)||l?.goal||"",model:Ge(s.model)||l?.model||null,delegationId:Ge(s.delegation_id)||l?.delegationId||null,childSession:Ge(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(xf,"rosterHelpers");function hf(e,t){return{
index:an(e.task_index)??t,status:Zs(Ge(e.status)||(e.error?"failed":"completed"),!0),summary:qn(e.summary||e.error,400)||null,duration:an(e.duration_seconds),subagentId:Ge(e.subagent_id)||null,model:Ge(
e.model)||null}}o(hf,"outcomeOf");var hd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function yf(e){if(!e||typeof e!="object")return null;let t=hd(e.results),n=Ge(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>qn(d,400)):[],s=hd(e.refused).map(hf),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ge(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:hd(e.units).
map(d=>({delegationId:Ge(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>an(p)!=null):[]})),results:t.map(hf)}}o(yf,"delegationOf");var O1={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},G1=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,F1=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function L1(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(L1,"metadataOf");function j1(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(F1)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Zs(l[2],!0),summary:qn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Zs(t,!0),summary:qn(
r,400)||null,duration:s?Number(s):null}]:[]}o(j1,"noticeTasks");function Sa(e){return e?.display_kind?e.display_kind===gd:_1.test(Ge(e?.text??e?.content))}o(Sa,"isHelperNotice");function Ka(e,t=Ge(e?.
text)||Ge(e?.content)){let n=L1(e),r=Ge(e?.display_text)||Ge(n.display_text),s=G1.exec(r.trim()),i=j1(t),l=an(n.task_count)??(i.length||1),d=(an(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?O1[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Ge(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:qn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Ka,"helperNotice");function Na(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Na,"noticesOf");function Ca(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Ca,"noticedTask");var z1=new Set(["added","changed","removed"]),U1=new Set(["passed","failed","not run","blocked","needs review"]),$1=100,W1=9,q1=160,kn=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),ei=o((e,t,n)=>Array.isArray(e)?e.map(r=>kn(r,n)).filter(Boolean).slice(0,t):[],"lines");function bd(e,t,n=null){let r=kn(e,q1);return r?{reason:r,notVerified:ei(t,8,300),notCurrent:kn(n,300)}:null}
o(bd,"normalizeUnfinished");function xd(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(xd,"mergeUnfinished");function yd(e){if(!e||typeof e!="object")return null;let t=kn(e.title,60),n=kn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:kn(s?.id,W1),text:kn(s?.text,100),result:U1.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,$1);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:z1.has(s?.kind)?s.kind:"changed",text:kn(s?.text,140),asset:kn(s?.asset,4096)})).filter(s=>s.text).slice(0,8),tested:ei(e.tested,6,100),untested:ei(e.untested,6,100),checks:r,difficulty:kn(e.difficulty,
240),notes:ei(e.notes,3,200),suggestions:ei(e.suggestions,4,60),unfinished:bd(e.unfinished,e.notVerified)}}o(yd,"normalizeReport");var ti=o(e=>`${e.id} · ${e.text}`,"checkLine");function wf(e){let t=e?.
checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(ti)],failed:t.filter(r=>r.result==="failed").map(ti),untested:[...e?.untested??[],...t.
filter(r=>!n.has(r.result)).map(r=>`${ti(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(wf,"reportLines");var $o=o((e,t)=>String(e??"")===ka?yd(t):null,"reportOf");function ln(e){if(e&&typeof e=="object")return e._multimodal?ln(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(ln,"toolResultObject");function Af(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Af,"toolBuildRef");function kf(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(kf,"jsonValue");function vf(e){let t=kf(e);return t&&typeof t=="object"?t:null}o(vf,"callArgs");function Ht(e,t,n){let r=vf(n);if(t==="to\
ol_call"){let s=kf(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:vf(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(Ht,"unwrapCalls");function Ba(e){let t=ln(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Ba,"toolFailed");function H1(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(H1,
"engineError");var Y1=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],Q1=16;function ro(e){
if(!e||typeof e!="object")return null;let t={};for(let n of Y1){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,Q1).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(ro,"stepArgs");function Ra(e,t,n=!0){let r=ln(t),s=n&&e===no?Af(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===ka&&i.ok===!0?yd(i.report):null,
u=String(e??"")===Xs&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===vr?yf(i):null;return{error:(c(i.error)??H1(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?bd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}o(Ra,"stepInfo");function Hn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Hn,"withInfo");var Ma=me(null),Wo=me({});function Sf({gameId:e,...t}){Wo.set({...Wo.get(),[e]:t})}o(Sf,"notePresented");var wd=o(()=>Ma.get(),"buildShowing"),Ar=me({});function qo(e,t){let n=Ar.get();Ar.set({...n,[e]:{
seq:(n[e]?.seq??0)+1,text:t}})}o(qo,"injectBuildDraft");var Ke=me({}),Ta=o(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),kr=me(new Set),Yt=new Map,ni=o(e=>Yt.
has(e),"isBuildSession"),Ef=new Map,Kf=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating",
"tool.start","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...Ea],Ho=me(null),Pa=o((e,{key:t,id:n,
origin:r})=>Ho.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),_a=o(()=>Ho.set(null),"closeHelperPanel"),Nf=o(()=>typeof Zr=="function"?Zr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.
random().toString(16).slice(2)}`,"newId");async function vd(){let e=pt()?.route;if(!e||typeof I.retainProfile!="function")return;let t=We(e)??"default";if(!Ef.has(t))try{Ef.set(t,await I.retainProfile(
e,{spawnPriority:"foreground"}))}catch(n){console.warn("[hermretro] could not keep the studio profile connection open:",ce(n).message)}}o(vd,"retainChatRoute");async function Ue(e,t={},n){let r=pt();if(!r)
throw new xn;let{route:s}=r;return s?I.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):I.request(e,t,n)}o(Ue,"chatRequest");function Cf(e=[]){let t=new Set(e);for(let[n,r]of Yt)t.has(r)&&Yt.delete(
n);for(let n of t)Ke.get()[n]&&Ee(n,r=>({...r,runtime:null,opening:!1,busy:!1,missing:!0,deleted:!0}))}o(Cf,"forgetDeletedChats");function Ee(e,t){let n=Ke.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ke.set({...n,[e]:s})}o(Ee,"patchChat");var Ad=new Set(["openai-codex","openai-api"]),Yo=o((e,t)=>Ad.has(e)&&t?.fast===!0,"hasFastMode"),Ia=o((e,t)=>({model:t.model,provider:t.provider,...e&&!Yo(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e"),Bf=new Map;async function Da(e,t){let n=Ke.get()[e];return n?.runtime?(Ee(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Yn(e)):{ok:!1}}o(Da,"pickBuildModel");async function Yn(e,{
confirmed:t=!1}={}){let n=Ke.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Ee(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await Ue("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Ee(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Ee(e,c=>Hn(c,{model:r.model,provider:r.provider}))}r.effort&&(await Ue("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),Ee(e,l=>Hn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await Ue("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),Ee(e,l=>Hn(l,{fast:s}))),Ee(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Ke.get()[e];return i?.heldPick&&!i.busy&&Yn(e),{ok:!0}}catch(s){
let{message:i}=ce(s);return Bf.set(e,Date.now()),Ee(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),I.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(Yn,"applyB\
uildPick");async function Rf(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ke.get()[e];if((Bf.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await Yn(e)}return{ok:!0}}o(Rf,"settleBuildPick");function Mf(e){Ee(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Mf,"cancelBuildPick");var V1=200;function J1(e){let t=Na(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===vr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Ca(t,
s,i)))}))}o(J1,"helpersMayRun");async function Tf(e){let t=Ke.get()[e];if(!(!t?.runtime||!J1(t.items??[])))try{let n=await Ue("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Ee(e,
r=>({...r,helpers:xf(r.helpers,n.subagents)}))}catch{}}o(Tf,"refreshHelpers");async function Oa(e,t){let n=Ke.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>Ue("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ce(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&I.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(Oa,"stopHelpers");async function Pf(e,t,n=null){let r=Ke.get()[e]?.runtime;return r?Ue("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:V1,...n?{cursor:n}:{}}):
null}o(Pf,"readHelperTranscript");var X1=new Set(["signature","projection","data","type"]);function kd(e,t){if(Array.isArray(e))e.forEach(n=>kd(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))X1.has(n)||kd(r,t)}}o(kd,"nestedReasoning");function Z1(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),kd(s,r);return n.join(`

`)}o(Z1,"detailsText");function _f(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(_f,"displayRows");function If(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??Z1(n?.reasoning_details)}o(If,"storedThough\
t");function Ed(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(Ed,"settledThoughts");function Df(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Df,"thoughtBeforeWords");function eA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(eA,"messageText");function tA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(tA,"matchingStep");function Qn(e,t=!1,n=null,r=!1,s=!1){let i=[],l=_f(n),c=new Map,d=!1,p=null,u=0,h=0,m=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(E=>E.kind==="user"&&!E.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=o((x,E,w,v,K)=>{let S={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:ro(x.args),report:$o(x.name,x.args),state:x.name===no?"unknown":"done",startedAt:E},N=i[i.length-1];return r&&Object.assign(S,{sent:x.args,call:`${v}:${w}`,member:K}),N?.kind==="to\
ols"?N.tools.push(S):i.push({kind:"tools",tools:[S]}),S},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let E=eA(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,v=w===null?null:w*1e3;if(x.role==="user"){if(!E.trim())continue;if(Sa({...x,text:E})){let S=Ka(x,E);b(),i.push({kind:"user",text:S.title,at:v,notice:S});continue}let K=x.display_kind===
"steer";K||b(),i.push({kind:"user",text:E,at:v,followup:K})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:v,took:v&&m?(v-m)/1e3:null});let K=If(x,l);K&&i.push({kind:"thought",
open:!1,held:!0,text:K,at:v}),E.trim()&&i.push({kind:"assistant",open:!1,text:E,at:v});for(let S of Array.isArray(x.tool_calls)?x.tool_calls:[]){let N=S?.id??null,T=S?.function?.name??S?.name,C=g?.get(
N)??0,A=Ht(N,T,S?.function?.arguments??S?.args).map((k,B)=>y(k,v,N,C,B));g?.set(N,C+1),N&&c.set(N,{name:T,steps:A,finished:new Set})}}else if(x.role==="tool"){d=!0;let K=x.tool_call_id??null,S=x.name??
x.tool_name,N=c.get(K),T=Ht(K,S,x.args),C=E||x.content,A=ln(C),k=Ba({result:A}),B=T.length===1&&(!N||N.steps.length===1),P=N?.name==="tool_call"&&T.length===1&&["tool_call","tool"].includes(T[0].name),
R;P&&(B||k)?R=N.steps.filter(_=>!N.finished.has(_)):R=T.map((_,j)=>{let O=tA(N,_,j,T.length)??y(_,v,K,(g?.get(K)??0)-1);return O.args=O.args??ro(_.args),r&&(O.sent=O.sent??_.args),O});for(let _ of R)_.
finishedAt=v,v&&_.startedAt&&(_.duration=Math.max(0,(v-_.startedAt)/1e3)),B&&typeof K=="string"&&w!==null&&(_.resultCall={id:K,timestamp:w}),C&&(r&&(_.returned=C),_.info=Ra(_.name,C,B)??_.info,k?_.state=
"failed":_.state==="unknown"&&(_.info?.buildRef||A?.ok===!0||A?.structuredContent?.success===!0)&&(_.state="done")),N?.steps.includes(_)&&N.finished.add(_);N&&(P||N.finished.size===N.steps.length)&&c.
delete(K)}v&&(p=v),s&&(m=v)}if(t)for(let[x,{steps:E,finished:w}]of c)for(let v of E.filter(K=>!w.has(K)))Object.assign(v,{state:"running",callId:x,turn:null});else b();return i}o(Qn,"historyItems");async function Ga(e,t){let n=await De(ym,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(Ga,"requestBuildSnapshots");function Fa(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(Fa,"snapshotFor");var nA=400;async function Of(e){let t=(await Ue("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Of,"thoughtsShown");async function rA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===no&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await Ga(t,e).catch(()=>!1);return new Set(
r.filter(i=>Fa(i,s)))}o(rA,"confirmedBuilds");function Gf(e,t,n,r){return[r.some(s=>s.held)?Of(n).then(s=>({shown:s,confirmed:new Set})):null,rA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Gf,"historyAnswers");function Ff(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ke.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,nA);Promise.all(t).then(r)})}o(Ff,"answersSo\
on");function Lf(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:Ed(r,t)}o(
Lf,"answered");async function jf(e,t){if(!Ke.get()[e]?.items.some(r=>r.held))return;let n=await Of(t);n!==null&&Ee(e,r=>({...r,items:Ed(r.items,n)}))}o(jf,"settleThoughts");var Qo=o(e=>e.items[e.items.length-1],"lastItem");function Je(e){let t=Qo(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(Je,"sea\
lText");function zf(e,t,n,r){let s=Qo(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...Je(e).items,{kind:t,open:!0,text:n,at:r}]}}o(zf,"appendTe\
xt");function Sd(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Sd,"updateTool");function oo(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(oo,"touched");function oA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===vr&&r.state==="running"))return!0}return!1}o(oA,"waitsOnHelpers");function ri(e,t){return e.activity===t?e:{...e,activity:t}}o(ri,"withActi\
vity");function so(e,t,n=Date.now()){let r=Je(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
so,"endTurn");function La(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(La,"lostTurns");function Uf(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Sa(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(Uf,"queuedTurns");var Kd=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function $f(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Qo(e)?.kind===
"end"))return e;if(Ea.includes(t.type)){let i=bf(e.helpers,t,s);return i===e.helpers?e:oA(e)?oo({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||Qo(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===gd){let d=Ka(n);e={...Je(e),items:[...Je(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...Je(e),items:[...Je(e).items,d],queued:c}}return{...Je(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return Je(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?oo(ri({...zf(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?oo(ri(i?zf(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?oo({...e,items:Df(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?oo(ri(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?ri(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?Je(e):{...Je(e),items:[...Je(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?oo(ri(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&Sd(e,n.tool_id,p=>p)!==e)return e;let i=Je(e),l=Ht(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:ro(p.args),report:$o(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=Qo(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return oo(Sd(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=Ht(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??ro(n.args),report:p.report??$o(p.name,i[0]?.args),state:Ba(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Ra(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=Sd(e,n.tool_id,l);return{...c!==
e?c:{...Je(e),items:[...Je(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:ro(p.args),report:$o(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&Qo(e)?.kind==="end")return e;let i=Je(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),so(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...Je(e),waiting:!0,lastEventAt:s,items:[...Je(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Hn(e,n);if(!Array.isArray(n.pending))return i;let l=La(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...Je(e),items:[...Je(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?so(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o($f,"reduceChat");var Nd=new Map;function sA(e){return!!(e?.busy&&e.items.some(t=>t.kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(sA,"toolRunning");function iA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.
items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method===
"approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}
o(iA,"mergeOpenRequests");async function aA(e){Nd.delete(e);let t=Ke.get()[e];if(!(!t?.runtime||!t.busy)){try{let n=await Ue("session.resume",{session_id:e,omit_messages:!0}),r=(Array.isArray(n?.open_requests)?
n.open_requests:[]).filter(s=>s&&typeof s.id=="string"&&(s.method==="clarify"||s.method==="approval"));Ee(e,s=>{let i=iA(s,r);return n?.running===!1&&!r.length&&i.busy?so(i,"complete"):i}),Ee(e,s=>s.unreachable?
{...s,unreachable:0}:s),!Ke.get()[e]?.busy&&Ke.get()[e]?.heldPick&&Yn(e)}catch{Ee(e,n=>({...n,unreachable:(n.unreachable??0)+1}))}Ke.get()[e]?.busy&&Vo(e,sA(Ke.get()[e])?2500:4e3)}}o(aA,"checkOpenRequ\
ests");function Vo(e,t=1200){Nd.has(e)||Nd.set(e,setTimeout(()=>{aA(e)},t))}o(Vo,"schedulePromptCheck");var oi={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function ja(e,t){let n=Ke.get()[e];if(!(n?.runtime||n?.opening)){t??=n?.game,Ee(e,r=>({...r,game:t,opening:!0,failure:null})),await vd();try{let r=await Ue("session.resume",{session_id:e,display_projection:!0},
6e4),s=r?.session_id;s&&Yt.set(s,e);let i=typeof r?.running=="boolean"?r.running:!!Ke.get()[e]?.busy,l=r?.pending??r?.info?.pending_submissions,c=Date.now(),d=Qn(r?.messages,i,r?.display_messages),p=!i&&
!n?.items?.length;Ee(e,h=>({...Hn(h,r?.info),runtime:s,opening:p,unsettled:p,items:d,queued:Uf(l,c),lost:La(l),lostFailure:null,missing:!1,busy:i,turn:null,activity:i?h.activity??"thinking":null,turnStartedAt:i?
h.turnStartedAt??Date.now():null,lastEventAt:Date.now(),unreachable:0})),Tf(e);let u=Gf(e,t,s,d);for(let h of u)h.then(m=>Ee(e,g=>({...g,items:Lf(g.items,m)})));p&&(await Ff(e,u),Ee(e,h=>({...h,opening:!1,
unsettled:!1})))}catch(r){let{message:s}=ce(r),i=r?.code===4007||/^session not found$/i.test(s.trim());Ee(e,l=>({...l,opening:!1,unsettled:!1,failure:s,missing:i}))}}}o(ja,"openBuildChat");async function si(e){
if(Ke.get()[e]?.opening)return;for(let[r,s]of Yt)s===e&&Yt.delete(r);Ee(e,r=>({...r,runtime:null,seq:null,epoch:null,segments:{},failure:null})),await ja(e);let n=Ke.get()[e];n?.runtime&&n.busy&&Vo(e)}
o(si,"reopenBuildChat");async function Cd(e,t=null){await vd();let n={...t?.model&&t?.provider?{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="bo\
olean"&&Ad.has(t?.provider)?{fast:t.fast}:{}},r=await Ue("session.create",{hidden:!0,source:"gui",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("\
Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.
provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for the new conversation. Your message was not sent.`);return Yt.set(i,s),Ee(s,c=>({...Hn(c,l),runtime:i,title:e,
items:[]})),s}o(Cd,"createBuildChat");async function io(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null}={}){if(kt())return I.notify({kind:"warning",message:sn}),!1;if(!Ke.get()[e]?.runtime&&(await ja(
e),kt()))return I.notify({kind:"warning",message:sn}),!1;let l=Ke.get()[e],c=l?.runtime&&!l.busy&&l.heldPick?await Rf(e):{ok:!0},d=Ke.get()[e];if(i&&(d?.assetChange!==i||!Ta(d)))return!1;let p=Date.now(),
u=!!d?.runtime,h=!!d?.lost?.length,m=!!d?.busy||h,g=Nf();if(Ee(e,b=>({...b,busy:u&&!h,activity:u&&!h?"thinking":b.activity,turnStartedAt:u&&!h?b.busy&&b.turnStartedAt?b.turnStartedAt:p:b.turnStartedAt,
lastEventAt:p,items:[...Je(b).items,{kind:"user",text:n,at:p,submission:g,followup:!!b.busy,...i?{assetChange:i}:{},...b.info?.model?{model:b.info.model,effort:b.info.effort??""}:{},...r.length?{attachments:r}:
{}}]})),!d?.runtime)return Ee(e,b=>({...b,items:[...b.items,{kind:"error",text:"This conversation could not be opened, so the message was not sent."}]})),!s;if(!c.ok)return Ee(e,b=>so({...b,items:[...b.
items,{kind:"error",text:"The model change did not go through, so the message was not sent.",resend:{text:t,shown:n,attachments:r}}]},"error")),!s;Vo(e);try{let b=r.length?`${r.map(mf).join(`
`)}
${t}`:t,y=await Ue("prompt.submit",{session_id:d.runtime,submission_id:g,text:b});m&&(y?.status==="queued"||y?.status==="streaming")&&Ee(e,x=>{let E=x.items.findIndex(N=>N.submission===g);if(E===-1)return x;
let w={...x.items[E],followup:!1},v=x.items.filter(N=>N.submission!==g);if(y.status==="queued")return{...x,items:v,queued:[...x.queued??[],w]};let K=v.findIndex((N,T)=>T>=E&&N.kind==="end"),S=K===-1?E:
K+1;return{...x,items:[...v.slice(0,S),w,...v.slice(S)]}})}catch(b){let{message:y}=ce(b);return Ee(e,x=>so({...x,items:[...x.items,{kind:"error",text:y,resend:{text:t,shown:n,attachments:r}}]},"error")),
/not.?found|4007|unknown session/i.test(y)&&si(e),!s}return!0}o(io,"sendBuildChat");async function Bd(e){let t=Ke.get()[e];t?.runtime&&await Ue("session.interrupt",{session_id:t.runtime}).catch(()=>{})}
o(Bd,"stopBuildChat");async function Wf(e){let t=Ke.get()[e];if(!(!t?.runtime||t.resuming)){if(kt()){I.notify({kind:"warning",message:sn});return}Ee(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await Ue(
"session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??n?.info?.pending_submissions??[];for(let l of La(s)){if(kt()){Ee(e,c=>({...c,resuming:!1})),I.notify({kind:"\
warning",message:sn});return}await Ue("prompt.resolve_unknown",{session_id:r,admission_id:l.id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Ee(e,l=>({...l,lost:[],resuming:!1})),i||await io(
e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){Ee(e,r=>({...r,resuming:!1,lostFailure:ce(n).message}))}}}o(Wf,"resumeBuildChat");async function Rd(e,t,n){
let r=Ke.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await Ue("clarify.lock",{request_id:t.requestId,question_id:l,
answer:c??""})}catch(l){if(!ce(l).notLoaded)throw l;if((await Ue("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=Ue("approval.respond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=Ue("clarify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),c=typeof n=="string"?[oi[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));Ee(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,
answered:l,answers:c}:p)}))}catch(l){I.notify({kind:"error",message:`Could not answer Hermes: ${ce(l).message}`})}}o(Rd,"answerBuildPrompt");function En(e){let t=pt();t&&typeof I.openSession=="functio\
n"&&I.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>I.notify({kind:"error",message:`Could not open the chat: ${ce(n).message}`}))}o(En,"openInFullChat");var Md=new Map;function ii(e,t){let[n,r]=M(()=>e!=null&&Md.has(e)?Md.get(e):t);return[n,o(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Md.set(e,c),c}),"set")]}o(ii,"useKeptState");var bt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Jo=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Xo=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function za({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||bt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(L,{name:"close",size:10})}):null]})}o(za,"AttachmentCh\
ip");var Gt=Ut(null),Od=Ut(!1),Vn=new Map,Sn=new Map,$a=new Set,Er=new Set,_d=me(0),qf=200,Td=32*1024*1024,lA=15e3,ai={state:"loading"},Hf={state:"none"},Ua=0,Pd=0,Id=!1,Yf=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Dd=o(e=>Vn.get(e)??Sn.get(e),"findAsset"),Qf=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>lA,"expired");function Gd(e){let t=Sn.get(e);t&&(Ua-=t.bytes,Sn.delete(e),$a.delete(e))}o(Gd,"dropCac\
hedAsset");function cA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Sn.size<qf&&Ua+r<=Td;if(!(r>Td||!e.listeners.size&&!s))for(e.bytes=r,Sn.set(e.
key,e),e.listeners.size||$a.add(e.key),Ua+=r;Sn.size>qf||Ua>Td;)Gd($a.values().next().value??Sn.keys().next().value)}o(cA,"keepCachedAsset");async function dA(e){let{path:t,version:n,root:r}=e,s=Hf;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,c=await De(Ju,{path:t,root:r,...l?{version:l}:i?{at:i}:{}},2e4);s=
c?.ok&&typeof c.dataUrl=="string"?{state:"ok",asset:c}:{state:"none",code:c?.code??null}}catch{}if(Vn.get(e.key)===e&&!(!e.listeners.size&&(Vn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state===
"ok"?0:Date.now(),cA(e);for(let i of e.listeners)i(s)}}o(dA,"loadAsset");function pA(){for(Id=!1;Pd<4&&Er.size;){let e=Er.values().next().value;if(Er.delete(e),!e.listeners.size){Vn.delete(e.key);continue}
Pd+=1,dA(e).finally(()=>{Pd-=1,Vf()})}}o(pA,"pumpAssets");function Vf(){!Id&&Er.size&&(Id=!0,queueMicrotask(pA))}o(Vf,"scheduleAssetPump");function Fd(e,t,n,r){let s=Yf(e,t,n),i=Dd(s),l=Qf(i);if(i?l?(Gd(
s),i.result=ai,i.failedAt=0,Er.add(i)):Sn.delete(s)&&(Sn.set(s,i),$a.delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:ai,failedAt:0},Er.add(i)),Vn.set(s,i),i.listeners.add(r),Vf(),
l)for(let c of i.listeners)c(i.result);else i.result!==ai&&r(i.result);return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Vn.get(s)!==i||(Er.delete(i)||i.result!==
ai)&&Vn.delete(s)})}}o(Fd,"subscribeAsset");function Zo(...e){let t=new Set(e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Sn)n(s)&&Gd(r);for(let[r,s]of Vn)
n(s)&&(Vn.delete(r),Er.delete(s));_d.set(_d.get()+1)}o(Zo,"forgetAsset");function Ld(){return Z(_d)}o(Ld,"usePutBack");function Qt(e,t){let n=Ld(),r=je(Gt),s=je(Od),i=e?Yf(e,t,r):null,l=i&&!s?Qf(Dd(i)):
!1,c=he(d=>e&&!s?Fd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Qu(c,()=>i?Dd(i)?.result??ai:Hf)}o(Qt,"useAsset");function Sr(e,t){let n=je(Gt),r=Qt(e,t),{state:s,asset:i}=r,l=G(null);fe(()=>{s!=="loading"&&
(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Sr,"useAssetPrevie\
w");var Jf=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Xf=new WeakMap;function Kr(e,t){let n=t?t.join(","):"plain",r=Xf.get(e);if(r||(r=new Map,Xf.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&Jf.has(u)){let h=d[Jf.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Kr,"paintSheet");function jd(e){return e<16?0:e/2-8}o(jd,"spriteOriginX");function ao(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=jd(r);for(let u of n??[]){let h=p+(Number(u.x)||0),m=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,y=s-16-m;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(ao,"drawSpriteFrame");function Zf(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(Zf,"spriteAnimations");function Wa(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Wa,"spriteFrameMs");function eh(e,t){
return Object.assign(e,{naturalHeight:t.naturalHeight,naturalWidth:t.naturalWidth})}o(eh,"canvasImage");function lo({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Sr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Kn,{animate:n==="lg",loaded:i})})}o(lo,"AssetThumb");function uA({loaded:e,animate:t=!1}){let n=G(null),r=Ud(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=M(0),p=Wa(s.animSpeed);D(()=>{if(!l)return;let b=setInterval(()=>d(y=>(y+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,m=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return fe(()=>{let b=n.current,y=b?.getContext?.("2d");if(!y||!r)return;let x=4;b.width=m*x,b.height=g*
x,y.imageSmoothingEnabled=!1,y.clearRect(0,0,b.width,b.height);let E=Kr(r,s.palette??null);u?.length?ao(y,E,u,{flip:h,height:g,left:0,scale:x,top:0,width:m}):y.drawImage(E,0,0,s.frameWidth??m,s.frameHeight??
g,0,0,m*x,g*x)},[r,u,h,m,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${m} / ${g}`}})}o(uA,"SpriteImage");function Kn({loaded:e,animate:t=!1}){return e.
sprite?a(uA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Kn,"SheetFrame");function th({asset:e}){let{state:t,asset:n}=Qt(e.path,e.version);return t==="ok"?a(Kn,{loaded:n}):null}
o(th,"AssetImage");function nh({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(lo,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(nh,"AssetStrip");var zd=new WeakMap;
function Ud(e,t=null){let[n,r]=M(()=>(t&&zd.get(t))??null);return D(()=>{let s=(t&&zd.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&zd.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(Ud,"useImage");function rh({image:e,frame:t,scale:n}){let r=G(null);return fe(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(rh,"FrameCanvas");function oh(e,t=16){
try{let n=document.createElement("canvas");n.width=Math.min(e.naturalWidth,512),n.height=Math.min(e.naturalHeight,512);let r=n.getContext("2d");if(!r)return[];r.drawImage(e,0,0);let{data:s}=r.getImageData(
0,0,n.width,n.height),i=new Map;for(let l=0;l<s.length;l+=4){if(s[l+3]<128)continue;let c=`#${[s[l],s[l+1],s[l+2]].map(d=>d.toString(16).padStart(2,"0")).join("")}`;if(i.set(c,(i.get(c)??0)+1),i.size>
Math.max(64,t))break}return[...i].sort((l,c)=>c[1]-l[1]).slice(0,t).map(([l])=>l)}catch{return[]}}o(oh,"imagePalette");var sh=/(^|\s)@([^\s@]{0,40})$/,$d=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later"),mA={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",image:"\
Image"};function ih({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[a("span",{className:"\
cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("button",{"aria-selecte\
d":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"button",children:[a(fA,
{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:mA[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-small cs-faint",children:t?
"No asset matches that.":`No pictures yet. They show up here as ${re} draws them.`}):null]})}o(ih,"MentionPicker");function qa(e,t){let[n,r]=M(null);return D(()=>{if(!e){r(!1);return}let s=!0;return De(
Zu,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(qa,"useProjectAssets");function fA({asset:e}){let{state:t,asset:n}=Qt(e.path,e.version);
return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Kn,{loaded:n}):null})}o(fA,"AssetTile");function Ha(e,t,n=""){let r=Ar.get(),s=r[e];Ar.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}o(Ha,"attachToBuild");function ah({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,
picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:m=null}){let[g,b]=ii(m&&`draft:${m}`,""),[y,x]=ii(m&&`attached:${m}`,[]),[E,w]=M(null),[v,K]=M(0),S=Z(Ar)[i??""]??null,N=G(null),
T=qa(E&&d?d.id:null,E?"open":"closed"),C=(E?.query??"").toLowerCase(),A=Array.isArray(T)?T.filter(_=>!C||String(_.name).toLowerCase().includes(C)||String(_.file??"").toLowerCase().includes(C)).slice(0,
8):T===!1?[]:null;D(()=>{if(S&&!S.used){Ar.set({...Ar.get(),[i??""]:{...S,used:!0}}),S.attach?.length&&x(j=>fd(j,S.attach)),S.text&&b(j=>j.trim()?`${j.trimEnd()}
${S.text}`:S.text);let _=o(()=>N.current?.focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(_):_()}},[S?.seq,i]),fe(()=>{let _=N.current;_&&(_.style.height="auto",_.style.
height=`${Math.min(_.scrollHeight,200)}px`)},[g]);let k=o((_,j)=>{let O=d?sh.exec(_.slice(0,j??_.length)):null;O?(w({start:(j??_.length)-O[2].length-1,query:O[2]}),K(0)):w(null)},"track"),B=o(_=>{if(!_||
!E||t)return;let j=N.current,O=j?.selectionStart??g.length,$=`${g.slice(0,E.start)}${g.slice(O)}`.replace(/^\s+$/,"");b($),x(z=>fd(z,[{path:_.path,name:_.name}])),w(null),$d(()=>{j?.focus?.(),j?.setSelectionRange?.(
E.start,E.start)})},"choose"),P=o(()=>{let _=N.current,j=_?.selectionStart??g.length,O=g.slice(0,j),$=O&&!/\s$/.test(O)?" @":"@",z=`${O}${$}${g.slice(j)}`;b(z),w({start:j+$.length-1,query:""}),K(0),$d(
()=>{_?.focus?.(),_?.setSelectionRange?.(j+$.length,j+$.length)})},"openPicker"),R=o(async()=>{let _=g.trim();!_&&!y.length||t||p&&!await r(_,y)||(b(""),x([]),w(null),p||r(_,y))},"send");return u?f("d\
iv",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(gt,{label:`Stop ${re}`,children:f("button",{"aria-label":"Stop",
className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,h,E&&d&&!t?a(ih,{index:v,
items:A,onHover:K,onPick:B,query:E.query}):null,y.length?a("div",{className:"cs-b-chips",children:y.map(_=>a(za,{item:_,disabled:t,onRemove:o(j=>x(O=>O.filter($=>wr($)!==wr(j))),"onRemove")},wr(_)))}):
null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),"onBlur"),onChange:o(_=>{b(_.target.value),k(_.target.value,_.target.selectionStart)},"onChange"),onKeyDown:o(_=>{if(E&&
d){let j=A?.length??0;if(_.key==="Escape"){_.preventDefault(),w(null);return}if(j&&(_.key==="ArrowDown"||_.key==="ArrowUp")){_.preventDefault(),K(O=>(O+(_.key==="ArrowDown"?1:j-1))%j);return}if(j&&(_.
key==="Enter"||_.key==="Tab")&&!_.shiftKey){_.preventDefault(),B(A[Math.min(v,j-1)]);return}}_.key==="Enter"&&!_.shiftKey&&!_.nativeEvent?.isComposing&&(_.preventDefault(),R())},"onKeyDown"),placeholder:n,
ref:N,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(gt,{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(F,{"aria-label":"\
Mention an asset",disabled:t,onClick:P,size:"sm",variant:"ghost",children:["@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(gt,{label:`Stop ${re}`,
children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"\
cs-b-send",disabled:t||!g.trim()&&!y.length,onClick:R,type:"button",children:[a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(ah,"BuildComposer");var Nn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Nr=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),Cr=o(e=>Nn.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),Br=o(e=>Nn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function Xe(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(Xe,"modelName");var es=o(e=>{let{name:t,tags:n}=Xe(e);return[t,...n].join(" ")},"modelTitle"),lh=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function Jn(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Jn,"providerMarks");var ch=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Wd=o((e,t,n="a file")=>r=>{let s=bt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
hA={music:"music",sound:"sound","music sound":"music and sound"},gA=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?hA[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),bA={project_create:["Creating the project","Created the project"],
project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:gA,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
ing the cartridge","Wrote the cartridge"],setup:["Setting up the Chromatic","Set up the Chromatic"],skill_view:o(e=>[`Reading the ${ch(e)} guide`,`Read the ${ch(e)} guide`],"skill_view"),terminal:["Ru\
nning a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Wd("Writing","Wrote"),patch:Wd("Editing","Edited"),read_file:Wd("Reading","Read"),search_files:["Searchi\
ng the files","Searched the files"],vision_analyze:o(e=>{let t=bt(e?.image_url)||"an image";return[`Looking at ${t}`,`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the \
web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:["Handing a task to a helper","A helper finished a task"],image_generate:[
"Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you\
 ${t===1?"a question":`${t} questions`}`]},"clarify")},Ya=new Set(["tool_describe","tool_search","todo","memory","skill_manage","skills_list","session_search","tool_call","session_status","build_repor\
t","plan_ask","plan_review","plan_progress"]),qd=new Set(["rom_build","web_build","web_preview","present_game"]),rt=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function ot(e){let t=rt(e.
name),n=bA[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}
o(ot,"stepWords");function dh(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;if(rt(e.name)==="terminal"&&e.args?.command)return e.args.command.
split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(dh,"stepDetail");function ph(e,t){return typeof e!="string"||!/\.(png|gif|jpe?g|webp)$/i.test(e)?null:Jo(e)?e.replace(/^file:\/\//,
""):Xo(t,e)}o(ph,"imagePath");function uh(e,t){return e.state!=="done"||!rt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>ph(n,t)).filter(n=>n&&Xn(n)==="Playtest frame")}o(uh,"capture\
dFrames");function mh(e,t){let n=[],r=o(s=>{let i=ph(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);
for(let s of e.info?.assetPaths??[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(mh,"stepImages");function Xn(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.
test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(Xn,"ass\
etKind");var xA=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function fh(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(xA)){let i=s[2].trim().replace(/^file:\/\//,""),l=Jo(i)?
i:Xo(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(fh,"replySegments");function li(e,t){return e.flatMap(n=>fh(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Xn(r.path),step:"In th\
e reply",at:n.at??null})))}o(li,"replyAssets");function yA({asset:e,line:t,onOpen:n,featured:r}){let s=Io(),{state:i,code:l,asset:c}=Sr(e.path,e.version);if(i==="none")return Us?a(Us,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Kn,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(yA,"ReplyImage");var Vt=br(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=fh(e.text,t),i=li(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(m=>m.path===c.path),u=a(yA,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(Us?a(Us,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Rr=Ut({aside:null,quiet:!1,tail:null}),ci=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],Cn=Object.fromEntries(ci),co=["style","title","cover"],Qa="Approved: ",wA=new RegExp(`^${Qa}(${ci.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),hh=o(e=>wA.test(e),"isApproval");function gh(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(gh,"planStep");var bh=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Zn(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(Zn,"deriveTurns");function po(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(N=>N.kind==="clarify");for(let N of e.items)if((N.
kind==="assistant"||N.kind==="thought")&&!N.held&&N.text.trim())n.push({type:N.kind==="thought"?"thought":"text",item:N});else if(N.kind==="tools")for(let T of N.tools){let C=rt(T.name),A=C==="build_r\
eport"&&T.state!=="failed"?T.info?.report??T.report:null;A&&(l=A,c=T.info?.reportedAt??T.finishedAt??T.startedAt??null),!Ya.has(C)&&!(C==="clarify"&&d)&&n.push({type:"step",tool:T})}else N.kind==="cla\
rify"||N.kind==="approval"?N.answered?n.push({type:"asked",item:N}):r.push(N):N.kind==="error"?s.push(N):N.kind==="end"&&(i=N);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
N=>N.type!=="text"),h=u===-1||u>=p?p:u,m=Math.max(h,n.slice(0,p).findLastIndex(N=>N.type!=="text")+1),g=n.slice(0,h),b=n.slice(m,p),y=[...n.slice(h,m),...n.slice(p)].map(N=>N.type==="text"?{type:"note",
item:N.item}:N),x=y.filter(N=>N.type==="step").map(N=>N.tool),E=[],w=[];for(let N of x){let T=uh(N,t),C=new Map;for(let A of mh(N,t)){let k=E.findIndex(R=>R.path===A),B=AA.test(rt(N.name))&&(k===-1||E[k].
looked);k!==-1&&E.splice(k,1);let P={path:A,version:N.id,kind:Xn(A),step:ot(N)[1],at:N.startedAt??null,looked:B};E.push(P),C.set(A,P),!T.length&&!B&&P.kind==="Playtest frame"&&w.push(P)}for(let A of T)
w.push(C.get(A))}let v=x.filter(N=>qd.has(rt(N.name))),K=v[v.length-1]??null,S=[...x].reverse().find(N=>rt(N.name)==="present_game"&&N.state==="done")??null;return{intro:g.map(N=>N.item),outro:b.map(N=>N.
item),replies:n.filter(N=>N.type==="text").map(N=>N.item),entries:y,steps:x,prompts:r,errors:s,end:i,assets:E,frames:w,built:v.some(N=>N.state==="done"),buildFailed:K?.state==="failed"?K.info?.error??
"The build failed.":null,buildState:Yd(Hd(e)),report:l,reportAt:c,note:S?.info?.note??null,unfinished:xd(l?.unfinished,S?.info?.unfinished),running:x.find(N=>N.state==="running")??null}}o(po,"turnPart\
s");var vA=new Set(["rom_build","web_build"]);function Hd(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)vA.has(rt(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Hd,"lastCompile");function Yd(e){return e?e.state==="done"?"built":e.state:null}o(Yd,"compileState");function xh(e){return rt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(xh,"isGameBuild");function Va(e){let t=[];return e.forEach((n,r)=>{let s=Hd(n),i=Yd(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind===
"tools")for(let g of m.tools){rt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:rt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])Xn(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=hh(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!xd(l?.unfinished,c),buildRef:xh(s)?s.info?.buildRef??
null:null,resultCall:xh(s)?s.resultCall??null:null,thumb:p})}),t}o(Va,"buildHistory");function yh(e){let t=Yd(Hd(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&qd.has(rt(r.name))))}o(yh,"turnBuilt");var AA=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Ja(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of li(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Ja,"madeAssets");function wh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(wh,"ago");function Jt(e,t=1e3){let[n,
r]=M(()=>Date.now());return D(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(Jt,"useNow");function ts(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(ts,"spanWords");function ns(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(ns,"clock");function Bn(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(Bn,"timeOfDa\
y");var kA={failed:"error",stopped:"debug-stop",unknown:"question"},EA=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),uo=br(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=ot(t),d=t.state==="running",p=dh(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(L,{name:kA[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:rt(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(nh,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:ts(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),EA);var SA=[],KA=[];function vh(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(uo,{assets:SA,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Vt,{featuredPaths:KA,item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Ya.has(rt(l.name))));return s(),n}o(vh,"workBlo\
cks");var NA=o(e=>e.name===vr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),kh=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(NA):[]),"spawnSteps"),Xa=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Ah=o((e,t)=>!!Xa(e)&&Xa(e).slice(0,400)===Xa(t).slice(0,400),"sameGoal");function Eh(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Xa(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Eh,"helperOf");function CA(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(N=>N.index===g)??null,y=i?.results.find(N=>N.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,E=c[g]??"",w=o(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?Ah(N.goal,E):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&Ah(N.goal,E)),"matc\
hes"),v=b?null:t.find(N=>!n.has(N.id)&&w(N))??null;v&&n.add(v.id);let K=i?Ca(s,i,g):null,S={delegationId:p,callId:u,index:g,goal:E};h.push(Eh(`${e.id}:${g}`,g,E,{found:v,task:K,result:y,id:x,origin:S,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(CA,"spawnHelpers");function BA(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(BA,"noticedHelper");function RA(e){let t=e.flatMap(kh).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(RA,"namedIds");function Za(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:RA(e),notices:Na(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=kh(d).reverse().map(u=>CA(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Eh(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:BA(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(m=>m.stepId),notice:h})}return c}o(
Za,"helperGroups");var MA=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function el(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&MA(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(el,"findHelper");function Sh(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(Sh,
"withoutHelperSteps");var TA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},PA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},_A=new Map(Object.entries(PA).flatMap(([e,t])=>t.map(n=>[n,e]))),Kh=o(e=>TA[_A.get(String(e??"").toLowerCase())]??null,"providerBrand");var IA=[`${U}-session`,"page-art"];function mo(e=null){let{data:t}=be({queryKey:IA,queryFn:o(()=>e(Tm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(mo,"usePageArt");function tl(e){let t=mo()?.logos,n=Kh(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(tl,"useProvider\
Logo");function Ft({slug:e,letters:t,className:n,fallback:r}){let s=tl(e),i=Yu().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(Ft,"ProviderMark");var Nh=5e3,Ch="modelCatalogs",DA=4,Qd=new Map,Vd=null,di=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),nl=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Jd=o((e,t)=>nl(e).find(n=>n?.slug===
t.slug),"rowOf");function Bh(e){Vd=e??null,Qd.clear()}o(Bh,"keepCatalogs");function Rh(){let e=ze(Vd,Ch);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Rh,"saved");var Mh=o(e=>Qd.get(e)??{providers:Rh().
find(([t])=>t===e)?.[1]},"settledOn");function Th(e,t){let n=di(e),r=di(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Th,"keepListed");function OA(e,t){let n=Mh(e),r=nl(t).map(s=>s.total_models>di(s).length?Th(Jd(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Qd.set(e,{providers:r}),Se(Vd,Ch,[...Rh().filter(([s])=>s!==e).slice(1-DA),[e,r]])}o(OA,"settle");var GA=o((e,t)=>nl(
t).length?{...t,providers:t.providers.map(n=>Th(Jd(e,n),n))}:t,"keepModels"),FA=o((e,t)=>nl(t).some(n=>di(Jd(e,n)).some(r=>!di(n).includes(r))),"leavesOut");function pi(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Mh(l),since:null},u=await r(),h=p.since!==null,m=h&&c-p.
since<Nh;return h&&!m&&!FA(p.first,u)?(s?.promise===i&&OA(l,u),{answer:u,source:l,since:null}):{answer:GA(p.answer,u),source:l,since:m?p.since:Date.now(),first:m?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Nh:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(pi,"catalogRead");var Ph=o(()=>pt()?.route?.connectionId??jo(),"answering");function Mr(e,t=!0,n={}){let r=Z(I.state.gateway),s=Ph(),i=pi(Te(),[U,"models",s,e??"profile"],()=>s,()=>Ue("model.options",e?{session_id:e}:{},
3e4));return be({...i,queryFn:o(l=>Hs(l,()=>Ph()===s,i.queryFn),"queryFn"),enabled:t&&r==="open",staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,...n})}o(Mr,"useModelOptions");var LA=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function jA(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return LA.find(([l])=>l.test(i))?.[1]??null}o(jA,"helperProvider");var zA=o(()=>null,"NO\
NE"),ui=Ut(zA);function rl(e){let n=Mr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return le(()=>{let i={model:r,provider:s};return l=>jA(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(rl,"useHelperProviders");var _h=o(e=>je(ui)(e),"useHelperProvider");function fo({status:e,model:t=null}){let n=_h(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(Ft,{className:"cs-b-hp-logo",slug:n,fallback:a(L,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(fo,"HelperAvatar");var Ih="buildHelperWidth",ol=320,Fh=420,Dh=16,Oh=o(e=>Number.isInteger(e)&&e>=ol?e:null,"saved"),Gh=o((e,t)=>Math.round(Math.max(ol,Math.min(e,t-Fh))),"fitWidth");function Lh(e){let[t,n]=M(()=>Oh(ze(e,
Ih))),r=he((s,i=!0)=>{let l=Oh(s);n(l),i&&Se(e,Ih,l)},[]);return[t,r]}o(Lh,"useHelperWidth");var jh=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function UA(e){let[t,n]=M({now:null,max:null});return fe(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let d=Math.round(s.getBoundingClientRect().width),p=Math.max(ol,i.clientWidth-Fh);n(u=>u.now===d&&u.max===p?
u:{now:d,max:p})},"read");if(l(),typeof ResizeObserver!="function")return;let c=new ResizeObserver(l);return c.observe(s),c.observe(i),()=>c.disconnect()},[]),t}o(UA,"useBounds");function zh({width:e,
onWidth:t}){let n=G(null),r=G(null),[s,i]=M(!1),l=UA(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs\
-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"measure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.
max??void 0,"aria-valuemin":ol,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"true":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(
p=>{let u=p.key==="ArrowLeft"?Dh:p.key==="ArrowRight"?-Dh:0;if(u&&!r.current){p.preventDefault();let{room:h,width:m}=d(p.currentTarget),g=Gh(m+u,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===
0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&
(u.last=Gh(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),onPointerUp:c,onPointerCancel:c})}o(zh,"PanelEdge");var sl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Uh({name:e,text:t},n){let r=ot({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(bt(t))?`${r} · ${t}`:r}o(Uh,"toolLine");function $h(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Uh(t,!t.done):t?.text??""}o($h,"helperLine");function Wh(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Uh(n,t&&r===e.tail.length-1))}o(Wh,"helperTail");function er(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(er,"helperElapsed");function qh(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>er(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&er(l,t)!=null?l.startedAt+er(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(qh,"groupElapsed");var Tr=o(e=>e==null?"":ts(e),"elapsedWords");var $A=2500,WA=10,qA=[];function HA(e,t,n,r){let[s,i]=M([]);return D(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let m=0;m<WA;m++){let g=await Pf(e,n,d);if(l)return;if(g&&
typeof g.available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(m){h=!ce(m).notLoaded}!l&&r&&h&&(c=setTimeout(
u,$A))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(HA,"useHelperTranscript");function Hh({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=je(Gt),l=e?.items,c=e?.helpers,d=le(()=>Zn(
l??[]),[l]),p=le(()=>el(Za(d,c),n),[d,c,n]),u=p?.status==="working",h=Jt(u),m=rl(e),g=HA(t,e?.runtime??null,p?.id??null,u),b=le(()=>Qn(g,u).filter(v=>v.kind!=="user"),[g,u]),y=G(null),x=G(!0);if(fe(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),D(()=>{p||_a()},[p]),!p)return null;let E=sl[p.status],w=Tr(er(p,h));return a(ui.Provider,{value:m,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(zh,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(fo,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${Xe(p.model).name}`:"Helper"})]}),E?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:E}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:_a,type:"button",children:a(L,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
v=>{let K=v.currentTarget;x.current=K.scrollHeight-K.scrollTop-K.clientHeight<48},"onScroll"),ref:y,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...vh(b,i),!u&&p.summary&&!b.some(v=>v.kind==="assistant")?a(Vt,{featuredPaths:qA,item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(fo,{model:p.model,status:p.status}),a("span",{children:[E,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(F,{onClick:o(()=>{Oa(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(F,{onClick:_a,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(Hh,"HelperPanel");var Qh="buildModel",Xd=me({saves:0,unsaved:null});function YA(e){let t=ze(e,Qh);return t&&typeof t=="object"?t:{}}o(YA,"saved");function QA(e,t){Xd.set({saves:Xd.get().saves+1,unsaved:Se(e,Qh,t)?null:
t})}o(QA,"save");var VA=o((e,t)=>!e||!Nr(e)&&Cr(e).some(([n])=>n===t),"effortAllowed");function Yh({effort:e,...t},n){return e&&VA(n,e)?{...t,effort:e}:t}o(Yh,"withEffort");var il=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),al=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Zd=o((e,t,n)=>al(e,t)?.capabilities?.[n]??null,"modelCaps"),ll=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function ep(e,t){let{unsaved:n}=Z(Xd),r=Mr(null,t),s=n??YA(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=il(r.data),c=Zd(l,i?.provider,i?.model),d=Yh({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!ll(u,r)||QA(e,Yh(u,Zd(l,u.provider,u.model)))},"update"),r]}o(ep,"useDraftPick");function rs(e){let[t,n,r]=ep(e,!0),s=le(
()=>il(r.data),[r.data]),i=al(s,t.provider)?.slug??t.provider,l=Zd(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:Yo(i,l),effortOpen:ll(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,...Ia(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(rs,"useNewChatModel");var ho="*starred",tr=o((e,t)=>`${e}:${t}`,"starKey");function Vh(e,t,n,r){return le(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||Xe(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===ho)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(tr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Vh,"useModelRows");function Jh({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(ho,"Starred",a(L,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Ft,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
L,{name:"add",size:14})}):null]})}o(Jh,"ProviderRail");function JA({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=Xe(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(L,{name:"check",size:11}):null}):null,a(Ft,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(L,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(L,{name:i?"star-full":"star-empty",size:12})})]})}o(JA,"ModelRow");function Xh({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:m,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&y&&!(p&&!c(y))&&(x.preventDefault(),h(y))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(E=>a(JA,{closed:p&&!c(E),many:d,
mark:t.get(E.provider),on:c(E),onChoose:h,onStar:m,row:E,starred:u.has(tr(E.provider,E.model)),withProvider:b},tr(E.provider,E.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Xh,"ModelList");
var os=o(e=>()=>{e(),I.navigate?.("/settings?tab=providers")},"connectProvider");function mi(e,t,n=null){let[r,s]=M(null),[i,l]=M(""),c=r===ho||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Vh(e,c,d,t);return{activeTab:c,groups:p,needle:d,openTab:o(h=>{s(h),
l("")},"openTab"),query:i,setQuery:l}}o(mi,"useModelBrowse");function XA({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===ho)return[a("b",{children:"Starred"},"b"),r||!s?null:a("span",{children:`\
· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"model":"models"}`},"n")]}o(XA,
"listHead");function ZA({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===ho?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(ZA,"listEmpty");function fi({browse:e,
providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:m,narrow:g=!1,many:b=!1,full:y=!1}){let{activeTab:x,groups:E,needle:w,openTab:v,
query:K,setQuery:S}=e,N=t.find(T=>T.slug===x)??null;return[a(Jh,{marks:n,onConnect:d,onTab:v,providers:t,tab:w?null:x},"rail"),a(Xh,{empty:ZA(e,u,h,m),full:y,groups:E,head:XA(e,N,g,p),many:b,marks:n,onChoose:c,
onStar:o(T=>s(tr(T.provider,T.model)),"onStar"),picked:l,placeholder:"Search models",query:K,search:i,setQuery:S,stars:r,withProvider:!w&&x===ho},"list")]}o(fi,"ModelBrowser");var ek="Quicker replies. Uses more of your plan",tk={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1};function hi(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===t:n===0)?0:-1,onKeyDown:o(
i=>{let l=tk[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"onKeyDown")}}o(hi,"radioProp\
s");function Zh({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Nr(e),l=Cr(e),c=Nn.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effort",children:[f("div",{className:"cs-b-mp-ehe\
ad",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:Xe(t.model).name}):null]}),a("div",{"aria-label":"Effort",className:"cs-b-mp-levels",role:"\
radiogroup",children:l.map(([d,p,u],h)=>f("button",{...hi(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&s(m),n||i),"aria-checked":t.effort===d,disabled:n||i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"\
radio",title:u,type:"button",children:[p,t.effort===d?a(L,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?[a("b",{children:"Fixed"},"b"),"This model h\
as a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Zh,"EffortColumn");function eg({speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,
onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[["normal",!1,"Standard","Standard speed"],
["fast",!0,[a(L,{name:"zap",size:11},"zap"),"Fast"],ek]].map(([c,d,p,u],h)=>a("button",{...hi(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="fast"),s),"aria-checked":t===d,className:d?
"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),n?a("span",{className:"cs-b-mp-held",children:r?
"Switches after this turn":`Switches when ${re} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Providers":"Manage providers",a(L,{name:"chevron-right",
size:11},"go")]})]})}o(eg,"SpeedBar");var nk=560,rk=500,ok=440;function sk(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(sk,"panelArea");function cl(e){let[t,n]=M(()=>{let s=ze(e,"buildModelStars",[]);return new Set(
Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Se(e,"buildModelStars",[...i])},"toggle")]}o(cl,"useModelStars");function tg({ctx:e,value:t,pending:n=null,waiting:r=!1,
confirm:s=null,options:i,onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:b=!1}){let[y,x]=M(!1),[E,w]=cl(e),v=G(null),K=G(null),S=i?.data,N=le(()=>il(
S),[S]),T=b?null:S,C={model:n?.model??t?.model??T?.model??null,provider:n?.provider??t?.provider??T?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},A=le(()=>Jn(N),[N]),k=al(
N,C.provider),B=k?.slug??C.provider,P=!!(S&&C.provider&&!k&&Array.isArray(S.providers)),R=k?.capabilities?.[C.model]??null,_=mi(N,E,k?.slug),j=!_.needle&&_.activeTab===B&&Yo(B,R),O=C.model?Xe(C.model).
name:"Default model",[$,z]=M(null),Y=!!($&&$.width<rk),q=!!($&&$.width<ok);fe(()=>{if(!y||!v.current?.getBoundingClientRect){z(null);return}let Q=o(()=>{if(!v.current)return null;let ne=v.current.getBoundingClientRect().
left,{start:Oe,end:se,clip:V}=sk(v.current),te=Math.min(nk,se-Oe-24),de=Math.max(Oe+12-ne,Math.min(0,se-12-ne-te));return z(xe=>xe&&xe.left===de&&xe.width===te?xe:{left:de,width:te}),V},"measure"),ie=Q(),
ge=typeof ResizeObserver=="function"&&ie?new ResizeObserver(()=>Q()):null;return ge?.observe(ie),window.addEventListener("resize",Q),()=>{ge?.disconnect(),window.removeEventListener("resize",Q)}},[y]),
D(()=>{if(!y)return;_.openTab(null);let Q=o(()=>K.current?.focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(Q):Q();let ie=o(ne=>{v.current&&!v.current.contains(ne.target)&&
x(!1)},"away"),ge=o(ne=>{ne.key==="Escape"&&(ne.preventDefault(),x(!1))},"key");return document.addEventListener("mousedown",ie),window.addEventListener("keydown",ge),()=>{document.removeEventListener(
"mousedown",ie),window.removeEventListener("keydown",ge)}},[y]),D(()=>{s&&x(!0)},[s?.message]);let ae=o(Q=>{x(!1),!h&&(b||Q.model!==C.model||Q.provider!==B)&&l(Ia(C.fast,Q),Q)},"choose"),J=o(()=>x(!1),
"close");return f("div",{className:"cs-b-mp",ref:v,children:[f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${P?" warn":""}`,disabled:h,onClick:o(()=>x(!y),
"onClick"),title:C.model?`${C.model} · ${k?.name??C.provider??""}`:"Model and effort",type:"button",children:[P?a(L,{name:"warning",size:12}):a(Ft,{className:"cs-b-mp-mark",letters:A.get(k?.slug)??lh(
B),slug:B}),a("span",{className:"cs-b-mp-name",children:P?`${C.provider} is signed out`:O}),P?null:a("span",{className:"cs-b-mp-dot",children:"·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:Br(
C.effort)}),!P&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(L,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Sw\
itches when ${re} finishes this turn`,children:"next message"}):null,a(L,{name:"chevron-down",size:11})]}),y?f("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${Y?" narrow":""}${q?
" tiny":""}`,role:"dialog",style:$?{left:$.left,width:$.width}:void 0,children:[s?f("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(F,{onClick:p,size:"\
sm",children:"Use it"}),a(F,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs-b-mp-body",children:[a(fi,{browse:_,failed:i?.isError,known:!!S,marks:A,narrow:Y,onChoose:ae,
onConnect:os(J),onStar:w,picked:o(Q=>Q.model===C.model&&Q.provider===B,"picked"),providers:N,search:K,stars:E,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),
a(Zh,{caps:R,disabled:h||m,narrow:Y,onEffort:c,shown:C})]}),a(eg,{disabled:h||!!s,fast:C.fast,held:r,narrow:Y,onFast:o(Q=>d(Q,{model:C.model,provider:C.provider}),"onFast"),onManage:os(J),speed:j})]}):
null]})}o(tg,"ModelPicker");function ng({ctx:e,stored:t,chat:n,disabled:r}){let s=Mr(n?.runtime??null);return a(tg,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??
null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Mf(t),"onCancelConfirm"),onConfirm:o(()=>{Yn(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{Da(t,{effort:i})},"onEffort"),onFast:o(i=>{Da(t,
{fast:i})},"onFast"),onPick:o((i,l)=>{Da(t,{...i,fastOk:Yo(l.provider,l.caps)})},"onPick"),options:s,value:n?.info??null})}o(ng,"ChatModelPicker");function tp({ctx:e,pick:t,onPick:n,options:r,up:s=!0,
disabled:i=!1}){return a(tg,{ctx:e,draft:!0,disabled:i,effortLocked:!ll(t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),
options:r,value:t})}o(tp,"DraftModelPicker");var np=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function gi(e){return`Build ${np(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(gi,"buildPrompt");var ss={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function bi({ctx:e,href:t,children:n,variant:r="link"}){return f(F,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(L,{name:"link-external",size:12})]})}o(bi,"ExternalLink");function rg({command:e}){return f("div",{style:{...cd.row,gap:4},children:[a("code",{className:"font-mono",style:cd.code,children:e}),
a(na,{appearance:"icon",label:"Copy command",text:e})]})}o(rg,"CommandLine");async function Rn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
I.notify({kind:"info",message:s?n:t})}}o(Rn,"revealOrCopy");function og({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(bi,{ctx:e,href:ss.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(og,"Footer");function dl({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(dl,"PageHead");function is({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=M(!1);return a(gt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(F,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(L,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(is,"AsyncButton");function ut({children:e}){return a("p",{className:"cs-lede",children:e})}o(ut,"Lede");function Pr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Pr,
"Small");function sg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(sg,"Facts");var ig="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Fe({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:ig,pathLength:100}),a("path",{className:"run",d:ig,pathLength:100})]}),a("span",{children:e})]})}
o(Fe,"Working");function rp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(rp,"playableSha");function ik(e){return e?.web?.buildId??rp(e)}o(ik,"playableIdentity");function as(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=ik(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(as,"playableUpdate");function lg(e,t){return t?.isError?ce(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Ye(t.error,"run the player"):e?.
id===wt&&t?.data?.error?String(t.data.error):null}o(lg,"playerFailure");function _r({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||lg(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(F,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(L,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(_r,"PlayerNotice");function ag({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Fe,{children:`Starting the player for ${e.title}…`})})}o(ag,"Starting");
var ak=8e3;function lk(e,t){let[n,r]=M(null);return D(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),ak);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(lk,"useFrameShown");function Ir({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let m=lk(c??null,s),g=null;if(e){let b=n?.data;lg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(ut,{children:b.error}),At(e)?null:a(is,{icon:"comme\
nt-discussion",run:o(()=>vn(p,e,gi(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[m?null:a(ag,{game:e},"starting"),a($u,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(ag,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Fe,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}o(Ir,"PlayerStage");function ls({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(ut,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(F,{onClick:t,size:"sm",variant:"default",children:[a(L,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(ls,"PlayerAway");var cg=0,xi=Ut(!0),cs=Ut({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),dg=me(null),ug=me(null),mg=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function ck(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||I.state.gateway.get()!=="open"||!t.isActive()||mg(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?I.requestProfile(i.route,Un,c,d):I.request(Un,c,d),"queryFn")}).catch(
()=>{})}o(ck,"recoverOpen");function fg(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[U,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:mg(l)+ +(l.state.fetchStatus!=="idle")}]));ug.set({target:t,isCurrent:n,attempts:i})}
o(fg,"recoverPlayerOpens");function pg(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(pg,"unavailable");function ds({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=je(xi)&&d,h=Te(),m=Z(ug);Z(I.state.connectionId??dg),Z(I.state.profile??dg);let g=Pe(),[b,y]=M(null),[x,E]=M(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:pg(s,null),key:++cg})),
[w,v]=M(null),K=b?.key===x.key?b:null,S=pg(s,K),N=l&&u?as(s,K):null,C=x.visit!==g&&(!K||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==
S||N&&N!==x.build,A=C&&r&&!!K&&w!==x.key,k=C&&!A?{target:c,visit:g,id:t,reload:n,enabled:r,empty:S,build:N,key:++cg}:x;k!==x&&E(k),D(()=>{A&&va(()=>v(x.key))},[A,x.key,c,t,n,N]);let B=le(()=>[U,"playe\
r",...e?[e]:[],k.id,k.reload,k.key],[e,k]),P=be({queryKey:B,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:R,buildId:_,romSha256:j,builtAt:O}=P.data??
{};return D(()=>{if(!r||!u||!m)return;let $=h.getQueryCache().find({queryKey:B,exact:!0}),z=m.attempts.get($);z&&(m.attempts.delete($),ck(h,$,k.id,z,m))},[r,u,m,h,B,k.id]),D(()=>{r&&R&&y({key:k.key,url:R,
buildId:_,romSha256:j,builtAt:O})},[k.key,r,R,_,j,O]),{player:P,opened:`${k.target}:${k.id}:${k.reload}`}}o(ds,"usePlayerQuery");var dk={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function op(e){return String(e??"").replace(/^game-/,"")||"frame"}o(op,"targetKind");function pl(e,t){let n=op(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":dk[n]??"Part of the screen"}o(pl,"targetLabel");function hg(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(hg,"targetRect");async function ps(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await it(wm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Ye(n,"save screenshots")}}}o(ps,"saveCapture");function pk(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(pk,"annotationText");async function ul(e,t,n,r=()=>!0){if(!t||At(t)||!r())return;let{path:s,failure:i}=await ps(t,typeof n.image=="string"?n.image:"");r()&&(await vn(e,t,pk(t,n,s),r),i&&I.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(ul,"annotateGame");async function ml(e,t,n,r=()=>!0){if(!t||At(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await ps(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await vn(e,t,c,r),l&&I.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(ml,"askAboutGame");function gg(e){let[t,n]=M({}),r=e.frame.annotating;return D(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:he((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(et.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(et.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(et.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(et.MARK_REMOVE,{id:s}),"remove")}}o(gg,"useA\
nnotate");function bg(e){let t=hg(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(bg,"markPosition");function uk(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${op(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(uk,"markDetail");async function xg({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){I.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await ps(t,d.image)),!!l())){if(!i()){c(u);return}mk({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(xg,"sendMarks");function mk({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${pl(u.
name,u.role)}`,image:u.image,detail:uk(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);Ha(e,d,p),l&&I.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(mk,"attachMarks");var yg={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function nr(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):yg[e.key]&&r.length?r[(s+yg[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(nr,"moveFocus");var wg="[role^=menuitem]";function sp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=M(!1),d=G(null),p=G(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return D(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),m=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(wg)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",m,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(L,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):nr(h,h.currentTarget,wg),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(L,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(L,{name:"check",size:12}):null]},h.id))}):null]})}o(sp,"BarMe\
nu");var Mn=Object.freeze(["fit",2,3,4]),us=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),fk=o(e=>({width:pd*e,height:cf*e}),"screenAt"),hk=o(e=>{let t=pd*e/pf;return{width:t,height:t/df}},"deviceAt");function gk(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(gk,"largestStep");function vg(e,t,n){let r=e==="device"?hk:fk,s=gk(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Mn.filter(l=>l==="fit"||l<=s)}}o(vg,"playerSize");function at({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(L,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(at,"BarButton");function bk({scale:e,fits:t,onScale:n}){
return a("span",{"aria-label":"Size",className:"cs-ip-seg",onKeyDown:o(s=>{let i=nr(s,s.currentTarget,"[role=radio]");i&&n(Mn[Number(i.dataset.index)])},"pick"),role:"radiogroup",children:Mn.map((s,i)=>a(
"button",{"aria-checked":s===e,"data-index":i,disabled:!t.includes(s),onClick:o(()=>n(s),"onClick"),role:"radio",tabIndex:s===e?0:-1,title:s==="fit"?"As big as fits, in whole steps":`${s} times the Ga\
me Boy screen`,type:"button",children:us(s)},String(s)))})}o(bk,"ScalePicker");function Ag({title:e,hint:t,prefs:n,setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,panelToggle:p,onAnnotate:u,onShot:h,
onMore:m,onFull:g,onClose:b}){let y=s.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:`\
Playing ${e}`}),a("span",{className:"cs-faint cs-ip-hint",children:t}),a("span",{className:"cs-grow"}),n.view==="device"?y?a(sp,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,
checked:x.id===y.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:y.name}):null:a(bk,{fits:l,onScale:o(x=>r({scale:x}),"onScale"),scale:n.scale}),a(at,{icon:"device-mobile",label:"\
Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device",text:"Chromatic"}),p,a("span",{className:"cs-ip-sep"}),a(at,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${re}`,onClick:u,text:"Annotate"}),a(at,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(
()=>c.press("sound"),"onClick")}),a(at,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(at,{disabled:!d,icon:"devic\
e-camera",label:"Screenshot into the game's captures",onClick:h}),a(sp,{disabled:!d,icon:"ellipsis",items:[{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"d\
ebug-stop":"record",label:c.recording?"Stop recording":"Record a video"}],label:"More",onPick:m}),a(at,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(at,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(Ag,"ControlBar");function kg({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(L,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(at,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(at,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(kg,"AnnotateBar");function xk({mark:e,onColor:t}){let n=G(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(xk,"Colors");function yk({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:pl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:bg(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(L,{name:"close",size:12})})]}),e.colors?.length?
a(xk,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(yk,"MarkCard");function Eg({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(yk,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${re}. Change its colours here to try them on the frozen frame.`})]})}o(
Eg,"AnnotatePanel");var wk=[["← ↑ ↓ →","move"],["Z","A"],["X","B"],["Enter","Start"],["P","Select"]];function hl({className:e="cs-ip-keys"}){return a("div",{className:e,children:wk.map(([t,n])=>f("span",{children:[
a("kbd",{children:t}),` ${n}`]},n))})}o(hl,"KeyHints");var vk={untested:`${re} didn’t test this`,review:"Needs your review",failed:`Failed in ${re}’s test`,reported:`Reported · ${re} is on it`};function Ak({
item:e,build:t,asking:n,onToggle:r,onWorked:s,onWrong:i}){let l=e.state==="fixed"?`Fixed in #${t} · check it again`:vk[e.state];return f("li",{className:"cs-ip-check","data-state":e.state,children:[f(
"label",{children:[a("input",{checked:e.state==="done",disabled:e.state==="reported",onChange:o(c=>r(e,c.target.checked),"onChange"),type:"checkbox"}),f("span",{children:[a("span",{className:"cs-ip-ch\
eck-text",children:e.text}),l?a("em",{children:l}):null]})]}),n?f("div",{className:"cs-ip-ask",role:"group","aria-label":`What happened with ${e.text}`,children:[a("span",{children:"What happened?"}),
f("div",{className:"cs-row",children:[a(at,{icon:"check",label:"It worked",onClick:o(()=>s(e),"onClick"),text:"It worked"}),a(at,{icon:"comment-discussion",label:`Something's wrong: tell ${re}`,onClick:o(
()=>i(e),"onClick"),primary:!0,text:"Something’s wrong"})]})]}):null]})}o(Ak,"CheckItem");var kk=new Set(["untested","review","failed","fixed"]);function Ek({playtest:e,build:t,onWrong:n}){let[r,s]=M(
null),i=o((l,c)=>{c&&kk.has(l.state)?s(r===l.key?null:l.key):e.tick(l.key,c)},"toggle");return a("ul",{className:"cs-ip-checks",children:e.items.map(l=>a(Ak,{asking:r===l.key,build:t,item:l,onToggle:i,
onWorked:o(c=>{s(null),e.tick(c.key,!0)},"onWorked"),onWrong:o(c=>{s(null),n(c)},"onWrong")},l.key))})}o(Ek,"Checklist");function Sk({ready:e,onAsk:t,onAnnotate:n,onShot:r}){return f("div",{className:"\
cs-row cs-ip-moment",children:[a(at,{disabled:!e,icon:"comment-discussion",label:`Ask ${re} about what the game shows now`,onClick:t,primary:!0,text:`Ask ${re}`}),a(at,{disabled:!e,icon:"inspect",label:"\
Annotate",onClick:n,text:"Annotate"}),a(at,{disabled:!e,icon:"device-camera",label:"Screenshot",onClick:r})]})}o(Sk,"Moment");var fl=o(({children:e,extra:t=null})=>f("div",{className:"cs-ip-sh",children:[
a("span",{children:e}),t]}),"Heading");function Sg({layout:e,note:t,playtest:n,build:r,ready:s,onWrong:i,onAsk:l,onAnnotate:c,onShot:d}){let[p,u]=M(n.items.length?"try":t?"note":"controls"),h=Io(),{done:m,
total:g}=n.counts,b={note:t?f("div",{className:"cs-ip-sec",children:[e==="side"?a(fl,{children:`${re}’s note`}):null,a("p",{className:"cs-ip-note",children:t})]}):null,try:g?f("div",{className:"cs-i\
p-sec",children:[e==="side"?a(fl,{extra:a("b",{className:"cs-ip-count",children:`${m}/${g}`}),children:"Try this"}):null,a(Ek,{build:r,onWrong:i,playtest:n})]}):null,controls:f("div",{className:"cs-ip\
-sec",children:[e==="side"?a(fl,{children:"Controls"}):null,a(hl,{className:"cs-ip-keys stacked"})]})},y=f("div",{className:"cs-ip-sec",children:[e==="side"?a(fl,{children:"This moment"}):null,a(Sk,{onAnnotate:c,
onAsk:l,onShot:d,ready:s})]});if(e==="side")return f("aside",{"aria-label":"Play-test",className:"cs-ip-panel",children:[b.note,b.try,b.controls,y]});let x=[["try",g?`Try this · ${m}/${g}`:null],["no\
te",t?"Note":null],["controls","Controls"]].filter(([,w])=>w),E=b[p]?p:x[0][0];return f("div",{"aria-label":"Play-test",className:"cs-ip-panel tabs",children:[a("div",{"aria-label":"Play-test",className:"\
cs-ip-tabs",onKeyDown:o(w=>{let v=nr(w,w.currentTarget,"[role=tab]");v&&u(v.dataset.tab)},"onKeyDown"),role:"tablist",children:x.map(([w,v])=>a("button",{"aria-controls":`${h}-panel`,"aria-selected":w===
E,"data-tab":w,id:`${h}-${w}`,onClick:o(()=>u(w),"onClick"),role:"tab",tabIndex:w===E?0:-1,type:"button",children:v},w))}),a("div",{"aria-labelledby":`${h}-${E}`,id:`${h}-panel`,role:"tabpanel",children:b[E]}),
y]})}o(Sg,"PlaytestPanel");function Kg({counts:e,onOpen:t}){let n=e.complete;return f("button",{"aria-label":"Open the play-test panel",className:"cs-ip-fold",onClick:t,type:"button",children:[a(L,{name:"\
checklist",size:14}),e.total?a("span",{className:n?"cs-ip-pill ok":"cs-ip-pill",children:n?"✓":String(e.left)}):null,a("span",{className:"cs-ip-vt",children:n?"All checked":e.total?`Play-test · ${e.
left} left`:"Play-test"})]})}o(Kg,"FoldedPanel");var Bg="inlinePlayer",Ng={view:"screen",scale:"fit",finish:"",panel:!0},ip=me(null);function Rg(e){let t={...Ng,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Mn.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Ng.finish,panel:t.panel!==!1}}o(Rg,"clean");var Cg=o(e=>ip.get()??Rg(e.storage.get(Bg,null)),"current");function ms(e){
let t=Z(ip)??Cg(e),n=he(r=>{let s=Rg({...Cg(e),...r});e.storage.set(Bg,s),ip.set(s)},[]);return[t,n]}o(ms,"usePlayerPrefs");async function Mg({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await ps(e,n);s()&&(i?Ha(t,[{key:i,path:i,name:"this frame"}],r):(qo(t,r),I.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(Mg,"attachFrame");async function Tg({bridge:e,game:t,stored:n,playtest:r,item:s,canUseBackend:i}){i()&&(r.report(s.key,s.text),await Mg({game:t,
stored:n,canUseBackend:i,image:await e.snap(),text:`When I tried “${s.text}”, `}))}o(Tg,"reportCheck");async function Pg({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await Mg({game:t,stored:n,
canUseBackend:r,image:await e.snap(),text:`About what ${t.title} shows here: `})}o(Pg,"askAboutMoment");var Kk=12,_g=o(e=>String(e).trim().toLowerCase(),"keyOf"),Nk={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},Ig={failed:0,untested:1,review:1,todo:2};function Ck(e){
let t=o((s,i)=>(s??[]).map(l=>({key:_g(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${_g(s.id)}`,text:ti(s),state:Nk[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>Ig[s.state]-Ig[i.state])}o(Ck,"reportChecks");var ap=o(()=>({ticks:{},reported:{}}),"emptyBuild");function Dg(e,t,n={}){
let r=n[t]??ap(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":"fixed",from:Number(l)}));for(let l of Ck(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.key]?"done":r.reported[l.
key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(Dg,"checklist");function Og(e,t,n,r){let s=e[t]??ap(),i={...s.ticks};return r?i[n]=!0:delete i[n],Fg({...e,[t]:{...s,ticks:i}})}
o(Og,"withTick");function Gg(e,t,n,r){let s=e[t]??ap(),i={...s.ticks};return delete i[n],Fg({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(Gg,"withReport");function Fg(e){let t=Object.keys(e).
map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,Kk).map(n=>[n,e[n]]))}o(Fg,"trim");function Lg(e){let t=e.filter(r=>r.state==="done").length,n=e.filter(r=>r.state!=="done"&&r.state!==
"reported").length;return{done:t,total:e.length,left:n,complete:e.length>0&&t===e.length}}o(Lg,"progress");var zg="playtest",Bk=40,jg=o(e=>{let t=e.storage.get(zg,null);return t&&typeof t=="object"?t:{}},"readAll");function Ug(e,t,n,r){let[s,i]=M(()=>jg(e)[t]??{}),l=he(d=>{let p=jg(e),u=d(p[t]??{}),h=Object.
entries(p).filter(([m])=>m!==t);e.storage.set(zg,Object.fromEntries([...h.slice(-(Bk-1)),[t,u]])),i(u)},[t]),c=le(()=>n?Dg(r,n,s):[],[r,n,s]);return{items:c,counts:Lg(c),tick:he((d,p)=>l(u=>Og(u,n,d,p)),
[l,n]),report:he((d,p)=>l(u=>Gg(u,n,d,p)),[l,n])}}o(Ug,"usePlaytest");var Rk=300,Mk=220,Tk=34,Pk=16,_k=760,Ik=.74;function Dk(e){let[t,n]=M({width:0,height:typeof window>"u"?800:window.innerHeight});return fe(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=typeof ResizeObserver=="function"?new ResizeObserver(s):null;return i?.observe(r),window.addEventListener("resize",s),s(),()=>{i?.disconnect(),window.removeEventListener(
"resize",s)}},[]),t}o(Dk,"useRoom");function Ok(e){let[t,n]=M(!1);return D(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscree\
nchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(Ok,"useFullScreen");function fs({ctx:e,game:t,stored:n,note:r,report:s,build:i,onClose:l,onFrame:c}){let d=`build:${t.id}`,p=Z(
Ot),u=p===d,h=je(ga);D(()=>{(p===null||p==="page")&&Wt(d)},[p,d]),D(()=>()=>An(d),[d]);let[m,g]=M(0),[b,y]=ms(e),x=h(),E=je(xi)&&x,{key:w,canUseBackend:v}=je(cs),{player:K,opened:S}=ds({scope:"build",
id:t.id,reload:m,game:t,queryFn:ba(t.id,h),enabled:u,canRequest:x,followBuild:!0,target:w}),N=G(null),T=G(null),C=he(Be=>{T.current=Be,c(Be)},[c]),A=G(null),k=`${S}:${K.data?.buildId??K.data?.romSha256}`,
B=u&&K.data?.url?`${k}:${K.data.url}`:null,P=G([]);D(()=>{let Be=P.current.filter(Me=>Me.frame===T.current);if(P.current=E?[]:Be,E)for(let Me of Be)Me.submit()},[B,E]);let R=yr({ctx:e,frameKey:B,frameRef:T,
scopeRef:N,visible:u}),_=gg(R),j=Ug(e,t.id,i?.n??null,s),{aside:O}=je(Rr),[$,z]=M(()=>!O&&(j.counts.left>0||b.panel&&!j.counts.complete)),[Y,q]=M(!1),ae=Dk(N),J=Ok(A),Q=_.active||$,ie=!!O&&!Q,ge=!ie&&
ae.width>0&&ae.width<_k,ne=j.counts.complete,Oe=G(b.panel);D(()=>{Oe.current!==b.panel&&(Oe.current=b.panel,z(b.panel))},[b.panel]),D(()=>{ne&&z(!1)},[ne]),D(()=>{if(!_.active)return;let Be=o(Me=>{Me.
key==="Escape"&&!Me.target?.closest?.("textarea, input")&&_.cancel()},"escape");return window.addEventListener("keydown",Be),()=>window.removeEventListener("keydown",Be)},[_.active]);let se=K.data?.skins??
[],V=G(null),te=o(Be=>se.some(Me=>Me.id===Be),"has"),de=V.current?.frame===B?V.current.id:null,xe=te(b.finish)?b.finish:de??K.data?.skin??"";te(xe)&&(V.current={frame:B,id:xe});let ve=le(()=>`view=${b.
view}&color=${xe}`,[B]),qe=!!K.data?.url&&R.frame.ready,Ne=o(()=>{R.send(et.VIEW,{view:b.view}),R.send(et.FINISH,{id:xe})},"sync");D(()=>{qe&&Ne()},[qe,b.view,xe]);let _e=ie?Mk:ge?0:Q?Rk:Tk,Ie=J?{width:screen.
width,height:screen.height}:{width:Math.max(160,ae.width-_e-2*Pk),height:Math.max(144,Math.round(ae.height*Ik))},Ae=vg(b.view,b.scale,Ie);D(()=>{ie&&N.current?.scrollIntoView?.({block:"end"})},[ie,Ae.
height]);let xt=o(()=>{z(!$),y({panel:!$})},"togglePanel"),yt={onAsk:o(()=>{Pg({bridge:R,game:t,stored:n,canUseBackend:v})},"onAsk"),onAnnotate:_.start,onShot:o(()=>R.press("screenshot"),"onShot")},Zt=o(
async()=>{let Be=T.current;if(Be){q(!0);try{await xg({bridge:R,build:i?.n??null,game:t,notes:_.notes,stored:n,canUseBackend:v,sameFrame:o(()=>T.current===Be,"sameFrame"),defer:o(Me=>P.current.push({frame:Be,
submit:Me}),"defer")})}finally{q(!1)}}},"done"),en=_.active?a(Eg,{annotate:_,layout:ge?"tabs":"side"}):$?a(Sg,{...yt,build:i?.n??null,layout:ge?"tabs":"side",note:r,onWrong:o(Be=>{Tg({bridge:R,game:t,
item:Be,playtest:j,stored:n,canUseBackend:v})},"onWrong"),playtest:j,ready:qe}):ie?f("div",{className:"cs-ip-aside",children:[a(hl,{}),O]}):ge?null:a(Kg,{counts:j.counts,onOpen:xt}),tn=_.active?a(kg,{
busy:Y,count:_.marks.length,onCancel:_.cancel,onDone:o(()=>{Zt()},"onDone"),title:t.title}):a(Ag,{...yt,fits:Ae.fits,finish:xe,frame:R.frame,hint:R.focused?"keys go to the game":"click the game to pla\
y",onClose:l,onFull:o(()=>{A.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Be=>Be==="restart"?R.press("restart"):R.press("record-video"),"onMore"),panelToggle:a(at,{icon:"checkli\
st",label:"Play-test panel",onClick:xt,pressed:$,text:"Play-test"}),prefs:b,ready:qe,setPrefs:y,skins:se,title:t.title}),nn=u?f("div",{className:"cs-ip-stage",children:[a(_r,{game:t,onRefresh:o(()=>g(
Be=>Be+1),"onRefresh"),player:K,refreshing:K.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,ref:A,children:a("div",{className:"cs-ip-fit",style:{width:`${Ae.width}px`,height:`${Ae.height}\
px`},children:a(Ir,{ctx:e,frameKey:k,frameRef:C,game:t,player:K,query:ve,ready:qe,visible:!0})})})]}):a(ls,{onBring:o(()=>Wt(d),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`\
Play ${t.title}`,className:ge?"cs-ip narrow":"cs-ip",ref:N,children:[tn,f("div",{className:"cs-ip-body",children:[nn,ge?null:en]}),ge?en:null,Q||ie?null:a(hl,{})]})}o(fs,"InlinePlayer");var gl=new Map,yi;function Gk(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return yi??=new IntersectionObserver(n=>{for(let r of n)gl.get(r.target)?.(r.isIntersecting)}),gl.set(e,t),yi.
observe(e),()=>{gl.delete(e),yi.unobserve(e),gl.size||(yi.disconnect(),yi=null)}}o(Gk,"observe");function hs(e=!0){let t=G(null),[n,r]=M(!1);return D(()=>e&&t.current?Gk(t.current,r):void 0,[e]),[t,n]}
o(hs,"useOnScreen");var Fk={get:o(()=>null,"get")};function $g(e,t){let n=Z(I.state.profile??Fk),r=st().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=be({queryKey:[U,"gameImage",r,i,s],queryFn:o(async()=>{let c=await it(
Sm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o($g,"useGameImageQuery");function bl(e,t){return $g(e,t).image}o(bl,"useGameImage");function Dr(e){let[t,n]=hs(!!e?.imageVersion),{image:r,pending:s}=$g(
e,n);return[t,r,s]}o(Dr,"useVisibleGameImage");function Wg({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Wg,"Screen");function Tn(e,t=!1){return!!(e?.webExport&&rp(e)||t&&e?.rom)}o(Tn,"canPlayInBuild");function Lk({game:e}){let[t,n]=Dr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Wg,{className:"cs-b-p\
c-img",game:e,image:n})})}o(Lk,"PlayScreen");function go({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(Lk,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(L,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(go,"PlayCard");function qg(e=null,t=void 0){let n=me(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=De(la,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.
set(ce(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Wo.get(),since:n,capture:s,startedChat:e}}o(qg,"selectionState");async function lp(e,t){let n=qg(e,t);return await n.
capture(),n}o(lp,"playerSelection");function xl(){let e=me(qg()),t=me(null),n=null,r=o(i=>Uo(`build:${t.get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,
accept:s,leave:r,async choose(i){let l=i?lp():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}o(xl,"createBuildPlayerVisit");function Hg({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,c=Z(t),d=he(v=>t.
set(v?l:null),[t,l]),{openFor:p,since:u,capture:h}=Z(e),m=Z(u),g=Z(Wo),b=g[l],y=b?.fromHistory?b:null;D(()=>{h()},[h,y]),D(()=>{if(!l||s?.busy||s?.opening)return;let v=e.get(),K=b&&b.seq>(v.seen[l]?.seq??
0),S=v.startedChat&&[b?.sessionId,b?.conversationId].some(T=>T===v.startedChat||Yt.get(T)===v.startedChat),N=Number.isFinite(b?.t)?typeof m=="number"&&b.t>m:!y&&m!==void 0;v.since===u&&K&&(S||N)&&e.set(
{...v,openFor:l,seen:g})},[e,l,g,b,y,u,m,s?.busy,s?.opening]);let x=m!==void 0,E=i&&!s?.busy&&!s?.opening&&!s?.missing&&!s?.failure;return{playerOpen:!!(x&&E&&l&&p===l&&Tn(r,c===l)),onFrame:d,onPlay:o(
()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.set({...e.get(),openFor:null,seen:Wo.get()})),"onClosePlayer")}}o(Hg,"useInlinePlayer");function Yg({chat:e,onStop:t}){let n=Jt(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${re} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${re} is ${ot(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${re} is writing`:e.activity==="compacting"?`${re} is tidying up the conversation`:e.activity==="prepa\
ring"?`${re} is getting the next step ready`:`${re} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${re} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:ns(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(F,{onClick:o(()=>En(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(F,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Yg,"BuildStatus");var jk=new Set(["project_create","project_create_blank","project_select"]);function Qg(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(jk.has(rt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Qg,"rootOf");var cp=o(e=>Ta(e)&&!e.assetChange,"canSendAssetChange"),dp=o(e=>!!(e?.busy||e?.assetChange),"assetRestoreBlocked");async function Vg(e,t,n,r){if(!cp(Ke.get()[e]))return!1;let s={path:r[0].path,text:n};
Ee(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{let u=Ke.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Zo(s.path),Ee(e,h=>({...h,assetChange:null,
...c?{lastAssetChange:s}:{}})))},"finish"),p=Ke.listen(d);try{return c=await io(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(Vg,"sendAssetChange");var wi=Symbol("live image");function Jg({path:e,original:t,edit:n,info:r,onRefresh:s,root:i,canRestore:l}){let c=le(()=>({}),[i,e,t,n]),[d,p]=M({scope:c,picked:null}),[u,h]=M(!1);d.scope!==c&&p({scope:c,
picked:null});let m=he(C=>{p(A=>A.scope===c?{scope:c,picked:C}:A)},[c]),g=he(()=>m(wi),[m]),b=(d.scope===c?d.picked:null)??(n?wi:null),{state:y,asset:x}=Qt(e,b===wi?null:b?`kept:${b}`:t),E=r?.versions??
[],w=E.find(C=>C.current)?.id??null,v=(b===wi?null:b)??x?.versionId??null,K=E.find(C=>C.id===v)??null,S=K?E.indexOf(K)+1:null,N=b!==wi&&!!(K&&w&&K.id!==w);return{currentId:w,loaded:x,older:N,restore:o(
async()=>{if(!(!K||u||!l())){h(!0);try{let C=await De(ia,{path:e,root:i,version:K.id},2e4);if(!C?.ok)throw new Error(C?.error??"It could not be restored.");Zo(e,C.path),g(),I.notify({kind:"success",message:`\
v${S} is back in the game. Build again to play it.`}),s()}catch(C){I.notify({kind:"error",message:C instanceof Error?C.message:String(C)})}finally{h(!1)}}},"restore"),restoring:u,setPicked:m,showLive:g,
shownEntry:K,shownId:v,shownNumber:S,state:y,versions:E}}o(Jg,"useVersionHistory");function vi(e){return e?.at?Bn(e.at):""}o(vi,"versionTime");function zk({path:e,entry:t,number:n,selected:r,onPick:s}){
let{state:i,asset:l}=Qt(e,`kept:${t.id}`);return f("button",{"aria-label":`Version ${n}${t.current?", in the game now":""}`,"aria-pressed":r,className:`cs-v-ver${r?" on":""}`,onClick:o(()=>s(t.id),"on\
Click"),title:`v${n} · ${vi(t)}${t.current?" · in the game now":""}`,type:"button",children:[i==="ok"?a(Kn,{loaded:l}):a("span",{className:"cs-v-ver-ph"}),a("b",{children:`v${n}`}),t.current?a("i",{
"aria-hidden":!0,className:"cs-v-now"}):null]})}o(zk,"VersionThumb");function Xg({path:e,version:t,working:n}){let{versions:r,shownId:s,setPicked:i}=t;return r.length?f("div",{className:"cs-v-vers",children:[
a("span",{className:"cs-eyebrow",children:"Versions"}),...r.map((l,c)=>a(zk,{entry:l,number:c+1,onPick:i,path:e,selected:l.id===s},l.id)),n?f("span",{className:"cs-v-ver pending",title:"Being made now",
children:[a("span",{className:"cs-b-spin"}),a("b",{children:`v${r.length+1}`})]}):null]}):null}o(Xg,"VersionHistory");function Zg({asset:e,checks:t,copyColour:n,gameColours:r,info:s,kind:i,palette:l,setGameColours:c,version:d,restoreBlocked:p}){let{currentId:u,older:h,restore:m,restoring:g,setPicked:b,shownEntry:y,shownNumber:x,
versions:E}=d,w=e.step||e.at?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:e.step==="In the reply"?`Shown by ${re}`:`Made by ${re}`}),e.ask?a("span",{className:"\
cs-v-quote",children:`“${e.ask.length>140?`${e.ask.slice(0,140)}…`:e.ask}”`}):null,a("span",{className:"cs-faint",children:[e.at?Bn(e.at):"",e.step&&e.step!=="In the reply"?e.step:""].filter(Boolean).
join(" · ")})]}):null;return[h?f("div",{className:"cs-v-note",children:[a("span",{children:`This is v${x} from ${vi(y)}. The game uses v${E.findIndex(v=>v.current)+1}.`}),f("div",{className:"cs-row",
style:{gap:6},children:[a(F,{disabled:g||p,onClick:o(()=>{m()},"onClick"),size:"sm",children:g?"Restoring…":`Restore v${x}`}),a(F,{onClick:o(()=>b(u),"onClick"),size:"sm",variant:"ghost",children:"S\
how the current one"})]})]},"older"):null,w?a("div",{children:w},"made"):null,i==="sprite"&&s?.palette?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"In-game\
 palette"}),f("div",{className:"cs-row",style:{gap:8},children:[a("div",{className:"cs-v-pal",children:s.palette.colors.map((v,K)=>a("button",{onClick:o(()=>{n(v)},"onClick"),style:{background:v},title:`${v}${K===
2?" (not used by sprites)":""}`,type:"button"},K))}),s.palette.name?a("span",{className:"cs-tag",children:s.palette.name}):null]}),f("label",{className:"cs-v-toggle",children:[a("input",{checked:r,onChange:o(
v=>c(v.target.checked),"onChange"),type:"checkbox"}),"Show it in these colours"]})]},"palette"):null,l.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:`\
Colours in the file · ${l.length}${l.length>=32?"+":""}`}),a("div",{className:"cs-v-sw",children:l.map(v=>a("button",{onClick:o(()=>{n(v)},"onClick"),style:{background:v},title:`${v} · click to copy`,
type:"button"},v))})]},"colours"):null,t.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Checks"}),...t.map((v,K)=>f("span",{className:`cs-v-check${v.ok?
"":" bad"}`,children:[a(L,{name:v.ok?"check":"warning",size:12}),v.text]},K))]},"checks"):null,i==="cover"?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Sho\
wn on"}),a("span",{className:"cs-v-text",children:"Its Games page card and the Build page"})]},"shown"):s?.usedIn?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"\
Used in"}),...s.usedIn.length?s.usedIn.map(v=>f("span",{className:"cs-v-text",children:[a("b",{children:v.scene}),` · ${v.count>1?`${v.count}: `:""}${v.as.join(", ")}`]},v.sceneId)):[a("span",{className:"\
cs-faint",children:"Not placed in any scene yet"},"none")]]},"used"):null]}o(Zg,"AssetDetails");function eb({active:e,area:t,asks:n,change:r,disabled:s,image:i,kind:l,loaded:c,name:d,onArea:p,onSend:u,path:h,progress:m,shownView:g,version:b}){let[y,x]=M(""),[E,w]=M(!0),v=G(null),{older:K,shownEntry:S,
shownNumber:N}=b,T=e&&!r;if(D(()=>{T&&v.current?.focus()},[T]),!e)return null;let C=o(async()=>{let A=y.trim();if(!A||!u||s)return;let k=[];t&&i&&k.push(`Only change the area from (${t.x}, ${t.y}) to \
(${t.x+t.w-1}, ${t.y+t.h-1}), in pixels of the ${i.naturalWidth}×${i.naturalHeight} image. Keep everything outside it exactly as it is.`),K&&S&&k.push(`Start from version ${N} (from ${vi(S)}), kept a\
t ${S.file}. The file in the game is a newer version.`),E&&(l==="sprite"||l==="background")&&k.push("When it is done, build the game and show it to me with chromatic_present_game.");let B=k.length?`${A}\


${k.map(P=>`- ${P}`).join(`
`)}`:A;await u(B,t?`${A} (the marked area)`:A,[{path:h,name:c?.name??bt(h)}])&&x("")},"send");return r?[f("div",{className:"cs-v-card",children:[a("span",{className:"cs-faint",children:"You asked"}),a(
"span",{className:"cs-v-text",children:r.text})]},"asked"),f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Progress"}),...(m.length?m:[]).map(A=>f("span",{className:`\
cs-v-step ${A.state}`,children:[A.state==="running"?a("span",{className:"cs-b-spin"}):a(L,{name:A.state==="failed"?"error":"check",size:12}),ot(A)[A.state==="running"?0:1]]},A.id)),m.length?null:a("sp\
an",{className:"cs-faint",children:"Starting…"})]},"progress"),a("span",{className:"cs-grow"},"grow"),a("span",{className:"cs-faint",children:"You can close this. The new version shows up here and i\
n the chat."},"close")]:[a("textarea",{className:"cs-v-input",disabled:!u,onChange:o(A=>x(A.target.value),"onChange"),onKeyDown:o(A=>{A.key==="Enter"&&!A.shiftKey&&!A.nativeEvent?.isComposing&&(A.preventDefault(),
C())},"onKeyDown"),placeholder:u?`What should ${re} change in ${d}?`:"Open this game’s conversation to ask for changes.",ref:v,rows:4,value:y},"input"),t?f("div",{className:"cs-row cs-v-sec",style:{
gap:6},children:[a("span",{className:"cs-v-text",children:`Only the marked area · ${t.w}×${t.h}`}),a("span",{className:"cs-grow"}),a(F,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"ghost",children:"\
Clear"})]},"area"):g==="Image"||g==="Sheet"?a("span",{className:"cs-faint",children:"Drag on the picture to change just one area."},"area"):null,K?a("span",{className:"cs-faint",children:`It starts fr\
om v${N}, the version shown.`},"from"):null,l==="sprite"||l==="background"?f("label",{className:"cs-v-toggle",children:[a("input",{checked:E,onChange:o(A=>w(A.target.checked),"onChange"),type:"checkbo\
x"}),"Build and show the game after"]},"rebuild"):null,f(F,{disabled:!u||s||!y.trim(),onClick:o(()=>{C()},"onClick"),size:"sm",children:[`Send to ${re}`,a("span",{className:"cs-v-kbd",children:"↵"})]},
"send"),a("span",{className:"cs-grow"},"grow"),n.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Asked before"}),...n.slice(-4).map((A,k)=>a("span",{className:"\
cs-faint",title:A,children:`“${A.length>80?`${A.slice(0,80)}…`:A}”`},k))]},"asks"):null]}o(eb,"ChangeForm");function tb(e,t,n){if(!e)return[];let r=e.naturalWidth,s=e.naturalHeight,i=[];try{let l=document.createElement("canvas");l.width=r,l.height=s;let c=l.getContext("2d");c.drawImage(e,0,0);let{data:d}=c.
getImageData(0,0,r,s),p=o((m,g)=>{let b=(g*r+m)*4;return d[b+3]<128?-1:d[b]<<16|d[b+1]<<8|d[b+2]},"colour"),u=o((m,g,b)=>{let y=0,x=0,E=new Set;for(let w=0;w+g<=s;w+=g)for(let v=0;v+m<=r;v+=m){let K=new Set,
S="";for(let N=w;N<w+g;N+=1)for(let T=v;T<v+m;T+=1){let C=p(T,N);S+=`${C},`,b(C)||K.add(C)}E.add(S),y=Math.max(y,K.size),x+=K.size>(b===h?4:3)?1:0}return{worst:y,over:x,unique:E.size}},"tileColours"),
h=o(()=>!1,"noSkip");if(t==="sprite"){let m=u(8,16,b=>b===-1||b===6684416||b>>16<130&&(b>>8&255)>215&&(b&255)<80);i.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more than 3\
 colours (the hardware shows 3 + transparent)`}:{ok:!0,text:`At most ${m.worst} colours per 8×16 tile`});let g=n?.sprite;if(g){let b=g.canvasWidth%8===0&&g.canvasHeight%16===0,y=g.canvasWidth/8*Math.
max(1,g.canvasHeight/16);i.push(b?{ok:!0,text:`${y} hardware ${y===1?"object":"objects"} per frame (8×16 mode)`}:{ok:!1,text:`Frame is ${g.canvasWidth}×${g.canvasHeight}: not a multiple of 8×16`}),
g.numTiles!=null&&i.push({ok:!0,text:`${g.numTiles} tiles in video memory`})}}else if(t==="background"){let m=u(8,8,h);i.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more t\
han 4 colours`}:{ok:!0,text:`At most ${m.worst} colours per 8×8 tile`}),i.push(m.unique>192?{ok:!1,text:`${m.unique} unique tiles (keep it at 192 or fewer)`}:{ok:!0,text:`${m.unique} unique tiles of \
192`})}else if(t==="cover"){let m=new Set,g=!1;for(let b=0;b<s;b+=1)for(let y=0;y<r;y+=1){let x=p(y,b);x===-1?g=!0:m.add(x)}i.push(r===160&&s===144?{ok:!0,text:"160×144, the Chromatic screen size"}:{
ok:!1,text:`${r}×${s}: covers are 160×144`}),i.push(m.size<=32?{ok:!0,text:`${m.size} colours (32 at most)`}:{ok:!1,text:`${m.size} colours: covers use 32 at most`}),i.push(g?{ok:!1,text:"Has transp\
arent pixels: covers are opaque"}:{ok:!0,text:"Opaque"})}}catch{return[]}return i}o(tb,"artChecks");var pp={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};function nb(e,t,n){let r=je(Gt),[s,i]=M(null);return D(()=>{if(!e){
i(null);return}let l=!0;return De(Xu,{path:e,root:r},2e4).then(c=>l&&i(c?.ok?{path:e,root:r,answer:c}:null)).catch(()=>l&&i(null)),()=>{l=!1}},[e,r,t,n]),s&&s.path===e&&s.root===r?s.answer:null}o(nb,"\
useAssetInfo");function rb(e,t){let n=je(Gt),r=Ld(),[s,i]=M({}),l=e.join(`
`);return D(()=>{let c=!0;i({});let d=e.map(p=>Fd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(rb,"useImages");function ob({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=rb(s,`scene:${r}`),l=G(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return fe(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let b=(Number(m.x)||0)*8-jd(m.canvasWidth),y=((Number(m.y)||0)+
1)*8-m.canvasHeight;ao(u,Kr(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:b*t,scale:t,top:y*t,width:m.canvasWidth}),n&&m.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,y*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),u.restore())}},[e,i,t,n,r,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(ob,"SceneCanvas");function sb({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ver-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,
n?.genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(sb,"CoverInGame");function yl({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=G(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return fe(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let m=Kr(e,i);l&&(h.globalAlpha=.28,ao(h,m,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),ao(h,
m,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(yl,"SpriteFrameCanvas");var Ai=[1,2,3,4,6,8,12,16];function ib(e){let[t,n]=M({width:0,height:0});return fe(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");if(s(),typeof ResizeObserver>
"u")return;let i=new ResizeObserver(s);return i.observe(r),()=>i.disconnect()},[]),t}o(ib,"useBoxSize");function ab(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min((e.width-r)/t,(e.
height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(ab,"fitScale");function lb({image:e,scale:t,grid:n,gridSize:r=[8,8],area:s,onArea:i,picking:l}){let c=G(null),d=e?e.naturalWidth:0,
p=e?e.naturalHeight:0,u=o(h=>{let m=h.currentTarget.getBoundingClientRect();return{x:Math.max(0,Math.min(d,Math.round((h.clientX-m.left)/t))),y:Math.max(0,Math.min(p,Math.round((h.clientY-m.top)/t)))}},
"point");return f("div",{className:`cs-v-canvas${l?" picking":""}`,onPointerDown:l?h=>{h.currentTarget.setPointerCapture?.(h.pointerId),c.current=u(h),i({x:c.current.x,y:c.current.y,w:0,h:0})}:void 0,
onPointerMove:l?h=>{if(!c.current)return;let m=u(h);i({x:Math.min(m.x,c.current.x),y:Math.min(m.y,c.current.y),w:Math.abs(m.x-c.current.x),h:Math.abs(m.y-c.current.y)})}:void 0,onPointerUp:l?()=>{c.current=
null,i(h=>h&&h.w>=2&&h.h>=2?h:null)}:void 0,style:{height:`${p*t}px`,width:`${d*t}px`},children:[e?a(rh,{frame:{x:0,y:0,w:d,h:p},image:e,scale:t}):null,n&&t>=2?a("span",{"aria-hidden":!0,className:"cs\
-v-grid",style:{backgroundSize:`${r[0]*t}px ${r[1]*t}px`}}):null,s?a("span",{"aria-hidden":!0,className:"cs-v-area",style:{height:`${s.h*t}px`,left:`${s.x*t}px`,top:`${s.y*t}px`,width:`${s.w*t}px`},children:a(
"em",{children:`${s.w}×${s.h} at ${s.x}, ${s.y}`})}):null]})}o(lb,"ImageStage");function cb({area:e,children:t,kind:n,picking:r,running:s,shownView:i,stageRef:l,working:c,playback:d,scenePicker:p}){let u=G(null),{animation:h,animations:m,colors:g,frame:b,frames:y,image:x,onion:E,
playing:w,setAnimationIndex:v,setFrame:K,setOnion:S,setPlaying:N,sprite:T}=d,{scene:C,scenes:A,setSceneIndex:k}=p,B=[];return i==="Animation"&&m.length&&B.push(a("div",{className:"cs-v-float tl",children:m.
map((P,R)=>a("button",{"aria-pressed":P===h,className:`cs-v-chip${P===h?" on":""}`,onClick:o(()=>v(R),"onClick"),type:"button",children:P.name},P.slot))},"anims"),f("div",{className:"cs-v-float tr",children:[
a("button",{"aria-label":w?"Pause":"Play",className:"cs-v-chip",onClick:o(()=>N(P=>!P),"onClick"),type:"button",children:a(L,{name:w?"debug-pause":"play",size:12})}),a("span",{className:"cs-v-chip qui\
et",title:"The speed the game plays it at",children:T?.animSpeed!=null&&Number(T.animSpeed)<255?`${Math.round(60/(Number(T.animSpeed)+1)*10)/10} fps`:"Not animated in game"}),a("button",{"aria-pressed":E,
className:`cs-v-chip${E?" on":""}`,onClick:o(()=>S(P=>!P),"onClick"),type:"button",children:"Onion skin"})]},"play"),y.length>1?a("div",{className:"cs-v-float bottom",children:y.map((P,R)=>a("button",
{"aria-label":`Frame ${R+1}`,"aria-pressed":R===b,className:`cs-v-frame${R===b?" on":""}`,onClick:o(()=>{N(!1),K(R)},"onClick"),type:"button",children:a(yl,{colors:g,flip:h.flip,image:x,scale:Math.max(
1,Math.floor(36/Math.max(T.canvasWidth,T.canvasHeight))),sprite:T,tiles:P})},R))},"frames"):null),i==="In game"&&n!=="cover"&&A.length&&B.push(f("div",{className:"cs-v-float tl",children:[...A.map((P,R)=>a(
"button",{"aria-pressed":P===C,className:`cs-v-chip${P===C?" on":""}`,onClick:o(()=>k(R),"onClick"),type:"button",children:P.name},P.id??R))]},"scenes"),a("span",{className:"cs-v-float br cs-v-chip qu\
iet",children:"As the scene starts, from the project files"},"note")),r&&!e&&B.push(a("span",{className:"cs-v-float bottom cs-v-chip quiet",children:"Drag on the picture to mark the area to change"},"\
hint")),c&&B.push(f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:s?`${re}: ${ot(s)[0]}`:`${re} is working on it`})]},"working")),f("div",{className:`c\
s-v-stage${n==="sprite"&&i!=="In game"?" checker":""}`,children:[a("div",{className:`cs-v-scroll${r?"":" pannable"}`,onPointerDown:o(P=>{let R=l.current;r||P.button!==0||!R||R.scrollWidth<=R.clientWidth&&
R.scrollHeight<=R.clientHeight||(u.current={x:P.clientX,y:P.clientY,left:R.scrollLeft,top:R.scrollTop},R.setPointerCapture?.(P.pointerId))},"onPointerDown"),onPointerMove:o(P=>{let R=l.current;u.current&&
R&&(R.scrollLeft=u.current.left-(P.clientX-u.current.x),R.scrollTop=u.current.top-(P.clientY-u.current.y))},"onPointerMove"),onPointerUp:o(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"\
cs-v-stage-in",children:t})}),...B]})}o(cb,"StageViewport");function db({ctx:e,assets:t,index:n,onIndex:r,onClose:s,onSend:i,opener:l,chat:c,root:d,game:p,stored:u,turns:h}){let m=t[n],g=m?.path??null,[b,y]=M(0),x=c?.lastAssetChange,[E,w]=M(()=>({last:x,byPath:new Map}));
x&&E.last!==x&&w({last:x,byPath:new Map(E.byPath).set(x.path,x)});let v=E.byPath.get(g),K=nb(g,b,v),S=Qt(g,m?.version),N=Jg({path:g,original:m?.version,edit:v,info:K,root:d,canRestore:o(()=>!dp(Ke.get()[u]),
"canRestore"),onRefresh:o(()=>y(ee=>ee+1),"onRefresh")}),{state:T,loaded:C,shownNumber:A}=N,k=Ud(C?.dataUrl),B=K?.kind??(C?.sprite?"sprite":S.asset?.kind)??"image",P=K?.sprite??null,R=le(()=>Zf(P),[P]),
_=K?.scenes??[],j=B==="cover"?["Image","In game"]:B==="sprite"?[...R.length?["Animation"]:[],"Sheet",..._.length?["In game"]:[]]:B==="background"&&_.length?["Image","In game"]:["Image"],[O,$]=M(null),
z=j.includes(O)?O:j[0],[Y,q]=M("Details"),[ae,J]=M("fit"),[Q,ie]=M(!1),[ge,ne]=M(null),[Oe,se]=M(!0),[V,te]=M(0),[de,xe]=M(0),[ve,qe]=M(!0),[Ne,_e]=M(!1),[Ie,Ae]=M(0),xt=G(null),yt=ib(xt),Zt=G(null),en=le(
()=>k?oh(k,32):[],[k]),tn=le(()=>tb(k,B,K),[k,B,K]),nn=P?.name||C?.sprite?.name||C?.name||bt(g??""),Be=R[Math.min(V,Math.max(0,R.length-1))]??null,Me=Be?.frames??[],Qr=Wa(P?.animSpeed),rn=Oe?K?.palette?.
colors:null,ct=c?.assetChange,Ct=ct?.path===g,Fn=N.restoring||!cp(c),To=[...new Set(t.filter(ee=>ee.path===g&&ee.ask).map(ee=>ee.ask))];D(()=>{$(null),ne(null),xe(0),te(0),Ae(0),J("fit")},[g,m?.version]),
D(()=>xe(0),[V]),D(()=>{if(!R.length)return;let ee=R.findIndex(W=>/walk|run|moving/i.test(W.name)&&W.frames.length>1);te(ee===-1?Math.max(0,R.findIndex(W=>W.frames.length>1)):ee)},[R]),D(()=>{if(z!=="\
Animation"||!ve||Me.length<2)return;let ee=setInterval(()=>xe(W=>(W+1)%Me.length),Qr);return()=>clearInterval(ee)},[z,ve,Me.length,Qr]),D(()=>{Y!=="Change"&&ne(null)},[Y]),fe(()=>{let ee=l??document.activeElement,
W=Zt.current;return W?.focus({preventScroll:!0}),()=>{let ue=document.activeElement;ee?.isConnected&&(W?.contains(ue)||ue===document.body)&&ee.focus({preventScroll:!0})}},[l]);let Dt=_[Math.min(Ie,Math.
max(0,_.length-1))]??null,gn=k?.naturalWidth??0,ur=k?.naturalHeight??0;z==="Animation"&&P?(gn=P.canvasWidth,ur=P.canvasHeight):z==="In game"&&Dt&&(gn=(Number(Dt.width)||20)*8,ur=(Number(Dt.height)||18)*
8);let dt=ab(yt,gn,ur,z==="Animation"?140:48),He=ae==="fit"?dt:ae,Ln=z!=="In game"||B!=="cover";if(D(()=>{let ee=o(W=>{let ue=/^(TEXTAREA|INPUT|SELECT)$/.test(W.target?.tagName??"");if(W.key==="Escape")
W.preventDefault(),ge?ne(null):s();else{if(ue)return;W.key==="ArrowRight"&&t.length>1?(W.preventDefault(),r((n+1)%t.length)):W.key==="ArrowLeft"&&t.length>1?(W.preventDefault(),r((n-1+t.length)%t.length)):
(W.key===","||W.key===".")&&z==="Animation"&&Me.length>1?(W.preventDefault(),qe(!1),xe(ye=>(ye+(W.key==="."?1:Me.length-1))%Me.length)):W.key===" "&&z==="Animation"&&!W.target?.closest?.("button")?(W.
preventDefault(),qe(ye=>!ye)):W.key==="+"||W.key==="="?J(ye=>Ai.find(Re=>Re>(ye==="fit"?He:ye))??16):W.key==="-"&&J(ye=>[...Ai].reverse().find(Re=>Re<(ye==="fit"?He:ye))??1)}},"onKey");return window.addEventListener(
"keydown",ee),()=>window.removeEventListener("keydown",ee)},[ge,t.length,He,Me.length,n,s,r,z]),D(()=>{let ee=xt.current;if(!ee||!Ln)return;let W=o(ue=>{ue.preventDefault(),J(ye=>{let Re=ye==="fit"?He:
ye;return ue.deltaY<0?Ai.find($e=>$e>Re)??16:[...Ai].reverse().find($e=>$e<Re)??1})},"onWheel");return ee.addEventListener("wheel",W,{passive:!1}),()=>ee.removeEventListener("wheel",W)},[Ln,He]),!m)return null;
let Vr=o(async()=>{try{let ee=await(await fetch(C.dataUrl)).blob();await navigator.clipboard.write([new ClipboardItem({[ee.type]:ee})]),I.notify({kind:"success",message:"Image copied"})}catch{let ee=await e.
os?.writeClipboard?.(g).catch(()=>!1);I.notify({kind:"info",message:ee?"The image could not be copied, so its path was.":"The image could not be copied."})}},"copyImage"),Po=o(async ee=>{let W=await e.
os?.writeClipboard?.(ee).catch(()=>!1);I.notify({kind:W?"success":"info",message:W?`${ee} copied`:ee})},"copyColour"),mr=Ct?h.findLast(ee=>ee.user?.assetChange===ct):null,Jr=mr?po(mr,d).steps.slice(-6):
[],Lt=Jr.find(ee=>ee.state==="running")??null,fr=Y==="Change"&&(z==="Image"||z==="Sheet")&&!Ct,jt;if(T==="loading"||!k&&T!=="none")jt=a("span",{className:"cs-b-th lg loading"});else if(!k)jt=a("p",{className:"\
cs-small",children:"This picture could not be loaded."});else if(z==="Animation"&&Be){let ee=Me[Math.min(de,Me.length-1)]??[],W=Ne&&Me.length>1?Me[(de+Me.length-1)%Me.length]:null;jt=a(yl,{colors:rn,flip:Be.
flip,image:k,scale:He,sprite:P,tiles:ee,under:W})}else if(z==="In game"&&B==="cover")jt=a(sb,{game:p,image:k});else if(z==="In game"&&Dt)jt=a(ob,{highlight:B==="sprite"?P?.id:null,refresh:b,scale:He,scene:Dt});else{
let ee=B==="sprite"&&rn?Kr(k,rn):null;jt=a(lb,{area:ge,grid:Q,gridSize:B==="sprite"?[8,16]:[8,8],image:ee&&ee!==k?eh(ee,k):k,onArea:ne,picking:fr,scale:He})}return a("div",{className:"cs-b-dim",onClick:s,
children:f("div",{"aria-label":`${nn}, ${pp[B]??"Image"}`,"aria-modal":"true",className:"cs-v",onClick:o(ee=>ee.stopPropagation(),"onClick"),ref:Zt,role:"dialog",tabIndex:-1,children:[f("div",{className:"\
cs-v-top",children:[a("span",{className:"cs-eyebrow",children:pp[B]??"Image"}),a("b",{className:"cs-v-name",title:g,children:nn}),a("span",{className:"cs-faint cs-b-ell",title:g,children:[K?.relative??
C?.relative??C?.name??"",C?`${C.width}×${C.height}`:"",B==="sprite"&&P?`${R.length} ${R.length===1?"animation":"animations"} of ${P.canvasWidth}×${P.canvasHeight}`:"",A?`v${A}`:""].filter(Boolean).join(
" · ")}),a("span",{className:"cs-grow"}),j.length>1?a("div",{className:"cs-v-seg",role:"tablist",children:j.map(ee=>a("button",{"aria-selected":ee===z,className:ee===z?"on":"",onClick:o(()=>$(ee),"on\
Click"),role:"tab",type:"button",children:ee},ee))}):null,Ln?f("div",{className:"cs-v-zoom",children:[a("button",{className:`cs-v-chip${ae==="fit"?" on":""}`,onClick:o(()=>J("fit"),"onClick"),title:"F\
it (the biggest whole zoom that fits)",type:"button",children:"Fit"}),...[1,2,3,4,8].map(ee=>a("button",{className:`cs-v-chip${ae===ee?" on":""}`,onClick:o(()=>J(ee),"onClick"),type:"button",children:`${ee}\
×`},ee)),z==="Image"||z==="Sheet"?a("button",{"aria-pressed":Q,className:`cs-v-chip${Q?" on":""}`,onClick:o(()=>ie(ee=>!ee),"onClick"),title:B==="sprite"?"8×16 tile grid":"8×8 tile grid",type:"butt\
on",children:a(L,{name:"symbol-numeric",size:12})}):null]}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:s,type:"button",children:a(L,{name:"close",size:14})})]}),f("div",{className:"\
cs-v-body",children:[a(cb,{area:ge,kind:B,picking:fr,running:Lt,shownView:z,stageRef:xt,working:Ct,playback:{animation:Be,animations:R,colors:rn,frame:de,frames:Me,image:k,onion:Ne,playing:ve,setAnimationIndex:te,
setFrame:xe,setOnion:_e,setPlaying:qe,sprite:P},scenePicker:{scene:Dt,scenes:_,setSceneIndex:Ae},children:jt}),f("div",{className:"cs-v-side",children:[a("div",{className:"cs-v-tabs",role:"tablist",children:[
"Details","Change"].map(ee=>f("button",{"aria-selected":Y===ee,className:Y===ee?"on":"",onClick:o(()=>q(ee),"onClick"),role:"tab",type:"button",children:[ee,ee==="Change"&&Ct?a("span",{className:"cs-b\
-spin"}):null]},ee))}),f("div",{className:"cs-v-pane",children:[Y==="Details"?a(Zg,{asset:m,checks:tn,copyColour:Po,gameColours:Oe,info:K,kind:B,palette:en,setGameColours:se,version:N,restoreBlocked:dp(
c)}):null,a(eb,{active:Y==="Change",area:ge,asks:To,change:Ct?ct:null,disabled:Fn,image:k,kind:B,loaded:C,name:nn,onArea:ne,onSend:i,path:g,progress:Jr,shownView:z,version:N},g)]})]})]}),f("div",{className:"\
cs-v-foot",children:[a(Xg,{path:g,version:N,working:Ct}),a("span",{className:"cs-grow"}),t.length>1?a("span",{className:"cs-faint cs-v-nav",children:`← → other pictures · ${n+1} of ${t.length}`}):
null,f(F,{onClick:o(()=>{Rn(e,g,"The file is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"folder-opened",size:13}),"Show in folder"]}),
C?f(F,{onClick:o(()=>{Vr()},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"copy",size:13}),"Copy image"]}):null]})]})})}o(db,"AssetViewer");var Uk=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function pb(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(Uk)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(pb,"readingPlace");var wl=new Map;function ub(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
wl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):wl.delete(e)}o(ub,"keepPlace");function up(e,t,n){let r=t.findIndex(s=>s.key===wl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(up,"placeLimit");function mb(e,t){let n=wl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(mb,"returnToPlace");function fb(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(fb,"firstSend");function hb(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(hb,"settleEntries");var $k={added:"+",changed:"~",removed:"−"};function gb(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Jo(r)?r:Xo(t,r));return s?{path:s,version:n,kind:Xn(s),step:e.text}:null}o(gb,"changeImage");
function bb(e,t){let n=Ja(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:gb(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&/\.(png|gif|jpe?g|webp)$/i.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).
map(u=>u.image.path),...n.map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{
changes:[...s,...d.map(u=>({kind:"changed",text:bt(u),unlisted:!0,image:gb({asset:u,text:bt(u)},t,c)}))],edited:l,primary:i}}o(bb,"buildCardArt");function Wk({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,
onSend:l}){let c=t?`reply:${t}`:null,d=n?`reply:${n}`:null,p=Sr(t?e:null,c),u=Sr(e,d),h=je(Gt),[m,g]=M(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let y=u.asset.sprite?.
name||u.asset.name,x=o(async()=>{g("busy");try{let v=await De(ia,{path:e,root:h,version:p.asset.versionId},2e4);if(!v?.ok)throw new Error(v?.error??"It could not be put back.");Zo(e,v.path),g("undone")}catch(v){
g(null),I.notify({kind:"error",message:`Could not undo ${y}: ${ce(v).message}`})}},"undo"),E=o((v,K,S)=>a("button",{"aria-label":b?`Look closer at ${K.toLowerCase()} version of ${y}`:`Look closer at ${y}`,
className:S?"cs-b-ba-side now":"cs-b-ba-side",onClick:o(N=>i?.({path:e,version:S?d:c,kind:Xn(e),step:K},N.currentTarget),"onClick"),type:"button",children:a(Kn,{loaded:v})}),"side"),w=b&&r&&m!=="kept";
return f("div",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?E(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,E(u.
asset,b?"After":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&m!=="undone"?a(F,{disabled:m==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,
w&&m!=="undone"?a(F,{disabled:m==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),w&&m==="undone"?f("div",{className:"cs-row",children:[
a("span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(F,{onClick:o(()=>l?.(`I put back the earlier version of ${bt(e)}. Please build the game \
again.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(Wk,"BeforeAfter");function xb({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-\
b-bc-mark",children:$k[e.kind]??"~"}),e.image?a(lo,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(xb,"ChangeRow");function qk({change:e,onOpen:t}){let{state:n}=Sr(e.image.path,
e.image.version);return n==="none"?null:a(xb,{change:e,onOpen:t})}o(qk,"UnlistedRow");function Hk({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?qk:
xb,{change:n,onOpen:t},r))})}o(Hk,"ChangeList");function yb({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(L,{name:e,size:13})})}o(yb,"Mark");function mp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a(yb,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(mp,"Lines");function gs({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(gs,"Section");function wb({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:m,playLabel:g}){let[b,y]=M(!1),x=s?.state==="failed",{changes:E,edited:w}=e,{tested:v,failed:K,untested:S}=wf(l),N=l?.notes??
[],T=l?.difficulty,C=i.unfinished,A=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?bt(t):"Done"),k=l?.summary,B=[...new Set([t,...w])].filter(Boolean),P=[[v.length,"check","ok","play-tested"],
[K.length,"close","bad","failed"],[S.length,"circle-large",null,"not tested"],[N.length,"warning","warn",N.length===1?"note":"notes"]].filter(([O])=>O),R=k||E.length||P.length||T||C||n,_=B.map(O=>a(Wk,
{actions:d&&!u,alone:!s&&O===t,from:i.startedAt,onOpen:h,onSend:m,path:O,to:i.endedAt},O)),j=p&&!x;return f("div",{className:x?"cs-b-bc bad":j?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...j?_:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:j?A:void 0,children:A}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?Bn(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...j?[]:_,P.length?a("ul",{className:"cs-b-bc-counts",
children:P.map(([O,$,z,Y])=>f("li",{children:[a(yb,{icon:$,tone:z}),a("b",{children:O}),a("span",{children:Y})]},Y))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(F,{onClick:o(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${re} to fix it`})}):null,R?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>y(!b),"onClick"),type:"button",children:["Details",a(L,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[k?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:k}):null,C?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].
filter(Boolean).map((O,$)=>a("p",{children:O},$))]}):null,E.length?a(gs,{heading:E.every(O=>O.kind==="added")?"Made":"Changed",wide:!0,children:a(Hk,{changes:E,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,v.length?a(gs,{heading:"Play-tested",wide:!0,children:a(mp,{icon:"check",lines:v,tone:"ok"})}):null,K.length?a(gs,{heading:"Failed",wide:!0,children:a(mp,{icon:"close",
lines:K,tone:"bad"})}):null,S.length?a(gs,{heading:"Not tested",children:a(mp,{icon:"circle-large",lines:S,one:!0})}):null,N.length?a(gs,{heading:"You might notice",children:N.map((O,$)=>a("p",{children:O},
$))}):null,T?a(gs,{heading:"Difficulty",children:a("p",{children:T})}):null]}):null]})}o(wb,"BuildCard");function vb({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>qo(e,n),"onClick"),type:"button",children:n},n))})}o(vb,"NextSteps");function Ab({frames:e,onOpen:t}){let[n,r]=M(0),[s,i]=M(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Qt(c.path,c.version),p=l===e.length-1;return D(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(lo,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(L,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Ab,"FrameReplay");function kb({helper:e,now:t}){let n=er(e,t),r=Wh(e),s=[e.model?["Model",Xe(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Tr(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(kb,"HelperCard");function vl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=$h(e),time:c=null}){let[d,p]=M(!1),u=sl[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(fo,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Tr(er(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
L,{name:"chevron-right",size:12})})]}),d&&s?a(kb,{helper:e,now:t}):null]})}o(vl,"HelperRow");function Yk({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(Yk,"Summary");function Eb({helpers:e,stored:t,picked:n=null}){
let[r,s]=M(!1),i=e.some(d=>d.status==="working"),l=Jt(i),c=e.map(d=>a(vl,{helper:d,now:l,onOpen:o(()=>Pa(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(fo,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(Yk,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Tr(qh(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(L,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Eb,"HelperGroup");function Sb({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(vl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Pa(n,e.helper):null,time:Bn(t),title:s})})}o(Sb,"HelperNotice");function Kb({helpers:e,stored:t}){let[n,r]=M(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await Oa(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(F,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Kb,"HelperWaiting");var Qk="800px 0px",Nb=new WeakMap;function Vk(e,t){let n=e.closest(".cs-b-tx"),r=Nb.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:Qk})},Nb.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(Vk,"whenNear");function Cb(){let e=G(null),[t,n]=M(
typeof IntersectionObserver!="function");return D(()=>t||!e.current?void 0:Vk(e.current,()=>n(!0)),[t]),[e,t]}o(Cb,"useNearView");function bs({since:e}){let t=Jt(!!e);return e?ns(t-e):""}o(bs,"Elapsed");var Jk=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Bb(e){let[t,n]=M({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
Jk()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(Bb,"useFoldBody");var Al=/\s*\((recommended|suggested)\)\s*$/i;function Xk({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=M({}),[l,c]=M({}),[d,p]=M(!1),u=r.every(b=>s[b.qid]),h=o((b,y)=>i(x=>({...x,[b]:y})),"pick"),m=G(null);D(()=>{let b=o(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let E=Number(y.key),w=r.find(K=>!s[K.qid])??r[r.length-1],v=Array.isArray(w?.choices)?w.choices:[];E>=1&&E<=v.length&&(y.preventDefault(),h(w.qid,v[E-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await Rd(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,E)=>{let w=Al.test(x),v=x.replace(Al,"");return f("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:E+1}),a("span",{className:"cs-grow",children:v}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let E=x.target.value;c(w=>({...w,[b.qid]:E})),h(b.qid,E.trim()?E:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(F,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${re} is waiting for you`}),a(F,{onClick:o(()=>En(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(Xk,"BuildQuestions");function Rb({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>oi[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(L,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${re} needs your OK`:`${re} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(F,
{onClick:o(()=>{Rd(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:oi[i]},i)),a("span",{className:"cs-grow"}),a(F,{onClick:o(()=>En(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(Xk,{item:t,stored:e})]})}o(Rb,"BuildPromptCard");var Zk=[],kl="cs-b-fold";function eE({text:e}){let t=G(null),[n,r]=M(!1),[s,i]=M(!1),l=G(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");fe(
()=>{(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),fe(()=>{if(typeof ResizeObserver!="function")return;let h=new ResizeObserver(c);return h.observe(t.current),()=>h.disconnect()},[]);let d=o(()=>{
t.current.dispatchEvent(new window.CustomEvent(kl,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a("span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onCl\
ick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(eE,
"Thought");function El({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[
a("span",{className:"cs-b-ico",children:a(L,{name:t?"thinking":"comment",size:12})}),t?a(eE,{text:e.text.trim()}):a(Vt,{featuredPaths:Zk,item:e,onOpenAsset:r,root:n})]})})}o(El,"Said");function tE({item:e}){
let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f("div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-t\
ool-line",children:[a("span",{className:"cs-b-ico",children:a(L,{name:"check",size:12})}),a("span",{className:"cs-b-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),
t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).replace(Al,"")},r))}):null]})}o(tE,"Answered");function bo({at:e,since:t,children:n}){
return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?ns(e-t):""}),n]})}o(bo,"TraceRow");function nE({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,
className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(th,{asset:n})},`${n.path}#${n.version}`))})}o(nE,"AssetStack");function ki({parts:e,live:t,startedAt:n,endedAt:r,
status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Io(),[u,h]=ii(c&&`fold:${c}`,null),m=u?.live===t?u.shown:t&&!d,g=Bb(m&&e.entries.length>0),b=G(null),y=G(!1);fe(()=>{let A=b.current?.parentElement.
nextElementSibling;!m&&y.current&&(y.current=!1,b.current.focus()),A&&(A.inert=!m)},[m]);let x=e.steps.length,E=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(L,{name:s==="interrupted"?"de\
bug-stop":s==="error"?"error":"check",size:12}),v=n&&r?ts(r-n):null,K=t?e.running?ot(e.running)[0]:"Working…":s==="interrupted"?"Stopped":null,S=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(
A=>A.type==="thought")?"Thought":"Activity",N=new Map;for(let A of e.assets){let k=N.get(A.version)??[];k.push(A),N.set(A.version,k)}let T=Ja(e,i),C=g.drawn?e.entries.map((A,k)=>A.type==="step"?a(bo,{
at:A.tool.startedAt,since:n,children:a(uo,{assets:N.get(A.tool.id)??[],freshFrom:E,named:!0,onOpenAsset:l,tool:A.tool})},A.tool.id??`step${k}`):a(bo,{at:A.item.at,since:n,children:A.type==="asked"?a(tE,
{item:A.item}):a(El,{item:A.item,onOpenAsset:l,root:i,thought:A.type==="thought"})},`${A.type}${k}`)):null;return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("\
div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[
a("span",{className:`cs-b-ico ${s??""}`,children:w}),K?a("b",{children:K}):null,S?a("span",{children:S}):null,t?a("span",{className:"cs-b-dur",children:a(bs,{since:n})}):v?a("span",{className:"cs-b-du\
r",children:v}):null,a(L,{name:m?"chevron-down":"chevron-right",size:12})]}),T.length&&!m?f("button",{"aria-label":`See the ${T.length===1?"picture":`${T.length} pictures`} this made`,className:"cs-b-\
wk-assets",id:p,onClick:o(A=>l?.(T[0],A.currentTarget),"onClick"),type:"button",children:[a(nE,{assets:T}),a("span",{children:`${T.length} ${T.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",
{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:o(()=>y.current=!1,"onBlur"),onFocus:o(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a(
"div",{children:a("div",{className:"cs-b-wk-body",children:C})})}):null]})}o(ki,"Worked");function Mb({user:e,notice:t=null,stored:n}){return e.notice?a(Sb,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(za,{item:r},wr(r)))}):null,a("span",{children:e.text})]})}o(Mb,"UserMessage");function rE({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:E,helpers:w=null,pickedHelper:v=null}){let K=w?.helpers??[],S=Sh(po(e,d),w?.stepIds??
[]),N=K.filter(Ne=>Ne.status==="working"&&(Ne.waited||!t)),T=e.user,C=S.end,A=C?.at??null,k=t||e.items.length>0,B=T?.at??C?.startedAt??null,P=je(Rr).quiet,R=t||!P&&S.entries.length>0,_=C?.status==="co\
mplete"&&l?.state==="failed"?"error":C?.status??null,j=S.report,O=!t&&(l||j),$=t?null:bb(S,d),z=l?.state==="failed"?null:$?.primary,Y=S.frames,q=Y.at(-1)??null,ae=[...S.assets];for(let Ne of[...Y,...li(
S.replies,d),...$?.changes.map(_e=>_e.image)??[]])Ne&&!ae.some(_e=>_e.path===Ne.path&&_e.version===Ne.version)&&ae.push(Ne);T?.text&&ae.forEach((Ne,_e)=>{ae[_e]={...Ne,ask:T.text}});let J=G(null);J.current=
{assets:ae,ask:T?.text};let Q=he((Ne,_e)=>{let{assets:Ie,ask:Ae}=J.current,xt=Ie.findIndex(yt=>yt.path===Ne.path&&yt.version===Ne.version);xt===-1?y([...Ie,{...Ne,ask:Ae}],Ie.length,_e):y(Ie,xt,_e)},[
y]),ie=h&&!s,[ge,ne]=Cb(),Oe=!t&&l?.state!=="failed"&&!z&&q?a(Ab,{frames:Y,onOpen:Q}):null,se=z?l?[]:[z]:Oe?Y.map(Ne=>Ne.path):[],V=null,te=null;i&&c&&(s?te=O?a("span",{children:`Playable again when ${re}\
 finishes`}):null:ie?V=a(fs,{build:l,ctx:p,game:c,note:S.note,onClose:g,onFrame:b,report:j,stored:u},`player:${c.id}`):Tn(c)?V=a(go,{game:c,onPlay:m,state:"ready"}):V=a(go,{game:c,state:"unplayable"}));
let de=ie||O||z?null:V,xe=O||z?a(wb,{art:$,primary:z,replay:Oe,play:ie?null:V,at:A,build:l,chatBusy:s,isLast:E,line:!!l&&!i,onOpenAsset:Q,onSend:x,parts:{...S,startedAt:B??null,endedAt:C?.at??null},playLabel:te,
report:j}):Oe,ve=S.outro.map((Ne,_e)=>a(Vt,{item:Ne,featuredPaths:se,onOpenAsset:Q,root:d},`o${_e}`)),qe=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ge,children:[T?a(
Mb,{notice:w?.notice,stored:u,user:T}):null,...e.items.filter(Ne=>Ne.kind==="user"&&Ne.followup).map((Ne,_e)=>a(Mb,{user:Ne},Ne.submission??`followup${_e}`)),k?f("div",{className:"cs-b-her",children:[
T?.model&&r&&(T.model!==r.model||(T.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${Xe(T.model).name}${T.effort?` · ${Br(T.effort)}`:""}`}):null,...S.intro.map((Ne,_e)=>a(Vt,{
item:Ne,featuredPaths:se,onOpenAsset:Q,root:d},`i${_e}`)),R?a(ki,{endedAt:C?.at??null,folded:P,foldKey:u&&`${u}:${e.key}`,live:t,onOpenAsset:Q,parts:S,root:d,startedAt:B??n??(t?Date.now():null),status:_},
"worked"):null,K.length?a(Eb,{helpers:K,picked:v,stored:u},"helpers"):null,N.length?a(Kb,{helpers:N,stored:u},"waiting"):null,...ve,xe,ie?V:null,de&&S.note?f("div",{className:"cs-b-bc",children:[de,a(
"div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:S.note})})]}):de,...S.errors.map((Ne,_e)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(L,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:Ne.text}),E&&!s&&Ne.resend?a("div",{className:"cs-row",children:a(F,{onClick:o(()=>x(Ne.resend.
text,Ne.resend.shown,Ne.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${_e}`)),S.buildFailed&&!t&&!O?f("div",{className:"cs-b-card bad",children:[f("\
div",{className:"cs-row",children:[a(L,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:S.buildFailed}),E&&!s?a("div",{className:"cs-row",children:a(
F,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${re} to fix it`})}):null]}):null,C?.status==="interrupted"&&E&&!s?f("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(F,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,E&&!s&&!t?a(vb,{stored:u,suggestions:j?.suggestions}):null]}):null]});return a(Od.Provider,{value:!ne,children:qe})}o(rE,"TurnView");var oE=o((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Tb=br(rE,(e,t)=>oE(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var xs=40,Pb=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function _b({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let m=je(Rr),g=t?.items??[],b=le(()=>Zn(g),[g]),y=G(new Map),x=le(()=>{let V=new Map;for(let te of Va(b)){let de=JSON.stringify(te),xe=y.current.get(te.key),ve=xe&&xe.sig===de?xe.build:te;y.current.set(
te.key,{sig:de,build:ve}),V.set(te.index,ve)}return V},[b]),E=G(new Map),w=le(()=>{let V=new Map;for(let[te,de]of Za(b,t?.helpers)){let xe=JSON.stringify(de),ve=E.current.get(te);E.current.set(te,ve&&
ve.sig===xe?ve:{sig:xe,bundle:de}),V.set(te,E.current.get(te).bundle)}return V},[b,t?.helpers]),v=Z(Ho),K=le(()=>v?.stored===n?el(w,v):null,[w,v,n]),S=je(Gt),N=G(null),T=G(!0),[C,A]=M(!1),[k,B]=M(()=>up(
n,b,xs)??xs),P=G(!1),[R,_]=M(null),j=!!t?.busy;fe(()=>{let V=up(n,b,xs);P.current=V!==null,T.current=V===null,B(V??xs),A(V!==null),_(null)},[n]),fe(()=>{fb(g)||hb(N.current)},[n,k]);let O=G(null);fe(()=>{
let V=N.current;V&&(P.current?(P.current=!1,mb(n,V),z()):O.current!=null?(V.scrollTop=V.scrollHeight-O.current,O.current=null):T.current?V.scrollTop=V.scrollHeight:A(!0))},[g,t?.queued,k]);let $=G(null),
z=o(()=>{$.current=pb(N.current)},"noteReading");D(()=>{let V=N.current,te=V?.firstElementChild;if(!te||typeof ResizeObserver!="function")return;let de=new ResizeObserver(()=>{let ve=$.current;O.current==
null&&(T.current?V.scrollTop=V.scrollHeight:ve?.node.isConnected&&(V.scrollTop+=ve.node.getBoundingClientRect().top-V.getBoundingClientRect().top-ve.offset,T.current=!!ve.closing&&Pb(V),A(qe=>qe&&!T.current)))}),
xe=o(ve=>{T.current=!1,$.current={...ve.detail,node:ve.target,offset:ve.target.getBoundingClientRect().top-V.getBoundingClientRect().top}},"hold");return de.observe(te),V.addEventListener(kl,xe),()=>{
de.disconnect(),V.removeEventListener(kl,xe)}},[n]);let Y=o(()=>{let V=N.current;V&&(T.current=Pb(V),z(),ub(n,V,T.current),T.current&&C&&A(!1))},"onScroll"),q=o(()=>{let V=N.current;T.current=!0,A(!1),
V?.scrollTo?.({behavior:"smooth",top:V.scrollHeight})},"jump"),[ae,J]=M(null);D(()=>{if(!u)return;let V=b.findIndex(de=>de.key===u.key);if(V===-1)return;if(V<b.length-k){B(b.length-V);return}let te=N.
current?.querySelector?.(`[data-turn="${u.key}"]`);te&&(h(null),T.current=!1,te.scrollIntoView?.({block:"start"}),z(),J({node:te}))},[u,k,b,h]),D(()=>{if(!ae)return;let{node:V}=ae;V.setAttribute("data\
-flash","true");let te=setTimeout(()=>V.removeAttribute("data-flash"),1600);return()=>{clearTimeout(te),V.removeAttribute("data-flash")}},[ae]);let Q=he((V,te,de)=>_({assets:V,index:te,opener:de}),[]),
ie=le(()=>{for(let V=b.length-1;V>=0;V-=1)if(yh(b[V]))return V;return-1},[b]),ge=Math.max(0,b.length-k),ne=b.length-1,Oe=le(()=>{let V=[],te=null;return b.forEach((de,xe)=>{V[xe]=te,de.user?.model&&(te=
{model:de.user.model,effort:de.user.effort??""})}),V},[b]),se=rl(t);return a(ui.Provider,{value:se,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:Y,ref:N,children:f(
"div",{className:"cs-b-col",children:[ge>0?a("div",{className:"cs-b-earlier",children:a(F,{onClick:o(()=>{let V=N.current;O.current=V?V.scrollHeight-V.scrollTop:null,B(te=>te+xs)},"onClick"),size:"sm",
variant:"ghost",children:`Show ${Math.min(ge,xs)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ge).map((V,te)=>{let de=ge+te;return a(Tb,{build:x.get(de)??null,chatBusy:j,ctx:e,game:de===
ie?r:null,isLast:de===ne,helpers:w.get(V.key)??null,pickedHelper:w.get(V.key)?.helpers.includes(K)?K:null,latestBuild:de===ie,live:j&&de===ne,turnStartedAt:j&&de===ne?t?.turnStartedAt??null:null,previousModel:Oe[de]??
null,onClosePlayer:l,onFrame:c,onOpenAsset:Q,onPlay:i,onSend:d,playerOpen:de===ie&&s,root:S,stored:n,turn:V},V.key)}),...Kd(t).map((V,te)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${re} reads this when it finishes`}),a("span",{children:V.text})]},`q${te}`)),t?.lost?.length&&!j?a(sE,{chat:t,stored:n},
"lost"):null,ie===-1&&(s||Tn(r))&&b.length&&!j?a("div",{className:"cs-b-her",children:s?a(fs,{ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(go,{game:r,onPlay:i,state:"ready"})}):
null,m.tail]})}),C?f("button",{className:"cs-b-jump",onClick:q,type:"button",children:[a(L,{name:"arrow-down",size:12}),"Latest"]}):null,R?a(db,{assets:R.assets,chat:t,ctx:e,game:r,index:R.index,onClose:o(
()=>_(null),"onClose"),onIndex:o(V=>_(te=>({...te,index:V})),"onIndex"),onSend:n?(...V)=>Vg(n,...V):null,opener:R.opener,root:S,stored:n,turns:b}):null]})})}o(_b,"Transcript");function sE({chat:e,stored:t}){
let n=Kd(e).length,r=Aa();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(L,{name:"debug-pause",size:14}),a("b",{children:`${re} stopped partway through`})]}),
a("p",{className:"cs-small",children:`Hermes restarted while ${re} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n}\
 waiting messages`}.`:`Continue to have ${re} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(F,{disabled:!!(e.
resuming||r),onClick:o(()=>{Wf(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(sE,"LostTurnCard");async function Pn(e){let t=await De(bm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Pn,"buildRpc");function Ib({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(bs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(Ib,"BuildPill");var iE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Db({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=M(!1),[d,p]=M(null),[u,h]=M(null),[m,g]=M(!1),b=G(null);D(()=>{
if(!l){h(null);return}let K=!0;p(null),Ga(n.id,r).then(T=>K&&p(T)).catch(()=>K&&p(!1));let S=o(T=>{b.current&&!b.current.contains(T.target)&&c(!1)},"onDown"),N=o(T=>{T.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",S),window.addEventListener("keydown",N),()=>{K=!1,window.removeEventListener("mousedown",S),window.removeEventListener("keydown",N)}},[l,n.id,r,e]);let y=e[e.
length-1]??null,x=[...e].reverse().map(K=>({build:K,snapshot:Fa(K,d),key:K.key})),E=x.find(({build:K,snapshot:S})=>K.state==="built"||K.state==="unknown"&&S)?.build??null,w=new Set(x.map(K=>K.snapshot?.
id)),v=[];for(let K of Array.isArray(d)?d:[]){let S=String(K.id),N=K.builds?.length||K.reason==="build"&&!K.buildRefs?.length,T=K.reason==="before-restore"||Number.isFinite(K.backup?.at),C=Number.isFinite(
K.backup?.at)?K.backup.at:K.at,A=new Date(C);(T||N&&!w.has(S))&&Number.isFinite(C)&&Number.isFinite(A.getTime())&&v.push({key:`snapshot:${S}`,snapshot:{id:S},at:C,savedAt:iE.format(A),backup:T})}return x.
push(...v.sort((K,S)=>S.at-K.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(F,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(L,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(L,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:K,snapshot:S,key:N,savedAt:T,
backup:C})=>{let A=K===y,k=K===E,B=!K||K.state!=="failed"&&!(k&&A&&n.state!=="changed"),P=S?.id===u?.snapshot.id&&S?.buildRef===u?.snapshot.buildRef,R=K?.title??(C?"Before-restore backup":"Saved snaps\
hot"),_=K?`build #${K.n}`:`${R.toLowerCase()} from ${T}`,j=K?[K.endAt?Bn(K.endAt):null,K.unfinished?"unfinished":null,K.state==="failed"?"didn’t finish":K.state==="unknown"&&!S?"outcome unknown":k?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${T} · ${S.id}`:T;return f("div",{className:A?"cs-b-brow on":"cs-b-brow",children:[K?a("span",{className:`\
cs-b-bn${K.state==="failed"?" bad":A?"":" old"}`,children:`#${K.n}`}):a(L,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:R}),a("small",{children:j})]}),u?.key===
N?f("span",{className:"cs-b-brow-acts",children:[a(F,{"aria-label":m?"Restoring…":`Restore ${_}`,disabled:m||t||!P||!B,onClick:o(async()=>{g(!0);try{await i(S,_,K?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:m?"Restoring…":K?`Restore #${K.n}`:"Restore snapshot"}),a(F,{disabled:m,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[K?a(F,{onClick:o(()=>{c(!1),s(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,B?a(gt,{label:t?`Wait until ${re} finishes`:S?`Put the game back to ${_}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(F,{disabled:t||m||!S,onClick:o(
()=>h({key:N,snapshot:S}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(Db,"BuildsMenu");async function Ob(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await De(xm,{game:e,...t},6e4)}catch(d){return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ce(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return I.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return I.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return I.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ce(d).message}`}),!0}return I.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(Ob,"restoreProjectBuild");var aE="/settings?tab=providers";function lE(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(lE,"noProviderReady");function Gb(){
let e=Mr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!lE(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(L,{name:"warning",size:14}),f("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${ke} profile yet.`}),` ${re} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${ke}.`]}),f(F,{onClick:o(()=>I.navigate?.(aE),"onClick"),size:"sm",variant:"outline",children:[a(L,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(Gb,"ProviderNotice");var rr=me({idea:"",plan:!1,rev:0}),Si=me(!1),Fb="buildNewGame",Lb="buildStartWith",ys=me(!1),Ei=null,cE=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:
0}),"clean");function dE(e){Se(Ei,Fb,e.idea||e.plan!==ys.get()?{idea:e.idea,plan:e.plan}:null)}o(dE,"save");function jb(e){Ei=e??null;try{ys.set(Ei?.storage?.get(Lb,null)==="plan");let t=Ei?.storage?.
get(Fb,null);rr.set({...cE(t&&typeof t=="object"?t:{plan:ys.get()}),rev:rr.get().rev})}catch{}}o(jb,"restoreNewGameDraft");function Ki(e){let t=rr.get(),n={...t,...e,rev:t.rev+1};rr.set(n),dE(n)}o(Ki,
"editNewGameDraft");function zb(e){rr.get().rev===e&&Ki({idea:"",plan:ys.get()})}o(zb,"clearNewGameDraft");function Sl(){let e=o(t=>{ys.set(t),Se(Ei,Lb,t?"plan":"build"),rr.get().idea||Ki({plan:t})},"\
choose");return[Z(ys),e]}o(Sl,"useStartPlan");var pE=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ub({onStart:e,picker:t=null,updating:n=!1}){let r=Z(rr),s=r.idea,i=r.plan?"plan":"build",l=o(m=>Ki({idea:m}),"setIdea"),
c=o(m=>Ki({plan:m==="plan"}),"setMode"),d=Z(Si),p=G(null);fe(()=>{let m=p.current;m&&(m.style.height="auto",m.style.height=`${Math.min(Math.max(m.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(Si.
get()||!s.trim()||n)return;let{rev:m}=rr.get();Si.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&zb(m)}finally{Si.set(!1)}},"start"),h=o(m=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(m.key)){m.preventDefault();let g=i==="build"?"plan":"build";c(g),m.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"\
cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(m=>l(m.target.value),"onChange"),onKeyDown:o(m=>{m.key==="Enter"&&!m.shiftKey&&!m.nativeEvent?.isComposing&&(m.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),f("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(Gb,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:pE.map(m=>f("button",{"aria-checked":i===m.id,className:i===m.id?"cs-b-opt on":"cs-b-opt","data-mode":m.id,onClick:o(()=>c(
m.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===m.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:m.title}),a("span",{children:m.
text}),a("em",{children:m.ends})]})]},m.id))})]})}o(Ub,"BuildNewGame");var ws=[],fp=new Set,$b=o(()=>{for(let e of fp)e()},"changed");function hp(){return ws.length?ws[ws.length-1].id:null}o(hp,"wantedBackground");function Wb(e){return fp.add(e),()=>fp.delete(e)}o(Wb,"on\
BackgroundChange");function vs({id:e}){return fe(()=>{let t={id:e};return ws.push(t),$b(),()=>{ws.splice(ws.indexOf(t),1),$b()}},[e]),null}o(vs,"Background");var qb=`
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
`;var Hb=`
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
`;async function or(e,t={},n){try{return await De(Am,{action:e,...t},n)}catch(r){return{ok:!1,error:Ye(r,"install on your Chromatic")}}}o(or,"askDevice");var gp=me(0),bp=me(0),Ni=new Map,uE=["scanning","dispatching","flashing"],mE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},fE=o(
()=>gp.set(gp.get()+1),"followFlashes"),Yb=o(()=>bp.set(bp.get()+1),"forgetDeviceStatus");function Qb(e){e?.requestId&&Ni.set(e.requestId,cn(e)?"following":"told"),fE()}o(Qb,"followFlash");var cn=o(e=>!!e&&
e.phase!=="settled","writing");function Kl(e){return cn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":mE[e?.outcome]??null}o(Kl,"flashLabel");function Vb(e){e.outcome===
"succeeded"?I.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&I.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(Vb,"tell");function hE(e){for(let t of e){let n=Ni.get(t.requestId);cn(t)?n!=="told"&&Ni.set(t.requestId,"following"):n==="following"&&(Ni.set(t.requestId,"told"),Vb(t))}}o(hE,
"observe");function xp(e){let t=Te(),n=Z(gp),r=Z(bp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=be({queryKey:[U,"deviceInstall",r],queryFn:o(()=>or("status"),"queryFn"),enabled:n>
0||s.some(cn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(cn)||uE.includes(u?.session?.state)||s.some(cn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return D(()=>{n>0&&i.refetch?.()},[n]),D(()=>{hE(l),l.some(p=>p.phase==="\
settled"&&Ni.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[U,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await or("check",{game:p.id});u.ok!==!0?I.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?I.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&Vb(u.record),t.invalidateQueries({queryKey:[
U,"games"]}),i.refetch?.()},"check")}}o(xp,"useDeviceOps");function Jb(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(Jb,"Art");function Xb({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(F,{onClick:o(()=>{Rn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(Xb,"GamesFolder");function gE(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(gE,"createSlots");var yp=gE();
function As({name:e,props:t={},slots:n=yp}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(As,"Slot");function xo({game:e,...t}){let[n,r,s]=Dr(e);return a(_n,{...t,image:r,imageRef:n,pending:s})}o(xo,"Cartridge");function _n({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,m=G(!1);return m.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?f("span",{className:"nocover",children:[a(L,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(L,{name:"play",
size:22})})},"hov"):null]})}o(_n,"CartridgeButton");var yo=me(null),Zb=o(()=>Z(yo),"useFlash"),bE={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartr\
idge ROM"};function Nl(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?bE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Nl,"installBlocked");var wp=o(e=>yo.get()===e,"current");function ks(e,t){let n={...e,...t};return yo.set(n),n}o(ks,"show");async function Ci(e,t){let n=ks({surface:t,game:e},{step:"finding"}),r=await or(
"devices",{game:e.id},12e4);if(!wp(n)){r.session&&or("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?ks(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(yo.set(null),I.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=ks(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await vp(i,s[0].choice)}o(Ci,"startFlash");async function vp(e,t){let n=ks(e,{step:"reading"}),r=await or("confirm",{session:e.session,choice:t});if(wp(n)){if(r.ok!==!0){
Cl(),I.notify({kind:"error",message:r.error||"The game could not be read."});return}ks(n,{step:"confirm",facts:r})}}o(vp,"chooseDevice");async function ex(e){let t=ks(e,{step:"sending"}),n=await or("f\
lash",{session:e.session,confirm:e.facts.confirm});wp(t)&&yo.set(null),Qb(n.record),n.ok!==!0&&I.notify({kind:"error",message:n.error||"Install failed."})}o(ex,"confirmFlash");function Cl(){let e=yo.get();
!e||e.step==="sending"||(yo.set(null),e.session&&or("cancel",{session:e.session}))}o(Cl,"closeFlash");var tx="gameJobs",Bi=me(null),Ap=new Set,wo=me({}),vo=me(0),xE={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Fr=o(e=>xE[e?.kind]??"Working…","jobLabel"),
Ze=o(e=>e?.state==="running","running");function nx(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&kp(e,n.
payload)}),t("plugin.hermretro.updates",()=>vo.set(vo.get()+1)))}o(nx,"watchJobs");function kp(e,t){let n=wo.get()[t.id];wo.set({...wo.get(),[t.id]:t}),!Ze(t)&&n?.state!==t.state&&(vo.set(vo.get()+1),
yE(t),wE(e,t))}o(kp,"record");function yE(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Wn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Wn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(yE,"removed");function wE(e,t){Or(e)[t.id]&&(t.state==="failed"&&I.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
I.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Gr(e,t.id))}o(wE,"settle");function Or(e){return Bi.get()===null&&Bi.set(e.storage.get(tx,{})??{}),Bi.get()}o(Or,"started");
function Ep(e,t){e.storage.set(tx,t),Bi.set(t)}o(Ep,"keep");function Gr(e,t){let{[t]:n,...r}=Or(e);Ep(e,r)}o(Gr,"forget");function Sp(e){return Or(e),Z(Bi)}o(Sp,"useStarted");async function Lr(e,t,n){
let r=Zr();Ep(e,{...Or(e),[r]:{method:t,params:n}}),Ap.add(r);let s;try{s=await De(t,{...n,requestId:r})}catch(i){return i instanceof xn||ce(i).notLoaded?(Gr(e,r),{error:Ye(i,"install games")}):{requestId:r}}finally{
vE(e,r)}return s?.ok===!0&&s.job?(kp(e,s.job),{job:s.job}):(Gr(e,r),{error:s?.error||"The change could not start."})}o(Lr,"startJob");function vE(e,t){Ap.delete(t);let n=Or(e)[t];n&&Ep(e,{...Or(e),[t]:{
...n,sentAt:Date.now()}})}o(vE,"sent");function AE(e,t,n){return!Ap.has(t)&&(Or(e)[t]?.sentAt??0)<n}o(AE,"couldSee");function rx(e,t,n){let r=Te(),s=Z(wo),i=Z(vo),l=Sp(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(Ze)||(n??[]).some(u=>Ze(u.job)),p=be({queryKey:[U,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await De(Cm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return D(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),h=p.data.askedAt??0,m=o(b=>!u.has(b)&&AE(e,b,h),"\
gone");for(let b of p.data.jobs)kp(e,b);for(let b of Object.keys(Or(e)))m(b)&&Gr(e,b);let g=Object.values(wo.get()).filter(b=>Ze(b)&&m(b.id));g.length&&(wo.set(Object.fromEntries(Object.entries(wo.get()).
filter(([b])=>!g.some(y=>y.id===b)))),vo.set(vo.get()+1))},[p.data]),D(()=>{i&&(r.invalidateQueries({queryKey:[U,"games"]}),r.invalidateQueries({queryKey:[U,"gameBuildStatus"]}))},[i]),s}o(rx,"useJobs");
function jr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Ze(r))??n}o(jr,"jobFor");var kE=36e5;function ox(e){let t=Te(),n=be({queryKey:[U,"gameUpdates",e],queryFn:o(()=>De(Rm,{}),"queryFn"),refetchOnMount:"always",refetchInterval:kE,refetchOnWindowFocus:!1,retry:!1});D(()=>{n.data&&
t.invalidateQueries({queryKey:[U,"games"]})},[n.data])}o(ox,"useUpdateCheck");function sx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(sx,"updateLabel");function Et(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Et,"formatBytes");var Bl={gbstudio:"GB Studio",gbdk:"GBDK"},Es={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function ix(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Bl[e.kind]??e.kind??null:null,e.rom?.size?Et(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${wh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(ix,"gameMeta");function ax(e){return`The last build of ${np(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(ax,"fixPrompt");var cx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",lx={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function EE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:At(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>vn(e,t,ax(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>vn(e,t,gi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${re} shows it beside the chat when it is built.`,run:o(()=>vn(e,t,gi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(EE,"primaryAction");function SE(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(SE,"changeRows");function KE({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[m,g]=M(!1),[b,y]=M(!1),x=G(null),E=t.displayTitle||t.title,w=EE(e,t,u),v=!["failed","unbuilt","romChange\
d"].includes(t.state),K=t.card??null,S=n?.cover??t.cover,N=K?.complete&&(t.imageVersion?S:!0),T=!At(t),C=Nl(t,{hardwareOn:l,busy:r});D(()=>{if(!m)return;let P=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),R=o(j=>{x.current&&!x.current.contains(j.target)&&g(!1)},"onDown"),_=o(j=>{if(j.key==="Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(j.
key==="ArrowDown"||j.key==="ArrowUp"){let O=P(),$=O.indexOf(document.activeElement);j.preventDefault(),O[($+(j.key==="ArrowDown"?1:O.length-1))%O.length]?.focus?.()}},"onKey");return P()[0]?.focus?.(),
window.addEventListener("mousedown",R),window.addEventListener("keydown",_),()=>{window.removeEventListener("mousedown",R),window.removeEventListener("keydown",_)}},[m]);let A=o(async P=>{g(!1),y(!0);
try{await P()}finally{y(!1)}},"run"),k=o((P,R,_,{disabled:j=!1,why:O}={})=>f("button",{disabled:j,onClick:o(()=>{A(_)},"onClick"),role:"menuitem",title:O,type:"button",children:[a(L,{name:P,size:13}),
a("span",{children:R}),O&&j?a("em",{children:O}):null]},R),"item"),B=[...SE(t,s,k),t.state==="changed"&&t.webExport?k("play","Play last build",()=>u(t.id)):null,v?k("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!C,why:C??void 0}):null,i?.outcome==="unknown"&&d?k("question","Check",()=>d(t)):null,T?k("comment-discussion","Open its chat",()=>vn(e,t)):null,T&&!N&&h?k("sparkle",S?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?k("folder-opened","Show in folder",()=>Rn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?k("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(As,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:k}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:x,
children:[a(gt,{label:w.title,children:f("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{A(w.run)},"onClick"),type:"button",children:[a(L,{name:w.icon,size:13}),
w.label]})}),a("button",{"aria-expanded":m,"aria-haspopup":"menu","aria-label":`More for ${E}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!m),"onClick"),type:"button",children:a(L,
{name:"chevron-down",size:12})}),m&&!r?a("div",{"aria-label":`${E} actions`,className:"cs-gmenu",role:"menu",children:B}):null]})}o(KE,"GameActions");function NE({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(NE,"LayoutTag");function CE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(CE,"DuplicateTag");var BE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function RE({game:e,job:t,deviceOp:n}){if(Ze(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),Fr(t)]});let r=Kl(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return cn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",sx(e.install.update)):r?s(BE[n.outcome]??"bad",r):null}o(RE,"ChangeTag");function dx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,m,g]=Dr(t),b=t.displayTitle||t.title,y=t.card??null,x=Ze(n)||cn(s),E=!["unbuilt","failed","romChanged"].includes(t.state),w=E&&!x,[v,K]=lx[t.state]??
(t.state==="unchecked"?[]:lx.unbuilt),S=K?ix(t,{kind:!1}):[],N=S[S.length-1];return f("article",{className:"cs-gcard",children:[a(_n,{disabled:!w,image:m,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:E?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):y?.tagline?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).join(`
`),children:y.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:S.join(" · "),children:[K?f("span",{className:`cs-gst ${v}`,children:[a("i",
{}),K]}):null,a("span",{children:N}),a(RE,{deviceOp:s,game:t,job:n}),a(NE,{layout:t.layout}),a(CE,{folders:t.duplicateId})]})]}),a(KE,{ctx:e,game:t,image:m,busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:u,onPlay:p})]})}o(dx,"GameCard");var zr=me(null),ME={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function ux(e){let t={
game:e,plan:null};zr.set(t);let n;try{n=await De(Ws,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Ye(r,"delete games")}}if(zr.get()===t){if(n?.ok!==!0){zr.set(null),I.notify({kind:"error",message:n?.
error||"The game could not be read."});return}zr.set({game:e,plan:n})}}o(ux,"askDelete");var px=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function TE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:ME[e.code]??"Not now"}o(TE,"why");function mx({ctx:e}){let t=Z(zr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{zr.
set(null);let c=await Lr(e,Ws,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&I.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=TE(l,n);return a(F,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[px(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):px(l.part,
n.choices.length===1)},l.part)}):[];return a(Rt,{open:!!t,onOpenChange:o(l=>{l||zr.set(null)},"onOpenChange"),children:t?f(Mt,{className:"cs-delete",children:[a(ft,{children:a(ht,{children:`Delete ${r}\
?`})}),n?null:a(Fe,{quiet:!0,children:"Reading the game…"}),a(Tt,{children:[...i,a(F,{onClick:o(()=>zr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(mx,
"DeleteDialog");var fx=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function PE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(PE,"lastFlashedLine");function Rl({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Rl,"Fact");function Ml({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Ml,"Notes");function _E(e){if(e.step==="finding")return a(Fe,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Ml,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(F,{onClick:o(()=>{vp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:fx(t)},t.choice))}),a(Ml,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Rl,{label:"Version",value:t.version??"—"}),a(Rl,{label:"Device",value:fx(t.device)}),
a(Rl,{label:"ROM size",value:Et(t.sizeBytes,{unit:"KB"})}),a(Rl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:PE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Ml,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(Fe,{children:"Re\
ading the game…"}),a(Ml,{diagnostics:e.diagnostics})]})}o(_E,"body");function IE(e){let t=a(F,{disabled:e.step==="sending",onClick:Cl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(F,{onClick:o(()=>{Ci(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(F,{disabled:e.step==="sendin\
g",onClick:o(()=>{ex(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(IE,"actions");function Kp({surface:e}){let t=Zb(),n=!!(t&&t.surface===e);return a(Rt,{open:n,onOpenChange:o(
r=>{r||Cl()},"onOpenChange"),children:n?f(Mt,{className:"cs-flash",children:[a(ft,{children:a(ht,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),_E(t),a(Tt,{children:IE(t)})]}):null})}
o(Kp,"FlashDialog");var DE=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function OE(e,t,n){let r=t.expect?.baseline??{},s=e?jr(n,e):null;return!e||Ze(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(OE,"changedSince");function hx({ctx:e,jobs:t,games:n}){let r=Sp(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?OE(i,s,t):!1;D(()=>{s&&l&&Gr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Gr(e,s.id),d==="keep_mine"||!p)return;let u=await Lr(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&I.notify({kind:"error",message:u.error})},"choose");return a(Rt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Gr(e,s.id)},"onOpenChange"),children:f(Mt,{className:"cs-dl-choice",children:[a(ft,{children:a(
ht,{children:"You edited this game"})}),a(Tt,{children:DE.map(([d,p])=>a(F,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(hx,"ChoiceDia\
log");var GE=66e4;function gx(){let[e,t]=M(""),[n,r]=M(null),[s,i]=M(null),l=G(""),c=G(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,m;r(u);try{m={link:u,answer:await De(Km,{link:u},GE)}}catch(g){m={link:u,error:Ye(g,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(m))},"read"),review:s,close:o(()=>i(null),"close")}}o(gx,"useLinkReview");function bx({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return f("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(F,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(bx,"LinkBox");function FE(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(FE,"blocker");var LE=60,xx=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function jE(e,t){return[...e].length>LE?"Too long":t.some(n=>xx(n)===xx(e))?"Taken":null}o(jE,"titleBlocker");var zE=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Np({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Np,"List");function UE({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Np,{items:[...e.deleted,...n?[zE(n,"chat")]:[]],title:"Deleted"}),a(Np,{items:e.replaced,title:"Replaced"}),a(Np,{items:e.added,title:"Added"})]})}
o(UE,"Changes");function yx({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=M(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=M(()=>new Set);D(()=>h(new Set),[e]),D(()=>zo("game\
s.removed",v=>{v?.left&&h(K=>new Set(K).add(v.id))}),[]);let m=o(()=>{i(null),r()},"close"),g=o(v=>{i(null),n(v)},"choose"),b=o(async()=>{let v={plan:null};i(v);let K;try{K=await De(Ws,{action:"plan",
id:l.id})}catch(S){K={ok:!1,error:Ye(S,"overwrite games")}}if(K?.ok!==!0){m(),I.notify({kind:"error",message:K?.error||"The game could not be read."});return}i(S=>S===v?{plan:K}:S)},"overwrite"),y=o(()=>[
a(ft,{children:a(ht,{children:`You already have ${l.title}`})},"head"),a(Tt,{children:[a(F,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(F,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(F,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let v=p?FE(
p):null;return[a(ft,{children:a(ht,{children:`Overwrite ${l.title}?`})},"head"),p?a(UE,{changes:d,plan:p},"changes"):a(Fe,{quiet:!0,children:"Reading the game…"},"reading"),a(Tt,{children:[a(F,{disabled:!p||
!!v,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:v??void 0,variant:"destructive",children:v?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:v})]}):"Overwrite"},"overwrite"),a(F,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),E=o(()=>{let v=s.title.trim(),K=jE(v,c.taken.filter(T=>!u.
has(T.id)).map(T=>T.title)),S=!!v&&!K,N=o(()=>{S&&g({choice:"rename",holder:l.id,title:v})},"submit");return[a(ft,{children:a(ht,{children:"Rename"})},"head"),a(ra,{"aria-label":"Title",autoFocus:!0,onChange:o(
T=>i({title:T.target.value}),"onChange"),onFocus:o(T=>T.target.select(),"onFocus"),onKeyDown:o(T=>{T.key==="Enter"&&!T.nativeEvent?.isComposing&&(T.preventDefault(),N())},"onKeyDown"),value:s.title},"\
title"),a(Tt,{children:[a(F,{disabled:!S,onClick:N,size:"sm",title:K??void 0,variant:"default",children:K?f("span",{children:["Rename",a("em",{className:"cs-why",children:K})]}):"Rename"},"rename"),a(
F,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(Rt,{open:!!(t&&d),onOpenChange:o(v=>{v||m()},"onOpenChange"),children:t&&d?a(Mt,{className:"cs-dl\
-conflict",children:o(()=>s===null?y():"title"in s?E():x(),"shown")()}):null})}o(yx,"ConflictDialog");var wx=[["game","Install game"],["game+source","Install game + source"]];function vx(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(vx,"blocker");var Cp=o(e=>Et(e,e<1e6?{unit:"KB"}:{}),"bytes");function $E(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Cp(n(t.mode)):null:[n("game")?Cp(n("game")):null,r?`${Cp(r)} with source`:null].filter(Boolean).join(", ")||null}o($E,"sizes");function WE(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(WE,"findings");function Ax({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=M(null),[c,d]=M(null),p=i?n[i.requestId]:null,u=Object.values(n).find(A=>A.kind==="install"&&A.game===t.id&&Ze(A))??null,m=(t.alreadyInstalled??[]).find(A=>A.sameSource)??null,g=m?null:t.conflict??
null,b=m?.id??g?.holder.id,y=b?r.find(A=>A.id===b):null,x=y?jr(n,y):null,E=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",w=Ze(p)||Ze(x)||!!u;D(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let v=o(async(A,k={})=>{let B={source:t.source,commit:t.commit,mode:A,title:t.title,identity:t.id,...k},P=await Lr(e,Nm,B);P.error?I.notify({kind:"error",message:P.error}):l({requestId:P.
job?.id??P.requestId,mode:A})},"install"),K=o((A,k,B,P)=>a("span",{title:B??void 0,children:a(F,{disabled:!!B||w||E,onClick:P,size:"sm",variant:A==="game"?"default":"outline",children:Ze(p)&&i?.mode===
A?Fr(p):k})},A),"button"),S=!!m&&m.ref===t.source?.ref&&m.commit===t.commit,N=m?[S?K("installed","Installed","This version is installed.",null):K(m.mode,"Update",vx(t.modes?.[m.mode]),()=>v(m.mode,{holder:m.
id}))]:wx.map(([A,k])=>K(A,k,vx(t.modes?.[A]),()=>g?d(A):v(A))),T=S?[]:m?[m.mode]:wx.map(([A])=>A),C=t.containsCode&&T.includes("game+source")?f("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return f("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,f("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,$E(t,m),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:WE(t).map(A=>a("li",{children:A.message},A.message??A.code))}),f("div",{className:"cs-dl-actions",children:[...N,u&&!(Ze(p)&&u.id===p.id)?f("span",{className:"cs-g\
st",children:[a("i",{}),Fr(u)]},"job"):null,C,a(F,{disabled:w,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(yx,{conflict:g,mode:c,onChoose:o(A=>{let k=c;d(null),v(k,{conflict:A})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(Ax,"ReviewCard");async function Bp(e,t,n){let r=await Lr(e,t,n);r.error&&I.notify({kind:"error",message:r.error})}o(Bp,"changeGame");var kx=o(e=>({update:o(t=>Bp(e,Vc,{id:t.id}),"update"),goBack:o(t=>Bp(e,Em,{id:t.id}),
"goBack"),reinstall:o(t=>Bp(e,Vc,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function qE({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(qE,"Read");function HE({job:e}){return f("article",{className:"cs-gcard",children:[a(xo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),Fr(e)]})})]})]})}o(HE,"Installing");function YE({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>jr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(Ze).map(s=>`${n[s.game]??s.title}: ${Fr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(YE,"Announcer");function Ex({ctx:e,cards:t=[],games:n,jobs:r}){let s=gx(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&Ze(c)&&c.game!==i?.id);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[f("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(bx,{review:s})]}),a(qE,{review:s}),i?a(Ax,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(HE,{job:c},c.id))]}):null,a(hx,{ctx:e,games:n,jobs:r}),a(YE,{games:n,jobs:r})]})}o(Ex,"Downloaded");function QE({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(F,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(QE,"DeviceStrip");function Sx({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=xp([e]),s=Nl(e,{hardwareOn:t,busy:Ze(e.job)||cn(r[e.id]??e.deviceOp)});return[a(is,{disabled:!!s,
icon:"desktop-download",run:o(()=>Ci(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Kp,{surface:"bar"},"dialog")]}o(Sx,"InstallButton");function VE({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(VE,"DeviceChip");function JE({games:e,ops:t}){let n=e.map(r=>[r,Kl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(JE,"FlashAnnouncer");function XE({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(L,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(XE,"NewGameCard");function ZE({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(Xb,{ctx:e,path:t.data?.gamesDir},"folder"),m=kx(e),g=f(F,{onClick:c,size:"sm",variant:"default",children:[a(L,{name:"add",size:14}),"New game"]}),b=[a(Kp,{surface:"shelf"},"flash"),a(mx,
{ctx:e},"delete"),a(JE,{games:u??[],ops:r.ops},"announce")],y=o(w=>a(dx,{ctx:e,game:w,job:jr(n,w),changes:m,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:ux,onInstall:o(
v=>Ci(v,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},w.id),"card"),x=a(Ex,{ctx:e,cards:(u??[]).filter(w=>w.section==="downloaded").map(y),games:u??[],jobs:n},"downloaded"),E=s?a(ut,{children:s}):null;
return s&&!u?.length?[a(dl,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:E}),a("div",{children:g})]},"err")]:u?u.length?
[a(dl,{title:"Your games",children:[a(VE,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),E?a("div",{role:"alert",children:E},"err"):null,f("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(w=>w.section!=="downloaded").map(y),
a(XE,{onNewGame:c},"new")]})]},"mine"),x,h,...b]:[a(QE,{hardwareOn:i,onSetUpDevice:d},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(ut,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(F,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(Jb,{})]},"e\
mpty"),x,...b]:[a(dl,{title:"Your games"},"head"),a(Fe,{quiet:!0,children:"Reading your games…"},"wait")]}o(ZE,"GamesPage");function Kx({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=rx(e.ctx,e.viaProfile,e.games.data?.games),s=xp(e.games.data?.games);return ox(e.viaProfile),a(ZE,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Wn("games.coverRequested",{game:i,prompt:cx}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(Kx,"Games");var Nx=`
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
`;var Cx={id:"games",label:"Games",Page:Kx,css:[qb,Nx,Hb],register:nx,listens:{"games.removed":Yb},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[Sx]}};function Bx({game:e}){let[t,n]=Dr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(L,{name:e?"game":"sparkle",size:12})})}o(Bx,"SwitcherThumb");function Rx(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${re} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Es[i.state]??Es.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(Rx,"switcherEntries");var Rp=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${re} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),eS=o(e=>(Es[e.state]??Es.unbuilt)[1],"libraryWhen");function Mx({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=M(!1),[m,g]=M("menu");D(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,y]=M(""),[x,E]=M(null),w=G(null),v=G(null),K=e.filter(q=>q.key!==n),S=K.filter(q=>q.state?.waiting).length,N=K.filter(q=>q.state?.busy&&!q.
state?.waiting).length,T=K.some(q=>q.state?.unread),C=b.trim().toLowerCase(),A=C?t.filter(q=>q.title.toLowerCase().includes(C)):t,k=o(()=>{h(!1),g("menu"),y(""),E(null)},"close");D(()=>{if(!u)return;let q=o(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ae=o(Q=>{w.current&&!w.current.contains(Q.target)?k():x&&!Q.target.closest?.(".cs-b-ctx")&&
E(null)},"away"),J=o(Q=>{if(Q.key==="Escape")Q.preventDefault(),x?E(null):m==="library"?(g("menu"),y("")):(k(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Q.key==="ArrowDown"||Q.key==="\
ArrowUp"){let ie=q(),ge=ie.indexOf(document.activeElement);Q.preventDefault(),ie[(ge+(Q.key==="ArrowDown"?1:-1)+ie.length)%ie.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ae),
window.addEventListener("keydown",J),()=>{document.removeEventListener("mousedown",ae),window.removeEventListener("keydown",J)}},[u,m,!!x]),D(()=>{if(u)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(m==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let q=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(q.find(ae=>ae.
getAttribute("aria-current")==="true")??q[0])?.focus?.()}},[u,m,x?.key]);let B=o(q=>{k(),s(q)},"pick"),P=o((q,ae,J)=>{if(!q.stored)return;let Q=v.current?.getBoundingClientRect?.();E({key:q.key,x:Q?ae-
Q.left:16,y:Q?J-Q.top:16})},"openMenuAt"),R=x?e.find(q=>q.key===x.key):null,_=R?f("div",{"aria-label":`${R.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:o(()=>{k(),i(R.stored)},"onClick"),role:"menuitem",type:"button",children:[a(L,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!R.
state?.busy,onClick:o(()=>{k(),R.pending?c(R.pending):l(R.game)},"onClick"),role:"menuitem",title:R.state?.busy?`Wait for ${re} to finish first`:void 0,type:"button",children:[a(L,{name:"close",size:12}),
R.pending?"Discard":"Stop editing"]})]}):null,O=e.filter(q=>q.game).map(q=>q.title),$=O.length?O.length===1?`${O[0]} is already open above.`:O.length===2?`${O[0]} and ${O[1]} are already open above.`:
`${O.length} games you’re editing are already open above.`:null,z=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>B("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(L,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(L,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(L,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((q,ae)=>f("button",{"aria-current":n===q.key?"true":void 0,className:`cs-b-game${q.
state?.waiting?" wait":""}`,onClick:o(()=>B(q.key),"onClick"),onContextMenu:o(J=>{q.stored&&(J.preventDefault(),P(q,J.clientX,J.clientY))},"onContextMenu"),onKeyDown:o(J=>{if(q.stored&&(J.key==="Conte\
xtMenu"||J.shiftKey&&J.key==="F10")){J.preventDefault();let Q=J.currentTarget.getBoundingClientRect();P(q,Q.left+40,Q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Bx,{game:q.game}),
f("span",{className:"nm",children:[a("b",{children:q.title}),a("small",{children:q.sub})]}),Rp(q.state),ae<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",ae+1]}):null]},q.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],Y=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(L,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(q=>y(q.target.value),"onChange"),onKeyDown:o(q=>{q.key==="Enter"&&A[0]&&(q.preventDefault(),B(A[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:A.map(q=>f("button",{className:"cs-b-game",onClick:o(()=>B(q.id),"onClick"),role:"menuitem",type:"button",children:[a(Bx,{game:q}),f("span",{className:"nm",children:[a("b",{children:q.
title}),a("small",{children:eS(q)})]}),a("span",{className:"go",children:"Start editing"})]},q.id))},"shelf"),A.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),$?a("p",{className:"cs-b-sw-foot",children:$},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?k():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(L,{name:"chevr\
on-down",size:14})]}),S?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:K.filter(q=>q.state?.waiting).map(q=>q.title).join(", "),type:"button",children:`${S} needs you`}):N?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):T?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:v,role:"menu",children:[...m==="library"?Y:z,_]}):null]})}o(Mx,"BuildSwitcher");var Mp=126,Tx=560;function tS(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(tS,"shelfOrder");function nS(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(nS,"labelNote");function rS(e,t,n){let r=Math.max(1,Math.floor((e+26)/Mp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(rS,"shelfFit");function Px({entries:e,others:t,onSelect:n,onAll:r}){let s=G(
null),[i,l]=M({width:5*Mp,height:Tx});D(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*Mp),height:u.clientHeight}),
"measure"),m=new ResizeObserver(h);return m.observe(u),h(),()=>m.disconnect()},[]);let c=tS(e);if(!c.length||i.height<Tx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(
0,rS(i.width,c.length,t.length>0)),p=c.length-d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-\
shelf-cart${u.state?.waiting?" wait":""}`,children:[a(xo,{game:u.game,label:`${u.title}, ${u.sub}`,note:nS(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[
a("b",{title:u.title,children:u.title}),f("small",{children:[Rp(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"\
cs-b-shelf-more",onClick:o(()=>r(c.length>d.length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.
length?"With your library":"Being worked on"})]})]},"all"):null]})}o(Px,"CartShelf");var oS=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],Tl={height:176,width:264},_x=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage");function sS({at:e,asset:t,text:n,onSave:r,onCancel:s}){let[i,l]=M(n);return f("form",{className:`cs-b-pm-note${e.up?" up":""}`,onSubmit:o(c=>{c.preventDefault(),r(i.trim())},"onSubm\
it"),style:{height:Tl.height,left:e.x,top:e.y},children:[a("span",{className:"cs-b-pm-eyebrow",children:`Note on ${t.name}`}),a("textarea",{"aria-label":`Note on ${t.name}`,autoFocus:!0,onChange:o(c=>l(
c.target.value),"onChange"),onKeyDown:o(c=>{c.key==="Escape"&&s()},"onKeyDown"),rows:3,value:i}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-\
pm-btn quiet",onClick:s,type:"button",children:"Cancel"}),a("button",{className:"cs-b-pm-btn go",type:"submit",children:n?"Save note":"Add note"})]})]})}o(sS,"NotePopover");function Ix({game:e,notes:t,
onNotes:n}){let r=qa(e?.id,e?.sourceDigest),[s,i]=M(null),[l,c]=M(null),d=oS.map(([g,b])=>[g,b,(r||[]).filter(y=>y.kind===g)]).filter(([,,g])=>g.length),p=d.find(([g])=>g===s)??d[0],u=o(g=>g.filter(b=>t[b.
path]).length,"noted"),h=o((g,b)=>{let y=g.currentTarget.closest(".cs-b-tx")?.getBoundingClientRect()??{bottom:window.innerHeight,right:window.innerWidth},x=g.clientY+Tl.height>y.bottom;c({asset:b,at:{
up:x,x:Math.max(8,Math.min(g.clientX,y.right-Tl.width-8)),y:x?g.clientY-Tl.height:g.clientY}})},"openNote"),m=o(g=>{let{[l.asset.path]:b,...y}=t;n(g?{...y,[l.asset.path]:{name:l.asset.name,text:g}}:y),
c(null)},"save");return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${d.reduce((g,[,,b])=>g+b.length,0)} pieces`:"Art"}),d.length>1?a("div",{className:"\
cs-b-pm-tabs",role:"tablist",children:d.map(([g,b,y])=>f("button",{"aria-selected":g===p[0],className:g===p[0]?"on":"",onClick:o(()=>i(g),"onClick"),role:"tab",type:"button",children:[b,a("b",{className:u(
y)?"note":"",children:u(y)?`${y.length} · ${u(y)} noted`:y.length})]},g))}):null,p?a("div",{className:"cs-b-pm-assets",children:p[2].map(g=>f("div",{className:`cs-b-pm-asset${t[g.path]?" noted":""}${l?.
asset.path===g.path?" open":""}`,onClickCapture:o(b=>{b.stopPropagation(),h(b,g)},"onClickCapture"),children:[a(lo,{asset:{path:g.path,version:`list:${g.modifiedAt}`},size:"lg"}),a("span",{children:g.
name})]},g.path))}):null,l?a(sS,{asset:l.asset,at:l.at,onCancel:o(()=>c(null),"onCancel"),onSave:m,text:t[l.asset.path]?.text??""},l.asset.path):null]})}o(Ix,"ArtCard");var iS={done:"Done",now:"Building",next:"Next"};function aS(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?ot(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(aS,"doing");function lS({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(xo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Tn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(As,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(lS,"Ready");function Dx({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(lS,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:aS(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(L,{name:"check",
size:12}):null,a("em",{children:iS[p.state]})]},u))})]})}o(Dx,"BuildProgress");function cS(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(cS,"sections");function Ox({plan:e}){let t=co.map(n=>[n,e.approved.includes(n)?bh(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...cS(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Cn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${re}`})]})]})}o(Ox,"PlanSheet");function Gx({plan:e,work:t,onWork:n}){let r=ci.findIndex(([s])=>s===gh(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:ci.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(L,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Gx,"PlanTrack");var dS=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Fx({questions:e,onSend:t}){let[n,r]=M(0),[s,i]=M(()=>e.map(()=>"")),l=G(null),c=n===e.length-1;D(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,m)=>m===n?p:h);i(
u),c?t(dS(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Fx,"QuestionForm");function pS({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Cn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),Cn[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(pS,"SkipDialog");function Lx({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=M(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Cn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(pS,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Lx,"Revie\
wBar");var uS={"D-pad":["←","↑","↓","→"],Up:["↑","W"],Down:["↓","S"],Left:["←","A"],Right:["→","D"],A:["Z"],B:["X"],Start:["Enter"],Select:["P"]},jx=o(e=>e.map(t=>a("kbd",{children:t},t)),"ke\
ys");function mS({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f(
"tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:jx(uS[t.button]??[])}),a("td",{children:jx([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mou\
se"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}o(mS,"Controls");var zx=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("s\
pan",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Ux({brief:e}){return f("div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Br\
ief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),zx("How it plays",a("ul",{children:e.plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?zx("Controls",a(mS,{controls:e.controls})):
null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Ux,"BriefCard");var fS="ABCDEFGHIJKL";function hS({stage:e,option:t}){return e==="cover"?a(_n,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(hS,"Pictu\
re");function $x({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Cn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(hS,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:fS[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o($x,"OptionsCard");function Tp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Tp,"LevelCard");function Wx({plan:e,game:t,pick:n,onPick:r,notes:s,onNotes:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?
c.title?a(Ux,{brief:c}):null:l==="art"?a(Ix,{game:t,notes:s,onNotes:i}):l==="level"?c.tuning?.length?a(Tp,{tuning:c.tuning}):null:c.options?.length?a($x,{onPick:co.includes(l)?r:null,options:c.options,
pick:n,stage:l}):null}o(Wx,"StageCard");function qx({children:e}){let t=G(null);return D(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(qx,
"PlanTail");function gS(e,t,n){let r=co.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Cn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Qa}${s}. Skip the rest of the reviews and build the\
 game.`:`${Qa}${s}.`}o(gS,"approvalMessage");function bS(e,t,n){let[r,s]=M(null),i=e?JSON.stringify(e):null,l=o(()=>i?Pn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return D(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(bS,"usePlan");function Hx({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,m]=bS(p,u,p&&u?r?.items?.length??0:0),[g,b]=M(!1),[y,x]=M(null),[E,w]=M({}),v=h?.shown??null;if(D(()=>{x(null),w({})},
[v]),D(()=>{p&&!u&&c()},[u]),!h)return null;let K=h,S=co.includes(v)?K.cards[v]?.options??[]:[],N=!!v&&!u,T=Object.keys(E).length,C=N&&v==="level"?K.cards.level?.tuning??[]:[],A=o(async B=>{let P=await Pn(
{action:"approve",...p,pick:y,rest:B,review:K.review,stage:v}).catch(()=>null);P?.ok?s(gS(K,y,B)):I.notify({kind:"error",message:P?.error??"Could not approve it."}),m()},"approve"),k=null;return K.building?
k=a(Dx,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:K}):N&&!(l&&C.length)&&(k=a(Wx,{game:t,notes:E,onNotes:w,onPick:x,pick:y,plan:K})),{ask:K.questions.length&&!u?a(Fx,{onSend:o(B=>{s(B)},"o\
nSend"),questions:K.questions},K.questions.join(`
`)):null,placeholder:N?"Or say what to change…":null,review:N?a(Lx,{notes:T,onApprove:o(B=>{A(B)},"onApprove"),onNotes:o(()=>{s(_x(E)),w({})},"onNotes"),plan:K,ready:!S.length||y!=null}):null,sheet:a(
Ox,{plan:K}),track:a(Gx,{onWork:o(()=>b(!g),"onWork"),plan:K,work:g}),view:{aside:C.length?a(Tp,{tuning:C}):null,quiet:!g,tail:k?a(qx,{children:k},K.building?"build":v):null}}}o(Hx,"usePlanSession");function Yx(e,t,n){let[r]=M(()=>t!==null?t:ze(e,"buildSelected","new")||"new"),s=t??r;return D(()=>{if(t===null){n(s);return}Se(e,"buildSelected",t)},[e,n,s,t]),s}o(Yx,"useBuildSelection");function Qx({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:m=!1,backendReady:g=!0,
updating:b=!1}){let y=Z(Ke),x=Z(Ho),[E,w]=Lh(e),v=Z(kr),[K,S]=M({bound:{},released:{}}),N=Yx(e,n,r),T=le(()=>t.map(W=>{let ue=W.session&&K.released[W.id]!==W.session.storedId?W.session:null,ye=K.bound[W.
id],Re=ue?.storedId,$e=(!Re||Re===ye?.replaces?ye?.stored:null)??Re??null;return{...W,session:ue,title:W.displayTitle||W.title,buildSession:$e}}),[t,K.bound,K.released]),C=le(()=>[...Array.isArray(s)?
s:[],...i.filter(W=>!(s??[]).some(ue=>ue.storedId===W.storedId))].filter(W=>!T.some(ue=>ue.buildSession===W.storedId)),[s,i,T]),A=N.startsWith("pending:")?N.slice(8):null,k=A?T.find(W=>W.buildSession===
A):null;D(()=>{k&&r(k.id)},[k?.id]),D(()=>{C.some(W=>y[W.storedId]?.busy===!1)&&u()},[C.map(W=>y[W.storedId]?.busy).join(",")]);let B=k??T.find(W=>W.id===N)??null,P=C.find(W=>W.storedId===A)??null,R=N!==
"new"&&!B&&!P,_=c&&R&&!A&&p.includes(N),j=c&&R&&(A?!y[A]?.busy:!_),O=R&&(!c||!A);D(()=>{j&&ve("new")},[j,N]),D(()=>(Ma.set(B?.id??null),()=>Ma.set(null)),[B?.id]);let $=!!(B?.session&&B.session.thisProfile===
!1),z=$?null:B?.buildSession??P?.storedId??null,Y=z?y[z]:null,[q,ae]=M({}),J=B&&z&&q[B.id]===z?z:null,Q=!!(B&&!$&&(!z||J));D(()=>{ae(W=>{let ue=Object.entries(W).filter(([ye,Re])=>T.some($e=>$e.id===ye&&
$e.buildSession===Re));return ue.length===Object.keys(W).length?W:Object.fromEntries(ue)})},[T]);let[ie,ge,ne]=ep(e,N==="new"||Q),Oe=v.has(B?.id),se=!!(Y?.opening||z&&!Q&&!Y?.runtime&&!Y?.failure&&!Y?.
missing&&!Y?.deleted);D(()=>{z&&Y?.runtime&&jf(z,Y.runtime)},[z]),D(()=>{!z||Y?.runtime||Y?.opening||Y?.failure||Y?.deleted||(B?.session?.storedId===z&&B.session.exists===!1?Ee(z,W=>W.missing?W:{...W,
missing:!0}):ja(z,B?.id))},[z,Y?.runtime]),D(()=>{z&&Y&&!Y.busy&&(Y.lastCompleteAt??0)>(Y.seenAt??0)&&Ee(z,W=>({...W,seenAt:Date.now()}))},[z,Y?.lastCompleteAt,Y?.busy]);let{onClosePlayer:V,onFrame:te,
onPlay:de,playerOpen:xe}=Hg(h,B,Y,!O&&!$),ve=o(W=>{g&&h.choose(W===N?null:()=>r(W))},"select"),qe=o(()=>kt()?(I.notify({kind:"warning",message:sn}),!0):!1,"refuseWhileUpdating"),Ne=o(async({idea:W,name:ue,
plan:ye})=>{if(qe())return!1;let Re=null;try{Re=await Cd(ue.trim()||"New game",ie);let $e=await Pn({action:"start",stored:Re,name:ue.trim()||null,plan:ye}),bn=await lp(Re,$e?.pending?.createdAt);if(!await io(
Re,W.trim(),W.trim(),[],{mustLand:!0}))return Pn({action:"cancel",stored:Re}).catch(()=>{}),kt()||I.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first messag\
e."}),!1;let Ls={storedId:Re,name:ue.trim()||null,createdAt:Date.now()/1e3};return l(zt=>[...zt,Ls]),h.accept(bn,()=>r(`pending:${Re}`)),u(),!0}catch($e){return I.notify({kind:"error",message:`Could n\
ot start the conversation: ${ce($e).message}`}),Re&&Pn({action:"cancel",stored:Re}).catch(()=>{}),!1}},"startGame"),_e=o(async W=>{try{await Pn({action:"cancel",stored:W.storedId})}catch(ue){I.notify(
{kind:"error",message:`Could not discard it: ${ce(ue).message}`});return}l(ue=>ue.filter(ye=>ye.storedId!==W.storedId)),ve("new"),u()},"discard"),Ie=Q?null:z,Ae=Ie?Y:null,xt=Ae?.unsettled?null:Ae?.items??
null,yt=K.bound[B?.id],Zt=yt&&yt.stored===z?yt.replaces??B.id:z??B?.id??"",[en,tn]=M(null),[nn,Be]=M(null),Me=G(null);(!Ae?.busy||Me.current===null)&&(Me.current=xt);let Qr=le(()=>Va(Zn(Me.current??[])),
[Me.current]),rn=o(async(W,ue=[],ye=W,Re)=>{if(qe())return!1;let $e=h.state.get().capture();if(!Q)return $e&&await $e,z?io(z,W,ye,ue,Re):!1;let{id:bn,title:Ls}=B;if(kr.get().has(bn))return!1;kr.set(new Set(
[...kr.get(),bn]));try{let zt=await Cd(Ls,ie);return qe()?!1:(await Promise.all([Pn({action:"bind",game:bn,stored:zt,...J?{replace:J}:{}}),$e]),S(js=>({...js,bound:{...js.bound,[bn]:{stored:zt,replaces:z}}})),
u(),await io(zt,W,ye,ue,Re))}catch(zt){return I.notify({kind:"error",message:`Could not start the conversation: ${ce(zt).message}`}),!1}finally{kr.set(new Set([...kr.get()].filter(zt=>zt!==bn)))}},"se\
nd"),ct=o(()=>{B&&z&&Y?.missing&&!kr.get().has(B.id)&&ae(W=>({...W,[B.id]:z}))},"startOver"),Ct=o(async W=>{let ue=W?.buildSession;if(ue){try{await Pn({action:"unbind",game:W.id,stored:ue})}catch(ye){
I.notify({kind:"error",message:`Could not stop editing ${W.title}: ${ce(ye).message}`});return}Ue("session.set_hidden",{session_id:ue,hidden:!1}).catch(ye=>console.warn("[hermretro] could not show the\
 old conversation in the sidebar:",ce(ye).message)),S(ye=>{let Re={...ye.bound};return delete Re[W.id],{...ye,bound:Re,released:{...ye.released,[W.id]:ue}}}),N===W.id&&ve("new"),u()}},"stopEditing"),Fn=G(
{key:"",value:{}}),To=le(()=>{let W={};for(let[ye,Re]of Object.entries(y))W[ye]={busy:!!Re?.busy,waiting:!!Re?.items?.some($e=>($e.kind==="clarify"||$e.kind==="approval")&&!$e.answered),unread:ye!==z&&
(Re?.lastCompleteAt??0)>(Re?.seenAt??0)};let ue=JSON.stringify(W);return ue!==Fn.current.key&&(Fn.current={key:ue,value:W}),Fn.current.value},[y,z]),Dt=B?.title??P?.name??(O?"Build":"New game"),gn=le(
()=>Rx(T,C,To,N),[T,C,To,N]),ur=le(()=>T.filter(W=>!W.buildSession&&W.id!==N),[T,N]);D(()=>{if(!g)return;let W=o(ue=>{if(!(ue.ctrlKey||ue.metaKey)||ue.altKey||ue.shiftKey||!/^[1-9]$/.test(ue.key))return;
let ye=gn[Number(ue.key)-1];ye&&(ue.preventDefault(),ve(ye.key))},"onKey");return window.addEventListener("keydown",W),()=>window.removeEventListener("keydown",W)},[gn,g]);let dt=a(Mx,{entries:gn,library:ur,
onRequestSeen:o(()=>Be(null),"onRequestSeen"),request:nn,onDiscard:o(W=>_e(W),"onDiscard"),onOpenChat:En,onSelect:ve,onStop:Ct,selected:N,title:Dt}),He=Hx({chat:Ae,ctx:e,game:B,hardwareOn:m,onLibraryChanged:u,
onPlay:de,pending:P,playing:xe,send:o(W=>rn(W),"send")}),Ln=N==="new"?a("header",{className:"cs-b-head",children:dt}):f("header",{className:"cs-b-head",children:[dt,He?He.track:a(Ib,{builds:Qr,chat:Ae,
game:B}),He?null:a("span",{className:"cs-grow"}),B&&!$?a(Db,{builds:Qr,busy:!!(Ae?.busy||Ae?.opening||Ae?.missing||Ae?.failure||Oe||b),game:B,stored:Ie,onRestore:o((W,ue,ye)=>!qe()&&Ob(B.id,W,ue,ye,(Re,$e)=>rn(
Re,[],$e,{mustLand:!0}),u),"onRestore"),onShow:o(W=>tn({key:W,stored:Ie}),"onShow")},B.id):null,P&&!Ae?.busy?a(F,{onClick:o(()=>{_e(P)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),
Vr=Ae?.busy?Ae.items?.find(W=>(W.kind==="clarify"||W.kind==="approval")&&!W.answered)??null:null,Po=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-\
small",children:se?"Opening the conversation…":`Tell ${re} what to make or change in ${Dt}.`}),se?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),mr=d||
(_?"Could not read the selected game.":null),Jr=mr?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:mr},"library-error"):null,Lt;O?Lt=mr?null:a("div",{className:"cs-b-empty",children:a(
Fe,{quiet:!0,children:"Reading your games…"})}):$?Lt=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${B.session.profileName?`“${B.
session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):Ae?.missing?Lt=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"\
This game’s conversation was removed from Hermes. The game itself is fine."}),B?a(F,{disabled:Oe,onClick:ct,size:"sm",children:"Start a new conversation"}):null]}):Ae?.failure?Lt=f("div",{className:"\
cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${Ae.failure}`}),a(F,{onClick:o(()=>{si(Ie)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):
(!Ae?.items?.length||Ae.unsettled)&&!Ae?.busy?Lt=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[Po,(xe||Tn(B))&&!se?a("div",{className:"cs-b-her",children:xe?a(fs,{ctx:e,
game:B,note:null,onClose:V,onFrame:te,stored:Ie},`player:${B.id}`):a(go,{game:B,onPlay:de,state:"ready"})}):null]})}):Lt=a(_b,{chat:Ae,ctx:e,empty:Po,game:B,onClosePlayer:V,onFrame:te,onPlay:de,onSend:o(
(W,ue,ye)=>{rn(W,ye??[],ue??W)},"onSend"),focusTurn:en?.stored===Ie?en:null,onFocusHandled:tn,playerOpen:xe,stored:Ie},Ie??"none");let fr=!O&&a(ah,{busy:!!Ae?.busy,game:B,fresh:Q,disabled:!!(!g||b||Oe||
$||Ae?.opening||Ae?.missing||Ae?.failure||!Q&&!Ae?.runtime),onSend:rn,onStop:o(()=>{Bd(Ie)},"onStop"),picker:$||Ae?.missing?null:Q?a(tp,{ctx:e,disabled:Oe||b,onPick:ge,options:ne,pick:ie}):Ie?a(ng,{chat:Ae,
ctx:e,disabled:!Ae?.runtime,stored:Ie}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":Oe?"Starting the conversation…":Ae?.busy?`Reply to ${re}…`:He?.placeholder??`Tel\
l ${re} what to change in ${Dt}…`,status:Ae?a(Yg,{chat:{...Ae,stored:Ie},onStop:o(()=>{Bd(Ie)},"onStop")}):null,ask:Vr&&Ie?a(Rb,{item:Vr,stored:Ie},Vr.requestId??"prompt"):He?.ask??null,review:He?.review??
null,stored:Ie,draftKey:z??B?.id??null},`composer:${Zt}`),jt=N==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(vs,{id:"platformer"},"level"),Ln,Jr,a(Ub,{onStart:Ne,updating:b,picker:a(
tp,{ctx:e,onPick:ge,options:ne,pick:ie,up:!1})},"new"),a(Px,{entries:gn,onAll:o(W=>Be(ue=>({view:W,seq:(ue?.seq??0)+1})),"onAll"),onSelect:ve,others:ur},"shelf")]}):f("div",{className:"cs-b-chat",children:[
Ln,Jr,...He?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(Rr.Provider,{value:He.view,children:Lt},"body"),fr]},"main"),He.sheet]},"plan")]:[Lt,fr]]}),ee=N!==
"new"&&Ae&&x?.stored===Ie?a(Hh,{chat:Ae,onWidth:w,picked:x,stored:Ie,width:E},`helper:${Ie}:${x.key}`):null;return a(Gt.Provider,{value:Qg(B,Ae?.items??[]),children:f("div",{className:"cs-b","data-hel\
per":ee?"true":void 0,style:ee?jh(E):void 0,children:[jt,ee]})})}o(Qx,"BuildPage");async function xS(e){if(kt())throw new Error(sn);let{data:t}=await Pt(ca,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(xS,"createStudioProf\
ile");var Pp=null;function _p(e){return Pp??=xS(e).finally(()=>{Pp=null}),Pp}o(_p,"createStudioProfileOnce");var _l=[U,"install"],Ri="installStartPending",Vx="start_admitted",yS=6e4,wS=new Set(["idle","running","done","failed","cancelled","interrupted"]),pn="The install status could not be confirmed.",vS="Th\
e game tools are being installed.";function Ss(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&wS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Ss,"confirmedInstall");function dn(e){return e.storage.get(Ri,null)}o(dn,"pendingStart");function Xx(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Xx,"validAdmission");function Ur(e,t){return Xx(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Ur,"sameAdmission");function Ip(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(Ip,"installBusy");async function Jx(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Pt(zn,s,3e4);if(Ss(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ce(s);n={error:i,unsupported:l}}let r=e.getQueryData(_l);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||pn}}o(Jx,"fetchInstall");function Pl(e,t){return e&&t?.ok===!0&&Ur(e.admission,t.expired_admission)}o(Pl,"expired");function Dp({ctx:e,
enabled:t,polling:n}){let r=Te(),s=G(!1),[i,l]=M(null),c=dn(e),d=be({queryKey:_l,queryFn:o(()=>Jx(r,dn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let v=w?.state?w.state.data:w;return dn(e)||v?.ok===
!1||Ip(v)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Ss(d.data),u=Ip(d.data),h=c&&!Pl(c,d.data),m=i===!0||!!h&&Ur(i,c.admission),g=d.isError?ce(d.error).message:d.data?.error,b=h&&(c.error||
pn)||!p&&(g||d.data&&pn)||null,y=!h&&!u&&p;return D(()=>{Pl(c,d.data)&&Ur(c.admission,dn(e)?.admission)&&e.storage.set(Ri,null)},[e,c,d.data]),{...d,busy:u,canStart:y,start:o(async()=>{if(!t||!y||s.current||
dn(e)||kt())return null;s.current=!0,l(!0);let w=null;try{let{data:v}=await Pt(zn,{action:"prepare_start"},3e4);if(v?.ok!==!0||!Xx(v.admission))return{ok:!1,error:v?.error||pn};if(dn(e)||kt())return null;
if(e.storage.set(Ri,{admission:v.admission}),!Ur(v.admission,dn(e)?.admission))return{ok:!1,error:pn};w=v.admission}catch(v){return{ok:!1,error:ce(v).message||pn}}finally{s.current=!1,l(w)}try{let v;try{
v=(await Pt(zn,{action:Vx,admission:w},yS)).data}catch(N){v={error:ce(N).message}}let K=Ur(w,v?.admission)&&Ss(v,!0),S=v?.ok===!1&&(Ur(w,v.admission)&&typeof v.code=="string"&&!!v.code&&v.code!=="UNAV\
AILABLE"||v.error===`Unknown action '${Vx}'.`);if(!Ur(w,dn(e)?.admission))return null;if(K){if(await r.cancelQueries({queryKey:_l}),!Ur(w,dn(e)?.admission))return null;r.setQueryData(_l,v)}if(K||S)e.storage.
set(Ri,null);else{let N=v?.error||pn;e.storage.set(Ri,{admission:w,error:N}),v={...v,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),v}finally{l(v=>v===w?null:v)}},"start"),starting:m,unavailable:b,
confirmIdle:o(async()=>{let w=dn(e),v=await Jx(r,w),K=dn(e);return s.current||Ip(v)?vS:w&&!Pl(w,v)||K&&!Pl(K,v)?K?.error||w?.error||pn:Ss(v)?null:v.error},"confirmIdle"),updateBlock:b||(p?null:pn)}}o(
Dp,"useInstall");function AS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(AS,"nodeState");var Zx=["firmware","devmode","devicecli","hardware"],kS=["profile","toolchain",...Zx],ES={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Ks={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Mi(e){let[t,n]=M(()=>({...ze(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Se(e,"setup",l),l}),"update")]}o(Mi,"useSetupMemory");function SS(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(SS,
"toolchainState");function Ti({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?AS(s.node).ok?SS(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return kS.map(c=>({id:c,title:ES[c],hardware:Zx.includes(c),manual:c in Ks,state:l[c],
complete:l[c]==="done"}))}o(Ti,"computeSteps");var Ns={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var KS=66e4;function NS(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(NS,"needsClaude");function CS(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(CS,"signInError");function Op({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=M([]),l=G(null);fe(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await it(Om,{},KS);if(u?.claude_login?.signed_in!==!0)throw new Error(CS(u));let h=l.current;if(h?.scope!==p)return;I.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&I.notify({kind:"error",message:Ye(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(Op,"useClaudeSignIn");
function BS(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Ns[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Ns[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>I.navigate(Oo),"onClick"),children:"Repair"}}}o(BS,"ban\
nerParts");function Gp({step:e,profile:t,signIn:n}){let{text:r,button:s}=BS(e,NS(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(L,{name:"warning",size:14}),a("span",{children:r}),
a(F,{...s,size:"sm",variant:"outline"})]})}o(Gp,"RepairBanner");var ey=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var ty=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Il=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],$r="update",un="updatePending",RS=3e5;function Xt(e,t,n,r){return e.route?I.requestProfile(
e.route,t,n,r):I.request(t,n,r)}o(Xt,"requestOn");async function Fp(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=I.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return null;let s=(await I.profileRoutes().catch(()=>[])??[]).find(i=>We(i)===t);return s?{route:s,profile:t}:
null}o(Fp,"installTarget");async function Dl(e=!1){let t=Pe(),n=pt();if(n)return{route:n.route,profile:ke,owner:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await I.profileRoutes()??[]).find(i=>We(i)===ke&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Dl,"studioReloadTarget");var MS=new Set(["starting","working","waiting","streaming"]);async function mn(e){
if(!e)return[];let t=await Xt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>MS.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(mn,"busyChats");function Cs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Cs,"busySentence");function ny(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===U||n?.key===U)??null}o(ny,"pluginRow");async function Ol(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Ol,"refreshDesktopHalf");async function TS(e){if(e.owner&&e.owner!==Pe())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof I.profileRoutes!="function")return!1;
let i=We(t)??e.profile??s.profile;if(t=(await I.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&We(c)===i),!t||s!==Pe())return!1}let n=o(s=>I.requestProfile(t,"plugins.manage",{action:"\
toggle",name:U,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(TS,"reloadStudio");async function ry({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===ke&&e.profile!==ke){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await Xt(e,ca,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await TS(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(ry,"loadIntoStudio");async function Gl({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:m=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=o(w=>(r||p(),w),"refuse"),x;try{x=await Xt(e,"plugins.manage",{action:"update",name:U,...n},RS)}catch(w){let v=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?y({kind:"failed",error:v}):{kind:"partial",error:`Hermes's answer was lost (${v}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let E=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await ry({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:m});if(!w.ok)return{kind:"partial",error:w.error};E=!w.reloaded||E}return l(
2),u({result:"updated",restart:E,at:Date.now()}),{kind:"updated",restart:E,pageRefreshed:await Ol()}}o(Gl,"runUpdate");async function Fl({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await ry({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Ol()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(Fl,"runReload");var Bs="Restart Hermes to load the updated plugin.";function PS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(PS,"requireAnswer");function Ao({owner:e,route:t,revision:n}){return e===Pe()&&yn(e,t,n)}o(Ao,"bindingCurrent");function Rs(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Rs,"repairable");async function _S(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>Ao(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await I.requestProfile(s,t,n,r):await I.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(_S,"readAt");async function tt(e,t,n,r){
return PS(await _S(e,t,n,r))}o(tt,"requestAt");async function Ll(e){return!!(await tt(e,vt,{sync:!1})).restart_needed}o(Ll,"restartNeeded");async function jl(e){let t=$t.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await tt(n,jn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!ce(c).notLoaded)throw c}let i=((typeof I.profileRoutes=="function"?await I.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(We(d)===ke)-+(We(c)===ke)),l=!1;for(let c of i){if(r&&We(c)!==ke)continue;let d={owner:e,revision:t,route:c},
p;try{p=await tt(d,jn)}catch(u){if(ce(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&We(c)===ke};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>We(d)===ke),null,...i.filter(d=>We(d)!==ke)]){let d={owner:e,revision:t,route:c};try{let p=await tt(d,vt,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=We(c)??p.profile?.name??e.profile,h=i.find(m=>m.connectionId===(e.connectionId??"local")&&m.targetProfile===u&&m.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!ce(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(jl,"readFirstRun");async function IS(e){let{status:t}=e.data,n=We(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Bs);let s={profile:n,route:r},i=await Fl({install:null,studio:s,busy:o(()=>mn(s),"busy"),loadedNow:o(()=>{if(!Ao(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await tt({...e,route:r},zn,{action:"status"});return Ss(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:pn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Cs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Bs)}o(IS,"activate");function oy({binding:e,reload:t}){let[n,r]=M(!1),[s,i]=M(""),l=o(async()=>{r(!0);try{await IS(e),Ao(e)&&t()}catch(c){Ao(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>I.navigate(Go),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(oy,"LegacyGateway");function zl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(zl,"ImageKeyForm");function Pi({id:e,label:t}){let n=tl(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(Pi,"ProviderLogo");var In=o(e=>e.status==="ready","readyImage"),Ul=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),sy=o(e=>e.default??e.models[0]?.id??"","defaultModel");function $l({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=M(null),[i,l]=M(null),[c,d]=M(null),[p,u]=M(""),[h,m]=M(null),[g,b]=M({}),[y,x]=M(""),[E,w]=M(!1),[v,K]=M(0),S=G(null);D(()=>{if(!t)return;let k=!0;return s(null),l(null),m(null),
b({}),x(""),e("image_options").then(B=>{k&&(S.current=B.selected,s(B.providers),l((B.providers.find(P=>P.id===B.selected.provider&&In(P))??(n?B.providers.find(In):null))?.id??null))},B=>{k&&x(B.message)}),
()=>{k=!1}},[e,v,t]),D(()=>{if(!i)return;let k=!0;return d(null),u(""),e("image_models",{provider:i}).then(B=>{if(!k)return;let P=S.current.provider===i&&B.models.some(R=>R.id===S.current.model);d(B.models),
u(P?S.current.model:sy(B))},B=>{k&&x(B.message)}),()=>{k=!1}},[e,i]);let N=o(async k=>{w(!0),x("");try{return await k()}catch(B){x(B.message)}finally{w(!1)}},"run"),T=o(async(k,B,P=e)=>{await P("image\
_select",{provider:k,model:B}),S.current={provider:k,model:B}},"select"),C=o((k,B=e)=>N(async()=>{let P;for(let _ of k.keys)g[_]?.trim()&&(P=await B("image_key",{provider:k.id,name:_,value:g[_]}));if(!P)
return!1;s(P.providers),b({});let R=P.providers.some(_=>_.id===k.id&&In(_));return R&&m(null),R}),"saveKeys"),A=r?.find(k=>k.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:m,keys:g,setKeys:b,error:y,busy:E,run:N,saveKeys:C,chosen:A,others:(r??[]).filter(k=>k!==A),reload:o(()=>K(k=>k+1),"reload"),choose:o(k=>N(async()=>{await T(i,k),u(k)}),"choose"),use:o((k,B=e)=>N(
async()=>(await T(k,sy(await B("image_models",{provider:k})),B),l(k),!0)),"use")}}o($l,"useImagePicker");function Wl({request:e,read:t,onDone:n,onCancel:r}){mo(t);let[s,i]=M(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:m,setAdding:g,keys:b,setKeys:y,error:x,busy:E,run:w,saveKeys:v,
chosen:K,others:S,reload:N}=$l({request:e}),T=o(k=>In(k)?a("button",{type:"button",disabled:E,onClick:o(()=>d(k.id),"onClick"),children:"Use"}):f("span",{children:[!!k.keys.length&&m!==k.id&&a("button",
{type:"button",disabled:E,onClick:o(()=>{y({}),g(k.id)},"onClick"),children:"Add key"}),k.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>I.navigate(sa),"onClick"),children:"Sign in"})]}),
"actions"),C=o(k=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(Pi,{id:k.id,label:k.label}),a("strong",{children:k.label}),T(k)]},k.id),m===k.id&&a(zl,{row:k,keys:b,setKeys:y,busy:E,onSave:o(async()=>{
await v(k)&&d(k.id)},"onSave")},`${k.id}-key`)],"line"),A=o((k,B)=>B.length?[a("div",{className:"cs-fr-group",children:k},k),...B.flatMap(C)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(In).length} ready`})]}),!l&&!x&&a(Fe,{quiet:!0,
children:"Finding image providers…"}),K&&f("div",{className:"cs-fr-one",children:[a(Pi,{id:K.id,label:K.label}),f("div",{children:[a("strong",{children:K.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:E||!p,value:u,onChange:o(k=>h(k.target.value),"onChange"),children:(p??[]).map(k=>a("option",{value:k.id,children:Ul(k)},k.id))})]}),K&&!!S.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${S.length} ${s?"⌄":"›"}`})]}),l&&(s||!K)&&a(
"div",{children:[...A("Ready",S.filter(In)),...A("Needs setup",S.filter(k=>!In(k)))]}),x&&a("p",{role:"alert",children:x}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:E||!K||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),x&&a("button",{type:"button",disabled:E,onClick:N,
children:"Refresh"}),r?a("button",{type:"button",disabled:E,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:E,onClick:o(()=>{w(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o(Wl,"ImagePicker");var Lp={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},jp=o(e=>`${Lp[e.kind]} · ${e.profile}`,"sourceLabel"),ql=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),iy=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function Hl({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=M(null),[c,d]=M({}),[p,u]=M({}),[h,m]=M(null),[g,b]=M(""),[y,x]=M(""),[E,w]=M(!1),[v,K]=M(0),[S,N]=M(null),
[T,C]=M(!1),[A,k]=M(!1),B=G(null);D(()=>{if(!r)return;let z=!0;return l(null),d({}),u({}),b(""),N(null),x(""),C(!1),k(!1),t().then(Y=>{if(Y)throw new Error(Bs);return z&&e("manage_providers")}).then(Y=>{
if(Y){if(!Y.visit)throw new Error(Bs);if(!z){s&&iy(e,Y.visit);return}return B.current=Y.visit,C(!0),e("discover_providers",{visit:Y.visit}).then(q=>{z&&(m(q.model_revision),l(q.providers))})}}).catch(
Y=>{z&&x(Y.message)}),()=>{z=!1,s&&B.current&&iy(e,B.current),B.current=null}},[e,v,r]);let P=o(z=>z.sources.find(Y=>Y.id===p[z.provider])??z.sources.find(Y=>Y.kind!=="unavailable")??z.sources[0],"sou\
rceFor"),R=(i??[]).filter(z=>c[z.provider]).map(P).filter(z=>z.kind!=="unavailable"),_=R.flatMap(z=>z.models.map(Y=>({source:z.id,model:Y}))),j=_.find(z=>JSON.stringify(z)===g),O=o(async z=>{let Y=B.current;
if(Y){w(!0),x("");try{z==="skip_providers"?await e(z,{visit:Y}):await e(z,{visit:Y,source:S?.source,sources:R.map(q=>q.id),default_model:j?{...j,revision:h}:null},z==="provider_sign_in"?315e3:void 0),
B.current===Y&&(B.current=null,C(!1)),n()}catch(q){x(q.message),N(q.code==="SIGN_IN_REQUIRED"?q:null),q.code==="PROVIDERS_REOPENED"&&k(!0)}finally{w(!1)}}},"perform"),$=o(()=>{N(null),A||x("")},"revis\
e");return{rows:i,picked:c,model:g,setModel:b,error:y,busy:E,login:S,opened:T,sourceFor:P,selected:R,opts:_,choice:j,perform:O,toggle:o(z=>{$(),d({...c,[z]:!c[z]})},"toggle"),pickSource:o((z,Y)=>{$(),
u({...p,[z]:Y})},"pickSource"),reload:o(()=>{$(),K(z=>z+1)},"reload")}}o(Hl,"useProviderPicker");function Yl({request:e,read:t,restartNeeded:n,onDone:r,skipOnLeave:s}){mo(t);let[i,l]=M(""),{rows:c,picked:d,model:p,setModel:u,error:h,busy:m,login:g,sourceFor:b,selected:y,opts:x,choice:E,perform:w,
toggle:v,pickSource:K,reload:S,opened:N}=Hl({request:e,restartNeeded:n,onDone:r,skipOnLeave:s}),T=(c??[]).filter(C=>C.label.toLowerCase().includes(i.trim().toLowerCase()));return f("section",{className:"\
cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),c&&a("span",{children:`${c.length} found`})]}),c?.length>6&&
a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:o(C=>l(C.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:T.map(C=>{let A=b(
C),k=!!d[C.provider];return f("div",{className:"cs-fr-row","data-picked":k||void 0,children:[a(Pi,{id:C.provider,label:C.label}),f("div",{children:[a("strong",{children:C.label}),C.sources.length>1?a(
"select",{"aria-label":`Source for ${C.label}`,disabled:m,value:A.id,onChange:o(B=>K(C.provider,B.target.value),"onChange"),children:C.sources.map(B=>a("option",{value:B.id,children:B.profile},B.id))}):
a("small",{children:A.profile})]}),a("small",{title:A.reason||void 0,children:Lp[A.kind]}),a("button",{type:"button",disabled:m||A.kind==="unavailable","aria-label":`${k?"Remove":"Add"} ${C.label}`,"a\
ria-pressed":k,onClick:o(()=>v(C.provider),"onClick"),children:A.kind==="unavailable"?"–":k?"✓":"+"})]},C.provider)})}),c&&!T.length&&a("p",{children:c.length?"No matching providers":"No provider \
connections found"}),!c&&!h&&a("p",{role:"status",children:"Finding providers…"}),!!x.length&&f("label",{className:"cs-fr-model",children:["Default model",f("select",{value:E?p:"",disabled:m,onChange:o(
C=>u(C.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...x.map(C=>a("option",{value:JSON.stringify(C),children:C.model},JSON.stringify(C)))]})]}),h&&a("p",{role:"\
alert",children:h}),f("div",{className:"cs-fr-actions",children:[g?.browser&&a("button",{type:"button",disabled:m||!N,onClick:o(()=>{w("provider_sign_in")},"onClick"),children:"Sign in"}),c&&a("button",
{type:"button",className:"cs-fr-primary",disabled:m||!N||c.length>0&&!y.length,onClick:o(()=>{w("import_providers")},"onClick"),children:ql(c,y)}),h&&a("button",{type:"button",disabled:m,onClick:S,children:"\
Refresh"}),a("button",{type:"button",disabled:m||!N,onClick:o(()=>{w("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Yl,"ProviderPicker");var _i=`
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
`;var DS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],OS={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},ay={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function GS({manifest:e,
begin:t,busy:n}){return f("div",{className:"cs-fr-intro",children:[...DS.map(([r,s])=>f("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),f("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${Et(e.bytes,{approx:!0})} download · ${Et(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(GS,
"Welcome");function zp({flow:e}){let[t,n]=M(!1),[r,s]=M(""),i=o(async m=>{if(!t){n(!0),s("");try{await m(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",h=l==="arrival";return l==="checking"?f("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:_i}),a(Fe,{quiet:!0,
children:ay.checking})]}):f("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:_i}),a(vs,{id:"\
platformer"}),h?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${ty}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:ey,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(GS,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(oy,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(Yl,{request:e.request,read:e.read,restartNeeded:e.
restartNeeded,onDone:e.reload},c.session):u&&c.image_decision==="pending"?a(Wl,{request:e.request,read:e.read,onDone:e.reload},c.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"s\
tatus",children:ay[l]??(u?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Pre\
paring your game tools…"}),Rs(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",
{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a(
"p",{role:"alert",children:r}),u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${OS[d.
current]??d.current}`:d.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),
e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,
onClick:o(()=>i(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(zp,"FirstRunScreen");var FS=new Set(["failed","cancelled","interrupted"]),ly="Restart Hermes to finish.",cy=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),LS={state:"checking"},Ms=null;function Up(){
let e=Z(I.state.gateway),t=Z($t),n=Z(ma),r=G(null),[s,i]=M(null),[l,c]=M(0),d=he(()=>c(v=>v+1),[]),p=he(async(v,K={},S)=>{let N=r.current;if(!N||N.owner!==n)throw new Error("Reconnect to the current s\
tudio.");let{session:T,operation:C,snapshot:A}=N.data;if(v==="maintain"&&(!N.data.studio_route||!N.data.completed||(await mn(N)).length))throw Object.assign(new Error("The studio is in use."),{code:"S\
TUDIO_BUSY"});return tt(N,jn,{session:T,operation:C,snapshot:A,...K,action:v},S)},[n]),u=he(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Ll(r.current)},
[n]),h=G(null),m=G(null),g=G(null);D(()=>{let v=!0,K,S,N=o(A=>{v&&i({owner:n,revision:t,...A})},"publish"),T=o(A=>{v&&(K=setTimeout(C,A))},"later");async function C(){let A=!1;try{let k=S?{...S,data:await tt(
S,jn)}:await jl(n);if(!v)return;if(S){let O=S.data;if(k.data.state===O.state&&k.data.snapshot===O.snapshot&&k.data.session===O.session&&k.data.operation===O.operation){N({state:"error",data:k.data,error:"\
Studio verification could not be confirmed."}),T(4e3);return}S=null}r.current=k;let B=k.data,P=B.state;if((P!=="ready"||!B.studio_route)&&(Ms=null),P==="ready"&&B.studio_route){h.current===B.session&&
g.current!==B.session?(N({data:B,state:"arrival"}),K=setTimeout(()=>{g.current=B.session,T(0)},7500)):(Ms={owner:n,revision:t,data:B},N({data:B,state:P,arrived:g.current===B.session}),T(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(P)){N({data:B,state:P,shown:k}),T(4e3);return}if(!B.completed&&B.session&&B.provider_decision!=="legacy"&&(h.current=B.session),P==="recover"||
P==="installing"&&B.profile_state==="missing"){N({data:B,state:"profile"}),await p("profile"),T(0);return}if(P==="verify"||P==="connect"){if(k.stale){N({data:B,state:"error",error:ly}),T(1800);return}
N({data:B,state:"connect"}),B.studio_route&&(A=!0,await p("verify")),T(B.studio_route?0:1800);return}if(!["installing","repair"].includes(P))throw new Error("Reconnect to the updated HermRetro plugin.");
let R=(await tt(k,zn,{action:"status"})).install;if(!v)return;if(!R||typeof R.state!="string")throw new Error("The installer could not be reached.");let _=R.state==="running"||R.elsewhere||R.worker_left;
if(!_&&P==="repair"&&!B.repair_paused&&m.current!==B.operation){m.current=B.operation;let O=await p("retry_install",{automatic:!0});m.current=O.operation??B.operation,T(0);return}!_&&P==="installing"&&
(!B.admitted||R.run_id!==B.operation)&&(R=(await p("install")).install);let j=!_&&(FS.has(R.state)||P==="repair");if(k.stale&&R.state==="done"&&!_&&!j&&!cy(B)){N({data:B,state:"error",error:ly}),T(1500);
return}if(N({data:B,state:"installing",progress:R,retry:j}),j){T(4e3);return}R.state==="done"&&B.studio_route&&!cy(B)&&!_?(A=!0,await p("verify"),T(0)):T(1500)}catch(k){if(k.code==="SETUP_CHANGED"||k.
code==="INSTALL_IN_PROGRESS")T(1500);else if(v){Ms=null;let B=r.current,P=B?.owner===n&&B.revision===t?B.data:null;i(R=>R?.owner===n&&R.revision===t&&!A&&R.state==="installing"&&R.data.session===P?.session&&
R.data.operation===P?.operation?R:{owner:n,revision:t,state:"error",error:k.message,data:P}),A&&!k.answered&&(S=B),(!A||S)&&T(4e3)}}}return o(C,"tick"),e==="open"&&C(),()=>{v=!1,clearTimeout(K)}},[e,n,
t,l,p]);let b=s?.owner===n&&s.revision===t,y=!s&&Ms?.owner===n&&Ms.revision===t,x=b?s:y?{data:Ms.data,state:"ready"}:LS,E=!b&&s?.state==="ready",w=b?r.current:null;return{...x,reconciling:E,state:e===
"open"||x.state==="ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:w,read:w?(v,K,S)=>tt(w,v,K,S):null,adopt:o(()=>tt(x.shown,jn,{action:"adopt",session:x.data.session,snapshot:x.data.
snapshot,adoptable:x.data.adoptable}),"adopt"),cancel:o(async()=>{let v=r.current;if(!v||x.progress?.run_id!==v.data.operation)throw new Error("This install changed.");await tt(v,zn,{action:"cancel",run_id:v.
data.operation}),d()},"cancel")}}o(Up,"useFirstRun");function dy({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(dy,"Chip");function $p(e,t,n){let[r,s]=M(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await ld(e,t,n)}finally{s(!1)}}},"send")}}o($p,"useSendPrompt");function jS({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=$p(e,t,n);return f("div",{className:"cs-actions",children:[f(F,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(L,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(na,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(jS,"PromptActions");function py({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(jS,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(py,"PromptBlock");var Wp="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function my({step:e,update:t}){return e.state==="done"?a(F,{onClick:o(()=>t({[Ks[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(F,{onClick:o(()=>t({[Ks[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(L,{name:"check",size:14}),"I've done this"]})}o(
my,"Confirm");function fy({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(ut,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(bi,{ctx:e,href:ss.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(my,{step:t,update:n})]})]})}o(fy,"FirmwareBody");function uy({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(uy,"Keys");function hy({step:e,update:t}){return f("div",{className:"cs-content",children:[a(ut,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(uy,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(uy,{keys:["⌘","I"]})]}),a(Pr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
L,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(my,{step:e,update:t})})]})}
o(hy,"DevModeBody");function gy({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(ut,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Pr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(ut,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(sg,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(bi,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(py,{ctx:e,chat:r,label:"Install in chat",prompt:Wp})]}):a(Pr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(gy,"DeviceSoftwareBody");var zS=["Detect the device","Stream","Flash a cartridge","Capture"];function by({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(ut,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:zS.map(n=>a(dy,{tone:t?"good":"",children:n},n))}),a(Pr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(F,{onClick:o(()=>I.navigate(Oo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(L,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(by,"HardwareBody");var qp="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Hp({status:e,removeTools:t}){let n=Te(),[r,s]=M("idle"),i=Aa(),l=o(async()=>{if(kt()){
I.notify({kind:"error",message:sn}),s("idle");return}s("working");try{let c=t?await t():(await Pt(qs,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");I.notify({kind:"\
success",message:`Downloaded tools removed (${Et(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=ce(c);I.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:to})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Hp,"useRemoveTools");function xy({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Hp({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:qp}),a(F,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(F,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(F,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(xy,"RemoveTools");function yy(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return tt(e,jn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(yy,"sender");function Wr({checks:e=!0}={}){let[t,n]=M(
null),[r,s]=M(""),[i,l]=M(!1),c=Z(I.state.connectionId),d=Z(I.state.profile),p=G(null),u=G(0),h=he(async()=>{let w=++u.current;try{let v=await jl(Pe()),K,S;e&&v.data.completed&&v.data.studio_route&&(K=
await tt(v,vt,{sync:!1}),S=await tt(v,$s)),w===u.current&&(p.current=v,n({first:v.data,data:K,report:S}),s(""))}catch(v){w===u.current&&s(v.message)}},[e]);D(()=>(p.current=null,n(null),h(),()=>{u.current++}),
[h,c,d]);let m=he((...w)=>yy(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(v){s(v.message)}finally{l(!1)}},"act"),b=he(()=>Ll(p.current),[]),y=he(()=>tt(p.current,qs,{},12e4),
[]),x=he((w,v,K)=>tt(p.current,w,v,K),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:m,read:x,act:g,removeTools:y,hold:o(()=>{let w=p.current;return{request:yy(w),
removeTools:o(()=>tt(w,qs,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(Wr,"useStudioSetup");var wy=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Ql=`
@font-face { font-display: block; font-family: 'Hermretro Pixel'; font-weight: 100 900; src: url(${wy}) format('truetype'); }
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
`;var vy=`
.cs-stage { display: flex; flex-direction: column; gap: 22px; min-width: 0; }
.cs-stage-head { display: flex; flex-direction: column; gap: 14px; }
.cs-content { display: flex; flex-direction: column; gap: 18px; }
.cs-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-kbd { background: transparent; border: 1px solid var(--ui-stroke-tertiary); border-bottom-width: 3px; color: var(--ui-text-primary); display: inline-grid; font: 700 12px ${X}; height: 30px; min-wi\
dth: 30px; padding: 0 8px; place-items: center; }
.cs-warnline { align-items: flex-start; color: var(--ui-text-primary); display: flex; font-weight: 500; gap: 10px; }
.cs-warnline > span:first-child { color: var(--ui-yellow); display: inline-flex; padding-top: 2px; }
`;var US={firmware:fy,devmode:hy,devicecli:gy,hardware:by};function Yp({ctx:e}){let[t,n]=M(!1),[r,s]=M(!1),[i,l]=Mi(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:m,refresh:g,request:b,read:y,
act:x,removeTools:E,restartNeeded:w}=Wr();D(()=>{n(!1),s(!1)},[h,m]);let v=u.current,K=v?.data.studio_route?xa(v.route,()=>u.current===v&&Ao(v)):void 0,S={data:c?.data,refetch:g},N={data:c?.report},T=(c?.
report?.components??[]).filter(A=>A.detected),C=Ti({backend:c?.data?"ok":"checking",status:S,doctor:N,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:Ql+vy+_i}),
a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...T.map(A=>`${A.
label??A.id} ${A.detected}`)].filter(Boolean).join(" · ")}),a(F,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),
c?.first.state==="repair"&&a(F,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),Rs(c?.first)&&a(F,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},
24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(Yl,{request:b,read:y,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{n(!1),g()},"onD\
one")}):a(F,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(Wl,{request:b,read:y,onDone:o(()=>{s(!1),g()},"onDone"),
onCancel:o(()=>s(!1),"onCancel")}):a(F,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(xy,{status:S,removeTools:E}),f("details",{open:i.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...C.filter(A=>A.hardware).map(A=>f("section",{children:[a("h4",{children:A.title}),a(US[A.id],{ctx:e,step:A,status:S,update:l,chat:K})]},A.id))]})]})]})}
o(Yp,"SetupSettings");function Ay({status:e}){let t=e.data?.profile,[n,r]=M(!1),[s,i]=M(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await _p(t),I.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(ut,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Fe,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(Fe,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(F,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(Ay,"StudioNeeded");function ky(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(ky,"blockRetainedControls");function $S(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&ud(e)||ky(e)}o($S,"blockRetainedKeys");function Ey({shell:e}){let t=le(()=>e.gameList.filter(s=>!At(s)),[e.gameList]);if(!e.retainingBuild&&!pt())return a(
Ay,{status:e.status},"studio-needed");let n=a(Qx,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,
localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,
selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?ky:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?$S:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(Ey,"Build");var Vl=new Map,Ts=null,WS=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Qp(){Ts=null;let e=[...Vl];Vl.clear();
for(let[t,n]of e){Ee(t,s=>n.reduce($f,s));let r=Ke.get()[t];r&&!r.busy&&r.heldPick&&Yn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&Vo(t)}}o(Qp,"flushChat\
Events");function qS(e,t){let n=Vl.get(e);if(n?n.push(t):Vl.set(e,[t]),!WS.has(t.type)){Ts&&Ts.cancel(),Qp();return}if(!Ts)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Qp);Ts={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Qp,50);Ts={cancel:o(()=>clearTimeout(s),"cancel")}}}o(qS,"queueChatEvent");var Vp=[];
function Sy(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;for(let n of Vp)try{n?.()}catch{}if(Vp=[],!!t)for(let n of Kf)Vp.push(t(n,r=>{let s=Yt.get(r?.session_id);
if(s){if(r.type==="session.replay_gap"){si(s);return}qS(s,r)}}))}o(Sy,"watchBuildChats");var Ky=`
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
`;var Ny=`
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
`;var Cy=`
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
`;var By=`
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
`;var Ry=`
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
`;var My=`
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
`;var Ty=`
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
`;var Py=`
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
`;var _y=`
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
`;var Iy=`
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
`;var Dy=`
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
`;var Oy=`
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
`;var Gy=`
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
`;var Fy=`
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
`;function Ly({game:e,prompt:t}){if(At(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;qo(n?e.session.storedId:"",t)}o(Ly,"coverRequested");var jy={id:"build",label:"Build",
Page:Ey,pad:"build",css:[nf,Ty,Ry,Oy,Zm,Gy,Py,Iy,Ky,Cy,_y,By,Ny,ef,of,Dy,My,Fy,tf],register:o(e=>{Sy(e),jb(e),Bh(e)},"register"),listens:{"games.coverRequested":Ly,"games.chatPromptRequested":Ly,"emul\
ator.presented":o(e=>Sf(e),"emulator.presented"),"games.removed":o(e=>Cf(e?.deleted),"games.removed")}};async function Jl(e,t){let n=await e(km,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Jl,"readGameBuildStatus");function YS({game:e,open:t}){let n=be({queryKey:[U,"captures",e?.id??null],queryFn:o(()=>it(vm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Pr,{children:Ye(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Pr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(YS,"Captures");function Xl({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===wt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(gt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(As,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,At(t)?null:a(is,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(gt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(F,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(L,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(gt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(F,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(L,{name:"screen-full",size:14})})})})]},"bar"),a(YS,{game:t,
open:p&&i},"caps")]}o(Xl,"EmulatorBar");function Zl({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(F,{onClick:n,size:"sm",
variant:"default",children:[a(L,{name:"refresh",size:14}),"Load the new build"]}),a(F,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Zl,"OverPlayer");var zy=`
.cs-bg[data-bg=platformer] canvas { bottom: 0; filter: saturate(.78); image-rendering: pixelated; image-rendering: crisp-edges; left: 0; opacity: .4; position: absolute; }
`;function ec(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(ec,"rngOf");var nt=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),St=32;function Uy(e){let t=Math.ceil(e.W/St)+1,n=Math.ceil((e.H+64)/St)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/St)),d=Math.min(t-1,Math.floor((l.x+l.w)/St)),p=Math.max(0,Math.floor((l.y+64)/St)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/St));for(let h=p;h<=u;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(Uy,"indexColliders");function ko(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/St)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/St)),d=Math.max(0,Math.floor((n.y-8+64)/St)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/St));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let m of t[u*e.gw+h])m._st!==i&&(m._st=i,s.push(m));if(r)for(let u of r)s.push(u);return s}o(ko,"near");function Kt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
ko(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?ko(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)nt(t,m)&&(t.vx>0&&p+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&p>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)nt(t,m)&&(t.vy>0&&u<=m.y+.01?(t.y=m.y-t.h,t.vy=0,s=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&u<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=m)}return{ground:s,bumped:i,wall:l}}o(Kt,"physStep");function $y(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of ko(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of ko(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o($y,"solidAt");var Eo=2,Wy=1e3/60,QS=150,VS=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function JS(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/Eo),Math.ceil((i.right-n.left)/Eo)])}return r}o(JS,"flatSpans");function qy({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,E="",w="",
v="",K=null,S=null,N=null,T=0,C=null,A=null,k=o(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*Eo}px`);let B=o(()=>{K!==null&&l(K),K=null,N=null},"pause"),P=o(Y=>{if(K=null,g()||
k()){B();return}T+=Math.min(100,Y-(N??Y)),N=Y;let q=0;for(;T>=Wy&&q<4;)x.step(),T-=Wy,q++;q&&x.render(),K=i(P)},"frame"),R=o(()=>{if(S=null,g())return;let Y={width:e.offsetWidth,height:e.offsetHeight};
if(Y.width<40||Y.height<40){B();return}let q=Math.ceil(Y.width/Eo),ae=Math.ceil(Y.height/Eo),J=!!e.querySelector?.('[data-at-flat="arrival"]'),Q=JS(e,t),ie=JSON.stringify(Q),ge=ya(e,u),ne=VS(ge.rgb);if(ge.
css!==v&&e.style.setProperty("--cs-at-bg",ge.css),v=ge.css,!x||x.W!==q||x.H!==ae||E!==ie){let Oe=x;if(x=n(s),x.build(q,ae,{flat:Q}),E=ie,t.style.width=`${q*Eo}px`,t.style.height=`${ae*Eo}px`,x.attach(
t,ne),k())for(let se=0;se<90;se++)x.step();Oe&&Object.assign(x,{score:Oe.score,coinsGot:Oe.coinsGot}),(J||Oe?.arriving)&&(x.arrive(),x.arriving=J),x.render()}else w!==ne&&(x.setPalette(ne),x.render());
!!x.arriving!==J&&(J&&x.arrive(),x.arriving=J,x.render()),w=ne,!k()&&K===null&&(K=i(P))},"sync"),_=o((Y,q=!x)=>{g()||S!==null||C||(q?C=p(()=>{C=null,R()}):S=c(R,Y))},"schedule"),j=o(()=>{C?.(),C=null,
S!==null&&d(S),S=null},"cancelSync"),O=o(()=>{(g()||k())&&B(),!C&&(j(),_(0))},"motionChanged"),$=o(()=>{if(g())B(),e.style.removeProperty("--cs-at-bg"),v="",A?.(),A=null;else if(!A){let Y=h("data-at-f\
lat",()=>_(QS)),q=y(()=>_(0));A=o(()=>{Y(),q()},"unwatchPage")}j(),_(0,!0)},"visibilityChanged"),z=b($);return m?.addEventListener("change",O),$(),()=>{B(),j(),A?.(),z(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),m?.removeEventListener("change",O)}}o(qy,"runAttract");function Yy(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of XS(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(Yy,"buildSurfaces");function XS(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of ko(e,e.sGrid,d))if(nt(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(XS,"standRuns");function ZS(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of ko(e,e.sGrid,c))if(nt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(ZS,"trimSpan");function Ko(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Ko,"surfaceAt");function sr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,m=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=m*1.4;let g=Kt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(u===0)continue;return{s:Ko(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(sr,"simulate");function Qy(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Kt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(Qy,"trail");function Xp(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Kt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Ko(e,r.x+10/2,r.y+28)}return null}o(Xp,"landsFrom");var Hy=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Vy(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of Hy)r(sr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Hy)r(sr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(sr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(sr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(Vy,"edgesFor");function nc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(nc,"withoutMovers");function Jy(e){nc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Vy(e,t))})}o(Jy,"buildEdges");function Xy(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of No(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(S=>!d.has(S.id)&&!i.has(S.id)).sort((S,N)=>N.y-S.y);if(!p.length)break;let u=p[0],
h=s(u.y),m=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,y=o((S,N)=>{if(S>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let T=N;T<N+3;T++)if(!t(T,S)||e.at(T,S)!==0||e.at(T,S-1)!==0||e.at(T,S-2)!==0||e.
at(T,S+1)!==0||T>0&&e.at(T-1,S)!==0&&T===N||e.at(T+1,S)!==0&&T===N+2)return!1;return!0},"tryAt");for(let S of[3,2]){for(let N of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(y(h+S,N)){b={r:h+S,c:N};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:E}=b;for(let S=E;S<E+3;S++)e.grid[x*e.cols+S]=5;let w={x:E*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let v=e.gw;for(let S=Math.
max(0,Math.floor((w.y+64)/St));S<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/St));S++)for(let N=Math.max(0,Math.floor(w.x/St));N<=Math.min(v-1,Math.floor((w.x+w.w)/St));N++)e.oGrid[S*v+N].push(w);let K={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!ZS(e,K)){i.add(u.id);continue}e.surfaces.push(K),nc(e,()=>{for(let S of e.surfaces)(S===K||Math.abs(S.y-K.y)<160&&S.x1>K.x0-160&&S.x0<K.x1+160)&&e.edges.
set(S.id,Vy(e,S))}),l++}return l}o(Xy,"connect");function No(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(No,"shortest");function Zy(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(Zy,"firstEdge");function e0(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let y of e.solids)if(nt({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&nt({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=o((b,y)=>{let x=[];for(let E of b){
let w={x:E.x,y:E.y,w:12,h:16};if(i(w)||c(w))return null;x.push(E)}for(let E of x)y&&(E.arc=y),e.coinSpots.push(E);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));nc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(E=>E.mode==="jump"&&Math.abs(E.lx-E.tx)>=40&&e.surfaces[E.to].y<=y.y+4).sort(()=>t()-.5);for(let E of x){
let w=Qy(e,E.tx,y.y,E.lx);if(!w)continue;let v=[],K=null;for(let A of w)(!K||Math.hypot(A.x-K.x,A.y-K.y)>=30)&&(v.push({x:Math.round(A.x)-6,y:Math.round(A.y)-8}),K=A);let S=v.slice(1,-1).filter(A=>!i(
{x:A.x,y:A.y,w:12,h:16}));if(S.length<3)continue;let N=Math.floor((S.length-Math.min(4,S.length))/2),T={from:b,to:E.to,tx:E.tx,lx:E.lx,coins:[]},C=d(S.slice(N,N+Math.min(4,S.length)),T);if(C){T.coins=
C,e.arcs.push(T);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&m[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of m)b.sort(()=>t()-
.5);let g=[];for(let b=0;m.some(y=>y.length);b++){let y=m[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(E=>E.from===b.id||E.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let E=0;E<y&&e.coinSpots.length<h;E++){let w=b.l+E*x,v=w+x,K=v-w>=90&&t()<.6?3:2,S=30,N=t()<.25?52:0,T=(K-1)*S,C=w+T/2+t()*Math.max(
0,v-w-T);d(Array.from({length:K},(A,k)=>({x:Math.round(C+(k-(K-1)/2)*S)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let v of e.surfaces)
b.x+6>=v.l-1&&b.x+6<=v.r+1&&v.y>=b.y+16&&(!x||v.y<x.y)&&(x=v);if(!x)return!1;let E={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(nt(E,y))return!0;let w={...E,vy:-6.6};for(let v=0;v<90;v++){if(Kt(e,w,
!1),nt(w,y))return!0;if(w.vy===0&&v>2)break}return!1})}o(e0,"placeCoins");function t0(e,t,n,{flat:r=[]}={}){let s=ec(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((P,R)=>P<0||P>=i||R<0||R>=l?0:d[R*i+P],"at"),u=o((P,R,_)=>{P>=0&&P<i&&
R>=0&&R<l&&(d[R*i+P]=_)},"set"),h=o(P=>c+P*24,"cellY"),m=o((P,R)=>R>=1,"free"),g=l-2;for(let P=0;P<i;P++)u(P,g,1),u(P,g+1,2);let b=new Uint8Array(i),y=o((P,R)=>{for(let _=Math.max(0,P);_<=Math.min(i-1,
R);_++)b[_]=1},"claim"),x=o((P,R)=>{for(let _=P;_<=R;_++)if(_<2||_>i-3||b[_])return!1;return!0},"open"),E=[],w=o((P,R,_)=>{for(let j=1;j<=_;j++)u(P,g-j,6),u(P+1,g-j,6);E.push({c:P,dir:R,h:_,x:P*24,y:h(
g-_),timer:60+Math.floor(s()*300)}),y(P-1,P+2)},"pipe");for(let[P,R]of r)y(Math.floor(P/24)-1,Math.ceil(R/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let P=Math.floor(i/26);for(let R=0;R<P*3&&E.length<2+P;R++){let _=4+Math.floor(s()*(i-8));x(_-1,_+2)&&w(_,s()<.5?-1:1,2)}}let v=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let R=0;R<P*6&&v.length<
P;R++){let j=3+Math.floor(s()*(i-6-2));if(x(j-2,j+2+1)){for(let O=j;O<j+2;O++)u(O,g,0),u(O,g+1,0);v.push({c0:j,c1:j+2-1}),y(j-2,j+2+1)}}}if(l>=9){let P=Math.floor(i/22);for(let R=0,_=0;R<P*6&&_<P;R++){
let j=2+Math.floor(s()*2),O=3+Math.floor(s()*(i-6-2*j));if(x(O-1,O+2*j)){for(let $=0;$<j;$++)for(let z=0;z<=$;z++)u(O+$,g-1-z,8),u(O+2*j-1-$,g-1-z,8);y(O-1,O+2*j),_++}}}if(l>=18){let P=Math.floor(i/30);
for(let R=0,_=0;R<P*8&&_<P;R++){let j=4+Math.floor(s()*Math.min(6,l/4)),O=4+Math.floor(s()*(i-9)),$=x(O-1,O+2);for(let z=1;z<=j+2&&$;z++)for(let Y=O-1;Y<=O+2;Y++)(!m(Y,g-z)||p(Y,g-z)!==0)&&($=!1);if($){
for(let z=1;z<=j;z++)u(O,g-z,8),u(O+1,g-z,8);u(O-1,g-j,5),u(O+2,g-j,5),y(O-1,O+2),_++}}}let K=[],S=o((P,R,_=3)=>{for(let j=0;j<=_;j++)if(p(P,R+j)!==0&&j>0)return!1;return p(P,R)===0},"clear");{let P=[];
for(let R=g-3;R>=1;R-=3)P.push(R);P[P.length-1]>1&&P.push(1),P.forEach((R,_)=>{let j=_===P.length-1,O=(_%2?0:3)+Math.floor(s()*2),$="";for(;O<i;){let z=j?3+Math.floor(s()*3):3+Math.floor(s()*2),Y=[];for(let ne=O;ne<
Math.min(i,O+z);ne++)Y.push(ne);let q=o(ne=>p(ne,R-1)===0&&(R<2||p(ne,R-2)===0),"head"),ae=Y.filter(ne=>m(ne,R)&&p(ne,R)===0&&q(ne)&&S(ne,R,2)),J=Y.filter(ne=>m(ne,R)&&p(ne,R)===0&&q(ne)&&S(ne,R,2)),Q=s();
(j||_===0)&&(Q=0);let ie=Q<.52?"ledge":Q<.84?"brick":"qline";ie===$&&ie!=="ledge"&&(ie="ledge"),ie==="island"&&(R>g-4||J.length<3||J.some(ne=>!m(ne,R+1)||p(ne,R+1)!==0))&&(ie="ledge"),(ie==="brick"||ie===
"qline")&&J.length<3&&(ie="ledge");let ge=!1;if(ie==="ledge")for(let ne of ae)u(ne,R,5),ge=!0;else if(ie==="brick"){for(let Oe of J)u(Oe,R,3);let ne=J[1+Math.floor(s()*(J.length-2))];u(ne,R,4),ge=!0}else if(ie===
"island"){for(let ne of J)u(ne,R,1),u(ne,R+1,2);ge=!0}else{for(let ne=0;ne<J.length;ne+=2)u(J[ne],R,4);ge=!0}ge&&($=ie),O+=z+(ge?2+Math.floor(s()*2):1)}})}let N=[];if(e>=300&&l>=8)for(let P of[1,-1]){
let R=Math.max(4,Math.floor(i/4)),_=[];for(let $=3;$<g-3;$++)for(let z=0;z<R;z++){let Y=P>0?i-1-z:z;(p(Y,$)===5||p(Y,$)===3)&&p(Y,$-1)===0&&p(Y-P,$-1)===0&&m(Y,$-1)&&_.push([Y,$])}if(!_.length)continue;
let[j,O]=_[Math.floor(s()*_.length)];u(j,O-1,7),N.push({c:j,r:O-1,x:j*24,y:h(O-1),timer:100+Math.floor(s()*200),dir:-P})}let T=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(p(P,g)===1&&p(P,g-1)===0&&p(P+
1,g-1)===0){T={x:P*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let P of v){let R=g-3,_=P.c0*24-40,j=(P.c1+1)*24-8+48;for(let O=Math.floor(_/24)-1;O<=Math.ceil(j/24);O++)for(let $ of[R,R-1])p(O,$)===
5&&u(O,$,0);for(let O=Math.floor(_/24)-2;O<=Math.ceil(j/24)+1;O++)for(let $ of[R-2,R-3])(p(O,$)===3||p(O,$)===4)&&u(O,$,5)}let C=[],A=[];for(let P=0;P<l;P++){let R=0;for(;R<i;){let _=p(R,P);if(_===1||
_===2||_===3||_===6||_===7||_===8){let j=R;for(;j+1<i&&[1,2,3,6,7,8].includes(p(j+1,P));)j++;C.push({x:R*24,y:h(P),w:(j-R+1)*24,h:24,kind:"tile"}),R=j+1}else if(_===4){let j={c:R,r:P,x:R*24,y:h(P),active:!0,
bump:0,reset:0};K.push(j),C.push({x:j.x,y:j.y,w:24,h:24,kind:"block",ref:j}),R++}else if(_===5){let j=R;for(;j+1<i&&p(j+1,P)===5;)j++;A.push({x:R*24,y:h(P),w:(j-R+1)*24,h:8,kind:"ledge"}),R=j+1}else R++}}
let k=[];for(let P of v){let R=h(g-3);if(R<48)continue;let _=P.c0*24-40,j=(P.c1+1)*24-8,O={x:_,y:R,w:48,h:8,x0:_,x1:j,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};k.push(O),A.push(O)}let B={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:C,oneways:A,surfaces:[],edges:new Map,blocks:K,pipes:E,pits:v,movers:k,cannons:N,flag:T,rng:s,groundY:h(g)};Uy(B),Yy(B),Jy(B),B.steps=Xy(B,m),e0(B,s),B.decos=[];for(let P=0;P<
i;P++){if(p(P,g)!==1||p(P,g-1)!==0)continue;let R=s();R<.22?B.decos.push({type:"bush",x:P*24,y:B.groundY}):R<.36?B.decos.push({type:"flower",x:P*24+4,y:B.groundY,ph:Math.floor(s()*60)}):R<.42&&B.decos.
push({type:"tree",x:P*24,y:B.groundY})}return B}o(t0,"buildLevel");var n0={pickGoal(e){let t=this.L,n=this.girl,r=No(t,e.id),s=[],i=o((h,m,g)=>{let b=null;for(let y of t.surfaces)h>=y.x0-2&&h<=y.x1+2&&y.y>=m&&y.y-m<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let m=i(h.x+6,h.y+16,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:m,x:h.x+6,jump:h.y+16<m.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let m=h.live.filter(b=>b.on).length;if(!m||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*m)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let m=i(
h.x+24/2,h.y+24,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"block",ref:h,s:m,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let m=i(h.x+11,h.y+h.h-1,40);if(!m)continue;
let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"item",ref:h,s:m,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let m=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,m/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,y=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let m=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));m>u&&(u=m,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let m=l.y+28,g=Kt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&nt(l,p)){if(!(r.stompable&&l.vy>0&&m<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,y=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!nt(l,y))&&!!Ko(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Xp(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Xp(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Ko(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Ko(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=sr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=No(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Ko(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let m=sr(
t,r,s,"jump",h);return m&&m.s&&m.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=No(t,c.id),e.pathsFrom=c.id);let h=Zy(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of m){let y=sr(t,r,s,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let y=sr(t,r,s,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Kt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&nt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)nt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var r0={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Kt(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Kt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:Kt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;$y(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),nt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!nt(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};nt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,nt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var o0={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},rc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:o0,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:o0,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var eK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Zp=eK.map(e=>[...e].reverse().join("")),tK=22,oc=12,sc=15,eu=o(([e,t])=>[tK-1-e,t],"ngM"),tu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(eu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(eu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(eu)},s0=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],nK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function l0(){return Array.from({length:40},()=>Array(30).fill("."))}o(l0,"ngGrid");function ir(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(ir,"ngPut");function Di(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&ir(e,n+l,r+i,s[l])})}o(Di,"ngStamp");function nu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;ir(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(nu,"ngLine");function Oi(e,t,n,r,s,i){
nu(e,t,n,r,s,i),nu(e,t+1,n,r+1,s,i)}o(Oi,"ngThick");var ic=o(e=>e*Math.PI/180,"ngRad");function i0(e,t,n,r,s,i){let l=e+Math.sin(ic(n))*s,c=t+Math.cos(ic(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(ic(
d))*i,ey:c+Math.cos(ic(d))*i}}o(i0,"ngLimb");function c0(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(c0,"ngOutline");function ac(e,t,n=()=>!0){let r=l0();t(r),c0(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(ac,"n\
gLayer");var Co={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function a0(e){let t=l0(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(C=>{let[A,k]=e.legs[C];return{k:C,...i0(n+(C==="f"?1:-2),i,A,-k,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;i+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,p=i-2,u=p-s0.length,h=u+1,m=n-oc+d,g=u-Zp.length+1+(e.lag||0),b=o(C=>{let A=n+d+(C==="\
f"?Co.dx:-Co.dx),[k,B]=e.arms[C];return{sx:A,...i0(A,h+1,k,B,Co.upper,Co.fore)}},"arm"),y=o((C,A)=>{let k=Co.thick?Oi:nu,B=Co.ink||"W";k(C,A.sx,h+1,A.kx,A.ky,B),k(C,A.kx,A.ky,A.ex,A.ey,B),Co.hand&&ir(
C,A.ex,A.ey+1,"W")},"drawArm"),x=o((C,A,k)=>{let B=Math.round(A.ex),P=Math.round(A.ey)+1;for(let R=-1;R<=(k?2:1);R++)ir(C,B+R,P,"K");ir(C,B,P-1,"K"),ir(C,B+1,P-1,"K")},"shoe"),E=Zp.slice(sc),w=E.map(C=>C.
slice(0,oc-1)),v=E.map(C=>".".repeat(oc-1)+C.slice(oc-1));Di(t,w,m,g+sc);let K=b("b");ac(t,C=>y(C,K));let S=l[0];ac(t,C=>{Oi(C,n-2,i,S.kx,S.ky,"W"),Oi(C,S.kx,S.ky,S.ex,S.ey,"W")}),x(t,S,!1),Di(t,nK[e.
skirt||"still"],n-6,p),Di(t,s0,n-5+d,u);let N=l[1];if(ac(t,C=>{Oi(C,n+1,i+1,N.kx,N.ky,"W"),Oi(C,N.kx,N.ky,N.ex,N.ey,"W")},(C,A,k)=>!(k==="K"&&A<i+1)),x(t,N,!0),Di(t,Zp.slice(0,sc),m,g),Di(t,v,m,g+sc),
e.blink)for(let[C,A]of tu.open)ir(t,m+C,g+A,"W");if(e.eyes==="x"){for(let[C,A]of tu.hurtW)ir(t,m+C,g+A,"W");for(let[C,A]of tu.hurtK)ir(t,m+C,g+A,"K")}let T=b("f");return ac(t,C=>y(C,T)),c0(t),t.map(C=>C.
join(""))}o(a0,"ngDraw");var rK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function d0(){let e={};for(let[t,n]of Object.entries(rK))e[t]=Array.isArray(n)?n.
map(a0):a0(n);return e}o(d0,"ngFrames");var p0=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],u0=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],m0=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],ru=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],f0=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],h0=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],ou=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],g0=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var b0=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],x0=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],y0=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],w0=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],v0=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],A0=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function cr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(cr,"canvas");function lr(e,t){let n=cr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(lr,"sprite");function oK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(oK,"outlined");function ar(e,t){let n=lr(e,t);return[n,k0(n)]}o(ar,"pair");function k0(e){let t=cr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(k0,"flipped");var sK=d0();function E0(e){let t=rc[e],n=o((i,l)=>{let c=i[0].length+2,d=lr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
oK(d,t.girlLine),[d,k0(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(sK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:b0.map(i=>ar(i,t.bug)),bugFlat:ar(x0,t.bug),spiny:y0.map(i=>ar(i,t.spiny)),blob:w0.map(i=>ar(i,t.blob)),blobFlat:ar(v0,t.blob),bat:A0.map(i=>ar(i,t.bat)),bullet:ar(u0,t.bullet),cannon:ar(
f0,t.cannon),coin:p0.map(i=>lr(i,t.coin)),coinHud:lr(h0,t.coin),wing:ar(m0,t.wing),heart:lr(ou,{K:t.hud[0],R:t.hud[2]}),heartOff:lr(ou,{K:t.hud[0],R:t.hud[4]}),spark:g0.map(i=>lr(i,{W:t.spark})),q:lr(
ru,{K:t.block[3]}),qHi:lr(ru,{K:t.block[2]})}}o(E0,"makeSprites");var iK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},aK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Gi=new Map;function S0(e,t){return Gi.has(e)||(Gi.size>300&&Gi.clear(),Gi.set(e,t())),
Gi.get(e)}o(S0,"remember");function lc(e,t){return S0(`t|${e}|${t}`,()=>{let n=cr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(iK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(lc,"pixelText");function K0(e,t){return S0(`s|${e}|${t}`,()=>{let n=cr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=aK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(K0,"smal\
lText");function N0(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=lc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=lc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=lc("DEMO PLAY",n.hud[3]),u=lc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,s+2),r>420&&
l+14+u.width<m-12&&t.drawImage(u,l+14,s+2)}o(N0,"drawHud");var lK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),C0={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=rc[e],this.spr=E0(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=cr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=cr(n,r),i=s.getContext("2d");{let h=t.sky.length,m=i.createImageData(n,r),g=t.sky.map(lK);for(let b=0;b<
r;b++){let y=b/r*h,x=Math.min(h-1,Math.floor(y)),E=y-x;for(let w=0;w<n;w++){let v=x;x<h-1&&E>.78&&(v=(w+b)%2===0?x+1:x),x<h-1&&E>.9&&(v=x+1-((w+b*3)%4===0?1:0));let K=(b*n+w)*4,S=g[v];m.data[K]=S[0],m.
data[K+1]=S[1],m.data[K+2]=S[2],m.data[K+3]=255}}if(i.putImageData(m,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let y=b/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,b,1,1);if(t.moon){let b=Math.round(
n*.84),y=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let E=-9;E<=9;E++)E*E+x*x<=81&&(E+4)**2+(x-2)**2>40&&i.fillRect(b+E,y+x,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let m=0;m<h;m++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((h,m,g,b,y,x)=>{i.fillStyle=x;for(let E=0;E<n;E++){let w=Math.round(m+h*(.5+.5*Math.sin(E*g+y))+h*.35*Math.sin(E*b+y*2));i.fillRect(E,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=cr(n,r),p=d.getContext("2d"),u=o(h=>h===1||h===2||h===3||h===4||h===6||h===7||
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(K0(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||N0(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Fi=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=ec(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=t0(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=No(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Kt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Fi.prototype,n0,r0,C0);var B0={id:"platformer",css:[zy],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=qy({host:e,canvasEl:r,
makeWorld:o(i=>new Fi(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var cc=[B0];var R0=`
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
`;var M0=`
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
`;var T0=`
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
`;var P0=`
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
`;var _0=`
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
`;var I0="";function cK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Ql,P0,_0,T0,M0,...cc.flatMap(n=>n.css??[]),...e.flatMap(t),R0].join("")}o(cK,"composeStyles");
function D0(e){I0=cK(e)}o(D0,"installPageStyles");function dc(){return a("style",{children:I0})}o(dc,"PageStyle");var O0=me(!0),dr=me(0),Li=me({}),pc=me({}),Ps=new Map,su=new Set,iu=o(e=>`side:${e}`,"sideSurface"),G0=o(e=>`${U}.emulator.${e}`,"sideKey");var uc=o((e,t)=>pc.set({...pc.get(),[e]:t}),"wait");function mc(e,t){if(!t||typeof I.openWorkspace!="function")return!1;let n=G0(t.id),r=iu(t.id),s=document.documentElement.dataset.shell==="portal";s?
uc(t.id,!0):Wt(r);try{let i=I.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(L,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(pK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Ps.delete(t.id),uc(t.id,!1),An(r)},"onClose")});return Ps.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return uc(t.id,!1),An(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(mc,"openSideEmulator");function dK(e){let[t,n]=M(typeof ResizeObserver!=
"function");return D(()=>{if(typeof ResizeObserver!="function")return;let r=new ResizeObserver(([s])=>n(s.contentRect.width>0));return r.observe(e.current),()=>r.disconnect()},[]),t}o(dK,"useOnScreen");
function pK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===wt,i=iu(r),l=Z(Ot),c=Z(dr),[d]=M(()=>typeof I.paneVisibility=="function"?I.paneVisibility(n):O0),p=G(null),u=dK(p),h=Z(d)!==!1&&u,m=!!Z(pc)[r],
g=l===i,b=g&&h&&!s;D(()=>{h&&(m||l===null)&&(uc(r,!1),Wt(i))},[l,h,m]),D(()=>()=>An(i),[]);let y=be({queryKey:[U,"gameBuildStatus","side",r],queryFn:o(()=>Jl(it,r),"queryFn"),enabled:b,refetchInterval:b?
5e3:!1,staleTime:2e3,retry:!1}),x=G({checking:b,tick:c}),E=y.data?.code==="NO_GAME";D(()=>zo("games.removed",Q=>Q?.id===r&&void y.refetch?.()),[r]),D(()=>{E&&!y.isError&&!y.isFetching&&Ps.get(r)?.()},
[E,y.isError,y.isFetching]),D(()=>{let Q=x.current;x.current={checking:b,tick:c},b&&(!Q.checking||c!==Q.tick)&&y.refetch?.({cancelRefetch:Q.checking})},[b,c]);let w=s?oa:y.data?.game??(y.data?.code===
"NO_GAME"?{id:r,title:t.title}:t),[v,K]=M(0),[S,N]=M(null),[T,C]=M(!1),A=Z(Li)[r]??null,k=G(A?.seq??0),[B,P]=M(null);D(()=>{let Q=A?.seq??0;Q!==k.current&&(k.current=Q,N(null),K(ie=>ie+1))},[A?.seq]);
let R=A?.note&&B!==A.seq?A.note:null,{player:_,opened:j}=ds({scope:"side",id:r,reload:v,game:y.data?.game,queryFn:o(async()=>(await Pt(Un,{id:r},3e4)).data,"queryFn"),enabled:g}),O=G(null),$=G(null),z=y.
isError?null:as(y.data?.game,_.data),Y=!!(g&&z&&S!==z),q=g&&_.data?.url?`${j}:${_.data.url}`:null,ae=yr({ctx:e,frameKey:q,frameRef:O,onAnnotate:o(Q=>ul(e,w,Q),"onAnnotate"),scopeRef:p,visible:g&&h}),J=!!y.
data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulator",ref:p,children:[a(dc,{},"style"),...g?[a(Xl,{capturesOpen:T,ctx:e,focused:ae.focused,game:w,hardwareOn:J,
onAsk:o(()=>ml(e,w,ae.snap),"onAsk"),onFull:o(()=>{$.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onToggleCaptures:o(()=>C(Q=>!Q),"onToggleCaptures"),player:_},"bar"),R?f("div",{className:"\
cs-side-note",role:"note",children:[a(L,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:R}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>P(
A.seq),"onClick"),title:"Dismiss",type:"button",children:a(L,{name:"close",size:12})})]},"note"):null,a(_r,{game:w,onRefresh:o(()=>K(Q=>Q+1),"onRefresh"),player:_,refreshing:_.isFetching},"notice"),a(
Ir,{ctx:e,frameKey:q,frameRef:O,game:w,player:_,ready:ae.frame.ready,stageRef:$,visible:!0,over:a(Zl,{game:w,onLater:o(()=>N(z),"onLater"),onReload:o(()=>K(Q=>Q+1),"onReload"),rebuilt:Y},"over")},"pla\
yer")]:[a(ls,{onBring:o(()=>Wt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(pK,"SideEmulator");function F0({ctx:e,game:t,canMovePlayer:n}){let r=typeof I.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(F,{onClick:o(()=>{n()&&mc(e,t)&&document.documentElement.dataset.shell==="portal"&&Uo("page",()=>I.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(F0,"SideEmulatorRow");function uK(e){let t=e?.name==="tool_call"?Ht(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Xs||e.error)return null;let n=ln(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(uK,"presentedGame");function L0(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
su.has(p))return!1;su.add(p);let u=Li.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let m={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Li.set(
{...u,[t]:m}),Wn("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),dr.set(dr.get()+1),i||wd()===t?!1:mc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(L0,"presentGame");
function j0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;if(!t)return;let n=performance.now(),r=null,s=null;t("tool.complete",i=>{let l=i?.payload;if(!l||
i.replayed)return;let d=(l.name==="tool_call"?Ht(l.tool_id??null,"tool_call",l.args)[0]:null)?.name??l.name;if(ff.has(d))dr.set(dr.get()+1);else if(d===Xs){let p=uK(l);p&&L0(e,p,{fromBuild:p.buildConversation===
!0||ni(i.session_id),sessionId:i.session_id})}}),t("message.complete",i=>{if(i?.replayed)return;s?.();let l=o(async()=>{dr.set(dr.get()+1);let d,p=r;try{d=(await Pt(la,{since:p??0})).data}catch{return}
if(!d?.ok)return;Number.isFinite(d.now)&&(r=Math.max(r??0,d.now-1));let u=p??(Number.isFinite(d.now)?d.now-(performance.now()-n)/1e3-5:0),h=Array.isArray(d.presentations)?d.presentations:[],m=new Map;
for(let g of h)g&&typeof g.gameId=="string"&&g.thisProfile!==!1&&g.t>u&&m.set(g.gameId,g);for(let g of m.values()){let b=g.buildConversation===!0||ni(g.sessionId)||ni(g.conversationId);L0(e,{gameId:g.
gameId,title:g.title,note:g.note,presentedAt:g.t},{fromBuild:b,fromHistory:!0,sessionId:g.sessionId,conversationId:g.conversationId})}},"run"),c=e.setTimeout?.(()=>{l()},600);s=typeof c=="function"?c:
null}),e.onDispose?.(()=>{for(let i of[...Ps.values()])try{i()}catch{}})}o(j0,"watchBuilds");function z0({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=je(cs);return[a(Xl,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(_r,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(z0,"Emulator");function U0({shell:e}){let{player:t}=e;return a(Zl,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(U0,"EmulatorOverPlayer");var $0=`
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
`;function mK({shell:e,canMovePlayer:t}){return a(F0,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(mK,"BelowPlayer");function fK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(fK,"EmulatorBadge");var W0={id:"emulator",label:"Emulator",Page:z0,Badge:fK,pad:"flush",BelowPlayer:mK,OverPlayer:U0,css:[$0],register:j0,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var zi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Hr=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Bo(e){if(!Hr(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Bo,"d\
uration");var Ui=o(e=>Hr(e)?`$${e.toFixed(2)}`:"—","usd"),mt=o(e=>Hr(e)?e.toLocaleString("en-US"):"—","count");function fc(e){return Hr(e)?e<1e4?mt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(fc,"compact");function Nt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Nt,"batchTitle");var lu={gbdk:"GBDK",gbstudio:"GB Studio"},Dn=o(e=>Hr(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),_t=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Bo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:Ui},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:mt},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:mt},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:mt}],ji=o((e,t)=>Hr(e.of(t))?e.of(t):null,"reported"),au=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),hc=o(e=>au(e)===0,"isRanked");
function cu(e,t){let n=t.filter(r=>hc(r)&&ji(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(cu,"best");function q0(e,t,n){let r=Math.max(0,...n.map(i=>ji(e,i)??0)),s=ji(e,t);
return s===null||r===0?0:s/r}o(q0,"share");function H0(e,t,n){let r=o(s=>ji(t,s),"value");return[...e].sort((s,i)=>au(s)-au(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(H0,"boardOrder");
var Y0=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Hr(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Q0(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>ji(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(_t[0]),usd:n(_t[1])}}o(Q0,"totals");var hK=[{label:"\
Fastest",metric:_t[0]},{label:"Cheapest to finish",metric:_t[1]},{label:"Fewest mistakes",metric:_t[3]}],V0=o(e=>hK.map(({label:t,metric:n})=>({label:t,run:cu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function J0(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Hr(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(J0,"toolRows");function du(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?zi.stopped:
`${t} of ${e.runs.length} finished`}}o(du,"batchState");function gc({batch:e}){let{state:t,told:n}=du(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(gc,"BatchState");function pu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=be({enabled:s,queryKey:[U,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(rm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(pu,"useCover");function bc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>Xe(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(bc,"run\
Labels");function _s({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=pu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(_n,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?zi[r.state]:"No game"})}o(_s,"RunCart");function Is({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(Ft,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Is,"RunName");var xc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:zi[e.state]??e.state}),"RunState");function yc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=pu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=Xe(r.model);return a(
_n,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(yc,"StripCart");function X0({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=hs(),d=Nt(n),p=Dn(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(yc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(gc,{batch:n})]})}o(X0,"BatchRow");function It({call:e,store:t,reread:n}){let[r,s]=M(!1),[i,l]=M(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(It,"useStoreChange");function wc({target:e,store:t,reread:n,onDeleted:r}){let s=It({call:e.call,store:t,reread:n}),[i,l]=M(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(tm,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(Rt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(Mt,{children:[a(ft,{children:a(ht,{children:`Delete ${i.title}?`})}),a(Tt,{children:[a(F,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(F,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(wc,"useDeleteBatches");var gK=8;function Z0({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=M(null),u=(d??[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),h=o(y=>p(u.includes(
y)?u.filter(x=>x!==y):[...u,y]),"tick"),m=wc({target:e,store:t,reread:n,onDeleted:o(y=>{p(x=>x?.filter(E=>!y.includes(E))??null),c(y)},"onDeleted")}),g=o(()=>{let y=u.length===1?r.find(x=>x.id===u[0]):
null;m.ask(u,y?Nt(y):`${u.length} batches`)},"askDelete"),b=d?[a(F,{disabled:m.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(F,{disabled:u.
length<2||u.length>gK,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(F,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(F,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(F,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(X0,{batch:y,onOpen:o(()=>i(y.id),"onOpen"),onTick:d?()=>h(y.id):null,store:t,target:e,ticked:u.includes(y.id)},y.id))}),m.dialog]})}o(
Z0,"AllBatches");var bK=5,ew=212,xK=40,yK=6,wK=o(e=>Math.max(0,Math.min(yK,Math.floor((e+xK)/ew)-1)),"stacksThatFit");function vK({target:e,store:t,batch:n,onOpen:r}){let[s,i]=hs(),l=Nt(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,bK).map(c=>a(yc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${Dn(n)}, ${du(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(gc,{batch:n})]})]})}o(vK,"BatchStack");function tw({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=G(null),[l,c]=M(5*ew);return D(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure"),u=new ResizeObserver(
p);return u.observe(d),p(),()=>u.disconnect()},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,wK(l)).map(d=>a(vK,{batch:d,onOpen:o(()=>r(d.id),
"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-til\
e",children:n.length}),a("b",{children:"All batches"})]},"all")]})}o(tw,"BatchShelf");var uu="benchmark",AK=2e4,kK=3e3,nw=o(e=>Wt(uu,e),"takePlayer"),$i=o(({onClick:e})=>f(F,{onClick:e,size:"sm",variant:"default",children:[a(L,{name:"play",size:14}),"Play"]}),"PlayButton");function rw({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=Z(Ot)===uu,[d,p]=M(0),[u,h]=M(null),m=G(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};D(()=>()=>An(uu),[]);
let b=G(c);D(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=M({attempt:-1}),E=y.attempt===d?y:{isFetching:!0};D(()=>{let C=c;return C&&t.call(lm,{store:n,batch:r.id,run:s.folder}).then(A=>({data:A?.
ok?A:{error:A?.error||"This game could not be played."}}),A=>({isError:!0,error:A})).then(A=>C&&x({attempt:d,...A})),()=>{C=!1}},[d,c]);let w=c&&E.data?.url?`${d}:${E.data.url}`:null,K=yr({ctx:e,frameKey:w,
frameRef:m,visible:c}).frame.ready,S=o(()=>p(C=>C+1),"again"),N=G({heard:!1,wait:null});D(()=>{let C=N.current={heard:!1,wait:null},A=o(k=>{m.current&&k.source===m.current.contentWindow&&k.data?.cs===
qt.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",A),()=>{window.removeEventListener("message",A),clearTimeout(C.wait)}},[w]);let T=o(()=>{let C=N.current,A=o(()=>{C.heard||
h(w),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?A():C.wait=setTimeout(A,kK)},"onLoad");return D(()=>{if(!w||K)return;let C=setTimeout(()=>h(w),AK);return()=>clearTimeout(C)},[w,K]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(F,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(_r,{game:g,onRefresh:S,
player:E,refreshing:E.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a($i,{onClick:S})]})}):a(Ir,{ctx:e,frameKey:w,frameRef:m,game:g,onLoad:T,player:E,ready:K,visible:!0})]})}o(rw,"PlayView");var EK=[1,2,3,4,5];function vc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=It({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(pm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:EK.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(vc,"Stars");var ow=o(e=>e.stopPropagation(),"keep"),SK={key:"time",down:!1};function KK({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(q0(e,t,n)*100)}%`}})})]})}o(KK,"Measure");function NK({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),..._t.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(L,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(NK,"Head");function CK({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:ow,role:"cell",children:!i&&r.result?a(vc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:ow,role:"cell",children:r.game?.playable?a($i,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(CK,"After");function sw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=SK,onSort:p,onRun:u,onPlay:h,refresh:m,reread:g}){let b=_t.
find(w=>w.key===d.key),y=c?r:H0(r,b,d.down),x=new Map(_t.map(w=>[w.key,c?null:cu(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(NK,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,v)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&hc(w)?v+1:""}),a("span",{role:"cell",children:a(_s,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Is,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(xc,{run:w})]}),..._t.map(K=>a(KK,{metric:K,off:!c&&!hc(w),run:w,runs:r,top:x.get(K.key)===w},K.key)),a(CK,{batch:n,label:s.get(w.folder),onPlay:h,refresh:m,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(sw,"Board");var iw="Other",aw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],BK=o(e=>aw.find(([,t])=>t.test(e))?.[0]??iw,"kindOf"),RK=o(e=>e.reduce((t,n)=>t+n,0),"total");function lw(e){let t=J0(e);return[...aw.map(([n])=>n),iw].map(n=>({name:n,tools:t.
filter(r=>BK(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>RK(n.tools.map(i=>i.counts[s])))}))}o(lw,"toolKinds");var MK=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function TK({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(L,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:MK(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(TK,"kindRows");function cw({runs:e,labels:t,open:n=[],onOpen:r}){let s=lw(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>TK({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(cw,"ToolTable");function PK({target:e,store:t,batch:n,labels:r,onRun:s}){let i=V0(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(_s,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(PK,"Verdicts");
function _K({batch:e,runs:t}){let n=Q0(t),r=e.effort?Nn.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Bo(n.seconds)],["Cost",
Ui(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(_K,"Asked");function dw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:m,onRun:g,refresh:b,reread:y,again:x}){let E=It(
{call:t.call,store:n,reread:y}),w=wc({target:t,store:n,reread:y,onDeleted:h}),v=E.busy||w.busy,K=E.problem||w.problem,S=r.state==="running",N=Jt(S),{runs:T}=r,C=T.filter(R=>!["waiting","running"].includes(
R.state)).length,A=S?T.map(R=>Y0(R,N)):T,k=o(async()=>{await E.ask(mm,{batch:r.id}),b()},"stop"),B=o(async()=>{let R=await E.ask(om,{batch:r.id});R&&await Rn(e,R.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=o(async()=>{let R=await E.ask(aa,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:T.
map(({provider:_,model:j})=>({provider:_,model:j})),effort:r.effort,turns:r.turns});R?x.started(R.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(F,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Nt(
r)}),a("span",{className:"cs-bm-note",children:Dn(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:S?`Running · ${Math.min(C+1,T.length)}\
 of ${T.length}`:r.state}),S?a(F,{disabled:v,onClick:k,size:"sm",variant:"outline",children:"Stop"}):null,S?null:a(F,{disabled:v,onClick:B,size:"sm",variant:"outline",children:"Export"}),S?null:a(F,{disabled:v,
onClick:o(()=>w.ask([r.id],Nt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),S?null:a(F,{disabled:v||x.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(_K,{batch:r,
runs:A})]}),K?a("p",{className:"cs-bm-note",role:"alert",children:K}):null,S?null:a(PK,{batch:r,labels:s,onRun:g,store:n,target:t}),a(sw,{batch:r,catalog:i,labels:s,marks:l,onPlay:m,onRun:g,onSort:o(R=>p(
{sort:R}),"onSort"),refresh:b,reread:y,running:S,runs:A,sort:c.sort,store:n,target:t}),S?null:a(cw,{labels:s,onOpen:o(R=>p({open:R}),"onOpen"),open:c.open,runs:T}),w.dialog]})}o(dw,"BatchView");var IK="custom";function Ac(e){let t=be({...pi(Te(),[U,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return le(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==IK&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Ac,"useCatalog");var uw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),mw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function DK(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(_t.map(c=>[c.key,
uw(l.map(c.of).filter(mw))])),rating:uw(i.map(c=>c.rating).filter(mw))}})}o(DK,"modelRows");var OK=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function fw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=be({queryKey:[U,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(nm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=le(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=le(()=>DK(c??[]),[c]),p=le(()=>bc([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(F,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:Nt(m)}),a("span",{className:"cs-bm-note",children:Dn(m)}),a("span",{className:"cs-bm-note",children:lu[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
..._t.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Is,{catalog:r,label:p.get(m.run.folder),marks:s,run:m.run},"name"),a("span",{className:"cs-bm-note",children:lu[m.kind]},"kind")]})}),a("td",{children:`${mt(m.finished)} of ${mt(
m.runs)}`}),..._t.map(g=>a("td",{className:OK(d.filter(b=>b.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Fe,{quiet:!0,children:"Reading the batches…"},"wait")]}o(fw,"CompareVie\
w");var GK=[],hw=o((e,t)=>e.map((n,r)=>a(Vt,{featuredPaths:GK,item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function gw({items:e,running:t}){let n=Zn(e);return n.flatMap((r,s)=>{let i=po(r,null),
l=t&&s===n.length-1;return[...hw(i.intro,`i${r.key}`),i.entries.length||l?a(ki,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.
end?.status??null},`w${r.key}`):null,...hw(i.outro,`o${r.key}`)]})}o(gw,"SimpleChat");var FK=6,LK=600,jK=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,mu=o(e=>e<10?`${e.toFixed(1)} s`:Bo(e),"stepSeconds");function zK(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(zK,"sentCode");function UK(e){let t=ln(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(UK,"returnedCode");function $K(e){let t=e.split(jK);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o($K,"colored");function bw({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=M(!1),c=e.split(`
`,FK).join(`
`).slice(0,LK),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?$K(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(bw,"Clamped");var xw=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),yw=br(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=M(null),h=p??{args:t,returned:n},m=zK(e,h.args),g=le(()=>typeof h.returned=="string"&&h.returned?UK(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let y=await s();return u(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(bs,{since:c})]}):typeof d=="number"?a("span",{children:`took ${mu(d)}`}):null,g?a("span",{children:`returned ${fc(r??n.length)} characters`}):null]}),a(xw,
{label:"Sent",children:m?a(bw,{code:m,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(xw,{label:"Returned",children:a(bw,{bad:l==="failed",code:g,more:b})}):null]})});var WK=[];function qK(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(bo,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(uo,{assets:WK,named:!0,tool:e}),a(yw,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(qK,"stepView");function HK(e){return a(bo,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${mu(e.took)}`}):null]})},`call${e.number}`)}o(HK,"callView");function YK(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>qK(s,n,r)):e.kind==="call"?HK(e):e.kind==="thought"||e.
kind==="assistant"?a(bo,{at:e.at,since:n,children:a(El,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(YK,"itemView");function ww({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>YK(s,i,n,r))})})}o(ww,"TechnicalChat");var QK=2e3,VK=200,JK=32e3,XK=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function ZK(e){let{message:t,notLoaded:n}=ce(e);return n||e?.code===4007||XK.test(t.trim())}o(ZK,"ref\
used");function eN(e,t,n){let[r,s]=M([]),[i,l]=M(!1),c=G(e.call),d=G({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,D(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,m=0,g=o(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:VK,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=y?.rows??[];p.rows=y?.reset?[...x]:[...p.rows,...x],p.cursor=y?.next_cursor??p.cursor,s(p.rows),m=0,b=!x.length||!y?.next_cursor}}catch(y){
if(u)return;if(ZK(y)){l(!0);return}m+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(QK*2**m,JK)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(eN,"useChatRows");var vw=[["s\
imple","Simple"],["technical","Technical"]],tN=vw.map(([e])=>e);function Aw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=eN(e,t,n),d=le(()=>Qn(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=M("simple"),m=G(null),g=G(!0);return fe(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:vw.map(([b,y],x)=>a("button",{...hi(tN,u,x,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(gw,{items:d,running:n}):a(ww,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Aw,"LiveChat");async function nN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Qc,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(nN,"readStored");function kw({target:e,store:t,batch:n,run:r}){
let s=G(e.call);s.current=e.call;let i=le(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=be({enabled:!!(r.result&&r.watch),queryKey:[U,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>nN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=le(()=>c?Qn(c.messages,!1,null,!0,!0):null,[c]),p=he(async u=>{let h=await s.current(Qc,{...i,call:u.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:Ht(u.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:m.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(kw,"useStoredChat");function rN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(rN,"clockAt");var oN=o(e=>ot({name:e})[1],"words");function Ew({target:e,store:t,batch:n,run:r}){let s=be({enabled:!!r.result,queryKey:[U,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(gm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Ew,"useTimeline");function Sw({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:rN(t.at)}),a("span",{children:oN(t.tool)}),t.calls>1?a("small",{children:`×${mt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${mt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${mt(e.more)} more`}):null]}):null}o(Sw,"Timeline");var sN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Kw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),mt(n)]),"byUse"),Ro=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function fu({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(fu,"List");function iN({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(Ro,{label:"Time",value:Bo(t)}),a(Ro,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ui(e.cost?.usd)}),a(Ro,{label:"Model calls",value:mt(e.calls)}),a(Ro,{label:"Tool calls",value:mt(e.tool_calls)}),a(Ro,{bad:e.tool_errors>0,label:"Mistakes",value:mt(e.tool_errors)}),a(Ro,
{label:"Builds",value:mt(e.builds)}),e.kind?a(Ro,{label:"Made with",value:Bl[e.kind]}):null]})}o(iN,"Facts");function Nw({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=Te(),m=It({call:e.call,store:t,reread:u}),g=Ew({target:e,store:t,batch:n.id,run:r}),b=kw({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",E=y??r.live,w=Jt(x),v=o(
async()=>{await m.ask(sm,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[U,"games"]}),p())},"keep"),K=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,S=Kw(E?.tools),
N=Kw(g?.errors),T=a(Sw,{data:g}),C=[r.game?.playable?a($i,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(F,{disabled:m.busy||r.kept,onClick:v,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(F,{onClick:o(()=>En(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(F,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Nt(n)} · ${Dn(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(_s,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Is,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
xc,{run:r}),y?a(vc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),E?a(iN,{numbers:E,seconds:K}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(Aw,{
fallback:T,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):T,f("aside",{className:"cs-bm-side",children:[E?a(fu,{label:"Tokens",rows:sN.map(([A,k])=>[A,fc(E.tokens?.[k])])}):
null,S.length?a(fu,{label:"Tools",rows:S}):null,N.length?a(fu,{label:"Mistakes",rows:N}):null]})]})]})}o(Nw,"RunView");var aN=600,lN=new Set(["STORE_CHANGED","FLAG_OFF"]),Wi={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Cw=o(e=>Object.keys(Wi).find(t=>Wi[t].fields.includes(e)),"groupOf"),cN={prompt:null,text:"",models:[],
effort:"high"},hu=new Map;function dN(e,t){let n=new Set,r=new Set,s={...cN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,m=0,g=0,b=0,y=0,x=null,E=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(S=>S())},"show"),w=o(S=>{let N=JSON.stringify(s.models);for(let[T,{fields:C}]of Object.entries(Wi))r.has(T)||(s={...s,...Object.fromEntries(C.filter(A=>A in S).
map(A=>[A,S[A]]))});g+=JSON.stringify(s.models)===N?0:1},"refresh");async function v(){if(u){h=!0;return}if(p||!c||!r.size)return;let S=[...r],N=Object.fromEntries(S.flatMap(A=>Wi[A].fields.map(k=>[k,
s[k]]))),T=[];r.clear(),u=!0,h=!1;try{let A=await c(hm,{store:e,...N});if(A?.ok){i=null,T=S.filter(B=>!Wi[B].kept(A.setup,N));let k=g;w(Object.fromEntries(Object.entries(A.setup).filter(([B])=>!S.includes(
Cw(B))))),b=g===k?b:Date.now()}else T=S,lN.has(A?.code)?(p=!0,d()):i=A?.error||"The benchmark could not be saved.";E()}catch{T=S}finally{u=!1,y=Date.now()}let C=r.size>0||h;T.forEach(A=>r.add(A)),C&&v()}
o(v,"send");let K=o(()=>{clearTimeout(x),x=setTimeout(()=>{v()},aN)},"later");return{get:o(()=>l,"get"),listen:o(S=>(n.add(S),()=>n.delete(S)),"listen"),change:o(S=>{m+="prompt"in S?1:0,Object.keys(S).
forEach(N=>r.add(Cw(N))),s={...s,...S},E(),K()},"change"),choices:o(()=>m,"choices"),flush:o(()=>{clearTimeout(x),v()},"flush"),reach:o((S,N)=>{c=S,d=N},"reach"),answered:o((S,N)=>{p=!1,!u&&N>y&&(w(S),
E()),r.size&&K()},"answered")}}o(dN,"makeDraft");function Bw(e,t){let n=JSON.stringify([e,t.store]);return hu.has(n)||hu.set(n,dN(t.store,t.setup)),hu.get(n)}o(Bw,"draftFor");function qi({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
L,{name:"check",size:13}):null},"tick"),r]})}o(qi,"MenuChoice");var gu="[role^=menuitem]";function kc(){let[e,t]=M(!1),n=G(null),r=G(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return D(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(gu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(kc,"usePop");var Ec=o(e=>e.target.matches(gu)?nr(e,e.currentTarget,gu):null,"menuKeys");function Rw({effort:e,onChange:t}){let n=kc(),r=Nn.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(L,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Ec,role:"menu",children:Nn.map(([i,l])=>a(qi,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(Rw,"EffortMenu");function Mw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=cl(e),d=G(null),{providers:p}=t,u=le(()=>Jn(p),[p]),h=le(()=>new Set(n.map(g=>tr(g.provider,g.model))),[n]),m=mi(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(fi,{browse:m,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?os(()=>{}):null,onStar:c,picked:o(g=>h.has(tr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(Mw,"ModelPanel");var pN=80;function Sc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let m=kc(),[g,b]=M(null),y=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,E=i||c;D(()=>{m.open||(b(null),h())},[m.open]);let w=o(async T=>{let C=m.opening(),A=await T;C()?A&&m.close():h()},"answered"),v=o((T,C)=>{w(p(T,C))},"save"),K=o(T=>{m.close(),d(T)},"\
choose"),S=o((T,C,A)=>f("button",{disabled:C,onClick:A,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),T]},T),"action"),N=g===null?[n?S("Save changes",E||!r||!s,()=>v(
n.name,n.id)):null,S("Save as new",E||!r,()=>b("")),n?S("Delete",E,()=>{w(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y} name`,autoFocus:!0,maxLength:pN,onChange:o(
T=>b(T.target.value),"onChange"),onKeyDown:o(T=>{T.key==="Enter"&&g.trim()&&!E&&v(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(F,{disabled:E||!g.trim(),onClick:o(()=>v(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(L,{name:"chevron-down",size:12})]}),m.open?f("div",{className:"cs-bm-menu",onKeyDown:Ec,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(T=>a(qi,{disabled:E,on:T.id===n?.id,onClick:o(()=>K(T.id),"onClick"),children:T.name},T.id)),a(qi,{disabled:E,on:!n,onClick:o(()=>K(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),N,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(Sc,"SavedMenu");var Tw=24,uN=6,_w=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(L,{name:"warning",size:12})}),"NotAvailable"),Pw=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function mN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=Xe(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(_w,{}):a(Ft,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(L,{name:"close",size:11})})]})}o(mN,"ModelChip");function Iw({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=It({call:l,store:n.store,reread:c}),[m,g]=M(!1),b=G(null),[y,x]=M(null),E=n.lineups!==null&&n.asked>=s.alone,w=E?p.find(k=>y?k.id===y.id:Pw(k.models,
u))??null:null;D(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let v=le(()=>Jn(i.providers),[i.providers]),K=o(k=>{let B=u.filter(P=>P.provider!==k.provider||P.model!==k.model);(B.length<u.length||u.length<
Tw)&&(x({id:w?.id??null}),r.change({models:B.length<u.length?B:[...u,k]}))},"toggle"),S=o(async(k,B)=>{let P=await h.ask(am,{id:B,name:k,models:u});return P&&(d({lineups:P.lineups}),x({id:P.lineup})),
!!P},"save"),N=o(async()=>{let k=await h.ask(im,{id:w.id});return k&&(d({lineups:k.lineups}),x({id:null})),!!k},"remove"),T=o(k=>{let B=p.find(P=>P.id===k);x({id:B?.id??null}),B&&r.change({models:B.models})},
"choose"),C=o(k=>v.get(k.provider)??k.provider.slice(0,1).toUpperCase(),"mark"),A=o(k=>`${k.provider}:${k.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,uN).map(k=>a("i",{children:a(Ft,{className:"cs-bm-chip-mark",letters:C(k),slug:k.
provider})},A(k)))},"marks"):null,u.every(i.available)?null:a(_w,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(L,{name:"chevron-down",
size:12},"more")]},"pill"),a(Rt,{open:m,onOpenChange:g,children:m?f(Mt,{className:"cs-bm-sheet",onCloseAutoFocus:o(k=>{k.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ft,{children:a(ht,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(Sc,{busy:h.busy,changed:w?!Pw(w.models,u):!0,chosen:w,items:p,off:!E,onChoose:T,onClosed:h.forget,onDelete:N,onSave:S,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(F,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(k=>a(mN,{mark:C(k),missing:!i.available(k),onRemove:o(()=>K(k),"onRemove"),pair:k,provider:i.providers.find(B=>B.slug===k.provider)},A(k)))}),a(
Mw,{catalog:i,ctx:e,full:u.length>=Tw,models:u,onToggle:K,settingsHere:t.here})]}):null},"sheet")]}o(Iw,"ModelsBox");var fN=8e3;function Dw({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=It({call:r,store:e.store,reread:s}),d=l.find(m=>m.id===n.prompt)??null,p=o(async(m,g)=>{let b=t.choices(),y=await c.
ask(dm,{id:g,name:m,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),u=o(async()=>{let{id:m}=d,g=await c.ask(cm,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=o(m=>{let g=l.find(b=>b.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(Sc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:fN,onChange:o(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(Dw,"PromptBox");function Ow({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(aa,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(F,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(L,{name:"play",size:13}),"Run"]})}o(Ow,"RunBox");function Gw({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=Bw(t.key,n),c=Z(l),d=Ac(t),p=It({call:t.call,reread:r,store:n.store});return D(()=>l.reach(t.call,r)),D(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),D(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(Dw,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
Iw,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(Rw,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(Ow,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(Gw,"Setup");function Fw(){let e=Pe(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new xn;if(Pe()!==e)throw new Error(
"The connection changed.");return n?I.requestProfile(n,s,i):I.request(s,i)},"call")}}o(Fw,"benchmarkTarget");var Lw=2e3,Kc="plugin.hermretro.benchmark";function jw({target:e,store:t,open:n}){let r=be({queryKey:[U,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(fm,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?Lw:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=be({enabled:!!n,queryKey:[U,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(um,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?Lw:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");D(()=>typeof I.
onEvent=="function"?I.onEvent(Kc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return D(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(jw,"useWatch");var hN=o(()=>Zr().replaceAll("-","").slice(0,16),"requestId");function gN({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=M(void 0),[d,p]=M(null),[u,h]=M(null),[m,g]=M(!1),[b,y]=M({}),x=G(
null),[E]=M(()=>Date.now()),w=Ac(t),v=le(()=>Jn(w.providers),[w.providers]),{history:K,batch:S,refresh:N}=jw({target:t,store:n.store,open:l?.batch??null}),T=K.data?.ok?K.data.batches:null,C=T?.find(J=>J.
state==="running")??null,A=!!T&&K.dataUpdatedAt>=E;D(()=>{l===void 0&&A&&c(C?{batch:C.id}:null)},[l,A,C]);let k=l&&S.data?.ok&&S.data.batch.id===l.batch?S.data.batch:null,B=k&&l.run?k.runs.find(J=>J.folder===
l.run):null,P={catalog:w,marks:v,store:n.store,target:t},R=o(J=>(x.current?.asked!==J&&(x.current={asked:J,request:hN()}),x.current.request),"requestFor"),_=o(J=>{x.current=null,N(),c({batch:J.id})},"\
started"),j=o(J=>{c(null),h(J)},"compare"),O=o(J=>{c(Q=>Q&&J.includes(Q.batch)?null:Q),p(Q=>Q&&J.includes(Q.batch)?null:Q),h(Q=>Q?.some(ie=>J.includes(ie))?null:Q)},"close"),$=o(J=>{N(),O(J)},"left");
D(()=>typeof I.onEvent=="function"?I.onEvent(Kc,J=>J?.payload?.deleted&&O(J.payload.batches??[J.payload.batch])):void 0,[]),D(()=>{T&&!T.length&&g(!1)},[T]);let z=le(()=>bc(k?.runs??[],w),[k,w]),Y=m?"\
All batches":"Benchmark",q=d&&k?.id===d.batch?k.runs.find(J=>J.folder===d.run):null,ae=o(J=>{nw(()=>p(null)),p({batch:k.id,run:J})},"onPlay");if(q)return a(rw,{...P,back:B?z.get(B.folder):Nt(k),batch:k,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:q},`play ${q.folder}`);if(B)return a(Nw,{...P,batch:k,label:z.get(B.folder),onBack:o(()=>c({batch:k.id}),"onBack"),onPlay:ae,refresh:N,reread:r,run:B},"run");
if(k)return a(dw,{...P,again:{off:!!C,requestFor:R,started:_},arranged:b.batch===k.id?b:{},back:Y,batch:k,ctx:e.ctx,labels:z,onArrange:o(J=>y(Q=>({...Q.batch===k.id?Q:{},...J,batch:k.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:$,onPlay:ae,onRun:o(J=>c({batch:k.id,run:J}),"onRun"),refresh:N,reread:r},"batch");if(u&&!l)return a(fw,{...P,ids:u,onBack:o(()=>h(null),"onBack")},"compare");
if(l){let J=S.data?.error||S.error?.message;return J?[a("div",{className:"cs-bm-top",children:a(F,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${Y}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:J},"note")]:[i,a(Fe,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&T?.length?a(Z0,{batches:T,onBack:o(()=>g(!1),"onBack"),onCompare:j,onDeleted:$,onOpen:o(
J=>c({batch:J}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(vs,{id:"platformer"},"level"),i,a(Gw,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:A,
running:!!C,requestFor:R,started:_,refresh:N}},"setup"),T?.length?a(tw,{batches:T,onAll:o(()=>g(!0),"onAll"),onOpen:o(J=>c({batch:J}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(gN,"Views");var bu=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function zw({shell:e}){let t=Te(),n=Fw(),r=[U,"benchmark",n.key],s=be({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(em),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(D(()=>typeof I.onEvent=="function"?I.onEvent(Kc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return bu(a(gN,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?bu([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):bu([i,a(Fe,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(zw,"Benchmark");var Uw=`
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
`;var $w=`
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
`;var Ww=`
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
`;var bN="96px",xN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",yN="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",qw=`
.cs-bm-setup { align-items: center; display: flex; flex: 1; flex-direction: column; gap: 28px; }
.cs-bm-setup > * { max-width: 780px; width: 100%; }
.cs-bm-title { margin-top: 18px; text-align: center; text-shadow: 0 2px 0 color-mix(in srgb, var(--cs-bm-page) 70%, black), 0 0 18px var(--cs-bm-page), 0 0 6px var(--cs-bm-page); }
.cs-bm-box { ${xN} border-radius: 20px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 10px; padding: 14px; position: relative; z-index: 1; }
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
.cs-bm-menu { ${yN} border: 1px solid var(--ui-stroke-secondary); border-radius: 14px; box-shadow: 0 18px 50px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; left: \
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
.cs-bm-shelf { --cs-bm-cap: 40px; align-items: flex-end; display: flex; gap: 40px; margin-bottom: calc(var(--cs-at-ground, ${bN}) - var(--cs-bm-cap) - var(--cs-bm-foot)); margin-top: auto; max-width: \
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
`;var Hw={id:"benchmark",label:"Benchmark",Page:zw,pad:"flush",css:[Uw,qw,$w,Ww],flag:"benchmark"};var xu=[jy,Cx,W0,Hw];var Yw=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),Qw=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var wN=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),vN=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),Vw=/^[a-z][a-z0-9-]*$/,AN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Ds=o(e=>typeof e=="function","isFunction");function kN(e,t=Yw){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!Vw.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Ds(l.Page)&&p.length>
0&&p.every(m=>m?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Jw(l,d,
wN,n,t,u).map(m=>({...m,owner:l.id}))),!Ds(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of p){let g=`${d} (tab ${m?.id})`;(!Vw.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Ds(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(...Jw(m??{},g,vN,n,t,u||m?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!AN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Ds(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Ds))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(kN,"pageProblems");function Jw(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Ds(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(Jw,"describe");function EN(e,{events:t,slots:n}){let r=kN(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md, "Adding to the page"`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(EN,"wirePages");var wu=EN(xu,{events:Ys,slots:yp});D0(xu);var Xw=wu.pages,Zw=o(e=>Xw.find(t=>t.id===e)??null,"pageById");function ev(e,t=Xw){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(ev,"visiblePages");var yu=[];function tv(e){yu.forEach(t=>t()),yu=
[];for(let t of wu.registers)t(e);for(let{name:t,fn:n}of wu.listeners)yu.push(Ys.on(t,r=>n(r,e)))}o(tv,"startPages");var Nc=`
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
`;var Mo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],SN=["games","benchmark"],Cc=Object.fromEntries(Mo.map(e=>[e.id,SN.includes(e.id)?"keep":"delete"])),Eu=o(
e=>Mo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Yi(e){return e?.route?.connectionId||I.activeConnectionId?.()||"local"}o(Yi,"connectionOf");function Su(){try{return I.
state.profile?.get?.()??null}catch{return null}}o(Su,"appProfile");var Hi="resetDone",Au=["history","logs","games","benchmark","chats","settings","toolchain"],KN=6e5,ku=o(e=>Mo.find(t=>t.id===e)?.label??
e,"label");function nv(e,t={},n=Mo){let r={...e},s={};for(let{id:c}of Mo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(nv,"settleChoices");function Ku(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Au.filter(t).map(n=>({id:n,label:ku(n)})),...t("profile")?[{id:"profile",label:ku("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Ku,"resetSteps");
async function NN(e,t){if(typeof I.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await I.deleteProfile(e.route??ke),jm(
t,e.route)}o(NN,"deleteStudioProfile");async function vu(e,t,n={}){let r=await Xt(e,Im,{part:t,...n},KN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${ku(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(vu,"backendPart");function rv(e){let t=ze(e,Hi);return t&&typeof t=="object"?t:null}o(rv,"pendingReset");function Nu(e){Se(
e,Hi,null)}o(Nu,"forgetReset");function CN(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Yi(t)}o(CN,"sameInstall");async function ov({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Pe(),h=Ku(t),m=new Set,g=o(()=>Eu(d).filter(x=>!m.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,E]of h.entries()){p(x);try{if(E.id!=="update"&&!m.has("profile")){let w=await mn(i);if(w.length)throw new Error(Cs(w,"reset hermretro"))}if(E.
id==="stop")await vu(s,"stop",{parts:h.map(w=>w.id).filter(w=>Au.includes(w))});else if(Au.includes(E.id))b.deleted+=await vu(s,E.id);else if(E.id==="profile")await NN(i,u),m.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===ke&&(b.ambient="default"),l&&await vu(l,"links");else if(l){let w=ze(e,un);if(w&&!CN(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let v=o(K=>Se(e,un,{at:Date.now(),error:K,connectionId:Yi(l),profile:l.profile}),"mark");Se(e,Hi,b),b.update=await Gl({install:l,resume:!!w,studio:y?null:i,busy:o(
()=>mn(y?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>v(null),"installed"),refused:o(()=>Se(e,un,null),"refused"),remember:o(K=>{Se(e,un,null),Se(e,$r,{...K,
from:c}),Se(e,Hi,{...b,update:{kind:"updated",restart:K.restart}})},"remember")}),b.update.kind==="partial"&&v(b.update.error??null)}}catch(w){b.failed={step:E.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(m.add(E.id),b.kept=g());break}E.id!=="stop"&&E.id!=="update"&&(m.add(E.id),b.kept=g())}return b.update&&Se(e,Hi,b),b}o(ov,"runReset");var Cu=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],iv="reset",Bc=o(e=>e.typed.trim().toLowerCase()===iv,"typedReset");function BN(e,t){let n=t[e]??{},r=n.bytes>0?Et(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(BN,"detail");function RN({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[BN(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(qu,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Cu,sizing:"equal",value:e.choices[n]})})]},n))})}o(RN,"Choose");function sv({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:Mo.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Et(r[i].bytes):
"")})]},i))})]})}o(sv,"Column");function MN({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(sv,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(sv,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:iv})]}),a(ra,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(MN,"Confirm");function TN({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(L,{name:"check",size:13}):n===e.step?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(TN,"Steps");function PN(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(PN,"versionLine");function _N({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Et(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",PN(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(_N,"Done");function IN(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(L,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(RN,{reset:e});case"confirm":return a(MN,{reset:e});case"running":return a(TN,{
reset:e});default:return a(_N,{reset:e})}}o(IN,"body");function DN(e){let t=a(F,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(F,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(F,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(F,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(F,{disabled:!Bc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(F,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(DN,"footer");var ON={running:"Resetting hermretro",done:"hermretro is reset"};function Rc({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(Rt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(Mt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ft,{children:a(
ht,{children:n?"The reset stopped":ON[e.phase]??"Factory reset hermretro"})}),IN(e),a(Tt,{className:"cs-rst-foot",children:DN(e)})]})})}o(Rc,"ResetDialog");var GN="No studio profile",FN="Not made by hermretro";async function Bu(e,t){let r=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).find(s=>We(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Bu,"profileOn");async function av(e,t,n=[]){let s=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(We),
i=[...new Set([ke,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Bu(l,e);if(c)try{let d=await Xt(c,vt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(av,"\
statusOn");async function lv(e){let t;try{t=await Xt(e,Jc,{},12e4)}catch(n){throw ce(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(lv,"readPlan");async function LN(){let e=Yi({route:null}),t=Su(),n=await av(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===ke?s:await Bu(ke,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await lv(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let E=await av(e,t,[ke]);if(!E)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=E,d=s,p=await lv(d)}let h=r.plugin?.installed_in??null,m=h?.linked?null:h?.profile??null,g=m?await Bu(m,e):null;if(m&&
!g)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Xt(g,Jc,{},12e4).then(E=>!!E?.ok,()=>!1):!1,y=c?null:u?FN:GN,x=!!h?.linked||h?.profile===
ke;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof I.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(LN,"readContext");
function Mc(e){let t=Te(),[n,r]=M(()=>{let E=rv(e);return E?{phase:"done",summary:E}:{phase:"closed"}}),[s,i]=M(Cc),[l,c]=M(!1),[d,p]=M(""),u=n.context??null,h=Eu(u?.parts),m=nv(s,u?.locked,h);D(()=>{
if(n.phase!=="loading")return;let E=!0;return LN().then(w=>E&&r({phase:"choose",context:w}),w=>E&&r({phase:"failed",error:String(w?.message??w)})),()=>{E=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";D(()=>{if(!g||n.version)return;let E=n.summary?.install;E&&Xt(E,vt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(v=>({...v,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let E=Ku(m.choices);r(v=>({...v,phase:"running",steps:E,step:0})),on(!0);let w;try{w=await ov({ctx:e,choices:m.choices,...u,onStep:o(v=>r(K=>({...K,step:v})),"onStep")})}finally{on(!1),m.choices.toolchain===
"delete"&&t.resetQueries({queryKey:to})}r(v=>({...v,phase:"done",summary:w}))},"run"),y=o(()=>{n.phase!=="running"&&(Nu(e),i(Cc),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let E=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(E&&Yi({route:null})!==E||w&&Su()!==w)throw new Error("Hermes is on another connection now.");await I.restartGateway()!==!1&&(Nu(e),await Ol())}catch(E){
I.notify({kind:"error",message:`The gateway did not restart: ${String(E?.message??E)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.notes,typed:d,type:p,
choose:o((E,w)=>{p(""),i(v=>({...v,[E]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Cc).map(E=>[E,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(E=>({...E,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(E=>({...E,phase:"choose"}))},"back"),close:y,run:o(()=>{b()},"run"),canRestart:typeof I.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(Mc,"useReset");function cv({ctx:e}){let t=Mc(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Nc}),a(Yp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(ju,{title:"Factory reset",action:a(F,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Rc,{reset:t})]})}o(cv,"SettingsPage");var dv=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var pv={hermes:dv};function uv({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[U,"games",r,s],d=JSON.stringify(c),[p,u]=M(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(K=>({enabled:e&&K,refetchInterval:K?3e4:!1,refetchOnWindowFocus:K,staleTime:2e3,retry:!1}),"rules"),m=be({...h(t),queryKey:[...c,"catalog"],queryFn:o(K=>i(K,S=>sd(S,{catalog:!0})),"query\
Fn")}),g=be({...h(n&&!t),queryKey:c,queryFn:o(K=>i(K,sd),"queryFn"),placeholderData:o(()=>m.data,"placeholderData")}),b=!m.data&&g.data?{...m,data:g.data}:m,y=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??m.data)?.demo,E={...oa,...x&&typeof x=="object"?x:{},id:wt},w=p?.scope===d&&p.id===l?m.data?.games.find(K=>K.id===l):null;return{games:g,demo:E,gameList:y,shelf:t?b:g,catalogPick:w,seedPlay:o(
K=>u({id:K,scope:d}),"seedPlay")}}o(uv,"useGamesShelf");var mv=o(e=>[wn[1],to[1]].includes(e.queryKey[1]),"backendQuery");async function fv(e,t,n){if(!n())return;let r=Pe(),s=Lm({rescan:!0}),i=o(()=>st()===s,"current");if(await e.invalidateQueries({queryKey:[
U],predicate:mv,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&yn(r,c.route,
d)&&rd(r,c),"routeCurrent");e.prefetchQuery(od(l.data)),fg(e,c,p)}e.invalidateQueries({queryKey:[U],predicate:o(c=>!mv(c)&&c.queryKey[1]!=="player","predicate")})}}o(fv,"refreshStudio");function hv(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(hv,"shrinkFrame");function gv({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=M(null),p=G(null),u=G(new Set),h=Te();return fe(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let m=p.current,g=0,b,y=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async w=>{
if(!y(w))return;let v=await i(),K=y(w)?await hv(v):"";if(y(w)){if(!K){m.attempts+=1,E();return}u.current.add(r);try{await it(Bm,{id:r,png:K}),h.invalidateQueries({queryKey:[U,"games"]})}catch(S){console.
warn("[hermretro] title screen not saved:",ce(S).message)}}},"capture"),E=o(()=>{let w=++g;b?.(),y(w)&&m.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(w)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",E),E(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",E)}},[e,t,n,r,c,s,h,i]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}o(
gv,"useTitleScreen");var jN=me(null),Pc="emulatorGame";function bv(e){let t=ze(e,Pc);return typeof t=="string"&&t?t:null}o(bv,"pickedGame");function xv({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=G(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return fe(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(xv,"useMountedGame");function Qi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Qi,"playerBackend");var Tc=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function yv({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Te(),l=G(null),c=G(!1),d=G(null),p=Pe(),u=st().selection,h=Qi(p,u),m=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&yn(p,h.route,m),y=g||e==="checking",x=l.current,E=x&&yn(x.owner,x.route,x.revision),
w=E&&x.key===h.key,v=w||E&&x.owner===p&&x.connection===h.connection&&!!x.route!=!!h.route,K=E&&(y&&x.owner===p||(u?.route?w:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
S=b?{...h,owner:p,revision:m,frameKey:v?x.frameKey:JSON.stringify([h.key,m]),token:w?x.token:{}}:(y||e==="failed")&&K?x:null,N=b;fe(()=>(l.current=S,c.current=N,()=>{c.current=!1}),[S,N]);let T=Z(Ot),
C=T==="page",A=G(null),k=Z(s?.mountedGame??jN),B=!N&&!!(S&&C&&A.current),P=!N&&!!(S&&r==="build"&&s&&(k||d.current===s));fe(()=>{d.current=P?s:null},[P,s]);let R=o(()=>!!(S&&p===Pe()&&l.current?.token===
S.token&&yn(S.owner,S.route,S.revision)),"stillCurrent"),_=o(()=>Qi(p,st().selection).key===S.key,"onServingBackend"),j=o(()=>c.current&&R()&&t()&&_(),"canUseBackend"),O=o(()=>{if(!R()||!Tc(S,l.current))
return!1;let Y=I.state.focusedSessionId.get()??null,q=i.getQueryData([...wn,Y,p.profile,p.connectionId]);return q?.routeVisit!==p.stamp||Tc(S,Qi(p,q.doctorTarget))},"metadataCurrent");return{liveOwner:T,
pageLive:C,frameRef:A,buildFrame:k,retainingEmulator:B,retainingBuild:P,canUseBackend:j,actionsReady:N,canMovePlayer:o(()=>O()&&Tc(S,Qi(p,st().selection)),"canMovePlayer"),readMetadata:o((Y,q)=>Hs(Y,O,
()=>q((ae,J)=>{let Q=Qi(p,st().selection),ie=Tc(S,Q)?Q.route:S.route;return ie?I.requestProfile(ie,ae,J):I.request(ae,J)})),"readMetadata"),canHandoff:!!(S&&h.key===S.key),playerTarget:S?.frameKey??"n\
ull",gamesProfile:S?.viaProfile??null,metadataScope:S?.key??null}}o(yv,"usePlayerContinuity");function wv({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(L,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(wv,"SettingsButton");var vv={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Av({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=vv[n]??vv.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(L,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(Av,"UpdateChip");function kv({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=G(null);return D(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),f("header",{className:"cs-top",children:[f("\
div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(gt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:f("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(L,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:h})=>f("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:f("span",{children:[a(L,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(Av,{update:l}):null,a(wv,{onToggle:s.toggle,open:s.open})]})]})}o(kv,
"StudioNav");function Ev({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(F,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(L,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Fe,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Fe,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(ut,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ce(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ce(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(ut,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(F,{onClick:o(()=>I.navigate(Go),"onClic\
k"),size:"sm",variant:"default",children:[a(L,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(rg,{command:Vu})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(Ev,"NotRunning");var Kv="background",_c=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Sv=me(null);function zN(e){let t=ze(e,Kv);return _c.some(n=>n.id===t)?t:_c[0].id}o(zN,"storedLook");function Ic(e){
let t=Z(Sv)??zN(e),n=he(r=>{e.storage.set(Kv,r),Sv.set(r)},[]);return[t,n]}o(Ic,"useLook");var Dc=new Map(cc.map(e=>[e.id,e]));function UN(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(m=>m.matches?.(l)||m.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(UN,"browserEnv");function Nv({background:e,shown:t}){let n=G(null);return fe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:UN(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(Nv,"BackgroundSlot");var $N=1230;function Cv({id:e}){let t=G(null),[n,r]=M(0);return fe(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/$N),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(Nv,{background:Dc.get(e),shown:!0})})})}o(Cv,"BackgroundPreview");function Bv({ctx:e}){let[t]=Ic(e),[n,r]=M(hp),s=t==="blank"?null:n,[i,l]=M([]);fe(()=>{
let d=o(()=>r(hp()),"update");return d(),Wb(d)},[]),s&&!Dc.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&Dc.has(s)&&!i.includes(s)?[...i,s]:i;
return fe(()=>{c!==i&&l(c)}),c.map(d=>a(Nv,{background:Dc.get(d),shown:d===s},d))}o(Bv,"BackgroundLayer");var WN=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Vi({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(Vi,"row");function lt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Vi({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(lt,"choiceR\
ow");function Ji({on:e,set:t,...n}){return lt({...n,choices:WN,current:e,choose:t})}o(Ji,"toggleRow");function Ve({run:e,...t}){return{...Vi(t),open:e??null}}o(Ve,"actionRow");function Yr({screen:e,...t}){
return{...Vi(t),screen:e}}o(Yr,"screenRow");function fn(e){return Vi(e)}o(fn,"infoRow");function Os({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?lt(
{...c,choices:s,current:i,choose:l}):{};return{...Vi(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Os,"itemRow");function hn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Te(),d=i?.[t],p=o(async u=>{let h=await De(Pm,{key:t,value:u}).catch(m=>({ok:!1,error:Ye(m,"change this sett\
ing")}));if(!h?.ok){I.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:wn})},"set");return r?
Ji({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?fn({id:t,label:n,gap:s}):Ji({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(hn,"useHermesSetting");function qN(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(qN,"shown");function HN({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Ks[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(HN,"action");function YN({studio:e}){let t=hn({studio:e,setting:"hardware_enabled",label:Ns.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>Ve({id:s.id,label:Ns[s.id],...qN(s),run:HN({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(YN,"useSetupRows");var Rv={
title:"Set up",useRows:YN};function QN({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[hn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),Yr({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:Rv})]}}o(QN,"useChromaticRows");var Mv={id:"chromatic",label:"Chromatic",useRows:QN};function VN({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=rs(e),l=r.flatMap(c=>c.models.map(d=>Os({id:`${c.slug}:${d}`,label:es(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(VN,"useModelRows");var Tv={title:"Model",useRows:VN};var JN=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function XN(e){let t=Nr(e)?[]:Cr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Br("")},...t]}o(XN,"efforts");function ZN({ctx:e,studio:t}){
let[n,r]=Sl(),s=rs(e),i=hn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[lt({id:"start",label:"Start with",choices:JN,current:n,choose:r}),Yr({id:"mod\
el",label:"Model",value:s.pick.model?es(s.pick.model):"",screen:Tv}),s.effortOpen?lt({id:"effort",label:"Effort",choices:XN(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):fn({id:"effor\
t",label:"Effort"}),s.fastOffered&&Ji({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(ZN,"useGameRows");var Pv={id:"game",label:"Game",useRows:ZN};function eC({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[hn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),hn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(eC,"useLabsRows");var _v={id:"labs",label:"Labs",useRows:eC};function tC({ctx:e}){let[t,n]=Ic(e);return{rows:[lt({id:"background",label:"Background",choices:_c,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(Cv,{id:t},t)})}}o(tC,"useLookRows");var Iv={id:"look",label:"Look",useRows:tC};var nC=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],rC=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],oC=Mn.map(e=>({id:e,label:us(e)}));async function sC(e){let t=await it(Dm).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){I.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Rn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(sC,"openSkinsFolder");function iC({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(iC,"SkinArt");function aC({ctx:e,studio:t}){let[n,r]=ms(e),s=be({queryKey:[U,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(Un,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=bl(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[lt({id:"view",label:"View",choices:nC,current:n.view,choose:o(d=>r({view:d}),"choose")}),lt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),lt({id:"scale",label:"Scale",choices:oC,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),lt({id:"panel",label:"Playtest panel",choices:rC,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),Ve({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{sC(e)},"run")})],beside:a(iC,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(aC,"usePlayerRows");var Dv={id:"player",label:"Player",useRows:aC};function Gs({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=G(null);D(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Gs,"OptionsDialog");function Ov({request:e,ready:t}){let[n,r]=M("");return D(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(Ov,"useImageProvider");function Fs(e){D(()=>{e&&I.notify({kind:"error",message:e})},[e])}o(Fs,"useNotifyError");var Oc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function lC(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>I.navigate(sa),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(In(t))return Ve({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=Oc.find(d=>d.id===n.routes[t.id])??Oc[0];return Os(
{...l,value:c.label,verb:c.label,choose:c===Oc[0]?s:i,choices:Oc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?Ve({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?Ve({...l,value:"Sign in",run:i}):Ve(l)}o(lC,"otherRow");function cC({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:Ul(l)}));return[fn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),lt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(cC,"chosenRows");function dC({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Gs,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(zl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(dC,"KeyDialog");function pC(){let e=Wr({checks:!1}),[t,n]=M({}),r=G(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=$l(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(h=>({...h,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Fs(e.error||l.error),
l.rows?{rows:[...cC(l),...l.others.map((p,u)=>lC(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(dC,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?Ve({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):fn({id:"finding",label:"Finding image providers…"})]}}o(pC,"useImagesRows");var Gv={title:"Images",useRows:pC};function uC(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Os({id:t.provider,label:t.label,value:r?`Added · ${jp(n)}`:jp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(uC,"providerRow");function mC(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return lt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(mC,"\
modelRow");function fC(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&Ve({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),Ve({id:"import",label:ql(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&Ve({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(fC,"act\
ionRows");function hC({back:e}){let t=Wr({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=Hl({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return Fs(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>uC(s,i)),s.opts.length>0&&mC(s),...fC(s)]}:{rows:[t.error||s.error?Ve({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):fn({id:"find\
ing",label:"Finding providers…"})]}}o(hC,"useProvidersRows");var Fv={title:"Providers",useRows:hC};var gC=["loading","choose","confirm"];function bC({reset:e}){let t=o(()=>Bc(e)&&e.run(),"go");return a(Gs,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!Bc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(bC,"TypeReset");
function xC({studio:e,back:t}){let{reset:n}=e,r=G(n),s=G(!1);return r.current=n,D(()=>(n.phase==="closed"&&n.open(),()=>gC.includes(r.current.phase)&&r.current.close()),[]),D(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>lt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Cu,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),Ve({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Ve({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(bC,{reset:n})}}o(xC,"useResetRows");var Lv={title:"Reset",useRows:xC};function yC({removal:e}){return a(Gs,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:qp})})}o(yC,"RemoveDialog");function wC({studio:e}){let t=Wr({checks:!1}),n=G(null),r=Hp({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=Ov({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Fs(
t.error),{rows:[hn({studio:e,setting:"auto_update",label:"Auto update"}),fn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&Yr({id:"providers",label:"Model providers",gap:!0,screen:Fv}),
l&&Yr({id:"images",label:"Image generation",value:c,screen:Gv}),Ve({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),Rs(s)&&Ve({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&Ve({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),Yr({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:Lv})],dialog:r.state==="confirm"&&a(yC,{removal:r})}}o(wC,"useStudioRows");var jv={id:"studio",label:"Studio",
useRows:wC};var zv=[Pv,Dv,Iv,Mv,jv,_v];var vC=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function $v(e,t=!1,n=!1){return vC.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o($v,"footHints");function AC({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(AC,"Value");var Uv=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Wv({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=G(
null);return fe(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Uv(["Enter"," "]),onKeyUp:c===
t?void 0:Uv([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(AC,{row:l})]},l.id)])})}o(Wv,"OptionRows");var Gc=-1;function kC(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(kC,"nextTab");function EC({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:m,onHover:g,onLeave:b}){let{rows:y,beside:x,below:E,dialog:w,start:v=0}=e.useRows({ctx:t,studio:n,back:u}),K=y.filter(Boolean).map((k,B)=>{let P=k.screen?()=>h(k.screen):k.open,R=k.change&&
(_=>{T(B),k.change(_)});return{...k,change:R,open:P&&(()=>{T(B),P(),m()})}}),S=p?s:s==null?v:Math.max(0,K.findIndex(k=>k.id===s)),N=K[S],T=o(k=>{i(p?k:K[k]?.id),c(!0)},"point"),C=o(k=>Math.max(p?Gc:0,
Math.min(K.length-1,S+k)),"next"),A=o(k=>C(k)!==S&&T(C(k)),"move");return d.current=(k,B)=>{if(k==="Escape")u();else if(l)if(k==="ArrowUp")A(-1);else if(k==="ArrowDown")A(1);else if(k==="ArrowLeft"||k===
"ArrowRight"){let P=k==="ArrowLeft"?-1:1;S===Gc?p(P):N?.change?.(P)}else if(k==="Enter"&&B)(N?.pick??N?.open)?.();else return!1;else return k==="ArrowUp"||k==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(Wv,{at:l?S:null,onHover:o((k,B)=>{T(k),g(B)},"onHover"),onLeave:o(
k=>{c(!1),b(k)},"onLeave"),onPoint:T,rows:K}),x&&a("div",{className:"cs-opt-aside",children:x}),E]}),a("div",{className:"cs-opt-foot",children:$v(K,!!p,!l).map(([k,B])=>f("span",{children:[a("kbd",{children:k}),
B]},B))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(k=>k.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(EC,"OptionsBody");function SC({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(SC,"Title");function qv({ctx:e,studio:t,
onClose:n,tabs:r=zv}){let[s,i]=M(r[0].id),[l,c]=M(0),[{screens:d,lit:p},u]=M({screens:[],lit:!1}),h=G(null),m=G(null),g=G(!1),b=G(!1),y=G(null),x=r.find(A=>A.id===s),E=d.at(-1);D(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((A,k)=>{i(A),c(k),v(!1)},"pick"),v=o(A=>u(k=>({...k,lit:A})),"setLit"),K=o(A=>u(k=>({...k,screens:A(k.screens)})),"setScreens"),S=o(A=>{let k=!g.current;u(B=>{let P=A(
B.screens);return P===B.screens?B:{screens:P,lit:k}})},"turn"),N=o(A=>{w(A,Gc),h.current?.focus?.({preventScroll:!0})},"switchTab"),T=E?{at:E.at,onBack:o(()=>S(A=>A.at(-1)?.key===E.key?A.slice(0,-1):A),
"onBack"),setAt:o(A=>K(k=>[...k.slice(0,-1),{...k.at(-1),at:A}]),"setAt"),view:E}:{at:l,onBack:n,onTab:o(A=>N(kC(r,s,A)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:f("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(A=>{g.current=A.detail>0},"onClickCapture"),onFocus:o(A=>{y.current=b.current?A.target:null},"onFocus"),onKeyDown:o(A=>{g.current=!1,b.current=
!1,!(A.metaKey||A.ctrlKey||A.altKey||A.shiftKey)&&m.current?.(A.key,A.target===A.currentTarget)&&(v(!0),A.preventDefault(),A.stopPropagation(),A.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(SC,{screens:d}),a(EC,{...T,bar:E?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===Gc?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(A=>a("button",{"aria-selected":A.id===s,onClick:o(()=>w(A.id,0),"onClick"),role:"tab",type:"button",children:A.label},A.id))}),ctx:e,
keys:m,lit:p,onHover:o(A=>{let k=h.current?.querySelector("button:focus");k&&!A.contains(k)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(A=>{let k=A.ownerDocument.activeElement;k===y.current&&
A.contains(k)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(A=>S(k=>[...k,{...A,at:null,key:Symbol(A.title)}]),"onOpen"),setLit:v,
studio:t},E?d.map(A=>A.title).join("/"):s)]})})}o(qv,"OptionsMenu");function KC(e,t){let n=ze(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(KC,"storedTab");function NC({page:e,shell:t}){let[n,r]=M(()=>KC(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Se(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(NC,"TabbedPage");function Hv({page:e,shell:t}){return Array.isArray(e.tabs)?a(NC,{page:e,shell:t}):a(e.Page,{shell:t})}
o(Hv,"PageView");function Yv({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Te();D(()=>zo("games.removed",l=>{let c={queryKey:[U,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[U,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(Yv,"useRemovedGames");var CC=[["new","New"],["fixed","Fixed"]];function BC({release:e,dated:t}){let n=CC.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(BC,
"Release");function Xi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(BC,{dated:t.length>1,release:n},n.version))}):null}o(
Xi,"ReleaseNotes");function On({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(L,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(L,{name:"close",size:16})}):null]})}o(On,"UpdateHead");var Gn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),pr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Zi({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(L,{name:"clock",size:13}),e]}):null}o(Zi,"WaitLine");function Fc({
update:e}){return e.queued?a(F,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(F,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Fc,"UpdateButton");function Qv({update:e}){let t=G(null),{card:n,later:r}=e,s=G(r);return s.current=r,D(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(On,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Xi,{releases:e.notes},"n"),a(Zi,{text:e.blocked},"w"),a(Gn,{children:[a(F,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(pr,{},"fill"),a(Fc,{update:e},"go")]},"f")]})}):
null}o(Qv,"UpdateCard");function RC({step:e,waiting:t}){let n=t?.length?Il.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):Il;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(L,{name:"check",size:13}):s===e?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(RC,"Steps");function MC({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(MC,"Findings");var Lc=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function TC(e,t){let n={from:e.version,to:e.latest},r=a(F,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(On,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Il.length*100}%`}})},"bar"),a(RC,{step:e.step,waiting:e.waiting},"s"),a(Gn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(On,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[Lc(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(MC,{review:e.review},"f"):null]},"b"),a(Gn,{children:[a(F,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(pr,{},"fill"),a(F,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(On,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Lc(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Gn,{children:[r,a(pr,{},"fill"),a(F,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(On,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Lc(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Zi,{text:e.blocked},"w"),a(Gn,{children:[r,a(pr,{},"fill"),a(F,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(On,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Lc(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Gn,{children:[a(pr,{},"fill"),a(F,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(On,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Xi,{releases:e.
installedNotes},"n"),a(Gn,{children:[f("span",{className:"cs-upd-ok",children:[a(L,{name:"check",size:13}),"Ready to use"]},"ok"),a(pr,{},"fill"),a(F,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(On,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Xi,{releases:e.notes},"n"),e.notes.length?null:f(F,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(L,{name:"link-external",size:12})]},"new"),a(Zi,{text:e.blocked},"w"),a(Gn,{children:[a(F,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(pr,{},"fill"),a(Fc,{update:e},"go")]},"f")]}}o(TC,"content");var PC='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Vv({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=G(null),c=t&&!(n==="idle"&&!e.ready);return D(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(PC)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let m=p();if(!m.length){h.preventDefault();return}let g=m.indexOf(document.activeElement),b=h.shiftKey?
g<=0?m.length-1:g-1:g===-1||g===m.length-1?0:g+1;h.preventDefault(),m[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),D(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:TC(e,s?i:null)})}):null}o(Vv,"UpdateDialog");function Jv({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=G(null),[m,g]=M(0);return D(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,on(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[U,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[U]:null}catch{h.current=null}finally{l.current=!1,on(!1),g(y=>y+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),m}o(Jv,"useMaintenance");function Xv(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Xv,"parts");function Zv(e,t){let[n,r]=[Xv(e),Xv(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(Zv,"isNewer");function Ru(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Zv(r.version,t)&&(!n||!Zv(r.version,n)))}o(Ru,"releasesBetween");var jc=30*6e4,_C=15*6e4,IC=5e3,DC=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),e1="updateLater";function Mu(e){let t=ze(e,un);return t&&typeof t=="\
object"?t:null}o(Mu,"pendingUpdate");function OC(e){let t=ze(e,$r);return t&&Se(e,$r,null),t&&Date.now()-Number(t.at??0)<_C?t:null}o(OC,"takeMarker");function GC(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(GC,"queuedSentence");var Tu={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function t1({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Te(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=be({queryKey:[U,"plugin-update",p],queryFn:o(async()=>{let se=await Fp(
d);return se?{target:se,row:ny(await Xt(se,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:jc,staleTime:jc/2,refetchOnWindowFocus:!1,retry:!1}),
m=be({queryKey:[U,"releases"],queryFn:o(async()=>(await Pt(_m,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:jc,staleTime:jc/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=M(()=>{let se=OC(e);if(se)
return{phase:se.restart?"restart":"done",step:0,announce:!!se.restart,restartFor:"hermes",from:se.from??null};let V=Mu(e);return V?{phase:"partial",step:0,error:V.error??null}:{phase:"idle",step:0}}),
[y,x]=M(()=>g.phase==="done"),[E,w]=M(()=>ze(e,e1)),v=!!t.data?.restart_needed,K=G(!1),S=G({tried:!1,after:-1}),N=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);D(()=>{g.announce&&I.notify(
{kind:"warning",message:`hermretro was updated. ${Tu.hermes} to finish loading it.`})},[]);let T=h.data?.row??null,C=h.data?.target??null,A=m.data?.ok?m.data.releases:[],k=Ru(A,u),B=k[0]?.version??null,
P=!!C&&(T?.update_available===!0||k.length>0&&!!T&&!T.pinned_sha),R=T?.update_target??null,_=!!(E&&(B&&E.version===B||R&&E.target===R||!B&&!R&&E.version===null)),j=n&&v&&!!d&&!d.linked,O=be({queryKey:[
U,"update-busy"],queryFn:o(async()=>mn(await Dl(N)),"queryFn"),enabled:n&&(P&&g.phase==="idle"||g.phase==="partial"||j),refetchInterval:IC,retry:!1}),$=g.raced&&(O.dataUpdatedAt??0)>g.racedAt,z=!$&&g.
raced||(Array.isArray(O.data)?O.data:[]);D(()=>{$&&b(se=>({...se,raced:void 0,racedAt:void 0}))},[$]);let Y=o(se=>r?DC(se):s||(z.length?Cs(z,se):null),"blockedFor"),q=Y("update"),ae=Jv({maintain:l,running:n,
ready:P,revision:R??B,blocked:q,busy:K,phase:g.phase,enabled:!v&&t.data?.auto_update&&!d?.linked&&!T?.pinned_sha&&Array.isArray(O.data),sampledAt:O.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),J=o(
()=>{let se={version:B,target:R};w(se),Se(e,e1,se)},"later"),Q=o(async(se={})=>{if(K.current||!C)return;if(x(!0),q){s||b(xe=>({...xe,queued:se}));return}K.current=!0,on(!0),b({phase:"updating",step:0});
let V=!!Mu(e),te;try{let xe=null;try{xe=await Dl(N)}catch(ve){te={kind:"failed",error:`Could not reach the hermretro profile (${String(ve?.message??ve)})`}}te??=await Gl({install:C,studio:xe,options:se,
resume:V,busy:o(()=>mn(xe),"busy"),confirmInstallIdle:i,onStep:o(ve=>b(qe=>({...qe,step:ve})),"onStep"),onWaiting:o(ve=>b(qe=>({...qe,waiting:ve})),"onWaiting"),installed:o(()=>Se(e,un,{at:Date.now(),
error:null}),"installed"),refused:o(()=>Se(e,un,null),"refused"),remember:o(ve=>{Se(e,un,null),Se(e,$r,{...ve,from:u})},"remember")})}finally{K.current=!1,on(!1)}c.invalidateQueries({queryKey:[U]}),te.
kind==="partial"||Mu(e)&&["failed","blocked"].includes(te.kind)?(Se(e,un,{at:Date.now(),error:te.error??null}),b({phase:"partial",step:0,error:te.error??null})):te.kind==="updated"?b({phase:te.restart||
!te.pageRefreshed?"restart":"done",step:2,restartFor:te.restart?"hermes":"app",from:u}):te.kind==="current"?(b({phase:"idle",step:0}),x(!1),J(),I.notify({kind:"success",message:"hermretro is already u\
p to date."})):te.kind==="busy"?b(xe=>({phase:V?"partial":"idle",step:0,error:V?xe.error??null:null,queued:V?!1:se,raced:te.chats,racedAt:O.dataUpdatedAt??0})):te.kind==="review"?b({phase:"review",step:0,
review:te}):b({phase:"failed",step:0,error:te.error})},"start"),ie=o(async()=>{if(K.current)return;K.current=!0,on(!0),b({phase:"updating",step:1});let se;try{let V=null;try{let de=Pe();V=await Dl(N)??
{...de.discovery.selection,owner:de}}catch(de){se={kind:"failed",error:`Could not reach the hermretro profile (${String(de?.message??de)})`}}let te=await Fp(d);!se&&!te&&p&&p!==ke&&(se={kind:"failed",
error:`Could not reach the ${p} profile, where hermretro is installed`}),se??=await Fl({install:te,studio:V,busy:o(()=>mn(V),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Se(e,$r,{result:"updated",restart:!1,
at:Date.now(),from:u}),"loadedNow")})}finally{K.current=!1,on(!1)}(se.kind!=="reloaded"||!se.pageRefreshed)&&Se(e,$r,null),se.kind==="busy"?(S.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):
se.kind==="failed"?b({phase:"partial",step:0,error:se.error,reloadOnly:!0}):b({phase:se.kind==="reloaded"&&se.pageRefreshed?"done":"restart",step:2,restartFor:se.kind==="restart"?"hermes":"app",from:u}),
c.invalidateQueries({queryKey:[U]})},"reload"),ge=j&&["idle","failed"].includes(g.phase)&&Array.isArray(O.data)&&(O.dataUpdatedAt??0)>S.current.after&&!Y("reload");D(()=>{v||(S.current={tried:!1,after:-1})},
[v]),D(()=>{ge&&!S.current.tried&&!K.current&&(S.current={...S.current,tried:!0},ie())},[ge,ae]),D(()=>{g.queued&&g.phase==="idle"&&!q&&!K.current&&Q(g.queued)},[g.queued,g.phase,q]);let ne=g.phase,Oe=o(
()=>b(se=>se.phase==="done"?{phase:"idle",step:0}:se),"finished");return{visible:ne!=="idle"||P,ready:P,card:P&&ne==="idle"&&!g.queued&&!y&&!_,checked:!!T,linked:!!d?.linked,phase:ne,step:g.step,blocked:g.
queued&&q&&!s?GC(z,r):q,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:B,notes:k,installedNotes:g.from?Ru(A,g.from,u):A.filter(se=>se.
version===u),restartAdvice:Tu[g.restartFor]??Tu.hermes,open:y,setOpen:o(se=>{x(se),se||Oe()},"setOpen"),start:o(()=>{Q()},"start"),finish:o(()=>{g.reloadOnly?ie():Q()},"finish"),agree:o(()=>{Q(g.review?.
retry??{})},"agree"),cancel:o(()=>{b({phase:"idle",step:0}),x(!1)},"cancel"),later:J,whatsNew:o(()=>{e.os?.openExternal?.(ss.releases)},"whatsNew"),openPlugins:o(()=>I.navigate(Go),"openPlugins")}}o(t1,
"usePluginUpdate");var FC=["failed","running","done"];function n1({reset:e}){return FC.includes(e.phase)&&[a("style",{children:Nc},"style"),a(Rc,{reset:e},"dialog")]}o(n1,"ResetRun");function Pu(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?xl():null}}o(Pu,"pageVisit");function r1({ctx:e}){let[t,n]=M({fast:!0,pollDoctor:!1}),
r=Up(),s=Jm({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(xi.Provider,{value:s.backend==="ok",children:a(ga.Provider,{value:s.canOpenPlayer,children:a(LC,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(r1,"StudioPage");function LC({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Te(),[i,l]=Mi(e),[{page:c,buildSelection:d,buildPending:p,buildPlayer:u,visit:h},m]=M(()=>{let oe=ze(e,"pa\
ge","build");return Pu(Zw(oe)?oe:"build",0)}),g=he(oe=>{m(Le=>Le.page==="build"&&Le.visit===h?oe(Le):Le)},[h]),b=he(oe=>{g(Le=>Le.buildSelection===oe?Le:{...Le,buildSelection:oe})},[g]),y=o(oe=>{g(Le=>({
...Le,buildPending:oe(Le.buildPending)}))},"changeBuildPending"),{backend:x,canOpenPlayer:E,doctor:w,gateway:v,isCurrentGateway:K,status:S,statusKey:N}=t,T=S.isFetching||w.isFetching,C=x==="ok",A=Ti({
backend:x,doctor:w,memory:i,status:S}),k=C?S.data.via_profile??null:null;C&&(st().ambientStudio=!k&&!!S.data.profile?.is_studio);let B=G(null);(B.current===null||S.data&&!S.isFetching)&&(B.current=Qw(
S.data));let P=ev(B.current),R=P.find(oe=>oe.id===c)??P[0],_=R.id;C&&_!==c&&m(oe=>oe.page===c?Pu(_,oe.visit+1):oe);let j=!!S.data?.hardware_enabled,O=C&&(!!w.data||w.isError),$=r.state!=="ready"&&!r.reconciling,
z=A.find(oe=>oe.id==="toolchain"),Y=C&&z?.state==="todo",q=r.state==="ready"&&C,ae=Dp({ctx:e,enabled:q,polling:q&&Y}),J=ae.data?.install?.state??null,Q=!!ae.data?.install?.elsewhere,ie=t1({ctx:e,installing:ae.
starting||ae.busy,installError:ae.updateBlock,confirmInstallIdle:ae.confirmIdle,maintain:r.request,running:q,status:S}),ge=mo(C?it:null),ne=G(Q),Oe=ae.data?.install?.finished_at??null,se=q&&J==="done"?
`${ae.data?.install?.run_id??""}@${Oe??""}`:null,V=G(null),te=G({fetching:!1,at:0,answerAt:0});D(()=>{let oe=te.current;w.isFetching&&!oe.fetching?oe.at=Date.now():!w.isFetching&&oe.fetching&&(oe.answerAt=
oe.at),oe.fetching=!!w.isFetching},[w.isFetching]),D(()=>{let oe=ne.current;ne.current=Q,q&&oe&&!Q&&w.refetch?.()},[Q,q]),D(()=>{if(!se||V.current===se)return;let oe=Number(Oe)*1e3||0,Le=te.current,gr=Le.
answerAt||Math.max(w.dataUpdatedAt??0,w.errorUpdatedAt??0),Xr=w.isFetching?Le.at>=oe:!!(w.data||w.isError)&&gr>=oe;V.current=se,(!oe||!Xr)&&w.refetch?.()},[se,w.isFetching]),D(()=>{let oe=z&&z.state!==
"done"&&z.state!=="checking",Le={fast:!!oe,pollDoctor:!!oe&&Q};n(gr=>gr.fast===Le.fast&&gr.pollDoctor===Le.pollDoctor?gr:Le)},[z?.state,Q]);let de=o((oe,Le=null)=>{if(!P.some(Xr=>Xr.id===oe))return;let gr=o(
()=>{m(Xr=>oe===Xr.page&&Le===null?Xr:Pu(oe,Xr.visit+1,Le)),Se(e,"page",oe)},"visitPage");u&&(oe!==c||Le!==null)?u.leave(gr):gr()},"go"),xe=G(de);xe.current=de,D(()=>Xm((oe,Le)=>xe.current(oe,Le)),[]),
D(()=>{r.state==="arrival"&&xe.current("build","new")},[r.state]);let ve=o(()=>fv(s,S,K),"refresh"),qe=o(()=>{l({hardwareWanted:!0}),I.navigate(Oo)},"setUpDevice"),{liveOwner:Ne,pageLive:_e,frameRef:Ie,
buildFrame:Ae,playerTarget:xt,gamesProfile:yt,metadataScope:Zt,readMetadata:en,retainingEmulator:tn,retainingBuild:nn,actionsReady:Be,canUseBackend:Me,canHandoff:Qr,canMovePlayer:rn}=yv({backend:x,canOpenPlayer:E,
status:S,page:_,buildPlayer:u}),ct=_==="emulator",[Ct,Fn]=M(!1),To=String(Z(ma).id),Dt=Mc(e),gn=Op({canUseBackend:Me,ready:Be,scope:Zt,onSignedIn:ve}),ur=$p(e,Wp,xa(S.data?.doctorTarget?.route??null,E)),
[dt,He]=M(()=>({id:bv(e),reload:0})),[Ln,Vr]=M(!1),[Po,mr]=M(null),[Jr,Lt]=M(!1),fr=!!(dt.id&&dt.id!==wt),jt=Be&&fr,ee=be({queryKey:[U,"gameBuildStatus",yt,dt.id,Zt],queryFn:o(oe=>en(oe,Le=>Jl(Le,dt.id)),
"queryFn"),enabled:jt,refetchInterval:jt&&ct&&_e?5e3:!1,refetchOnWindowFocus:ct&&_e,retry:!1}),W=ee.data?.game,{games:ue,shelf:ye,demo:Re,gameList:$e,catalogPick:bn,seedPlay:Ls}=uv({enabled:Be,showingGames:_===
"games",usingShelf:_==="games"||_==="build"||Ct,gamesProfile:yt,metadataScope:Zt,readMetadata:en,selectedId:dt.id});Yv({emulator:tn?dt.id:null,inline:nn?Ae:null,refetchBuild:ee.refetch,refetchShelf:ue.
refetch,isCurrentGateway:K});let zt=ye.isError?Ye(ye.error,"list your games"):null,js=$e.find(oe=>oe.id===dt.id),o1=ee.data?.code==="NO_GAME"&&!ee.isFetching&&!ee.isError,zc=fr&&(C||tn)&&o1,ea=zc||dt.
id===wt||!dt.id?Re:W?{...bn??js,...W}:bn??js??null,Bt=xv({frameRef:_e?Ie:null,target:xt,profile:yt,selection:dt,game:ea}),_u=Bt?null:ee.isError?Ye(ee.error,"read the game build"):zt;D(()=>{zc&&(He(oe=>({
id:null,reload:oe.reload})),Se(e,Pc,null))},[zc,dt.id]),D(()=>{ct&&Bt&&Vr(!0)},[ct,Bt?.id]),D(()=>{ct&&C&&Ne===null&&Wt("page")},[ct,C,Ne]),D(()=>()=>An("page"),[]);let{player:hr,opened:s1}=ds({id:Bt?.
id??null,reload:dt.reload,game:W,queryFn:ba(Bt?.id,()=>!!ea&&E()),enabled:(C||tn)&&Ln&&!!Bt&&_e,canRequest:Be&&!!ea,target:xt}),Iu=G(null),Uc=as(ee.isError?null:W,hr.data),i1=!!(_e&&Uc&&Po!==Uc),$c=C&&
!$&&(Ln||ct),zs=($c||tn)&&_e&&Bt&&hr.data?.url&&!hr.isError&&!hr.data.error?`${s1}:${hr.data.url}`:null,ta=!!($c||zs)&&_e&&ct,Du=nn||!C&&ta,_o=yr({ctx:e,frameKey:zs,frameRef:Ie,onAnnotate:o(oe=>ul(e,Bt,
oe,Me),"onAnnotate"),visible:ta&&!Ct}),a1=o(()=>ml(e,Bt,_o.snap,Me),"ask"),Wc=ee.isError?null:W,Ou=bl(Wc,Be&&ct&&_e),l1=Be&&ct&&_e&&Wc?.id===Bt?.id&&Ou&&!Ou.thumb?Wc?.id:null,c1=ta&&_o.frame.ready&&!_o.
frame.paused,d1=gv({ctx:e,frameKey:zs,frameRef:Ie,gameId:l1,playing:c1,snap:_o.snap,canUseBackend:Me}),qc={ctx:e,page:_,go:de,refresh:ve,refreshing:T,backend:x,doctor:w,gateway:v,status:S,viaProfile:k,
install:ae,pluginUpdate:ie,hardwareOn:j,setUpDevice:qe,buildSelection:d,buildPending:p,buildPlayer:u,retainingBuild:nn,changeBuildPending:y,selectBuild:b,games:ye,gameList:$e,libraryError:zt,gamesChanged:o(
()=>{s.invalidateQueries({queryKey:[U,"games"]})},"gamesChanged"),play:o(oe=>{Uo("page",()=>{Ls(oe),He(Le=>({id:oe,reload:Le.reload+1})),Se(e,Pc,oe)}),de("emulator")},"play"),player:{game:Bt,gameError:_u,
query:hr,focused:_o.focused,rebuilt:i1,capturesOpen:Jr,ask:a1,fullScreen:o(()=>{Iu.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>mr(Uc),"later"),reload:o(()=>He(oe=>({id:Bt.
id,reload:oe.reload+1})),"reload"),refresh:o(()=>{ve(),He(oe=>({id:oe.id,reload:oe.reload+1}))},"refresh"),toggleCaptures:o(()=>Lt(oe=>!oe),"toggleCaptures")}},Hc=!$&&(C||Du),Gu=C?null:a(Ev,{backend:x,
gateway:v,onRefresh:ve,refreshing:T,status:S},"off"),p1=Hc?a(cs.Provider,{value:{key:xt,actionsReady:Be,canUseBackend:Me},children:a(Hv,{page:R,shell:qc},_)},"page"):$?a(zp,{flow:r},"first-run"):Gu,Yc=$?
"cs-fr-pad":Hc?R.pad??null:null,Fu=C&&O&&!$?A.find(oe=>!oe.hardware&&!oe.complete):null,u1=Hc&&R.OverPlayer?a(R.OverPlayer,{shell:qc},"over"):null,Lu=$c||zs?_e?a(Ir,{ctx:e,frameKey:zs,frameRef:Ie,game:Bt,
gameError:_u,onLoad:d1,player:hr,ready:_o.frame.ready,stageRef:Iu,visible:ta,over:u1},"player"):ct?a(ls,{onBring:o(()=>Wt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(
Wu,{className:"h-full",style:{height:"100%"},children:f("div",{className:"cs-page","data-page":_,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?
"hidden":void 0,"--cs-hermes":`url("${pv.hermes}")`,"--cs-cart":ge?`url("${ge.cart}")`:void 0},children:[a(dc,{},"style"),!$&&a(Qv,{update:ie},"update-card"),!$&&a(Vv,{update:ie},"update-dialog"),a(n1,
{reset:Dt},"reset-run"),$?null:a(kv,{nav:{page:_,playing:!!(Lu&&Bt&&hr.data?.url)},onGo:o(oe=>{Fn(!1),de(oe)},"onGo"),onRefresh:ve,options:{open:Ct,toggle:o(()=>Fn(oe=>!oe),"toggle")},pages:P,update:ie,
viaProfile:k},"nav"),f("div",{className:["cs-pad",Yc,!$&&Ct?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(Bv,{ctx:e},"background"),!$&&Ct?a(qv,{ctx:e,onClose:o(()=>Fn(!1),"onClose"),studio:{
games:$e,read:en,ready:Be,scope:Zt,status:S.data,statusKey:N,steps:A,updateSetup:l,deviceSoftware:ur,reset:Dt}},To):null,Fu?a(Gp,{step:Fu,profile:S.data?.profile,signIn:gn},"repair"):null,p1,$?null:Lu,
!$&&Yc&&Qr&&ea&&R.BelowPlayer?a(R.BelowPlayer,{shell:qc,canMovePlayer:rn},"side"):null,!$&&Du?Gu:null,Yc?null:a(og,{ctx:e},"foot")]},"pad")]})})}o(LC,"StudioContents");var Ite={id:U,name:"hermretro",register(e){Vm(e),tv(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(cv,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Uu,data:{
path:Do},render:o(()=>a(r1,{ctx:e}),"render")},{id:"nav",area:Hu,order:60,data:{codicon:"game",label:"HermRetro",path:Do}},{id:"open",area:zu,data:{id:`${U}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>I.navigate(Do),"run")}}])}};export{Ite as default};
