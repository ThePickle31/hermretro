/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 94a7357e9d253acd2b0ff630c3b9d783e2076e0ddaa736dfdab1a8a7df7cb9ad
 * body: sha256 aaa527915027b60ba2608ca81ea850d416670a6475c8327b989c791d0ac8d5b5
 */
var C1=Object.defineProperty;var o=(e,t)=>C1(e,"name",{value:t,configurable:!0});import{atom as ue,Button as j,Codicon as L,CopyButton as da,Dialog as It,DialogContent as Dt,DialogFooter as Ot,DialogHeader as bt,DialogTitle as xt,host as I,Input as pa,ListRow as Ju,MessageTextContent as Vs,
PALETTE_AREA as Xu,randomUuid as so,ROUTES_AREA as Zu,SandboxedFrame as ef,ScrollArea as tf,SegmentedControl as nf,SIDEBAR_NAV_AREA as rf,Tip as yt,useQuery as he,useQueryClient as Be,useTheme as of,useValue as Z}from"@hermes/plugin-sdk";
import{createContext as Gt,memo as vr,useCallback as ge,useContext as Oe,useEffect as D,useId as jo,useLayoutEffect as pe,useMemo as ae,useRef as G,useState as C,useSyncExternalStore as sf}from"react";
import{jsx as a,jsxs as m}from"react/jsx-runtime";var z="hermretro",Uo="/hermretro",wt="demo",ua={id:wt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ye="hermretro",af=`hermes plugins enable ${z}`,zo=`/settings?tab=plugins&agent=${z}&profi\
le=${ye}`,fa="/settings?tab=providers",Wo=`/capabilities?tab=plugins&plugin=${z}`,se="HermRetro";var de=Object.freeze({asset:`plugin.${z}.asset`,asset_info:`plugin.${z}.asset_info`,asset_restore:`plugin.${z}.asset_restore`,assets:`plugin.${z}.assets`,benchmark:`plugin.${z}.benchmark`,benchmark_batch_delete:`\
plugin.${z}.benchmark_batch_delete`,benchmark_compare:`plugin.${z}.benchmark_compare`,benchmark_cover:`plugin.${z}.benchmark_cover`,benchmark_export:`plugin.${z}.benchmark_export`,benchmark_keep:`plug\
in.${z}.benchmark_keep`,benchmark_lineup_delete:`plugin.${z}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${z}.benchmark_lineup_save`,benchmark_play:`plugin.${z}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${z}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${z}.benchmark_prompt_save`,benchmark_rate:`plugin.${z}.benchmark_rate`,benchmark_run:`plugin.${z}.benchmark_run`,benchmark_run_start:`\
plugin.${z}.benchmark_run_start`,benchmark_run_stop:`plugin.${z}.benchmark_run_stop`,benchmark_runs:`plugin.${z}.benchmark_runs`,benchmark_setup_save:`plugin.${z}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${z}.benchmark_timeline`,benchmark_transcript:`plugin.${z}.benchmark_transcript`,build:`plugin.${z}.build`,build_restore:`plugin.${z}.build_restore`,builds:`plugin.${z}.builds`,capture_image:`p\
lugin.${z}.capture_image`,captures:`plugin.${z}.captures`,device_install:`plugin.${z}.device_install`,doctor:`plugin.${z}.doctor`,first_run:`plugin.${z}.first_run`,game_build_status:`plugin.${z}.game_\
build_status`,game_delete:`plugin.${z}.game_delete`,game_go_back:`plugin.${z}.game_go_back`,game_image:`plugin.${z}.game_image`,game_inspect:`plugin.${z}.game_inspect`,game_install:`plugin.${z}.game_i\
nstall`,game_jobs:`plugin.${z}.game_jobs`,game_thumb:`plugin.${z}.game_thumb`,game_update:`plugin.${z}.game_update`,game_updates:`plugin.${z}.game_updates`,games:`plugin.${z}.games`,install:`plugin.${z}\
.install`,page_art:`plugin.${z}.page_art`,player:`plugin.${z}.player`,plugin_setting:`plugin.${z}.plugin_setting`,presentations:`plugin.${z}.presentations`,releases:`plugin.${z}.releases`,remove_tools:`\
plugin.${z}.remove_tools`,reset:`plugin.${z}.reset`,reset_plan:`plugin.${z}.reset_plan`,skins_folder:`plugin.${z}.skins_folder`,status:`plugin.${z}.status`,studio_claude_sign_in:`plugin.${z}.studio_cl\
aude_sign_in`,studio_profile:`plugin.${z}.studio_profile`}),lf=de.asset,cf=de.asset_info,df=de.asset_restore,pf=de.assets,uf=de.benchmark,ff=de.benchmark_batch_delete,mf=de.benchmark_compare,hf=de.benchmark_cover,
gf=de.benchmark_export,bf=de.benchmark_keep,xf=de.benchmark_lineup_delete,yf=de.benchmark_lineup_save,wf=de.benchmark_play,vf=de.benchmark_prompt_delete,Af=de.benchmark_prompt_save,kf=de.benchmark_rate,
Sf=de.benchmark_run,ma=de.benchmark_run_start,Ef=de.benchmark_run_stop,Kf=de.benchmark_runs,Nf=de.benchmark_setup_save,Cf=de.benchmark_timeline,od=de.benchmark_transcript,Bf=de.build,Rf=de.build_restore,
Mf=de.builds,Pf=de.capture_image,Tf=de.captures,_f=de.device_install,Js=de.doctor,Hn=de.first_run,If=de.game_build_status,Xs=de.game_delete,Df=de.game_go_back,Of=de.game_image,Gf=de.game_inspect,Ff=de.
game_install,Lf=de.game_jobs,jf=de.game_thumb,sd=de.game_update,Uf=de.game_updates,zf=de.games,Yn=de.install,Wf=de.page_art,Qn=de.player,$f=de.plugin_setting,ha=de.presentations,qf=de.releases,Zs=de.remove_tools,
Hf=de.reset,id=de.reset_plan,Yf=de.skins_folder,vt=de.status,Qf=de.studio_claude_sign_in,ga=de.studio_profile;var io,B1=0,ba,Qt=ue(0),$o=new Map,Vn=new Map;function Vf(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Vf,"newDiscovery");function qo(){try{return I.state.
profile?.get?.()??null}catch{return null}}o(qo,"activeProfile");var Ho=o(()=>I.activeConnectionId?.()??I.state.connectionId?.get()??null,"ambientConnection");function Re(){let e=Ho(),t=qo();if(io?.connectionId!==
e||io?.profile!==t){let n=io,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?$o.set(n.key,s):$o.delete(n.key)}io={connectionId:e,profile:t,
key:r,id:++B1,stamp:Symbol(),discovery:Vf($o.get(r))},n&&ba?.(n)}return io}o(Re,"routingVisit");var wa={get:Re,listen(e){let t=I.state.connectionId?.listen?.(e),n=I.state.profile?.listen?.(e);return()=>{
t?.(),n?.()}}};function Jf(e,t){ba=t;let n=I.state.connectionId?.listen?.(Re),r=I.state.profile?.listen?.(Re);e.onDispose?.(()=>{n?.(),r?.();let s=io;io=void 0,ba=void 0,$o.clear();for(let{pending:i}of Vn.
values())for(let l of i)l();Vn.clear(),s&&t(s)})}o(Jf,"watchRouting");var at=o(()=>Re().discovery,"currentRouting");function Xf({owner:e=Re(),rescan:t=!1}={}){if(e!==Re())return null;let{ambientStudio:n,
scannedAt:r}=e.discovery;return e.discovery=Vf(null,t?0:r,n),ba?.(e),e.discovery}o(Xf,"forgetRoute");var ad=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),xa=o((e,t)=>ad(t?.connectionId??e.connectionId,
We(t)??e.profile),"targetRouteKey"),ya=o((e,t)=>(Vn.get(e)?.deletedAt??0)>t,"deletedAfter"),Sn=o((e,t,n=0)=>!ya(xa(e,t),n),"routeStillPresent");async function ld(e,t,n={},r,s=Qt.get()){let i=xa(e,t),l=o(
()=>!ya(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Vn.get(i)??{deletedAt:0,pending:new Set};Vn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.add(p);let u;
try{let f=t?I.requestProfile(t,vt,n,r):I.request(vt,n,r);u=await Promise.race([f,d])}catch(f){if(l())throw f}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Vn.get(i)===c&&Vn.delete(i)}return{
data:u,stillPresent:l,revision:s}}o(ld,"readRouteStatus");function Zf(e,t){let n=Re(),r=ad(t?.connectionId??e.connectionId,We(t)??ye),s=Vn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=Qt.get()+1,
Vn.set(r,s);let i=o((c,d)=>c?.route&&ad(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of $o)i(d)&&$o.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=
0;for(let c of s.pending)c();Qt.set(s.deletedAt)}o(Zf,"forgetDeletedStudio");var kn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. \
Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function ut(){let{selection:e,ambientStudio:t}=at();return e?.profile===ye?e:t||qo()===ye?{route:null,profile:null}:null}o(ut,"studi\
oTarget");var em=3e4;function We(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}o(We,"routeProfile");async function R1(e,t){if(typeof I.profileRoutes!="function"||typeof I.requestProfile!=
"function")return[];let n=await I.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(s=>+(We(s)===ye)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(
i)-r(s))}o(R1,"profileRoutes");async function*tm(e,t,n){let r=Qt.get(),s=new Set;for(;t();){let i=Qt.get(),l=await R1(e,t),c=n?l.filter(d=>We(d)===ye):l.filter(d=>(d?.profile??We(d))!==e.profile||e.connectionId&&
d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;let p=xa(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:f}=await ld(e,d,{},void 0,r),h=n?u?.ok&&u.profile?.is_studio:
u&&typeof u=="object"&&"ok"in u;f()&&h&&(yield{data:u,route:d,profile:We(d),stillPresent:f,revision:r})}catch{}if(n&&!ya(p,r))return}}if(!c.some(d=>ya(xa(e,d),i)))return}}o(tm,"probeRoutes");async function cd(e){
let{value:t}=await e.next();if(!t)return null;let n;return{...t,resume:o(()=>n??=cd(e),"resume")}}o(cd,"nextCandidate");function nm(e,t){return cd(tm(e,t,!1))}o(nm,"findRoute");function rm(e,t){return cd(
tm(e,t,!0))}o(rm,"readStudioRoute");var ka=Gt(()=>!0);function ce(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ce,"describeRequestError");var om=ue(
null);function im(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:qo(),connectionId:Ho()}}o(im,"backendTarget");async function dd(e,t,n,r,s=null,i=null){let l=im(
s,i);return t===vt?{...await ld(e,s,n,r),profile:i,target:l}:{data:s?await I.requestProfile(s,t,n,r):await I.request(t,n,r),profile:i,target:l}}o(dd,"requestBackend");function Ft(e,t={},n){let r=Re(),
s=r.discovery;return am(r,s,()=>at()===s,e,t,n)}o(Ft,"callBackend");function sm(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(sm,"keepFallbackProbe");async function M1(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<em)return;t.scannedAt=Date.now(),sm(t,nm(e,()=>at()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
sm(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(M1,"discoverFallback");async function am(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
ye)try{return await dd(e,r,s,i,l.route,l.profile)}catch(d){if(!ce(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await dd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===vt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ce(d).notLoaded||!n()||!t.selection?.route&&(await M1(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await dd(e,r,s,i,p.route,p.profile)}catch(u){throw ce(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(am,"callDiscoveredBackend");async function P1(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await am(e,t,n,vt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==ye){
let p=t.adoption??={first:rm(e,()=>at()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==ye&&(t.scan=null,t.selection={route:u.route,profile:ye}),t.selection.route===u.route))return{data:{...u.data,via_profile:ye,doctorTarget:im(u.
route,ye)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(P1,"fetchStatus");var En=[z,"status"],
ao=[z,"doctor"],va;function pd(e,t){return!t?.doctorTarget||Sn(e,t.doctorTarget.route,t.routeRevision)}o(pd,"statusTargetPresent");function ud(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&
t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(ud,"statusMatchesSelection");function lm(e){
Jf(e,n=>{va?.cancelQueries({queryKey:En,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})});let t=Qt.listen(()=>{va?.invalidateQueries({queryKey:En,predicate:o(({queryKey:n,
state:r})=>!pd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})});e.onDispose?.(()=>{t(),va=void 0})}o(lm,"startBackend");function Aa({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Aa,"cancelQuery");async function T1(e,t,n){let r=Re();if(r.profile!==t||r.connectionId!==n)return Aa(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>at()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await P1(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?{...d.data,routeVisit:r.stamp,routeRevision:d.revision}:d.data}return null}o(T1,"fetchStatusForQuery");async function ei(e,t,n){if(!t())return Aa(e),null;try{let r=await n();return t()?
r:null}finally{t()||Aa(e)}}o(ei,"fetchWhileCurrent");async function _1(e,t){if(e?.route)return I.requestProfile(e.route,Js,{},6e4);if(!e)throw new Error("The toolchain profile is unavailable.");return ei(
t,()=>e.profile===qo()&&e.connectionId===Ho(),()=>I.request(Js,{},6e4))}o(_1,"fetchDoctor");function fd(e,t=qo()){let n=e?.doctorTarget;return{queryKey:[...ao,n?.profile??e?.via_profile??e?.profile?.name??
t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>_1(n,r),"queryFn"),staleTime:o(r=>r.state.status==="success"&&r.state.data?.ok&&r.state.data.missing_required?.
length===0?6e4:0,"staleTime"),retry:!1}}o(fd,"doctorQueryOptions");function I1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),"settled"),s=e.getQueryCache().findAll({queryKey:En}).
filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(I1,"lastStatus");function cm({fast:e,pollDoctor:t,enabled:n=!0}){let r=Be();
D(()=>{va=r},[r]);let s=Z(I.state.gateway);Z(I.state.connectionId??om),Z(I.state.profile??om),Z(Qt);let i=Re(),{connectionId:l,profile:c}=i,d=Z(I.state.focusedSessionId),p=s==="open",u=o(()=>i===Re(),
"isCurrentGateway"),f=[...En,d??null,c,l],h=he({queryKey:f,queryFn:o(N=>T1(N,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,placeholderData:o(()=>I1(r,c,l),"placeholderData"),retry:!1}),
g=h.data,b=!!g?.ok,y=g?.doctorTarget,x=o(()=>u()&&n&&p&&b&&!h.isError&&pd(i,g)&&(!y||ud(i,y)&&(g.routeVisit===i.stamp||!!y.route)),"canOpenPlayer"),A=!!(y&&pd(i,g)&&(y.route||y.connectionId===l&&y.profile===
c)),w=he({...fd(h.data,c),enabled:n&&p&&b&&!h.isError&&A,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),k="checking";return p?h.isError?k=ce(h.error).notLoaded?"unavailable":
"failed":h.data&&!h.data.ok?k="error":b&&(k="ok"):k="offline",{backend:k,canOpenPlayer:x,connected:p,doctor:w,gateway:s,isCurrentGateway:u,status:h,statusKey:f}}o(cm,"useBackend");async function lt(e,t={},n){
let r=at().selection?.route;return r?I.requestProfile(r,e,t,n):I.request(e,t,n)}o(lt,"callStudio");function Sa(e,t){let n=Re();return r=>n!==Re()||!t()?(Aa(r),null):lt(Qn,{id:e},3e4)}o(Sa,"studioPlaye\
rRequest");async function md(e=lt,{catalog:t=!1}={}){let n=await e(zf,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.games))throw new Error(n?.error||"The games list could not\
 be read.");return n}o(md,"readGamesShelf");async function De(e,t={},n){let r=ut();if(!r)throw new kn;return r.route?I.requestProfile(r.route,e,t,n):I.request(e,t,n)}o(De,"callStudioOnly");function He(e,t){
let{message:n,notLoaded:r}=ce(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}o(He,"studioError");function je(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(je,"stored");function Ae(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Ae,"remember");function D1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(D1,"createEv\
ents");var ti=D1(),Yo=o((e,t)=>ti.on(e,t),"on"),Jn=o((e,t)=>ti.emit(e,t),"emit");var ni=null;function dm(e){return ni=e,()=>{ni===e&&(ni=null)}}o(dm,"lendGo");async function gd(e,t){try{return await I.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(gd,"insertText");
async function O1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await gd(t,n))return!0}return!1}o(O1,"insertWhenMount\
ed");function Ea(e,t){return{target:{profile:e?ye:null,chatRoute:e},canUseBackend:t}}o(Ea,"studioChat");var hd=o(()=>I.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function bd(e,t,{
fresh:n=!1,target:r=ut(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);I.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await gd(null,t)){hd();return}if(!s())return;
let c=I.state.focusedSessionId.get();if(c&&await gd(c,t)){hd();return}}if(!s())return;if(typeof I.newChat=="function")try{if(await(i?I.newChat(r.chatRoute??i):I.newChat()),await O1(e,"new",t,s)){hd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);I.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(bd,"sendPromptToChat");var At=o(e=>!!e&&e.id!==wt&&e.source!==!0,"chatless");function Kn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
wt)return n?bd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!At(t)){if(n&&Jn("games.chatPromptRequested",{game:t,prompt:n}),ni){ni("build",t.id);return}Ae(e,"page","build")&&Ae(e,"buildSelected",t.id),I.
navigate(Uo)}}}o(Kn,"openGameChat");var pm=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
ting-conic-gradient(var(--ui-bg-quaternary)
0 25%,var(--ui-bg-secondary) 0 50%) 0 0 / 8px 8px;border:0;border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);cursor:zoom-in;display:inline-flex;flex:none;height:40px;justify-cont\
ent:center;
overflow:hidden;padding:0;transition:box-shadow .15s ease,transform .15s ease;width:40px}.cs-b-th:hover{box-shadow:inset 0 0 0 1px var(--ui-accent);transform:translateY(-1px)}.cs-b-th img{height:100%;\

image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-spr{display:block;height:100%;image-rendering:pixelated;max-height:100%;max-width:100%;object-fit:contain;width:100%}.cs-b-th.xs{border-ra\
dius:4px;
height:20px;width:20px}.cs-b-th.lg{border-radius:8px;height:84px;width:112px}.cs-b-th.screen{aspect-ratio:160 / 144;border-radius:4px;height:auto;width:100%}.cs-b-th.fresh{animation:cs-b-pop .35s ease\
-out;
box-shadow:inset 0 0 0 1px var(--ui-accent),0 0 0 3px color-mix(in srgb,var(--ui-accent) 22%,transparent)}.cs-b-th.loading{animation:cs-b-skel 1.2s ease-in-out infinite;background:var(--ui-bg-quaterna\
ry);
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var um=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var fm=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var mm=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
argin:0}
.cs-b{display:grid;grid-template-columns:minmax(0,1fr);height:calc(100svh - 130px);min-height:480px;position:relative}.cs-b-library-error{padding:0 24px}.cs-b-game{align-items:center;appearance:none;b\
ackground:transparent;
border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;gap:8px;padding:7px 8px;text-align:left;transition:background .12s ease}.cs-b-game[aria-current]{back\
ground:var(--ui-bg-quaternary);
box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-b-game:hover,.cs-b-game:focus-visible{background:var(--ui-bg-quaternary)}.cs-b-game .nm{display:flex;flex:1;flex-direction:co\
lumn;
min-width:0}.cs-b-game .nm b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-game .nm small{color:var(--ui-text-quaternary);font-size:11px;overflow:hidden;text-overflow\
:ellipsis;
white-space:nowrap}.cs-b-game.wait .nm small{color:var(--ui-yellow)}.cs-b-game .dot{background:var(--ui-text-quaternary);border-radius:50%;flex:none;height:6px;width:6px}.cs-b-game .dot.new{background\
:var(--ui-accent);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-accent) 25%,transparent);height:7px;width:7px}.cs-b-game .dot.wait{animation:cs-b-pulse-y 1.6s infinite;background:var(--ui-yellow);height:7px;width:7px\
}
.cs-b-spin{animation:cs-b-spin .9s linear infinite;border:2px solid var(--ui-accent);border-radius:50%;border-right-color:transparent;display:inline-block;flex:none;height:10px;width:10px}@keyframes c\
s-b-spin{to{
transform:rotate(360deg)}}`;var xd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},V="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",$e="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var hm="96px",gm=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${hm}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${hm}) +
140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-items:center;display:flex;flex-direction:column;pointer-events:auto;text-align:center;width:100px}.cs-b-shelf-cart .cs\
-cart{
filter:drop-shadow(0 6px 6px color-mix(in srgb,black 45%,transparent));width:100px}.cs-b-shelf-cart .cs-cart:hover,.cs-b-shelf-cart .cs-cart:focus-visible{transform:translateY(-10px) rotate(-2deg)}.cs\
-b-shelf-cart
.cap{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;gap:2px;height:var(--cs-b-cap);justify-content:flex-start;padding-top:3px}.cs-b-shelf-cart .cap b,.cs-b-shelf-cart .cap\

small{background:color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 80%,transparent);max-width:120px;overflow:hidden;padding:0 6px;text-overflow:ellipsis;white-space:nowrap}.cs-b-shelf-cart .cap b\
{
color:var(--ui-text-primary);font-size:12px;font-weight:600;line-height:16px}.cs-b-shelf-cart:has(.cs-cart:hover) .cap b,.cs-b-shelf-cart:has(.cs-cart:focus-visible) .cap b{color:var(--ui-accent)}.cs-\
b-shelf-cart
.cap small{align-items:center;color:var(--ui-text-secondary);display:inline-flex;font-size:10.5px;gap:5px;line-height:15px}.cs-b-shelf-cart.wait .cap small{color:var(--ui-yellow)}.cs-b-shelf-cart .cap\

small .dot{border-radius:50%;flex:none;height:7px;width:7px}.cs-b-shelf-cart .cap small .dot.wait{background:var(--ui-yellow)}.cs-b-shelf-cart .cap small .dot.new{background:var(--ui-accent)}.cs-b-she\
lf-cart
.cap small .cs-b-spin{height:8px;width:8px}.cs-b-shelf-more{align-items:center;aspect-ratio:299 / 340;background:color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 55%,transparent);border:2px dash\
ed
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${V};justify-content:center;width:100px}.cs-b-shelf-more:h\
over,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;function Ka(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Ka,"backgroundOf");var G1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,F1=/^#[0-9a-f]{6}$/i;var Ar=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),ri=o(e=>typeof e=="string"&&e.length<=4e6&&G1.test(e)?e:"","cleanImage"),bm=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&F1.test(t)):null,"cleanColors");function xm(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Ar(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Ar(
n,600)]))}o(xm,"cleanMetadata");function L1(e,t){let n=bm(e?.colors),r=bm(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Ar(e?.id,200),name:Ar(e?.name,120),role:Ar(e?.role,40),
metadata:xm(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:ri(e?.image)}}o(L1,"cleanMark");var yd=o(e=>Array.isArray(e)?e.slice(0,20).map(L1).filter(t=>t.id):[],"cleanMarks");function ym(e){
return{target:{name:Ar(e?.target?.name,120),role:Ar(e?.target?.role,40),metadata:xm(e?.target?.metadata)},note:Ar(e?.note,2e3),image:ri(e?.image)}}o(ym,"cleanNote");var $t=ue(null),Na=new Set,oi=new Map;function Ca(e,t=()=>{}){let n=[...Na].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(Ca,"afterSaves");var Vt=o((e,t=()=>{})=>{if($t.get()!==e&&!oi.has(e)){let n=o(s=>()=>{oi.delete(e),s()},
"settled"),r=Ca(n(()=>$t.set(e)),n(t));r&&oi.set(e,r)}},"claimLive"),Nn=o(e=>{oi.get(e)?.(),oi.delete(e),$t.get()===e&&$t.set(null)},"releaseLive"),Qo=o((e,t)=>$t.get()===e?Ca(t):t(),"leaveLive");var tt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Jt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks-taken",FLUSHED:"\
flushed"}),XB=Object.freeze(["full","screen","device"]),ZB=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),wd=160,wm=144,vm=850/1440,Am=.621177;var U1=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","W","a","A","s","S","d","D","z","Z","x","X","Enter","p","P"]),z1="input, textarea, select, [contenteditable]",W1="button, a[href], [r\
ole=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",$1="[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",km=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,
recording:!1}),q1=2500;function H1(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||"#3d7bff",background:Ka(e.parentElement,getComputedStyle).css,ink:t.color}}o(H1,
"appColours");function Y1({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cgv-background:${t}!important;--cgv-ink:${n}!important}`}o(Y1,"themeCss");function vd(e){
let t=e.target;return!U1.has(e.key)||e.metaKey||e.ctrlKey||e.altKey||t?.closest?.(z1)?!1:e.key==="Enter"?!t?.closest?.(W1):!e.key.startsWith("Arrow")||!t?.closest?.($1)}o(vd,"forwardsGameKey");function kr({
ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=C(!1),[d,p]=C(km),[u,f]=C([]),h=G(new Map),g=G(0),b=G({}),y=G(!s),x=G(!1),A=G(new Map);b.current={frameKey:i,onAnnotate:r,
visible:n};let w=ge(P=>{try{t.current?.contentWindow?.postMessage(P,"*")}catch{}},[]),k=ge((P,T={})=>w({cs:"cmd",...T,type:P}),[]),N=ge(()=>k(b.current.visible?tt.RELEASE:tt.HOLD),[]),v=G(""),K=ge(P=>{
let T=t.current?Y1(H1(t.current)):"";T&&!(P&&T===v.current)&&(v.current=T,k(tt.THEME,{css:T}))},[]),R=ge(()=>{for(let{key:P,code:T}of A.current.values())k(tt.KEY,{key:P,code:T,down:!1});A.current.clear()},
[]),B=ge(()=>{p(km),f([]),A.current.clear(),x.current=!1;for(let P of h.current.values())P();h.current.clear()},[]);D(B,[i,B]),D(()=>{if(!s)return;let P=o(T=>{y.current=!!(s.current&&T.target&&s.current.
contains(T.target)),y.current||R()},"arm");return window.addEventListener("pointerdown",P,!0),window.addEventListener("focusin",P,!0),()=>{window.removeEventListener("pointerdown",P,!0),window.removeEventListener(
"focusin",P,!0)}},[]);let S=ge((P,T,F=q1)=>new Promise(O=>{let W=++g.current;h.current.set(W,(U=T)=>O(U)),k(P,{id:W}),e.setTimeout(()=>{h.current.has(W)&&(h.current.delete(W),O(T))},F)}),[]);D(()=>{let P=o(
(O,W)=>{let U=h.current.get(O);U&&(h.current.delete(O),U(W))},"answer"),T={[Jt.LISTENING]:O=>{B(),x.current=O.saves===!0,N(),K(!1)},[Jt.FOCUS]:O=>c(!!O.value),[Jt.SNAP]:O=>P(O.id,ri(O.url)),[Jt.STATE]:O=>{
K(!1),p({key:b.current.frameKey,ready:!0,paused:!!O.paused,muted:!!O.muted,annotating:!!O.annotating,recording:!!O.recording})},[Jt.MARKS]:O=>f(yd(O.marks)),[Jt.TAKEN]:O=>P(O.id,{image:ri(O.image),marks:yd(
O.marks)}),[Jt.FLUSHED]:O=>P(O.id,O.kept===!0),[Jt.NOTE]:O=>{b.current.onAnnotate?.(ym(O))},[Jt.LOG]:O=>O.level==="error"&&console.warn("[Chromatic player]",String(O.text??"").slice(0,500))},F=o(O=>{let W=t.
current,U=O.data;W&&O.source===W.contentWindow&&U&&typeof U=="object"&&T[U.cs]?.(U)},"onMessage");return window.addEventListener("message",F),()=>window.removeEventListener("message",F)},[]),D(()=>{if(!n)
return;let P=o(T=>{let F=T.type==="keydown",O=T.code||T.key,W=A.current.get(O);if(!F&&W){A.current.delete(O),k(tt.KEY,{...W,down:!1});return}!t.current||!y.current||!vd(T)||(T.preventDefault(),T.repeat||
(F&&A.current.set(O,{key:T.key,code:T.code}),k(tt.KEY,{key:T.key,code:T.code,down:F})))},"forward");return window.addEventListener("keydown",P),window.addEventListener("keyup",P),window.addEventListener(
"blur",R),()=>{window.removeEventListener("keydown",P),window.removeEventListener("keyup",P),window.removeEventListener("blur",R),R()}},[n]),D(()=>{if(typeof MutationObserver!="function")return;let P=new MutationObserver(
()=>K(!0));return P.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>P.disconnect()},[]),D(N,[n,i]),D(()=>{let P=o(()=>x.current?
{kept:S(tt.FLUSH,!1),resume:o(()=>k(tt.RESUME),"resume")}:null,"save");return Na.add(P),()=>Na.delete(P)},[]);let E=ge(P=>k(tt.PRESS,{action:P}),[]),M=ge(()=>S(tt.SNAP,""),[]),_=ge(()=>S(tt.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:E},marks:u,snap:M,send:k,press:E,takeMarks:_}}o(kr,"usePlayerBridge");var Ad=ue(!1);function kt(){return!!Ad.get()}o(kt,"isUpdating");function Ba(){return!!Z(Ad)}o(Ba,"useUpdating");function an(e){Ad.set(!!e)}o(an,"setUpdating");var ln="hermretro is updating. You can st\
art again in a moment.";var Sr=o(e=>e.key??e.path,"attachmentKey");function kd(e,t){let n=new Set(e.map(Sr));return[...e,...t.filter(r=>!n.has(Sr(r)))]}o(kd,"mergeAttachments");var Sm=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var si="chromatic_present_game",lo="chromatic_rom_build",Em=new Set([lo,"chromatic_web_preview"]),Ra="chromatic_build_report",Er="delegate_task";var Ma=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Ed="async_delegation_complete",Q1=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ge=o(e=>typeof e=="string"?e:"","text"),cn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Xn=o((e,t=220)=>{let n=Ge(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function ii(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(ii,"helperStatus");var Nm=o(e=>e.status!=="working","settled");function V1(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(V1,"withTail");
function J1(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(J1,"activityOf");function Cm(e={},t,n=Date.now()){let r=t.payload??{},s=Ge(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Nm(i))return e;let c=t.type==="subagent.complete",d=c?ii(Ge(r.status),!0):
"working",p=t.type==="subagent.tool"&&Ge(r.tool_name)?{name:r.tool_name,text:Xn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Xn(r.text)?{text:Xn(r.
text)}:null,f=cn(r.duration_seconds),h={id:s,parentId:Ge(r.parent_id)||i?.parentId||null,depth:cn(r.depth)??i?.depth??1,goal:Ge(r.goal)||i?.goal||"",model:Ge(r.model)||i?.model||null,delegationId:Ge(r.
delegation_id)||i?.delegationId||null,childSession:Ge(r.child_session_id)||i?.childSession||null,taskIndex:cn(r.task_index)??i?.taskIndex??0,taskCount:cn(r.task_count)??i?.taskCount??1,status:d,activity:J1(
i?.activity??null,t.type,p,u),tail:p?V1(i?.tail??[],p):i?.tail??[],summary:c&&Xn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?f:null},g={...e,[s]:h},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}o(Cm,"reduceHelpers");function Bm(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Ge(s?.subagent_id),l=r[i];
if(!i||l&&Nm(l))continue;let c=ii(Ge(s.status)),d=cn(s.started_at),p=Ge(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Ge(s.parent_id)||l?.parentId||null,depth:cn(s.depth)??l?.depth??1,goal:Ge(s.goal)||l?.goal||"",model:Ge(s.model)||l?.model||null,delegationId:Ge(s.delegation_id)||l?.delegationId||null,childSession:Ge(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Bm,"rosterHelpers");function Km(e,t){return{
index:cn(e.task_index)??t,status:ii(Ge(e.status)||(e.error?"failed":"completed"),!0),summary:Xn(e.summary||e.error,400)||null,duration:cn(e.duration_seconds),subagentId:Ge(e.subagent_id)||null,model:Ge(
e.model)||null}}o(Km,"outcomeOf");var Sd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Rm(e){if(!e||typeof e!="object")return null;let t=Sd(e.results),n=Ge(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Xn(d,400)):[],s=Sd(e.refused).map(Km),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ge(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:Sd(e.units).
map(d=>({delegationId:Ge(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>cn(p)!=null):[]})),results:t.map(Km)}}o(Rm,"delegationOf");var X1={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},Z1=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,eA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function tA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(tA,"metadataOf");function nA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(eA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:ii(l[2],!0),summary:Xn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:ii(t,!0),summary:Xn(
r,400)||null,duration:s?Number(s):null}]:[]}o(nA,"noticeTasks");function Pa(e){return e?.display_kind?e.display_kind===Ed:Q1.test(Ge(e?.text??e?.content))}o(Pa,"isHelperNotice");function Ta(e,t=Ge(e?.
text)||Ge(e?.content)){let n=tA(e),r=Ge(e?.display_text)||Ge(n.display_text),s=Z1.exec(r.trim()),i=nA(t),l=cn(n.task_count)??(i.length||1),d=(cn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?X1[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Ge(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Xn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Ta,"helperNotice");function _a(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(_a,"noticesOf");function Ia(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Ia,"noticedTask");var rA=new Set(["added","changed","removed"]),oA=new Set(["passed","failed","not run","blocked","needs review"]),sA=100,iA=9,aA=160,Cn=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),ai=o((e,t,n)=>Array.isArray(e)?e.map(r=>Cn(r,n)).filter(Boolean).slice(0,t):[],"lines");function Kd(e,t,n=null){let r=Cn(e,aA);return r?{reason:r,notVerified:ai(t,8,300),notCurrent:Cn(n,300)}:null}
o(Kd,"normalizeUnfinished");function Nd(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(Nd,"mergeUnfinished");function Cd(e){if(!e||typeof e!="object")return null;let t=Cn(e.title,60),n=Cn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Cn(s?.id,iA),text:Cn(s?.text,100),result:oA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,sA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:rA.has(s?.kind)?s.kind:"changed",text:Cn(s?.text,140),asset:Cn(s?.asset,4096)})).filter(s=>s.text).slice(0,8),tested:ai(e.tested,6,100),untested:ai(e.untested,6,100),checks:r,difficulty:Cn(e.difficulty,
240),notes:ai(e.notes,3,200),suggestions:ai(e.suggestions,4,60),unfinished:Kd(e.unfinished,e.notVerified)}}o(Cd,"normalizeReport");var li=o(e=>`${e.id} · ${e.text}`,"checkLine");function Mm(e){let t=e?.
checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(li)],failed:t.filter(r=>r.result==="failed").map(li),untested:[...e?.untested??[],...t.
filter(r=>!n.has(r.result)).map(r=>`${li(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Mm,"reportLines");var Vo=o((e,t)=>String(e??"")===Ra?Cd(t):null,"reportOf");function dn(e){if(e&&typeof e=="object")return e._multimodal?dn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(dn,"toolResultObject");function Tm(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Tm,"toolBuildRef");function _m(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(_m,"jsonValue");function Pm(e){let t=_m(e);return t&&typeof t=="object"?t:null}o(Pm,"callArgs");function Xt(e,t,n){let r=Pm(n);if(t==="to\
ol_call"){let s=_m(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Pm(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(Xt,"unwrapCalls");function Da(e){let t=dn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Da,"toolFailed");function lA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(lA,
"engineError");var cA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],dA=16;function co(e){
if(!e||typeof e!="object")return null;let t={};for(let n of cA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,dA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(co,"stepArgs");function Oa(e,t,n=!0){let r=dn(t),s=n&&e===lo?Tm(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Ra&&i.ok===!0?Cd(i.report):null,
u=String(e??"")===si&&i.ok===!0,f=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===Er?Rm(i):null;return{error:(c(i.error)??lA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...f.length?{assetPaths:f}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?Kd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}o(Oa,"stepInfo");function Zn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Zn,"withInfo");var Ga=ue(null),Jo=ue({});function Dm({gameId:e,...t}){Jo.set({...Jo.get(),[e]:t})}o(Dm,"notePresented");var Bd=o(()=>Ga.get(),"buildShowing"),Kr=ue({});function Xo(e,t){let n=Kr.get();Kr.set({...n,[e]:{
seq:(n[e]?.seq??0)+1,text:t}})}o(Xo,"injectBuildDraft");var Ee=ue({}),Fa=o(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Nr=ue(new Set),Zt=new Map,ci=o(e=>Zt.
has(e),"isBuildSession"),Im=new Map,Om=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating",
"tool.start","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...Ma],Zo=ue(null),La=o((e,{key:t,id:n,
origin:r})=>Zo.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),ja=o(()=>Zo.set(null),"closeHelperPanel"),Gm=o(()=>typeof so=="function"?so():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.
random().toString(16).slice(2)}`,"newId");async function Rd(){let e=ut()?.route;if(!e||typeof I.retainProfile!="function")return;let t=We(e)??"default";if(!Im.has(t))try{Im.set(t,await I.retainProfile(
e,{spawnPriority:"foreground"}))}catch(n){console.warn("[hermretro] could not keep the studio profile connection open:",ce(n).message)}}o(Rd,"retainChatRoute");async function Ue(e,t={},n){let r=ut();if(!r)
throw new kn;let{route:s}=r;return s?I.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):I.request(e,t,n)}o(Ue,"chatRequest");function Fm(e=[]){let t=new Set(e);for(let[n,r]of Zt)t.has(r)&&Zt.delete(
n);for(let n of t)Ee.get()[n]&&we(n,r=>({...r,runtime:null,opening:!1,busy:!1,missing:!0,deleted:!0}))}o(Fm,"forgetDeletedChats");function we(e,t){let n=Ee.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ee.set({...n,[e]:s})}o(we,"patchChat");var Md=new Set(["openai-codex","openai-api"]),es=o((e,t)=>Md.has(e)&&t?.fast===!0,"hasFastMode"),Ua=o((e,t)=>({model:t.model,provider:t.provider,...e&&!es(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e"),Lm=new Map;async function za(e,t){let n=Ee.get()[e];return n?.runtime?(we(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:er(e)):{ok:!1}}o(za,"pickBuildModel");async function er(e,{
confirmed:t=!1}={}){let n=Ee.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};we(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await Ue("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return we(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};we(e,c=>Zn(c,{model:r.model,provider:r.provider}))}r.effort&&(await Ue("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),we(e,l=>Zn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await Ue("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),we(e,l=>Zn(l,{fast:s}))),we(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,f=c&&c!==r?c:null;return f?{...u,heldPick:f}:u});let i=Ee.get()[e];return i?.heldPick&&!i.busy&&er(e),{ok:!0}}catch(s){
let{message:i}=ce(s);return Lm.set(e,Date.now()),we(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),I.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(er,"applyB\
uildPick");async function jm(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ee.get()[e];if((Lm.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await er(e)}return{ok:!0}}o(jm,"settleBuildPick");function Um(e){we(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Um,"cancelBuildPick");var pA=200;function uA(e){let t=_a(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Er&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Ia(t,
s,i)))}))}o(uA,"helpersMayRun");async function zm(e){let t=Ee.get()[e];if(!(!t?.runtime||!uA(t.items??[])))try{let n=await Ue("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&we(e,
r=>({...r,helpers:Bm(r.helpers,n.subagents)}))}catch{}}o(zm,"refreshHelpers");async function Wa(e,t){let n=Ee.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>Ue("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ce(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&I.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(Wa,"stopHelpers");async function Wm(e,t,n=null){let r=Ee.get()[e]?.runtime;return r?Ue("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:pA,...n?{cursor:n}:{}}):
null}o(Wm,"readHelperTranscript");var fA=new Set(["signature","projection","data","type"]);function Pd(e,t){if(Array.isArray(e))e.forEach(n=>Pd(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))fA.has(n)||Pd(r,t)}}o(Pd,"nestedReasoning");function mA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),Pd(s,r);return n.join(`

`)}o(mA,"detailsText");function $m(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o($m,"displayRows");function qm(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??mA(n?.reasoning_details)}o(qm,"storedThough\
t");function Td(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(Td,"settledThoughts");function Hm(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Hm,"thoughtBeforeWords");function hA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(hA,"messageText");function gA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(gA,"matchingStep");function tr(e,t=!1,n=null,r=!1,s=!1){let i=[],l=$m(n),c=new Map,d=!1,p=null,u=0,f=0,h=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=o((x,A,w,k,N)=>{let v={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:co(x.args),report:Vo(x.name,x.args),state:x.name===lo?"unknown":"done",startedAt:A},K=i[i.length-1];return r&&Object.assign(v,{sent:x.args,call:`${k}:${w}`,member:N}),K?.kind==="to\
ols"?K.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let A=hA(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,k=w===null?null:w*1e3;if(x.role==="user"){if(!A.trim())continue;if(Pa({...x,text:A})){let v=Ta(x,A);b(),i.push({kind:"user",text:v.title,at:k,notice:v});continue}let N=x.display_kind===
"steer";N||b(),i.push({kind:"user",text:A,at:k,followup:N})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++f,at:k,took:k&&h?(k-h)/1e3:null});let N=qm(x,l);N&&i.push({kind:"thought",
open:!1,held:!0,text:N,at:k}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:k});for(let v of Array.isArray(x.tool_calls)?x.tool_calls:[]){let K=v?.id??null,R=v?.function?.name??v?.name,B=g?.get(
K)??0,S=Xt(K,R,v?.function?.arguments??v?.args).map((E,M)=>y(E,k,K,B,M));g?.set(K,B+1),K&&c.set(K,{name:R,steps:S,finished:new Set})}}else if(x.role==="tool"){d=!0;let N=x.tool_call_id??null,v=x.name??
x.tool_name,K=c.get(N),R=Xt(N,v,x.args),B=A||x.content,S=dn(B),E=Da({result:S}),M=R.length===1&&(!K||K.steps.length===1),_=K?.name==="tool_call"&&R.length===1&&["tool_call","tool"].includes(R[0].name),
P;_&&(M||E)?P=K.steps.filter(T=>!K.finished.has(T)):P=R.map((T,F)=>{let O=gA(K,T,F,R.length)??y(T,k,N,(g?.get(N)??0)-1);return O.args=O.args??co(T.args),r&&(O.sent=O.sent??T.args),O});for(let T of P)T.
finishedAt=k,k&&T.startedAt&&(T.duration=Math.max(0,(k-T.startedAt)/1e3)),M&&typeof N=="string"&&w!==null&&(T.resultCall={id:N,timestamp:w}),B&&(r&&(T.returned=B),T.info=Oa(T.name,B,M)??T.info,E?T.state=
"failed":T.state==="unknown"&&(T.info?.buildRef||S?.ok===!0||S?.structuredContent?.success===!0)&&(T.state="done")),K?.steps.includes(T)&&K.finished.add(T);K&&(_||K.finished.size===K.steps.length)&&c.
delete(N)}k&&(p=k),s&&(h=k)}if(t)for(let[x,{steps:A,finished:w}]of c)for(let k of A.filter(N=>!w.has(N)))Object.assign(k,{state:"running",callId:x,turn:null});else b();return i}o(tr,"historyItems");async function $a(e,t){let n=await De(Mf,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o($a,"requestBuildSnapshots");function qa(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(qa,"snapshotFor");var bA=400;async function Ym(e){let t=(await Ue("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Ym,"thoughtsShown");async function xA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===lo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await $a(t,e).catch(()=>!1);return new Set(
r.filter(i=>qa(i,s)))}o(xA,"confirmedBuilds");function Qm(e,t,n,r){return[r.some(s=>s.held)?Ym(n).then(s=>({shown:s,confirmed:new Set})):null,xA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Qm,"historyAnswers");function Vm(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ee.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,bA);Promise.all(t).then(r)})}o(Vm,"answersSo\
on");function Jm(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:Td(r,t)}o(
Jm,"answered");async function Xm(e,t){if(!Ee.get()[e]?.items.some(r=>r.held))return;let n=await Ym(t);n!==null&&we(e,r=>({...r,items:Td(r.items,n)}))}o(Xm,"settleThoughts");var ts=o(e=>e.items[e.items.length-1],"lastItem");function Ve(e){let t=ts(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(Ve,"sea\
lText");function Zm(e,t,n,r){let s=ts(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...Ve(e).items,{kind:t,open:!0,text:n,at:r}]}}o(Zm,"appendTe\
xt");function _d(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(_d,"updateTool");function po(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(po,"touched");function yA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Er&&r.state==="running"))return!0}return!1}o(yA,"waitsOnHelpers");function di(e,t){return e.activity===t?e:{...e,activity:t}}o(di,"withActi\
vity");function uo(e,t,n=Date.now()){let r=Ve(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
uo,"endTurn");function Ha(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(Ha,"lostTurns");function eh(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Pa(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(eh,"queuedTurns");var Id=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function th(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&ts(e)?.kind===
"end"))return e;if(Ma.includes(t.type)){let i=Cm(e.helpers,t,s);return i===e.helpers?e:yA(e)?po({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||ts(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Ed){let d=Ta(n);e={...Ve(e),items:[...Ve(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...Ve(e),items:[...Ve(e).items,d],queued:c}}return{...Ve(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return Ve(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?po(di({...Zm(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?po(di(i?Zm(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?po({...e,items:Hm(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?po(di(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?di(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?Ve(e):{...Ve(e),items:[...Ve(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?po(di(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&_d(e,n.tool_id,p=>p)!==e)return e;let i=Ve(e),l=Xt(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:co(p.args),report:Vo(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=ts(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return po(_d(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=Xt(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??co(n.args),report:p.report??Vo(p.name,i[0]?.args),state:Da(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Oa(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=_d(e,n.tool_id,l);return{...c!==
e?c:{...Ve(e),items:[...Ve(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:co(p.args),report:Vo(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&ts(e)?.kind==="end")return e;let i=Ve(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),uo(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...Ve(e),waiting:!0,lastEventAt:s,items:[...Ve(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Zn(e,n);if(!Array.isArray(n.pending))return i;let l=Ha(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,f)=>u.id!==c[f].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...Ve(e),items:[...Ve(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?uo(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(th,"reduceChat");var Dd=new Map;function wA(e){return!!(e?.busy&&e.items.some(t=>t.kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(wA,"toolRunning");function vA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.
items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method===
"approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}
o(vA,"mergeOpenRequests");async function AA(e){Dd.delete(e);let t=Ee.get()[e];if(!(!t?.runtime||!t.busy)){try{let n=await Ue("session.resume",{session_id:e,omit_messages:!0}),r=(Array.isArray(n?.open_requests)?
n.open_requests:[]).filter(s=>s&&typeof s.id=="string"&&(s.method==="clarify"||s.method==="approval"));we(e,s=>{let i=vA(s,r);return n?.running===!1&&!r.length&&i.busy?uo(i,"complete"):i}),we(e,s=>s.unreachable?
{...s,unreachable:0}:s),!Ee.get()[e]?.busy&&Ee.get()[e]?.heldPick&&er(e)}catch{we(e,n=>({...n,unreachable:(n.unreachable??0)+1}))}Ee.get()[e]?.busy&&ns(e,wA(Ee.get()[e])?2500:4e3)}}o(AA,"checkOpenRequ\
ests");function ns(e,t=1200){Dd.has(e)||Dd.set(e,setTimeout(()=>{AA(e)},t))}o(ns,"schedulePromptCheck");var pi={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function Ya(e,t){let n=Ee.get()[e];if(!(n?.runtime||n?.opening)){t??=n?.game,we(e,r=>({...r,game:t,opening:!0,failure:null})),await Rd();try{let r=await Ue("session.resume",{session_id:e,display_projection:!0},
6e4),s=r?.session_id;s&&Zt.set(s,e);let i=typeof r?.running=="boolean"?r.running:!!Ee.get()[e]?.busy,l=r?.pending??r?.info?.pending_submissions,c=Date.now(),d=tr(r?.messages,i,r?.display_messages),p=!i&&
!n?.items?.length;we(e,f=>({...Zn(f,r?.info),runtime:s,opening:p,unsettled:p,items:d,queued:eh(l,c),lost:Ha(l),lostFailure:null,missing:!1,busy:i,turn:null,activity:i?f.activity??"thinking":null,turnStartedAt:i?
f.turnStartedAt??Date.now():null,lastEventAt:Date.now(),unreachable:0})),zm(e);let u=Qm(e,t,s,d);for(let f of u)f.then(h=>we(e,g=>({...g,items:Jm(g.items,h)})));p&&(await Vm(e,u),we(e,f=>({...f,opening:!1,
unsettled:!1})))}catch(r){let{message:s}=ce(r),i=r?.code===4007||/^session not found$/i.test(s.trim());we(e,l=>({...l,opening:!1,unsettled:!1,failure:s,missing:i}))}}}o(Ya,"openBuildChat");async function ui(e){
if(Ee.get()[e]?.opening)return;for(let[r,s]of Zt)s===e&&Zt.delete(r);we(e,r=>({...r,runtime:null,seq:null,epoch:null,segments:{},failure:null})),await Ya(e);let n=Ee.get()[e];n?.runtime&&n.busy&&ns(e)}
o(ui,"reopenBuildChat");async function Od(e,t=null){await Rd();let n={...t?.model&&t?.provider?{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="bo\
olean"&&Md.has(t?.provider)?{fast:t.fast}:{}},r=await Ue("session.create",{hidden:!0,source:"gui",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("\
Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.
provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for the new conversation. Your message was not sent.`);return Zt.set(i,s),we(s,c=>({...Zn(c,l),runtime:i,title:e,
items:[]})),s}o(Od,"createBuildChat");async function fo(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null}={}){if(kt())return I.notify({kind:"warning",message:ln}),!1;if(!Ee.get()[e]?.runtime&&(await Ya(
e),kt()))return I.notify({kind:"warning",message:ln}),!1;let l=Ee.get()[e],c=l?.runtime&&!l.busy&&l.heldPick?await jm(e):{ok:!0},d=Ee.get()[e];if(i&&(d?.assetChange!==i||!Fa(d)))return!1;let p=Date.now(),
u=!!d?.runtime,f=!!d?.lost?.length,h=!!d?.busy||f,g=Gm();if(we(e,b=>({...b,busy:u&&!f,activity:u&&!f?"thinking":b.activity,turnStartedAt:u&&!f?b.busy&&b.turnStartedAt?b.turnStartedAt:p:b.turnStartedAt,
lastEventAt:p,items:[...Ve(b).items,{kind:"user",text:n,at:p,submission:g,followup:!!b.busy,...i?{assetChange:i}:{},...b.info?.model?{model:b.info.model,effort:b.info.effort??""}:{},...r.length?{attachments:r}:
{}}]})),!d?.runtime)return we(e,b=>({...b,items:[...b.items,{kind:"error",text:"This conversation could not be opened, so the message was not sent."}]})),!s;if(!c.ok)return we(e,b=>uo({...b,items:[...b.
items,{kind:"error",text:"The model change did not go through, so the message was not sent.",resend:{text:t,shown:n,attachments:r}}]},"error")),!s;ns(e);try{let b=r.length?`${r.map(Sm).join(`
`)}
${t}`:t,y=await Ue("prompt.submit",{session_id:d.runtime,submission_id:g,text:b});h&&(y?.status==="queued"||y?.status==="streaming")&&we(e,x=>{let A=x.items.findIndex(K=>K.submission===g);if(A===-1)return x;
let w={...x.items[A],followup:!1},k=x.items.filter(K=>K.submission!==g);if(y.status==="queued")return{...x,items:k,queued:[...x.queued??[],w]};let N=k.findIndex((K,R)=>R>=A&&K.kind==="end"),v=N===-1?A:
N+1;return{...x,items:[...k.slice(0,v),w,...k.slice(v)]}})}catch(b){let{message:y}=ce(b);return we(e,x=>uo({...x,items:[...x.items,{kind:"error",text:y,resend:{text:t,shown:n,attachments:r}}]},"error")),
/not.?found|4007|unknown session/i.test(y)&&ui(e),!s}return!0}o(fo,"sendBuildChat");async function Gd(e){let t=Ee.get()[e];t?.runtime&&await Ue("session.interrupt",{session_id:t.runtime}).catch(()=>{})}
o(Gd,"stopBuildChat");async function nh(e){let t=Ee.get()[e];if(!(!t?.runtime||t.resuming)){if(kt()){I.notify({kind:"warning",message:ln});return}we(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await Ue(
"session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??n?.info?.pending_submissions??[];for(let l of Ha(s)){if(kt()){we(e,c=>({...c,resuming:!1})),I.notify({kind:"\
warning",message:ln});return}await Ue("prompt.resolve_unknown",{session_id:r,admission_id:l.id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");we(e,l=>({...l,lost:[],resuming:!1})),i||await fo(
e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){we(e,r=>({...r,resuming:!1,lostFailure:ce(n).message}))}}}o(nh,"resumeBuildChat");async function Fd(e,t,n){
let r=Ee.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await Ue("clarify.lock",{request_id:t.requestId,question_id:l,
answer:c??""})}catch(l){if(!ce(l).notLoaded)throw l;if((await Ue("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=Ue("approval.respond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=Ue("clarify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),c=typeof n=="string"?[pi[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));we(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,
answered:l,answers:c}:p)}))}catch(l){I.notify({kind:"error",message:`Could not answer Hermes: ${ce(l).message}`})}}o(Fd,"answerBuildPrompt");function Bn(e){let t=ut();t&&typeof I.openSession=="functio\
n"&&I.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>I.notify({kind:"error",message:`Could not open the chat: ${ce(n).message}`}))}o(Bn,"openInFullChat");var Ld=new Map;function fi(e,t){let[n,r]=C(()=>e!=null&&Ld.has(e)?Ld.get(e):t);return[n,o(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Ld.set(e,c),c}),"set")]}o(fi,"useKeptState");var ft=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),rs=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),os=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Qa({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||ft(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(L,{name:"close",size:10})}):null]})}o(Qa,"AttachmentCh\
ip");var ss=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var qt=Gt(null),mo=Gt(!1),nr=new Map,Rn=new Map,Ja=new Set,Cr=new Set,zd=ue(0),rh=200,jd=32*1024*1024,kA=15e3,mi={state:"loading"},oh={state:"none"},Va=0,Ud=0,Wd=!1,sh=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),$d=o(e=>nr.get(e)??Rn.get(e),"findAsset"),ih=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>kA,"expired");function qd(e){let t=Rn.get(e);t&&(Va-=t.bytes,Rn.delete(e),Ja.delete(e))}o(qd,"dropCac\
hedAsset");function SA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Rn.size<rh&&Va+r<=jd;if(!(r>jd||!e.listeners.size&&!s))for(e.bytes=r,Rn.set(e.
key,e),e.listeners.size||Ja.add(e.key),Va+=r;Rn.size>rh||Va>jd;)qd(Ja.values().next().value??Rn.keys().next().value)}o(SA,"keepCachedAsset");async function EA(e){let{path:t,version:n,root:r}=e,s=oh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await De(lf,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(nr.get(e.key)===e&&!(!e.listeners.size&&(nr.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),SA(e);for(let i of e.listeners)i(s)}}o(EA,"loadAsset");
function KA(){for(Wd=!1;Ud<4&&Cr.size;){let e=Cr.values().next().value;if(Cr.delete(e),!e.listeners.size){nr.delete(e.key);continue}Ud+=1,EA(e).finally(()=>{Ud-=1,ah()})}}o(KA,"pumpAssets");function ah(){
!Wd&&Cr.size&&(Wd=!0,queueMicrotask(KA))}o(ah,"scheduleAssetPump");function Hd(e,t,n,r){let s=sh(e,t,n),i=$d(s),l=ih(i);if(i?l?(qd(s),i.result=mi,i.failedAt=0,Cr.add(i)):Rn.delete(s)&&(Rn.set(s,i),Ja.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:mi,failedAt:0},Cr.add(i)),nr.set(s,i),i.listeners.add(r),ah(),l)for(let c of i.listeners)c(i.result);else i.result!==mi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||nr.get(s)!==i||(Cr.delete(i)||i.result!==mi)&&nr.delete(s)})}}o(Hd,"subscribeAsset");function Xa(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Rn)n(s)&&qd(r);for(let[r,s]of nr)n(s)&&(nr.delete(r),Cr.delete(s));zd.set(zd.get()+1)}o(Xa,"forgetAsset");
function Yd(){return Z(zd)}o(Yd,"usePutBack");function Lt(e,t){let n=Yd(),r=Oe(qt),s=Oe(mo),i=e?sh(e,t,r):null,l=i&&!s?ih($d(i)):!1,c=ge(d=>e&&!s?Hd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return sf(c,()=>i?$d(
i)?.result??mi:oh)}o(Lt,"useAsset");function Br(e,t){let n=Oe(qt),r=Lt(e,t),{state:s,asset:i}=r,l=G(null);pe(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Br,"useAssetPreview");var lh=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),ch=new WeakMap;function Rr(e,t){let n=t?t.join(","):"plain",r=ch.get(e);if(r||(r=new Map,ch.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&lh.has(u)){let f=d[lh.get(u)];c[p]=f>>16&
255,c[p+1]=f>>8&255,c[p+2]=f&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Rr,"paintSheet");function Qd(e){return e<16?0:e/2-8}o(Qd,"spriteOriginX");function rr(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Qd(r);for(let u of n??[]){let f=p+(Number(u.x)||0),h=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-f-8:f,y=s-16-h;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(rr,"drawSpriteFrame");function dh(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(dh,"spriteAnimations");function Za(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Za,"spriteFrameMs");function ho({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Br(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Mn,{animate:n==="lg",loaded:i})})}o(ho,"AssetThumb");function NA({loaded:e,animate:t=!1}){let n=G(null),r=hi(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=C(0),p=Za(s.animSpeed);D(()=>{if(!l)return;let b=setInterval(()=>d(y=>(y+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,f=l?
!!i.flip:!!s.standing?.flip,h=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return pe(()=>{let b=n.current,y=b?.getContext?.("2d");if(!y||!r)return;let x=4;b.width=h*x,b.height=g*
x,y.imageSmoothingEnabled=!1,y.clearRect(0,0,b.width,b.height);let A=Rr(r,s.palette??null);u?.length?rr(y,A,u,{flip:f,height:g,left:0,scale:x,top:0,width:h}):y.drawImage(A,0,0,s.frameWidth??h,s.frameHeight??
g,0,0,h*x,g*x)},[r,u,f,h,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${h} / ${g}`}})}o(NA,"SpriteImage");function Mn({loaded:e,animate:t=!1}){return e.
sprite?a(NA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Mn,"SheetFrame");function ph({asset:e}){let{state:t,asset:n}=Lt(e.path,e.version);return t==="ok"?a(Mn,{loaded:n}):null}
o(ph,"AssetImage");function uh({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(i=>a(ho,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(uh,"AssetStrip");var Vd=new WeakMap;
function hi(e,t=null){let[n,r]=C(()=>(t&&Vd.get(t))??null);return D(()=>{let s=(t&&Vd.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Vd.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(hi,"useImage");function fh({image:e,frame:t,scale:n}){let r=G(null);return pe(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(fh,"FrameCanvas");var el={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var mh=/(^|\s)@([^\s@]{0,40})$/;function hh({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(CA,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:el[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${se} draws them.`}):null]})}o(hh,"MentionPicker");function is(e,t){let[n,r]=C(null);return D(()=>{if(!e){r(!1);
return}let s=!0;return De(pf,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(is,"useProjectAssets");function CA({asset:e}){let{state:t,
asset:n}=Lt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Mn,{loaded:n}):null})}o(CA,"AssetTile");function tl(e,t,n=""){let r=Kr.get(),s=r[e];Kr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}o(tl,"attachToBuild");function gh({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,
picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:f=null,draftKey:h=null}){let[g,b]=fi(h&&`draft:${h}`,""),[y,x]=fi(h&&`attached:${h}`,[]),[A,w]=C(null),[k,N]=C(0),v=Z(Kr)[i??""]??null,K=G(null),
R=is(A&&d?d.id:null,A?"open":"closed"),B=(A?.query??"").toLowerCase(),S=Array.isArray(R)?R.filter(T=>!B||String(T.name).toLowerCase().includes(B)||String(T.file??"").toLowerCase().includes(B)).slice(0,
8):R===!1?[]:null;D(()=>{v&&!v.used&&(Kr.set({...Kr.get(),[i??""]:{...v,used:!0}}),v.attach?.length&&x(T=>kd(T,v.attach)),v.text&&b(T=>T.trim()?`${T.trimEnd()}
${v.text}`:v.text),ss(()=>K.current?.focus?.()))},[v?.seq,i]),pe(()=>{let T=K.current;T&&(T.style.height="auto",T.style.height=`${Math.min(T.scrollHeight,200)}px`)},[g]);let E=o((T,F)=>{let O=d?mh.exec(
T.slice(0,F??T.length)):null;O?(w({start:(F??T.length)-O[2].length-1,query:O[2]}),N(0)):w(null)},"track"),M=o(T=>{if(!T||!A||t)return;let F=K.current,O=F?.selectionStart??g.length,W=`${g.slice(0,A.start)}${g.
slice(O)}`.replace(/^\s+$/,"");b(W),x(U=>kd(U,[{path:T.path,name:T.name}])),w(null),ss(()=>{F?.focus?.(),F?.setSelectionRange?.(A.start,A.start)})},"choose"),_=o(()=>{let T=K.current,F=T?.selectionStart??
g.length,O=g.slice(0,F),W=O&&!/\s$/.test(O)?" @":"@",U=`${O}${W}${g.slice(F)}`;b(U),w({start:F+W.length-1,query:""}),N(0),ss(()=>{T?.focus?.(),T?.setSelectionRange?.(F+W.length,F+W.length)})},"openPic\
ker"),P=o(async()=>{let T=g.trim();!T&&!y.length||t||p&&!await r(T,y)||(b(""),x([]),w(null),p||r(T,y))},"send");return u?m("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(yt,{label:`Stop ${se}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[l,f,A&&d&&!t?a(hh,{index:k,items:S,onHover:N,onPick:M,query:A.query}):null,y.length?a("div",{className:"\
cs-b-chips",children:y.map(T=>a(Qa,{item:T,disabled:t,onRemove:o(F=>x(O=>O.filter(W=>Sr(W)!==Sr(F))),"onRemove")},Sr(T)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(T=>{b(T.target.value),E(T.target.value,T.target.selectionStart)},"onChange"),onKeyDown:o(T=>{if(A&&d){let F=S?.length??0;if(T.key==="Escape"){T.preventDefault(),w(null);return}if(F&&
(T.key==="ArrowDown"||T.key==="ArrowUp")){T.preventDefault(),N(O=>(O+(T.key==="ArrowDown"?1:F-1))%F);return}if(F&&(T.key==="Enter"||T.key==="Tab")&&!T.shiftKey){T.preventDefault(),M(S[Math.min(k,F-1)]);
return}}T.key==="Enter"&&!T.shiftKey&&!T.nativeEvent?.isComposing&&(T.preventDefault(),P())},"onKeyDown"),placeholder:n,ref:K,rows:1,value:g}),m("div",{className:"cs-b-comp-row",children:[d?a(yt,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(j,{"aria-label":"Mention an asset",disabled:t,onClick:_,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(yt,{label:`Stop ${se}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!y.length,onClick:P,type:"button",children:[
a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(gh,"BuildComposer");var Pn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Mr=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),Pr=o(e=>Pn.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),Tr=o(e=>Pn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function Je(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(Je,"modelName");var as=o(e=>{let{name:t,tags:n}=Je(e);return[t,...n].join(" ")},"modelTitle"),bh=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function or(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(or,"providerMarks");var xh=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Jd=o((e,t,n="a file")=>r=>{let s=ft(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
BA={music:"music",sound:"sound","music sound":"music and sound"},RA=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?BA[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),MA={project_create:["Creating the project","Created the project"],
project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:RA,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
ing the cartridge","Wrote the cartridge"],setup:["Setting up the Chromatic","Set up the Chromatic"],skill_view:o(e=>[`Reading the ${xh(e)} guide`,`Read the ${xh(e)} guide`],"skill_view"),terminal:["Ru\
nning a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Jd("Writing","Wrote"),patch:Jd("Editing","Edited"),read_file:Jd("Reading","Read"),search_files:["Searchi\
ng the files","Searched the files"],vision_analyze:o(e=>{let t=ft(e?.image_url)||"an image";return[`Looking at ${t}`,`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the \
web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:["Handing a task to a helper","A helper finished a task"],image_generate:[
"Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you\
 ${t===1?"a question":`${t} questions`}`]},"clarify")},nl=new Set(["tool_describe","tool_search","todo","memory","skill_manage","skills_list","session_search","tool_call","session_status","build_repor\
t","plan_ask","plan_review","plan_progress"]),Xd=new Set(["rom_build","web_build","web_preview","present_game"]),Zd=/\.(png|gif|jpe?g|webp)$/i,ot=o(e=>String(e??"").replace(/^chromatic_/,""),"shortToo\
l");function St(e){let t=ot(e.name),n=MA[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");
return[`Using ${s}`,`Used ${s}`]}o(St,"stepWords");function yh(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;if(ot(e.name)==="terminal"&&
e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(yh,"stepDetail");function wh(e,t){return typeof e!="string"||!Zd.test(e)?null:rs(e)?e.replace(/^file:\/\//,""):os(t,e)}o(wh,"image\
Path");function vh(e,t){return e.state!=="done"||!ot(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>wh(n,t)).filter(n=>n&&sr(n)==="Playtest frame")}o(vh,"capturedFrames");function Ah(e,t){
let n=[],r=o(s=>{let i=wh(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Ah,"stepImages");function sr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(sr,"assetKind");var PA=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function kh(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(PA)){let i=s[2].trim().replace(/^file:\/\//,""),l=rs(i)?
i:os(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(kh,"replySegments");function gi(e,t){return e.flatMap(n=>kh(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:sr(r.path),step:"In th\
e reply",at:n.at??null})))}o(gi,"replyAssets");function TA({asset:e,line:t,onOpen:n,featured:r}){let s=jo(),{state:i,code:l,asset:c}=Br(e.path,e.version);if(i==="none")return Vs?a(Vs,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Mn,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(TA,"ReplyImage");var en=vr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=kh(e.text,t),i=gi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(h=>h.path===c.path),u=a(TA,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),f=l[l.length-1];f?.images?f.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(Vs?a(Vs,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var _r=Gt({aside:null,quiet:!1,tail:null}),bi=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],Tn=Object.fromEntries(bi),go=["style","title","cover"],rl="Approved: ",_A=new RegExp(`^${rl}(${bi.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),Sh=o(e=>_A.test(e),"isApproval");function Eh(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(Eh,"planStep");var Kh=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function ir(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(ir,"deriveTurns");function xi(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(K=>K.kind==="clarify");for(let K of e.items)if((K.
kind==="assistant"||K.kind==="thought")&&!K.held&&K.text.trim())n.push({type:K.kind==="thought"?"thought":"text",item:K});else if(K.kind==="tools")for(let R of K.tools){let B=ot(R.name),S=B==="build_r\
eport"&&R.state!=="failed"?R.info?.report??R.report:null;S&&(l=S,c=R.info?.reportedAt??R.finishedAt??R.startedAt??null),!nl.has(B)&&!(B==="clarify"&&d)&&n.push({type:"step",tool:R})}else K.kind==="cla\
rify"||K.kind==="approval"?K.answered?n.push({type:"asked",item:K}):r.push(K):K.kind==="error"?s.push(K):K.kind==="end"&&(i=K);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
K=>K.type!=="text"),f=u===-1||u>=p?p:u,h=Math.max(f,n.slice(0,p).findLastIndex(K=>K.type!=="text")+1),g=n.slice(0,f),b=n.slice(h,p),y=[...n.slice(f,h),...n.slice(p)].map(K=>K.type==="text"?{type:"note",
item:K.item}:K),x=y.filter(K=>K.type==="step").map(K=>K.tool),A=[],w=[];for(let K of x){let R=vh(K,t),B=new Map;for(let S of Ah(K,t)){let E=A.findIndex(P=>P.path===S),M=DA.test(ot(K.name))&&(E===-1||A[E].
looked);E!==-1&&A.splice(E,1);let _={path:S,version:K.id,kind:sr(S),step:St(K)[1],at:K.startedAt??null,looked:M};A.push(_),B.set(S,_),!R.length&&!M&&_.kind==="Playtest frame"&&w.push(_)}for(let S of R)
w.push(B.get(S))}let k=x.filter(K=>Xd.has(ot(K.name))),N=k[k.length-1]??null,v=[...x].reverse().find(K=>ot(K.name)==="present_game"&&K.state==="done")??null;return{intro:g.map(K=>K.item),outro:b.map(K=>K.
item),replies:n.filter(K=>K.type==="text").map(K=>K.item),entries:y,steps:x,prompts:r,errors:s,end:i,assets:A,frames:w,built:k.some(K=>K.state==="done"),buildFailed:N?.state==="failed"?N.info?.error??
"The build failed.":null,buildState:tp(ep(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:Nd(l?.unfinished,v?.info?.unfinished),running:x.find(K=>K.state==="running")??null}}o(xi,"turnPart\
s");var IA=new Set(["rom_build","web_build"]);function ep(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)IA.has(ot(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(ep,"lastCompile");function tp(e){return e?e.state==="done"?"built":e.state:null}o(tp,"compileState");function Nh(e){return ot(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Nh,"isGameBuild");function ol(e){let t=[];return e.forEach((n,r)=>{let s=ep(n),i=tp(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind===
"tools")for(let g of h.tools){ot(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:ot(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])sr(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),f=Sh(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(f?f.length>48?`${f.slice(0,47)}…`:f:`Build ${t.length+1}`),endAt:d,unfinished:!!Nd(l?.unfinished,c),buildRef:Nh(s)?s.info?.buildRef??
null:null,resultCall:Nh(s)?s.resultCall??null:null,thumb:p})}),t}o(ol,"buildHistory");function Ch(e){let t=tp(ep(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Xd.has(ot(r.name))))}o(Ch,"turnBuilt");var DA=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function sl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of gi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(sl,"madeAssets");function Bh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(Bh,"ago");function tn(e,t=1e3){let[n,
r]=C(()=>Date.now());return D(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(tn,"useNow");function ls(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(ls,"spanWords");function cs(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(cs,"clock");function Ir(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(Ir,"timeOfDa\
y");var OA={failed:"error",stopped:"debug-stop",unknown:"question"},GA=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),bo=vr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=St(t),d=t.state==="running",p=yh(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(L,{name:OA[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:ot(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(uh,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:ls(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),GA);var FA=[];function Rh(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(bo,{assets:FA,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(en,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!nl.has(ot(l.name))));return s(),n}o(Rh,"workBlo\
cks");var LA=o(e=>e.name===Er&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Ph=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(LA):[]),"spawnSteps"),il=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Mh=o((e,t)=>!!il(e)&&il(e).slice(0,400)===il(t).slice(0,400),"sameGoal");function Th(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:il(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Th,"helperOf");function jA(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,f=[];for(let g=0;g<d;g++){let b=i?.refused.find(K=>K.index===g)??null,y=i?.results.find(K=>K.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,A=c[g]??"",w=o(K=>x?K.id===x:!r.has(K.id)&&(l.size?l.has(K.delegationId)&&(K.taskIndex==null?Mh(K.goal,A):K.taskIndex===g):(K.taskIndex==null||K.taskIndex===g)&&Mh(K.goal,A)),"matc\
hes"),k=b?null:t.find(K=>!n.has(K.id)&&w(K))??null;k&&n.add(k.id);let N=i?Ia(s,i,g):null,v={delegationId:p,callId:u,index:g,goal:A};f.push(Th(`${e.id}:${g}`,g,A,{found:k,task:N,result:y,id:x,origin:v,
tool:e}))}return(!!i||f.some(g=>g.live||g.noticed))&&f.length?{stepId:e.id,ids:l,delegation:i,helpers:f}:null}o(jA,"spawnHelpers");function UA(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(UA,"noticedHelper");function zA(e){let t=e.flatMap(Ph).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(zA,"namedIds");function al(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:zA(e),notices:_a(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=Ph(d).reverse().map(u=>jA(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Th(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],f=d.user?.notice?{...d.user.notice,helper:UA(i,d.user.notice)}:null;(u.length||f)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(h=>h.stepId),notice:f})}return c}o(
al,"helperGroups");var WA=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function ll(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&WA(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(ll,"findHelper");function _h(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(_h,
"withoutHelperSteps");var $A={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},qA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},HA=new Map(Object.entries(qA).flatMap(([e,t])=>t.map(n=>[n,e]))),Ih=o(e=>$A[HA.get(String(e??"").toLowerCase())]??null,"providerBrand");var YA=[`${z}-session`,"page-art"];function xo(e=null){let{data:t}=he({queryKey:YA,queryFn:o(()=>e(Wf,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(xo,"usePageArt");function cl(e){let t=xo()?.logos,n=Ih(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(cl,"useProvider\
Logo");function Ht({slug:e,letters:t,className:n,fallback:r}){let s=cl(e),i=of().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(Ht,"ProviderMark");var Dh=5e3,Oh="modelCatalogs",QA=4,np=new Map,rp=null,yi=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),dl=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),op=o((e,t)=>dl(e).find(n=>n?.slug===
t.slug),"rowOf");function Gh(e){rp=e??null,np.clear()}o(Gh,"keepCatalogs");function Fh(){let e=je(rp,Oh);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Fh,"saved");var Lh=o(e=>np.get(e)??{providers:Fh().
find(([t])=>t===e)?.[1]},"settledOn");function jh(e,t){let n=yi(e),r=yi(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(jh,"keepListed");function VA(e,t){let n=Lh(e),r=dl(t).map(s=>s.total_models>yi(s).length?jh(op(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));np.set(e,{providers:r}),Ae(rp,Oh,[...Fh().filter(([s])=>s!==e).slice(1-QA),[e,r]])}o(VA,"settle");var JA=o((e,t)=>dl(
t).length?{...t,providers:t.providers.map(n=>jh(op(e,n),n))}:t,"keepModels"),XA=o((e,t)=>dl(t).some(n=>yi(op(e,n)).some(r=>!yi(n).includes(r))),"leavesOut");function wi(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Lh(l),since:null},u=await r(),f=p.since!==null,h=f&&c-p.
since<Dh;return f&&!h&&!XA(p.first,u)?(s?.promise===i&&VA(l,u),{answer:u,source:l,since:null}):{answer:JA(p.answer,u),source:l,since:h?p.since:Date.now(),first:h?p.first:f?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Dh:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(wi,"catalogRead");var Uh=o(()=>ut()?.route?.connectionId??Ho(),"answering");function Dr(e,t=!0,n={}){let r=Z(I.state.gateway),s=Uh(),i=wi(Be(),[z,"models",s,e??"profile"],()=>s,()=>Ue("model.options",e?{session_id:e}:{},
3e4));return he({...i,queryFn:o(l=>ei(l,()=>Uh()===s,i.queryFn),"queryFn"),enabled:t&&r==="open",staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,...n})}o(Dr,"useModelOptions");var ZA=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function ek(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return ZA.find(([l])=>l.test(i))?.[1]??null}o(ek,"helperProvider");var tk=o(()=>null,"NO\
NE"),vi=Gt(tk);function pl(e){let n=Dr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return ae(()=>{let i={model:r,provider:s};return l=>ek(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(pl,"useHelperProviders");var zh=o(e=>Oe(vi)(e),"useHelperProvider");function yo({status:e,model:t=null}){let n=zh(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(Ht,{className:"cs-b-hp-logo",slug:n,fallback:a(L,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(yo,"HelperAvatar");function jt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(jt,"watchSize");var Wh="buildHelperWidth",ul=320,Yh=420,$h=16,qh=o(e=>Number.isInteger(e)&&e>=ul?e:null,"saved"),Hh=o((e,t)=>Math.round(Math.max(ul,Math.min(e,t-Yh))),"fitWidth");function Qh(e){let[t,n]=C(()=>qh(je(e,
Wh))),r=ge((s,i=!0)=>{let l=qh(s);n(l),i&&Ae(e,Wh,l)},[]);return[t,r]}o(Qh,"useHelperWidth");var Vh=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function nk(e){let[t,n]=C({now:null,max:null});return pe(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(ul,i.clientWidth-Yh);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),jt(l,s,i)},[]),t}o(nk,"useBounds");function Jh({width:e,onWidth:t}){let n=G(null),r=G(null),[s,i]=C(!1),l=nk(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":ul,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?$h:p.key==="ArrowRight"?-$h:0;if(u&&!r.current){p.preventDefault();let{
room:f,width:h}=d(p.currentTarget),g=Hh(h+u,f);g!==h&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=Hh(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(Jh,"PanelEdge");var fl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Xh({name:e,text:t},n){let r=St({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(ft(t))?`${r} · ${t}`:r}o(Xh,"toolLine");function Zh(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Xh(t,!t.done):t?.text??""}o(Zh,"helperLine");function eg(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Xh(n,t&&r===e.tail.length-1))}o(eg,"helperTail");function ar(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(ar,"helperElapsed");function tg(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>ar(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&ar(l,t)!=null?l.startedAt+ar(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(tg,"groupElapsed");var Or=o(e=>e==null?"":ls(e),"elapsedWords");var rk=2500,ok=10;function sk(e,t,n,r){let[s,i]=C([]);return D(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let f=!0;try{for(let h=0;h<ok;h++){let g=await Wm(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){f=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(h){f=!ce(h).notLoaded}!l&&r&&f&&(c=setTimeout(u,
rk))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(sk,"useHelperTranscript");function ng({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=Oe(qt),l=e?.items,c=e?.helpers,d=ae(()=>ir(
l??[]),[l]),p=ae(()=>ll(al(d,c),n),[d,c,n]),u=p?.status==="working",f=tn(u),h=pl(e),g=sk(t,e?.runtime??null,p?.id??null,u),b=ae(()=>tr(g,u).filter(k=>k.kind!=="user"),[g,u]),y=G(null),x=G(!0);if(pe(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),D(()=>{p||ja()},[p]),!p)return null;let A=fl[p.status],w=Or(ar(p,f));return a(vi.Provider,{value:h,children:m("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(Jh,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(yo,{model:p.model,status:p.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${Je(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:ja,type:"button",children:a(L,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
k=>{let N=k.currentTarget;x.current=N.scrollHeight-N.scrollTop-N.clientHeight<48},"onScroll"),ref:y,children:[p.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Rh(b,i),!u&&p.summary&&!b.some(k=>k.kind==="assistant")?a(en,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(yo,{model:p.model,status:p.status}),a("span",{children:[A,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(j,{onClick:o(()=>{Wa(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:ja,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(ng,"HelperPanel");var og="buildModel",sp=ue({saves:0,unsaved:null});function ik(e){let t=je(e,og);return t&&typeof t=="object"?t:{}}o(ik,"saved");function ak(e,t){sp.set({saves:sp.get().saves+1,unsaved:Ae(e,og,t)?null:
t})}o(ak,"save");var lk=o((e,t)=>!e||!Mr(e)&&Pr(e).some(([n])=>n===t),"effortAllowed");function rg({effort:e,...t},n){return e&&lk(n,e)?{...t,effort:e}:t}o(rg,"withEffort");var ml=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),hl=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),ip=o((e,t,n)=>hl(e,t)?.capabilities?.[n]??null,"modelCaps"),gl=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function ap(e,t){let{unsaved:n}=Z(sp),r=Dr(null,t),s=n??ik(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=ml(r.data),c=ip(l,i?.provider,i?.model),d=rg({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!gl(u,r)||ak(e,rg(u,ip(l,u.provider,u.model)))},"update"),r]}o(ap,"useDraftPick");function ds(e){let[t,n,r]=ap(e,!0),s=ae(
()=>ml(r.data),[r.data]),i=hl(s,t.provider)?.slug??t.provider,l=ip(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:es(i,l),effortOpen:gl(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,...Ua(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(ds,"useNewChatModel");var wo="*starred",lr=o((e,t)=>`${e}:${t}`,"starKey");function sg(e,t,n,r){return ae(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||Je(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===wo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(lr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(sg,"useModelRows");function ig({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(wo,"Starred",a(L,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Ht,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
L,{name:"add",size:14})}):null]})}o(ig,"ProviderRail");function ck({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=Je(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(L,{name:"check",size:11}):null}):null,a(Ht,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(L,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(L,{name:i?"star-full":"star-empty",size:12})})]})}o(ck,"ModelRow");function ag({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:f,onStar:h,empty:g,withProvider:b}){let y=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&y&&!(p&&!c(y))&&(x.preventDefault(),f(y))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(A=>a(ck,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:f,onStar:h,row:A,starred:u.has(lr(A.provider,A.model)),withProvider:b},lr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(ag,"ModelList");
var ps=o(e=>()=>{e(),I.navigate?.("/settings?tab=providers")},"connectProvider");function Ai(e,t,n=null){let[r,s]=C(null),[i,l]=C(""),c=r===wo||e.find(f=>f.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=sg(e,c,d,t);return{activeTab:c,groups:p,needle:d,openTab:o(f=>{s(f),
l("")},"openTab"),query:i,setQuery:l}}o(Ai,"useModelBrowse");function dk({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===wo)return[a("b",{children:"Starred"},"b"),r||!s?null:a("span",{children:`\
· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"model":"models"}`},"n")]}o(dk,
"listHead");function pk({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===wo?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(pk,"listEmpty");function ki({browse:e,
providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:f,known:h,narrow:g=!1,many:b=!1,full:y=!1}){let{activeTab:x,groups:A,needle:w,openTab:k,
query:N,setQuery:v}=e,K=t.find(R=>R.slug===x)??null;return[a(ig,{marks:n,onConnect:d,onTab:k,providers:t,tab:w?null:x},"rail"),a(ag,{empty:pk(e,u,f,h),full:y,groups:A,head:dk(e,K,g,p),many:b,marks:n,onChoose:c,
onStar:o(R=>s(lr(R.provider,R.model)),"onStar"),picked:l,placeholder:"Search models",query:N,search:i,setQuery:v,stars:r,withProvider:!w&&x===wo},"list")]}o(ki,"ModelBrowser");var bl={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Gr(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):bl[e.key]&&r.length?r[(s+bl[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Gr,"moveFocus");var uk="Quicker replies. Uses more of your plan";function Si(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===t:n===0)?0:-1,onKeyDown:o(i=>{let l=bl[i.key];if(!l||s)return;i.preventDefault();
let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"onKeyDown")}}o(Si,"radioProps");function lg({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){
let i=Mr(e),l=Pr(e),c=Pn.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effort",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"\
cs-b-mp-emodel",title:t.model,children:Je(t.model).name}):null]}),a("div",{"aria-label":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],f)=>m("button",{...Si(l.map(([h])=>h),
t.effort,f,h=>h!==t.effort&&s(h),n||i),"aria-checked":t.effort===d,disabled:n||i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(L,{name:"chec\
k",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"\
Default"},"b"),"The model’s own effort"]})]})}o(lg,"EffortColumn");function cg({speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a(
"div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[["normal",!1,"Standard","Standard speed"],["fast",!0,[a(L,{name:"zap",size:11},"zap"),"Fast"],uk]].map(([c,d,
p,u],f)=>a("button",{...Si(["normal","fast"],t?"fast":"normal",f,h=>h==="fast"!==t&&i(h==="fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClic\
k"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${se} finishes t\
his turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Providers":"Manage providers",a(L,{name:"chevron-right",size:11},"go")]})]})}o(cg,"SpeedBar");var fk=560,mk=500,hk=440;function gk(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(gk,"panelArea");function xl(e){let[t,n]=C(()=>{let s=je(e,"buildModelStars",[]);return new Set(
Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Ae(e,"buildModelStars",[...i])},"toggle")]}o(xl,"useModelStars");function dg({ctx:e,value:t,pending:n=null,waiting:r=!1,
confirm:s=null,options:i,onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:f=!1,effortLocked:h=!1,up:g=!0,draft:b=!1}){let[y,x]=C(!1),[A,w]=xl(e),k=G(null),N=G(null),v=i?.data,K=ae(()=>ml(
v),[v]),R=b?null:v,B={model:n?.model??t?.model??R?.model??null,provider:n?.provider??t?.provider??R?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},S=ae(()=>or(K),[K]),E=hl(
K,B.provider),M=E?.slug??B.provider,_=!!(v&&B.provider&&!E&&Array.isArray(v.providers)),P=E?.capabilities?.[B.model]??null,T=Ai(K,A,E?.slug),F=!T.needle&&T.activeTab===M&&es(M,P),O=B.model?Je(B.model).
name:"Default model",[W,U]=C(null),Q=!!(W&&W.width<mk),q=!!(W&&W.width<hk);pe(()=>{if(!y||!k.current?.getBoundingClientRect){U(null);return}let H=o(()=>{if(!k.current)return null;let le=k.current.getBoundingClientRect().
left,{start:Pe,end:$,clip:ne}=gk(k.current),re=Math.min(fk,$-Pe-24),Se=Math.max(Pe+12-le,Math.min(0,$-12-le-re));return U(fe=>fe&&fe.left===Se&&fe.width===re?fe:{left:Se,width:re}),ne},"measure"),ee=H(),
be=typeof ResizeObserver=="function"&&ee?new ResizeObserver(()=>H()):null;return be?.observe(ee),window.addEventListener("resize",H),()=>{be?.disconnect(),window.removeEventListener("resize",H)}},[y]),
D(()=>{if(!y)return;T.openTab(null),ss(()=>N.current?.focus?.());let H=o(be=>{k.current&&!k.current.contains(be.target)&&x(!1)},"away"),ee=o(be=>{be.key==="Escape"&&(be.preventDefault(),x(!1))},"key");
return document.addEventListener("mousedown",H),window.addEventListener("keydown",ee),()=>{document.removeEventListener("mousedown",H),window.removeEventListener("keydown",ee)}},[y]),D(()=>{s&&x(!0)},
[s?.message]);let ie=o(H=>{x(!1),!f&&(b||H.model!==B.model||H.provider!==M)&&l(Ua(B.fast,H),H)},"choose"),J=o(()=>x(!1),"close");return m("div",{className:"cs-b-mp",ref:k,children:[m("button",{"aria-e\
xpanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${_?" warn":""}`,disabled:f,onClick:o(()=>x(!y),"onClick"),title:B.model?`${B.model} · ${E?.name??B.provider??""}`:"Model and\
 effort",type:"button",children:[_?a(L,{name:"warning",size:12}):a(Ht,{className:"cs-b-mp-mark",letters:S.get(E?.slug)??bh(M),slug:M}),a("span",{className:"cs-b-mp-name",children:_?`${B.provider} is s\
igned out`:O}),_?null:a("span",{className:"cs-b-mp-dot",children:"·"}),_?null:a("span",{className:"cs-b-mp-effortname",children:Tr(B.effort)}),!_&&B.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(L,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${se} finishes this turn`,children:"next message"}):null,
a(L,{name:"chevron-down",size:11})]}),y?m("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${Q?" narrow":""}${q?" tiny":""}`,role:"dialog",style:W?{left:W.left,width:W.width}:
void 0,children:[s?m("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(j,{onClick:p,size:"sm",children:"Use it"}),a(j,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,m("div",{className:"cs-b-mp-body",children:[a(ki,{browse:T,failed:i?.isError,known:!!v,marks:S,narrow:Q,onChoose:ie,onConnect:ps(J),onStar:w,picked:o(H=>H.model===B.model&&
H.provider===M,"picked"),providers:K,search:N,stars:A,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(lg,{caps:P,disabled:f||h,narrow:Q,onEffort:c,shown:B})]}),
a(cg,{disabled:f||!!s,fast:B.fast,held:r,narrow:Q,onFast:o(H=>d(H,{model:B.model,provider:B.provider}),"onFast"),onManage:ps(J),speed:F})]}):null]})}o(dg,"ModelPicker");function pg({ctx:e,stored:t,chat:n,
disabled:r}){let s=Dr(n?.runtime??null);return a(dg,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Um(
t),"onCancelConfirm"),onConfirm:o(()=>{er(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{za(t,{effort:i})},"onEffort"),onFast:o(i=>{za(t,{fast:i})},"onFast"),onPick:o((i,l)=>{za(t,{...i,fastOk:es(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(pg,"ChatModelPicker");function lp({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(dg,{ctx:e,draft:!0,disabled:i,effortLocked:!gl(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(lp,"DraftModelPicker");var cp=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ei(e){return`Build ${cp(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Ei,"buildPrompt");var us={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function Ki({ctx:e,href:t,children:n,variant:r="link"}){return m(j,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(L,{name:"link-external",size:12})]})}o(Ki,"ExternalLink");function ug({command:e}){return m("div",{style:{...xd.row,gap:4},children:[a("code",{className:"font-mono",style:xd.code,children:e}),
a(da,{appearance:"icon",label:"Copy command",text:e})]})}o(ug,"CommandLine");async function Fr(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
I.notify({kind:"info",message:s?n:t})}}o(Fr,"revealOrCopy");function fg({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(Ki,{ctx:e,href:us.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(fg,"Footer");function yl({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(yl,"PageHead");function fs({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=C(!1);return a(yt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(j,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(L,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(fs,"AsyncButton");function mt({children:e}){return a("p",{className:"cs-lede",children:e})}o(mt,"Lede");function Lr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Lr,
"Small");function mg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(mg,"Facts");var hg="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Fe({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:hg,pathLength:100}),a("path",{className:"run",d:hg,pathLength:100})]}),a("span",{children:e})]})}
o(Fe,"Working");function dp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(dp,"playableSha");function bk(e){return e?.web?.buildId??dp(e)}o(bk,"playableIdentity");function ms(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=bk(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(ms,"playableUpdate");function bg(e,t){return t?.isError?ce(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":He(t.error,"run the player"):e?.
id===wt&&t?.data?.error?String(t.data.error):null}o(bg,"playerFailure");function jr({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||bg(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(j,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(L,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(jr,"PlayerNotice");function gg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Fe,{children:`Starting the player for ${e.title}…`})})}o(gg,"Starting");
var xk=8e3;function yk(e,t){let[n,r]=C(null);return D(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),xk);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(yk,"useFrameShown");function Ur({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:f=null}){let h=yk(c??null,s),g=null;if(e){let b=n?.data;bg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(mt,{children:b.error}),At(e)?null:a(fs,{icon:"comme\
nt-discussion",run:o(()=>Kn(p,e,Ei(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[h?null:a(gg,{game:e},"starting"),a(ef,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(gg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Fe,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,f]})}o(Ur,"PlayerStage");function hs({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(mt,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(j,{onClick:t,size:"sm",variant:"default",children:[a(L,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(hs,"PlayerAway");var xg=0,Ni=Gt(!0),gs=Gt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),yg=ue(null),vg=ue(null),Ag=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function wk(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||I.state.gateway.get()!=="open"||!t.isActive()||Ag(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?I.requestProfile(i.route,Qn,c,d):I.request(Qn,c,d),"queryFn")}).catch(
()=>{})}o(wk,"recoverOpen");function kg(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[z,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:Ag(l)+ +(l.state.fetchStatus!=="idle")}]));vg.set({target:t,isCurrent:n,attempts:i})}
o(kg,"recoverPlayerOpens");function wg(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(wg,"unavailable");function bs({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=Oe(Ni)&&d,f=Be(),h=Z(vg);Z(I.state.connectionId??yg),Z(I.state.profile??yg);let g=Re(),[b,y]=C(null),[x,A]=C(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:wg(s,null),key:++xg})),
[w,k]=C(null),N=b?.key===x.key?b:null,v=wg(s,N),K=l&&u?ms(s,N):null,B=x.visit!==g&&(!N||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==
v||K&&K!==x.build,S=B&&r&&!!N&&w!==x.key,E=B&&!S?{target:c,visit:g,id:t,reload:n,enabled:r,empty:v,build:K,key:++xg}:x;E!==x&&A(E),D(()=>{S&&Ca(()=>k(x.key))},[S,x.key,c,t,n,K]);let M=ae(()=>[z,"playe\
r",...e?[e]:[],E.id,E.reload,E.key],[e,E]),_=he({queryKey:M,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:P,buildId:T,romSha256:F,builtAt:O}=_.data??
{};return D(()=>{if(!r||!u||!h)return;let W=f.getQueryCache().find({queryKey:M,exact:!0}),U=h.attempts.get(W);U&&(h.attempts.delete(W),wk(f,W,E.id,U,h))},[r,u,h,f,M,E.id]),D(()=>{r&&P&&y({key:E.key,url:P,
buildId:T,romSha256:F,builtAt:O})},[E.key,r,P,T,F,O]),{player:_,opened:`${E.target}:${E.id}:${E.reload}`}}o(bs,"usePlayerQuery");var vk={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function pp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(pp,"targetKind");function wl(e,t){let n=pp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":vk[n]??"Part of the screen"}o(wl,"targetLabel");function Sg(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(Sg,"targetRect");async function xs(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await lt(Pf,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:He(n,"save screenshots")}}}o(xs,"saveCapture");function Ak(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(Ak,"annotationText");async function vl(e,t,n,r=()=>!0){if(!t||At(t)||!r())return;let{path:s,failure:i}=await xs(t,typeof n.image=="string"?n.image:"");r()&&(await Kn(e,t,Ak(t,n,s),r),i&&I.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(vl,"annotateGame");async function Al(e,t,n,r=()=>!0){if(!t||At(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await xs(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Kn(e,t,c,r),l&&I.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Al,"askAboutGame");function Eg(e){let[t,n]=C({}),r=e.frame.annotating;return D(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:ge((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(tt.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(tt.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(tt.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(tt.MARK_REMOVE,{id:s}),"remove")}}o(Eg,"useA\
nnotate");function Kg(e){let t=Sg(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(Kg,"markPosition");function kk(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${pp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(kk,"markDetail");async function Ng({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){I.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await xs(t,d.image)),!!l())){if(!i()){c(u);return}Sk({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(Ng,"sendMarks");function Sk({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${wl(u.
name,u.role)}`,image:u.image,detail:kk(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);tl(e,d,p),l&&I.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(Sk,"attachMarks");var Cg="[role^=menuitem]";function up({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=C(!1),d=G(null),p=G(null),u=o((f=!0)=>{c(!1),f&&p.current?.focus()},"close");return D(()=>{if(!l)
return;let f=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),h=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(Cg)?.focus(),window.addEventListener("po\
interdown",f,!0),window.addEventListener("keydown",h,!0),()=>{window.removeEventListener("pointerdown",f,!0),window.removeEventListener("keydown",h,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(L,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(f=>f.key==="Tab"?u(!1):Gr(f,f.currentTarget,Cg),"onKeyDown"),role:"menu",children:r.map(f=>m("button",{"aria\
-checked":f.checked??void 0,className:"cs-ip-pop-row",disabled:f.disabled,onClick:o(()=>{u(),s(f.id)},"onClick"),role:f.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[f.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:f.swatch}}):f.icon?a(L,{name:f.icon,size:13}):null,a("span",{children:f.label}),f.checked?a(L,{name:"check",size:12}):null]},f.id))}):null]})}o(up,"BarMe\
nu");var _n=Object.freeze(["fit",2,3,4]),ys=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),Ek=o(e=>({width:wd*e,height:wm*e}),"screenAt"),Kk=o(e=>{let t=wd*e/Am;return{width:t,height:t/vm}},"deviceAt");function Nk(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(Nk,"largestStep");function Bg(e,t,n){let r=e==="device"?Kk:Ek,s=Nk(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:_n.filter(l=>l==="fit"||l<=s)}}o(Bg,"playerSize");function ct({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(L,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(ct,"BarButton");function Ck({scale:e,fits:t,onScale:n}){
return a("span",{"aria-label":"Size",className:"cs-ip-seg",onKeyDown:o(s=>{let i=Gr(s,s.currentTarget,"[role=radio]");i&&n(_n[Number(i.dataset.index)])},"pick"),role:"radiogroup",children:_n.map((s,i)=>a(
"button",{"aria-checked":s===e,"data-index":i,disabled:!t.includes(s),onClick:o(()=>n(s),"onClick"),role:"radio",tabIndex:s===e?0:-1,title:s==="fit"?"As big as fits, in whole steps":`${s} times the Ga\
me Boy screen`,type:"button",children:ys(s)},String(s)))})}o(Ck,"ScalePicker");function Rg({title:e,hint:t,prefs:n,setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,panelToggle:p,onAnnotate:u,onShot:f,
onMore:h,onFull:g,onClose:b}){let y=s.find(x=>x.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:`\
Playing ${e}`}),a("span",{className:"cs-faint cs-ip-hint",children:t}),a("span",{className:"cs-grow"}),n.view==="device"?y?a(up,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,
checked:x.id===y.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:y.name}):null:a(Ck,{fits:l,onScale:o(x=>r({scale:x}),"onScale"),scale:n.scale}),a(ct,{icon:"device-mobile",label:"\
Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device",text:"Chromatic"}),p,a("span",{className:"cs-ip-sep"}),a(ct,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${se}`,onClick:u,text:"Annotate"}),a(ct,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(
()=>c.press("sound"),"onClick")}),a(ct,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(ct,{disabled:!d,icon:"devic\
e-camera",label:"Screenshot into the game's captures",onClick:f}),a(up,{disabled:!d,icon:"ellipsis",items:[{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"d\
ebug-stop":"record",label:c.recording?"Stop recording":"Record a video"}],label:"More",onPick:h}),a(ct,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(ct,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(Rg,"ControlBar");function Mg({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(L,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(ct,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(ct,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(Mg,"AnnotateBar");function Bk({mark:e,onColor:t}){let n=G(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(Bk,"Colors");function Rk({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:wl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:Kg(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(L,{name:"close",size:12})})]}),e.colors?.length?
a(Bk,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(Rk,"MarkCard");function Pg({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(Rk,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${se}. Change its colours here to try them on the frozen frame.`})]})}o(
Pg,"AnnotatePanel");var Mk=[["← ↑ ↓ →","move"],["Z","A"],["X","B"],["Enter","Start"],["P","Select"]];function Sl({className:e="cs-ip-keys"}){return a("div",{className:e,children:Mk.map(([t,n])=>m("span",{children:[
a("kbd",{children:t}),` ${n}`]},n))})}o(Sl,"KeyHints");var Pk={untested:`${se} didn’t test this`,review:"Needs your review",failed:`Failed in ${se}’s test`,reported:`Reported · ${se} is on it`};function Tk({
item:e,build:t,asking:n,onToggle:r,onWorked:s,onWrong:i}){let l=e.state==="fixed"?`Fixed in #${t} · check it again`:Pk[e.state];return m("li",{className:"cs-ip-check","data-state":e.state,children:[m(
"label",{children:[a("input",{checked:e.state==="done",disabled:e.state==="reported",onChange:o(c=>r(e,c.target.checked),"onChange"),type:"checkbox"}),m("span",{children:[a("span",{className:"cs-ip-ch\
eck-text",children:e.text}),l?a("em",{children:l}):null]})]}),n?m("div",{className:"cs-ip-ask",role:"group","aria-label":`What happened with ${e.text}`,children:[a("span",{children:"What happened?"}),
m("div",{className:"cs-row",children:[a(ct,{icon:"check",label:"It worked",onClick:o(()=>s(e),"onClick"),text:"It worked"}),a(ct,{icon:"comment-discussion",label:`Something's wrong: tell ${se}`,onClick:o(
()=>i(e),"onClick"),primary:!0,text:"Something’s wrong"})]})]}):null]})}o(Tk,"CheckItem");var _k=new Set(["untested","review","failed","fixed"]);function Ik({playtest:e,build:t,onWrong:n}){let[r,s]=C(
null),i=o((l,c)=>{c&&_k.has(l.state)?s(r===l.key?null:l.key):e.tick(l.key,c)},"toggle");return a("ul",{className:"cs-ip-checks",children:e.items.map(l=>a(Tk,{asking:r===l.key,build:t,item:l,onToggle:i,
onWorked:o(c=>{s(null),e.tick(c.key,!0)},"onWorked"),onWrong:o(c=>{s(null),n(c)},"onWrong")},l.key))})}o(Ik,"Checklist");function Dk({ready:e,onAsk:t,onAnnotate:n,onShot:r}){return m("div",{className:"\
cs-row cs-ip-moment",children:[a(ct,{disabled:!e,icon:"comment-discussion",label:`Ask ${se} about what the game shows now`,onClick:t,primary:!0,text:`Ask ${se}`}),a(ct,{disabled:!e,icon:"inspect",label:"\
Annotate",onClick:n,text:"Annotate"}),a(ct,{disabled:!e,icon:"device-camera",label:"Screenshot",onClick:r})]})}o(Dk,"Moment");var kl=o(({children:e,extra:t=null})=>m("div",{className:"cs-ip-sh",children:[
a("span",{children:e}),t]}),"Heading");function Tg({layout:e,note:t,playtest:n,build:r,ready:s,onWrong:i,onAsk:l,onAnnotate:c,onShot:d}){let[p,u]=C(n.items.length?"try":t?"note":"controls"),f=jo(),{done:h,
total:g}=n.counts,b={note:t?m("div",{className:"cs-ip-sec",children:[e==="side"?a(kl,{children:`${se}’s note`}):null,a("p",{className:"cs-ip-note",children:t})]}):null,try:g?m("div",{className:"cs-i\
p-sec",children:[e==="side"?a(kl,{extra:a("b",{className:"cs-ip-count",children:`${h}/${g}`}),children:"Try this"}):null,a(Ik,{build:r,onWrong:i,playtest:n})]}):null,controls:m("div",{className:"cs-ip\
-sec",children:[e==="side"?a(kl,{children:"Controls"}):null,a(Sl,{className:"cs-ip-keys stacked"})]})},y=m("div",{className:"cs-ip-sec",children:[e==="side"?a(kl,{children:"This moment"}):null,a(Dk,{onAnnotate:c,
onAsk:l,onShot:d,ready:s})]});if(e==="side")return m("aside",{"aria-label":"Play-test",className:"cs-ip-panel",children:[b.note,b.try,b.controls,y]});let x=[["try",g?`Try this · ${h}/${g}`:null],["no\
te",t?"Note":null],["controls","Controls"]].filter(([,w])=>w),A=b[p]?p:x[0][0];return m("div",{"aria-label":"Play-test",className:"cs-ip-panel tabs",children:[a("div",{"aria-label":"Play-test",className:"\
cs-ip-tabs",onKeyDown:o(w=>{let k=Gr(w,w.currentTarget,"[role=tab]");k&&u(k.dataset.tab)},"onKeyDown"),role:"tablist",children:x.map(([w,k])=>a("button",{"aria-controls":`${f}-panel`,"aria-selected":w===
A,"data-tab":w,id:`${f}-${w}`,onClick:o(()=>u(w),"onClick"),role:"tab",tabIndex:w===A?0:-1,type:"button",children:k},w))}),a("div",{"aria-labelledby":`${f}-${A}`,id:`${f}-panel`,role:"tabpanel",children:b[A]}),
y]})}o(Tg,"PlaytestPanel");function _g({counts:e,onOpen:t}){let n=e.complete;return m("button",{"aria-label":"Open the play-test panel",className:"cs-ip-fold",onClick:t,type:"button",children:[a(L,{name:"\
checklist",size:14}),e.total?a("span",{className:n?"cs-ip-pill ok":"cs-ip-pill",children:n?"✓":String(e.left)}):null,a("span",{className:"cs-ip-vt",children:n?"All checked":e.total?`Play-test · ${e.
left} left`:"Play-test"})]})}o(_g,"FoldedPanel");var Og="inlinePlayer",Ig={view:"screen",scale:"fit",finish:"",panel:!0},fp=ue(null);function Gg(e){let t={...Ig,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:_n.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Ig.finish,panel:t.panel!==!1}}o(Gg,"clean");var Dg=o(e=>fp.get()??Gg(e.storage.get(Og,null)),"current");function ws(e){
let t=Z(fp)??Dg(e),n=ge(r=>{let s=Gg({...Dg(e),...r});e.storage.set(Og,s),fp.set(s)},[]);return[t,n]}o(ws,"usePlayerPrefs");async function Fg({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await xs(e,n);s()&&(i?tl(t,[{key:i,path:i,name:"this frame"}],r):(Xo(t,r),I.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(Fg,"attachFrame");async function Lg({bridge:e,game:t,stored:n,playtest:r,item:s,canUseBackend:i}){i()&&(r.report(s.key,s.text),await Fg({game:t,
stored:n,canUseBackend:i,image:await e.snap(),text:`When I tried “${s.text}”, `}))}o(Lg,"reportCheck");async function jg({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await Fg({game:t,stored:n,
canUseBackend:r,image:await e.snap(),text:`About what ${t.title} shows here: `})}o(jg,"askAboutMoment");var Ok=12,Ug=o(e=>String(e).trim().toLowerCase(),"keyOf"),Gk={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},zg={failed:0,untested:1,review:1,todo:2};function Fk(e){
let t=o((s,i)=>(s??[]).map(l=>({key:Ug(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${Ug(s.id)}`,text:li(s),state:Gk[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>zg[s.state]-zg[i.state])}o(Fk,"reportChecks");var mp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function Wg(e,t,n={}){
let r=n[t]??mp(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([f,h])=>Number(f)>=Number(l)&&Number(f)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":"fixed",from:Number(l)}));for(let l of Fk(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.key]?"done":r.reported[l.
key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(Wg,"checklist");function $g(e,t,n,r){let s=e[t]??mp(),i={...s.ticks};return r?i[n]=!0:delete i[n],Hg({...e,[t]:{...s,ticks:i}})}
o($g,"withTick");function qg(e,t,n,r){let s=e[t]??mp(),i={...s.ticks};return delete i[n],Hg({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(qg,"withReport");function Hg(e){let t=Object.keys(e).
map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,Ok).map(n=>[n,e[n]]))}o(Hg,"trim");function Yg(e){let t=e.filter(r=>r.state==="done").length,n=e.filter(r=>r.state!=="done"&&r.state!==
"reported").length;return{done:t,total:e.length,left:n,complete:e.length>0&&t===e.length}}o(Yg,"progress");var Vg="playtest",Lk=40,Qg=o(e=>{let t=e.storage.get(Vg,null);return t&&typeof t=="object"?t:{}},"readAll");function Jg(e,t,n,r){let[s,i]=C(()=>Qg(e)[t]??{}),l=ge(d=>{let p=Qg(e),u=d(p[t]??{}),f=Object.
entries(p).filter(([h])=>h!==t);e.storage.set(Vg,Object.fromEntries([...f.slice(-(Lk-1)),[t,u]])),i(u)},[t]),c=ae(()=>n?Wg(r,n,s):[],[r,n,s]);return{items:c,counts:Yg(c),tick:ge((d,p)=>l(u=>$g(u,n,d,p)),
[l,n]),report:ge((d,p)=>l(u=>qg(u,n,d,p)),[l,n])}}o(Jg,"usePlaytest");var jk=300,Uk=220,zk=34,Wk=16,$k=760,qk=.74;function Hk(e){let[t,n]=C({width:0,height:typeof window>"u"?800:window.innerHeight});return pe(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=jt(s,r);return window.addEventListener("resize",s),s(),()=>{i?.(),window.removeEventListener("resize",s)}},[]),t}o(Hk,"useRoom");function Yk(e){let[t,n]=C(!1);
return D(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},
[]),t}o(Yk,"useFullScreen");function vs({ctx:e,game:t,stored:n,note:r,report:s,build:i,onClose:l,onFrame:c}){let d=`build:${t.id}`,p=Z($t),u=p===d,f=Oe(ka);D(()=>{(p===null||p==="page")&&Vt(d)},[p,d]),
D(()=>()=>Nn(d),[d]);let[h,g]=C(0),[b,y]=ws(e),x=f(),A=Oe(Ni)&&x,{key:w,canUseBackend:k}=Oe(gs),{player:N,opened:v}=bs({scope:"build",id:t.id,reload:h,game:t,queryFn:Sa(t.id,f),enabled:u,canRequest:x,
followBuild:!0,target:w}),K=G(null),R=G(null),B=ge(Me=>{R.current=Me,c(Me)},[c]),S=G(null),E=`${v}:${N.data?.buildId??N.data?.romSha256}`,M=u&&N.data?.url?`${E}:${N.data.url}`:null,_=G([]);D(()=>{let Me=_.
current.filter(ze=>ze.frame===R.current);if(_.current=A?[]:Me,A)for(let ze of Me)ze.submit()},[M,A]);let P=kr({ctx:e,frameKey:M,frameRef:R,scopeRef:K,visible:u}),T=Eg(P),F=Jg(e,t.id,i?.n??null,s),{aside:O}=Oe(
_r),[W,U]=C(()=>!O&&(F.counts.left>0||b.panel&&!F.counts.complete)),[Q,q]=C(!1),ie=Hk(K),J=Yk(S),H=T.active||W,ee=!!O&&!H,be=!ee&&ie.width>0&&ie.width<$k,le=F.counts.complete,Pe=G(b.panel);D(()=>{Pe.current!==
b.panel&&(Pe.current=b.panel,U(b.panel))},[b.panel]),D(()=>{le&&U(!1)},[le]),D(()=>{if(!T.active)return;let Me=o(ze=>{ze.key==="Escape"&&!ze.target?.closest?.("textarea, input")&&T.cancel()},"escape");
return window.addEventListener("keydown",Me),()=>window.removeEventListener("keydown",Me)},[T.active]);let $=N.data?.skins??[],ne=G(null),re=o(Me=>$.some(ze=>ze.id===Me),"has"),Se=ne.current?.frame===
M?ne.current.id:null,fe=re(b.finish)?b.finish:Se??N.data?.skin??"";re(fe)&&(ne.current={frame:M,id:fe});let _e=ae(()=>`view=${b.view}&color=${fe}`,[M]),Qe=!!N.data?.url&&P.frame.ready,Ne=o(()=>{P.send(
tt.VIEW,{view:b.view}),P.send(tt.FINISH,{id:fe})},"sync");D(()=>{Qe&&Ne()},[Qe,b.view,fe]);let Ce=ee?Uk:be?0:H?jk:zk,ke=J?{width:screen.width,height:screen.height}:{width:Math.max(160,ie.width-Ce-2*Wk),
height:Math.max(144,Math.round(ie.height*qk))},me=Bg(b.view,b.scale,ke);D(()=>{ee&&K.current?.scrollIntoView?.({block:"end"})},[ee,me.height]);let pt=o(()=>{U(!W),y({panel:!W})},"togglePanel"),qe={onAsk:o(
()=>{jg({bridge:P,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:T.start,onShot:o(()=>P.press("screenshot"),"onShot")},Bt=o(async()=>{let Me=R.current;if(Me){q(!0);try{await Ng({bridge:P,build:i?.
n??null,game:t,notes:T.notes,stored:n,canUseBackend:k,sameFrame:o(()=>R.current===Me,"sameFrame"),defer:o(ze=>_.current.push({frame:Me,submit:ze}),"defer")})}finally{q(!1)}}},"done"),Rt=T.active?a(Pg,
{annotate:T,layout:be?"tabs":"side"}):W?a(Tg,{...qe,build:i?.n??null,layout:be?"tabs":"side",note:r,onWrong:o(Me=>{Lg({bridge:P,game:t,item:Me,playtest:F,stored:n,canUseBackend:k})},"onWrong"),playtest:F,
ready:Qe}):ee?m("div",{className:"cs-ip-aside",children:[a(Sl,{}),O]}):be?null:a(_g,{counts:F.counts,onOpen:pt}),Mt=T.active?a(Mg,{busy:Q,count:T.marks.length,onCancel:T.cancel,onDone:o(()=>{Bt()},"on\
Done"),title:t.title}):a(Rg,{...qe,fits:me.fits,finish:fe,frame:P.frame,hint:P.focused?"keys go to the game":"click the game to play",onClose:l,onFull:o(()=>{S.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onMore:o(Me=>Me==="restart"?P.press("restart"):P.press("record-video"),"onMore"),panelToggle:a(ct,{icon:"checklist",label:"Play-test panel",onClick:pt,pressed:W,text:"Play-test"}),prefs:b,
ready:Qe,setPrefs:y,skins:$,title:t.title}),rn=u?m("div",{className:"cs-ip-stage",children:[a(jr,{game:t,onRefresh:o(()=>g(Me=>Me+1),"onRefresh"),player:N,refreshing:N.isFetching}),a("div",{className:"\
cs-ip-screen","data-view":b.view,ref:S,children:a("div",{className:"cs-ip-fit",style:{width:`${me.width}px`,height:`${me.height}px`},children:a(Ur,{ctx:e,frameKey:E,frameRef:B,game:t,player:N,query:_e,
ready:Qe,visible:!0})})})]}):a(hs,{onBring:o(()=>Vt(d),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:be?"cs-ip narrow":"cs-ip",ref:K,children:[Mt,
m("div",{className:"cs-ip-body",children:[rn,be?null:Rt]}),be?Rt:null,H||ee?null:a(Sl,{})]})}o(vs,"InlinePlayer");var El=new Map,Ci;function Qk(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ci??=new IntersectionObserver(n=>{for(let r of n)El.get(r.target)?.(r.isIntersecting)}),El.set(e,t),Ci.
observe(e),()=>{El.delete(e),Ci.unobserve(e),El.size||(Ci.disconnect(),Ci=null)}}o(Qk,"observe");function As(e=!0){let t=G(null),[n,r]=C(!1);return D(()=>e&&t.current?Qk(t.current,r):void 0,[e]),[t,n]}
o(As,"useOnScreen");var Vk={get:o(()=>null,"get")};function Xg(e,t){let n=Z(I.state.profile??Vk),r=at().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=he({queryKey:[z,"gameImage",r,i,s],queryFn:o(async()=>{let c=await lt(
Of,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(Xg,"useGameImageQuery");function Kl(e,t){return Xg(e,t).image}o(Kl,"useGameImage");function zr(e){let[t,n]=As(!!e?.imageVersion),{image:r,pending:s}=Xg(
e,n);return[t,r,s]}o(zr,"useVisibleGameImage");function Zg({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Zg,"Screen");function In(e,t=!1){return!!(e?.webExport&&dp(e)||t&&e?.rom)}o(In,"canPlayInBuild");function Jk({game:e}){let[t,n]=zr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Zg,{className:"cs-b-p\
c-img",game:e,image:n})})}o(Jk,"PlayScreen");function vo({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(Jk,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(L,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(vo,"PlayCard");function eb(e=null,t=void 0){let n=ue(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=De(ha,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.
set(ce(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Jo.get(),since:n,capture:s,startedChat:e}}o(eb,"selectionState");async function hp(e,t){let n=eb(e,t);return await n.
capture(),n}o(hp,"playerSelection");function Nl(){let e=ue(eb()),t=ue(null),n=null,r=o(i=>Qo(`build:${t.get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,
accept:s,leave:r,async choose(i){let l=i?hp():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}o(Nl,"createBuildPlayerVisit");function tb({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,c=Z(t),d=ge(k=>t.
set(k?l:null),[t,l]),{openFor:p,since:u,capture:f}=Z(e),h=Z(u),g=Z(Jo),b=g[l],y=b?.fromHistory?b:null;D(()=>{f()},[f,y]),D(()=>{if(!l||s?.busy||s?.opening)return;let k=e.get(),N=b&&b.seq>(k.seen[l]?.seq??
0),v=k.startedChat&&[b?.sessionId,b?.conversationId].some(R=>R===k.startedChat||Zt.get(R)===k.startedChat),K=Number.isFinite(b?.t)?typeof h=="number"&&b.t>h:!y&&h!==void 0;k.since===u&&N&&(v||K)&&e.set(
{...k,openFor:l,seen:g})},[e,l,g,b,y,u,h,s?.busy,s?.opening]);let x=h!==void 0,A=i&&!s?.busy&&!s?.opening&&!s?.missing&&!s?.failure;return{playerOpen:!!(x&&A&&l&&p===l&&In(r,c===l)),onFrame:d,onPlay:o(
()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.set({...e.get(),openFor:null,seen:Jo.get()})),"onClosePlayer")}}o(tb,"useInlinePlayer");function nb({chat:e,onStop:t}){let n=tn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(f=>f.kind==="tools"&&f.tools.some(h=>h.state==="running")),i=s?[...s.
tools].reverse().find(f=>f.state==="running"):null,l=e.waiting||e.items.some(f=>(f.kind==="clarify"||f.kind==="approval")&&!f.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${se} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${se} is ${St(i)[0].replace(/^./,f=>f.toLowerCase())}`:e.activity==="writing"?`${se} is writing`:e.activity==="compacting"?`${se} is tidying up the conversation`:e.activity==="prepa\
ring"?`${se} is getting the next step ready`:`${se} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${se} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:cs(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:o(()=>Bn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(nb,"BuildStatus");var Xk=new Set(["project_create","project_create_blank","project_select"]);function rb(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(Xk.has(ot(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(rb,"rootOf");var ks=Gt(()=>{});var Zk=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function ob(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(Zk)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(ob,"readingPlace");var Cl=new Map;function sb(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
Cl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):Cl.delete(e)}o(sb,"keepPlace");function gp(e,t,n){let r=t.findIndex(s=>s.key===Cl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(gp,"placeLimit");function ib(e,t){let n=Cl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(ib,"returnToPlace");function ab(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(ab,"firstSend");function lb(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(lb,"settleEntries");var eS={added:"+",changed:"~",removed:"−"};function cb(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(rs(r)?r:os(t,r));return s?{path:s,version:n,kind:sr(s),step:e.text}:null}o(cb,"changeImage");
function db(e,t){let n=sl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:cb(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&Zd.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(f=>f.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:ft(u),unlisted:!0,image:cb({asset:u,text:ft(u)},t,c)}))],edited:l,primary:i}}o(db,"buildCardArt");function tS({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=Br(t?e:null,c),u=Br(e,d),f=Oe(qt),[h,g]=C(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let y=u.asset.sprite?.name||u.asset.name,
x=o(async()=>{g("busy");try{let k=await De(df,{path:e,root:f,version:p.asset.versionId},2e4);if(!k?.ok)throw new Error(k?.error??"It could not be put back.");Xa(e,k.path),g("undone")}catch(k){g(null),
I.notify({kind:"error",message:`Could not undo ${y}: ${ce(k).message}`})}},"undo"),A=o((k,N,v)=>a("button",{"aria-label":b?`Look closer at ${N.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(K=>i?.({path:e,version:v?d:c,kind:sr(e),step:N},K.currentTarget),"onClick"),type:"button",children:a(Mn,{loaded:k})}),"side"),w=b&&r&&h!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.asset,b?"A\
fter":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&h!=="undone"?a(j,{disabled:h==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&h!==
"undone"?a(j,{disabled:h==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),w&&h==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(j,{onClick:o(()=>l?.(`I put back the earlier version of ${ft(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(tS,"BeforeAfter");function pb({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:eS[e.kind]??"~"}),e.image?a(ho,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(pb,"ChangeRow");function nS({change:e,onOpen:t}){let{state:n}=Br(e.image.path,
e.image.version);return n==="none"?null:a(pb,{change:e,onOpen:t})}o(nS,"UnlistedRow");function rS({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?nS:
pb,{change:n,onOpen:t},r))})}o(rS,"ChangeList");function ub({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(L,{name:e,size:13})})}o(ub,"Mark");function bp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>m("li",{children:[a(ub,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(bp,"Lines");function Ss({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Ss,"Section");function fb({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:f,onSend:h,playLabel:g}){let[b,y]=C(!1),x=s?.state==="failed",{changes:A,edited:w}=e,{tested:k,failed:N,untested:v}=Mm(l),K=l?.notes??
[],R=l?.difficulty,B=i.unfinished,S=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?ft(t):"Done"),E=l?.summary,M=[...new Set([t,...w])].filter(Boolean),_=[[k.length,"check","ok","play-tested"],
[N.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[K.length,"warning","warn",K.length===1?"note":"notes"]].filter(([O])=>O),P=E||A.length||_.length||R||B||n,T=M.map(O=>a(tS,
{actions:d&&!u,alone:!s&&O===t,from:i.startedAt,onOpen:f,onSend:h,path:O,to:i.endedAt},O)),F=p&&!x;return m("div",{className:x?"cs-b-bc bad":F?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...F?T:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:F?S:void 0,children:S}),x?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?Ir(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,B?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...F?[]:T,_.length?a("ul",{className:"cs-b-bc-counts",
children:_.map(([O,W,U,Q])=>m("li",{children:[a(ub,{icon:W,tone:U}),a("b",{children:O}),a("span",{children:Q})]},Q))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${se} to fix it`})}):null,P?m("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>y(!b),"onClick"),type:"button",children:["Details",a(L,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?m("div",{className:"cs-b-bc-details",children:[E?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:E}):null,B?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[B.reason,B.notCurrent,...B.notVerified].
filter(Boolean).map((O,W)=>a("p",{children:O},W))]}):null,A.length?a(Ss,{heading:A.every(O=>O.kind==="added")?"Made":"Changed",wide:!0,children:a(rS,{changes:A,onOpen:f})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,k.length?a(Ss,{heading:"Play-tested",wide:!0,children:a(bp,{icon:"check",lines:k,tone:"ok"})}):null,N.length?a(Ss,{heading:"Failed",wide:!0,children:a(bp,{icon:"close",
lines:N,tone:"bad"})}):null,v.length?a(Ss,{heading:"Not tested",children:a(bp,{icon:"circle-large",lines:v,one:!0})}):null,K.length?a(Ss,{heading:"You might notice",children:K.map((O,W)=>a("p",{children:O},
W))}):null,R?a(Ss,{heading:"Difficulty",children:a("p",{children:R})}):null]}):null]})}o(fb,"BuildCard");function mb({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>Xo(e,n),"onClick"),type:"button",children:n},n))})}o(mb,"NextSteps");function hb({frames:e,onOpen:t}){let[n,r]=C(0),[s,i]=C(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Lt(c.path,c.version),p=l===e.length-1;return D(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(ho,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(L,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(hb,"FrameReplay");function gb({helper:e,now:t}){let n=ar(e,t),r=eg(e),s=[e.model?["Model",Je(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Or(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(gb,"HelperCard");function Bl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=Zh(e),time:c=null}){let[d,p]=C(!1),u=fl[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(yo,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Or(ar(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
L,{name:"chevron-right",size:12})})]}),d&&s?a(gb,{helper:e,now:t}):null]})}o(Bl,"HelperRow");function oS({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(oS,"Summary");function bb({helpers:e,stored:t,picked:n=null}){
let[r,s]=C(!1),i=e.some(d=>d.status==="working"),l=tn(i),c=e.map(d=>a(Bl,{helper:d,now:l,onOpen:o(()=>La(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(yo,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(oS,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Or(tg(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(L,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(bb,"HelperGroup");function xb({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Bl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>La(n,e.helper):null,time:Ir(t),title:s})})}o(xb,"HelperNotice");function yb({helpers:e,stored:t}){let[n,r]=C(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await Wa(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(j,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(yb,"HelperWaiting");var sS="800px 0px",wb=new WeakMap;function iS(e,t){let n=e.closest(".cs-b-tx"),r=wb.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:sS})},wb.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(iS,"whenNear");function vb(){let e=G(null),[t,n]=C(
typeof IntersectionObserver!="function");return D(()=>t||!e.current?void 0:iS(e.current,()=>n(!0)),[t]),[e,t]}o(vb,"useNearView");function Es({since:e}){let t=tn(!!e);return e?cs(t-e):""}o(Es,"Elapsed");var aS=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Ab(e){let[t,n]=C({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
aS()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(Ab,"useFoldBody");var Rl=/\s*\((recommended|suggested)\)\s*$/i;function lS({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=C({}),[l,c]=C({}),[d,p]=C(!1),u=r.every(b=>s[b.qid]),f=o((b,y)=>i(x=>({...x,[b]:y})),"pick"),h=G(null);D(()=>{let b=o(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let A=Number(y.key),w=r.find(N=>!s[N.qid])??r[r.length-1],k=Array.isArray(w?.choices)?w.choices:[];A>=1&&A<=k.length&&(y.preventDefault(),f(w.qid,k[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await Fd(e,t,s)}finally{p(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((b,y)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,A)=>{let w=Rl.test(x),k=x.replace(Rl,"");return m("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>f(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:k}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let A=x.target.value;c(w=>({...w,[b.qid]:A})),f(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),m("div",{className:"cs-row",children:[a(j,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${se} is waiting for you`}),a(j,{onClick:o(()=>Bn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(lS,"BuildQuestions");function kb({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>pi[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(L,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${se} needs your OK`:`${se} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(i=>a(j,
{onClick:o(()=>{Fd(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:pi[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:o(()=>Bn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(lS,{item:t,stored:e})]})}o(kb,"BuildPromptCard");var Ml="cs-b-fold";function cS({text:e}){let t=G(null),[n,r]=C(!1),[s,i]=C(!1),l=G(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");pe(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),pe(()=>jt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(Ml,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(cS,"Thought");function Pl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(L,{name:t?"thinking":"comment",size:12})}),t?a(cS,{text:e.text.trim()}):
a(en,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(Pl,"Said");function dS({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(L,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Rl,"")},r))}):null]})}o(dS,"Answered");function Ao({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?cs(e-t):""}),n]})}o(Ao,
"TraceRow");function pS({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(ph,{asset:n})},`${n.path}\
#${n.version}`))})}o(pS,"AssetStack");function Bi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=jo(),[u,f]=fi(c&&`fold:${c}`,null),h=u?.live===
t?u.shown:t&&!d,g=Ab(h&&e.entries.length>0),b=G(null),y=G(!1);pe(()=>{let S=b.current?.parentElement.nextElementSibling;!h&&y.current&&(y.current=!1,b.current.focus()),S&&(S.inert=!h)},[h]);let x=e.steps.
length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(L,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),k=n&&r?ls(r-n):null,N=t?e.running?St(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(S=>S.type==="thought")?"Thought":"Activity",K=new Map;for(let S of e.assets){let E=K.get(S.version)??
[];E.push(S),K.set(S.version,E)}let R=sl(e,i),B=g.drawn?e.entries.map((S,E)=>S.type==="step"?a(Ao,{at:S.tool.startedAt,since:n,children:a(bo,{assets:K.get(S.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:S.tool})},S.tool.id??`step${E}`):a(Ao,{at:S.item.at,since:n,children:S.type==="asked"?a(dS,{item:S.item}):a(Pl,{item:S.item,onOpenAsset:l,root:i,thought:S.type==="thought"})},`${S.type}${E}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>f({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),N?a("b",{children:N}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(Es,{since:n})}):k?a("span",{className:"cs-b-dur",children:k}):null,a(L,{name:h?"chevron-down":"chevron-right",size:12})]}),R.length&&!h?m("button",{"aria-la\
bel":`See the ${R.length===1?"picture":`${R.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(S=>l?.(R[0],S.currentTarget),"onClick"),type:"button",children:[a(pS,{assets:R}),a("\
span",{children:`${R.length} ${R.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:o(()=>y.current=!1,
"onBlur"),onFocus:o(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:B})})}):null]})}o(Bi,"Worked");function Sb({user:e,notice:t=null,stored:n}){return e.notice?a(xb,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Qa,{item:r},Sr(r)))}):null,a("span",{children:e.text})]})}o(Sb,"UserMessage");function uS({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:f,onPlay:h,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:A,helpers:w=null,pickedHelper:k=null}){let N=w?.helpers??[],v=_h(xi(e,d),w?.stepIds??
[]),K=N.filter(Ne=>Ne.status==="working"&&(Ne.waited||!t)),R=e.user,B=v.end,S=B?.at??null,E=t||e.items.length>0,M=R?.at??B?.startedAt??null,_=Oe(_r).quiet,P=t||!_&&v.entries.length>0,T=B?.status==="co\
mplete"&&l?.state==="failed"?"error":B?.status??null,F=v.report,O=!t&&(l||F),W=t?null:db(v,d),U=l?.state==="failed"?null:W?.primary,Q=v.frames,q=Q.at(-1)??null,ie=[...v.assets];for(let Ne of[...Q,...gi(
v.replies,d),...W?.changes.map(Ce=>Ce.image)??[]])Ne&&!ie.some(Ce=>Ce.path===Ne.path&&Ce.version===Ne.version)&&ie.push(Ne);let J=G(null);J.current=ie;let H=ge((Ne,Ce)=>{let ke=J.current,me=ke.findIndex(
pt=>pt.path===Ne.path&&pt.version===Ne.version);me===-1?y([...ke,Ne],ke.length,Ce):y(ke,me,Ce)},[y]),ee=f&&!s,[be,le]=vb(),Pe=!t&&l?.state!=="failed"&&!U&&q?a(hb,{frames:Q,onOpen:H}):null,$=U?l?[]:[U]:
Pe?Q.map(Ne=>Ne.path):[],ne=null,re=null;i&&c&&(s?re=O?a("span",{children:`Playable again when ${se} finishes`}):null:ee?ne=a(vs,{build:l,ctx:p,game:c,note:v.note,onClose:g,onFrame:b,report:F,stored:u},
`player:${c.id}`):In(c)?ne=a(vo,{game:c,onPlay:h,state:"ready"}):ne=a(vo,{game:c,state:"unplayable"}));let Se=ee||O||U?null:ne,fe=O||U?a(fb,{art:W,primary:U,replay:Pe,play:ee?null:ne,at:S,build:l,chatBusy:s,
isLast:A,line:!!l&&!i,onOpenAsset:H,onSend:x,parts:{...v,startedAt:M??null,endedAt:B?.at??null},playLabel:re,report:F}):Pe,_e=v.outro.map((Ne,Ce)=>a(en,{item:Ne,featuredPaths:$,onOpenAsset:H,root:d},`\
o${Ce}`)),Qe=m("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:be,children:[R?a(Sb,{notice:w?.notice,stored:u,user:R}):null,...e.items.filter(Ne=>Ne.kind==="user"&&Ne.followup).
map((Ne,Ce)=>a(Sb,{user:Ne},Ne.submission??`followup${Ce}`)),E?m("div",{className:"cs-b-her",children:[R?.model&&r&&(R.model!==r.model||(R.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${Je(
R.model).name}${R.effort?` · ${Tr(R.effort)}`:""}`}):null,...v.intro.map((Ne,Ce)=>a(en,{item:Ne,featuredPaths:$,onOpenAsset:H,root:d},`i${Ce}`)),P?a(Bi,{endedAt:B?.at??null,folded:_,foldKey:u&&`${u}:${e.
key}`,live:t,onOpenAsset:H,parts:v,root:d,startedAt:M??n??(t?Date.now():null),status:T},"worked"):null,N.length?a(bb,{helpers:N,picked:k,stored:u},"helpers"):null,K.length?a(yb,{helpers:K,stored:u},"w\
aiting"):null,..._e,fe,ee?ne:null,Se&&v.note?m("div",{className:"cs-b-bc",children:[Se,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):Se,...v.errors.
map((Ne,Ce)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(L,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:Ne.
text}),A&&!s&&Ne.resend?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>x(Ne.resend.text,Ne.resend.shown,Ne.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):
null]},`e${Ce}`)),v.buildFailed&&!t&&!O?m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(L,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"\
cs-small",children:v.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`\
Ask ${se} to fix it`})}):null]}):null,B?.status==="interrupted"&&A&&!s?m("div",{className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still pl\
ays."}),a(j,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,A&&!s&&!t?a(mb,{stored:u,suggestions:F?.suggestions}):null]}):null]});
return a(mo.Provider,{value:!le,children:Qe})}o(uS,"TurnView");var fS=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Eb=vr(uS,(e,t)=>fS(e.turn.items,t.turn.items)&&e.turn.user===t.
turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===
t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===
t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Ks=40,Kb=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Nb({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:f}){
let h=Oe(_r),g=t?.items??[],b=ae(()=>ir(g),[g]),y=G(new Map),x=ae(()=>{let $=new Map;for(let ne of ol(b)){let re=JSON.stringify(ne),Se=y.current.get(ne.key),fe=Se&&Se.sig===re?Se.build:ne;y.current.set(
ne.key,{sig:re,build:fe}),$.set(ne.index,fe)}return $},[b]),A=G(new Map),w=ae(()=>{let $=new Map;for(let[ne,re]of al(b,t?.helpers)){let Se=JSON.stringify(re),fe=A.current.get(ne);A.current.set(ne,fe&&
fe.sig===Se?fe:{sig:Se,bundle:re}),$.set(ne,A.current.get(ne).bundle)}return $},[b,t?.helpers]),k=Z(Zo),N=ae(()=>k?.stored===n?ll(w,k):null,[w,k,n]),v=Oe(qt),K=G(null),R=G(!0),[B,S]=C(!1),[E,M]=C(()=>gp(
n,b,Ks)??Ks),_=G(!1),P=!!t?.busy;pe(()=>{let $=gp(n,b,Ks);_.current=$!==null,R.current=$===null,M($??Ks),S($!==null)},[n]),pe(()=>{ab(g)||lb(K.current)},[n,E]);let T=G(null);pe(()=>{let $=K.current;$&&
(_.current?(_.current=!1,ib(n,$),O()):T.current!=null?($.scrollTop=$.scrollHeight-T.current,T.current=null):R.current?$.scrollTop=$.scrollHeight:S(!0))},[g,t?.queued,E]);let F=G(null),O=o(()=>{F.current=
ob(K.current)},"noteReading");D(()=>{let $=K.current,ne=$?.firstElementChild;if(!ne||typeof ResizeObserver!="function")return;let re=new ResizeObserver(()=>{let fe=F.current;T.current==null&&(R.current?
$.scrollTop=$.scrollHeight:fe?.node.isConnected&&($.scrollTop+=fe.node.getBoundingClientRect().top-$.getBoundingClientRect().top-fe.offset,R.current=!!fe.closing&&Kb($),S(_e=>_e&&!R.current)))}),Se=o(
fe=>{R.current=!1,F.current={...fe.detail,node:fe.target,offset:fe.target.getBoundingClientRect().top-$.getBoundingClientRect().top}},"hold");return re.observe(ne),$.addEventListener(Ml,Se),()=>{re.disconnect(),
$.removeEventListener(Ml,Se)}},[n]);let W=o(()=>{let $=K.current;$&&(R.current=Kb($),O(),sb(n,$,R.current),R.current&&B&&S(!1))},"onScroll"),U=o(()=>{let $=K.current;R.current=!0,S(!1),$?.scrollTo?.({
behavior:"smooth",top:$.scrollHeight})},"jump"),[Q,q]=C(null);D(()=>{if(!u)return;let $=b.findIndex(re=>re.key===u.key);if($===-1)return;if($<b.length-E){M(b.length-$);return}let ne=K.current?.querySelector?.(
`[data-turn="${u.key}"]`);ne&&(f(null),R.current=!1,ne.scrollIntoView?.({block:"start"}),O(),q({node:ne}))},[u,E,b,f]),D(()=>{if(!Q)return;let{node:$}=Q;$.setAttribute("data-flash","true");let ne=setTimeout(
()=>$.removeAttribute("data-flash"),1600);return()=>{clearTimeout(ne),$.removeAttribute("data-flash")}},[Q]);let ie=Oe(ks),J=ge(($,ne,re)=>ie({assets:$,index:ne,opener:re}),[ie]),H=ae(()=>{for(let $=b.
length-1;$>=0;$-=1)if(Ch(b[$]))return $;return-1},[b]),ee=Math.max(0,b.length-E),be=b.length-1,le=ae(()=>{let $=[],ne=null;return b.forEach((re,Se)=>{$[Se]=ne,re.user?.model&&(ne={model:re.user.model,
effort:re.user.effort??""})}),$},[b]),Pe=pl(t);return a(vi.Provider,{value:Pe,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:W,ref:K,children:m("div",{className:"\
cs-b-col",children:[ee>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:o(()=>{let $=K.current;T.current=$?$.scrollHeight-$.scrollTop:null,M(ne=>ne+Ks)},"onClick"),size:"sm",variant:"ghost",children:`\
Show ${Math.min(ee,Ks)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ee).map(($,ne)=>{let re=ee+ne;return a(Eb,{build:x.get(re)??null,chatBusy:P,ctx:e,game:re===H?r:null,isLast:re===
be,helpers:w.get($.key)??null,pickedHelper:w.get($.key)?.helpers.includes(N)?N:null,latestBuild:re===H,live:P&&re===be,turnStartedAt:P&&re===be?t?.turnStartedAt??null:null,previousModel:le[re]??null,onClosePlayer:l,
onFrame:c,onOpenAsset:J,onPlay:i,onSend:d,playerOpen:re===H&&s,root:v,stored:n,turn:$},$.key)}),...Id(t).map(($,ne)=>m("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.
lost?.length?"Waiting · sent when you continue":`Queued · ${se} reads this when it finishes`}),a("span",{children:$.text})]},`q${ne}`)),t?.lost?.length&&!P?a(mS,{chat:t,stored:n},"lost"):null,H===-1&&
(s||In(r))&&b.length&&!P?a("div",{className:"cs-b-her",children:s?a(vs,{ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(vo,{game:r,onPlay:i,state:"ready"})}):null,h.tail]})}),
B?m("button",{className:"cs-b-jump",onClick:U,type:"button",children:[a(L,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(Nb,"Transcript");function mS({chat:e,stored:t}){let n=Id(e).length,r=Ba();
return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(L,{name:"debug-pause",size:14}),a("b",{children:`${se} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${se} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${se} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.resuming||r),onClick:o(
()=>{nh(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(mS,"LostTurnCard");async function Dn(e){let t=await De(Bf,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Dn,"buildRpc");function Cb({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Es,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(Cb,"BuildPill");var hS=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Bb({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=C(!1),[d,p]=C(null),[u,f]=C(null),[h,g]=C(!1),b=G(null);D(()=>{
if(!l){f(null);return}let N=!0;p(null),$a(n.id,r).then(R=>N&&p(R)).catch(()=>N&&p(!1));let v=o(R=>{b.current&&!b.current.contains(R.target)&&c(!1)},"onDown"),K=o(R=>{R.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",K),()=>{N=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",K)}},[l,n.id,r,e]);let y=e[e.
length-1]??null,x=[...e].reverse().map(N=>({build:N,snapshot:qa(N,d),key:N.key})),A=x.find(({build:N,snapshot:v})=>N.state==="built"||N.state==="unknown"&&v)?.build??null,w=new Set(x.map(N=>N.snapshot?.
id)),k=[];for(let N of Array.isArray(d)?d:[]){let v=String(N.id),K=N.builds?.length||N.reason==="build"&&!N.buildRefs?.length,R=N.reason==="before-restore"||Number.isFinite(N.backup?.at),B=Number.isFinite(
N.backup?.at)?N.backup.at:N.at,S=new Date(B);(R||K&&!w.has(v))&&Number.isFinite(B)&&Number.isFinite(S.getTime())&&k.push({key:`snapshot:${v}`,snapshot:{id:v},at:B,savedAt:hS.format(S),backup:R})}return x.
push(...k.sort((N,v)=>v.at-N.at)),m("div",{className:"cs-b-swwrap",ref:b,children:[m(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(L,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(L,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:N,snapshot:v,key:K,savedAt:R,
backup:B})=>{let S=N===y,E=N===A,M=!N||N.state!=="failed"&&!(E&&S&&n.state!=="changed"),_=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,P=N?.title??(B?"Before-restore backup":"Saved snaps\
hot"),T=N?`build #${N.n}`:`${P.toLowerCase()} from ${R}`,F=N?[N.endAt?Ir(N.endAt):null,N.unfinished?"unfinished":null,N.state==="failed"?"didn’t finish":N.state==="unknown"&&!v?"outcome unknown":E?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):B?`${R} · ${v.id}`:R;return m("div",{className:S?"cs-b-brow on":"cs-b-brow",children:[N?a("span",{className:`\
cs-b-bn${N.state==="failed"?" bad":S?"":" old"}`,children:`#${N.n}`}):a(L,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:F})]}),u?.key===
K?m("span",{className:"cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${T}`,disabled:h||t||!_||!M,onClick:o(async()=>{g(!0);try{await i(v,T,N?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:h?"Restoring…":N?`Restore #${N.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:o(()=>f(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[N?a(j,{onClick:o(()=>{c(!1),s(K)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,M?a(yt,{label:t?`Wait until ${se} finishes`:v?`Put the game back to ${T}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!v,onClick:o(
()=>f({key:K,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},K)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(Bb,"BuildsMenu");async function Rb(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await De(Rf,{game:e,...t},6e4)}catch(d){return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ce(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return I.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return I.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return I.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ce(d).message}`}),!0}return I.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(Rb,"restoreProjectBuild");var gS="/settings?tab=providers";function bS(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(bS,"noProviderReady");function Mb(){
let e=Dr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!bS(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(L,{name:"warning",size:14}),m("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${ye} profile yet.`}),` ${se} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${ye}.`]}),m(j,{onClick:o(()=>I.navigate?.(gS),"onClick"),size:"sm",variant:"outline",children:[a(L,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(Mb,"ProviderNotice");var cr=ue({idea:"",plan:!1,rev:0}),Mi=ue(!1),Pb="buildNewGame",Tb="buildStartWith",Ns=ue(!1),Ri=null,xS=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:
0}),"clean");function yS(e){Ae(Ri,Pb,e.idea||e.plan!==Ns.get()?{idea:e.idea,plan:e.plan}:null)}o(yS,"save");function _b(e){Ri=e??null;try{Ns.set(Ri?.storage?.get(Tb,null)==="plan");let t=Ri?.storage?.
get(Pb,null);cr.set({...xS(t&&typeof t=="object"?t:{plan:Ns.get()}),rev:cr.get().rev})}catch{}}o(_b,"restoreNewGameDraft");function Pi(e){let t=cr.get(),n={...t,...e,rev:t.rev+1};cr.set(n),yS(n)}o(Pi,
"editNewGameDraft");function Ib(e){cr.get().rev===e&&Pi({idea:"",plan:Ns.get()})}o(Ib,"clearNewGameDraft");function Tl(){let e=o(t=>{Ns.set(t),Ae(Ri,Tb,t?"plan":"build"),cr.get().idea||Pi({plan:t})},"\
choose");return[Z(Ns),e]}o(Tl,"useStartPlan");var wS=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Db({onStart:e,picker:t=null,updating:n=!1}){let r=Z(cr),s=r.idea,i=r.plan?"plan":"build",l=o(h=>Pi({idea:h}),"setIdea"),
c=o(h=>Pi({plan:h==="plan"}),"setMode"),d=Z(Mi),p=G(null);pe(()=>{let h=p.current;h&&(h.style.height="auto",h.style.height=`${Math.min(Math.max(h.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(Mi.
get()||!s.trim()||n)return;let{rev:h}=cr.get();Mi.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&Ib(h)}finally{Mi.set(!1)}},"start"),f=o(h=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(h.key)){h.preventDefault();let g=i==="build"?"plan":"build";c(g),h.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"\
cs-b-new",children:[m("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(h=>l(h.target.value),"onChange"),onKeyDown:o(h=>{h.key==="Enter"&&!h.shiftKey&&!h.nativeEvent?.isComposing&&(h.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),m("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(Mb,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:wS.map(h=>m("button",{"aria-checked":i===h.id,className:i===h.id?"cs-b-opt on":"cs-b-opt","data-mode":h.id,onClick:o(()=>c(
h.id),"onClick"),onKeyDown:f,role:"radio",tabIndex:i===h.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:h.title}),a("span",{children:h.
text}),a("em",{children:h.ends})]})]},h.id))})]})}o(Db,"BuildNewGame");var Cs=[],xp=new Set,Ob=o(()=>{for(let e of xp)e()},"changed");function yp(){return Cs.length?Cs[Cs.length-1].id:null}o(yp,"wantedBackground");function Gb(e){return xp.add(e),()=>xp.delete(e)}o(Gb,"on\
BackgroundChange");function Bs({id:e}){return pe(()=>{let t={id:e};return Cs.push(t),Ob(),()=>{Cs.splice(Cs.indexOf(t),1),Ob()}},[e]),null}o(Bs,"Background");var Fb=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
width:8px}
.cs-dev.on .dot{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-dev .nm{color:var(--ui-text-primary);font-weight:600}.cs-shelf{display:grid;gap:c\
lamp(18px,2.2cqi,36px)
clamp(16px,2cqi,30px);grid-template-columns:repeat(auto-fill,minmax(min(100%,clamp(200px,15cqi,300px)),1fr))}.cs-gcard{display:grid;gap:10px;grid-template-rows:auto 1fr auto;min-width:0}.cs-cart{all:u\
nset;
aspect-ratio:299 / 340;container-type:inline-size;cursor:pointer;display:block;position:relative;transition:transform .16s ease;width:100%}.cs-cart::before{background:var(--cs-cart) center / 100% 100%\

no-repeat;content:"";inset:0;position:absolute}.cs-gcard:hover .cs-cart,.cs-cart:focus-visible{transform:translateY(-5px) rotate(-1deg)}.cs-cart:focus-visible{outline:2px solid var(--ui-accent);outlin\
e-offset:4px}
.cs-cart .slot{border-radius:1.5cqw;display:grid;height:56.76%;left:13.38%;overflow:hidden;place-items:center;position:absolute;top:28.82%;width:73.24%}.cs-cart .slot img{display:block;height:100%;ima\
ge-rendering:pixelated;
object-fit:cover;width:100%}.cs-cart .slot img.late{animation:cs-watch-in .2s ease-out}.cs-cart .ph{align-content:center;background:var(--ui-bg-elevated);color:var(--ui-text-tertiary);display:grid;fon\
t:700
5cqw/1.3 ${V};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart
.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${$e};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${V};gap:4px 12px;min-height:18px}.cs-gst{align-item\
s:center;
display:inline-flex;font:700 10px/1 ${V};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{\

color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${V};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform\
:uppercase}
.cs-split{display:inline-flex;position:relative}.cs-split>button,.cs-split>span>button{align-items:center;appearance:none;border:1px solid transparent;cursor:pointer;display:inline-flex;font:500 12.5p\
x/1
inherit;gap:6px;height:30px;padding:0 12px;white-space:nowrap}.cs-split .main{border-radius:6px 0 0 6px}.cs-split .caret{border-radius:0 6px 6px 0;padding:0 8px}.cs-split .solid{background:var(--ui-ac\
cent);
color:var(--ui-bg-editor)}.cs-split .caret.solid{border-left-color:color-mix(in srgb,var(--ui-bg-editor) 35%,transparent)}.cs-split .solid:hover:not(:disabled){filter:brightness(1.08)}.cs-split .outli\
ne{
background:transparent;border-color:var(--ui-stroke-secondary);color:var(--ui-text-primary)}.cs-split .caret.outline{border-left-width:0}.cs-split .outline:hover:not(:disabled){background:var(--ui-bg-\
quaternary)}
.cs-split button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-split button:disabled{cursor:default;opacity:.6}.cs-gmenu{animation:cs-b-in .1s ease-out;background:linear-grad\
ient(var(--ui-bg-tertiary,
var(--ui-bg-secondary)),var(--ui-bg-tertiary, var(--ui-bg-secondary))),var(--ui-bg-editor);border-radius:8px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 12px 30px color-mix(in srgb,black 45%,tra\
nsparent);
display:flex;flex-direction:column;gap:1px;left:0;min-width:230px;padding:4px;position:absolute;top:calc(100% + 6px);z-index:40}.cs-gmenu button{align-items:center;appearance:none;background:transpare\
nt;
border:0;border-radius:5px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;outline:none;padding:7px 9px;text-align:left;white-space:nowrap}.cs-gmenu bu\
tton:hover:not(:disabled),
.cs-gmenu button:focus-visible{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-gmenu button:disabled{color:var(--ui-text-quaternary);cursor:default}.cs-gmenu em{color:var(--ui-text\
-quaternary);
font-size:11px;font-style:normal;margin-left:auto;padding-left:12px}.cs-hwchip{align-items:center;appearance:none;background:transparent;border:1px solid var(--ui-stroke-tertiary);border-radius:999px;\

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${V};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var Lb=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${V};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text\
-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function dr(e,t={},n){try{return await De(_f,{action:e,...t},n)}catch(r){return{ok:!1,error:He(r,"install on your Chromatic")}}}o(dr,"askDevice");var wp=ue(0),vp=ue(0),Ti=new Map,vS=["scanning","dispatching","flashing"],AS={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},kS=o(
()=>wp.set(wp.get()+1),"followFlashes"),jb=o(()=>vp.set(vp.get()+1),"forgetDeviceStatus");function Ub(e){e?.requestId&&Ti.set(e.requestId,pn(e)?"following":"told"),kS()}o(Ub,"followFlash");var pn=o(e=>!!e&&
e.phase!=="settled","writing");function _l(e){return pn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":AS[e?.outcome]??null}o(_l,"flashLabel");function zb(e){e.outcome===
"succeeded"?I.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&I.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(zb,"tell");function SS(e){for(let t of e){let n=Ti.get(t.requestId);pn(t)?n!=="told"&&Ti.set(t.requestId,"following"):n==="following"&&(Ti.set(t.requestId,"told"),zb(t))}}o(SS,
"observe");function Ap(e){let t=Be(),n=Z(wp),r=Z(vp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=he({queryKey:[z,"deviceInstall",r],queryFn:o(()=>dr("status"),"queryFn"),enabled:n>
0||s.some(pn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(pn)||vS.includes(u?.session?.state)||s.some(pn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return D(()=>{n>0&&i.refetch?.()},[n]),D(()=>{SS(l),l.some(p=>p.phase==="\
settled"&&Ti.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[z,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await dr("check",{game:p.id});u.ok!==!0?I.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?I.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&zb(u.record),t.invalidateQueries({queryKey:[
z,"games"]}),i.refetch?.()},"check")}}o(Ap,"useDeviceOps");function Wb(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(Wb,"Art");function $b({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(j,{onClick:o(()=>{Fr(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o($b,"GamesFolder");function ES(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(ES,"createSlots");var kp=ES();
function Rs({name:e,props:t={},slots:n=kp}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(Rs,"Slot");function ko({game:e,...t}){let[n,r,s]=zr(e);return a(On,{...t,image:r,imageRef:n,pending:s})}o(ko,"Cartridge");function On({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,f=e?.cover,h=G(!1);return h.current||=n,m("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:f?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:u}):m("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!f?m("span",{className:"nocover",children:[a(L,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(L,{name:"play",
size:22})})},"hov"):null]})}o(On,"CartridgeButton");var So=ue(null),qb=o(()=>Z(So),"useFlash"),KS={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartr\
idge ROM"};function Il(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?KS[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Il,"installBlocked");var Sp=o(e=>So.get()===e,"current");function Ms(e,t){let n={...e,...t};return So.set(n),n}o(Ms,"show");async function _i(e,t){let n=Ms({surface:t,game:e},{step:"finding"}),r=await dr(
"devices",{game:e.id},12e4);if(!Sp(n)){r.session&&dr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?Ms(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(So.set(null),I.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=Ms(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Ep(i,s[0].choice)}o(_i,"startFlash");async function Ep(e,t){let n=Ms(e,{step:"reading"}),r=await dr("confirm",{session:e.session,choice:t});if(Sp(n)){if(r.ok!==!0){
Dl(),I.notify({kind:"error",message:r.error||"The game could not be read."});return}Ms(n,{step:"confirm",facts:r})}}o(Ep,"chooseDevice");async function Hb(e){let t=Ms(e,{step:"sending"}),n=await dr("f\
lash",{session:e.session,confirm:e.facts.confirm});Sp(t)&&So.set(null),Ub(n.record),n.ok!==!0&&I.notify({kind:"error",message:n.error||"Install failed."})}o(Hb,"confirmFlash");function Dl(){let e=So.get();
!e||e.step==="sending"||(So.set(null),e.session&&dr("cancel",{session:e.session}))}o(Dl,"closeFlash");var Yb="gameJobs",Ii=ue(null),Kp=new Set,Eo=ue({}),Ko=ue(0),NS={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},qr=o(e=>NS[e?.kind]??"Working…","jobLabel"),
Xe=o(e=>e?.state==="running","running");function Qb(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Np(e,n.
payload)}),t("plugin.hermretro.updates",()=>Ko.set(Ko.get()+1)))}o(Qb,"watchJobs");function Np(e,t){let n=Eo.get()[t.id];Eo.set({...Eo.get(),[t.id]:t}),!Xe(t)&&n?.state!==t.state&&(Ko.set(Ko.get()+1),
CS(t),BS(e,t))}o(Np,"record");function CS(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Jn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Jn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(CS,"removed");function BS(e,t){Wr(e)[t.id]&&(t.state==="failed"&&I.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
I.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&$r(e,t.id))}o(BS,"settle");function Wr(e){return Ii.get()===null&&Ii.set(e.storage.get(Yb,{})??{}),Ii.get()}o(Wr,"started");
function Cp(e,t){e.storage.set(Yb,t),Ii.set(t)}o(Cp,"keep");function $r(e,t){let{[t]:n,...r}=Wr(e);Cp(e,r)}o($r,"forget");function Bp(e){return Wr(e),Z(Ii)}o(Bp,"useStarted");async function Hr(e,t,n){
let r=so();Cp(e,{...Wr(e),[r]:{method:t,params:n}}),Kp.add(r);let s;try{s=await De(t,{...n,requestId:r})}catch(i){return i instanceof kn||ce(i).notLoaded?($r(e,r),{error:He(i,"install games")}):{requestId:r}}finally{
RS(e,r)}return s?.ok===!0&&s.job?(Np(e,s.job),{job:s.job}):($r(e,r),{error:s?.error||"The change could not start."})}o(Hr,"startJob");function RS(e,t){Kp.delete(t);let n=Wr(e)[t];n&&Cp(e,{...Wr(e),[t]:{
...n,sentAt:Date.now()}})}o(RS,"sent");function MS(e,t,n){return!Kp.has(t)&&(Wr(e)[t]?.sentAt??0)<n}o(MS,"couldSee");function Vb(e,t,n){let r=Be(),s=Z(Eo),i=Z(Ko),l=Bp(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(Xe)||(n??[]).some(u=>Xe(u.job)),p=he({queryKey:[z,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await De(Lf,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return D(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),f=p.data.askedAt??0,h=o(b=>!u.has(b)&&MS(e,b,f),"\
gone");for(let b of p.data.jobs)Np(e,b);for(let b of Object.keys(Wr(e)))h(b)&&$r(e,b);let g=Object.values(Eo.get()).filter(b=>Xe(b)&&h(b.id));g.length&&(Eo.set(Object.fromEntries(Object.entries(Eo.get()).
filter(([b])=>!g.some(y=>y.id===b)))),Ko.set(Ko.get()+1))},[p.data]),D(()=>{i&&(r.invalidateQueries({queryKey:[z,"games"]}),r.invalidateQueries({queryKey:[z,"gameBuildStatus"]}))},[i]),s}o(Vb,"useJobs");
function Yr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Xe(r))??n}o(Yr,"jobFor");var PS=36e5;function Jb(e){let t=Be(),n=he({queryKey:[z,"gameUpdates",e],queryFn:o(()=>De(Uf,{}),"queryFn"),refetchOnMount:"always",refetchInterval:PS,refetchOnWindowFocus:!1,retry:!1});D(()=>{n.data&&
t.invalidateQueries({queryKey:[z,"games"]})},[n.data])}o(Jb,"useUpdateCheck");function Xb(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(Xb,"updateLabel");function Et(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Et,"formatBytes");var Ol={gbstudio:"GB Studio",gbdk:"GBDK"},Ps={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Zb(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Ol[e.kind]??e.kind??null:null,e.rom?.size?Et(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Bh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(Zb,"gameMeta");function ex(e){return`The last build of ${cp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(ex,"fixPrompt");var nx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",tx={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function TS(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:At(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>Kn(e,t,ex(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>Kn(e,t,Ei(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${se} shows it beside the chat when it is built.`,run:o(()=>Kn(e,t,Ei(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(TS,"primaryAction");function _S(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(_S,"changeRows");function IS({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:f}){let[h,g]=C(!1),[b,y]=C(!1),x=G(null),A=t.displayTitle||t.title,w=TS(e,t,u),k=!["failed","unbuilt","romChange\
d"].includes(t.state),N=t.card??null,v=n?.cover??t.cover,K=N?.complete&&(t.imageVersion?v:!0),R=!At(t),B=Il(t,{hardwareOn:l,busy:r});D(()=>{if(!h)return;let _=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),P=o(F=>{x.current&&!x.current.contains(F.target)&&g(!1)},"onDown"),T=o(F=>{if(F.key==="Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(F.
key==="ArrowDown"||F.key==="ArrowUp"){let O=_(),W=O.indexOf(document.activeElement);F.preventDefault(),O[(W+(F.key==="ArrowDown"?1:O.length-1))%O.length]?.focus?.()}},"onKey");return _()[0]?.focus?.(),
window.addEventListener("mousedown",P),window.addEventListener("keydown",T),()=>{window.removeEventListener("mousedown",P),window.removeEventListener("keydown",T)}},[h]);let S=o(async _=>{g(!1),y(!0);
try{await _()}finally{y(!1)}},"run"),E=o((_,P,T,{disabled:F=!1,why:O}={})=>m("button",{disabled:F,onClick:o(()=>{S(T)},"onClick"),role:"menuitem",title:O,type:"button",children:[a(L,{name:_,size:13}),
a("span",{children:P}),O&&F?a("em",{children:O}):null]},P),"item"),M=[..._S(t,s,E),t.state==="changed"&&t.webExport?E("play","Play last build",()=>u(t.id)):null,k?E("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!B,why:B??void 0}):null,i?.outcome==="unknown"&&d?E("question","Check",()=>d(t)):null,R?E("comment-discussion","Open its chat",()=>Kn(e,t)):null,R&&!K&&f?E("sparkle",v?"Fini\
sh card":"Make cover art",()=>f(t)):null,t.projectRoot?E("folder-opened","Show in folder",()=>Fr(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?E("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(Rs,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:E}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:x,
children:[a(yt,{label:w.title,children:m("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{S(w.run)},"onClick"),type:"button",children:[a(L,{name:w.icon,size:13}),
w.label]})}),a("button",{"aria-expanded":h,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!h),"onClick"),type:"button",children:a(L,
{name:"chevron-down",size:12})}),h&&!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"menu",children:M}):null]})}o(IS,"GameActions");function DS({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(DS,"LayoutTag");function OS({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(OS,"DuplicateTag");var GS={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function FS({game:e,job:t,deviceOp:n}){if(Xe(t))return m("span",{className:"\
cs-gst change warn",children:[a("i",{}),qr(t)]});let r=_l(n),s=o((i,l)=>m("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return pn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",Xb(e.install.update)):r?s(GS[n.outcome]??"bad",r):null}o(FS,"ChangeTag");function rx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[f,h,g]=zr(t),b=t.displayTitle||t.title,y=t.card??null,x=Xe(n)||pn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),w=A&&!x,[k,N]=tx[t.state]??
(t.state==="unchecked"?[]:tx.unbuilt),v=N?Zb(t,{kind:!1}):[],K=v[v.length-1];return m("article",{className:"cs-gcard",children:[a(On,{disabled:!w,image:h,imageRef:f,pending:g,label:w?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),m("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):y?.tagline?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).join(`
`),children:y.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:v.join(" · "),children:[N?m("span",{className:`cs-gst ${k}`,children:[a("i",
{}),N]}):null,a("span",{children:K}),a(FS,{deviceOp:s,game:t,job:n}),a(DS,{layout:t.layout}),a(OS,{folders:t.duplicateId})]})]}),a(IS,{ctx:e,game:t,image:h,busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:u,onPlay:p})]})}o(rx,"GameCard");var Qr=ue(null),LS={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function sx(e){let t={
game:e,plan:null};Qr.set(t);let n;try{n=await De(Xs,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:He(r,"delete games")}}if(Qr.get()===t){if(n?.ok!==!0){Qr.set(null),I.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Qr.set({game:e,plan:n})}}o(sx,"askDelete");var ox=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function jS(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:LS[e.code]??"Not now"}o(jS,"why");function ix({ctx:e}){let t=Z(Qr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Qr.
set(null);let c=await Hr(e,Xs,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&I.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=jS(l,n);return a(j,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[ox(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):ox(l.part,
n.choices.length===1)},l.part)}):[];return a(It,{open:!!t,onOpenChange:o(l=>{l||Qr.set(null)},"onOpenChange"),children:t?m(Dt,{className:"cs-delete",children:[a(bt,{children:a(xt,{children:`Delete ${r}\
?`})}),n?null:a(Fe,{quiet:!0,children:"Reading the game…"}),a(Ot,{children:[...i,a(j,{onClick:o(()=>Qr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(ix,
"DeleteDialog");var ax=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function US(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(US,"lastFlashedLine");function Gl({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Gl,"Fact");function Fl({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Fl,"Notes");function zS(e){if(e.step==="finding")return a(Fe,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Fl,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:o(()=>{Ep(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:ax(t)},t.choice))}),a(Fl,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(Gl,{label:"Version",value:t.version??"—"}),a(Gl,{label:"Device",value:ax(t.device)}),
a(Gl,{label:"ROM size",value:Et(t.sizeBytes,{unit:"KB"})}),a(Gl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:US(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Fl,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(Fe,{children:"Re\
ading the game…"}),a(Fl,{diagnostics:e.diagnostics})]})}o(zS,"body");function WS(e){let t=a(j,{disabled:e.step==="sending",onClick:Dl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:o(()=>{_i(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step==="sendin\
g",onClick:o(()=>{Hb(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(WS,"actions");function Rp({surface:e}){let t=qb(),n=!!(t&&t.surface===e);return a(It,{open:n,onOpenChange:o(
r=>{r||Dl()},"onOpenChange"),children:n?m(Dt,{className:"cs-flash",children:[a(bt,{children:a(xt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),zS(t),a(Ot,{children:WS(t)})]}):null})}
o(Rp,"FlashDialog");var $S=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function qS(e,t,n){let r=t.expect?.baseline??{},s=e?Yr(n,e):null;return!e||Xe(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(qS,"changedSince");function lx({ctx:e,jobs:t,games:n}){let r=Bp(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?qS(i,s,t):!1;D(()=>{s&&l&&$r(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if($r(e,s.id),d==="keep_mine"||!p)return;let u=await Hr(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&I.notify({kind:"error",message:u.error})},"choose");return a(It,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&$r(e,s.id)},"onOpenChange"),children:m(Dt,{className:"cs-dl-choice",children:[a(bt,{children:a(
xt,{children:"You edited this game"})}),a(Ot,{children:$S.map(([d,p])=>a(j,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(lx,"ChoiceDia\
log");var HS=66e4;function cx(){let[e,t]=C(""),[n,r]=C(null),[s,i]=C(null),l=G(""),c=G(0);return{link:e,change:o(u=>{l.current=u,t(u),i(f=>f&&f.link!==u.trim()?null:f)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let f=++c.current,h;r(u);try{h={link:u,answer:await De(Gf,{link:u},HS)}}catch(g){h={link:u,error:He(g,"read game links")}}f===c.current&&(r(null),l.current.trim()===
u&&i(h))},"read"),review:s,close:o(()=>i(null),"close")}}o(cx,"useLinkReview");function dx({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return m("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(j,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(dx,"LinkBox");function YS(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(YS,"blocker");var QS=60,px=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function VS(e,t){return[...e].length>QS?"Too long":t.some(n=>px(n)===px(e))?"Taken":null}o(VS,"titleBlocker");var JS=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Mp({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Mp,"List");function XS({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Mp,{items:[...e.deleted,...n?[JS(n,"chat")]:[]],title:"Deleted"}),a(Mp,{items:e.replaced,title:"Replaced"}),a(Mp,{items:e.added,title:"Added"})]})}
o(XS,"Changes");function ux({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=C(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,f]=C(()=>new Set);D(()=>f(new Set),[e]),D(()=>Yo("game\
s.removed",k=>{k?.left&&f(N=>new Set(N).add(k.id))}),[]);let h=o(()=>{i(null),r()},"close"),g=o(k=>{i(null),n(k)},"choose"),b=o(async()=>{let k={plan:null};i(k);let N;try{N=await De(Xs,{action:"plan",
id:l.id})}catch(v){N={ok:!1,error:He(v,"overwrite games")}}if(N?.ok!==!0){h(),I.notify({kind:"error",message:N?.error||"The game could not be read."});return}i(v=>v===k?{plan:N}:v)},"overwrite"),y=o(()=>[
a(bt,{children:a(xt,{children:`You already have ${l.title}`})},"head"),a(Ot,{children:[a(j,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let k=p?YS(
p):null;return[a(bt,{children:a(xt,{children:`Overwrite ${l.title}?`})},"head"),p?a(XS,{changes:d,plan:p},"changes"):a(Fe,{quiet:!0,children:"Reading the game…"},"reading"),a(Ot,{children:[a(j,{disabled:!p||
!!k,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:k??void 0,variant:"destructive",children:k?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:k})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let k=s.title.trim(),N=VS(k,c.taken.filter(R=>!u.
has(R.id)).map(R=>R.title)),v=!!k&&!N,K=o(()=>{v&&g({choice:"rename",holder:l.id,title:k})},"submit");return[a(bt,{children:a(xt,{children:"Rename"})},"head"),a(pa,{"aria-label":"Title",autoFocus:!0,onChange:o(
R=>i({title:R.target.value}),"onChange"),onFocus:o(R=>R.target.select(),"onFocus"),onKeyDown:o(R=>{R.key==="Enter"&&!R.nativeEvent?.isComposing&&(R.preventDefault(),K())},"onKeyDown"),value:s.title},"\
title"),a(Ot,{children:[a(j,{disabled:!v,onClick:K,size:"sm",title:N??void 0,variant:"default",children:N?m("span",{children:["Rename",a("em",{className:"cs-why",children:N})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(It,{open:!!(t&&d),onOpenChange:o(k=>{k||h()},"onOpenChange"),children:t&&d?a(Dt,{className:"cs-dl\
-conflict",children:o(()=>s===null?y():"title"in s?A():x(),"shown")()}):null})}o(ux,"ConflictDialog");var fx=[["game","Install game"],["game+source","Install game + source"]];function mx(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(mx,"blocker");var Pp=o(e=>Et(e,e<1e6?{unit:"KB"}:{}),"bytes");function ZS(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Pp(n(t.mode)):null:[n("game")?Pp(n("game")):null,r?`${Pp(r)} with source`:null].filter(Boolean).join(", ")||null}o(ZS,"sizes");function eE(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(eE,"findings");function hx({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=C(null),[c,d]=C(null),p=i?n[i.requestId]:null,u=Object.values(n).find(S=>S.kind==="install"&&S.game===t.id&&Xe(S))??null,h=(t.alreadyInstalled??[]).find(S=>S.sameSource)??null,g=h?null:t.conflict??
null,b=h?.id??g?.holder.id,y=b?r.find(S=>S.id===b):null,x=y?Yr(n,y):null,A=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",w=Xe(p)||Xe(x)||!!u;D(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let k=o(async(S,E={})=>{let M={source:t.source,commit:t.commit,mode:S,title:t.title,identity:t.id,...E},_=await Hr(e,Ff,M);_.error?I.notify({kind:"error",message:_.error}):l({requestId:_.
job?.id??_.requestId,mode:S})},"install"),N=o((S,E,M,_)=>a("span",{title:M??void 0,children:a(j,{disabled:!!M||w||A,onClick:_,size:"sm",variant:S==="game"?"default":"outline",children:Xe(p)&&i?.mode===
S?qr(p):E})},S),"button"),v=!!h&&h.ref===t.source?.ref&&h.commit===t.commit,K=h?[v?N("installed","Installed","This version is installed.",null):N(h.mode,"Update",mx(t.modes?.[h.mode]),()=>k(h.mode,{holder:h.
id}))]:fx.map(([S,E])=>N(S,E,mx(t.modes?.[S]),()=>g?d(S):k(S))),R=v?[]:h?[h.mode]:fx.map(([S])=>S),B=t.containsCode&&R.includes("game+source")?m("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return m("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,m("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,ZS(t,h),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:eE(t).map(S=>a("li",{children:S.message},S.message??S.code))}),m("div",{className:"cs-dl-actions",children:[...K,u&&!(Xe(p)&&u.id===p.id)?m("span",{className:"cs-g\
st",children:[a("i",{}),qr(u)]},"job"):null,B,a(j,{disabled:w,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(ux,{conflict:g,mode:c,onChoose:o(S=>{let E=c;d(null),k(E,{conflict:S})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(hx,"ReviewCard");async function Tp(e,t,n){let r=await Hr(e,t,n);r.error&&I.notify({kind:"error",message:r.error})}o(Tp,"changeGame");var gx=o(e=>({update:o(t=>Tp(e,sd,{id:t.id}),"update"),goBack:o(t=>Tp(e,Df,{id:t.id}),
"goBack"),reinstall:o(t=>Tp(e,sd,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function tE({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(tE,"Read");function nE({job:e}){return m("article",{className:"cs-gcard",children:[a(ko,{disabled:!0,game:null,label:e.title,title:e.title}),m("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[a("i",{}),qr(e)]})})]})]})}o(nE,"Installing");function rE({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Yr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(Xe).map(s=>`${n[s.game]??s.title}: ${qr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(rE,"Announcer");function bx({ctx:e,cards:t=[],games:n,jobs:r}){let s=cx(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&Xe(c)&&c.game!==i?.id);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[m("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(dx,{review:s})]}),a(tE,{review:s}),i?a(hx,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(nE,{job:c},c.id))]}):null,a(lx,{ctx:e,games:n,jobs:r}),a(rE,{games:n,jobs:r})]})}o(bx,"Downloaded");function oE({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(oE,"DeviceStrip");function xx({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Ap([e]),s=Il(e,{hardwareOn:t,busy:Xe(e.job)||pn(r[e.id]??e.deviceOp)});return[a(fs,{disabled:!!s,
icon:"desktop-download",run:o(()=>_i(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Rp,{surface:"bar"},"dialog")]}o(xx,"InstallButton");function sE({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(sE,"DeviceChip");function iE({games:e,ops:t}){let n=e.map(r=>[r,_l(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(iE,"FlashAnnouncer");function aE({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(L,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(aE,"NewGameCard");function lE({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,f=a($b,{ctx:e,path:t.data?.gamesDir},"folder"),h=gx(e),g=m(j,{onClick:c,size:"sm",variant:"default",children:[a(L,{name:"add",size:14}),"New game"]}),b=[a(Rp,{surface:"shelf"},"flash"),a(ix,
{ctx:e},"delete"),a(iE,{games:u??[],ops:r.ops},"announce")],y=o(w=>a(rx,{ctx:e,game:w,job:Yr(n,w),changes:h,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:sx,onInstall:o(
k=>_i(k,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},w.id),"card"),x=a(bx,{ctx:e,cards:(u??[]).filter(w=>w.section==="downloaded").map(y),games:u??[],jobs:n},"downloaded"),A=s?a(mt,{children:s}):null;
return s&&!u?.length?[a(yl,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:A}),a("div",{children:g})]},"err")]:u?u.length?
[a(yl,{title:"Your games",children:[a(sE,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),A?a("div",{role:"alert",children:A},"err"):null,m("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),m("div",{className:"cs-shelf",children:[...u.filter(w=>w.section!=="downloaded").map(y),
a(aE,{onNewGame:c},"new")]})]},"mine"),x,f,...b]:[a(oE,{hardwareOn:i,onSetUpDevice:d},"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(mt,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(j,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),f]}),a(Wb,{})]},"e\
mpty"),x,...b]:[a(yl,{title:"Your games"},"head"),a(Fe,{quiet:!0,children:"Reading your games…"},"wait")]}o(lE,"GamesPage");function yx({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=Vb(e.ctx,e.viaProfile,e.games.data?.games),s=Ap(e.games.data?.games);return Jb(e.viaProfile),a(lE,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Jn("games.coverRequested",{game:i,prompt:nx}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(yx,"Games");var wx=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${V};letter-spacing:.1em\
;margin:0;
text-transform:uppercase}.cs-dl-link{align-items:center;display:flex;flex:1 1 320px;gap:8px;max-width:560px;min-width:0}.cs-dl-link input{background:var(--ui-bg-secondary);border:1px solid var(--ui-st\
roke-secondary);
border-radius:6px;color:var(--ui-text-primary);flex:1;font:12.5px ${V};height:30px;min-width:0;padding:0 10px}.cs-dl-link input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}
.cs-dl-review{align-items:start;background:var(--ui-bg-quaternary);border-radius:8px;display:grid;gap:16px;grid-template-columns:auto minmax(0,1fr);max-width:720px;padding:14px}.cs-dl-review .cover{he\
ight:144px;
image-rendering:pixelated;width:160px}.cs-dl-review h3{font:700 20px/1 ${$e};letter-spacing:.03em;margin:0;text-transform:uppercase}.cs-dl-meta{color:var(--ui-text-tertiary);font:11.5px ${V};margin:0}\

.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-actions{align-items:center\
;
display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 0 0);height:1px;ove\
rflow:hidden;
position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height\
:50vh;
overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${V};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;\

font:12px ${V};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}@container (max-width: 520px){.cs-dl-review{grid-template-columns:1fr}}`;var vx={id:"games",label:"Games",Page:yx,css:[Fb,wx,Lb],register:Qb,listens:{"games.removed":jb},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[xx]}};function Ax({game:e}){let[t,n]=zr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(L,{name:e?"game":"sparkle",size:12})})}o(Ax,"SwitcherThumb");function kx(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${se} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Ps[i.state]??Ps.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(kx,"switcherEntries");var _p=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${se} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),cE=o(e=>(Ps[e.state]??Ps.unbuilt)[1],"libraryWhen");function Sx({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,f]=C(!1),[h,g]=C("menu");D(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),f(!0),p())},[d?.seq]);let[b,y]=C(""),[x,A]=C(null),w=G(null),k=G(null),N=e.filter(q=>q.key!==n),v=N.filter(q=>q.state?.waiting).length,K=N.filter(q=>q.state?.busy&&!q.
state?.waiting).length,R=N.some(q=>q.state?.unread),B=b.trim().toLowerCase(),S=B?t.filter(q=>q.title.toLowerCase().includes(B)):t,E=o(()=>{f(!1),g("menu"),y(""),A(null)},"close");D(()=>{if(!u)return;let q=o(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ie=o(H=>{w.current&&!w.current.contains(H.target)?E():x&&!H.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),J=o(H=>{if(H.key==="Escape")H.preventDefault(),x?A(null):h==="library"?(g("menu"),y("")):(E(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(H.key==="ArrowDown"||H.key==="\
ArrowUp"){let ee=q(),be=ee.indexOf(document.activeElement);H.preventDefault(),ee[(be+(H.key==="ArrowDown"?1:-1)+ee.length)%ee.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ie),
window.addEventListener("keydown",J),()=>{document.removeEventListener("mousedown",ie),window.removeEventListener("keydown",J)}},[u,h,!!x]),D(()=>{if(u)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let q=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(q.find(ie=>ie.
getAttribute("aria-current")==="true")??q[0])?.focus?.()}},[u,h,x?.key]);let M=o(q=>{E(),s(q)},"pick"),_=o((q,ie,J)=>{if(!q.stored)return;let H=k.current?.getBoundingClientRect?.();A({key:q.key,x:H?ie-
H.left:16,y:H?J-H.top:16})},"openMenuAt"),P=x?e.find(q=>q.key===x.key):null,T=P?m("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
m("button",{onClick:o(()=>{E(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(L,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!P.
state?.busy,onClick:o(()=>{E(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${se} to finish first`:void 0,type:"button",children:[a(L,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,O=e.filter(q=>q.game).map(q=>q.title),W=O.length?O.length===1?`${O[0]} is already open above.`:O.length===2?`${O[0]} and ${O[1]} are already open above.`:
`${O.length} games you’re editing are already open above.`:null,U=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>M("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(L,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(L,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(L,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((q,ie)=>m("button",{"aria-current":n===q.key?"true":void 0,className:`cs-b-game${q.
state?.waiting?" wait":""}`,onClick:o(()=>M(q.key),"onClick"),onContextMenu:o(J=>{q.stored&&(J.preventDefault(),_(q,J.clientX,J.clientY))},"onContextMenu"),onKeyDown:o(J=>{if(q.stored&&(J.key==="Conte\
xtMenu"||J.shiftKey&&J.key==="F10")){J.preventDefault();let H=J.currentTarget.getBoundingClientRect();_(q,H.left+40,H.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Ax,{game:q.game}),
m("span",{className:"nm",children:[a("b",{children:q.title}),a("small",{children:q.sub})]}),_p(q.state),ie<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",ie+1]}):null]},q.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],Q=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(L,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(q=>y(q.target.value),"onChange"),onKeyDown:o(q=>{q.key==="Enter"&&S[0]&&(q.preventDefault(),M(S[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:S.map(q=>m("button",{className:"cs-b-game",onClick:o(()=>M(q.id),"onClick"),role:"menuitem",type:"button",children:[a(Ax,{game:q}),m("span",{className:"nm",children:[a("b",{children:q.
title}),a("small",{children:cE(q)})]}),a("span",{className:"go",children:"Start editing"})]},q.id))},"shelf"),S.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:B?"No game by that name.":
"Every game is already open above."},"none"),W?a("p",{className:"cs-b-sw-foot",children:W},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:w,children:[m("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?E():f(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(L,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:o(()=>f(!0),"onClick"),title:N.filter(q=>q.state?.waiting).map(q=>q.title).join(", "),type:"button",children:`${v} needs you`}):K?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${K} working`]}):R?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?m("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:k,role:"menu",children:[...h==="library"?Q:U,T]}):null]})}o(Sx,"BuildSwitcher");var Ip=126,Ex=560;function dE(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(dE,"shelfOrder");function pE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(pE,"labelNote");function uE(e,t,n){let r=Math.max(1,Math.floor((e+26)/Ip));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(uE,"shelfFit");function Kx({entries:e,others:t,onSelect:n,onAll:r}){let s=G(
null),[i,l]=C({width:5*Ip,height:Ex});D(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let f=o(()=>l({width:Math.min(u.clientWidth-48,8*Ip),height:u.clientHeight}),
"measure");return f(),jt(f,u)},[]);let c=dE(e);if(!c.length||i.height<Ex)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,uE(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>m("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(ko,{game:u.game,label:`${u.title}, ${u.sub}`,note:pE(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),m("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),m("small",{
children:[_p(u.state),u.sub]})]})]},u.key)),p?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(Kx,"CartShelf");var Dp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],fE=["Right","Left","Up","Down"],mE=/^(.*?)\s*\b(right|left|up|down)$/i,Op=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function Nx(e,t,n){let r=new Map(e.map(l=>[l.path,l.version])).set(t.path,t.version),s=(n||[]).filter(l=>Dp.some(([c])=>c===l.kind)).map(l=>({...Op(
l),...r.has(l.path)?{version:r.get(l.path)}:{}}));return[["This turn",[...r].filter(([l])=>!s.some(c=>c.path===l)).map(([l,c])=>({key:`turn:${l}`,path:l,version:c}))],...Dp.map(([l,c])=>[c,s.filter(d=>d.
kind===l)])].filter(([,l])=>l.length)}o(Nx,"pieceSections");function Cx(e){let t=[];for(let n of e){let r=n.name.match(mE),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].slice(1).toLowerCase()}`:
"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(Cx,"spriteStates");var Bx=o(e=>fE.filter(t=>e?.byDirection[t]),"stateDirections"),Ll=o((e,t)=>e?.byDirection[t]??
Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function Rx(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(r=>/walk|run|moving/i.test(r.name)&&
t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(Rx,"livelyState");var Mx=o(e=>Dp.find(([t])=>t===e)?.[1]??null,"sectionName");var hE=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],Px=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage");function Tx({game:e,notes:t}){let n=is(e?.id,e?.sourceDigest),[r,s]=C(null),i=Oe(ks),l=hE.map(([p,u])=>[p,u,(n||[]).filter(f=>f.kind===p)]).filter(([,,p])=>p.length),c=l.find(([p])=>p===
r)??l[0],d=o(p=>p.filter(u=>t[u.path]).length,"noted");return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:n?`Art · ${l.reduce((p,[,,u])=>p+u.length,0)} \
pieces`:"Art"}),l.length>1?a("div",{className:"cs-b-pm-tabs",role:"tablist",children:l.map(([p,u,f])=>m("button",{"aria-selected":p===c[0],className:p===c[0]?"on":"",onClick:o(()=>s(p),"onClick"),role:"\
tab",type:"button",children:[u,a("b",{className:d(f)?"note":"",children:d(f)?`${f.length} · ${d(f)} noted`:f.length})]},p))}):null,c?a("div",{className:"cs-b-pm-assets",children:c[2].map(p=>m("div",{
className:`cs-b-pm-asset${t[p.path]?" noted":""}`,onClickCapture:o(u=>{u.stopPropagation(),i({assets:[Op(p)],index:0,opener:u.currentTarget.querySelector("button")})},"onClickCapture"),children:[a(ho,
{asset:{path:p.path,version:`list:${p.modifiedAt}`},size:"lg"}),a("span",{children:p.name})]},p.path))}):null]})}o(Tx,"ArtCard");var gE={done:"Done",now:"Building",next:"Next"};function bE(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?St(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(bE,"doing");function xE({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(ko,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[In(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Rs,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(xE,"Ready");function _x({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(xE,{ctx:r,game:s,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>m("li",{className:p.state,
children:[m("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:bE(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(L,{name:"check",
size:12}):null,a("em",{children:gE[p.state]})]},u))})]})}o(_x,"BuildProgress");function yE(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(yE,"sections");function Ix({plan:e}){let t=go.map(n=>[n,e.approved.includes(n)?Kh(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...yE(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Tn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${se}`})]})]})}o(Ix,"PlanSheet");function Dx({plan:e,work:t,onWork:n}){let r=bi.findIndex(([s])=>s===Eh(e));return m("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:bi.map(([s,i],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(L,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Dx,"PlanTrack");var wE=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Ox({questions:e,onSend:t}){let[n,r]=C(0),[s,i]=C(()=>e.map(()=>"")),l=G(null),c=n===e.length-1;D(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((f,h)=>h===n?p:f);i(
u),c?t(wE(e,u)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,f)=>f===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Ox,"QuestionForm");function vE({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Tn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>m("li",{children:[a("i",{}),Tn[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(vE,"SkipDialog");function Gx({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=C(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:Tn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(vE,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Gx,"Revie\
wBar");var AE={"D-pad":["←","↑","↓","→"],Up:["↑","W"],Down:["↓","S"],Left:["←","A"],Right:["→","D"],A:["Z"],B:["X"],Start:["Enter"],Select:["P"]},Fx=o(e=>e.map(t=>a("kbd",{children:t},t)),"ke\
ys");function kE({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),m(
"tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:Fx(AE[t.button]??[])}),a("td",{children:Fx([t.button])})]},n)),m("tr",{children:[a("td",{children:"Mou\
se"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}o(kE,"Controls");var Lx=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("s\
pan",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function jx({brief:e}){return m("div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Br\
ief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Lx("How it plays",a("ul",{children:e.plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?Lx("Controls",a(kE,{controls:e.controls})):
null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(jx,"BriefCard");var SE="ABCDEFGHIJKL";function EE({stage:e,option:t}){return e==="cover"?a(On,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(EE,"Pictu\
re");function Ux({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Tn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(EE,{option:i,stage:e}),m("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:SE[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Ux,"OptionsCard");function Gp({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Gp,"LevelCard");function zx({plan:e,game:t,pick:n,onPick:r,notes:s}){let i=e.shown,l=e.cards[i]??{};return i==="brief"?l.title?a(
jx,{brief:l}):null:i==="art"?a(Tx,{game:t,notes:s}):i==="level"?l.tuning?.length?a(Gp,{tuning:l.tuning}):null:l.options?.length?a(Ux,{onPick:go.includes(i)?r:null,options:l.options,pick:n,stage:i}):null}
o(zx,"StageCard");function Wx({children:e}){let t=G(null);return D(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Wx,"PlanTail");function KE(e,t,n){let r=go.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Tn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${rl}${s}. Skip the rest of the reviews and build the\
 game.`:`${rl}${s}.`}o(KE,"approvalMessage");function NE(e,t,n){let[r,s]=C(null),i=e?JSON.stringify(e):null,l=o(()=>i?Dn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return D(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(NE,"usePlan");function $x({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[f,h]=NE(p,u,p&&u?r?.items?.length??0:0),[g,b]=C(!1),[y,x]=C(null),[A,w]=C({}),k=f?.shown??null;if(D(()=>{x(null),w({})},
[k]),D(()=>{p&&!u&&c()},[u]),!f)return null;let N=f,v=go.includes(k)?N.cards[k]?.options??[]:[],K=!!k&&!u,R=Object.keys(A).length,B=K&&k==="art",S=K&&k==="level"?N.cards.level?.tuning??[]:[],E=o(async _=>{
let P=await Dn({action:"approve",...p,pick:y,rest:_,review:N.review,stage:k}).catch(()=>null);P?.ok?s(KE(N,y,_)):I.notify({kind:"error",message:P?.error??"Could not approve it."}),h()},"approve"),M=null;
return N.building?M=a(_x,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:N}):K&&!(l&&S.length)&&(M=a(zx,{game:t,notes:A,onPick:x,pick:y,plan:N})),{ask:N.questions.length&&!u?a(Ox,{onSend:o(_=>{
s(_)},"onSend"),questions:N.questions},N.questions.join(`
`)):null,notes:B?A:null,onNotes:B?w:null,placeholder:K?"Or say what to change…":null,review:K?a(Gx,{notes:R,onApprove:o(_=>{E(_)},"onApprove"),onNotes:o(()=>{s(Px(A)),w({})},"onNotes"),plan:N,ready:!v.
length||y!=null}):null,sheet:a(Ix,{plan:N}),track:a(Dx,{onWork:o(()=>b(!g),"onWork"),plan:N,work:g}),view:{aside:S.length?a(Gp,{tuning:S}):null,quiet:!g,tail:M?a(Wx,{children:M},N.building?"build":k):
null}}}o($x,"usePlanSession");function qx(e,t,n){let[r]=C(()=>t!==null?t:je(e,"buildSelected","new")||"new"),s=t??r;return D(()=>{if(t===null){n(s);return}Ae(e,"buildSelected",t)},[e,n,s,t]),s}o(qx,"useBuildSelection");var Fp=o(e=>Fa(e)&&!e.assetChange,"canSendAssetChange");async function Hx(e,t,n,r){if(!Fp(Ee.get()[e]))return!1;let s={path:r[0].path,text:n};we(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Ee.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Xa(s.path),we(e,f=>({...f,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Ee.
listen(d);try{return c=await fo(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(Hx,"sendAssetChange");function Yx(e,t){let n=Oe(qt),[r,s]=C(null);return D(()=>{if(!e){s(null);return}let i=!0;return De(cf,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,answer:l}:null)).catch(()=>i&&s(null)),()=>{
i=!1}},[e,n,t]),r&&r.path===e&&r.root===n?r.answer:null}o(Yx,"useAssetInfo");function Qx(e,t){let n=Oe(qt),r=Yd(),[s,i]=C({}),l=e.join(`
`);return D(()=>{let c=!0;i({});let d=e.map(p=>Hd(p,t,n,({asset:u})=>{if(!u)return;let f=document.createElement("img");f.onload=()=>c&&i(h=>({...h,[p]:f})),f.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Qx,"useImages");function Vx({scene:e,scale:t,highlight:n}){let r=[...new Set([e.background,...(e.actors??[]).map(d=>d.sprite)].filter(Boolean))],s=Qx(r,"scene"),i=G(null),l=(Number(e.width)||20)*8,c=(Number(e.height)||
18)*8;return pe(()=>{let d=i.current,p=d?.getContext?.("2d");if(!p)return;d.width=l*t,d.height=c*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,d.width,d.height);let u=e.background?s[e.
background]:null;u&&p.drawImage(u,0,0,u.naturalWidth*t,u.naturalHeight*t);for(let f of e.actors??[]){let h=s[f.sprite];if(!h)continue;let g=(Number(f.x)||0)*8-Qd(f.canvasWidth),b=((Number(f.y)||0)+1)*
8-f.canvasHeight;rr(p,Rr(h,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:g*t,scale:t,top:b*t,width:f.canvasWidth}),n&&f.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(g*t-3,b*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),p.restore())}},[e,s,t,n,l,c]),a("canvas",{className:"cs-v-px",ref:i})}o(Vx,"SceneCanvas");function Jx({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(Jx,"CoverInGame");function Xx({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}o(Xx,"HintBar");function Lp({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=C(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(Lp,"NoteBar");function jl({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=G(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return pe(()=>{let u=c.current,f=u?.getContext?.("2d");if(!f||!e)return;
u.width=d*s,u.height=p*s,f.imageSmoothingEnabled=!1,f.clearRect(0,0,u.width,u.height);let h=Rr(e,i);l&&(f.globalAlpha=.28,rr(f,h,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),f.globalAlpha=1),rr(f,
h,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(jl,"SpriteFrameCanvas");function jp(){let e=G(null),[t,n]=C(typeof IntersectionObserver!="function");return D(()=>{let r=e.current;if(!r||typeof IntersectionObserver!="function")return;let s=new IntersectionObserver(([i])=>n(
i.isIntersecting),{root:r.parentElement,rootMargin:"120px"});return s.observe(r),()=>s.disconnect()},[]),[e,t]}o(jp,"useInList");function CE({piece:e}){let{asset:t}=Lt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??ft(e.path)})}o(CE,"PieceName");function Up({piece:e}){let{state:t,asset:n}=Lt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-v-t\
h${e.kind==="background"?" wide":""}`,children:t==="ok"?a(Mn,{loaded:n}):null})}o(Up,"PieceThumb");function BE({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=jp();return D(()=>{t&&i.current?.scrollIntoView?.(
{block:"nearest"})},[t]),m("button",{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(L,{name:r?"chevron-down":"chevro\
n-right",size:12}):null,a(mo.Provider,{value:!l&&!t,children:[a(Up,{piece:e},"thumb"),a(CE,{piece:e},"name")]}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}
o(BE,"PieceRow");function RE({sprite:e,state:t,position:n}){let r=Ll(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?
" on":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(jl,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(RE,"StateRow");function Zx({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
BE,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,f)=>a(RE,{position:f,sprite:r,state:u},`${c.key}:${f}`)):[]]})])})}o(Zx,"PieceList");var un={width:160,height:144};function e0({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=G(null),{asset:d}=Lt(e.path,e.version),p=hi(d?.dataUrl,d),{canvasWidth:u,canvasHeight:f}=t;
return pe(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=un.width*l,h.height=un.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),p&&g.drawImage(p,0,0,un.width,un.height,
0,0,un.width*l,un.height*l),n&&i)){let b=Math.floor((un.width-u)/2),y=Math.floor((un.height-f)/2);rr(g,Rr(n,r),i,{flip:s?.flip,height:f,left:b*l,scale:l,top:y*l,width:u})}},[p,n,i,s,l,r?.join(","),u,f]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(e0,"OnBackground");function ME({background:e,on:t,onPick:n}){let[r,s]=jp();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(mo.Provider,{value:!s&&!t,children:a(Up,{piece:e})}),a("span",{children:e.name})]})}o(ME,"BackgroundChoice");function t0({
backgrounds:e,picked:t,onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(ME,{background:r,on:r===t,onPick:n},r.key))]})}o(
t0,"BackgroundStrip");var PE=[["½×",.5],["1×",1],["2×",2]];function TE({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(TE,"Scrubber");function n0({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(L,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(L,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(L,{name:"debug-step-over",size:14})}),a(TE,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:PE.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(n0,"PlaybackBar");var _E={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function r0(e,t){let n=G(e);n.current=e,D(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=_E[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(r0,"usePopupKeys");var o0=[1,2,3,4,6,8,12,16],Di=o(e=>o0.find(t=>t>e)??16,"zoomIn"),Oi=o(e=>[...o0].reverse().find(t=>t<e)??1,"zoomOut");function s0(e){let[t,n]=C({width:0,height:0});return pe(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),jt(s,r)},[]),t}o(s0,"useBoxSize");function i0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(i0,"fitScale");function a0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(fh,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(a0,"ImageStage");function IE({scale:e,setZoom:t}){return m("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(Oi(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(Di(e)),"onClick"),type:"button",children:"+"})]})}o(IE,"ZoomControl");function l0({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=G(null);return D(
()=>{let u=l.current;if(!u||!d)return;let f=o(h=>{h.preventDefault(),i(h.deltaY<0?Di(s):Oi(s))},"onWheel");return u.addEventListener("wheel",f,{passive:!1}),()=>u.removeEventListener("wheel",f)},[d,s]),
m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let f=l.current;u.button!==0||!f||f.scrollWidth<=f.clientWidth&&f.scrollHeight<=f.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:f.scrollLeft,top:f.scrollTop},f.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let f=l.current;p.current&&f&&(f.scrollLeft=p.current.left-
(u.clientX-p.current.x),f.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(L,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(L,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(IE,{scale:s,setZoom:i}):null,c?m("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${se} is working on it`})]}):null]})}o(l0,"StageViewport");var Gn="On a background";function Ul({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(Ul,"Segment");function DE(e,t){let n=t?.versions?.find(r=>r.id===e.versionId);return`

- Start from the earlier version shown${n?` (from ${Ir(n.at)}), kept at ${n.file}`:""}. The file in the game is a newer version.`}o(DE,"earlierNote");function c0({assets:e,index:t,opener:n,chat:r,game:s,
notes:i,onNotes:l,onSend:c,onClose:d}){let p=is(s?.id,s?.sourceDigest),u=ae(()=>Nx(e,e[t],p),[e,t,p]),f=u.flatMap(([,oe])=>oe),[h,g]=C(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version})),
b=f.find(oe=>oe.key===h.key)??f.find(oe=>oe.path===h.path)??null,y=h.path,x=r?.lastAssetChange,[A,w]=C(()=>({last:x,paths:new Set}));x&&A.last!==x&&w({last:x,paths:new Set(A.paths).add(x.path)});let{state:k,
asset:N}=Lt(y,A.paths.has(y)?null:h.version),v=hi(N?.dataUrl,N),K=Yx(y,x),R=K?.kind??(N?.sprite?"sprite":N?.kind)??"image",B=R==="sprite"?K?.sprite??null:null,S=ae(()=>Cx(dh(B)),[B]),E=K?.scenes??[],M=f.
filter(oe=>oe.kind==="background"),_=R==="sprite"?["Alone",...B&&M.length?[Gn]:[],...E.length?["In game"]:[]]:R==="cover"?["Image","In game"]:R==="background"?["Image",...E.length?["In game"]:[]]:[],[
P,T]=C(null),F=_.includes(P)?P:_[0]??"Image",[O,W]=C(null),[U,Q]=C(null),[q,ie]=C(0),[J,H]=C(!0),[ee,be]=C(1),[le,Pe]=C("fit"),[$,ne]=C(null),[re,Se]=C(0),fe=G(null),_e=G(null),Qe=G(null),Ne=s0(Qe),Ce=S[O]??
S[Rx(S)]??null,ke=Bx(Ce),me=ke.includes(U)?U:ke[0]??"",pt=Ll(Ce,me),qe=pt?.frames??[],Bt=qe.length?q%qe.length:0,Rt=(F==="Alone"||F===Gn)&&qe.length>1,Mt=F==="Alone"&&qe.length>1,rn=K?.palette?.colors??
null,Me=M.find(oe=>oe.key===$)??M[0]??null,ze=E[re]??E[0]??null,no=r?.assetChange?.path===y,yn=!!l,st=yn||!!(c&&Fp(r)),Pt=b?.name??N?.name??ft(y),zn=B?.name||Pt,Oo=R==="sprite"?[zn,S.length>1?Ce?.name:
""].filter(Boolean).join(" "):Pt;D(()=>{T(null),Pe("fit"),ie(0),W(null),Se(0),H(!0)},[y,h.version]),D(()=>ie(0),[O,me]),D(()=>{if(!Rt||!J)return;let oe=setInterval(()=>ie(it=>(it+1)%qe.length),Za(B?.animSpeed)/
ee);return()=>clearInterval(oe)},[Rt,J,qe.length,B?.animSpeed,ee]),pe(()=>{let oe=n??document.activeElement,it=fe.current;return it?.focus({preventScroll:!0}),()=>{let Wt=document.activeElement;oe?.isConnected&&
(it?.contains(Wt)||Wt===document.body)&&oe.focus({preventScroll:!0})}},[n]);let on=[v?.naturalWidth??0,v?.naturalHeight??0,48];F===Gn?on=[un.width,un.height,48]:F==="In game"&&ze?on=[(Number(ze.width)||
20)*8,(Number(ze.height)||18)*8,48]:pt&&(on=[B.canvasWidth,B.canvasHeight,140]);let Yt=le==="fit"?i0(Ne,...on):le,Wn=F!=="In game"||R!=="cover",Ze=o(oe=>{T(oe),Pe("fit")},"showView"),wn=o(oe=>g({key:oe.
key,path:oe.path,version:oe.version}),"pick"),$n=o(oe=>wn(f[(f.indexOf(b)+oe+f.length)%f.length]),"stepPiece"),gt=o(oe=>{H(!1),ie((Bt+oe+qe.length)%qe.length)},"stepFrame"),vn=f.length>1&&b;r0({background:_.
includes(Gn)?()=>Ze(F===Gn?"Alone":Gn):null,close:d,note:st?()=>_e.current?.focus():null,piece:vn?$n:null,play:Rt?()=>H(oe=>!oe):null,side:Mt?gt:vn?$n:null,zoom:Wn?oe=>Pe(oe>0?Di(Yt):Oi(Yt)):null},_e);
let Tt;k==="loading"||!v&&k!=="none"?Tt=a("span",{className:"cs-b-th lg loading"}):v?F===Gn?Tt=a(e0,{animation:pt,background:Me,colors:rn,image:v,scale:Yt,sprite:B,tiles:qe[Bt]}):F==="In game"&&R==="c\
over"?Tt=a(Jx,{game:s,image:v}):F==="In game"&&ze?Tt=a(Vx,{highlight:B?.id??null,scale:Yt,scene:ze}):pt?Tt=a(jl,{colors:rn,flip:pt.flip,image:v,scale:Yt,sprite:B,tiles:qe[Bt]}):Tt=a(a0,{image:v,scale:Yt}):
Tt=a("p",{className:"cs-small",children:"This picture could not be loaded."});let qn=null;F==="In game"&&R!=="cover"&&E.length>1?qn=a(Ul,{labels:E.map(oe=>oe.name),onPick:Se,value:E.indexOf(ze)}):F!==
"In game"&&ke.length>1&&(qn=a(Ul,{labels:ke,onPick:o(oe=>Q(ke[oe]),"onPick"),value:ke.indexOf(me)}));let xr=F!=="In game"&&S.length>1?a(Ul,{className:"cs-v-states",labels:S.map(oe=>oe.name||zn),onPick:W,
value:S.indexOf(Ce)}):null,ro=o(oe=>{let{[y]:it,...Wt}=i;return l(oe?{...Wt,[y]:{name:Pt,text:oe}}:Wt),!1},"saveNote");return a("div",{className:"cs-b-dim",onClick:d,children:m("div",{"aria-label":Oo,
"aria-modal":"true",className:"cs-v",onClick:o(oe=>oe.stopPropagation(),"onClick"),ref:fe,role:"dialog",tabIndex:-1,children:[m("div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:R===
"sprite"?`Sprites / ${zn}`:Mx(R)??el[R]??"Image"}),a("h2",{className:"cs-v-name",title:y,children:Oo}),a("span",{className:"cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:d,type:"\
button",children:a(L,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(Zx,{notes:i,onPick:wn,sections:u,selected:b,sprite:B&&S.length?{colors:rn,direction:me,image:v,info:B,onState:W,
stateIndex:S.indexOf(Ce),states:S}:null}),m("div",{className:"cs-v-main",children:[_.length>1||qn||xr?m("div",{className:"cs-v-views",children:[_.length>1?a(Ul,{labels:_,onPick:o(oe=>Ze(_[oe]),"onPick"),
value:_.indexOf(F)}):null,xr,a("span",{className:"cs-grow"}),qn]}):null,a(l0,{dark:F===Gn,frameTag:Mt?`Frame ${Bt+1} / ${qe.length}`:null,onStep:vn?$n:null,scale:Yt,setZoom:Pe,stageRef:Qe,working:no,zoomable:Wn,
children:Tt}),F===Gn?a(t0,{backgrounds:M,onPick:o(oe=>ne(oe.key),"onPick"),picked:Me}):null,Mt?a(n0,{frame:Bt,frames:qe.length,onFrame:o(oe=>{H(!1),ie(oe)},"onFrame"),onPlaying:H,onSpeed:be,onStep:gt,
playing:J,speed:ee}):null,yn?a(Lp,{action:"Save note",initial:i[y]?.text??"",inputRef:_e,onSubmit:ro,placeholder:"Note on this piece"},y):a(Lp,{action:"Send",disabled:!st,inputRef:_e,onSubmit:o(oe=>!!oe&&
c(N?.earlier?`${oe}${DE(N,K)}`:oe,oe,[{path:y,name:N?.name??ft(y)}]),"onSubmit"),placeholder:"Ask for a change"},y),a(Xx,{hints:[vn?["↑ ↓","Pieces"]:null,Mt?["← →","Frames"]:vn?["← →","Pie\
ces"]:null,Rt?["Space","Play"]:null,Wn?["+ −","Zoom"]:null,_.includes(Gn)?["B","Background"]:null,st?["N",yn?"Note":"Change"]:null,["Esc","Close"]].filter(Boolean)})]})]})]})})}o(c0,"AssetPopup");function d0({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:f,hardwareOn:h=!1,backendReady:g=!0,
updating:b=!1}){let y=Z(Ee),x=Z(Zo),[A,w]=Qh(e),k=Z(Nr),[N,v]=C({bound:{},released:{}}),K=qx(e,n,r),R=ae(()=>t.map(X=>{let ve=X.session&&N.released[X.id]!==X.session.storedId?X.session:null,Te=N.bound[X.
id],Ie=ve?.storedId,et=(!Ie||Ie===Te?.replaces?Te?.stored:null)??Ie??null;return{...X,session:ve,title:X.displayTitle||X.title,buildSession:et}}),[t,N.bound,N.released]),B=ae(()=>[...Array.isArray(s)?
s:[],...i.filter(X=>!(s??[]).some(ve=>ve.storedId===X.storedId))].filter(X=>!R.some(ve=>ve.buildSession===X.storedId)),[s,i,R]),S=K.startsWith("pending:")?K.slice(8):null,E=S?R.find(X=>X.buildSession===
S):null;D(()=>{E&&r(E.id)},[E?.id]),D(()=>{B.some(X=>y[X.storedId]?.busy===!1)&&u()},[B.map(X=>y[X.storedId]?.busy).join(",")]);let M=E??R.find(X=>X.id===K)??null,_=B.find(X=>X.storedId===S)??null,P=K!==
"new"&&!M&&!_,T=c&&P&&!S&&p.includes(K),F=c&&P&&(S?!y[S]?.busy:!T),O=P&&(!c||!S);D(()=>{F&&_e("new")},[F,K]),D(()=>(Ga.set(M?.id??null),()=>Ga.set(null)),[M?.id]);let W=!!(M?.session&&M.session.thisProfile===
!1),U=W?null:M?.buildSession??_?.storedId??null,Q=U?y[U]:null,[q,ie]=C({}),J=M&&U&&q[M.id]===U?U:null,H=!!(M&&!W&&(!U||J));D(()=>{ie(X=>{let ve=Object.entries(X).filter(([Te,Ie])=>R.some(et=>et.id===Te&&
et.buildSession===Ie));return ve.length===Object.keys(X).length?X:Object.fromEntries(ve)})},[R]);let[ee,be,le]=ap(e,K==="new"||H),Pe=k.has(M?.id),$=!!(Q?.opening||U&&!H&&!Q?.runtime&&!Q?.failure&&!Q?.
missing&&!Q?.deleted);D(()=>{U&&Q?.runtime&&Xm(U,Q.runtime)},[U]),D(()=>{!U||Q?.runtime||Q?.opening||Q?.failure||Q?.deleted||(M?.session?.storedId===U&&M.session.exists===!1?we(U,X=>X.missing?X:{...X,
missing:!0}):Ya(U,M?.id))},[U,Q?.runtime]),D(()=>{U&&Q&&!Q.busy&&(Q.lastCompleteAt??0)>(Q.seenAt??0)&&we(U,X=>({...X,seenAt:Date.now()}))},[U,Q?.lastCompleteAt,Q?.busy]);let{onClosePlayer:ne,onFrame:re,
onPlay:Se,playerOpen:fe}=tb(f,M,Q,!O&&!W),_e=o(X=>{g&&f.choose(X===K?null:()=>r(X))},"select"),Qe=o(()=>kt()?(I.notify({kind:"warning",message:ln}),!0):!1,"refuseWhileUpdating"),Ne=o(async({idea:X,name:ve,
plan:Te})=>{if(Qe())return!1;let Ie=null;try{Ie=await Od(ve.trim()||"New game",ee);let et=await Dn({action:"start",stored:Ie,name:ve.trim()||null,plan:Te}),An=await hp(Ie,et?.pending?.createdAt);if(!await fo(
Ie,X.trim(),X.trim(),[],{mustLand:!0}))return Dn({action:"cancel",stored:Ie}).catch(()=>{}),kt()||I.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first messag\
e."}),!1;let Go={storedId:Ie,name:ve.trim()||null,createdAt:Date.now()/1e3};return l(sn=>[...sn,Go]),f.accept(An,()=>r(`pending:${Ie}`)),u(),!0}catch(et){return I.notify({kind:"error",message:`Could n\
ot start the conversation: ${ce(et).message}`}),Ie&&Dn({action:"cancel",stored:Ie}).catch(()=>{}),!1}},"startGame"),Ce=o(async X=>{try{await Dn({action:"cancel",stored:X.storedId})}catch(ve){I.notify(
{kind:"error",message:`Could not discard it: ${ce(ve).message}`});return}l(ve=>ve.filter(Te=>Te.storedId!==X.storedId)),_e("new"),u()},"discard"),ke=H?null:U,me=ke?Q:null,pt=me?.unsettled?null:me?.items??
null,qe=N.bound[M?.id],Bt=qe&&qe.stored===U?qe.replaces??M.id:U??M?.id??"",[Rt,Mt]=C(null),[rn,Me]=C(null),[ze,no]=C(null);D(()=>no(null),[ke,M?.id]);let yn=G(null);(!me?.busy||yn.current===null)&&(yn.
current=pt);let st=ae(()=>ol(ir(yn.current??[])),[yn.current]),Pt=o(async(X,ve=[],Te=X,Ie)=>{if(Qe())return!1;let et=f.state.get().capture();if(!H)return et&&await et,U?fo(U,X,Te,ve,Ie):!1;let{id:An,title:Go}=M;
if(Nr.get().has(An))return!1;Nr.set(new Set([...Nr.get(),An]));try{let sn=await Od(Go,ee);return Qe()?!1:(await Promise.all([Dn({action:"bind",game:An,stored:sn,...J?{replace:J}:{}}),et]),v(Fo=>({...Fo,
bound:{...Fo.bound,[An]:{stored:sn,replaces:U}}})),u(),await fo(sn,X,Te,ve,Ie))}catch(sn){return I.notify({kind:"error",message:`Could not start the conversation: ${ce(sn).message}`}),!1}finally{Nr.set(
new Set([...Nr.get()].filter(sn=>sn!==An)))}},"send"),zn=o(()=>{M&&U&&Q?.missing&&!Nr.get().has(M.id)&&ie(X=>({...X,[M.id]:U}))},"startOver"),Oo=o(async X=>{let ve=X?.buildSession;if(ve){try{await Dn(
{action:"unbind",game:X.id,stored:ve})}catch(Te){I.notify({kind:"error",message:`Could not stop editing ${X.title}: ${ce(Te).message}`});return}Ue("session.set_hidden",{session_id:ve,hidden:!1}).catch(
Te=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ce(Te).message)),v(Te=>{let Ie={...Te.bound};return delete Ie[X.id],{...Te,bound:Ie,released:{...Te.released,[X.id]:ve}}}),
K===X.id&&_e("new"),u()}},"stopEditing"),on=G({key:"",value:{}}),Yt=ae(()=>{let X={};for(let[Te,Ie]of Object.entries(y))X[Te]={busy:!!Ie?.busy,waiting:!!Ie?.items?.some(et=>(et.kind==="clarify"||et.kind===
"approval")&&!et.answered),unread:Te!==U&&(Ie?.lastCompleteAt??0)>(Ie?.seenAt??0)};let ve=JSON.stringify(X);return ve!==on.current.key&&(on.current={key:ve,value:X}),on.current.value},[y,U]),Wn=M?.title??
_?.name??(O?"Build":"New game"),Ze=ae(()=>kx(R,B,Yt,K),[R,B,Yt,K]),wn=ae(()=>R.filter(X=>!X.buildSession&&X.id!==K),[R,K]);D(()=>{if(!g)return;let X=o(ve=>{if(!(ve.ctrlKey||ve.metaKey)||ve.altKey||ve.
shiftKey||!/^[1-9]$/.test(ve.key))return;let Te=Ze[Number(ve.key)-1];Te&&(ve.preventDefault(),_e(Te.key))},"onKey");return window.addEventListener("keydown",X),()=>window.removeEventListener("keydown",
X)},[Ze,g]);let $n=a(Sx,{entries:Ze,library:wn,onRequestSeen:o(()=>Me(null),"onRequestSeen"),request:rn,onDiscard:o(X=>Ce(X),"onDiscard"),onOpenChat:Bn,onSelect:_e,onStop:Oo,selected:K,title:Wn}),gt=$x(
{chat:me,ctx:e,game:M,hardwareOn:h,onLibraryChanged:u,onPlay:Se,pending:_,playing:fe,send:o(X=>Pt(X),"send")}),vn=K==="new"?a("header",{className:"cs-b-head",children:$n}):m("header",{className:"cs-b-\
head",children:[$n,gt?gt.track:a(Cb,{builds:st,chat:me,game:M}),gt?null:a("span",{className:"cs-grow"}),M&&!W?a(Bb,{builds:st,busy:!!(me?.busy||me?.opening||me?.missing||me?.failure||Pe||b),game:M,stored:ke,
onRestore:o((X,ve,Te)=>!Qe()&&Rb(M.id,X,ve,Te,(Ie,et)=>Pt(Ie,[],et,{mustLand:!0}),u),"onRestore"),onShow:o(X=>Mt({key:X,stored:ke}),"onShow")},M.id):null,_&&!me?.busy?a(j,{onClick:o(()=>{Ce(_)},"onCli\
ck"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Tt=me?.busy?me.items?.find(X=>(X.kind==="clarify"||X.kind==="approval")&&!X.answered)??null:null,qn=a("div",{className:"cs-b-hello",children:m(
"div",{className:"cs-col",children:[a("p",{className:"cs-small",children:$?"Opening the conversation…":`Tell ${se} what to make or change in ${Wn}.`}),$?a("div",{className:"cs-b-skel",children:[a("i",
{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),xr=d||(T?"Could not read the selected game.":null),ro=xr?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:xr},"library-error"):null,
oe;O?oe=xr?null:a("div",{className:"cs-b-empty",children:a(Fe,{quiet:!0,children:"Reading your games…"})}):W?oe=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This ga\
me’s conversation is in the ${M.session.profileName?`“${M.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):me?.missing?oe=m("div",{className:"\
cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),M?a(j,{disabled:Pe,onClick:zn,size:"sm",children:"Start a ne\
w conversation"}):null]}):me?.failure?oe=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${me.failure}`}),a(j,{onClick:o(()=>{ui(ke)},
"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!me?.items?.length||me.unsettled)&&!me?.busy?oe=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-b-col",children:[qn,(fe||
In(M))&&!$?a("div",{className:"cs-b-her",children:fe?a(vs,{ctx:e,game:M,note:null,onClose:ne,onFrame:re,stored:ke},`player:${M.id}`):a(vo,{game:M,onPlay:Se,state:"ready"})}):null]})}):oe=a(Nb,{chat:me,
ctx:e,empty:qn,game:M,onClosePlayer:ne,onFrame:re,onPlay:Se,onSend:o((X,ve,Te)=>{Pt(X,Te??[],ve??X)},"onSend"),focusTurn:Rt?.stored===ke?Rt:null,onFocusHandled:Mt,playerOpen:fe,stored:ke},ke??"none");
let it=!O&&a(gh,{busy:!!me?.busy,game:M,fresh:H,disabled:!!(!g||b||Pe||W||me?.opening||me?.missing||me?.failure||!H&&!me?.runtime),onSend:Pt,onStop:o(()=>{Gd(ke)},"onStop"),picker:W||me?.missing?null:
H?a(lp,{ctx:e,disabled:Pe||b,onPick:be,options:le,pick:ee}):ke?a(pg,{chat:me,ctx:e,disabled:!me?.runtime,stored:ke}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":Pe?"Sta\
rting the conversation…":me?.busy?`Reply to ${se}…`:gt?.placeholder??`Tell ${se} what to change in ${Wn}…`,status:me?a(nb,{chat:{...me,stored:ke},onStop:o(()=>{Gd(ke)},"onStop")}):null,ask:Tt&&ke?
a(kb,{item:Tt,stored:ke},Tt.requestId??"prompt"):gt?.ask??null,review:gt?.review??null,stored:ke,draftKey:U??M?.id??null},`composer:${Bt}`),Wt=K==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[
a(Bs,{id:"platformer"},"level"),vn,ro,a(Db,{onStart:Ne,updating:b,picker:a(lp,{ctx:e,onPick:be,options:le,pick:ee,up:!1})},"new"),a(Kx,{entries:Ze,onAll:o(X=>Me(ve=>({view:X,seq:(ve?.seq??0)+1})),"onA\
ll"),onSelect:_e,others:wn},"shelf")]}):m("div",{className:"cs-b-chat",children:[vn,ro,m("div",{className:"cs-b-body",children:[...gt?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b\
-plan-main",children:[a(_r.Provider,{value:gt.view,children:oe},"body"),it]},"main"),gt.sheet]},"plan")]:[oe,it],ze?a(c0,{...ze,chat:me,game:M,notes:gt?.notes,onClose:o(()=>no(null),"onClose"),onNotes:gt?.
onNotes,onSend:ke?(...X)=>Hx(ke,...X):null},"popup"):null]})]}),Ys=K!=="new"&&me&&x?.stored===ke?a(ng,{chat:me,onWidth:w,picked:x,stored:ke,width:A},`helper:${ke}:${x.key}`):null;return a(qt.Provider,
{value:rb(M,me?.items??[]),children:a(ks.Provider,{value:no,children:m("div",{className:"cs-b","data-helper":Ys?"true":void 0,style:Ys?Vh(A):void 0,children:[Wt,Ys]})})})}o(d0,"BuildPage");async function OE(e){if(kt())throw new Error(ln);let{data:t}=await Ft(ga,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(OE,"createStudioProf\
ile");var zp=null;function Wp(e){return zp??=OE(e).finally(()=>{zp=null}),zp}o(Wp,"createStudioProfileOnce");var Wl=[z,"install"],Gi="installStartPending",p0="start_admitted",GE=6e4,FE=new Set(["idle","running","done","failed","cancelled","interrupted"]),mn="The install status could not be confirmed.",LE="Th\
e game tools are being installed.";function Ts(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&FE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Ts,"confirmedInstall");function fn(e){return e.storage.get(Gi,null)}o(fn,"pendingStart");function f0(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(f0,"validAdmission");function Vr(e,t){return f0(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Vr,"sameAdmission");function $p(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o($p,"installBusy");async function u0(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ft(Yn,s,3e4);if(Ts(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ce(s);n={error:i,unsupported:l}}let r=e.getQueryData(Wl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||mn}}o(u0,"fetchInstall");function zl(e,t){return e&&t?.ok===!0&&Vr(e.admission,t.expired_admission)}o(zl,"expired");function qp({ctx:e,
enabled:t,polling:n}){let r=Be(),s=G(!1),[i,l]=C(null),c=fn(e),d=he({queryKey:Wl,queryFn:o(()=>u0(r,fn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let k=w?.state?w.state.data:w;return fn(e)||k?.ok===
!1||$p(k)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Ts(d.data),u=$p(d.data),f=c&&!zl(c,d.data),h=i===!0||!!f&&Vr(i,c.admission),g=d.isError?ce(d.error).message:d.data?.error,b=f&&(c.error||
mn)||!p&&(g||d.data&&mn)||null,y=!f&&!u&&p;return D(()=>{zl(c,d.data)&&Vr(c.admission,fn(e)?.admission)&&e.storage.set(Gi,null)},[e,c,d.data]),{...d,busy:u,canStart:y,start:o(async()=>{if(!t||!y||s.current||
fn(e)||kt())return null;s.current=!0,l(!0);let w=null;try{let{data:k}=await Ft(Yn,{action:"prepare_start"},3e4);if(k?.ok!==!0||!f0(k.admission))return{ok:!1,error:k?.error||mn};if(fn(e)||kt())return null;
if(e.storage.set(Gi,{admission:k.admission}),!Vr(k.admission,fn(e)?.admission))return{ok:!1,error:mn};w=k.admission}catch(k){return{ok:!1,error:ce(k).message||mn}}finally{s.current=!1,l(w)}try{let k;try{
k=(await Ft(Yn,{action:p0,admission:w},GE)).data}catch(K){k={error:ce(K).message}}let N=Vr(w,k?.admission)&&Ts(k,!0),v=k?.ok===!1&&(Vr(w,k.admission)&&typeof k.code=="string"&&!!k.code&&k.code!=="UNAV\
AILABLE"||k.error===`Unknown action '${p0}'.`);if(!Vr(w,fn(e)?.admission))return null;if(N){if(await r.cancelQueries({queryKey:Wl}),!Vr(w,fn(e)?.admission))return null;r.setQueryData(Wl,k)}if(N||v)e.storage.
set(Gi,null);else{let K=k?.error||mn;e.storage.set(Gi,{admission:w,error:K}),k={...k,ok:!1,code:"UNAVAILABLE",error:K}}return d.refetch?.(),k}finally{l(k=>k===w?null:k)}},"start"),starting:h,unavailable:b,
confirmIdle:o(async()=>{let w=fn(e),k=await u0(r,w),N=fn(e);return s.current||$p(k)?LE:w&&!zl(w,k)||N&&!zl(N,k)?N?.error||w?.error||mn:Ts(k)?null:k.error},"confirmIdle"),updateBlock:b||(p?null:mn)}}o(
qp,"useInstall");function jE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(jE,"nodeState");var m0=["firmware","devmode","devicecli","hardware"],UE=["profile","toolchain",...m0],zE={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},_s={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Fi(e){let[t,n]=C(()=>({...je(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Ae(e,"setup",l),l}),"update")]}o(Fi,"useSetupMemory");function WE(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(WE,
"toolchainState");function Li({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?jE(s.node).ok?WE(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return UE.map(c=>({id:c,title:zE[c],hardware:m0.includes(c),manual:c in _s,state:l[c],
complete:l[c]==="done"}))}o(Li,"computeSteps");var Is={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var $E=66e4;function qE(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(qE,"needsClaude");function HE(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(HE,"signInError");function Hp({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=C([]),l=G(null);pe(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await lt(Qf,{},$E);if(u?.claude_login?.signed_in!==!0)throw new Error(HE(u));let f=l.current;if(f?.scope!==p)return;I.notify({kind:"success",message:"Si\
gned in to Claude"}),await f.onSignedIn()}catch(u){l.current?.scope===p&&I.notify({kind:"error",message:He(u,"sign in to Claude")})}finally{i(u=>u.filter(f=>f!==p))}},"signIn")}}o(Hp,"useClaudeSignIn");
function YE(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Is[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Is[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>I.navigate(zo),"onClick"),children:"Repair"}}}o(YE,"ban\
nerParts");function Yp({step:e,profile:t,signIn:n}){let{text:r,button:s}=YE(e,qE(e,t),n);return m("div",{className:"cs-repair",role:"status",children:[a(L,{name:"warning",size:14}),a("span",{children:r}),
a(j,{...s,size:"sm",variant:"outline"})]})}o(Yp,"RepairBanner");var h0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var g0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var $l=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Jr="update",hn="updatePending",QE=3e5;function nn(e,t,n,r){return e.route?I.requestProfile(
e.route,t,n,r):I.request(t,n,r)}o(nn,"requestOn");async function Qp(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=I.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return null;let s=(await I.profileRoutes().catch(()=>[])??[]).find(i=>We(i)===t);return s?{route:s,profile:t}:
null}o(Qp,"installTarget");async function ql(e=!1){let t=Re(),n=ut();if(n)return{route:n.route,profile:ye,owner:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await I.profileRoutes()??[]).find(i=>We(i)===ye&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:ye,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(ql,"studioReloadTarget");var VE=new Set(["starting","working","waiting","streaming"]);async function gn(e){
if(!e)return[];let t=await nn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>VE.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(gn,"busyChats");function Ds(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Ds,"busySentence");function b0(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===z||n?.key===z)??null}o(b0,"pluginRow");async function Hl(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Hl,"refreshDesktopHalf");async function JE(e){if(e.owner&&e.owner!==Re())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof I.profileRoutes!="function")return!1;
let i=We(t)??e.profile??s.profile;if(t=(await I.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&We(c)===i),!t||s!==Re())return!1}let n=o(s=>I.requestProfile(t,"plugins.manage",{action:"\
toggle",name:z,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(JE,"reloadStudio");async function x0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===ye&&e.profile!==ye){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await nn(e,ga,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await JE(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(x0,"loadIntoStudio");async function Yl({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:f=2e3,checkTries:h=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=o(w=>(r||p(),w),"refuse"),x;try{x=await nn(e,"plugins.manage",{action:"update",name:z,...n},QE)}catch(w){let k=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?y({kind:"failed",error:k}):{kind:"partial",error:`Hermes's answer was lost (${k}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let A=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await x0({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:f,checkTries:h});if(!w.ok)return{kind:"partial",error:w.error};A=!w.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await Hl()}}o(Yl,"runUpdate");async function Ql({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await x0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Hl()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(Ql,"runReload");var Os="Restart Hermes to load the updated plugin.";function XE(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(XE,"requireAnswer");function No({owner:e,route:t,revision:n}){return e===Re()&&Sn(e,t,n)}o(No,"bindingCurrent");function Gs(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Gs,"repairable");async function ZE(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>No(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await I.requestProfile(s,t,n,r):await I.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(ZE,"readAt");async function nt(e,t,n,r){
return XE(await ZE(e,t,n,r))}o(nt,"requestAt");async function Vl(e){return!!(await nt(e,vt,{sync:!1})).restart_needed}o(Vl,"restartNeeded");async function Jl(e){let t=Qt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await nt(n,Hn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!ce(c).notLoaded)throw c}let i=((typeof I.profileRoutes=="function"?await I.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(We(d)===ye)-+(We(c)===ye)),l=!1;for(let c of i){if(r&&We(c)!==ye)continue;let d={owner:e,revision:t,route:c},
p;try{p=await nt(d,Hn)}catch(u){if(ce(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&We(c)===ye};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>We(d)===ye),null,...i.filter(d=>We(d)!==ye)]){let d={owner:e,revision:t,route:c};try{let p=await nt(d,vt,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=We(c)??p.profile?.name??e.profile,f=i.find(h=>h.connectionId===(e.connectionId??"local")&&h.targetProfile===u&&h.profile===(c?.profile??e.profile));return{...d,activationRoute:f,
data:{state:"legacy",status:p}}}}catch(p){if(!ce(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Jl,"readFirstRun");async function eK(e){let{status:t}=e.data,n=We(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ye)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Os);let s={profile:n,route:r},i=await Ql({install:null,studio:s,busy:o(()=>gn(s),"busy"),loadedNow:o(()=>{if(!No(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await nt({...e,route:r},Yn,{action:"status"});return Ts(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:mn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Ds(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Os)}o(eK,"activate");function y0({binding:e,reload:t}){let[n,r]=C(!1),[s,i]=C(""),l=o(async()=>{r(!0);try{await eK(e),No(e)&&t()}catch(c){No(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>I.navigate(Wo),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(y0,"LegacyGateway");function Xl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return m("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(Xl,"ImageKeyForm");function ji({id:e,label:t}){let n=cl(e);return n?m("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(ji,"ProviderLogo");var Fn=o(e=>e.status==="ready","readyImage"),Zl=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),w0=o(e=>e.default??e.models[0]?.id??"","defaultModel");function ec({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=C(null),[i,l]=C(null),[c,d]=C(null),[p,u]=C(""),[f,h]=C(null),[g,b]=C({}),[y,x]=C(""),[A,w]=C(!1),[k,N]=C(0),v=G(null);D(()=>{if(!t)return;let E=!0;return s(null),l(null),h(null),
b({}),x(""),e("image_options").then(M=>{E&&(v.current=M.selected,s(M.providers),l((M.providers.find(_=>_.id===M.selected.provider&&Fn(_))??(n?M.providers.find(Fn):null))?.id??null))},M=>{E&&x(M.message)}),
()=>{E=!1}},[e,k,t]),D(()=>{if(!i)return;let E=!0;return d(null),u(""),e("image_models",{provider:i}).then(M=>{if(!E)return;let _=v.current.provider===i&&M.models.some(P=>P.id===v.current.model);d(M.models),
u(_?v.current.model:w0(M))},M=>{E&&x(M.message)}),()=>{E=!1}},[e,i]);let K=o(async E=>{w(!0),x("");try{return await E()}catch(M){x(M.message)}finally{w(!1)}},"run"),R=o(async(E,M,_=e)=>{await _("image\
_select",{provider:E,model:M}),v.current={provider:E,model:M}},"select"),B=o((E,M=e)=>K(async()=>{let _;for(let T of E.keys)g[T]?.trim()&&(_=await M("image_key",{provider:E.id,name:T,value:g[T]}));if(!_)
return!1;s(_.providers),b({});let P=_.providers.some(T=>T.id===E.id&&Fn(T));return P&&h(null),P}),"saveKeys"),S=r?.find(E=>E.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:f,
setAdding:h,keys:g,setKeys:b,error:y,busy:A,run:K,saveKeys:B,chosen:S,others:(r??[]).filter(E=>E!==S),reload:o(()=>N(E=>E+1),"reload"),choose:o(E=>K(async()=>{await R(i,E),u(E)}),"choose"),use:o((E,M=e)=>K(
async()=>(await R(E,w0(await M("image_models",{provider:E})),M),l(E),!0)),"use")}}o(ec,"useImagePicker");function tc({request:e,read:t,onDone:n,onCancel:r}){xo(t);let[s,i]=C(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:f,adding:h,setAdding:g,keys:b,setKeys:y,error:x,busy:A,run:w,saveKeys:k,
chosen:N,others:v,reload:K}=ec({request:e}),R=o(E=>Fn(E)?a("button",{type:"button",disabled:A,onClick:o(()=>d(E.id),"onClick"),children:"Use"}):m("span",{children:[!!E.keys.length&&h!==E.id&&a("button",
{type:"button",disabled:A,onClick:o(()=>{y({}),g(E.id)},"onClick"),children:"Add key"}),E.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>I.navigate(fa),"onClick"),children:"Sign in"})]}),
"actions"),B=o(E=>[m("div",{className:"cs-fr-row cs-fr-act",children:[a(ji,{id:E.id,label:E.label}),a("strong",{children:E.label}),R(E)]},E.id),h===E.id&&a(Xl,{row:E,keys:b,setKeys:y,busy:A,onSave:o(async()=>{
await k(E)&&d(E.id)},"onSave")},`${E.id}-key`)],"line"),S=o((E,M)=>M.length?[a("div",{className:"cs-fr-group",children:E},E),...M.flatMap(B)]:[],"group");return m("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Fn).length} ready`})]}),!l&&!x&&a(Fe,{quiet:!0,
children:"Finding image providers…"}),N&&m("div",{className:"cs-fr-one",children:[a(ji,{id:N.id,label:N.label}),m("div",{children:[a("strong",{children:N.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:A||!p,value:u,onChange:o(E=>f(E.target.value),"onChange"),children:(p??[]).map(E=>a("option",{value:E.id,children:Zl(E)},E.id))})]}),N&&!!v.length&&m("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${v.length} ${s?"⌄":"›"}`})]}),l&&(s||!N)&&a(
"div",{children:[...S("Ready",v.filter(Fn)),...S("Needs setup",v.filter(E=>!Fn(E)))]}),x&&a("p",{role:"alert",children:x}),m("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:A||!N||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),x&&a("button",{type:"button",disabled:A,onClick:K,
children:"Refresh"}),r?a("button",{type:"button",disabled:A,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:A,onClick:o(()=>{w(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o(tc,"ImagePicker");var Vp={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},Jp=o(e=>`${Vp[e.kind]} · ${e.profile}`,"sourceLabel"),nc=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),v0=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function rc({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=C(null),[c,d]=C({}),[p,u]=C({}),[f,h]=C(null),[g,b]=C(""),[y,x]=C(""),[A,w]=C(!1),[k,N]=C(0),[v,K]=C(null),
[R,B]=C(!1),[S,E]=C(!1),M=G(null);D(()=>{if(!r)return;let U=!0;return l(null),d({}),u({}),b(""),K(null),x(""),B(!1),E(!1),t().then(Q=>{if(Q)throw new Error(Os);return U&&e("manage_providers")}).then(Q=>{
if(Q){if(!Q.visit)throw new Error(Os);if(!U){s&&v0(e,Q.visit);return}return M.current=Q.visit,B(!0),e("discover_providers",{visit:Q.visit}).then(q=>{U&&(h(q.model_revision),l(q.providers))})}}).catch(
Q=>{U&&x(Q.message)}),()=>{U=!1,s&&M.current&&v0(e,M.current),M.current=null}},[e,k,r]);let _=o(U=>U.sources.find(Q=>Q.id===p[U.provider])??U.sources.find(Q=>Q.kind!=="unavailable")??U.sources[0],"sou\
rceFor"),P=(i??[]).filter(U=>c[U.provider]).map(_).filter(U=>U.kind!=="unavailable"),T=P.flatMap(U=>U.models.map(Q=>({source:U.id,model:Q}))),F=T.find(U=>JSON.stringify(U)===g),O=o(async U=>{let Q=M.current;
if(Q){w(!0),x("");try{U==="skip_providers"?await e(U,{visit:Q}):await e(U,{visit:Q,source:v?.source,sources:P.map(q=>q.id),default_model:F?{...F,revision:f}:null},U==="provider_sign_in"?315e3:void 0),
M.current===Q&&(M.current=null,B(!1)),n()}catch(q){x(q.message),K(q.code==="SIGN_IN_REQUIRED"?q:null),q.code==="PROVIDERS_REOPENED"&&E(!0)}finally{w(!1)}}},"perform"),W=o(()=>{K(null),S||x("")},"revis\
e");return{rows:i,picked:c,model:g,setModel:b,error:y,busy:A,login:v,opened:R,sourceFor:_,selected:P,opts:T,choice:F,perform:O,toggle:o(U=>{W(),d({...c,[U]:!c[U]})},"toggle"),pickSource:o((U,Q)=>{W(),
u({...p,[U]:Q})},"pickSource"),reload:o(()=>{W(),N(U=>U+1)},"reload")}}o(rc,"useProviderPicker");function oc({request:e,read:t,restartNeeded:n,onDone:r,skipOnLeave:s}){xo(t);let[i,l]=C(""),{rows:c,picked:d,model:p,setModel:u,error:f,busy:h,login:g,sourceFor:b,selected:y,opts:x,choice:A,perform:w,
toggle:k,pickSource:N,reload:v,opened:K}=rc({request:e,restartNeeded:n,onDone:r,skipOnLeave:s}),R=(c??[]).filter(B=>B.label.toLowerCase().includes(i.trim().toLowerCase()));return m("section",{className:"\
cs-fr-providers","aria-label":"Model providers",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),c&&a("span",{children:`${c.length} found`})]}),c?.length>6&&
a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:o(B=>l(B.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:R.map(B=>{let S=b(
B),E=!!d[B.provider];return m("div",{className:"cs-fr-row","data-picked":E||void 0,children:[a(ji,{id:B.provider,label:B.label}),m("div",{children:[a("strong",{children:B.label}),B.sources.length>1?a(
"select",{"aria-label":`Source for ${B.label}`,disabled:h,value:S.id,onChange:o(M=>N(B.provider,M.target.value),"onChange"),children:B.sources.map(M=>a("option",{value:M.id,children:M.profile},M.id))}):
a("small",{children:S.profile})]}),a("small",{title:S.reason||void 0,children:Vp[S.kind]}),a("button",{type:"button",disabled:h||S.kind==="unavailable","aria-label":`${E?"Remove":"Add"} ${B.label}`,"a\
ria-pressed":E,onClick:o(()=>k(B.provider),"onClick"),children:S.kind==="unavailable"?"–":E?"✓":"+"})]},B.provider)})}),c&&!R.length&&a("p",{children:c.length?"No matching providers":"No provider \
connections found"}),!c&&!f&&a("p",{role:"status",children:"Finding providers…"}),!!x.length&&m("label",{className:"cs-fr-model",children:["Default model",m("select",{value:A?p:"",disabled:h,onChange:o(
B=>u(B.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...x.map(B=>a("option",{value:JSON.stringify(B),children:B.model},JSON.stringify(B)))]})]}),f&&a("p",{role:"\
alert",children:f}),m("div",{className:"cs-fr-actions",children:[g?.browser&&a("button",{type:"button",disabled:h||!K,onClick:o(()=>{w("provider_sign_in")},"onClick"),children:"Sign in"}),c&&a("button",
{type:"button",className:"cs-fr-primary",disabled:h||!K||c.length>0&&!y.length,onClick:o(()=>{w("import_providers")},"onClick"),children:nc(c,y)}),f&&a("button",{type:"button",disabled:h,onClick:v,children:"\
Refresh"}),a("button",{type:"button",disabled:h||!K,onClick:o(()=>{w("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(oc,"ProviderPicker");var Ui=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
l{width:100%;
min-width:0;display:flex;flex-direction:column;margin:0 auto;padding:clamp(20px,4cqi,52px);position:relative;isolation:isolate}.cs-fr-manual:before{content:"";position:absolute;inset:0;z-index:-1;poin\
ter-events:none;
opacity:var(--cs-fr-veil,1);transition:opacity 1.3s linear;background:linear-gradient(to bottom,color-mix(in srgb,var(--ui-bg-editor) 97%,transparent) 5%,color-mix(in srgb,var(--ui-bg-editor) 83%,tran\
sparent)
64%,transparent)}.cs-fr-title{font:700 clamp(25px,4.5cqi,52px)/1 system-ui,sans-serif;letter-spacing:-.055em;display:flex;align-items:baseline;gap:.21em;margin:0;border-bottom:3px solid var(--ui-text-\
secondary);
padding-bottom:.5em}.cs-fr-title span{background:currentColor;image-rendering:pixelated;mask-repeat:no-repeat;mask-size:contain;mask-position:left bottom;width:5.35em;height:1.06em}.cs-fr-title:after{\

content:"";margin-left:auto;align-self:center;width:1.6em;height:.46em;background:repeating-linear-gradient(120deg,var(--ui-accent) 0 4px,transparent 4px 8px)}.cs-fr-columns{display:grid;grid-template\
-columns:minmax(0,1fr)
minmax(0,1.15fr);gap:clamp(16px,4cqi,50px);align-items:center;flex:1;padding-block:24px}.cs-fr-cart{display:block;margin:auto;width:clamp(112px,27cqi,340px);max-height:37vh;object-fit:contain;image-re\
ndering:pixelated}
:is(.cs-fr,.cs-fr-providers) h2{font:700 17px/1.3 system-ui,sans-serif;margin:0}:is(.cs-fr,.cs-fr-providers) p{margin:.25em 0 .75em;color:var(--ui-text-secondary);line-height:1.45}.cs-fr-intro section\
{
border-bottom:1px solid var(--ui-stroke-secondary);margin-bottom:10px}.cs-fr-spec,.cs-fr-actions,.cs-fr-model,.cs-fr-list-head,.cs-fr-progress{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.\
cs-fr-spec{
justify-content:space-between}.cs-fr-spec span,:is(.cs-fr,.cs-fr-providers) small,.cs-fr-list-head span{font-size:11px;color:var(--ui-text-secondary)}:is(.cs-fr,.cs-fr-providers) :is(button,select,inp\
ut){
font:inherit;color:var(--ui-text-primary);background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:3px}:is(.cs-fr,.cs-fr-providers) button{cursor:pointer;padding:7px\

12px;font-weight:650}:is(.cs-fr,.cs-fr-providers) button:disabled{opacity:.52;cursor:default}:is(.cs-fr,.cs-fr-providers) button.cs-fr-primary{background:var(--ui-accent);color:var(--ui-bg-editor)}:is\
(.cs-fr,
.cs-fr-providers) :is(button,select,input):focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-fr-providers{min-width:0}.cs-maintenance .cs-fr-providers{margin-block:14px}.cs-fr-li\
st-head{
justify-content:space-between;border-bottom:2px solid currentColor;padding-bottom:6px}.cs-fr-list{max-height:clamp(135px,37vh,360px);overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable\
}
.cs-fr-row{display:grid;grid-template-columns:20px minmax(0,1fr) auto 29px;align-items:center;gap:9px;padding:6px 1px;border-bottom:1px solid var(--ui-stroke-secondary)}.cs-fr-row strong,.cs-fr-row sm\
all{
display:block}.cs-fr-row>b{text-align:center}.cs-fr-logo img{width:18px;height:18px;object-fit:contain}.cs-fr-logo img+img{display:none}[data-hermes-mode=dark] .cs-fr-logo img:first-child{display:none\
}
[data-hermes-mode=dark] .cs-fr-logo img+img{display:block}.cs-fr-row button{padding:3px;color:var(--ui-accent)}.cs-fr-row[data-picked] button{background:var(--ui-accent);color:var(--ui-bg-editor)}:is(\
.cs-fr,
.cs-fr-providers) select{max-width:100%;font-size:12px}:is(.cs-fr,.cs-fr-providers) input{margin-top:8px;width:100%;padding:5px}.cs-fr-model{margin-block:8px;justify-content:space-between;font-size:12\
px}
.cs-fr-actions{margin-top:8px}.cs-fr-one{display:grid;grid-template-columns:30px minmax(0,1fr) minmax(0,auto);gap:14px;align-items:center;padding:16px;margin-top:12px;border:1px solid var(--ui-stroke-\
secondary);
border-radius:3px;background:color-mix(in srgb,var(--ui-bg-secondary) 72%,transparent)}.cs-fr-one .cs-fr-logo img{width:28px;height:28px}.cs-fr-one>b{font-size:18px;text-align:center}.cs-fr-one strong\
{
display:block;font-size:15px}.cs-fr-one small{font-size:11px;color:var(--ui-accent)}.cs-fr-one select{max-width:min(100%,280px);justify-self:end}.cs-fr-providers .cs-fr-toggle{display:flex;justify-con\
tent:space-between;
align-items:center;width:100%;padding:11px 1px;border:0;border-bottom:1px solid var(--ui-stroke-secondary);border-radius:0;background:none;font:inherit;font-size:12px;font-weight:400;color:var(--ui-te\
xt-secondary);
cursor:pointer}.cs-fr-group{font:700 11px/1 system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:var(--ui-text-secondary);padding:14px 1px 5px;border-bottom:1px solid var(--ui-stro\
ke-secondary)}
.cs-fr-row.cs-fr-act{grid-template-columns:20px minmax(0,1fr) auto;min-height:39px}.cs-fr-act>span:last-child{display:flex;gap:6px}.cs-fr-row.cs-fr-act button{padding:3px 10px;font-size:12px;color:var\
(--ui-text-primary)}
.cs-fr-key{display:flex;gap:8px;align-items:center;padding:7px 1px 9px 30px;border-bottom:1px solid var(--ui-stroke-secondary)}.cs-fr-providers .cs-fr-key input{margin:0;flex:1;min-width:0;width:auto;\

font:12px monospace;padding:6px 8px}.cs-fr-progress{border-top:1px solid var(--ui-stroke-secondary);padding-top:12px}.cs-fr-progress div{flex:1;display:grid;grid-template-columns:1fr auto;font:12px mo\
nospace}
.cs-fr progress{grid-column:1/-1;width:100%;height:6px;accent-color:var(--ui-accent)}.cs-fr-pad:has(.cs-fr-ready) canvas{opacity:.93;transition:opacity .8s ease}.cs-fr-pad:has(.cs-fr-ready){background\
:transparent}
.cs-fr[data-scene=arrival]{pointer-events:none}.cs-fr[data-scene=checking]{align-items:center;justify-content:center}.cs-fr-ready{position:absolute;top:55%;width:100%;text-align:center;margin:0;color:\
var(--ui-text-primary);
font:800 clamp(25px,5cqi,62px)/1.1 system-ui,sans-serif;letter-spacing:-.05em;text-shadow:0 2px 0 var(--ui-bg-editor);animation:cs-fr-finish 7.5s both}@keyframes cs-fr-finish{0%,100%{opacity:0}12%,87%\
{
opacity:1}}@container (max-width:520px){.cs-fr-columns{grid-template-columns:1fr;gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}.cs-fr-list{max-height:\
30vh}}
@media(prefers-reduced-motion:reduce){.cs-fr-ready{animation:none}}`;var tK=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],nK={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},A0={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function rK({manifest:e,
begin:t,busy:n}){return m("div",{className:"cs-fr-intro",children:[...tK.map(([r,s])=>m("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),m("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${Et(e.bytes,{approx:!0})} download · ${Et(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(rK,
"Welcome");function Xp({flow:e}){let[t,n]=C(!1),[r,s]=C(""),i=o(async h=>{if(!t){n(!0),s("");try{await h(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",f=l==="arrival";return l==="checking"?m("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:Ui}),a(Fe,{quiet:!0,
children:A0.checking})]}):m("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:Ui}),a(Bs,{id:"\
platformer"}),f?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${g0}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:h0,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(rK,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(y0,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(oc,{request:e.request,read:e.read,restartNeeded:e.
restartNeeded,onDone:e.reload},c.session):u&&c.image_decision==="pending"?a(tc,{request:e.request,read:e.read,onDone:e.reload},c.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"s\
tatus",children:A0[l]??(u?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Pre\
paring your game tools…"}),Gs(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",
{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a(
"p",{role:"alert",children:r}),u&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${nK[d.
current]??d.current}`:d.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),
e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,
onClick:o(()=>i(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(Xp,"FirstRunScreen");var oK=new Set(["failed","cancelled","interrupted"]),k0="Restart Hermes to finish.",S0=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),sK={state:"checking"},Fs=null;function Zp(){
let e=Z(I.state.gateway),t=Z(Qt),n=Z(wa),r=G(null),[s,i]=C(null),[l,c]=C(0),d=ge(()=>c(k=>k+1),[]),p=ge(async(k,N={},v)=>{let K=r.current;if(!K||K.owner!==n)throw new Error("Reconnect to the current s\
tudio.");let{session:R,operation:B,snapshot:S}=K.data;if(k==="maintain"&&(!K.data.studio_route||!K.data.completed||(await gn(K)).length))throw Object.assign(new Error("The studio is in use."),{code:"S\
TUDIO_BUSY"});return nt(K,Hn,{session:R,operation:B,snapshot:S,...N,action:k},v)},[n]),u=ge(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Vl(r.current)},
[n]),f=G(null),h=G(null),g=G(null);D(()=>{let k=!0,N,v,K=o(S=>{k&&i({owner:n,revision:t,...S})},"publish"),R=o(S=>{k&&(N=setTimeout(B,S))},"later");async function B(){let S=!1;try{let E=v?{...v,data:await nt(
v,Hn)}:await Jl(n);if(!k)return;if(v){let O=v.data;if(E.data.state===O.state&&E.data.snapshot===O.snapshot&&E.data.session===O.session&&E.data.operation===O.operation){K({state:"error",data:E.data,error:"\
Studio verification could not be confirmed."}),R(4e3);return}v=null}r.current=E;let M=E.data,_=M.state;if((_!=="ready"||!M.studio_route)&&(Fs=null),_==="ready"&&M.studio_route){f.current===M.session&&
g.current!==M.session?(K({data:M,state:"arrival"}),N=setTimeout(()=>{g.current=M.session,R(0)},7500)):(Fs={owner:n,revision:t,data:M},K({data:M,state:_,arrived:g.current===M.session}),R(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(_)){K({data:M,state:_,shown:E}),R(4e3);return}if(!M.completed&&M.session&&M.provider_decision!=="legacy"&&(f.current=M.session),_==="recover"||
_==="installing"&&M.profile_state==="missing"){K({data:M,state:"profile"}),await p("profile"),R(0);return}if(_==="verify"||_==="connect"){if(E.stale){K({data:M,state:"error",error:k0}),R(1800);return}
K({data:M,state:"connect"}),M.studio_route&&(S=!0,await p("verify")),R(M.studio_route?0:1800);return}if(!["installing","repair"].includes(_))throw new Error("Reconnect to the updated HermRetro plugin.");
let P=(await nt(E,Yn,{action:"status"})).install;if(!k)return;if(!P||typeof P.state!="string")throw new Error("The installer could not be reached.");let T=P.state==="running"||P.elsewhere||P.worker_left;
if(!T&&_==="repair"&&!M.repair_paused&&h.current!==M.operation){h.current=M.operation;let O=await p("retry_install",{automatic:!0});h.current=O.operation??M.operation,R(0);return}!T&&_==="installing"&&
(!M.admitted||P.run_id!==M.operation)&&(P=(await p("install")).install);let F=!T&&(oK.has(P.state)||_==="repair");if(E.stale&&P.state==="done"&&!T&&!F&&!S0(M)){K({data:M,state:"error",error:k0}),R(1500);
return}if(K({data:M,state:"installing",progress:P,retry:F}),F){R(4e3);return}P.state==="done"&&M.studio_route&&!S0(M)&&!T?(S=!0,await p("verify"),R(0)):R(1500)}catch(E){if(E.code==="SETUP_CHANGED"||E.
code==="INSTALL_IN_PROGRESS")R(1500);else if(k){Fs=null;let M=r.current,_=M?.owner===n&&M.revision===t?M.data:null;i(P=>P?.owner===n&&P.revision===t&&!S&&P.state==="installing"&&P.data.session===_?.session&&
P.data.operation===_?.operation?P:{owner:n,revision:t,state:"error",error:E.message,data:_}),S&&!E.answered&&(v=M),(!S||v)&&R(4e3)}}}return o(B,"tick"),e==="open"&&B(),()=>{k=!1,clearTimeout(N)}},[e,n,
t,l,p]);let b=s?.owner===n&&s.revision===t,y=!s&&Fs?.owner===n&&Fs.revision===t,x=b?s:y?{data:Fs.data,state:"ready"}:sK,A=!b&&s?.state==="ready",w=b?r.current:null;return{...x,reconciling:A,state:e===
"open"||x.state==="ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:w,read:w?(k,N,v)=>nt(w,k,N,v):null,adopt:o(()=>nt(x.shown,Hn,{action:"adopt",session:x.data.session,snapshot:x.data.
snapshot,adoptable:x.data.adoptable}),"adopt"),cancel:o(async()=>{let k=r.current;if(!k||x.progress?.run_id!==k.data.operation)throw new Error("This install changed.");await nt(k,Yn,{action:"cancel",run_id:k.
data.operation}),d()},"cancel")}}o(Zp,"useFirstRun");function E0({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(E0,"Chip");function eu(e,t,n){let[r,s]=C(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await bd(e,t,n)}finally{s(!1)}}},"send")}}o(eu,"useSendPrompt");function iK({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=eu(e,t,n);return m("div",{className:"cs-actions",children:[m(j,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(L,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(da,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(iK,"PromptActions");function K0({ctx:e,prompt:t,chat:n,label:r}){
return m("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(iK,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(K0,"PromptBlock");var tu="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function C0({step:e,update:t}){return e.state==="done"?a(j,{onClick:o(()=>t({[_s[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(j,{onClick:o(()=>t({[_s[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(L,{name:"check",size:14}),"I've done this"]})}o(
C0,"Confirm");function B0({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[a(mt,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[a(Ki,{ctx:e,href:us.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(C0,{step:t,update:n})]})]})}o(B0,"FirmwareBody");function N0({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(N0,"Keys");function R0({step:e,update:t}){return m("div",{className:"cs-content",children:[a(mt,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[a(N0,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(N0,{keys:["⌘","I"]})]}),a(Lr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[a("span",{children:a(
L,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(C0,{step:e,update:t})})]})}
o(R0,"DevModeBody");function M0({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(mt,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Lr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
a(mt,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(mg,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(Ki,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(K0,{ctx:e,chat:r,label:"Install in chat",prompt:tu})]}):a(Lr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(M0,"DeviceSoftwareBody");var aK=["Detect the device","Stream","Flash a cartridge","Capture"];function P0({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[a(mt,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:aK.map(n=>a(E0,{tone:t?"good":"",children:n},n))}),a(Lr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:m(j,{onClick:o(()=>I.navigate(zo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(L,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(P0,"HardwareBody");var nu="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function ru({status:e,removeTools:t}){let n=Be(),[r,s]=C("idle"),i=Ba(),l=o(async()=>{if(kt()){
I.notify({kind:"error",message:ln}),s("idle");return}s("working");try{let c=t?await t():(await Ft(Zs,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");I.notify({kind:"\
success",message:`Downloaded tools removed (${Et(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=ce(c);I.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:ao})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(ru,"useRemoveTools");function T0({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=ru({
status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-actions",children:[a("span",{children:nu}),a(j,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(T0,"RemoveTools");function _0(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return nt(e,Hn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(_0,"sender");function Xr({checks:e=!0}={}){let[t,n]=C(
null),[r,s]=C(""),[i,l]=C(!1),c=Z(I.state.connectionId),d=Z(I.state.profile),p=G(null),u=G(0),f=ge(async()=>{let w=++u.current;try{let k=await Jl(Re()),N,v;e&&k.data.completed&&k.data.studio_route&&(N=
await nt(k,vt,{sync:!1}),v=await nt(k,Js)),w===u.current&&(p.current=k,n({first:k.data,data:N,report:v}),s(""))}catch(k){w===u.current&&s(k.message)}},[e]);D(()=>(p.current=null,n(null),f(),()=>{u.current++}),
[f,c,d]);let h=ge((...w)=>_0(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await f()}catch(k){s(k.message)}finally{l(!1)}},"act"),b=ge(()=>Vl(p.current),[]),y=ge(()=>nt(p.current,Zs,{},12e4),
[]),x=ge((w,k,N)=>nt(p.current,w,k,N),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:f,request:h,read:x,act:g,removeTools:y,hold:o(()=>{let w=p.current;return{request:_0(w),
removeTools:o(()=>nt(w,Zs,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(Xr,"useStudioSetup");var I0=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var sc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${I0}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${V};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${$e};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${V}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${V};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${V};letter-spacing:.12em;text-transform:uppercase}.cs-fac\
ts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${V};letter-spacing:.1em;padding:1\
0px;
text-align:center;text-transform:uppercase}`;var D0=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${V}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var lK={firmware:B0,devmode:R0,devicecli:M0,hardware:P0};function ou({ctx:e}){let[t,n]=C(!1),[r,s]=C(!1),[i,l]=Fi(e),{state:c,error:d,busy:p,binding:u,connection:f,profile:h,refresh:g,request:b,read:y,
act:x,removeTools:A,restartNeeded:w}=Xr();D(()=>{n(!1),s(!1)},[f,h]);let k=u.current,N=k?.data.studio_route?Ea(k.route,()=>u.current===k&&No(k)):void 0,v={data:c?.data,refetch:g},K={data:c?.report},R=(c?.
report?.components??[]).filter(S=>S.detected),B=Li({backend:c?.data?"ok":"checking",status:v,doctor:K,memory:i});return m("section",{className:"cs-maintenance",children:[a("style",{children:sc+D0+Ui}),
a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...R.map(S=>`${S.
label??S.id} ${S.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),
c?.first.state==="repair"&&a(j,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),Gs(c?.first)&&a(j,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},
24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&m("div",{children:[t?a(oc,{request:b,read:y,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{n(!1),g()},"onD\
one")}):a(j,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(tc,{request:b,read:y,onDone:o(()=>{s(!1),g()},"onDone"),
onCancel:o(()=>s(!1),"onCancel")}):a(j,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(T0,{status:v,removeTools:A}),m("details",{open:i.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...B.filter(S=>S.hardware).map(S=>m("section",{children:[a("h4",{children:S.title}),a(lK[S.id],{ctx:e,step:S,status:v,update:l,chat:N})]},S.id))]})]})]})}
o(ou,"SetupSettings");function O0({status:e}){let t=e.data?.profile,[n,r]=C(!1),[s,i]=C(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await Wp(t),I.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(mt,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Fe,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(Fe,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(O0,"StudioNeeded");function G0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(G0,"blockRetainedControls");function cK(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&vd(e)||G0(e)}o(cK,"blockRetainedKeys");function F0({shell:e}){let t=ae(()=>e.gameList.filter(s=>!At(s)),[e.gameList]);if(!e.retainingBuild&&!ut())return a(
O0,{status:e.status},"studio-needed");let n=a(d0,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,
localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,
selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?G0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?cK:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(F0,"Build");var ic=new Map,Ls=null,dK=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function su(){Ls=null;let e=[...ic];ic.clear();
for(let[t,n]of e){we(t,s=>n.reduce(th,s));let r=Ee.get()[t];r&&!r.busy&&r.heldPick&&er(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&ns(t)}}o(su,"flushChat\
Events");function pK(e,t){let n=ic.get(e);if(n?n.push(t):ic.set(e,[t]),!dK.has(t.type)){Ls&&Ls.cancel(),su();return}if(!Ls)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(su);Ls={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(su,50);Ls={cancel:o(()=>clearTimeout(s),"cancel")}}}o(pK,"queueChatEvent");var iu=[];
function L0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;for(let n of iu)try{n?.()}catch{}if(iu=[],!!t)for(let n of Om)iu.push(t(n,r=>{let s=Zt.get(r?.session_id);
if(s){if(r.type==="session.replay_gap"){ui(s);return}pK(s,r)}}))}o(L0,"watchBuildChats");var j0=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
;gap:8px;
margin:0 clamp(14px,3cqi,28px) 16px;max-width:var(--cs-b-width);padding:9px 9px 9px 14px;width:calc(100% - 2 * clamp(14px,3cqi,28px))}.cs-b-comp.asking{gap:4px;padding:10px 10px 8px 12px}.cs-b-comp:fo\
cus-within{
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 60%,var(--ui-stroke-secondary))}.cs-b-comp textarea{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;font-size:13\
.5px;
line-height:1.5;max-height:200px;min-height:22px;outline:none;padding:4px 0;resize:none}.cs-b-send,.cs-b-stop{align-items:center;appearance:none;border:0;border-radius:50%;cursor:pointer;display:inlin\
e-flex;
flex:none;height:30px;justify-content:center;transition:opacity .15s ease,transform .1s ease;width:30px}.cs-b-send{background:var(--ui-accent);color:white}.cs-b-send:disabled{background:var(--ui-bg-qu\
aternary);
color:var(--ui-text-quaternary);cursor:default}.cs-b-send:not(:disabled):active,.cs-b-stop:active{transform:scale(.94)}.cs-b-stop{background:var(--ui-text-primary)}.cs-b-stop i{background:var(--ui-bg-\
editor);
border-radius:2px;height:10px;width:10px}.cs-b-status{align-items:center;animation:cs-b-in .18s ease-out;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;font-size:12px;ga\
p:8px;
margin:-1px -1px 0 -6px;padding:0 0 8px}.cs-b-status b{color:var(--ui-text-primary);font-weight:600}.cs-b-status.wait b{color:var(--ui-yellow)}.cs-b-status.stuck b{color:var(--ui-red)}.cs-b-pulse{anim\
ation:cs-b-pulse
1.6s infinite;background:var(--ui-green);border-radius:50%;flex:none;height:7px;width:7px}.cs-b-pulse.wait{animation-name:cs-b-pulse-y;background:var(--ui-yellow)}.cs-b-pulse.off{animation:none;backgr\
ound:var(--ui-text-quaternary)}
@keyframes cs-b-pulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ui-green) 55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@keyframes cs-b-pulse-y{0%{box-shadow:0 0 0 0 color-mix(in srg\
b,var(--ui-yellow)
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var U0=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var z0=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
inline-flex;
font:inherit;font-size:12px;gap:6px;max-width:100%;min-width:0;padding:4px 8px 4px 5px;transition:background .12s ease,color .12s ease;white-space:nowrap}.cs-b-mp-chip:hover,.cs-b-mp-chip.open{backgro\
und:var(--ui-bg-quaternary);
color:var(--ui-text-primary)}.cs-b-mp-chip.open{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-mp-chip:disabled{cursor:default;opacity:.55}.cs-b-mp-chip.warn{color:var(--ui-yellow)}.cs-b-\
mp-name{
overflow:hidden;text-overflow:ellipsis}.cs-b-mp-dot{color:var(--ui-text-quaternary)}.cs-b-mp-next{border:1px solid color-mix(in srgb,var(--ui-accent) 50%,transparent);border-radius:4px;color:var(--ui-\
accent);
font-size:10px;line-height:15px;padding:0 5px}.cs-b-mp-mark{align-items:center;background:color-mix(in srgb,var(--ui-accent) 22%,var(--ui-bg-quaternary));border-radius:4px;color:var(--ui-text-primary)\
;
display:inline-flex;flex:none;font:800 9px/1 var(--dt-font-sans, inherit);height:16px;justify-content:center;width:16px}.cs-b-logo{align-items:center;background:none;display:inline-flex;justify-conten\
t:center}
.cs-b-logo img{display:block;max-height:100%;max-width:100%;object-fit:contain}.cs-b-logo.plate{background:var(--ui-text-primary);border-radius:4px;padding:2px}.cs-b-mp-pmark{display:inline-flex}.cs-b\
-mp-pmark.cs-b-logo{
height:18px;width:18px}.cs-b-mp-glyph.cs-b-logo{height:14px}.cs-b-mp-bolt{align-items:center;color:var(--ui-yellow);display:inline-flex;flex:none}.cs-b-mp-pop{animation:cs-b-in .14s ease-out;backgroun\
d:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;left:0;max-width:calc(100vw - 24px);overflow:\
hidden;
position:absolute;top:calc(100% + 6px);width:560px;z-index:30}.cs-b-mp-pop.up{bottom:calc(100% + 8px);top:auto}.cs-b-mp-body{display:flex;height:304px;min-height:0}.cs-b-mp-rail{align-items:center;bor\
der-right:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;flex-direction:column;gap:4px;overflow-y:auto;padding:8px 0;scrollbar-width:none;width:46px}.cs-b-mp-tile{align-items:center;appearance:none;back\
ground:transparent;
border:0;border-radius:7px;color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;font:800 12px/1 var(--dt-font-sans, inherit);height:30px;justify-content:center;position:relative;width:3\
0px}
.cs-b-mp-tile:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-mp-tile[aria-pressed=true]{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-mp-tile[aria-\
pressed=true]::before{
background:var(--ui-accent);border-radius:0 2px 2px 0;content:"";height:18px;left:-8px;position:absolute;top:6px;width:2px}.cs-b-mp-sep{background:var(--ui-stroke-tertiary);flex:none;height:1px;margin\
:2px
0;width:22px}.cs-b-mp-models{display:flex;flex:1;flex-direction:column;min-width:0}.cs-b-mp-search{align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);color:var(--ui-text-quaternary)\
;
display:flex;gap:8px;margin:8px 10px 2px;padding:5px 6px}.cs-b-mp-search:focus-within{border-bottom-color:var(--ui-accent)}.cs-b-mp-search input{background:transparent;border:0;color:var(--ui-text-pri\
mary);
flex:1;font:inherit;font-size:13px;min-width:0;outline:none}.cs-b-mp-head{color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font-size:11px;gap:0 5px;min-width:0;padding:6px 16px 2px}.cs-b-mp\
-head
b{color:var(--ui-text-secondary);font-weight:600;min-width:0;overflow-wrap:anywhere}.cs-b-mp-head span{white-space:nowrap}.cs-b-mp-list{display:flex;flex:1;flex-direction:column;gap:1px;min-height:0;-\
webkit-mask-image:linear-gradient(black
calc(100% - 28px),transparent);mask-image:linear-gradient(black calc(100% - 28px),transparent);overflow-y:auto;overscroll-behavior:contain;padding:4px 8px 24px}.cs-b-mp-list>.cs-faint{margin:0;padding\
:10px
8px}.cs-b-mp-group{color:var(--ui-text-quaternary);flex:none;font:700 9.5px/1.3 var(--dt-font-mono, ui-monospace, monospace);letter-spacing:.12em;padding:8px 8px 3px;text-transform:uppercase}.cs-b-mp-\
item{
align-items:center;border-radius:7px;display:flex;flex:none;min-width:0}.cs-b-mp-item:hover{background:var(--ui-bg-quaternary)}.cs-b-mp-item.on{background:color-mix(in srgb,var(--ui-accent) 12%,transp\
arent)}
.cs-b-mp-row{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-primary);cursor:pointer;display:flex;flex:1;font:inherit;font-size:13px;gap:8px;min-width:0;padding:\
6px
4px 6px 8px;text-align:left}.cs-b-mp-glyph{color:var(--ui-text-quaternary);flex:none;font:800 10px/1 var(--dt-font-sans, inherit);text-align:center;width:16px}.cs-b-mp-label{min-width:0;overflow-wrap:\
anywhere}
.cs-b-mp-tag{border:1px solid var(--ui-stroke-secondary);border-radius:4px;color:var(--ui-text-tertiary);flex:none;font-size:10px;line-height:15px;padding:0 5px}.cs-b-mp-tick{align-items:center;border\
:1px
solid var(--ui-stroke-secondary);border-radius:4px;color:var(--ui-bg-secondary);display:inline-flex;flex:none;height:14px;justify-content:center;width:14px}.cs-b-mp-row[aria-selected=true] .cs-b-mp-ti\
ck{
background:var(--ui-accent);border-color:var(--ui-accent)}.cs-b-mp-row:disabled{cursor:default;opacity:.45}.cs-b-mp-check{color:var(--ui-text-secondary);display:inline-flex;flex:none}.cs-b-mp-label.tw\
o{
display:flex;flex-direction:column;white-space:normal}.cs-b-mp-label.two>span{overflow-wrap:anywhere}.cs-b-mp-from{color:var(--ui-text-quaternary);font-size:11px;line-height:1.3}.cs-b-mp-star{align-it\
ems:center;
appearance:none;background:transparent;border:0;border-radius:5px;color:var(--ui-text-quaternary);cursor:pointer;display:inline-flex;flex:none;height:24px;justify-content:center;margin-right:4px;opaci\
ty:0;
width:24px}.cs-b-mp-item:hover .cs-b-mp-star,.cs-b-mp-item.on .cs-b-mp-star,.cs-b-mp-star:focus-visible,.cs-b-mp-item.starred .cs-b-mp-star{opacity:1}.cs-b-mp-star:hover{color:var(--ui-text-primary)}.\
cs-b-mp-item.starred
.cs-b-mp-star{color:var(--ui-yellow)}.cs-b-mp-effort{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;flex-direction:column;min-height:0;padding:8px 0 0;width:172px}.cs-b-mp-ehea\
d{
align-items:baseline;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size:12px;gap:0 8px;padding:5px 14px 6px}.cs-b-mp-emodel{color:var(--ui-text-quaternary);font-size:11px;margin-left:\
auto;
min-width:0;overflow-wrap:anywhere;text-align:right}.cs-b-mp-levels{display:flex;flex-direction:column}.cs-b-mp-levels button{align-items:center;appearance:none;background:transparent;border:0;color:v\
ar(--ui-text-primary);
cursor:pointer;display:flex;font:inherit;font-size:13px;justify-content:space-between;padding:5px 14px;text-align:left;white-space:nowrap}.cs-b-mp-levels button:hover:not(:disabled){background:var(--u\
i-bg-quaternary)}
.cs-b-mp-levels button[aria-checked=true]{background:color-mix(in srgb,var(--ui-accent) 10%,transparent)}.cs-b-mp-levels button:disabled{color:var(--ui-text-quaternary);cursor:default}.cs-b-mp-enote{b\
order-top:1px
solid var(--ui-stroke-tertiary);color:var(--ui-text-tertiary);font-size:11px;line-height:1.35;margin-top:auto;padding:8px 14px 10px}.cs-b-mp-enote b{color:var(--ui-text-primary);display:block;font-siz\
e:12px;
font-weight:500}.cs-b-mp-bar{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);display:flex;gap:10px;min-height:44px;padding:7px 10px}.cs-b-seg{background:var(--ui-bg-quaternary);borde\
r-radius:8px;
display:flex;gap:2px;padding:2px}.cs-b-seg button{align-items:center;appearance:none;background:transparent;border:0;border-radius:6px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;\

font:inherit;font-size:12px;gap:4px;padding:4px 10px;transition:background .12s ease,color .12s ease;white-space:nowrap}.cs-b-seg button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-b-seg but\
ton[aria-checked=true]{
background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary)}.cs-b-seg button.cs-b-mp-fast[aria-checked=true]{box-shadow:inset 0 0 0 1px color-m\
ix(in
srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-yellow)}.cs-b-seg button:disabled{cursor:default;opacity:.5}.cs-b-mp-manage{align-items:center;appearance:none;background:transparent;border:0;bor\
der-radius:6px;
color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;gap:4px;padding:4px 6px;white-space:nowrap}.cs-b-mp-manage:hover{background:var(--ui-bg-quaternary);color:v\
ar(--ui-text-primary)}
.cs-b-mp-held{color:var(--ui-text-tertiary);font-size:11.5px;white-space:nowrap}.cs-b-mp-confirm{align-items:center;background:color-mix(in srgb,var(--ui-yellow) 10%,var(--ui-bg-secondary));border-bot\
tom:1px
solid var(--ui-stroke-tertiary);display:flex;font-size:12px;gap:8px;padding:8px 12px}.cs-b-mp-pop.narrow .cs-b-mp-effort{width:120px}.cs-b-mp-pop.narrow .cs-b-mp-emodel{display:none}.cs-b-mp-pop.tiny \
.cs-b-mp-body{
flex-wrap:wrap;height:auto}.cs-b-mp-pop.tiny .cs-b-mp-rail,.cs-b-mp-pop.tiny .cs-b-mp-models{height:250px}.cs-b-mp-pop.tiny .cs-b-mp-effort{border-left:0;border-top:1px solid var(--ui-stroke-tertiary)\
;
flex-basis:100%;padding:4px 8px 8px;width:auto}.cs-b-mp-pop.tiny .cs-b-mp-ehead{padding:4px 6px}.cs-b-mp-pop.tiny .cs-b-mp-levels{flex-direction:row;flex-wrap:wrap;gap:2px}.cs-b-mp-pop.tiny .cs-b-mp-l\
evels
button{border-radius:6px;gap:4px;justify-content:center;padding:4px 8px}.cs-b-comp-row{align-items:center;display:flex;gap:8px;min-width:0}@container (max-width: 560px){.cs-b-mp-name,.cs-b-mp-dot{disp\
lay:none}}
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inher\
it;
font-size:12px;padding:0}`;var W0=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
-text-primary);
cursor:pointer;display:inline-flex;gap:8px;margin-left:-8px;min-width:0;padding:3px 8px;transition:background .12s ease}.cs-b-sw:hover,.cs-b-sw.open{background:var(--ui-bg-quaternary)}.cs-b-sw h2{marg\
in:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-sw>.codicon{color:var(--ui-text-tertiary)}.cs-b-sw-pop{animation:cs-b-in .14s ease-out;background:linear-gradient(var(--ui-bg-secondary)\
,var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:2px;left:-8px;max-width:calc(100vw - 24px\
);
padding:6px;position:absolute;top:calc(100% + 6px);width:340px;z-index:30}.cs-b-sw-pop>.cs-eyebrow{padding:8px 8px 2px}.cs-b-sw-list{display:flex;flex-direction:column;gap:2px;max-height:min(60svh,460\
px);
overflow-y:auto;overscroll-behavior:contain}.cs-b-sw-pop .cs-b-game{outline:none;width:100%}.cs-b-sw-new{color:var(--ui-accent)}.cs-b-sw-thumb{align-items:center;aspect-ratio:160 / 144;background:var(\
--ui-bg-quaternary);
border-radius:4px;color:var(--ui-text-tertiary);display:inline-flex;flex:none;font-size:0;height:28px;image-rendering:pixelated;justify-content:center;object-fit:cover;overflow:hidden;width:auto}.cs-b\
-sw-thumb.add{
background:transparent;border:1px dashed var(--ui-stroke-secondary);color:var(--ui-accent)}.cs-b-sw-key{color:var(--ui-text-quaternary);flex:none;font:600 10px var(--dt-font-mono, ui-monospace, monosp\
ace);
margin-left:4px}.cs-b-sw-empty{margin:0;padding:8px}.cs-b-sw-pop.lib{width:400px}.cs-b-sw-thumb.edit{background:transparent;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-accent)\
}
.cs-b-sw-go{color:var(--ui-text-tertiary);flex:none}.cs-b-sw-back{align-items:center;appearance:none;background:transparent;border:0;border-radius:6px;color:var(--ui-text-primary);cursor:pointer;displ\
ay:flex;
font:inherit;font-weight:600;gap:8px;outline:none;padding:6px 8px;text-align:left}.cs-b-sw-back>.codicon{color:var(--ui-text-tertiary)}.cs-b-sw-back:hover,.cs-b-sw-back:focus-visible{background:var(--\
ui-bg-quaternary)}
.cs-b-sw-search{align-items:center;background:var(--ui-bg-editor);border-radius:7px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-quaternary);display:flex;gap:8px;margin:2p\
x
2px 4px;padding:6px 9px}.cs-b-sw-search:focus-within{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-sw-search input{background:transparent;border:0;color:var(--ui-text-primary);flex:1;font:inherit;\

font-size:12.5px;min-width:0;outline:none}.cs-b-sw-pop .cs-b-game .go{color:var(--ui-accent);flex:none;font-size:11.5px;opacity:0}.cs-b-sw-pop .cs-b-game:hover .go,.cs-b-sw-pop .cs-b-game:focus-visibl\
e
.go{opacity:1}.cs-b-sw-foot{border-top:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-quaternary);font-size:11px;margin:4px 0 0;padding:7px 8px 3px}.cs-b-needs{appearance:none;background:var(\
--ui-yellow);
border:0;border-radius:999px;color:var(--ui-bg-editor);cursor:pointer;flex:none;font:700 11px/18px inherit;padding:0 9px;white-space:nowrap}.cs-b-others{align-items:center;color:var(--ui-text-tertiary\
);
display:inline-flex;flex:none;font-size:11.5px;gap:6px;white-space:nowrap}.cs-b-otherdot{background:var(--ui-accent);border-radius:50%;box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-accent) 25%,trans\
parent);
flex:none;height:7px;width:7px}.cs-b-ctx{animation:cs-b-in .1s ease-out;background:linear-gradient(var(--ui-bg-tertiary, var(--ui-bg-secondary)),var(--ui-bg-tertiary, var(--ui-bg-secondary))),var(--ui\
-bg-editor);
border-radius:8px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 12px 30px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;min-width:180px;padding:4px;position:a\
bsolute;
z-index:40}.cs-b-ctx button{align-items:center;appearance:none;background:transparent;border:0;border-radius:5px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;font-size:12px;\

gap:8px;outline:none;padding:6px 9px;text-align:left}.cs-b-ctx button:hover:not(:disabled),.cs-b-ctx button:focus-visible{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-ctx butt\
on.danger{
color:var(--ui-red)}.cs-b-ctx button:disabled{cursor:default;opacity:.45}.cs-b-ctx hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);margin:3px 2px}.cs-b-pill{align-items:center;border-radius\
:999px;
box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);display:inline-flex;flex:none;font-size:11.5px;gap:6px;padding:2px 10px;white-space:nowrap}.cs-b-pill-dot{background\
:currentColor;
border-radius:50%;flex:none;height:7px;width:7px}.cs-b-pill.good{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-green) 35%,transparent);color:var(--ui-green)}.cs-b-pill.warn{box-shadow:inset 0 \
0
0 1px color-mix(in srgb,var(--ui-yellow) 35%,transparent);color:var(--ui-yellow)}.cs-b-pill.bad{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-red) 40%,transparent);color:var(--ui-red)}.cs-b-pi\
ll.busy{
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 40%,transparent);color:var(--ui-accent);font-variant-numeric:tabular-nums}.cs-b-pill .cs-b-spin{height:8px;width:8px}.cs-b-sw-pop.cs-b-bui\
lds{
left:auto;right:0;width:420px}.cs-b-brow{align-items:center;border-radius:8px;display:flex;gap:10px;padding:7px 8px}.cs-b-brow.on{background:var(--ui-bg-quaternary)}.cs-b-brow .cs-col{gap:0;min-width:\
0}
.cs-b-brow b{font-size:12.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-brow small{color:var(--ui-text-quaternary);font-size:11px}.cs-b-brow-acts{display:flex;fle\
x:none;
gap:4px}`;var $0=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
isplay:flex;
flex:none;gap:10px;height:50px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(--u\
i-stroke-secondary);
color:var(--ui-text-tertiary);cursor:default;display:inline-flex;font-size:11px;gap:5px;margin-left:10px;min-width:0;overflow:hidden;padding:1px 9px 1px 7px;white-space:nowrap}.cs-top-profile>.codicon\
{
flex:none}.cs-b-body{display:flex;flex:1;flex-direction:column;min-height:0;position:relative}.cs-b-txwrap{display:flex;flex:1;flex-direction:column;min-height:0;position:relative}.cs-b-tx{flex:1;-web\
kit-mask-image:linear-gradient(transparent,black
18px);mask-image:linear-gradient(transparent,black 18px);min-height:0;overflow-anchor:none;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable}.cs-b-chat{--cs-b-width: 46rem}.cs-b-col{\

box-sizing:border-box;display:flex;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 2 * clamp(14px,3cqi,28px));padding:22px clamp(14px,3cqi,28px) 18px;width:100%}.cs-b-earlier{di\
splay:flex;
justify-content:center}.cs-b-turn{display:flex;flex-direction:column;gap:14px;min-width:0}.cs-b-turn+.cs-b-turn,.cs-b-turn+.cs-b-user,.cs-b-earlier{margin-block-start:18px}.cs-b-turn:not([data-live]){\

contain:layout style}.cs-b-user{align-self:flex-end;animation:cs-b-in .18s ease-out;background:var(--ui-bg-quaternary);border-radius:16px 16px 4px 16px;display:flex;flex-direction:column;gap:6px;line-\
height:1.55;
max-width:min(78%,640px);overflow-wrap:anywhere;padding:9px 14px;white-space:pre-wrap}.cs-b-user.queued{background:transparent;border:1px dashed var(--ui-stroke-secondary);color:var(--ui-text-secondar\
y)}
.cs-b-qlabel{color:var(--ui-text-quaternary);font-size:11px}.cs-b-her{animation:cs-b-in .2s ease-out;display:flex;flex-direction:column;gap:10px;min-width:0}.cs-b-who{color:var(--ui-text-quaternary);f\
ont-size:11.5px}
.cs-b-agent{color:var(--ui-text-primary);line-height:1.65;min-width:0;overflow-wrap:anywhere}.cs-b-user,.cs-b-agent,.cs-b-card p,.cs-b-qt{-webkit-user-select:text;user-select:text}.cs-b-agent .aui-md \
:where(p,
[data-tool-media-paragraph]){margin-block:var(--paragraph-gap, 0.7rem) 0}.cs-b-agent .aui-md>:first-child{margin-top:0}.cs-b-agent .aui-md [data-slot=aui_markdown-image] img{margin:0}@keyframes cs-b-i\
n{from{
opacity:0;transform:translateY(4px)}}`;var q0=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
;display:flex;
flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-hp-edge{bottom:0;cursor:col-resize;left:-4px;position:absolute;top:0;touch-action:none;width:7px;z-index:2}.cs-b-hp-edge::after{b\
ackground:var(--ui-accent);
bottom:0;content:"";left:3px;opacity:0;position:absolute;top:0;transition:opacity .12s;width:2px}.cs-b-hp-edge:hover::after,.cs-b-hp-edge:focus-visible::after,.cs-b-hp-edge[data-dragging]::after{opaci\
ty:1}
.cs-b-hp-edge:focus-visible{outline:none}.cs-b:has(.cs-b-hp-edge[data-dragging]){cursor:col-resize;user-select:none;-webkit-user-select:none}.cs-b-hp-panel-head{align-items:center;border-bottom:1px so\
lid
var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${50}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance:none;\

background:none;border:0;border-radius:6px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;padding:4px}.cs-b-hp-x:hover{color:var(--ui-text-primary)}.cs-b-hp-panel-body{display:flex;f\
lex:1;
flex-direction:column;gap:12px;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:16px}.cs-b-hp-task{background:var(--ui-bg-quaternary);border-radius:10px;color:var(--ui-text-secondary);\

font-size:12px;line-height:1.55;overflow-wrap:anywhere;padding:9px 12px;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-b-hp-task b{color:var(--ui-text-tertiary);display:block;font-\
size:10.5px;
font-weight:600;letter-spacing:.04em;margin-bottom:3px;text-transform:uppercase}.cs-b-hp-steps{display:flex;flex-direction:column;gap:2px}.cs-b-hp-panel-foot{align-items:center;border-top:1px solid va\
r(--ui-stroke-tertiary);
color:var(--ui-text-tertiary);display:flex;font-size:11.5px;gap:10px;padding:10px 16px}@container (max-width: 760px){.cs-b[data-helper]{grid-template-columns:minmax(0,1fr)}.cs-b[data-helper]>.cs-b-cha\
t{
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var H0=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
3cqi,28px);
width:100%}.cs-b-new .cs-title{margin:0;text-align:center}.cs-b-new .cs-b-comp{margin:0;max-width:none;width:100%}.cs-b-new .cs-b-comp textarea{max-height:220px;min-height:66px}.cs-b-opts{display:grid\
;
gap:10px;grid-template-columns:1fr 1fr}@container (max-width: 560px){.cs-b-opts{grid-template-columns:1fr}}.cs-b-opt{align-items:flex-start;background:transparent;border:0;box-shadow:inset 0 0 0 1px v\
ar(--ui-stroke-secondary);
color:inherit;cursor:pointer;display:flex;font:inherit;gap:10px;padding:12px 14px;text-align:left}.cs-b-opt:hover{box-shadow:inset 0 0 0 1px var(--ui-stroke-primary, var(--ui-text-tertiary))}.cs-b-opt\
:focus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 8%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-opt-dot{border-radius\
:50%;
box-shadow:inset 0 0 0 1px var(--ui-text-tertiary);flex:none;height:12px;margin-top:3px;width:12px}.cs-b-opt.on .cs-b-opt-dot{background:radial-gradient(var(--ui-accent) 42%,transparent 48%);box-shado\
w:inset
0 0 0 1px var(--ui-accent)}.cs-b-opt b{color:var(--ui-text-primary);display:block;font-size:13.5px;font-weight:600}.cs-b-opt span span{color:var(--ui-text-tertiary);display:block;font-size:12.5px;line\
-height:1.45;
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${V};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase}\

.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var Y0=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
:0;border-radius:8px;
cursor:pointer;display:block;overflow:hidden;padding:0;width:100%}.cs-b-pc-screen:disabled{cursor:default;opacity:.62}.cs-b-pc-img{aspect-ratio:160 / 144;display:block;image-rendering:pixelated;object\
-fit:cover;
width:100%}.cs-b-pc-go{align-items:center;appearance:none;backdrop-filter:blur(6px);background:color-mix(in srgb,black 62%,transparent);border:0;border-radius:999px;bottom:8px;color:white;cursor:point\
er;
display:inline-flex;font:inherit;font-size:12.5px;font-weight:600;gap:6px;left:8px;padding:6px 13px 6px 10px;position:absolute;transition:background .12s ease}.cs-b-pc-go:hover{background:color-mix(in\

srgb,black 78%,transparent)}.cs-b-pc-wait{color:var(--ui-text-tertiary);font-size:12px}.cs-b-live{background:var(--ui-text-quaternary);border-radius:50%;flex:none;height:7px;transition:background .2s \
ease;
width:7px}.cs-b-live.on{animation:cs-b-pulse 1.6s infinite;background:var(--ui-green)}.cs-ip{animation:cs-b-in .22s ease-out;background:color-mix(in srgb,var(--ui-bg-editor) 70%,black);border-radius:1\
2px;
box-shadow:0 0 0 1px color-mix(in srgb,var(--ui-accent) 55%,transparent),0 14px 36px color-mix(in srgb,black 35%,transparent);container-type:inline-size;display:flex;flex-direction:column;overflow:hid\
den}
.cs-ip-bar{align-items:center;background:var(--ui-bg-secondary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:4px;min-height:40px;padding:5px 8px 5px 12px;white-space:nowrap}.cs-i\
p-bar.annotating{
background:color-mix(in srgb,var(--ui-accent) 14%,var(--ui-bg-secondary))}.cs-ip-title{font-size:12.5px;margin-left:4px;overflow:hidden;text-overflow:ellipsis}.cs-ip-hint{font-size:12px;margin-left:6p\
x;
overflow:hidden;text-overflow:ellipsis}.cs-ip-hint.marked{color:var(--ui-accent);font-weight:600}.cs-ip-ann-ic{color:var(--ui-accent);display:inline-flex}.cs-ip-sep{background:var(--ui-stroke-secondar\
y);
height:16px;margin:0 4px;width:1px}.cs-ip-btn{align-items:center;background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:inline-flex;flex:none;font:inherit;fon\
t-size:12px;
gap:5px;height:28px;padding:0 7px}.cs-ip-btn:hover:not(:disabled){background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-btn:disabled{cursor:default;opacity:.45}.cs-ip-btn[aria-pressed=t\
rue]{
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 55%,transparent);color:var(--ui-text-primary)}.cs-ip-btn.primary{background\
:var(--ui-accent);
color:white}.cs-ip-btn.primary:hover:not(:disabled){background:color-mix(in srgb,var(--ui-accent) 85%,white);color:white}.cs-ip-seg{border:1px solid var(--ui-stroke-secondary);border-radius:7px;displa\
y:inline-flex;
flex:none;overflow:hidden}.cs-ip-seg button{background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;font:600 11px ${V};height:24px;padding:0 7px}.cs-ip-seg button[aria-checked=true]{
background:var(--ui-accent);color:white}.cs-ip-seg button:disabled{cursor:default;opacity:.4}.cs-ip-menu{flex:none;position:relative}.cs-ip-pop{background:linear-gradient(var(--ui-bg-secondary),var(--\
ui-bg-secondary)),var(--ui-bg-editor);
border-radius:9px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 12px 30px color-mix(in srgb,black 35%,transparent);display:flex;flex-direction:column;max-height:300px;min-width:170px;overflow-y:au\
to;
padding:4px;position:absolute;right:0;top:calc(100% + 6px);z-index:20}.cs-ip-pop-row{align-items:center;background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display\
:flex;
font:inherit;font-size:12.5px;gap:8px;padding:6px 8px;text-align:left}.cs-ip-pop-row:hover{background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-pop-row>span{flex:1}.cs-ip-swatch{border\
-radius:4px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 25%,transparent);display:block;height:14px;width:14px}.cs-ip-body{display:flex;min-height:0}.cs-ip-aside{border-left:1px solid var(--ui-stroke-tertia\
ry);
box-sizing:border-box;display:flex;flex:none;flex-direction:column;gap:12px;overflow-y:auto;padding:12px;width:220px}.cs-ip-stage{align-items:center;background:radial-gradient(ellipse at center,color-\
mix(in
srgb,var(--ui-bg-editor) 85%,black),color-mix(in srgb,var(--ui-bg-editor) 55%,black) 75%);display:flex;flex:1;flex-direction:column;justify-content:center;min-width:0;padding:16px}.cs-ip-screen{flex:n\
one;
max-width:100%;position:relative}.cs-ip-screen[data-view=screen]{border-radius:4px;box-shadow:0 0 0 1px color-mix(in srgb,white 8%,transparent),0 20px 50px color-mix(in srgb,black 55%,transparent);ove\
rflow:hidden}
.cs-ip-screen:fullscreen{align-items:center;background:black;border-radius:0;display:flex;height:100%;justify-content:center;width:100%}.cs-ip-fit{flex:none;max-width:100%}.cs-ip-fit>.cs-rp-stage{heig\
ht:100%;
width:100%}.cs-ip-panel{background:var(--ui-bg-secondary);border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;flex-direction:column;gap:4px;font-size:12.5px;overflow-y:auto;padding:\
12px
14px;width:300px}.cs-ip-panel.tabs{border-left:0;border-top:1px solid var(--ui-stroke-tertiary);padding-top:0;width:auto}.cs-ip-sec{display:flex;flex-direction:column;gap:6px}.cs-ip-sh{align-items:cen\
ter;
color:var(--ui-text-quaternary);display:flex;font:700 10px ${V};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pane\
l>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-checks,.cs-ip-marks{display:flex;flex-direction:column\
;
gap:8px;list-style:none;margin:0;padding:0}.cs-ip-check label{align-items:flex-start;color:var(--ui-text-secondary);cursor:pointer;display:flex;gap:8px}.cs-ip-check input{accent-color:var(--ui-accent)\
;
flex:none;margin:2px 0 0}.cs-ip-check label>span{display:flex;flex-direction:column;gap:1px}.cs-ip-check em{font-size:11px;font-style:normal}.cs-ip-check[data-state=done] .cs-ip-check-text{color:var(-\
-ui-text-quaternary);
text-decoration:line-through}.cs-ip-check[data-state=untested] em,.cs-ip-check[data-state=review] em{color:var(--ui-yellow)}.cs-ip-check[data-state=failed] em{color:var(--ui-red)}.cs-ip-check[data-sta\
te=reported]
em{color:var(--ui-accent)}.cs-ip-check[data-state=fixed] em{color:var(--ui-green)}.cs-ip-ask{background:color-mix(in srgb,var(--ui-yellow) 7%,transparent);border-radius:8px;box-shadow:inset 0 0 0 1px \
color-mix(in
srgb,var(--ui-yellow) 40%,transparent);color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:6px;margin:6px 0 0 22px;padding:8px}.cs-ip-keys{background:var(--ui-bg-secondary);border-to\
p:1px
solid var(--ui-stroke-tertiary);color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font-size:11px;gap:14px;padding:6px 12px}.cs-ip-keys.stacked{background:none;border:0;flex-direction:column;\

gap:5px;padding:0}.cs-ip-keys kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${V};padding:0 4px}.cs-ip-moment{
flex-wrap:wrap;gap:4px}.cs-ip-tabs{border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;margin:0 -14px 8px;padding:0 6px}.cs-ip-tabs button{background:none;border:0;color:var(--ui-text-secon\
dary);
cursor:pointer;font:inherit;font-size:12px;padding:8px 10px}.cs-ip-tabs button[aria-selected=true]{box-shadow:inset 0 -2px var(--ui-accent);color:var(--ui-text-primary)}.cs-ip-fold{align-items:center;\

background:var(--ui-bg-secondary);border:0;border-left:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:10px;padding:1\
2px
0;width:34px}.cs-ip-fold:hover{color:var(--ui-text-primary)}.cs-ip-pill{background:var(--ui-yellow);border-radius:999px;color:black;font:700 10px ${V};padding:2px 5px}.cs-ip-pill.ok{background:var(--u\
i-green)}
.cs-ip-vt{font-size:12px;writing-mode:vertical-rl}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark\
-head{
align-items:center;display:flex;gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${V};height:18px;place-items:center;width:18px}.cs-ip-\
crop{
border-radius:5px;box-shadow:0 0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:colu\
mn;
min-width:0}.cs-ip-mark-name span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;wid\
th:24px}
.cs-ip-swatch-in i{border-radius:6px;box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent\
);
outline-offset:1px}.cs-ip-swatch-in input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-sec\
ondary);
border-radius:7px;color:var(--ui-text-primary);font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 64\
0px){
.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var Q0=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${V};padding:4px 6px}.cs-b-bn.o\
ld{
color:var(--ui-text-tertiary)}.cs-b-bn.bad{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-red) 55%,transparent);color:var(--ui-red)}.cs-b-bc-unfinished{border-radius:5px;box-shadow:inset 0 0 0 \
1px
color-mix(in srgb,var(--ui-yellow) 45%,transparent);color:var(--ui-yellow);flex:none;font-size:11px;font-weight:600;padding:2px 6px}.cs-b-bc-unfinished-why .cs-eyebrow{color:var(--ui-yellow)}.cs-b-bc-\
note{
color:var(--ui-text-secondary);font-size:12.5px;line-height:1.45;margin:0}.cs-b-bc .cs-b-cmd{align-self:stretch}.cs-b-bc-counts,.cs-b-bc-lines{color:var(--ui-text-tertiary);display:grid;gap:6px 20px;l\
ist-style:none;
margin:0;padding:0}.cs-b-bc-counts{font-size:13px}.cs-b-bc-counts li,.cs-b-bc-lines li{align-items:flex-start;display:flex;gap:8px;min-width:0}.cs-b-bc-counts b{color:var(--ui-text-primary);font-weigh\
t:600;
margin-right:-3px}.cs-b-bc-lines{color:var(--ui-text-secondary);grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));line-height:20px;margin-top:6px}.cs-b-bc-lines.one{grid-template-col\
umns:1fr}
.cs-b-bc-ico{align-items:center;color:var(--ui-text-tertiary);display:inline-flex;flex:none;height:20px;justify-content:center;width:14px}.cs-b-bc-ico.ok{color:var(--ui-green)}.cs-b-bc-ico.bad{color:v\
ar(--ui-red)}
.cs-b-bc-ico.warn{color:var(--ui-yellow)}.cs-b-bc-more{align-items:center;display:inline-flex;font-size:13px;gap:3px}.cs-b-bc-details{align-self:stretch;border-left:2px solid var(--ui-stroke-tertiary)\
;
display:grid;flex:1 1 100%;font-size:12.5px;gap:14px 20px;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));margin-left:2px;padding:2px 0 2px 14px}.cs-b-bc-wide{grid-column:1 / -1}.cs\
-b-bc-details
p{color:var(--ui-text-secondary);line-height:1.5;margin:6px 0 0}.cs-b-bc-details .cs-b-bc-sum{margin:0}.cs-b-bc-changes{display:flex;flex-wrap:wrap;font-size:12.5px;gap:8px 20px;list-style:none;margin\
:6px
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${V};text-align:center\
;
width:10px}.cs-b-bc-changes li[data-kind=added] .cs-b-bc-mark{color:var(--ui-green)}.cs-b-bc-changes li[data-kind=removed] .cs-b-bc-mark{color:var(--ui-red)}.cs-b-ba{display:flex;flex-direction:column\
;
gap:8px}.cs-b-ba-pair{align-items:center;display:flex;flex-wrap:wrap;gap:8px 10px}.cs-b-ba-side{align-items:center;appearance:none;background:repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%,var\
(--ui-bg-editor)
0 50%) 0 0 / 10px 10px;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-tertiary);box-sizing:border-box;cursor:zoom-in;display:flex;flex:none;height:52px;justify-content:center;pa\
dding:4px;
width:52px}.cs-b-ba-side:not(.now){opacity:.72}.cs-b-ba-side img,.cs-b-ba-side .cs-b-spr{height:100%;image-rendering:pixelated;max-height:100%;max-width:100%;object-fit:contain;width:auto}.cs-b-ba-cap\
{
color:var(--ui-text-secondary);font-size:12px}.cs-b-ba-arrow{color:var(--ui-text-quaternary);flex:none;font-size:15px}.cs-b-ba-side.now+button{margin-left:8px}.cs-b-replay{align-items:center;display:f\
lex;
flex-wrap:wrap;gap:16px;max-width:565px}.cs-b-replay .cs-b-th{aspect-ratio:160 / 144;height:auto;max-width:100%;padding:0;width:160px}.cs-b-replay .cs-b-th img{image-rendering:pixelated;object-fit:con\
tain}
.cs-b-replay .cs-b-link{align-items:center;align-self:flex-start;display:inline-flex;gap:4px}.cs-b-replay input{accent-color:var(--ui-accent);max-width:120px}.cs-b-bc.line{align-items:stretch;containe\
r-type:inline-size;
flex-direction:column;flex-wrap:nowrap;gap:10px}.cs-b-bc.line .cs-b-bc-info{align-items:baseline;flex:none;flex-direction:row;gap:4px 20px}.cs-b-bc.line .cs-b-bc-info>*{flex:none}.cs-b-bc.line .cs-b-b\
c-title{
flex:0 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-bc.line .cs-b-bc-meta{flex-wrap:nowrap;margin-top:0;white-space:nowrap}.cs-b-bc.line .cs-b-bc-counts{display:flex}.cs-b-bc\
.line
.cs-b-bc-counts li{white-space:nowrap}@container (max-width: 700px){.cs-b-bc.line .cs-b-bc-info,.cs-b-bc.line .cs-b-bc-meta,.cs-b-bc.line .cs-b-bc-counts{flex-wrap:wrap}.cs-b-bc.line .cs-b-bc-info>*{f\
lex:0
1 auto;max-width:100%}.cs-b-bc.line .cs-b-bc-title{white-space:normal}}.cs-b-next-steps{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.cs-b-sugg-chip{appearance:none;background:transpar\
ent;
border:1px dashed var(--ui-stroke-secondary);border-radius:14px;color:var(--ui-text-secondary);cursor:pointer;font:inherit;font-size:13px;line-height:1.4;padding:6px 13px;text-align:left;transition:bo\
rder-color
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var V0=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
ap:8px;padding:2px
0}.cs-b-comp .cs-b-card>.cs-row:first-child{color:var(--ui-text-tertiary);font-size:12px}.cs-b-comp .cs-b-card>.cs-row:first-child b{font-weight:500}.cs-b-card.warn>.cs-row:first-child>.codicon{color:\
var(--ui-yellow)}
.cs-b-card.bad,.cs-b-tx .cs-b-card.warn{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,transparent);border-radius:0;gap:6px;padding:2px 0 2px 12px}.cs-b-tx .cs-b-card.warn{border-left-color\
:color-mix(in
srgb,var(--ui-yellow) 70%,transparent)}.cs-b-card.bad>.cs-row>.codicon{color:var(--ui-red)}.cs-b-card p{margin:0}.cs-b-qs{display:flex;flex-direction:column;gap:14px}.cs-b-q{display:flex;flex-directio\
n:column;
gap:7px}.cs-b-qt{font-weight:600;margin:0}.cs-b-choices{display:flex;flex-direction:column;gap:2px}.cs-b-choice{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;col\
or:var(--ui-text-secondary);
cursor:pointer;display:flex;font:inherit;gap:10px;padding:6px 8px;text-align:left;transition:background .12s ease,color .12s ease}.cs-b-choice:hover{background:var(--ui-bg-quaternary);color:var(--ui-t\
ext-primary)}
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${V};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${V};margin:0;overflow:auto\
;
padding:8px 10px;white-space:pre-wrap}.cs-b-chips{display:flex;flex-wrap:wrap;gap:6px}.cs-b-chip{align-items:center;background:var(--ui-bg-secondary);border-radius:999px;box-shadow:inset 0 0 0 1px var\
(--ui-stroke-secondary);
color:var(--ui-text-secondary);display:inline-flex;font-size:11.5px;gap:5px;max-width:100%;overflow:hidden;padding:2px 9px;text-overflow:ellipsis;white-space:nowrap}.cs-b-chip.pic{padding-left:3px}.cs\
-b-chip.pic
img{border-radius:4px;display:block;flex:none;height:20px;image-rendering:pixelated;object-fit:contain;width:20px}.cs-b-tool .cs-b-chips{padding-left:22px}.cs-b-stopped{align-items:center;color:var(--\
ui-text-tertiary);
display:flex;flex-wrap:wrap;font-size:12px;gap:10px}.cs-b-empty{align-content:center;display:grid;flex:1;gap:12px;justify-items:start;padding:24px}.cs-b-hello{padding:30px 0 4px}.cs-b-skel{display:fle\
x;
flex-direction:column;gap:10px;margin-top:18px}.cs-b-skel i{animation:cs-b-skel 1.2s ease-in-out infinite;background:var(--ui-bg-quaternary);border-radius:8px;display:block;height:14px}.cs-b-skel i:nt\
h-child(1){
align-self:flex-end;height:34px;width:46%}.cs-b-skel i:nth-child(2){width:82%}.cs-b-skel i:nth-child(3){width:64%}.cs-b-jump{align-items:center;appearance:none;background:var(--ui-bg-secondary);border\
:0;
border-radius:999px;bottom:12px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary),0 6px 18px color-mix(in srgb,black 30%,transparent);color:var(--ui-text-primary);cursor:pointer;display:inline-fle\
x;
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var J0=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
ta-settled]:hover,
.cs-b-hp-group[data-settled]:focus-within{opacity:1}.cs-b-hp-item{position:relative}.cs-b-hp-group:has(.cs-b-hp-card){opacity:1;position:relative;z-index:2}.cs-b-hp-head,.cs-b-hp-row{align-items:cente\
r;
appearance:none;background:none;border:0;border-radius:9px;color:inherit;cursor:pointer;display:flex;font:inherit;gap:10px;padding:8px 12px;text-align:start;width:100%}.cs-b-hp-head:hover,.cs-b-hp-row\
:hover:not(:disabled){
background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent)}.cs-b-hp-row:disabled{cursor:default}.cs-b-hp-row:disabled .cs-b-hp-chev{visibility:hidden}.cs-b-hp-head+.cs-b-hp-item,.cs-b-hp-item\
+
.cs-b-hp-item{border-top:1px solid var(--ui-stroke-tertiary)}.cs-b-hp-head[aria-expanded=true]{border-radius:9px 9px 0 0}.cs-b-hp-head+.cs-b-hp-item .cs-b-hp-row,.cs-b-hp-item+.cs-b-hp-item .cs-b-hp-r\
ow{
border-radius:0}.cs-b-hp-item:last-child .cs-b-hp-row{border-end-end-radius:9px;border-end-start-radius:9px}.cs-b-hp-row[aria-pressed=true]{background:color-mix(in srgb,var(--ui-accent) 9%,transparent\
)}
.cs-b-hp-stack{display:flex;flex:none}.cs-b-hp-stack .cs-b-hp-av+.cs-b-hp-av{margin-left:-7px}.cs-b-hp-av{align-items:center;background:var(--ui-bg-quaternary);border-radius:50%;box-shadow:0 0 0 2px v\
ar(--ui-bg-editor);
color:var(--ui-text-secondary);display:inline-flex;flex:none;height:24px;justify-content:center;position:relative;width:24px}.cs-b-hp-logo.cs-b-logo{height:14px;width:14px}.cs-b-hp-logo.cs-b-logo.plat\
e{
box-sizing:border-box;height:16px;width:16px}.cs-b-hp-dot{border-radius:50%;bottom:-1px;box-shadow:0 0 0 2px var(--ui-bg-editor);height:7px;position:absolute;right:-1px;width:7px;background:var(--ui-t\
ext-quaternary)}
.cs-b-hp-dot[data-status=working]{animation:cs-b-hp-pulse 1.4s ease-in-out infinite;background:var(--ui-accent)}.cs-b-hp-dot[data-status=done]{background:var(--ui-green)}.cs-b-hp-dot[data-status=faile\
d]{
background:var(--ui-red)}@keyframes cs-b-hp-pulse{50%{opacity:.35}}.cs-b-hp-main{display:flex;flex:1;flex-direction:column;min-width:0}.cs-b-hp-title{color:var(--ui-text-primary);font-size:12.5px;font\
-weight:600;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-hp-line,.cs-b-hp-sum{color:var(--ui-text-tertiary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-hp-s\
um
b{color:var(--ui-accent);font-weight:600}.cs-b-hp-word{color:var(--ui-text-tertiary);flex:none;font-size:11px}.cs-b-hp-word[data-status=working]{color:var(--ui-accent)}.cs-b-hp-word[data-status=done]{\

color:var(--ui-green)}.cs-b-hp-word[data-status=failed]{color:var(--ui-red)}.cs-b-hp-time{color:var(--ui-text-quaternary);flex:none;font-size:11px;font-variant-numeric:tabular-nums;min-width:44px;text\
-align:right}
.cs-b-hp-chev{color:var(--ui-text-quaternary);display:inline-flex;flex:none}.cs-b-hp-card{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:10px;box-shadow:0 \
10px
30px color-mix(in srgb,var(--ui-bg-editor) 60%,transparent);display:flex;flex-direction:column;font-size:11.5px;gap:6px;padding:10px 12px;pointer-events:none;position:absolute;right:24px;top:calc(100%\

- 6px);width:min(300px,80%);z-index:3}.cs-b-hp-card dl{display:grid;gap:3px 10px;grid-template-columns:auto 1fr;margin:0}.cs-b-hp-card dt{color:var(--ui-text-quaternary)}.cs-b-hp-card dd{color:var(--u\
i-text-secondary);
margin:0}.cs-b-hp-card pre{background:var(--ui-bg-quaternary);border-radius:6px;color:var(--ui-text-secondary);font:10.5px/1.5 var(--dt-font-mono, monospace);margin:2px 0 0;overflow:hidden;padding:6px\

8px;white-space:pre-wrap}.cs-b-hp-wait{align-items:center;color:var(--ui-text-secondary);display:flex;font-size:12px;gap:8px}@media(prefers-reduced-motion:reduce){.cs-b-hp-dot[data-status=working]{ani\
mation:none}
.cs-b-hp-group{transition:none}}`;var X0=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
start;appearance:none;
background:transparent;border:0;border-radius:6px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;flex-wrap:wrap;font:inherit;font-size:12px;gap:7px;margin-left:-6px;max-width:100%;pa\
dding:4px
8px 4px 6px;transition:background .12s ease,color .12s ease}.cs-b-wk-head:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-secondary)}.cs-b-wk-head b{color:var(--ui-text-secondary);font-we\
ight:600}
.cs-b-ico{align-items:center;color:var(--ui-green);display:inline-flex;flex:none;height:14px;justify-content:center;width:14px}.cs-b-ico.interrupted{color:var(--ui-text-tertiary)}.cs-b-ico.error{color\
:var(--ui-red)}
.cs-b-wk-body{border-left:2px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:3px;margin:6px 0 2px 6px;padding-left:10px}.cs-b-wk-fold{display:grid;grid-template-rows:1fr;transi\
tion:grid-template-rows
.18s ease}.cs-b-wk-fold[data-open=false]{grid-template-rows:0fr}.cs-b-wk-fold>div{min-height:0;overflow:hidden}@starting-style{.cs-b-wk-fold.moved{grid-template-rows:0fr}}.cs-b-wk.live .cs-b-wk-body{b\
order-left-color:color-mix(in
srgb,var(--ui-accent) 55%,transparent)}.cs-b-tr{align-items:start;display:grid;gap:0 10px;grid-template-columns:5ch minmax(0,1fr)}@container (max-width: 520px){.cs-b-tr .cs-b-tool-line:not(.cs-b-said)\
{
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${V};font-variant-numeric:tabular-nums;paddi\
ng-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${V}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-t\
ext-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${V}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${V};
font-variant-numeric:tabular-nums}.cs-b-bar{background:var(--ui-bg-quaternary);border-radius:2px;height:3px;margin-left:22px;max-width:220px;overflow:hidden}.cs-b-bar i{background:var(--ui-accent);dis\
play:block;
height:100%;transition:width .3s ease}.cs-b-shimmer{animation:cs-b-sheen 2.2s linear infinite;background:linear-gradient(90deg,var(--ui-text-secondary) 0%,var(--ui-text-primary) 40%,var(--ui-text-seco\
ndary)
60%) 0 0 / 200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}@keyframes cs-b-sheen{to{background-position:-200% 0}}.cs-b-wk-assets{align-items:center;appearance:none;backgr\
ound:transparent;
border:0;border-radius:6px;color:var(--ui-accent);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;gap:7px;padding:3px 7px 3px 4px;transition:background .12s ease}.cs-b-wk-assets:hover{b\
ackground:var(--ui-bg-quaternary)}
.cs-b-stack{align-items:center;display:inline-flex}.cs-b-stack-i{background:repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%,var(--ui-bg-secondary) 0 50%) 0 0 / 6px 6px;border-radius:4px;box-sha\
dow:0
0 0 1.5px var(--ui-bg-editor);display:inline-flex;height:20px;overflow:hidden;width:20px}.cs-b-stack-i+.cs-b-stack-i{margin-left:-6px}.cs-b-stack-i img{height:100%;image-rendering:pixelated;object-fit\
:cover;
width:100%}.cs-b-rimgs{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}.cs-b-rchip{align-items:center;appearance:none;background:var(--ui-bg-secondary);border:0;border-radius:8px;box-shadow:inse\
t
0 0 0 1px var(--ui-stroke-secondary);color:inherit;cursor:zoom-in;display:inline-flex;font:inherit;gap:9px;max-width:280px;min-width:0;padding:5px 12px 5px 5px;text-align:left;transition:box-shadow .1\
5s
ease}.cs-b-rchip:hover{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-rchip .cs-col{gap:0;line-height:1.35;min-width:0}.cs-b-rchip b{font-size:12.5px;font-weight:600;overflow:hidden;text-overflow:e\
llipsis;
white-space:nowrap}.cs-b-rchip .cs-col>span{color:var(--ui-text-tertiary);font-size:11px}.cs-b-rchip.loading{animation:cs-b-skel 1.2s ease-in-out infinite;background:var(--ui-bg-quaternary);height:50p\
x;
width:180px}.cs-b-rchip .cs-b-th{pointer-events:none}.cs-b-turn[data-flash] .cs-b-her{animation:cs-b-flash 1.6s ease-out;border-radius:10px}@keyframes cs-b-flash{0%,40%{box-shadow:0 0 0 6px color-mix(\
in
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var Z0="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",ey=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${V};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${$e};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${V};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v-\
row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${V};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Z0} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-states{display:none}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${V};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${$e};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${Z0}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${V};letter-spacing:.1em;padding:7px 8px;text-t\
ransform:uppercase}
.cs-v-screen{box-shadow:0 0 0 6px color-mix(in srgb,black 70%,var(--ui-bg-secondary)),0 0 0 7px var(--ui-stroke-secondary);flex:none}.cs-v-bar{align-items:center;border-top:1px solid var(--ui-stroke-s\
econdary);
display:flex;flex:none;flex-wrap:wrap;gap:10px;margin:0;padding:10px 16px}.cs-v-time{cursor:pointer;flex:1;min-width:120px;padding:8px 0;touch-action:none}.cs-v-time>div{background:var(--ui-stroke-sec\
ondary);
height:4px;position:relative}.cs-v-time i{background:var(--ui-accent);inset:0 auto 0 0;position:absolute}.cs-v-time b{background:var(--ui-text-primary);height:12px;margin-left:-2px;position:absolute;t\
op:-4px;
width:4px}.cs-v-input{background:var(--ui-bg-secondary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);flex:1;font:inherit;font-size:13.5px;height:36px;min\
-width:0;
outline:none;padding:0 12px}.cs-v-input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-bar .cs-v-b.go{height:30px}.cs-v-keys{align-items:center;border-top:1px solid var(--ui-stroke-secondary)\
;
color:var(--ui-text-tertiary);display:flex;flex:none;flex-wrap:wrap;font-size:11.5px;gap:6px 14px;padding:8px 14px}.cs-v-keys kbd{background:var(--ui-bg-secondary);box-shadow:inset 0 -2px 0 var(--ui-s\
troke-secondary),inset
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${V};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary);\

display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${V};
letter-spacing:.08em;max-width:70px;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-v-bg.on .cs-v-th{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-v-bg.on>span\
:last-child{
color:var(--ui-text-primary)}.cs-v-working{align-items:center;background:var(--ui-bg-secondary);bottom:16px;box-shadow:0 0 0 1px var(--ui-accent),0 8px 24px color-mix(in srgb,black 35%,transparent);di\
splay:flex;
gap:10px;left:50%;padding:8px 14px;position:absolute;transform:translateX(-50%);white-space:nowrap;z-index:3}.cs-v-ph{background:var(--ui-bg-quaternary);display:block;height:100%;width:100%}.cs-v-inga\
me{
align-items:center;display:flex;flex-wrap:wrap;gap:36px;justify-content:center}.cs-v-ingame figure{align-items:center;display:flex;flex-direction:column;gap:8px;margin:0}.cs-v-ingame figcaption{color:\
var(--ui-text-tertiary);
font-size:12px}.cs-v-gcard{background:var(--ui-bg-secondary);border-radius:12px;box-shadow:0 0 0 1px var(--ui-stroke-secondary);overflow:hidden;width:230px}.cs-v-gcard img,.cs-v-gcard .cs-v-ph{aspect-\
ratio:160
/ 144;display:block;height:auto;image-rendering:pixelated;width:100%}.cs-v-device{background:linear-gradient(color-mix(in srgb,var(--ui-accent) 62%,black),color-mix(in srgb,var(--ui-accent) 40%,black)\
);
border-radius:20px 20px 52px 20px;box-shadow:inset 0 0 0 3px color-mix(in srgb,white 8%,transparent);display:flex;flex-direction:column;height:350px;padding:24px 26px;width:240px}.cs-v-device-screen{a\
spect-ratio:160
/ 144;background:color-mix(in srgb,black 88%,white);border-radius:9px;box-sizing:content-box;padding:12px}.cs-v-device-screen img{display:block;height:100%;image-rendering:pixelated;width:100%}.cs-v-d\
evice-name{
color:color-mix(in srgb,white 82%,var(--ui-accent));font:700 12px/1 system-ui,sans-serif;letter-spacing:.18em;margin-top:12px;text-align:center}.cs-v-device-pad{align-items:center;display:flex;justify\
-content:space-between;
margin-top:auto;padding:0 4px 6px}.cs-v-device-pad .dpad{background:linear-gradient(var(--cs-v-dpad),var(--cs-v-dpad)) center / 20px 62px no-repeat,linear-gradient(var(--cs-v-dpad),var(--cs-v-dpad)) c\
enter
/ 62px 20px no-repeat;--cs-v-dpad: color-mix(in srgb, black 86%, white);display:block;height:62px;width:62px}.cs-v-device-pad span{display:flex;gap:9px}.cs-v-device-pad span i{background:var(--ui-red)\
;
border-radius:50%;display:block;height:27px;width:27px}.cs-v-device-pad span i:last-child{margin-top:-24px}@container cs-v (max-width: 640px){.cs-v-cols{grid-template-columns:minmax(0,1fr)}.cs-v-list,\

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var ty=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${V};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${V};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${V};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${$e};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${V};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
ul{display:flex;flex-direction:column;gap:3px;line-height:1.45;list-style:square;margin:0;padding-left:16px}.cs-b-pm-ctl{border-collapse:collapse;width:100%}.cs-b-pm-ctl th{color:var(--ui-text-tertiar\
y);
font-size:12px;font-weight:400;padding:0 0 6px;text-align:left}.cs-b-pm-ctl td{border-top:1px solid var(--ui-stroke-tertiary);padding:5px 0}.cs-b-pm-ctl td:first-child{width:30%}.cs-b-pm-ctl td:nth-ch\
ild(2){
width:40%}.cs-b-pm-ctl td.wide{color:var(--ui-text-secondary)}.cs-b-pm-rows{display:grid;gap:7px 16px;grid-template-columns:max-content 1fr;margin:0}.cs-b-pm-rows dt{color:var(--ui-text-tertiary);font\
-size:12.5px}
.cs-b-pm-rows dd{line-height:1.45;margin:0}.cs-b-pm-shots{display:grid;gap:12px;grid-template-columns:repeat(3,1fr)}.cs-b-pm-shots.n1{grid-template-columns:minmax(0,320px)}.cs-b-pm-shots.n2{grid-templ\
ate-columns:repeat(2,1fr)}
.cs-b-pm-shot{appearance:none;background:transparent;border:0;color:inherit;display:flex;flex-direction:column;font:inherit;gap:7px;min-width:0;padding:0;text-align:left}button.cs-b-pm-shot{cursor:poi\
nter}
.cs-b-pm-shot>img{background:var(--ui-bg-editor);display:block;image-rendering:pixelated;width:100%}.cs-b-pm-shot b{font-weight:600}.cs-b-pm-shot>span{color:var(--ui-text-tertiary);font-size:12.5px;li\
ne-height:1.4}
.cs-b-pm-shot.pick>img,.cs-b-pm-shot.pick>.cs-cart{outline:2px solid var(--ui-accent);outline-offset:3px}.cs-b-pm-shot .cs-cart{pointer-events:none}.cs-b-pm-letter{color:var(--ui-accent);font:400 16px\
/1
${$e};margin-right:8px}.cs-b-pm-tabs{display:flex;flex-wrap:wrap;gap:6px}.cs-b-pm-tabs button{appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);colo\
r:var(--ui-text-secondary);
cursor:pointer;font:600 11px/1 ${V};padding:7px 9px}.cs-b-pm-tabs button b{color:var(--ui-text-tertiary);font-weight:400;margin-left:6px}.cs-b-pm-tabs button b.note{color:var(--ui-yellow)}.cs-b-pm-tab\
s
button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-assets{display:grid;gap:10px;grid-template-co\
lumns:repeat(4,1fr);
max-height:330px;overflow-y:auto}.cs-b-pm-asset{align-items:center;background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-tertiary);cursor:pointer;display:flex;flex-direction:column\
;
gap:8px;min-width:0;padding:10px 8px 9px}.cs-b-pm-asset .cs-b-th{height:64px;pointer-events:none;width:100%}.cs-b-pm-asset>span{color:var(--ui-text-secondary);font-size:12px;max-width:100%;overflow:hi\
dden;
text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-asset:hover{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-pm-asset.noted{box-shadow:inset 0 0 0 1px var(--ui-yellow)}.cs-b-pm-one textarea{backgr\
ound:var(--ui-bg-editor);
border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.\
cs-b-pm-one
textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale(.94)}}.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;\

background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-h\
eight:1;
padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box-shadow:none;color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:v\
ar(--ui-text-primary)}
.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b\
-pm-review>
b{font:400 15px/1 ${$e};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix(in srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-co\
ntent:center;
position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:14px;box-shadow:0 \
0
0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;width:380px}.cs-b-pm-pop h3{font:400 2\
0px/1.15
${$e};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:none;margin:0;padding:0}.cs-b-pm-pop
li{align-items:center;display:flex;gap:9px}.cs-b-pm-pop li i{box-shadow:inset 0 0 0 1px var(--ui-text-tertiary);display:block;height:6px;width:6px}.cs-b-pm-form{display:flex;flex-direction:column;marg\
in:-10px
-10px -8px -12px}.cs-b-pm-one{border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:14px;padding:20px 20px 16px}.cs-b-pm-one label{font-size:17px;line-height:1.4}.cs\
-b-pm-one
textarea{min-height:84px}.cs-b-pm-foot{align-items:center;display:flex;gap:8px;padding:10px 12px 10px 16px}.cs-b-pm-dots{display:flex;gap:5px}.cs-b-pm-dots i{background:var(--ui-stroke-secondary);disp\
lay:block;
height:6px;width:18px}.cs-b-pm-dots i.done{background:var(--ui-green)}.cs-b-pm-dots i.now{background:var(--ui-accent)}.cs-b-pm-sheet{border-left:1px solid var(--ui-stroke-tertiary);box-sizing:border-b\
ox;
display:flex;flex:none;flex-direction:column;font-size:13.5px;gap:16px;overflow-y:auto;padding:0 20px 16px;width:340px}.cs-b-pm-sheet h3{border-bottom:1px solid var(--ui-stroke-tertiary);font:400 17px\
/1
${$e};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-pm-sec p{align-items:baseline;display:flex;gap:8\
px;
line-height:1.45;margin:0}.cs-b-pm-sec p::before{background:var(--ui-accent);content:"";flex:none;height:5px;transform:translateY(-2px);width:5px}.cs-b-pm-sec p.agent::before{background:var(--ui-text-\
quaternary,
var(--ui-text-tertiary))}.cs-b-pm-sec p.open{color:var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-sec p.open::before{background:transparent;box-shadow:inset 0 0 0 1px var(--ui-text-quater\
nary,
var(--ui-text-tertiary))}.cs-b-pm-sec img{align-self:flex-start;height:72px;image-rendering:pixelated}.cs-b-pm-key{border-top:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-tertiary);display:\
flex;
font-size:11.5px;gap:14px;padding-top:12px}.cs-b-pm-key span::before{background:var(--ui-accent);content:"";display:inline-block;height:5px;margin-right:6px;transform:translateY(-1px);width:5px}.cs-b-\
pm-key
span+span::before{background:var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-spin{animation:cs-b-pm-spin .9s linear infinite;border:2px solid color-mix(in srgb,var(--ui-accent) 30%,transpa\
rent);
border-radius:50%;border-top-color:var(--ui-accent);display:block;flex:none;height:9px;width:9px}@keyframes cs-b-pm-spin{to{transform:rotate(360deg)}}.cs-b-pm-bar{background:var(--ui-stroke-tertiary);\

height:6px}.cs-b-pm-bar i{background:var(--ui-accent);display:block;height:100%;transition:width .3s ease}.cs-b-pm-bar i.on{animation:cs-b-pm-slide .8s linear infinite;background:repeating-linear-grad\
ient(115deg,var(--ui-accent)
0 8px,color-mix(in srgb,var(--ui-accent) 62%,transparent) 8px 14px);background-size:28px 100%}@keyframes cs-b-pm-slide{to{background-position:28px 0}}.cs-b-pm-jobs{display:flex;flex-direction:column;l\
ist-style:none;
margin:0;padding:0}.cs-b-pm-jobs li{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-tertiary);display:flex;gap:12px;padding:9px 0}.cs-b-pm-jobs li>div{display:fle\
x;
flex:1;flex-direction:column;gap:3px;min-width:0}.cs-b-pm-jobs li small{color:var(--ui-text-tertiary);font-size:12px}.cs-b-pm-jobs li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jo\
bs
li em{font:600 10px/1 ${V};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:va\
r(--ui-accent)}
.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-direction:column;gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px)\
{
.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduced-motion:reduce){.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function ny({game:e,prompt:t}){if(At(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Xo(n?e.session.storedId:"",t)}o(ny,"coverRequested");var ry={id:"build",label:"Build",
Page:F0,pad:"build",css:[mm,H0,$0,X0,pm,ey,Y0,V0,j0,z0,Q0,W0,U0,um,gm,J0,q0,ty,fm],register:o(e=>{L0(e),_b(e),Gh(e)},"register"),listens:{"games.coverRequested":ny,"games.chatPromptRequested":ny,"emul\
ator.presented":o(e=>Dm(e),"emulator.presented"),"games.removed":o(e=>Fm(e?.deleted),"games.removed")}};async function ac(e,t){let n=await e(If,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(ac,"readGameBuildStatus");function fK({game:e,open:t}){let n=he({queryKey:[z,"captures",e?.id??null],queryFn:o(()=>lt(Tf,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Lr,{children:He(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Lr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(fK,"Captures");function lc({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===wt;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(yt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(Rs,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,At(t)?null:a(fs,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(yt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(j,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(L,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(yt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(L,{name:"screen-full",size:14})})})})]},"bar"),a(fK,{game:t,
open:p&&i},"caps")]}o(lc,"EmulatorBar");function cc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(j,{onClick:n,size:"sm",
variant:"default",children:[a(L,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(cc,"OverPlayer");var oy=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function dc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(dc,"rngOf");var rt=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Kt=32;function sy(e){let t=Math.ceil(e.W/Kt)+1,n=Math.ceil((e.H+64)/Kt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Kt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Kt)),p=Math.max(0,Math.floor((l.y+64)/Kt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Kt));for(let f=p;f<=u;f++)for(let h=c;h<=d;h++)i[f*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(sy,"indexColliders");function Co(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Kt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Kt)),d=Math.max(0,Math.floor((n.y-8+64)/Kt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Kt));for(let u=d;u<=p;u++)for(let f=l;f<=
c;f++)for(let h of t[u*e.gw+f])h._st!==i&&(h._st=i,s.push(h));if(r)for(let u of r)s.push(u);return s}o(Co,"near");function Nt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Co(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Co(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)rt(t,h)&&(t.vx>0&&p+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&p>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,f=t.y;t.y+=t.vy;for(let h of c)rt(t,h)&&(t.vy>0&&u<=h.y+.01?(t.y=h.y-t.h,t.vy=0,s=h):t.vy<0&&f>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&u<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=h)}return{ground:s,bumped:i,wall:l}}o(Nt,"physStep");function iy(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Co(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Co(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(iy,"solidAt");var Bo=2,ay=1e3/60,mK=150,hK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function gK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/Bo),Math.ceil((i.right-n.left)/Bo)])}return r}o(gK,"flatSpans");function ly({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:f,motion:h,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,A="",w="",
k="",N=null,v=null,K=null,R=0,B=null,S=null,E=o(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*Bo}px`);let M=o(()=>{N!==null&&l(N),N=null,K=null},"pause"),_=o(Q=>{if(N=null,g()||
E()){M();return}R+=Math.min(100,Q-(K??Q)),K=Q;let q=0;for(;R>=ay&&q<4;)x.step(),R-=ay,q++;q&&x.render(),N=i(_)},"frame"),P=o(()=>{if(v=null,g())return;let Q={width:e.offsetWidth,height:e.offsetHeight};
if(Q.width<40||Q.height<40){M();return}let q=Math.ceil(Q.width/Bo),ie=Math.ceil(Q.height/Bo),J=!!e.querySelector?.('[data-at-flat="arrival"]'),H=gK(e,t),ee=JSON.stringify(H),be=Ka(e,u),le=hK(be.rgb);if(be.
css!==k&&e.style.setProperty("--cs-at-bg",be.css),k=be.css,!x||x.W!==q||x.H!==ie||A!==ee){let Pe=x;if(x=n(s),x.build(q,ie,{flat:H}),A=ee,t.style.width=`${q*Bo}px`,t.style.height=`${ie*Bo}px`,x.attach(
t,le),E())for(let $=0;$<90;$++)x.step();Pe&&Object.assign(x,{score:Pe.score,coinsGot:Pe.coinsGot}),(J||Pe?.arriving)&&(x.arrive(),x.arriving=J),x.render()}else w!==le&&(x.setPalette(le),x.render());!!x.
arriving!==J&&(J&&x.arrive(),x.arriving=J,x.render()),w=le,!E()&&N===null&&(N=i(_))},"sync"),T=o((Q,q=!x)=>{g()||v!==null||B||(q?B=p(()=>{B=null,P()}):v=c(P,Q))},"schedule"),F=o(()=>{B?.(),B=null,v!==
null&&d(v),v=null},"cancelSync"),O=o(()=>{(g()||E())&&M(),!B&&(F(),T(0))},"motionChanged"),W=o(()=>{if(g())M(),e.style.removeProperty("--cs-at-bg"),k="",S?.(),S=null;else if(!S){let Q=f("data-at-flat",
()=>T(mK)),q=y(()=>T(0));S=o(()=>{Q(),q()},"unwatchPage")}F(),T(0,!0)},"visibilityChanged"),U=b(W);return h?.addEventListener("change",O),W(),()=>{M(),F(),S?.(),U(),e.style.removeProperty("--cs-at-bg"),
e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",O)}}o(ly,"runAttract");function dy(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of bK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(dy,"buildSurfaces");function bK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of Co(e,e.sGrid,d))if(rt(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(bK,"standRuns");function xK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of Co(e,e.sGrid,c))if(rt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(xK,"trimSpan");function Mo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Mo,"surfaceAt");function pr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let f=i.x+10/2,h=Math.abs(s-f)>1.2?Math.sign(s-f):0;i.vx=h*1.4;let g=Nt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(u===0)continue;return{s:Mo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(pr,"simulate");function py(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Nt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(py,"trail");function lu(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Nt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Mo(e,r.x+10/2,r.y+28)}return null}o(lu,"landsFrom");var cy=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function uy(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let f=c.frames+24+(u==="walk"?0:u==="djump"?16:6),h=n.get(c.s.id);(!h||f<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:f})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of cy)r(pr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of cy)r(pr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(pr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(pr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(uy,"edgesFor");function uc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(uc,"withoutMovers");function fy(e){uc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,uy(e,t))})}o(fy,"buildEdges");function my(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Po(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,K)=>K.y-v.y);if(!p.length)break;let u=p[0],
f=s(u.y),h=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,y=o((v,K)=>{if(v>=e.gTop-1||K<0||K+2>=e.cols)return!1;for(let R=K;R<K+3;R++)if(!t(R,v)||e.at(R,v)!==0||e.at(R,v-1)!==0||e.at(R,v-2)!==0||e.
at(R,v+1)!==0||R>0&&e.at(R-1,v)!==0&&R===K||e.at(R+1,v)!==0&&R===K+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let K of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(f+v,K)){b={r:f+v,c:K};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:A}=b;for(let v=A;v<A+3;v++)e.grid[x*e.cols+v]=5;let w={x:A*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let k=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Kt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Kt));v++)for(let K=Math.max(0,Math.floor(w.x/Kt));K<=Math.min(k-1,Math.floor((w.x+w.w)/Kt));K++)e.oGrid[v*k+K].push(w);let N={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!xK(e,N)){i.add(u.id);continue}e.surfaces.push(N),uc(e,()=>{for(let v of e.surfaces)(v===N||Math.abs(v.y-N.y)<160&&v.x1>N.x0-160&&v.x0<N.x1+160)&&e.edges.
set(v.id,uy(e,v))}),l++}return l}o(my,"connect");function Po(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Po,"shortest");function hy(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(hy,"firstEdge");function gy(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let y of e.solids)if(rt({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&rt({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=o((b,y)=>{let x=[];for(let A of b){
let w={x:A.x,y:A.y,w:12,h:16};if(i(w)||c(w))return null;x.push(A)}for(let A of x)y&&(A.arc=y),e.coinSpots.push(A);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));uc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=y.y+4).sort(()=>t()-.5);for(let A of x){
let w=py(e,A.tx,y.y,A.lx);if(!w)continue;let k=[],N=null;for(let S of w)(!N||Math.hypot(S.x-N.x,S.y-N.y)>=30)&&(k.push({x:Math.round(S.x)-6,y:Math.round(S.y)-8}),N=S);let v=k.slice(1,-1).filter(S=>!i(
{x:S.x,y:S.y,w:12,h:16}));if(v.length<3)continue;let K=Math.floor((v.length-Math.min(4,v.length))/2),R={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},B=d(v.slice(K,K+Math.min(4,v.length)),R);if(B){R.coins=
B,e.arcs.push(R);break}}}});let f=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&h[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of h)b.sort(()=>t()-
.5);let g=[];for(let b=0;h.some(y=>y.length);b++){let y=h[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=f)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let A=0;A<y&&e.coinSpots.length<f;A++){let w=b.l+A*x,k=w+x,N=k-w>=90&&t()<.6?3:2,v=30,K=t()<.25?52:0,R=(N-1)*v,B=w+R/2+t()*Math.max(
0,k-w-R);d(Array.from({length:N},(S,E)=>({x:Math.round(B+(E-(N-1)/2)*v)-6,y:b.y-22-K})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let k of e.surfaces)
b.x+6>=k.l-1&&b.x+6<=k.r+1&&k.y>=b.y+16&&(!x||k.y<x.y)&&(x=k);if(!x)return!1;let A={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(rt(A,y))return!0;let w={...A,vy:-6.6};for(let k=0;k<90;k++){if(Nt(e,w,
!1),rt(w,y))return!0;if(w.vy===0&&k>2)break}return!1})}o(gy,"placeCoins");function by(e,t,n,{flat:r=[]}={}){let s=dc(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((_,P)=>_<0||_>=i||P<0||P>=l?0:d[P*i+_],"at"),u=o((_,P,T)=>{_>=0&&_<i&&
P>=0&&P<l&&(d[P*i+_]=T)},"set"),f=o(_=>c+_*24,"cellY"),h=o((_,P)=>P>=1,"free"),g=l-2;for(let _=0;_<i;_++)u(_,g,1),u(_,g+1,2);let b=new Uint8Array(i),y=o((_,P)=>{for(let T=Math.max(0,_);T<=Math.min(i-1,
P);T++)b[T]=1},"claim"),x=o((_,P)=>{for(let T=_;T<=P;T++)if(T<2||T>i-3||b[T])return!1;return!0},"open"),A=[],w=o((_,P,T)=>{for(let F=1;F<=T;F++)u(_,g-F,6),u(_+1,g-F,6);A.push({c:_,dir:P,h:T,x:_*24,y:f(
g-T),timer:60+Math.floor(s()*300)}),y(_-1,_+2)},"pipe");for(let[_,P]of r)y(Math.floor(_/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let _=Math.floor(i/26);for(let P=0;P<_*3&&A.length<2+_;P++){let T=4+Math.floor(s()*(i-8));x(T-1,T+2)&&w(T,s()<.5?-1:1,2)}}let k=[];if(i>=14){let _=Math.max(1,Math.round(i/18));for(let P=0;P<_*6&&k.length<
_;P++){let F=3+Math.floor(s()*(i-6-2));if(x(F-2,F+2+1)){for(let O=F;O<F+2;O++)u(O,g,0),u(O,g+1,0);k.push({c0:F,c1:F+2-1}),y(F-2,F+2+1)}}}if(l>=9){let _=Math.floor(i/22);for(let P=0,T=0;P<_*6&&T<_;P++){
let F=2+Math.floor(s()*2),O=3+Math.floor(s()*(i-6-2*F));if(x(O-1,O+2*F)){for(let W=0;W<F;W++)for(let U=0;U<=W;U++)u(O+W,g-1-U,8),u(O+2*F-1-W,g-1-U,8);y(O-1,O+2*F),T++}}}if(l>=18){let _=Math.floor(i/30);
for(let P=0,T=0;P<_*8&&T<_;P++){let F=4+Math.floor(s()*Math.min(6,l/4)),O=4+Math.floor(s()*(i-9)),W=x(O-1,O+2);for(let U=1;U<=F+2&&W;U++)for(let Q=O-1;Q<=O+2;Q++)(!h(Q,g-U)||p(Q,g-U)!==0)&&(W=!1);if(W){
for(let U=1;U<=F;U++)u(O,g-U,8),u(O+1,g-U,8);u(O-1,g-F,5),u(O+2,g-F,5),y(O-1,O+2),T++}}}let N=[],v=o((_,P,T=3)=>{for(let F=0;F<=T;F++)if(p(_,P+F)!==0&&F>0)return!1;return p(_,P)===0},"clear");{let _=[];
for(let P=g-3;P>=1;P-=3)_.push(P);_[_.length-1]>1&&_.push(1),_.forEach((P,T)=>{let F=T===_.length-1,O=(T%2?0:3)+Math.floor(s()*2),W="";for(;O<i;){let U=F?3+Math.floor(s()*3):3+Math.floor(s()*2),Q=[];for(let le=O;le<
Math.min(i,O+U);le++)Q.push(le);let q=o(le=>p(le,P-1)===0&&(P<2||p(le,P-2)===0),"head"),ie=Q.filter(le=>h(le,P)&&p(le,P)===0&&q(le)&&v(le,P,2)),J=Q.filter(le=>h(le,P)&&p(le,P)===0&&q(le)&&v(le,P,2)),H=s();
(F||T===0)&&(H=0);let ee=H<.52?"ledge":H<.84?"brick":"qline";ee===W&&ee!=="ledge"&&(ee="ledge"),ee==="island"&&(P>g-4||J.length<3||J.some(le=>!h(le,P+1)||p(le,P+1)!==0))&&(ee="ledge"),(ee==="brick"||ee===
"qline")&&J.length<3&&(ee="ledge");let be=!1;if(ee==="ledge")for(let le of ie)u(le,P,5),be=!0;else if(ee==="brick"){for(let Pe of J)u(Pe,P,3);let le=J[1+Math.floor(s()*(J.length-2))];u(le,P,4),be=!0}else if(ee===
"island"){for(let le of J)u(le,P,1),u(le,P+1,2);be=!0}else{for(let le=0;le<J.length;le+=2)u(J[le],P,4);be=!0}be&&(W=ee),O+=U+(be?2+Math.floor(s()*2):1)}})}let K=[];if(e>=300&&l>=8)for(let _ of[1,-1]){
let P=Math.max(4,Math.floor(i/4)),T=[];for(let W=3;W<g-3;W++)for(let U=0;U<P;U++){let Q=_>0?i-1-U:U;(p(Q,W)===5||p(Q,W)===3)&&p(Q,W-1)===0&&p(Q-_,W-1)===0&&h(Q,W-1)&&T.push([Q,W])}if(!T.length)continue;
let[F,O]=T[Math.floor(s()*T.length)];u(F,O-1,7),K.push({c:F,r:O-1,x:F*24,y:f(O-1),timer:100+Math.floor(s()*200),dir:-_})}let R=null;if(i>=18){for(let _=i-5;_>i-11;_--)if(p(_,g)===1&&p(_,g-1)===0&&p(_+
1,g-1)===0){R={x:_*24+11,y:f(g),h:Math.min(5,g-2)*24};break}}for(let _ of k){let P=g-3,T=_.c0*24-40,F=(_.c1+1)*24-8+48;for(let O=Math.floor(T/24)-1;O<=Math.ceil(F/24);O++)for(let W of[P,P-1])p(O,W)===
5&&u(O,W,0);for(let O=Math.floor(T/24)-2;O<=Math.ceil(F/24)+1;O++)for(let W of[P-2,P-3])(p(O,W)===3||p(O,W)===4)&&u(O,W,5)}let B=[],S=[];for(let _=0;_<l;_++){let P=0;for(;P<i;){let T=p(P,_);if(T===1||
T===2||T===3||T===6||T===7||T===8){let F=P;for(;F+1<i&&[1,2,3,6,7,8].includes(p(F+1,_));)F++;B.push({x:P*24,y:f(_),w:(F-P+1)*24,h:24,kind:"tile"}),P=F+1}else if(T===4){let F={c:P,r:_,x:P*24,y:f(_),active:!0,
bump:0,reset:0};N.push(F),B.push({x:F.x,y:F.y,w:24,h:24,kind:"block",ref:F}),P++}else if(T===5){let F=P;for(;F+1<i&&p(F+1,_)===5;)F++;S.push({x:P*24,y:f(_),w:(F-P+1)*24,h:8,kind:"ledge"}),P=F+1}else P++}}
let E=[];for(let _ of k){let P=f(g-3);if(P<48)continue;let T=_.c0*24-40,F=(_.c1+1)*24-8,O={x:T,y:P,w:48,h:8,x0:T,x1:F,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};E.push(O),S.push(O)}let M={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:B,oneways:S,surfaces:[],edges:new Map,blocks:N,pipes:A,pits:k,movers:E,cannons:K,flag:R,rng:s,groundY:f(g)};sy(M),dy(M),fy(M),M.steps=my(M,h),gy(M,s),M.decos=[];for(let _=0;_<
i;_++){if(p(_,g)!==1||p(_,g-1)!==0)continue;let P=s();P<.22?M.decos.push({type:"bush",x:_*24,y:M.groundY}):P<.36?M.decos.push({type:"flower",x:_*24+4,y:M.groundY,ph:Math.floor(s()*60)}):P<.42&&M.decos.
push({type:"tree",x:_*24,y:M.groundY})}return M}o(by,"buildLevel");var xy={pickGoal(e){let t=this.L,n=this.girl,r=Po(t,e.id),s=[],i=o((f,h,g)=>{let b=null;for(let y of t.surfaces)f>=y.x0-2&&f<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let f of this.coins){if(!f.on||f.arc||f.loose&&!f.rest||f.skipUntil>this.frame)continue;let h=i(f.x+6,f.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"\
coin",ref:f,s:h,x:f.x+6,jump:f.y+16<h.y-28+2,w:(f.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let f of t.arcs){let h=f.live.filter(b=>b.on).length;if(!h||f.skipUntil>this.frame)continue;let g=r.
dist.get(f.from);g!==void 0&&s.push({kind:"arc",ref:f,s:t.surfaces[f.from],x:f.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let f of t.blocks){if(!f.active||f.skipUntil>this.frame)continue;let h=i(
f.x+24/2,f.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"block",ref:f,s:h,x:f.x+24/2,jump:!0,w:1.3,cost:g})}for(let f of this.items){let h=i(f.x+11,f.y+f.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"item",ref:f,s:h,x:f.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(f=>f!==e&&r.dist.has(f.id));for(let f of d){let h=this.frame-(n.seen.get(f.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let b=Math.abs(f.y-t.groundY)<1,y=(t.groundY-f.y)/t.groundY;s.push({kind:"wander",s:f,x:f.l+this.rng()*(f.r-f.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(f.id),
far:!0})}let p=null,u=-1;for(let f of s){if((f.kind==="block"||f.kind==="coin")&&Math.abs(Math.max(f.s.l,Math.min(f.s.r,f.x))-f.x)>(f.kind==="block"?6:8))continue;let h=f.w*(.6+this.rng()*.8)/(1+f.cost/
(f.far?520:140));h>u&&(u=h,p=f)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let f=l.x+10/2;l.vx=Math.abs(n-f)>1.2?Math.sign(n-f)*1.4:0;let h=l.y+28,g=Nt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&rt(l,p)){if(!(r.stompable&&l.vy>0&&h<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,y=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!rt(l,y))&&!!Mo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(lu(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(lu(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Mo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Mo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=pr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Po(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Mo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let f of u)if(d.box?this.safeJump(r,s,f,d.box):(()=>{let h=pr(
t,r,s,"jump",f);return h&&h.s&&h.rise>=d.need})()){p=f;break}if(p===null&&!e.retreat){let f=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(f-r)>8&&(e.retreat=50,e.retreatTo=f)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let f=u.
x-r;Math.abs(f)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(f)}else{e.pathsFrom!==c.id&&(e.paths=Po(t,c.id),e.pathsFrom=c.id);let f=hy(
e.paths,c.id,u.s.id);f?Math.abs(f.tx-r)<=1.4?(e.x=f.tx-10/2,e.wait>0?e.wait--:f.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(f.lx,f.mode))?e.wait=6:(this.startExec(f.mode,f.lx),n=Math.abs(f.lx-r)>1.2?
Math.sign(f.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(f.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,f=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[f*56,f*28,0,-f*28,-f*56,f*84,-f*84]:[f*56,f*34],g=!1;for(let b of h){let y=pr(t,r,s,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
f*40,-f*40,f*70,-f*70]){let y=pr(t,r,s,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Nt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&rt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)rt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var yy={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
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
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;iy(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),rt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!rt(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};rt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,rt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var wy={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},fc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:wy,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:wy,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var yK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],cu=yK.map(e=>[...e].reverse().join("")),wK=22,mc=12,hc=15,du=o(([e,t])=>[wK-1-e,t],"ngM"),pu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(du),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(du),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(du)},vy=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],vK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Sy(){return Array.from({length:40},()=>Array(30).fill("."))}o(Sy,"ngGrid");function ur(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(ur,"ngPut");function Wi(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&ur(e,n+l,r+i,s[l])})}o(Wi,"ngStamp");function uu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;ur(e,t,n,i),!(t===r&&n===s);){let f=2*u;f>=c&&(u+=c,t+=d),f<=l&&(u+=l,n+=p)}}o(uu,"ngLine");function $i(e,t,n,r,s,i){
uu(e,t,n,r,s,i),uu(e,t+1,n,r+1,s,i)}o($i,"ngThick");var gc=o(e=>e*Math.PI/180,"ngRad");function Ay(e,t,n,r,s,i){let l=e+Math.sin(gc(n))*s,c=t+Math.cos(gc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(gc(
d))*i,ey:c+Math.cos(gc(d))*i}}o(Ay,"ngLimb");function Ey(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Ey,"ngOutline");function bc(e,t,n=()=>!0){let r=Sy();t(r),Ey(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(bc,"n\
gLayer");var To={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function ky(e){let t=Sy(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(B=>{let[S,E]=e.legs[B];return{k:B,...Ay(n+(B==="f"?1:-2),i,S,-E,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(B=>B.ey)):-e.lift;i+=c;for(let B of l)B.ky+=c,B.ey+=c;let d=e.lean||0,p=i-2,u=p-vy.length,f=u+1,h=n-mc+d,g=u-cu.length+1+(e.lag||0),b=o(B=>{let S=n+d+(B==="\
f"?To.dx:-To.dx),[E,M]=e.arms[B];return{sx:S,...Ay(S,f+1,E,M,To.upper,To.fore)}},"arm"),y=o((B,S)=>{let E=To.thick?$i:uu,M=To.ink||"W";E(B,S.sx,f+1,S.kx,S.ky,M),E(B,S.kx,S.ky,S.ex,S.ey,M),To.hand&&ur(
B,S.ex,S.ey+1,"W")},"drawArm"),x=o((B,S,E)=>{let M=Math.round(S.ex),_=Math.round(S.ey)+1;for(let P=-1;P<=(E?2:1);P++)ur(B,M+P,_,"K");ur(B,M,_-1,"K"),ur(B,M+1,_-1,"K")},"shoe"),A=cu.slice(hc),w=A.map(B=>B.
slice(0,mc-1)),k=A.map(B=>".".repeat(mc-1)+B.slice(mc-1));Wi(t,w,h,g+hc);let N=b("b");bc(t,B=>y(B,N));let v=l[0];bc(t,B=>{$i(B,n-2,i,v.kx,v.ky,"W"),$i(B,v.kx,v.ky,v.ex,v.ey,"W")}),x(t,v,!1),Wi(t,vK[e.
skirt||"still"],n-6,p),Wi(t,vy,n-5+d,u);let K=l[1];if(bc(t,B=>{$i(B,n+1,i+1,K.kx,K.ky,"W"),$i(B,K.kx,K.ky,K.ex,K.ey,"W")},(B,S,E)=>!(E==="K"&&S<i+1)),x(t,K,!0),Wi(t,cu.slice(0,hc),h,g),Wi(t,k,h,g+hc),
e.blink)for(let[B,S]of pu.open)ur(t,h+B,g+S,"W");if(e.eyes==="x"){for(let[B,S]of pu.hurtW)ur(t,h+B,g+S,"W");for(let[B,S]of pu.hurtK)ur(t,h+B,g+S,"K")}let R=b("f");return bc(t,B=>y(B,R)),Ey(t),t.map(B=>B.
join(""))}o(ky,"ngDraw");var AK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Ky(){let e={};for(let[t,n]of Object.entries(AK))e[t]=Array.isArray(n)?n.
map(ky):ky(n);return e}o(Ky,"ngFrames");var Ny=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Cy=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],By=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],fu=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Ry=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],My=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],mu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Py=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Ty=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],_y=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Iy=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Dy=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Oy=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Gy=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function hr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(hr,"canvas");function mr(e,t){let n=hr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(mr,"sprite");function kK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(kK,"outlined");function fr(e,t){let n=mr(e,t);return[n,Fy(n)]}o(fr,"pair");function Fy(e){let t=hr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(Fy,"flipped");var SK=Ky();function Ly(e){let t=fc[e],n=o((i,l)=>{let c=i[0].length+2,d=mr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
kK(d,t.girlLine),[d,Fy(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(SK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:Ty.map(i=>fr(i,t.bug)),bugFlat:fr(_y,t.bug),spiny:Iy.map(i=>fr(i,t.spiny)),blob:Dy.map(i=>fr(i,t.blob)),blobFlat:fr(Oy,t.blob),bat:Gy.map(i=>fr(i,t.bat)),bullet:fr(Cy,t.bullet),cannon:fr(
Ry,t.cannon),coin:Ny.map(i=>mr(i,t.coin)),coinHud:mr(My,t.coin),wing:fr(By,t.wing),heart:mr(mu,{K:t.hud[0],R:t.hud[2]}),heartOff:mr(mu,{K:t.hud[0],R:t.hud[4]}),spark:Py.map(i=>mr(i,{W:t.spark})),q:mr(
fu,{K:t.block[3]}),qHi:mr(fu,{K:t.block[2]})}}o(Ly,"makeSprites");var EK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},KK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},qi=new Map;function jy(e,t){return qi.has(e)||(qi.size>300&&qi.clear(),qi.set(e,t())),
qi.get(e)}o(jy,"remember");function xc(e,t){return jy(`t|${e}|${t}`,()=>{let n=hr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(EK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(xc,"pixelText");function Uy(e,t){return jy(`s|${e}|${t}`,()=>{let n=hr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=KK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(Uy,"smal\
lText");function zy(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=xc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=xc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=xc("DEMO PLAY",n.hud[3]),u=xc("WORLD 1-1",n.hud[1]),f=r-6-p.width;e.frame%70<48&&t.drawImage(p,f,s+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<f-8&&t.drawImage(d,h,s+2),r>420&&
l+14+u.width<h-12&&t.drawImage(u,l+14,s+2)}o(zy,"drawHud");var NK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),Wy={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=fc[e],this.spr=Ly(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=hr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=hr(n,r),i=s.getContext("2d");{let f=t.sky.length,h=i.createImageData(n,r),g=t.sky.map(NK);for(let b=0;b<
r;b++){let y=b/r*f,x=Math.min(f-1,Math.floor(y)),A=y-x;for(let w=0;w<n;w++){let k=x;x<f-1&&A>.78&&(k=(w+b)%2===0?x+1:x),x<f-1&&A>.9&&(k=x+1-((w+b*3)%4===0?1:0));let N=(b*n+w)*4,v=g[k];h.data[N]=v[0],h.
data[N+1]=v[1],h.data[N+2]=v[2],h.data[N+3]=255}}if(i.putImageData(h,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let y=b/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,b,1,1);if(t.moon){let b=Math.round(
n*.84),y=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let A=-9;A<=9;A++)A*A+x*x<=81&&(A+4)**2+(x-2)**2>40&&i.fillRect(b+A,y+x,1,1)}}if(this.stars=[],t.stars){let f=Math.
round(n*r/1500);for(let h=0;h<f;h++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((f,h,g,b,y,x)=>{i.fillStyle=x;for(let A=0;A<n;A++){let w=Math.round(h+f*(.5+.5*Math.sin(A*g+y))+f*.35*Math.sin(A*b+y*2));i.fillRect(A,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=hr(n,r),p=d.getContext("2d"),u=o(f=>f===1||f===2||f===3||f===4||f===6||f===7||
f===8,"isSolidTop");for(let f of e.decos)f.type==="tree"&&this.drawTree(p,f.x,f.y);for(let f=0;f<e.rows;f++)for(let h=0;h<e.cols;h++){let g=e.at(h,f),b=h*24,y=e.oy+f*24;g===1?this.drawGround(p,b,y,!u(
e.at(h,f-1)),e.at(h-1,f)===0,e.at(h+1,f)===0):g===2?this.drawDirt(p,b,y,e.at(h-1,f)===0,e.at(h+1,f)===0,f<e.gTop&&e.at(h,f+1)===0):g===3?this.drawBrick(p,b,y):g===5?this.drawLedge(p,b,y,e.at(h-1,f)!==
5,e.at(h+1,f)!==5):g===8&&this.drawStone(p,b,y)}for(let f of e.pipes)this.drawPipe(p,f.x,f.y,f.h);for(let f of e.cannons)this.drawCannon(p,f.x,f.y,f.dir);e.flag&&this.drawPole(p,e.flag);for(let f of e.
decos)f.type==="bush"&&this.drawBush(p,f.x,f.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.spr,s=this.frame;e.imageSmoothingEnabled=!1,e.clearRect(0,0,this.W,this.H),e.drawImage(this.bg,0,0);for(let l of this.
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(Uy(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||zy(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Hi=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=dc(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=by(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Po(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Nt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Hi.prototype,xy,yy,Wy);var $y={id:"platformer",css:[oy],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=ly({host:e,canvasEl:r,
makeWorld:o(i=>new Hi(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var yc=[$y];var qy=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Hy=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Yy=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${V};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-pad.cs-opt-open>:not(.cs-bg):not(.cs-opt\
){
visibility:hidden}.cs-opt{inset:0;pointer-events:none;position:absolute}.cs-opt-box{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:color-mix(in srgb\
,var(--ui-bg-editor)
72%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:34px auto 0;max-width:820px;outline:none;padding:30px 40px;pointer-\
events:auto;
position:sticky;top:92px;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${$e};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var\
(--ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${$e};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${$e};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:h\
idden;
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${V};letter-spacing:.\
12em;
margin-top:4px;white-space:normal}.cs-opt-row>span{align-items:center;color:var(--ui-text-primary);display:inline-flex;gap:14px;padding-left:14px}.cs-opt-row button{appearance:none;background:none;bor\
der:0;
color:var(--ui-text-quaternary, var(--ui-text-tertiary));cursor:pointer;font:inherit;padding:0}.cs-opt-row>span.cs-opt-dim,.cs-opt-row>span.cs-opt-picked{display:block;overflow:hidden;text-overflow:el\
lipsis}
.cs-opt-row>span.cs-opt-dim{color:var(--ui-text-tertiary)}.cs-opt-row>span.cs-opt-picked,.cs-opt-row>span.cs-opt-good{color:var(--ui-green)}.cs-opt-row>span.cs-opt-warn{color:var(--ui-yellow)}.cs-opt-\
row.on{
background:color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-row.on>i,.cs-opt-row.on button{color:var(--ui-accent)}.cs-opt-row.on>b{color:var(--ui-text-primary)}.cs-opt-row>span.cs-opt-dange\
r,
.cs-opt-row>span.cs-opt-danger button,.cs-opt-row:has(>span.cs-opt-danger)>b,.cs-opt-row.on:has(>span.cs-opt-danger)>i{color:var(--ui-red)}.cs-opt-row.on:has(>span.cs-opt-danger){background:color-mix(\
in
srgb,var(--ui-red) 14%,transparent)}.cs-opt-main{display:contents}.cs-opt-dlg{align-items:center;background:color-mix(in srgb,var(--ui-bg-editor) 55%,transparent);display:flex;inset:0;justify-content:\
center;
position:absolute;z-index:1}.cs-opt-dlg-box{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 3px var(--ui-red),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);display:grid;gap:22\
px;
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${$e};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${V};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${$e};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${V};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${$e};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${V};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--\
ui-stroke-secondary);
color:var(--ui-text-primary);font:inherit;margin-right:6px;padding:3px 6px}.cs-opt-aside{align-items:center;display:flex;justify-content:center}.cs-opt-device{aspect-ratio:850 / 1440;filter:drop-shado\
w(0
6px 0 color-mix(in srgb,black 35%,transparent));overflow:hidden;position:relative;width:176px}.cs-opt-shell{left:-44.7059%;max-width:none;position:absolute;top:-5.20833%;width:188.235%}.cs-opt-screen{\

aspect-ratio:10 / 9;image-rendering:pixelated;left:18.3529%;object-fit:contain;position:absolute;top:11.5278%;width:62.1177%}.cs-opt-device[data-skin^=transparent-] .cs-opt-screen{top:10.75%}.cs-opt-d\
evice[data-skin=supply-co]
.cs-opt-shell{height:135.02%;left:-66.3%;top:-16.37%;width:230.55%}.cs-opt-preview{aspect-ratio:1230 / 776;box-shadow:0 0 0 3px var(--ui-accent);justify-self:center;overflow:hidden;width:min(444px,100\
%)}
.cs-opt-preview.blank{background:var(--ui-bg-editor)}.cs-bg-frame{height:100%;overflow:hidden;width:100%}.cs-bg-preview{height:776px;isolation:isolate;overflow:hidden;position:relative;transform-origi\
n:0
0;width:1230px}@media(max-height:820px){.cs-opt-list{max-height:calc(41px * 8)}}@media(max-height:640px){.cs-opt-list{max-height:calc(41px * 6)}}@container (max-width: 600px){.cs-opt-gear{padding:0 7p\
x}
.cs-opt-gear-label{display:none}.cs-opt-box{padding:24px 16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20\
px;
font-size:15px}.cs-opt-row>span{gap:8px}}`;var Qy=`@media(prefers-reduced-motion:no-preference){.cs-page[data-first-run-handoff] .cs-b-new{animation:cs-first-game-enter .65s ease-out both}@keyframes cs-first-game-enter{from{opacity:0}to{opacit\
y:1}}}.cs-refresh{
border:0;background:transparent;color:var(--ui-text-secondary);cursor:pointer;padding:4px}.cs-top{align-items:center;background:var(--ui-bg-editor);border-bottom:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:24px;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);padding:14px clamp(16px,3.5cqi,64px);position:sticky;top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primar\
y);
cursor:pointer;font:700 18px/.9 ${$e};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${V};gap:7px;letter-spacing:.12em;
padding:7px 16px;text-transform:uppercase;white-space:nowrap}.cs-seg button+button{box-shadow:inset 1px 0 0 var(--ui-stroke-secondary)}.cs-seg button:hover{background:var(--ui-bg-quaternary);color:var\
(--ui-text-primary)}
.cs-seg button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:-2px}.cs-seg button[aria-current]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-seg button[ar\
ia-current]:focus-visible{
outline-color:var(--ui-bg-editor)}.cs-seg .live{background:var(--ui-green);border-radius:50%;box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent);height:6px;width:6px}.cs-seg button\
[aria-current]
.live{background:var(--ui-bg-editor);box-shadow:none}.cs-top-start{align-items:center;display:flex;min-width:0}.cs-top-end{align-items:center;display:flex;gap:8px;justify-content:flex-end;justify-self\
:end;
margin-right:var(--window-controls-right, 0px)}.cs-pad{display:flex;flex:1;flex-direction:column;gap:28px;isolation:isolate;padding:26px clamp(16px,3.5cqi,64px) 36px;position:relative}.cs-bg{inset:0;o\
verflow:hidden;
pointer-events:none;position:absolute;z-index:-1}.cs-bg[hidden]{display:none!important}.cs-pad.flush{gap:0;padding:0}.cs-chip{align-items:center;background:var(--ui-bg-quaternary);color:var(--ui-text-\
secondary);
display:inline-flex;font:400 11px/1 ${V};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgro\
und:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${V};letter-spacing:.1em;padding:4px 6px;
text-transform:uppercase;white-space:nowrap}.cs-tag.good{background:color-mix(in srgb,var(--ui-green) 13%,transparent);color:var(--ui-green)}.cs-tag.warn{background:color-mix(in srgb,var(--ui-yellow) \
12%,transparent);
color:var(--ui-yellow)}.cs-tag.bad{background:color-mix(in srgb,var(--ui-red) 13%,transparent);color:var(--ui-red)}.cs-tag.quiet{box-shadow:inset 0 0 0 1px var(--ui-stroke-tertiary);color:var(--ui-tex\
t-tertiary)}
.cs-tag.accent{background:var(--ui-bg-secondary);color:var(--ui-accent)}.cs-art{aspect-ratio:3 / 4;background:var(--ui-accent);flex:none;justify-self:center;max-width:440px;pointer-events:none;width:1\
00%;
-webkit-mask:var(--cs-hermes) center top / contain no-repeat,linear-gradient(currentColor 0 74%,transparent);-webkit-mask-composite:source-in;mask:var(--cs-hermes) center top / contain no-repeat,linea\
r-gradient(currentColor
0 74%,transparent);mask-composite:intersect}.cs-page-head{align-items:end;display:grid;gap:16px 28px;grid-template-columns:minmax(0,1fr) auto}.cs-page-head>.cs-col{gap:12px}.cs-tabs{border-bottom:1px \
solid
var(--ui-stroke-tertiary);display:flex;gap:4px;margin-top:-10px}.cs-tabs button{appearance:none;background:none;border:0;border-bottom:2px solid transparent;color:var(--ui-text-tertiary);cursor:pointe\
r;
font:700 10.5px/1 ${V};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:v\
ar(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var Vy=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
ansform:uppercase}
.cs-upd-chip.accent{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-upd-chip.accent>i{box-shadow:0 0 0\

3px color-mix(in srgb,var(--ui-accent) 25%,transparent)}.cs-upd-chip.good{background:color-mix(in srgb,var(--ui-green) 13%,transparent)}.cs-upd-chip.warn{background:color-mix(in srgb,var(--ui-yellow) \
12%,transparent)}
.cs-upd-chip.bad{background:color-mix(in srgb,var(--ui-red) 12%,transparent)}.cs-upd-chip:hover{filter:brightness(1.15)}.cs-upd-chip:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px\
}
.cs-upd-scrim{align-items:center;background:color-mix(in srgb,black 55%,transparent);backdrop-filter:blur(2px);display:flex;inset:0;justify-content:center;padding:24px;position:fixed;z-index:80}.cs-up\
d-dlg{
background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:10px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 24px 60px color-mix(in srgb,black 55%\
,transparent);
display:flex;flex-direction:column;max-height:min(640px,calc(100vh - 48px));overflow:hidden;width:min(520px,100%)}.cs-upd-card{bottom:20px;position:fixed;right:20px;width:min(380px,calc(100vw - 32px))\
;
z-index:70}.cs-upd-card .cs-upd-dlg{max-height:min(460px,calc(100vh - 120px));width:100%}.cs-upd-head{display:flex;flex-direction:column;gap:10px;padding:22px 24px 16px;position:relative}.cs-upd-head \
h2{
font-size:30px;padding-right:24px}.cs-upd-card .cs-upd-head{padding:16px 18px 12px}.cs-upd-card .cs-upd-head h2{font-size:22px}.cs-upd-head h2 span{color:var(--ui-accent)}.cs-upd-ver{align-items:cente\
r;
color:var(--ui-text-secondary);display:flex;font:700 11px ${V};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui\
-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${V};letter-spacing:.08em}.cs-upd-r\
elh
span{color:var(--ui-text-tertiary);font:11px ${V}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${V};letter-spacing:.14em;
padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${V};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;height\
:100%;
transition:width .3s}.cs-upd-wait{align-items:flex-start;background:color-mix(in srgb,var(--ui-yellow) 10%,transparent);border-radius:6px;color:var(--ui-text-primary);display:flex;font-size:13px;gap:8\
px;
line-height:1.45;margin:0 24px 14px;padding:9px 11px}.cs-upd-card .cs-upd-wait{margin:0 18px 12px}.cs-upd-wait>:first-child{color:var(--ui-yellow);flex:none;margin-top:2px}.cs-upd-steps{border-top:1px\

solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:16px 24px 18px}.cs-upd-steps li{align-items:center;color:var(--ui-text-tertiary);display:fl\
ex;
font-size:13.5px;gap:10px}.cs-upd-steps li>:first-child{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-upd-steps li[data-state=done]{color:var(--ui-text\
-secondary)}
.cs-upd-steps li[data-state=done]>:first-child{color:var(--ui-green)}.cs-upd-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-upd-pre{background:var(--ui-bg-quaternary);font:1\
1.5px/1.5
${V};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var Jy="";function CK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[sc,Qy,Vy,Yy,Hy,...yc.flatMap(n=>n.css??[]),...e.flatMap(t),qy].join("")}o(CK,"composeStyles");
function Xy(e){Jy=CK(e)}o(Xy,"installPageStyles");function wc(){return a("style",{children:Jy})}o(wc,"PageStyle");var Zy=ue(!0),gr=ue(0),Yi=ue({}),vc=ue({}),js=new Map,hu=new Set,gu=o(e=>`side:${e}`,"sideSurface"),ew=o(e=>`${z}.emulator.${e}`,"sideKey");var Ac=o((e,t)=>vc.set({...vc.get(),[e]:t}),"wait");function kc(e,t){if(!t||typeof I.openWorkspace!="function")return!1;let n=ew(t.id),r=gu(t.id),s=document.documentElement.dataset.shell==="portal";s?
Ac(t.id,!0):Vt(r);try{let i=I.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(L,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(RK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{js.delete(t.id),Ac(t.id,!1),Nn(r)},"onClose")});return js.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Ac(t.id,!1),Nn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(kc,"openSideEmulator");function BK(e){let[t,n]=C(typeof ResizeObserver!=
"function");return D(()=>jt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(BK,"useOnScreen");function RK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===wt,i=gu(r),l=Z($t),c=Z(gr),[d]=C(()=>typeof I.
paneVisibility=="function"?I.paneVisibility(n):Zy),p=G(null),u=BK(p),f=Z(d)!==!1&&u,h=!!Z(vc)[r],g=l===i,b=g&&f&&!s;D(()=>{f&&(h||l===null)&&(Ac(r,!1),Vt(i))},[l,f,h]),D(()=>()=>Nn(i),[]);let y=he({queryKey:[
z,"gameBuildStatus","side",r],queryFn:o(()=>ac(lt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=G({checking:b,tick:c}),A=y.data?.code==="NO_GAME";D(()=>Yo("games.removed",
H=>H?.id===r&&void y.refetch?.()),[r]),D(()=>{A&&!y.isError&&!y.isFetching&&js.get(r)?.()},[A,y.isError,y.isFetching]),D(()=>{let H=x.current;x.current={checking:b,tick:c},b&&(!H.checking||c!==H.tick)&&
y.refetch?.({cancelRefetch:H.checking})},[b,c]);let w=s?ua:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[k,N]=C(0),[v,K]=C(null),[R,B]=C(!1),S=Z(Yi)[r]??null,E=G(S?.seq??0),[M,_]=C(
null);D(()=>{let H=S?.seq??0;H!==E.current&&(E.current=H,K(null),N(ee=>ee+1))},[S?.seq]);let P=S?.note&&M!==S.seq?S.note:null,{player:T,opened:F}=bs({scope:"side",id:r,reload:k,game:y.data?.game,queryFn:o(
async()=>(await Ft(Qn,{id:r},3e4)).data,"queryFn"),enabled:g}),O=G(null),W=G(null),U=y.isError?null:ms(y.data?.game,T.data),Q=!!(g&&U&&v!==U),q=g&&T.data?.url?`${F}:${T.data.url}`:null,ie=kr({ctx:e,frameKey:q,
frameRef:O,onAnnotate:o(H=>vl(e,w,H),"onAnnotate"),scopeRef:p,visible:g&&f}),J=!!y.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulator",ref:p,children:[a(wc,
{},"style"),...g?[a(lc,{capturesOpen:R,ctx:e,focused:ie.focused,game:w,hardwareOn:J,onAsk:o(()=>Al(e,w,ie.snap),"onAsk"),onFull:o(()=>{W.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onToggleCaptures:o(
()=>B(H=>!H),"onToggleCaptures"),player:T},"bar"),P?m("div",{className:"cs-side-note",role:"note",children:[a(L,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:P}),a("button",
{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>_(S.seq),"onClick"),title:"Dismiss",type:"button",children:a(L,{name:"close",size:12})})]},"note"):null,a(jr,{game:w,onRefresh:o(()=>N(
H=>H+1),"onRefresh"),player:T,refreshing:T.isFetching},"notice"),a(Ur,{ctx:e,frameKey:q,frameRef:O,game:w,player:T,ready:ie.frame.ready,stageRef:W,visible:!0,over:a(cc,{game:w,onLater:o(()=>K(U),"onLa\
ter"),onReload:o(()=>N(H=>H+1),"onReload"),rebuilt:Q},"over")},"player")]:[a(hs,{onBring:o(()=>Vt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(RK,"SideEmulator");function tw({ctx:e,game:t,canMovePlayer:n}){let r=typeof I.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(j,{onClick:o(()=>{n()&&kc(e,t)&&document.documentElement.dataset.shell==="portal"&&Qo("page",()=>I.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(tw,"SideEmulatorRow");function MK(e){let t=e?.name==="tool_call"?Xt(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==si||e.error)return null;let n=dn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(MK,"presentedGame");function nw(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
hu.has(p))return!1;hu.add(p);let u=Yi.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let h={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Yi.set(
{...u,[t]:h}),Jn("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),gr.set(gr.get()+1),i||Bd()===t?!1:kc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(nw,"presentGame");
function rw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;if(!t)return;let n=performance.now(),r=null,s=null;t("tool.complete",i=>{let l=i?.payload;if(!l||
i.replayed)return;let d=(l.name==="tool_call"?Xt(l.tool_id??null,"tool_call",l.args)[0]:null)?.name??l.name;if(Em.has(d))gr.set(gr.get()+1);else if(d===si){let p=MK(l);p&&nw(e,p,{fromBuild:p.buildConversation===
!0||ci(i.session_id),sessionId:i.session_id})}}),t("message.complete",i=>{if(i?.replayed)return;s?.();let l=o(async()=>{gr.set(gr.get()+1);let d,p=r;try{d=(await Ft(ha,{since:p??0})).data}catch{return}
if(!d?.ok)return;Number.isFinite(d.now)&&(r=Math.max(r??0,d.now-1));let u=p??(Number.isFinite(d.now)?d.now-(performance.now()-n)/1e3-5:0),f=Array.isArray(d.presentations)?d.presentations:[],h=new Map;
for(let g of f)g&&typeof g.gameId=="string"&&g.thisProfile!==!1&&g.t>u&&h.set(g.gameId,g);for(let g of h.values()){let b=g.buildConversation===!0||ci(g.sessionId)||ci(g.conversationId);nw(e,{gameId:g.
gameId,title:g.title,note:g.note,presentedAt:g.t},{fromBuild:b,fromHistory:!0,sessionId:g.sessionId,conversationId:g.conversationId})}},"run"),c=e.setTimeout?.(()=>{l()},600);s=typeof c=="function"?c:
null}),e.onDispose?.(()=>{for(let i of[...js.values()])try{i()}catch{}})}o(rw,"watchBuilds");function ow({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=Oe(gs);return[a(lc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(jr,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(ow,"Emulator");function sw({shell:e}){let{player:t}=e;return a(cc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(sw,"EmulatorOverPlayer");var iw=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${V};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${V};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
on:relative}
.cs-rp-stage.off{height:600px;left:-99999px;pointer-events:none;position:absolute;top:0;visibility:hidden;width:900px}.cs-rp-stage>iframe{border:0;display:block;height:100%;opacity:0;position:relative\
;
width:100%}.cs-rp-stage[data-shown]>iframe{opacity:1;transition:opacity .15s ease-out}.cs-rp-starting{inset:0;position:absolute}.cs-rp-stage:fullscreen{background:var(--ui-bg-editor)}.cs-rp-note{align\
-items:center;
background:var(--ui-bg-secondary);border-left:2px solid var(--ui-red);display:flex;flex-wrap:wrap;gap:8px 14px;margin:10px clamp(12px,2cqi,32px) 0;padding:10px 14px}.cs-rp-note>div{display:grid;flex:1\

1 320px;gap:2px;min-width:0}.cs-rp-note b{color:var(--ui-text-primary);font-size:13px}.cs-rp-note span{color:var(--ui-text-secondary);font-size:12px;line-height:1.45}.cs-rp-void{background:var(--ui-bg\
-quaternary);
height:100%;opacity:.5}.cs-pad.flush>.cs-rp-stage:not(.off){height:max(500px,calc(100svh - 230px))}.cs-rp-foot{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:\
wrap;
gap:6px 12px;padding:6px clamp(12px,2cqi,32px)}.cs-rp-hint{color:var(--ui-text-tertiary);font-size:12px}.cs-side-note{align-items:center;background:var(--ui-bg-secondary);border-bottom:1px solid var(-\
-ui-stroke-tertiary);
color:var(--ui-text-secondary);display:flex;font-size:12px;gap:8px;line-height:1.4;padding:5px clamp(10px,2cqi,20px)}.cs-side-note>.codicon{color:var(--ui-accent);flex:none}.cs-side-note-text{flex:1;m\
in-width:0;
overflow-wrap:anywhere}.cs-side-note-x{background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;flex:none;padding:2px}.cs-side-note-x:hover{color:var\
(--ui-text-primary)}
.cs-rp-msg.cs-rp-away{justify-items:center;text-align:center}.cs-rp-away .cs-eyebrow{justify-content:center}.cs-side{height:100%;min-height:0;overflow:hidden auto}.cs-side .cs-rp-stage{flex:1 1 auto;h\
eight:auto;
min-height:360px}.cs-side .cs-rp-bar,.cs-side .cs-reload{padding-left:10px;padding-right:10px}.cs-side .cs-rp-note{margin:8px 10px 0}.cs-rp-msg{align-content:center;display:grid;gap:14px;height:100%;j\
ustify-items:start;
margin:0 auto;max-width:560px;padding:24px}`;function PK({shell:e,canMovePlayer:t}){return a(tw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(PK,"BelowPlayer");function TK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(TK,"EmulatorBadge");var aw={id:"emulator",label:"Emulator",Page:ow,Badge:TK,pad:"flush",BelowPlayer:PK,OverPlayer:sw,css:[iw],register:rw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Vi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},eo=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function _o(e){if(!eo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(_o,"d\
uration");var Ji=o(e=>eo(e)?`$${e.toFixed(2)}`:"—","usd"),ht=o(e=>eo(e)?e.toLocaleString("en-US"):"—","count");function Sc(e){return eo(e)?e<1e4?ht(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(Sc,"compact");function Ct(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Ct,"batchTitle");var xu={gbdk:"GBDK",gbstudio:"GB Studio"},Ln=o(e=>eo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Ut=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:_o},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:Ji},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:ht},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:ht},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:ht}],Qi=o((e,t)=>eo(e.of(t))?e.of(t):null,"reported"),bu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Ec=o(e=>bu(e)===0,"isRanked");
function yu(e,t){let n=t.filter(r=>Ec(r)&&Qi(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(yu,"best");function lw(e,t,n){let r=Math.max(0,...n.map(i=>Qi(e,i)??0)),s=Qi(e,t);
return s===null||r===0?0:s/r}o(lw,"share");function cw(e,t,n){let r=o(s=>Qi(t,s),"value");return[...e].sort((s,i)=>bu(s)-bu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(cw,"boardOrder");
var dw=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:eo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function pw(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>Qi(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Ut[0]),usd:n(Ut[1])}}o(pw,"totals");var _K=[{label:"\
Fastest",metric:Ut[0]},{label:"Cheapest to finish",metric:Ut[1]},{label:"Fewest mistakes",metric:Ut[3]}],uw=o(e=>_K.map(({label:t,metric:n})=>({label:t,run:yu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function fw(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(eo(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(fw,"toolRows");function wu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Vi.stopped:
`${t} of ${e.runs.length} finished`}}o(wu,"batchState");function Kc({batch:e}){let{state:t,told:n}=wu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(Kc,"BatchState");function vu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=he({enabled:s,queryKey:[z,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(hf,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(vu,"useCover");function Nc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>Je(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Nc,"run\
Labels");function Us({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=vu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(On,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?Vi[r.state]:"No game"})}o(Us,"RunCart");function zs({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(Ht,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(zs,"RunName");var Cc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Vi[e.state]??e.state}),"RunState");function Bc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=vu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=Je(r.model);return a(
On,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(Bc,"StripCart");function mw({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=As(),d=Ct(n),p=Ln(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(Bc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(Kc,{batch:n})]})}o(mw,"BatchRow");function zt({call:e,store:t,reread:n}){let[r,s]=C(!1),[i,l]=C(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(zt,"useStoreChange");function Rc({target:e,store:t,reread:n,onDeleted:r}){let s=zt({call:e.call,store:t,reread:n}),[i,l]=C(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(ff,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(It,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?m(Dt,{children:[a(bt,{children:a(xt,{children:`Delete ${i.title}?`})}),a(Ot,{children:[a(j,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(Rc,"useDeleteBatches");var IK=8;function hw({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=C(null),u=(d??[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),f=o(y=>p(u.includes(
y)?u.filter(x=>x!==y):[...u,y]),"tick"),h=Rc({target:e,store:t,reread:n,onDeleted:o(y=>{p(x=>x?.filter(A=>!y.includes(A))??null),c(y)},"onDeleted")}),g=o(()=>{let y=u.length===1?r.find(x=>x.id===u[0]):
null;h.ask(u,y?Ct(y):`${u.length} batches`)},"askDelete"),b=d?[a(j,{disabled:h.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(j,{disabled:u.
length<2||u.length>IK,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(j,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(j,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[a(j,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(mw,{batch:y,onOpen:o(()=>i(y.id),"onOpen"),onTick:d?()=>f(y.id):null,store:t,target:e,ticked:u.includes(y.id)},y.id))}),h.dialog]})}o(
hw,"AllBatches");var DK=5,gw=212,OK=40,GK=6,FK=o(e=>Math.max(0,Math.min(GK,Math.floor((e+OK)/gw)-1)),"stacksThatFit");function LK({target:e,store:t,batch:n,onOpen:r}){let[s,i]=As(),l=Ct(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,DK).map(c=>a(Bc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${Ln(n)}, ${wu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Kc,{batch:n})]})]})}o(LK,"BatchStack");function bw({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=G(null),[l,c]=C(5*gw);return D(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),jt(p,d)},
[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,FK(l)).map(d=>a(LK,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),m("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(bw,"BatchShelf");var Au="benchmark",jK=2e4,UK=3e3,xw=o(e=>Vt(Au,e),"takePlayer"),Xi=o(({onClick:e})=>m(j,{onClick:e,size:"sm",variant:"default",children:[a(L,{name:"play",size:14}),"Play"]}),"PlayButton");function yw({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=Z($t)===Au,[d,p]=C(0),[u,f]=C(null),h=G(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};D(()=>()=>Nn(Au),[]);
let b=G(c);D(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=C({attempt:-1}),A=y.attempt===d?y:{isFetching:!0};D(()=>{let B=c;return B&&t.call(wf,{store:n,batch:r.id,run:s.folder}).then(S=>({data:S?.
ok?S:{error:S?.error||"This game could not be played."}}),S=>({isError:!0,error:S})).then(S=>B&&x({attempt:d,...S})),()=>{B=!1}},[d,c]);let w=c&&A.data?.url?`${d}:${A.data.url}`:null,N=kr({ctx:e,frameKey:w,
frameRef:h,visible:c}).frame.ready,v=o(()=>p(B=>B+1),"again"),K=G({heard:!1,wait:null});D(()=>{let B=K.current={heard:!1,wait:null},S=o(E=>{h.current&&E.source===h.current.contentWindow&&E.data?.cs===
Jt.LISTENING&&(B.heard=!0)},"listen");return window.addEventListener("message",S),()=>{window.removeEventListener("message",S),clearTimeout(B.wait)}},[w]);let R=o(()=>{let B=K.current,S=o(()=>{B.heard||
f(w),B.heard=!1},"judge");clearTimeout(B.wait),B.heard?S():B.wait=setTimeout(S,UK)},"onLoad");return D(()=>{if(!w||N)return;let B=setTimeout(()=>f(w),jK);return()=>clearTimeout(B)},[w,N]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(jr,{game:g,onRefresh:v,
player:A,refreshing:A.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Xi,{onClick:v})]})}):a(Ur,{ctx:e,frameKey:w,frameRef:h,game:g,onLoad:R,player:A,ready:N,visible:!0})]})}o(yw,"PlayView");var zK=[1,2,3,4,5];function Mc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=zt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(kf,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:zK.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(Mc,"Stars");var ww=o(e=>e.stopPropagation(),"keep"),WK={key:"time",down:!1};function $K({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(lw(e,t,n)*100)}%`}})})]})}o($K,"Measure");function qK({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Ut.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(L,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(qK,"Head");function HK({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:ww,role:"cell",children:!i&&r.result?a(Mc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:ww,role:"cell",children:r.game?.playable?a(Xi,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(HK,"After");function vw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=WK,onSort:p,onRun:u,onPlay:f,refresh:h,reread:g}){let b=Ut.
find(w=>w.key===d.key),y=c?r:cw(r,b,d.down),x=new Map(Ut.map(w=>[w.key,c?null:yu(w,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(qK,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,k)=>m("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Ec(w)?k+1:""}),a("span",{role:"cell",children:a(Us,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(zs,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(Cc,{run:w})]}),...Ut.map(N=>a($K,{metric:N,off:!c&&!Ec(w),run:w,runs:r,top:x.get(N.key)===w},N.key)),a(HK,{batch:n,label:s.get(w.folder),onPlay:f,refresh:h,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(vw,"Board");var Aw="Other",kw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],YK=o(e=>kw.find(([,t])=>t.test(e))?.[0]??Aw,"kindOf"),QK=o(e=>e.reduce((t,n)=>t+n,0),"total");function Sw(e){let t=fw(e);return[...kw.map(([n])=>n),Aw].map(n=>({name:n,tools:t.
filter(r=>YK(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>QK(n.tools.map(i=>i.counts[s])))}))}o(Sw,"toolKinds");var VK=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function JK({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(L,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:VK(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(JK,"kindRows");function Ew({runs:e,labels:t,open:n=[],onOpen:r}){let s=Sw(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>JK({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Ew,"ToolTable");function XK({target:e,store:t,batch:n,labels:r,onRun:s}){let i=uw(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(Us,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(XK,"Verdicts");
function ZK({batch:e,runs:t}){let n=pw(t),r=e.effort?Pn.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",_o(n.seconds)],["Cost",
Ji(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(ZK,"Asked");function Kw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:f,onPlay:h,onRun:g,refresh:b,reread:y,again:x}){let A=zt(
{call:t.call,store:n,reread:y}),w=Rc({target:t,store:n,reread:y,onDeleted:f}),k=A.busy||w.busy,N=A.problem||w.problem,v=r.state==="running",K=tn(v),{runs:R}=r,B=R.filter(P=>!["waiting","running"].includes(
P.state)).length,S=v?R.map(P=>dw(P,K)):R,E=o(async()=>{await A.ask(Ef,{batch:r.id}),b()},"stop"),M=o(async()=>{let P=await A.ask(gf,{batch:r.id});P&&await Fr(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),_=o(async()=>{let P=await A.ask(ma,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:R.
map(({provider:T,model:F})=>({provider:T,model:F})),effort:r.effort,turns:r.turns});P?x.started(P.batch):b()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(j,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Ct(
r)}),a("span",{className:"cs-bm-note",children:Ln(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(B+1,R.length)}\
 of ${R.length}`:r.state}),v?a(j,{disabled:k,onClick:E,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(j,{disabled:k,onClick:M,size:"sm",variant:"outline",children:"Export"}),v?null:a(j,{disabled:k,
onClick:o(()=>w.ask([r.id],Ct(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(j,{disabled:k||x.off,onClick:_,size:"sm",variant:"default",children:"Run again"})]})]}),a(ZK,{batch:r,
runs:S})]}),N?a("p",{className:"cs-bm-note",role:"alert",children:N}):null,v?null:a(XK,{batch:r,labels:s,onRun:g,store:n,target:t}),a(vw,{batch:r,catalog:i,labels:s,marks:l,onPlay:h,onRun:g,onSort:o(P=>p(
{sort:P}),"onSort"),refresh:b,reread:y,running:v,runs:S,sort:c.sort,store:n,target:t}),v?null:a(Ew,{labels:s,onOpen:o(P=>p({open:P}),"onOpen"),open:c.open,runs:R}),w.dialog]})}o(Kw,"BatchView");var eN="custom";function Pc(e){let t=he({...wi(Be(),[z,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ae(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==eN&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Pc,"useCatalog");var Cw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Bw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function tN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Ut.map(c=>[c.key,
Cw(l.map(c.of).filter(Bw))])),rating:Cw(i.map(c=>c.rating).filter(Bw))}})}o(tN,"modelRows");var nN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Rw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=he({queryKey:[z,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(mf,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ae(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=ae(()=>tN(c??[]),[c]),p=ae(()=>Nc([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,f=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
f,a("ul",{className:"cs-bm-compared",children:c.map(h=>m("li",{children:[a("b",{children:Ct(h)}),a("span",{className:"cs-bm-note",children:Ln(h)}),a("span",{className:"cs-bm-note",children:xu[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Ut.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(zs,{catalog:r,label:p.get(h.run.folder),marks:s,run:h.run},"name"),a("span",{className:"cs-bm-note",children:xu[h.kind]},"kind")]})}),a("td",{children:`${ht(h.finished)} of ${ht(
h.runs)}`}),...Ut.map(g=>a("td",{className:nN(d.filter(b=>b.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[f,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Fe,{quiet:!0,children:"Reading the batches…"},"wait")]}o(Rw,"CompareVie\
w");var Mw=o((e,t)=>e.map((n,r)=>a(en,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Pw({items:e,running:t}){let n=ir(e);return n.flatMap((r,s)=>{let i=xi(r,null),l=t&&
s===n.length-1;return[...Mw(i.intro,`i${r.key}`),i.entries.length||l?a(Bi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Mw(i.outro,`o${r.key}`)]})}o(Pw,"SimpleChat");var rN=6,oN=600,sN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,ku=o(e=>e<10?`${e.toFixed(1)} s`:_o(e),"stepSeconds");function iN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(iN,"sentCode");function aN(e){let t=dn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(aN,"returnedCode");function lN(e){let t=e.split(sN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(lN,"colored");function Tw({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=C(!1),c=e.split(`
`,rN).join(`
`).slice(0,oN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?lN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Tw,"Clamped");var _w=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Iw=vr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=C(null),f=p??{args:t,returned:n},h=iN(e,f.args),g=ae(()=>typeof f.returned=="string"&&f.returned?aN(f.returned):null,
[f.returned]),b=s&&!p?async()=>{let y=await s();return u(y),!!y}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(Es,{since:c})]}):typeof d=="number"?a("span",{children:`took ${ku(d)}`}):null,g?a("span",{children:`returned ${Sc(r??n.length)} characters`}):null]}),a(_w,
{label:"Sent",children:h?a(Tw,{code:h,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(_w,{label:"Returned",children:a(Tw,{bad:l==="failed",code:g,more:b})}):null]})});var cN=[];function dN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(Ao,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(bo,{assets:cN,named:!0,tool:e}),a(Iw,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(dN,"stepView");function pN(e){return a(Ao,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${ku(e.took)}`}):null]})},`call${e.number}`)}o(pN,"callView");function uN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>dN(s,n,r)):e.kind==="call"?pN(e):e.kind==="thought"||e.
kind==="assistant"?a(Ao,{at:e.at,since:n,children:a(Pl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(uN,"itemView");function Dw({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>uN(s,i,n,r))})})}o(Dw,"TechnicalChat");var fN=2e3,mN=200,hN=32e3,gN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function bN(e){let{message:t,notLoaded:n}=ce(e);return n||e?.code===4007||gN.test(t.trim())}o(bN,"ref\
used");function xN(e,t,n){let[r,s]=C([]),[i,l]=C(!1),c=G(e.call),d=G({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,D(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,f=null,h=0,g=o(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:mN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=y?.rows??[];p.rows=y?.reset?[...x]:[...p.rows,...x],p.cursor=y?.next_cursor??p.cursor,s(p.rows),h=0,b=!x.length||!y?.next_cursor}}catch(y){
if(u)return;if(bN(y)){l(!0);return}h+=1}!u&&(n||!b)&&(f=setTimeout(g,Math.min(fN*2**h,hN)))},"pull");return g(),()=>{u=!0,clearTimeout(f)}},[e.key,t,n]),{rows:r,gone:i}}o(xN,"useChatRows");var Ow=[["s\
imple","Simple"],["technical","Technical"]],yN=Ow.map(([e])=>e);function Gw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=xN(e,t,n),d=ae(()=>tr(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,f]=C("simple"),h=G(null),g=G(!0);return pe(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Ow.map(([b,y],x)=>a("button",{...Si(yN,u,x,f,!1),"aria-checked":b===u,onClick:o(
()=>f(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Pw,{items:d,running:n}):a(Dw,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Gw,"LiveChat");async function wN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(od,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(wN,"readStored");function Fw({target:e,store:t,batch:n,run:r}){
let s=G(e.call);s.current=e.call;let i=ae(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=he({enabled:!!(r.result&&r.watch),queryKey:[z,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>wN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ae(()=>c?tr(c.messages,!1,null,!0,!0):null,[c]),p=ge(async u=>{let f=await s.current(od,{...i,call:u.call}).catch(()=>null),
h=f?.ok?f.call:null;return h&&{args:Xt(u.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:h.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Fw,"useStoredChat");function vN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(vN,"clockAt");var AN=o(e=>St({name:e})[1],"words");function Lw({target:e,store:t,batch:n,run:r}){let s=he({enabled:!!r.result,queryKey:[z,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(Cf,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Lw,"useTimeline");function jw({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:vN(t.at)}),a("span",{children:AN(t.tool)}),t.calls>1?a("small",{children:`×${ht(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${ht(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${ht(e.more)} more`}):null]}):null}o(jw,"Timeline");var kN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Uw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),ht(n)]),"byUse"),Io=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Su({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(Su,"List");function SN({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(Io,{label:"Time",value:_o(t)}),a(Io,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ji(e.cost?.usd)}),a(Io,{label:"Model calls",value:ht(e.calls)}),a(Io,{label:"Tool calls",value:ht(e.tool_calls)}),a(Io,{bad:e.tool_errors>0,label:"Mistakes",value:ht(e.tool_errors)}),a(Io,
{label:"Builds",value:ht(e.builds)}),e.kind?a(Io,{label:"Made with",value:Ol[e.kind]}):null]})}o(SN,"Facts");function zw({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let f=Be(),h=zt({call:e.call,store:t,reread:u}),g=Lw({target:e,store:t,batch:n.id,run:r}),b=Fw({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",A=y??r.live,w=tn(x),k=o(
async()=>{await h.ask(bf,{batch:n.id,run:r.folder})&&(f.invalidateQueries({queryKey:[z,"games"]}),p())},"keep"),N=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=Uw(A?.tools),
K=Uw(g?.errors),R=a(jw,{data:g}),B=[r.game?.playable?a(Xi,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:k,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:o(()=>Bn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Ct(n)} · ${Ln(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(Us,{batch:n.id,
label:s,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(zs,{catalog:i,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
Cc,{run:r}),y?a(Mc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),B.length?a("div",{className:"cs-bm-bar",children:B}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),A?a(SN,{numbers:A,seconds:N}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(Gw,{
fallback:R,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):R,m("aside",{className:"cs-bm-side",children:[A?a(Su,{label:"Tokens",rows:kN.map(([S,E])=>[S,Sc(A.tokens?.[E])])}):
null,v.length?a(Su,{label:"Tools",rows:v}):null,K.length?a(Su,{label:"Mistakes",rows:K}):null]})]})]})}o(zw,"RunView");var EN=600,KN=new Set(["STORE_CHANGED","FLAG_OFF"]),Zi={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Ww=o(e=>Object.keys(Zi).find(t=>Zi[t].fields.includes(e)),"groupOf"),NN={prompt:null,text:"",models:[],
effort:"high"},Eu=new Map;function CN(e,t){let n=new Set,r=new Set,s={...NN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,f=!1,h=0,g=0,b=0,y=0,x=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=o(v=>{let K=JSON.stringify(s.models);for(let[R,{fields:B}]of Object.entries(Zi))r.has(R)||(s={...s,...Object.fromEntries(B.filter(S=>S in v).
map(S=>[S,v[S]]))});g+=JSON.stringify(s.models)===K?0:1},"refresh");async function k(){if(u){f=!0;return}if(p||!c||!r.size)return;let v=[...r],K=Object.fromEntries(v.flatMap(S=>Zi[S].fields.map(E=>[E,
s[E]]))),R=[];r.clear(),u=!0,f=!1;try{let S=await c(Nf,{store:e,...K});if(S?.ok){i=null,R=v.filter(M=>!Zi[M].kept(S.setup,K));let E=g;w(Object.fromEntries(Object.entries(S.setup).filter(([M])=>!v.includes(
Ww(M))))),b=g===E?b:Date.now()}else R=v,KN.has(S?.code)?(p=!0,d()):i=S?.error||"The benchmark could not be saved.";A()}catch{R=v}finally{u=!1,y=Date.now()}let B=r.size>0||f;R.forEach(S=>r.add(S)),B&&k()}
o(k,"send");let N=o(()=>{clearTimeout(x),x=setTimeout(()=>{k()},EN)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{h+="prompt"in v?1:0,Object.keys(v).
forEach(K=>r.add(Ww(K))),s={...s,...v},A(),N()},"change"),choices:o(()=>h,"choices"),flush:o(()=>{clearTimeout(x),k()},"flush"),reach:o((v,K)=>{c=v,d=K},"reach"),answered:o((v,K)=>{p=!1,!u&&K>y&&(w(v),
A()),r.size&&N()},"answered")}}o(CN,"makeDraft");function $w(e,t){let n=JSON.stringify([e,t.store]);return Eu.has(n)||Eu.set(n,CN(t.store,t.setup)),Eu.get(n)}o($w,"draftFor");function ea({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
L,{name:"check",size:13}):null},"tick"),r]})}o(ea,"MenuChoice");var Ku="[role^=menuitem]";function Tc(){let[e,t]=C(!1),n=G(null),r=G(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return D(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(Ku))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Tc,"usePop");var _c=o(e=>e.target.matches(Ku)?Gr(e,e.currentTarget,Ku):null,"menuKeys");function qw({effort:e,onChange:t}){let n=Tc(),r=Pn.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(L,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:_c,role:"menu",children:Pn.map(([i,l])=>a(ea,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(qw,"EffortMenu");function Hw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=xl(e),d=G(null),{providers:p}=t,u=ae(()=>or(p),[p]),f=ae(()=>new Set(n.map(g=>lr(g.provider,g.model))),[n]),h=Ai(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(ki,{browse:h,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?ps(()=>{}):null,onStar:c,picked:o(g=>f.has(lr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(Hw,"ModelPanel");var BN=80;function Ic({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:f}){let h=Tc(),[g,b]=C(null),y=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,A=i||c;D(()=>{h.open||(b(null),f())},[h.open]);let w=o(async R=>{let B=h.opening(),S=await R;B()?S&&h.close():f()},"answered"),k=o((R,B)=>{w(p(R,B))},"save"),N=o(R=>{h.close(),d(R)},"\
choose"),v=o((R,B,S)=>m("button",{disabled:B,onClick:S,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),R]},R),"action"),K=g===null?[n?v("Save changes",A||!r||!s,()=>k(
n.name,n.id)):null,v("Save as new",A||!r,()=>b("")),n?v("Delete",A,()=>{w(u())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y} name`,autoFocus:!0,maxLength:BN,onChange:o(
R=>b(R.target.value),"onChange"),onKeyDown:o(R=>{R.key==="Enter"&&g.trim()&&!A&&k(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(j,{disabled:A||!g.trim(),onClick:o(()=>k(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:h.root,children:[m("button",{"aria-expanded":h.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(L,{name:"chevron-down",size:12})]}),h.open?m("div",{className:"cs-bm-menu",onKeyDown:_c,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(R=>a(ea,{disabled:A,on:R.id===n?.id,onClick:o(()=>N(R.id),"onClick"),children:R.name},R.id)),a(ea,{disabled:A,on:!n,onClick:o(()=>N(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),K,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(Ic,"SavedMenu");var Yw=24,RN=6,Vw=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(L,{name:"warning",size:12})}),"NotAvailable"),Qw=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function MN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=Je(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Vw,{}):a(Ht,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(L,{name:"close",size:11})})]})}o(MN,"ModelChip");function Jw({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,f=zt({call:l,store:n.store,reread:c}),[h,g]=C(!1),b=G(null),[y,x]=C(null),A=n.lineups!==null&&n.asked>=s.alone,w=A?p.find(E=>y?E.id===y.id:Qw(E.models,
u))??null:null;D(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let k=ae(()=>or(i.providers),[i.providers]),N=o(E=>{let M=u.filter(_=>_.provider!==E.provider||_.model!==E.model);(M.length<u.length||u.length<
Yw)&&(x({id:w?.id??null}),r.change({models:M.length<u.length?M:[...u,E]}))},"toggle"),v=o(async(E,M)=>{let _=await f.ask(yf,{id:M,name:E,models:u});return _&&(d({lineups:_.lineups}),x({id:_.lineup})),
!!_},"save"),K=o(async()=>{let E=await f.ask(xf,{id:w.id});return E&&(d({lineups:E.lineups}),x({id:null})),!!E},"remove"),R=o(E=>{let M=p.find(_=>_.id===E);x({id:M?.id??null}),M&&r.change({models:M.models})},
"choose"),B=o(E=>k.get(E.provider)??E.provider.slice(0,1).toUpperCase(),"mark"),S=o(E=>`${E.provider}:${E.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,RN).map(E=>a("i",{children:a(Ht,{className:"cs-bm-chip-mark",letters:B(E),slug:E.
provider})},S(E)))},"marks"):null,u.every(i.available)?null:a(Vw,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(L,{name:"chevron-down",
size:12},"more")]},"pill"),a(It,{open:h,onOpenChange:g,children:h?m(Dt,{className:"cs-bm-sheet",onCloseAutoFocus:o(E=>{E.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(bt,{children:a(xt,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(Ic,{busy:f.busy,changed:w?!Qw(w.models,u):!0,chosen:w,items:p,off:!A,onChoose:R,onClosed:f.forget,onDelete:K,onSave:v,
problem:f.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(E=>a(MN,{mark:B(E),missing:!i.available(E),onRemove:o(()=>N(E),"onRemove"),pair:E,provider:i.providers.find(M=>M.slug===E.provider)},S(E)))}),a(
Hw,{catalog:i,ctx:e,full:u.length>=Yw,models:u,onToggle:N,settingsHere:t.here})]}):null},"sheet")]}o(Jw,"ModelsBox");var PN=8e3;function Xw({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=zt({call:r,store:e.store,reread:s}),d=l.find(h=>h.id===n.prompt)??null,p=o(async(h,g)=>{let b=t.choices(),y=await c.
ask(Af,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),u=o(async()=>{let{id:h}=d,g=await c.ask(vf,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),f=o(h=>{let g=l.find(b=>b.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(Ic,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:f,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:PN,onChange:o(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(Xw,"PromptBox");function Zw({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(ma,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(L,{name:"play",size:13}),"Run"]})}o(Zw,"RunBox");function ev({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=$w(t.key,n),c=Z(l),d=Pc(t),p=zt({call:t.call,reread:r,store:n.store});return D(()=>l.reach(t.call,r)),D(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),D(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(Xw,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(
Jw,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(qw,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(Zw,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(ev,"Setup");function tv(){let e=Re(),t=ut(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new kn;if(Re()!==e)throw new Error(
"The connection changed.");return n?I.requestProfile(n,s,i):I.request(s,i)},"call")}}o(tv,"benchmarkTarget");var nv=2e3,Dc="plugin.hermretro.benchmark";function rv({target:e,store:t,open:n}){let r=he({queryKey:[z,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Kf,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?nv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=he({enabled:!!n,queryKey:[z,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Sf,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?nv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");D(()=>typeof I.
onEvent=="function"?I.onEvent(Dc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return D(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(rv,"useWatch");var TN=o(()=>so().replaceAll("-","").slice(0,16),"requestId");function _N({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=C(void 0),[d,p]=C(null),[u,f]=C(null),[h,g]=C(!1),[b,y]=C({}),x=G(
null),[A]=C(()=>Date.now()),w=Pc(t),k=ae(()=>or(w.providers),[w.providers]),{history:N,batch:v,refresh:K}=rv({target:t,store:n.store,open:l?.batch??null}),R=N.data?.ok?N.data.batches:null,B=R?.find(J=>J.
state==="running")??null,S=!!R&&N.dataUpdatedAt>=A;D(()=>{l===void 0&&S&&c(B?{batch:B.id}:null)},[l,S,B]);let E=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,M=E&&l.run?E.runs.find(J=>J.folder===
l.run):null,_={catalog:w,marks:k,store:n.store,target:t},P=o(J=>(x.current?.asked!==J&&(x.current={asked:J,request:TN()}),x.current.request),"requestFor"),T=o(J=>{x.current=null,K(),c({batch:J.id})},"\
started"),F=o(J=>{c(null),f(J)},"compare"),O=o(J=>{c(H=>H&&J.includes(H.batch)?null:H),p(H=>H&&J.includes(H.batch)?null:H),f(H=>H?.some(ee=>J.includes(ee))?null:H)},"close"),W=o(J=>{K(),O(J)},"left");
D(()=>typeof I.onEvent=="function"?I.onEvent(Dc,J=>J?.payload?.deleted&&O(J.payload.batches??[J.payload.batch])):void 0,[]),D(()=>{R&&!R.length&&g(!1)},[R]);let U=ae(()=>Nc(E?.runs??[],w),[E,w]),Q=h?"\
All batches":"Benchmark",q=d&&E?.id===d.batch?E.runs.find(J=>J.folder===d.run):null,ie=o(J=>{xw(()=>p(null)),p({batch:E.id,run:J})},"onPlay");if(q)return a(yw,{..._,back:M?U.get(M.folder):Ct(E),batch:E,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:q},`play ${q.folder}`);if(M)return a(zw,{..._,batch:E,label:U.get(M.folder),onBack:o(()=>c({batch:E.id}),"onBack"),onPlay:ie,refresh:K,reread:r,run:M},"run");
if(E)return a(Kw,{..._,again:{off:!!B,requestFor:P,started:T},arranged:b.batch===E.id?b:{},back:Q,batch:E,ctx:e.ctx,labels:U,onArrange:o(J=>y(H=>({...H.batch===E.id?H:{},...J,batch:E.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:W,onPlay:ie,onRun:o(J=>c({batch:E.id,run:J}),"onRun"),refresh:K,reread:r},"batch");if(u&&!l)return a(Rw,{..._,ids:u,onBack:o(()=>f(null),"onBack")},"compare");
if(l){let J=v.data?.error||v.error?.message;return J?[a("div",{className:"cs-bm-top",children:a(j,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${Q}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:J},"note")]:[i,a(Fe,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&R?.length?a(hw,{batches:R,onBack:o(()=>g(!1),"onBack"),onCompare:F,onDeleted:W,onOpen:o(
J=>c({batch:J}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(Bs,{id:"platformer"},"level"),i,a(ev,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:S,
running:!!B,requestFor:P,started:T,refresh:K}},"setup"),R?.length?a(bw,{batches:R,onAll:o(()=>g(!0),"onAll"),onOpen:o(J=>c({batch:J}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(_N,"Views");var Nu=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function ov({shell:e}){let t=Be(),n=tv(),r=[z,"benchmark",n.key],s=he({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(uf),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(D(()=>typeof I.onEvent=="function"?I.onEvent(Dc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return Nu(a(_N,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?Nu([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):Nu([i,a(Fe,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(ov,"Benchmark");var sv=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${V};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
dius:7px;
display:flex;flex-wrap:wrap;padding:2px}.cs-bm-effort button{appearance:none;background:transparent;border:0;border-radius:5px;color:var(--ui-text-tertiary);cursor:pointer;font:inherit;font-size:12px;\

padding:3px 9px}.cs-bm-effort button:hover{color:var(--ui-text-primary)}.cs-bm-effort button[aria-checked=true]{background:var(--ui-bg-secondary);box-shadow:0 0 0 1px var(--ui-stroke-secondary);color:\
var(--ui-text-primary)}
.cs-bm-chips{align-items:center;display:flex;flex-wrap:wrap;gap:6px}.cs-bm-chip{align-items:center;background:var(--ui-bg-quaternary);border-radius:7px;color:var(--ui-text-primary);display:inline-flex\
;
font-size:13px;gap:7px;max-width:100%;min-width:0;padding:4px 4px 4px 8px}.cs-bm-chip-mark{align-items:center;color:var(--ui-text-tertiary);display:inline-flex;flex:none;font:800 10px/1 var(--dt-font-\
sans,
inherit);height:14px;justify-content:center;min-width:14px}.cs-bm-chip-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-chip.missing{box-shadow:inset 0 0 0 1px color-m\
ix(in
srgb,var(--ui-yellow) 55%,transparent)}.cs-bm-chip.missing .cs-bm-chip-mark{color:var(--ui-yellow)}.cs-bm-chip button{align-items:center;appearance:none;background:transparent;border:0;border-radius:5\
px;
color:var(--ui-text-quaternary);cursor:pointer;display:inline-flex;height:20px;justify-content:center;width:20px}.cs-bm-chip button:hover{background:var(--ui-bg-secondary);color:var(--ui-text-primary)\
}
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${V};letter\
-spacing:.06em;
text-transform:uppercase;white-space:nowrap}.cs-bm-state[data-state=running]{color:var(--ui-accent)}.cs-bm-state[data-state=finished]{color:var(--ui-green)}.cs-bm-state[data-state=incomplete]{color:va\
r(--ui-yellow)}
.cs-bm-state[data-state=failed],.cs-bm-state[data-state=interrupted]{color:var(--ui-red)}.cs-bm-state[data-state=stopped]{color:var(--ui-yellow)}.cs-bm-compared{display:flex;flex-direction:column;gap:\
4px;
list-style:none;margin:0;padding:0}.cs-bm-compared li{align-items:baseline;display:flex;gap:10px}.cs-bm-compared b{color:var(--ui-text-primary);font-size:14px}.cs-bm-models tbody th{font:inherit;white\
-space:normal}
.cs-bm-models .cs-bm-run-col{padding:2px 0}.cs-bm-models td.best{color:var(--ui-accent);font-weight:700}.cs-bm-batch{display:flex;flex-direction:column;gap:22px}.cs-bm-run-col>button:not(.cs-cart){mar\
gin-top:6px}
.cs-bm-top{align-items:center;display:flex;flex-wrap:wrap;gap:12px}.cs-bm-top .cs-title{font-size:clamp(22px,2.6cqi,40px)}.cs-bm-scroll{max-width:100%;overflow-x:auto;padding-bottom:6px}.cs-bm-run-col\
{
align-items:flex-start;display:flex;flex-direction:column;gap:6px;min-width:0;padding-bottom:8px}.cs-bm-model{color:var(--ui-text-primary);font-size:14px;font-weight:700;margin-top:6px;overflow-wrap:a\
nywhere}
.cs-bm-by{align-items:center;color:var(--ui-text-tertiary);display:inline-flex;font-size:12px;gap:6px}.cs-bm-tools{border-collapse:collapse;font-size:12.5px}.cs-bm-tools th,.cs-bm-tools td{border-top:\
1px
solid var(--ui-stroke-tertiary);color:var(--ui-text-secondary);font-weight:400;padding:5px 18px 5px 0;text-align:left;white-space:nowrap}.cs-bm-tools thead th{border-top:0;color:var(--ui-text-primary)\
;
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${V}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${V};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${V};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${V}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var iv=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${V};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${V};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
to}
.cs-bm-row{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);cursor:pointer;display:grid;gap:0 18px;grid-template-columns:18px 46px minmax(190px,1.7fr) repeat(5,minmax(70px,1fr)) 96px \
70px;
min-width:980px;padding:9px 16px}.cs-bm-row:hover{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent)}.cs-bm-row[data-state=not_run]{opacity:.45}.cs-bm-row.head{border-top:0;color:var(\
--ui-text-tertiary);
cursor:default;font-size:11.5px}.cs-bm-row.head:hover{background:none}.cs-bm-row.head button{align-items:center;appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:inline-fle\
x;
font:inherit;gap:4px;justify-self:start;padding:0}.cs-bm-row.head button:hover,.cs-bm-row.head button.on{color:var(--ui-text-primary)}.cs-bm-row.head button.on{font-weight:600}.cs-bm-row.head button:f\
ocus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${$e};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
grid-template-columns:auto minmax(0,1fr);min-width:0;row-gap:3px}.cs-bm-who .cs-bm-model{grid-column:1 / -1;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-state{a\
lign-items:center;
display:inline-flex;font:600 11.5px/1.2 var(--dt-font-sans, inherit);gap:6px;grid-column:1;grid-row:2;letter-spacing:0;text-transform:none}.cs-bm-who .cs-bm-state::before{background:currentColor;borde\
r-radius:50%;
content:"";height:6px;width:6px}.cs-bm-who .cs-bm-by{display:block;grid-column:2;grid-row:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-chip-mark{margin-right:6px;verti\
cal-align:-2px}
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${V}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
mary)
7%,transparent);border-radius:2px;display:block;height:4px}.cs-bm-measure u{background:color-mix(in srgb,var(--ui-text-primary) 34%,transparent);border-radius:2px;display:block;height:100%;min-width:2\
px}
.cs-bm-measure.best u{background:var(--ui-accent)}.cs-bm-measure.off b{color:var(--ui-text-tertiary);font-weight:400}.cs-bm-measure.off u{background:color-mix(in srgb,var(--ui-text-primary) 16%,transp\
arent)}
.cs-bm-row .cs-bm-stars button{font-size:15px;padding:1px}.cs-bm-row .cs-bm-stars [role=alert]{font-size:11.5px}.cs-bm-error{color:var(--ui-red);font-size:12px;grid-column:span 2;line-height:1.4}.cs-b\
m-kinds{
border-collapse:collapse;font-size:13px;min-width:100%;table-layout:fixed;width:calc(180px + var(--cs-bm-runs) * 120px)}.cs-bm-kinds th,.cs-bm-kinds td{font-weight:400;padding:3px 0 3px 8px;text-align\
:right}
.cs-bm-kinds th:first-child{padding-left:0;text-align:left;width:180px}.cs-bm-kinds thead th{color:var(--ui-text-tertiary);font-size:11.5px;overflow:hidden;padding-block:0 8px;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-bm-kinds thead th:first-child{font-weight:600}.cs-bm-kinds tbody th{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-kind{border-top:1px solid var(--ui-stroke-tertiary)}.cs-bm-kind\

button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:pointer;display:inline-flex;font:inherit;gap:6px;padding:0;text-align:left}.cs-bm-kind button:foc\
us-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${V};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${V};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var av=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${V};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${V};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${V};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${V};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${V};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var IN="96px",DN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",ON="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",lv=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${DN}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
ion:column;
gap:10px;padding:14px;position:relative;z-index:1}.cs-bm-box:focus-within{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 70%,transparent)}.cs-bm-prompt{align-items:flex-start;display:fl\
ex;
flex-direction:column;gap:6px}.cs-bm-prompt textarea{background:none;border:0;box-sizing:border-box;color:var(--ui-text-primary);display:block;field-sizing:content;font:inherit;font-size:16px;line-hei\
ght:1.65;
max-height:min(420px,38svh);min-height:120px;outline:none;padding:4px 12px 10px;resize:none;width:100%}.cs-bm-prompt textarea::placeholder,.cs-bm-naming input::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-bm-foot{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-pop{display:inline-flex;max-width:100%;position:relative}.cs-bm-name,.cs-bm-pill{align-items:center;appearance:none;border:0;c\
olor:var(--ui-text-primary);
cursor:pointer;display:inline-flex;font:inherit;max-width:100%;min-width:0}.cs-bm-name{background:transparent;border-radius:8px;color:var(--ui-text-secondary);font-size:13px;font-weight:600;gap:6px;pa\
dding:5px
9px}.cs-bm-name:hover:not(:disabled),.cs-bm-name[aria-expanded=true]{background:var(--cs-bm-soft);color:var(--ui-text-primary)}.cs-bm-name:disabled{cursor:default;opacity:.5}.cs-bm-name>span{overflow:\
hidden;
text-overflow:ellipsis;white-space:nowrap}.cs-bm-pill{background:var(--ui-bg-quaternary);border-radius:999px;font-size:13.5px;font-weight:500;gap:9px;height:38px;padding:0 14px}.cs-bm-pill:hover,.cs-b\
m-pill[aria-expanded=true]{
box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-bm-pill>.codicon:last-child{color:var(--ui-text-tertiary)}.cs-bm-name:focus-visible,.cs-bm-pill:focus-visible{outline:2px solid var(--ui-accen\
t);
outline-offset:1px}.cs-bm-marks{display:inline-flex;margin-left:-6px}.cs-bm-marks i{align-items:center;background:var(--ui-bg-elevated);border-radius:50%;box-shadow:0 0 0 2px var(--ui-bg-quaternary);d\
isplay:inline-flex;
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${ON}border:1px solid var(--ui-stroke-secondary);
border-radius:14px;box-shadow:0 18px 50px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;left:0;max-width:min(380px,calc(100cqi - 64px));min-width:230px;padding:6px;positi\
on:absolute;
top:calc(100% + 6px);z-index:5}.cs-bm-choices{display:flex;flex-direction:column;max-height:204px;overflow-y:auto}.cs-bm-menu.up{bottom:calc(100% + 6px);min-width:170px;top:auto}.cs-bm-menu button[rol\
e^=menuitem]{
align-items:center;appearance:none;background:transparent;border:0;border-radius:9px;color:var(--ui-text-primary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13.5px;gap:8px;min-height\
:34px;
overflow-wrap:anywhere;padding:6px 12px 6px 8px;text-align:left}.cs-bm-menu button[role^=menuitem]:hover:not(:disabled),.cs-bm-menu button[role^=menuitem]:focus-visible{background:var(--cs-bm-soft);ou\
tline:none}
.cs-bm-menu button[role^=menuitem]:disabled{color:var(--ui-text-quaternary);cursor:default}.cs-bm-menu hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);margin:6px 4px;width:auto}.cs-bm-tick{\

color:var(--ui-accent);display:inline-flex;flex:none;width:16px}.cs-bm-naming{align-items:center;display:flex;gap:6px;padding:2px}.cs-bm-naming input{background:var(--ui-bg-quaternary);border:1px soli\
d
transparent;border-radius:8px;color:var(--ui-text-primary);flex:1;font:inherit;font-size:13px;height:32px;min-width:0;padding:0 10px}.cs-bm-menu .cs-bm-note{color:var(--ui-text-primary);overflow-wrap:\
anywhere;
padding:6px 8px 4px}.cs-bm-naming input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-sheet{max-width:none;width:min(720px,calc(100vw - 32px))}.cs-bm-sheet .cs-bm-panel{he\
ight:min(340px,44svh)}
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${IN}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
op:12px;
width:auto}.cs-bm-stack,.cs-bm-all-open{align-items:center;display:flex;flex:none;flex-direction:column;position:relative;text-align:center}.cs-bm-stack .cs-bm-strip{display:flex;transition:transform \
.16s
ease}.cs-bm-stack .cs-cart{filter:drop-shadow(0 6px 6px color-mix(in srgb,black 45%,transparent));width:84px}.cs-bm-stack .cs-cart+.cs-cart{margin-left:-62px}.cs-bm-stack:has(.cs-bm-open:hover) .cs-bm\
-strip,
.cs-bm-stack:has(.cs-bm-open:focus-visible) .cs-bm-strip{transform:translateY(-8px)}@media(prefers-reduced-motion:reduce){.cs-bm-stack .cs-bm-strip{transition:none}}.cs-bm-open,.cs-bm-all-open{appeara\
nce:none;
background:transparent;border:0;color:var(--ui-text-primary);cursor:pointer;font:inherit;padding:0}.cs-bm-open::after{content:"";inset:0;position:absolute;z-index:1}.cs-bm-open:focus-visible::after,.c\
s-bm-all-open:focus-visible{
border-radius:8px;outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-open:focus-visible{outline:none}.cs-bm-stack .cs-bm-open,.cs-bm-all-open>b{align-items:center;box-sizing:border-box;displ\
ay:flex;
flex-direction:column;gap:2px;height:var(--cs-bm-cap);padding-top:4px}.cs-bm-stack b,.cs-bm-stack .cs-bm-state,.cs-bm-all-open>b{font-size:12.5px;font-weight:600;line-height:17px}.cs-bm-stack b,.cs-bm\
-stack
.cs-bm-state{background:color-mix(in srgb,var(--cs-bm-page) 80%,transparent);max-width:160px;overflow:hidden;padding:0 6px;text-overflow:ellipsis;white-space:nowrap}.cs-bm-stack .cs-bm-state,.cs-bm-li\
sted
.cs-bm-state{font-family:inherit;font-size:11.5px;letter-spacing:normal;line-height:15px;text-transform:none}.cs-bm-all-tile{align-items:center;aspect-ratio:299 / 340;background:color-mix(in srgb,var(\
--cs-bm-page)
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${V};justify-con\
tent:center;
width:84px}.cs-bm-all-open:hover .cs-bm-all-tile{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-bm-all-batches{align-self:center;display:flex;flex-direction:column;gap:14px;max-width:900px;m\
in-width:0;
width:100%}.cs-bm-rows{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-listed{align-items:center;border-radius:10px;display:grid;gap:20px;grid-template-columns:minmax(0,1f\
r)
fit-content(45%) 130px;padding:13px 10px;position:relative}.cs-bm-listed.picking{grid-template-columns:auto minmax(0,1fr) fit-content(45%) 130px}.cs-bm-listed+.cs-bm-listed{border-top:1px solid var(--\
ui-stroke-tertiary)}
.cs-bm-listed:hover{background:var(--cs-bm-soft)}.cs-bm-listed input{accent-color:var(--ui-accent);margin:0;position:relative;z-index:2}.cs-bm-listed .cs-bm-open{display:flex;flex-direction:column;min\
-width:0;
text-align:left}.cs-bm-listed .cs-bm-open b{font-size:14.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-listed .cs-bm-open span{color:var(--ui-text-tertiary);font\
-size:12.5px}
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var cv={id:"benchmark",label:"Benchmark",Page:ov,pad:"flush",css:[sv,lv,iv,av],flag:"benchmark"};var Cu=[ry,vx,aw,cv];var dv=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),pv=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var GN=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),FN=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),uv=/^[a-z][a-z0-9-]*$/,LN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Ws=o(e=>typeof e=="function","isFunction");function jN(e,t=dv){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!uv.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Ws(l.Page)&&p.length>
0&&p.every(h=>h?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...fv(l,d,
GN,n,t,u).map(h=>({...h,owner:l.id}))),!Ws(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let f=new Set;for(let h of p){let g=`${d} (tab ${h?.id})`;(!uv.test(h?.id??"")||f.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Ws(h?.Page)||n.push(`${g}: a tab needs a Page component`),f.add(h?.id),i.push(...fv(h??{},g,FN,n,t,u||h?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!LN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Ws(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Ws))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(jN,"pageProblems");function fv(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Ws(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(fv,"describe");function UN(e,{events:t,slots:n}){let r=jN(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md, "Adding to the page"`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(UN,"wirePages");var Ru=UN(Cu,{events:ti,slots:kp});Xy(Cu);var mv=Ru.pages,hv=o(e=>mv.find(t=>t.id===e)??null,"pageById");function gv(e,t=mv){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(gv,"visiblePages");var Bu=[];function bv(e){Bu.forEach(t=>t()),Bu=
[];for(let t of Ru.registers)t(e);for(let{name:t,fn:n}of Ru.listeners)Bu.push(ti.on(t,r=>n(r,e)))}o(bv,"startPages");var Oc=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
}.cs-rst-card{
border-radius:8px;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-red) 40%,transparent);padding:0 14px}.cs-rst-dlg{width:min(560px,calc(100vw - 32px))}.cs-rst-parts{display:flex;flex-direction:c\
olumn;
gap:6px;list-style:none;margin:0;padding:0}.cs-rst-part{align-items:center;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;gap:12px;padding:9px 12px}.cs-rst-name{d\
isplay:flex;
flex:1;flex-direction:column;min-width:0}.cs-rst-name b{color:var(--ui-text-primary);font-weight:500}.cs-rst-name span{color:var(--ui-text-tertiary);font-size:12px}.cs-rst-part>:last-child{flex:none;w\
idth:140px}
.cs-rst-cols{display:grid;gap:16px;grid-template-columns:1fr 1fr}.cs-rst-col h4{font-size:11.5px;letter-spacing:.06em;margin:0 0 4px;text-transform:uppercase}.cs-rst-col[data-kind=delete] h4{color:var\
(--ui-red)}
.cs-rst-col[data-kind=keep] h4{color:var(--ui-green)}.cs-rst-col ul,.cs-rst-steps{list-style:none;margin:0;padding:0}.cs-rst-col li{border-bottom:1px dashed var(--ui-stroke-secondary);display:flex;fon\
t-size:12.5px;
justify-content:space-between;padding:5px 2px}.cs-rst-col li span:last-child,.cs-rst-done dd{color:var(--ui-text-tertiary)}.cs-rst-type{display:flex;flex-direction:column;gap:6px;margin-top:14px}.cs-r\
st-type>
span{color:var(--ui-text-tertiary);font-size:12px}.cs-rst-type b{color:var(--ui-text-primary)}.cs-rst-bar{background:var(--ui-bg-quaternary);border-radius:99px;height:4px;margin-bottom:12px;overflow:h\
idden}
.cs-rst-bar i{background:var(--ui-red);display:block;height:100%;transition:width .3s}.cs-rst-steps{display:flex;flex-direction:column;gap:8px}.cs-rst-steps li{align-items:center;color:var(--ui-text-t\
ertiary);
display:flex;font-size:13px;gap:10px}.cs-rst-steps li>:first-child{border-radius:50%;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-rst-steps li[data-st\
ate=done]{
color:var(--ui-text-secondary)}.cs-rst-steps li[data-state=done]>:first-child{color:var(--ui-green)}.cs-rst-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-rst-done{margin:0}\

.cs-rst-done div{border-bottom:1px dashed var(--ui-stroke-secondary);display:flex;font-size:12.5px;gap:16px;justify-content:space-between;padding:6px 2px}.cs-rst-done dd{margin:0;text-align:right}.cs-\
rst-done
[data-error] dd,.cs-rst-note[data-error]{color:var(--ui-red)}.cs-rst-note{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;margin:0}.cs-rst-foot .cs-rst-left{margin-right:auto}@m\
edia(max-width:520px){
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Do=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],zN=["games","benchmark"],Gc=Object.fromEntries(Do.map(e=>[e.id,zN.includes(e.id)?"keep":"delete"])),_u=o(
e=>Do.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function na(e){return e?.route?.connectionId||I.activeConnectionId?.()||"local"}o(na,"connectionOf");function Iu(){try{return I.
state.profile?.get?.()??null}catch{return null}}o(Iu,"appProfile");var ta="resetDone",Pu=["history","logs","games","benchmark","chats","settings","toolchain"],WN=6e5,Tu=o(e=>Do.find(t=>t.id===e)?.label??
e,"label");function xv(e,t={},n=Do){let r={...e},s={};for(let{id:c}of Do)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(xv,"settleChoices");function Du(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Pu.filter(t).map(n=>({id:n,label:Tu(n)})),...t("profile")?[{id:"profile",label:Tu("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Du,"resetSteps");
async function $N(e,t){if(typeof I.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await I.deleteProfile(e.route??ye),Zf(
t,e.route)}o($N,"deleteStudioProfile");async function Mu(e,t,n={}){let r=await nn(e,Hf,{part:t,...n},WN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Tu(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(Mu,"backendPart");function yv(e){let t=je(e,ta);return t&&typeof t=="object"?t:null}o(yv,"pendingReset");function Ou(e){Ae(
e,ta,null)}o(Ou,"forgetReset");function qN(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===na(t)}o(qN,"sameInstall");async function wv({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Re(),f=Du(t),h=new Set,g=o(()=>_u(d).filter(x=>!h.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,A]of f.entries()){p(x);try{if(A.id!=="update"&&!h.has("profile")){let w=await gn(i);if(w.length)throw new Error(Ds(w,"reset hermretro"))}if(A.
id==="stop")await Mu(s,"stop",{parts:f.map(w=>w.id).filter(w=>Pu.includes(w))});else if(Pu.includes(A.id))b.deleted+=await Mu(s,A.id);else if(A.id==="profile")await $N(i,u),h.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===ye&&(b.ambient="default"),l&&await Mu(l,"links");else if(l){let w=je(e,hn);if(w&&!qN(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let k=o(N=>Ae(e,hn,{at:Date.now(),error:N,connectionId:na(l),profile:l.profile}),"mark");Ae(e,ta,b),b.update=await Yl({install:l,resume:!!w,studio:y?null:i,busy:o(
()=>gn(y?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>k(null),"installed"),refused:o(()=>Ae(e,hn,null),"refused"),remember:o(N=>{Ae(e,hn,null),Ae(e,Jr,{...N,
from:c}),Ae(e,ta,{...b,update:{kind:"updated",restart:N.restart}})},"remember")}),b.update.kind==="partial"&&k(b.update.error??null)}}catch(w){b.failed={step:A.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(h.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(h.add(A.id),b.kept=g())}return b.update&&Ae(e,ta,b),b}o(wv,"runReset");var Gu=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],Av="reset",Fc=o(e=>e.typed.trim().toLowerCase()===Av,"typedReset");function HN(e,t){let n=t[e]??{},r=n.bytes>0?Et(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(HN,"detail");function YN({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[HN(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(nf,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Gu,sizing:"equal",value:e.choices[n]})})]},n))})}o(YN,"Choose");function vv({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:Do.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Et(r[i].bytes):
"")})]},i))})]})}o(vv,"Column");function QN({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(vv,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(vv,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:Av})]}),a(pa,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(QN,"Confirm");function VN({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(L,{name:"check",size:13}):n===e.step?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(VN,"Steps");function JN(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(JN,"versionLine");function XN({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Et(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",JN(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(XN,"Done");function ZN(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(L,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(YN,{reset:e});case"confirm":return a(QN,{reset:e});case"running":return a(VN,{
reset:e});default:return a(XN,{reset:e})}}o(ZN,"body");function eC(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!Fc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(eC,"footer");var tC={running:"Resetting hermretro",done:"hermretro is reset"};function Lc({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(It,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(Dt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(bt,{children:a(
xt,{children:n?"The reset stopped":tC[e.phase]??"Factory reset hermretro"})}),ZN(e),a(Ot,{className:"cs-rst-foot",children:eC(e)})]})})}o(Lc,"ResetDialog");var nC="No studio profile",rC="Not made by hermretro";async function Fu(e,t){let r=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).find(s=>We(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Fu,"profileOn");async function kv(e,t,n=[]){let s=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(We),
i=[...new Set([ye,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Fu(l,e);if(c)try{let d=await nn(c,vt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(kv,"\
statusOn");async function Sv(e){let t;try{t=await nn(e,id,{},12e4)}catch(n){throw ce(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(Sv,"readPlan");async function oC(){let e=na({route:null}),t=Iu(),n=await kv(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===ye?s:await Fu(ye,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await Sv(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await kv(e,t,[ye]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await Sv(d)}let f=r.plugin?.installed_in??null,h=f?.linked?null:f?.profile??null,g=h?await Fu(h,e):null;if(h&&
!g)throw new Error(`The ${h} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await nn(g,id,{},12e4).then(A=>!!A?.ok,()=>!1):!1,y=c?null:u?rC:nC,x=!!f?.linked||f?.profile===
ye;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof I.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${h??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(oC,"readContext");
function jc(e){let t=Be(),[n,r]=C(()=>{let A=yv(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=C(Gc),[l,c]=C(!1),[d,p]=C(""),u=n.context??null,f=_u(u?.parts),h=xv(s,u?.locked,f);D(()=>{
if(n.phase!=="loading")return;let A=!0;return oC().then(w=>A&&r({phase:"choose",context:w}),w=>A&&r({phase:"failed",error:String(w?.message??w)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";D(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&nn(A,vt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(k=>({...k,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=Du(h.choices);r(k=>({...k,phase:"running",steps:A,step:0})),an(!0);let w;try{w=await wv({ctx:e,choices:h.choices,...u,onStep:o(k=>r(N=>({...N,step:k})),"onStep")})}finally{an(!1),h.choices.toolchain===
"delete"&&t.resetQueries({queryKey:ao})}r(k=>({...k,phase:"done",summary:w}))},"run"),y=o(()=>{n.phase!=="running"&&(Ou(e),i(Gc),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let A=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(A&&na({route:null})!==A||w&&Iu()!==w)throw new Error("Hermes is on another connection now.");await I.restartGateway()!==!1&&(Ou(e),await Hl())}catch(A){
I.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:f,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:p,
choose:o((A,w)=>{p(""),i(k=>({...k,[A]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Gc).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:y,run:o(()=>{b()},"run"),canRestart:typeof I.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(jc,"useReset");function Ev({ctx:e}){let t=jc(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:Oc}),a(ou,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Ju,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Lc,{reset:t})]})}o(Ev,"SettingsPage");var Kv=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Nv={hermes:Kv};function Cv({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[z,"games",r,s],d=JSON.stringify(c),[p,u]=C(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let f=o(N=>({enabled:e&&N,refetchInterval:N?3e4:!1,refetchOnWindowFocus:N,staleTime:2e3,retry:!1}),"rules"),h=he({...f(t),queryKey:[...c,"catalog"],queryFn:o(N=>i(N,v=>md(v,{catalog:!0})),"query\
Fn")}),g=he({...f(n&&!t),queryKey:c,queryFn:o(N=>i(N,md),"queryFn"),placeholderData:o(()=>h.data,"placeholderData")}),b=!h.data&&g.data?{...h,data:g.data}:h,y=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??h.data)?.demo,A={...ua,...x&&typeof x=="object"?x:{},id:wt},w=p?.scope===d&&p.id===l?h.data?.games.find(N=>N.id===l):null;return{games:g,demo:A,gameList:y,shelf:t?b:g,catalogPick:w,seedPlay:o(
N=>u({id:N,scope:d}),"seedPlay")}}o(Cv,"useGamesShelf");var Bv=o(e=>[En[1],ao[1]].includes(e.queryKey[1]),"backendQuery");async function Rv(e,t,n){if(!n())return;let r=Re(),s=Xf({rescan:!0}),i=o(()=>at()===s,"current");if(await e.invalidateQueries({queryKey:[
z],predicate:Bv,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&Sn(r,c.route,
d)&&ud(r,c),"routeCurrent");e.prefetchQuery(fd(l.data)),kg(e,c,p)}e.invalidateQueries({queryKey:[z],predicate:o(c=>!Bv(c)&&c.queryKey[1]!=="player","predicate")})}}o(Rv,"refreshStudio");function Mv(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(Mv,"shrinkFrame");function Pv({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=C(null),p=G(null),u=G(new Set),f=Be();return pe(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let h=p.current,g=0,b,y=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async w=>{
if(!y(w))return;let k=await i(),N=y(w)?await Mv(k):"";if(y(w)){if(!N){h.attempts+=1,A();return}u.current.add(r);try{await lt(jf,{id:r,png:N}),f.invalidateQueries({queryKey:[z,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",ce(v).message)}}},"capture"),A=o(()=>{let w=++g;b?.(),y(w)&&h.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(w)},h.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,f,i]),h=>{h.currentTarget===t.current&&d({frame:h.currentTarget,key:n})}}o(
Pv,"useTitleScreen");var sC=ue(null),zc="emulatorGame";function Tv(e){let t=je(e,zc);return typeof t=="string"&&t?t:null}o(Tv,"pickedGame");function _v({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=G(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return pe(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(_v,"useMountedGame");function ra(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(ra,"playerBackend");var Uc=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Iv({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Be(),l=G(null),c=G(!1),d=G(null),p=Re(),u=at().selection,f=ra(p,u),h=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&Sn(p,f.route,h),y=g||e==="checking",x=l.current,A=x&&Sn(x.owner,x.route,x.revision),
w=A&&x.key===f.key,k=w||A&&x.owner===p&&x.connection===f.connection&&!!x.route!=!!f.route,N=A&&(y&&x.owner===p||(u?.route?w:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
v=b?{...f,owner:p,revision:h,frameKey:k?x.frameKey:JSON.stringify([f.key,h]),token:w?x.token:{}}:(y||e==="failed")&&N?x:null,K=b;pe(()=>(l.current=v,c.current=K,()=>{c.current=!1}),[v,K]);let R=Z($t),
B=R==="page",S=G(null),E=Z(s?.mountedGame??sC),M=!K&&!!(v&&B&&S.current),_=!K&&!!(v&&r==="build"&&s&&(E||d.current===s));pe(()=>{d.current=_?s:null},[_,s]);let P=o(()=>!!(v&&p===Re()&&l.current?.token===
v.token&&Sn(v.owner,v.route,v.revision)),"stillCurrent"),T=o(()=>ra(p,at().selection).key===v.key,"onServingBackend"),F=o(()=>c.current&&P()&&t()&&T(),"canUseBackend"),O=o(()=>{if(!P()||!Uc(v,l.current))
return!1;let Q=I.state.focusedSessionId.get()??null,q=i.getQueryData([...En,Q,p.profile,p.connectionId]);return q?.routeVisit!==p.stamp||Uc(v,ra(p,q.doctorTarget))},"metadataCurrent");return{liveOwner:R,
pageLive:B,frameRef:S,buildFrame:E,retainingEmulator:M,retainingBuild:_,canUseBackend:F,actionsReady:K,canMovePlayer:o(()=>O()&&Uc(v,ra(p,at().selection)),"canMovePlayer"),readMetadata:o((Q,q)=>ei(Q,O,
()=>q((ie,J)=>{let H=ra(p,at().selection),ee=Uc(v,H)?H.route:v.route;return ee?I.requestProfile(ee,ie,J):I.request(ie,J)})),"readMetadata"),canHandoff:!!(v&&f.key===v.key),playerTarget:v?.frameKey??"n\
ull",gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(Iv,"usePlayerContinuity");function Dv({open:e,onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(L,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(Dv,"SettingsButton");var Ov={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Gv({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=Ov[n]??Ov.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(L,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(Gv,"UpdateChip");function Fv({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=G(null);return D(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),m("header",{className:"cs-top",children:[m("\
div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(yt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:m("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(L,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:f})=>m("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,f?a(f,{nav:t}):null]},p))}),m("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:m("span",{children:[a(L,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(Gv,{update:l}):null,a(Dv,{onToggle:s.toggle,open:s.open})]})]})}o(Fv,
"StudioNav");function Lv({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:m(j,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(L,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Fe,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Fe,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(mt,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ce(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ce(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(mt,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(j,{onClick:o(()=>I.navigate(Wo),"onClic\
k"),size:"sm",variant:"default",children:[a(L,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(ug,{command:af})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(Lv,"NotRunning");var Uv="background",Wc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],jv=ue(null);function iC(e){let t=je(e,Uv);return Wc.some(n=>n.id===t)?t:Wc[0].id}o(iC,"storedLook");function $c(e){
let t=Z(jv)??iC(e),n=ge(r=>{e.storage.set(Uv,r),jv.set(r)},[]);return[t,n]}o($c,"useLook");var qc=new Map(yc.map(e=>[e.id,e]));function aC(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(h=>h.matches?.(l)||h.querySelector?.(l),"hasMarker"),f=new n.MutationObserver(h=>{h.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),f.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{f.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(aC,"browserEnv");function zv({background:e,shown:t}){let n=G(null);return pe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:aC(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(zv,"BackgroundSlot");var lC=1230;function Wv({id:e}){let t=G(null),[n,r]=C(0);return pe(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/lC),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(zv,{background:qc.get(e),shown:!0})})})}o(Wv,"BackgroundPreview");function $v({ctx:e}){let[t]=$c(e),[n,r]=C(yp),s=t==="blank"?null:n,[i,l]=C([]);pe(()=>{
let d=o(()=>r(yp()),"update");return d(),Gb(d)},[]),s&&!qc.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&qc.has(s)&&!i.includes(s)?[...i,s]:i;
return pe(()=>{c!==i&&l(c)}),c.map(d=>a(zv,{background:qc.get(d),shown:d===s},d))}o($v,"BackgroundLayer");var cC=[{id:!0,label:"On"},{id:!1,label:"Off"}];function oa({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(oa,"row");function dt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...oa({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(dt,"choiceR\
ow");function sa({on:e,set:t,...n}){return dt({...n,choices:cC,current:e,choose:t})}o(sa,"toggleRow");function Ye({run:e,...t}){return{...oa(t),open:e??null}}o(Ye,"actionRow");function to({screen:e,...t}){
return{...oa(t),screen:e}}o(to,"screenRow");function bn(e){return oa(e)}o(bn,"infoRow");function $s({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?dt(
{...c,choices:s,current:i,choose:l}):{};return{...oa(c),title:n,picked:e,pick:t,verb:r,change:d}}o($s,"itemRow");function xn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Be(),d=i?.[t],p=o(async u=>{let f=await De($f,{key:t,value:u}).catch(h=>({ok:!1,error:He(h,"change this sett\
ing")}));if(!f?.ok){I.notify({kind:"error",message:f?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...f.settings}),c.invalidateQueries({queryKey:En})},"set");return r?
sa({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?bn({id:t,label:n,gap:s}):sa({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(xn,"useHermesSetting");function dC(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(dC,"shown");function pC({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[_s[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(pC,"action");function uC({studio:e}){let t=xn({studio:e,setting:"hardware_enabled",label:Is.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>Ye({id:s.id,label:Is[s.id],...dC(s),run:pC({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(uC,"useSetupRows");var qv={
title:"Set up",useRows:uC};function fC({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[xn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),to({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:qv})]}}o(fC,"useChromaticRows");var Hv={id:"chromatic",label:"Chromatic",useRows:fC};function mC({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=ds(e),l=r.flatMap(c=>c.models.map(d=>$s({id:`${c.slug}:${d}`,label:as(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(mC,"useModelRows");var Yv={title:"Model",useRows:mC};var hC=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function gC(e){let t=Mr(e)?[]:Pr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Tr("")},...t]}o(gC,"efforts");function bC({ctx:e,studio:t}){
let[n,r]=Tl(),s=ds(e),i=xn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[dt({id:"start",label:"Start with",choices:hC,current:n,choose:r}),to({id:"mod\
el",label:"Model",value:s.pick.model?as(s.pick.model):"",screen:Yv}),s.effortOpen?dt({id:"effort",label:"Effort",choices:gC(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):bn({id:"effor\
t",label:"Effort"}),s.fastOffered&&sa({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(bC,"useGameRows");var Qv={id:"game",label:"Game",useRows:bC};function xC({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[xn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),xn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(xC,"useLabsRows");var Vv={id:"labs",label:"Labs",useRows:xC};function yC({ctx:e}){let[t,n]=$c(e);return{rows:[dt({id:"background",label:"Background",choices:Wc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(Wv,{id:t},t)})}}o(yC,"useLookRows");var Jv={id:"look",label:"Look",useRows:yC};var wC=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],vC=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],AC=_n.map(e=>({id:e,label:ys(e)}));async function kC(e){let t=await lt(Yf).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){I.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Fr(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(kC,"openSkinsFolder");function SC({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(SC,"SkinArt");function EC({ctx:e,studio:t}){let[n,r]=ws(e),s=he({queryKey:[z,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(Qn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=Kl(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[dt({id:"view",label:"View",choices:wC,current:n.view,choose:o(d=>r({view:d}),"choose")}),dt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),dt({id:"scale",label:"Scale",choices:AC,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),dt({id:"panel",label:"Playtest panel",choices:vC,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),Ye({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{kC(e)},"run")})],beside:a(SC,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(EC,"usePlayerRows");var Xv={id:"player",label:"Player",useRows:EC};function qs({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=G(null);D(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?m("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(qs,"OptionsDialog");function Zv({request:e,ready:t}){let[n,r]=C("");return D(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(Zv,"useImageProvider");function Hs(e){D(()=>{e&&I.notify({kind:"error",message:e})},[e])}o(Hs,"useNotifyError");var Hc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function KC(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>I.navigate(fa),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Fn(t))return Ye({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=Hc.find(d=>d.id===n.routes[t.id])??Hc[0];return $s(
{...l,value:c.label,verb:c.label,choose:c===Hc[0]?s:i,choices:Hc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?Ye({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?Ye({...l,value:"Sign in",run:i}):Ye(l)}o(KC,"otherRow");function NC({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:Zl(l)}));return[bn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),dt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(NC,"chosenRows");function CC({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(qs,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(Xl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(CC,"KeyDialog");function BC(){let e=Xr({checks:!1}),[t,n]=C({}),r=G(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=ec(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(f=>({...f,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Hs(e.error||l.error),
l.rows?{rows:[...NC(l),...l.others.map((p,u)=>KC(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(CC,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?Ye({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):bn({id:"finding",label:"Finding image providers…"})]}}o(BC,"useImagesRows");var e1={title:"Images",useRows:BC};function RC(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return $s({id:t.provider,label:t.label,value:r?`Added · ${Jp(n)}`:Jp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(RC,"providerRow");function MC(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return dt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(MC,"\
modelRow");function PC(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&Ye({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),Ye({id:"import",label:nc(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&Ye({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(PC,"act\
ionRows");function TC({back:e}){let t=Xr({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=rc({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return Hs(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>RC(s,i)),s.opts.length>0&&MC(s),...PC(s)]}:{rows:[t.error||s.error?Ye({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):bn({id:"find\
ing",label:"Finding providers…"})]}}o(TC,"useProvidersRows");var t1={title:"Providers",useRows:TC};var _C=["loading","choose","confirm"];function IC({reset:e}){let t=o(()=>Fc(e)&&e.run(),"go");return a(qs,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!Fc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(IC,"TypeReset");
function DC({studio:e,back:t}){let{reset:n}=e,r=G(n),s=G(!1);return r.current=n,D(()=>(n.phase==="closed"&&n.open(),()=>_C.includes(r.current.phase)&&r.current.close()),[]),D(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>dt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Gu,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),Ye({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Ye({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(IC,{reset:n})}}o(DC,"useResetRows");var n1={title:"Reset",useRows:DC};function OC({removal:e}){return a(qs,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:nu})})}o(OC,"RemoveDialog");function GC({studio:e}){let t=Xr({checks:!1}),n=G(null),r=ru({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=Zv({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,f)=>()=>!t.busy&&void t.act(()=>t.request(u,{},f)),"run");return Hs(
t.error),{rows:[xn({studio:e,setting:"auto_update",label:"Auto update"}),bn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&to({id:"providers",label:"Model providers",gap:!0,screen:t1}),
l&&to({id:"images",label:"Image generation",value:c,screen:e1}),Ye({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),Gs(s)&&Ye({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&Ye({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),to({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:n1})],dialog:r.state==="confirm"&&a(OC,{removal:r})}}o(GC,"useStudioRows");var r1={id:"studio",label:"Studio",
useRows:GC};var o1=[Qv,Xv,Jv,Hv,r1,Vv];var FC=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function i1(e,t=!1,n=!1){return FC.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(i1,"footHints");function LC({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(LC,"Value");var s1=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function a1({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=G(
null);return pe(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:s1(["Enter"," "]),onKeyUp:c===
t?void 0:s1([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(LC,{row:l})]},l.id)])})}o(a1,"OptionRows");var Yc=-1;function jC(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(jC,"nextTab");function UC({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:f,onRun:h,onHover:g,onLeave:b}){let{rows:y,beside:x,below:A,dialog:w,start:k=0}=e.useRows({ctx:t,studio:n,back:u}),N=y.filter(Boolean).map((E,M)=>{let _=E.screen?()=>f(E.screen):E.open,P=E.change&&
(T=>{R(M),E.change(T)});return{...E,change:P,open:_&&(()=>{R(M),_(),h()})}}),v=p?s:s==null?k:Math.max(0,N.findIndex(E=>E.id===s)),K=N[v],R=o(E=>{i(p?E:N[E]?.id),c(!0)},"point"),B=o(E=>Math.max(p?Yc:0,
Math.min(N.length-1,v+E)),"next"),S=o(E=>B(E)!==v&&R(B(E)),"move");return d.current=(E,M)=>{if(E==="Escape")u();else if(l)if(E==="ArrowUp")S(-1);else if(E==="ArrowDown")S(1);else if(E==="ArrowLeft"||E===
"ArrowRight"){let _=E==="ArrowLeft"?-1:1;v===Yc?p(_):K?.change?.(_)}else if(E==="Enter"&&M)(K?.pick??K?.open)?.();else return!1;else return E==="ArrowUp"||E==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,m("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(a1,{at:l?v:null,onHover:o((E,M)=>{R(E),g(M)},"onHover"),onLeave:o(
E=>{c(!1),b(E)},"onLeave"),onPoint:R,rows:N}),x&&a("div",{className:"cs-opt-aside",children:x}),A]}),a("div",{className:"cs-opt-foot",children:i1(N,!!p,!l).map(([E,M])=>m("span",{children:[a("kbd",{children:E}),
M]},M))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(E=>E.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(UC,"OptionsBody");function zC({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(zC,"Title");function l1({ctx:e,studio:t,
onClose:n,tabs:r=o1}){let[s,i]=C(r[0].id),[l,c]=C(0),[{screens:d,lit:p},u]=C({screens:[],lit:!1}),f=G(null),h=G(null),g=G(!1),b=G(!1),y=G(null),x=r.find(S=>S.id===s),A=d.at(-1);D(()=>f.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((S,E)=>{i(S),c(E),k(!1)},"pick"),k=o(S=>u(E=>({...E,lit:S})),"setLit"),N=o(S=>u(E=>({...E,screens:S(E.screens)})),"setScreens"),v=o(S=>{let E=!g.current;u(M=>{let _=S(
M.screens);return _===M.screens?M:{screens:_,lit:E}})},"turn"),K=o(S=>{w(S,Yc),f.current?.focus?.({preventScroll:!0})},"switchTab"),R=A?{at:A.at,onBack:o(()=>v(S=>S.at(-1)?.key===A.key?S.slice(0,-1):S),
"onBack"),setAt:o(S=>N(E=>[...E.slice(0,-1),{...E.at(-1),at:S}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(S=>K(jC(r,s,S)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:m("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(S=>{g.current=S.detail>0},"onClickCapture"),onFocus:o(S=>{y.current=b.current?S.target:null},"onFocus"),onKeyDown:o(S=>{g.current=!1,b.current=
!1,!(S.metaKey||S.ctrlKey||S.altKey||S.shiftKey)&&h.current?.(S.key,S.target===S.currentTarget)&&(k(!0),S.preventDefault(),S.stopPropagation(),S.key.startsWith("Arrow")&&f.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:f,tabIndex:-1,children:[a(zC,{screens:d}),a(UC,{...R,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===Yc?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(S=>a("button",{"aria-selected":S.id===s,onClick:o(()=>w(S.id,0),"onClick"),role:"tab",type:"button",children:S.label},S.id))}),ctx:e,
keys:h,lit:p,onHover:o(S=>{let E=f.current?.querySelector("button:focus");E&&!S.contains(E)&&f.current.focus({preventScroll:!0})},"onHover"),onLeave:o(S=>{let E=S.ownerDocument.activeElement;E===y.current&&
S.contains(E)&&f.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>f.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(S=>v(E=>[...E,{...S,at:null,key:Symbol(S.title)}]),"onOpen"),setLit:k,
studio:t},A?d.map(S=>S.title).join("/"):s)]})})}o(l1,"OptionsMenu");function WC(e,t){let n=je(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(WC,"storedTab");function $C({page:e,shell:t}){let[n,r]=C(()=>WC(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Ae(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o($C,"TabbedPage");function c1({page:e,shell:t}){return Array.isArray(e.tabs)?a($C,{page:e,shell:t}):a(e.Page,{shell:t})}
o(c1,"PageView");function d1({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Be();D(()=>Yo("games.removed",l=>{let c={queryKey:[z,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[z,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(d1,"useRemovedGames");var qC=[["new","New"],["fixed","Fixed"]];function HC({release:e,dated:t}){let n=qC.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(HC,
"Release");function ia({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(HC,{dated:t.length>1,release:n},n.version))}):null}o(
ia,"ReleaseNotes");function jn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,a(L,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(L,{name:"close",size:16})}):null]})}o(jn,"UpdateHead");var Un=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),br=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function aa({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(L,{name:"clock",size:13}),e]}):null}o(aa,"WaitLine");function Qc({
update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Qc,"UpdateButton");function p1({update:e}){let t=G(null),{card:n,later:r}=e,s=G(r);return s.current=r,D(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(jn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(ia,{releases:e.notes},"n"),a(aa,{text:e.blocked},"w"),a(Un,{children:[a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(br,{},"fill"),a(Qc,{update:e},"go")]},"f")]})}):
null}o(p1,"UpdateCard");function YC({step:e,waiting:t}){let n=t?.length?$l.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):$l;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(L,{name:"check",size:13}):s===e?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(YC,"Steps");function QC({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(QC,"Findings");var Vc=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function VC(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(jn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/$l.length*100}%`}})},"bar"),a(YC,{step:e.step,waiting:e.waiting},"s"),a(Un,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(jn,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[Vc(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(QC,{review:e.review},"f"):null]},"b"),a(Un,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(br,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(jn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Vc(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Un,{children:[r,a(br,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(jn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Vc(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(aa,{text:e.blocked},"w"),a(Un,{children:[r,a(br,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(jn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Vc(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Un,{children:[a(br,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(jn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(ia,{releases:e.
installedNotes},"n"),a(Un,{children:[m("span",{className:"cs-upd-ok",children:[a(L,{name:"check",size:13}),"Ready to use"]},"ok"),a(br,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(jn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(ia,{releases:e.notes},"n"),e.notes.length?null:m(j,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(L,{name:"link-external",size:12})]},"new"),a(aa,{text:e.blocked},"w"),a(Un,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(br,{},"fill"),a(Qc,{update:e},"go")]},"f")]}}o(VC,"content");var JC='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function u1({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=G(null),c=t&&!(n==="idle"&&!e.ready);return D(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(JC)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(f=>{if(f.key!=="Tab")return;let h=p();if(!h.length){f.preventDefault();return}let g=h.indexOf(document.activeElement),b=f.shiftKey?
g<=0?h.length-1:g-1:g===-1||g===h.length-1?0:g+1;f.preventDefault(),h[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),D(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:VC(e,s?i:null)})}):null}o(u1,"UpdateDialog");function f1({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let f=G(null),[h,g]=C(0);return D(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||f.current===r||(f.current=r,l.current=!0,an(!0),(async()=>{let b=null;try{if(await p()){f.current=null;return}b=[z,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[z]:null}catch{f.current=null}finally{l.current=!1,an(!1),g(y=>y+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),h}o(f1,"useMaintenance");function m1(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(m1,"parts");function h1(e,t){let[n,r]=[m1(e),m1(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(h1,"isNewer");function Lu(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>h1(r.version,t)&&(!n||!h1(r.version,n)))}o(Lu,"releasesBetween");var Jc=30*6e4,XC=15*6e4,ZC=5e3,eB=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),g1="updateLater";function ju(e){let t=je(e,hn);return t&&typeof t=="\
object"?t:null}o(ju,"pendingUpdate");function tB(e){let t=je(e,Jr);return t&&Ae(e,Jr,null),t&&Date.now()-Number(t.at??0)<XC?t:null}o(tB,"takeMarker");function nB(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(nB,"queuedSentence");var Uu={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function b1({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Be(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,f=he({queryKey:[z,"plugin-update",p],queryFn:o(async()=>{let $=await Qp(
d);return $?{target:$,row:b0(await nn($,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:Jc,staleTime:Jc/2,refetchOnWindowFocus:!1,retry:!1}),h=he(
{queryKey:[z,"releases"],queryFn:o(async()=>(await Ft(qf,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:Jc,staleTime:Jc/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=C(()=>{let $=tB(e);if($)return{
phase:$.restart?"restart":"done",step:0,announce:!!$.restart,restartFor:"hermes",from:$.from??null};let ne=ju(e);return ne?{phase:"partial",step:0,error:ne.error??null}:{phase:"idle",step:0}}),[y,x]=C(
()=>g.phase==="done"),[A,w]=C(()=>je(e,g1)),k=!!t.data?.restart_needed,N=G(!1),v=G({tried:!1,after:-1}),K=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);D(()=>{g.announce&&I.notify({kind:"\
warning",message:`hermretro was updated. ${Uu.hermes} to finish loading it.`})},[]);let R=f.data?.row??null,B=f.data?.target??null,S=h.data?.ok?h.data.releases:[],E=Lu(S,u),M=E[0]?.version??null,_=!!B&&
(R?.update_available===!0||E.length>0&&!!R&&!R.pinned_sha),P=R?.update_target??null,T=!!(A&&(M&&A.version===M||P&&A.target===P||!M&&!P&&A.version===null)),F=n&&k&&!!d&&!d.linked,O=he({queryKey:[z,"upd\
ate-busy"],queryFn:o(async()=>gn(await ql(K)),"queryFn"),enabled:n&&(_&&g.phase==="idle"||g.phase==="partial"||F),refetchInterval:ZC,retry:!1}),W=g.raced&&(O.dataUpdatedAt??0)>g.racedAt,U=!W&&g.raced||
(Array.isArray(O.data)?O.data:[]);D(()=>{W&&b($=>({...$,raced:void 0,racedAt:void 0}))},[W]);let Q=o($=>r?eB($):s||(U.length?Ds(U,$):null),"blockedFor"),q=Q("update"),ie=f1({maintain:l,running:n,ready:_,
revision:P??M,blocked:q,busy:N,phase:g.phase,enabled:!k&&t.data?.auto_update&&!d?.linked&&!R?.pinned_sha&&Array.isArray(O.data),sampledAt:O.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),J=o(()=>{
let $={version:M,target:P};w($),Ae(e,g1,$)},"later"),H=o(async($={})=>{if(N.current||!B)return;if(x(!0),q){s||b(fe=>({...fe,queued:$}));return}N.current=!0,an(!0),b({phase:"updating",step:0});let ne=!!ju(
e),re;try{let fe=null;try{fe=await ql(K)}catch(_e){re={kind:"failed",error:`Could not reach the hermretro profile (${String(_e?.message??_e)})`}}re??=await Yl({install:B,studio:fe,options:$,resume:ne,
busy:o(()=>gn(fe),"busy"),confirmInstallIdle:i,onStep:o(_e=>b(Qe=>({...Qe,step:_e})),"onStep"),onWaiting:o(_e=>b(Qe=>({...Qe,waiting:_e})),"onWaiting"),installed:o(()=>Ae(e,hn,{at:Date.now(),error:null}),
"installed"),refused:o(()=>Ae(e,hn,null),"refused"),remember:o(_e=>{Ae(e,hn,null),Ae(e,Jr,{..._e,from:u})},"remember")})}finally{N.current=!1,an(!1)}c.invalidateQueries({queryKey:[z]}),re.kind==="part\
ial"||ju(e)&&["failed","blocked"].includes(re.kind)?(Ae(e,hn,{at:Date.now(),error:re.error??null}),b({phase:"partial",step:0,error:re.error??null})):re.kind==="updated"?b({phase:re.restart||!re.pageRefreshed?
"restart":"done",step:2,restartFor:re.restart?"hermes":"app",from:u}):re.kind==="current"?(b({phase:"idle",step:0}),x(!1),J(),I.notify({kind:"success",message:"hermretro is already up to date."})):re.
kind==="busy"?b(fe=>({phase:ne?"partial":"idle",step:0,error:ne?fe.error??null:null,queued:ne?!1:$,raced:re.chats,racedAt:O.dataUpdatedAt??0})):re.kind==="review"?b({phase:"review",step:0,review:re}):
b({phase:"failed",step:0,error:re.error})},"start"),ee=o(async()=>{if(N.current)return;N.current=!0,an(!0),b({phase:"updating",step:1});let $;try{let ne=null;try{let Se=Re();ne=await ql(K)??{...Se.discovery.
selection,owner:Se}}catch(Se){$={kind:"failed",error:`Could not reach the hermretro profile (${String(Se?.message??Se)})`}}let re=await Qp(d);!$&&!re&&p&&p!==ye&&($={kind:"failed",error:`Could not rea\
ch the ${p} profile, where hermretro is installed`}),$??=await Ql({install:re,studio:ne,busy:o(()=>gn(ne),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Ae(e,Jr,{result:"updated",restart:!1,at:Date.now(),
from:u}),"loadedNow")})}finally{N.current=!1,an(!1)}($.kind!=="reloaded"||!$.pageRefreshed)&&Ae(e,Jr,null),$.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):$.kind==="fa\
iled"?b({phase:"partial",step:0,error:$.error,reloadOnly:!0}):b({phase:$.kind==="reloaded"&&$.pageRefreshed?"done":"restart",step:2,restartFor:$.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries(
{queryKey:[z]})},"reload"),be=F&&["idle","failed"].includes(g.phase)&&Array.isArray(O.data)&&(O.dataUpdatedAt??0)>v.current.after&&!Q("reload");D(()=>{k||(v.current={tried:!1,after:-1})},[k]),D(()=>{be&&
!v.current.tried&&!N.current&&(v.current={...v.current,tried:!0},ee())},[be,ie]),D(()=>{g.queued&&g.phase==="idle"&&!q&&!N.current&&H(g.queued)},[g.queued,g.phase,q]);let le=g.phase,Pe=o(()=>b($=>$.phase===
"done"?{phase:"idle",step:0}:$),"finished");return{visible:le!=="idle"||_,ready:_,card:_&&le==="idle"&&!g.queued&&!y&&!T,checked:!!R,linked:!!d?.linked,phase:le,step:g.step,blocked:g.queued&&q&&!s?nB(
U,r):q,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:M,notes:E,installedNotes:g.from?Lu(S,g.from,u):S.filter($=>$.version===u),restartAdvice:Uu[g.
restartFor]??Uu.hermes,open:y,setOpen:o($=>{x($),$||Pe()},"setOpen"),start:o(()=>{H()},"start"),finish:o(()=>{g.reloadOnly?ee():H()},"finish"),agree:o(()=>{H(g.review?.retry??{})},"agree"),cancel:o(()=>{
b({phase:"idle",step:0}),x(!1)},"cancel"),later:J,whatsNew:o(()=>{e.os?.openExternal?.(us.releases)},"whatsNew"),openPlugins:o(()=>I.navigate(Wo),"openPlugins")}}o(b1,"usePluginUpdate");var rB=["failed","running","done"];function x1({reset:e}){return rB.includes(e.phase)&&[a("style",{children:Oc},"style"),a(Lc,{reset:e},"dialog")]}o(x1,"ResetRun");function zu(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Nl():null}}o(zu,"pageVisit");function y1({ctx:e}){let[t,n]=C({fast:!0,pollDoctor:!1}),
r=Zp(),s=cm({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(Ni.Provider,{value:s.backend==="ok",children:a(ka.Provider,{value:s.canOpenPlayer,children:a(oB,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(y1,"StudioPage");function oB({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Be(),[i,l]=Fi(e),[{page:c,buildSelection:d,buildPending:p,buildPlayer:u,visit:f},h]=C(()=>{let te=je(e,"pa\
ge","build");return zu(hv(te)?te:"build",0)}),g=ge(te=>{h(Le=>Le.page==="build"&&Le.visit===f?te(Le):Le)},[f]),b=ge(te=>{g(Le=>Le.buildSelection===te?Le:{...Le,buildSelection:te})},[g]),y=o(te=>{g(Le=>({
...Le,buildPending:te(Le.buildPending)}))},"changeBuildPending"),{backend:x,canOpenPlayer:A,doctor:w,gateway:k,isCurrentGateway:N,status:v,statusKey:K}=t,R=v.isFetching||w.isFetching,B=x==="ok",S=Li({
backend:x,doctor:w,memory:i,status:v}),E=B?v.data.via_profile??null:null;B&&(at().ambientStudio=!E&&!!v.data.profile?.is_studio);let M=G(null);(M.current===null||v.data&&!v.isFetching)&&(M.current=pv(
v.data));let _=gv(M.current),P=_.find(te=>te.id===c)??_[0],T=P.id;B&&T!==c&&h(te=>te.page===c?zu(T,te.visit+1):te);let F=!!v.data?.hardware_enabled,O=B&&(!!w.data||w.isError),W=r.state!=="ready"&&!r.reconciling,
U=S.find(te=>te.id==="toolchain"),Q=B&&U?.state==="todo",q=r.state==="ready"&&B,ie=qp({ctx:e,enabled:q,polling:q&&Q}),J=ie.data?.install?.state??null,H=!!ie.data?.install?.elsewhere,ee=b1({ctx:e,installing:ie.
starting||ie.busy,installError:ie.updateBlock,confirmInstallIdle:ie.confirmIdle,maintain:r.request,running:q,status:v}),be=xo(B?lt:null),le=G(H),Pe=ie.data?.install?.finished_at??null,$=q&&J==="done"?
`${ie.data?.install?.run_id??""}@${Pe??""}`:null,ne=G(null),re=G({fetching:!1,at:0,answerAt:0});D(()=>{let te=re.current;w.isFetching&&!te.fetching?te.at=Date.now():!w.isFetching&&te.fetching&&(te.answerAt=
te.at),te.fetching=!!w.isFetching},[w.isFetching]),D(()=>{let te=le.current;le.current=H,q&&te&&!H&&w.refetch?.()},[H,q]),D(()=>{if(!$||ne.current===$)return;let te=Number(Pe)*1e3||0,Le=re.current,wr=Le.
answerAt||Math.max(w.dataUpdatedAt??0,w.errorUpdatedAt??0),oo=w.isFetching?Le.at>=te:!!(w.data||w.isError)&&wr>=te;ne.current=$,(!te||!oo)&&w.refetch?.()},[$,w.isFetching]),D(()=>{let te=U&&U.state!==
"done"&&U.state!=="checking",Le={fast:!!te,pollDoctor:!!te&&H};n(wr=>wr.fast===Le.fast&&wr.pollDoctor===Le.pollDoctor?wr:Le)},[U?.state,H]);let Se=o((te,Le=null)=>{if(!_.some(oo=>oo.id===te))return;let wr=o(
()=>{h(oo=>te===oo.page&&Le===null?oo:zu(te,oo.visit+1,Le)),Ae(e,"page",te)},"visitPage");u&&(te!==c||Le!==null)?u.leave(wr):wr()},"go"),fe=G(Se);fe.current=Se,D(()=>dm((te,Le)=>fe.current(te,Le)),[]),
D(()=>{r.state==="arrival"&&fe.current("build","new")},[r.state]);let _e=o(()=>Rv(s,v,N),"refresh"),Qe=o(()=>{l({hardwareWanted:!0}),I.navigate(zo)},"setUpDevice"),{liveOwner:Ne,pageLive:Ce,frameRef:ke,
buildFrame:me,playerTarget:pt,gamesProfile:qe,metadataScope:Bt,readMetadata:Rt,retainingEmulator:Mt,retainingBuild:rn,actionsReady:Me,canUseBackend:ze,canHandoff:no,canMovePlayer:yn}=Iv({backend:x,canOpenPlayer:A,
status:v,page:T,buildPlayer:u}),st=T==="emulator",[Pt,zn]=C(!1),Oo=String(Z(wa).id),on=jc(e),Yt=Hp({canUseBackend:ze,ready:Me,scope:Bt,onSignedIn:_e}),Wn=eu(e,tu,Ea(v.data?.doctorTarget?.route??null,A)),
[Ze,wn]=C(()=>({id:Tv(e),reload:0})),[$n,gt]=C(!1),[vn,Tt]=C(null),[qn,xr]=C(!1),ro=!!(Ze.id&&Ze.id!==wt),oe=Me&&ro,it=he({queryKey:[z,"gameBuildStatus",qe,Ze.id,Bt],queryFn:o(te=>Rt(te,Le=>ac(Le,Ze.id)),
"queryFn"),enabled:oe,refetchInterval:oe&&st&&Ce?5e3:!1,refetchOnWindowFocus:st&&Ce,retry:!1}),Wt=it.data?.game,{games:Ys,shelf:X,demo:ve,gameList:Te,catalogPick:Ie,seedPlay:et}=Cv({enabled:Me,showingGames:T===
"games",usingShelf:T==="games"||T==="build"||Pt,gamesProfile:qe,metadataScope:Bt,readMetadata:Rt,selectedId:Ze.id});d1({emulator:Mt?Ze.id:null,inline:rn?me:null,refetchBuild:it.refetch,refetchShelf:Ys.
refetch,isCurrentGateway:N});let An=X.isError?He(X.error,"list your games"):null,Go=Te.find(te=>te.id===Ze.id),sn=it.data?.code==="NO_GAME"&&!it.isFetching&&!it.isError,Fo=ro&&(B||Mt)&&sn,la=Fo||Ze.id===
wt||!Ze.id?ve:Wt?{...Ie??Go,...Wt}:Ie??Go??null,_t=_v({frameRef:Ce?ke:null,target:pt,profile:qe,selection:Ze,game:la}),Wu=_t?null:it.isError?He(it.error,"read the game build"):An;D(()=>{Fo&&(wn(te=>({
id:null,reload:te.reload})),Ae(e,zc,null))},[Fo,Ze.id]),D(()=>{st&&_t&&gt(!0)},[st,_t?.id]),D(()=>{st&&B&&Ne===null&&Vt("page")},[st,B,Ne]),D(()=>()=>Nn("page"),[]);let{player:yr,opened:w1}=bs({id:_t?.
id??null,reload:Ze.reload,game:Wt,queryFn:Sa(_t?.id,()=>!!la&&A()),enabled:(B||Mt)&&$n&&!!_t&&Ce,canRequest:Me&&!!la,target:pt}),$u=G(null),Xc=ms(it.isError?null:Wt,yr.data),v1=!!(Ce&&Xc&&vn!==Xc),Zc=B&&
!W&&($n||st),Qs=(Zc||Mt)&&Ce&&_t&&yr.data?.url&&!yr.isError&&!yr.data.error?`${w1}:${yr.data.url}`:null,ca=!!(Zc||Qs)&&Ce&&st,qu=rn||!B&&ca,Lo=kr({ctx:e,frameKey:Qs,frameRef:ke,onAnnotate:o(te=>vl(e,_t,
te,ze),"onAnnotate"),visible:ca&&!Pt}),A1=o(()=>Al(e,_t,Lo.snap,ze),"ask"),ed=it.isError?null:Wt,Hu=Kl(ed,Me&&st&&Ce),k1=Me&&st&&Ce&&ed?.id===_t?.id&&Hu&&!Hu.thumb?ed?.id:null,S1=ca&&Lo.frame.ready&&!Lo.
frame.paused,E1=Pv({ctx:e,frameKey:Qs,frameRef:ke,gameId:k1,playing:S1,snap:Lo.snap,canUseBackend:ze}),td={ctx:e,page:T,go:Se,refresh:_e,refreshing:R,backend:x,doctor:w,gateway:k,status:v,viaProfile:E,
install:ie,pluginUpdate:ee,hardwareOn:F,setUpDevice:Qe,buildSelection:d,buildPending:p,buildPlayer:u,retainingBuild:rn,changeBuildPending:y,selectBuild:b,games:X,gameList:Te,libraryError:An,gamesChanged:o(
()=>{s.invalidateQueries({queryKey:[z,"games"]})},"gamesChanged"),play:o(te=>{Qo("page",()=>{et(te),wn(Le=>({id:te,reload:Le.reload+1})),Ae(e,zc,te)}),Se("emulator")},"play"),player:{game:_t,gameError:Wu,
query:yr,focused:Lo.focused,rebuilt:v1,capturesOpen:qn,ask:A1,fullScreen:o(()=>{$u.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>Tt(Xc),"later"),reload:o(()=>wn(te=>({id:_t.
id,reload:te.reload+1})),"reload"),refresh:o(()=>{_e(),wn(te=>({id:te.id,reload:te.reload+1}))},"refresh"),toggleCaptures:o(()=>xr(te=>!te),"toggleCaptures")}},nd=!W&&(B||qu),Yu=B?null:a(Lv,{backend:x,
gateway:k,onRefresh:_e,refreshing:R,status:v},"off"),K1=nd?a(gs.Provider,{value:{key:pt,actionsReady:Me,canUseBackend:ze},children:a(c1,{page:P,shell:td},T)},"page"):W?a(Xp,{flow:r},"first-run"):Yu,rd=W?
"cs-fr-pad":nd?P.pad??null:null,Qu=B&&O&&!W?S.find(te=>!te.hardware&&!te.complete):null,N1=nd&&P.OverPlayer?a(P.OverPlayer,{shell:td},"over"):null,Vu=Zc||Qs?Ce?a(Ur,{ctx:e,frameKey:Qs,frameRef:ke,game:_t,
gameError:Wu,onLoad:E1,player:yr,ready:Lo.frame.ready,stageRef:$u,visible:ca,over:N1},"player"):st?a(hs,{onBring:o(()=>Vt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(
tf,{className:"h-full",style:{height:"100%"},children:m("div",{className:"cs-page","data-page":T,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?
"hidden":void 0,"--cs-hermes":`url("${Nv.hermes}")`,"--cs-cart":be?`url("${be.cart}")`:void 0},children:[a(wc,{},"style"),!W&&a(p1,{update:ee},"update-card"),!W&&a(u1,{update:ee},"update-dialog"),a(x1,
{reset:on},"reset-run"),W?null:a(Fv,{nav:{page:T,playing:!!(Vu&&_t&&yr.data?.url)},onGo:o(te=>{zn(!1),Se(te)},"onGo"),onRefresh:_e,options:{open:Pt,toggle:o(()=>zn(te=>!te),"toggle")},pages:_,update:ee,
viaProfile:E},"nav"),m("div",{className:["cs-pad",rd,!W&&Pt?"cs-opt-open":null].filter(Boolean).join(" "),children:[a($v,{ctx:e},"background"),!W&&Pt?a(l1,{ctx:e,onClose:o(()=>zn(!1),"onClose"),studio:{
games:Te,read:Rt,ready:Me,scope:Bt,status:v.data,statusKey:K,steps:S,updateSetup:l,deviceSoftware:Wn,reset:on}},Oo):null,Qu?a(Yp,{step:Qu,profile:v.data?.profile,signIn:Yt},"repair"):null,K1,W?null:Vu,
!W&&rd&&no&&la&&P.BelowPlayer?a(P.BelowPlayer,{shell:td,canMovePlayer:yn},"side"):null,!W&&qu?Yu:null,rd?null:a(fg,{ctx:e},"foot")]},"pad")]})})}o(oB,"StudioContents");var Bne={id:z,name:"hermretro",register(e){lm(e),bv(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(Ev,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Zu,data:{
path:Uo},render:o(()=>a(y1,{ctx:e}),"render")},{id:"nav",area:rf,order:60,data:{codicon:"game",label:"HermRetro",path:Uo}},{id:"open",area:Xu,data:{id:`${z}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>I.navigate(Uo),"run")}}])}};export{Bne as default};
