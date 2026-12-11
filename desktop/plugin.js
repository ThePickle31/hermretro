/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Embeds provider logos (page/shared/art/providers/): each belongs to its company, is used only to name its
 * provider and is not covered by the MIT licence; its source is beside it in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 d4d6ac9861b82ce9598625e246f5950089f4ff095cbb644b7aa4a4ea841d7f6f
 * body: sha256 0fcc37ecc88b199af57af4273856f213ad7ac56d489fdbc2dd8a3e349a85bdf8
 */
var Vv=Object.defineProperty;var o=(e,t)=>Vv(e,"name",{value:t,configurable:!0});import{atom as he,Button as q,Codicon as z,CopyButton as ea,Dialog as Pt,DialogContent as Ot,DialogFooter as It,DialogHeader as xt,DialogTitle as yt,host as I,Input as ta,ListRow as cm,MessageTextContent as zs,
PALETTE_AREA as dm,randomUuid as eo,ROUTES_AREA as pm,SandboxedFrame as um,ScrollArea as mm,SegmentedControl as fm,SIDEBAR_NAV_AREA as hm,Tip as At,useQuery as ye,useQueryClient as Te,useTheme as gm,useValue as $}from"@hermes/plugin-sdk";
import{createContext as Yt,memo as br,useCallback as be,useContext as Fe,useEffect as D,useId as Po,useLayoutEffect as ge,useMemo as le,useRef as G,useState as R,useSyncExternalStore as bm}from"react";
import{jsx as a,jsxs as m}from"react/jsx-runtime";var j="hermretro",Oo="/hermretro",Et="demo",na={id:Et,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},we="hermretro",xm=`hermes plugins enable ${j}`,Io=`/settings?tab=plugins&agent=${j}&profi\
le=${we}`,ra="/settings?tab=providers",Do=`/capabilities?tab=plugins&plugin=${j}`,re="HermRetro";var fe=Object.freeze({asset:`plugin.${j}.asset`,asset_info:`plugin.${j}.asset_info`,asset_restore:`plugin.${j}.asset_restore`,assets:`plugin.${j}.assets`,benchmark:`plugin.${j}.benchmark`,benchmark_batch_delete:`\
plugin.${j}.benchmark_batch_delete`,benchmark_compare:`plugin.${j}.benchmark_compare`,benchmark_cover:`plugin.${j}.benchmark_cover`,benchmark_export:`plugin.${j}.benchmark_export`,benchmark_keep:`plug\
in.${j}.benchmark_keep`,benchmark_lineup_delete:`plugin.${j}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${j}.benchmark_lineup_save`,benchmark_play:`plugin.${j}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${j}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${j}.benchmark_prompt_save`,benchmark_rate:`plugin.${j}.benchmark_rate`,benchmark_run:`plugin.${j}.benchmark_run`,benchmark_run_start:`\
plugin.${j}.benchmark_run_start`,benchmark_run_stop:`plugin.${j}.benchmark_run_stop`,benchmark_runs:`plugin.${j}.benchmark_runs`,benchmark_setup_save:`plugin.${j}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${j}.benchmark_timeline`,benchmark_transcript:`plugin.${j}.benchmark_transcript`,build:`plugin.${j}.build`,build_restore:`plugin.${j}.build_restore`,builds:`plugin.${j}.builds`,capture_image:`p\
lugin.${j}.capture_image`,captures:`plugin.${j}.captures`,device_install:`plugin.${j}.device_install`,doctor:`plugin.${j}.doctor`,first_run:`plugin.${j}.first_run`,game_build_status:`plugin.${j}.game_\
build_status`,game_delete:`plugin.${j}.game_delete`,game_go_back:`plugin.${j}.game_go_back`,game_image:`plugin.${j}.game_image`,game_inspect:`plugin.${j}.game_inspect`,game_install:`plugin.${j}.game_i\
nstall`,game_jobs:`plugin.${j}.game_jobs`,game_thumb:`plugin.${j}.game_thumb`,game_update:`plugin.${j}.game_update`,game_updates:`plugin.${j}.game_updates`,games:`plugin.${j}.games`,install:`plugin.${j}\
.install`,player:`plugin.${j}.player`,plugin_setting:`plugin.${j}.plugin_setting`,presentations:`plugin.${j}.presentations`,releases:`plugin.${j}.releases`,remove_tools:`plugin.${j}.remove_tools`,reset:`\
plugin.${j}.reset`,reset_plan:`plugin.${j}.reset_plan`,skins_folder:`plugin.${j}.skins_folder`,status:`plugin.${j}.status`,studio_claude_sign_in:`plugin.${j}.studio_claude_sign_in`,studio_profile:`plu\
gin.${j}.studio_profile`}),ym=fe.asset,Am=fe.asset_info,oa=fe.asset_restore,wm=fe.assets,vm=fe.benchmark,km=fe.benchmark_batch_delete,Em=fe.benchmark_compare,Sm=fe.benchmark_cover,Km=fe.benchmark_export,
Nm=fe.benchmark_keep,Cm=fe.benchmark_lineup_delete,Bm=fe.benchmark_lineup_save,Rm=fe.benchmark_play,Mm=fe.benchmark_prompt_delete,Tm=fe.benchmark_prompt_save,Pm=fe.benchmark_rate,Om=fe.benchmark_run,sa=fe.
benchmark_run_start,Im=fe.benchmark_run_stop,Dm=fe.benchmark_runs,Um=fe.benchmark_setup_save,Gm=fe.benchmark_timeline,jc=fe.benchmark_transcript,qm=fe.build,zm=fe.build_restore,Fm=fe.builds,Wm=fe.capture_image,
jm=fe.captures,Lm=fe.device_install,Fs=fe.doctor,jn=fe.first_run,Hm=fe.game_build_status,Ws=fe.game_delete,Ym=fe.game_go_back,Vm=fe.game_image,Qm=fe.game_inspect,Xm=fe.game_install,Zm=fe.game_jobs,Jm=fe.
game_thumb,Lc=fe.game_update,_m=fe.game_updates,$m=fe.games,Ln=fe.install,Hn=fe.player,ef=fe.plugin_setting,ia=fe.presentations,tf=fe.releases,js=fe.remove_tools,nf=fe.reset,Hc=fe.reset_plan,rf=fe.skins_folder,
St=fe.status,of=fe.studio_claude_sign_in,aa=fe.studio_profile;var to,Qv=0,la,Vt=he(0),Uo=new Map,Yn=new Map;function sf(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(sf,"newDiscovery");function Go(){try{return I.state.
profile?.get?.()??null}catch{return null}}o(Go,"activeProfile");var qo=o(()=>I.activeConnectionId?.()??I.state.connectionId?.get()??null,"ambientConnection");function Pe(){let e=qo(),t=Go();if(to?.connectionId!==
e||to?.profile!==t){let n=to,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?Uo.set(n.key,s):Uo.delete(n.key)}to={connectionId:e,profile:t,
key:r,id:++Qv,stamp:Symbol(),discovery:sf(Uo.get(r))},n&&la?.(n)}return to}o(Pe,"routingVisit");var pa={get:Pe,listen(e){let t=I.state.connectionId?.listen?.(e),n=I.state.profile?.listen?.(e);return()=>{
t?.(),n?.()}}};function af(e,t){la=t;let n=I.state.connectionId?.listen?.(Pe),r=I.state.profile?.listen?.(Pe);e.onDispose?.(()=>{n?.(),r?.();let s=to;to=void 0,la=void 0,Uo.clear();for(let{pending:i}of Yn.
values())for(let l of i)l();Yn.clear(),s&&t(s)})}o(af,"watchRouting");var lt=o(()=>Pe().discovery,"currentRouting");function lf({owner:e=Pe(),rescan:t=!1}={}){if(e!==Pe())return null;let{ambientStudio:n,
scannedAt:r}=e.discovery;return e.discovery=sf(null,t?0:r,n),la?.(e),e.discovery}o(lf,"forgetRoute");var Yc=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),ca=o((e,t)=>Yc(t?.connectionId??e.connectionId,
Le(t)??e.profile),"targetRouteKey"),da=o((e,t)=>(Yn.get(e)?.deletedAt??0)>t,"deletedAfter"),yn=o((e,t,n=0)=>!da(ca(e,t),n),"routeStillPresent");async function Vc(e,t,n={},r,s=Vt.get()){let i=ca(e,t),l=o(
()=>!da(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Yn.get(i)??{deletedAt:0,pending:new Set};Yn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.add(p);let u;
try{let h=t?I.requestProfile(t,St,n,r):I.request(St,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Yn.get(i)===c&&Yn.delete(i)}return{
data:u,stillPresent:l,revision:s}}o(Vc,"readRouteStatus");function cf(e,t){let n=Pe(),r=Yc(t?.connectionId??e.connectionId,Le(t)??we),s=Yn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=Vt.get()+1,
Yn.set(r,s);let i=o((c,d)=>c?.route&&Yc(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Uo)i(d)&&Uo.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=
0;for(let c of s.pending)c();Vt.set(s.deletedAt)}o(cf,"forgetDeletedStudio");var xn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. \
Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function ft(){let{selection:e,ambientStudio:t}=lt();return e?.profile===we?e:t||Go()===we?{route:null,profile:null}:null}o(ft,"studi\
oTarget");var df=3e4;function Le(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}o(Le,"routeProfile");async function Xv(e,t){if(typeof I.profileRoutes!="function"||typeof I.requestProfile!=
"function")return[];let n=await I.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(s=>+(Le(s)===we)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(
i)-r(s))}o(Xv,"profileRoutes");async function*pf(e,t,n){let r=Vt.get(),s=new Set;for(;t();){let i=Vt.get(),l=await Xv(e,t),c=n?l.filter(d=>Le(d)===we):l.filter(d=>(d?.profile??Le(d))!==e.profile||e.connectionId&&
d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;let p=ca(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await Vc(e,d,{},void 0,r),f=n?u?.ok&&u.profile?.is_studio:
u&&typeof u=="object"&&"ok"in u;h()&&f&&(yield{data:u,route:d,profile:Le(d),stillPresent:h,revision:r})}catch{}if(n&&!da(p,r))return}}if(!c.some(d=>da(ca(e,d),i)))return}}o(pf,"probeRoutes");async function Qc(e){
let{value:t}=await e.next();if(!t)return null;let n;return{...t,resume:o(()=>n??=Qc(e),"resume")}}o(Qc,"nextCandidate");function uf(e,t){return Qc(pf(e,t,!1))}o(uf,"findRoute");function mf(e,t){return Qc(
pf(e,t,!0))}o(mf,"readStudioRoute");var fa=Yt(()=>!0);function pe(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(pe,"describeRequestError");var ff=he(
null);function gf(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Go(),connectionId:qo()}}o(gf,"backendTarget");async function Xc(e,t,n,r,s=null,i=null){let l=gf(
s,i);return t===St?{...await Vc(e,s,n,r),profile:i,target:l}:{data:s?await I.requestProfile(s,t,n,r):await I.request(t,n,r),profile:i,target:l}}o(Xc,"requestBackend");function Dt(e,t={},n){let r=Pe(),
s=r.discovery;return bf(r,s,()=>lt()===s,e,t,n)}o(Dt,"callBackend");function hf(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(hf,"keepFallbackProbe");async function Zv(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<df)return;t.scannedAt=Date.now(),hf(t,uf(e,()=>lt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
hf(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(Zv,"discoverFallback");async function bf(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
we)try{return await Xc(e,r,s,i,l.route,l.profile)}catch(d){if(!pe(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Xc(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===St&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!pe(d).notLoaded||!n()||!t.selection?.route&&(await Zv(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await Xc(e,r,s,i,p.route,p.profile)}catch(u){throw pe(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(bf,"callDiscoveredBackend");async function Jv(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await bf(e,t,n,St,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==we){
let p=t.adoption??={first:mf(e,()=>lt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==we&&(t.scan=null,t.selection={route:u.route,profile:we}),t.selection.route===u.route))return{data:{...u.data,via_profile:we,doctorTarget:gf(u.
route,we)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(Jv,"fetchStatus");var An=[j,"status"],
no=[j,"doctor"],ua;function Zc(e,t){return!t?.doctorTarget||yn(e,t.doctorTarget.route,t.routeRevision)}o(Zc,"statusTargetPresent");function Jc(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&
t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Jc,"statusMatchesSelection");function xf(e){
af(e,n=>{ua?.cancelQueries({queryKey:An,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})});let t=Vt.listen(()=>{ua?.invalidateQueries({queryKey:An,predicate:o(({queryKey:n,
state:r})=>!Zc({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})});e.onDispose?.(()=>{t(),ua=void 0})}o(xf,"startBackend");function ma({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(ma,"cancelQuery");async function _v(e,t,n){let r=Pe();if(r.profile!==t||r.connectionId!==n)return ma(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>lt()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await Jv(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?{...d.data,routeVisit:r.stamp,routeRevision:d.revision}:d.data}return null}o(_v,"fetchStatusForQuery");async function Ls(e,t,n){if(!t())return ma(e),null;try{let r=await n();return t()?
r:null}finally{t()||ma(e)}}o(Ls,"fetchWhileCurrent");async function $v(e,t){if(e?.route)return I.requestProfile(e.route,Fs,{},6e4);if(!e)throw new Error("The toolchain profile is unavailable.");return Ls(
t,()=>e.profile===Go()&&e.connectionId===qo(),()=>I.request(Fs,{},6e4))}o($v,"fetchDoctor");function _c(e,t=Go()){let n=e?.doctorTarget;return{queryKey:[...no,n?.profile??e?.via_profile??e?.profile?.name??
t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>$v(n,r),"queryFn"),staleTime:o(r=>r.state.status==="success"&&r.state.data?.ok&&r.state.data.missing_required?.
length===0?6e4:0,"staleTime"),retry:!1}}o(_c,"doctorQueryOptions");function e1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),"settled"),s=e.getQueryCache().findAll({queryKey:An}).
filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(e1,"lastStatus");function yf({fast:e,pollDoctor:t,enabled:n=!0}){let r=Te();
D(()=>{ua=r},[r]);let s=$(I.state.gateway);$(I.state.connectionId??ff),$(I.state.profile??ff),$(Vt);let i=Pe(),{connectionId:l,profile:c}=i,d=$(I.state.focusedSessionId),p=s==="open",u=o(()=>i===Pe(),
"isCurrentGateway"),h=[...An,d??null,c,l],f=ye({queryKey:h,queryFn:o(k=>_v(k,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,placeholderData:o(()=>e1(r,c,l),"placeholderData"),retry:!1}),
g=f.data,b=!!g?.ok,A=g?.doctorTarget,x=o(()=>u()&&n&&p&&b&&!f.isError&&Zc(i,g)&&(!A||Jc(i,A)&&(g.routeVisit===i.stamp||!!A.route)),"canOpenPlayer"),w=!!(A&&Zc(i,g)&&(A.route||A.connectionId===l&&A.profile===
c)),y=ye({..._c(f.data,c),enabled:n&&p&&b&&!f.isError&&w,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),K="checking";return p?f.isError?K=pe(f.error).notLoaded?"unavailable":
"failed":f.data&&!f.data.ok?K="error":b&&(K="ok"):K="offline",{backend:K,canOpenPlayer:x,connected:p,doctor:y,gateway:s,isCurrentGateway:u,status:f,statusKey:h}}o(yf,"useBackend");async function wt(e,t={},n){
let r=lt().selection?.route;return r?I.requestProfile(r,e,t,n):I.request(e,t,n)}o(wt,"callStudio");function ha(e,t){let n=Pe();return r=>n!==Pe()||!t()?(ma(r),null):wt(Hn,{id:e},3e4)}o(ha,"studioPlaye\
rRequest");async function $c(e=wt,{catalog:t=!1}={}){let n=await e($m,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.games))throw new Error(n?.error||"The games list could not\
 be read.");return n}o($c,"readGamesShelf");async function De(e,t={},n){let r=ft();if(!r)throw new xn;return r.route?I.requestProfile(r.route,e,t,n):I.request(e,t,n)}o(De,"callStudioOnly");function Ve(e,t){
let{message:n,notLoaded:r}=pe(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}o(Ve,"studioError");function We(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(We,"stored");function Ee(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Ee,"remember");function t1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(t1,"createEv\
ents");var Hs=t1(),zo=o((e,t)=>Hs.on(e,t),"on"),Vn=o((e,t)=>Hs.emit(e,t),"emit");var Ys=null;function Af(e){return Ys=e,()=>{Ys===e&&(Ys=null)}}o(Af,"lendGo");async function td(e,t){try{return await I.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(td,"insertText");
async function n1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await td(t,n))return!0}return!1}o(n1,"insertWhenMount\
ed");function ga(e,t){return{target:{profile:e?we:null,chatRoute:e},canUseBackend:t}}o(ga,"studioChat");var ed=o(()=>I.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function nd(e,t,{
fresh:n=!1,target:r=ft(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);I.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await td(null,t)){ed();return}if(!s())return;
let c=I.state.focusedSessionId.get();if(c&&await td(c,t)){ed();return}}if(!s())return;if(typeof I.newChat=="function")try{if(await(i?I.newChat(r.chatRoute??i):I.newChat()),await n1(e,"new",t,s)){ed();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);I.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(nd,"sendPromptToChat");var Kt=o(e=>!!e&&e.id!==Et&&e.source!==!0,"chatless");function wn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
Et)return n?nd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Kt(t)){if(n&&Vn("games.chatPromptRequested",{game:t,prompt:n}),Ys){Ys("build",t.id);return}Ee(e,"page","build")&&Ee(e,"buildSelected",t.id),I.
navigate(Oo)}}}o(wn,"openGameChat");var wf=`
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
`;var vf=`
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
`;var kf=`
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
`;var Ef=`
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
`;var rd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},J="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Qe="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var Sf="96px",Kf=`
/* --cs-at-ground comes from the platformer background */
.cs-b-attract > .cs-b-shelf, .cs-b-attract > .cs-b-shelf-probe { position: absolute; }
.cs-b-shelf-probe { height: 0; width: 0; }
.cs-b-attract { --cs-b-cap: 38px; }
/* the cartridges' bottoms on the ground's top; their captions hang below it, over the ground, at a fixed height */
.cs-b-shelf { align-items: flex-end; bottom: calc(var(--cs-at-ground, ${Sf}) - var(--cs-b-cap)); display: flex; gap: 26px; left: 50%; pointer-events: none; transform: translateX(-50%); }
.cs-b-attract:has(> .cs-b-shelf) .cs-b-new { padding-bottom: calc(var(--cs-at-ground, ${Sf}) + 140px); }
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
(--ui-text-tertiary)); border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: grid; font: 700 18px ${J}; justify-content: center; width: 100px; }
.cs-b-shelf-more:hover, .cs-b-shelf-more:focus-visible { border-color: var(--ui-accent); color: var(--ui-accent); }
.cs-b-shelf-more:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 4px; }
`;function ba(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(ba,"backgroundOf");var r1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,o1=/^#[0-9a-f]{6}$/i;var xr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Vs=o(e=>typeof e=="string"&&e.length<=4e6&&r1.test(e)?e:"","cleanImage"),Nf=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&o1.test(t)):null,"cleanColors");function Cf(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[xr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:xr(
n,600)]))}o(Cf,"cleanMetadata");function s1(e,t){let n=Nf(e?.colors),r=Nf(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:xr(e?.id,200),name:xr(e?.name,120),role:xr(e?.role,40),
metadata:Cf(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Vs(e?.image)}}o(s1,"cleanMark");var od=o(e=>Array.isArray(e)?e.slice(0,20).map(s1).filter(t=>t.id):[],"cleanMarks");function Bf(e){
return{target:{name:xr(e?.target?.name,120),role:xr(e?.target?.role,40),metadata:Cf(e?.target?.metadata)},note:xr(e?.note,2e3),image:Vs(e?.image)}}o(Bf,"cleanNote");var ct=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take"}),on=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks-taken"}),cB=Object.freeze(["full","screen",
"device"]),dB=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),sd=160,Rf=144,Mf=850/1440,Tf=.621177;var a1=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","z","Z","x","X","Enter","p","P"]),l1="input, textarea, select, [contenteditable]",c1="button, a[href], [role=button], [role=tab], [role=r\
adio], [role=menuitem], [role=menuitemradio]",d1="[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",Pf=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),p1=2500;function u1(e){
let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||"#3d7bff",background:ba(e.parentElement,getComputedStyle).css,ink:t.color}}o(u1,"appColours");function m1({accent:e,background:t,
ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cgv-background:${t}!important;--cgv-ink:${n}!important}`}o(m1,"themeCss");function id(e){let t=e.target;return!a1.has(e.key)||e.metaKey||
e.ctrlKey||e.altKey||t?.closest?.(l1)?!1:e.key==="Enter"?!t?.closest?.(c1):!e.key.startsWith("Arrow")||!t?.closest?.(d1)}o(id,"forwardsGameKey");function yr({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,
scopeRef:s=null,frameKey:i=null}){let[l,c]=R(!1),[d,p]=R(Pf),[u,h]=R([]),f=G(new Map),g=G(0),b=G({}),A=G(!s),x=G(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let w=be(C=>{try{t.current?.contentWindow?.
postMessage(C,"*")}catch{}},[]),y=be((C,T={})=>w({cs:"cmd",...T,type:C}),[]),K=be(()=>y(b.current.visible?ct.RELEASE:ct.HOLD),[]),k=G(""),E=be(C=>{let T=t.current?m1(u1(t.current)):"";T&&!(C&&T===k.current)&&
(k.current=T,y(ct.THEME,{css:T}))},[]),N=be(()=>{for(let[C,T]of x.current)y(ct.KEY,{key:C,code:T,down:!1});x.current.clear()},[]),B=be(()=>{p(Pf),h([]),x.current.clear();for(let C of f.current.values())
C();f.current.clear()},[]);D(B,[i,B]),D(()=>{if(!s)return;let C=o(T=>{A.current=!!(s.current&&T.target&&s.current.contains(T.target)),A.current||N()},"arm");return window.addEventListener("pointerdown",
C,!0),window.addEventListener("focusin",C,!0),()=>{window.removeEventListener("pointerdown",C,!0),window.removeEventListener("focusin",C,!0)}},[]);let M=be((C,T,O=p1)=>new Promise(U=>{let F=++g.current;
f.current.set(F,(V=T)=>U(V)),y(C,{id:F}),e.setTimeout(()=>{f.current.has(F)&&(f.current.delete(F),U(T))},O)}),[]);D(()=>{let C=o((U,F)=>{let V=f.current.get(U);V&&(f.current.delete(U),V(F))},"answer"),
T={[on.LISTENING]:()=>{B(),K(),E(!1)},[on.FOCUS]:U=>c(!!U.value),[on.SNAP]:U=>C(U.id,Vs(U.url)),[on.STATE]:U=>{E(!1),p({key:b.current.frameKey,ready:!0,paused:!!U.paused,muted:!!U.muted,annotating:!!U.
annotating,recording:!!U.recording})},[on.MARKS]:U=>h(od(U.marks)),[on.TAKEN]:U=>C(U.id,{image:Vs(U.image),marks:od(U.marks)}),[on.NOTE]:U=>{b.current.onAnnotate?.(Bf(U))},[on.LOG]:U=>U.level==="error"&&
console.warn("[Chromatic player]",String(U.text??"").slice(0,500))},O=o(U=>{let F=t.current,V=U.data;F&&U.source===F.contentWindow&&V&&typeof V=="object"&&T[V.cs]?.(V)},"onMessage");return window.addEventListener(
"message",O),()=>window.removeEventListener("message",O)},[]),D(()=>{if(!n)return;let C=o(T=>{let O=T.type==="keydown";if(!O&&x.current.has(T.key)){x.current.delete(T.key),y(ct.KEY,{key:T.key,code:T.code,
down:!1});return}!t.current||!A.current||!id(T)||(T.preventDefault(),T.repeat||(O&&x.current.set(T.key,T.code),y(ct.KEY,{key:T.key,code:T.code,down:O})))},"forward");return window.addEventListener("ke\
ydown",C),window.addEventListener("keyup",C),window.addEventListener("blur",N),()=>{window.removeEventListener("keydown",C),window.removeEventListener("keyup",C),window.removeEventListener("blur",N),N()}},
[n]),D(()=>{if(typeof MutationObserver!="function")return;let C=new MutationObserver(()=>E(!0));return C.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-m\
ode","data-hermes-theme"]}),()=>C.disconnect()},[]),D(K,[n,i]);let v=be(C=>y(ct.PRESS,{action:C}),[]),S=be(()=>M(ct.SNAP,""),[]),P=be(()=>M(ct.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.
ready&&d.key===i,press:v},marks:u,snap:S,send:y,press:v,takeMarks:P}}o(yr,"usePlayerBridge");var ad=he(!1);function Nt(){return!!ad.get()}o(Nt,"isUpdating");function xa(){return!!$(ad)}o(xa,"useUpdating");function sn(e){ad.set(!!e)}o(sn,"setUpdating");var an="hermretro is updating. You can st\
art again in a moment.";var Ar=o(e=>e.key??e.path,"attachmentKey");function ld(e,t){let n=new Set(e.map(Ar));return[...e,...t.filter(r=>!n.has(Ar(r)))]}o(ld,"mergeAttachments");var Of=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var Qs="chromatic_present_game",ro="chromatic_rom_build",If=new Set([ro,"chromatic_web_preview"]),ya="chromatic_build_report",wr="delegate_task";var Aa=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],dd="async_delegation_complete",f1=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ue=o(e=>typeof e=="string"?e:"","text"),ln=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Qn=o((e,t=220)=>{let n=Ue(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Xs(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Xs,"helperStatus");var Uf=o(e=>e.status!=="working","settled");function h1(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(h1,"withTail");
function g1(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(g1,"activityOf");function Gf(e={},t,n=Date.now()){let r=t.payload??{},s=Ue(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Uf(i))return e;let c=t.type==="subagent.complete",d=c?Xs(Ue(r.status),!0):
"working",p=t.type==="subagent.tool"&&Ue(r.tool_name)?{name:r.tool_name,text:Qn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Qn(r.text)?{text:Qn(r.
text)}:null,h=ln(r.duration_seconds),f={id:s,parentId:Ue(r.parent_id)||i?.parentId||null,depth:ln(r.depth)??i?.depth??1,goal:Ue(r.goal)||i?.goal||"",model:Ue(r.model)||i?.model||null,delegationId:Ue(r.
delegation_id)||i?.delegationId||null,childSession:Ue(r.child_session_id)||i?.childSession||null,taskIndex:ln(r.task_index)??i?.taskIndex??0,taskCount:ln(r.task_count)??i?.taskCount??1,status:d,activity:g1(
i?.activity??null,t.type,p,u),tail:p?h1(i?.tail??[],p):i?.tail??[],summary:c&&Qn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:f},b=Object.keys(
g);for(let A of b.slice(0,Math.max(0,b.length-60)))delete g[A];return g}o(Gf,"reduceHelpers");function qf(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Ue(s?.subagent_id),l=r[i];
if(!i||l&&Uf(l))continue;let c=Xs(Ue(s.status)),d=ln(s.started_at),p=Ue(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Ue(s.parent_id)||l?.parentId||null,depth:ln(s.depth)??l?.depth??1,goal:Ue(s.goal)||l?.goal||"",model:Ue(s.model)||l?.model||null,delegationId:Ue(s.delegation_id)||l?.delegationId||null,childSession:Ue(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(qf,"rosterHelpers");function Df(e,t){return{
index:ln(e.task_index)??t,status:Xs(Ue(e.status)||(e.error?"failed":"completed"),!0),summary:Qn(e.summary||e.error,400)||null,duration:ln(e.duration_seconds),subagentId:Ue(e.subagent_id)||null,model:Ue(
e.model)||null}}o(Df,"outcomeOf");var cd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function zf(e){if(!e||typeof e!="object")return null;let t=cd(e.results),n=Ue(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Qn(d,400)):[],s=cd(e.refused).map(Df),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ue(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:cd(e.units).
map(d=>({delegationId:Ue(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>ln(p)!=null):[]})),results:t.map(Df)}}o(zf,"delegationOf");var b1={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},x1=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,y1=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function A1(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(A1,"metadataOf");function w1(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(y1)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Xs(l[2],!0),summary:Qn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Xs(t,!0),summary:Qn(
r,400)||null,duration:s?Number(s):null}]:[]}o(w1,"noticeTasks");function wa(e){return e?.display_kind?e.display_kind===dd:f1.test(Ue(e?.text??e?.content))}o(wa,"isHelperNotice");function va(e,t=Ue(e?.
text)||Ue(e?.content)){let n=A1(e),r=Ue(e?.display_text)||Ue(n.display_text),s=x1.exec(r.trim()),i=w1(t),l=ln(n.task_count)??(i.length||1),d=(ln(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?b1[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Ue(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Qn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(va,"helperNotice");function ka(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(ka,"noticesOf");function Ea(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Ea,"noticedTask");var v1=new Set(["added","changed","removed"]),k1=new Set(["passed","failed","not run","blocked","needs review"]),E1=100,S1=9,K1=160,vn=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Zs=o((e,t,n)=>Array.isArray(e)?e.map(r=>vn(r,n)).filter(Boolean).slice(0,t):[],"lines");function pd(e,t,n=null){let r=vn(e,K1);return r?{reason:r,notVerified:Zs(t,8,300),notCurrent:vn(n,300)}:null}
o(pd,"normalizeUnfinished");function ud(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(ud,"mergeUnfinished");function md(e){if(!e||typeof e!="object")return null;let t=vn(e.title,60),n=vn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:vn(s?.id,S1),text:vn(s?.text,100),result:k1.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,E1);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:v1.has(s?.kind)?s.kind:"changed",text:vn(s?.text,140),asset:vn(s?.asset,4096)})).filter(s=>s.text).slice(0,8),tested:Zs(e.tested,6,100),untested:Zs(e.untested,6,100),checks:r,difficulty:vn(e.difficulty,
240),notes:Zs(e.notes,3,200),suggestions:Zs(e.suggestions,4,60),unfinished:pd(e.unfinished,e.notVerified)}}o(md,"normalizeReport");var Js=o(e=>`${e.id} · ${e.text}`,"checkLine");function Ff(e){let t=e?.
checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Js)],failed:t.filter(r=>r.result==="failed").map(Js),untested:[...e?.untested??[],...t.
filter(r=>!n.has(r.result)).map(r=>`${Js(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Ff,"reportLines");var Fo=o((e,t)=>String(e??"")===ya?md(t):null,"reportOf");function cn(e){if(e&&typeof e=="object")return e._multimodal?cn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(cn,"toolResultObject");function jf(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(jf,"toolBuildRef");function Lf(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Lf,"jsonValue");function Wf(e){let t=Lf(e);return t&&typeof t=="object"?t:null}o(Wf,"callArgs");function Qt(e,t,n){let r=Wf(n);if(t==="to\
ol_call"){let s=Lf(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Wf(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(Qt,"unwrapCalls");function Sa(e){let t=cn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Sa,"toolFailed");function N1(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(N1,
"engineError");var C1=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],B1=16;function oo(e){
if(!e||typeof e!="object")return null;let t={};for(let n of C1){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,B1).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(oo,"stepArgs");function Ka(e,t,n=!0){let r=cn(t),s=n&&e===ro?jf(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===ya&&i.ok===!0?md(i.report):null,
u=String(e??"")===Qs&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),f=String(e??"")===wr?zf(i):null;return{error:(c(i.error)??N1(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?pd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...f?{helpers:f}:{}}}o(Ka,"stepInfo");function Xn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Xn,"withInfo");var Na=he(null),Wo=he({});function Yf({gameId:e,...t}){Wo.set({...Wo.get(),[e]:t})}o(Yf,"notePresented");var fd=o(()=>Na.get(),"buildShowing"),vr=he({});function jo(e,t){let n=vr.get();vr.set({...n,[e]:{
seq:(n[e]?.seq??0)+1,text:t}})}o(jo,"injectBuildDraft");var Ke=he({}),Ca=o(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),kr=he(new Set),Xt=new Map,_s=o(e=>Xt.
has(e),"isBuildSession"),Hf=new Map,Vf=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating",
"tool.start","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...Aa],Lo=he(null),Ba=o((e,{key:t,id:n,
origin:r})=>Lo.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Ra=o(()=>Lo.set(null),"closeHelperPanel"),Qf=o(()=>typeof eo=="function"?eo():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.
random().toString(16).slice(2)}`,"newId");async function hd(){let e=ft()?.route;if(!e||typeof I.retainProfile!="function")return;let t=Le(e)??"default";if(!Hf.has(t))try{Hf.set(t,await I.retainProfile(
e,{spawnPriority:"foreground"}))}catch(n){console.warn("[hermretro] could not keep the studio profile connection open:",pe(n).message)}}o(hd,"retainChatRoute");async function je(e,t={},n){let r=ft();if(!r)
throw new xn;let{route:s}=r;return s?I.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):I.request(e,t,n)}o(je,"chatRequest");function Xf(e=[]){let t=new Set(e);for(let[n,r]of Xt)t.has(r)&&Xt.delete(
n);for(let n of t)Ke.get()[n]&&ve(n,r=>({...r,runtime:null,opening:!1,busy:!1,missing:!0,deleted:!0}))}o(Xf,"forgetDeletedChats");function ve(e,t){let n=Ke.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ke.set({...n,[e]:s})}o(ve,"patchChat");var gd=new Set(["openai-codex","openai-api"]),Ho=o((e,t)=>gd.has(e)&&t?.fast===!0,"hasFastMode"),Ma=o((e,t)=>({model:t.model,provider:t.provider,...e&&!Ho(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e"),Zf=new Map;async function Ta(e,t){let n=Ke.get()[e];return n?.runtime?(ve(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Zn(e)):{ok:!1}}o(Ta,"pickBuildModel");async function Zn(e,{
confirmed:t=!1}={}){let n=Ke.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};ve(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await je("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return ve(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};ve(e,c=>Xn(c,{model:r.model,provider:r.provider}))}r.effort&&(await je("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),ve(e,l=>Xn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await je("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),ve(e,l=>Xn(l,{fast:s}))),ve(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Ke.get()[e];return i?.heldPick&&!i.busy&&Zn(e),{ok:!0}}catch(s){
let{message:i}=pe(s);return Zf.set(e,Date.now()),ve(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),I.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(Zn,"applyB\
uildPick");async function Jf(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ke.get()[e];if((Zf.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await Zn(e)}return{ok:!0}}o(Jf,"settleBuildPick");function _f(e){ve(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(_f,"cancelBuildPick");var R1=200;function M1(e){let t=ka(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===wr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Ea(t,
s,i)))}))}o(M1,"helpersMayRun");async function $f(e){let t=Ke.get()[e];if(!(!t?.runtime||!M1(t.items??[])))try{let n=await je("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&ve(e,
r=>({...r,helpers:qf(r.helpers,n.subagents)}))}catch{}}o($f,"refreshHelpers");async function Pa(e,t){let n=Ke.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>je("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>pe(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&I.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(Pa,"stopHelpers");async function eh(e,t,n=null){let r=Ke.get()[e]?.runtime;return r?je("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:R1,...n?{cursor:n}:{}}):
null}o(eh,"readHelperTranscript");var T1=new Set(["signature","projection","data","type"]);function bd(e,t){if(Array.isArray(e))e.forEach(n=>bd(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))T1.has(n)||bd(r,t)}}o(bd,"nestedReasoning");function P1(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),bd(s,r);return n.join(`

`)}o(P1,"detailsText");function th(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(th,"displayRows");function nh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??P1(n?.reasoning_details)}o(nh,"storedThough\
t");function xd(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(xd,"settledThoughts");function rh(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(rh,"thoughtBeforeWords");function O1(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(O1,"messageText");function I1(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(I1,"matchingStep");function Jn(e,t=!1,n=null,r=!1,s=!1){let i=[],l=th(n),c=new Map,d=!1,p=null,u=0,h=0,f=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(w=>w.kind==="user"&&!w.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),A=o((x,w,y,K,k)=>{let E={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:oo(x.args),report:Fo(x.name,x.args),state:x.name===ro?"unknown":"done",startedAt:w},N=i[i.length-1];return r&&Object.assign(E,{sent:x.args,call:`${K}:${y}`,member:k}),N?.kind==="to\
ols"?N.tools.push(E):i.push({kind:"tools",tools:[E]}),E},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let w=O1(x),y=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,K=y===null?null:y*1e3;if(x.role==="user"){if(!w.trim())continue;if(wa({...x,text:w})){let E=va(x,w);b(),i.push({kind:"user",text:E.title,at:K,notice:E});continue}let k=x.display_kind===
"steer";k||b(),i.push({kind:"user",text:w,at:K,followup:k})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:K,took:K&&f?(K-f)/1e3:null});let k=nh(x,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:K}),w.trim()&&i.push({kind:"assistant",open:!1,text:w,at:K});for(let E of Array.isArray(x.tool_calls)?x.tool_calls:[]){let N=E?.id??null,B=E?.function?.name??E?.name,M=g?.get(
N)??0,v=Qt(N,B,E?.function?.arguments??E?.args).map((S,P)=>A(S,K,N,M,P));g?.set(N,M+1),N&&c.set(N,{name:B,steps:v,finished:new Set})}}else if(x.role==="tool"){d=!0;let k=x.tool_call_id??null,E=x.name??
x.tool_name,N=c.get(k),B=Qt(k,E,x.args),M=w||x.content,v=cn(M),S=Sa({result:v}),P=B.length===1&&(!N||N.steps.length===1),C=N?.name==="tool_call"&&B.length===1&&["tool_call","tool"].includes(B[0].name),
T;C&&(P||S)?T=N.steps.filter(O=>!N.finished.has(O)):T=B.map((O,U)=>{let F=I1(N,O,U,B.length)??A(O,K,k,(g?.get(k)??0)-1);return F.args=F.args??oo(O.args),r&&(F.sent=F.sent??O.args),F});for(let O of T)O.
finishedAt=K,K&&O.startedAt&&(O.duration=Math.max(0,(K-O.startedAt)/1e3)),P&&typeof k=="string"&&y!==null&&(O.resultCall={id:k,timestamp:y}),M&&(r&&(O.returned=M),O.info=Ka(O.name,M,P)??O.info,S?O.state=
"failed":O.state==="unknown"&&(O.info?.buildRef||v?.ok===!0||v?.structuredContent?.success===!0)&&(O.state="done")),N?.steps.includes(O)&&N.finished.add(O);N&&(C||N.finished.size===N.steps.length)&&c.
delete(k)}K&&(p=K),s&&(f=K)}if(t)for(let[x,{steps:w,finished:y}]of c)for(let K of w.filter(k=>!y.has(k)))Object.assign(K,{state:"running",callId:x,turn:null});else b();return i}o(Jn,"historyItems");async function Oa(e,t){let n=await De(Fm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(Oa,"requestBuildSnapshots");function Ia(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(Ia,"snapshotFor");var D1=400;async function oh(e){let t=(await je("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(oh,"thoughtsShown");async function U1(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===ro&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await Oa(t,e).catch(()=>!1);return new Set(
r.filter(i=>Ia(i,s)))}o(U1,"confirmedBuilds");function sh(e,t,n,r){return[r.some(s=>s.held)?oh(n).then(s=>({shown:s,confirmed:new Set})):null,U1(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(sh,"historyAnswers");function ih(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ke.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,D1);Promise.all(t).then(r)})}o(ih,"answersSo\
on");function ah(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:xd(r,t)}o(
ah,"answered");async function lh(e,t){if(!Ke.get()[e]?.items.some(r=>r.held))return;let n=await oh(t);n!==null&&ve(e,r=>({...r,items:xd(r.items,n)}))}o(lh,"settleThoughts");var Yo=o(e=>e.items[e.items.length-1],"lastItem");function $e(e){let t=Yo(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o($e,"sea\
lText");function ch(e,t,n,r){let s=Yo(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...$e(e).items,{kind:t,open:!0,text:n,at:r}]}}o(ch,"appendTe\
xt");function yd(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(yd,"updateTool");function so(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(so,"touched");function G1(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===wr&&r.state==="running"))return!0}return!1}o(G1,"waitsOnHelpers");function $s(e,t){return e.activity===t?e:{...e,activity:t}}o($s,"withActi\
vity");function io(e,t,n=Date.now()){let r=$e(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
io,"endTurn");function Da(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(Da,"lostTurns");function dh(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>wa(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(dh,"queuedTurns");var Ad=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function ph(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Yo(e)?.kind===
"end"))return e;if(Aa.includes(t.type)){let i=Gf(e.helpers,t,s);return i===e.helpers?e:G1(e)?so({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||Yo(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===dd){let d=va(n);e={...$e(e),items:[...$e(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...$e(e),items:[...$e(e).items,d],queued:c}}return{...$e(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return $e(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?so($s({...ch(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?so($s(i?ch(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?so({...e,items:rh(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?so($s(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?$s(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?$e(e):{...$e(e),items:[...$e(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?so($s(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&yd(e,n.tool_id,p=>p)!==e)return e;let i=$e(e),l=Qt(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:oo(p.args),report:Fo(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=Yo(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return so(yd(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=Qt(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??oo(n.args),report:p.report??Fo(p.name,i[0]?.args),state:Sa(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Ka(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=yd(e,n.tool_id,l);return{...c!==
e?c:{...$e(e),items:[...$e(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:oo(p.args),report:Fo(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&Yo(e)?.kind==="end")return e;let i=$e(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),io(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...$e(e),waiting:!0,lastEventAt:s,items:[...$e(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Xn(e,n);if(!Array.isArray(n.pending))return i;let l=Da(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...$e(e),items:[...$e(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?io(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(ph,"reduceChat");var wd=new Map;function q1(e){return!!(e?.busy&&e.items.some(t=>t.kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(q1,"toolRunning");function z1(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.
items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method===
"approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}
o(z1,"mergeOpenRequests");async function F1(e){wd.delete(e);let t=Ke.get()[e];if(!(!t?.runtime||!t.busy)){try{let n=await je("session.resume",{session_id:e,omit_messages:!0}),r=(Array.isArray(n?.open_requests)?
n.open_requests:[]).filter(s=>s&&typeof s.id=="string"&&(s.method==="clarify"||s.method==="approval"));ve(e,s=>{let i=z1(s,r);return n?.running===!1&&!r.length&&i.busy?io(i,"complete"):i}),ve(e,s=>s.unreachable?
{...s,unreachable:0}:s),!Ke.get()[e]?.busy&&Ke.get()[e]?.heldPick&&Zn(e)}catch{ve(e,n=>({...n,unreachable:(n.unreachable??0)+1}))}Ke.get()[e]?.busy&&Vo(e,q1(Ke.get()[e])?2500:4e3)}}o(F1,"checkOpenRequ\
ests");function Vo(e,t=1200){wd.has(e)||wd.set(e,setTimeout(()=>{F1(e)},t))}o(Vo,"schedulePromptCheck");var ei={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function Ua(e,t){let n=Ke.get()[e];if(!(n?.runtime||n?.opening)){t??=n?.game,ve(e,r=>({...r,game:t,opening:!0,failure:null})),await hd();try{let r=await je("session.resume",{session_id:e,display_projection:!0},
6e4),s=r?.session_id;s&&Xt.set(s,e);let i=typeof r?.running=="boolean"?r.running:!!Ke.get()[e]?.busy,l=r?.pending??r?.info?.pending_submissions,c=Date.now(),d=Jn(r?.messages,i,r?.display_messages),p=!i&&
!n?.items?.length;ve(e,h=>({...Xn(h,r?.info),runtime:s,opening:p,unsettled:p,items:d,queued:dh(l,c),lost:Da(l),lostFailure:null,missing:!1,busy:i,turn:null,activity:i?h.activity??"thinking":null,turnStartedAt:i?
h.turnStartedAt??Date.now():null,lastEventAt:Date.now(),unreachable:0})),$f(e);let u=sh(e,t,s,d);for(let h of u)h.then(f=>ve(e,g=>({...g,items:ah(g.items,f)})));p&&(await ih(e,u),ve(e,h=>({...h,opening:!1,
unsettled:!1})))}catch(r){let{message:s}=pe(r),i=r?.code===4007||/^session not found$/i.test(s.trim());ve(e,l=>({...l,opening:!1,unsettled:!1,failure:s,missing:i}))}}}o(Ua,"openBuildChat");async function ti(e){
if(Ke.get()[e]?.opening)return;for(let[r,s]of Xt)s===e&&Xt.delete(r);ve(e,r=>({...r,runtime:null,seq:null,epoch:null,segments:{},failure:null})),await Ua(e);let n=Ke.get()[e];n?.runtime&&n.busy&&Vo(e)}
o(ti,"reopenBuildChat");async function vd(e,t=null){await hd();let n={...t?.model&&t?.provider?{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="bo\
olean"&&gd.has(t?.provider)?{fast:t.fast}:{}},r=await je("session.create",{hidden:!0,source:"gui",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("\
Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.
provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for the new conversation. Your message was not sent.`);return Xt.set(i,s),ve(s,c=>({...Xn(c,l),runtime:i,title:e,
items:[]})),s}o(vd,"createBuildChat");async function ao(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null}={}){if(Nt())return I.notify({kind:"warning",message:an}),!1;if(!Ke.get()[e]?.runtime&&(await Ua(
e),Nt()))return I.notify({kind:"warning",message:an}),!1;let l=Ke.get()[e],c=l?.runtime&&!l.busy&&l.heldPick?await Jf(e):{ok:!0},d=Ke.get()[e];if(i&&(d?.assetChange!==i||!Ca(d)))return!1;let p=Date.now(),
u=!!d?.runtime,h=!!d?.lost?.length,f=!!d?.busy||h,g=Qf();if(ve(e,b=>({...b,busy:u&&!h,activity:u&&!h?"thinking":b.activity,turnStartedAt:u&&!h?b.busy&&b.turnStartedAt?b.turnStartedAt:p:b.turnStartedAt,
lastEventAt:p,items:[...$e(b).items,{kind:"user",text:n,at:p,submission:g,followup:!!b.busy,...i?{assetChange:i}:{},...b.info?.model?{model:b.info.model,effort:b.info.effort??""}:{},...r.length?{attachments:r}:
{}}]})),!d?.runtime)return ve(e,b=>({...b,items:[...b.items,{kind:"error",text:"This conversation could not be opened, so the message was not sent."}]})),!s;if(!c.ok)return ve(e,b=>io({...b,items:[...b.
items,{kind:"error",text:"The model change did not go through, so the message was not sent.",resend:{text:t,shown:n,attachments:r}}]},"error")),!s;Vo(e);try{let b=r.length?`${r.map(Of).join(`
`)}
${t}`:t,A=await je("prompt.submit",{session_id:d.runtime,submission_id:g,text:b});f&&(A?.status==="queued"||A?.status==="streaming")&&ve(e,x=>{let w=x.items.findIndex(N=>N.submission===g);if(w===-1)return x;
let y={...x.items[w],followup:!1},K=x.items.filter(N=>N.submission!==g);if(A.status==="queued")return{...x,items:K,queued:[...x.queued??[],y]};let k=K.findIndex((N,B)=>B>=w&&N.kind==="end"),E=k===-1?w:
k+1;return{...x,items:[...K.slice(0,E),y,...K.slice(E)]}})}catch(b){let{message:A}=pe(b);return ve(e,x=>io({...x,items:[...x.items,{kind:"error",text:A,resend:{text:t,shown:n,attachments:r}}]},"error")),
/not.?found|4007|unknown session/i.test(A)&&ti(e),!s}return!0}o(ao,"sendBuildChat");async function kd(e){let t=Ke.get()[e];t?.runtime&&await je("session.interrupt",{session_id:t.runtime}).catch(()=>{})}
o(kd,"stopBuildChat");async function uh(e){let t=Ke.get()[e];if(!(!t?.runtime||t.resuming)){if(Nt()){I.notify({kind:"warning",message:an});return}ve(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await je(
"session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??n?.info?.pending_submissions??[];for(let l of Da(s)){if(Nt()){ve(e,c=>({...c,resuming:!1})),I.notify({kind:"\
warning",message:an});return}await je("prompt.resolve_unknown",{session_id:r,admission_id:l.id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");ve(e,l=>({...l,lost:[],resuming:!1})),i||await ao(
e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){ve(e,r=>({...r,resuming:!1,lostFailure:pe(n).message}))}}}o(uh,"resumeBuildChat");async function Ed(e,t,n){
let r=Ke.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await je("clarify.lock",{request_id:t.requestId,question_id:l,
answer:c??""})}catch(l){if(!pe(l).notLoaded)throw l;if((await je("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=je("approval.respond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=je("clarify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),c=typeof n=="string"?[ei[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));ve(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,
answered:l,answers:c}:p)}))}catch(l){I.notify({kind:"error",message:`Could not answer Hermes: ${pe(l).message}`})}}o(Ed,"answerBuildPrompt");function kn(e){let t=ft();t&&typeof I.openSession=="functio\
n"&&I.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>I.notify({kind:"error",message:`Could not open the chat: ${pe(n).message}`}))}o(kn,"openInFullChat");var Sd=new Map;function ni(e,t){let[n,r]=R(()=>e!=null&&Sd.has(e)?Sd.get(e):t);return[n,o(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Sd.set(e,c),c}),"set")]}o(ni,"useKeptState");var vt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Qo=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Xo=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Ga({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||vt(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(z,{name:"close",size:10})}):null]})}o(Ga,"AttachmentCh\
ip");var zt=Yt(null),Md=Yt(!1),_n=new Map,En=new Map,za=new Set,Er=new Set,Cd=he(0),mh=200,Kd=32*1024*1024,W1=15e3,ri={state:"loading"},fh={state:"none"},qa=0,Nd=0,Bd=!1,hh=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Rd=o(e=>_n.get(e)??En.get(e),"findAsset"),gh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>W1,"expired");function Td(e){let t=En.get(e);t&&(qa-=t.bytes,En.delete(e),za.delete(e))}o(Td,"dropCac\
hedAsset");function j1(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=En.size<mh&&qa+r<=Kd;if(!(r>Kd||!e.listeners.size&&!s))for(e.bytes=r,En.set(e.
key,e),e.listeners.size||za.add(e.key),qa+=r;En.size>mh||qa>Kd;)Td(za.values().next().value??En.keys().next().value)}o(j1,"keepCachedAsset");async function L1(e){let{path:t,version:n,root:r}=e,s=fh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,c=await De(ym,{path:t,root:r,...l?{version:l}:i?{at:i}:{}},2e4);s=
c?.ok&&typeof c.dataUrl=="string"?{state:"ok",asset:c}:{state:"none",code:c?.code??null}}catch{}if(_n.get(e.key)===e&&!(!e.listeners.size&&(_n.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state===
"ok"?0:Date.now(),j1(e);for(let i of e.listeners)i(s)}}o(L1,"loadAsset");function H1(){for(Bd=!1;Nd<4&&Er.size;){let e=Er.values().next().value;if(Er.delete(e),!e.listeners.size){_n.delete(e.key);continue}
Nd+=1,L1(e).finally(()=>{Nd-=1,bh()})}}o(H1,"pumpAssets");function bh(){!Bd&&Er.size&&(Bd=!0,queueMicrotask(H1))}o(bh,"scheduleAssetPump");function Pd(e,t,n,r){let s=hh(e,t,n),i=Rd(s),l=gh(i);if(i?l?(Td(
s),i.result=ri,i.failedAt=0,Er.add(i)):En.delete(s)&&(En.set(s,i),za.delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:ri,failedAt:0},Er.add(i)),_n.set(s,i),i.listeners.add(r),bh(),
l)for(let c of i.listeners)c(i.result);else i.result!==ri&&r(i.result);return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||_n.get(s)!==i||(Er.delete(i)||i.result!==
ri)&&_n.delete(s)})}}o(Pd,"subscribeAsset");function Zo(...e){let t=new Set(e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of En)n(s)&&Td(r);for(let[r,s]of _n)
n(s)&&(_n.delete(r),Er.delete(s));Cd.set(Cd.get()+1)}o(Zo,"forgetAsset");function Od(){return $(Cd)}o(Od,"usePutBack");function Zt(e,t){let n=Od(),r=Fe(zt),s=Fe(Md),i=e?hh(e,t,r):null,l=i&&!s?gh(Rd(i)):
!1,c=be(d=>e&&!s?Pd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return bm(c,()=>i?Rd(i)?.result??ri:fh)}o(Zt,"useAsset");function Sr(e,t){let n=Fe(zt),r=Zt(e,t),{state:s,asset:i}=r,l=G(null);ge(()=>{s!=="loading"&&
(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Sr,"useAssetPrevie\
w");var xh=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),yh=new WeakMap;function Kr(e,t){let n=t?t.join(","):"plain",r=yh.get(e);if(r||(r=new Map,yh.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&xh.has(u)){let h=d[xh.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Kr,"paintSheet");function Id(e){return e<16?0:e/2-8}o(Id,"spriteOriginX");function lo(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Id(r);for(let u of n??[]){let h=p+(Number(u.x)||0),f=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,A=s-16-f;e.save(),e.translate(i+(b+(g?8:0))*c,l+(A+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(lo,"drawSpriteFrame");function Ah(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(Ah,"spriteAnimations");function Fa(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Fa,"spriteFrameMs");function wh(e,t){
return Object.assign(e,{naturalHeight:t.naturalHeight,naturalWidth:t.naturalWidth})}o(wh,"canvasImage");function co({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Sr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Sn,{animate:n==="lg",loaded:i})})}o(co,"AssetThumb");function Y1({loaded:e,animate:t=!1}){let n=G(null),r=Ud(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=R(0),p=Fa(s.animSpeed);D(()=>{if(!l)return;let b=setInterval(()=>d(A=>(A+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,f=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return ge(()=>{let b=n.current,A=b?.getContext?.("2d");if(!A||!r)return;let x=4;b.width=f*x,b.height=g*
x,A.imageSmoothingEnabled=!1,A.clearRect(0,0,b.width,b.height);let w=Kr(r,s.palette??null);u?.length?lo(A,w,u,{flip:h,height:g,left:0,scale:x,top:0,width:f}):A.drawImage(w,0,0,s.frameWidth??f,s.frameHeight??
g,0,0,f*x,g*x)},[r,u,h,f,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${f} / ${g}`}})}o(Y1,"SpriteImage");function Sn({loaded:e,animate:t=!1}){return e.
sprite?a(Y1,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Sn,"SheetFrame");function vh({asset:e}){let{state:t,asset:n}=Zt(e.path,e.version);return t==="ok"?a(Sn,{loaded:n}):null}
o(vh,"AssetImage");function kh({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(i=>a(co,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(kh,"AssetStrip");var Dd=new WeakMap;
function Ud(e,t=null){let[n,r]=R(()=>(t&&Dd.get(t))??null);return D(()=>{let s=(t&&Dd.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Dd.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(Ud,"useImage");function Eh({image:e,frame:t,scale:n}){let r=G(null);return ge(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Eh,"FrameCanvas");function Sh(e,t=16){
try{let n=document.createElement("canvas");n.width=Math.min(e.naturalWidth,512),n.height=Math.min(e.naturalHeight,512);let r=n.getContext("2d");if(!r)return[];r.drawImage(e,0,0);let{data:s}=r.getImageData(
0,0,n.width,n.height),i=new Map;for(let l=0;l<s.length;l+=4){if(s[l+3]<128)continue;let c=`#${[s[l],s[l+1],s[l+2]].map(d=>d.toString(16).padStart(2,"0")).join("")}`;if(i.set(c,(i.get(c)??0)+1),i.size>
Math.max(64,t))break}return[...i].sort((l,c)=>c[1]-l[1]).slice(0,t).map(([l])=>l)}catch{return[]}}o(Sh,"imagePalette");var Kh=/(^|\s)@([^\s@]{0,40})$/,Gd=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later"),V1={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",image:"\
Image"};function Nh({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[a("span",{className:"\
cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("button",{"aria-selecte\
d":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"button",children:[a(Q1,
{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:V1[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-small cs-faint",children:t?
"No asset matches that.":`No pictures yet. They show up here as ${re} draws them.`}):null]})}o(Nh,"MentionPicker");function Wa(e,t){let[n,r]=R(null);return D(()=>{if(!e){r(!1);return}let s=!0;return De(
wm,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Wa,"useProjectAssets");function Q1({asset:e}){let{state:t,asset:n}=Zt(e.path,e.version);
return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Sn,{loaded:n}):null})}o(Q1,"AssetTile");function ja(e,t,n=""){let r=vr.get(),s=r[e];vr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}o(ja,"attachToBuild");function Ch({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,
picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:f=null}){let[g,b]=ni(f&&`draft:${f}`,""),[A,x]=ni(f&&`attached:${f}`,[]),[w,y]=R(null),[K,k]=R(0),E=$(vr)[i??""]??null,N=G(null),
B=Wa(w&&d?d.id:null,w?"open":"closed"),M=(w?.query??"").toLowerCase(),v=Array.isArray(B)?B.filter(O=>!M||String(O.name).toLowerCase().includes(M)||String(O.file??"").toLowerCase().includes(M)).slice(0,
8):B===!1?[]:null;D(()=>{if(E&&!E.used){vr.set({...vr.get(),[i??""]:{...E,used:!0}}),E.attach?.length&&x(U=>ld(U,E.attach)),E.text&&b(U=>U.trim()?`${U.trimEnd()}
${E.text}`:E.text);let O=o(()=>N.current?.focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(O):O()}},[E?.seq,i]),ge(()=>{let O=N.current;O&&(O.style.height="auto",O.style.
height=`${Math.min(O.scrollHeight,200)}px`)},[g]);let S=o((O,U)=>{let F=d?Kh.exec(O.slice(0,U??O.length)):null;F?(y({start:(U??O.length)-F[2].length-1,query:F[2]}),k(0)):y(null)},"track"),P=o(O=>{if(!O||
!w||t)return;let U=N.current,F=U?.selectionStart??g.length,V=`${g.slice(0,w.start)}${g.slice(F)}`.replace(/^\s+$/,"");b(V),x(W=>ld(W,[{path:O.path,name:O.name}])),y(null),Gd(()=>{U?.focus?.(),U?.setSelectionRange?.(
w.start,w.start)})},"choose"),C=o(()=>{let O=N.current,U=O?.selectionStart??g.length,F=g.slice(0,U),V=F&&!/\s$/.test(F)?" @":"@",W=`${F}${V}${g.slice(U)}`;b(W),y({start:U+V.length-1,query:""}),k(0),Gd(
()=>{O?.focus?.(),O?.setSelectionRange?.(U+V.length,U+V.length)})},"openPicker"),T=o(async()=>{let O=g.trim();!O&&!A.length||t||p&&!await r(O,A)||(b(""),x([]),y(null),p||r(O,A))},"send");return u?m("d\
iv",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(At,{label:`Stop ${re}`,children:m("button",{"aria-label":"Stop",
className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[l,h,w&&d&&!t?a(Nh,{index:K,
items:v,onHover:k,onPick:P,query:w.query}):null,A.length?a("div",{className:"cs-b-chips",children:A.map(O=>a(Ga,{item:O,disabled:t,onRemove:o(U=>x(F=>F.filter(V=>Ar(V)!==Ar(U))),"onRemove")},Ar(O)))}):
null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>y(null),"onBlur"),onChange:o(O=>{b(O.target.value),S(O.target.value,O.target.selectionStart)},"onChange"),onKeyDown:o(O=>{if(w&&
d){let U=v?.length??0;if(O.key==="Escape"){O.preventDefault(),y(null);return}if(U&&(O.key==="ArrowDown"||O.key==="ArrowUp")){O.preventDefault(),k(F=>(F+(O.key==="ArrowDown"?1:U-1))%U);return}if(U&&(O.
key==="Enter"||O.key==="Tab")&&!O.shiftKey){O.preventDefault(),P(v[Math.min(K,U-1)]);return}}O.key==="Enter"&&!O.shiftKey&&!O.nativeEvent?.isComposing&&(O.preventDefault(),T())},"onKeyDown"),placeholder:n,
ref:N,rows:1,value:g}),m("div",{className:"cs-b-comp-row",children:[d?a(At,{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(q,{"aria-label":"\
Mention an asset",disabled:t,onClick:C,size:"sm",variant:"ghost",children:["@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(At,{label:`Stop ${re}`,
children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"\
cs-b-send",disabled:t||!g.trim()&&!A.length,onClick:T,type:"button",children:[a(z,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Ch,"BuildComposer");var Kn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Nr=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),Cr=o(e=>Kn.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),Br=o(e=>Kn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function et(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(et,"modelName");var Jo=o(e=>{let{name:t,tags:n}=et(e);return[t,...n].join(" ")},"modelTitle"),Bh=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function $n(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o($n,"providerMarks");var Rh=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),qd=o((e,t,n="a file")=>r=>{let s=vt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
X1={music:"music",sound:"sound","music sound":"music and sound"},Z1=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?X1[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),J1={project_create:["Creating the project","Created the project"],
project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:Z1,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
ing the cartridge","Wrote the cartridge"],setup:["Setting up the Chromatic","Set up the Chromatic"],skill_view:o(e=>[`Reading the ${Rh(e)} guide`,`Read the ${Rh(e)} guide`],"skill_view"),terminal:["Ru\
nning a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:qd("Writing","Wrote"),patch:qd("Editing","Edited"),read_file:qd("Reading","Read"),search_files:["Searchi\
ng the files","Searched the files"],vision_analyze:o(e=>{let t=vt(e?.image_url)||"an image";return[`Looking at ${t}`,`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the \
web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:["Handing a task to a helper","A helper finished a task"],image_generate:[
"Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you\
 ${t===1?"a question":`${t} questions`}`]},"clarify")},La=new Set(["tool_describe","tool_search","todo","memory","skill_manage","skills_list","session_search","tool_call","session_status","build_repor\
t","plan_ask","plan_review","plan_progress"]),zd=new Set(["rom_build","web_build","web_preview","present_game"]),it=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function at(e){let t=it(e.
name),n=J1[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}
o(at,"stepWords");function Mh(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;if(it(e.name)==="terminal"&&e.args?.command)return e.args.command.
split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Mh,"stepDetail");function Th(e,t){return typeof e!="string"||!/\.(png|gif|jpe?g|webp)$/i.test(e)?null:Qo(e)?e.replace(/^file:\/\//,
""):Xo(t,e)}o(Th,"imagePath");function Ph(e,t){return e.state!=="done"||!it(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Th(n,t)).filter(n=>n&&er(n)==="Playtest frame")}o(Ph,"capture\
dFrames");function Oh(e,t){let n=[],r=o(s=>{let i=Th(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);
for(let s of e.info?.assetPaths??[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Oh,"stepImages");function er(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.
test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(er,"ass\
etKind");var _1=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Ih(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(_1)){let i=s[2].trim().replace(/^file:\/\//,""),l=Qo(i)?
i:Xo(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Ih,"replySegments");function oi(e,t){return e.flatMap(n=>Ih(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:er(r.path),step:"In th\
e reply",at:n.at??null})))}o(oi,"replyAssets");function $1({asset:e,line:t,onOpen:n,featured:r}){let s=Po(),{state:i,code:l,asset:c}=Sr(e.path,e.version);if(i==="none")return zs?a(zs,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Sn,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o($1,"ReplyImage");var Jt=br(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Ih(e.text,t),i=oi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(f=>f.path===c.path),u=a($1,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(zs?a(zs,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Rr=Yt({aside:null,quiet:!1,tail:null}),si=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],Nn=Object.fromEntries(si),po=["style","title","cover"],Ha="Approved: ",ek=new RegExp(`^${Ha}(${si.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),Dh=o(e=>ek.test(e),"isApproval");function Uh(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(Uh,"planStep");var Gh=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function tr(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(tr,"deriveTurns");function uo(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(N=>N.kind==="clarify");for(let N of e.items)if((N.
kind==="assistant"||N.kind==="thought")&&!N.held&&N.text.trim())n.push({type:N.kind==="thought"?"thought":"text",item:N});else if(N.kind==="tools")for(let B of N.tools){let M=it(B.name),v=M==="build_r\
eport"&&B.state!=="failed"?B.info?.report??B.report:null;v&&(l=v,c=B.info?.reportedAt??B.finishedAt??B.startedAt??null),!La.has(M)&&!(M==="clarify"&&d)&&n.push({type:"step",tool:B})}else N.kind==="cla\
rify"||N.kind==="approval"?N.answered?n.push({type:"asked",item:N}):r.push(N):N.kind==="error"?s.push(N):N.kind==="end"&&(i=N);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
N=>N.type!=="text"),h=u===-1||u>=p?p:u,f=Math.max(h,n.slice(0,p).findLastIndex(N=>N.type!=="text")+1),g=n.slice(0,h),b=n.slice(f,p),A=[...n.slice(h,f),...n.slice(p)].map(N=>N.type==="text"?{type:"note",
item:N.item}:N),x=A.filter(N=>N.type==="step").map(N=>N.tool),w=[],y=[];for(let N of x){let B=Ph(N,t),M=new Map;for(let v of Oh(N,t)){let S=w.findIndex(T=>T.path===v),P=nk.test(it(N.name))&&(S===-1||w[S].
looked);S!==-1&&w.splice(S,1);let C={path:v,version:N.id,kind:er(v),step:at(N)[1],at:N.startedAt??null,looked:P};w.push(C),M.set(v,C),!B.length&&!P&&C.kind==="Playtest frame"&&y.push(C)}for(let v of B)
y.push(M.get(v))}let K=x.filter(N=>zd.has(it(N.name))),k=K[K.length-1]??null,E=[...x].reverse().find(N=>it(N.name)==="present_game"&&N.state==="done")??null;return{intro:g.map(N=>N.item),outro:b.map(N=>N.
item),replies:n.filter(N=>N.type==="text").map(N=>N.item),entries:A,steps:x,prompts:r,errors:s,end:i,assets:w,frames:y,built:K.some(N=>N.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??
"The build failed.":null,buildState:Wd(Fd(e)),report:l,reportAt:c,note:E?.info?.note??null,unfinished:ud(l?.unfinished,E?.info?.unfinished),running:x.find(N=>N.state==="running")??null}}o(uo,"turnPart\
s");var tk=new Set(["rom_build","web_build"]);function Fd(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)tk.has(it(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Fd,"lastCompile");function Wd(e){return e?e.state==="done"?"built":e.state:null}o(Wd,"compileState");function qh(e){return it(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(qh,"isGameBuild");function Ya(e){let t=[];return e.forEach((n,r)=>{let s=Fd(n),i=Wd(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let f of n.items)if(f.kind==="end")d=f.at??d;else if(f.kind===
"tools")for(let g of f.tools){it(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:it(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])er(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=Dh(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!ud(l?.unfinished,c),buildRef:qh(s)?s.info?.buildRef??
null:null,resultCall:qh(s)?s.resultCall??null:null,thumb:p})}),t}o(Ya,"buildHistory");function zh(e){let t=Wd(Fd(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&zd.has(it(r.name))))}o(zh,"turnBuilt");var nk=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Va(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of oi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Va,"madeAssets");function Fh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(Fh,"ago");function _t(e,t=1e3){let[n,
r]=R(()=>Date.now());return D(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(_t,"useNow");function _o(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(_o,"spanWords");function $o(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o($o,"clock");function Cn(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(Cn,"timeOfDa\
y");var rk={failed:"error",stopped:"debug-stop",unknown:"question"},ok=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),mo=br(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=at(t),d=t.state==="running",p=Mh(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(z,{name:rk[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:it(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(kh,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:_o(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),ok);var sk=[],ik=[];function Wh(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(mo,{assets:sk,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Jt,{featuredPaths:ik,item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!La.has(it(l.name))));return s(),n}o(Wh,"workBlo\
cks");var ak=o(e=>e.name===wr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Lh=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(ak):[]),"spawnSteps"),Qa=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),jh=o((e,t)=>!!Qa(e)&&Qa(e).slice(0,400)===Qa(t).slice(0,400),"sameGoal");function Hh(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Qa(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Hh,"helperOf");function lk(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(N=>N.index===g)??null,A=i?.results.find(N=>N.index===g)??b,x=i?.subagentIds[g]??
A?.subagentId??null,w=c[g]??"",y=o(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?jh(N.goal,w):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&jh(N.goal,w)),"matc\
hes"),K=b?null:t.find(N=>!n.has(N.id)&&y(N))??null;K&&n.add(K.id);let k=i?Ea(s,i,g):null,E={delegationId:p,callId:u,index:g,goal:w};h.push(Hh(`${e.id}:${g}`,g,w,{found:K,task:k,result:A,id:x,origin:E,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(lk,"spawnHelpers");function ck(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(ck,"noticedHelper");function dk(e){let t=e.flatMap(Lh).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(dk,"namedIds");function Xa(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:dk(e),notices:ka(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=Lh(d).reverse().map(u=>lk(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Hh(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:ck(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(f=>f.stepId),notice:h})}return c}o(
Xa,"helperGroups");var pk=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Za(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&pk(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Za,"findHelper");function Yh(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(Yh,
"withoutHelperSteps");var Vh=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1ElEQVR42qWYbWiVZRjHf+c552w7czm3qSsLp2wOsbZelJwv","y4gE5yCCohWtMCrqSxb1oYJKCBIK6kMUReQgSXohoqiQXlFKzGjarHxbrtZctpatbe7\
lbOecpy//e1zePWfTeuDhOee5X67/","9fa/rvuJMfMVB3JAaN6VAyuBdcAaoBr4C+gGDgGfAHuAUbNH9ixkEZthLCYwAJcB9cD5wAngMPAzsAy4DbjH7BcK2HbgJWD4","XEDls4q71ktjZyV3DwLbgHmat1wgQgl2834CNmhO8H/AXCANLYisgFlwfwIbtaYa6NL7S\
d1u3Z3/BZSbvAHoMUIzERYKjcDQ","gFoLpAUiqzljuhvOBZSbdKsRMgGcNv9zEjIB/KLfLwC3AO8AddrjWQ94D/Am0AJUmPicEcxG4AjQJ6scBvql8bAn5BXgCa07","D/hCwR1T4HcDb8iFW4yyz0xnpbg2CIX8EoFYBJwCngMuBL4FngZelJX2AluV2o8Dm+SOXqB\
dcRUCB4CDQAlQDFwP3AS8Bfwt","UGEUIIArgN3Al8qM48Ax4DXgd4EFOAm8C4wAcwW6ASgEGoEO4HuBeA8oBVo1JwHUCvjeKEAJvZgL3A+MyxrLBXAhkARScluh","4ZkTiq9Sk3kx4GrgawnrF3f1aK8RzWmRtdPGQ2dcTWLagYhMsoHZmyfbLPfsk/bHDC+556jWT\
8qaPudNBVYjUGYsZktFzizs","NOwdmjG7V63JokGle7FiMiXgCeBaY+1/bbJQAyltFBj+CaRRJfCdCdiMAeXXuouBGtFAHJgjD9hyNS2gmOdLJ6RdnJPU3Abg","UwlJ6hnodoLmKKBzwCygAJht3OVkLgXmS2bMBjXAb2YgNEL6gHtV1WtlofdVVIsVlI7Z6z2lAqN\
cIOsPiF5CAa8F/tD4GYV3","hSaN69kFPKzsc9dVwDfAUeBl8ZO7apRBNv56RRcu6E+KTlwFCE19S1geCrQ4rhajV+n9gwpsh+YO6dmq+FkrVu+XtndrXUyU","8DawH6iSywrE3guMF/qAD6JS35m3BbhdaXtQfJLQggSwBGgDHlCDVqR1SxQjzkKZiMKcE2EOGSse8\
OIvb7O2A/hcvRBm0Wy5","qsxT5PKItiTqdzfwq3k/DCy2e9kCF8oKgTTer4xKmA2H5NIBr2Iv9rpLX0H3e55qGLJciZJhao5fcV0DllJNq1Qlj5k7MD53","gurOst8qVCyljew1UbGDEVJimJWIcmJJ0D3rzf8wDxgXyHFlma0SgauFiYiF5bJMtdJ5TPWpOyLmstK\
4xos1H0hMQV8ki0+a","8Tq1O11AYDcIDKBZwCpps1ocVOHFg3tWeoHZJT7zrwm5qsKMpyVrddQpKG5YN1TwNYpjouLNzV9lXJVWFzkSUecG9D6jvdOq","izkdJgDigdi43GTIIj1Lgbu0uNBwUdxr7GoMyH3A63liM6V94qKPcdMPXam4zQbmgOd8vcwQWqss4E4RG\
XOayJlOwdWsbuBJ","xYrNwiEDxoFMyWI5KVXl3NCkvsUF4EovxduAG0WSNwOP6U5pvMwAalax7PB4KRUR6EkFd0ZAp6hjUFZKAjeY4BudpjsMdaIA","eNDMa9a7nV7PFOahjkOSFZqTCbv04rhZsMNU6oypRxkBdtX6DhVR18J+KKDZaRSxgDpNh/GqTdOPzUeEh+T\
zStWdnPG9a8yS","+t8mRX7UXs1ya5CHGEOPw0rM3iUO0CllzyPSeL6astNqQRLmRGFLzIjc9SiwWWntuCVnQLgkiHlfR0JzisWSZQHwfMTJdCvw","lXeiyBr3LjXrUZ/zkVk/FvEdYCDP94GcDqIkFA+bdUbfIndtB65R4Zs0LnI1p0r99RGtB7hIMbZT3LVCibFL8\
VguzisSM1eZ","9jamYj7lz6T5KNUuV7kGardnnZxh8gU6VG5TIqxXb/SZGNtP9xLgOlmj0+x1VGORpaNJXyqeAi5VQ+9/hHIb7dG9SdYuF5j7","vNNx3DsQNimrMjoerXMe+AfFIDoJML+CnwAAAABJRU5ErkJggg=="].join("");var Qh=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAGjElEQVR42p2Ya4xdVRXHf+vOTOv0RTtTKILpIy0Eqx3UEktb","WgyhSUuNftCkEEElEtEPYgIflARpopGIiTESiMQAiVWCGmNiIiGAGgw2WANqFXkIFIc\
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
AAASUVO","RK5CYII="].join("");var jd=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">%0A  <rect width="32" he','ight="32" rx="7" fill="%23f9f7f5"/>%0A  <g transform="translate(3.2 3.\
2) scale(0.301176)">%0A   ',' <path d="M81.7059 54.1818C78.5142 54.6039 55.4095 56.7847 55.4095 56.7847C55.4095 56.7847 73.55',"55 41.8118 75.8594 40.0496L72.5652 32.0864L53.2692 51.3455C47.3171 57.28\
57 49.3284 62.1476 57.73","76 62.1466L85 62.1447L81.7059 54.1818ZM12.4348 32.0864L9.14057 40.0496C11.4445 41.8118 29.5906 5","6.7847 29.5906 56.7847C29.5906 56.7847 6.48583 54.6039 3.29425 54.1818L3.8\
147e-06 62.1447L27.262","5 62.1466C35.6717 62.1476 37.683 57.2857 31.7308 51.3455L12.4348 32.0864ZM58.7645 22.8534L48.344","5 48.046C45.1308 55.8169 39.8694 55.8169 36.6556 48.046L26.2356 22.8534H34.8\
532C35.6009 25.6561 ",'42.5 48.1476 42.5 48.1476C42.5 48.1476 49.3169 25.9641 50.147 22.8534H58.7645Z" fill="%23280016"',"/>%0A  </g>%0A</svg>%0A"].join("");var Xh=["data:image/svg+xml,",'<svg width="1024" height="730" viewBox="0 0 1024 730" fill="none" xmlns="http://www.w3.org/2000/','svg">%0A<path d="M795.893 0C915.776 0 1012.95 97.9963 1012.95 218.88C1\
012.95 339.764 915.776 437',".76 795.893 437.76L1011.2 654.869C1038.55 682.447 1019.18 729.6 980.504 729.6H361.77C161.97 729.","6 0 566.273 0 364.8C0 163.327 161.97 0 361.77 0L795.893 0ZM361.77 145.92\
C241.89 145.92 144.708 2","43.916 144.708 364.8C144.708 485.684 241.89 583.68 361.77 583.68C481.649 583.68 578.831 485.684 ",'578.831 364.8C578.831 243.916 481.649 145.92 361.77 145.92Z" fill="%237624\
F4"/>%0A</svg>%0A'].join("");var Zh=["data:image/svg+xml,",'<svg width="1024" height="730" viewBox="0 0 1024 730" fill="none" xmlns="http://www.w3.org/2000/','svg">%0A<path d="M795.893 0C915.776 0 1012.95 97.9963 1012.95 218.88C1\
012.95 339.764 915.776 437',".76 795.893 437.76L1011.2 654.869C1038.55 682.447 1019.18 729.6 980.504 729.6H361.77C161.97 729.","6 0 566.273 0 364.8C0 163.327 161.97 0 361.77 0L795.893 0ZM361.77 145.92\
C241.89 145.92 144.708 2","43.916 144.708 364.8C144.708 485.684 241.89 583.68 361.77 583.68C481.649 583.68 578.831 485.684 ",'578.831 364.8C578.831 243.916 481.649 145.92 361.77 145.92Z" fill="%23C8FF\
00"/>%0A</svg>%0A'].join("");var Ld=["data:image/svg+xml,",'<svg width="24" height="15" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">%','0A<path d="M24 14.8323V14.8326H14.3246L9.16716 9.67507V14.8326H0V14.83\
14L9.16716 5.66422V0H9.167','74L24 14.8323Z" fill="black"/>%0A</svg>%0A'].join("");var Hd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFnklEQVR42r2YTWwdZxWGn++bGceOXcdOUggISFuElMobQoyE","UFGVIBCgogpVQiqJhMSCClQoYpFNViy7QCzYAItKqI0XBFVFiHaBBFkQWNhxo0JRq9I\
mpWnt1n+X6+v7O3NeFjOeO3OZe2M7","ErOZq3PnfOed8/Oec8YxcD15sTaP0wVJp0m4X6YpEErkkGZkgAkklN9TmaTCncL/qmESApkagpsktuzj5PIzL55aKtp3uz8u","Xly7p+mjX2J6vOLAkuGRYExkhvvPmZAGdDOZzBZareSJK1fnGjmgDMyfMZ2pBDPiwLsBU\
9BdanXt7JWrcw0PkHnmTP7w/wtM","3978eOB/AeCevFibBy2WQlBSTj1WJasEU8qlDEyFrJwOqa6RzIc4XVBSBuOdODROpuyQwEMGYlcmgEwnvTe3DXlwBvIOYkN7","BIMJD+dDS/QZVwBz4kOeH//wCJOTnv1eqys9Fp7ZIO6mhiwRK7c71DfjajBFL6deP+2ddF9\
eKSbmTkUHAgNw4iMRx46F+Vs7","xPR0QHVuDoIRMh7wMo0Xhcs3OqyuJvsGI8Gbr3dYe7+XG056YnOtNyTZVVEUGnfff2q9JunIEELLKmR49Qyrsr1UXoXuVigp","GqVclN3/QMT5b88ycbgf0iAA54qu+l/vJbH425/qLF+r52C6bePdW23iuGQjCjFFewEjE1/7+\
jSfuG/sQPn15W/M8vfFRu6h","KPJMzwRsvm/FMI55mcJyKxgeptdebXPQ69Yb7X6YJCwRrYYN5lQUIrlBMhzWMP/4hzo3FptMTLg0T5TGKApd/hzskiGk3VTE","PfHerTZJ3H/BuCt6HSvZwHDhsE6NiakpxyOPHmF6JkiNS4SRIwxdxobFvFFebUlPLF3b5s1/NnN\
+m5wKWF/pksRWWfK7snAY","GEk8+tgMD39x6kAhevDTh/nZpXewJDt32hN3EjZWbSgYTITDwGCiXksOnDOtHcMKOSNLPVdBhiWaCIslP8gNv3++xsrtLkeP","90PmA8fYmMNlIZMKzJg9020bryw22Frr5TnTaRrbtbiylxVlYVEIYv6zExy/N8iNBQE5AMn186UAJ\
u4Y/1jeYWO1mx4MdFvG","9lYPs9GNdVAWFsv7S1+Z4pvnZw/MMz//ye1SWFYDsbna3TMYBL5I9VNT/sA5c2jcE3hXGjUCz97BZC0rLE5zL/2uTuDh2PEw","C4cIQ0cUury+pcEWIZJYvPzXbdZXO3nF9NoJGyu9kV2+SlZi6WYj4Te/3ixVQhQ6Tnw0wrtMKcurwFM\
esjKu2a2q7diIxkhf","Rg4zo9MUNgKMsqRWztYDnOQEl57+GCc/eWj/44jBb3+1wmvLjZxSWjsxN1/dQVVgUpDymOLKVcZg4rA/EBgA5+Hkpyb6Iw1i","fMLjYRgYZPRCiR6mqGqu2anHPP/sOp8/O40P0jxybmDkUDWg+mbMX17aoNvqM3NtrUc82DrKy0XXfeext\
/oD2p0GquLwdYeB","fdhgX62b5+NWKKm7l1Vm1IHfvfRxHvrqLEHghoawttZj4af/5oN3O2DCTGyudFi52Sp6rOcxte4GzOQ9AQ8/cnQkGICZeyPm","Pjedn+GAox8ew6lUZS0v4+29gNEQ2U4t5sa1+h2TvN1MeP36dnpGpvufD4qtRZDoZoh0XaYv3HG7LA5xBZl\
JPP2DfzEx6dN+","Z/35qFhR7Z2YuJtumruVF/cGBjS55TBJkste7kejd/RqMEXOatbj8hpepTt0DU9fxGEL/tkXTy0JLYzePPa05JUN7xOMZM+9","sH7uugdotZInZFoauXlYxZJnQ8Bon54Ri4e8/x5k3xCuXJ1rtGOdlely2fDekv1uwEj2XOQ5d2XtbKP0BW33+\
tZDr5xxjgtK","OI10EtORwhg6ux8yzHuiacv6IGuY3pb0soPLL6yfu160/18IDPttLLHKFwAAAABJRU5ErkJggg=="].join("");var Jh=["data:image/svg+xml,",'<svg width="92" height="64" viewBox="0 0 92 64" fill="none" xmlns="http://www.w3.org/2000/svg">%','0A<path d="M66.4915 0H52.5029L78.0115 64H92.0001L66.4915 0Z" fill="%23\
141413"/>%0A<path d="M26.0',"8 0L0.571472 64H14.8343L20.0512 50.56H46.7374L51.9543 64H66.2172L40.7086 0H26.08ZM24.6647 38.674",'3L33.3943 16.1829L42.1239 38.6743H24.6647Z" fill="%23141413"/>%0A</svg>%\
0A'].join("");var _h=["data:image/svg+xml,",'<svg width="92" height="64" viewBox="0 0 92 64" fill="none" xmlns="http://www.w3.org/2000/svg">%','0A<path d="M65.92 0H51.9314L77.44 64H91.4286L65.92 0Z" fill="%23FAF9F5\
"/>%0A<path d="M25.5086 0L',"0 64H14.2629L19.4798 50.56H46.166L51.3829 64H65.6457L40.1371 0H25.5086ZM24.0933 38.6743L32.8229 ",'16.1829L41.5525 38.6743H24.0933Z" fill="%23FAF9F5"/>%0A</svg>%0A'].join(
"");var Yd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHBklEQVR42rWYf3BU1RXHP+e+TUjAYFFUAkgbJdkElELpWBlR","oR2czghURx4bpGUcxTJjC5VqsglM66IWslGLYse21im2tTXJ2jJIS51SCtoWtKgjyo9\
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
xz5R478","fIP3PJ0uIXrV5+uatqros2mG/8w/G4oKO24UcSrK615+7ZxwXF15NTDOg36iLx3+w/p9R2yp6fh42oD/EQYSSPEMR3LNJeIk","RYgDeUCfgCQSSXp0ckF+WPXZyusbjqE8qCq7sbLmQtSy/wdYQsgp+B/9aQAAAABJRU5ErkJggg=="].join("");var $h=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFXklEQVR42qWYeWxUVRTGfzMthRJpi+KWEJYYlQpStQQ3xEgN","oqEYG1fUmKitRmlcgok7+ocaFDHBKouoAdcooiaCKJqgMWKAuCGopEUR0CpIStCCXeb\
5z3ebL9c3w6g3eZk3dz33O+d855yX","obiWBXL6nQacB5wEDAH+ADYDHwFvAL8DGaBEazP6zelJ+J8tbHwu8Ik2zPf8ANxUxH6ZfIOZIpGZCTymvu3AK8AG4FdgEDAG","uASo1ZyXgGXASKAc2CcU1+k9CNb7b5DJ6vc6Q+AJqSlfexToKoDgj8AsoCo6oyg1ZYFRu\
lEC3GXjpUCZqfMw4D7gJ83tBdYD","8yXkc8B3JthGQzNbDDL99P6MNnjTBCmJNrkC+MYOeweYYMKGViaH+FzzdgGnHEwo3+QYoAPoAcbJ3kptfAKwygTZAFyYsmf/","aN/BwAqt2QxUau9MPmFGA4vlvgnwpW4QFgw35BKgXUZfbiiGVh6pOSBfaajekwJG359GoRI\
Oy8ljQjtChhnGFwIjUmCvESe1","AbdIXcGrw3uDGfpA9/ogzO120PPAU3pfZAedrL4OYFJ0+yDwbKAz8q51wNRofrl4KwEmxpeqk2ckwP2GVgIssI3GCLWtKeq5","3g5IgBeAGcD31rdclwrtVe3X5PuVyUUTYJ5Bd2uKQCeqb5shWwessUM/BM6xNYcCDwJ7NX4Ae\
FxcNEd9MzW3H/KMRAxcaQc1","FxCoVWgtSSG/pcBRKWHiBOBlm/etHCYRkn0ILRRss9U5oIBAY6XaTrtxt8hvrqm9Q0Q5KEW1k4GPI8epc+daq4EG3aaQQDVR","aHhbHBXaqSLGML5JMS42/oxQCVHgRc8QtkSW3j8SaKGpcayIci9wcUQbJRF77zXBVgKn58kgwrx\
rw+AX6jg/UtkMwdliLlmj","uVvtpiV5UoudEn6fqWY+MMxCCcANtmdl1txydMTcA7T5JHlNDthvwg20g7AkLJHtlOr/RRIkA9wIfCY1d2vOYhn3SJlNn4Tr","dVCpFo8HdhjsC4B63XpbzK72npFA7Vo3XGNnW8RvjrRxt4RfgvKb7ZrYGME5FHhSQiTyrh5TWRyD3\
Jt+0ZpRxsDP6uDGSKBA","PWuzwG7gIQ3MkaF1aZMdus0Z8p5yCTAYuFJres2oe9R3jTit23LpEhGfR/aQX+/3YBzym0Ba+xQQS1Nu3QB8ZWp8FzgzSkne","t/EDwPE2Hoi0KbLT6er/wA+cakaZAJ8CU1LUMRC4E9hjc1v0hP+/6dbdBxEoUExYO9cPusMi80bb/DW\
FjNjNDxeh5aLQ0QIc","K7dPgOMKCJRVhrArMLYnXsGQ3wNOU5XRKaZdCzys3DlUCuOUC4X1q4CzxF/bIlXnK4VyCjtDVNetcYSa3fUsVCyz27cCtymN","SCwNvTxSbUZelhNaMUJXmxMlwF8KO/+g8UShpCy64QUW88KzB7gXqEgx/npVtAlQbf1L1fc08Lrt1eiyB\
MgHGR/Vmxqzlqvc","rIC5xGzD3bhaKa+jV2UCLY9sbqehm5pTz9LEr8UjQZDSqIqIPa8KeCBKwuYCR5rQ/SxM/azxEfnKoHDLKqP3Fcr2XOiyFAOd","LiTCrd+yesuFnih02oGj8zB9aulcKzcMJVBDhEpQ5WSlq4nFwmkpKUk4cLWV4wH5oqrWIJQzcpuYfJ7sZ5O\
NbVH+fUhUZrua","H7FqdZi0UXRdHyZWKAq3Fvh40CV+yteGKqCG+ZcerHTOFCCuXgsVtYraFQoJbcBVehCay2RLf8qYxwOXifS6xHOL/stnGPJk","g2mtKaq70p7VFoBLijm0mDlZ80SvFhLRQ4PCRrVSiN2KhyslkH/8Ktj+Bpo61yAZ1ur8AAAAAElFTkSuQmCC"].
join("");var eg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1klEQVR42qWYeYjVVRTHv/e9mdGRdNzKBDEjTM0tG8ksFTds","wYWGzLIiqLQwhxYM2q0/KrQyMMs0K7SsyKUCNcsWlchQKc20NLXMLMsFZUxNx/fpn3P\
ldPnNm5EOPH6/d5dzz/2e/RfUAAJy","IYQCkJM0UtKVki6W1FrSEUlbJK2StCiEcAAIkvK2PdizIKkQQkD/h4C8PYcCX1KcfgYm1MfPBM6k0EBkJkl61oZ3S3pH0npJ","f0pqKqmbpNGSKm3NfEkLJZ0vqVxSjaG4NoRQEwULIZw6E2Ry9rzdIfAC0LrInqnAiSII/\
gJMBpr7MxqkJiAHdAZqjNlDbr4E","KHPqbAU8Bvxqa08B64CZJuTrwI9OsE1AZYOEMkFK7f1VY/C+EyTvmQA3At+7w5YA/aKwbl0ZMBL4xtbtAy4pKpRnAlwAHAJq","gd5AAErcfD9guRNkPTAqg2ejhG8LYKnt2QJUGO9Qlzd1BeYAB2zTBkMt2Px5DjmAvcAkoDy\
i6HiWJ2qOyFc4VB9JwfDCjDNU","IhWA+W7dOWaYkWYBHVLYgZ7AImAHcA9QZuPBvVc5Q28S570w97uD3gBesvfZ7qBeNnYIGOxv7wSeAhxNvGstMDxBq9ziFsCA","/1wKGGKeAfC4QwvgFceom6G2M0M9d7gDAN4EJgJb3dhioJfb867xG3+an1n/Otsw3UF7b4ZA3\
W1sl0N2CLDSHfoZMMjtaQk8","CRy2+ePA80Bz4Dkbm2RrSwWMssHdZmzxoOoiAm03tOZmBL95wLlpmgAuAt52634whwGY6BGaZbBNscHGRQTqYao96m580oLf","NKf2QxYom2aodhiwOnGcIaedC1hjE1WmqmIC9UxSw4dAbzffxwJjpM3A6AzjD2ZfMQu8ZWN5Ads\
SS2+UCDTLqbGHBcrDwHVJ","qskn0fuwE2wZ0LeOCiKuuy1OfmsDVycqm2hwznAppaet3elums8qLYA9JnyNU81MoH1MJfa8M/IEKnKStkpCUtck6je28mQw","MCiEUJB0zOZyQBMrtgpuTyGEgNlOic1dK2mm8bpL0tem5pOmwjmSNlipUpWT9IUtHmOBqdZuuVrSH\
kldJH1uttRJ0qlidZTL","SUgqlfRTCGGCpIF2+baS+tplSqwmWmDrBwpobS4PMC6Bsx3wokGPeVdtVFlGQvbe9Ift6exqq9dMdeMS84ihZ00uhLBf0lPG","5zlgaAjhhFWLv4UQqiVdLmmJVX95SS2AmyQphHAqGnUIodYOuFVShaSTpsaCCV5q6HoU5Uyh3BdjMWj\
VWEIsybh1FbDRec9H","wBVJSfKJmz8OdHLzMZDGVNHYHGOsjX/qY8NwgzPSV8BVGTGkCfAgcNCtnWG/SH8BxyxoFhMohpi4d5o/6AGXmTc55u8B3VM3","B862gFZIUscMoKO5PcCFRQTKWYWwL0bsnNNnmT0/lnSZdRlHrZtYAzwtqZXrFHpL6uD2L5fUP4QwUdIuc\
/u6KA8ECyVTrb9b","JWmlR6japJybpIqF7vbbgfusjMCVoTcktU4wLysAHTMQusX+x2z/D9AnK4xjqaQsMeZrXM6LdBB4FGiWYfwjgCO2rosbn2dj","LwMLHK9xPrnGUN/UxaMRrlOIMaQUuNsS5txoG75AB7oA8xP0mjuBFic2tyeiW1dNPdkWfgdUOEH87RtleF5\
z4ImkCJsGtHFC","l7rq8Xeb75DZBsVbGuPY0C0FWiaJsywjVYw1JCJ9EPutROgBhs5eoG1WpK+rda40N4wtUJVHxalymJWrkdYBI9OSxKG/Irbj","DvlcQ/v5yiQi77BIPt3sZ7Ob22b191lJm+3V/IzrVtubNnJn+pGhGfCwuXpddMLiU1282llCjXR9ff18qKulj\
gHQmrhKSZ0l","NbNEuEPSzfaTpI32+WWLpL8ltZF0qaQxFvROSKoOIcw+488wiaHn61kzPum7smhFTMD18av3g5UruHKubMB+sTqskFQlqb8V","c+WS9kvaJGlZCGGF//hV33n/AiTQL8b0eEBSAAAAAElFTkSuQmCC"].join("");var tg=["data:image/svg+xml,",'<svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/200','0/svg">%0A<path d="M395.479 633.828L735.91 381.105C752.599 368.715 776\
.454 373.548 784.406 392.7',"92C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.27","7L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776\
 672.843 927.708 535.937"," 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1",'021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916" fill="%230A\
0A0A"/>%0A<path d="M32',"5.226 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634",".026 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C53\
3.19 86.9942 367.693"," 115.465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739",' 828.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.\
339" fill="%230A0A','0A"/>%0A</svg>%0A'].join("");var ng=["data:image/svg+xml,",'<svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/200','0/svg">%0A<path d="M395.479 633.828L735.91 381.105C752.599 368.715 776\
.454 373.548 784.406 392.7',"92C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.27","7L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776\
 672.843 927.708 535.937"," 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1",'021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916" fill="white\
"/>%0A<path d="M325.22',"6 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634.026"," 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C533.19\
 86.9942 367.693 115",".465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739 828",'.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.339"\
 fill="white"/>%0A',"</svg>%0A"].join("");var Vd=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="17.5 27.7 135.6 135.6">%0A  <path fill="%23082D','FF" d="M130.06,43.66h-33.37c0-1.42-.37-2.84-1.1-4.11l-4.47-7.74c-1.47-\
2.54-4.18-4.11-7.12-4.11h-',"8.93c-2.94,0-5.65,1.57-7.12,4.11l-13.68,23.69c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74c1.47,2.54,4.","18,4.11,7.12,4.11h64.19c2.94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1\
.47-5.67,0-8.22l-4.47-7.",'74c-1.47-2.54-4.18-4.11-7.12-4.11Z" />%0A  <path fill="%23082DFF" d="M19.75,83.66l16.68,28.9c-1.',"23.71-2.27,1.74-3.01,3.01l-4.47,7.74c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74\
c1.47,2.54,4.18,4.11,7",".12,4.11h27.35c2.94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1.47-5.67,0-8.22l-32.1-55.59c-1.47","-2.54-4.18-4.11-7.12-4.11h-8.93c-2.94,0-5.65,1.57-7.12,4.11l-4.47,7.74c-1.47\
,2.54-1.47,5.67,0,8.",'22Z" />%0A  <path fill="%23082DFF" d="M109.55,159.19l16.68-28.9c1.23.71,2.64,1.1,4.11,1.1h8.93c2',".94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1.47-5.67,0-8.22l-13.68-23.69c-1\
.47-2.54-4.18-4.11","-7.12-4.11h-8.93c-2.94,0-5.65,1.57-7.12,4.11l-32.1,55.59c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74c1",'.47,2.54,4.18,4.11,7.12,4.11h8.93c2.94,0,5.65-1.57,7.12-4.11Z" />%0A</svg>%0A'].
join("");var Qd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABU0lEQVR42u2XMW6DMBSGP1DkNb1BjpAr0KkeLCU5QejKkt6g","OUJygpITJJEY2MoVeoP0Bu3KQpdHh8rBJgLRqvwTwvb7f377vWeChyfDkAgZGKOAUcC\
kfsjLbAlsgbljzb1WprAN5GUWAa+O","9W/AVitz+nYgL7MUOHqQ76+RA8jY3hFjDhyFk6BKiIEXx6JP4KSViX1sleBLYOqY+hhUCRdgZhl8B05AUdvVFrKtkYixcgRV","QmVTppVJuzxseZlZnbZlwblrcjkfKXD2ERD3mHWxU4BW5qMvdlvsSYs9jORA+aBoStebB\
Aj5c4v5xd8qxR5Ifb8KuHQuQCtz","aRP45m6Yl9ldX3bbYodXrO4LqY+AhZRNeijFi5/vf0UzGrQdh9IkDo6JU2Cdl9nOg3wHrD3ID1qZNJQUi4GVXJeasJGS3FSu","Nx5XslXtZjD+GY0C/r2AL3Dbem2/HdotAAAAAElFTkSuQmCC"].join("");var Xd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAGa0lEQVR42u2YW0hUXRvH/2vtPTOKhxoNOqAdpDxkMXWRKRaG","Qd11pNCLRMmBssI0IngLQiksESOqq0KoICw6EUkYk5CR4qECKyzsQi9KxXJm0HLj7L3\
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
ZGUF6ejra","2toiykRWVhaGh4cxMDAAANi5cydWrFiB9+/f48GDB5iYmPiRDn0V/8Td/v+sY9PXMinllNuFVd/CozadXXi+Wb4suJ+9sYg/","fz/+3O1/AdDvBCVVANp/FZv/MowAoP0HbVq+SmcMIWQAAAAASUVORK5CYII="].join("");var Zd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADN0lEQVR42u3XW4hWVRgG4GfN5DQahYqVWjMTzaa8qCAy/AsL","oahIw6Kxk246QdFpgm4SKogwCLv7KaIDFhhZTAcyootqOkK7IJq6qtzaWFGIhzCkccy\
Z3YXrz800/7gnBW9m3e13fet73/Ud","1lo7FEXhaI4WR3lMCQiTsu4tpuMmLMMinBR9bMeX2IgN6uGvIy+gt1iFJzH3EJbb8aB6ePHICOgtpuFZ3DrO7DBGMX2cuXW4","Uz3sP9waeG4M+Rbcgw710K4eZqAD9+Knkt1tce1hRKC3uBGvlJAXcJ962NvEvh3P4JYSm\
qqHlycvoLdowyDmReR59XBHhZSF","GP6GiG3oUg/Dk03BdSXyX3B/pWKthwJ3R/E/4HssbGZ+zASulpbdqoehyh1TD0N6i9OjmEnWQJafgxW2HH8ZjrO3dZ+5Q++Z","Pfy0WvJbJQHri/lYhQsxC7vxLfqk4bvxBWT5rFhA1zdx+zeewGNqyf4mxNPwCFZjWhM/r+E\
uafjjoIAsn4ePcUaF/X2EFWrJ","zjHkM/AmLq/g40cskYbfgywP+BSL42QRW+9V/IoFsaguKjnIcYVasjmSn4h3cX7J5jM8FclOjZFdWYr657g4yPKr8VYER3Ct","WvL2mLoIeABrS50zoJacG8n7cVZpxWqslY4pwvXFcryB1ohcE2T5RlwVgcfVkoebBi7Ll2MDd\
mGJTd17Y0qSaDGK26XhpQkK","dA0eil/vBFm+E7Mj0KWW/Dxh9rL8POy2qXsE76O7VKQrpaHvEB3Sia3xa1eQ5Y0w7VNLjq3YZkks2lNK5D3SsLHi+mG0NU7C","PRFuk+UzKyw+G5+UyIdw5STIZzbIsacFA6XpGyqQ92N+wwGWScMHk3jWlDkGWuLB0BhrZHnShHx\
RbK05EfkTl0pDf2XqA6lb","Uz6UgixvjxdGVwR34FG8rpZsiwsXxz4/oWSzVBq+qkh8Mnqi38YGtmJB4yS8AB+O87IZMtK62WBnt9GW8ty+mPsqo21cv1wi","DV+U74KF6MNp/2IjrZts7egw0tp+BB/Cg7Fjvv7vbXggHTejx0jrHIOdZ47Z+f8dO/BNPHHXSQ8+T\
sLUr9mUgKMt4B+B4voP","aiZMiQAAAABJRU5ErkJggg=="].join("");var Jd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAALJElEQVR42u1XZ1hU1xZd597pFEea2JUgikQFFcWORnyxRU1g","EoNPTbHHSsSokRFjrDEqRI3RaLA7o8byhNiw0hEFRFEQEB0VAZEZBphy734/SHmmfIn\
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
8Gf4LLGRRbhEQvgEAAAAASUVORK5CYII="].join("");var _d=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAG60lEQVR42u2YXWxcRxWAv7l37/7/eHdt73rXzp8TO3YcJyZu","TOIotkSBQKoClQpqVSoeQEJVeUB94JlKRUKIVqAKCZBAqOWnaqWK0lYQUCE0TpMKJ07\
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
9ZJ/ed2","4wyfA77zP34ggB9TWfg8k6fGWJor46rSCLdHCO/fhlAuAr8HXhFCTN9LXeYB2lfK5giQBi4KIcY2GJ9YKbNjK5foJHBJCLF4","/+/Fffmk5b8qjcJ3D2n9EAAAAABJRU5ErkJggg=="].join("");var $d=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAIZ0lEQVR42s2YbaxcRRnHf8/MnHN2977f2t6+oSUEsSBF0ooY","EtEPGKN8MIa9CA0QE1JMAPElaKIJy2pCIgbfICSCUYEophtionwo+NI0JobEVGiiJsR\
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
V","vJ2iYLRatXoOQT/LRZW3CXBK8/KOfOn6H5T/AFHnWOqHp7fcAAAAAElFTkSuQmCC"].join("");var ep=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFDElEQVR42u2YW2yURRTHf2e++XapUJVL0QeCdzDBSxBKJEpo","2bZEEhMvocbLg6gxgg9egICXQAsoJCKJxmui6IvWtN4SE6Fla31QiriggRAFMRA0GjZ\
QgS2wu9/sd3xgG6DsLqVrNFHPy87O","/M+Zf86cy8wH/8u/TX6/ZWLVbzWTRpVrZ9rzqaqapiNntSOlFpM1E4Zhz9uniqqXGXtxx7ajgyFT05QcZvzz9gFqI0PHdiyU","onZMKUOHKzIBSlKUZMo75gbrnYoRVQGQBJJeFFeWqxVET/Gki3v3BnF7xG3w7immUxCjK\
qjK2fYzAzhTFdBTpuqASoT6Empn","YkQUES2LkIIkY9WvJmPVr+hZ4q20m1VmrEgtjz2XWlYWoZ6G6jHAPODR/HhQMrP5yHBEnlHk2ZtXHho+aELZrOcVGveXCa2z","IxNaZ0eKrbc3XdCjcJ/CfV89deEfpfa05daXqa2zK4Iw3AlozTv3j/9yzrvpQriuZ4a9PxB\
7plxC2Yq0AD4QyQw9KuUWxrIJ","bbn1s2PHjbnquDFXdTe2HS9WGH2VncY3Oxte0KF/6ZGpyK8oKPJL39yOxrbefunZiwBCCoBo5SjC3HCArEtXAUf/MkLWuGYX","2nXWuM19c5M+uHMugm6566M3ALwwtzzw/N3WuRYAk0MHWjRKErKBd1C93GFAPVIHAKQWB25jH\
2bKx7ePDLO8hsLU1tmt3Y1t","PTKTJAQvFbIZcaWplYyhqq+/TilmvGKuHv3ljl4AbWd0ttN/XNsZDbD5jk8OispCFV3Q3djWUwhjLDrgEzgb4KLOb/af1qc8","+7SoPuaMvQTcEwDf3v3h6lIY41TDvF9CK1IWof0zpjxiJNSqzsSbAGqkRUK9Qo209GGu/PyWKMD\
uWesyxTB9Erq0DPo+9Gts","ysgIegAgau3IC9q7ewoWRg13oeiw45XjChXGhqbUaOfLfgDjeZfEF1fsG5CHVBHXaZ9SlZRvg9eldvPB/bEpi5BQC5EB0Fxw","EeKNAUgPOXQxsLc/pqOpMjljRe9CDDa+uGKfdmED588V0UobcytFTsbYaR5KfxEd74W5H/N/E6GaB\
6L12e2nxccG7x4VeV1E","H7GxXMuNLbdd6sTbA2A1d9mmuz/d2x9zqn5mQ+RaI+FaYDJALvTGDWnI/FQwy6K1mV3AGiAEJhsJE0HcLtEE/smaJ+OA8/O/","Ra4tZ2I0gR/E7RIjYSJPJgTWROszu4umvQjq17n5CNMQfgQiQLM7bLdm4341gP3DLddQqu1Bt6JoHPT\
DZOKR69whuwloBiKC","/gzU+XVu/qnHVbQO+TG30Ro3EaUZCFCuEXRjELerqMKPNAQJaSRXNFMayUUaggSXY4JOu8gQfgvcADjgZS+Xu96vc13nVBil","lrRf75rUSDXwXT4BFuWctz3osNNPBvXQnnxvOpofn7gFbPBvdIfs9yir8p7eoSI3+XXuMZlZvJcNqMNoA\
t8dtk+iLMsbDwV9","y/Ny86WW3ur37rxcfKObG9v26EYq3DG7FFgAeHmvvGizbqnMIlPWu6y/ZNoj1xgvXAtUn1DWPSrykB9zXwAEHfYmDG8D4/Mq","21RkTiQWbB3oHud8cdcurHN2AcJSYAiggr6Wz655eZtplGZr3eoTzXjgMuiXRLoreqUX5t5Cmd5vqTtU82C\
0PvvD3/7uV0Wy","cf/hIG5TQdweCzrtIm3F+8c/SOh6Ruh6Rvz/aeY/KX8Cl5Q2QEQE2CQAAAAASUVORK5CYII="].join("");var tp=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAbCAYAAAAULC3gAAAEnUlEQVR42q2XW2xUVRSGv393SlsqCiRUixE0kipIghHQkKjx","QQOUTuuDiFyUWFOUThusSghqsL6UmFQxTDuYisYYEUy90JlixVYRNSoPXmPUlEQwEJB\
W641LWzpn+TBTHKYz7dSyns45a2Xt","f6/9r3+vI8Zo/nU2zXkUWZRoTjcfNzcrmugvqbL75XmzIqGs9Znk8w3nvK3WfOO7mO3EVCfygT4zjjrI9uTdiWkZA3aVBxh0","MElfAX8l5pDZg0hFC2ts894t6hkJkFLuutJuluwRg0VAXgYbO51rurQ5pJNDcgW8k0C+o\
NOkDZEGWkCWHLfkIZvtsmzTeRVa","WmkX9cprAFttozu5caeNAiAJkAlsHLEKFmH2TknAXm5t5IHaWnNfdnO9wWWCeWCPAWfOVai03CZYnn0E3PA/6fQLnlZHtml/","UoUOAjOSDqYC7FHg2qQc7W5wJ5Znu8YABmA6ztpLKu2+pCq9NTTUXkwBBqQ3HEBpFSuBYsZ\
u2ZK94g/YhnNr+NwW4AQjs/n7","3Gxel3+NjSfbOoHLuYAm9Hi4UZsHmwRZCzA5TWd1elkqad2qg04+Fl1oMDESW50/YJvAFAnpUzndniLsCFgdZzSvdasOxnTI","eWWYAA7Hztv1mLxCmebHOZU9BlhP+wN2nWQ15p2/aed0R0tQHUOE0UzzYgKmZ8Mh1zBUBrgHb\
G0GhD8FtgNTAaIUiDeM7jaz","JcDvSSVMySsHFMQVY8j5Nod0MtKo7ZFGNxfTCuDXYQAdRm53boGWOaeFSZqUD0xLePfGeRxKB+jieMyM4bYfCWlnVrZmmtGR","JuRqzPP3dnt1LUF1CFUMk64zlaoDOEFXvLQLRmLE7uf159QBFUv2agp3LmixxBSAcKN2Cd5MySz\
ZJ+nWcAbH4s8zStfaNSOB","amrS2ZwTrhx4L4X7SjPdsnSNXRKjSazth7a5ezctILAD/yH37s2kd5qbFR1wWgb8kMJ9VW+2feMPRLdK1pTC/9uAaEtfIXPt","CdK9trTcJmQCqi2ov+VpOdCXqlKgajPmpjiwprag+tIC6h/PhwktOdnL8zZmqjLhbfoO9NQohKnH8\
1z9cAHu/XqdMrNgguSv","91fa/ExXyO2iHtiX0XViqtizTX8MCwjgbI4Lcq7b8CHbXVZpVyQHlwXsptJA9LWSarsxkU+SVgHdI6AJhUN6eyTQDmDvFvXI","U3lsjgJgqifbVxywosTgqKPX0Ep59oW/Kvrc4mrLAQg36Jih5UBvmnXaC/vdw5lU0SXwYQ+yZxKFLgv\
73F9lKwY/tAb1bVwY","hanG59mBsmqbBdDaqA/k6S6gPwWRDx3PozCzKSHJSgLROqGN5187fOakltiQbzXA9AT3GUNP5k2hoblW/SUBKxa2A5iYlDoq","CEdNT+wJ6cfRDvmVyOozHPAHMx03s/0OjhgqAgqBOUBO4h2GaVUkpJ2jAgSwpNJmOtlLwAJGZ12SKsINC\
peW24RoDkU+H5MG","oM+Dn9qC6h71b1CilQbsVpOtw1gYv7XT2c+GXjCP7SO19pgAJf405p9gTpZjjhnZiIkY/8hxVB5ft4R05EJMmv8Cvz3NNPhm","uNMAAAAASUVORK5CYII="].join("");var np=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADpUlEQVR42s2YT0jqWRTHv/enTqGBv0W6+Jn9mQjCR4s2LVwF","tYz5s5DqiQlBUNQsok0pFYRkiwIXMTEIEfxKKadZDNg+qEUt2szwKzKSMA17UhI9q9G\
fd1ZP3jyeV9Mx31ne+73nfLjn3nMv","B/jGjHw5QCltTSaT1lQqZeI4TlWJoNlsNq1WqyWe532EkIuvAlFKFbe3t79Go9EfRVHUx2IxUsmdEASB2my2Dw0NDX/qdLpR","Qoj8H6B4PP7b9va21ev1at4yRSMjIx8HBgb8er1+BAC4T2mKRqM/vTUMAHi9Xk0kEvmBU\
tqWA0omk+9FUdRV6yCLoqi7u7uz","5oBSqZQpEomQagFdXV2Rp6end5+nTJXJZKp21WVZBqVUBQBKltBsNqO9vb0opwcHB7i4uMDg4CBqamry6tLpNHw+H2RZ/uo8","E6inpwcWi6UgzOXlJba2tmC32zE5OcnUejyevDC5lJVjz8/PmJmZQUtLCyYmJpjak5MTbGx\
sMDXMHdrd3cXR0VHeeUopJElC","IpGAz+eDSpW/sD8+PsLhcCCbzZYOJEkSJEkquEsOhwNtbW1MjcvlQiwWK+ir7JSZzWb09/czNcFgEHt7e0X5KwuI53m4XC4Q","kr+ExeNxuN3uon2WBbSwsID6+nrWqw6n04mHh4fKA1ksFnR3dzM16+vrOD4+fpXfkoCMRiOmp\
qaYmtPTU6ytrb3a96uBFAoF","lpaWoFarmbVpenoa6XS68kDj4+Po6OhgapaXlxEOh0s6Cq8C6uzsxPDwMFNzeHiIQCBQ8kUpGqiurg5utxscl3/J/f09Zmdn","QSmtPJDD4YAgCMxnZG5uDolEoqxCWxRQb28v+vr6mJqdnR3s7++X/TdSFhLo9XrMz88zNeFwGCs\
rKzAYDDCZTMzKfX19zXwf","mUAcx2FxcRFarTavJpPJwOl0oqmpCaIoora2lgkfCARKB7Lb7ejq6mIGWF1dxfn5Ofx+f0GYslKmUCiQyWTg8XjyLn55eYHf","70drayuCwWBRAc/OzkoDkmUZoigWFSQUCiEUCv0vH34OAAghaaVSiWqZQqEAISSdA1Kr1VJjY2O2W\
kDNzc1Uo9H8lQPieX7L","ZrMlqgU0NDT0ged53+cpuxQE4Y+xsbHHt4YZHR39KAjC7qe2zJftmNWbm5ufNzc3dZFIhKskiNFozFqt1oTBYPhdp9P9QgjJ","5mtYfZ9MJt+nUql3HMd9V6GG1T8ajeZvrVbrI4SE8S3bv2DFadQ9pNEdAAAAAElFTkSuQmCC"].join(
"");var rg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACMAAAAkCAYAAAAD3IPhAAAB8UlEQVR42tXXO0gcQRjA8f+sogGFiEFyRLBKlUrEaKz0yoQc","VhohQvARsbILWuQIhGCrportFYEgWORRWAgiRjBNBAshRTrBbS6KRkRxx2aEQ3d3dm/\
25cI2u/P47cx8O99Ahi6RRqf3PsjW","GhizJDkpWbeLfEEImTgmNysfyQt+Ak0Vjz/bRfEyccz99/IrgsKNKZL0WSksjE63x1LQbqWwZO64Gh3+WBkJpLV9yUot8BGo","rxwxYBo4DNlgP/DM491v4JNqfQPBAzVlZSFZbbzLvD0lnKvOr98PQ0JeAOcebR0DfUEbM\
sUM+kD+A/kwX2WC0Y1IPuziqRYz","FNXUmGJ0kN5qwyosZgS48Kh3CPSYxHgYzKgP5AB4YvrDCYrRQbqj+PsFwYz5QP4BXVH9inWY8aQgOsxrDeRx1JuUF2YCcDze","l8E9FYgD880HIoG5uLZvWeVdAhqygpHALtCeFYwETlX+YyWFWfOJqsp11hI35p0qlwf2NGV\
t4GlcmOK1si3AD00dB1gA6qLE","zPicQt8AZxrUFtARBeZtgHrdwN8Ao7QMDAPNcaedTcBSwCBY1DVmGo4HwADwCjgx7SuqQ1xJ7VU7Jo1EeaLcVZneolorqWJQ","UzWp8uDvYVG1wKbL8fbIEPULKABtwHOV92xzm65LEs9vRwINrIEAAAAASUVORK5CYII="].join(
"");var og=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACMAAAAkCAYAAAAD3IPhAAACCElEQVR42tXXO2gUQRjA8f93BhUUDEowKFhZWQVJTFKZKxWD","lQ9QEI2KlZ3EwiCI2PqoTJtCEMHCR2EhBFFBGwWLgIWd4DUxQQ2i5P42VwS9vdu93Xs\
45e7MN7+dmW9mB3qoRDc63Xbdnetg","qiSDyovKDPeJsOOYwRvucZVXQP+ax/cqM3Gi45jt13xEMPnPFMlEqQsLY7jeY4OhUheWzMa6xiofSz2SSPNf5FmfegfYsHbE","gOmIWM4STT0MHEx4/S4i7taivyTYUZuyxZDnm7dwq3Ixqli/7M4IOab+Toj1XZ1IGygXR\
j3aAPJDLWf5qpYxKUakTMYhbgmj","Hi9kavJiUkD2t5RTWTHqaXU1od2yOt5ygmfBqGcaQJbUsVy7TVpMCsho7q0vDUadagD5qu4rZB9uhlHPdgTSDKOeawIZKfSE","SsKo59VqwvtFdbjw4zKhs8cNIKo323J223qZUzf1CkZ1QR3qFYzqT3VaLXUKM98gq9aus4F\
2Y67W6pXVz03qVtQD7cLM/FV3","QH3apE1Vva2uLxJzOaF+qJfUX01Qb9S9RWCupGg3qn5KMUoP1ZPq1nb/dvarD1ImwWyzeLnSMSKWIuIIcApYydtXIZe4iJgD","hoEPeeIUdqOMiAVgDJgFql3F1EArEXEBGAeeZEX1Aa/rXG+/5US9BSbVXcAhYAR4z/9U/gDr5\
LJX+I+e9QAAAABJRU5ErkJg","gg=="].join("");var rp=["data:image/svg+xml,",'<?xml version="1.0" encoding="UTF-8"?>%0A<svg id="_%E5%9B%BE%E5%B1%82_1" data-name="%E5%9B%BE%E5','%B1%82 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">%0A  \
<defs>%0A    <style>%0A   ','   .cls-1 {%0A        fill: %23fff;%0A      }%0A    </style>%0A  </defs>%0A  <path class="cls-1"',' d="M10,0C4.48,0,0,4.48,0,10s4.48,10,10,10,10-4.48,10-10S15.52,0,10,0ZM7\
.3,16.34h-3.65v-3.65h3.6',"5v3.65ZM11.82,16.34h-3.65v-3.65h3.65v3.65ZM11.82,11.83h-3.65v-3.66h3.65v3.66ZM11.82,7.31h-3.65v-",'3.65h3.65v3.65ZM16.34,7.31h-3.65v-3.66h3.65v3.66Z"/>%0A  <rect x="3.65" y=\
"12.69" width="3.65" h','eight="3.65"/>%0A  <rect x="8.17" y="12.69" width="3.65" height="3.65"/>%0A  <rect x="8.17" y="8','.17" width="3.65" height="3.66"/>%0A  <rect x="8.17" y="3.66" width="3.65" h\
eight="3.65"/>%0A  <','rect x="12.69" y="3.65" width="3.65" height="3.66"/>%0A</svg>'].join("");var op=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1klEQVR42t2YSYgdRRjHf7V091syeU4m0Uw0MYtGcCFuMYo3","8eBFxYMKXgyIZxEVRETx4tGjByEHPal4ETwEby4XjQQ3cAsuUbLMJDPJmHlbV1d5+Kp\
n+m0ziSCKDUV3v+qu+tf///2//uqp","EELgP3Ro/mOH/TsvBSCE2OJ9eShAKzkr9Q8DCoD3oLVMyjoTOi/P6UsApibFUMlCuVIfBgf+5Rx8cQK+PwPzHSgCbEjh6hbc","thVuvByaiTxbVN4NQcZTlwKoCGDU6H3u4d1v4K2j8PHv0O0BRUSvYzPSrp2Bh66HJ2+Ba\
6ZHJx6eY12GLjg40YbpFLbU4KM/","4LkP4cgxIAcSkU4BykQwCnxsFNJaLXjmTnjhLgFxsgOba9C0F8GQj1q9eQpe/Q6OzcGshns2wXvfQm8BjBZAvojBHFbBrLBk","QSegDbgY9Qf2QG7g6BLs3QTP74PHd4zKtwLIx7F+7MB1nwId2GHh+BywKCB0H3wvMlRKpSq\
tZCoBUrlXKehU2MHCzAyc9dL3","/X1wXXN17gGXlT9sz+CNG2BfEz6bg6dOQ5JB7iSw8atyrPicCKbKVgQYLBQGbApew+4WvH0z/NqF7bXRZDiiZF3Dk9vgXA73","/wBBgUPOK5OHITuqyqqGGYtSOgU6gyNn4ZsleHrP4DATM3URhIQXj8FcB0wK3lTksJVrVXFWx\
WErz5hB9wVAJfDSj3C8I6/7","tQAFxIqLDt5dANUAn8SYsJWWDJ1NjJlkqOlBgMGAtnChC++cjEYKawAqOz+5APOAyiBkQD22GpDFc3ldbekQsHRoIZExlcDh","hRh6alA6O8wQwOe96A4geMmuAx8riwSWH7K7GQJQlS6C8UqY+noZlhxstGsAKo8TAUJdekMEoeI\
5GKA/5DQ9xvZ6CEw12IGl","HObzVUBqHKDy69zTkGawx8KigrMK8krSU30IJUN+vKsGmNODYEo1en7UqYOSxY6NCjYa2J7ANg1/apgzMG9gOYWQR8kKUD6m","hDBG+3EVQczcBpgyg0RMlGxnAkpDlkDdwBYLVxo4n8DpHsz34byDXiExtpK1/ZgzlWslk4cCtiawJ\
V2nHiqR3l2D15SAahoB","hYGZBGZTWOrDOQdnHJzJ4XwB/aKSxd0QmEqc6VjK7J+Gmh78bIwA0vH9/ZmwNO/h8hSyEpSGnoUNFqZy2ORgq5W8dcrBfAGF","i4srIMQBVZQuWHBRpkdmV1ONniRZWTXUFRzcAC8vwjWJAEgtpFquGxYafVjOBWgzh5aBjQ7+0NDWIkv\
JUogBnlhIFdzTggdm","VhPxmiWsjuMcnILDXfi5gCkLTkMjE2B1I1K2E2j2YclCPYeag1YOpywsFpAHWWBNwYyBzQZmLLyyRxY3zM5YQKVhmgpuzuDQ","Euy00DAwpSFRYDXULdRyYauZi4SXFbAph60O2h66XuqhuhJHJRp2N2Bvc9RdEyvGIqaTD9pw/5ywcUcCe\
1O4KoFpLWCtF1ny","AnoO2g66BSw76Dgpd3NfqcsRVlyA21vwxLbB6mVNhgDeaAtVvQA/ObhMQ0ML/XUN1oI10PDgLEx56HvoOnFcEe+dj+bzq1un","nztwsgfbssEsPfZbVlrwPKs18+kAvxXQLARMQEqSaQOJgZoFFYSRfiH5qeNj0gzyW9eDK/scLBcXsXNVMYU\
A3JXJymwU9LiH","3xz8msNuAzs0LMdkZ4w4qJHIVmhLBgeaMJNJXV23UDMSe20vzprNLnIrXVaizzbhzrp8b4ocFvrwSwGP1uHhOtxkYcELE70Q","F6KgULDZiiHubUpGXvKwkItMbQcPboYNZlSuidug8sFOgEPL8FVXYuixKbglkf4LAV5fFtddYUTKRIk0t1phs\
awIv+1I3OCl","Vt9VHw9m3Z3ruBd8hdov+/B+R4K9peVTcK2B/akE56QxApe4c62+WJS5KSYxPTToqQKO5dI3a2CXnbwI1tlGrwvoYv58UPDv","/x0znNWrwNS/CWhSDfa/+gftL+WCQe8Wa1o9AAAAAElFTkSuQmCC"].join("");var sp=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAIGklEQVR42p1YXUhU6xp+vrXGtMkOgo05ppRYcKRsxkpOhCBq","BrqtxiACdTdCHOquuqidUEmF3XjTz9XZe2eBUVdRQWFmEBhpkxV2TrOzuhLnnO1PopW\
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
LzU","0tISB1pWVuabmZl5mZg8ttNCsisZ3T6jk2Q4HB4oLS31JdPx3RdWksm6sPqZ5MPEE8o3KGrxNMgLq5aWloVfWNlp9+7dagJQ","r3VSuWXN4x9slvpgfbtl7fF+TVYy+j9ZUlhWiGd8cgAAAABJRU5ErkJggg=="].join("");var ip=["data:image/svg+xml,",'<svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/sv','g">%0A<rect width="140" height="140" rx="16" fill="url(%23paint0_linea\
r_11734_16342)"/>%0A<path ','d="M69.9184 20L18.4663 110.622H30.3901L75.9619 30.5141L69.9184 20Z" fill="%2317CFCF"/>%0A<path d','="M85.7622 48.0376L36.2703 110.788H49.5008L91.1524 57.8841L85.5989 48.03\
76H85.7622Z" fill="%2317','CFCF"/>%0A<path d="M106.506 84.42L101.279 75.241L55.2175 110.622H72.3682L106.506 84.42Z" fill="%','2317CFCF"/>%0A<path d="M115.98 101.109L79.5554 110.622H121.534L116.144 101\
.109H115.98Z" fill="%2','317CFCF"/>%0A<defs>%0A<linearGradient id="paint0_linear_11734_16342" x1="70" y1="0" x2="70" y2="','140" gradientUnits="userSpaceOnUse">%0A<stop stop-color="%23314040"/>%0A<sto\
p offset="1"/>%0A</l',"inearGradient>%0A</defs>%0A</svg>%0A"].join("");var ap=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACl0lEQVR42u1WPUskQRSsft06s4KCzi6IoxsIRgYmgqF/QvwP","gqEYCJuY+AsMTMz9SM0FwVAQE8FATWRYVBZlnd3Z7vcuuHPA05lzF+9uuZsHDQPv0VN\
dVVPTCoCgj4rQZ1UAKgAVgP47QKbn","kxBBKfVhT0TAzD3tq/otqbtiSCkFrTWcc1heXsbS0hKccyCilBUiwsHBAQ4PD9PZbkt6Wdvb25JVOzs7AkCMMV3v2xVDo6Oj","8DwPnU4HnufBWgvnHIwxaDQaiOMYAwMDuLm56VmyXA8REbTWYGZUq1WcnJygVCqBmTEyM\
pIau9FoYHFxEXd3dzDG4OnpCdZa","KKUgIl0b/lNUTkxMZErUbDZlbGxMepX/l5K9nmxubg6zs7OI4xgzMzOpQZVSuLq6wtnZGTzPQxRFaLfbIPoea1NTU1hYWAAz","p9HAzDDG4PLyEufn5x+yl8kQEQkA2dvbe8dGp9MREZHV1dX3p/th4vX19Uw29/f3cw2fm9R\
a62ydJTu+rLVgZiRJ8s4veXtm","5tDry7a2tnB0dIQ4jjE9PY3NzU0QEZgZKysrmJ+fh+/7qNfr2NjYQLvdhlLqzWJm1Go1XF9fw/d9XFxcAEBuPn3KbOPj45ky","xHEsQRCks2tra2kvSRIJw/BrcoiIYIwBM2NoaAhRFMH3fTjnMDw8nLLw/PyMSqWSpnar1cLj4\
yOUUmg2myiVSjDGgIhSOb8k","qcvlsoRhKEEQyO7urlhrpdVqibVW6vW63N7eShRFUqvVJAgCmZyclHK5/PuS+v7+Pn1+eXmB1jo1aaVSSXthGOLh4eHP/lxP","T09RrVaRJAm01hAROOcwODiI4+PjN7N5X+S/df34ma28C1o3rPQ1Q8UlvwBUACoA/e36BitOKWk\
7TYLyAAAAAElFTkSuQmCC"].join("");var lp=["data:image/svg+xml,",'<?xml version="1.0" encoding="UTF-8"?>%0A<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" ve','rsion="1.1" viewBox="0 0 32 32">%0A  <rect width="32" height="32" fill\
="%23FFDD00"/>%0A  <g fill','="%23000000">%0A    <path d="M23,26v-2h3v-5l-2-2h-4v2h-3v5l2,2h4ZM20,20h3v3h-3v-3Z"/>%0A    <rec','t x="12" y="17" width="3" height="3"/>%0A    <polygon points="26 12 23 1\
2 23 9 20 6 17 6 17 9 20',' 9 20 12 17 12 17 15 26 15 26 12"/>%0A    <path d="M0,0v32h32V0H0ZM29,29H3V3h26v26Z"/>%0A    <po','lygon points="15 26 15 23 9 23 9 17 6 17 6 23.1875 8.8125 26 15 26"/>%0A  \
  <rect x="12" y="6" w','idth="3" height="3"/>%0A    <polygon points="9 12 12 12 12 15 15 15 15 12 12 9 9 9 9 6 6 6 6 15 ','9 15 9 12"/>%0A  </g>%0A</svg>%0A'].join("");var sg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAo0lEQVR42u3YMQoDIRAF0FFG0+opzF28QtpcKnWuk35Pod1C","MoymCqTLriwhZP/vhIH/ihFBQ2/pvfta652+mBjjwRjzeJ0t/VgAAujvQLxidrLWnkZ\
KWmtXIjpuDZpDCLcRUCllxg4BhGv/","KSLic86XkRIR8c65bUGqykR0HgGp6rQUhB0CCCCAAAJoN689M/uU0jRUwuyXzhp8NmCpAdob6AmLYSsrbN4XNgAAAABJRU5E","rkJggg=="].join("");var ig=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAp0lEQVR42u3YMQoDIRAF0DGupvEOtgFvY502l0qd66QRBqw9","gywkMpgqkC4bWULI/t8Jwn/FiKiil4QQbK31Rl+Mc27PzPfnekc/FoAA+jvQ9MHe3Hs\
/jpQopS5EdFgbNJdSriMg7/2MGQII","x/5djDE2pXQeKYkx2tbauiCt9UREpxGQ1jovBWGGAAIIIIAA2sxtLyKWmfNIiYjYxQ8CfDZgqAHaGugBijwvtIzxkAIAAAAA","SUVORK5CYII="].join("");var cp=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAE3UlEQVR42u2Yf0zUdRjHX9+T44cgcOBxiUL8UEo4EPAkPEmE","EivQzTVnK3VTtD9sZmvr19pCo9mmuZa2mgq2BihuubLSBJGJJilKzPOEEs/jhx4eIHc\
g4P2mP5LLC8U7w+XKz1/ffb/P8/m8","9jzvz+fzfB9BKN86xEM0RDxk4xHQ/wMoPjCUwsQ5ZMsiGScI/x5QsNiHT1PmsT9jEUaLiXXTUtDkreYLxbPMDp00JkBeblEL","AvnRcgoT59Bg7CSlogST3cbW3+sJFHuzMDyWfco8In/Y5fRRhMj4KDED3c1+3mw4htFqH\
psITZsg4fT8l8kMi2CDupbWgT5M","dpvze5/VQllrE6K/pW532gI+b27AYDHx1vRZY5eyReExHNRpWXbqEFdv9rs9sYCAAAgeaswtDd24Q7hfjU1ipkR2V5+VdYfZ","mjKP2IBgtjSdeTCi1t0c4FdDJwCpkjDC/fzvanu2R0+1vo0ijcpt/bgt6uFRb9BTb9A/0HN\
oVCB50ERejIgDoPJaK+d7uwFI","CAplrnQKJS2NTluZrz+XcvNd/Md7ebnY3DdQqLcvhUkZZEqn8J7qBADlyjxquq6gG7zBiugE1tVXc7Jb5/TRmwaYerD4ngvK","fMdjtJgxO+zuAxXIlQzarKRUlCAWiRiwWTnc0cKmpAxyJkWhqCylz2rxOB0b5UpWRMUjEgTyj\
n/rjPg9gbxFImo623kjLpU1","sYkoKsvotZqp6WwnwEt8Rxipz3jO5LwyKtATE0KQffclK6MTWB4Vz9vnjruvoaK0HEpamkg/sodeqxmJty9LI58kWSIlKViK","ytjlYm+wmFha++OoQDsU89k+MxuFRMaHF055Jup19dWUtjYB8Lh/INVZS9hxSUV522/snZ3Lpsb\
TlN36DmAbcnC5v3dUoMU/","H2BJRBwl2kZquq54BtR729nROtCHsmovetMgAEeuteI3ztVV4u3LPmXeiHmsDgcF6lo0/Ub6bVa+0l7wfJdZHA4ywyKouNaK","5dZu8BJE5MfIKb6sxuywu+ySrLAIBu02dmlUI+aaGhBMuTKXNXWVOGBEqt0C2qiupTApg4YFy3n33\
HFCvH0pkCvZoK51sZvs","F8CW5ExiAoIw221U6dtGzFWlbyNbFsnX6c//qU3NebY3N3gGdN1iYu3ZKuRBE9k5az4Wh52nj5Y7L1exSMT6uFTWTk3m48bT","LDulpmfxa7xz261usJjZeStiMl9/8usqANg8Y67nQMND3dvN/vaLAE6YrLAIPkvN4mS3DkVlKT0WEwA\
OhjBY/tJdYeIcJ9A3","7RcpTluAAM53Y3KXLQyP4f2EdFbVVXC2x/VOG7RZXRb7ICHd+by9uYFjne0AdzwM7xvop44WDnZocQyN/m+5Pi6VUB8/Xo9L","YdvFBrdAPCo/Joh9nGfNMMyskMf4JDlzhG1ysJRVMXKePlrO6phEZgRLx7ZA+153mdzwaErTX2CyXwCBY\
m+2pWZTnJbDgauX","Rtg7bqsYgXtG0+OUNd8w8NSRPeRHyznxzEv4iMaxW6tGUVmGxWF3FvnDC6uMXRRpzrM5eS47NCq3U+UsfT1pNgSLfSiQz+a5","SdEUaVRkSKeQIgnjUIeWEu0Ffrne8Y8LNOF+uh/xgaEsi5pOlb6Nms527ENj10ARHrVjHgH914D+AMyf6Qf\
a+31XAAAAAElF","TkSuQmCC"].join("");var dp=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADSklEQVR42u2YTWgVVxTH/+e+ecl7JppgKSJKYgJV/CBqWwwk","GEVBSyUgra3iM4hiC0p3Iq0bFbOui9qt1J0gdONCwQ+eKLQSibGKGlrUhyboI6J5H7k\
zmXn3nC40NbbGN1+hGy/cxcyce/jN","Oeee+d8B3o93Dwq78MSJwZmplPlFBJsBJP79/MkTPfjTsTstrKhteHjnn379WmFgslmx0mnvHIDOqWz6rt1qSKiaWmHvAoBm","v75VuPg439u26bRtg6nmw4fFmUpZqLHSTR3tlzZMW4TOni19qLU5WM0u/9RJKZUEALiuH\
AZwflqAtDYHIFRXzW6sTAl6BWQ7","5pNpSdnp04/TWvM32jaoMivGECllQSkLFVdqv919e0PsEXrxIv01xDRWsxOhAlHyA5q0hwtl/s5P2qxg6fL2QKp3CmZ4E/Uz","MZ4/q3TFGqHe3uFFWnOnH1tjmJV603U+7zb8/OPQwu4t80Ym329qQpGITGAg1zF7xGcjrVS\
YReSf6xl1luzd15prXlDX/+C+","rp9s++A+7gBYFgjoyJGsVSyYHr/wpsIi8vKllYLsP7Awl0onWkpl523mSwOnLJ+ftxFSmeMfSDABtGbd7JzrmRbXM/E1RnuM","eyRA8bNhiDAAoPWjhlSh5CK2Tp3J/DVLa7c7yG405nWEbMerd8YpPqDiqPOVQGYEAWIWI/wSq\
Fh0QRQj0Jiu9FBwUWMzj3tE","yWSp7AXSOO8E6ui40WxrszqMHvCMezeZUMvtMVMtQsY3kC57O8JKFMPer5ZKLndsrqYDh4KkLBNWUSaS7nE2NUd1matEiM74","Ampr+/1jAIvDAuVyu0bnzz054miTwtRAQ8ryen0BJURlJLTifvUJ4fHLtpbPgLd2sd8Uq8zla10\
jPoBECfVtjXqCqK+pPejY","/FxkUhEJHkPxlesDXVcBEl+njpVtfesFcjECy72bt9qXhFmoplBY2/+vc9l/gNYuyKaE8EVEvyY2oMKs9CYAjRGBRmMDEqFM","5LgT3Y0FaMWKgUYQPo/MI5yNBYjY/RJAbUSevEpaZ2IBEsi2yOkS+qG//1MdUw1RewQUJqJDN2+vO\
hnftic6BaAURGUAeATg","FJhWD/yxqvf9H67pHn8DjTCGevdDfW4AAAAASUVORK5CYII="].join("");var ag=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" width="115" height="100" fill="none" viewBox="0 0 115 10','0"><path fill="black" fill-rule="evenodd" d="M57.5 0 115 100H0z" clip-\
rule="evenodd" style="fill',':black;fill-opacity:1;"/></svg>'].join("");var lg=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" width="115" height="100" fill="none" viewBox="0 0 115 10','0"><path fill="white" fill-rule="evenodd" d="M57.5 0 115 100H0z" clip-\
rule="evenodd" style="fill',':white;fill-opacity:1;"/></svg>'].join("");var cg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADlElEQVR42u2YQUgqXRTHj2mI1RRuAhdFJrmrTfbCyFVJEEEE","kpvaBEEQCdImc2GLolWLhIgg3AVRuBAiTASNAkEiqaDQRWkEkmGFlZqS/7er5ht9jV/\
5fS7egbO4M+cefjPzP+feOwIAoDKy","Cioz+wv0FyifBYNB2tvbKx+g5eVl8ng85QGUzWZpa2uLIpFIeQA5nU6Kx+O8gQgltLe3N3R2doKIIBaLkUgkvpxTUiCHwwEi","eneHw/HlnIpSV9dnOzo6+n811NHRwRpLpdL/TkPBYBAmkwm/fv3C5OQkkskkcrkc+vv7I\
RAIMDg4iGQyWToNPTw8wOFwYHZ2","FiqViqUVIsLExMR77OPjI++8RQNlMhnMzc1BIpFwID67WCxGNpst+kFFxWji9vaWhoaGyOfzFYxhGIZkMhlptVoSiUTFC48v","udvtRmNjI+dNKJVKrKys4OrqCqlU6tta/BLo4OAAer0eAoGABSIUCjEzM/MjEF8CBQIBGAw\
GNDc359WHQqHA/v5+SZopB+jk","5ASVlZV5Qaqrq2E2m3mV748BhUIhDgjDMDAYDIhGoyi15f1kAwMDEIlEaG9vx9LSUlF95Lsm+O4xKBaLkd1up0gkQgBIoVCQ","SqWitra20pb9P+3w8BB6vb6g3iQSCVpbW7G+vs4pmLW1NWxubuLi4uJ7nfrs7AwWiwUtLS1/7\
NKfvb6+npVDo9Gw7vf29iIW","i/EDen19hcvlwtTUFORyOW+Iz97Q0MDKOTo6yonp6elBLpcrDOTz+TA2Noba2lrO5KqqqqKAtFotK7fZbM4b5/V6uRu0+/t7","GhkZIbVaTTabjRKJBEtvRqORXl5eyGg08tYowzCscTqdzhsXCATYG7RwOExqtZo2NjYKJu/q6iI\
iou7ubt5ANzc3rPHx8XHe","OIFA8AGUSCSor6+PQqHQj+8a/X4/Wa1Wury8JKvVSl6vN2+cUqn8KPvV1VVeetje3gYA2O3292s6nQ6pVAoulws6na5gG/iT","MwyDp6enD1F7PJ731VwkEmF6ehqxWAzPz8+Yn59/n7izs8MBcjqdLNFGo1EsLCygqamJN5DJZOKWv\
dvtxuLiIs7PzzlVZ7PZ","YLFYkE6nAQB+vx9CoRBSqRTxeLzgmWx3dxfDw8Ooq6vLC1JRUYHx8XHWzvJfLx13d3dUU1NDEomE13H69PSUwuEwXV9fUyaT","IZlMRhqNhuRyOVvc5fZL7zeyVkucJxIGGAAAAABJRU5ErkJggg=="].join("");var dg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADl0lEQVR42u2YTUgyXRTHz0SaklkYWotQCbKCkIqKoOgDkWrj","os9FqwoiWhi0CgpyYbUKMYQgahMtDDdBtChbVWihK1cp2dcm2vRpJjX5fzYv9czr2GO\
W7+viOTCLO3Pm8Lv3/s+Zc4chIlAa","WQalmf0F+gvEZ6WlpdTW1pY+QGNjY9Ta2poeQAKBgHp7e0mlUqUHUHt7O+Xn5ycMRP8UxpRcGRkZODw8BABEIhHk5OQk8l7q","gAwGA343g8Hw50mkOrt+t5qamv9XQx6PhzO+vb397zSk0WgwOzuLo6Mj2Gw2iMViMAyDr\
a0tRKNRbGxsQCwWp05DeXl5MBgM","mJmZgcfjwb9tcXHx3Tc3N/crsb8GIhAIMD09jXA4jM8sEokgMzMzmckm7lxQUACXy/UpyMPDA/x+P2w2W7Lbn5ijTqfDxcVF","DIDf78fo6CjUajVEItFP6PFzh8bGRtjtdkSjUQ4Iy7KYm5v7KYjPgSorK2G1WhEMBnm35eT\
kBE1NTakqqNwbWq0WLy8vvCCh","UAhmsznR9P0ZoJKSEl6hWq1WFBYWphIk/pZtbm7i9fUVXq8X4+PjX60j37qY7x6DFAoFdXV1kUqlIoZhKBgMktfrJZ/PRyzL","JhUzqZk0NDTAbrfH1Vs4HIbP58PQ0FBMwgwPD6Ovrw9lZWXfK4wVFRUwmUwIBAJI1K6vrzkx9\
vb2OM+dTifkcnliQEKhEHq9","HgsLCzg9PUUydnl5yYm5uroa47O7uwuGYeID1dfXY2VlBff39zEvPz09fQloZ2eHE9tsNvP6NTc3xzZoMpmM1tbWyO120+Dg","IEmlUo7YLBYLZWdnk8ViSVigj4+PnLFIJOL1q6qq4jZoarWa3G439ff3xw3ucrmIiOjg4CBhoKK\
iIs64urqaP7OADyCpVErb","29uk0Wh+vGusq6sjo9FIxcXFZDQaqaWlhdcvEAh8wI2MjCSkh+7ubhAROjs73+85HA6IRCLo9Xo4HI64ZeBPLYtEIvnQ0PHx","8fuSsSxL8/PzpFAoSCKR0NTU1Dv58/NzzMyWl5cpEomQ0+mknp4eUiqVNDk5Sefn5wmvos1mo1Aox\
C2MOp0OExMTKC8vj8m6","gYEBmEwmZGVlgYhQW1sLlmVxc3MDmUwW90zW0dGB9fV13N3d8a7M29sblpaWOJ1l0p8OuVxOoVCId9X4jtNarZbUajUplUoS","CoV0dXVF+/v7dHZ2xvFl0u2X3i8S9iHoH7Th8gAAAABJRU5ErkJggg=="].join("");var pp=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAG4klEQVR42s1YX0wTaxb/zbRQRmrLwEoKen3gRogECQmY6C6J","WZMbYwhKFJ9cow/gLrz5YIgSYgMEdMX4sImLoiYSBcQskYCShgrZgPiHshhJVtyqxZa\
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
6hKKCpm","s5nV6/WHeJ7/ITEx8fuEhIQkjuMMHMfpdTqdbjWe4zidLMtyOByWVr8TBGFJEIRFURQDgiDMLiws/D0QCPylqqrqqdra/wL9","sVACZcHr7AAAAABJRU5ErkJggg=="].join("");var up=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAK8UlEQVR42rWYe4xd1XXGf2ufx33OjM3DzxIXxzW4bkUgEREl","qQJqYyAVjeqMSeQKCAGmtE2ayMzD4xmfOfYM88IhrlrwJIFS12qqGUDUUniVR9KioBI\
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
XMywfi+hP2j+oNiK1+eLRGJYFShpRWrNMtfDnWxZ/du3OXLidvn0s//W8OqSaa9u1hhp+x3XS5K58RTGLDPVPkaEJ9O","w0pOv6PXwFznqLbkDJvEsCpN+c+dnfLD/0tL778BRdXNEFW7gpoAAAAASUVORK5CYII="].join("");var mp=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHzklEQVR42u2Xa4xdVRXHf2vtc869d95DaqnSgKBWmaLhkRIV","SYkEYhXlkcyEgEpEM6TlQweQgLRye7EIQUhFIEgVIgGi9oagJIqN4RU+EAXKsxBU3i1\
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
1B3","8f0ExkMKJzCjKD5o+T+y/1f7Nw+CfER3e5ZUAAAAAElFTkSuQmCC"].join("");var fp=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACWklEQVR42u2Yy08TURTGvzt3hmljQRa2pkIyXTgJKzQSu6AJ","CQs0wVZ84AO3+h9oNHVBdIHuWBlZKJpoWLGAhpr42EB0QaIsaBc1QiA0aJpISZTWEmb\
mjgsJk4HSB3Y6RHt2d+aem1++87hn","hnzR23TsI+Owz6wGVAP654D4ch3m5igSnzm4D+nw+1VQaiPQ4KADz56L0Dc7l+RjGHqUheRjBf0SCYpk0ghGe0BFvSt/+yOl","NsZYjKLvmmvH8+ZmhkhkDQ5xd98HD50YGanbWo+PZSDL2t5yiDGC6WkesThFf38OHR2q6\
f3yMofRUbE6Sb20RHG2x4XrNw4g","maS4cnkDQ4+z6Lu6YdoXiQjVAQrfdWJxceeWm7fW4fEwU47Mz3PWAqVXOczO5i8hp0NH70WzShMTddYCraZJQcdg0JxL0VcC","GCPWAelFak+SNLS2GpWSSnH4+Ina26lDQXPYohUI218BdXcrEARDyrfveOTWiX1AjY06AgE\
jlzIZgqlJwd7LNRRUtlUbby9Q","Z6eChnojbO8/CFhJk8oDkRLPFEWg65ShkqYBb14XC5tu7TwUCm1rktHC1eY5bDFQ2wkG7xHjKonHKWZm8udSoF3FwQaLgThO","R+iMWaV79x348dMc9+PHVAwM/KrsxLibnetRMDzsgLYp1MICRe8lF053KZCPahgfW4Mss+rN1\
JKP4fwFs0rfvnJ48VKE/6Ra","EkxBhZqaGJ4+yW6tvd7iB4bDOax8J5ic+lNlPA/cuZ0rOuLuaYQt90MglSJoadHgdpd3PKn9bKgB1YD+N6DfCFTBlSkXm/EA","AAAASUVORK5CYII="].join("");var hp=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHoElEQVR42q2Yf4xdRRXHP+fMve++3S7ttt0WCnS3hXZtENBq","TVpTBQwINRjRBoxaE6IYCBEjMcYETEr1D7URkYYEEv7BQIIiGkmBGCMY5EdKaUuppYV\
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
"");var gp=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACMUlEQVR42uWXz2sTQRTHv2927bYFoQiCf4BHEUGkB8VfIDZo","q6XgrYpWPKhIrIgXwYCCSKDosUIokosELz1YPShCQQyCZxElWMFLUUSx3TTZma8HIXT\
bdbMVZ0jxHd8MzIf3fbzvG4HDmH7B","rYZ4vyKtfcGWwQPyBQB8l0A6wvGE9Ozgod8wzoGosR1ELZZUeIhODrHSK9PcWPfQn+HxbyeOypvlOSuShcSwRHzQ7p4h7wGw","D0RtDjND8cWomZU5O01t8BHk/VRogvVFmUWnR6yu5TL3Q5kBJy8bNTU6Ku9SJSOZh5ZjL\
mYkiWLSQQuoUmFXuMCDjpSpnjot","X1OBGg10Gy1jLmgU8AHrJRKHRWmSe8SYu3YMTebOnFcjfzpOnENsmmED7LRksdW0Uz95pCMHWsIBn6wZKPLUbls9Mj+P73/t","9pMF9uoAgQ2weoD6+LiEa/Iy3cNHAHM2gIImzwIoZQaaKrB70Zh9tpZHpb2nmXsIAH762CY\
Gb63QUGoXrsvn9TsYCwWqPqNH","nNiIMnOXCl2vUyXr081dpKo4+Rpp7wqAdCCtJSd0I5Hy1OP2Td2UTxTecYAT5m+vXtI6u6mL+egIBUPtTVtq1ya8f17FVZIZ","g4sABjL8YYo2KhQDmrjMnqWG3puxtjPWgX4swQvITEv+Ju2/xP8Qsmxxkltj0SuBbI7NJPDcj\
dKG566AWpLdPNncAS39jK+K","Ya/2qy4r1AKikaGEtfXZ1bIsuAT6BWjLzQUZUjTlAAAAAElFTkSuQmCC"].join("");var uk={nous:{name:"Nous Research",light:Vh,dark:Qh,source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{name:"Fireworks \
AI",light:jd,dark:jd,source:"https://fireworks.ai/icon.svg"},openrouter:{name:"OpenRouter",light:Xh,dark:Zh,source:"https://openrouter.ai/brand"},novita:{name:"Novita AI",light:Ld,dark:Ld,plate:"dark",
source:"https://novita.ai/logo/logo_small.svg"},lmstudio:{name:"LM Studio",light:Hd,dark:Hd,source:"https://lmstudio.ai/brand"},anthropic:{name:"Anthropic",light:Jh,dark:_h,source:"https://www.anthrop\
ic.com/press-kit"},claude:{name:"Claude",light:Yd,dark:Yd,source:"https://www.anthropic.com/press-kit"},openai:{name:"OpenAI",light:$h,dark:eg,source:"https://openai.com/brand/"},xai:{name:"xAI (Grok)",
light:tg,dark:ng,source:"https://x.ai/legal/brand-guidelines"},qwen:{name:"Qwen",light:Vd,dark:Vd,plate:"dark",source:"https://github.com/QwenLM/qwen-code"},alibabacloud:{name:"Alibaba Cloud",light:Qd,
dark:Qd,source:"https://www.alibabacloud.com/"},xiaomimimo:{name:"Xiaomi MiMo",light:Xd,dark:Xd,source:"https://platform.xiaomimimo.com/"},tencentcloud:{name:"Tencent Cloud",light:Zd,dark:Zd,source:"h\
ttps://cloud.tencent.com/"},nvidia:{name:"NVIDIA",light:Jd,dark:Jd,source:"https://www.nvidia.com/"},huggingface:{name:"Hugging Face",light:_d,dark:_d,source:"https://huggingface.co/brand"},gemini:{name:"\
Google AI Studio",light:$d,dark:$d,source:"https://aistudio.google.com/"},vertexai:{name:"Google Cloud Vertex AI",light:ep,dark:ep,source:"https://cloud.google.com/icons"},deepseek:{name:"DeepSeek",light:tp,
dark:tp,source:"https://github.com/deepseek-ai/awesome-deepseek-integration/tree/main/docs/_logo%20svg"},zai:{name:"Z.AI",light:np,dark:np,source:"https://z.ai/"},kimi:{name:"Kimi (Moonshot AI)",light:rg,
dark:og,source:"https://moonshotai.github.io/Branding-Guide/scenarios/04-k-only/"},stepfun:{name:"StepFun",light:rp,dark:rp,plate:"light",source:"https://www.stepfun.com/"},minimax:{name:"MiniMax",light:op,
dark:op,source:"https://agent.minimax.io/"},ollama:{name:"Ollama",light:sp,dark:sp,source:"https://ollama.com/"},arcee:{name:"Arcee AI",light:ip,dark:ip,source:"https://www.arcee.ai/"},gmi:{name:"GMI \
Cloud",light:ap,dark:ap,source:"https://www.gmicloud.ai/"},kilocode:{name:"Kilo Code",light:lp,dark:lp,source:"https://kilo.ai/"},opencode:{name:"OpenCode",light:sg,dark:ig,source:"https://opencode.ai\
/brand"},bedrock:{name:"Amazon Bedrock",light:cp,dark:cp,source:"https://aws.amazon.com/architecture/icons/"},azurefoundry:{name:"Microsoft Foundry",light:dp,dark:dp,source:"https://learn.microsoft.co\
m/en-us/azure/architecture/icons/"},vercel:{name:"Vercel",light:ag,dark:lg,source:"https://vercel.com/geist/brands"},actual:{name:"Actual",light:cg,dark:dg,source:"https://actual.inc/favicon.svg"},commandcode:{
name:"Command Code",light:pp,dark:pp,source:"https://commandcode.ai/brand"},deepinfra:{name:"DeepInfra",light:up,dark:up,source:"https://deepinfra.com/media-center"},meta:{name:"Meta",light:mp,dark:mp,
source:"https://dev.meta.ai/"},nebius:{name:"Nebius",light:fp,dark:fp,source:"https://nebius.com/"},ramp:{name:"Ramp",light:hp,dark:hp,source:"https://router.com/"},upstage:{name:"Upstage",light:gp,dark:gp,
source:"https://www.upstage.ai/resources/brand-resource-center"}},mk={nous:["nous"],fireworks:["fireworks","fireworks-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:[
"lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","openai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:[
"xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding",
"kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],
bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alibaba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-\
cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-\
chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebiu\
s-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["solar","upstage"]},fk=new Map(Object.entries(mk).flatMap(([e,t])=>t.map(n=>[n,e]))),es=o(e=>uk[fk.
get(String(e??"").toLowerCase())]??null,"providerLogo");function Ft({slug:e,letters:t,className:n}){let r=es(e),s=gm().renderedMode==="dark";return r?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${r.plate===(s?"dark":"light")?" plate":""}`,"data-bra\
nd":r.name,children:a("img",{alt:"",draggable:!1,src:s?r.dark:r.light})}):a("span",{"aria-hidden":!0,className:n,children:t})}o(Ft,"ProviderMark");var pg=5e3,ug="modelCatalogs",hk=4,bp=new Map,xp=null,ii=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),Ja=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),yp=o((e,t)=>Ja(e).find(n=>n?.slug===
t.slug),"rowOf");function mg(e){xp=e??null,bp.clear()}o(mg,"keepCatalogs");function fg(){let e=We(xp,ug);return Array.isArray(e)?e.filter(Array.isArray):[]}o(fg,"saved");var hg=o(e=>bp.get(e)??{providers:fg().
find(([t])=>t===e)?.[1]},"settledOn");function gg(e,t){let n=ii(e),r=ii(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(gg,"keepListed");function gk(e,t){let n=hg(e),r=Ja(t).map(s=>s.total_models>ii(s).length?gg(yp(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));bp.set(e,{providers:r}),Ee(xp,ug,[...fg().filter(([s])=>s!==e).slice(1-hk),[e,r]])}o(gk,"settle");var bk=o((e,t)=>Ja(
t).length?{...t,providers:t.providers.map(n=>gg(yp(e,n),n))}:t,"keepModels"),xk=o((e,t)=>Ja(t).some(n=>ii(yp(e,n)).some(r=>!ii(n).includes(r))),"leavesOut");function ai(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:hg(l),since:null},u=await r(),h=p.since!==null,f=h&&c-p.
since<pg;return h&&!f&&!xk(p.first,u)?(s?.promise===i&&gk(l,u),{answer:u,source:l,since:null}):{answer:bk(p.answer,u),source:l,since:f?p.since:Date.now(),first:f?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?pg:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(ai,"catalogRead");var bg=o(()=>ft()?.route?.connectionId??qo(),"answering");function Mr(e,t=!0,n={}){let r=$(I.state.gateway),s=bg(),i=ai(Te(),[j,"models",s,e??"profile"],()=>s,()=>je("model.options",e?{session_id:e}:{},
3e4));return ye({...i,queryFn:o(l=>Ls(l,()=>bg()===s,i.queryFn),"queryFn"),enabled:t&&r==="open",staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,...n})}o(Mr,"useModelOptions");var yk=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function Ak(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return yk.find(([l])=>l.test(i))?.[1]??null}o(Ak,"helperProvider");var wk=o(()=>null,"NO\
NE"),li=Yt(wk);function _a(e){let n=Mr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return le(()=>{let i={model:r,provider:s};return l=>Ak(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(_a,"useHelperProviders");var xg=o(e=>Fe(li)(e),"useHelperProvider");function fo({status:e,model:t=null}){let n=xg(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[es(n)?a(Ft,{className:"cs-b-hp-logo",slug:n}):a(z,{name:"hubot",size:13}),a("i",{className:"\
cs-b-hp-dot","data-status":e})]})}o(fo,"HelperAvatar");var yg="buildHelperWidth",$a=320,kg=420,Ag=16,wg=o(e=>Number.isInteger(e)&&e>=$a?e:null,"saved"),vg=o((e,t)=>Math.round(Math.max($a,Math.min(e,t-kg))),"fitWidth");function Eg(e){let[t,n]=R(()=>wg(We(e,
yg))),r=be((s,i=!0)=>{let l=wg(s);n(l),i&&Ee(e,yg,l)},[]);return[t,r]}o(Eg,"useHelperWidth");var Sg=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function vk(e){let[t,n]=R({now:null,max:null});return ge(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let d=Math.round(s.getBoundingClientRect().width),p=Math.max($a,i.clientWidth-kg);n(u=>u.now===d&&u.max===p?
u:{now:d,max:p})},"read");if(l(),typeof ResizeObserver!="function")return;let c=new ResizeObserver(l);return c.observe(s),c.observe(i),()=>c.disconnect()},[]),t}o(vk,"useBounds");function Kg({width:e,
onWidth:t}){let n=G(null),r=G(null),[s,i]=R(!1),l=vk(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs\
-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"measure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.
max??void 0,"aria-valuemin":$a,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"true":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(
p=>{let u=p.key==="ArrowLeft"?Ag:p.key==="ArrowRight"?-Ag:0;if(u&&!r.current){p.preventDefault();let{room:h,width:f}=d(p.currentTarget),g=vg(f+u,h);g!==f&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===
0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&
(u.last=vg(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),onPointerUp:c,onPointerCancel:c})}o(Kg,"PanelEdge");var el={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Ng({name:e,text:t},n){let r=at({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(vt(t))?`${r} · ${t}`:r}o(Ng,"toolLine");function Cg(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Ng(t,!t.done):t?.text??""}o(Cg,"helperLine");function Bg(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Ng(n,t&&r===e.tail.length-1))}o(Bg,"helperTail");function nr(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(nr,"helperElapsed");function Rg(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>nr(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&nr(l,t)!=null?l.startedAt+nr(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(Rg,"groupElapsed");var Tr=o(e=>e==null?"":_o(e),"elapsedWords");var kk=2500,Ek=10,Sk=[];function Kk(e,t,n,r){let[s,i]=R([]);return D(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let f=0;f<Ek;f++){let g=await eh(e,n,d);if(l)return;if(g&&
typeof g.available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(f){h=!pe(f).notLoaded}!l&&r&&h&&(c=setTimeout(
u,kk))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(Kk,"useHelperTranscript");function Mg({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=Fe(zt),l=e?.items,c=e?.helpers,d=le(()=>tr(
l??[]),[l]),p=le(()=>Za(Xa(d,c),n),[d,c,n]),u=p?.status==="working",h=_t(u),f=_a(e),g=Kk(t,e?.runtime??null,p?.id??null,u),b=le(()=>Jn(g,u).filter(K=>K.kind!=="user"),[g,u]),A=G(null),x=G(!0);if(ge(()=>{
x.current&&A.current&&(A.current.scrollTop=A.current.scrollHeight)},[b]),D(()=>{p||Ra()},[p]),!p)return null;let w=el[p.status],y=Tr(nr(p,h));return a(li.Provider,{value:f,children:m("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(Kg,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(fo,{model:p.model,status:p.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${et(p.model).name}`:"Helper"})]}),w?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:w}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Ra,type:"button",children:a(z,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
K=>{let k=K.currentTarget;x.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:A,children:[p.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Wh(b,i),!u&&p.summary&&!b.some(K=>K.kind==="assistant")?a(Jt,{featuredPaths:Sk,item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(fo,{model:p.model,status:p.status}),a("span",{children:[w,y].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(q,{onClick:o(()=>{Pa(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(q,{onClick:Ra,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(Mg,"HelperPanel");var Pg="buildModel",Ap=he({saves:0,unsaved:null});function Nk(e){let t=We(e,Pg);return t&&typeof t=="object"?t:{}}o(Nk,"saved");function Ck(e,t){Ap.set({saves:Ap.get().saves+1,unsaved:Ee(e,Pg,t)?null:
t})}o(Ck,"save");var Bk=o((e,t)=>!e||!Nr(e)&&Cr(e).some(([n])=>n===t),"effortAllowed");function Tg({effort:e,...t},n){return e&&Bk(n,e)?{...t,effort:e}:t}o(Tg,"withEffort");var tl=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),nl=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),wp=o((e,t,n)=>nl(e,t)?.capabilities?.[n]??null,"modelCaps"),rl=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function vp(e,t){let{unsaved:n}=$(Ap),r=Mr(null,t),s=n??Nk(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=tl(r.data),c=wp(l,i?.provider,i?.model),d=Tg({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!rl(u,r)||Ck(e,Tg(u,wp(l,u.provider,u.model)))},"update"),r]}o(vp,"useDraftPick");function ts(e){let[t,n,r]=vp(e,!0),s=le(
()=>tl(r.data),[r.data]),i=nl(s,t.provider)?.slug??t.provider,l=wp(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:Ho(i,l),effortOpen:rl(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,...Ma(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(ts,"useNewChatModel");var Wt="*starred",Bn=o((e,t)=>`${e}:${t}`,"starKey");function ci(e,t,n,r){return le(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||et(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Wt)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Bn(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(ci,"useModelRows");function di({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Wt,"Starred",a(z,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Ft,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
z,{name:"add",size:14})}):null]})}o(di,"ProviderRail");function Rk({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=et(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(z,{name:"check",size:11}):null}):null,a(Ft,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(z,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(z,{name:i?"star-full":"star-empty",size:12})})]})}o(Rk,"ModelRow");function pi({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:f,empty:g,withProvider:b}){let A=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(z,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&A&&!(p&&!c(A))&&(x.preventDefault(),h(A))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(w=>a(Rk,{closed:p&&!c(w),many:d,
mark:t.get(w.provider),on:c(w),onChoose:h,onStar:f,row:w,starred:u.has(Bn(w.provider,w.model)),withProvider:b},Bn(w.provider,w.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(pi,"ModelList");
var ns=o(e=>()=>{e(),I.navigate?.("/settings?tab=providers")},"connectProvider");var Mk="Quicker replies. Uses more of your plan",Tk={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1};function ui(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===t:n===0)?0:-1,onKeyDown:o(
i=>{let l=Tk[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"onKeyDown")}}o(ui,"radioProp\
s");function Og({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Nr(e),l=Cr(e),c=Kn.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effort",children:[m("div",{className:"cs-b-mp-ehe\
ad",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:et(t.model).name}):null]}),a("div",{"aria-label":"Effort",className:"cs-b-mp-levels",role:"\
radiogroup",children:l.map(([d,p,u],h)=>m("button",{...ui(l.map(([f])=>f),t.effort,h,f=>f!==t.effort&&s(f),n||i),"aria-checked":t.effort===d,disabled:n||i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"\
radio",title:u,type:"button",children:[p,t.effort===d?a(z,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?[a("b",{children:"Fixed"},"b"),"This model h\
as a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Og,"EffortColumn");function Ig({speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,
onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[["normal",!1,"Standard","Standard speed"],
["fast",!0,[a(z,{name:"zap",size:11},"zap"),"Fast"],Mk]].map(([c,d,p,u],h)=>a("button",{...ui(["normal","fast"],t?"fast":"normal",h,f=>f==="fast"!==t&&i(f==="fast"),s),"aria-checked":t===d,className:d?
"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),n?a("span",{className:"cs-b-mp-held",children:r?
"Switches after this turn":`Switches when ${re} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Providers":"Manage providers",a(z,{name:"chevron-right",
size:11},"go")]})]})}o(Ig,"SpeedBar");var Pk=560,Ok=500,Ik=440;function Dk(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(Dk,"panelArea");function ol(e){let[t,n]=R(()=>{let s=We(e,"buildModelStars",[]);return new Set(
Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Ee(e,"buildModelStars",[...i])},"toggle")]}o(ol,"useModelStars");function Dg({ctx:e,value:t,pending:n=null,waiting:r=!1,
confirm:s=null,options:i,onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:f=!1,up:g=!0,draft:b=!1}){let[A,x]=R(!1),[w,y]=R(null),[K,k]=R(""),[E,N]=ol(e),B=G(null),
M=G(null),v=i?.data,S=le(()=>tl(v),[v]),P=b?null:v,C={model:n?.model??t?.model??P?.model??null,provider:n?.provider??t?.provider??P?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??
!1},T=le(()=>$n(S),[S]),O=nl(S,C.provider),U=O?.slug??C.provider,F=!!(v&&C.provider&&!O&&Array.isArray(v.providers)),V=O?.capabilities?.[C.model]??null,W=w===Wt||S.find(te=>te.slug===w)?w:O?.slug??S[0]?.
slug??null,Y=S.find(te=>te.slug===W)??null,L=K.trim().toLowerCase(),ce=!L&&W===U&&Ho(U,V),X=ci(S,W,L,E),_=C.model?et(C.model).name:"Default model",[oe,Ne]=R(null),se=!!(oe&&oe.width<Ok),Ie=!!(oe&&oe.width<
Ik);ge(()=>{if(!A||!B.current?.getBoundingClientRect){Ne(null);return}let te=o(()=>{if(!B.current)return null;let Re=B.current.getBoundingClientRect().left,{start:Me,end:xe,clip:mt}=Dk(B.current),ot=Math.
min(Pk,xe-Me-24),Tt=Math.max(Me+12-Re,Math.min(0,xe-12-Re-ot));return Ne(bt=>bt&&bt.left===Tt&&bt.width===ot?bt:{left:Tt,width:ot}),mt},"measure"),qe=te(),ue=typeof ResizeObserver=="function"&&qe?new ResizeObserver(
()=>te()):null;return ue?.observe(qe),window.addEventListener("resize",te),()=>{ue?.disconnect(),window.removeEventListener("resize",te)}},[A]),D(()=>{if(!A)return;k(""),y(null);let te=o(()=>M.current?.
focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(te):te();let qe=o(Re=>{B.current&&!B.current.contains(Re.target)&&x(!1)},"away"),ue=o(Re=>{Re.key==="Escape"&&(Re.preventDefault(),
x(!1))},"key");return document.addEventListener("mousedown",qe),window.addEventListener("keydown",ue),()=>{document.removeEventListener("mousedown",qe),window.removeEventListener("keydown",ue)}},[A]),
D(()=>{s&&x(!0)},[s?.message]);let ae=o(te=>{x(!1),!h&&(b||te.model!==C.model||te.provider!==U)&&l(Ma(C.fast,te),te)},"choose"),Z=o(()=>x(!1),"close"),ee=Y?Y.total_models??Y.models.length:0,de=L?null:
W===Wt?[a("b",{children:"Starred"},"b"),se?null:a("span",{children:"· from every provider"},"n")]:Y?[a("b",{title:Y.name,children:Y.name},"b"),a("span",{children:se?`· ${ee}`:`· ${ee} ${ee===1?"mod\
el":"models"}`},"n")]:null,Se=L?"No model matches.":W===Wt?"Star a model with its ☆ to keep it here.":!v&&!i?.isError?"Loading…":i?.isError?"Could not list the models.":"No provider is connected.";
return m("div",{className:"cs-b-mp",ref:B,children:[m("button",{"aria-expanded":A,"aria-haspopup":"dialog",className:`cs-b-mp-chip${A?" open":""}${F?" warn":""}`,disabled:h,onClick:o(()=>x(!A),"onClic\
k"),title:C.model?`${C.model} · ${O?.name??C.provider??""}`:"Model and effort",type:"button",children:[F?a(z,{name:"warning",size:12}):a(Ft,{className:"cs-b-mp-mark",letters:T.get(O?.slug)??Bh(U),slug:U}),
a("span",{className:"cs-b-mp-name",children:F?`${C.provider} is signed out`:_}),F?null:a("span",{className:"cs-b-mp-dot",children:"·"}),F?null:a("span",{className:"cs-b-mp-effortname",children:Br(C.effort)}),
!F&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(z,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${re}\
 finishes this turn`,children:"next message"}):null,a(z,{name:"chevron-down",size:11})]}),A?m("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${se?" narrow":""}${Ie?" tiny":""}`,
role:"dialog",style:oe?{left:oe.left,width:oe.width}:void 0,children:[s?m("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(q,{onClick:p,size:"sm",children:"\
Use it"}),a(q,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,m("div",{className:"cs-b-mp-body",children:[a(di,{marks:T,onConnect:ns(Z),onTab:o(te=>{y(te),k("")},"onTab"),providers:S,
tab:L?null:W}),a(pi,{empty:Se,groups:X,head:de,marks:T,onChoose:ae,onStar:o(te=>N(Bn(te.provider,te.model)),"onStar"),placeholder:"Search models",query:K,search:M,setQuery:k,picked:o(te=>te.model===C.
model&&te.provider===U,"picked"),stars:E,withProvider:!L&&W===Wt}),a(Og,{caps:V,disabled:h||f,narrow:se,onEffort:c,shown:C})]}),a(Ig,{disabled:h||!!s,fast:C.fast,held:r,narrow:se,onFast:o(te=>d(te,{model:C.
model,provider:C.provider}),"onFast"),onManage:ns(Z),speed:ce})]}):null]})}o(Dg,"ModelPicker");function Ug({ctx:e,stored:t,chat:n,disabled:r}){let s=Mr(n?.runtime??null);return a(Dg,{ctx:e,confirm:n?.
pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>_f(t),"onCancelConfirm"),onConfirm:o(()=>{Zn(t,{confirmed:!0})},"onCon\
firm"),onEffort:o(i=>{Ta(t,{effort:i})},"onEffort"),onFast:o(i=>{Ta(t,{fast:i})},"onFast"),onPick:o((i,l)=>{Ta(t,{...i,fastOk:Ho(l.provider,l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Ug,"C\
hatModelPicker");function kp({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Dg,{ctx:e,draft:!0,disabled:i,effortLocked:!rl(t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(
l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(kp,"DraftModelPicker");var Ep=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function mi(e){return`Build ${Ep(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(mi,"buildPrompt");var rs={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function fi({ctx:e,href:t,children:n,variant:r="link"}){return m(q,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(z,{name:"link-external",size:12})]})}o(fi,"ExternalLink");function Gg({command:e}){return m("div",{style:{...rd.row,gap:4},children:[a("code",{className:"font-mono",style:rd.code,children:e}),
a(ea,{appearance:"icon",label:"Copy command",text:e})]})}o(Gg,"CommandLine");async function Rn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
I.notify({kind:"info",message:s?n:t})}}o(Rn,"revealOrCopy");function qg({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(fi,{ctx:e,href:rs.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(qg,"Footer");function sl({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(sl,"PageHead");function os({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=R(!1);return a(At,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(q,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(z,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(os,"AsyncButton");function ht({children:e}){return a("p",{className:"cs-lede",children:e})}o(ht,"Lede");function Pr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Pr,
"Small");function zg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(zg,"Facts");var Fg="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Ge({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Fg,pathLength:100}),a("path",{className:"run",d:Fg,pathLength:100})]}),a("span",{children:e})]})}
o(Ge,"Working");function Sp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Sp,"playableSha");function Uk(e){return e?.web?.buildId??Sp(e)}o(Uk,"playableIdentity");function ss(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=Uk(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(ss,"playableUpdate");function jg(e,t){return t?.isError?pe(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Ve(t.error,"run the player"):e?.
id===Et&&t?.data?.error?String(t.data.error):null}o(jg,"playerFailure");function Or({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||jg(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(q,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(z,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Or,"PlayerNotice");function Wg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Ge,{children:`Starting the player for ${e.title}…`})})}o(Wg,"Starting");
var Gk=8e3;function qk(e,t){let[n,r]=R(null);return D(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),Gk);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(qk,"useFrameShown");function Ir({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let f=qk(c??null,s),g=null;if(e){let b=n?.data;jg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(ht,{children:b.error}),Kt(e)?null:a(os,{icon:"comme\
nt-discussion",run:o(()=>wn(p,e,mi(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[f?null:a(Wg,{game:e},"starting"),a(um,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Wg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Ge,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[g,h]})}o(Ir,"PlayerStage");function is({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(ht,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(q,{onClick:t,size:"sm",variant:"default",children:[a(z,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(is,"PlayerAway");var Lg=0,hi=Yt(!0),as=Yt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Hg=he(null),Vg=he(null),Qg=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function zk(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||I.state.gateway.get()!=="open"||!t.isActive()||Qg(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?I.requestProfile(i.route,Hn,c,d):I.request(Hn,c,d),"queryFn")}).catch(
()=>{})}o(zk,"recoverOpen");function Xg(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[j,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:Qg(l)+ +(l.state.fetchStatus!=="idle")}]));Vg.set({target:t,isCurrent:n,attempts:i})}
o(Xg,"recoverPlayerOpens");function Yg(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Yg,"unavailable");function ls({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=Fe(hi)&&d,h=Te(),f=$(Vg);$(I.state.connectionId??Hg),$(I.state.profile??Hg);let g=Pe(),[b,A]=R(null),[x,w]=R(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:Yg(s,null),key:++Lg})),
y=b?.key===x.key?b:null,K=Yg(s,y),k=l&&u?ss(s,y):null,N=x.visit!==g&&(!y||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==K||k&&k!==x.build,
B=N?{target:c,visit:g,id:t,reload:n,enabled:r,empty:K,build:k,key:++Lg}:x;N&&w(B);let M=le(()=>[j,"player",...e?[e]:[],t,n,B.key],[e,t,n,B.key]),v=ye({queryKey:M,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1}),{url:S,buildId:P,romSha256:C,builtAt:T}=v.data??{};return D(()=>{if(!r||!u||!f)return;let O=h.getQueryCache().find({queryKey:M,exact:!0}),U=f.attempts.get(O);U&&(f.attempts.
delete(O),zk(h,O,t,U,f))},[r,u,f,h,M,t]),D(()=>{r&&S&&A({key:B.key,url:S,buildId:P,romSha256:C,builtAt:T})},[B.key,r,S,P,C,T]),v}o(ls,"usePlayerQuery");var $t=he(null),en=o(e=>{$t.get()!==e&&$t.set(e)},"claimLive"),Mn=o(e=>{$t.get()===e&&$t.set(null)},"releaseLive");var Fk={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Kp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(Kp,"targetKind");function il(e,t){let n=Kp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":Fk[n]??"Part of the screen"}o(il,"targetLabel");function Zg(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(Zg,"targetRect");async function cs(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await wt(Wm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Ve(n,"save screenshots")}}}o(cs,"saveCapture");function Wk(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(Wk,"annotationText");async function al(e,t,n,r=()=>!0){if(!t||Kt(t)||!r())return;let{path:s,failure:i}=await cs(t,typeof n.image=="string"?n.image:"");r()&&(await wn(e,t,Wk(t,n,s),r),i&&I.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(al,"annotateGame");async function ll(e,t,n,r=()=>!0){if(!t||Kt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await cs(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await wn(e,t,c,r),l&&I.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(ll,"askAboutGame");function Jg(e){let[t,n]=R({}),r=e.frame.annotating;return D(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:be((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(ct.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(ct.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(ct.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(ct.MARK_REMOVE,{id:s}),"remove")}}o(Jg,"useA\
nnotate");function _g(e){let t=Zg(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(_g,"markPosition");function jk(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Kp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(jk,"markDetail");async function $g({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){I.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await cs(t,d.image)),!!l())){if(!i()){c(u);return}Lk({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o($g,"sendMarks");function Lk({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${il(u.
name,u.role)}`,image:u.image,detail:jk(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);ja(e,d,p),l&&I.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(Lk,"attachMarks");var eb={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function rr(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):eb[e.key]&&r.length?r[(s+eb[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(rr,"moveFocus");var tb="[role^=menuitem]";function Np({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=R(!1),d=G(null),p=G(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return D(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),f=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(tb)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",f,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(z,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):rr(h,h.currentTarget,tb),"onKeyDown"),role:"menu",children:r.map(h=>m("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(z,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(z,{name:"check",size:12}):null]},h.id))}):null]})}o(Np,"BarMe\
nu");var Tn=Object.freeze(["fit",2,3,4]),ds=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),Hk=o(e=>({width:sd*e,height:Rf*e}),"screenAt"),Yk=o(e=>{let t=sd*e/Tf;return{width:t,height:t/Mf}},"deviceAt");function Vk(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(Vk,"largestStep");function nb(e,t,n){let r=e==="device"?Yk:Hk,s=Vk(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Tn.filter(l=>l==="fit"||l<=s)}}o(nb,"playerSize");function dt({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(z,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(dt,"BarButton");function Qk({scale:e,fits:t,onScale:n}){
return a("span",{"aria-label":"Size",className:"cs-ip-seg",onKeyDown:o(s=>{let i=rr(s,s.currentTarget,"[role=radio]");i&&n(Tn[Number(i.dataset.index)])},"pick"),role:"radiogroup",children:Tn.map((s,i)=>a(
"button",{"aria-checked":s===e,"data-index":i,disabled:!t.includes(s),onClick:o(()=>n(s),"onClick"),role:"radio",tabIndex:s===e?0:-1,title:s==="fit"?"As big as fits, in whole steps":`${s} times the Ga\
me Boy screen`,type:"button",children:ds(s)},String(s)))})}o(Qk,"ScalePicker");function rb({title:e,hint:t,prefs:n,setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,panelToggle:p,onAnnotate:u,onShot:h,
onMore:f,onFull:g,onClose:b}){let A=s.find(x=>x.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:`\
Playing ${e}`}),a("span",{className:"cs-faint cs-ip-hint",children:t}),a("span",{className:"cs-grow"}),n.view==="device"?A?a(Np,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,
checked:x.id===A.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:A.name}):null:a(Qk,{fits:l,onScale:o(x=>r({scale:x}),"onScale"),scale:n.scale}),a(dt,{icon:"device-mobile",label:"\
Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device",text:"Chromatic"}),p,a("span",{className:"cs-ip-sep"}),a(dt,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${re}`,onClick:u,text:"Annotate"}),a(dt,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(
()=>c.press("sound"),"onClick")}),a(dt,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(dt,{disabled:!d,icon:"devic\
e-camera",label:"Screenshot into the game's captures",onClick:h}),a(Np,{disabled:!d,icon:"ellipsis",items:[{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"d\
ebug-stop":"record",label:c.recording?"Stop recording":"Record a video"}],label:"More",onPick:f}),a(dt,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(dt,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(rb,"ControlBar");function ob({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(z,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(dt,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(dt,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(ob,"AnnotateBar");function Xk({mark:e,onColor:t}){let n=G(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(Xk,"Colors");function Zk({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:il(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:_g(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(z,{name:"close",size:12})})]}),e.colors?.length?
a(Xk,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(Zk,"MarkCard");function sb({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(Zk,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${re}. Change its colours here to try them on the frozen frame.`})]})}o(
sb,"AnnotatePanel");var Jk=[["← ↑ ↓ →","move"],["Z","A"],["X","B"],["Enter","Start"],["P","Select"]];function dl({className:e="cs-ip-keys"}){return a("div",{className:e,children:Jk.map(([t,n])=>m("span",{children:[
a("kbd",{children:t}),` ${n}`]},n))})}o(dl,"KeyHints");var _k={untested:`${re} didn’t test this`,review:"Needs your review",failed:`Failed in ${re}’s test`,reported:`Reported · ${re} is on it`};function $k({
item:e,build:t,asking:n,onToggle:r,onWorked:s,onWrong:i}){let l=e.state==="fixed"?`Fixed in #${t} · check it again`:_k[e.state];return m("li",{className:"cs-ip-check","data-state":e.state,children:[m(
"label",{children:[a("input",{checked:e.state==="done",disabled:e.state==="reported",onChange:o(c=>r(e,c.target.checked),"onChange"),type:"checkbox"}),m("span",{children:[a("span",{className:"cs-ip-ch\
eck-text",children:e.text}),l?a("em",{children:l}):null]})]}),n?m("div",{className:"cs-ip-ask",role:"group","aria-label":`What happened with ${e.text}`,children:[a("span",{children:"What happened?"}),
m("div",{className:"cs-row",children:[a(dt,{icon:"check",label:"It worked",onClick:o(()=>s(e),"onClick"),text:"It worked"}),a(dt,{icon:"comment-discussion",label:`Something's wrong: tell ${re}`,onClick:o(
()=>i(e),"onClick"),primary:!0,text:"Something’s wrong"})]})]}):null]})}o($k,"CheckItem");var e2=new Set(["untested","review","failed","fixed"]);function t2({playtest:e,build:t,onWrong:n}){let[r,s]=R(
null),i=o((l,c)=>{c&&e2.has(l.state)?s(r===l.key?null:l.key):e.tick(l.key,c)},"toggle");return a("ul",{className:"cs-ip-checks",children:e.items.map(l=>a($k,{asking:r===l.key,build:t,item:l,onToggle:i,
onWorked:o(c=>{s(null),e.tick(c.key,!0)},"onWorked"),onWrong:o(c=>{s(null),n(c)},"onWrong")},l.key))})}o(t2,"Checklist");function n2({ready:e,onAsk:t,onAnnotate:n,onShot:r}){return m("div",{className:"\
cs-row cs-ip-moment",children:[a(dt,{disabled:!e,icon:"comment-discussion",label:`Ask ${re} about what the game shows now`,onClick:t,primary:!0,text:`Ask ${re}`}),a(dt,{disabled:!e,icon:"inspect",label:"\
Annotate",onClick:n,text:"Annotate"}),a(dt,{disabled:!e,icon:"device-camera",label:"Screenshot",onClick:r})]})}o(n2,"Moment");var cl=o(({children:e,extra:t=null})=>m("div",{className:"cs-ip-sh",children:[
a("span",{children:e}),t]}),"Heading");function ib({layout:e,note:t,playtest:n,build:r,ready:s,onWrong:i,onAsk:l,onAnnotate:c,onShot:d}){let[p,u]=R(n.items.length?"try":t?"note":"controls"),h=Po(),{done:f,
total:g}=n.counts,b={note:t?m("div",{className:"cs-ip-sec",children:[e==="side"?a(cl,{children:`${re}’s note`}):null,a("p",{className:"cs-ip-note",children:t})]}):null,try:g?m("div",{className:"cs-i\
p-sec",children:[e==="side"?a(cl,{extra:a("b",{className:"cs-ip-count",children:`${f}/${g}`}),children:"Try this"}):null,a(t2,{build:r,onWrong:i,playtest:n})]}):null,controls:m("div",{className:"cs-ip\
-sec",children:[e==="side"?a(cl,{children:"Controls"}):null,a(dl,{className:"cs-ip-keys stacked"})]})},A=m("div",{className:"cs-ip-sec",children:[e==="side"?a(cl,{children:"This moment"}):null,a(n2,{onAnnotate:c,
onAsk:l,onShot:d,ready:s})]});if(e==="side")return m("aside",{"aria-label":"Play-test",className:"cs-ip-panel",children:[b.note,b.try,b.controls,A]});let x=[["try",g?`Try this · ${f}/${g}`:null],["no\
te",t?"Note":null],["controls","Controls"]].filter(([,y])=>y),w=b[p]?p:x[0][0];return m("div",{"aria-label":"Play-test",className:"cs-ip-panel tabs",children:[a("div",{"aria-label":"Play-test",className:"\
cs-ip-tabs",onKeyDown:o(y=>{let K=rr(y,y.currentTarget,"[role=tab]");K&&u(K.dataset.tab)},"onKeyDown"),role:"tablist",children:x.map(([y,K])=>a("button",{"aria-controls":`${h}-panel`,"aria-selected":y===
w,"data-tab":y,id:`${h}-${y}`,onClick:o(()=>u(y),"onClick"),role:"tab",tabIndex:y===w?0:-1,type:"button",children:K},y))}),a("div",{"aria-labelledby":`${h}-${w}`,id:`${h}-panel`,role:"tabpanel",children:b[w]}),
A]})}o(ib,"PlaytestPanel");function ab({counts:e,onOpen:t}){let n=e.complete;return m("button",{"aria-label":"Open the play-test panel",className:"cs-ip-fold",onClick:t,type:"button",children:[a(z,{name:"\
checklist",size:14}),e.total?a("span",{className:n?"cs-ip-pill ok":"cs-ip-pill",children:n?"✓":String(e.left)}):null,a("span",{className:"cs-ip-vt",children:n?"All checked":e.total?`Play-test · ${e.
left} left`:"Play-test"})]})}o(ab,"FoldedPanel");var db="inlinePlayer",lb={view:"screen",scale:"fit",finish:"",panel:!0},Cp=he(null);function pb(e){let t={...lb,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Tn.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:lb.finish,panel:t.panel!==!1}}o(pb,"clean");var cb=o(e=>Cp.get()??pb(e.storage.get(db,null)),"current");function ps(e){
let t=$(Cp)??cb(e),n=be(r=>{let s=pb({...cb(e),...r});e.storage.set(db,s),Cp.set(s)},[]);return[t,n]}o(ps,"usePlayerPrefs");async function ub({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await cs(e,n);s()&&(i?ja(t,[{key:i,path:i,name:"this frame"}],r):(jo(t,r),I.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(ub,"attachFrame");async function mb({bridge:e,game:t,stored:n,playtest:r,item:s,canUseBackend:i}){i()&&(r.report(s.key,s.text),await ub({game:t,
stored:n,canUseBackend:i,image:await e.snap(),text:`When I tried “${s.text}”, `}))}o(mb,"reportCheck");async function fb({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await ub({game:t,stored:n,
canUseBackend:r,image:await e.snap(),text:`About what ${t.title} shows here: `})}o(fb,"askAboutMoment");var r2=12,hb=o(e=>String(e).trim().toLowerCase(),"keyOf"),o2={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},gb={failed:0,untested:1,review:1,todo:2};function s2(e){
let t=o((s,i)=>(s??[]).map(l=>({key:hb(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${hb(s.id)}`,text:Js(s),state:o2[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>gb[s.state]-gb[i.state])}o(s2,"reportChecks");var Bp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function bb(e,t,n={}){
let r=n[t]??Bp(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,f])=>Number(h)>=Number(l)&&Number(h)<t&&f.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":"fixed",from:Number(l)}));for(let l of s2(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.key]?"done":r.reported[l.
key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(bb,"checklist");function xb(e,t,n,r){let s=e[t]??Bp(),i={...s.ticks};return r?i[n]=!0:delete i[n],Ab({...e,[t]:{...s,ticks:i}})}
o(xb,"withTick");function yb(e,t,n,r){let s=e[t]??Bp(),i={...s.ticks};return delete i[n],Ab({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(yb,"withReport");function Ab(e){let t=Object.keys(e).
map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,r2).map(n=>[n,e[n]]))}o(Ab,"trim");function wb(e){let t=e.filter(r=>r.state==="done").length,n=e.filter(r=>r.state!=="done"&&r.state!==
"reported").length;return{done:t,total:e.length,left:n,complete:e.length>0&&t===e.length}}o(wb,"progress");var kb="playtest",i2=40,vb=o(e=>{let t=e.storage.get(kb,null);return t&&typeof t=="object"?t:{}},"readAll");function Eb(e,t,n,r){let[s,i]=R(()=>vb(e)[t]??{}),l=be(d=>{let p=vb(e),u=d(p[t]??{}),h=Object.
entries(p).filter(([f])=>f!==t);e.storage.set(kb,Object.fromEntries([...h.slice(-(i2-1)),[t,u]])),i(u)},[t]),c=le(()=>n?bb(r,n,s):[],[r,n,s]);return{items:c,counts:wb(c),tick:be((d,p)=>l(u=>xb(u,n,d,p)),
[l,n]),report:be((d,p)=>l(u=>yb(u,n,d,p)),[l,n])}}o(Eb,"usePlaytest");var a2=300,l2=220,c2=34,d2=16,p2=760,u2=.74;function m2(e){let[t,n]=R({width:0,height:typeof window>"u"?800:window.innerHeight});return ge(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=typeof ResizeObserver=="function"?new ResizeObserver(s):null;return i?.observe(r),window.addEventListener("resize",s),s(),()=>{i?.disconnect(),window.removeEventListener(
"resize",s)}},[]),t}o(m2,"useRoom");function f2(e){let[t,n]=R(!1);return D(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscree\
nchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(f2,"useFullScreen");function us({ctx:e,game:t,stored:n,note:r,report:s,build:i,onClose:l,onFrame:c}){let d=`build:${t.id}`,p=$(
$t),u=p===d,h=Fe(fa);D(()=>{(p===null||p==="page")&&en(d)},[p,d]),D(()=>()=>Mn(d),[d]);let[f,g]=R(0),[b,A]=ps(e),x=h(),w=Fe(hi)&&x,{key:y,canUseBackend:K}=Fe(as),k=ls({scope:"build",id:t.id,reload:f,game:t,
queryFn:ha(t.id,h),enabled:u,canRequest:x,followBuild:!0,target:y}),E=G(null),N=G(null),B=be(Oe=>{N.current=Oe,c(Oe)},[c]),M=G(null),v=`${y}:${t.id}:${k.data?.buildId??k.data?.romSha256}:${f}`,S=u&&k.
data?.url?`${v}:${k.data.url}`:null,P=G([]);D(()=>{let Oe=P.current.filter(Ye=>Ye.frame===N.current);if(P.current=w?[]:Oe,w)for(let Ye of Oe)Ye.submit()},[S,w]);let C=yr({ctx:e,frameKey:S,frameRef:N,scopeRef:E,
visible:u}),T=Jg(C),O=Eb(e,t.id,i?.n??null,s),{aside:U}=Fe(Rr),[F,V]=R(()=>!U&&(O.counts.left>0||b.panel&&!O.counts.complete)),[W,Y]=R(!1),L=m2(E),ce=f2(M),X=T.active||F,_=!!U&&!X,oe=!_&&L.width>0&&L.
width<p2,Ne=O.counts.complete,se=G(b.panel);D(()=>{se.current!==b.panel&&(se.current=b.panel,V(b.panel))},[b.panel]),D(()=>{Ne&&V(!1)},[Ne]),D(()=>{if(!T.active)return;let Oe=o(Ye=>{Ye.key==="Escape"&&
!Ye.target?.closest?.("textarea, input")&&T.cancel()},"escape");return window.addEventListener("keydown",Oe),()=>window.removeEventListener("keydown",Oe)},[T.active]);let Ie=k.data?.skins??[],ae=G(null),
Z=o(Oe=>Ie.some(Ye=>Ye.id===Oe),"has"),ee=ae.current?.frame===S?ae.current.id:null,de=Z(b.finish)?b.finish:ee??k.data?.skin??"";Z(de)&&(ae.current={frame:S,id:de});let Se=le(()=>`view=${b.view}&color=${de}`,
[S]),te=!!k.data?.url&&C.frame.ready,qe=o(()=>{C.send(ct.VIEW,{view:b.view}),C.send(ct.FINISH,{id:de})},"sync");D(()=>{te&&qe()},[te,b.view,de]);let ue=_?l2:oe?0:X?a2:c2,Re=ce?{width:screen.width,height:screen.
height}:{width:Math.max(160,L.width-ue-2*d2),height:Math.max(144,Math.round(L.height*u2))},Me=nb(b.view,b.scale,Re);D(()=>{_&&E.current?.scrollIntoView?.({block:"end"})},[_,Me.height]);let xe=o(()=>{V(
!F),A({panel:!F})},"togglePanel"),mt={onAsk:o(()=>{fb({bridge:C,game:t,stored:n,canUseBackend:K})},"onAsk"),onAnnotate:T.start,onShot:o(()=>C.press("screenshot"),"onShot")},ot=o(async()=>{let Oe=N.current;
if(Oe){Y(!0);try{await $g({bridge:C,build:i?.n??null,game:t,notes:T.notes,stored:n,canUseBackend:K,sameFrame:o(()=>N.current===Oe,"sameFrame"),defer:o(Ye=>P.current.push({frame:Oe,submit:Ye}),"defer")})}finally{
Y(!1)}}},"done"),Tt=T.active?a(sb,{annotate:T,layout:oe?"tabs":"side"}):F?a(ib,{...mt,build:i?.n??null,layout:oe?"tabs":"side",note:r,onWrong:o(Oe=>{mb({bridge:C,game:t,item:Oe,playtest:O,stored:n,canUseBackend:K})},
"onWrong"),playtest:O,ready:te}):_?m("div",{className:"cs-ip-aside",children:[a(dl,{}),U]}):oe?null:a(ab,{counts:O.counts,onOpen:xe}),bt=T.active?a(ob,{busy:W,count:T.marks.length,onCancel:T.cancel,onDone:o(
()=>{ot()},"onDone"),title:t.title}):a(rb,{...mt,fits:Me.fits,finish:de,frame:C.frame,hint:C.focused?"keys go to the game":"click the game to play",onClose:l,onFull:o(()=>{M.current?.requestFullscreen?.()?.
catch?.(()=>{})},"onFull"),onMore:o(Oe=>Oe==="restart"?C.press("restart"):C.press("record-video"),"onMore"),panelToggle:a(dt,{icon:"checklist",label:"Play-test panel",onClick:xe,pressed:F,text:"Play-t\
est"}),prefs:b,ready:te,setPrefs:A,skins:Ie,title:t.title}),gn=u?m("div",{className:"cs-ip-stage",children:[a(Or,{game:t,onRefresh:o(()=>g(Oe=>Oe+1),"onRefresh"),player:k,refreshing:k.isFetching}),a("\
div",{className:"cs-ip-screen","data-view":b.view,ref:M,children:a("div",{className:"cs-ip-fit",style:{width:`${Me.width}px`,height:`${Me.height}px`},children:a(Ir,{ctx:e,frameKey:v,frameRef:B,game:t,
player:k,query:Se,ready:te,visible:!0})})})]}):a(is,{onBring:o(()=>en(d),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:oe?"cs-ip narrow":"cs-ip",
ref:E,children:[bt,m("div",{className:"cs-ip-body",children:[gn,oe?null:Tt]}),oe?Tt:null,X||_?null:a(dl,{})]})}o(us,"InlinePlayer");var pl=new Map,gi;function h2(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return gi??=new IntersectionObserver(n=>{for(let r of n)pl.get(r.target)?.(r.isIntersecting)}),pl.set(e,t),gi.
observe(e),()=>{pl.delete(e),gi.unobserve(e),pl.size||(gi.disconnect(),gi=null)}}o(h2,"observe");function ms(e=!0){let t=G(null),[n,r]=R(!1);return D(()=>e&&t.current?h2(t.current,r):void 0,[e]),[t,n]}
o(ms,"useOnScreen");var g2={get:o(()=>null,"get")};function Sb(e,t){let n=$(I.state.profile??g2),r=lt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=ye({queryKey:[j,"gameImage",r,i,s],queryFn:o(async()=>{let c=await wt(
Vm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(Sb,"useGameImageQuery");function ul(e,t){return Sb(e,t).image}o(ul,"useGameImage");function Dr(e){let[t,n]=ms(!!e?.imageVersion),{image:r,pending:s}=Sb(
e,n);return[t,r,s]}o(Dr,"useVisibleGameImage");function Kb({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Kb,"Screen");function Pn(e,t=!1){return!!(e?.webExport&&Sp(e)||t&&e?.rom)}o(Pn,"canPlayInBuild");function b2({game:e}){let[t,n]=Dr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Kb,{className:"cs-b-p\
c-img",game:e,image:n})})}o(b2,"PlayScreen");function ho({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(b2,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(z,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(ho,"PlayCard");function Nb(e=null,t=void 0){let n=he(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=De(ia,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.
set(pe(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Wo.get(),since:n,capture:s,startedChat:e}}o(Nb,"selectionState");async function Rp(e,t){let n=Nb(e,t);return await n.
capture(),n}o(Rp,"playerSelection");function ml(){let e=he(Nb()),t=he(null),n=null,r=o(s=>{n=null,e.set(s)},"accept");return{state:e,mountedGame:t,accept:r,async choose(s){let i=s?Rp():null;if(n=i,i){
let l=await i;n===i&&(r(l),s())}}}}o(ml,"createBuildPlayerVisit");function Cb({state:e,mountedGame:t},n,r,s){let i=n?.id,l=$(t),c=be(y=>t.set(y?i:null),[t,i]),{openFor:d,since:p,capture:u}=$(e),h=$(p),
f=$(Wo),g=f[i],b=g?.fromHistory?g:null;D(()=>{u()},[u,b]),D(()=>{if(!i||r?.busy||r?.opening)return;let y=e.get(),K=g&&g.seq>(y.seen[i]?.seq??0),k=y.startedChat&&[g?.sessionId,g?.conversationId].some(N=>N===
y.startedChat||Xt.get(N)===y.startedChat),E=Number.isFinite(g?.t)?typeof h=="number"&&g.t>h:!b&&h!==void 0;y.since===p&&K&&(k||E)&&e.set({...y,openFor:i,seen:f})},[e,i,f,g,b,p,h,r?.busy,r?.opening]);let A=h!==
void 0,x=s&&!r?.busy&&!r?.opening&&!r?.missing&&!r?.failure;return{playerOpen:!!(A&&x&&i&&d===i&&Pn(n,l===i)),onFrame:c,onPlay:o(()=>i&&e.set({...e.get(),openFor:i}),"onPlay"),onClosePlayer:o(()=>e.set(
{...e.get(),openFor:null,seen:Wo.get()}),"onClosePlayer")}}o(Cb,"useInlinePlayer");function Bb({chat:e,onStop:t}){let n=_t(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(f=>f.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${re} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${re} is ${at(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${re} is writing`:e.activity==="compacting"?`${re} is tidying up the conversation`:e.activity==="prepa\
ring"?`${re} is getting the next step ready`:`${re} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${re} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:$o(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(q,{onClick:o(()=>kn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(q,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Bb,"BuildStatus");var x2=new Set(["project_create","project_create_blank","project_select"]);function Rb(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(x2.has(it(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Rb,"rootOf");var Mp=o(e=>Ca(e)&&!e.assetChange,"canSendAssetChange"),Tp=o(e=>!!(e?.busy||e?.assetChange),"assetRestoreBlocked");async function Mb(e,t,n,r){if(!Mp(Ke.get()[e]))return!1;let s={path:r[0].path,text:n};
ve(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{let u=Ke.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Zo(s.path),ve(e,h=>({...h,assetChange:null,
...c?{lastAssetChange:s}:{}})))},"finish"),p=Ke.listen(d);try{return c=await ao(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(Mb,"sendAssetChange");var bi=Symbol("live image");function Tb({path:e,original:t,edit:n,info:r,onRefresh:s,root:i,canRestore:l}){let c=le(()=>({}),[i,e,t,n]),[d,p]=R({scope:c,picked:null}),[u,h]=R(!1);d.scope!==c&&p({scope:c,
picked:null});let f=be(M=>{p(v=>v.scope===c?{scope:c,picked:M}:v)},[c]),g=be(()=>f(bi),[f]),b=(d.scope===c?d.picked:null)??(n?bi:null),{state:A,asset:x}=Zt(e,b===bi?null:b?`kept:${b}`:t),w=r?.versions??
[],y=w.find(M=>M.current)?.id??null,K=(b===bi?null:b)??x?.versionId??null,k=w.find(M=>M.id===K)??null,E=k?w.indexOf(k)+1:null,N=b!==bi&&!!(k&&y&&k.id!==y);return{currentId:y,loaded:x,older:N,restore:o(
async()=>{if(!(!k||u||!l())){h(!0);try{let M=await De(oa,{path:e,root:i,version:k.id},2e4);if(!M?.ok)throw new Error(M?.error??"It could not be restored.");Zo(e,M.path),g(),I.notify({kind:"success",message:`\
v${E} is back in the game. Build again to play it.`}),s()}catch(M){I.notify({kind:"error",message:M instanceof Error?M.message:String(M)})}finally{h(!1)}}},"restore"),restoring:u,setPicked:f,showLive:g,
shownEntry:k,shownId:K,shownNumber:E,state:A,versions:w}}o(Tb,"useVersionHistory");function xi(e){return e?.at?Cn(e.at):""}o(xi,"versionTime");function y2({path:e,entry:t,number:n,selected:r,onPick:s}){
let{state:i,asset:l}=Zt(e,`kept:${t.id}`);return m("button",{"aria-label":`Version ${n}${t.current?", in the game now":""}`,"aria-pressed":r,className:`cs-v-ver${r?" on":""}`,onClick:o(()=>s(t.id),"on\
Click"),title:`v${n} · ${xi(t)}${t.current?" · in the game now":""}`,type:"button",children:[i==="ok"?a(Sn,{loaded:l}):a("span",{className:"cs-v-ver-ph"}),a("b",{children:`v${n}`}),t.current?a("i",{
"aria-hidden":!0,className:"cs-v-now"}):null]})}o(y2,"VersionThumb");function Pb({path:e,version:t,working:n}){let{versions:r,shownId:s,setPicked:i}=t;return r.length?m("div",{className:"cs-v-vers",children:[
a("span",{className:"cs-eyebrow",children:"Versions"}),...r.map((l,c)=>a(y2,{entry:l,number:c+1,onPick:i,path:e,selected:l.id===s},l.id)),n?m("span",{className:"cs-v-ver pending",title:"Being made now",
children:[a("span",{className:"cs-b-spin"}),a("b",{children:`v${r.length+1}`})]}):null]}):null}o(Pb,"VersionHistory");function Ob({asset:e,checks:t,copyColour:n,gameColours:r,info:s,kind:i,palette:l,setGameColours:c,version:d,restoreBlocked:p}){let{currentId:u,older:h,restore:f,restoring:g,setPicked:b,shownEntry:A,shownNumber:x,
versions:w}=d,y=e.step||e.at?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:e.step==="In the reply"?`Shown by ${re}`:`Made by ${re}`}),e.ask?a("span",{className:"\
cs-v-quote",children:`“${e.ask.length>140?`${e.ask.slice(0,140)}…`:e.ask}”`}):null,a("span",{className:"cs-faint",children:[e.at?Cn(e.at):"",e.step&&e.step!=="In the reply"?e.step:""].filter(Boolean).
join(" · ")})]}):null;return[h?m("div",{className:"cs-v-note",children:[a("span",{children:`This is v${x} from ${xi(A)}. The game uses v${w.findIndex(K=>K.current)+1}.`}),m("div",{className:"cs-row",
style:{gap:6},children:[a(q,{disabled:g||p,onClick:o(()=>{f()},"onClick"),size:"sm",children:g?"Restoring…":`Restore v${x}`}),a(q,{onClick:o(()=>b(u),"onClick"),size:"sm",variant:"ghost",children:"S\
how the current one"})]})]},"older"):null,y?a("div",{children:y},"made"):null,i==="sprite"&&s?.palette?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"In-game\
 palette"}),m("div",{className:"cs-row",style:{gap:8},children:[a("div",{className:"cs-v-pal",children:s.palette.colors.map((K,k)=>a("button",{onClick:o(()=>{n(K)},"onClick"),style:{background:K},title:`${K}${k===
2?" (not used by sprites)":""}`,type:"button"},k))}),s.palette.name?a("span",{className:"cs-tag",children:s.palette.name}):null]}),m("label",{className:"cs-v-toggle",children:[a("input",{checked:r,onChange:o(
K=>c(K.target.checked),"onChange"),type:"checkbox"}),"Show it in these colours"]})]},"palette"):null,l.length?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:`\
Colours in the file · ${l.length}${l.length>=32?"+":""}`}),a("div",{className:"cs-v-sw",children:l.map(K=>a("button",{onClick:o(()=>{n(K)},"onClick"),style:{background:K},title:`${K} · click to copy`,
type:"button"},K))})]},"colours"):null,t.length?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Checks"}),...t.map((K,k)=>m("span",{className:`cs-v-check${K.ok?
"":" bad"}`,children:[a(z,{name:K.ok?"check":"warning",size:12}),K.text]},k))]},"checks"):null,i==="cover"?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Sho\
wn on"}),a("span",{className:"cs-v-text",children:"Its Games page card and the Build page"})]},"shown"):s?.usedIn?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"\
Used in"}),...s.usedIn.length?s.usedIn.map(K=>m("span",{className:"cs-v-text",children:[a("b",{children:K.scene}),` · ${K.count>1?`${K.count}: `:""}${K.as.join(", ")}`]},K.sceneId)):[a("span",{className:"\
cs-faint",children:"Not placed in any scene yet"},"none")]]},"used"):null]}o(Ob,"AssetDetails");function Ib({active:e,area:t,asks:n,change:r,disabled:s,image:i,kind:l,loaded:c,name:d,onArea:p,onSend:u,path:h,progress:f,shownView:g,version:b}){let[A,x]=R(""),[w,y]=R(!0),K=G(null),{older:k,shownEntry:E,
shownNumber:N}=b,B=e&&!r;if(D(()=>{B&&K.current?.focus()},[B]),!e)return null;let M=o(async()=>{let v=A.trim();if(!v||!u||s)return;let S=[];t&&i&&S.push(`Only change the area from (${t.x}, ${t.y}) to \
(${t.x+t.w-1}, ${t.y+t.h-1}), in pixels of the ${i.naturalWidth}×${i.naturalHeight} image. Keep everything outside it exactly as it is.`),k&&E&&S.push(`Start from version ${N} (from ${xi(E)}), kept a\
t ${E.file}. The file in the game is a newer version.`),w&&(l==="sprite"||l==="background")&&S.push("When it is done, build the game and show it to me with chromatic_present_game.");let P=S.length?`${v}\


${S.map(C=>`- ${C}`).join(`
`)}`:v;await u(P,t?`${v} (the marked area)`:v,[{path:h,name:c?.name??vt(h)}])&&x("")},"send");return r?[m("div",{className:"cs-v-card",children:[a("span",{className:"cs-faint",children:"You asked"}),a(
"span",{className:"cs-v-text",children:r.text})]},"asked"),m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Progress"}),...(f.length?f:[]).map(v=>m("span",{className:`\
cs-v-step ${v.state}`,children:[v.state==="running"?a("span",{className:"cs-b-spin"}):a(z,{name:v.state==="failed"?"error":"check",size:12}),at(v)[v.state==="running"?0:1]]},v.id)),f.length?null:a("sp\
an",{className:"cs-faint",children:"Starting…"})]},"progress"),a("span",{className:"cs-grow"},"grow"),a("span",{className:"cs-faint",children:"You can close this. The new version shows up here and i\
n the chat."},"close")]:[a("textarea",{className:"cs-v-input",disabled:!u,onChange:o(v=>x(v.target.value),"onChange"),onKeyDown:o(v=>{v.key==="Enter"&&!v.shiftKey&&!v.nativeEvent?.isComposing&&(v.preventDefault(),
M())},"onKeyDown"),placeholder:u?`What should ${re} change in ${d}?`:"Open this game’s conversation to ask for changes.",ref:K,rows:4,value:A},"input"),t?m("div",{className:"cs-row cs-v-sec",style:{
gap:6},children:[a("span",{className:"cs-v-text",children:`Only the marked area · ${t.w}×${t.h}`}),a("span",{className:"cs-grow"}),a(q,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"ghost",children:"\
Clear"})]},"area"):g==="Image"||g==="Sheet"?a("span",{className:"cs-faint",children:"Drag on the picture to change just one area."},"area"):null,k?a("span",{className:"cs-faint",children:`It starts fr\
om v${N}, the version shown.`},"from"):null,l==="sprite"||l==="background"?m("label",{className:"cs-v-toggle",children:[a("input",{checked:w,onChange:o(v=>y(v.target.checked),"onChange"),type:"checkbo\
x"}),"Build and show the game after"]},"rebuild"):null,m(q,{disabled:!u||s||!A.trim(),onClick:o(()=>{M()},"onClick"),size:"sm",children:[`Send to ${re}`,a("span",{className:"cs-v-kbd",children:"↵"})]},
"send"),a("span",{className:"cs-grow"},"grow"),n.length?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Asked before"}),...n.slice(-4).map((v,S)=>a("span",{className:"\
cs-faint",title:v,children:`“${v.length>80?`${v.slice(0,80)}…`:v}”`},S))]},"asks"):null]}o(Ib,"ChangeForm");function Db(e,t,n){if(!e)return[];let r=e.naturalWidth,s=e.naturalHeight,i=[];try{let l=document.createElement("canvas");l.width=r,l.height=s;let c=l.getContext("2d");c.drawImage(e,0,0);let{data:d}=c.
getImageData(0,0,r,s),p=o((f,g)=>{let b=(g*r+f)*4;return d[b+3]<128?-1:d[b]<<16|d[b+1]<<8|d[b+2]},"colour"),u=o((f,g,b)=>{let A=0,x=0,w=new Set;for(let y=0;y+g<=s;y+=g)for(let K=0;K+f<=r;K+=f){let k=new Set,
E="";for(let N=y;N<y+g;N+=1)for(let B=K;B<K+f;B+=1){let M=p(B,N);E+=`${M},`,b(M)||k.add(M)}w.add(E),A=Math.max(A,k.size),x+=k.size>(b===h?4:3)?1:0}return{worst:A,over:x,unique:w.size}},"tileColours"),
h=o(()=>!1,"noSkip");if(t==="sprite"){let f=u(8,16,b=>b===-1||b===6684416||b>>16<130&&(b>>8&255)>215&&(b&255)<80);i.push(f.over?{ok:!1,text:`${f.over} ${f.over===1?"tile uses":"tiles use"} more than 3\
 colours (the hardware shows 3 + transparent)`}:{ok:!0,text:`At most ${f.worst} colours per 8×16 tile`});let g=n?.sprite;if(g){let b=g.canvasWidth%8===0&&g.canvasHeight%16===0,A=g.canvasWidth/8*Math.
max(1,g.canvasHeight/16);i.push(b?{ok:!0,text:`${A} hardware ${A===1?"object":"objects"} per frame (8×16 mode)`}:{ok:!1,text:`Frame is ${g.canvasWidth}×${g.canvasHeight}: not a multiple of 8×16`}),
g.numTiles!=null&&i.push({ok:!0,text:`${g.numTiles} tiles in video memory`})}}else if(t==="background"){let f=u(8,8,h);i.push(f.over?{ok:!1,text:`${f.over} ${f.over===1?"tile uses":"tiles use"} more t\
han 4 colours`}:{ok:!0,text:`At most ${f.worst} colours per 8×8 tile`}),i.push(f.unique>192?{ok:!1,text:`${f.unique} unique tiles (keep it at 192 or fewer)`}:{ok:!0,text:`${f.unique} unique tiles of \
192`})}else if(t==="cover"){let f=new Set,g=!1;for(let b=0;b<s;b+=1)for(let A=0;A<r;A+=1){let x=p(A,b);x===-1?g=!0:f.add(x)}i.push(r===160&&s===144?{ok:!0,text:"160×144, the Chromatic screen size"}:{
ok:!1,text:`${r}×${s}: covers are 160×144`}),i.push(f.size<=32?{ok:!0,text:`${f.size} colours (32 at most)`}:{ok:!1,text:`${f.size} colours: covers use 32 at most`}),i.push(g?{ok:!1,text:"Has transp\
arent pixels: covers are opaque"}:{ok:!0,text:"Opaque"})}}catch{return[]}return i}o(Db,"artChecks");var Pp={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};function Ub(e,t,n){let r=Fe(zt),[s,i]=R(null);return D(()=>{if(!e){
i(null);return}let l=!0;return De(Am,{path:e,root:r},2e4).then(c=>l&&i(c?.ok?{path:e,root:r,answer:c}:null)).catch(()=>l&&i(null)),()=>{l=!1}},[e,r,t,n]),s&&s.path===e&&s.root===r?s.answer:null}o(Ub,"\
useAssetInfo");function Gb(e,t){let n=Fe(zt),r=Od(),[s,i]=R({}),l=e.join(`
`);return D(()=>{let c=!0;i({});let d=e.map(p=>Pd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(f=>({...f,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Gb,"useImages");function qb({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Gb(s,`scene:${r}`),l=G(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ge(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let f of e.actors??[]){let g=i[f.sprite];if(!g)continue;let b=(Number(f.x)||0)*8-Id(f.canvasWidth),A=((Number(f.y)||0)+
1)*8-f.canvasHeight;lo(u,Kr(g,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:b*t,scale:t,top:A*t,width:f.canvasWidth}),n&&f.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,A*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),u.restore())}},[e,i,t,n,r,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(qb,"SceneCanvas");function zb({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ver-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,
n?.genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(zb,"CoverInGame");function fl({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=G(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return ge(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let f=Kr(e,i);l&&(h.globalAlpha=.28,lo(h,f,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),lo(h,
f,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(fl,"SpriteFrameCanvas");var yi=[1,2,3,4,6,8,12,16];function Fb(e){let[t,n]=R({width:0,height:0});return ge(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");if(s(),typeof ResizeObserver>
"u")return;let i=new ResizeObserver(s);return i.observe(r),()=>i.disconnect()},[]),t}o(Fb,"useBoxSize");function Wb(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min((e.width-r)/t,(e.
height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(Wb,"fitScale");function jb({image:e,scale:t,grid:n,gridSize:r=[8,8],area:s,onArea:i,picking:l}){let c=G(null),d=e?e.naturalWidth:0,
p=e?e.naturalHeight:0,u=o(h=>{let f=h.currentTarget.getBoundingClientRect();return{x:Math.max(0,Math.min(d,Math.round((h.clientX-f.left)/t))),y:Math.max(0,Math.min(p,Math.round((h.clientY-f.top)/t)))}},
"point");return m("div",{className:`cs-v-canvas${l?" picking":""}`,onPointerDown:l?h=>{h.currentTarget.setPointerCapture?.(h.pointerId),c.current=u(h),i({x:c.current.x,y:c.current.y,w:0,h:0})}:void 0,
onPointerMove:l?h=>{if(!c.current)return;let f=u(h);i({x:Math.min(f.x,c.current.x),y:Math.min(f.y,c.current.y),w:Math.abs(f.x-c.current.x),h:Math.abs(f.y-c.current.y)})}:void 0,onPointerUp:l?()=>{c.current=
null,i(h=>h&&h.w>=2&&h.h>=2?h:null)}:void 0,style:{height:`${p*t}px`,width:`${d*t}px`},children:[e?a(Eh,{frame:{x:0,y:0,w:d,h:p},image:e,scale:t}):null,n&&t>=2?a("span",{"aria-hidden":!0,className:"cs\
-v-grid",style:{backgroundSize:`${r[0]*t}px ${r[1]*t}px`}}):null,s?a("span",{"aria-hidden":!0,className:"cs-v-area",style:{height:`${s.h*t}px`,left:`${s.x*t}px`,top:`${s.y*t}px`,width:`${s.w*t}px`},children:a(
"em",{children:`${s.w}×${s.h} at ${s.x}, ${s.y}`})}):null]})}o(jb,"ImageStage");function Lb({area:e,children:t,kind:n,picking:r,running:s,shownView:i,stageRef:l,working:c,playback:d,scenePicker:p}){let u=G(null),{animation:h,animations:f,colors:g,frame:b,frames:A,image:x,onion:w,
playing:y,setAnimationIndex:K,setFrame:k,setOnion:E,setPlaying:N,sprite:B}=d,{scene:M,scenes:v,setSceneIndex:S}=p,P=[];return i==="Animation"&&f.length&&P.push(a("div",{className:"cs-v-float tl",children:f.
map((C,T)=>a("button",{"aria-pressed":C===h,className:`cs-v-chip${C===h?" on":""}`,onClick:o(()=>K(T),"onClick"),type:"button",children:C.name},C.slot))},"anims"),m("div",{className:"cs-v-float tr",children:[
a("button",{"aria-label":y?"Pause":"Play",className:"cs-v-chip",onClick:o(()=>N(C=>!C),"onClick"),type:"button",children:a(z,{name:y?"debug-pause":"play",size:12})}),a("span",{className:"cs-v-chip qui\
et",title:"The speed the game plays it at",children:B?.animSpeed!=null&&Number(B.animSpeed)<255?`${Math.round(60/(Number(B.animSpeed)+1)*10)/10} fps`:"Not animated in game"}),a("button",{"aria-pressed":w,
className:`cs-v-chip${w?" on":""}`,onClick:o(()=>E(C=>!C),"onClick"),type:"button",children:"Onion skin"})]},"play"),A.length>1?a("div",{className:"cs-v-float bottom",children:A.map((C,T)=>a("button",
{"aria-label":`Frame ${T+1}`,"aria-pressed":T===b,className:`cs-v-frame${T===b?" on":""}`,onClick:o(()=>{N(!1),k(T)},"onClick"),type:"button",children:a(fl,{colors:g,flip:h.flip,image:x,scale:Math.max(
1,Math.floor(36/Math.max(B.canvasWidth,B.canvasHeight))),sprite:B,tiles:C})},T))},"frames"):null),i==="In game"&&n!=="cover"&&v.length&&P.push(m("div",{className:"cs-v-float tl",children:[...v.map((C,T)=>a(
"button",{"aria-pressed":C===M,className:`cs-v-chip${C===M?" on":""}`,onClick:o(()=>S(T),"onClick"),type:"button",children:C.name},C.id??T))]},"scenes"),a("span",{className:"cs-v-float br cs-v-chip qu\
iet",children:"As the scene starts, from the project files"},"note")),r&&!e&&P.push(a("span",{className:"cs-v-float bottom cs-v-chip quiet",children:"Drag on the picture to mark the area to change"},"\
hint")),c&&P.push(m("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:s?`${re}: ${at(s)[0]}`:`${re} is working on it`})]},"working")),m("div",{className:`c\
s-v-stage${n==="sprite"&&i!=="In game"?" checker":""}`,children:[a("div",{className:`cs-v-scroll${r?"":" pannable"}`,onPointerDown:o(C=>{let T=l.current;r||C.button!==0||!T||T.scrollWidth<=T.clientWidth&&
T.scrollHeight<=T.clientHeight||(u.current={x:C.clientX,y:C.clientY,left:T.scrollLeft,top:T.scrollTop},T.setPointerCapture?.(C.pointerId))},"onPointerDown"),onPointerMove:o(C=>{let T=l.current;u.current&&
T&&(T.scrollLeft=u.current.left-(C.clientX-u.current.x),T.scrollTop=u.current.top-(C.clientY-u.current.y))},"onPointerMove"),onPointerUp:o(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"\
cs-v-stage-in",children:t})}),...P]})}o(Lb,"StageViewport");function Hb({ctx:e,assets:t,index:n,onIndex:r,onClose:s,onSend:i,opener:l,chat:c,root:d,game:p,stored:u,turns:h}){let f=t[n],g=f?.path??null,[b,A]=R(0),x=c?.lastAssetChange,[w,y]=R(()=>({last:x,byPath:new Map}));
x&&w.last!==x&&y({last:x,byPath:new Map(w.byPath).set(x.path,x)});let K=w.byPath.get(g),k=Ub(g,b,K),E=Zt(g,f?.version),N=Tb({path:g,original:f?.version,edit:K,info:k,root:d,canRestore:o(()=>!Tp(Ke.get()[u]),
"canRestore"),onRefresh:o(()=>A(ne=>ne+1),"onRefresh")}),{state:B,loaded:M,shownNumber:v}=N,S=Ud(M?.dataUrl),P=k?.kind??(M?.sprite?"sprite":E.asset?.kind)??"image",C=k?.sprite??null,T=le(()=>Ah(C),[C]),
O=k?.scenes??[],U=P==="cover"?["Image","In game"]:P==="sprite"?[...T.length?["Animation"]:[],"Sheet",...O.length?["In game"]:[]]:P==="background"&&O.length?["Image","In game"]:["Image"],[F,V]=R(null),
W=U.includes(F)?F:U[0],[Y,L]=R("Details"),[ce,X]=R("fit"),[_,oe]=R(!1),[Ne,se]=R(null),[Ie,ae]=R(!0),[Z,ee]=R(0),[de,Se]=R(0),[te,qe]=R(!0),[ue,Re]=R(!1),[Me,xe]=R(0),mt=G(null),ot=Fb(mt),Tt=G(null),bt=le(
()=>S?Sh(S,32):[],[S]),gn=le(()=>Db(S,P,k),[S,P,k]),Oe=C?.name||M?.sprite?.name||M?.name||vt(g??""),Ye=T[Math.min(Z,Math.max(0,T.length-1))]??null,Ze=Ye?.frames??[],Xr=Fa(C?.animSpeed),Je=Ie?k?.palette?.
colors:null,nn=c?.assetChange,jt=nn?.path===g,Zr=N.restoring||!Mp(c),Jr=[...new Set(t.filter(ne=>ne.path===g&&ne.ask).map(ne=>ne.ask))];D(()=>{V(null),se(null),Se(0),ee(0),xe(0),X("fit")},[g,f?.version]),
D(()=>Se(0),[Z]),D(()=>{if(!T.length)return;let ne=T.findIndex(H=>/walk|run|moving/i.test(H.name)&&H.frames.length>1);ee(ne===-1?Math.max(0,T.findIndex(H=>H.frames.length>1)):ne)},[T]),D(()=>{if(W!=="\
Animation"||!te||Ze.length<2)return;let ne=setInterval(()=>Se(H=>(H+1)%Ze.length),Xr);return()=>clearInterval(ne)},[W,te,Ze.length,Xr]),D(()=>{Y!=="Change"&&se(null)},[Y]),ge(()=>{let ne=l??document.activeElement,
H=Tt.current;return H?.focus({preventScroll:!0}),()=>{let me=document.activeElement;ne?.isConnected&&(H?.contains(me)||me===document.body)&&ne.focus({preventScroll:!0})}},[l]);let Lt=O[Math.min(Me,Math.
max(0,O.length-1))]??null,bn=S?.naturalWidth??0,nt=S?.naturalHeight??0;W==="Animation"&&C?(bn=C.canvasWidth,nt=C.canvasHeight):W==="In game"&&Lt&&(bn=(Number(Lt.width)||20)*8,nt=(Number(Lt.height)||18)*
8);let Fn=Wb(ot,bn,nt,W==="Animation"?140:48),_e=ce==="fit"?Fn:ce,mr=W!=="In game"||P!=="cover";if(D(()=>{let ne=o(H=>{let me=/^(TEXTAREA|INPUT|SELECT)$/.test(H.target?.tagName??"");if(H.key==="Escape")
H.preventDefault(),Ne?se(null):s();else{if(me)return;H.key==="ArrowRight"&&t.length>1?(H.preventDefault(),r((n+1)%t.length)):H.key==="ArrowLeft"&&t.length>1?(H.preventDefault(),r((n-1+t.length)%t.length)):
(H.key===","||H.key===".")&&W==="Animation"&&Ze.length>1?(H.preventDefault(),qe(!1),Se(ke=>(ke+(H.key==="."?1:Ze.length-1))%Ze.length)):H.key===" "&&W==="Animation"&&!H.target?.closest?.("button")?(H.
preventDefault(),qe(ke=>!ke)):H.key==="+"||H.key==="="?X(ke=>yi.find(Ce=>Ce>(ke==="fit"?_e:ke))??16):H.key==="-"&&X(ke=>[...yi].reverse().find(Ce=>Ce<(ke==="fit"?_e:ke))??1)}},"onKey");return window.addEventListener(
"keydown",ne),()=>window.removeEventListener("keydown",ne)},[Ne,t.length,_e,Ze.length,n,s,r,W]),D(()=>{let ne=mt.current;if(!ne||!mr)return;let H=o(me=>{me.preventDefault(),X(ke=>{let Ce=ke==="fit"?_e:
ke;return me.deltaY<0?yi.find(He=>He>Ce)??16:[...yi].reverse().find(He=>He<Ce)??1})},"onWheel");return ne.addEventListener("wheel",H,{passive:!1}),()=>ne.removeEventListener("wheel",H)},[mr,_e]),!f)return null;
let _r=o(async()=>{try{let ne=await(await fetch(M.dataUrl)).blob();await navigator.clipboard.write([new ClipboardItem({[ne.type]:ne})]),I.notify({kind:"success",message:"Image copied"})}catch{let ne=await e.
os?.writeClipboard?.(g).catch(()=>!1);I.notify({kind:"info",message:ne?"The image could not be copied, so its path was.":"The image could not be copied."})}},"copyImage"),Ro=o(async ne=>{let H=await e.
os?.writeClipboard?.(ne).catch(()=>!1);I.notify({kind:H?"success":"info",message:H?`${ne} copied`:ne})},"copyColour"),fr=jt?h.findLast(ne=>ne.user?.assetChange===nn):null,$r=fr?uo(fr,d).steps.slice(-6):
[],qt=$r.find(ne=>ne.state==="running")??null,hr=Y==="Change"&&(W==="Image"||W==="Sheet")&&!jt,st;if(B==="loading"||!S&&B!=="none")st=a("span",{className:"cs-b-th lg loading"});else if(!S)st=a("p",{className:"\
cs-small",children:"This picture could not be loaded."});else if(W==="Animation"&&Ye){let ne=Ze[Math.min(de,Ze.length-1)]??[],H=ue&&Ze.length>1?Ze[(de+Ze.length-1)%Ze.length]:null;st=a(fl,{colors:Je,flip:Ye.
flip,image:S,scale:_e,sprite:C,tiles:ne,under:H})}else if(W==="In game"&&P==="cover")st=a(zb,{game:p,image:S});else if(W==="In game"&&Lt)st=a(qb,{highlight:P==="sprite"?C?.id:null,refresh:b,scale:_e,scene:Lt});else{
let ne=P==="sprite"&&Je?Kr(S,Je):null;st=a(jb,{area:Ne,grid:_,gridSize:P==="sprite"?[8,16]:[8,8],image:ne&&ne!==S?wh(ne,S):S,onArea:se,picking:hr,scale:_e})}return a("div",{className:"cs-b-dim",onClick:s,
children:m("div",{"aria-label":`${Oe}, ${Pp[P]??"Image"}`,"aria-modal":"true",className:"cs-v",onClick:o(ne=>ne.stopPropagation(),"onClick"),ref:Tt,role:"dialog",tabIndex:-1,children:[m("div",{className:"\
cs-v-top",children:[a("span",{className:"cs-eyebrow",children:Pp[P]??"Image"}),a("b",{className:"cs-v-name",title:g,children:Oe}),a("span",{className:"cs-faint cs-b-ell",title:g,children:[k?.relative??
M?.relative??M?.name??"",M?`${M.width}×${M.height}`:"",P==="sprite"&&C?`${T.length} ${T.length===1?"animation":"animations"} of ${C.canvasWidth}×${C.canvasHeight}`:"",v?`v${v}`:""].filter(Boolean).join(
" · ")}),a("span",{className:"cs-grow"}),U.length>1?a("div",{className:"cs-v-seg",role:"tablist",children:U.map(ne=>a("button",{"aria-selected":ne===W,className:ne===W?"on":"",onClick:o(()=>V(ne),"on\
Click"),role:"tab",type:"button",children:ne},ne))}):null,mr?m("div",{className:"cs-v-zoom",children:[a("button",{className:`cs-v-chip${ce==="fit"?" on":""}`,onClick:o(()=>X("fit"),"onClick"),title:"F\
it (the biggest whole zoom that fits)",type:"button",children:"Fit"}),...[1,2,3,4,8].map(ne=>a("button",{className:`cs-v-chip${ce===ne?" on":""}`,onClick:o(()=>X(ne),"onClick"),type:"button",children:`${ne}\
×`},ne)),W==="Image"||W==="Sheet"?a("button",{"aria-pressed":_,className:`cs-v-chip${_?" on":""}`,onClick:o(()=>oe(ne=>!ne),"onClick"),title:P==="sprite"?"8×16 tile grid":"8×8 tile grid",type:"butt\
on",children:a(z,{name:"symbol-numeric",size:12})}):null]}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:s,type:"button",children:a(z,{name:"close",size:14})})]}),m("div",{className:"\
cs-v-body",children:[a(Lb,{area:Ne,kind:P,picking:hr,running:qt,shownView:W,stageRef:mt,working:jt,playback:{animation:Ye,animations:T,colors:Je,frame:de,frames:Ze,image:S,onion:ue,playing:te,setAnimationIndex:ee,
setFrame:Se,setOnion:Re,setPlaying:qe,sprite:C},scenePicker:{scene:Lt,scenes:O,setSceneIndex:xe},children:st}),m("div",{className:"cs-v-side",children:[a("div",{className:"cs-v-tabs",role:"tablist",children:[
"Details","Change"].map(ne=>m("button",{"aria-selected":Y===ne,className:Y===ne?"on":"",onClick:o(()=>L(ne),"onClick"),role:"tab",type:"button",children:[ne,ne==="Change"&&jt?a("span",{className:"cs-b\
-spin"}):null]},ne))}),m("div",{className:"cs-v-pane",children:[Y==="Details"?a(Ob,{asset:f,checks:gn,copyColour:Ro,gameColours:Ie,info:k,kind:P,palette:bt,setGameColours:ae,version:N,restoreBlocked:Tp(
c)}):null,a(Ib,{active:Y==="Change",area:Ne,asks:Jr,change:jt?nn:null,disabled:Zr,image:S,kind:P,loaded:M,name:Oe,onArea:se,onSend:i,path:g,progress:$r,shownView:W,version:N},g)]})]})]}),m("div",{className:"\
cs-v-foot",children:[a(Pb,{path:g,version:N,working:jt}),a("span",{className:"cs-grow"}),t.length>1?a("span",{className:"cs-faint cs-v-nav",children:`← → other pictures · ${n+1} of ${t.length}`}):
null,m(q,{onClick:o(()=>{Rn(e,g,"The file is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(z,{name:"folder-opened",size:13}),"Show in folder"]}),
M?m(q,{onClick:o(()=>{_r()},"onClick"),size:"sm",variant:"ghost",children:[a(z,{name:"copy",size:13}),"Copy image"]}):null]})]})})}o(Hb,"AssetViewer");var A2=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Yb(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(A2)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(Yb,"readingPlace");var hl=new Map;function Vb(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
hl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):hl.delete(e)}o(Vb,"keepPlace");function Op(e,t,n){let r=t.findIndex(s=>s.key===hl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(Op,"placeLimit");function Qb(e,t){let n=hl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Qb,"returnToPlace");function Xb(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Xb,"firstSend");function Zb(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Zb,"settleEntries");var w2={added:"+",changed:"~",removed:"−"};function Jb(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Qo(r)?r:Xo(t,r));return s?{path:s,version:n,kind:er(s),step:e.text}:null}o(Jb,"changeImage");
function _b(e,t){let n=Va(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Jb(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&/\.(png|gif|jpe?g|webp)$/i.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).
map(u=>u.image.path),...n.map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{
changes:[...s,...d.map(u=>({kind:"changed",text:vt(u),unlisted:!0,image:Jb({asset:u,text:vt(u)},t,c)}))],edited:l,primary:i}}o(_b,"buildCardArt");function v2({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,
onSend:l}){let c=t?`reply:${t}`:null,d=n?`reply:${n}`:null,p=Sr(t?e:null,c),u=Sr(e,d),h=Fe(zt),[f,g]=R(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let A=u.asset.sprite?.
name||u.asset.name,x=o(async()=>{g("busy");try{let K=await De(oa,{path:e,root:h,version:p.asset.versionId},2e4);if(!K?.ok)throw new Error(K?.error??"It could not be put back.");Zo(e,K.path),g("undone")}catch(K){
g(null),I.notify({kind:"error",message:`Could not undo ${A}: ${pe(K).message}`})}},"undo"),w=o((K,k,E)=>a("button",{"aria-label":b?`Look closer at ${k.toLowerCase()} version of ${A}`:`Look closer at ${A}`,
className:E?"cs-b-ba-side now":"cs-b-ba-side",onClick:o(N=>i?.({path:e,version:E?d:c,kind:er(e),step:k},N.currentTarget),"onClick"),type:"button",children:a(Sn,{loaded:K})}),"side"),y=b&&r&&f!=="kept";
return m("div",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[b?w(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,w(u.
asset,b?"After":A,!0),b?null:a("span",{className:"cs-b-ba-cap",children:A}),y&&f!=="undone"?a(q,{disabled:f==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,
y&&f!=="undone"?a(q,{disabled:f==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),y&&f==="undone"?m("div",{className:"cs-row",children:[
a("span",{className:"cs-small cs-grow",children:`Put back the earlier ${A}. Rebuild to see it in the game.`}),a(q,{onClick:o(()=>l?.(`I put back the earlier version of ${vt(e)}. Please build the game \
again.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(v2,"BeforeAfter");function $b({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-\
b-bc-mark",children:w2[e.kind]??"~"}),e.image?a(co,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o($b,"ChangeRow");function k2({change:e,onOpen:t}){let{state:n}=Sr(e.image.path,
e.image.version);return n==="none"?null:a($b,{change:e,onOpen:t})}o(k2,"UnlistedRow");function E2({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?k2:
$b,{change:n,onOpen:t},r))})}o(E2,"ChangeList");function ex({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(z,{name:e,size:13})})}o(ex,"Mark");function Ip({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>m("li",{children:[a(ex,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(Ip,"Lines");function fs({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(fs,"Section");function tx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:f,playLabel:g}){let[b,A]=R(!1),x=s?.state==="failed",{changes:w,edited:y}=e,{tested:K,failed:k,untested:E}=Ff(l),N=l?.notes??
[],B=l?.difficulty,M=i.unfinished,v=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?vt(t):"Done"),S=l?.summary,P=[...new Set([t,...y])].filter(Boolean),C=[[K.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[E.length,"circle-large",null,"not tested"],[N.length,"warning","warn",N.length===1?"note":"notes"]].filter(([F])=>F),T=S||w.length||C.length||B||M||n,O=P.map(F=>a(v2,
{actions:d&&!u,alone:!s&&F===t,from:i.startedAt,onOpen:h,onSend:f,path:F,to:i.endedAt},F)),U=p&&!x;return m("div",{className:x?"cs-b-bc bad":U?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...U?O:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:U?v:void 0,children:v}),x?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?Cn(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,M?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...U?[]:O,C.length?a("ul",{className:"cs-b-bc-counts",
children:C.map(([F,V,W,Y])=>m("li",{children:[a(ex,{icon:V,tone:W}),a("b",{children:F}),a("span",{children:Y})]},Y))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(q,{onClick:o(()=>f?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${re} to fix it`})}):null,T?m("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>A(!b),"onClick"),type:"button",children:["Details",a(z,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?m("div",{className:"cs-b-bc-details",children:[S?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:S}):null,M?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[M.reason,M.notCurrent,...M.notVerified].
filter(Boolean).map((F,V)=>a("p",{children:F},V))]}):null,w.length?a(fs,{heading:w.every(F=>F.kind==="added")?"Made":"Changed",wide:!0,children:a(E2,{changes:w,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,K.length?a(fs,{heading:"Play-tested",wide:!0,children:a(Ip,{icon:"check",lines:K,tone:"ok"})}):null,k.length?a(fs,{heading:"Failed",wide:!0,children:a(Ip,{icon:"close",
lines:k,tone:"bad"})}):null,E.length?a(fs,{heading:"Not tested",children:a(Ip,{icon:"circle-large",lines:E,one:!0})}):null,N.length?a(fs,{heading:"You might notice",children:N.map((F,V)=>a("p",{children:F},
V))}):null,B?a(fs,{heading:"Difficulty",children:a("p",{children:B})}):null]}):null]})}o(tx,"BuildCard");function nx({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>jo(e,n),"onClick"),type:"button",children:n},n))})}o(nx,"NextSteps");function rx({frames:e,onOpen:t}){let[n,r]=R(0),[s,i]=R(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Zt(c.path,c.version),p=l===e.length-1;return D(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(co,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(z,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(rx,"FrameReplay");function ox({helper:e,now:t}){let n=nr(e,t),r=Bg(e),s=[e.model?["Model",et(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Tr(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(ox,"HelperCard");function gl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=Cg(e),time:c=null}){let[d,p]=R(!1),u=el[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(fo,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Tr(nr(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
z,{name:"chevron-right",size:12})})]}),d&&s?a(ox,{helper:e,now:t}):null]})}o(gl,"HelperRow");function S2({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(S2,"Summary");function sx({helpers:e,stored:t,picked:n=null}){
let[r,s]=R(!1),i=e.some(d=>d.status==="working"),l=_t(i),c=e.map(d=>a(gl,{helper:d,now:l,onOpen:o(()=>Ba(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(fo,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(S2,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Tr(Rg(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(z,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(sx,"HelperGroup");function ix({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(gl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Ba(n,e.helper):null,time:Cn(t),title:s})})}o(ix,"HelperNotice");function ax({helpers:e,stored:t}){let[n,r]=R(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await Pa(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(q,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(ax,"HelperWaiting");var K2="800px 0px",lx=new WeakMap;function N2(e,t){let n=e.closest(".cs-b-tx"),r=lx.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:K2})},lx.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(N2,"whenNear");function cx(){let e=G(null),[t,n]=R(
typeof IntersectionObserver!="function");return D(()=>t||!e.current?void 0:N2(e.current,()=>n(!0)),[t]),[e,t]}o(cx,"useNearView");function hs({since:e}){let t=_t(!!e);return e?$o(t-e):""}o(hs,"Elapsed");var C2=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function dx(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
C2()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(dx,"useFoldBody");var bl=/\s*\((recommended|suggested)\)\s*$/i;function B2({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=R({}),[l,c]=R({}),[d,p]=R(!1),u=r.every(b=>s[b.qid]),h=o((b,A)=>i(x=>({...x,[b]:A})),"pick"),f=G(null);D(()=>{let b=o(A=>{let x=A.target;if(A.metaKey||A.ctrlKey||A.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let w=Number(A.key),y=r.find(k=>!s[k.qid])??r[r.length-1],K=Array.isArray(y?.choices)?y.choices:[];w>=1&&w<=K.length&&(A.preventDefault(),h(y.qid,K[w-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await Ed(e,t,s)}finally{p(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((b,A)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${A+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,w)=>{let y=bl.test(x),K=x.replace(bl,"");return m("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:w+1}),a("span",{className:"cs-grow",children:K}),y?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let w=x.target.value;c(y=>({...y,[b.qid]:w})),h(b.qid,w.trim()?w:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),m("div",{className:"cs-row",children:[a(q,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${re} is waiting for you`}),a(q,{onClick:o(()=>kn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(B2,"BuildQuestions");function px({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ei[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(z,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${re} needs your OK`:`${re} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(i=>a(q,
{onClick:o(()=>{Ed(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ei[i]},i)),a("span",{className:"cs-grow"}),a(q,{onClick:o(()=>kn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(B2,{item:t,stored:e})]})}o(px,"BuildPromptCard");var R2=[],xl="cs-b-fold";function M2({text:e}){let t=G(null),[n,r]=R(!1),[s,i]=R(!1),l=G(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ge(
()=>{(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),ge(()=>{if(typeof ResizeObserver!="function")return;let h=new ResizeObserver(c);return h.observe(t.current),()=>h.disconnect()},[]);let d=o(()=>{
t.current.dispatchEvent(new window.CustomEvent(xl,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a("span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onCl\
ick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(M2,
"Thought");function yl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[
a("span",{className:"cs-b-ico",children:a(z,{name:t?"thinking":"comment",size:12})}),t?a(M2,{text:e.text.trim()}):a(Jt,{featuredPaths:R2,item:e,onOpenAsset:r,root:n})]})})}o(yl,"Said");function T2({item:e}){
let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m("div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-t\
ool-line",children:[a("span",{className:"cs-b-ico",children:a(z,{name:"check",size:12})}),a("span",{className:"cs-b-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),
t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).replace(bl,"")},r))}):null]})}o(T2,"Answered");function go({at:e,since:t,children:n}){
return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?$o(e-t):""}),n]})}o(go,"TraceRow");function P2({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,
className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(vh,{asset:n})},`${n.path}#${n.version}`))})}o(P2,"AssetStack");function Ai({parts:e,live:t,startedAt:n,endedAt:r,
status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Po(),[u,h]=ni(c&&`fold:${c}`,null),f=u?.live===t?u.shown:t&&!d,g=dx(f&&e.entries.length>0),b=G(null),A=G(!1);ge(()=>{let v=b.current?.parentElement.
nextElementSibling;!f&&A.current&&(A.current=!1,b.current.focus()),v&&(v.inert=!f)},[f]);let x=e.steps.length,w=t?Date.now()-4e3:null,y=t?a("i",{className:"cs-b-spin"}):a(z,{name:s==="interrupted"?"de\
bug-stop":s==="error"?"error":"check",size:12}),K=n&&r?_o(r-n):null,k=t?e.running?at(e.running)[0]:"Working…":s==="interrupted"?"Stopped":null,E=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(
v=>v.type==="thought")?"Thought":"Activity",N=new Map;for(let v of e.assets){let S=N.get(v.version)??[];S.push(v),N.set(v.version,S)}let B=Va(e,i),M=g.drawn?e.entries.map((v,S)=>v.type==="step"?a(go,{
at:v.tool.startedAt,since:n,children:a(mo,{assets:N.get(v.tool.id)??[],freshFrom:w,named:!0,onOpenAsset:l,tool:v.tool})},v.tool.id??`step${S}`):a(go,{at:v.item.at,since:n,children:v.type==="asked"?a(T2,
{item:v.item}):a(yl,{item:v.item,onOpenAsset:l,root:i,thought:v.type==="thought"})},`${v.type}${S}`)):null;return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":f?"true":"false",children:[m("\
div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":f,title:f?"Hide steps":"Show steps",className:"cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!f}),"onClick"),type:"button",children:[
a("span",{className:`cs-b-ico ${s??""}`,children:y}),k?a("b",{children:k}):null,E?a("span",{children:E}):null,t?a("span",{className:"cs-b-dur",children:a(hs,{since:n})}):K?a("span",{className:"cs-b-du\
r",children:K}):null,a(z,{name:f?"chevron-down":"chevron-right",size:12})]}),B.length&&!f?m("button",{"aria-label":`See the ${B.length===1?"picture":`${B.length} pictures`} this made`,className:"cs-b-\
wk-assets",id:p,onClick:o(v=>l?.(B[0],v.currentTarget),"onClick"),type:"button",children:[a(P2,{assets:B}),a("span",{children:`${B.length} ${B.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",
{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":f?"true":"false",onBlur:o(()=>A.current=!1,"onBlur"),onFocus:o(()=>A.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a(
"div",{children:a("div",{className:"cs-b-wk-body",children:M})})}):null]})}o(Ai,"Worked");function ux({user:e,notice:t=null,stored:n}){return e.notice?a(ix,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Ga,{item:r},Ar(r)))}):null,a("span",{children:e.text})]})}o(ux,"UserMessage");function O2({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:f,onClosePlayer:g,onFrame:b,onOpenAsset:A,onSend:x,isLast:w,helpers:y=null,pickedHelper:K=null}){let k=y?.helpers??[],E=Yh(uo(e,d),y?.stepIds??
[]),N=k.filter(ue=>ue.status==="working"&&(ue.waited||!t)),B=e.user,M=E.end,v=M?.at??null,S=t||e.items.length>0,P=B?.at??M?.startedAt??null,C=Fe(Rr).quiet,T=t||!C&&E.entries.length>0,O=M?.status==="co\
mplete"&&l?.state==="failed"?"error":M?.status??null,U=E.report,F=!t&&(l||U),V=t?null:_b(E,d),W=l?.state==="failed"?null:V?.primary,Y=E.frames,L=Y.at(-1)??null,ce=[...E.assets];for(let ue of[...Y,...oi(
E.replies,d),...V?.changes.map(Re=>Re.image)??[]])ue&&!ce.some(Re=>Re.path===ue.path&&Re.version===ue.version)&&ce.push(ue);B?.text&&ce.forEach((ue,Re)=>{ce[Re]={...ue,ask:B.text}});let X=G(null);X.current=
{assets:ce,ask:B?.text};let _=be((ue,Re)=>{let{assets:Me,ask:xe}=X.current,mt=Me.findIndex(ot=>ot.path===ue.path&&ot.version===ue.version);mt===-1?A([...Me,{...ue,ask:xe}],Me.length,Re):A(Me,mt,Re)},[
A]),oe=h&&!s,[Ne,se]=cx(),Ie=!t&&l?.state!=="failed"&&!W&&L?a(rx,{frames:Y,onOpen:_}):null,ae=W?l?[]:[W]:Ie?Y.map(ue=>ue.path):[],Z=null,ee=null;i&&c&&(s?ee=F?a("span",{children:`Playable again when ${re}\
 finishes`}):null:oe?Z=a(us,{build:l,ctx:p,game:c,note:E.note,onClose:g,onFrame:b,report:U,stored:u},`player:${c.id}`):Pn(c)?Z=a(ho,{game:c,onPlay:f,state:"ready"}):Z=a(ho,{game:c,state:"unplayable"}));
let de=oe||F||W?null:Z,Se=F||W?a(tx,{art:V,primary:W,replay:Ie,play:oe?null:Z,at:v,build:l,chatBusy:s,isLast:w,line:!!l&&!i,onOpenAsset:_,onSend:x,parts:{...E,startedAt:P??null,endedAt:M?.at??null},playLabel:ee,
report:U}):Ie,te=E.outro.map((ue,Re)=>a(Jt,{item:ue,featuredPaths:ae,onOpenAsset:_,root:d},`o${Re}`)),qe=m("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:Ne,children:[B?a(
ux,{notice:y?.notice,stored:u,user:B}):null,...e.items.filter(ue=>ue.kind==="user"&&ue.followup).map((ue,Re)=>a(ux,{user:ue},ue.submission??`followup${Re}`)),S?m("div",{className:"cs-b-her",children:[
B?.model&&r&&(B.model!==r.model||(B.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${et(B.model).name}${B.effort?` · ${Br(B.effort)}`:""}`}):null,...E.intro.map((ue,Re)=>a(Jt,{
item:ue,featuredPaths:ae,onOpenAsset:_,root:d},`i${Re}`)),T?a(Ai,{endedAt:M?.at??null,folded:C,foldKey:u&&`${u}:${e.key}`,live:t,onOpenAsset:_,parts:E,root:d,startedAt:P??n??(t?Date.now():null),status:O},
"worked"):null,k.length?a(sx,{helpers:k,picked:K,stored:u},"helpers"):null,N.length?a(ax,{helpers:N,stored:u},"waiting"):null,...te,Se,oe?Z:null,de&&E.note?m("div",{className:"cs-b-bc",children:[de,a(
"div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:E.note})})]}):de,...E.errors.map((ue,Re)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[
a(z,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:ue.text}),w&&!s&&ue.resend?a("div",{className:"cs-row",children:a(q,{onClick:o(()=>x(ue.resend.
text,ue.resend.shown,ue.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Re}`)),E.buildFailed&&!t&&!F?m("div",{className:"cs-b-card bad",children:[m("\
div",{className:"cs-row",children:[a(z,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:E.buildFailed}),w&&!s?a("div",{className:"cs-row",children:a(
q,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${re} to fix it`})}):null]}):null,M?.status==="interrupted"&&w&&!s?m("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(q,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,w&&!s&&!t?a(nx,{stored:u,suggestions:U?.suggestions}):null]}):null]});return a(Md.Provider,{value:!se,children:qe})}o(O2,"TurnView");var I2=o((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),mx=br(O2,(e,t)=>I2(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var gs=40,fx=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function hx({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let f=Fe(Rr),g=t?.items??[],b=le(()=>tr(g),[g]),A=G(new Map),x=le(()=>{let Z=new Map;for(let ee of Ya(b)){let de=JSON.stringify(ee),Se=A.current.get(ee.key),te=Se&&Se.sig===de?Se.build:ee;A.current.set(
ee.key,{sig:de,build:te}),Z.set(ee.index,te)}return Z},[b]),w=G(new Map),y=le(()=>{let Z=new Map;for(let[ee,de]of Xa(b,t?.helpers)){let Se=JSON.stringify(de),te=w.current.get(ee);w.current.set(ee,te&&
te.sig===Se?te:{sig:Se,bundle:de}),Z.set(ee,w.current.get(ee).bundle)}return Z},[b,t?.helpers]),K=$(Lo),k=le(()=>K?.stored===n?Za(y,K):null,[y,K,n]),E=Fe(zt),N=G(null),B=G(!0),[M,v]=R(!1),[S,P]=R(()=>Op(
n,b,gs)??gs),C=G(!1),[T,O]=R(null),U=!!t?.busy;ge(()=>{let Z=Op(n,b,gs);C.current=Z!==null,B.current=Z===null,P(Z??gs),v(Z!==null),O(null)},[n]),ge(()=>{Xb(g)||Zb(N.current)},[n,S]);let F=G(null);ge(()=>{
let Z=N.current;Z&&(C.current?(C.current=!1,Qb(n,Z),W()):F.current!=null?(Z.scrollTop=Z.scrollHeight-F.current,F.current=null):B.current?Z.scrollTop=Z.scrollHeight:v(!0))},[g,t?.queued,S]);let V=G(null),
W=o(()=>{V.current=Yb(N.current)},"noteReading");D(()=>{let Z=N.current,ee=Z?.firstElementChild;if(!ee||typeof ResizeObserver!="function")return;let de=new ResizeObserver(()=>{let te=V.current;F.current==
null&&(B.current?Z.scrollTop=Z.scrollHeight:te?.node.isConnected&&(Z.scrollTop+=te.node.getBoundingClientRect().top-Z.getBoundingClientRect().top-te.offset,B.current=!!te.closing&&fx(Z),v(qe=>qe&&!B.current)))}),
Se=o(te=>{B.current=!1,V.current={...te.detail,node:te.target,offset:te.target.getBoundingClientRect().top-Z.getBoundingClientRect().top}},"hold");return de.observe(ee),Z.addEventListener(xl,Se),()=>{
de.disconnect(),Z.removeEventListener(xl,Se)}},[n]);let Y=o(()=>{let Z=N.current;Z&&(B.current=fx(Z),W(),Vb(n,Z,B.current),B.current&&M&&v(!1))},"onScroll"),L=o(()=>{let Z=N.current;B.current=!0,v(!1),
Z?.scrollTo?.({behavior:"smooth",top:Z.scrollHeight})},"jump"),[ce,X]=R(null);D(()=>{if(!u)return;let Z=b.findIndex(de=>de.key===u.key);if(Z===-1)return;if(Z<b.length-S){P(b.length-Z);return}let ee=N.
current?.querySelector?.(`[data-turn="${u.key}"]`);ee&&(h(null),B.current=!1,ee.scrollIntoView?.({block:"start"}),W(),X({node:ee}))},[u,S,b,h]),D(()=>{if(!ce)return;let{node:Z}=ce;Z.setAttribute("data\
-flash","true");let ee=setTimeout(()=>Z.removeAttribute("data-flash"),1600);return()=>{clearTimeout(ee),Z.removeAttribute("data-flash")}},[ce]);let _=be((Z,ee,de)=>O({assets:Z,index:ee,opener:de}),[]),
oe=le(()=>{for(let Z=b.length-1;Z>=0;Z-=1)if(zh(b[Z]))return Z;return-1},[b]),Ne=Math.max(0,b.length-S),se=b.length-1,Ie=le(()=>{let Z=[],ee=null;return b.forEach((de,Se)=>{Z[Se]=ee,de.user?.model&&(ee=
{model:de.user.model,effort:de.user.effort??""})}),Z},[b]),ae=_a(t);return a(li.Provider,{value:ae,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:Y,ref:N,children:m(
"div",{className:"cs-b-col",children:[Ne>0?a("div",{className:"cs-b-earlier",children:a(q,{onClick:o(()=>{let Z=N.current;F.current=Z?Z.scrollHeight-Z.scrollTop:null,P(ee=>ee+gs)},"onClick"),size:"sm",
variant:"ghost",children:`Show ${Math.min(Ne,gs)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(Ne).map((Z,ee)=>{let de=Ne+ee;return a(mx,{build:x.get(de)??null,chatBusy:U,ctx:e,game:de===
oe?r:null,isLast:de===se,helpers:y.get(Z.key)??null,pickedHelper:y.get(Z.key)?.helpers.includes(k)?k:null,latestBuild:de===oe,live:U&&de===se,turnStartedAt:U&&de===se?t?.turnStartedAt??null:null,previousModel:Ie[de]??
null,onClosePlayer:l,onFrame:c,onOpenAsset:_,onPlay:i,onSend:d,playerOpen:de===oe&&s,root:E,stored:n,turn:Z},Z.key)}),...Ad(t).map((Z,ee)=>m("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${re} reads this when it finishes`}),a("span",{children:Z.text})]},`q${ee}`)),t?.lost?.length&&!U?a(D2,{chat:t,stored:n},
"lost"):null,oe===-1&&(s||Pn(r))&&b.length&&!U?a("div",{className:"cs-b-her",children:s?a(us,{ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(ho,{game:r,onPlay:i,state:"ready"})}):
null,f.tail]})}),M?m("button",{className:"cs-b-jump",onClick:L,type:"button",children:[a(z,{name:"arrow-down",size:12}),"Latest"]}):null,T?a(Hb,{assets:T.assets,chat:t,ctx:e,game:r,index:T.index,onClose:o(
()=>O(null),"onClose"),onIndex:o(Z=>O(ee=>({...ee,index:Z})),"onIndex"),onSend:n?(...Z)=>Mb(n,...Z):null,opener:T.opener,root:E,stored:n,turns:b}):null]})})}o(hx,"Transcript");function D2({chat:e,stored:t}){
let n=Ad(e).length,r=xa();return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(z,{name:"debug-pause",size:14}),a("b",{children:`${re} stopped partway through`})]}),
a("p",{className:"cs-small",children:`Hermes restarted while ${re} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n}\
 waiting messages`}.`:`Continue to have ${re} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(q,{disabled:!!(e.
resuming||r),onClick:o(()=>{uh(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(D2,"LostTurnCard");async function On(e){let t=await De(qm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(On,"buildRpc");function gx({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(hs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(gx,"BuildPill");var U2=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function bx({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=R(!1),[d,p]=R(null),[u,h]=R(null),[f,g]=R(!1),b=G(null);D(()=>{
if(!l){h(null);return}let k=!0;p(null),Oa(n.id,r).then(B=>k&&p(B)).catch(()=>k&&p(!1));let E=o(B=>{b.current&&!b.current.contains(B.target)&&c(!1)},"onDown"),N=o(B=>{B.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",E),window.addEventListener("keydown",N),()=>{k=!1,window.removeEventListener("mousedown",E),window.removeEventListener("keydown",N)}},[l,n.id,r,e]);let A=e[e.
length-1]??null,x=[...e].reverse().map(k=>({build:k,snapshot:Ia(k,d),key:k.key})),w=x.find(({build:k,snapshot:E})=>k.state==="built"||k.state==="unknown"&&E)?.build??null,y=new Set(x.map(k=>k.snapshot?.
id)),K=[];for(let k of Array.isArray(d)?d:[]){let E=String(k.id),N=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,B=k.reason==="before-restore"||Number.isFinite(k.backup?.at),M=Number.isFinite(
k.backup?.at)?k.backup.at:k.at,v=new Date(M);(B||N&&!y.has(E))&&Number.isFinite(M)&&Number.isFinite(v.getTime())&&K.push({key:`snapshot:${E}`,snapshot:{id:E},at:M,savedAt:U2.format(v),backup:B})}return x.
push(...K.sort((k,E)=>E.at-k.at)),m("div",{className:"cs-b-swwrap",ref:b,children:[m(q,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(z,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(z,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:k,snapshot:E,key:N,savedAt:B,
backup:M})=>{let v=k===A,S=k===w,P=!k||k.state!=="failed"&&!(S&&v&&n.state!=="changed"),C=E?.id===u?.snapshot.id&&E?.buildRef===u?.snapshot.buildRef,T=k?.title??(M?"Before-restore backup":"Saved snaps\
hot"),O=k?`build #${k.n}`:`${T.toLowerCase()} from ${B}`,U=k?[k.endAt?Cn(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!E?"outcome unknown":S?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):M?`${B} · ${E.id}`:B;return m("div",{className:v?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`\
cs-b-bn${k.state==="failed"?" bad":v?"":" old"}`,children:`#${k.n}`}):a(z,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:T}),a("small",{children:U})]}),u?.key===
N?m("span",{className:"cs-b-brow-acts",children:[a(q,{"aria-label":f?"Restoring…":`Restore ${O}`,disabled:f||t||!C||!P,onClick:o(async()=>{g(!0);try{await i(E,O,k?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(q,{disabled:f,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[k?a(q,{onClick:o(()=>{c(!1),s(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,P?a(At,{label:t?`Wait until ${re} finishes`:E?`Put the game back to ${O}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(q,{disabled:t||f||!E,onClick:o(
()=>h({key:N,snapshot:E}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(bx,"BuildsMenu");async function xx(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await De(zm,{game:e,...t},6e4)}catch(d){return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${pe(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return I.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return I.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return I.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${pe(d).message}`}),!0}return I.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(xx,"restoreProjectBuild");var G2="/settings?tab=providers";function q2(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(q2,"noProviderReady");function yx(){
let e=Mr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!q2(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(z,{name:"warning",size:14}),m("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${we} profile yet.`}),` ${re} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${we}.`]}),m(q,{onClick:o(()=>I.navigate?.(G2),"onClick"),size:"sm",variant:"outline",children:[a(z,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(yx,"ProviderNotice");var or=he({idea:"",plan:!1,rev:0}),vi=he(!1),Ax="buildNewGame",wx="buildStartWith",bs=he(!1),wi=null,z2=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:
0}),"clean");function F2(e){Ee(wi,Ax,e.idea||e.plan!==bs.get()?{idea:e.idea,plan:e.plan}:null)}o(F2,"save");function vx(e){wi=e??null;try{bs.set(wi?.storage?.get(wx,null)==="plan");let t=wi?.storage?.
get(Ax,null);or.set({...z2(t&&typeof t=="object"?t:{plan:bs.get()}),rev:or.get().rev})}catch{}}o(vx,"restoreNewGameDraft");function ki(e){let t=or.get(),n={...t,...e,rev:t.rev+1};or.set(n),F2(n)}o(ki,
"editNewGameDraft");function kx(e){or.get().rev===e&&ki({idea:"",plan:bs.get()})}o(kx,"clearNewGameDraft");function Al(){let e=o(t=>{bs.set(t),Ee(wi,wx,t?"plan":"build"),or.get().idea||ki({plan:t})},"\
choose");return[$(bs),e]}o(Al,"useStartPlan");var W2=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ex({onStart:e,picker:t=null,updating:n=!1}){let r=$(or),s=r.idea,i=r.plan?"plan":"build",l=o(f=>ki({idea:f}),"setIdea"),
c=o(f=>ki({plan:f==="plan"}),"setMode"),d=$(vi),p=G(null);ge(()=>{let f=p.current;f&&(f.style.height="auto",f.style.height=`${Math.min(Math.max(f.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(vi.
get()||!s.trim()||n)return;let{rev:f}=or.get();vi.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&kx(f)}finally{vi.set(!1)}},"start"),h=o(f=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(f.key)){f.preventDefault();let g=i==="build"?"plan":"build";c(g),f.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"\
cs-b-new",children:[m("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(f=>l(f.target.value),"onChange"),onKeyDown:o(f=>{f.key==="Enter"&&!f.shiftKey&&!f.nativeEvent?.isComposing&&(f.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),m("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(z,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(yx,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:W2.map(f=>m("button",{"aria-checked":i===f.id,className:i===f.id?"cs-b-opt on":"cs-b-opt","data-mode":f.id,onClick:o(()=>c(
f.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===f.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:f.title}),a("span",{children:f.
text}),a("em",{children:f.ends})]})]},f.id))})]})}o(Ex,"BuildNewGame");var xs=[],Dp=new Set,Sx=o(()=>{for(let e of Dp)e()},"changed");function Up(){return xs.length?xs[xs.length-1].id:null}o(Up,"wantedBackground");function Kx(e){return Dp.add(e),()=>Dp.delete(e)}o(Kx,"on\
BackgroundChange");function ys({id:e}){return ge(()=>{let t={id:e};return xs.push(t),Sx(),()=>{xs.splice(xs.indexOf(t),1),Sx()}},[e]),null}o(ys,"Background");var Nx=`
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
.cs-cart .ph { align-content: center; background: var(--ui-bg-elevated); color: var(--ui-text-tertiary); display: grid; font: 700 5cqw/1.3 ${J}; gap: 3cqw; height: 100%; letter-spacing: .06em; padding\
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
.cs-gline { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 11px ${J}; gap: 4px 12px; min-height: 18px; }
.cs-gst { align-items: center; display: inline-flex; font: 700 10px/1 ${J}; gap: 6px; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
.cs-gst i { background: currentColor; border-radius: 50%; height: 7px; width: 7px; }
.cs-gst.good { color: var(--ui-green); } .cs-gst.warn { color: var(--ui-yellow); } .cs-gst.bad { color: var(--ui-red); } .cs-gst.quiet { color: var(--ui-text-tertiary); }
.cs-cart .nocover { align-items: center; background: color-mix(in srgb, black 72%, transparent); border-radius: 1cqw; bottom: 17.5%; color: white; display: inline-flex; font: 700 3.4cqw/1 ${J}; gap: 1\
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
ont: 700 10.5px/1 ${J}; gap: 8px; letter-spacing: .08em; padding: 7px 11px; text-transform: uppercase; white-space: nowrap; }
button.cs-hwchip { cursor: pointer; }
button.cs-hwchip:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-hwchip i { background: var(--ui-text-quaternary); border-radius: 50%; height: 7px; width: 7px; }
.cs-hwchip.on i { background: var(--ui-green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 22%, transparent); }
.cs-empty { align-items: start; display: grid; gap: 48px; grid-template-columns: minmax(0, 560px) minmax(0, 1fr); }
.cs-empty > .cs-col { gap: 16px; }
.cs-empty > .cs-art { max-width: 340px; }
.cs-gfolder { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 10px; margin-top: 8px; min-width: 0; }
.cs-gfolder > .cs-mono { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`;var Cx=`
.cs-mine { display: flex; flex-direction: column; gap: 14px; }
.cs-sr { clip: rect(0 0 0 0); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
.cs-flash .cs-col { gap: 10px; }
.cs-flash-facts { display: grid; gap: 6px 14px; grid-template-columns: max-content minmax(0, 1fr); margin: 0; }
.cs-flash-fact { display: contents; }
.cs-flash-fact dt { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-flash-fact dd { color: var(--ui-text-primary); font-size: 12.5px; margin: 0; min-width: 0; }
.cs-flash-fact dd.mono { font: 11.5px ${J}; overflow-wrap: anywhere; }
.cs-flash-warn { color: var(--ui-yellow); font-size: 12.5px; margin: 0; }
.cs-flash-notes { color: var(--ui-text-secondary); display: flex; flex-direction: column; font-size: 12px; gap: 4px; margin: 0; padding-left: 16px; }
.cs-flash-devices { display: flex; flex-direction: column; gap: 6px; }
.cs-delete .cs-why { font-size: 11px; font-style: normal; margin-left: 8px; opacity: .8; }
`;async function sr(e,t={},n){try{return await De(Lm,{action:e,...t},n)}catch(r){return{ok:!1,error:Ve(r,"install on your Chromatic")}}}o(sr,"askDevice");var Gp=he(0),qp=he(0),Ei=new Map,j2=["scanning","dispatching","flashing"],L2={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},H2=o(
()=>Gp.set(Gp.get()+1),"followFlashes"),Bx=o(()=>qp.set(qp.get()+1),"forgetDeviceStatus");function Rx(e){e?.requestId&&Ei.set(e.requestId,dn(e)?"following":"told"),H2()}o(Rx,"followFlash");var dn=o(e=>!!e&&
e.phase!=="settled","writing");function wl(e){return dn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":L2[e?.outcome]??null}o(wl,"flashLabel");function Mx(e){e.outcome===
"succeeded"?I.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&I.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(Mx,"tell");function Y2(e){for(let t of e){let n=Ei.get(t.requestId);dn(t)?n!=="told"&&Ei.set(t.requestId,"following"):n==="following"&&(Ei.set(t.requestId,"told"),Mx(t))}}o(Y2,
"observe");function zp(e){let t=Te(),n=$(Gp),r=$(qp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=ye({queryKey:[j,"deviceInstall",r],queryFn:o(()=>sr("status"),"queryFn"),enabled:n>
0||s.some(dn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(dn)||j2.includes(u?.session?.state)||s.some(dn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return D(()=>{n>0&&i.refetch?.()},[n]),D(()=>{Y2(l),l.some(p=>p.phase==="\
settled"&&Ei.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[j,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await sr("check",{game:p.id});u.ok!==!0?I.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?I.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&Mx(u.record),t.invalidateQueries({queryKey:[
j,"games"]}),i.refetch?.()},"check")}}o(zp,"useDeviceOps");function Tx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(Tx,"Art");function Px({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(q,{onClick:o(()=>{Rn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(z,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(Px,"GamesFolder");function V2(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(V2,"createSlots");var Fp=V2();
function As({name:e,props:t={},slots:n=Fp}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(As,"Slot");function bo({game:e,...t}){let[n,r,s]=Dr(e);return a(In,{...t,image:r,imageRef:n,pending:s})}o(bo,"Cartridge");function In({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,f=G(!1);return f.current||=n,m("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:u}):m("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?m("span",{className:"nocover",children:[a(z,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(z,{name:"play",
size:22})})},"hov"):null]})}o(In,"CartridgeButton");var xo=he(null),Ox=o(()=>$(xo),"useFlash"),Q2={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartr\
idge ROM"};function vl(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?Q2[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(vl,"installBlocked");var Wp=o(e=>xo.get()===e,"current");function ws(e,t){let n={...e,...t};return xo.set(n),n}o(ws,"show");async function Si(e,t){let n=ws({surface:t,game:e},{step:"finding"}),r=await sr(
"devices",{game:e.id},12e4);if(!Wp(n)){r.session&&sr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?ws(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(xo.set(null),I.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=ws(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await jp(i,s[0].choice)}o(Si,"startFlash");async function jp(e,t){let n=ws(e,{step:"reading"}),r=await sr("confirm",{session:e.session,choice:t});if(Wp(n)){if(r.ok!==!0){
kl(),I.notify({kind:"error",message:r.error||"The game could not be read."});return}ws(n,{step:"confirm",facts:r})}}o(jp,"chooseDevice");async function Ix(e){let t=ws(e,{step:"sending"}),n=await sr("f\
lash",{session:e.session,confirm:e.facts.confirm});Wp(t)&&xo.set(null),Rx(n.record),n.ok!==!0&&I.notify({kind:"error",message:n.error||"Install failed."})}o(Ix,"confirmFlash");function kl(){let e=xo.get();
!e||e.step==="sending"||(xo.set(null),e.session&&sr("cancel",{session:e.session}))}o(kl,"closeFlash");var Dx="gameJobs",Ki=he(null),Lp=new Set,yo=he({}),Ao=he(0),X2={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},qr=o(e=>X2[e?.kind]??"Working…","jobLabel"),
tt=o(e=>e?.state==="running","running");function Ux(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Hp(e,n.
payload)}),t("plugin.hermretro.updates",()=>Ao.set(Ao.get()+1)))}o(Ux,"watchJobs");function Hp(e,t){let n=yo.get()[t.id];yo.set({...yo.get(),[t.id]:t}),!tt(t)&&n?.state!==t.state&&(Ao.set(Ao.get()+1),
Z2(t),J2(e,t))}o(Hp,"record");function Z2(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Vn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Vn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(Z2,"removed");function J2(e,t){Ur(e)[t.id]&&(t.state==="failed"&&I.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
I.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Gr(e,t.id))}o(J2,"settle");function Ur(e){return Ki.get()===null&&Ki.set(e.storage.get(Dx,{})??{}),Ki.get()}o(Ur,"started");
function Yp(e,t){e.storage.set(Dx,t),Ki.set(t)}o(Yp,"keep");function Gr(e,t){let{[t]:n,...r}=Ur(e);Yp(e,r)}o(Gr,"forget");function Vp(e){return Ur(e),$(Ki)}o(Vp,"useStarted");async function zr(e,t,n){
let r=eo();Yp(e,{...Ur(e),[r]:{method:t,params:n}}),Lp.add(r);let s;try{s=await De(t,{...n,requestId:r})}catch(i){return i instanceof xn||pe(i).notLoaded?(Gr(e,r),{error:Ve(i,"install games")}):{requestId:r}}finally{
_2(e,r)}return s?.ok===!0&&s.job?(Hp(e,s.job),{job:s.job}):(Gr(e,r),{error:s?.error||"The change could not start."})}o(zr,"startJob");function _2(e,t){Lp.delete(t);let n=Ur(e)[t];n&&Yp(e,{...Ur(e),[t]:{
...n,sentAt:Date.now()}})}o(_2,"sent");function $2(e,t,n){return!Lp.has(t)&&(Ur(e)[t]?.sentAt??0)<n}o($2,"couldSee");function Gx(e,t,n){let r=Te(),s=$(yo),i=$(Ao),l=Vp(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(tt)||(n??[]).some(u=>tt(u.job)),p=ye({queryKey:[j,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await De(Zm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return D(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),h=p.data.askedAt??0,f=o(b=>!u.has(b)&&$2(e,b,h),"\
gone");for(let b of p.data.jobs)Hp(e,b);for(let b of Object.keys(Ur(e)))f(b)&&Gr(e,b);let g=Object.values(yo.get()).filter(b=>tt(b)&&f(b.id));g.length&&(yo.set(Object.fromEntries(Object.entries(yo.get()).
filter(([b])=>!g.some(A=>A.id===b)))),Ao.set(Ao.get()+1))},[p.data]),D(()=>{i&&(r.invalidateQueries({queryKey:[j,"games"]}),r.invalidateQueries({queryKey:[j,"gameBuildStatus"]}))},[i]),s}o(Gx,"useJobs");
function Fr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&tt(r))??n}o(Fr,"jobFor");var eE=36e5;function qx(e){let t=Te(),n=ye({queryKey:[j,"gameUpdates",e],queryFn:o(()=>De(_m,{}),"queryFn"),refetchOnMount:"always",refetchInterval:eE,refetchOnWindowFocus:!1,retry:!1});D(()=>{n.data&&
t.invalidateQueries({queryKey:[j,"games"]})},[n.data])}o(qx,"useUpdateCheck");function zx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(zx,"updateLabel");function Ct(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Ct,"formatBytes");var tE={gbstudio:"GB Studio",gbdk:"GBDK"},vs={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Fx(e,{kind:t=!0,now:n=Date.now()}={}){return[t?tE[e.kind]??e.kind??null:null,e.rom?.size?Ct(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Fh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(Fx,"gameMeta");function Wx(e){return`The last build of ${Ep(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(Wx,"fixPrompt");var Lx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",jx={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function nE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Kt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>wn(e,t,Wx(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>wn(e,t,mi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${re} shows it beside the chat when it is built.`,run:o(()=>wn(e,t,mi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(nE,"primaryAction");function rE(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(rE,"changeRows");function oE({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[f,g]=R(!1),[b,A]=R(!1),x=G(null),w=t.displayTitle||t.title,y=nE(e,t,u),K=!["failed","unbuilt","romChange\
d"].includes(t.state),k=t.card??null,E=n?.cover??t.cover,N=k?.complete&&(t.imageVersion?E:!0),B=!Kt(t),M=vl(t,{hardwareOn:l,busy:r});D(()=>{if(!f)return;let C=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),T=o(U=>{x.current&&!x.current.contains(U.target)&&g(!1)},"onDown"),O=o(U=>{if(U.key==="Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(U.
key==="ArrowDown"||U.key==="ArrowUp"){let F=C(),V=F.indexOf(document.activeElement);U.preventDefault(),F[(V+(U.key==="ArrowDown"?1:F.length-1))%F.length]?.focus?.()}},"onKey");return C()[0]?.focus?.(),
window.addEventListener("mousedown",T),window.addEventListener("keydown",O),()=>{window.removeEventListener("mousedown",T),window.removeEventListener("keydown",O)}},[f]);let v=o(async C=>{g(!1),A(!0);
try{await C()}finally{A(!1)}},"run"),S=o((C,T,O,{disabled:U=!1,why:F}={})=>m("button",{disabled:U,onClick:o(()=>{v(O)},"onClick"),role:"menuitem",title:F,type:"button",children:[a(z,{name:C,size:13}),
a("span",{children:T}),F&&U?a("em",{children:F}):null]},T),"item"),P=[...rE(t,s,S),t.state==="changed"&&t.webExport?S("play","Play last build",()=>u(t.id)):null,K?S("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!M,why:M??void 0}):null,i?.outcome==="unknown"&&d?S("question","Check",()=>d(t)):null,B?S("comment-discussion","Open its chat",()=>wn(e,t)):null,B&&!N&&h?S("sparkle",E?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?S("folder-opened","Show in folder",()=>Rn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?S("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(As,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:S}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:x,
children:[a(At,{label:y.title,children:m("button",{className:`main ${y.tone??"solid"}`,disabled:r||b||y.disabled===!0,onClick:o(()=>{v(y.run)},"onClick"),type:"button",children:[a(z,{name:y.icon,size:13}),
y.label]})}),a("button",{"aria-expanded":f,"aria-haspopup":"menu","aria-label":`More for ${w}`,className:`caret ${y.tone??"solid"}`,disabled:r,onClick:o(()=>g(!f),"onClick"),type:"button",children:a(z,
{name:"chevron-down",size:12})}),f&&!r?a("div",{"aria-label":`${w} actions`,className:"cs-gmenu",role:"menu",children:P}):null]})}o(oE,"GameActions");function sE({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(sE,"LayoutTag");function iE({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(iE,"DuplicateTag");var aE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function lE({game:e,job:t,deviceOp:n}){if(tt(t))return m("span",{className:"\
cs-gst change warn",children:[a("i",{}),qr(t)]});let r=wl(n),s=o((i,l)=>m("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return dn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",zx(e.install.update)):r?s(aE[n.outcome]??"bad",r):null}o(lE,"ChangeTag");function Hx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,f,g]=Dr(t),b=t.displayTitle||t.title,A=t.card??null,x=tt(n)||dn(s),w=!["unbuilt","failed","romChanged"].includes(t.state),y=w&&!x,[K,k]=jx[t.state]??
(t.state==="unchecked"?[]:jx.unbuilt),E=k?Fx(t,{kind:!1}):[],N=E[E.length-1];return m("article",{className:"cs-gcard",children:[a(In,{disabled:!y,image:f,imageRef:h,pending:g,label:y?`Play ${b}`:b,note:w?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:y,title:b}),m("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):A?.tagline?a("p",{className:"cs-gtag",title:[A.description||A.tagline,A.genres?.length?A.genres.join(" · "):null].filter(Boolean).join(`
`),children:A.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:E.join(" · "),children:[k?m("span",{className:`cs-gst ${K}`,children:[a("i",
{}),k]}):null,a("span",{children:N}),a(lE,{deviceOp:s,game:t,job:n}),a(sE,{layout:t.layout}),a(iE,{folders:t.duplicateId})]})]}),a(oE,{ctx:e,game:t,image:f,busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:u,onPlay:p})]})}o(Hx,"GameCard");var Wr=he(null),cE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Vx(e){let t={
game:e,plan:null};Wr.set(t);let n;try{n=await De(Ws,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Ve(r,"delete games")}}if(Wr.get()===t){if(n?.ok!==!0){Wr.set(null),I.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Wr.set({game:e,plan:n})}}o(Vx,"askDelete");var Yx=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function dE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:cE[e.code]??"Not now"}o(dE,"why");function Qx({ctx:e}){let t=$(Wr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Wr.
set(null);let c=await zr(e,Ws,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&I.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=dE(l,n);return a(q,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[Yx(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Yx(l.part,
n.choices.length===1)},l.part)}):[];return a(Pt,{open:!!t,onOpenChange:o(l=>{l||Wr.set(null)},"onOpenChange"),children:t?m(Ot,{className:"cs-delete",children:[a(xt,{children:a(yt,{children:`Delete ${r}\
?`})}),n?null:a(Ge,{quiet:!0,children:"Reading the game…"}),a(It,{children:[...i,a(q,{onClick:o(()=>Wr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(Qx,
"DeleteDialog");var Xx=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function pE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(pE,"lastFlashedLine");function El({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(El,"Fact");function Sl({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Sl,"Notes");function uE(e){if(e.step==="finding")return a(Ge,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Sl,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(q,{onClick:o(()=>{jp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Xx(t)},t.choice))}),a(Sl,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(El,{label:"Version",value:t.version??"—"}),a(El,{label:"Device",value:Xx(t.device)}),
a(El,{label:"ROM size",value:Ct(t.sizeBytes,{unit:"KB"})}),a(El,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:pE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Sl,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(Ge,{children:"Re\
ading the game…"}),a(Sl,{diagnostics:e.diagnostics})]})}o(uE,"body");function mE(e){let t=a(q,{disabled:e.step==="sending",onClick:kl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(q,{onClick:o(()=>{Si(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(q,{disabled:e.step==="sendin\
g",onClick:o(()=>{Ix(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(mE,"actions");function Qp({surface:e}){let t=Ox(),n=!!(t&&t.surface===e);return a(Pt,{open:n,onOpenChange:o(
r=>{r||kl()},"onOpenChange"),children:n?m(Ot,{className:"cs-flash",children:[a(xt,{children:a(yt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),uE(t),a(It,{children:mE(t)})]}):null})}
o(Qp,"FlashDialog");var fE=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function hE(e,t,n){let r=t.expect?.baseline??{},s=e?Fr(n,e):null;return!e||tt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(hE,"changedSince");function Zx({ctx:e,jobs:t,games:n}){let r=Vp(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?hE(i,s,t):!1;D(()=>{s&&l&&Gr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Gr(e,s.id),d==="keep_mine"||!p)return;let u=await zr(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&I.notify({kind:"error",message:u.error})},"choose");return a(Pt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Gr(e,s.id)},"onOpenChange"),children:m(Ot,{className:"cs-dl-choice",children:[a(xt,{children:a(
yt,{children:"You edited this game"})}),a(It,{children:fE.map(([d,p])=>a(q,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(Zx,"ChoiceDia\
log");var gE=66e4;function Jx(){let[e,t]=R(""),[n,r]=R(null),[s,i]=R(null),l=G(""),c=G(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,f;r(u);try{f={link:u,answer:await De(Qm,{link:u},gE)}}catch(g){f={link:u,error:Ve(g,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(f))},"read"),review:s,close:o(()=>i(null),"close")}}o(Jx,"useLinkReview");function _x({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return m("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(q,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(_x,"LinkBox");function bE(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(bE,"blocker");var xE=60,$x=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function yE(e,t){return[...e].length>xE?"Too long":t.some(n=>$x(n)===$x(e))?"Taken":null}o(yE,"titleBlocker");var AE=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Xp({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Xp,"List");function wE({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Xp,{items:[...e.deleted,...n?[AE(n,"chat")]:[]],title:"Deleted"}),a(Xp,{items:e.replaced,title:"Replaced"}),a(Xp,{items:e.added,title:"Added"})]})}
o(wE,"Changes");function e0({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=R(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=R(()=>new Set);D(()=>h(new Set),[e]),D(()=>zo("game\
s.removed",K=>{K?.left&&h(k=>new Set(k).add(K.id))}),[]);let f=o(()=>{i(null),r()},"close"),g=o(K=>{i(null),n(K)},"choose"),b=o(async()=>{let K={plan:null};i(K);let k;try{k=await De(Ws,{action:"plan",
id:l.id})}catch(E){k={ok:!1,error:Ve(E,"overwrite games")}}if(k?.ok!==!0){f(),I.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(E=>E===K?{plan:k}:E)},"overwrite"),A=o(()=>[
a(xt,{children:a(yt,{children:`You already have ${l.title}`})},"head"),a(It,{children:[a(q,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(q,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(q,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let K=p?bE(
p):null;return[a(xt,{children:a(yt,{children:`Overwrite ${l.title}?`})},"head"),p?a(wE,{changes:d,plan:p},"changes"):a(Ge,{quiet:!0,children:"Reading the game…"},"reading"),a(It,{children:[a(q,{disabled:!p||
!!K,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:K??void 0,variant:"destructive",children:K?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:K})]}):"Overwrite"},"overwrite"),a(q,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),w=o(()=>{let K=s.title.trim(),k=yE(K,c.taken.filter(B=>!u.
has(B.id)).map(B=>B.title)),E=!!K&&!k,N=o(()=>{E&&g({choice:"rename",holder:l.id,title:K})},"submit");return[a(xt,{children:a(yt,{children:"Rename"})},"head"),a(ta,{"aria-label":"Title",autoFocus:!0,onChange:o(
B=>i({title:B.target.value}),"onChange"),onFocus:o(B=>B.target.select(),"onFocus"),onKeyDown:o(B=>{B.key==="Enter"&&!B.nativeEvent?.isComposing&&(B.preventDefault(),N())},"onKeyDown"),value:s.title},"\
title"),a(It,{children:[a(q,{disabled:!E,onClick:N,size:"sm",title:k??void 0,variant:"default",children:k?m("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
q,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(Pt,{open:!!(t&&d),onOpenChange:o(K=>{K||f()},"onOpenChange"),children:t&&d?a(Ot,{className:"cs-dl\
-conflict",children:o(()=>s===null?A():"title"in s?w():x(),"shown")()}):null})}o(e0,"ConflictDialog");var t0=[["game","Install game"],["game+source","Install game + source"]];function n0(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(n0,"blocker");var Zp=o(e=>Ct(e,e<1e6?{unit:"KB"}:{}),"bytes");function vE(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Zp(n(t.mode)):null:[n("game")?Zp(n("game")):null,r?`${Zp(r)} with source`:null].filter(Boolean).join(", ")||null}o(vE,"sizes");function kE(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(kE,"findings");function r0({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=R(null),[c,d]=R(null),p=i?n[i.requestId]:null,u=Object.values(n).find(v=>v.kind==="install"&&v.game===t.id&&tt(v))??null,f=(t.alreadyInstalled??[]).find(v=>v.sameSource)??null,g=f?null:t.conflict??
null,b=f?.id??g?.holder.id,A=b?r.find(v=>v.id===b):null,x=A?Fr(n,A):null,w=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",y=tt(p)||tt(x)||!!u;D(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let K=o(async(v,S={})=>{let P={source:t.source,commit:t.commit,mode:v,title:t.title,identity:t.id,...S},C=await zr(e,Xm,P);C.error?I.notify({kind:"error",message:C.error}):l({requestId:C.
job?.id??C.requestId,mode:v})},"install"),k=o((v,S,P,C)=>a("span",{title:P??void 0,children:a(q,{disabled:!!P||y||w,onClick:C,size:"sm",variant:v==="game"?"default":"outline",children:tt(p)&&i?.mode===
v?qr(p):S})},v),"button"),E=!!f&&f.ref===t.source?.ref&&f.commit===t.commit,N=f?[E?k("installed","Installed","This version is installed.",null):k(f.mode,"Update",n0(t.modes?.[f.mode]),()=>K(f.mode,{holder:f.
id}))]:t0.map(([v,S])=>k(v,S,n0(t.modes?.[v]),()=>g?d(v):K(v))),B=E?[]:f?[f.mode]:t0.map(([v])=>v),M=t.containsCode&&B.includes("game+source")?m("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return m("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,m("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,vE(t,f),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:kE(t).map(v=>a("li",{children:v.message},v.message??v.code))}),m("div",{className:"cs-dl-actions",children:[...N,u&&!(tt(p)&&u.id===p.id)?m("span",{className:"cs-g\
st",children:[a("i",{}),qr(u)]},"job"):null,M,a(q,{disabled:y,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(e0,{conflict:g,mode:c,onChoose:o(v=>{let S=c;d(null),K(S,{conflict:v})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(r0,"ReviewCard");async function Jp(e,t,n){let r=await zr(e,t,n);r.error&&I.notify({kind:"error",message:r.error})}o(Jp,"changeGame");var o0=o(e=>({update:o(t=>Jp(e,Lc,{id:t.id}),"update"),goBack:o(t=>Jp(e,Ym,{id:t.id}),
"goBack"),reinstall:o(t=>Jp(e,Lc,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function EE({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(EE,"Read");function SE({job:e}){return m("article",{className:"cs-gcard",children:[a(bo,{disabled:!0,game:null,label:e.title,title:e.title}),m("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[a("i",{}),qr(e)]})})]})]})}o(SE,"Installing");function KE({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Fr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(tt).map(s=>`${n[s.game]??s.title}: ${qr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(KE,"Announcer");function s0({ctx:e,cards:t=[],games:n,jobs:r}){let s=Jx(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&tt(c)&&c.game!==i?.id);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[m("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(_x,{review:s})]}),a(EE,{review:s}),i?a(r0,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(SE,{job:c},c.id))]}):null,a(Zx,{ctx:e,games:n,jobs:r}),a(KE,{games:n,jobs:r})]})}o(s0,"Downloaded");function NE({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(q,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(NE,"DeviceStrip");function i0({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=zp([e]),s=vl(e,{hardwareOn:t,busy:tt(e.job)||dn(r[e.id]??e.deviceOp)});return[a(os,{disabled:!!s,
icon:"desktop-download",run:o(()=>Si(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Qp,{surface:"bar"},"dialog")]}o(i0,"InstallButton");function CE({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(CE,"DeviceChip");function BE({games:e,ops:t}){let n=e.map(r=>[r,wl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(BE,"FlashAnnouncer");function RE({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(z,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(RE,"NewGameCard");function ME({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(Px,{ctx:e,path:t.data?.gamesDir},"folder"),f=o0(e),g=m(q,{onClick:c,size:"sm",variant:"default",children:[a(z,{name:"add",size:14}),"New game"]}),b=[a(Qp,{surface:"shelf"},"flash"),a(Qx,
{ctx:e},"delete"),a(BE,{games:u??[],ops:r.ops},"announce")],A=o(y=>a(Hx,{ctx:e,game:y,job:Fr(n,y),changes:f,deviceOp:r.ops[y.id]??y.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Vx,onInstall:o(
K=>Si(K,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},y.id),"card"),x=a(s0,{ctx:e,cards:(u??[]).filter(y=>y.section==="downloaded").map(A),games:u??[],jobs:n},"downloaded"),w=s?a(ht,{children:s}):null;
return s&&!u?.length?[a(sl,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:w}),a("div",{children:g})]},"err")]:u?u.length?
[a(sl,{title:"Your games",children:[a(CE,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),w?a("div",{role:"alert",children:w},"err"):null,m("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),m("div",{className:"cs-shelf",children:[...u.filter(y=>y.section!=="downloaded").map(A),
a(RE,{onNewGame:c},"new")]})]},"mine"),x,h,...b]:[a(NE,{hardwareOn:i,onSetUpDevice:d},"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(ht,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(q,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(Tx,{})]},"e\
mpty"),x,...b]:[a(sl,{title:"Your games"},"head"),a(Ge,{quiet:!0,children:"Reading your games…"},"wait")]}o(ME,"GamesPage");function a0({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=Gx(e.ctx,e.viaProfile,e.games.data?.games),s=zp(e.games.data?.games);return qx(e.viaProfile),a(ME,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Vn("games.coverRequested",{game:i,prompt:Lx}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(a0,"Games");var l0=`
.cs-dl { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.cs-dl-head { align-items: center; display: flex; flex-wrap: wrap; gap: 10px 18px; }
.cs-dl-title { font: 700 13px/1 ${J}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
.cs-dl-link { align-items: center; display: flex; flex: 1 1 320px; gap: 8px; max-width: 560px; min-width: 0; }
.cs-dl-link input { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 6px; color: var(--ui-text-primary); flex: 1; font: 12.5px ${J}; height: 30px; min-w\
idth: 0; padding: 0 10px; }
.cs-dl-link input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-dl-review { align-items: start; background: var(--ui-bg-quaternary); border-radius: 8px; display: grid; gap: 16px; grid-template-columns: auto minmax(0, 1fr); max-width: 720px; padding: 14px; }
.cs-dl-review .cover { height: 144px; image-rendering: pixelated; width: 160px; }
.cs-dl-review h3 { font: 700 20px/1 ${Qe}; letter-spacing: .03em; margin: 0; text-transform: uppercase; }
.cs-dl-meta { color: var(--ui-text-tertiary); font: 11.5px ${J}; margin: 0; }
.cs-dl-findings { color: var(--ui-text-secondary); display: flex; flex-direction: column; font-size: 12px; gap: 4px; margin: 0; padding-left: 16px; }
.cs-dl-findings:empty { display: none; }
.cs-dl-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px 10px; margin-top: 4px; }
.cs-gline .cs-gst.change { line-height: 1.3; white-space: normal; }
.cs-gline .cs-gst.change i { flex: none; }
.cs-dl .cs-sr { clip: rect(0 0 0 0); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
.cs-dl-conflict .cs-why { font-size: 11px; font-style: normal; margin-left: 8px; opacity: .8; }
.cs-dl-changes { display: flex; flex-direction: column; gap: 12px; max-height: 50vh; overflow-y: auto; }
.cs-dl-changes h4 { font: 700 11px/1 ${J}; letter-spacing: .08em; margin: 0 0 6px; text-transform: uppercase; }
.cs-dl-changes ul { color: var(--ui-text-secondary); display: flex; flex-direction: column; font: 12px ${J}; gap: 2px; margin: 0; overflow-wrap: anywhere; padding-left: 16px; }
@container (max-width: 520px) { .cs-dl-review { grid-template-columns: 1fr; } }
`;var c0={id:"games",label:"Games",Page:a0,css:[Nx,l0,Cx],register:Ux,listens:{"games.removed":Bx},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[i0]}};function d0({game:e}){let[t,n]=Dr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(z,{name:e?"game":"sparkle",size:12})})}o(d0,"SwitcherThumb");function p0(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${re} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(vs[i.state]??vs.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(p0,"switcherEntries");var _p=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${re} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),TE=o(e=>(vs[e.state]??vs.unbuilt)[1],"libraryWhen");function u0({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=R(!1),[f,g]=R("menu");D(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,A]=R(""),[x,w]=R(null),y=G(null),K=G(null),k=e.filter(L=>L.key!==n),E=k.filter(L=>L.state?.waiting).length,N=k.filter(L=>L.state?.busy&&!L.
state?.waiting).length,B=k.some(L=>L.state?.unread),M=b.trim().toLowerCase(),v=M?t.filter(L=>L.title.toLowerCase().includes(M)):t,S=o(()=>{h(!1),g("menu"),A(""),w(null)},"close");D(()=>{if(!u)return;let L=o(
()=>[...y.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ce=o(_=>{y.current&&!y.current.contains(_.target)?S():x&&!_.target.closest?.(".cs-b-ctx")&&
w(null)},"away"),X=o(_=>{if(_.key==="Escape")_.preventDefault(),x?w(null):f==="library"?(g("menu"),A("")):(S(),y.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(_.key==="ArrowDown"||_.key==="\
ArrowUp"){let oe=L(),Ne=oe.indexOf(document.activeElement);_.preventDefault(),oe[(Ne+(_.key==="ArrowDown"?1:-1)+oe.length)%oe.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ce),
window.addEventListener("keydown",X),()=>{document.removeEventListener("mousedown",ce),window.removeEventListener("keydown",X)}},[u,f,!!x]),D(()=>{if(u)if(x)y.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(f==="library")y.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let L=[...y.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(L.find(ce=>ce.
getAttribute("aria-current")==="true")??L[0])?.focus?.()}},[u,f,x?.key]);let P=o(L=>{S(),s(L)},"pick"),C=o((L,ce,X)=>{if(!L.stored)return;let _=K.current?.getBoundingClientRect?.();w({key:L.key,x:_?ce-
_.left:16,y:_?X-_.top:16})},"openMenuAt"),T=x?e.find(L=>L.key===x.key):null,O=T?m("div",{"aria-label":`${T.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
m("button",{onClick:o(()=>{S(),i(T.stored)},"onClick"),role:"menuitem",type:"button",children:[a(z,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!T.
state?.busy,onClick:o(()=>{S(),T.pending?c(T.pending):l(T.game)},"onClick"),role:"menuitem",title:T.state?.busy?`Wait for ${re} to finish first`:void 0,type:"button",children:[a(z,{name:"close",size:12}),
T.pending?"Discard":"Stop editing"]})]}):null,F=e.filter(L=>L.game).map(L=>L.title),V=F.length?F.length===1?`${F[0]} is already open above.`:F.length===2?`${F[0]} and ${F[1]} are already open above.`:
`${F.length} games you’re editing are already open above.`:null,W=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>P("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(z,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(z,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(z,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((L,ce)=>m("button",{"aria-current":n===L.key?"true":void 0,className:`cs-b-game${L.
state?.waiting?" wait":""}`,onClick:o(()=>P(L.key),"onClick"),onContextMenu:o(X=>{L.stored&&(X.preventDefault(),C(L,X.clientX,X.clientY))},"onContextMenu"),onKeyDown:o(X=>{if(L.stored&&(X.key==="Conte\
xtMenu"||X.shiftKey&&X.key==="F10")){X.preventDefault();let _=X.currentTarget.getBoundingClientRect();C(L,_.left+40,_.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(d0,{game:L.game}),
m("span",{className:"nm",children:[a("b",{children:L.title}),a("small",{children:L.sub})]}),_p(L.state),ce<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",ce+1]}):null]},L.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],Y=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),A("")},"onClick"),
type:"button",children:[a(z,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(z,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(L=>A(L.target.value),"onChange"),onKeyDown:o(L=>{L.key==="Enter"&&v[0]&&(L.preventDefault(),P(v[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:v.map(L=>m("button",{className:"cs-b-game",onClick:o(()=>P(L.id),"onClick"),role:"menuitem",type:"button",children:[a(d0,{game:L}),m("span",{className:"nm",children:[a("b",{children:L.
title}),a("small",{children:TE(L)})]}),a("span",{className:"go",children:"Start editing"})]},L.id))},"shelf"),v.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:M?"No game by that name.":
"Every game is already open above."},"none"),V?a("p",{className:"cs-b-sw-foot",children:V},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:y,children:[m("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?S():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(z,{name:"chevr\
on-down",size:14})]}),E?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:k.filter(L=>L.state?.waiting).map(L=>L.title).join(", "),type:"button",children:`${E} needs you`}):N?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):B?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?m("div",{"aria-label":f===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:K,role:"menu",children:[...f==="library"?Y:W,O]}):null]})}o(u0,"BuildSwitcher");var $p=126,m0=560;function PE(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(PE,"shelfOrder");function OE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(OE,"labelNote");function IE(e,t,n){let r=Math.max(1,Math.floor((e+26)/$p));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(IE,"shelfFit");function f0({entries:e,others:t,onSelect:n,onAll:r}){let s=G(
null),[i,l]=R({width:5*$p,height:m0});D(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*$p),height:u.clientHeight}),
"measure"),f=new ResizeObserver(h);return f.observe(u),h(),()=>f.disconnect()},[]);let c=PE(e);if(!c.length||i.height<m0)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(
0,IE(i.width,c.length,t.length>0)),p=c.length-d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>m("div",{className:`cs-b-\
shelf-cart${u.state?.waiting?" wait":""}`,children:[a(bo,{game:u.game,label:`${u.title}, ${u.sub}`,note:OE(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),m("span",{className:"cap",children:[
a("b",{title:u.title,children:u.title}),m("small",{children:[_p(u.state),u.sub]})]})]},u.key)),p?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"\
cs-b-shelf-more",onClick:o(()=>r(c.length>d.length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.
length?"With your library":"Being worked on"})]})]},"all"):null]})}o(f0,"CartShelf");var DE=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],Kl={height:176,width:264},h0=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage");function UE({at:e,asset:t,text:n,onSave:r,onCancel:s}){let[i,l]=R(n);return m("form",{className:`cs-b-pm-note${e.up?" up":""}`,onSubmit:o(c=>{c.preventDefault(),r(i.trim())},"onSubm\
it"),style:{height:Kl.height,left:e.x,top:e.y},children:[a("span",{className:"cs-b-pm-eyebrow",children:`Note on ${t.name}`}),a("textarea",{"aria-label":`Note on ${t.name}`,autoFocus:!0,onChange:o(c=>l(
c.target.value),"onChange"),onKeyDown:o(c=>{c.key==="Escape"&&s()},"onKeyDown"),rows:3,value:i}),m("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-\
pm-btn quiet",onClick:s,type:"button",children:"Cancel"}),a("button",{className:"cs-b-pm-btn go",type:"submit",children:n?"Save note":"Add note"})]})]})}o(UE,"NotePopover");function g0({game:e,notes:t,
onNotes:n}){let r=Wa(e?.id,e?.sourceDigest),[s,i]=R(null),[l,c]=R(null),d=DE.map(([g,b])=>[g,b,(r||[]).filter(A=>A.kind===g)]).filter(([,,g])=>g.length),p=d.find(([g])=>g===s)??d[0],u=o(g=>g.filter(b=>t[b.
path]).length,"noted"),h=o((g,b)=>{let A=g.currentTarget.closest(".cs-b-tx")?.getBoundingClientRect()??{bottom:window.innerHeight,right:window.innerWidth},x=g.clientY+Kl.height>A.bottom;c({asset:b,at:{
up:x,x:Math.max(8,Math.min(g.clientX,A.right-Kl.width-8)),y:x?g.clientY-Kl.height:g.clientY}})},"openNote"),f=o(g=>{let{[l.asset.path]:b,...A}=t;n(g?{...A,[l.asset.path]:{name:l.asset.name,text:g}}:A),
c(null)},"save");return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${d.reduce((g,[,,b])=>g+b.length,0)} pieces`:"Art"}),d.length>1?a("div",{className:"\
cs-b-pm-tabs",role:"tablist",children:d.map(([g,b,A])=>m("button",{"aria-selected":g===p[0],className:g===p[0]?"on":"",onClick:o(()=>i(g),"onClick"),role:"tab",type:"button",children:[b,a("b",{className:u(
A)?"note":"",children:u(A)?`${A.length} · ${u(A)} noted`:A.length})]},g))}):null,p?a("div",{className:"cs-b-pm-assets",children:p[2].map(g=>m("div",{className:`cs-b-pm-asset${t[g.path]?" noted":""}${l?.
asset.path===g.path?" open":""}`,onClickCapture:o(b=>{b.stopPropagation(),h(b,g)},"onClickCapture"),children:[a(co,{asset:{path:g.path,version:`list:${g.modifiedAt}`},size:"lg"}),a("span",{children:g.
name})]},g.path))}):null,l?a(UE,{asset:l.asset,at:l.at,onCancel:o(()=>c(null),"onCancel"),onSave:f,text:t[l.asset.path]?.text??""},l.asset.path):null]})}o(g0,"ArtCard");var GE={done:"Done",now:"Building",next:"Next"};function qE(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?at(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(qE,"doing");function zE({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(bo,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[Pn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(As,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(zE,"Ready");function b0({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(zE,{ctx:r,game:s,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>m("li",{className:p.state,
children:[m("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:qE(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(z,{name:"check",
size:12}):null,a("em",{children:GE[p.state]})]},u))})]})}o(b0,"BuildProgress");function FE(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(FE,"sections");function x0({plan:e}){let t=po.map(n=>[n,e.approved.includes(n)?Gh(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...FE(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Nn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${re}`})]})]})}o(x0,"PlanSheet");function y0({plan:e,work:t,onWork:n}){let r=si.findIndex(([s])=>s===Uh(e));return m("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:si.map(([s,i],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(z,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(y0,"PlanTrack");var WE=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function A0({questions:e,onSend:t}){let[n,r]=R(0),[s,i]=R(()=>e.map(()=>"")),l=G(null),c=n===e.length-1;D(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,f)=>f===n?p:h);i(
u),c?t(WE(e,u)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(A0,"QuestionForm");function jE({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Nn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>m("li",{children:[a("i",{}),Nn[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(jE,"SkipDialog");function w0({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=R(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:Nn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(jE,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(w0,"Revie\
wBar");var LE={"D-pad":["←","↑","↓","→"],Up:["↑","W"],Down:["↓","S"],Left:["←","A"],Right:["→","D"],A:["Z"],B:["X"],Start:["Enter"],Select:["P"]},v0=o(e=>e.map(t=>a("kbd",{children:t},t)),"ke\
ys");function HE({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),m(
"tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:v0(LE[t.button]??[])}),a("td",{children:v0([t.button])})]},n)),m("tr",{children:[a("td",{children:"Mou\
se"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}o(HE,"Controls");var k0=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("s\
pan",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function E0({brief:e}){return m("div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Br\
ief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),k0("How it plays",a("ul",{children:e.plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?k0("Controls",a(HE,{controls:e.controls})):
null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(E0,"BriefCard");var YE="ABCDEFGHIJKL";function VE({stage:e,option:t}){return e==="cover"?a(In,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(VE,"Pictu\
re");function S0({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Nn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(VE,{option:i,stage:e}),m("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:YE[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(S0,"OptionsCard");function eu({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(eu,"LevelCard");function K0({plan:e,game:t,pick:n,onPick:r,notes:s,onNotes:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?
c.title?a(E0,{brief:c}):null:l==="art"?a(g0,{game:t,notes:s,onNotes:i}):l==="level"?c.tuning?.length?a(eu,{tuning:c.tuning}):null:c.options?.length?a(S0,{onPick:po.includes(l)?r:null,options:c.options,
pick:n,stage:l}):null}o(K0,"StageCard");function N0({children:e}){let t=G(null);return D(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(N0,
"PlanTail");function QE(e,t,n){let r=po.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Nn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Ha}${s}. Skip the rest of the reviews and build the\
 game.`:`${Ha}${s}.`}o(QE,"approvalMessage");function XE(e,t,n){let[r,s]=R(null),i=e?JSON.stringify(e):null,l=o(()=>i?On({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return D(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(XE,"usePlan");function C0({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,f]=XE(p,u,p&&u?r?.items?.length??0:0),[g,b]=R(!1),[A,x]=R(null),[w,y]=R({}),K=h?.shown??null;if(D(()=>{x(null),y({})},
[K]),D(()=>{p&&!u&&c()},[u]),!h)return null;let k=h,E=po.includes(K)?k.cards[K]?.options??[]:[],N=!!K&&!u,B=Object.keys(w).length,M=N&&K==="level"?k.cards.level?.tuning??[]:[],v=o(async P=>{let C=await On(
{action:"approve",...p,pick:A,rest:P,review:k.review,stage:K}).catch(()=>null);C?.ok?s(QE(k,A,P)):I.notify({kind:"error",message:C?.error??"Could not approve it."}),f()},"approve"),S=null;return k.building?
S=a(b0,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):N&&!(l&&M.length)&&(S=a(K0,{game:t,notes:w,onNotes:y,onPick:x,pick:A,plan:k})),{ask:k.questions.length&&!u?a(A0,{onSend:o(P=>{s(P)},"o\
nSend"),questions:k.questions},k.questions.join(`
`)):null,placeholder:N?"Or say what to change…":null,review:N?a(w0,{notes:B,onApprove:o(P=>{v(P)},"onApprove"),onNotes:o(()=>{s(h0(w)),y({})},"onNotes"),plan:k,ready:!E.length||A!=null}):null,sheet:a(
x0,{plan:k}),track:a(y0,{onWork:o(()=>b(!g),"onWork"),plan:k,work:g}),view:{aside:M.length?a(eu,{tuning:M}):null,quiet:!g,tail:S?a(N0,{children:S},k.building?"build":K):null}}}o(C0,"usePlanSession");function B0(e,t,n){let[r]=R(()=>t!==null?t:We(e,"buildSelected","new")||"new"),s=t??r;return D(()=>{if(t===null){n(s);return}Ee(e,"buildSelected",t)},[e,n,s,t]),s}o(B0,"useBuildSelection");function R0({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:f=!1,backendReady:g=!0,
updating:b=!1}){let A=$(Ke),x=$(Lo),[w,y]=Eg(e),K=$(kr),[k,E]=R({bound:{},released:{}}),N=B0(e,n,r),B=le(()=>t.map(H=>{let me=H.session&&k.released[H.id]!==H.session.storedId?H.session:null,ke=k.bound[H.
id],Ce=me?.storedId,He=(!Ce||Ce===ke?.replaces?ke?.stored:null)??Ce??null;return{...H,session:me,title:H.displayTitle||H.title,buildSession:He}}),[t,k.bound,k.released]),M=le(()=>[...Array.isArray(s)?
s:[],...i.filter(H=>!(s??[]).some(me=>me.storedId===H.storedId))].filter(H=>!B.some(me=>me.buildSession===H.storedId)),[s,i,B]),v=N.startsWith("pending:")?N.slice(8):null,S=v?B.find(H=>H.buildSession===
v):null;D(()=>{S&&r(S.id)},[S?.id]),D(()=>{M.some(H=>A[H.storedId]?.busy===!1)&&u()},[M.map(H=>A[H.storedId]?.busy).join(",")]);let P=S??B.find(H=>H.id===N)??null,C=M.find(H=>H.storedId===v)??null,T=N!==
"new"&&!P&&!C,O=c&&T&&!v&&p.includes(N),U=c&&T&&(v?!A[v]?.busy:!O),F=T&&(!c||!v);D(()=>{U&&te("new")},[U,N]),D(()=>(Na.set(P?.id??null),()=>Na.set(null)),[P?.id]);let V=!!(P?.session&&P.session.thisProfile===
!1),W=V?null:P?.buildSession??C?.storedId??null,Y=W?A[W]:null,[L,ce]=R({}),X=P&&W&&L[P.id]===W?W:null,_=!!(P&&!V&&(!W||X));D(()=>{ce(H=>{let me=Object.entries(H).filter(([ke,Ce])=>B.some(He=>He.id===ke&&
He.buildSession===Ce));return me.length===Object.keys(H).length?H:Object.fromEntries(me)})},[B]);let[oe,Ne,se]=vp(e,N==="new"||_),Ie=K.has(P?.id),ae=!!(Y?.opening||W&&!_&&!Y?.runtime&&!Y?.failure&&!Y?.
missing&&!Y?.deleted);D(()=>{W&&Y?.runtime&&lh(W,Y.runtime)},[W]),D(()=>{!W||Y?.runtime||Y?.opening||Y?.failure||Y?.deleted||(P?.session?.storedId===W&&P.session.exists===!1?ve(W,H=>H.missing?H:{...H,
missing:!0}):Ua(W,P?.id))},[W,Y?.runtime]),D(()=>{W&&Y&&!Y.busy&&(Y.lastCompleteAt??0)>(Y.seenAt??0)&&ve(W,H=>({...H,seenAt:Date.now()}))},[W,Y?.lastCompleteAt,Y?.busy]);let{onClosePlayer:Z,onFrame:ee,
onPlay:de,playerOpen:Se}=Cb(h,P,Y,!F&&!V),te=o(H=>{g&&h.choose(H===N?null:()=>r(H))},"select"),qe=o(()=>Nt()?(I.notify({kind:"warning",message:an}),!0):!1,"refuseWhileUpdating"),ue=o(async({idea:H,name:me,
plan:ke})=>{if(qe())return!1;let Ce=null;try{Ce=await vd(me.trim()||"New game",oe);let He=await On({action:"start",stored:Ce,name:me.trim()||null,plan:ke}),Wn=await Rp(Ce,He?.pending?.createdAt);if(!await ao(
Ce,H.trim(),H.trim(),[],{mustLand:!0}))return On({action:"cancel",stored:Ce}).catch(()=>{}),Nt()||I.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first messag\
e."}),!1;let Mo={storedId:Ce,name:me.trim()||null,createdAt:Date.now()/1e3};return l(Ht=>[...Ht,Mo]),h.accept(Wn),r(`pending:${Ce}`),u(),!0}catch(He){return I.notify({kind:"error",message:`Could not s\
tart the conversation: ${pe(He).message}`}),Ce&&On({action:"cancel",stored:Ce}).catch(()=>{}),!1}},"startGame"),Re=o(async H=>{try{await On({action:"cancel",stored:H.storedId})}catch(me){I.notify({kind:"\
error",message:`Could not discard it: ${pe(me).message}`});return}l(me=>me.filter(ke=>ke.storedId!==H.storedId)),te("new"),u()},"discard"),Me=_?null:W,xe=Me?Y:null,mt=xe?.unsettled?null:xe?.items??null,
ot=k.bound[P?.id],Tt=ot&&ot.stored===W?ot.replaces??P.id:W??P?.id??"",[bt,gn]=R(null),[Oe,Ye]=R(null),Ze=G(null);(!xe?.busy||Ze.current===null)&&(Ze.current=mt);let Xr=le(()=>Ya(tr(Ze.current??[])),[Ze.
current]),Je=o(async(H,me=[],ke=H,Ce)=>{if(qe())return!1;let He=h.state.get().capture();if(!_)return He&&await He,W?ao(W,H,ke,me,Ce):!1;let{id:Wn,title:Mo}=P;if(kr.get().has(Wn))return!1;kr.set(new Set(
[...kr.get(),Wn]));try{let Ht=await vd(Mo,oe);return qe()?!1:(await Promise.all([On({action:"bind",game:Wn,stored:Ht,...X?{replace:X}:{}}),He]),E(Ji=>({...Ji,bound:{...Ji.bound,[Wn]:{stored:Ht,replaces:W}}})),
u(),await ao(Ht,H,ke,me,Ce))}catch(Ht){return I.notify({kind:"error",message:`Could not start the conversation: ${pe(Ht).message}`}),!1}finally{kr.set(new Set([...kr.get()].filter(Ht=>Ht!==Wn)))}},"se\
nd"),nn=o(()=>{P&&W&&Y?.missing&&!kr.get().has(P.id)&&ce(H=>({...H,[P.id]:W}))},"startOver"),jt=o(async H=>{let me=H?.buildSession;if(me){try{await On({action:"unbind",game:H.id,stored:me})}catch(ke){
I.notify({kind:"error",message:`Could not stop editing ${H.title}: ${pe(ke).message}`});return}je("session.set_hidden",{session_id:me,hidden:!1}).catch(ke=>console.warn("[hermretro] could not show the\
 old conversation in the sidebar:",pe(ke).message)),E(ke=>{let Ce={...ke.bound};return delete Ce[H.id],{...ke,bound:Ce,released:{...ke.released,[H.id]:me}}}),N===H.id&&te("new"),u()}},"stopEditing"),Zr=G(
{key:"",value:{}}),Jr=le(()=>{let H={};for(let[ke,Ce]of Object.entries(A))H[ke]={busy:!!Ce?.busy,waiting:!!Ce?.items?.some(He=>(He.kind==="clarify"||He.kind==="approval")&&!He.answered),unread:ke!==W&&
(Ce?.lastCompleteAt??0)>(Ce?.seenAt??0)};let me=JSON.stringify(H);return me!==Zr.current.key&&(Zr.current={key:me,value:H}),Zr.current.value},[A,W]),Lt=P?.title??C?.name??(F?"Build":"New game"),bn=le(
()=>p0(B,M,Jr,N),[B,M,Jr,N]),nt=le(()=>B.filter(H=>!H.buildSession&&H.id!==N),[B,N]);D(()=>{if(!g)return;let H=o(me=>{if(!(me.ctrlKey||me.metaKey)||me.altKey||me.shiftKey||!/^[1-9]$/.test(me.key))return;
let ke=bn[Number(me.key)-1];ke&&(me.preventDefault(),te(ke.key))},"onKey");return window.addEventListener("keydown",H),()=>window.removeEventListener("keydown",H)},[bn,g]);let Fn=a(u0,{entries:bn,library:nt,
onRequestSeen:o(()=>Ye(null),"onRequestSeen"),request:Oe,onDiscard:o(H=>Re(H),"onDiscard"),onOpenChat:kn,onSelect:te,onStop:jt,selected:N,title:Lt}),_e=C0({chat:xe,ctx:e,game:P,hardwareOn:f,onLibraryChanged:u,
onPlay:de,pending:C,playing:Se,send:o(H=>Je(H),"send")}),mr=N==="new"?a("header",{className:"cs-b-head",children:Fn}):m("header",{className:"cs-b-head",children:[Fn,_e?_e.track:a(gx,{builds:Xr,chat:xe,
game:P}),_e?null:a("span",{className:"cs-grow"}),P&&!V?a(bx,{builds:Xr,busy:!!(xe?.busy||xe?.opening||xe?.missing||xe?.failure||Ie||b),game:P,stored:Me,onRestore:o((H,me,ke)=>!qe()&&xx(P.id,H,me,ke,(Ce,He)=>Je(
Ce,[],He,{mustLand:!0}),u),"onRestore"),onShow:o(H=>gn({key:H,stored:Me}),"onShow")},P.id):null,C&&!xe?.busy?a(q,{onClick:o(()=>{Re(C)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),
_r=xe?.busy?xe.items?.find(H=>(H.kind==="clarify"||H.kind==="approval")&&!H.answered)??null:null,Ro=a("div",{className:"cs-b-hello",children:m("div",{className:"cs-col",children:[a("p",{className:"cs-\
small",children:ae?"Opening the conversation…":`Tell ${re} what to make or change in ${Lt}.`}),ae?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),fr=d||
(O?"Could not read the selected game.":null),$r=fr?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:fr},"library-error"):null,qt;F?qt=fr?null:a("div",{className:"cs-b-empty",children:a(
Ge,{quiet:!0,children:"Reading your games…"})}):V?qt=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${P.session.profileName?`“${P.
session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):xe?.missing?qt=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"\
This game’s conversation was removed from Hermes. The game itself is fine."}),P?a(q,{disabled:Ie,onClick:nn,size:"sm",children:"Start a new conversation"}):null]}):xe?.failure?qt=m("div",{className:"\
cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${xe.failure}`}),a(q,{onClick:o(()=>{ti(Me)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):
(!xe?.items?.length||xe.unsettled)&&!xe?.busy?qt=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-b-col",children:[Ro,(Se||Pn(P))&&!ae?a("div",{className:"cs-b-her",children:Se?a(us,{ctx:e,
game:P,note:null,onClose:Z,onFrame:ee,stored:Me},`player:${P.id}`):a(ho,{game:P,onPlay:de,state:"ready"})}):null]})}):qt=a(hx,{chat:xe,ctx:e,empty:Ro,game:P,onClosePlayer:Z,onFrame:ee,onPlay:de,onSend:o(
(H,me,ke)=>{Je(H,ke??[],me??H)},"onSend"),focusTurn:bt?.stored===Me?bt:null,onFocusHandled:gn,playerOpen:Se,stored:Me},Me??"none");let hr=!F&&a(Ch,{busy:!!xe?.busy,game:P,fresh:_,disabled:!!(!g||b||Ie||
V||xe?.opening||xe?.missing||xe?.failure||!_&&!xe?.runtime),onSend:Je,onStop:o(()=>{kd(Me)},"onStop"),picker:V||xe?.missing?null:_?a(kp,{ctx:e,disabled:Ie||b,onPick:Ne,options:se,pick:oe}):Me?a(Ug,{chat:xe,
ctx:e,disabled:!xe?.runtime,stored:Me}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":Ie?"Starting the conversation…":xe?.busy?`Reply to ${re}…`:_e?.placeholder??`Tel\
l ${re} what to change in ${Lt}…`,status:xe?a(Bb,{chat:{...xe,stored:Me},onStop:o(()=>{kd(Me)},"onStop")}):null,ask:_r&&Me?a(px,{item:_r,stored:Me},_r.requestId??"prompt"):_e?.ask??null,review:_e?.review??
null,stored:Me,draftKey:W??P?.id??null},`composer:${Tt}`),st=N==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a(ys,{id:"platformer"},"level"),mr,$r,a(Ex,{onStart:ue,updating:b,picker:a(
kp,{ctx:e,onPick:Ne,options:se,pick:oe,up:!1})},"new"),a(f0,{entries:bn,onAll:o(H=>Ye(me=>({view:H,seq:(me?.seq??0)+1})),"onAll"),onSelect:te,others:nt},"shelf")]}):m("div",{className:"cs-b-chat",children:[
mr,$r,..._e?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-plan-main",children:[a(Rr.Provider,{value:_e.view,children:qt},"body"),hr]},"main"),_e.sheet]},"plan")]:[qt,hr]]}),ne=N!==
"new"&&xe&&x?.stored===Me?a(Mg,{chat:xe,onWidth:y,picked:x,stored:Me,width:w},`helper:${Me}:${x.key}`):null;return a(zt.Provider,{value:Rb(P,xe?.items??[]),children:m("div",{className:"cs-b","data-hel\
per":ne?"true":void 0,style:ne?Sg(w):void 0,children:[st,ne]})})}o(R0,"BuildPage");async function ZE(e){if(Nt())throw new Error(an);let{data:t}=await Dt(aa,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(ZE,"createStudioProf\
ile");var tu=null;function nu(e){return tu??=ZE(e).finally(()=>{tu=null}),tu}o(nu,"createStudioProfileOnce");var Cl=[j,"install"],Ni="installStartPending",M0="start_admitted",JE=6e4,_E=new Set(["idle","running","done","failed","cancelled","interrupted"]),un="The install status could not be confirmed.",$E="Th\
e game tools are being installed.";function ks(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&_E.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(ks,"confirmedInstall");function pn(e){return e.storage.get(Ni,null)}o(pn,"pendingStart");function P0(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(P0,"validAdmission");function jr(e,t){return P0(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(jr,"sameAdmission");function ru(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(ru,"installBusy");async function T0(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Dt(Ln,s,3e4);if(ks(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=pe(s);n={error:i,unsupported:l}}let r=e.getQueryData(Cl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||un}}o(T0,"fetchInstall");function Nl(e,t){return e&&t?.ok===!0&&jr(e.admission,t.expired_admission)}o(Nl,"expired");function ou({ctx:e,
enabled:t,polling:n}){let r=Te(),s=G(!1),[i,l]=R(null),c=pn(e),d=ye({queryKey:Cl,queryFn:o(()=>T0(r,pn(e)),"queryFn"),enabled:t,refetchInterval:t?y=>{let K=y?.state?y.state.data:y;return pn(e)||K?.ok===
!1||ru(K)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&ks(d.data),u=ru(d.data),h=c&&!Nl(c,d.data),f=i===!0||!!h&&jr(i,c.admission),g=d.isError?pe(d.error).message:d.data?.error,b=h&&(c.error||
un)||!p&&(g||d.data&&un)||null,A=!h&&!u&&p;return D(()=>{Nl(c,d.data)&&jr(c.admission,pn(e)?.admission)&&e.storage.set(Ni,null)},[e,c,d.data]),{...d,busy:u,canStart:A,start:o(async()=>{if(!t||!A||s.current||
pn(e)||Nt())return null;s.current=!0,l(!0);let y=null;try{let{data:K}=await Dt(Ln,{action:"prepare_start"},3e4);if(K?.ok!==!0||!P0(K.admission))return{ok:!1,error:K?.error||un};if(pn(e)||Nt())return null;
if(e.storage.set(Ni,{admission:K.admission}),!jr(K.admission,pn(e)?.admission))return{ok:!1,error:un};y=K.admission}catch(K){return{ok:!1,error:pe(K).message||un}}finally{s.current=!1,l(y)}try{let K;try{
K=(await Dt(Ln,{action:M0,admission:y},JE)).data}catch(N){K={error:pe(N).message}}let k=jr(y,K?.admission)&&ks(K,!0),E=K?.ok===!1&&(jr(y,K.admission)&&typeof K.code=="string"&&!!K.code&&K.code!=="UNAV\
AILABLE"||K.error===`Unknown action '${M0}'.`);if(!jr(y,pn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:Cl}),!jr(y,pn(e)?.admission))return null;r.setQueryData(Cl,K)}if(k||E)e.storage.
set(Ni,null);else{let N=K?.error||un;e.storage.set(Ni,{admission:y,error:N}),K={...K,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),K}finally{l(K=>K===y?null:K)}},"start"),starting:f,unavailable:b,
confirmIdle:o(async()=>{let y=pn(e),K=await T0(r,y),k=pn(e);return s.current||ru(K)?$E:y&&!Nl(y,K)||k&&!Nl(k,K)?k?.error||y?.error||un:ks(K)?null:K.error},"confirmIdle"),updateBlock:b||(p?null:un)}}o(
ou,"useInstall");function eS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(eS,"nodeState");var O0=["firmware","devmode","devicecli","hardware"],tS=["profile","toolchain",...O0],nS={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Es={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Ci(e){let[t,n]=R(()=>({...We(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Ee(e,"setup",l),l}),"update")]}o(Ci,"useSetupMemory");function rS(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(rS,
"toolchainState");function Bi({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?eS(s.node).ok?rS(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return tS.map(c=>({id:c,title:nS[c],hardware:O0.includes(c),manual:c in Es,state:l[c],
complete:l[c]==="done"}))}o(Bi,"computeSteps");var Ss={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var oS=66e4;function sS(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(sS,"needsClaude");function iS(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(iS,"signInError");function su({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=R([]),l=G(null);ge(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await wt(of,{},oS);if(u?.claude_login?.signed_in!==!0)throw new Error(iS(u));let h=l.current;if(h?.scope!==p)return;I.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&I.notify({kind:"error",message:Ve(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(su,"useClaudeSignIn");
function aS(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Ss[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Ss[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>I.navigate(Io),"onClick"),children:"Repair"}}}o(aS,"ban\
nerParts");function iu({step:e,profile:t,signIn:n}){let{text:r,button:s}=aS(e,sS(e,t),n);return m("div",{className:"cs-repair",role:"status",children:[a(z,{name:"warning",size:14}),a("span",{children:r}),
a(q,{...s,size:"sm",variant:"outline"})]})}o(iu,"RepairBanner");var I0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var D0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Bl=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Lr="update",mn="updatePending",lS=3e5;function tn(e,t,n,r){return e.route?I.requestProfile(
e.route,t,n,r):I.request(t,n,r)}o(tn,"requestOn");async function au(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=I.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return null;let s=(await I.profileRoutes().catch(()=>[])??[]).find(i=>Le(i)===t);return s?{route:s,profile:t}:
null}o(au,"installTarget");async function Rl(e=!1){let t=Pe(),n=ft();if(n)return{route:n.route,profile:we,owner:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await I.profileRoutes()??[]).find(i=>Le(i)===we&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:we,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Rl,"studioReloadTarget");var cS=new Set(["starting","working","waiting","streaming"]);async function fn(e){
if(!e)return[];let t=await tn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>cS.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(fn,"busyChats");function Ks(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Ks,"busySentence");function U0(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===j||n?.key===j)??null}o(U0,"pluginRow");async function Ml(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Ml,"refreshDesktopHalf");async function dS(e){if(e.owner&&e.owner!==Pe())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof I.profileRoutes!="function")return!1;
let i=Le(t)??e.profile??s.profile;if(t=(await I.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&Le(c)===i),!t||s!==Pe())return!1}let n=o(s=>I.requestProfile(t,"plugins.manage",{action:"\
toggle",name:j,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(dS,"reloadStudio");async function G0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===we&&e.profile!==we){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await tn(e,aa,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await dS(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(G0,"loadIntoStudio");async function Tl({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:f=5}){
let g;try{g=await s()}catch(y){return{kind:"failed",error:`Could not check whether a game is being built (${String(y?.message??y)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let A=o(y=>(r||p(),y),"refuse"),x;try{x=await tn(e,"plugins.manage",{action:"update",name:j,...n},lS)}catch(y){let K=String(y?.message??y??"The update did not finish.");
return typeof y?.code=="number"?A({kind:"failed",error:K}):{kind:"partial",error:`Hermes's answer was lost (${K}), so the update may not have finished`}}if(x?.scan_blocked){let y=Array.isArray(x.scan_findings)?
x.scan_findings:[];return A(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:y,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return A(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return A({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return A({kind:"current"});let w=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let y=await G0({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:f});if(!y.ok)return{kind:"partial",error:y.error};w=!y.reloaded||w}return l(
2),u({result:"updated",restart:w,at:Date.now()}),{kind:"updated",restart:w,pageRefreshed:await Ml()}}o(Tl,"runUpdate");async function Pl({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await G0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Ml()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(Pl,"runReload");var Ns="Restart Hermes to load the updated plugin.";function pS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(pS,"requireAnswer");function wo({owner:e,route:t,revision:n}){return e===Pe()&&yn(e,t,n)}o(wo,"bindingCurrent");function Cs(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Cs,"repairable");async function uS(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>wo(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await I.requestProfile(s,t,n,r):await I.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(uS,"readAt");async function pt(e,t,n,r){
return pS(await uS(e,t,n,r))}o(pt,"requestAt");async function Ol(e){return!!(await pt(e,St,{sync:!1})).restart_needed}o(Ol,"restartNeeded");async function Il(e){let t=Vt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await pt(n,jn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!pe(c).notLoaded)throw c}let i=((typeof I.profileRoutes=="function"?await I.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(Le(d)===we)-+(Le(c)===we)),l=!1;for(let c of i){if(r&&Le(c)!==we)continue;let d={owner:e,revision:t,route:c},
p;try{p=await pt(d,jn)}catch(u){if(pe(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&Le(c)===we};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>Le(d)===we),null,...i.filter(d=>Le(d)!==we)]){let d={owner:e,revision:t,route:c};try{let p=await pt(d,St,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=Le(c)??p.profile?.name??e.profile,h=i.find(f=>f.connectionId===(e.connectionId??"local")&&f.targetProfile===u&&f.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!pe(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Il,"readFirstRun");async function mS(e){let{status:t}=e.data,n=Le(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==we)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Ns);let s={profile:n,route:r},i=await Pl({install:null,studio:s,busy:o(()=>fn(s),"busy"),loadedNow:o(()=>{if(!wo(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await pt({...e,route:r},Ln,{action:"status"});return ks(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:un},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Ks(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Ns)}o(mS,"activate");function q0({binding:e,reload:t}){let[n,r]=R(!1),[s,i]=R(""),l=o(async()=>{r(!0);try{await mS(e),wo(e)&&t()}catch(c){wo(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>I.navigate(Do),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(q0,"LegacyGateway");function Dl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return m("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(Dl,"ImageKeyForm");function Ri({id:e,label:t}){let n=es(e);return n?m("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark??n.light})]}):a("b",{"aria-hidden":!0,
children:t.slice(0,1)})}o(Ri,"ProviderLogo");var Dn=o(e=>e.status==="ready","readyImage"),Ul=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),z0=o(e=>e.default??e.models[0]?.id??"","defaultModel");function Gl({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=R(null),[i,l]=R(null),[c,d]=R(null),[p,u]=R(""),[h,f]=R(null),[g,b]=R({}),[A,x]=R(""),[w,y]=R(!1),[K,k]=R(0),E=G(null);D(()=>{if(!t)return;let S=!0;return s(null),l(null),f(null),
b({}),x(""),e("image_options").then(P=>{S&&(E.current=P.selected,s(P.providers),l((P.providers.find(C=>C.id===P.selected.provider&&Dn(C))??(n?P.providers.find(Dn):null))?.id??null))},P=>{S&&x(P.message)}),
()=>{S=!1}},[e,K,t]),D(()=>{if(!i)return;let S=!0;return d(null),u(""),e("image_models",{provider:i}).then(P=>{if(!S)return;let C=E.current.provider===i&&P.models.some(T=>T.id===E.current.model);d(P.models),
u(C?E.current.model:z0(P))},P=>{S&&x(P.message)}),()=>{S=!1}},[e,i]);let N=o(async S=>{y(!0),x("");try{return await S()}catch(P){x(P.message)}finally{y(!1)}},"run"),B=o(async(S,P,C=e)=>{await C("image\
_select",{provider:S,model:P}),E.current={provider:S,model:P}},"select"),M=o((S,P=e)=>N(async()=>{let C;for(let O of S.keys)g[O]?.trim()&&(C=await P("image_key",{provider:S.id,name:O,value:g[O]}));if(!C)
return!1;s(C.providers),b({});let T=C.providers.some(O=>O.id===S.id&&Dn(O));return T&&f(null),T}),"saveKeys"),v=r?.find(S=>S.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:f,keys:g,setKeys:b,error:A,busy:w,run:N,saveKeys:M,chosen:v,others:(r??[]).filter(S=>S!==v),reload:o(()=>k(S=>S+1),"reload"),choose:o(S=>N(async()=>{await B(i,S),u(S)}),"choose"),use:o((S,P=e)=>N(
async()=>(await B(S,z0(await P("image_models",{provider:S})),P),l(S),!0)),"use")}}o(Gl,"useImagePicker");function ql({request:e,onDone:t,onCancel:n}){let[r,s]=R(!1),{rows:i,picked:l,setPicked:c,models:d,model:p,setModel:u,adding:h,setAdding:f,keys:g,setKeys:b,error:A,busy:x,run:w,saveKeys:y,chosen:K,others:k,
reload:E}=Gl({request:e}),N=o(v=>Dn(v)?a("button",{type:"button",disabled:x,onClick:o(()=>c(v.id),"onClick"),children:"Use"}):m("span",{children:[!!v.keys.length&&h!==v.id&&a("button",{type:"button",disabled:x,
onClick:o(()=>{b({}),f(v.id)},"onClick"),children:"Add key"}),v.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>I.navigate(ra),"onClick"),children:"Sign in"})]}),"actions"),B=o(v=>[m(
"div",{className:"cs-fr-row cs-fr-act",children:[a(Ri,{id:v.id,label:v.label}),a("strong",{children:v.label}),N(v)]},v.id),h===v.id&&a(Dl,{row:v,keys:g,setKeys:b,busy:x,onSave:o(async()=>{await y(v)&&
c(v.id)},"onSave")},`${v.id}-key`)],"line"),M=o((v,S)=>S.length?[a("div",{className:"cs-fr-group",children:v},v),...S.flatMap(B)]:[],"group");return m("section",{className:"cs-fr-providers","aria-labe\
l":"Image generation",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),i&&a("span",{children:`${i.filter(Dn).length} ready`})]}),!i&&!A&&a(Ge,{quiet:!0,children:"\
Finding image providers…"}),K&&m("div",{className:"cs-fr-one",children:[a(Ri,{id:K.id,label:K.label}),m("div",{children:[a("strong",{children:K.label}),a("small",{children:"Ready"})]}),a("select",{"\
aria-label":"Model",disabled:x||!d,value:p,onChange:o(v=>u(v.target.value),"onChange"),children:(d??[]).map(v=>a("option",{value:v.id,children:Ul(v)},v.id))})]}),K&&!!k.length&&m("button",{type:"butto\
n",className:"cs-fr-toggle","aria-expanded":r,onClick:o(()=>s(!r),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${k.length} ${r?"⌄":"›"}`})]}),i&&(r||!K)&&a("div",
{children:[...M("Ready",k.filter(Dn)),...M("Needs setup",k.filter(v=>!Dn(v)))]}),A&&a("p",{role:"alert",children:A}),m("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"c\
s-fr-primary",disabled:x||!K||!p,onClick:o(()=>{w(async()=>{await e("image_select",{provider:l,model:p}),t()})},"onClick"),children:n?"Save":"Continue"}),A&&a("button",{type:"button",disabled:x,onClick:E,
children:"Refresh"}),n?a("button",{type:"button",disabled:x,onClick:n,children:"Cancel"}):a("button",{type:"button",disabled:x,onClick:o(()=>{w(async()=>{await e("skip_image"),t()})},"onClick"),children:"\
Skip for now"})]})]})}o(ql,"ImagePicker");var lu={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},cu=o(e=>`${lu[e.kind]} · ${e.profile}`,"sourceLabel"),zl=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),F0=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function Fl({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=R(null),[c,d]=R({}),[p,u]=R({}),[h,f]=R(null),[g,b]=R(""),[A,x]=R(""),[w,y]=R(!1),[K,k]=R(0),[E,N]=R(null),
[B,M]=R(!1),[v,S]=R(!1),P=G(null);D(()=>{if(!r)return;let W=!0;return l(null),d({}),u({}),b(""),N(null),x(""),M(!1),S(!1),t().then(Y=>{if(Y)throw new Error(Ns);return W&&e("manage_providers")}).then(Y=>{
if(Y){if(!Y.visit)throw new Error(Ns);if(!W){s&&F0(e,Y.visit);return}return P.current=Y.visit,M(!0),e("discover_providers",{visit:Y.visit}).then(L=>{W&&(f(L.model_revision),l(L.providers))})}}).catch(
Y=>{W&&x(Y.message)}),()=>{W=!1,s&&P.current&&F0(e,P.current),P.current=null}},[e,K,r]);let C=o(W=>W.sources.find(Y=>Y.id===p[W.provider])??W.sources.find(Y=>Y.kind!=="unavailable")??W.sources[0],"sou\
rceFor"),T=(i??[]).filter(W=>c[W.provider]).map(C).filter(W=>W.kind!=="unavailable"),O=T.flatMap(W=>W.models.map(Y=>({source:W.id,model:Y}))),U=O.find(W=>JSON.stringify(W)===g),F=o(async W=>{let Y=P.current;
if(Y){y(!0),x("");try{W==="skip_providers"?await e(W,{visit:Y}):await e(W,{visit:Y,source:E?.source,sources:T.map(L=>L.id),default_model:U?{...U,revision:h}:null},W==="provider_sign_in"?315e3:void 0),
P.current===Y&&(P.current=null,M(!1)),n()}catch(L){x(L.message),N(L.code==="SIGN_IN_REQUIRED"?L:null),L.code==="PROVIDERS_REOPENED"&&S(!0)}finally{y(!1)}}},"perform"),V=o(()=>{N(null),v||x("")},"revis\
e");return{rows:i,picked:c,model:g,setModel:b,error:A,busy:w,login:E,opened:B,sourceFor:C,selected:T,opts:O,choice:U,perform:F,toggle:o(W=>{V(),d({...c,[W]:!c[W]})},"toggle"),pickSource:o((W,Y)=>{V(),
u({...p,[W]:Y})},"pickSource"),reload:o(()=>{V(),k(W=>W+1)},"reload")}}o(Fl,"useProviderPicker");function Wl({request:e,restartNeeded:t,onDone:n,skipOnLeave:r}){let[s,i]=R(""),{rows:l,picked:c,model:d,setModel:p,error:u,busy:h,login:f,sourceFor:g,selected:b,opts:A,choice:x,perform:w,toggle:y,pickSource:K,
reload:k,opened:E}=Fl({request:e,restartNeeded:t,onDone:n,skipOnLeave:r}),N=(l??[]).filter(B=>B.label.toLowerCase().includes(s.trim().toLowerCase()));return m("section",{className:"cs-fr-providers","a\
ria-label":"Model providers",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),l&&a("span",{children:`${l.length} found`})]}),l?.length>6&&a("input",{type:"\
search",placeholder:"Find a provider…","aria-label":"Find a provider",value:s,onChange:o(B=>i(B.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:N.map(B=>{let M=g(B),v=!!c[B.provider];
return m("div",{className:"cs-fr-row","data-picked":v||void 0,children:[a(Ri,{id:B.provider,label:B.label}),m("div",{children:[a("strong",{children:B.label}),B.sources.length>1?a("select",{"aria-label":`\
Source for ${B.label}`,disabled:h,value:M.id,onChange:o(S=>K(B.provider,S.target.value),"onChange"),children:B.sources.map(S=>a("option",{value:S.id,children:S.profile},S.id))}):a("small",{children:M.
profile})]}),a("small",{title:M.reason||void 0,children:lu[M.kind]}),a("button",{type:"button",disabled:h||M.kind==="unavailable","aria-label":`${v?"Remove":"Add"} ${B.label}`,"aria-pressed":v,onClick:o(
()=>y(B.provider),"onClick"),children:M.kind==="unavailable"?"–":v?"✓":"+"})]},B.provider)})}),l&&!N.length&&a("p",{children:l.length?"No matching providers":"No provider connections found"}),!l&&
!u&&a("p",{role:"status",children:"Finding providers…"}),!!A.length&&m("label",{className:"cs-fr-model",children:["Default model",m("select",{value:x?d:"",disabled:h,onChange:o(B=>p(B.target.value),
"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...A.map(B=>a("option",{value:JSON.stringify(B),children:B.model},JSON.stringify(B)))]})]}),u&&a("p",{role:"alert",children:u}),m(
"div",{className:"cs-fr-actions",children:[f?.browser&&a("button",{type:"button",disabled:h||!E,onClick:o(()=>{w("provider_sign_in")},"onClick"),children:"Sign in"}),l&&a("button",{type:"button",className:"\
cs-fr-primary",disabled:h||!E||l.length>0&&!b.length,onClick:o(()=>{w("import_providers")},"onClick"),children:zl(l,b)}),u&&a("button",{type:"button",disabled:h,onClick:k,children:"Refresh"}),a("butto\
n",{type:"button",disabled:h||!E,onClick:o(()=>{w("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Wl,"ProviderPicker");var Mi=`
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
`;var fS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],hS={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},W0={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function gS({manifest:e,
begin:t,busy:n}){return m("div",{className:"cs-fr-intro",children:[...fS.map(([r,s])=>m("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),m("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${Ct(e.bytes,{approx:!0})} download · ${Ct(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(gS,
"Welcome");function du({flow:e}){let[t,n]=R(!1),[r,s]=R(""),i=o(async f=>{if(!t){n(!0),s("");try{await f(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",h=l==="arrival";return l==="checking"?m("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:Mi}),a(Ge,{quiet:!0,
children:W0.checking})]}):m("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:Mi}),a(ys,{id:"\
platformer"}),h?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${D0}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:I0,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(gS,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(q0,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(Wl,{request:e.request,restartNeeded:e.restartNeeded,
onDone:e.reload},c.session):u&&c.image_decision==="pending"?a(ql,{request:e.request,onDone:e.reload},c.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:W0[l]??(u?
"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),
Cs(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",{disabled:t,onClick:o(()=>i(
e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a("p",{role:"alert",children:r}),
u&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${hS[d.current]??d.current}`:d.state===
"done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),e.retry?a("button",{disabled:t,
onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,onClick:o(()=>i(e.cancel),
"onClick"),children:"Pause"})]})]})]})}o(du,"FirstRunScreen");var bS=new Set(["failed","cancelled","interrupted"]),j0="Restart Hermes to finish.",L0=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),xS={state:"checking"},Bs=null;function pu(){
let e=$(I.state.gateway),t=$(Vt),n=$(pa),r=G(null),[s,i]=R(null),[l,c]=R(0),d=be(()=>c(y=>y+1),[]),p=be(async(y,K={},k)=>{let E=r.current;if(!E||E.owner!==n)throw new Error("Reconnect to the current s\
tudio.");let{session:N,operation:B,snapshot:M}=E.data;if(y==="maintain"&&(!E.data.studio_route||!E.data.completed||(await fn(E)).length))throw Object.assign(new Error("The studio is in use."),{code:"S\
TUDIO_BUSY"});return pt(E,jn,{session:N,operation:B,snapshot:M,...K,action:y},k)},[n]),u=be(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Ol(r.current)},
[n]),h=G(null),f=G(null),g=G(null);D(()=>{let y=!0,K,k,E=o(M=>{y&&i({owner:n,revision:t,...M})},"publish"),N=o(M=>{y&&(K=setTimeout(B,M))},"later");async function B(){let M=!1;try{let v=k?{...k,data:await pt(
k,jn)}:await Il(n);if(!y)return;if(k){let U=k.data;if(v.data.state===U.state&&v.data.snapshot===U.snapshot&&v.data.session===U.session&&v.data.operation===U.operation){E({state:"error",data:v.data,error:"\
Studio verification could not be confirmed."}),N(4e3);return}k=null}r.current=v;let S=v.data,P=S.state;if((P!=="ready"||!S.studio_route)&&(Bs=null),P==="ready"&&S.studio_route){h.current===S.session&&
g.current!==S.session?(E({data:S,state:"arrival"}),K=setTimeout(()=>{g.current=S.session,N(0)},7500)):(Bs={owner:n,revision:t,data:S},E({data:S,state:P,arrived:g.current===S.session}),N(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(P)){E({data:S,state:P,shown:v}),N(4e3);return}if(!S.completed&&S.session&&S.provider_decision!=="legacy"&&(h.current=S.session),P==="recover"||
P==="installing"&&S.profile_state==="missing"){E({data:S,state:"profile"}),await p("profile"),N(0);return}if(P==="verify"||P==="connect"){if(v.stale){E({data:S,state:"error",error:j0}),N(1800);return}
E({data:S,state:"connect"}),S.studio_route&&(M=!0,await p("verify")),N(S.studio_route?0:1800);return}if(!["installing","repair"].includes(P))throw new Error("Reconnect to the updated HermRetro plugin.");
let C=(await pt(v,Ln,{action:"status"})).install;if(!y)return;if(!C||typeof C.state!="string")throw new Error("The installer could not be reached.");let T=C.state==="running"||C.elsewhere||C.worker_left;
if(!T&&P==="repair"&&!S.repair_paused&&f.current!==S.operation){f.current=S.operation;let U=await p("retry_install",{automatic:!0});f.current=U.operation??S.operation,N(0);return}!T&&P==="installing"&&
(!S.admitted||C.run_id!==S.operation)&&(C=(await p("install")).install);let O=!T&&(bS.has(C.state)||P==="repair");if(v.stale&&C.state==="done"&&!T&&!O&&!L0(S)){E({data:S,state:"error",error:j0}),N(1500);
return}if(E({data:S,state:"installing",progress:C,retry:O}),O){N(4e3);return}C.state==="done"&&S.studio_route&&!L0(S)&&!T?(M=!0,await p("verify"),N(0)):N(1500)}catch(v){if(v.code==="SETUP_CHANGED"||v.
code==="INSTALL_IN_PROGRESS")N(1500);else if(y){Bs=null;let S=r.current,P=S?.owner===n&&S.revision===t?S.data:null;i(C=>C?.owner===n&&C.revision===t&&!M&&C.state==="installing"&&C.data.session===P?.session&&
C.data.operation===P?.operation?C:{owner:n,revision:t,state:"error",error:v.message,data:P}),M&&!v.answered&&(k=S),(!M||k)&&N(4e3)}}}return o(B,"tick"),e==="open"&&B(),()=>{y=!1,clearTimeout(K)}},[e,n,
t,l,p]);let b=s?.owner===n&&s.revision===t,A=!s&&Bs?.owner===n&&Bs.revision===t,x=b?s:A?{data:Bs.data,state:"ready"}:xS,w=!b&&s?.state==="ready";return{...x,reconciling:w,state:e==="open"||x.state==="\
ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:b?r.current:null,adopt:o(()=>pt(x.shown,jn,{action:"adopt",session:x.data.session,snapshot:x.data.snapshot,adoptable:x.data.adoptable}),
"adopt"),cancel:o(async()=>{let y=r.current;if(!y||x.progress?.run_id!==y.data.operation)throw new Error("This install changed.");await pt(y,Ln,{action:"cancel",run_id:y.data.operation}),d()},"cancel")}}
o(pu,"useFirstRun");function H0({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(H0,"Chip");function uu(e,t,n){let[r,s]=R(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await nd(e,t,n)}finally{s(!1)}}},"send")}}o(uu,"useSendPrompt");function yS({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=uu(e,t,n);return m("div",{className:"cs-actions",children:[m(q,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(z,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(ea,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(yS,"PromptActions");function Y0({ctx:e,prompt:t,chat:n,label:r}){
return m("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(yS,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Y0,"PromptBlock");var mu="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Q0({step:e,update:t}){return e.state==="done"?a(q,{onClick:o(()=>t({[Es[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(q,{onClick:o(()=>t({[Es[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(z,{name:"check",size:14}),"I've done this"]})}o(
Q0,"Confirm");function X0({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[a(ht,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[a(fi,{ctx:e,href:rs.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Q0,{step:t,update:n})]})]})}o(X0,"FirmwareBody");function V0({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(V0,"Keys");function Z0({step:e,update:t}){return m("div",{className:"cs-content",children:[a(ht,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[a(V0,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(V0,{keys:["⌘","I"]})]}),a(Pr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[a("span",{children:a(
z,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Q0,{step:e,update:t})})]})}
o(Z0,"DevModeBody");function J0({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(ht,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Pr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
a(ht,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(zg,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(fi,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Y0,{ctx:e,chat:r,label:"Install in chat",prompt:mu})]}):a(Pr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(J0,"DeviceSoftwareBody");var AS=["Detect the device","Stream","Flash a cartridge","Capture"];function _0({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[a(ht,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:AS.map(n=>a(H0,{tone:t?"good":"",children:n},n))}),a(Pr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:m(q,{onClick:o(()=>I.navigate(Io),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(z,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(_0,"HardwareBody");var fu="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function hu({status:e,removeTools:t}){let n=Te(),[r,s]=R("idle"),i=xa(),l=o(async()=>{if(Nt()){
I.notify({kind:"error",message:an}),s("idle");return}s("working");try{let c=t?await t():(await Dt(js,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");I.notify({kind:"\
success",message:`Downloaded tools removed (${Ct(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=pe(c);I.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:no})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(hu,"useRemoveTools");function $0({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=hu({
status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-actions",children:[a("span",{children:fu}),a(q,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(q,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(q,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o($0,"RemoveTools");function ey(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return pt(e,jn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(ey,"sender");function Hr({checks:e=!0}={}){let[t,n]=R(
null),[r,s]=R(""),[i,l]=R(!1),c=$(I.state.connectionId),d=$(I.state.profile),p=G(null),u=G(0),h=be(async()=>{let w=++u.current;try{let y=await Il(Pe()),K,k;e&&y.data.completed&&y.data.studio_route&&(K=
await pt(y,St,{sync:!1}),k=await pt(y,Fs)),w===u.current&&(p.current=y,n({first:y.data,data:K,report:k}),s(""))}catch(y){w===u.current&&s(y.message)}},[e]);D(()=>(p.current=null,n(null),h(),()=>{u.current++}),
[h,c,d]);let f=be((...w)=>ey(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(y){s(y.message)}finally{l(!1)}},"act"),b=be(()=>Ol(p.current),[]),A=be(()=>pt(p.current,js,{},12e4),
[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:f,act:g,removeTools:A,hold:o(()=>{let w=p.current;return{request:ey(w),removeTools:o(()=>pt(w,js,{},12e4),"removeTo\
ols")}},"hold"),restartNeeded:b}}o(Hr,"useStudioSetup");var ty=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var jl=`
@font-face { font-display: block; font-family: 'Hermretro Pixel'; font-weight: 100 900; src: url(${ty}) format('truetype'); }
.cs-page { container-type: inline-size; box-sizing: border-box; color: var(--ui-text-primary); display: flex; flex-direction: column; font-size: 13px; line-height: 1.55; min-height: 100%; overflow-x: \
clip; position: relative; width: 100%; }
.cs-page *, .cs-page *::before, .cs-page *::after { box-sizing: border-box; }
.cs-eyebrow { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 700 10.5px/1.3 ${J}; gap: 4px 10px; letter-spacing: .14em; margin: 0; text-transform: uppercase\
; }
.cs-accent { color: var(--ui-accent); }
.cs-word { color: var(--ui-text-primary); font-family: ${Qe}; font-weight: 700; line-height: .92; margin: 0; text-transform: uppercase; text-wrap: balance; }
.cs-title { font-size: clamp(28px, 3.4cqi, 60px); }
.cs-lede { color: var(--ui-text-secondary); font-size: 14px; line-height: 1.6; margin: 0; max-width: 62ch; text-wrap: pretty; }
.cs-small { color: var(--ui-text-tertiary); font-size: 12px; line-height: 1.55; margin: 0; }
.cs-faint { color: var(--ui-text-quaternary); font-size: 11.5px; line-height: 1.5; margin: 0; overflow-wrap: anywhere; }
.cs-mono { font-family: ${J}; }
.cs-row { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-col { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.cs-grow { flex: 1; }
.cs-error { color: var(--ui-red); font: 12px/1.5 ${J}; margin: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
.cs-warn { color: var(--ui-yellow); }
.cs-bad { color: var(--ui-red); }
.cs-good { color: var(--ui-green); }
.cs-facts { display: grid; gap: 9px 22px; grid-template-columns: max-content 1fr; margin: 0; }
.cs-facts dt { color: var(--ui-text-tertiary); font: 700 10px/2 ${J}; letter-spacing: .12em; text-transform: uppercase; }
.cs-facts dd { color: var(--ui-text-secondary); margin: 0; }
.cs-foot { border-top: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 10px; padding-top: 16px; }
.cs-screen { aspect-ratio: 10 / 9; background: var(--ui-bg-tertiary); display: block; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-screen.ph { align-content: center; color: var(--ui-text-quaternary); display: grid; font: 700 10px/1.4 ${J}; letter-spacing: .1em; padding: 10px; text-align: center; text-transform: uppercase; }
`;var ny=`
.cs-stage { display: flex; flex-direction: column; gap: 22px; min-width: 0; }
.cs-stage-head { display: flex; flex-direction: column; gap: 14px; }
.cs-content { display: flex; flex-direction: column; gap: 18px; }
.cs-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-kbd { background: transparent; border: 1px solid var(--ui-stroke-tertiary); border-bottom-width: 3px; color: var(--ui-text-primary); display: inline-grid; font: 700 12px ${J}; height: 30px; min-wi\
dth: 30px; padding: 0 8px; place-items: center; }
.cs-warnline { align-items: flex-start; color: var(--ui-text-primary); display: flex; font-weight: 500; gap: 10px; }
.cs-warnline > span:first-child { color: var(--ui-yellow); display: inline-flex; padding-top: 2px; }
`;var wS={firmware:X0,devmode:Z0,devicecli:J0,hardware:_0};function gu({ctx:e}){let[t,n]=R(!1),[r,s]=R(!1),[i,l]=Ci(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:f,refresh:g,request:b,act:A,
removeTools:x,restartNeeded:w}=Hr();D(()=>{n(!1),s(!1)},[h,f]);let y=u.current,K=y?.data.studio_route?ga(y.route,()=>u.current===y&&wo(y)):void 0,k={data:c?.data,refetch:g},E={data:c?.report},N=(c?.report?.
components??[]).filter(M=>M.detected),B=Bi({backend:c?.data?"ok":"checking",status:k,doctor:E,memory:i});return m("section",{className:"cs-maintenance",children:[a("style",{children:jl+ny+Mi}),a("h3",
{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...N.map(M=>`${M.label??
M.id} ${M.detected}`)].filter(Boolean).join(" · ")}),a(q,{disabled:p,onClick:o(()=>{A(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),c?.first.
state==="repair"&&a(q,{disabled:p,onClick:o(()=>{A(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),Cs(c?.first)&&a(q,{disabled:p,onClick:o(()=>{A(()=>b("repair_profile",{},24e4))},"\
onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&m("div",{children:[t?a(Wl,{request:b,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{n(!1),g()},"onDone")}):a(q,{disabled:p,
onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(ql,{request:b,onDone:o(()=>{s(!1),g()},"onDone"),onCancel:o(()=>s(!1),"onCance\
l")}):a(q,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a($0,{status:k,removeTools:x}),m("details",{open:i.hardwareWanted||void 0,children:[a("summary",{children:"S\
et up my Chromatic"}),...B.filter(M=>M.hardware).map(M=>m("section",{children:[a("h4",{children:M.title}),a(wS[M.id],{ctx:e,step:M,status:k,update:l,chat:K})]},M.id))]})]})]})}o(gu,"SetupSettings");function ry({status:e}){let t=e.data?.profile,[n,r]=R(!1),[s,i]=R(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await nu(t),I.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(ht,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Ge,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(Ge,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(q,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(ry,"StudioNeeded");function oy(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(oy,"blockRetainedControls");function vS(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&id(e)||oy(e)}o(vS,"blockRetainedKeys");function sy({shell:e}){let t=le(()=>e.gameList.filter(s=>!Kt(s)),[e.gameList]);if(!e.retainingBuild&&!ft())return a(
ry,{status:e.status},"studio-needed");let n=a(R0,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,
localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,
selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?oy:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?vS:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(sy,"Build");var Ll=new Map,Rs=null,kS=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function bu(){Rs=null;let e=[...Ll];Ll.clear();
for(let[t,n]of e){ve(t,s=>n.reduce(ph,s));let r=Ke.get()[t];r&&!r.busy&&r.heldPick&&Zn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&Vo(t)}}o(bu,"flushChat\
Events");function ES(e,t){let n=Ll.get(e);if(n?n.push(t):Ll.set(e,[t]),!kS.has(t.type)){Rs&&Rs.cancel(),bu();return}if(!Rs)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(bu);Rs={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(bu,50);Rs={cancel:o(()=>clearTimeout(s),"cancel")}}}o(ES,"queueChatEvent");var xu=[];
function iy(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;for(let n of xu)try{n?.()}catch{}if(xu=[],!!t)for(let n of Vf)xu.push(t(n,r=>{let s=Xt.get(r?.session_id);
if(s){if(r.type==="session.replay_gap"){ti(s);return}ES(s,r)}}))}o(iy,"watchBuildChats");var ay=`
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
`;var ly=`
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
`;var cy=`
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
`;var dy=`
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
`;var py=`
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
`;var uy=`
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
`;var my=`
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
.cs-b-opt em { color: var(--ui-text-quaternary, var(--ui-text-tertiary)); display: block; font: 700 10px/1.3 ${J}; font-style: normal; letter-spacing: .1em; margin-top: 7px; text-transform: uppercase;\
 }
.cs-b-provider { align-items: center; -webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: var(--cs-at-glass, var(--ui-bg-tertiary)); box-shadow: ins\
et 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 55%, transparent); color: var(--ui-text-secondary); display: flex; flex-wrap: wrap; font-size: 12.5px; gap: 10px; line-height: 1.45; padding: 10px 12px\
; position: relative; z-index: 1; }
.cs-b-provider > span { flex: 1 1 260px; min-width: 0; }
.cs-b-provider > .codicon { flex: none; }
.cs-b-provider b { color: var(--ui-text-primary); font-weight: 600; }
.cs-b-provider > .codicon:first-child { color: var(--ui-yellow); }
`;var fy=`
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
.cs-ip-seg button { background: none; border: 0; color: var(--ui-text-secondary); cursor: pointer; font: 600 11px ${J}; height: 24px; padding: 0 7px; }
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
.cs-ip-sh { align-items: center; color: var(--ui-text-quaternary); display: flex; font: 700 10px ${J}; justify-content: space-between; letter-spacing: .08em; margin-top: 10px; text-transform: uppercas\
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
.cs-ip-keys kbd { border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 3px; color: var(--ui-text-tertiary); font: 600 10px ${J}; padding: 0 4px; }
.cs-ip-moment { flex-wrap: wrap; gap: 4px; }
.cs-ip-tabs { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; margin: 0 -14px 8px; padding: 0 6px; }
.cs-ip-tabs button { background: none; border: 0; color: var(--ui-text-secondary); cursor: pointer; font: inherit; font-size: 12px; padding: 8px 10px; }
.cs-ip-tabs button[aria-selected=true] { box-shadow: inset 0 -2px var(--ui-accent); color: var(--ui-text-primary); }
.cs-ip-fold { align-items: center; background: var(--ui-bg-secondary); border: 0; border-left: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-secondary); cursor: pointer; display: flex; fle\
x: none; flex-direction: column; gap: 10px; padding: 12px 0; width: 34px; }
.cs-ip-fold:hover { color: var(--ui-text-primary); }
.cs-ip-pill { background: var(--ui-yellow); border-radius: 999px; color: black; font: 700 10px ${J}; padding: 2px 5px; }
.cs-ip-pill.ok { background: var(--ui-green); }
.cs-ip-vt { font-size: 12px; writing-mode: vertical-rl; }
.cs-ip-mark { border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 8px; padding: 8px; }
.cs-ip-mark-head { align-items: center; display: flex; gap: 8px; }
.cs-ip-n { background: var(--ui-accent); border-radius: 50%; color: white; display: grid; flex: none; font: 700 10.5px ${J}; height: 18px; place-items: center; width: 18px; }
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
`;var hy=`
.cs-b-bc { align-items: flex-start; animation: cs-b-in .2s ease-out; display: flex; flex-wrap: wrap; gap: 14px 18px; min-width: 0; }
.cs-b-bc.bad { border-left: 2px solid color-mix(in srgb, var(--ui-red) 70%, transparent); padding-left: 12px; }
.cs-b-bc-info { align-items: flex-start; display: flex; flex: 1 1 220px; flex-direction: column; gap: 8px; min-width: 0; }
.cs-b-bc-title { color: var(--ui-text-primary); font-size: 14.5px; font-weight: 600; line-height: 1.35; min-width: 0; overflow-wrap: anywhere; }
.cs-b-bc.bad .cs-b-bc-title { color: var(--ui-red); }
.cs-b-bc-meta { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 4px 10px; margin-top: -5px; }
.cs-b-bn { border-radius: 5px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); flex: none; font: 700 10.5px/1 ${J}; padding: 4px 6px; }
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
.cs-b-bc-mark { color: var(--ui-yellow); flex: none; font: 700 12px ${J}; text-align: center; width: 10px; }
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
`;var gy=`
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
.cs-b-choice kbd { border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 3px; color: var(--ui-text-tertiary); font: 600 10px ${J}; padding: 0 4px; }
.cs-b-choice[aria-pressed='true'] { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-choice[aria-pressed='true'] kbd { border-color: var(--ui-text-secondary); color: var(--ui-text-primary); }
.cs-b-sugg { color: var(--ui-text-quaternary); flex: none; font-size: 11.5px; }
.cs-b-own { background: transparent; border: 0; color: var(--ui-text-primary); font: inherit; outline: none; padding: 6px 8px 2px 36px; }
.cs-b-own::placeholder { color: var(--ui-text-quaternary); }
.cs-b-own:focus-visible { border-radius: 6px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); }
.cs-b-cmd { background: var(--ui-bg-quaternary); border-radius: 6px; font: 11px/1.5 ${J}; margin: 0; overflow: auto; padding: 8px 10px; white-space: pre-wrap; }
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
`;var by=`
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
`;var xy=`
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
.cs-b-tr-at { color: var(--ui-text-quaternary); font: 10.5px/20px ${J}; font-variant-numeric: tabular-nums; padding-top: 3px; text-align: right; white-space: nowrap; }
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
.cs-b-tool-id { color: var(--ui-text-quaternary); flex: none; font: 11px ${J}; }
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
.cs-b-tr .cs-b-tool-detail { font: 11px ${J}; }
.cs-b-tool[data-state='failed'] .cs-b-tool-detail { color: var(--ui-red); font-family: inherit; white-space: normal; }
.cs-b-dur { color: var(--ui-text-quaternary); flex: none; font: 600 10.5px ${J}; font-variant-numeric: tabular-nums; }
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
`;var yy=`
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
`;var Ay=`
.cs-b-plan { display: flex; flex: 1; justify-content: center; min-height: 0; }
.cs-b-plan-main { display: flex; flex: 1; flex-direction: column; max-width: calc(var(--cs-b-width) + 120px); min-height: 0; min-width: 0; }
.cs-b-pm-head { align-items: center; container-type: inline-size; display: flex; flex: 1; gap: 12px; min-width: 0; }
.cs-b-pm-tag { color: var(--ui-accent); font: 700 10px/1 ${J}; letter-spacing: .14em; text-transform: uppercase; }
.cs-b-pm-track { display: flex; flex: 1; gap: 2px; list-style: none; margin: 0; min-width: 0; overflow: hidden; padding: 0; }
.cs-b-pm-track li { align-items: center; color: var(--ui-text-quaternary, var(--ui-text-tertiary)); display: flex; flex: none; font: 600 10px/1 ${J}; gap: 6px; letter-spacing: .08em; padding: 6px 8px;\
 text-transform: uppercase; }
.cs-b-pm-track li i { background: currentColor; display: block; height: 6px; opacity: .5; width: 6px; }
.cs-b-pm-track li.done { color: var(--ui-green); }
.cs-b-pm-track li.now { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: inset 0 0 0 1px var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-pm-track li.now i { background: var(--ui-accent); opacity: 1; }
.cs-b-pm-quiet { appearance: none; background: transparent; border: 0; color: var(--ui-text-tertiary); cursor: pointer; flex: none; font: inherit; font-size: 12.5px; padding: 6px 4px; }
.cs-b-pm-quiet:hover { color: var(--ui-text-primary); }
.cs-b-pm-eyebrow { color: var(--ui-text-tertiary); font: 700 10px/1 ${J}; letter-spacing: .14em; text-transform: uppercase; }
.cs-b-pm-tail { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; position: relative; }
.cs-b-pm-card { background: var(--ui-bg-secondary); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; font-size: 13.5px; gap: 12px; padding: 14px 16px; pos\
ition: relative; }
.cs-b-pm-card h3 { font: 400 20px/1.1 ${Qe}; letter-spacing: .02em; margin: 0; text-transform: uppercase; }
.cs-b-pm-card kbd { background: var(--ui-bg-editor); border-radius: 4px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); font: 600 11px/1 ${J}; margin-right: 4px; padding: 4px 6px; }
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
.cs-b-pm-tabs button { appearance: none; background: transparent; border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); cursor: pointer; font: 600 11px/1 ${J}\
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
.cs-b-pm-jobs li em { font: 600 10px/1 ${J}; font-style: normal; letter-spacing: .1em; text-transform: uppercase; }
.cs-b-pm-jobs li.done em, .cs-b-pm-jobs li.done .codicon { color: var(--ui-green); }
.cs-b-pm-jobs li.now em { color: var(--ui-accent); }
.cs-b-pm-ready { display: grid; gap: 18px; grid-template-columns: 170px 1fr; }
.cs-b-pm-ready > div { display: flex; flex-direction: column; gap: 14px; }
.cs-b-pm-ready .cs-cart { pointer-events: none; }
@media (max-width: 1100px) { .cs-b-pm-sheet { display: none; } }
@container (max-width: 900px) { .cs-b-pm-track li:not(.now) { display: none; } }
@media (prefers-reduced-motion: reduce) { .cs-b-pm-spin, .cs-b-pm-bar i.on, .cs-b-pm-note, .cs-b-pm-pop { animation: none; } }
`;function wy({game:e,prompt:t}){if(Kt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;jo(n?e.session.storedId:"",t)}o(wy,"coverRequested");var vy={id:"build",label:"Build",
Page:sy,pad:"build",css:[Ef,my,py,xy,wf,yy,fy,gy,ay,cy,hy,dy,ly,vf,Kf,by,uy,Ay,kf],register:o(e=>{iy(e),vx(e),mg(e)},"register"),listens:{"games.coverRequested":wy,"games.chatPromptRequested":wy,"emul\
ator.presented":o(e=>Yf(e),"emulator.presented"),"games.removed":o(e=>Xf(e?.deleted),"games.removed")}};async function Hl(e,t){let n=await e(Hm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Hl,"readGameBuildStatus");function KS({game:e,open:t}){let n=ye({queryKey:[j,"captures",e?.id??null],queryFn:o(()=>wt(jm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Pr,{children:Ve(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Pr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(KS,"Captures");function Yl({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===Et;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(At,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(As,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Kt(t)?null:a(os,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(At,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(q,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(z,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(At,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(q,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(z,{name:"screen-full",size:14})})})})]},"bar"),a(KS,{game:t,
open:p&&i},"caps")]}o(Yl,"EmulatorBar");function Vl({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(q,{onClick:n,size:"sm",
variant:"default",children:[a(z,{name:"refresh",size:14}),"Load the new build"]}),a(q,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Vl,"OverPlayer");var ky=`
.cs-bg[data-bg=platformer] canvas { bottom: 0; filter: saturate(.78); image-rendering: pixelated; image-rendering: crisp-edges; left: 0; opacity: .4; position: absolute; }
`;function Ql(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Ql,"rngOf");var rt=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Bt=32;function Ey(e){let t=Math.ceil(e.W/Bt)+1,n=Math.ceil((e.H+64)/Bt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Bt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Bt)),p=Math.max(0,Math.floor((l.y+64)/Bt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Bt));for(let h=p;h<=u;h++)for(let f=c;f<=d;f++)i[h*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(Ey,"indexColliders");function vo(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Bt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Bt)),d=Math.max(0,Math.floor((n.y-8+64)/Bt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Bt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let f of t[u*e.gw+h])f._st!==i&&(f._st=i,s.push(f));if(r)for(let u of r)s.push(u);return s}o(vo,"near");function Rt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
vo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?vo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)rt(t,f)&&(t.vx>0&&p+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&p>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let f of c)rt(t,f)&&(t.vy>0&&u<=f.y+.01?(t.y=f.y-t.h,t.vy=0,s=f):t.vy<0&&h>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,i=f));if(!n&&t.vy>=0)for(let f of d){let g=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&u<=g+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=f)}return{ground:s,bumped:i,wall:l}}o(Rt,"physStep");function Sy(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of vo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of vo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(Sy,"solidAt");var ko=2,Ky=1e3/60,NS=150,CS=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function BS(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/ko),Math.ceil((i.right-n.left)/ko)])}return r}o(BS,"flatSpans");function Ny({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:f,isHidden:g,onVisibilityChange:b,onThemeChange:A}=r,x=null,w="",y="",
K="",k=null,E=null,N=null,B=0,M=null,v=null,S=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ko}px`);let P=o(()=>{k!==null&&l(k),k=null,N=null},"pause"),C=o(Y=>{if(k=null,g()||
S()){P();return}B+=Math.min(100,Y-(N??Y)),N=Y;let L=0;for(;B>=Ky&&L<4;)x.step(),B-=Ky,L++;L&&x.render(),k=i(C)},"frame"),T=o(()=>{if(E=null,g())return;let Y={width:e.offsetWidth,height:e.offsetHeight};
if(Y.width<40||Y.height<40){P();return}let L=Math.ceil(Y.width/ko),ce=Math.ceil(Y.height/ko),X=!!e.querySelector?.('[data-at-flat="arrival"]'),_=BS(e,t),oe=JSON.stringify(_),Ne=ba(e,u),se=CS(Ne.rgb);if(Ne.
css!==K&&e.style.setProperty("--cs-at-bg",Ne.css),K=Ne.css,!x||x.W!==L||x.H!==ce||w!==oe){let Ie=x;if(x=n(s),x.build(L,ce,{flat:_}),w=oe,t.style.width=`${L*ko}px`,t.style.height=`${ce*ko}px`,x.attach(
t,se),S())for(let ae=0;ae<90;ae++)x.step();Ie&&Object.assign(x,{score:Ie.score,coinsGot:Ie.coinsGot}),(X||Ie?.arriving)&&(x.arrive(),x.arriving=X),x.render()}else y!==se&&(x.setPalette(se),x.render());
!!x.arriving!==X&&(X&&x.arrive(),x.arriving=X,x.render()),y=se,!S()&&k===null&&(k=i(C))},"sync"),O=o((Y,L=!x)=>{g()||E!==null||M||(L?M=p(()=>{M=null,T()}):E=c(T,Y))},"schedule"),U=o(()=>{M?.(),M=null,
E!==null&&d(E),E=null},"cancelSync"),F=o(()=>{(g()||S())&&P(),!M&&(U(),O(0))},"motionChanged"),V=o(()=>{if(g())P(),e.style.removeProperty("--cs-at-bg"),K="",v?.(),v=null;else if(!v){let Y=h("data-at-f\
lat",()=>O(NS)),L=A(()=>O(0));v=o(()=>{Y(),L()},"unwatchPage")}U(),O(0,!0)},"visibilityChanged"),W=b(V);return f?.addEventListener("change",F),V(),()=>{P(),U(),v?.(),W(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),f?.removeEventListener("change",F)}}o(Ny,"runAttract");function By(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of RS(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(By,"buildSurfaces");function RS(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of vo(e,e.sGrid,d))if(rt(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(RS,"standRuns");function MS(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of vo(e,e.sGrid,c))if(rt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(MS,"trimSpan");function So(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(So,"surfaceAt");function ir(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,f=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=f*1.4;let g=Rt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(u===0)continue;return{s:So(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(ir,"simulate");function Ry(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Rt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(Ry,"trail");function Au(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Rt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:So(e,r.x+10/2,r.y+28)}return null}o(Au,"landsFrom");var Cy=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function My(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),f=n.get(c.s.id);(!f||h<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of Cy)r(ir(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Cy)r(ir(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(ir(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(ir(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(My,"edgesFor");function Zl(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Zl,"withoutMovers");function Ty(e){Zl(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,My(e,t))})}o(Ty,"buildEdges");function Py(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Ko(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(E=>!d.has(E.id)&&!i.has(E.id)).sort((E,N)=>N.y-E.y);if(!p.length)break;let u=p[0],
h=s(u.y),f=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,A=o((E,N)=>{if(E>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let B=N;B<N+3;B++)if(!t(B,E)||e.at(B,E)!==0||e.at(B,E-1)!==0||e.at(B,E-2)!==0||e.
at(B,E+1)!==0||B>0&&e.at(B-1,E)!==0&&B===N||e.at(B+1,E)!==0&&B===N+2)return!1;return!0},"tryAt");for(let E of[3,2]){for(let N of[f-1,g-1,f-3,g+1,Math.floor((f+g)/2)-1,f-4,g+2])if(A(h+E,N)){b={r:h+E,c:N};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:w}=b;for(let E=w;E<w+3;E++)e.grid[x*e.cols+E]=5;let y={x:w*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(y);let K=e.gw;for(let E=Math.
max(0,Math.floor((y.y+64)/Bt));E<=Math.min(e.gh-1,Math.floor((y.y+y.h+64)/Bt));E++)for(let N=Math.max(0,Math.floor(y.x/Bt));N<=Math.min(K-1,Math.floor((y.x+y.w)/Bt));N++)e.oGrid[E*K+N].push(y);let k={
x0:y.x,x1:y.x+y.w,y:y.y,id:e.surfaces.length};if(!MS(e,k)){i.add(u.id);continue}e.surfaces.push(k),Zl(e,()=>{for(let E of e.surfaces)(E===k||Math.abs(E.y-k.y)<160&&E.x1>k.x0-160&&E.x0<k.x1+160)&&e.edges.
set(E.id,My(e,E))}),l++}return l}o(Py,"connect");function Ko(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Ko,"shortest");function Oy(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(Oy,"firstEdge");function Iy(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let A of e.solids)if(rt({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},A))return!0;for(let A of e.oneways)if(!A.mover&&rt({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},A))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(A=>Math.hypot(A.x-b.x,A.y-b.y)<l),"crowded"),d=o((b,A)=>{let x=[];for(let w of b){
let y={x:w.x,y:w.y,w:12,h:16};if(i(y)||c(y))return null;x.push(w)}for(let w of x)A&&(w.arc=A),e.coinSpots.push(w);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Zl(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let A=e.surfaces[b],x=(e.edges.get(b)||[]).filter(w=>w.mode==="jump"&&Math.abs(w.lx-w.tx)>=40&&e.surfaces[w.to].y<=A.y+4).sort(()=>t()-.5);for(let w of x){
let y=Ry(e,w.tx,A.y,w.lx);if(!y)continue;let K=[],k=null;for(let v of y)(!k||Math.hypot(v.x-k.x,v.y-k.y)>=30)&&(K.push({x:Math.round(v.x)-6,y:Math.round(v.y)-8}),k=v);let E=K.slice(1,-1).filter(v=>!i(
{x:v.x,y:v.y,w:12,h:16}));if(E.length<3)continue;let N=Math.floor((E.length-Math.min(4,E.length))/2),B={from:b,to:w.to,tx:w.tx,lx:w.lx,coins:[]},M=d(E.slice(N,N+Math.min(4,E.length)),B);if(M){B.coins=
M,e.arcs.push(B);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&f[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of f)b.sort(()=>t()-
.5);let g=[];for(let b=0;f.some(A=>A.length);b++){let A=f[b%4];A.length&&g.push(A.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(w=>w.from===b.id||w.to===b.id)&&t()<(l<50?.2:.6))
continue;let A=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/A;for(let w=0;w<A&&e.coinSpots.length<h;w++){let y=b.l+w*x,K=y+x,k=K-y>=90&&t()<.6?3:2,E=30,N=t()<.25?52:0,B=(k-1)*E,M=y+B/2+t()*Math.max(
0,K-y-B);d(Array.from({length:k},(v,S)=>({x:Math.round(M+(S-(k-1)/2)*E)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let A={x:b.x,y:b.y,w:12,h:16},x=null;for(let K of e.surfaces)
b.x+6>=K.l-1&&b.x+6<=K.r+1&&K.y>=b.y+16&&(!x||K.y<x.y)&&(x=K);if(!x)return!1;let w={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(rt(w,A))return!0;let y={...w,vy:-6.6};for(let K=0;K<90;K++){if(Rt(e,y,
!1),rt(y,A))return!0;if(y.vy===0&&K>2)break}return!1})}o(Iy,"placeCoins");function Dy(e,t,n,{flat:r=[]}={}){let s=Ql(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((C,T)=>C<0||C>=i||T<0||T>=l?0:d[T*i+C],"at"),u=o((C,T,O)=>{C>=0&&C<i&&
T>=0&&T<l&&(d[T*i+C]=O)},"set"),h=o(C=>c+C*24,"cellY"),f=o((C,T)=>T>=1,"free"),g=l-2;for(let C=0;C<i;C++)u(C,g,1),u(C,g+1,2);let b=new Uint8Array(i),A=o((C,T)=>{for(let O=Math.max(0,C);O<=Math.min(i-1,
T);O++)b[O]=1},"claim"),x=o((C,T)=>{for(let O=C;O<=T;O++)if(O<2||O>i-3||b[O])return!1;return!0},"open"),w=[],y=o((C,T,O)=>{for(let U=1;U<=O;U++)u(C,g-U,6),u(C+1,g-U,6);w.push({c:C,dir:T,h:O,x:C*24,y:h(
g-O),timer:60+Math.floor(s()*300)}),A(C-1,C+2)},"pipe");for(let[C,T]of r)A(Math.floor(C/24)-1,Math.ceil(T/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(y(1,1,2),A(0,4)),!b[i-3]&&!b[i-2]&&(y(i-3,-1,2),A(i-5,i-1));
let C=Math.floor(i/26);for(let T=0;T<C*3&&w.length<2+C;T++){let O=4+Math.floor(s()*(i-8));x(O-1,O+2)&&y(O,s()<.5?-1:1,2)}}let K=[];if(i>=14){let C=Math.max(1,Math.round(i/18));for(let T=0;T<C*6&&K.length<
C;T++){let U=3+Math.floor(s()*(i-6-2));if(x(U-2,U+2+1)){for(let F=U;F<U+2;F++)u(F,g,0),u(F,g+1,0);K.push({c0:U,c1:U+2-1}),A(U-2,U+2+1)}}}if(l>=9){let C=Math.floor(i/22);for(let T=0,O=0;T<C*6&&O<C;T++){
let U=2+Math.floor(s()*2),F=3+Math.floor(s()*(i-6-2*U));if(x(F-1,F+2*U)){for(let V=0;V<U;V++)for(let W=0;W<=V;W++)u(F+V,g-1-W,8),u(F+2*U-1-V,g-1-W,8);A(F-1,F+2*U),O++}}}if(l>=18){let C=Math.floor(i/30);
for(let T=0,O=0;T<C*8&&O<C;T++){let U=4+Math.floor(s()*Math.min(6,l/4)),F=4+Math.floor(s()*(i-9)),V=x(F-1,F+2);for(let W=1;W<=U+2&&V;W++)for(let Y=F-1;Y<=F+2;Y++)(!f(Y,g-W)||p(Y,g-W)!==0)&&(V=!1);if(V){
for(let W=1;W<=U;W++)u(F,g-W,8),u(F+1,g-W,8);u(F-1,g-U,5),u(F+2,g-U,5),A(F-1,F+2),O++}}}let k=[],E=o((C,T,O=3)=>{for(let U=0;U<=O;U++)if(p(C,T+U)!==0&&U>0)return!1;return p(C,T)===0},"clear");{let C=[];
for(let T=g-3;T>=1;T-=3)C.push(T);C[C.length-1]>1&&C.push(1),C.forEach((T,O)=>{let U=O===C.length-1,F=(O%2?0:3)+Math.floor(s()*2),V="";for(;F<i;){let W=U?3+Math.floor(s()*3):3+Math.floor(s()*2),Y=[];for(let se=F;se<
Math.min(i,F+W);se++)Y.push(se);let L=o(se=>p(se,T-1)===0&&(T<2||p(se,T-2)===0),"head"),ce=Y.filter(se=>f(se,T)&&p(se,T)===0&&L(se)&&E(se,T,2)),X=Y.filter(se=>f(se,T)&&p(se,T)===0&&L(se)&&E(se,T,2)),_=s();
(U||O===0)&&(_=0);let oe=_<.52?"ledge":_<.84?"brick":"qline";oe===V&&oe!=="ledge"&&(oe="ledge"),oe==="island"&&(T>g-4||X.length<3||X.some(se=>!f(se,T+1)||p(se,T+1)!==0))&&(oe="ledge"),(oe==="brick"||oe===
"qline")&&X.length<3&&(oe="ledge");let Ne=!1;if(oe==="ledge")for(let se of ce)u(se,T,5),Ne=!0;else if(oe==="brick"){for(let Ie of X)u(Ie,T,3);let se=X[1+Math.floor(s()*(X.length-2))];u(se,T,4),Ne=!0}else if(oe===
"island"){for(let se of X)u(se,T,1),u(se,T+1,2);Ne=!0}else{for(let se=0;se<X.length;se+=2)u(X[se],T,4);Ne=!0}Ne&&(V=oe),F+=W+(Ne?2+Math.floor(s()*2):1)}})}let N=[];if(e>=300&&l>=8)for(let C of[1,-1]){
let T=Math.max(4,Math.floor(i/4)),O=[];for(let V=3;V<g-3;V++)for(let W=0;W<T;W++){let Y=C>0?i-1-W:W;(p(Y,V)===5||p(Y,V)===3)&&p(Y,V-1)===0&&p(Y-C,V-1)===0&&f(Y,V-1)&&O.push([Y,V])}if(!O.length)continue;
let[U,F]=O[Math.floor(s()*O.length)];u(U,F-1,7),N.push({c:U,r:F-1,x:U*24,y:h(F-1),timer:100+Math.floor(s()*200),dir:-C})}let B=null;if(i>=18){for(let C=i-5;C>i-11;C--)if(p(C,g)===1&&p(C,g-1)===0&&p(C+
1,g-1)===0){B={x:C*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let C of K){let T=g-3,O=C.c0*24-40,U=(C.c1+1)*24-8+48;for(let F=Math.floor(O/24)-1;F<=Math.ceil(U/24);F++)for(let V of[T,T-1])p(F,V)===
5&&u(F,V,0);for(let F=Math.floor(O/24)-2;F<=Math.ceil(U/24)+1;F++)for(let V of[T-2,T-3])(p(F,V)===3||p(F,V)===4)&&u(F,V,5)}let M=[],v=[];for(let C=0;C<l;C++){let T=0;for(;T<i;){let O=p(T,C);if(O===1||
O===2||O===3||O===6||O===7||O===8){let U=T;for(;U+1<i&&[1,2,3,6,7,8].includes(p(U+1,C));)U++;M.push({x:T*24,y:h(C),w:(U-T+1)*24,h:24,kind:"tile"}),T=U+1}else if(O===4){let U={c:T,r:C,x:T*24,y:h(C),active:!0,
bump:0,reset:0};k.push(U),M.push({x:U.x,y:U.y,w:24,h:24,kind:"block",ref:U}),T++}else if(O===5){let U=T;for(;U+1<i&&p(U+1,C)===5;)U++;v.push({x:T*24,y:h(C),w:(U-T+1)*24,h:8,kind:"ledge"}),T=U+1}else T++}}
let S=[];for(let C of K){let T=h(g-3);if(T<48)continue;let O=C.c0*24-40,U=(C.c1+1)*24-8,F={x:O,y:T,w:48,h:8,x0:O,x1:U,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};S.push(F),v.push(F)}let P={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:M,oneways:v,surfaces:[],edges:new Map,blocks:k,pipes:w,pits:K,movers:S,cannons:N,flag:B,rng:s,groundY:h(g)};Ey(P),By(P),Ty(P),P.steps=Py(P,f),Iy(P,s),P.decos=[];for(let C=0;C<
i;C++){if(p(C,g)!==1||p(C,g-1)!==0)continue;let T=s();T<.22?P.decos.push({type:"bush",x:C*24,y:P.groundY}):T<.36?P.decos.push({type:"flower",x:C*24+4,y:P.groundY,ph:Math.floor(s()*60)}):T<.42&&P.decos.
push({type:"tree",x:C*24,y:P.groundY})}return P}o(Dy,"buildLevel");var Uy={pickGoal(e){let t=this.L,n=this.girl,r=Ko(t,e.id),s=[],i=o((h,f,g)=>{let b=null;for(let A of t.surfaces)h>=A.x0-2&&h<=A.x1+2&&A.y>=f&&A.y-f<=g&&(!b||A.y<b.y)&&(b=A);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let f=i(h.x+6,h.y+16,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:f,x:h.x+6,jump:h.y+16<f.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let f=h.live.filter(b=>b.on).length;if(!f||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let f=i(
h.x+24/2,h.y+24,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"block",ref:h,s:f,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let f=i(h.x+11,h.y+h.h-1,40);if(!f)continue;
let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"item",ref:h,s:f,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let f=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,f/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,A=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*A),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let f=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));f>u&&(u=f,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let f=l.y+28,g=Rt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&rt(l,p)){if(!(r.stompable&&l.vy>0&&f<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,A=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!rt(l,A))&&!!So(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Au(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Au(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:So(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?So(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=ir(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Ko(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:So(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let f=ir(
t,r,s,"jump",h);return f&&f.s&&f.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=Ko(t,c.id),e.pathsFrom=c.id);let h=Oy(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of f){let A=ir(t,r,s,"jump",r+b);if(A&&A.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let A=ir(t,r,s,"walk",r+b);if(A&&A.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Rt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&rt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)rt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var Gy={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Rt(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Rt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:Rt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;Sy(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),rt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!rt(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};rt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,rt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var qy={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Jl={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:qy,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:qy,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var TS=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],wu=TS.map(e=>[...e].reverse().join("")),PS=22,_l=12,$l=15,vu=o(([e,t])=>[PS-1-e,t],"ngM"),ku={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(vu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(vu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(vu)},zy=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],OS={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function jy(){return Array.from({length:40},()=>Array(30).fill("."))}o(jy,"ngGrid");function ar(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(ar,"ngPut");function Pi(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&ar(e,n+l,r+i,s[l])})}o(Pi,"ngStamp");function Eu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;ar(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(Eu,"ngLine");function Oi(e,t,n,r,s,i){
Eu(e,t,n,r,s,i),Eu(e,t+1,n,r+1,s,i)}o(Oi,"ngThick");var ec=o(e=>e*Math.PI/180,"ngRad");function Fy(e,t,n,r,s,i){let l=e+Math.sin(ec(n))*s,c=t+Math.cos(ec(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(ec(
d))*i,ey:c+Math.cos(ec(d))*i}}o(Fy,"ngLimb");function Ly(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Ly,"ngOutline");function tc(e,t,n=()=>!0){let r=jy();t(r),Ly(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(tc,"n\
gLayer");var No={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Wy(e){let t=jy(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(M=>{let[v,S]=e.legs[M];return{k:M,...Fy(n+(M==="f"?1:-2),i,v,-S,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(M=>M.ey)):-e.lift;i+=c;for(let M of l)M.ky+=c,M.ey+=c;let d=e.lean||0,p=i-2,u=p-zy.length,h=u+1,f=n-_l+d,g=u-wu.length+1+(e.lag||0),b=o(M=>{let v=n+d+(M==="\
f"?No.dx:-No.dx),[S,P]=e.arms[M];return{sx:v,...Fy(v,h+1,S,P,No.upper,No.fore)}},"arm"),A=o((M,v)=>{let S=No.thick?Oi:Eu,P=No.ink||"W";S(M,v.sx,h+1,v.kx,v.ky,P),S(M,v.kx,v.ky,v.ex,v.ey,P),No.hand&&ar(
M,v.ex,v.ey+1,"W")},"drawArm"),x=o((M,v,S)=>{let P=Math.round(v.ex),C=Math.round(v.ey)+1;for(let T=-1;T<=(S?2:1);T++)ar(M,P+T,C,"K");ar(M,P,C-1,"K"),ar(M,P+1,C-1,"K")},"shoe"),w=wu.slice($l),y=w.map(M=>M.
slice(0,_l-1)),K=w.map(M=>".".repeat(_l-1)+M.slice(_l-1));Pi(t,y,f,g+$l);let k=b("b");tc(t,M=>A(M,k));let E=l[0];tc(t,M=>{Oi(M,n-2,i,E.kx,E.ky,"W"),Oi(M,E.kx,E.ky,E.ex,E.ey,"W")}),x(t,E,!1),Pi(t,OS[e.
skirt||"still"],n-6,p),Pi(t,zy,n-5+d,u);let N=l[1];if(tc(t,M=>{Oi(M,n+1,i+1,N.kx,N.ky,"W"),Oi(M,N.kx,N.ky,N.ex,N.ey,"W")},(M,v,S)=>!(S==="K"&&v<i+1)),x(t,N,!0),Pi(t,wu.slice(0,$l),f,g),Pi(t,K,f,g+$l),
e.blink)for(let[M,v]of ku.open)ar(t,f+M,g+v,"W");if(e.eyes==="x"){for(let[M,v]of ku.hurtW)ar(t,f+M,g+v,"W");for(let[M,v]of ku.hurtK)ar(t,f+M,g+v,"K")}let B=b("f");return tc(t,M=>A(M,B)),Ly(t),t.map(M=>M.
join(""))}o(Wy,"ngDraw");var IS=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Hy(){let e={};for(let[t,n]of Object.entries(IS))e[t]=Array.isArray(n)?n.
map(Wy):Wy(n);return e}o(Hy,"ngFrames");var Yy=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Vy=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Qy=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Su=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Xy=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Zy=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Ku=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Jy=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var _y=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],$y=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],eA=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],tA=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],nA=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],rA=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function dr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(dr,"canvas");function cr(e,t){let n=dr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(cr,"sprite");function DS(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(DS,"outlined");function lr(e,t){let n=cr(e,t);return[n,oA(n)]}o(lr,"pair");function oA(e){let t=dr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(oA,"flipped");var US=Hy();function sA(e){let t=Jl[e],n=o((i,l)=>{let c=i[0].length+2,d=cr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
DS(d,t.girlLine),[d,oA(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(US).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:_y.map(i=>lr(i,t.bug)),bugFlat:lr($y,t.bug),spiny:eA.map(i=>lr(i,t.spiny)),blob:tA.map(i=>lr(i,t.blob)),blobFlat:lr(nA,t.blob),bat:rA.map(i=>lr(i,t.bat)),bullet:lr(Vy,t.bullet),cannon:lr(
Xy,t.cannon),coin:Yy.map(i=>cr(i,t.coin)),coinHud:cr(Zy,t.coin),wing:lr(Qy,t.wing),heart:cr(Ku,{K:t.hud[0],R:t.hud[2]}),heartOff:cr(Ku,{K:t.hud[0],R:t.hud[4]}),spark:Jy.map(i=>cr(i,{W:t.spark})),q:cr(
Su,{K:t.block[3]}),qHi:cr(Su,{K:t.block[2]})}}o(sA,"makeSprites");var GS={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},qS={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Ii=new Map;function iA(e,t){return Ii.has(e)||(Ii.size>300&&Ii.clear(),Ii.set(e,t())),
Ii.get(e)}o(iA,"remember");function nc(e,t){return iA(`t|${e}|${t}`,()=>{let n=dr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(GS[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(nc,"pixelText");function aA(e,t){return iA(`s|${e}|${t}`,()=>{let n=dr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=qS[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(aA,"smal\
lText");function lA(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=nc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=nc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=nc("DEMO PLAY",n.hud[3]),u=nc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<h-8&&t.drawImage(d,f,s+2),r>420&&
l+14+u.width<f-12&&t.drawImage(u,l+14,s+2)}o(lA,"drawHud");var zS=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),cA={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=Jl[e],this.spr=sA(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=dr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=dr(n,r),i=s.getContext("2d");{let h=t.sky.length,f=i.createImageData(n,r),g=t.sky.map(zS);for(let b=0;b<
r;b++){let A=b/r*h,x=Math.min(h-1,Math.floor(A)),w=A-x;for(let y=0;y<n;y++){let K=x;x<h-1&&w>.78&&(K=(y+b)%2===0?x+1:x),x<h-1&&w>.9&&(K=x+1-((y+b*3)%4===0?1:0));let k=(b*n+y)*4,E=g[K];f.data[k]=E[0],f.
data[k+1]=E[1],f.data[k+2]=E[2],f.data[k+3]=255}}if(i.putImageData(f,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let A=b/4%2*2;A<n;A+=4)i.fillStyle=t.dither,i.fillRect(A,b,1,1);if(t.moon){let b=Math.round(
n*.84),A=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let w=-9;w<=9;w++)w*w+x*x<=81&&(w+4)**2+(x-2)**2>40&&i.fillRect(b+w,A+x,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let f=0;f<h;f++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((h,f,g,b,A,x)=>{i.fillStyle=x;for(let w=0;w<n;w++){let y=Math.round(f+h*(.5+.5*Math.sin(w*g+A))+h*.35*Math.sin(w*b+A*2));i.fillRect(w,l-y,1,y)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=dr(n,r),p=d.getContext("2d"),u=o(h=>h===1||h===2||h===3||h===4||h===6||h===7||
h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<e.rows;h++)for(let f=0;f<e.cols;f++){let g=e.at(f,h),b=f*24,A=e.oy+h*24;g===1?this.drawGround(p,b,A,!u(
e.at(f,h-1)),e.at(f-1,h)===0,e.at(f+1,h)===0):g===2?this.drawDirt(p,b,A,e.at(f-1,h)===0,e.at(f+1,h)===0,h<e.gTop&&e.at(f,h+1)===0):g===3?this.drawBrick(p,b,A):g===5?this.drawLedge(p,b,A,e.at(f-1,h)!==
5,e.at(f+1,h)!==5):g===8&&this.drawStone(p,b,A)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(aA(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||lA(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Di=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Ql(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Dy(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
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
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Rt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Di.prototype,Uy,Gy,cA);var dA={id:"platformer",css:[ky],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=Ny({host:e,canvasEl:r,
makeWorld:o(i=>new Di(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var rc=[dA];var pA=`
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
`;var uA=`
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
`;var mA=`
.cs-opt-gear { align-items: center; appearance: none; background: transparent; border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-tertiary); cursor: pointer; displ\
ay: inline-flex; font: 700 10.5px/1 ${J}; gap: 8px; height: 28px; letter-spacing: .12em; padding: 0 12px; text-transform: uppercase; }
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
.cs-opt-row > b > small { color: var(--ui-text-tertiary); display: block; font: 700 10.5px/1.3 ${J}; letter-spacing: .12em; margin-top: 4px; white-space: normal; }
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
.cs-opt-dlg p { color: var(--ui-text-secondary); font: 13px/1.5 ${J}; margin: 0; }
.cs-opt-dlg form { display: grid; gap: 14px; }
.cs-opt-dlg input { background: var(--ui-bg-tertiary); border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); font: 700 22px/1 ${Qe}; letter-spacing: .12em; \
outline: none; padding: 12px; text-align: center; text-transform: uppercase; width: 100%; }
.cs-opt-dlg input:focus { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-opt-dlg input[type=password] { font: 15px/1 ${J}; letter-spacing: normal; text-transform: none; }
.cs-opt-dlg-acts { display: flex; gap: 12px; justify-content: center; }
.cs-opt-dlg button { appearance: none; background: none; border: 0; color: var(--ui-text-primary); cursor: pointer; font: 700 19px/1 ${Qe}; padding: 10px 18px; text-transform: uppercase; }
.cs-opt-dlg button:hover, .cs-opt-dlg button:focus-visible { background: color-mix(in srgb, var(--ui-accent) 20%, transparent); outline: none; }
.cs-opt-dlg button.danger { color: var(--ui-red); }
.cs-opt-dlg button:disabled { cursor: default; opacity: .45; }
.cs-opt-foot { color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 700 10.5px/1 ${J}; gap: 20px; justify-content: center; letter-spacing: .12em; margin-top: 24px; text-transform: upp\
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
`;var fA=`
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
.cs-seg button { align-items: center; appearance: none; background: transparent; border: 0; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; font: 700 10.5px/1 ${J}; gap: 7px; le\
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
.cs-chip { align-items: center; background: var(--ui-bg-quaternary); color: var(--ui-text-secondary); display: inline-flex; font: 400 11px/1 ${J}; gap: 6px; padding: 5px 8px; white-space: nowrap; }
.cs-chip > i { background: var(--ui-text-quaternary); display: block; flex: none; height: 6px; width: 6px; }
.cs-chip.good > i { background: var(--ui-green); }
.cs-chip.warn > i { background: var(--ui-yellow); }
.cs-chip.bad > i { background: var(--ui-red); }
.cs-chip.accent > i { background: var(--ui-accent); }
.cs-tag { font: 700 9.5px/1 ${J}; letter-spacing: .1em; padding: 4px 6px; text-transform: uppercase; white-space: nowrap; }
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
.cs-tabs button { appearance: none; background: none; border: 0; border-bottom: 2px solid transparent; color: var(--ui-text-tertiary); cursor: pointer; font: 700 10.5px/1 ${J}; letter-spacing: .12em; \
padding: 8px 12px; text-transform: uppercase; }
.cs-tabs button:hover { color: var(--ui-text-primary); }
.cs-tabs button.on { border-bottom-color: var(--ui-accent); color: var(--ui-text-primary); }
.cs-tabs button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-tab-body { display: contents; }
`;var hA=`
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
.cs-upd-ver { align-items: center; color: var(--ui-text-secondary); display: flex; font: 700 11px ${J}; gap: 8px; letter-spacing: .1em; }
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
.cs-upd-relh b { color: var(--ui-text-primary); font: 700 12px ${J}; letter-spacing: .08em; }
.cs-upd-relh span { color: var(--ui-text-tertiary); font: 11px ${J}; }
.cs-upd-grp { display: flex; flex-direction: column; gap: 6px; }
.cs-upd-tag { align-self: flex-start; border-radius: 3px; font: 700 9.5px ${J}; letter-spacing: .14em; padding: 2px 6px; text-transform: uppercase; }
.cs-upd-tag[data-kind=new] { background: color-mix(in srgb, var(--ui-accent) 16%, transparent); color: var(--ui-accent); }
.cs-upd-tag[data-kind=fixed] { background: color-mix(in srgb, var(--ui-green) 14%, transparent); color: var(--ui-green); }
.cs-upd-grp ul { display: flex; flex-direction: column; gap: 5px; margin: 0; padding-left: 18px; }
.cs-upd-grp li { color: var(--ui-text-secondary); font-size: 13.5px; line-height: 1.45; }
.cs-upd-link { align-self: flex-start; margin: 0 24px 12px; }
.cs-upd-foot { align-items: center; border-top: 1px solid var(--ui-stroke-secondary); display: flex; flex-wrap: wrap; gap: 10px; padding: 14px 24px; }
.cs-upd-card .cs-upd-foot { padding: 12px 18px; }
.cs-upd-fill { flex: 1; }
.cs-upd-note { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-upd-ok { align-items: center; color: var(--ui-green); display: flex; font: 700 11px ${J}; gap: 8px; letter-spacing: .12em; text-transform: uppercase; }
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
.cs-upd-pre { background: var(--ui-bg-quaternary); font: 11.5px/1.5 ${J}; margin: 0; max-height: 160px; overflow: auto; padding: 8px 10px; white-space: pre-wrap; }
`;var gA="";function FS(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[jl,fA,hA,mA,uA,...rc.flatMap(n=>n.css??[]),...e.flatMap(t),pA].join("")}o(FS,"composeStyles");
function bA(e){gA=FS(e)}o(bA,"installPageStyles");function oc(){return a("style",{children:gA})}o(oc,"PageStyle");var xA=he(!0),pr=he(0),Ui=he({}),sc=he({}),Ms=new Map,Nu=new Set,Cu=o(e=>`side:${e}`,"sideSurface"),yA=o(e=>`${j}.emulator.${e}`,"sideKey");var ic=o((e,t)=>sc.set({...sc.get(),[e]:t}),"wait");function ac(e,t){if(!t||typeof I.openWorkspace!="function")return!1;let n=yA(t.id),r=Cu(t.id),s=document.documentElement.dataset.shell==="portal";s?
ic(t.id,!0):en(r);try{let i=I.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(z,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(jS,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Ms.delete(t.id),ic(t.id,!1),Mn(r)},"onClose")});return Ms.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return ic(t.id,!1),Mn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(ac,"openSideEmulator");function WS(e){let[t,n]=R(typeof ResizeObserver!=
"function");return D(()=>{if(typeof ResizeObserver!="function")return;let r=new ResizeObserver(([s])=>n(s.contentRect.width>0));return r.observe(e.current),()=>r.disconnect()},[]),t}o(WS,"useOnScreen");
function jS({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===Et,i=Cu(r),l=$($t),c=$(pr),[d]=R(()=>typeof I.paneVisibility=="function"?I.paneVisibility(n):xA),p=G(null),u=WS(p),h=$(d)!==!1&&u,f=!!$(sc)[r],
g=l===i,b=g&&h&&!s;D(()=>{h&&(f||l===null)&&(ic(r,!1),en(i))},[l,h,f]),D(()=>()=>Mn(i),[]);let A=ye({queryKey:[j,"gameBuildStatus","side",r],queryFn:o(()=>Hl(wt,r),"queryFn"),enabled:b,refetchInterval:b?
5e3:!1,staleTime:2e3,retry:!1}),x=G({checking:b,tick:c}),w=A.data?.code==="NO_GAME";D(()=>zo("games.removed",X=>X?.id===r&&void A.refetch?.()),[r]),D(()=>{w&&!A.isError&&!A.isFetching&&Ms.get(r)?.()},
[w,A.isError,A.isFetching]),D(()=>{let X=x.current;x.current={checking:b,tick:c},b&&(!X.checking||c!==X.tick)&&A.refetch?.({cancelRefetch:X.checking})},[b,c]);let y=s?na:A.data?.game??(A.data?.code===
"NO_GAME"?{id:r,title:t.title}:t),[K,k]=R(0),[E,N]=R(null),[B,M]=R(!1),v=$(Ui)[r]??null,S=G(v?.seq??0),[P,C]=R(null);D(()=>{let X=v?.seq??0;X!==S.current&&(S.current=X,N(null),k(_=>_+1))},[v?.seq]);let T=v?.
note&&P!==v.seq?v.note:null,O=ls({scope:"side",id:r,reload:K,game:A.data?.game,queryFn:o(async()=>(await Dt(Hn,{id:r},3e4)).data,"queryFn"),enabled:g}),U=G(null),F=G(null),V=A.isError?null:ss(A.data?.
game,O.data),W=!!(g&&V&&E!==V),Y=g&&O.data?.url?`${r}:${K}:${O.data.url}`:null,L=yr({ctx:e,frameKey:Y,frameRef:U,onAnnotate:o(X=>al(e,y,X),"onAnnotate"),scopeRef:p,visible:g&&h}),ce=!!A.data?.device?.
hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulator",ref:p,children:[a(oc,{},"style"),...g?[a(Yl,{capturesOpen:B,ctx:e,focused:L.focused,game:y,hardwareOn:ce,onAsk:o(()=>ll(
e,y,L.snap),"onAsk"),onFull:o(()=>{F.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onToggleCaptures:o(()=>M(X=>!X),"onToggleCaptures"),player:O},"bar"),T?m("div",{className:"cs-side-note",
role:"note",children:[a(z,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:T}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>C(v.seq),"onCl\
ick"),title:"Dismiss",type:"button",children:a(z,{name:"close",size:12})})]},"note"):null,a(Or,{game:y,onRefresh:o(()=>k(X=>X+1),"onRefresh"),player:O,refreshing:O.isFetching},"notice"),a(Ir,{ctx:e,frameKey:Y,
frameRef:U,game:y,player:O,ready:L.frame.ready,stageRef:F,visible:!0,over:a(Vl,{game:y,onLater:o(()=>N(V),"onLater"),onReload:o(()=>k(X=>X+1),"onReload"),rebuilt:W},"over")},"player")]:[a(is,{onBring:o(
()=>en(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(jS,"SideEmulator");function AA({ctx:e,game:t,canMovePlayer:n}){let r=typeof I.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(q,{onClick:o(()=>{n()&&ac(e,t)&&document.documentElement.dataset.shell==="portal"&&I.navigate("/")},"onClick"),
size:"sm",variant:"ghost",children:[a(z,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(AA,"SideEmulatorRow");function LS(e){let t=e?.name==="tool_call"?Qt(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Qs||e.error)return null;let n=cn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(LS,"presentedGame");function wA(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
Nu.has(p))return!1;Nu.add(p);let u=Ui.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let f={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Ui.set(
{...u,[t]:f}),Vn("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),pr.set(pr.get()+1),i||fd()===t?!1:ac(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(wA,"presentGame");
function vA(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;if(!t)return;let n=performance.now(),r=null,s=null;t("tool.complete",i=>{let l=i?.payload;if(!l||
i.replayed)return;let d=(l.name==="tool_call"?Qt(l.tool_id??null,"tool_call",l.args)[0]:null)?.name??l.name;if(If.has(d))pr.set(pr.get()+1);else if(d===Qs){let p=LS(l);p&&wA(e,p,{fromBuild:p.buildConversation===
!0||_s(i.session_id),sessionId:i.session_id})}}),t("message.complete",i=>{if(i?.replayed)return;s?.();let l=o(async()=>{pr.set(pr.get()+1);let d,p=r;try{d=(await Dt(ia,{since:p??0})).data}catch{return}
if(!d?.ok)return;Number.isFinite(d.now)&&(r=Math.max(r??0,d.now-1));let u=p??(Number.isFinite(d.now)?d.now-(performance.now()-n)/1e3-5:0),h=Array.isArray(d.presentations)?d.presentations:[],f=new Map;
for(let g of h)g&&typeof g.gameId=="string"&&g.thisProfile!==!1&&g.t>u&&f.set(g.gameId,g);for(let g of f.values()){let b=g.buildConversation===!0||_s(g.sessionId)||_s(g.conversationId);wA(e,{gameId:g.
gameId,title:g.title,note:g.note,presentedAt:g.t},{fromBuild:b,fromHistory:!0,sessionId:g.sessionId,conversationId:g.conversationId})}},"run"),c=e.setTimeout?.(()=>{l()},600);s=typeof c=="function"?c:
null}),e.onDispose?.(()=>{for(let i of[...Ms.values()])try{i()}catch{}})}o(vA,"watchBuilds");function kA({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=Fe(as);return[a(Yl,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Or,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(kA,"Emulator");function EA({shell:e}){let{player:t}=e;return a(Vl,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(EA,"EmulatorOverPlayer");var SA=`
.cs-rp-over { bottom: 0; display: flex; flex-direction: column; left: 0; position: absolute; right: 0; z-index: 2; }
.cs-reload { align-items: center; animation: cs-watch-in .2s ease-out; background: var(--ui-bg-secondary); box-shadow: 0 -1px 0 var(--ui-stroke-tertiary); color: var(--ui-text-primary); display: flex;\
 flex-wrap: wrap; gap: 12px; padding: 10px clamp(12px, 2cqi, 32px); }
.cs-reload .dot { animation: cs-pulse 1.2s ease-in-out infinite; background: var(--ui-accent); flex: none; height: 8px; width: 8px; }
@keyframes cs-pulse { 50% { opacity: .3; } }
.cs-rp-bar { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; gap: 6px; padding: 8px clamp(12px, 2cqi, 32px); }
.cs-rp-focus { align-items: center; color: var(--ui-text-quaternary); display: inline-flex; font: 700 9.5px ${J}; gap: 6px; letter-spacing: .1em; padding: 0 8px; text-transform: uppercase; }
.cs-rp-focus i { background: var(--ui-text-quaternary); border-radius: 50%; height: 7px; width: 7px; }
.cs-rp-focus.on { color: var(--ui-green); }
.cs-rp-focus.on i { background: var(--ui-green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 25%, transparent); }
.cs-rp-caps { animation: cs-watch-in .2s ease-out; background: var(--ui-bg-quaternary); border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 12px; overflow-x: auto; padding: 12px cl\
amp(12px, 2cqi, 32px); }
.cs-rp-caps figure { display: flex; flex: none; flex-direction: column; gap: 4px; margin: 0; }
.cs-rp-caps img, .cs-rp-caps video { aspect-ratio: auto 10 / 9; background: var(--ui-bg-tertiary); height: 120px; image-rendering: pixelated; }
.cs-rp-caps figcaption { color: var(--ui-text-tertiary); font: 10px ${J}; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
`;function HS({shell:e,canMovePlayer:t}){return a(AA,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(HS,"BelowPlayer");function YS({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(YS,"EmulatorBadge");var KA={id:"emulator",label:"Emulator",Page:kA,Badge:YS,pad:"flush",BelowPlayer:HS,OverPlayer:EA,css:[SA],register:vA,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var qi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Vr=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Co(e){if(!Vr(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Co,"d\
uration");var zi=o(e=>Vr(e)?`$${e.toFixed(2)}`:"—","usd"),gt=o(e=>Vr(e)?e.toLocaleString("en-US"):"—","count");function lc(e){return Vr(e)?e<1e4?gt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(lc,"compact");function Mt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Mt,"batchTitle");var Un=o(e=>Vr(e.started)?new Date(e.started*1e3).toLocaleString("en-US",{month:"short",day:"numer\
ic",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Ut=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Co},{key:"cost",label:"Cost",of:o(e=>e.result?.cost?.usd,"of"),show:zi},{key:"\
tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:gt},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:gt},{key:"builds",label:"Builds",of:o(e=>e.result?.builds,
"of"),show:gt}],Gi=o((e,t)=>Vr(e.of(t))?e.of(t):null,"reported"),Bu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),cc=o(e=>Bu(e)===0,"isRanked");function Ru(e,t){let n=t.filter(
r=>cc(r)&&Gi(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(Ru,"best");function NA(e,t,n){let r=Math.max(0,...n.map(i=>Gi(e,i)??0)),s=Gi(e,t);return s===null||r===0?0:s/r}o(NA,
"share");function CA(e,t,n){let r=o(s=>Gi(t,s),"value");return[...e].sort((s,i)=>Bu(s)-Bu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(CA,"boardOrder");var BA=o((e,t)=>e.state==="runnin\
g"?{...e,result:{...e.live,seconds:Vr(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function RA(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),n=o(r=>t.length&&t.every(s=>Gi(
r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Ut[0]),usd:n(Ut[1])}}o(RA,"totals");var VS=[{label:"Fastest",metric:Ut[0]},{label:"\
Cheapest to finish",metric:Ut[1]},{label:"Fewest mistakes",metric:Ut[3]}],MA=o(e=>VS.map(({label:t,metric:n})=>({label:t,run:Ru(n,e),metric:n})).filter(t=>t.run).map(({label:t,run:n,metric:r})=>({label:t,
run:n,value:r.show(r.of(n))})),"verdicts");function TA(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Vr(s)?s:0));return[...t.entries()].sort(
(n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(TA,"toolRows");function Mu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?qi.stopped:
`${t} of ${e.runs.length} finished`}}o(Mu,"batchState");function dc({batch:e}){let{state:t,told:n}=Mu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(dc,"BatchState");function Tu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=ye({enabled:s,queryKey:[j,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Sm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(Tu,"useCover");function pc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>et(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(pc,"run\
Labels");function Ts({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=Tu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(In,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?qi[r.state]:"No game"})}o(Ts,"RunCart");function Ps({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(Ft,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Ps,"RunName");var uc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:qi[e.state]??e.state}),"RunState");function mc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=Tu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=et(r.model);return a(
In,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(mc,"StripCart");function PA({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=ms(),d=Mt(n),p=Un(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(mc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(dc,{batch:n})]})}o(PA,"BatchRow");function Gt({call:e,store:t,reread:n}){let[r,s]=R(!1),[i,l]=R(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Gt,"useStoreChange");function fc({target:e,store:t,reread:n,onDeleted:r}){let s=Gt({call:e.call,store:t,reread:n}),[i,l]=R(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(km,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(Pt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?m(Ot,{children:[a(xt,{children:a(yt,{children:`Delete ${i.title}?`})}),a(It,{children:[a(q,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(q,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(fc,"useDeleteBatches");var QS=8;function OA({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=R(null),u=(d??[]).filter(A=>r.some(x=>x.id===A&&x.state!=="running")),h=o(A=>p(u.includes(
A)?u.filter(x=>x!==A):[...u,A]),"tick"),f=fc({target:e,store:t,reread:n,onDeleted:o(A=>{p(x=>x?.filter(w=>!A.includes(w))??null),c(A)},"onDeleted")}),g=o(()=>{let A=u.length===1?r.find(x=>x.id===u[0]):
null;f.ask(u,A?Mt(A):`${u.length} batches`)},"askDelete"),b=d?[a(q,{disabled:f.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(q,{disabled:u.
length<2||u.length>QS,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(q,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(q,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[a(q,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(A=>a(PA,{batch:A,onOpen:o(()=>i(A.id),"onOpen"),onTick:d?()=>h(A.id):null,store:t,target:e,ticked:u.includes(A.id)},A.id))}),f.dialog]})}o(
OA,"AllBatches");var XS=5,IA=212,ZS=40,JS=6,_S=o(e=>Math.max(0,Math.min(JS,Math.floor((e+ZS)/IA)-1)),"stacksThatFit");function $S({target:e,store:t,batch:n,onOpen:r}){let[s,i]=ms(),l=Mt(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,XS).map(c=>a(mc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${Un(n)}, ${Mu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(dc,{batch:n})]})]})}o($S,"BatchStack");function DA({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=G(null),[l,c]=R(5*IA);return D(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure"),u=new ResizeObserver(
p);return u.observe(d),p(),()=>u.disconnect()},[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,_S(l)).map(d=>a($S,{batch:d,onOpen:o(()=>r(d.id),
"onOpen"),store:t,target:e},d.id)),m("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-til\
e",children:n.length}),a("b",{children:"All batches"})]},"all")]})}o(DA,"BatchShelf");var Pu="benchmark",eK=2e4,tK=3e3,UA=o(()=>en(Pu),"takePlayer"),Fi=o(({onClick:e})=>m(q,{onClick:e,size:"sm",variant:"default",children:[a(z,{name:"play",size:14}),"Play"]}),"PlayButton");function GA({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=$($t)===Pu,[d,p]=R(0),[u,h]=R(null),f=G(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};D(()=>()=>Mn(Pu),[]),
D(()=>{c||l()},[c]);let[b,A]=R({attempt:-1}),x=b.attempt===d?b:{isFetching:!0};D(()=>{let B=c;return B&&t.call(Rm,{store:n,batch:r.id,run:s.folder}).then(M=>({data:M?.ok?M:{error:M?.error||"This game \
could not be played."}}),M=>({isError:!0,error:M})).then(M=>B&&A({attempt:d,...M})),()=>{B=!1}},[d,c]);let w=c&&x.data?.url?`${d}:${x.data.url}`:null,K=yr({ctx:e,frameKey:w,frameRef:f,visible:c}).frame.
ready,k=o(()=>p(B=>B+1),"again"),E=G({heard:!1,wait:null});D(()=>{let B=E.current={heard:!1,wait:null},M=o(v=>{f.current&&v.source===f.current.contentWindow&&v.data?.cs===on.LISTENING&&(B.heard=!0)},"\
listen");return window.addEventListener("message",M),()=>{window.removeEventListener("message",M),clearTimeout(B.wait)}},[w]);let N=o(()=>{let B=E.current,M=o(()=>{B.heard||h(w),B.heard=!1},"judge");clearTimeout(
B.wait),B.heard?M():B.wait=setTimeout(M,tK)},"onLoad");return D(()=>{if(!w||K)return;let B=setTimeout(()=>h(w),eK);return()=>clearTimeout(B)},[w,K]),m("div",{className:"cs-bm-play",children:[m("div",{
className:"cs-bm-top",children:[a(q,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Or,{game:g,onRefresh:k,player:x,refreshing:x.
isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not start"}),a(Fi,{onClick:k})]})}):
a(Ir,{ctx:e,frameKey:w,frameRef:f,game:g,onLoad:N,player:x,ready:K,visible:!0})]})}o(GA,"PlayView");var nK=[1,2,3,4,5];function hc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Gt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(Pm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:nK.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(hc,"Stars");var qA=o(e=>e.stopPropagation(),"keep"),rK={key:"time",down:!1};function oK({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(NA(e,t,n)*100)}%`}})})]})}o(oK,"Measure");function sK({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Ut.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(z,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(sK,"Head");function iK({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:qA,role:"cell",children:!i&&r.result?a(hc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:qA,role:"cell",children:r.game?.playable?a(Fi,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(iK,"After");function zA({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=rK,onSort:p,onRun:u,onPlay:h,refresh:f,reread:g}){let b=Ut.
find(y=>y.key===d.key),A=c?r:CA(r,b,d.down),x=new Map(Ut.map(y=>[y.key,c?null:Ru(y,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(sK,{onSort:o(y=>p({key:y,down:d.key===y&&!d.down}),
"sortBy"),running:c,sort:d}),...A.map((y,K)=>m("div",{className:"cs-bm-row","data-state":y.state,onClick:o(()=>u(y.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&cc(y)?K+1:""}),a("span",{role:"cell",children:a(Ts,{batch:n.id,label:s.get(y.folder),run:y,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(Ps,{catalog:i,label:s.
get(y.folder),marks:l,run:y}),a(uc,{run:y})]}),...Ut.map(k=>a(oK,{metric:k,off:!c&&!cc(y),run:y,runs:r,top:x.get(k.key)===y},k.key)),a(iK,{batch:n,label:s.get(y.folder),onPlay:h,refresh:f,reread:g,run:y,
running:c,store:t,target:e})]},y.folder))]})}o(zA,"Board");var FA="Other",WA=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],aK=o(e=>WA.find(([,t])=>t.test(e))?.[0]??FA,"kindOf"),lK=o(e=>e.reduce((t,n)=>t+n,0),"total");function jA(e){let t=TA(e);return[...WA.map(([n])=>n),FA].map(n=>({name:n,tools:t.
filter(r=>aK(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>lK(n.tools.map(i=>i.counts[s])))}))}o(jA,"toolKinds");var cK=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function dK({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(z,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:cK(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(dK,"kindRows");function LA({runs:e,labels:t,open:n=[],onOpen:r}){let s=jA(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>dK({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(LA,"ToolTable");function pK({target:e,store:t,batch:n,labels:r,onRun:s}){let i=MA(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(Ts,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(pK,"Verdicts");
function uK({batch:e,runs:t}){let n=RA(t),r=e.effort?Kn.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Co(n.seconds)],["Cost",
zi(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(uK,"Asked");function HA({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:f,onRun:g,refresh:b,reread:A,again:x}){let w=Gt(
{call:t.call,store:n,reread:A}),y=fc({target:t,store:n,reread:A,onDeleted:h}),K=w.busy||y.busy,k=w.problem||y.problem,E=r.state==="running",N=_t(E),{runs:B}=r,M=B.filter(T=>!["waiting","running"].includes(
T.state)).length,v=E?B.map(T=>BA(T,N)):B,S=o(async()=>{await w.ask(Im,{batch:r.id}),b()},"stop"),P=o(async()=>{let T=await w.ask(Km,{batch:r.id});T&&await Rn(e,T.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),C=o(async()=>{let T=await w.ask(sa,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:B.
map(({provider:O,model:U})=>({provider:O,model:U})),effort:r.effort,turns:r.turns});T?x.started(T.batch):b()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(q,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Mt(
r)}),a("span",{className:"cs-bm-note",children:Un(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:E?`Running · ${Math.min(M+1,B.length)}\
 of ${B.length}`:r.state}),E?a(q,{disabled:K,onClick:S,size:"sm",variant:"outline",children:"Stop"}):null,E?null:a(q,{disabled:K,onClick:P,size:"sm",variant:"outline",children:"Export"}),E?null:a(q,{disabled:K,
onClick:o(()=>y.ask([r.id],Mt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),E?null:a(q,{disabled:K||x.off,onClick:C,size:"sm",variant:"default",children:"Run again"})]})]}),a(uK,{batch:r,
runs:v})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,E?null:a(pK,{batch:r,labels:s,onRun:g,store:n,target:t}),a(zA,{batch:r,catalog:i,labels:s,marks:l,onPlay:f,onRun:g,onSort:o(T=>p(
{sort:T}),"onSort"),refresh:b,reread:A,running:E,runs:v,sort:c.sort,store:n,target:t}),E?null:a(LA,{labels:s,onOpen:o(T=>p({open:T}),"onOpen"),open:c.open,runs:B}),y.dialog]})}o(HA,"BatchView");var mK="custom";function gc(e){let t=ye({...ai(Te(),[j,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return le(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==mK&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(gc,"useCatalog");var VA=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),QA=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function fK(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=t.get(s)??{key:s,run:{...r,folder:s},all:[]};i.all.push(r),t.set(s,i)}return[...t.values()].map(({key:n,run:r,all:s})=>{let i=s.filter(l=>l.state==="finished"&&l.game?.
made);return{key:n,run:r,runs:s.length,finished:s.filter(l=>l.state==="finished").length,values:Object.fromEntries(Ut.map(l=>[l.key,VA(i.map(l.of).filter(QA))])),rating:VA(s.map(l=>l.rating).filter(QA))}})}
o(fK,"modelRows");var hK=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");function XA({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=ye(
{queryKey:[j,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Em,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,retry:1}),c=l.data?.ok?l.data.batches:null,d=le(()=>fK(c??[]),[c]),p=le(()=>pc(
d.map(f=>f.run),r),[d,r]),u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(q,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"\
cs-bm-batch",children:[h,a("ul",{className:"cs-bm-compared",children:c.map(f=>m("li",{children:[a("b",{children:Mt(f)}),a("span",{className:"cs-bm-note",children:Un(f)})]},f.id))}),a("div",{className:"\
cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),...Ut.map(f=>a("th",{scope:"\
col",children:f.label},f.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(f=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"cs-bm-run-col",children:a(
Ps,{catalog:r,label:p.get(f.key),marks:s,run:f.run})})}),a("td",{children:`${gt(f.finished)} of ${gt(f.runs)}`}),...Ut.map(g=>a("td",{className:hK(d,g.key)===f?"best":"",children:f.values[g.key]===null?
"—":g.show(f.values[g.key])},g.key)),a("td",{children:f.rating===null?"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Ge,
{quiet:!0,children:"Reading the batches…"},"wait")]}o(XA,"CompareView");var gK=[],ZA=o((e,t)=>e.map((n,r)=>a(Jt,{featuredPaths:gK,item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function JA({items:e,running:t}){let n=tr(e);return n.flatMap((r,s)=>{let i=uo(r,null),
l=t&&s===n.length-1;return[...ZA(i.intro,`i${r.key}`),i.entries.length||l?a(Ai,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.
end?.status??null},`w${r.key}`):null,...ZA(i.outro,`o${r.key}`)]})}o(JA,"SimpleChat");var bK=6,xK=600,yK=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Ou=o(e=>e<10?`${e.toFixed(1)} s`:Co(e),"stepSeconds");function AK(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(AK,"sentCode");function wK(e){let t=cn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(wK,"returnedCode");function vK(e){let t=e.split(yK);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(vK,"colored");function _A({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=R(!1),c=e.split(`
`,bK).join(`
`).slice(0,xK),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?vK(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(_A,"Clamped");var $A=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),ew=br(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=R(null),h=p??{args:t,returned:n},f=AK(e,h.args),g=le(()=>typeof h.returned=="string"&&h.returned?wK(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let A=await s();return u(A),!!A}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(hs,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Ou(d)}`}):null,g?a("span",{children:`returned ${lc(r??n.length)} characters`}):null]}),a($A,
{label:"Sent",children:f?a(_A,{code:f,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a($A,{label:"Returned",children:a(_A,{bad:l==="failed",code:g,more:b})}):null]})});var kK=[];function EK(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(go,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(mo,{assets:kK,named:!0,tool:e}),a(ew,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(EK,"stepView");function SK(e){return a(go,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Ou(e.took)}`}):null]})},`call${e.number}`)}o(SK,"callView");function KK(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>EK(s,n,r)):e.kind==="call"?SK(e):e.kind==="thought"||e.
kind==="assistant"?a(go,{at:e.at,since:n,children:a(yl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(KK,"itemView");function tw({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>KK(s,i,n,r))})})}o(tw,"TechnicalChat");var NK=2e3,CK=200,BK=32e3,RK=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function MK(e){let{message:t,notLoaded:n}=pe(e);return n||e?.code===4007||RK.test(t.trim())}o(MK,"ref\
used");function TK(e,t,n){let[r,s]=R([]),[i,l]=R(!1),c=G(e.call),d=G({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,D(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,f=0,g=o(async()=>{let b=!1;try{for(;!b;){let A=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:CK,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=A?.rows??[];p.rows=A?.reset?[...x]:[...p.rows,...x],p.cursor=A?.next_cursor??p.cursor,s(p.rows),f=0,b=!x.length||!A?.next_cursor}}catch(A){
if(u)return;if(MK(A)){l(!0);return}f+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(NK*2**f,BK)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(TK,"useChatRows");var nw=[["s\
imple","Simple"],["technical","Technical"]],PK=nw.map(([e])=>e);function rw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=TK(e,t,n),d=le(()=>Jn(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=R("simple"),f=G(null),g=G(!0);return ge(()=>{g.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:nw.map(([b,A],x)=>a("button",{...ui(PK,u,x,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:A},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let A=b.currentTarget;g.current=A.scrollHeight-A.scrollTop-A.clientHeight<48},"o\
nScroll"),ref:f,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(JA,{items:d,running:n}):a(tw,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(rw,"LiveChat");async function OK(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(jc,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(OK,"readStored");function ow({target:e,store:t,batch:n,run:r}){
let s=G(e.call);s.current=e.call;let i=le(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ye({enabled:!!(r.result&&r.watch),queryKey:[j,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>OK(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=le(()=>c?Jn(c.messages,!1,null,!0,!0):null,[c]),p=be(async u=>{let h=await s.current(jc,{...i,call:u.call}).catch(()=>null),
f=h?.ok?h.call:null;return f&&{args:Qt(u.call.replace(/^-?\d+:/,""),f.name,f.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:f.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(ow,"useStoredChat");function IK(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(IK,"clockAt");var DK=o(e=>at({name:e})[1],"words");function sw({target:e,store:t,batch:n,run:r}){let s=ye({enabled:!!r.result,queryKey:[j,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(Gm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(sw,"useTimeline");function iw({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:IK(t.at)}),a("span",{children:DK(t.tool)}),t.calls>1?a("small",{children:`×${gt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${gt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${gt(e.more)} more`}):null]}):null}o(iw,"Timeline");var UK=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],aw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),gt(n)]),"byUse"),Os=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Iu({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(Iu,"List");function GK({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(Os,{label:"Time",value:Co(t)}),a(Os,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:zi(e.cost?.usd)}),a(Os,{label:"Model calls",value:gt(e.calls)}),a(Os,{label:"Tool calls",value:gt(e.tool_calls)}),a(Os,{bad:e.tool_errors>0,label:"Mistakes",value:gt(e.tool_errors)}),a(Os,
{label:"Builds",value:gt(e.builds)})]})}o(GK,"Facts");function lw({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,reread:u}){let h=Te(),f=Gt({call:e.call,store:t,
reread:u}),g=sw({target:e,store:t,batch:n.id,run:r}),b=ow({target:e,store:t,batch:n.id,run:r}),A=r.result,x=r.state==="running",w=A??r.live,y=_t(x),K=o(async()=>{await f.ask(Nm,{batch:n.id,run:r.folder})&&
(h.invalidateQueries({queryKey:[j,"games"]}),p())},"keep"),k=A?A.seconds:typeof r.started=="number"?Math.max(0,y/1e3-r.started):null,E=aw(w?.tools),N=aw(g?.errors),B=a(iw,{data:g}),M=[r.game?.playable?
a(Fi,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(q,{disabled:f.busy||r.kept,onClick:K,size:"sm",variant:"outline",children:r.kept?"In your games":"Keep"},"keep"):null,r.chat?
a(q,{onClick:o(()=>kn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"cs-bm-one",children:[a("div",{className:"cs-bm-top",
children:a(q,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Mt(n)} · ${Un(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(Ts,{batch:n.id,label:s,run:r,store:t,target:e}),m("div",{className:"\
cs-bm-who",children:[a(Ps,{catalog:i,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(uc,{run:r}),A?a(hc,{batch:n.id,label:s,refresh:p,reread:u,
run:r,store:t,target:e}):null]}),M.length?a("div",{className:"cs-bm-bar",children:M}):null,f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.problem}):null]}),w?a(GK,{numbers:w,seconds:k}):
null]}),A?.error?a("p",{className:"cs-bm-note",role:"alert",children:A.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(rw,{fallback:B,prompt:n.prompt?.text??null,running:x,session:r.
watch,stored:b,target:e}):B,m("aside",{className:"cs-bm-side",children:[w?a(Iu,{label:"Tokens",rows:UK.map(([v,S])=>[v,lc(w.tokens?.[S])])}):null,E.length?a(Iu,{label:"Tools",rows:E}):null,N.length?a(
Iu,{label:"Mistakes",rows:N}):null]})]})]})}o(lw,"RunView");var qK=600,zK=new Set(["STORE_CHANGED","FLAG_OFF"]),Wi={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},cw=o(e=>Object.keys(Wi).find(t=>Wi[t].fields.includes(e)),"groupOf"),FK={prompt:null,text:"",models:[],
effort:"high"},Du=new Map;function WK(e,t){let n=new Set,r=new Set,s={...FK,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,f=0,g=0,b=0,A=0,x=null,w=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(E=>E())},"show"),y=o(E=>{let N=JSON.stringify(s.models);for(let[B,{fields:M}]of Object.entries(Wi))r.has(B)||(s={...s,...Object.fromEntries(M.filter(v=>v in E).
map(v=>[v,E[v]]))});g+=JSON.stringify(s.models)===N?0:1},"refresh");async function K(){if(u){h=!0;return}if(p||!c||!r.size)return;let E=[...r],N=Object.fromEntries(E.flatMap(v=>Wi[v].fields.map(S=>[S,
s[S]]))),B=[];r.clear(),u=!0,h=!1;try{let v=await c(Um,{store:e,...N});if(v?.ok){i=null,B=E.filter(P=>!Wi[P].kept(v.setup,N));let S=g;y(Object.fromEntries(Object.entries(v.setup).filter(([P])=>!E.includes(
cw(P))))),b=g===S?b:Date.now()}else B=E,zK.has(v?.code)?(p=!0,d()):i=v?.error||"The benchmark could not be saved.";w()}catch{B=E}finally{u=!1,A=Date.now()}let M=r.size>0||h;B.forEach(v=>r.add(v)),M&&K()}
o(K,"send");let k=o(()=>{clearTimeout(x),x=setTimeout(()=>{K()},qK)},"later");return{get:o(()=>l,"get"),listen:o(E=>(n.add(E),()=>n.delete(E)),"listen"),change:o(E=>{f+="prompt"in E?1:0,Object.keys(E).
forEach(N=>r.add(cw(N))),s={...s,...E},w(),k()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(x),K()},"flush"),reach:o((E,N)=>{c=E,d=N},"reach"),answered:o((E,N)=>{p=!1,!u&&N>A&&(y(E),
w()),r.size&&k()},"answered")}}o(WK,"makeDraft");function dw(e,t){let n=JSON.stringify([e,t.store]);return Du.has(n)||Du.set(n,WK(t.store,t.setup)),Du.get(n)}o(dw,"draftFor");function ji({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
z,{name:"check",size:13}):null},"tick"),r]})}o(ji,"MenuChoice");var Uu="[role^=menuitem]";function bc(){let[e,t]=R(!1),n=G(null),r=G(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return D(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(Uu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(bc,"usePop");var xc=o(e=>e.target.matches(Uu)?rr(e,e.currentTarget,Uu):null,"menuKeys");function pw({effort:e,onChange:t}){let n=bc(),r=Kn.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(z,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:xc,role:"menu",children:Kn.map(([i,l])=>a(ji,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(pw,"EffortMenu");function uw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=R(null),[d,p]=R(""),[u,h]=ol(e),f=G(null),{providers:g}=t,b=le(()=>$n(g),[g]),A=le(()=>new Set(n.map(B=>Bn(B.provider,
B.model))),[n]),x=l===Wt||g.find(B=>B.slug===l)?l:g[0]?.slug??null,w=g.find(B=>B.slug===x)??null,y=d.trim().toLowerCase(),K=ci(g,x,y,u),k=w?w.total_models??w.models.length:0,E=y?null:x===Wt?[a("b",{children:"\
Starred"},"b")]:w?[a("b",{title:w.name,children:w.name},"b"),a("span",{children:`· ${k} ${k===1?"model":"models"}`},"n")]:null,N=y?"No model matches.":x===Wt?"No starred models.":t.failed?"Could not \
list the models.":t.known?"No provider is connected.":"Loading…";return m("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:[a(di,{marks:b,onConnect:s?ns(()=>{}):null,onTab:o(
B=>{c(B),p("")},"onTab"),providers:g,tab:y?null:x}),a(pi,{empty:N,full:r,groups:K,head:E,many:!0,marks:b,onChoose:o(B=>i({provider:B.provider,model:B.model}),"onChoose"),onStar:o(B=>h(Bn(B.provider,B.
model)),"onStar"),picked:o(B=>A.has(Bn(B.provider,B.model)),"picked"),placeholder:"Search models",query:d,search:f,setQuery:p,stars:u,withProvider:!y&&x===Wt})]})}o(uw,"ModelPanel");var jK=80;function yc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let f=bc(),[g,b]=R(null),A=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,w=i||c;D(()=>{f.open||(b(null),h())},[f.open]);let y=o(async B=>{let M=f.opening(),v=await B;M()?v&&f.close():h()},"answered"),K=o((B,M)=>{y(p(B,M))},"save"),k=o(B=>{f.close(),d(B)},"\
choose"),E=o((B,M,v)=>m("button",{disabled:M,onClick:v,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),B]},B),"action"),N=g===null?[n?E("Save changes",w||!r||!s,()=>K(
n.name,n.id)):null,E("Save as new",w||!r,()=>b("")),n?E("Delete",w,()=>{y(u())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${A} name`,autoFocus:!0,maxLength:jK,onChange:o(
B=>b(B.target.value),"onChange"),onKeyDown:o(B=>{B.key==="Enter"&&g.trim()&&!w&&K(g,null)},"onKeyDown"),placeholder:`${A} name`,value:g}),a(q,{disabled:w||!g.trim(),onClick:o(()=>K(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:f.root,children:[m("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(z,{name:"chevron-down",size:12})]}),f.open?m("div",{className:"cs-bm-menu",onKeyDown:xc,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(B=>a(ji,{disabled:w,on:B.id===n?.id,onClick:o(()=>k(B.id),"onClick"),children:B.name},B.id)),a(ji,{disabled:w,on:!n,onClick:o(()=>k(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),N,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(yc,"SavedMenu");var mw=24,LK=6,hw=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(z,{name:"warning",size:12})}),"NotAvailable"),fw=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function HK({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=et(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(hw,{}):a(Ft,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(z,{name:"close",size:11})})]})}o(HK,"ModelChip");function gw({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=Gt({call:l,store:n.store,reread:c}),[f,g]=R(!1),b=G(null),[A,x]=R(null),w=n.lineups!==null&&n.asked>=s.alone,y=w?p.find(S=>A?S.id===A.id:fw(S.models,
u))??null:null;D(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let K=le(()=>$n(i.providers),[i.providers]),k=o(S=>{let P=u.filter(C=>C.provider!==S.provider||C.model!==S.model);(P.length<u.length||u.length<
mw)&&(x({id:y?.id??null}),r.change({models:P.length<u.length?P:[...u,S]}))},"toggle"),E=o(async(S,P)=>{let C=await h.ask(Bm,{id:P,name:S,models:u});return C&&(d({lineups:C.lineups}),x({id:C.lineup})),
!!C},"save"),N=o(async()=>{let S=await h.ask(Cm,{id:y.id});return S&&(d({lineups:S.lineups}),x({id:null})),!!S},"remove"),B=o(S=>{let P=p.find(C=>C.id===S);x({id:P?.id??null}),P&&r.change({models:P.models})},
"choose"),M=o(S=>K.get(S.provider)??S.provider.slice(0,1).toUpperCase(),"mark"),v=o(S=>`${S.provider}:${S.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,LK).map(S=>a("i",{children:a(Ft,{className:"cs-bm-chip-mark",letters:M(S),slug:S.
provider})},v(S)))},"marks"):null,u.every(i.available)?null:a(hw,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(z,{name:"chevron-down",
size:12},"more")]},"pill"),a(Pt,{open:f,onOpenChange:g,children:f?m(Ot,{className:"cs-bm-sheet",onCloseAutoFocus:o(S=>{S.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(xt,{children:a(yt,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(yc,{busy:h.busy,changed:y?!fw(y.models,u):!0,chosen:y,items:p,off:!w,onChoose:B,onClosed:h.forget,onDelete:N,onSave:E,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(q,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(S=>a(HK,{mark:M(S),missing:!i.available(S),onRemove:o(()=>k(S),"onRemove"),pair:S,provider:i.providers.find(P=>P.slug===S.provider)},v(S)))}),a(
uw,{catalog:i,ctx:e,full:u.length>=mw,models:u,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}o(gw,"ModelsBox");var YK=8e3;function bw({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Gt({call:r,store:e.store,reread:s}),d=l.find(f=>f.id===n.prompt)??null,p=o(async(f,g)=>{let b=t.choices(),A=await c.
ask(Tm,{id:g,name:f,text:n.text});return A&&(i({prompts:A.prompts}),t.choices()===b&&t.change({prompt:A.prompt})),!!A},"save"),u=o(async()=>{let{id:f}=d,g=await c.ask(Mm,{id:f});return g&&(i({prompts:g.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!g},"remove"),h=o(f=>{let g=l.find(b=>b.id===f);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(yc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:YK,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(bw,"PromptBox");function xw({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(sa,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(q,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(z,{name:"play",size:13}),"Run"]})}o(xw,"RunBox");function yw({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=dw(t.key,n),c=$(l),d=gc(t),p=Gt({call:t.call,reread:r,store:n.store});return D(()=>l.reach(t.call,r)),D(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),D(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(bw,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(
gw,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(pw,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(xw,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(yw,"Setup");function Aw(){let e=Pe(),t=ft(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new xn;if(Pe()!==e)throw new Error(
"The connection changed.");return n?I.requestProfile(n,s,i):I.request(s,i)},"call")}}o(Aw,"benchmarkTarget");var ww=2e3,Ac="plugin.hermretro.benchmark";function vw({target:e,store:t,open:n}){let r=ye({queryKey:[j,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Dm,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?ww:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=ye({enabled:!!n,queryKey:[j,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Om,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?ww:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");D(()=>typeof I.
onEvent=="function"?I.onEvent(Ac,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return D(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(vw,"useWatch");var VK=o(()=>eo().replaceAll("-","").slice(0,16),"requestId");function QK({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=R(void 0),[d,p]=R(null),[u,h]=R(null),[f,g]=R(!1),[b,A]=R({}),x=G(
null),[w]=R(()=>Date.now()),y=gc(t),K=le(()=>$n(y.providers),[y.providers]),{history:k,batch:E,refresh:N}=vw({target:t,store:n.store,open:l?.batch??null}),B=k.data?.ok?k.data.batches:null,M=B?.find(X=>X.
state==="running")??null,v=!!B&&k.dataUpdatedAt>=w;D(()=>{l===void 0&&v&&c(M?{batch:M.id}:null)},[l,v,M]);let S=l&&E.data?.ok&&E.data.batch.id===l.batch?E.data.batch:null,P=S&&l.run?S.runs.find(X=>X.folder===
l.run):null,C={catalog:y,marks:K,store:n.store,target:t},T=o(X=>(x.current?.asked!==X&&(x.current={asked:X,request:VK()}),x.current.request),"requestFor"),O=o(X=>{x.current=null,N(),c({batch:X.id})},"\
started"),U=o(X=>{c(null),h(X)},"compare"),F=o(X=>{c(_=>_&&X.includes(_.batch)?null:_),p(_=>_&&X.includes(_.batch)?null:_),h(_=>_?.some(oe=>X.includes(oe))?null:_)},"close"),V=o(X=>{N(),F(X)},"left");
D(()=>typeof I.onEvent=="function"?I.onEvent(Ac,X=>X?.payload?.deleted&&F(X.payload.batches??[X.payload.batch])):void 0,[]),D(()=>{B&&!B.length&&g(!1)},[B]);let W=le(()=>pc(S?.runs??[],y),[S,y]),Y=f?"\
All batches":"Benchmark",L=d&&S?.id===d.batch?S.runs.find(X=>X.folder===d.run):null,ce=o(X=>{UA(),p({batch:S.id,run:X})},"onPlay");if(L)return a(GA,{...C,back:P?W.get(P.folder):Mt(S),batch:S,ctx:e.ctx,
onBack:o(()=>p(null),"onBack"),run:L},`play ${L.folder}`);if(P)return a(lw,{...C,batch:S,label:W.get(P.folder),onBack:o(()=>c({batch:S.id}),"onBack"),onPlay:ce,refresh:N,reread:r,run:P},"run");if(S)return a(
HA,{...C,again:{off:!!M,requestFor:T,started:O},arranged:b.batch===S.id?b:{},back:Y,batch:S,ctx:e.ctx,labels:W,onArrange:o(X=>A(_=>({..._.batch===S.id?_:{},...X,batch:S.id})),"onArrange"),onBack:o(()=>c(
null),"onBack"),onDeleted:V,onPlay:ce,onRun:o(X=>c({batch:S.id,run:X}),"onRun"),refresh:N,reread:r},"batch");if(u&&!l)return a(XA,{...C,ids:u,onBack:o(()=>h(null),"onBack")},"compare");if(l){let X=E.data?.
error||E.error?.message;return X?[a("div",{className:"cs-bm-top",children:a(q,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${Y}`})},"top"),a("p",{className:"cs-bm-note",role:"\
alert",children:X},"note")]:[i,a(Ge,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&B?.length?a(OA,{batches:B,onBack:o(()=>g(!1),"onBack"),onCompare:U,onDeleted:V,onOpen:o(X=>c({batch:X}),
"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(ys,{id:"platformer"},"level"),i,a(yw,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:v,running:!!M,
requestFor:T,started:O,refresh:N}},"setup"),B?.length?a(DA,{batches:B,onAll:o(()=>g(!0),"onAll"),onOpen:o(X=>c({batch:X}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(QK,"Views");var Gu=o(e=>a(
"div",{className:"cs-bm",children:e}),"page");function kw({shell:e}){let t=Te(),n=Aw(),r=[j,"benchmark",n.key],s=ye({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(vm),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(D(()=>typeof I.onEvent=="function"?I.onEvent(Ac,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return Gu(a(QK,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?Gu([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):Gu([i,a(Ge,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(kw,"Benchmark");var Ew=`
/* the page's own padding: the shell gives none */
.cs-bm { --cs-bm-foot: 36px; --cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor)); --cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent); display: flex; flex: 1; flex-direction: colum\
n; gap: 28px; min-height: calc(100svh - 130px); padding: 26px clamp(16px, 3.5cqi, 64px) var(--cs-bm-foot); }
.cs-bm-bar { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-grow { flex: 1; }
.cs-bm-note { color: var(--ui-text-secondary); font-size: 13px; margin: 0; }
.cs-bm-label { color: var(--ui-text-tertiary); font: 700 11px/1 ${J}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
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
.cs-bm-state { color: var(--ui-text-tertiary); font: 700 11px/1 ${J}; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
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
.cs-bm-tools tbody th { font: 12px ${J}; }
.cs-bm-tools td { color: var(--ui-text-primary); font: 12px ${J}; text-align: right; }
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
.cs-bm-steps time { color: var(--ui-text-tertiary); flex: none; font: 12px ${J}; min-width: 52px; text-align: right; }
.cs-bm-steps small { color: var(--ui-text-tertiary); font: 12px ${J}; }
.cs-bm-steps small.bad { color: var(--ui-red); }
`;var Sw=`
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
.cs-bm-asked dd { color: var(--ui-text-primary); font: 600 14px/1.3 ${J}; margin: 3px 0 0; white-space: nowrap; }
.cs-bm-wins { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
.cs-bm-wins > div { align-content: center; background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; column-gap: 14px; display: grid; grid-template-columns\
: 44px minmax(0, 1fr) auto; padding: 12px 16px 12px 12px; }
.cs-bm-wins .cs-cart { grid-row: span 2; }
.cs-bm-wins small { color: var(--ui-text-tertiary); font-size: 11.5px; grid-column: 2; }
.cs-bm-wins b { color: var(--ui-text-primary); font-size: 14.5px; font-weight: 700; grid-column: 2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-wins span { align-self: center; color: var(--ui-text-primary); font: 600 20px/1 ${J}; grid-column: 3; grid-row: 1 / span 2; letter-spacing: -.02em; }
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
.cs-bm-measure b { color: var(--ui-text-primary); font: 600 13px/1 ${J}; }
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
.cs-bm-kinds td span { border-radius: 5px; color: var(--ui-text-primary); display: block; font: 12px ${J}; min-height: 24px; padding: 5px 9px; }
.cs-bm-kind-tool code { color: var(--ui-text-tertiary); font: 11.5px ${J}; padding-left: 18px; }
.cs-bm-kind-tool td span { color: var(--ui-text-secondary); min-height: 0; padding-block: 2px; }
@container (max-width: 760px) {
  .cs-bm-asked { align-items: stretch; flex-direction: column; gap: 12px; }
  .cs-bm-asked dl { flex-wrap: wrap; gap: 12px 28px; }
}
`;var Kw=`
.cs-bm-one { display: flex; flex-direction: column; gap: 16px; height: max(360px, calc(100svh - 152px)); }
.cs-bm-hero { align-items: center; display: grid; flex: none; gap: 22px; grid-template-columns: 78px minmax(180px, 1fr) auto; }
.cs-bm-who { align-items: flex-start; display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.cs-bm-who .cs-bm-model { font-size: 19px; margin: 0; }
.cs-bm-who .cs-bm-bar { margin-top: 4px; }
.cs-bm-standing { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 8px; }
.cs-bm-standing .cs-bm-state { font-family: inherit; font-size: 12px; font-weight: 600; letter-spacing: 0; line-height: 1.4; text-transform: none; }
.cs-bm-stats { display: flex; }
.cs-bm-stats > div { border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 5px; min-width: 104px; padding: 2px 20px; }
.cs-bm-stats b { color: var(--ui-text-primary); font: 600 24px/1 ${J}; letter-spacing: -.02em; }
.cs-bm-stats small { color: var(--ui-text-tertiary); font-size: 11.5px; }
.cs-bm-stats .bad b { color: var(--ui-red); }
.cs-bm-under { display: grid; flex: 1 0 160px; gap: 26px; grid-template-columns: minmax(0, 1fr) 216px; min-height: 0; }
.cs-bm-under > .cs-bm-steps { min-height: 0; overflow-y: auto; }
.cs-bm-side { display: flex; flex-direction: column; gap: 22px; grid-column: 2; min-height: 0; overflow-y: auto; }
.cs-bm-list { border-collapse: collapse; font-size: 12px; width: 100%; }
.cs-bm-list caption { color: var(--ui-text-tertiary); font-size: 11.5px; font-weight: 600; padding-bottom: 6px; text-align: left; }
.cs-bm-list th { color: var(--ui-text-secondary); font-weight: 400; max-width: 0; overflow: hidden; padding: 3px 12px 3px 0; text-align: left; text-overflow: ellipsis; white-space: nowrap; width: 100%\
; }
.cs-bm-list td { color: var(--ui-text-primary); font: 12px ${J}; padding: 3px 0; text-align: right; white-space: nowrap; }
.cs-bm-chat { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidde\
n; }
.cs-bm-chat-head { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; gap: 10px; padding: 8px 10px 8px 16px; }
.cs-bm-chat-head b { font-size: 12.5px; font-weight: 600; }
.cs-bm-chat-head .cs-bm-effort { margin-left: auto; }
.cs-bm-partial { color: var(--ui-text-tertiary); font-size: 11.5px; }
.cs-bm-chat-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 18px 20px 20px; }
.cs-bm-chat-body > .cs-b-turn { margin: 0 auto; max-width: 54rem; }
.cs-bm-step { display: flex; flex-direction: column; min-width: 0; }
.cs-bm-call { align-items: baseline; color: var(--ui-text-quaternary); display: flex; font: 10.5px ${J}; gap: 14px; padding: 10px 0 3px; }
.cs-bm-call b { color: var(--ui-text-secondary); font-weight: 600; }
.cs-bm-io { background: color-mix(in srgb, var(--ui-text-primary) 4%, transparent); border-radius: 6px; display: flex; flex-direction: column; gap: 6px; margin: 1px 0 6px 22px; padding: 8px 12px 9px; \
}
.cs-bm-io[data-state='failed'] { background: color-mix(in srgb, var(--ui-red) 8%, transparent); }
.cs-bm-io[data-state='running'] { background: color-mix(in srgb, var(--ui-accent) 9%, transparent); }
.cs-bm-io-meta { align-items: baseline; color: var(--ui-text-quaternary); display: flex; flex-wrap: wrap; font: 10.5px ${J}; gap: 2px 14px; }
.cs-bm-io-meta code { color: var(--ui-text-secondary); font: inherit; }
.cs-bm-io-pair { display: grid; gap: 0 12px; grid-template-columns: 58px minmax(0, 1fr); }
.cs-bm-io-pair > span { color: var(--ui-text-quaternary); font-size: 11px; line-height: 18.4px; }
.cs-bm-code { color: var(--ui-text-secondary); font: 11.5px/1.6 ${J}; margin: 0; overflow-wrap: anywhere; white-space: pre-wrap; -webkit-user-select: text; user-select: text; }
.cs-bm-code .k { color: var(--ui-text-primary); }
.cs-bm-code .s { color: color-mix(in srgb, var(--ui-green) 72%, var(--ui-text-primary)); }
.cs-bm-code .n { color: var(--ui-accent); }
.cs-bm-code.bad, .cs-bm-code.bad .s { color: color-mix(in srgb, var(--ui-red) 80%, var(--ui-text-primary)); }
.cs-bm-code.none { color: var(--ui-text-quaternary); }
.cs-bm-all { appearance: none; background: none; border: 0; color: var(--ui-accent); cursor: pointer; font: inherit; font-size: 11px; grid-column: 2; justify-self: start; padding: 2px 0 0; }
@container (max-width: 1000px) {
  .cs-bm-hero { grid-template-columns: 78px minmax(0, 1fr); }
  .cs-bm-stats { flex-wrap: wrap; grid-column: 1 / -1; row-gap: 12px; }
  .cs-bm-stats > div:first-child { border-left: 0; padding-left: 0; }
  .cs-bm-under { gap: 18px; grid-template-columns: minmax(0, 1fr) 168px; }
}
@container (max-width: 640px) {
  .cs-bm-under { flex-basis: 288px; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(160px, 1fr) auto; }
  .cs-bm-side { flex-direction: row; flex-wrap: wrap; gap: 16px 40px; grid-column: 1; max-height: 112px; }
  .cs-bm-side > * { flex: 1 1 200px; width: auto; }
}
`;var XK="96px",ZK="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",JK="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",Nw=`
.cs-bm-setup { align-items: center; display: flex; flex: 1; flex-direction: column; gap: 28px; }
.cs-bm-setup > * { max-width: 780px; width: 100%; }
.cs-bm-title { margin-top: 18px; text-align: center; text-shadow: 0 2px 0 color-mix(in srgb, var(--cs-bm-page) 70%, black), 0 0 18px var(--cs-bm-page), 0 0 6px var(--cs-bm-page); }
.cs-bm-box { ${ZK} border-radius: 20px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 10px; padding: 14px; position: relative; z-index: 1; }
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
.cs-bm-menu { ${JK} border: 1px solid var(--ui-stroke-secondary); border-radius: 14px; box-shadow: 0 18px 50px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; left: \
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
.cs-bm-shelf { --cs-bm-cap: 40px; align-items: flex-end; display: flex; gap: 40px; margin-bottom: calc(var(--cs-at-ground, ${XK}) - var(--cs-bm-cap) - var(--cs-bm-foot)); margin-top: auto; max-width: \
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
); border-radius: 6px; box-sizing: border-box; color: var(--ui-text-secondary); display: grid; font: 700 18px ${J}; justify-content: center; width: 84px; }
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
`;var Cw={id:"benchmark",label:"Benchmark",Page:kw,pad:"flush",css:[Ew,Nw,Sw,Kw],flag:"benchmark"};var qu=[vy,c0,KA,Cw];var Bw=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0}}),Rw=o(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var _K=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),$K=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),Mw=/^[a-z][a-z0-9-]*$/,eN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Is=o(e=>typeof e=="function","isFunction");function tN(e,t=Bw){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!Mw.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Is(l.Page)&&p.length>
0&&p.every(f=>f?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Tw(l,d,
_K,n,t,u).map(f=>({...f,owner:l.id}))),!Is(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let f of p){let g=`${d} (tab ${f?.id})`;(!Mw.test(f?.id??"")||h.
has(f.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Is(f?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(f?.id),i.push(...Tw(f??{},g,$K,n,t,u||f?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!eN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Is(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Is))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(tN,"pageProblems");function Tw(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Is(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(Tw,"describe");function nN(e,{events:t,slots:n}){let r=tN(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md, "Adding to the page"`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(nN,"wirePages");var Fu=nN(qu,{events:Hs,slots:Fp});bA(qu);var Pw=Fu.pages,Ow=o(e=>Pw.find(t=>t.id===e)??null,"pageById");function Iw(e,t=Pw){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(Iw,"visiblePages");var zu=[];function Dw(e){zu.forEach(t=>t()),zu=
[];for(let t of Fu.registers)t(e);for(let{name:t,fn:n}of Fu.listeners)zu.push(Hs.on(t,r=>n(r,e)))}o(Dw,"startPages");var wc=`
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
`;var Bo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],rN=["games","benchmark"],vc=Object.fromEntries(Bo.map(e=>[e.id,rN.includes(e.id)?"keep":"delete"])),Hu=o(
e=>Bo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Hi(e){return e?.route?.connectionId||I.activeConnectionId?.()||"local"}o(Hi,"connectionOf");function Yu(){try{return I.
state.profile?.get?.()??null}catch{return null}}o(Yu,"appProfile");var Li="resetDone",ju=["history","logs","games","benchmark","chats","settings","toolchain"],oN=6e5,Lu=o(e=>Bo.find(t=>t.id===e)?.label??
e,"label");function Uw(e,t={},n=Bo){let r={...e},s={};for(let{id:c}of Bo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(Uw,"settleChoices");function Vu(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...ju.filter(t).map(n=>({id:n,label:Lu(n)})),...t("profile")?[{id:"profile",label:Lu("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Vu,"resetSteps");
async function sN(e,t){if(typeof I.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await I.deleteProfile(e.route??we),cf(
t,e.route)}o(sN,"deleteStudioProfile");async function Wu(e,t,n={}){let r=await tn(e,nf,{part:t,...n},oN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Lu(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(Wu,"backendPart");function Gw(e){let t=We(e,Li);return t&&typeof t=="object"?t:null}o(Gw,"pendingReset");function Qu(e){Ee(
e,Li,null)}o(Qu,"forgetReset");function iN(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Hi(t)}o(iN,"sameInstall");async function qw({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Pe(),h=Vu(t),f=new Set,g=o(()=>Hu(d).filter(x=>!f.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},A=t.profile==="delete";for(let[x,w]of h.entries()){p(x);try{if(w.id!=="update"&&!f.has("profile")){let y=await fn(i);if(y.length)throw new Error(Ks(y,"reset hermretro"))}if(w.
id==="stop")await Wu(s,"stop",{parts:h.map(y=>y.id).filter(y=>ju.includes(y))});else if(ju.includes(w.id))b.deleted+=await Wu(s,w.id);else if(w.id==="profile")await sN(i,u),f.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===we&&(b.ambient="default"),l&&await Wu(l,"links");else if(l){let y=We(e,mn);if(y&&!iN(y,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let K=o(k=>Ee(e,mn,{at:Date.now(),error:k,connectionId:Hi(l),profile:l.profile}),"mark");Ee(e,Li,b),b.update=await Tl({install:l,resume:!!y,studio:A?null:i,busy:o(
()=>fn(A?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>K(null),"installed"),refused:o(()=>Ee(e,mn,null),"refused"),remember:o(k=>{Ee(e,mn,null),Ee(e,Lr,{...k,
from:c}),Ee(e,Li,{...b,update:{kind:"updated",restart:k.restart}})},"remember")}),b.update.kind==="partial"&&K(b.update.error??null)}}catch(y){b.failed={step:w.label,error:String(y?.message??y)},b.deleted+=
y?.removed??0,y?.partly&&(f.add(w.id),b.kept=g());break}w.id!=="stop"&&w.id!=="update"&&(f.add(w.id),b.kept=g())}return b.update&&Ee(e,Li,b),b}o(qw,"runReset");var Xu=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],Fw="reset",kc=o(e=>e.typed.trim().toLowerCase()===Fw,"typedReset");function aN(e,t){let n=t[e]??{},r=n.bytes>0?Ct(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(aN,"detail");function lN({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[aN(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(fm,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Xu,sizing:"equal",value:e.choices[n]})})]},n))})}o(lN,"Choose");function zw({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:Bo.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Ct(r[i].bytes):
"")})]},i))})]})}o(zw,"Column");function cN({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(zw,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(zw,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:Fw})]}),a(ta,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(cN,"Confirm");function dN({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(z,{name:"check",size:13}):n===e.step?a(z,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(dN,"Steps");function pN(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(pN,"versionLine");function uN({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Ct(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",pN(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(uN,"Done");function mN(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(z,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(lN,{reset:e});case"confirm":return a(cN,{reset:e});case"running":return a(dN,{
reset:e});default:return a(uN,{reset:e})}}o(mN,"body");function fN(e){let t=a(q,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(q,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(q,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(q,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(q,{disabled:!kc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(q,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(fN,"footer");var hN={running:"Resetting hermretro",done:"hermretro is reset"};function Ec({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(Pt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(Ot,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(xt,{children:a(
yt,{children:n?"The reset stopped":hN[e.phase]??"Factory reset hermretro"})}),mN(e),a(It,{className:"cs-rst-foot",children:fN(e)})]})})}o(Ec,"ResetDialog");var gN="No studio profile",bN="Not made by hermretro";async function Zu(e,t){let r=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).find(s=>Le(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Zu,"profileOn");async function Ww(e,t,n=[]){let s=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Le),
i=[...new Set([we,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Zu(l,e);if(c)try{let d=await tn(c,St,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(Ww,"\
statusOn");async function jw(e){let t;try{t=await tn(e,Hc,{},12e4)}catch(n){throw pe(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(jw,"readPlan");async function xN(){let e=Hi({route:null}),t=Yu(),n=await Ww(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===we?s:await Zu(we,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await jw(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let w=await Ww(e,t,[we]);if(!w)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=w,d=s,p=await jw(d)}let h=r.plugin?.installed_in??null,f=h?.linked?null:h?.profile??null,g=f?await Zu(f,e):null;if(f&&
!g)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await tn(g,Hc,{},12e4).then(w=>!!w?.ok,()=>!1):!1,A=c?null:u?bN:gN,x=!!h?.linked||h?.profile===
we;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:A,profile:A??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof I.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(xN,"readContext");
function Sc(e){let t=Te(),[n,r]=R(()=>{let w=Gw(e);return w?{phase:"done",summary:w}:{phase:"closed"}}),[s,i]=R(vc),[l,c]=R(!1),[d,p]=R(""),u=n.context??null,h=Hu(u?.parts),f=Uw(s,u?.locked,h);D(()=>{
if(n.phase!=="loading")return;let w=!0;return xN().then(y=>w&&r({phase:"choose",context:y}),y=>w&&r({phase:"failed",error:String(y?.message??y)})),()=>{w=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";D(()=>{if(!g||n.version)return;let w=n.summary?.install;w&&tn(w,St,{sync:!1},6e4).then(y=>y?.plugin?.version&&r(K=>({...K,version:y.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let w=Vu(f.choices);r(K=>({...K,phase:"running",steps:w,step:0})),sn(!0);let y;try{y=await qw({ctx:e,choices:f.choices,...u,onStep:o(K=>r(k=>({...k,step:K})),"onStep")})}finally{sn(!1),f.choices.toolchain===
"delete"&&t.resetQueries({queryKey:no})}r(K=>({...K,phase:"done",summary:y}))},"run"),A=o(()=>{n.phase!=="running"&&(Qu(e),i(vc),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let w=n.summary?.
here??n.context?.here,y=n.summary?.ambient??n.context?.ambient;if(w&&Hi({route:null})!==w||y&&Yu()!==y)throw new Error("Hermes is on another connection now.");await I.restartGateway()!==!1&&(Qu(e),await Ml())}catch(w){
I.notify({kind:"error",message:`The gateway did not restart: ${String(w?.message??w)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:f.choices,forced:f.forced,notes:f.notes,typed:d,type:p,
choose:o((w,y)=>{p(""),i(K=>({...K,[w]:y}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(vc).map(w=>[w,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(w=>({...w,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(w=>({...w,phase:"choose"}))},"back"),close:A,run:o(()=>{b()},"run"),canRestart:typeof I.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(Sc,"useReset");function Lw({ctx:e}){let t=Sc(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:wc}),a(gu,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(cm,{title:"Factory reset",action:a(q,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Ec,{reset:t})]})}o(Lw,"SettingsPage");var Hw=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASsAAAFUCAYAAAB80BqgAACvQUlEQVR4nO39245lS3bm+YVHxN55TmaSTCaTWaoSUI8gQPfq","ggqtrlapBaEBPYAE6CWoC/Vj9AsIaEGFLqABAf0M6vu6KECiwEoeM5knMjN37HBhOP3\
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
"");var Yw=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Ju={hermes:Yw,cart:Hw};function Vw({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[j,"games",r,s],d=JSON.stringify(c),[p,u]=R(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(k=>({enabled:e&&k,refetchInterval:k?3e4:!1,refetchOnWindowFocus:k,staleTime:2e3,retry:!1}),"rules"),f=ye({...h(t),queryKey:[...c,"catalog"],queryFn:o(k=>i(k,E=>$c(E,{catalog:!0})),"query\
Fn")}),g=ye({...h(n&&!t),queryKey:c,queryFn:o(k=>i(k,$c),"queryFn"),placeholderData:o(()=>f.data,"placeholderData")}),b=!f.data&&g.data?{...f,data:g.data}:f,A=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??f.data)?.demo,w={...na,...x&&typeof x=="object"?x:{},id:Et},y=p?.scope===d&&p.id===l?f.data?.games.find(k=>k.id===l):null;return{games:g,demo:w,gameList:A,shelf:t?b:g,catalogPick:y,seedPlay:o(
k=>u({id:k,scope:d}),"seedPlay")}}o(Vw,"useGamesShelf");var Qw=o(e=>[An[1],no[1]].includes(e.queryKey[1]),"backendQuery");async function Xw(e,t,n){if(!n())return;let r=Pe(),s=lf({rescan:!0}),i=o(()=>lt()===s,"current");if(await e.invalidateQueries({queryKey:[
j],predicate:Qw,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&yn(r,c.route,
d)&&Jc(r,c),"routeCurrent");e.prefetchQuery(_c(l.data)),Xg(e,c,p)}e.invalidateQueries({queryKey:[j],predicate:o(c=>!Qw(c)&&c.queryKey[1]!=="player","predicate")})}}o(Xw,"refreshStudio");function Zw(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(Zw,"shrinkFrame");function Jw({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=R(null),p=G(null),u=G(new Set),h=Te();return ge(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let f=p.current,g=0,b,A=o(y=>y===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async y=>{
if(!A(y))return;let K=await i(),k=A(y)?await Zw(K):"";if(A(y)){if(!k){f.attempts+=1,w();return}u.current.add(r);try{await wt(Jm,{id:r,png:k}),h.invalidateQueries({queryKey:[j,"games"]})}catch(E){console.
warn("[hermretro] title screen not saved:",pe(E).message)}}},"capture"),w=o(()=>{let y=++g;b?.(),A(y)&&f.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(y)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",w),w(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",w)}},[e,t,n,r,c,s,h,i]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
Jw,"useTitleScreen");var yN=he(null),Nc="emulatorGame";function _w(e){let t=We(e,Nc);return typeof t=="string"&&t?t:null}o(_w,"pickedGame");function $w({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=G(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ge(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o($w,"useMountedGame");function Yi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Yi,"playerBackend");var Kc=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function ev({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Te(),l=G(null),c=G(!1),d=G(null),p=Pe(),u=lt().selection,h=Yi(p,u),f=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&yn(p,h.route,f),A=g||e==="checking",x=l.current,w=x&&yn(x.owner,x.route,x.revision),
y=w&&x.key===h.key,K=y||w&&x.owner===p&&x.connection===h.connection&&!!x.route!=!!h.route,k=w&&(A&&x.owner===p||(u?.route?y:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
E=b?{...h,owner:p,revision:f,frameKey:K?x.frameKey:JSON.stringify([h.key,f]),token:y?x.token:{}}:(A||e==="failed")&&k?x:null,N=b;ge(()=>(l.current=E,c.current=N,()=>{c.current=!1}),[E,N]);let B=$($t),
M=B==="page",v=G(null),S=$(s?.mountedGame??yN),P=!N&&!!(E&&M&&v.current),C=!N&&!!(E&&r==="build"&&s&&(S||d.current===s));ge(()=>{d.current=C?s:null},[C,s]);let T=o(()=>!!(E&&p===Pe()&&l.current?.token===
E.token&&yn(E.owner,E.route,E.revision)),"stillCurrent"),O=o(()=>Yi(p,lt().selection).key===E.key,"onServingBackend"),U=o(()=>c.current&&T()&&t()&&O(),"canUseBackend"),F=o(()=>{if(!T()||!Kc(E,l.current))
return!1;let Y=I.state.focusedSessionId.get()??null,L=i.getQueryData([...An,Y,p.profile,p.connectionId]);return L?.routeVisit!==p.stamp||Kc(E,Yi(p,L.doctorTarget))},"metadataCurrent");return{liveOwner:B,
pageLive:M,frameRef:v,buildFrame:S,retainingEmulator:P,retainingBuild:C,canUseBackend:U,actionsReady:N,canMovePlayer:o(()=>F()&&Kc(E,Yi(p,lt().selection)),"canMovePlayer"),readMetadata:o((Y,L)=>Ls(Y,F,
()=>L((ce,X)=>{let _=Yi(p,lt().selection),oe=Kc(E,_)?_.route:E.route;return oe?I.requestProfile(oe,ce,X):I.request(ce,X)})),"readMetadata"),canHandoff:!!(E&&h.key===E.key),playerTarget:E?.frameKey??"n\
ull",gamesProfile:E?.viaProfile??null,metadataScope:E?.key??null}}o(ev,"usePlayerContinuity");function tv({open:e,onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(z,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(tv,"SettingsButton");var nv={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function rv({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=nv[n]??nv.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(z,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(rv,"UpdateChip");function ov({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=G(null);return D(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),m("header",{className:"cs-top",children:[m("\
div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(At,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:m("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(z,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:h})=>m("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,h?a(h,{nav:t}):null]},p))}),m("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:m("span",{children:[a(z,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(rv,{update:l}):null,a(tv,{onToggle:s.toggle,open:s.open})]})]})}o(ov,
"StudioNav");function sv({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:m(q,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(z,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Ge,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Ge,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(ht,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:pe(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=pe(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(ht,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(q,{onClick:o(()=>I.navigate(Do),"onClic\
k"),size:"sm",variant:"default",children:[a(z,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Gg,{command:xm})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(sv,"NotRunning");var av="background",Cc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],iv=he(null);function AN(e){let t=We(e,av);return Cc.some(n=>n.id===t)?t:Cc[0].id}o(AN,"storedLook");function Bc(e){
let t=$(iv)??AN(e),n=be(r=>{e.storage.set(av,r),iv.set(r)},[]);return[t,n]}o(Bc,"useLook");var Rc=new Map(rc.map(e=>[e.id,e]));function wN(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let f=new Set(r.querySelectorAll(l));for(let g of d)f.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of f)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(f=>f.matches?.(l)||f.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(f=>{f.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(wN,"browserEnv");function lv({background:e,shown:t}){let n=G(null);return ge(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:wN(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(lv,"BackgroundSlot");var vN=1230;function cv({id:e}){let t=G(null),[n,r]=R(0);return ge(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/vN),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(lv,{background:Rc.get(e),shown:!0})})})}o(cv,"BackgroundPreview");function dv({ctx:e}){let[t]=Bc(e),[n,r]=R(Up),s=t==="blank"?null:n,[i,l]=R([]);ge(()=>{
let d=o(()=>r(Up()),"update");return d(),Kx(d)},[]),s&&!Rc.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&Rc.has(s)&&!i.includes(s)?[...i,s]:i;
return ge(()=>{c!==i&&l(c)}),c.map(d=>a(lv,{background:Rc.get(d),shown:d===s},d))}o(dv,"BackgroundLayer");var kN=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Vi({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(Vi,"row");function ut({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Vi({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(ut,"choiceR\
ow");function Qi({on:e,set:t,...n}){return ut({...n,choices:kN,current:e,choose:t})}o(Qi,"toggleRow");function Xe({run:e,...t}){return{...Vi(t),open:e??null}}o(Xe,"actionRow");function Qr({screen:e,...t}){
return{...Vi(t),screen:e}}o(Qr,"screenRow");function hn(e){return Vi(e)}o(hn,"infoRow");function Ds({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?ut(
{...c,choices:s,current:i,choose:l}):{};return{...Vi(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Ds,"itemRow");function Gn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Te(),d=i?.[t],p=o(async u=>{let h=await De(ef,{key:t,value:u}).catch(f=>({ok:!1,error:Ve(f,"change this sett\
ing")}));if(!h?.ok){I.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,f=>f&&{...f,...h.settings}),c.invalidateQueries({queryKey:An})},"set");return r?
Qi({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?hn({id:t,label:n,gap:s}):Qi({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(Gn,"useHermesSetting");function EN(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(EN,"shown");function SN({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Es[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(SN,"action");function KN({studio:e}){let t=Gn({studio:e,setting:"hardware_enabled",label:Ss.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>Xe({id:s.id,label:Ss[s.id],...EN(s),run:SN({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(KN,"useSetupRows");var pv={
title:"Set up",useRows:KN};function NN({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[Gn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),Qr({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:pv})]}}o(NN,"useChromaticRows");var uv={id:"chromatic",label:"Chromatic",useRows:NN};function CN({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=ts(e),l=r.flatMap(c=>c.models.map(d=>Ds({id:`${c.slug}:${d}`,label:Jo(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(CN,"useModelRows");var mv={title:"Model",useRows:CN};var BN=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function RN(e){let t=Nr(e)?[]:Cr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Br("")},...t]}o(RN,"efforts");function MN({ctx:e,studio:t}){
let[n,r]=Al(),s=ts(e),i=Gn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[ut({id:"start",label:"Start with",choices:BN,current:n,choose:r}),Qr({id:"mod\
el",label:"Model",value:s.pick.model?Jo(s.pick.model):"",screen:mv}),s.effortOpen?ut({id:"effort",label:"Effort",choices:RN(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):hn({id:"effor\
t",label:"Effort"}),s.fastOffered&&Qi({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(MN,"useGameRows");var fv={id:"game",label:"Game",useRows:MN};function TN({studio:e}){let t=!!e.status?.env_flags?.includes("benchmark");return{rows:[Gn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t})]}}o(TN,"useLabsRows");var hv={id:"labs",
label:"Labs",useRows:TN};function PN({ctx:e}){let[t,n]=Bc(e);return{rows:[ut({id:"background",label:"Background",choices:Cc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(cv,{id:t},t)})}}o(PN,"useLookRows");var gv={id:"look",label:"Look",useRows:PN};var ON=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],IN=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],DN=Tn.map(e=>({id:e,label:ds(e)}));async function UN(e){let t=await wt(rf).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){I.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Rn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(UN,"openSkinsFolder");function GN({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(GN,"SkinArt");function qN({ctx:e,studio:t}){let[n,r]=ps(e),s=ye({queryKey:[j,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(Hn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=ul(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[ut({id:"view",label:"View",choices:ON,current:n.view,choose:o(d=>r({view:d}),"choose")}),ut({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),ut({id:"scale",label:"Scale",choices:DN,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),ut({id:"panel",label:"Playtest panel",choices:IN,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),Xe({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{UN(e)},"run")})],beside:a(GN,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(qN,"usePlayerRows");var bv={id:"player",label:"Player",useRows:qN};function Us({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=G(null);D(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?m("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Us,"OptionsDialog");function xv({request:e,ready:t}){let[n,r]=R("");return D(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(xv,"useImageProvider");function Gs(e){D(()=>{e&&I.notify({kind:"error",message:e})},[e])}o(Gs,"useNotifyError");var Mc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function zN(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>I.navigate(ra),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Dn(t))return Xe({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=Mc.find(d=>d.id===n.routes[t.id])??Mc[0];return Ds(
{...l,value:c.label,verb:c.label,choose:c===Mc[0]?s:i,choices:Mc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?Xe({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?Xe({...l,value:"Sign in",run:i}):Xe(l)}o(zN,"otherRow");function FN({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:Ul(l)}));return[hn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),ut({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(FN,"chosenRows");function WN({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Us,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(Dl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(WN,"KeyDialog");function jN(){let e=Hr({checks:!1}),[t,n]=R({}),r=G(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=Gl(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(h=>({...h,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Gs(e.error||l.error),
l.rows?{rows:[...FN(l),...l.others.map((p,u)=>zN(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(WN,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?Xe({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):hn({id:"finding",label:"Finding image providers…"})]}}o(jN,"useImagesRows");var yv={title:"Images",useRows:jN};function LN(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Ds({id:t.provider,label:t.label,value:r?`Added · ${cu(n)}`:cu(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(LN,"providerRow");function HN(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return ut({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(HN,"\
modelRow");function YN(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&Xe({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),Xe({id:"import",label:zl(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&Xe({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(YN,"act\
ionRows");function VN({back:e}){let t=Hr({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=Fl({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return Gs(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>LN(s,i)),s.opts.length>0&&HN(s),...YN(s)]}:{rows:[t.error||s.error?Xe({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):hn({id:"find\
ing",label:"Finding providers…"})]}}o(VN,"useProvidersRows");var Av={title:"Providers",useRows:VN};var QN=["loading","choose","confirm"];function XN({reset:e}){let t=o(()=>kc(e)&&e.run(),"go");return a(Us,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!kc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(XN,"TypeReset");
function ZN({studio:e,back:t}){let{reset:n}=e,r=G(n),s=G(!1);return r.current=n,D(()=>(n.phase==="closed"&&n.open(),()=>QN.includes(r.current.phase)&&r.current.close()),[]),D(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>ut({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Xu,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),Xe({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Xe({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(XN,{reset:n})}}o(ZN,"useResetRows");var wv={title:"Reset",useRows:ZN};function JN({removal:e}){return a(Us,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:fu})})}o(JN,"RemoveDialog");function _N({studio:e}){let t=Hr({checks:!1}),n=G(null),r=hu({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=xv({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Gs(
t.error),{rows:[Gn({studio:e,setting:"auto_update",label:"Auto update"}),hn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&Qr({id:"providers",label:"Model providers",gap:!0,screen:Av}),
l&&Qr({id:"images",label:"Image generation",value:c,screen:yv}),Xe({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),Cs(s)&&Xe({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&Xe({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),Qr({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:wv})],dialog:r.state==="confirm"&&a(JN,{removal:r})}}o(_N,"useStudioRows");var vv={id:"studio",label:"Studio",
useRows:_N};var kv=[fv,bv,gv,uv,vv,hv];var $N=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Sv(e,t=!1,n=!1){return $N.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(Sv,"footHints");function eC({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(eC,"Value");var Ev=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Kv({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=G(
null);return ge(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Ev(["Enter"," "]),onKeyUp:c===
t?void 0:Ev([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(eC,{row:l})]},l.id)])})}o(Kv,"OptionRows");var Tc=-1;function tC(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(tC,"nextTab");function nC({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:f,onHover:g,onLeave:b}){let{rows:A,beside:x,below:w,dialog:y,start:K=0}=e.useRows({ctx:t,studio:n,back:u}),k=A.filter(Boolean).map((S,P)=>{let C=S.screen?()=>h(S.screen):S.open,T=S.change&&
(O=>{B(P),S.change(O)});return{...S,change:T,open:C&&(()=>{B(P),C(),f()})}}),E=p?s:s==null?K:Math.max(0,k.findIndex(S=>S.id===s)),N=k[E],B=o(S=>{i(p?S:k[S]?.id),c(!0)},"point"),M=o(S=>Math.max(p?Tc:0,
Math.min(k.length-1,E+S)),"next"),v=o(S=>M(S)!==E&&B(M(S)),"move");return d.current=(S,P)=>{if(S==="Escape")u();else if(l)if(S==="ArrowUp")v(-1);else if(S==="ArrowDown")v(1);else if(S==="ArrowLeft"||S===
"ArrowRight"){let C=S==="ArrowLeft"?-1:1;E===Tc?p(C):N?.change?.(C)}else if(S==="Enter"&&P)(N?.pick??N?.open)?.();else return!1;else return S==="ArrowUp"||S==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!y||void 0,children:[r,m("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(Kv,{at:l?E:null,onHover:o((S,P)=>{B(S),g(P)},"onHover"),onLeave:o(
S=>{c(!1),b(S)},"onLeave"),onPoint:B,rows:k}),x&&a("div",{className:"cs-opt-aside",children:x}),w]}),a("div",{className:"cs-opt-foot",children:Sv(k,!!p,!l).map(([S,P])=>m("span",{children:[a("kbd",{children:S}),
P]},P))})]},"main"),y&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(S=>S.stopPropagation(),"onKeyDown"),children:y},"dialog")]}o(nC,"OptionsBody");function rC({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(rC,"Title");function Nv({ctx:e,studio:t,
onClose:n,tabs:r=kv}){let[s,i]=R(r[0].id),[l,c]=R(0),[{screens:d,lit:p},u]=R({screens:[],lit:!1}),h=G(null),f=G(null),g=G(!1),b=G(!1),A=G(null),x=r.find(v=>v.id===s),w=d.at(-1);D(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let y=o((v,S)=>{i(v),c(S),K(!1)},"pick"),K=o(v=>u(S=>({...S,lit:v})),"setLit"),k=o(v=>u(S=>({...S,screens:v(S.screens)})),"setScreens"),E=o(v=>{let S=!g.current;u(P=>{let C=v(
P.screens);return C===P.screens?P:{screens:C,lit:S}})},"turn"),N=o(v=>{y(v,Tc),h.current?.focus?.({preventScroll:!0})},"switchTab"),B=w?{at:w.at,onBack:o(()=>E(v=>v.at(-1)?.key===w.key?v.slice(0,-1):v),
"onBack"),setAt:o(v=>k(S=>[...S.slice(0,-1),{...S.at(-1),at:v}]),"setAt"),view:w}:{at:l,onBack:n,onTab:o(v=>N(tC(r,s,v)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:m("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(v=>{g.current=v.detail>0},"onClickCapture"),onFocus:o(v=>{A.current=b.current?v.target:null},"onFocus"),onKeyDown:o(v=>{g.current=!1,b.current=
!1,!(v.metaKey||v.ctrlKey||v.altKey||v.shiftKey)&&f.current?.(v.key,v.target===v.currentTarget)&&(K(!0),v.preventDefault(),v.stopPropagation(),v.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(rC,{screens:d}),a(nC,{...B,bar:w?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===Tc?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(v=>a("button",{"aria-selected":v.id===s,onClick:o(()=>y(v.id,0),"onClick"),role:"tab",type:"button",children:v.label},v.id))}),ctx:e,
keys:f,lit:p,onHover:o(v=>{let S=h.current?.querySelector("button:focus");S&&!v.contains(S)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(v=>{let S=v.ownerDocument.activeElement;S===A.current&&
v.contains(S)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(v=>E(S=>[...S,{...v,at:null,key:Symbol(v.title)}]),"onOpen"),setLit:K,
studio:t},w?d.map(v=>v.title).join("/"):s)]})})}o(Nv,"OptionsMenu");function oC(e,t){let n=We(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(oC,"storedTab");function sC({page:e,shell:t}){let[n,r]=R(()=>oC(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Ee(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(sC,"TabbedPage");function Cv({page:e,shell:t}){return Array.isArray(e.tabs)?a(sC,{page:e,shell:t}):a(e.Page,{shell:t})}
o(Cv,"PageView");function Bv({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Te();D(()=>zo("games.removed",l=>{let c={queryKey:[j,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[j,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(Bv,"useRemovedGames");var iC=[["new","New"],["fixed","Fixed"]];function aC({release:e,dated:t}){let n=iC.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(aC,
"Release");function Xi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(aC,{dated:t.length>1,release:n},n.version))}):null}o(
Xi,"ReleaseNotes");function qn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,a(z,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(z,{name:"close",size:16})}):null]})}o(qn,"UpdateHead");var zn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),ur=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Zi({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(z,{name:"clock",size:13}),e]}):null}o(Zi,"WaitLine");function Pc({
update:e}){return e.queued?a(q,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(q,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Pc,"UpdateButton");function Rv({update:e}){let t=G(null),{card:n,later:r}=e,s=G(r);return s.current=r,D(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(qn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Xi,{releases:e.notes},"n"),a(Zi,{text:e.blocked},"w"),a(zn,{children:[a(q,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(ur,{},"fill"),a(Pc,{update:e},"go")]},"f")]})}):
null}o(Rv,"UpdateCard");function lC({step:e,waiting:t}){let n=t?.length?Bl.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):Bl;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(z,{name:"check",size:13}):s===e?a(z,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(lC,"Steps");function cC({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(cC,"Findings");var Oc=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function dC(e,t){let n={from:e.version,to:e.latest},r=a(q,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(qn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Bl.length*100}%`}})},"bar"),a(lC,{step:e.step,waiting:e.waiting},"s"),a(zn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(qn,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[Oc(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(cC,{review:e.review},"f"):null]},"b"),a(zn,{children:[a(q,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(ur,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(qn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Oc(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
zn,{children:[r,a(ur,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(qn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Oc(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Zi,{text:e.blocked},"w"),a(zn,{children:[r,a(ur,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(qn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Oc(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(zn,{children:[a(ur,{},"fill"),a(q,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(qn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Xi,{releases:e.
installedNotes},"n"),a(zn,{children:[m("span",{className:"cs-upd-ok",children:[a(z,{name:"check",size:13}),"Ready to use"]},"ok"),a(ur,{},"fill"),a(q,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(qn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Xi,{releases:e.notes},"n"),e.notes.length?null:m(q,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(z,{name:"link-external",size:12})]},"new"),a(Zi,{text:e.blocked},"w"),a(zn,{children:[a(q,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(ur,{},"fill"),a(Pc,{update:e},"go")]},"f")]}}o(dC,"content");var pC='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Mv({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=G(null),c=t&&!(n==="idle"&&!e.ready);return D(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(pC)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let f=p();if(!f.length){h.preventDefault();return}let g=f.indexOf(document.activeElement),b=h.shiftKey?
g<=0?f.length-1:g-1:g===-1||g===f.length-1?0:g+1;h.preventDefault(),f[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),D(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:dC(e,s?i:null)})}):null}o(Mv,"UpdateDialog");function Tv({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=G(null),[f,g]=R(0);return D(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,sn(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[j,"status"];let A=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(A.result)?[j]:null}catch{h.current=null}finally{l.current=!1,sn(!1),g(A=>A+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),f}o(Tv,"useMaintenance");function Pv(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Pv,"parts");function Ov(e,t){let[n,r]=[Pv(e),Pv(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(Ov,"isNewer");function _u(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Ov(r.version,t)&&(!n||!Ov(r.version,n)))}o(_u,"releasesBetween");var Ic=30*6e4,uC=15*6e4,mC=5e3,fC=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Iv="updateLater";function $u(e){let t=We(e,mn);return t&&typeof t=="\
object"?t:null}o($u,"pendingUpdate");function hC(e){let t=We(e,Lr);return t&&Ee(e,Lr,null),t&&Date.now()-Number(t.at??0)<uC?t:null}o(hC,"takeMarker");function gC(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(gC,"queuedSentence");var em={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Dv({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Te(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=ye({queryKey:[j,"plugin-update",p],queryFn:o(async()=>{let ae=await au(
d);return ae?{target:ae,row:U0(await tn(ae,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:Ic,staleTime:Ic/2,refetchOnWindowFocus:!1,retry:!1}),
f=ye({queryKey:[j,"releases"],queryFn:o(async()=>(await Dt(tf,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:Ic,staleTime:Ic/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=R(()=>{let ae=hC(e);if(ae)
return{phase:ae.restart?"restart":"done",step:0,announce:!!ae.restart,restartFor:"hermes",from:ae.from??null};let Z=$u(e);return Z?{phase:"partial",step:0,error:Z.error??null}:{phase:"idle",step:0}}),
[A,x]=R(()=>g.phase==="done"),[w,y]=R(()=>We(e,Iv)),K=!!t.data?.restart_needed,k=G(!1),E=G({tried:!1,after:-1}),N=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);D(()=>{g.announce&&I.notify(
{kind:"warning",message:`hermretro was updated. ${em.hermes} to finish loading it.`})},[]);let B=h.data?.row??null,M=h.data?.target??null,v=f.data?.ok?f.data.releases:[],S=_u(v,u),P=S[0]?.version??null,
C=!!M&&(B?.update_available===!0||S.length>0&&!!B&&!B.pinned_sha),T=B?.update_target??null,O=!!(w&&(P&&w.version===P||T&&w.target===T||!P&&!T&&w.version===null)),U=n&&K&&!!d&&!d.linked,F=ye({queryKey:[
j,"update-busy"],queryFn:o(async()=>fn(await Rl(N)),"queryFn"),enabled:n&&(C&&g.phase==="idle"||g.phase==="partial"||U),refetchInterval:mC,retry:!1}),V=g.raced&&(F.dataUpdatedAt??0)>g.racedAt,W=!V&&g.
raced||(Array.isArray(F.data)?F.data:[]);D(()=>{V&&b(ae=>({...ae,raced:void 0,racedAt:void 0}))},[V]);let Y=o(ae=>r?fC(ae):s||(W.length?Ks(W,ae):null),"blockedFor"),L=Y("update"),ce=Tv({maintain:l,running:n,
ready:C,revision:T??P,blocked:L,busy:k,phase:g.phase,enabled:!K&&t.data?.auto_update&&!d?.linked&&!B?.pinned_sha&&Array.isArray(F.data),sampledAt:F.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),X=o(
()=>{let ae={version:P,target:T};y(ae),Ee(e,Iv,ae)},"later"),_=o(async(ae={})=>{if(k.current||!M)return;if(x(!0),L){s||b(Se=>({...Se,queued:ae}));return}k.current=!0,sn(!0),b({phase:"updating",step:0});
let Z=!!$u(e),ee;try{let Se=null;try{Se=await Rl(N)}catch(te){ee={kind:"failed",error:`Could not reach the hermretro profile (${String(te?.message??te)})`}}ee??=await Tl({install:M,studio:Se,options:ae,
resume:Z,busy:o(()=>fn(Se),"busy"),confirmInstallIdle:i,onStep:o(te=>b(qe=>({...qe,step:te})),"onStep"),onWaiting:o(te=>b(qe=>({...qe,waiting:te})),"onWaiting"),installed:o(()=>Ee(e,mn,{at:Date.now(),
error:null}),"installed"),refused:o(()=>Ee(e,mn,null),"refused"),remember:o(te=>{Ee(e,mn,null),Ee(e,Lr,{...te,from:u})},"remember")})}finally{k.current=!1,sn(!1)}c.invalidateQueries({queryKey:[j]}),ee.
kind==="partial"||$u(e)&&["failed","blocked"].includes(ee.kind)?(Ee(e,mn,{at:Date.now(),error:ee.error??null}),b({phase:"partial",step:0,error:ee.error??null})):ee.kind==="updated"?b({phase:ee.restart||
!ee.pageRefreshed?"restart":"done",step:2,restartFor:ee.restart?"hermes":"app",from:u}):ee.kind==="current"?(b({phase:"idle",step:0}),x(!1),X(),I.notify({kind:"success",message:"hermretro is already u\
p to date."})):ee.kind==="busy"?b(Se=>({phase:Z?"partial":"idle",step:0,error:Z?Se.error??null:null,queued:Z?!1:ae,raced:ee.chats,racedAt:F.dataUpdatedAt??0})):ee.kind==="review"?b({phase:"review",step:0,
review:ee}):b({phase:"failed",step:0,error:ee.error})},"start"),oe=o(async()=>{if(k.current)return;k.current=!0,sn(!0),b({phase:"updating",step:1});let ae;try{let Z=null;try{let de=Pe();Z=await Rl(N)??
{...de.discovery.selection,owner:de}}catch(de){ae={kind:"failed",error:`Could not reach the hermretro profile (${String(de?.message??de)})`}}let ee=await au(d);!ae&&!ee&&p&&p!==we&&(ae={kind:"failed",
error:`Could not reach the ${p} profile, where hermretro is installed`}),ae??=await Pl({install:ee,studio:Z,busy:o(()=>fn(Z),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Ee(e,Lr,{result:"updated",restart:!1,
at:Date.now(),from:u}),"loadedNow")})}finally{k.current=!1,sn(!1)}(ae.kind!=="reloaded"||!ae.pageRefreshed)&&Ee(e,Lr,null),ae.kind==="busy"?(E.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):
ae.kind==="failed"?b({phase:"partial",step:0,error:ae.error,reloadOnly:!0}):b({phase:ae.kind==="reloaded"&&ae.pageRefreshed?"done":"restart",step:2,restartFor:ae.kind==="restart"?"hermes":"app",from:u}),
c.invalidateQueries({queryKey:[j]})},"reload"),Ne=U&&["idle","failed"].includes(g.phase)&&Array.isArray(F.data)&&(F.dataUpdatedAt??0)>E.current.after&&!Y("reload");D(()=>{K||(E.current={tried:!1,after:-1})},
[K]),D(()=>{Ne&&!E.current.tried&&!k.current&&(E.current={...E.current,tried:!0},oe())},[Ne,ce]),D(()=>{g.queued&&g.phase==="idle"&&!L&&!k.current&&_(g.queued)},[g.queued,g.phase,L]);let se=g.phase,Ie=o(
()=>b(ae=>ae.phase==="done"?{phase:"idle",step:0}:ae),"finished");return{visible:se!=="idle"||C,ready:C,card:C&&se==="idle"&&!g.queued&&!A&&!O,checked:!!B,linked:!!d?.linked,phase:se,step:g.step,blocked:g.
queued&&L&&!s?gC(W,r):L,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:P,notes:S,installedNotes:g.from?_u(v,g.from,u):v.filter(ae=>ae.
version===u),restartAdvice:em[g.restartFor]??em.hermes,open:A,setOpen:o(ae=>{x(ae),ae||Ie()},"setOpen"),start:o(()=>{_()},"start"),finish:o(()=>{g.reloadOnly?oe():_()},"finish"),agree:o(()=>{_(g.review?.
retry??{})},"agree"),cancel:o(()=>{b({phase:"idle",step:0}),x(!1)},"cancel"),later:X,whatsNew:o(()=>{e.os?.openExternal?.(rs.releases)},"whatsNew"),openPlugins:o(()=>I.navigate(Do),"openPlugins")}}o(Dv,
"usePluginUpdate");var bC=["failed","running","done"];function Uv({reset:e}){return bC.includes(e.phase)&&[a("style",{children:wc},"style"),a(Ec,{reset:e},"dialog")]}o(Uv,"ResetRun");function tm(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?ml():null}}o(tm,"pageVisit");function Gv({ctx:e}){let[t,n]=R({fast:!0,pollDoctor:!1}),
r=pu(),s=yf({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(hi.Provider,{value:s.backend==="ok",children:a(fa.Provider,{value:s.canOpenPlayer,children:a(xC,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(Gv,"StudioPage");function xC({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Te(),[i,l]=Ci(e),[{page:c,buildSelection:d,buildPending:p,buildPlayer:u,visit:h},f]=R(()=>{let ie=We(e,"pa\
ge","build");return tm(Ow(ie)?ie:"build",0)}),g=be(ie=>{f(ze=>ze.page==="build"&&ze.visit===h?ie(ze):ze)},[h]),b=be(ie=>{g(ze=>ze.buildSelection===ie?ze:{...ze,buildSelection:ie})},[g]),A=o(ie=>{g(ze=>({
...ze,buildPending:ie(ze.buildPending)}))},"changeBuildPending"),{backend:x,canOpenPlayer:w,doctor:y,gateway:K,isCurrentGateway:k,status:E,statusKey:N}=t,B=E.isFetching||y.isFetching,M=x==="ok",v=Bi({
backend:x,doctor:y,memory:i,status:E}),S=M?E.data.via_profile??null:null;M&&(lt().ambientStudio=!S&&!!E.data.profile?.is_studio);let P=G(null);(P.current===null||E.data&&!E.isFetching)&&(P.current=Rw(
E.data));let C=Iw(P.current),T=C.find(ie=>ie.id===c)??C[0],O=T.id;M&&O!==c&&f(ie=>ie.page===c?tm(O,ie.visit+1):ie);let U=!!E.data?.hardware_enabled,F=M&&(!!y.data||y.isError),V=r.state!=="ready"&&!r.reconciling,
W=v.find(ie=>ie.id==="toolchain"),Y=M&&W?.state==="todo",L=r.state==="ready"&&M,ce=ou({ctx:e,enabled:L,polling:L&&Y}),X=ce.data?.install?.state??null,_=!!ce.data?.install?.elsewhere,oe=Dv({ctx:e,installing:ce.
starting||ce.busy,installError:ce.updateBlock,confirmInstallIdle:ce.confirmIdle,maintain:r.request,running:L,status:E}),Ne=G(_),se=ce.data?.install?.finished_at??null,Ie=L&&X==="done"?`${ce.data?.install?.
run_id??""}@${se??""}`:null,ae=G(null),Z=G({fetching:!1,at:0,answerAt:0});D(()=>{let ie=Z.current;y.isFetching&&!ie.fetching?ie.at=Date.now():!y.isFetching&&ie.fetching&&(ie.answerAt=ie.at),ie.fetching=
!!y.isFetching},[y.isFetching]),D(()=>{let ie=Ne.current;Ne.current=_,L&&ie&&!_&&y.refetch?.()},[_,L]),D(()=>{if(!Ie||ae.current===Ie)return;let ie=Number(se)*1e3||0,ze=Z.current,rn=ze.answerAt||Math.
max(y.dataUpdatedAt??0,y.errorUpdatedAt??0),Yv=y.isFetching?ze.at>=ie:!!(y.data||y.isError)&&rn>=ie;ae.current=Ie,(!ie||!Yv)&&y.refetch?.()},[Ie,y.isFetching]),D(()=>{let ie=W&&W.state!=="done"&&W.state!==
"checking",ze={fast:!!ie,pollDoctor:!!ie&&_};n(rn=>rn.fast===ze.fast&&rn.pollDoctor===ze.pollDoctor?rn:ze)},[W?.state,_]);let ee=o((ie,ze=null)=>{C.some(rn=>rn.id===ie)&&(f(rn=>ie===rn.page&&ze===null?
rn:tm(ie,rn.visit+1,ze)),Ee(e,"page",ie))},"go"),de=G(ee);de.current=ee,D(()=>Af((ie,ze)=>de.current(ie,ze)),[]),D(()=>{r.state==="arrival"&&de.current("build","new")},[r.state]);let Se=o(()=>Xw(s,E,k),
"refresh"),te=o(()=>{l({hardwareWanted:!0}),I.navigate(Io)},"setUpDevice"),{liveOwner:qe,pageLive:ue,frameRef:Re,buildFrame:Me,playerTarget:xe,gamesProfile:mt,metadataScope:ot,readMetadata:Tt,retainingEmulator:bt,
retainingBuild:gn,actionsReady:Oe,canUseBackend:Ye,canHandoff:Ze,canMovePlayer:Xr}=ev({backend:x,canOpenPlayer:w,status:E,page:O,buildPlayer:u}),Je=O==="emulator",[nn,jt]=R(!1),Zr=String($(pa).id),Jr=Sc(
e),Lt=su({canUseBackend:Ye,ready:Oe,scope:ot,onSignedIn:Se}),bn=uu(e,mu,ga(E.data?.doctorTarget?.route??null,w)),[nt,Fn]=R(()=>({id:_w(e),reload:0})),[_e,mr]=R(!1),[_r,Ro]=R(null),[fr,$r]=R(!1),qt=!!(nt.
id&&nt.id!==Et),hr=Oe&&qt,st=ye({queryKey:[j,"gameBuildStatus",mt,nt.id,ot],queryFn:o(ie=>Tt(ie,ze=>Hl(ze,nt.id)),"queryFn"),enabled:hr,refetchInterval:hr&&Je&&ue?5e3:!1,refetchOnWindowFocus:Je&&ue,retry:!1}),
ne=st.data?.game,{games:H,shelf:me,demo:ke,gameList:Ce,catalogPick:He,seedPlay:Wn}=Vw({enabled:Oe,showingGames:O==="games",usingShelf:O==="games"||O==="build"||nn,gamesProfile:mt,metadataScope:ot,readMetadata:Tt,
selectedId:nt.id});Bv({emulator:bt?nt.id:null,inline:gn?Me:null,refetchBuild:st.refetch,refetchShelf:H.refetch,isCurrentGateway:k});let Mo=me.isError?Ve(me.error,"list your games"):null,Ht=Ce.find(ie=>ie.
id===nt.id),Ji=st.data?.code==="NO_GAME"&&!st.isFetching&&!st.isError,Dc=qt&&(M||bt)&&Ji,_i=Dc||nt.id===Et||!nt.id?ke:ne?{...He??Ht,...ne}:He??Ht??null,kt=$w({frameRef:ue?Re:null,target:xe,profile:mt,
selection:nt,game:_i}),nm=kt?null:st.isError?Ve(st.error,"read the game build"):Mo;D(()=>{Dc&&(Fn(ie=>({id:null,reload:ie.reload})),Ee(e,Nc,null))},[Dc,nt.id]),D(()=>{Je&&kt&&mr(!0)},[Je,kt?.id]),D(()=>{
Je&&M&&qe===null&&en("page")},[Je,M,qe]),D(()=>()=>Mn("page"),[]);let gr=ls({id:kt?.id??null,reload:nt.reload,game:ne,queryFn:ha(kt?.id,()=>!!_i&&w()),enabled:(M||bt)&&_e&&!!kt&&ue,canRequest:Oe&&!!_i,
target:xe}),rm=G(null),Uc=ss(st.isError?null:ne,gr.data),qv=!!(ue&&Uc&&_r!==Uc),Gc=M&&!V&&(_e||Je),qs=(Gc||bt)&&ue&&kt&&gr.data?.url&&!gr.isError&&!gr.data.error?`${xe}:${kt.id}:${nt.reload}:${gr.data.
url}`:null,$i=!!(Gc||qs)&&ue&&Je,om=gn||!M&&$i,To=yr({ctx:e,frameKey:qs,frameRef:Re,onAnnotate:o(ie=>al(e,kt,ie,Ye),"onAnnotate"),visible:$i&&!nn}),zv=o(()=>ll(e,kt,To.snap,Ye),"ask"),qc=st.isError?null:
ne,sm=ul(qc,Oe&&Je&&ue),Fv=Oe&&Je&&ue&&qc?.id===kt?.id&&sm&&!sm.thumb?qc?.id:null,Wv=$i&&To.frame.ready&&!To.frame.paused,jv=Jw({ctx:e,frameKey:qs,frameRef:Re,gameId:Fv,playing:Wv,snap:To.snap,canUseBackend:Ye}),
zc={ctx:e,page:O,go:ee,refresh:Se,refreshing:B,backend:x,doctor:y,gateway:K,status:E,viaProfile:S,install:ce,pluginUpdate:oe,hardwareOn:U,setUpDevice:te,buildSelection:d,buildPending:p,buildPlayer:u,retainingBuild:gn,
changeBuildPending:A,selectBuild:b,games:me,gameList:Ce,libraryError:Mo,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[j,"games"]})},"gamesChanged"),play:o(ie=>{Wn(ie),Fn(ze=>({id:ie,reload:ze.reload+
1})),Ee(e,Nc,ie),ee("emulator")},"play"),player:{game:kt,gameError:nm,query:gr,focused:To.focused,rebuilt:qv,capturesOpen:fr,ask:zv,fullScreen:o(()=>{rm.current?.requestFullscreen?.()?.catch?.(()=>{})},
"fullScreen"),later:o(()=>Ro(Uc),"later"),reload:o(()=>Fn(ie=>({id:kt.id,reload:ie.reload+1})),"reload"),refresh:o(()=>{Se(),Fn(ie=>({id:ie.id,reload:ie.reload+1}))},"refresh"),toggleCaptures:o(()=>$r(
ie=>!ie),"toggleCaptures")}},Fc=!V&&(M||om),im=M?null:a(sv,{backend:x,gateway:K,onRefresh:Se,refreshing:B,status:E},"off"),Lv=Fc?a(as.Provider,{value:{key:xe,actionsReady:Oe,canUseBackend:Ye},children:a(
Cv,{page:T,shell:zc},O)},"page"):V?a(du,{flow:r},"first-run"):im,Wc=V?"cs-fr-pad":Fc?T.pad??null:null,am=M&&F&&!V?v.find(ie=>!ie.hardware&&!ie.complete):null,Hv=Fc&&T.OverPlayer?a(T.OverPlayer,{shell:zc},
"over"):null,lm=Gc||qs?ue?a(Ir,{ctx:e,frameKey:qs,frameRef:Re,game:kt,gameError:nm,onLoad:jv,player:gr,ready:To.frame.ready,stageRef:rm,visible:$i,over:Hv},"player"):Je?a(is,{onBring:o(()=>en("page"),
"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(mm,{className:"h-full",style:{height:"100%"},children:m("div",{className:"cs-page","data-page":O,"data-first-run-handoff":r.arrived||
void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${Ju.hermes}")`,"--cs-cart":`url("${Ju.cart}")`},children:[a(oc,{},"style"),!V&&a(Rv,{update:oe},
"update-card"),!V&&a(Mv,{update:oe},"update-dialog"),a(Uv,{reset:Jr},"reset-run"),V?null:a(ov,{nav:{page:O,playing:!!(lm&&kt&&gr.data?.url)},onGo:o(ie=>{jt(!1),ee(ie)},"onGo"),onRefresh:Se,options:{open:nn,
toggle:o(()=>jt(ie=>!ie),"toggle")},pages:C,update:oe,viaProfile:S},"nav"),m("div",{className:["cs-pad",Wc,!V&&nn?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(dv,{ctx:e},"background"),!V&&
nn?a(Nv,{ctx:e,onClose:o(()=>jt(!1),"onClose"),studio:{games:Ce,read:Tt,ready:Oe,scope:ot,status:E.data,statusKey:N,steps:v,updateSetup:l,deviceSoftware:bn,reset:Jr}},Zr):null,am?a(iu,{step:am,profile:E.
data?.profile,signIn:Lt},"repair"):null,Lv,V?null:lm,!V&&Wc&&Ze&&_i&&T.BelowPlayer?a(T.BelowPlayer,{shell:zc,canMovePlayer:Xr},"side"):null,!V&&om?im:null,Wc?null:a(qg,{ctx:e},"foot")]},"pad")]})})}o(
xC,"StudioContents");var Ore={id:j,name:"hermretro",register(e){xf(e),Dw(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(Lw,{ctx:e}),"render")}),e.registerMany([{id:"page",area:pm,data:{
path:Oo},render:o(()=>a(Gv,{ctx:e}),"render")},{id:"nav",area:hm,order:60,data:{codicon:"game",label:"HermRetro",path:Oo}},{id:"open",area:dm,data:{id:`${j}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>I.navigate(Oo),"run")}}])}};export{Ore as default};
