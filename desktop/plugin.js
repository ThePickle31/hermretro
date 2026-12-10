/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Embeds provider logos (page/shared/art/providers/): each belongs to its company, is used only to name its
 * provider and is not covered by the MIT licence; its source is beside it in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 e3fd822365eac68c590ea62e026b5f1858273bfc60953a5c1cb4312397216cb8
 * body: sha256 03472389bfd7542472c26dc4c3371d67927c3fee0de7afa91a939b9ac786b522
 */
var pw=Object.defineProperty;var o=(e,t)=>pw(e,"name",{value:t,configurable:!0});import{atom as ye,Button as q,Codicon as z,CopyButton as ki,Dialog as St,DialogContent as Kt,DialogFooter as Nt,DialogHeader as ct,DialogTitle as dt,host as D,Input as Ei,ListRow as tu,MessageTextContent as hs,
PALETTE_AREA as nu,randomUuid as Gr,ROUTES_AREA as ru,SandboxedFrame as ou,ScrollArea as su,SegmentedControl as iu,SIDEBAR_NAV_AREA as au,Tip as pt,useQuery as Ae,useQueryClient as Pe,useTheme as lu,useValue as oe}from"@hermes/plugin-sdk";
import{createContext as Ut,memo as or,useCallback as we,useContext as qe,useEffect as U,useId as wo,useLayoutEffect as he,useMemo as le,useRef as F,useState as M,useSyncExternalStore as cu}from"react";
import{jsx as a,jsxs as m}from"react/jsx-runtime";var j="hermretro",vo="/hermretro",ht="demo",Si={id:ht,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ee="hermretro",du=`hermes plugins enable ${j}`,gs=`/settings?tab=plugins&agent=${j}&profi\
le=${Ee}`,pu="/settings?tab=providers",ko=`/capabilities?tab=plugins&plugin=${j}`,ne="HermRetro";var pe=Object.freeze({asset:`plugin.${j}.asset`,asset_info:`plugin.${j}.asset_info`,asset_restore:`plugin.${j}.asset_restore`,assets:`plugin.${j}.assets`,benchmark:`plugin.${j}.benchmark`,benchmark_batch_delete:`\
plugin.${j}.benchmark_batch_delete`,benchmark_compare:`plugin.${j}.benchmark_compare`,benchmark_cover:`plugin.${j}.benchmark_cover`,benchmark_export:`plugin.${j}.benchmark_export`,benchmark_keep:`plug\
in.${j}.benchmark_keep`,benchmark_lineup_delete:`plugin.${j}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${j}.benchmark_lineup_save`,benchmark_play:`plugin.${j}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${j}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${j}.benchmark_prompt_save`,benchmark_rate:`plugin.${j}.benchmark_rate`,benchmark_run:`plugin.${j}.benchmark_run`,benchmark_run_start:`\
plugin.${j}.benchmark_run_start`,benchmark_run_stop:`plugin.${j}.benchmark_run_stop`,benchmark_runs:`plugin.${j}.benchmark_runs`,benchmark_setup_save:`plugin.${j}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${j}.benchmark_timeline`,benchmark_transcript:`plugin.${j}.benchmark_transcript`,build:`plugin.${j}.build`,build_restore:`plugin.${j}.build_restore`,builds:`plugin.${j}.builds`,capture_image:`p\
lugin.${j}.capture_image`,captures:`plugin.${j}.captures`,device_install:`plugin.${j}.device_install`,doctor:`plugin.${j}.doctor`,first_run:`plugin.${j}.first_run`,game_build_status:`plugin.${j}.game_\
build_status`,game_delete:`plugin.${j}.game_delete`,game_go_back:`plugin.${j}.game_go_back`,game_image:`plugin.${j}.game_image`,game_inspect:`plugin.${j}.game_inspect`,game_install:`plugin.${j}.game_i\
nstall`,game_jobs:`plugin.${j}.game_jobs`,game_thumb:`plugin.${j}.game_thumb`,game_update:`plugin.${j}.game_update`,game_updates:`plugin.${j}.game_updates`,games:`plugin.${j}.games`,install:`plugin.${j}\
.install`,player:`plugin.${j}.player`,presentations:`plugin.${j}.presentations`,releases:`plugin.${j}.releases`,remove_tools:`plugin.${j}.remove_tools`,reset:`plugin.${j}.reset`,reset_plan:`plugin.${j}\
.reset_plan`,status:`plugin.${j}.status`,studio_claude_sign_in:`plugin.${j}.studio_claude_sign_in`,studio_profile:`plugin.${j}.studio_profile`}),uu=pe.asset,mu=pe.asset_info,Ki=pe.asset_restore,fu=pe.
assets,hu=pe.benchmark,gu=pe.benchmark_batch_delete,bu=pe.benchmark_compare,xu=pe.benchmark_cover,yu=pe.benchmark_export,Au=pe.benchmark_keep,wu=pe.benchmark_lineup_delete,vu=pe.benchmark_lineup_save,
ku=pe.benchmark_play,Eu=pe.benchmark_prompt_delete,Su=pe.benchmark_prompt_save,Ku=pe.benchmark_rate,Nu=pe.benchmark_run,Ni=pe.benchmark_run_start,Cu=pe.benchmark_run_stop,Bu=pe.benchmark_runs,Ru=pe.benchmark_setup_save,
Mu=pe.benchmark_timeline,Yl=pe.benchmark_transcript,Pu=pe.build,Tu=pe.build_restore,Ou=pe.builds,Iu=pe.capture_image,Du=pe.captures,Gu=pe.device_install,bs=pe.doctor,Tn=pe.first_run,Uu=pe.game_build_status,
xs=pe.game_delete,qu=pe.game_go_back,zu=pe.game_image,Fu=pe.game_inspect,Wu=pe.game_install,ju=pe.game_jobs,Lu=pe.game_thumb,Vl=pe.game_update,Hu=pe.game_updates,Yu=pe.games,On=pe.install,Ur=pe.player,
Ci=pe.presentations,Vu=pe.releases,Bi=pe.remove_tools,Qu=pe.reset,Ql=pe.reset_plan,Ct=pe.status,lK=pe.studio_claude_sign_in,Ri=pe.studio_profile;var qr,Mi,qt=ye(0),Eo=new Map,In=new Map;function Xu(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Xu,"newDiscovery");function So(){try{return D.state.profile?.
get?.()??null}catch{return null}}o(So,"activeProfile");var Ko=o(()=>D.activeConnectionId?.()??D.state.connectionId?.get()??null,"ambientConnection");function Re(){let e=Ko(),t=So();if(qr?.connectionId!==
e||qr?.profile!==t){let n=qr,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?Eo.set(n.key,s):Eo.delete(n.key)}qr={connectionId:e,profile:t,
key:r,stamp:Symbol(),discovery:Xu(Eo.get(r))},n&&Mi?.(n)}return qr}o(Re,"routingVisit");function Zu(e,t){Mi=t;let n=D.state.connectionId?.listen?.(Re),r=D.state.profile?.listen?.(Re);e.onDispose?.(()=>{
n?.(),r?.();let s=qr;qr=void 0,Mi=void 0,Eo.clear();for(let{pending:i}of In.values())for(let l of i)l();In.clear(),s&&t(s)})}o(Zu,"watchRouting");var $e=o(()=>Re().discovery,"currentRouting");function Ju({
owner:e=Re(),rescan:t=!1}={}){if(e!==Re())return null;let{ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Xu(null,t?0:r,n),Mi?.(e),e.discovery}o(Ju,"forgetRoute");var Xl=o((e,t)=>JSON.stringify(
[e??"local",t]),"routeKey"),Pi=o((e,t)=>Xl(t?.connectionId??e.connectionId,Fe(t)??e.profile),"targetRouteKey"),Ti=o((e,t)=>(In.get(e)?.deletedAt??0)>t,"deletedAfter"),fn=o((e,t,n=0)=>!Ti(Pi(e,t),n),"r\
outeStillPresent");async function Zl(e,t,n={},r,s=qt.get()){let i=Pi(e,t),l=o(()=>!Ti(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=In.get(i)??{deletedAt:0,pending:new Set};In.set(
i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.add(p);let u;try{let h=t?D.requestProfile(t,Ct,n,r):D.request(Ct,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.
delete(p),!c.deletedAt&&!c.pending.size&&In.get(i)===c&&In.delete(i)}return{data:u,stillPresent:l,revision:s}}o(Zl,"readRouteStatus");function _u(e,t){let n=Re(),r=Xl(t?.connectionId??e.connectionId,Fe(
t)??Ee),s=In.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=qt.get()+1,In.set(r,s);let i=o((c,d)=>c?.route&&Xl(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Eo)i(d)&&Eo.delete(c);
let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of s.pending)c();qt.set(s.deletedAt)}o(_u,"forgetDeletedStudio");var mn=class extends Error{static{o(this,"S\
tudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function ot(){let{selection:e,ambientStudio:t}=$e();
return e?.profile===Ee?e:t||So()===Ee?{route:null,profile:null}:null}o(ot,"studioTarget");var $u=3e4;function Fe(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}o(Fe,"routeProfile");
async function uw(e,t){if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return[];let n=await D.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(s=>+(Fe(s)===Ee)*2+ +(!!e.
connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(uw,"profileRoutes");async function*em(e,t,n){let r=qt.get(),s=new Set;for(;t();){let i=qt.get(),l=await uw(
e,t),c=n?l.filter(d=>Fe(d)===Ee):l.filter(d=>(d?.profile??Fe(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;let p=Pi(e,d);if(!s.has(p)){
s.add(p);try{let{data:u,stillPresent:h}=await Zl(e,d,{},void 0,r),f=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&f&&(yield{data:u,route:d,profile:Fe(d),stillPresent:h,revision:r})}catch{}
if(n&&!Ti(p,r))return}}if(!c.some(d=>Ti(Pi(e,d),i)))return}}o(em,"probeRoutes");async function Jl(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,resume:o(()=>n??=Jl(e),"resume")}}o(
Jl,"nextCandidate");function tm(e,t){return Jl(em(e,t,!1))}o(tm,"findRoute");function nm(e,t){return Jl(em(e,t,!0))}o(nm,"readStudioRoute");var Di=Ut(()=>!0);function ce(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ce,"describeRequestError");var rm=ye(
null);function sm(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:So(),connectionId:Ko()}}o(sm,"backendTarget");async function _l(e,t,n,r,s=null,i=null){let l=sm(
s,i);return t===Ct?{...await Zl(e,s,n,r),profile:i,target:l}:{data:s?await D.requestProfile(s,t,n,r):await D.request(t,n,r),profile:i,target:l}}o(_l,"requestBackend");function Bt(e,t={},n){let r=Re(),
s=r.discovery;return im(r,s,()=>$e()===s,e,t,n)}o(Bt,"callBackend");function om(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(om,"keepFallbackProbe");async function mw(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<$u)return;t.scannedAt=Date.now(),om(t,tm(e,()=>$e()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
om(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(mw,"discoverFallback");async function im(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Ee)try{return await _l(e,r,s,i,l.route,l.profile)}catch(d){if(!ce(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await _l(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Ct&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ce(d).notLoaded||!n()||!t.selection?.route&&(await mw(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await _l(e,r,s,i,p.route,p.profile)}catch(u){throw ce(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(im,"callDiscoveredBackend");async function fw(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await im(e,t,n,Ct,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ee){
let p=t.adoption??={first:nm(e,()=>$e()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Ee&&(t.scan=null,t.selection={route:u.route,profile:Ee}),t.selection.route===u.route))return{data:{...u.data,via_profile:Ee,doctorTarget:sm(u.
route,Ee)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(fw,"fetchStatus");var sr=[j,"status"],
zr=[j,"doctor"],Oi;function $l(e,t){return!t?.doctorTarget||fn(e,t.doctorTarget.route,t.routeRevision)}o($l,"statusTargetPresent");function ec(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&
t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(ec,"statusMatchesSelection");function am(e){
Zu(e,n=>{Oi?.cancelQueries({queryKey:sr,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})});let t=qt.listen(()=>{Oi?.invalidateQueries({queryKey:sr,predicate:o(({queryKey:n,
state:r})=>!$l({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})});e.onDispose?.(()=>{t(),Oi=void 0})}o(am,"startBackend");function Ii({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Ii,"cancelQuery");async function hw(e,t,n){let r=Re();if(r.profile!==t||r.connectionId!==n)return Ii(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>$e()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await fw(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?{...d.data,routeVisit:r.stamp,routeRevision:d.revision}:d.data}return null}o(hw,"fetchStatusForQuery");async function ys(e,t,n){if(!t())return Ii(e),null;try{let r=await n();return t()?
r:null}finally{t()||Ii(e)}}o(ys,"fetchWhileCurrent");async function gw(e,t){if(e?.route)return D.requestProfile(e.route,bs,{},6e4);if(!e)throw new Error("The toolchain profile is unavailable.");return ys(
t,()=>e.profile===So()&&e.connectionId===Ko(),()=>D.request(bs,{},6e4))}o(gw,"fetchDoctor");function tc(e,t=So()){let n=e?.doctorTarget;return{queryKey:[...zr,n?.profile??e?.via_profile??e?.profile?.name??
t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>gw(n,r),"queryFn"),staleTime:o(r=>r.state.status==="success"&&r.state.data?.ok&&r.state.data.missing_required?.
length===0?6e4:0,"staleTime"),retry:!1}}o(tc,"doctorQueryOptions");function bw(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),"settled"),s=e.getQueryCache().findAll({queryKey:sr}).
filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(bw,"lastStatus");function lm({fast:e,pollDoctor:t,enabled:n=!0}){let r=Pe();
U(()=>{Oi=r},[r]);let s=oe(D.state.gateway);oe(D.state.connectionId??rm),oe(D.state.profile??rm),oe(qt);let i=Re(),{connectionId:l,profile:c}=i,d=oe(D.state.focusedSessionId),p=s==="open",u=o(()=>i===
Re(),"isCurrentGateway"),h=Ae({queryKey:[...sr,d??null,c,l],queryFn:o(k=>hw(k,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,placeholderData:o(()=>bw(r,c,l),"placeholderData"),retry:!1}),
f=h.data,g=!!f?.ok,b=f?.doctorTarget,y=o(()=>u()&&n&&p&&g&&!h.isError&&$l(i,f)&&(!b||ec(i,b)&&(f.routeVisit===i.stamp||!!b.route)),"canOpenPlayer"),x=!!(b&&$l(i,f)&&(b.route||b.connectionId===l&&b.profile===
c)),w=Ae({...tc(h.data,c),enabled:n&&p&&g&&!h.isError&&x,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),A="checking";return p?h.isError?A=ce(h.error).notLoaded?"unavailable":
"failed":h.data&&!h.data.ok?A="error":g&&(A="ok"):A="offline",{backend:A,canOpenPlayer:y,connected:p,doctor:w,gateway:s,isCurrentGateway:u,status:h}}o(lm,"useBackend");async function zt(e,t={},n){let r=$e().
selection?.route;return r?D.requestProfile(r,e,t,n):D.request(e,t,n)}o(zt,"callStudio");function Gi(e,t){let n=Re();return r=>n!==Re()||!t()?(Ii(r),null):zt(Ur,{id:e},3e4)}o(Gi,"studioPlayerRequest");
async function nc(e=zt,{catalog:t=!1}={}){let n=await e(Yu,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.games))throw new Error(n?.error||"The games list could not be read.");
return n}o(nc,"readGamesShelf");async function Ie(e,t={},n){let r=ot();if(!r)throw new mn;return r.route?D.requestProfile(r.route,e,t,n):D.request(e,t,n)}o(Ie,"callStudioOnly");function Ze(e,t){let{message:n,
notLoaded:r}=ce(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}o(Ze,"studioError");function xw(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(xw,"createEv\
ents");var As=xw(),No=o((e,t)=>As.on(e,t),"on"),Dn=o((e,t)=>As.emit(e,t),"emit");var ws=null;function cm(e){return ws=e,()=>{ws===e&&(ws=null)}}o(cm,"lendGo");async function oc(e,t){try{return await D.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(oc,"insertText");
async function yw(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await oc(t,n))return!0}return!1}o(yw,"insertWhenMount\
ed");var rc=o(()=>D.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function sc(e,t,{fresh:n=!1,target:r=ot(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);D.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await oc(null,t)){rc();return}if(!s())return;let c=D.state.focusedSessionId.get();if(c&&await oc(c,t)){rc();return}}if(!s())
return;if(typeof D.newChat=="function")try{if(await(i?D.newChat(r.chatRoute??i):D.newChat()),await yw(e,"new",t,s)){rc();return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
D.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}o(sc,"\
sendPromptToChat");var gt=o(e=>!!e&&e.id!==ht&&e.source!==!0,"chatless");function hn(e,t,n=null,r=()=>!0){if(r()){if(t.id===ht)return n?sc(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!gt(t)){if(n&&Dn("g\
ames.chatPromptRequested",{game:t,prompt:n}),ws){ws("build",t.id);return}try{e.storage.set("page","build"),e.storage.set("buildSelected",t.id)}catch{}D.navigate(vo)}}}o(hn,"openGameChat");var dm=`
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
`;var pm=`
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
`;var um=`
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
`;var mm=`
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
`;var ic={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},_="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",ut="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var fm="96px",hm=`
/* --cs-at-ground comes from the platformer background */
.cs-b-attract > .cs-b-shelf, .cs-b-attract > .cs-b-shelf-probe { position: absolute; }
.cs-b-shelf-probe { height: 0; width: 0; }
.cs-b-attract { --cs-b-cap: 38px; }
/* the cartridges' bottoms on the ground's top; their captions hang below it, over the ground, at a fixed height */
.cs-b-shelf { align-items: flex-end; bottom: calc(var(--cs-at-ground, ${fm}) - var(--cs-b-cap)); display: flex; gap: 26px; left: 50%; pointer-events: none; transform: translateX(-50%); }
.cs-b-attract:has(> .cs-b-shelf) .cs-b-new { padding-bottom: calc(var(--cs-at-ground, ${fm}) + 140px); }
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
`;function Ui(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Ui,"backgroundOf");var Aw=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,ww=/^#[0-9a-f]{6}$/i;var ir=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),vs=o(e=>typeof e=="string"&&e.length<=4e6&&Aw.test(e)?e:"","cleanImage"),gm=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&ww.test(t)):null,"cleanColors");function bm(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[ir(t,40),Number.isFinite(n)||typeof n=="boolean"?n:ir(
n,600)]))}o(bm,"cleanMetadata");function vw(e,t){let n=gm(e?.colors),r=gm(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:ir(e?.id,200),name:ir(e?.name,120),role:ir(e?.role,40),
metadata:bm(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:vs(e?.image)}}o(vw,"cleanMark");var ac=o(e=>Array.isArray(e)?e.slice(0,20).map(vw).filter(t=>t.id):[],"cleanMarks");function xm(e){
return{target:{name:ir(e?.target?.name,120),role:ir(e?.target?.role,40),metadata:bm(e?.target?.metadata)},note:ir(e?.note,2e3),image:vs(e?.image)}}o(xm,"cleanNote");var et=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take"}),$t=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks-taken"}),WK=Object.freeze(["full","screen",
"device"]),jK=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),lc=160,ym=144,Am=850/1440,wm=.621177;var Ew=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","z","Z","x","X","Enter","Shift","p","P"]),Sw="input, textarea, select, [contenteditable]",Kw="button, a[href], [role=button], [role=tab],\
 [role=radio], [role=menuitem], [role=menuitemradio]",Nw="[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",vm=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),Cw=2500;
function Bw(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||"#3d7bff",background:Ui(e.parentElement,getComputedStyle).css,ink:t.color}}o(Bw,"appColours");function Rw({
accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cgv-background:${t}!important;--cgv-ink:${n}!important}`}o(Rw,"themeCss");function cc(e){let t=e.target;return!Ew.
has(e.key)||e.metaKey||e.ctrlKey||e.altKey||t?.closest?.(Sw)?!1:e.key==="Enter"?!t?.closest?.(Kw):!e.key.startsWith("Arrow")||!t?.closest?.(Nw)}o(cc,"forwardsGameKey");function ar({ctx:e,frameRef:t,visible:n,
onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=M(!1),[d,p]=M(vm),[u,h]=M([]),f=F(new Map),g=F(0),b=F({}),y=F(!s),x=F(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let w=we(B=>{try{
t.current?.contentWindow?.postMessage(B,"*")}catch{}},[]),A=we((B,K={})=>w({cs:"cmd",...K,type:B}),[]),k=we(()=>A(b.current.visible?et.RELEASE:et.HOLD),[]),v=F(""),E=we(B=>{let K=t.current?Rw(Bw(t.current)):
"";K&&!(B&&K===v.current)&&(v.current=K,A(et.THEME,{css:K}))},[]),S=we(()=>{for(let[B,K]of x.current)A(et.KEY,{key:B,code:K,down:!1});x.current.clear()},[]),N=we(()=>{p(vm),h([]),x.current.clear();for(let B of f.
current.values())B();f.current.clear()},[]);U(N,[i,N]),U(()=>{if(!s)return;let B=o(K=>{y.current=!!(s.current&&K.target&&s.current.contains(K.target)),y.current||S()},"arm");return window.addEventListener(
"pointerdown",B,!0),window.addEventListener("focusin",B,!0),()=>{window.removeEventListener("pointerdown",B,!0),window.removeEventListener("focusin",B,!0)}},[]);let R=we((B,K,O=Cw)=>new Promise(I=>{let G=++g.
current;f.current.set(G,(L=K)=>I(L)),A(B,{id:G}),e.setTimeout(()=>{f.current.has(G)&&(f.current.delete(G),I(K))},O)}),[]);U(()=>{let B=o((I,G)=>{let L=f.current.get(I);L&&(f.current.delete(I),L(G))},"\
answer"),K={[$t.LISTENING]:()=>{N(),k(),E(!1)},[$t.FOCUS]:I=>c(!!I.value),[$t.SNAP]:I=>B(I.id,vs(I.url)),[$t.STATE]:I=>{E(!1),p({key:b.current.frameKey,ready:!0,paused:!!I.paused,muted:!!I.muted,annotating:!!I.
annotating,recording:!!I.recording})},[$t.MARKS]:I=>h(ac(I.marks)),[$t.TAKEN]:I=>B(I.id,{image:vs(I.image),marks:ac(I.marks)}),[$t.NOTE]:I=>{b.current.onAnnotate?.(xm(I))},[$t.LOG]:I=>I.level==="error"&&
console.warn("[Chromatic player]",String(I.text??"").slice(0,500))},O=o(I=>{let G=t.current,L=I.data;G&&I.source===G.contentWindow&&L&&typeof L=="object"&&K[L.cs]?.(L)},"onMessage");return window.addEventListener(
"message",O),()=>window.removeEventListener("message",O)},[]),U(()=>{if(!n)return;let B=o(K=>{let O=K.type==="keydown";if(!O&&x.current.has(K.key)){x.current.delete(K.key),A(et.KEY,{key:K.key,code:K.code,
down:!1});return}!t.current||!y.current||!cc(K)||(K.preventDefault(),K.repeat||(O&&x.current.set(K.key,K.code),A(et.KEY,{key:K.key,code:K.code,down:O})))},"forward");return window.addEventListener("ke\
ydown",B),window.addEventListener("keyup",B),window.addEventListener("blur",S),()=>{window.removeEventListener("keydown",B),window.removeEventListener("keyup",B),window.removeEventListener("blur",S),S()}},
[n]),U(()=>{if(typeof MutationObserver!="function")return;let B=new MutationObserver(()=>E(!0));return B.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-m\
ode","data-hermes-theme"]}),()=>B.disconnect()},[]),U(k,[n,i]);let C=we(B=>A(et.PRESS,{action:B}),[]),P=we(()=>R(et.SNAP,""),[]),T=we(()=>R(et.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.
ready&&d.key===i,press:C},marks:u,snap:P,send:A,press:C,takeMarks:T}}o(ar,"usePlayerBridge");var dc=ye(!1);function bt(){return!!dc.get()}o(bt,"isUpdating");function qi(){return!!oe(dc)}o(qi,"useUpdating");function en(e){dc.set(!!e)}o(en,"setUpdating");var tn="hermretro is updating. You can s\
tart again in a moment.";var lr=o(e=>e.key??e.path,"attachmentKey");function pc(e,t){let n=new Set(e.map(lr));return[...e,...t.filter(r=>!n.has(lr(r)))]}o(pc,"mergeAttachments");var km=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ks="chromatic_present_game",Fr="chromatic_rom_build",Em=new Set([Fr,"chromatic_web_preview"]),zi="chromatic_build_report",cr="delegate_task";var Fi=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],mc="async_delegation_complete",Mw=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var De=o(e=>typeof e=="string"?e:"","text"),nn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Gn=o((e,t=220)=>{let n=De(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Es(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Es,"helperStatus");var Km=o(e=>e.status!=="working","settled");function Pw(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(Pw,"withTail");
function Tw(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(Tw,"activityOf");function Nm(e={},t,n=Date.now()){let r=t.payload??{},s=De(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Km(i))return e;let c=t.type==="subagent.complete",d=c?Es(De(r.status),!0):
"working",p=t.type==="subagent.tool"&&De(r.tool_name)?{name:r.tool_name,text:Gn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Gn(r.text)?{text:Gn(r.
text)}:null,h=nn(r.duration_seconds),f={id:s,parentId:De(r.parent_id)||i?.parentId||null,depth:nn(r.depth)??i?.depth??1,goal:De(r.goal)||i?.goal||"",model:De(r.model)||i?.model||null,delegationId:De(r.
delegation_id)||i?.delegationId||null,childSession:De(r.child_session_id)||i?.childSession||null,taskIndex:nn(r.task_index)??i?.taskIndex??0,taskCount:nn(r.task_count)??i?.taskCount??1,status:d,activity:Tw(
i?.activity??null,t.type,p,u),tail:p?Pw(i?.tail??[],p):i?.tail??[],summary:c&&Gn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:f},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}o(Nm,"reduceHelpers");function Cm(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=De(s?.subagent_id),l=r[i];
if(!i||l&&Km(l))continue;let c=Es(De(s.status)),d=nn(s.started_at),p=De(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:De(s.parent_id)||l?.parentId||null,depth:nn(s.depth)??l?.depth??1,goal:De(s.goal)||l?.goal||"",model:De(s.model)||l?.model||null,delegationId:De(s.delegation_id)||l?.delegationId||null,childSession:De(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Cm,"rosterHelpers");function Sm(e,t){return{
index:nn(e.task_index)??t,status:Es(De(e.status)||(e.error?"failed":"completed"),!0),summary:Gn(e.summary||e.error,400)||null,duration:nn(e.duration_seconds),subagentId:De(e.subagent_id)||null,model:De(
e.model)||null}}o(Sm,"outcomeOf");var uc=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Bm(e){if(!e||typeof e!="object")return null;let t=uc(e.results),n=De(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Gn(d,400)):[],s=uc(e.refused).map(Sm),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>De(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:uc(e.units).
map(d=>({delegationId:De(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>nn(p)!=null):[]})),results:t.map(Sm)}}o(Bm,"delegationOf");var Ow={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},Iw=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,Dw=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function Gw(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(Gw,"metadataOf");function Uw(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(Dw)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Es(l[2],!0),summary:Gn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Es(t,!0),summary:Gn(
r,400)||null,duration:s?Number(s):null}]:[]}o(Uw,"noticeTasks");function Wi(e){return e?.display_kind?e.display_kind===mc:Mw.test(De(e?.text??e?.content))}o(Wi,"isHelperNotice");function ji(e,t=De(e?.
text)||De(e?.content)){let n=Gw(e),r=De(e?.display_text)||De(n.display_text),s=Iw.exec(r.trim()),i=Uw(t),l=nn(n.task_count)??(i.length||1),d=(nn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?Ow[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:De(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Gn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(ji,"helperNotice");function Li(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Li,"noticesOf");function Hi(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Hi,"noticedTask");var qw=new Set(["added","changed","removed"]),zw=new Set(["passed","failed","not run","blocked","needs review"]),Fw=100,Ww=9,jw=160,gn=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Ss=o((e,t,n)=>Array.isArray(e)?e.map(r=>gn(r,n)).filter(Boolean).slice(0,t):[],"lines");function fc(e,t,n=null){let r=gn(e,jw);return r?{reason:r,notVerified:Ss(t,8,300),notCurrent:gn(n,300)}:null}
o(fc,"normalizeUnfinished");function hc(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(hc,"mergeUnfinished");function gc(e){if(!e||typeof e!="object")return null;let t=gn(e.title,60),n=gn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:gn(s?.id,Ww),text:gn(s?.text,100),result:zw.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,Fw);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:qw.has(s?.kind)?s.kind:"changed",text:gn(s?.text,140),asset:gn(s?.asset,4096)})).filter(s=>s.text).slice(0,8),tested:Ss(e.tested,6,100),untested:Ss(e.untested,6,100),checks:r,difficulty:gn(e.difficulty,
240),notes:Ss(e.notes,3,200),suggestions:Ss(e.suggestions,4,60),unfinished:fc(e.unfinished,e.notVerified)}}o(gc,"normalizeReport");var Ks=o(e=>`${e.id} · ${e.text}`,"checkLine");function Rm(e){let t=e?.
checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Ks)],failed:t.filter(r=>r.result==="failed").map(Ks),untested:[...e?.untested??[],...t.
filter(r=>!n.has(r.result)).map(r=>`${Ks(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Rm,"reportLines");var Co=o((e,t)=>String(e??"")===zi?gc(t):null,"reportOf");function rn(e){if(e&&typeof e=="object")return e._multimodal?rn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(rn,"toolResultObject");function Pm(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Pm,"toolBuildRef");function Tm(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Tm,"jsonValue");function Mm(e){let t=Tm(e);return t&&typeof t=="object"?t:null}o(Mm,"callArgs");function Ft(e,t,n){let r=Mm(n);if(t==="to\
ol_call"){let s=Tm(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Mm(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(Ft,"unwrapCalls");function Yi(e){let t=rn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Yi,"toolFailed");function Lw(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(Lw,
"engineError");var Hw=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],Yw=16;function Wr(e){
if(!e||typeof e!="object")return null;let t={};for(let n of Hw){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,Yw).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(Wr,"stepArgs");function Vi(e,t,n=!0){let r=rn(t),s=n&&e===Fr?Pm(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===zi&&i.ok===!0?gc(i.report):null,
u=String(e??"")===ks&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),f=String(e??"")===cr?Bm(i):null;return{error:(c(i.error)??Lw(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?fc(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...f?{helpers:f}:{}}}o(Vi,"stepInfo");function Un(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Un,"withInfo");var Qi=ye(null),Bo=ye({});function Im({gameId:e,...t}){Bo.set({...Bo.get(),[e]:t})}o(Im,"notePresented");var bc=o(()=>Qi.get(),"buildShowing"),dr=ye({});function Ro(e,t){let n=dr.get();dr.set({...n,[e]:{
seq:(n[e]?.seq??0)+1,text:t}})}o(Ro,"injectBuildDraft");var Se=ye({}),Xi=o(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),pr=ye(new Set),Wt=new Map,Ns=o(e=>Wt.
has(e),"isBuildSession"),Om=new Map,Dm=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating",
"tool.start","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...Fi],Mo=ye(null),Zi=o((e,{key:t,id:n,
origin:r})=>Mo.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Ji=o(()=>Mo.set(null),"closeHelperPanel"),Gm=o(()=>typeof Gr=="function"?Gr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.
random().toString(16).slice(2)}`,"newId");async function xc(){let e=ot()?.route;if(!e||typeof D.retainProfile!="function")return;let t=Fe(e)??"default";if(!Om.has(t))try{Om.set(t,await D.retainProfile(
e,{spawnPriority:"foreground"}))}catch(n){console.warn("[hermretro] could not keep the studio profile connection open:",ce(n).message)}}o(xc,"retainChatRoute");async function ze(e,t={},n){let r=ot();if(!r)
throw new mn;let{route:s}=r;return s?D.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):D.request(e,t,n)}o(ze,"chatRequest");function Um(e=[]){let t=new Set(e);for(let[n,r]of Wt)t.has(r)&&Wt.delete(
n);for(let n of t)Se.get()[n]&&ve(n,r=>({...r,runtime:null,opening:!1,busy:!1,missing:!0,deleted:!0}))}o(Um,"forgetDeletedChats");function ve(e,t){let n=Se.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Se.set({...n,[e]:s})}o(ve,"patchChat");var yc=new Set(["openai-codex","openai-api"]),_i=o((e,t)=>yc.has(e)&&t?.fast===!0,"hasFastMode"),qm=new Map;async function $i(e,t){let n=Se.get()[e];return n?.runtime?(ve(e,r=>({...r,heldPick:{...r.heldPick??
{},...t}})),n.busy?{ok:!0,held:!0}:qn(e)):{ok:!1}}o($i,"pickBuildModel");async function qn(e,{confirmed:t=!1}={}){let n=Se.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};ve(e,
s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ze("config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:
{}});if(l?.confirm_required)return ve(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};ve(e,c=>Un(c,{model:r.model,provider:r.
provider}))}r.effort&&(await ze("config.set",{session_id:n.runtime,key:"reasoning",value:r.effort}),ve(e,l=>Un(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s==
"boolean"&&(await ze("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"normal"}),ve(e,l=>Un(l,{fast:s}))),ve(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?
{...u,heldPick:h}:u});let i=Se.get()[e];return i?.heldPick&&!i.busy&&qn(e),{ok:!0}}catch(s){let{message:i}=ce(s);return qm.set(e,Date.now()),ve(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;
return u}),D.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(qn,"applyBuildPick");async function zm(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Se.get()[e];if((qm.get(e)??
0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await qn(e)}return{ok:!0}}o(zm,"settleBuildPick");function Fm(e){ve(e,t=>{let{heldPick:n,
pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Fm,"cancelBuildPick");var Vw=200;function Qw(e){let t=Li(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===cr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Hi(t,
s,i)))}))}o(Qw,"helpersMayRun");async function Wm(e){let t=Se.get()[e];if(!(!t?.runtime||!Qw(t.items??[])))try{let n=await ze("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&ve(e,
r=>({...r,helpers:Cm(r.helpers,n.subagents)}))}catch{}}o(Wm,"refreshHelpers");async function ea(e,t){let n=Se.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ze("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ce(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&D.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(ea,"stopHelpers");async function jm(e,t,n=null){let r=Se.get()[e]?.runtime;return r?ze("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:Vw,...n?{cursor:n}:{}}):
null}o(jm,"readHelperTranscript");var Xw=new Set(["signature","projection","data","type"]);function Ac(e,t){if(Array.isArray(e))e.forEach(n=>Ac(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))Xw.has(n)||Ac(r,t)}}o(Ac,"nestedReasoning");function Zw(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),Ac(s,r);return n.join(`

`)}o(Zw,"detailsText");function Lm(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Lm,"displayRows");function Hm(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??Zw(n?.reasoning_details)}o(Hm,"storedThough\
t");function wc(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(wc,"settledThoughts");function Ym(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Ym,"thoughtBeforeWords");function Jw(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(Jw,"messageText");function _w(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(_w,"matchingStep");function zn(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Lm(n),c=new Map,d=!1,p=null,u=0,h=0,f=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(w=>w.kind==="user"&&!w.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=o((x,w,A,k,v)=>{let E={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:Wr(x.args),report:Co(x.name,x.args),state:x.name===Fr?"unknown":"done",startedAt:w},S=i[i.length-1];return r&&Object.assign(E,{sent:x.args,call:`${k}:${A}`,member:v}),S?.kind==="to\
ols"?S.tools.push(E):i.push({kind:"tools",tools:[E]}),E},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let w=Jw(x),A=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,k=A===null?null:A*1e3;if(x.role==="user"){if(!w.trim())continue;if(Wi({...x,text:w})){let E=ji(x,w);b(),i.push({kind:"user",text:E.title,at:k,notice:E});continue}let v=x.display_kind===
"steer";v||b(),i.push({kind:"user",text:w,at:k,followup:v})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:k,took:k&&f?(k-f)/1e3:null});let v=Hm(x,l);v&&i.push({kind:"thought",
open:!1,held:!0,text:v,at:k}),w.trim()&&i.push({kind:"assistant",open:!1,text:w,at:k});for(let E of Array.isArray(x.tool_calls)?x.tool_calls:[]){let S=E?.id??null,N=E?.function?.name??E?.name,R=g?.get(
S)??0,C=Ft(S,N,E?.function?.arguments??E?.args).map((P,T)=>y(P,k,S,R,T));g?.set(S,R+1),S&&c.set(S,{name:N,steps:C,finished:new Set})}}else if(x.role==="tool"){d=!0;let v=x.tool_call_id??null,E=x.name??
x.tool_name,S=c.get(v),N=Ft(v,E,x.args),R=w||x.content,C=rn(R),P=Yi({result:C}),T=N.length===1&&(!S||S.steps.length===1),B=S?.name==="tool_call"&&N.length===1&&["tool_call","tool"].includes(N[0].name),
K;B&&(T||P)?K=S.steps.filter(O=>!S.finished.has(O)):K=N.map((O,I)=>{let G=_w(S,O,I,N.length)??y(O,k,v,(g?.get(v)??0)-1);return G.args=G.args??Wr(O.args),r&&(G.sent=G.sent??O.args),G});for(let O of K)O.
finishedAt=k,k&&O.startedAt&&(O.duration=Math.max(0,(k-O.startedAt)/1e3)),T&&typeof v=="string"&&A!==null&&(O.resultCall={id:v,timestamp:A}),R&&(r&&(O.returned=R),O.info=Vi(O.name,R,T)??O.info,P?O.state=
"failed":O.state==="unknown"&&(O.info?.buildRef||C?.ok===!0||C?.structuredContent?.success===!0)&&(O.state="done")),S?.steps.includes(O)&&S.finished.add(O);S&&(B||S.finished.size===S.steps.length)&&c.
delete(v)}k&&(p=k),s&&(f=k)}if(t)for(let[x,{steps:w,finished:A}]of c)for(let k of w.filter(v=>!A.has(v)))Object.assign(k,{state:"running",callId:x,turn:null});else b();return i}o(zn,"historyItems");async function ta(e,t){let n=await Ie(Ou,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(ta,"requestBuildSnapshots");function na(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(na,"snapshotFor");var $w=400;async function Vm(e){let t=(await ze("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Vm,"thoughtsShown");async function e1(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Fr&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await ta(t,e).catch(()=>!1);return new Set(
r.filter(i=>na(i,s)))}o(e1,"confirmedBuilds");function Qm(e,t,n,r){return[r.some(s=>s.held)?Vm(n).then(s=>({shown:s,confirmed:new Set})):null,e1(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Qm,"historyAnswers");function Xm(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Se.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,$w);Promise.all(t).then(r)})}o(Xm,"answersSo\
on");function Zm(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:wc(r,t)}o(
Zm,"answered");async function Jm(e,t){if(!Se.get()[e]?.items.some(r=>r.held))return;let n=await Vm(t);n!==null&&ve(e,r=>({...r,items:wc(r.items,n)}))}o(Jm,"settleThoughts");var Po=o(e=>e.items[e.items.length-1],"lastItem");function Ye(e){let t=Po(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(Ye,"sea\
lText");function _m(e,t,n,r){let s=Po(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...Ye(e).items,{kind:t,open:!0,text:n,at:r}]}}o(_m,"appendTe\
xt");function vc(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(vc,"updateTool");function jr(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(jr,"touched");function t1(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===cr&&r.state==="running"))return!0}return!1}o(t1,"waitsOnHelpers");function Cs(e,t){return e.activity===t?e:{...e,activity:t}}o(Cs,"withActi\
vity");function Lr(e,t,n=Date.now()){let r=Ye(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
Lr,"endTurn");function ra(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(ra,"lostTurns");function $m(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Wi(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o($m,"queuedTurns");var kc=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function ef(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Po(e)?.kind===
"end"))return e;if(Fi.includes(t.type)){let i=Nm(e.helpers,t,s);return i===e.helpers?e:t1(e)?jr({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||Po(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===mc){let d=ji(n);e={...Ye(e),items:[...Ye(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...Ye(e),items:[...Ye(e).items,d],queued:c}}return{...Ye(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return Ye(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?jr(Cs({..._m(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?jr(Cs(i?_m(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?jr({...e,items:Ym(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?jr(Cs(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Cs(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?Ye(e):{...Ye(e),items:[...Ye(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?jr(Cs(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&vc(e,n.tool_id,p=>p)!==e)return e;let i=Ye(e),l=Ft(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:Wr(p.args),report:Co(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=Po(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return jr(vc(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=Ft(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??Wr(n.args),report:p.report??Co(p.name,i[0]?.args),state:Yi(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Vi(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=vc(e,n.tool_id,l);return{...c!==
e?c:{...Ye(e),items:[...Ye(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:Wr(p.args),report:Co(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&Po(e)?.kind==="end")return e;let i=Ye(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),Lr(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...Ye(e),waiting:!0,lastEventAt:s,items:[...Ye(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Un(e,n);if(!Array.isArray(n.pending))return i;let l=ra(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...Ye(e),items:[...Ye(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Lr(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(ef,"reduceChat");var Ec=new Map;function n1(e){return!!(e?.busy&&e.items.some(t=>t.kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(n1,"toolRunning");function r1(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.
items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method===
"approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}
o(r1,"mergeOpenRequests");async function o1(e){Ec.delete(e);let t=Se.get()[e];if(!(!t?.runtime||!t.busy)){try{let n=await ze("session.resume",{session_id:e,omit_messages:!0}),r=(Array.isArray(n?.open_requests)?
n.open_requests:[]).filter(s=>s&&typeof s.id=="string"&&(s.method==="clarify"||s.method==="approval"));ve(e,s=>{let i=r1(s,r);return n?.running===!1&&!r.length&&i.busy?Lr(i,"complete"):i}),ve(e,s=>s.unreachable?
{...s,unreachable:0}:s),!Se.get()[e]?.busy&&Se.get()[e]?.heldPick&&qn(e)}catch{ve(e,n=>({...n,unreachable:(n.unreachable??0)+1}))}Se.get()[e]?.busy&&To(e,n1(Se.get()[e])?2500:4e3)}}o(o1,"checkOpenRequ\
ests");function To(e,t=1200){Ec.has(e)||Ec.set(e,setTimeout(()=>{o1(e)},t))}o(To,"schedulePromptCheck");var Bs={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function oa(e,t){let n=Se.get()[e];if(!(n?.runtime||n?.opening)){t??=n?.game,ve(e,r=>({...r,game:t,opening:!0,failure:null})),await xc();try{let r=await ze("session.resume",{session_id:e,display_projection:!0},
6e4),s=r?.session_id;s&&Wt.set(s,e);let i=typeof r?.running=="boolean"?r.running:!!Se.get()[e]?.busy,l=r?.pending??r?.info?.pending_submissions,c=Date.now(),d=zn(r?.messages,i,r?.display_messages),p=!i&&
!n?.items?.length;ve(e,h=>({...Un(h,r?.info),runtime:s,opening:p,unsettled:p,items:d,queued:$m(l,c),lost:ra(l),lostFailure:null,missing:!1,busy:i,turn:null,activity:i?h.activity??"thinking":null,turnStartedAt:i?
h.turnStartedAt??Date.now():null,lastEventAt:Date.now(),unreachable:0})),Wm(e);let u=Qm(e,t,s,d);for(let h of u)h.then(f=>ve(e,g=>({...g,items:Zm(g.items,f)})));p&&(await Xm(e,u),ve(e,h=>({...h,opening:!1,
unsettled:!1})))}catch(r){let{message:s}=ce(r),i=r?.code===4007||/^session not found$/i.test(s.trim());ve(e,l=>({...l,opening:!1,unsettled:!1,failure:s,missing:i}))}}}o(oa,"openBuildChat");async function Rs(e){
if(Se.get()[e]?.opening)return;for(let[r,s]of Wt)s===e&&Wt.delete(r);ve(e,r=>({...r,runtime:null,seq:null,epoch:null,segments:{},failure:null})),await oa(e);let n=Se.get()[e];n?.runtime&&n.busy&&To(e)}
o(Rs,"reopenBuildChat");async function Sc(e,t=null){await xc();let n={...t?.model&&t?.provider?{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="bo\
olean"&&yc.has(t?.provider)?{fast:t.fast}:{}},r=await ze("session.create",{hidden:!0,source:"gui",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("\
Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.
provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for the new conversation. Your message was not sent.`);return Wt.set(i,s),ve(s,c=>({...Un(c,l),runtime:i,title:e,
items:[]})),s}o(Sc,"createBuildChat");async function Hr(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null}={}){if(bt())return D.notify({kind:"warning",message:tn}),!1;if(!Se.get()[e]?.runtime&&(await oa(
e),bt()))return D.notify({kind:"warning",message:tn}),!1;let l=Se.get()[e],c=l?.runtime&&!l.busy&&l.heldPick?await zm(e):{ok:!0},d=Se.get()[e];if(i&&(d?.assetChange!==i||!Xi(d)))return!1;let p=Date.now(),
u=!!d?.runtime,h=!!d?.lost?.length,f=!!d?.busy||h,g=Gm();if(ve(e,b=>({...b,busy:u&&!h,activity:u&&!h?"thinking":b.activity,turnStartedAt:u&&!h?b.busy&&b.turnStartedAt?b.turnStartedAt:p:b.turnStartedAt,
lastEventAt:p,items:[...Ye(b).items,{kind:"user",text:n,at:p,submission:g,followup:!!b.busy,...i?{assetChange:i}:{},...b.info?.model?{model:b.info.model,effort:b.info.effort??""}:{},...r.length?{attachments:r}:
{}}]})),!d?.runtime)return ve(e,b=>({...b,items:[...b.items,{kind:"error",text:"This conversation could not be opened, so the message was not sent."}]})),!s;if(!c.ok)return ve(e,b=>Lr({...b,items:[...b.
items,{kind:"error",text:"The model change did not go through, so the message was not sent.",resend:{text:t,shown:n,attachments:r}}]},"error")),!s;To(e);try{let b=r.length?`${r.map(km).join(`
`)}
${t}`:t,y=await ze("prompt.submit",{session_id:d.runtime,submission_id:g,text:b});f&&(y?.status==="queued"||y?.status==="streaming")&&ve(e,x=>{let w=x.items.findIndex(S=>S.submission===g);if(w===-1)return x;
let A={...x.items[w],followup:!1},k=x.items.filter(S=>S.submission!==g);if(y.status==="queued")return{...x,items:k,queued:[...x.queued??[],A]};let v=k.findIndex((S,N)=>N>=w&&S.kind==="end"),E=v===-1?w:
v+1;return{...x,items:[...k.slice(0,E),A,...k.slice(E)]}})}catch(b){let{message:y}=ce(b);return ve(e,x=>Lr({...x,items:[...x.items,{kind:"error",text:y,resend:{text:t,shown:n,attachments:r}}]},"error")),
/not.?found|4007|unknown session/i.test(y)&&Rs(e),!s}return!0}o(Hr,"sendBuildChat");async function Kc(e){let t=Se.get()[e];t?.runtime&&await ze("session.interrupt",{session_id:t.runtime}).catch(()=>{})}
o(Kc,"stopBuildChat");async function tf(e){let t=Se.get()[e];if(!(!t?.runtime||t.resuming)){if(bt()){D.notify({kind:"warning",message:tn});return}ve(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ze(
"session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??n?.info?.pending_submissions??[];for(let l of ra(s)){if(bt()){ve(e,c=>({...c,resuming:!1})),D.notify({kind:"\
warning",message:tn});return}await ze("prompt.resolve_unknown",{session_id:r,admission_id:l.id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");ve(e,l=>({...l,lost:[],resuming:!1})),i||await Hr(
e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){ve(e,r=>({...r,resuming:!1,lostFailure:ce(n).message}))}}}o(tf,"resumeBuildChat");async function Nc(e,t,n){
let r=Se.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await ze("clarify.lock",{request_id:t.requestId,question_id:l,
answer:c??""})}catch(l){if(!ce(l).notLoaded)throw l;if((await ze("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=ze("approval.respond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ze("clarify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),c=typeof n=="string"?[Bs[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));ve(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,
answered:l,answers:c}:p)}))}catch(l){D.notify({kind:"error",message:`Could not answer Hermes: ${ce(l).message}`})}}o(Nc,"answerBuildPrompt");function bn(e){let t=ot();t&&typeof D.openSession=="functio\
n"&&D.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>D.notify({kind:"error",message:`Could not open the chat: ${ce(n).message}`}))}o(bn,"openInFullChat");var Cc=new Map;function Ms(e,t){let[n,r]=M(()=>e!=null&&Cc.has(e)?Cc.get(e):t);return[n,o(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Cc.set(e,c),c}),"set")]}o(Ms,"useKeptState");var mt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Oo=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Io=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function sa({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||mt(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(z,{name:"close",size:10})}):null]})}o(sa,"AttachmentCh\
ip");var Pt=Ut(null),Oc=Ut(!1),Fn=new Map,xn=new Map,aa=new Set,ur=new Set,Mc=ye(0),nf=200,Bc=32*1024*1024,s1=15e3,Ps={state:"loading"},rf={state:"none"},ia=0,Rc=0,Pc=!1,of=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Tc=o(e=>Fn.get(e)??xn.get(e),"findAsset"),sf=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>s1,"expired");function Ic(e){let t=xn.get(e);t&&(ia-=t.bytes,xn.delete(e),aa.delete(e))}o(Ic,"dropCac\
hedAsset");function i1(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=xn.size<nf&&ia+r<=Bc;if(!(r>Bc||!e.listeners.size&&!s))for(e.bytes=r,xn.set(e.
key,e),e.listeners.size||aa.add(e.key),ia+=r;xn.size>nf||ia>Bc;)Ic(aa.values().next().value??xn.keys().next().value)}o(i1,"keepCachedAsset");async function a1(e){let{path:t,version:n,root:r}=e,s=rf;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,c=await Ie(uu,{path:t,root:r,...l?{version:l}:i?{at:i}:{}},2e4);s=
c?.ok&&typeof c.dataUrl=="string"?{state:"ok",asset:c}:{state:"none",code:c?.code??null}}catch{}if(Fn.get(e.key)===e&&!(!e.listeners.size&&(Fn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state===
"ok"?0:Date.now(),i1(e);for(let i of e.listeners)i(s)}}o(a1,"loadAsset");function l1(){for(Pc=!1;Rc<4&&ur.size;){let e=ur.values().next().value;if(ur.delete(e),!e.listeners.size){Fn.delete(e.key);continue}
Rc+=1,a1(e).finally(()=>{Rc-=1,af()})}}o(l1,"pumpAssets");function af(){!Pc&&ur.size&&(Pc=!0,queueMicrotask(l1))}o(af,"scheduleAssetPump");function Dc(e,t,n,r){let s=of(e,t,n),i=Tc(s),l=sf(i);if(i?l?(Ic(
s),i.result=Ps,i.failedAt=0,ur.add(i)):xn.delete(s)&&(xn.set(s,i),aa.delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:Ps,failedAt:0},ur.add(i)),Fn.set(s,i),i.listeners.add(r),af(),
l)for(let c of i.listeners)c(i.result);else i.result!==Ps&&r(i.result);return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Fn.get(s)!==i||(ur.delete(i)||i.result!==
Ps)&&Fn.delete(s)})}}o(Dc,"subscribeAsset");function Do(...e){let t=new Set(e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of xn)n(s)&&Ic(r);for(let[r,s]of Fn)
n(s)&&(Fn.delete(r),ur.delete(s));Mc.set(Mc.get()+1)}o(Do,"forgetAsset");function Gc(){return oe(Mc)}o(Gc,"usePutBack");function jt(e,t){let n=Gc(),r=qe(Pt),s=qe(Oc),i=e?of(e,t,r):null,l=i&&!s?sf(Tc(i)):
!1,c=we(d=>e&&!s?Dc(e,t,r,d):()=>{},[e,t,r,n,l,s]);return cu(c,()=>i?Tc(i)?.result??Ps:rf)}o(jt,"useAsset");function mr(e,t){let n=qe(Pt),r=jt(e,t),{state:s,asset:i}=r,l=F(null);he(()=>{s!=="loading"&&
(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(mr,"useAssetPrevie\
w");var lf=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),cf=new WeakMap;function fr(e,t){let n=t?t.join(","):"plain",r=cf.get(e);if(r||(r=new Map,cf.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&lf.has(u)){let h=d[lf.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(fr,"paintSheet");function Uc(e){return e<16?0:e/2-8}o(Uc,"spriteOriginX");function Yr(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Uc(r);for(let u of n??[]){let h=p+(Number(u.x)||0),f=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,y=s-16-f;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(Yr,"drawSpriteFrame");function df(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(df,"spriteAnimations");function la(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(la,"spriteFrameMs");function pf(e,t){
return Object.assign(e,{naturalHeight:t.naturalHeight,naturalWidth:t.naturalWidth})}o(pf,"canvasImage");function Vr({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=mr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(yn,{animate:n==="lg",loaded:i})})}o(Vr,"AssetThumb");function c1({loaded:e,animate:t=!1}){let n=F(null),r=zc(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=M(0),p=la(s.animSpeed);U(()=>{if(!l)return;let b=setInterval(()=>d(y=>(y+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,f=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return he(()=>{let b=n.current,y=b?.getContext?.("2d");if(!y||!r)return;let x=4;b.width=f*x,b.height=g*
x,y.imageSmoothingEnabled=!1,y.clearRect(0,0,b.width,b.height);let w=fr(r,s.palette??null);u?.length?Yr(y,w,u,{flip:h,height:g,left:0,scale:x,top:0,width:f}):y.drawImage(w,0,0,s.frameWidth??f,s.frameHeight??
g,0,0,f*x,g*x)},[r,u,h,f,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${f} / ${g}`}})}o(c1,"SpriteImage");function yn({loaded:e,animate:t=!1}){return e.
sprite?a(c1,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(yn,"SheetFrame");function uf({asset:e}){let{state:t,asset:n}=jt(e.path,e.version);return t==="ok"?a(yn,{loaded:n}):null}
o(uf,"AssetImage");function mf({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(i=>a(Vr,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(mf,"AssetStrip");var qc=new WeakMap;
function zc(e,t=null){let[n,r]=M(()=>(t&&qc.get(t))??null);return U(()=>{let s=(t&&qc.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&qc.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(zc,"useImage");function ff({image:e,frame:t,scale:n}){let r=F(null);return he(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(ff,"FrameCanvas");function hf(e,t=16){
try{let n=document.createElement("canvas");n.width=Math.min(e.naturalWidth,512),n.height=Math.min(e.naturalHeight,512);let r=n.getContext("2d");if(!r)return[];r.drawImage(e,0,0);let{data:s}=r.getImageData(
0,0,n.width,n.height),i=new Map;for(let l=0;l<s.length;l+=4){if(s[l+3]<128)continue;let c=`#${[s[l],s[l+1],s[l+2]].map(d=>d.toString(16).padStart(2,"0")).join("")}`;if(i.set(c,(i.get(c)??0)+1),i.size>
Math.max(64,t))break}return[...i].sort((l,c)=>c[1]-l[1]).slice(0,t).map(([l])=>l)}catch{return[]}}o(hf,"imagePalette");var gf=/(^|\s)@([^\s@]{0,40})$/,Fc=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later"),d1={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",image:"\
Image"};function bf({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[a("span",{className:"\
cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("button",{"aria-selecte\
d":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"button",children:[a(p1,
{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:d1[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-small cs-faint",children:t?
"No asset matches that.":`No pictures yet. They show up here as ${ne} draws them.`}):null]})}o(bf,"MentionPicker");function ca(e,t){let[n,r]=M(null);return U(()=>{if(!e){r(!1);return}let s=!0;return Ie(
fu,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(ca,"useProjectAssets");function p1({asset:e}){let{state:t,asset:n}=jt(e.path,e.version);
return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(yn,{loaded:n}):null})}o(p1,"AssetTile");function da(e,t,n=""){let r=dr.get(),s=r[e];dr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}o(da,"attachToBuild");function xf({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,
picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:f=null}){let[g,b]=Ms(f&&`draft:${f}`,""),[y,x]=Ms(f&&`attached:${f}`,[]),[w,A]=M(null),[k,v]=M(0),E=oe(dr)[i??""]??null,S=F(null),
N=ca(w&&d?d.id:null,w?"open":"closed"),R=(w?.query??"").toLowerCase(),C=Array.isArray(N)?N.filter(O=>!R||String(O.name).toLowerCase().includes(R)||String(O.file??"").toLowerCase().includes(R)).slice(0,
8):N===!1?[]:null;U(()=>{if(E&&!E.used){dr.set({...dr.get(),[i??""]:{...E,used:!0}}),E.attach?.length&&x(I=>pc(I,E.attach)),E.text&&b(I=>I.trim()?`${I.trimEnd()}
${E.text}`:E.text);let O=o(()=>S.current?.focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(O):O()}},[E?.seq,i]),he(()=>{let O=S.current;O&&(O.style.height="auto",O.style.
height=`${Math.min(O.scrollHeight,200)}px`)},[g]);let P=o((O,I)=>{let G=d?gf.exec(O.slice(0,I??O.length)):null;G?(A({start:(I??O.length)-G[2].length-1,query:G[2]}),v(0)):A(null)},"track"),T=o(O=>{if(!O||
!w||t)return;let I=S.current,G=I?.selectionStart??g.length,L=`${g.slice(0,w.start)}${g.slice(G)}`.replace(/^\s+$/,"");b(L),x(V=>pc(V,[{path:O.path,name:O.name}])),A(null),Fc(()=>{I?.focus?.(),I?.setSelectionRange?.(
w.start,w.start)})},"choose"),B=o(()=>{let O=S.current,I=O?.selectionStart??g.length,G=g.slice(0,I),L=G&&!/\s$/.test(G)?" @":"@",V=`${G}${L}${g.slice(I)}`;b(V),A({start:I+L.length-1,query:""}),v(0),Fc(
()=>{O?.focus?.(),O?.setSelectionRange?.(I+L.length,I+L.length)})},"openPicker"),K=o(async()=>{let O=g.trim();!O&&!y.length||t||p&&!await r(O,y)||(b(""),x([]),A(null),p||r(O,y))},"send");return u?m("d\
iv",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(pt,{label:`Stop ${ne}`,children:m("button",{"aria-label":"Stop",
className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[l,h,w&&d&&!t?a(bf,{index:k,
items:C,onHover:v,onPick:T,query:w.query}):null,y.length?a("div",{className:"cs-b-chips",children:y.map(O=>a(sa,{item:O,disabled:t,onRemove:o(I=>x(G=>G.filter(L=>lr(L)!==lr(I))),"onRemove")},lr(O)))}):
null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>A(null),"onBlur"),onChange:o(O=>{b(O.target.value),P(O.target.value,O.target.selectionStart)},"onChange"),onKeyDown:o(O=>{if(w&&
d){let I=C?.length??0;if(O.key==="Escape"){O.preventDefault(),A(null);return}if(I&&(O.key==="ArrowDown"||O.key==="ArrowUp")){O.preventDefault(),v(G=>(G+(O.key==="ArrowDown"?1:I-1))%I);return}if(I&&(O.
key==="Enter"||O.key==="Tab")&&!O.shiftKey){O.preventDefault(),T(C[Math.min(k,I-1)]);return}}O.key==="Enter"&&!O.shiftKey&&!O.nativeEvent?.isComposing&&(O.preventDefault(),K())},"onKeyDown"),placeholder:n,
ref:S,rows:1,value:g}),m("div",{className:"cs-b-comp-row",children:[d?a(pt,{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(q,{"aria-label":"\
Mention an asset",disabled:t,onClick:B,size:"sm",variant:"ghost",children:["@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(pt,{label:`Stop ${ne}`,
children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"\
cs-b-send",disabled:t||!g.trim()&&!y.length,onClick:K,type:"button",children:[a(z,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(xf,"BuildComposer");var An=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],pa=o(e=>An.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),
"effortLabel");function Qe(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,
"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(
i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(Qe,"modelName");var yf=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"pro\
viderMark");function Wn(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Wn,"providerMarks");var Af=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Wc=o((e,t,n="a file")=>r=>{let s=mt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
u1={music:"music",sound:"sound","music sound":"music and sound"},m1=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?u1[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),f1={project_create:["Creating the project","Created the project"],
project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:m1,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
`Reading the ${Af(e)} guide`,`Read the ${Af(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Wc("Writing","Wrote"),
patch:Wc("Editing","Edited"),read_file:Wc("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=mt(e?.image_url)||"an image";return[`Looking at ${t}`,`\
Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},ua=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status","build_report","plan_ask","plan_review","plan_progress"]),jc=new Set(["rom_build","web_build","web_preview","present_game"]),Je=o(e=>String(
e??"").replace(/^chromatic_/,""),"shortTool");function _e(e){let t=Je(e.name),n=f1[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)
return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(_e,"stepWords");function wf(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.
message;if(Je(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(wf,"stepDetail");function vf(e,t){return typeof e!="string"||!/\.(png|gif|jpe?g|webp)$/i.test(e)?null:Oo(e)?e.replace(/^file:\/\//,
""):Io(t,e)}o(vf,"imagePath");function kf(e,t){return e.state!=="done"||!Je(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>vf(n,t)).filter(n=>n&&jn(n)==="Playtest frame")}o(kf,"capture\
dFrames");function Ef(e,t){let n=[],r=o(s=>{let i=vf(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);
for(let s of e.info?.assetPaths??[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Ef,"stepImages");function jn(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.
test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(jn,"ass\
etKind");var h1=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Sf(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(h1)){let i=s[2].trim().replace(/^file:\/\//,""),l=Oo(i)?
i:Io(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Sf,"replySegments");function Ts(e,t){return e.flatMap(n=>Sf(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:jn(r.path),step:"In th\
e reply",at:n.at??null})))}o(Ts,"replyAssets");function g1({asset:e,line:t,onOpen:n,featured:r}){let s=wo(),{state:i,code:l,asset:c}=mr(e.path,e.version);if(i==="none")return hs?a(hs,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(yn,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(g1,"ReplyImage");var Lt=or(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Sf(e.text,t),i=Ts(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(f=>f.path===c.path),u=a(g1,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(hs?a(hs,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));function Ln(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(Ln,"deriveTurns");function Qr(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(S=>S.kind==="clarify");for(let S of e.items)if((S.
kind==="assistant"||S.kind==="thought")&&!S.held&&S.text.trim())n.push({type:S.kind==="thought"?"thought":"text",item:S});else if(S.kind==="tools")for(let N of S.tools){let R=Je(N.name),C=R==="build_r\
eport"&&N.state!=="failed"?N.info?.report??N.report:null;C&&(l=C,c=N.info?.reportedAt??N.finishedAt??N.startedAt??null),!ua.has(R)&&!(R==="clarify"&&d)&&n.push({type:"step",tool:N})}else S.kind==="cla\
rify"||S.kind==="approval"?S.answered?n.push({type:"asked",item:S}):r.push(S):S.kind==="error"?s.push(S):S.kind==="end"&&(i=S);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
S=>S.type!=="text"),h=u===-1||u>=p?p:u,f=Math.max(h,n.slice(0,p).findLastIndex(S=>S.type!=="text")+1),g=n.slice(0,h),b=n.slice(f,p),y=[...n.slice(h,f),...n.slice(p)].map(S=>S.type==="text"?{type:"note",
item:S.item}:S),x=y.filter(S=>S.type==="step").map(S=>S.tool),w=[],A=[];for(let S of x){let N=kf(S,t),R=new Map;for(let C of Ef(S,t)){let P=w.findIndex(K=>K.path===C),T=x1.test(Je(S.name))&&(P===-1||w[P].
looked);P!==-1&&w.splice(P,1);let B={path:C,version:S.id,kind:jn(C),step:_e(S)[1],at:S.startedAt??null,looked:T};w.push(B),R.set(C,B),!N.length&&!T&&B.kind==="Playtest frame"&&A.push(B)}for(let C of N)
A.push(R.get(C))}let k=x.filter(S=>jc.has(Je(S.name))),v=k[k.length-1]??null,E=[...x].reverse().find(S=>Je(S.name)==="present_game"&&S.state==="done")??null;return{intro:g.map(S=>S.item),outro:b.map(S=>S.
item),replies:n.filter(S=>S.type==="text").map(S=>S.item),entries:y,steps:x,prompts:r,errors:s,end:i,assets:w,frames:A,built:k.some(S=>S.state==="done"),buildFailed:v?.state==="failed"?v.info?.error??
"The build failed.":null,buildState:Hc(Lc(e)),report:l,reportAt:c,note:E?.info?.note??null,unfinished:hc(l?.unfinished,E?.info?.unfinished),running:x.find(S=>S.state==="running")??null}}o(Qr,"turnPart\
s");var b1=new Set(["rom_build","web_build"]);function Lc(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)b1.has(Je(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Lc,"lastCompile");function Hc(e){return e?e.state==="done"?"built":e.state:null}o(Hc,"compileState");function Kf(e){return Je(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Kf,"isGameBuild");function ma(e){let t=[];return e.forEach((n,r)=>{let s=Lc(n),i=Hc(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind===
"tools")for(let f of h.tools){Je(f.name)==="build_report"&&f.state!=="failed"?l=f.info?.report??f.report??l:Je(f.name)==="present_game"&&f.state==="done"&&(c=f.info?.unfinished??null);for(let g of f.state===
"failed"?[]:f.info?.images??[])jn(g)==="Playtest frame"&&(p={path:g,version:f.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim().split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(u?u.length>48?`${u.slice(0,47)}…`:u:`Build ${t.length+1}`),endAt:d,unfinished:!!hc(l?.unfinished,c),buildRef:Kf(s)?s.info?.buildRef??
null:null,resultCall:Kf(s)?s.resultCall??null:null,thumb:p})}),t}o(ma,"buildHistory");function Nf(e){let t=Hc(Lc(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&jc.has(Je(r.name))))}o(Nf,"turnBuilt");var x1=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function fa(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ts(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(fa,"madeAssets");function Cf(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(Cf,"ago");function Ht(e,t=1e3){let[n,
r]=M(()=>Date.now());return U(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(Ht,"useNow");function Go(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(Go,"spanWords");function Uo(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Uo,"clock");function wn(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(wn,"timeOfDa\
y");var y1={failed:"error",stopped:"debug-stop",unknown:"question"},A1=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Xr=or(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=_e(t),d=t.state==="running",p=wf(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(z,{name:y1[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Je(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(mf,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Go(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),A1);var w1=[],v1=[];function Bf(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(Xr,{assets:w1,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Lt,{featuredPaths:v1,item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!ua.has(Je(l.name))));return s(),n}o(Bf,"workBlo\
cks");var k1=o(e=>e.name===cr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Mf=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(k1):[]),"spawnSteps"),ha=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Rf=o((e,t)=>!!ha(e)&&ha(e).slice(0,400)===ha(t).slice(0,400),"sameGoal");function Pf(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:ha(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Pf,"helperOf");function E1(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(S=>S.index===g)??null,y=i?.results.find(S=>S.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,w=c[g]??"",A=o(S=>x?S.id===x:!r.has(S.id)&&(l.size?l.has(S.delegationId)&&(S.taskIndex==null?Rf(S.goal,w):S.taskIndex===g):(S.taskIndex==null||S.taskIndex===g)&&Rf(S.goal,w)),"matc\
hes"),k=b?null:t.find(S=>!n.has(S.id)&&A(S))??null;k&&n.add(k.id);let v=i?Hi(s,i,g):null,E={delegationId:p,callId:u,index:g,goal:w};h.push(Pf(`${e.id}:${g}`,g,w,{found:k,task:v,result:y,id:x,origin:E,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(E1,"spawnHelpers");function S1(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(S1,"noticedHelper");function K1(e){let t=e.flatMap(Mf).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(K1,"namedIds");function ga(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:K1(e),notices:Li(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=Mf(d).reverse().map(u=>E1(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Pf(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:S1(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(f=>f.stepId),notice:h})}return c}o(
ga,"helperGroups");var N1=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function ba(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&N1(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(ba,"findHelper");function Tf(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(Tf,
"withoutHelperSteps");var Of=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1ElEQVR42qWYbWiVZRjHf+c552w7czm3qSsLp2wOsbZelJwv","y4gE5yCCohWtMCrqSxb1oYJKCBIK6kMUReQgSXohoqiQXlFKzGjarHxbrtZctpatbe7\
lbOecpy//e1zePWfTeuDhOee5X67/","9fa/rvuJMfMVB3JAaN6VAyuBdcAaoBr4C+gGDgGfAHuAUbNH9ixkEZthLCYwAJcB9cD5wAngMPAzsAy4DbjH7BcK2HbgJWD4","XEDls4q71ktjZyV3DwLbgHmat1wgQgl2834CNmhO8H/AXCANLYisgFlwfwIbtaYa6NL7S\
d1u3Z3/BZSbvAHoMUIzERYKjcDQ","gFoLpAUiqzljuhvOBZSbdKsRMgGcNv9zEjIB/KLfLwC3AO8AddrjWQ94D/Am0AJUmPicEcxG4AjQJ6scBvql8bAn5BXgCa07","D/hCwR1T4HcDb8iFW4yyz0xnpbg2CIX8EoFYBJwCngMuBL4FngZelJX2AluV2o8Dm+SOXqB\
dcRUCB4CDQAlQDFwP3AS8Bfwt","UGEUIIArgN3Al8qM48Ax4DXgd4EFOAm8C4wAcwW6ASgEGoEO4HuBeA8oBVo1JwHUCvjeKEAJvZgL3A+MyxrLBXAhkARScluh","4ZkTiq9Sk3kx4GrgawnrF3f1aK8RzWmRtdPGQ2dcTWLagYhMsoHZmyfbLPfsk/bHDC+556jWT\
8qaPudNBVYjUGYsZktFzizs","NOwdmjG7V63JokGle7FiMiXgCeBaY+1/bbJQAyltFBj+CaRRJfCdCdiMAeXXuouBGtFAHJgjD9hyNS2gmOdLJ6RdnJPU3Abg","UwlJ6hnodoLmKKBzwCygAJht3OVkLgXmS2bMBjXAb2YgNEL6gHtV1WtlofdVVIsVlI7Z6z2lAqN\
cIOsPiF5CAa8F/tD4GYV3","hSaN69kFPKzsc9dVwDfAUeBl8ZO7apRBNv56RRcu6E+KTlwFCE19S1geCrQ4rhajV+n9gwpsh+YO6dmq+FkrVu+XtndrXUyU","8DawH6iSywrE3guMF/qAD6JS35m3BbhdaXtQfJLQggSwBGgDHlCDVqR1SxQjzkKZiMKcE2EOGSse8\
OIvb7O2A/hcvRBm0Wy5","qsxT5PKItiTqdzfwq3k/DCy2e9kCF8oKgTTer4xKmA2H5NIBr2Iv9rpLX0H3e55qGLJciZJhao5fcV0DllJNq1Qlj5k7MD53","gurOst8qVCyljew1UbGDEVJimJWIcmJJ0D3rzf8wDxgXyHFlma0SgauFiYiF5bJMtdJ5TPWpOyLmstK\
4xos1H0hMQV8ki0+a","8Tq1O11AYDcIDKBZwCpps1ocVOHFg3tWeoHZJT7zrwm5qsKMpyVrddQpKG5YN1TwNYpjouLNzV9lXJVWFzkSUecG9D6jvdOq","izkdJgDigdi43GTIIj1Lgbu0uNBwUdxr7GoMyH3A63liM6V94qKPcdMPXam4zQbmgOd8vcwQWqss4E4RG\
XOayJlOwdWsbuBJ","xYrNwiEDxoFMyWI5KVXl3NCkvsUF4EovxduAG0WSNwOP6U5pvMwAalax7PB4KRUR6EkFd0ZAp6hjUFZKAjeY4BudpjsMdaIA","eNDMa9a7nV7PFOahjkOSFZqTCbv04rhZsMNU6oypRxkBdtX6DhVR18J+KKDZaRSxgDpNh/GqTdOPzUeEh+T\
zStWdnPG9a8yS","+t8mRX7UXs1ya5CHGEOPw0rM3iUO0CllzyPSeL6astNqQRLmRGFLzIjc9SiwWWntuCVnQLgkiHlfR0JzisWSZQHwfMTJdCvw","lXeiyBr3LjXrUZ/zkVk/FvEdYCDP94GcDqIkFA+bdUbfIndtB65R4Zs0LnI1p0r99RGtB7hIMbZT3LVCibFL8\
VguzisSM1eZ","9jamYj7lz6T5KNUuV7kGardnnZxh8gU6VG5TIqxXb/SZGNtP9xLgOlmj0+x1VGORpaNJXyqeAi5VQ+9/hHIb7dG9SdYuF5j7","vNNx3DsQNimrMjoerXMe+AfFIDoJML+CnwAAAABJRU5ErkJggg=="].join("");var If=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAGjElEQVR42p2Ya4xdVRXHf+vOTOv0RTtTKILpIy0Eqx3UEktb","WgyhSUuNftCkEEElEtEPYgIflARpopGIiTESiMQAiVWCGmNiIiGAGgw2WANqFXkIFIc\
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
AAASUVO","RK5CYII="].join("");var Yc=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">%0A  <rect width="32" he','ight="32" rx="7" fill="%23f9f7f5"/>%0A  <g transform="translate(3.2 3.\
2) scale(0.301176)">%0A   ',' <path d="M81.7059 54.1818C78.5142 54.6039 55.4095 56.7847 55.4095 56.7847C55.4095 56.7847 73.55',"55 41.8118 75.8594 40.0496L72.5652 32.0864L53.2692 51.3455C47.3171 57.28\
57 49.3284 62.1476 57.73","76 62.1466L85 62.1447L81.7059 54.1818ZM12.4348 32.0864L9.14057 40.0496C11.4445 41.8118 29.5906 5","6.7847 29.5906 56.7847C29.5906 56.7847 6.48583 54.6039 3.29425 54.1818L3.8\
147e-06 62.1447L27.262","5 62.1466C35.6717 62.1476 37.683 57.2857 31.7308 51.3455L12.4348 32.0864ZM58.7645 22.8534L48.344","5 48.046C45.1308 55.8169 39.8694 55.8169 36.6556 48.046L26.2356 22.8534H34.8\
532C35.6009 25.6561 ",'42.5 48.1476 42.5 48.1476C42.5 48.1476 49.3169 25.9641 50.147 22.8534H58.7645Z" fill="%23280016"',"/>%0A  </g>%0A</svg>%0A"].join("");var Df=["data:image/svg+xml,",'<svg width="1024" height="730" viewBox="0 0 1024 730" fill="none" xmlns="http://www.w3.org/2000/','svg">%0A<path d="M795.893 0C915.776 0 1012.95 97.9963 1012.95 218.88C1\
012.95 339.764 915.776 437',".76 795.893 437.76L1011.2 654.869C1038.55 682.447 1019.18 729.6 980.504 729.6H361.77C161.97 729.","6 0 566.273 0 364.8C0 163.327 161.97 0 361.77 0L795.893 0ZM361.77 145.92\
C241.89 145.92 144.708 2","43.916 144.708 364.8C144.708 485.684 241.89 583.68 361.77 583.68C481.649 583.68 578.831 485.684 ",'578.831 364.8C578.831 243.916 481.649 145.92 361.77 145.92Z" fill="%237624\
F4"/>%0A</svg>%0A'].join("");var Gf=["data:image/svg+xml,",'<svg width="1024" height="730" viewBox="0 0 1024 730" fill="none" xmlns="http://www.w3.org/2000/','svg">%0A<path d="M795.893 0C915.776 0 1012.95 97.9963 1012.95 218.88C1\
012.95 339.764 915.776 437',".76 795.893 437.76L1011.2 654.869C1038.55 682.447 1019.18 729.6 980.504 729.6H361.77C161.97 729.","6 0 566.273 0 364.8C0 163.327 161.97 0 361.77 0L795.893 0ZM361.77 145.92\
C241.89 145.92 144.708 2","43.916 144.708 364.8C144.708 485.684 241.89 583.68 361.77 583.68C481.649 583.68 578.831 485.684 ",'578.831 364.8C578.831 243.916 481.649 145.92 361.77 145.92Z" fill="%23C8FF\
00"/>%0A</svg>%0A'].join("");var Vc=["data:image/svg+xml,",'<svg width="24" height="15" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">%','0A<path d="M24 14.8323V14.8326H14.3246L9.16716 9.67507V14.8326H0V14.83\
14L9.16716 5.66422V0H9.167','74L24 14.8323Z" fill="black"/>%0A</svg>%0A'].join("");var Qc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFnklEQVR42r2YTWwdZxWGn++bGceOXcdOUggISFuElMobQoyE","UFGVIBCgogpVQiqJhMSCClQoYpFNViy7QCzYAItKqI0XBFVFiHaBBFkQWNhxo0JRq9I\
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
"");var Xc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHBklEQVR42rWYf3BU1RXHP+e+TUjAYFFUAkgbJdkElELpWBlR","oR2czghURx4bpGUcxTJjC5VqsglM66IWslGLYse21im2tTXJ2jJIS51SCtoWtKgjyo9\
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
xz5R478","fIP3PJ0uIXrV5+uatqros2mG/8w/G4oKO24UcSrK615+7ZxwXF15NTDOg36iLx3+w/p9R2yp6fh42oD/EQYSSPEMR3LNJeIk","RYgDeUCfgCQSSXp0ckF+WPXZyusbjqE8qCq7sbLmQtSy/wdYQsgp+B/9aQAAAABJRU5ErkJggg=="].join("");var zf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFXklEQVR42qWYeWxUVRTGfzMthRJpi+KWEJYYlQpStQQ3xEgN","oqEYG1fUmKitRmlcgok7+ocaFDHBKouoAdcooiaCKJqgMWKAuCGopEUR0CpIStCCXeb\
5z3ebL9c3w6g3eZk3dz33O+d855yX","obiWBXL6nQacB5wEDAH+ADYDHwFvAL8DGaBEazP6zelJ+J8tbHwu8Ik2zPf8ANxUxH6ZfIOZIpGZCTymvu3AK8AG4FdgEDAG","uASo1ZyXgGXASKAc2CcU1+k9CNb7b5DJ6vc6Q+AJqSlfexToKoDgj8AsoCo6oyg1ZYFRu\
lEC3GXjpUCZqfMw4D7gJ83tBdYD","8yXkc8B3JthGQzNbDDL99P6MNnjTBCmJNrkC+MYOeweYYMKGViaH+FzzdgGnHEwo3+QYoAPoAcbJ3kptfAKwygTZAFyYsmf/","aN/BwAqt2QxUau9MPmFGA4vlvgnwpW4QFgw35BKgXUZfbiiGVh6pOSBfaajekwJG359GoRI\
Oy8ljQjtChhnGFwIjUmCvESe1","AbdIXcGrw3uDGfpA9/ogzO120PPAU3pfZAedrL4OYFJ0+yDwbKAz8q51wNRofrl4KwEmxpeqk2ckwP2GVgIssI3GCLWtKeq5","3g5IgBeAGcD31rdclwrtVe3X5PuVyUUTYJ5Bd2uKQCeqb5shWwessUM/BM6xNYcCDwJ7NX4Ae\
FxcNEd9MzW3H/KMRAxcaQc1","FxCoVWgtSSG/pcBRKWHiBOBlm/etHCYRkn0ILRRss9U5oIBAY6XaTrtxt8hvrqm9Q0Q5KEW1k4GPI8epc+daq4EG3aaQQDVR","aHhbHBXaqSLGML5JMS42/oxQCVHgRc8QtkSW3j8SaKGpcayIci9wcUQbJRF77zXBVgKn58kgwrx\
rw+AX6jg/UtkMwdliLlmj","uVvtpiV5UoudEn6fqWY+MMxCCcANtmdl1txydMTcA7T5JHlNDthvwg20g7AkLJHtlOr/RRIkA9wIfCY1d2vOYhn3SJlNn4Tr","dVCpFo8HdhjsC4B63XpbzK72npFA7Vo3XGNnW8RvjrRxt4RfgvKb7ZrYGME5FHhSQiTyrh5TWRyD3\
Jt+0ZpRxsDP6uDGSKBA","PWuzwG7gIQ3MkaF1aZMdus0Z8p5yCTAYuFJres2oe9R3jTit23LpEhGfR/aQX+/3YBzym0Ba+xQQS1Nu3QB8ZWp8FzgzSkne","t/EDwPE2Hoi0KbLT6er/wA+cakaZAJ8CU1LUMRC4E9hjc1v0hP+/6dbdBxEoUExYO9cPusMi80bb/DW\
FjNjNDxeh5aLQ0QIc","K7dPgOMKCJRVhrArMLYnXsGQ3wNOU5XRKaZdCzys3DlUCuOUC4X1q4CzxF/bIlXnK4VyCjtDVNetcYSa3fUsVCyz27cCtymN","SCwNvTxSbUZelhNaMUJXmxMlwF8KO/+g8UShpCy64QUW88KzB7gXqEgx/npVtAlQbf1L1fc08Lrt1eiyB\
MgHGR/Vmxqzlqvc","rIC5xGzD3bhaKa+jV2UCLY9sbqehm5pTz9LEr8UjQZDSqIqIPa8KeCBKwuYCR5rQ/SxM/azxEfnKoHDLKqP3Fcr2XOiyFAOd","LiTCrd+yesuFnih02oGj8zB9aulcKzcMJVBDhEpQ5WSlq4nFwmkpKUk4cLWV4wH5oqrWIJQzcpuYfJ7sZ5O\
NbVH+fUhUZrua","H7FqdZi0UXRdHyZWKAq3Fvh40CV+yteGKqCG+ZcerHTOFCCuXgsVtYraFQoJbcBVehCay2RLf8qYxwOXifS6xHOL/stnGPJk","g2mtKaq70p7VFoBLijm0mDlZ80SvFhLRQ4PCRrVSiN2KhyslkH/8Ktj+Bpo61yAZ1ur8AAAAAElFTkSuQmCC"].
join("");var Ff=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1klEQVR42qWYeYjVVRTHv/e9mdGRdNzKBDEjTM0tG8ksFTds","wYWGzLIiqLQwhxYM2q0/KrQyMMs0K7SsyKUCNcsWlchQKc20NLXMLMsFZUxNx/fpn3P\
ldPnNm5EOPH6/d5dzz/2e/RfUAAJy","IYQCkJM0UtKVki6W1FrSEUlbJK2StCiEcAAIkvK2PdizIKkQQkD/h4C8PYcCX1KcfgYm1MfPBM6k0EBkJkl61oZ3S3pH0npJ","f0pqKqmbpNGSKm3NfEkLJZ0vqVxSjaG4NoRQEwULIZw6E2Ry9rzdIfAC0LrInqnAiSII/\
gJMBpr7MxqkJiAHdAZqjNlDbr4E","KHPqbAU8Bvxqa08B64CZJuTrwI9OsE1AZYOEMkFK7f1VY/C+EyTvmQA3At+7w5YA/aKwbl0ZMBL4xtbtAy4pKpRnAlwAHAJq","gd5AAErcfD9guRNkPTAqg2ejhG8LYKnt2QJUGO9Qlzd1BeYAB2zTBkMt2Px5DjmAvcAkoDy\
i6HiWJ2qOyFc4VB9JwfDCjDNU","IhWA+W7dOWaYkWYBHVLYgZ7AImAHcA9QZuPBvVc5Q28S570w97uD3gBesvfZ7qBeNnYIGOxv7wSeAhxNvGstMDxBq9ziFsCA","/1wKGGKeAfC4QwvgFceom6G2M0M9d7gDAN4EJgJb3dhioJfb867xG3+an1n/Otsw3UF7b4ZA3\
W1sl0N2CLDSHfoZMMjtaQk8","CRy2+ePA80Bz4Dkbm2RrSwWMssHdZmzxoOoiAm03tOZmBL95wLlpmgAuAt52634whwGY6BGaZbBNscHGRQTqYao96m580oLf","NKf2QxYom2aodhiwOnGcIaedC1hjE1WmqmIC9UxSw4dAbzffxwJjpM3A6AzjD2ZfMQu8ZWN5Ads\
SS2+UCDTLqbGHBcrDwHVJ","qskn0fuwE2wZ0LeOCiKuuy1OfmsDVycqm2hwznAppaet3elums8qLYA9JnyNU81MoH1MJfa8M/IEKnKStkpCUtck6je28mQw","MCiEUJB0zOZyQBMrtgpuTyGEgNlOic1dK2mm8bpL0tem5pOmwjmSNlipUpWT9IUtHmOBqdZuuVrSH\
kldJH1uttRJ0qlidZTL","SUgqlfRTCGGCpIF2+baS+tplSqwmWmDrBwpobS4PMC6Bsx3wokGPeVdtVFlGQvbe9Ift6exqq9dMdeMS84ihZ00uhLBf0lPG","5zlgaAjhhFWLv4UQqiVdLmmJVX95SS2AmyQphHAqGnUIodYOuFVShaSTpsaCCV5q6HoU5Uyh3BdjMWj\
VWEIsybh1FbDRec9H","wBVJSfKJmz8OdHLzMZDGVNHYHGOsjX/qY8NwgzPSV8BVGTGkCfAgcNCtnWG/SH8BxyxoFhMohpi4d5o/6AGXmTc55u8B3VM3","B862gFZIUscMoKO5PcCFRQTKWYWwL0bsnNNnmT0/lnSZdRlHrZtYAzwtqZXrFHpL6uD2L5fUP4QwUdIuc\
/u6KA8ECyVTrb9b","JWmlR6japJybpIqF7vbbgfusjMCVoTcktU4wLysAHTMQusX+x2z/D9AnK4xjqaQsMeZrXM6LdBB4FGiWYfwjgCO2rosbn2dj","LwMLHK9xPrnGUN/UxaMRrlOIMaQUuNsS5txoG75AB7oA8xP0mjuBFic2tyeiW1dNPdkWfgdUOEH87RtleF5\
z4ImkCJsGtHFC","l7rq8Xeb75DZBsVbGuPY0C0FWiaJsywjVYw1JCJ9EPutROgBhs5eoG1WpK+rda40N4wtUJVHxalymJWrkdYBI9OSxKG/Irbj","DvlcQ/v5yiQi77BIPt3sZ7Ob22b191lJm+3V/IzrVtubNnJn+pGhGfCwuXpddMLiU1282llCjXR9ff18qKulj\
gHQmrhKSZ0l","NbNEuEPSzfaTpI32+WWLpL8ltZF0qaQxFvROSKoOIcw+488wiaHn61kzPum7smhFTMD18av3g5UruHKubMB+sTqskFQlqb8V","c+WS9kvaJGlZCGGF//hV33n/AiTQL8b0eEBSAAAAAElFTkSuQmCC"].join("");var Wf=["data:image/svg+xml,",'<svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/200','0/svg">%0A<path d="M395.479 633.828L735.91 381.105C752.599 368.715 776\
.454 373.548 784.406 392.7',"92C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.27","7L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776\
 672.843 927.708 535.937"," 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1",'021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916" fill="%230A\
0A0A"/>%0A<path d="M32',"5.226 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634",".026 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C53\
3.19 86.9942 367.693"," 115.465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739",' 828.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.\
339" fill="%230A0A','0A"/>%0A</svg>%0A'].join("");var jf=["data:image/svg+xml,",'<svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/200','0/svg">%0A<path d="M395.479 633.828L735.91 381.105C752.599 368.715 776\
.454 373.548 784.406 392.7',"92C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.27","7L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776\
 672.843 927.708 535.937"," 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1",'021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916" fill="white\
"/>%0A<path d="M325.22',"6 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634.026"," 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C533.19\
 86.9942 367.693 115",".465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739 828",'.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.339"\
 fill="white"/>%0A',"</svg>%0A"].join("");var Zc=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="17.5 27.7 135.6 135.6">%0A  <path fill="%23082D','FF" d="M130.06,43.66h-33.37c0-1.42-.37-2.84-1.1-4.11l-4.47-7.74c-1.47-\
2.54-4.18-4.11-7.12-4.11h-',"8.93c-2.94,0-5.65,1.57-7.12,4.11l-13.68,23.69c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74c1.47,2.54,4.","18,4.11,7.12,4.11h64.19c2.94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1\
.47-5.67,0-8.22l-4.47-7.",'74c-1.47-2.54-4.18-4.11-7.12-4.11Z" />%0A  <path fill="%23082DFF" d="M19.75,83.66l16.68,28.9c-1.',"23.71-2.27,1.74-3.01,3.01l-4.47,7.74c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74\
c1.47,2.54,4.18,4.11,7",".12,4.11h27.35c2.94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1.47-5.67,0-8.22l-32.1-55.59c-1.47","-2.54-4.18-4.11-7.12-4.11h-8.93c-2.94,0-5.65,1.57-7.12,4.11l-4.47,7.74c-1.47\
,2.54-1.47,5.67,0,8.",'22Z" />%0A  <path fill="%23082DFF" d="M109.55,159.19l16.68-28.9c1.23.71,2.64,1.1,4.11,1.1h8.93c2',".94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1.47-5.67,0-8.22l-13.68-23.69c-1\
.47-2.54-4.18-4.11","-7.12-4.11h-8.93c-2.94,0-5.65,1.57-7.12,4.11l-32.1,55.59c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74c1",'.47,2.54,4.18,4.11,7.12,4.11h8.93c2.94,0,5.65-1.57,7.12-4.11Z" />%0A</svg>%0A'].
join("");var Jc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABU0lEQVR42u2XMW6DMBSGP1DkNb1BjpAr0KkeLCU5QejKkt6g","OUJygpITJJEY2MoVeoP0Bu3KQpdHh8rBJgLRqvwTwvb7f377vWeChyfDkAgZGKOAUcC\
kfsjLbAlsgbljzb1WprAN5GUWAa+O","9W/AVitz+nYgL7MUOHqQ76+RA8jY3hFjDhyFk6BKiIEXx6JP4KSViX1sleBLYOqY+hhUCRdgZhl8B05AUdvVFrKtkYixcgRV","QmVTppVJuzxseZlZnbZlwblrcjkfKXD2ERD3mHWxU4BW5qMvdlvsSYs9jORA+aBoStebB\
Aj5c4v5xd8qxR5Ifb8KuHQuQCtz","aRP45m6Yl9ldX3bbYodXrO4LqY+AhZRNeijFi5/vf0UzGrQdh9IkDo6JU2Cdl9nOg3wHrD3ID1qZNJQUi4GVXJeasJGS3FSu","Nx5XslXtZjD+GY0C/r2AL3Dbem2/HdotAAAAAElFTkSuQmCC"].join("");var _c=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAGa0lEQVR42u2YW0hUXRvH/2vtPTOKhxoNOqAdpDxkMXWRKRaG","Qd11pNCLRMmBssI0IngLQiksESOqq0KoICw6EUkYk5CR4qECKyzsQi9KxXJm0HLj7L3\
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
ZGUF6ejra","2toiykRWVhaGh4cxMDAAANi5cydWrFiB9+/f48GDB5iYmPiRDn0V/8Td/v+sY9PXMinllNuFVd/CozadXXi+Wb4suJ+9sYg/","fz/+3O1/AdDvBCVVANp/FZv/MowAoP0HbVq+SmcMIWQAAAAASUVORK5CYII="].join("");var $c=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADN0lEQVR42u3XW4hWVRgG4GfN5DQahYqVWjMTzaa8qCAy/AsL","oahIw6Kxk246QdFpgm4SKogwCLv7KaIDFhhZTAcyootqOkK7IJq6qtzaWFGIhzCkccy\
Z3YXrz800/7gnBW9m3e13fet73/Ud","1lo7FEXhaI4WR3lMCQiTsu4tpuMmLMMinBR9bMeX2IgN6uGvIy+gt1iFJzH3EJbb8aB6ePHICOgtpuFZ3DrO7DBGMX2cuXW4","Uz3sP9waeG4M+Rbcgw710K4eZqAD9+Knkt1tce1hRKC3uBGvlJAXcJ962NvEvh3P4JYSm\
qqHlycvoLdowyDmReR59XBHhZSF","GP6GiG3oUg/Dk03BdSXyX3B/pWKthwJ3R/E/4HssbGZ+zASulpbdqoehyh1TD0N6i9OjmEnWQJafgxW2HH8ZjrO3dZ+5Q++Z","Pfy0WvJbJQHri/lYhQsxC7vxLfqk4bvxBWT5rFhA1zdx+zeewGNqyf4mxNPwCFZjWhM/r+E\
uafjjoIAsn4ePcUaF/X2EFWrJ","zjHkM/AmLq/g40cskYbfgywP+BSL42QRW+9V/IoFsaguKjnIcYVasjmSn4h3cX7J5jM8FclOjZFdWYr657g4yPKr8VYER3Ct","WvL2mLoIeABrS50zoJacG8n7cVZpxWqslY4pwvXFcryB1ohcE2T5RlwVgcfVkoebBi7Ll2MDd\
mGJTd17Y0qSaDGK26XhpQkK","dA0eil/vBFm+E7Mj0KWW/Dxh9rL8POy2qXsE76O7VKQrpaHvEB3Sia3xa1eQ5Y0w7VNLjq3YZkks2lNK5D3SsLHi+mG0NU7C","PRFuk+UzKyw+G5+UyIdw5STIZzbIsacFA6XpGyqQ92N+wwGWScMHk3jWlDkGWuLB0BhrZHnShHx\
RbK05EfkTl0pDf2XqA6lb","Uz6UgixvjxdGVwR34FG8rpZsiwsXxz4/oWSzVBq+qkh8Mnqi38YGtmJB4yS8AB+O87IZMtK62WBnt9GW8ty+mPsqo21cv1wi","DV+U74KF6MNp/2IjrZts7egw0tp+BB/Cg7Fjvv7vbXggHTejx0jrHIOdZ47Z+f8dO/BNPHHXSQ8+T\
sLUr9mUgKMt4B+B4voP","aiZMiQAAAABJRU5ErkJggg=="].join("");var ed=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAALJElEQVR42u1XZ1hU1xZd597pFEea2JUgikQFFcWORnyxRU1g","EoNPTbHHSsSokRFjrDEqRI3RaLA7o8byhNiw0hEFRFEQEB0VAZEZBphy734/SHmmfIn\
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
8Gf4LLGRRbhEQvgEAAAAASUVORK5CYII="].join("");var td=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAG60lEQVR42u2YXWxcRxWAv7l37/7/eHdt73rXzp8TO3YcJyZu","TOIotkSBQKoClQpqVSoeQEJVeUB94JlKRUKIVqAKCZBAqOWnaqWK0lYQUCE0TpMKJ07\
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
9ZJ/ed2","4wyfA77zP34ggB9TWfg8k6fGWJor46rSCLdHCO/fhlAuAr8HXhFCTN9LXeYB2lfK5giQBi4KIcY2GJ9YKbNjK5foJHBJCLF4","/+/Fffmk5b8qjcJ3D2n9EAAAAABJRU5ErkJggg=="].join("");var nd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAIZ0lEQVR42s2YbaxcRRnHf8/MnHN2977f2t6+oSUEsSBF0ooY","EtEPGKN8MIa9CA0QE1JMAPElaKIJy2pCIgbfICSCUYEophtionwo+NI0JobEVGiiJsR\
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
V","vJ2iYLRatXoOQT/LRZW3CXBK8/KOfOn6H5T/AFHnWOqHp7fcAAAAAElFTkSuQmCC"].join("");var rd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFDElEQVR42u2YW2yURRTHf2e++XapUJVL0QeCdzDBSxBKJEpo","2bZEEhMvocbLg6gxgg9egICXQAsoJCKJxmui6IvWtN4SE6Fla31QiriggRAFMRA0GjZ\
QgS2wu9/sd3xgG6DsLqVrNFHPy87O","/M+Zf86cy8wH/8u/TX6/ZWLVbzWTRpVrZ9rzqaqapiNntSOlFpM1E4Zhz9uniqqXGXtxx7ajgyFT05QcZvzz9gFqI0PHdiyU","onZMKUOHKzIBSlKUZMo75gbrnYoRVQGQBJJeFFeWqxVET/Gki3v3BnF7xG3w7immUxCjK\
qjK2fYzAzhTFdBTpuqASoT6Empn","YkQUES2LkIIkY9WvJmPVr+hZ4q20m1VmrEgtjz2XWlYWoZ6G6jHAPODR/HhQMrP5yHBEnlHk2ZtXHho+aELZrOcVGveXCa2z","IxNaZ0eKrbc3XdCjcJ/CfV89deEfpfa05daXqa2zK4Iw3AlozTv3j/9yzrvpQriuZ4a9PxB\
7plxC2Yq0AD4QyQw9KuUWxrIJ","bbn1s2PHjbnquDFXdTe2HS9WGH2VncY3Oxte0KF/6ZGpyK8oKPJL39yOxrbefunZiwBCCoBo5SjC3HCArEtXAUf/MkLWuGYX","2nXWuM19c5M+uHMugm6566M3ALwwtzzw/N3WuRYAk0MHWjRKErKBd1C93GFAPVIHAKQWB25jH\
2bKx7ePDLO8hsLU1tmt3Y1t","PTKTJAQvFbIZcaWplYyhqq+/TilmvGKuHv3ljl4AbWd0ttN/XNsZDbD5jk8OispCFV3Q3djWUwhjLDrgEzgb4KLOb/af1qc8","+7SoPuaMvQTcEwDf3v3h6lIY41TDvF9CK1IWof0zpjxiJNSqzsSbAGqkRUK9Qo209GGu/PyWKMD\
uWesyxTB9Erq0DPo+9Gts","ysgIegAgau3IC9q7ewoWRg13oeiw45XjChXGhqbUaOfLfgDjeZfEF1fsG5CHVBHXaZ9SlZRvg9eldvPB/bEpi5BQC5EB0Fxw","EeKNAUgPOXQxsLc/pqOpMjljRe9CDDa+uGKfdmED588V0UobcytFTsbYaR5KfxEd74W5H/N/E6GaB\
6L12e2nxccG7x4VeV1E","H7GxXMuNLbdd6sTbA2A1d9mmuz/d2x9zqn5mQ+RaI+FaYDJALvTGDWnI/FQwy6K1mV3AGiAEJhsJE0HcLtEE/smaJ+OA8/O/","Ra4tZ2I0gR/E7RIjYSJPJgTWROszu4umvQjq17n5CNMQfgQiQLM7bLdm4341gP3DLddQqu1Bt6JoHPT\
DZOKR69whuwloBiKC","/gzU+XVu/qnHVbQO+TG30Ro3EaUZCFCuEXRjELerqMKPNAQJaSRXNFMayUUaggSXY4JOu8gQfgvcADjgZS+Xu96vc13nVBil","lrRf75rUSDXwXT4BFuWctz3osNNPBvXQnnxvOpofn7gFbPBvdIfs9yir8p7eoSI3+XXuMZlZvJcNqMNoA\
t8dtk+iLMsbDwV9","y/Ny86WW3ur37rxcfKObG9v26EYq3DG7FFgAeHmvvGizbqnMIlPWu6y/ZNoj1xgvXAtUn1DWPSrykB9zXwAEHfYmDG8D4/Mq","21RkTiQWbB3oHud8cdcurHN2AcJSYAiggr6Wz655eZtplGZr3eoTzXjgMuiXRLoreqUX5t5Cmd5vqTtU82C\
0PvvD3/7uV0Wy","cf/hIG5TQdweCzrtIm3F+8c/SOh6Ruh6Rvz/aeY/KX8Cl5Q2QEQE2CQAAAAASUVORK5CYII="].join("");var od=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAbCAYAAAAULC3gAAAEnUlEQVR42q2XW2xUVRSGv393SlsqCiRUixE0kipIghHQkKjx","QQOUTuuDiFyUWFOUThusSghqsL6UmFQxTDuYisYYEUy90JlixVYRNSoPXmPUlEQwEJB\
W641LWzpn+TBTHKYz7dSyns45a2Xt","f6/9r3+vI8Zo/nU2zXkUWZRoTjcfNzcrmugvqbL75XmzIqGs9Znk8w3nvK3WfOO7mO3EVCfygT4zjjrI9uTdiWkZA3aVBxh0","MElfAX8l5pDZg0hFC2ts894t6hkJkFLuutJuluwRg0VAXgYbO51rurQ5pJNDcgW8k0C+o\
NOkDZEGWkCWHLfkIZvtsmzTeRVa","WmkX9cprAFttozu5caeNAiAJkAlsHLEKFmH2TknAXm5t5IHaWnNfdnO9wWWCeWCPAWfOVai03CZYnn0E3PA/6fQLnlZHtml/","UoUOAjOSDqYC7FHg2qQc7W5wJ5Znu8YABmA6ztpLKu2+pCq9NTTUXkwBBqQ3HEBpFSuBYsZ\
u2ZK94g/YhnNr+NwW4AQjs/n7","3Gxel3+NjSfbOoHLuYAm9Hi4UZsHmwRZCzA5TWd1elkqad2qg04+Fl1oMDESW50/YJvAFAnpUzndniLsCFgdZzSvdasOxnTI","eWWYAA7Hztv1mLxCmebHOZU9BlhP+wN2nWQ15p2/aed0R0tQHUOE0UzzYgKmZ8Mh1zBUBrgHb\
G0GhD8FtgNTAaIUiDeM7jaz","JcDvSSVMySsHFMQVY8j5Nod0MtKo7ZFGNxfTCuDXYQAdRm53boGWOaeFSZqUD0xLePfGeRxKB+jieMyM4bYfCWlnVrZmmtGR","JuRqzPP3dnt1LUF1CFUMk64zlaoDOEFXvLQLRmLE7uf159QBFUv2agp3LmixxBSAcKN2Cd5MySz\
ZJ+nWcAbH4s8zStfaNSOB","amrS2ZwTrhx4L4X7SjPdsnSNXRKjSazth7a5ezctILAD/yH37s2kd5qbFR1wWgb8kMJ9VW+2feMPRLdK1pTC/9uAaEtfIXPt","CdK9trTcJmQCqi2ov+VpOdCXqlKgajPmpjiwprag+tIC6h/PhwktOdnL8zZmqjLhbfoO9NQohKnH8\
1z9cAHu/XqdMrNgguSv","91fa/ExXyO2iHtiX0XViqtizTX8MCwjgbI4Lcq7b8CHbXVZpVyQHlwXsptJA9LWSarsxkU+SVgHdI6AJhUN6eyTQDmDvFvXI","U3lsjgJgqifbVxywosTgqKPX0Ep59oW/Kvrc4mrLAQg36Jih5UBvmnXaC/vdw5lU0SXwYQ+yZxKFLgv\
73F9lKwY/tAb1bVwY","hanG59mBsmqbBdDaqA/k6S6gPwWRDx3PozCzKSHJSgLROqGN5187fOakltiQbzXA9AT3GUNP5k2hoblW/SUBKxa2A5iYlDoq","CEdNT+wJ6cfRDvmVyOozHPAHMx03s/0OjhgqAgqBOUBO4h2GaVUkpJ2jAgSwpNJmOtlLwAJGZ12SKsINC\
peW24RoDkU+H5MG","oM+Dn9qC6h71b1CilQbsVpOtw1gYv7XT2c+GXjCP7SO19pgAJf405p9gTpZjjhnZiIkY/8hxVB5ft4R05EJMmv8Cvz3NNPhm","uNMAAAAASUVORK5CYII="].join("");var sd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADpUlEQVR42s2YT0jqWRTHv/enTqGBv0W6+Jn9mQjCR4s2LVwF","tYz5s5DqiQlBUNQsok0pFYRkiwIXMTEIEfxKKadZDNg+qEUt2szwKzKSMA17UhI9q9G\
fd1ZP3jyeV9Mx31ne+73nfLjn3nMv","B/jGjHw5QCltTSaT1lQqZeI4TlWJoNlsNq1WqyWe532EkIuvAlFKFbe3t79Go9EfRVHUx2IxUsmdEASB2my2Dw0NDX/qdLpR","Qoj8H6B4PP7b9va21ev1at4yRSMjIx8HBgb8er1+BAC4T2mKRqM/vTUMAHi9Xk0kEvmBU\
tqWA0omk+9FUdRV6yCLoqi7u7uz","5oBSqZQpEomQagFdXV2Rp6end5+nTJXJZKp21WVZBqVUBQBKltBsNqO9vb0opwcHB7i4uMDg4CBqamry6tLpNHw+H2RZ/uo8","E6inpwcWi6UgzOXlJba2tmC32zE5OcnUejyevDC5lJVjz8/PmJmZQUtLCyYmJpjak5MTbGx\
sMDXMHdrd3cXR0VHeeUopJElC","IpGAz+eDSpW/sD8+PsLhcCCbzZYOJEkSJEkquEsOhwNtbW1MjcvlQiwWK+ir7JSZzWb09/czNcFgEHt7e0X5KwuI53m4XC4Q","kr+ExeNxuN3uon2WBbSwsID6+nrWqw6n04mHh4fKA1ksFnR3dzM16+vrOD4+fpXfkoCMRiOmp\
qaYmtPTU6ytrb3a96uBFAoF","lpaWoFarmbVpenoa6XS68kDj4+Po6OhgapaXlxEOh0s6Cq8C6uzsxPDwMFNzeHiIQCBQ8kUpGqiurg5utxscl3/J/f09Zmdn","QSmtPJDD4YAgCMxnZG5uDolEoqxCWxRQb28v+vr6mJqdnR3s7++X/TdSFhLo9XrMz88zNeFwGCs\
rKzAYDDCZTMzKfX19zXwf","mUAcx2FxcRFarTavJpPJwOl0oqmpCaIoora2lgkfCARKB7Lb7ejq6mIGWF1dxfn5Ofx+f0GYslKmUCiQyWTg8XjyLn55eYHf","70drayuCwWBRAc/OzkoDkmUZoigWFSQUCiEUCv0vH34OAAghaaVSiWqZQqEAISSdA1Kr1VJjY2O2W\
kDNzc1Uo9H8lQPieX7L","ZrMlqgU0NDT0ged53+cpuxQE4Y+xsbHHt4YZHR39KAjC7qe2zJftmNWbm5ufNzc3dZFIhKskiNFozFqt1oTBYPhdp9P9QgjJ","5mtYfZ9MJt+nUql3HMd9V6GG1T8ajeZvrVbrI4SE8S3bv2DFadQ9pNEdAAAAAElFTkSuQmCC"].join(
"");var Lf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACMAAAAkCAYAAAAD3IPhAAAB8UlEQVR42tXXO0gcQRjA8f+sogGFiEFyRLBKlUrEaKz0yoQc","VhohQvARsbILWuQIhGCrportFYEgWORRWAgiRjBNBAshRTrBbS6KRkRxx2aEQ3d3dm/\
25cI2u/P47cx8O99Ahi6RRqf3PsjW","GhizJDkpWbeLfEEImTgmNysfyQt+Ak0Vjz/bRfEyccz99/IrgsKNKZL0WSksjE63x1LQbqWwZO64Gh3+WBkJpLV9yUot8BGo","rxwxYBo4DNlgP/DM491v4JNqfQPBAzVlZSFZbbzLvD0lnKvOr98PQ0JeAOcebR0DfUEbM\
sUM+kD+A/kwX2WC0Y1IPuziqRYz","FNXUmGJ0kN5qwyosZgS48Kh3CPSYxHgYzKgP5AB4YvrDCYrRQbqj+PsFwYz5QP4BXVH9inWY8aQgOsxrDeRx1JuUF2YCcDze","l8E9FYgD880HIoG5uLZvWeVdAhqygpHALtCeFYwETlX+YyWFWfOJqsp11hI35p0qlwf2NGV\
t4GlcmOK1si3AD00dB1gA6qLE","zPicQt8AZxrUFtARBeZtgHrdwN8Ao7QMDAPNcaedTcBSwCBY1DVmGo4HwADwCjgx7SuqQ1xJ7VU7Jo1EeaLcVZneolorqWJQ","UzWp8uDvYVG1wKbL8fbIEPULKABtwHOV92xzm65LEs9vRwINrIEAAAAASUVORK5CYII="].join(
"");var Hf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACMAAAAkCAYAAAAD3IPhAAACCElEQVR42tXXO2gUQRjA8f93BhUUDEowKFhZWQVJTFKZKxWD","lQ9QEI2KlZ3EwiCI2PqoTJtCEMHCR2EhBFFBGwWLgIWd4DUxQQ2i5P42VwS9vdu93Xs\
45e7MN7+dmW9mB3qoRDc63Xbdnetg","qiSDyovKDPeJsOOYwRvucZVXQP+ax/cqM3Gi45jt13xEMPnPFMlEqQsLY7jeY4OhUheWzMa6xiofSz2SSPNf5FmfegfYsHbE","gOmIWM4STT0MHEx4/S4i7taivyTYUZuyxZDnm7dwq3Ixqli/7M4IOab+Toj1XZ1IGygXR\
j3aAPJDLWf5qpYxKUakTMYhbgmj","Hi9kavJiUkD2t5RTWTHqaXU1od2yOt5ygmfBqGcaQJbUsVy7TVpMCsho7q0vDUadagD5qu4rZB9uhlHPdgTSDKOeawIZKfSE","SsKo59VqwvtFdbjw4zKhs8cNIKo323J223qZUzf1CkZ1QR3qFYzqT3VaLXUKM98gq9aus4F\
2Y67W6pXVz03qVtQD7cLM/FV3","QH3apE1Vva2uLxJzOaF+qJfUX01Qb9S9RWCupGg3qn5KMUoP1ZPq1nb/dvarD1ImwWyzeLnSMSKWIuIIcApYydtXIZe4iJgD","hoEPeeIUdqOMiAVgDJgFql3F1EArEXEBGAeeZEX1Aa/rXG+/5US9BSbVXcAhYAR4z/9U/gDr5\
LJX+I+e9QAAAABJRU5ErkJg","gg=="].join("");var id=["data:image/svg+xml,",'<?xml version="1.0" encoding="UTF-8"?>%0A<svg id="_%E5%9B%BE%E5%B1%82_1" data-name="%E5%9B%BE%E5','%B1%82 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">%0A  \
<defs>%0A    <style>%0A   ','   .cls-1 {%0A        fill: %23fff;%0A      }%0A    </style>%0A  </defs>%0A  <path class="cls-1"',' d="M10,0C4.48,0,0,4.48,0,10s4.48,10,10,10,10-4.48,10-10S15.52,0,10,0ZM7\
.3,16.34h-3.65v-3.65h3.6',"5v3.65ZM11.82,16.34h-3.65v-3.65h3.65v3.65ZM11.82,11.83h-3.65v-3.66h3.65v3.66ZM11.82,7.31h-3.65v-",'3.65h3.65v3.65ZM16.34,7.31h-3.65v-3.66h3.65v3.66Z"/>%0A  <rect x="3.65" y=\
"12.69" width="3.65" h','eight="3.65"/>%0A  <rect x="8.17" y="12.69" width="3.65" height="3.65"/>%0A  <rect x="8.17" y="8','.17" width="3.65" height="3.66"/>%0A  <rect x="8.17" y="3.66" width="3.65" h\
eight="3.65"/>%0A  <','rect x="12.69" y="3.65" width="3.65" height="3.66"/>%0A</svg>'].join("");var ad=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1klEQVR42t2YSYgdRRjHf7V091syeU4m0Uw0MYtGcCFuMYo3","8eBFxYMKXgyIZxEVRETx4tGjByEHPal4ETwEby4XjQQ3cAsuUbLMJDPJmHlbV1d5+Kp\
n+m0ziSCKDUV3v+qu+tf///2//uqp","EELgP3Ro/mOH/TsvBSCE2OJ9eShAKzkr9Q8DCoD3oLVMyjoTOi/P6UsApibFUMlCuVIfBgf+5Rx8cQK+PwPzHSgCbEjh6hbc","thVuvByaiTxbVN4NQcZTlwKoCGDU6H3u4d1v4K2j8PHv0O0BRUSvYzPSrp2Bh66HJ2+Ba\
6ZHJx6eY12GLjg40YbpFLbU4KM/","4LkP4cgxIAcSkU4BykQwCnxsFNJaLXjmTnjhLgFxsgOba9C0F8GQj1q9eQpe/Q6OzcGshns2wXvfQm8BjBZAvojBHFbBrLBk","QSegDbgY9Qf2QG7g6BLs3QTP74PHd4zKtwLIx7F+7MB1nwId2GHh+BywKCB0H3wvMlRKpSq\
tZCoBUrlXKehU2MHCzAyc9dL3","/X1wXXN17gGXlT9sz+CNG2BfEz6bg6dOQ5JB7iSw8atyrPicCKbKVgQYLBQGbApew+4WvH0z/NqF7bXRZDiiZF3Dk9vgXA73","/wBBgUPOK5OHITuqyqqGGYtSOgU6gyNn4ZsleHrP4DATM3URhIQXj8FcB0wK3lTksJVrVXFWx\
WErz5hB9wVAJfDSj3C8I6/7","tQAFxIqLDt5dANUAn8SYsJWWDJ1NjJlkqOlBgMGAtnChC++cjEYKawAqOz+5APOAyiBkQD22GpDFc3ldbekQsHRoIZExlcDh","hRh6alA6O8wQwOe96A4geMmuAx8riwSWH7K7GQJQlS6C8UqY+noZlhxstGsAKo8TAUJdekMEoeI\
5GKA/5DQ9xvZ6CEw12IGl","HObzVUBqHKDy69zTkGawx8KigrMK8krSU30IJUN+vKsGmNODYEo1en7UqYOSxY6NCjYa2J7ANg1/apgzMG9gOYWQR8kKUD6m","hDBG+3EVQczcBpgyg0RMlGxnAkpDlkDdwBYLVxo4n8DpHsz34byDXiExtpK1/ZgzlWslk4cCtiawJ\
V2nHiqR3l2D15SAahoB","hYGZBGZTWOrDOQdnHJzJ4XwB/aKSxd0QmEqc6VjK7J+Gmh78bIwA0vH9/ZmwNO/h8hSyEpSGnoUNFqZy2ORgq5W8dcrBfAGF","i4srIMQBVZQuWHBRpkdmV1ONniRZWTXUFRzcAC8vwjWJAEgtpFquGxYafVjOBWgzh5aBjQ7+0NDWIkv\
JUogBnlhIFdzTggdm","VhPxmiWsjuMcnILDXfi5gCkLTkMjE2B1I1K2E2j2YclCPYeag1YOpywsFpAHWWBNwYyBzQZmLLyyRxY3zM5YQKVhmgpuzuDQ","Euy00DAwpSFRYDXULdRyYauZi4SXFbAph60O2h66XuqhuhJHJRp2N2Bvc9RdEyvGIqaTD9pw/5ywcUcCe\
1O4KoFpLWCtF1ny","AnoO2g66BSw76Dgpd3NfqcsRVlyA21vwxLbB6mVNhgDeaAtVvQA/ObhMQ0ML/XUN1oI10PDgLEx56HvoOnFcEe+dj+bzq1un","nztwsgfbssEsPfZbVlrwPKs18+kAvxXQLARMQEqSaQOJgZoFFYSRfiH5qeNj0gzyW9eDK/scLBcXsXNVMYU\
A3JXJymwU9LiH","3xz8msNuAzs0LMdkZ4w4qJHIVmhLBgeaMJNJXV23UDMSe20vzprNLnIrXVaizzbhzrp8b4ocFvrwSwGP1uHhOtxkYcELE70Q","F6KgULDZiiHubUpGXvKwkItMbQcPboYNZlSuidug8sFOgEPL8FVXYuixKbglkf4LAV5fFtddYUTKRIk0t1phs\
awIv+1I3OCl","Vt9VHw9m3Z3ruBd8hdov+/B+R4K9peVTcK2B/akE56QxApe4c62+WJS5KSYxPTToqQKO5dI3a2CXnbwI1tlGrwvoYv58UPDv","/x0znNWrwNS/CWhSDfa/+gftL+WCQe8Wa1o9AAAAAElFTkSuQmCC"].join("");var ld=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAIGklEQVR42p1YXUhU6xp+vrXGtMkOgo05ppRYcKRsxkpOhCBq","BrqtxiACdTdCHOquuqidUEmF3XjTz9XZe2eBUVdRQWFmEBhpkxV2TrOzuhLnnO1PopW\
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
LzU","0tISB1pWVuabmZl5mZg8ttNCsisZ3T6jk2Q4HB4oLS31JdPx3RdWksm6sPqZ5MPEE8o3KGrxNMgLq5aWloVfWNlp9+7dagJQ","r3VSuWXN4x9slvpgfbtl7fF+TVYy+j9ZUlhWiGd8cgAAAABJRU5ErkJggg=="].join("");var cd=["data:image/svg+xml,",'<svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/sv','g">%0A<rect width="140" height="140" rx="16" fill="url(%23paint0_linea\
r_11734_16342)"/>%0A<path ','d="M69.9184 20L18.4663 110.622H30.3901L75.9619 30.5141L69.9184 20Z" fill="%2317CFCF"/>%0A<path d','="M85.7622 48.0376L36.2703 110.788H49.5008L91.1524 57.8841L85.5989 48.03\
76H85.7622Z" fill="%2317','CFCF"/>%0A<path d="M106.506 84.42L101.279 75.241L55.2175 110.622H72.3682L106.506 84.42Z" fill="%','2317CFCF"/>%0A<path d="M115.98 101.109L79.5554 110.622H121.534L116.144 101\
.109H115.98Z" fill="%2','317CFCF"/>%0A<defs>%0A<linearGradient id="paint0_linear_11734_16342" x1="70" y1="0" x2="70" y2="','140" gradientUnits="userSpaceOnUse">%0A<stop stop-color="%23314040"/>%0A<sto\
p offset="1"/>%0A</l',"inearGradient>%0A</defs>%0A</svg>%0A"].join("");var dd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACl0lEQVR42u1WPUskQRSsft06s4KCzi6IoxsIRgYmgqF/QvwP","gqEYCJuY+AsMTMz9SM0FwVAQE8FATWRYVBZlnd3Z7vcuuHPA05lzF+9uuZsHDQPv0VN\
dVVPTCoCgj4rQZ1UAKgAVgP47QKbn","kxBBKfVhT0TAzD3tq/otqbtiSCkFrTWcc1heXsbS0hKccyCilBUiwsHBAQ4PD9PZbkt6Wdvb25JVOzs7AkCMMV3v2xVDo6Oj","8DwPnU4HnufBWgvnHIwxaDQaiOMYAwMDuLm56VmyXA8REbTWYGZUq1WcnJygVCqBmTEyM\
pIau9FoYHFxEXd3dzDG4OnpCdZa","KKUgIl0b/lNUTkxMZErUbDZlbGxMepX/l5K9nmxubg6zs7OI4xgzMzOpQZVSuLq6wtnZGTzPQxRFaLfbIPoea1NTU1hYWAAz","p9HAzDDG4PLyEufn5x+yl8kQEQkA2dvbe8dGp9MREZHV1dX3p/th4vX19Uw29/f3cw2fm9R\
a62ydJTu+rLVgZiRJ8s4veXtm","5tDry7a2tnB0dIQ4jjE9PY3NzU0QEZgZKysrmJ+fh+/7qNfr2NjYQLvdhlLqzWJm1Go1XF9fw/d9XFxcAEBuPn3KbOPj45ky","xHEsQRCks2tra2kvSRIJw/BrcoiIYIwBM2NoaAhRFMH3fTjnMDw8nLLw/PyMSqWSpnar1cLj4\
yOUUmg2myiVSjDGgIhSOb8k","qcvlsoRhKEEQyO7urlhrpdVqibVW6vW63N7eShRFUqvVJAgCmZyclHK5/PuS+v7+Pn1+eXmB1jo1aaVSSXthGOLh4eHP/lxP","T09RrVaRJAm01hAROOcwODiI4+PjN7N5X+S/df34ma28C1o3rPQ1Q8UlvwBUACoA/e36BitOKWk\
7TYLyAAAAAElFTkSuQmCC"].join("");var pd=["data:image/svg+xml,",'<?xml version="1.0" encoding="UTF-8"?>%0A<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" ve','rsion="1.1" viewBox="0 0 32 32">%0A  <rect width="32" height="32" fill\
="%23FFDD00"/>%0A  <g fill','="%23000000">%0A    <path d="M23,26v-2h3v-5l-2-2h-4v2h-3v5l2,2h4ZM20,20h3v3h-3v-3Z"/>%0A    <rec','t x="12" y="17" width="3" height="3"/>%0A    <polygon points="26 12 23 1\
2 23 9 20 6 17 6 17 9 20',' 9 20 12 17 12 17 15 26 15 26 12"/>%0A    <path d="M0,0v32h32V0H0ZM29,29H3V3h26v26Z"/>%0A    <po','lygon points="15 26 15 23 9 23 9 17 6 17 6 23.1875 8.8125 26 15 26"/>%0A  \
  <rect x="12" y="6" w','idth="3" height="3"/>%0A    <polygon points="9 12 12 12 12 15 15 15 15 12 12 9 9 9 9 6 6 6 6 15 ','9 15 9 12"/>%0A  </g>%0A</svg>%0A'].join("");var Yf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAo0lEQVR42u3YMQoDIRAF0FFG0+opzF28QtpcKnWuk35Pod1C","MoymCqTLriwhZP/vhIH/ihFBQ2/pvfta652+mBjjwRjzeJ0t/VgAAujvQLxidrLWnkZ\
KWmtXIjpuDZpDCLcRUCllxg4BhGv/","KSLic86XkRIR8c65bUGqykR0HgGp6rQUhB0CCCCAAAJoN689M/uU0jRUwuyXzhp8NmCpAdob6AmLYSsrbN4XNgAAAABJRU5E","rkJggg=="].join("");var Vf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAp0lEQVR42u3YMQoDIRAF0DGupvEOtgFvY502l0qd66QRBqw9","gywkMpgqkC4bWULI/t8Jwn/FiKiil4QQbK31Rl+Mc27PzPfnekc/FoAA+jvQ9MHe3Hs\
/jpQopS5EdFgbNJdSriMg7/2MGQII","x/5djDE2pXQeKYkx2tbauiCt9UREpxGQ1jovBWGGAAIIIIAA2sxtLyKWmfNIiYjYxQ8CfDZgqAHaGugBijwvtIzxkAIAAAAA","SUVORK5CYII="].join("");var ud=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAE3UlEQVR42u2Yf0zUdRjHX9+T44cgcOBxiUL8UEo4EPAkPEmE","EivQzTVnK3VTtD9sZmvr19pCo9mmuZa2mgq2BihuubLSBJGJJilKzPOEEs/jhx4eIHc\
g4P2mP5LLC8U7w+XKz1/ffb/P8/m8","9jzvz+fzfB9BKN86xEM0RDxk4xHQ/wMoPjCUwsQ5ZMsiGScI/x5QsNiHT1PmsT9jEUaLiXXTUtDkreYLxbPMDp00JkBeblEL","AvnRcgoT59Bg7CSlogST3cbW3+sJFHuzMDyWfco8In/Y5fRRhMj4KDED3c1+3mw4htFqH\
psITZsg4fT8l8kMi2CDupbWgT5M","dpvze5/VQllrE6K/pW532gI+b27AYDHx1vRZY5eyReExHNRpWXbqEFdv9rs9sYCAAAgeaswtDd24Q7hfjU1ipkR2V5+VdYfZ","mjKP2IBgtjSdeTCi1t0c4FdDJwCpkjDC/fzvanu2R0+1vo0ijcpt/bgt6uFRb9BTb9A/0HN\
oVCB50ERejIgDoPJaK+d7uwFI","CAplrnQKJS2NTluZrz+XcvNd/Md7ebnY3DdQqLcvhUkZZEqn8J7qBADlyjxquq6gG7zBiugE1tVXc7Jb5/TRmwaYerD4ngvK","fMdjtJgxO+zuAxXIlQzarKRUlCAWiRiwWTnc0cKmpAxyJkWhqCylz2rxOB0b5UpWRMUjEgTyj\
n/rjPg9gbxFImo623kjLpU1","sYkoKsvotZqp6WwnwEt8Rxipz3jO5LwyKtATE0KQffclK6MTWB4Vz9vnjruvoaK0HEpamkg/sodeqxmJty9LI58kWSIlKViK","ytjlYm+wmFha++OoQDsU89k+MxuFRMaHF055Jup19dWUtjYB8Lh/INVZS9hxSUV522/snZ3Lpsb\
TlN36DmAbcnC5v3dUoMU/","H2BJRBwl2kZquq54BtR729nROtCHsmovetMgAEeuteI3ztVV4u3LPmXeiHmsDgcF6lo0/Ub6bVa+0l7wfJdZHA4ywyKouNaK","5dZu8BJE5MfIKb6sxuywu+ySrLAIBu02dmlUI+aaGhBMuTKXNXWVOGBEqt0C2qiupTApg4YFy3n33\
HFCvH0pkCvZoK51sZvs","F8CW5ExiAoIw221U6dtGzFWlbyNbFsnX6c//qU3NebY3N3gGdN1iYu3ZKuRBE9k5az4Wh52nj5Y7L1exSMT6uFTWTk3m48bT","LDulpmfxa7xz261usJjZeStiMl9/8usqANg8Y67nQMND3dvN/vaLAE6YrLAIPkvN4mS3DkVlKT0WEwA\
OhjBY/tJdYeIcJ9A3","7RcpTluAAM53Y3KXLQyP4f2EdFbVVXC2x/VOG7RZXRb7ICHd+by9uYFjne0AdzwM7xvop44WDnZocQyN/m+5Pi6VUB8/Xo9L","YdvFBrdAPCo/Joh9nGfNMMyskMf4JDlzhG1ysJRVMXKePlrO6phEZgRLx7ZA+153mdzwaErTX2CyXwCBY\
m+2pWZTnJbDgauX","Rtg7bqsYgXtG0+OUNd8w8NSRPeRHyznxzEv4iMaxW6tGUVmGxWF3FvnDC6uMXRRpzrM5eS47NCq3U+UsfT1pNgSLfSiQz+a5","SdEUaVRkSKeQIgnjUIeWEu0Ffrne8Y8LNOF+uh/xgaEsi5pOlb6Nms527ENj10ARHrVjHgH914D+AMyf6Qf\
a+31XAAAAAElF","TkSuQmCC"].join("");var md=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADSklEQVR42u2YTWgVVxTH/+e+ecl7JppgKSJKYgJV/CBqWwwk","GEVBSyUgra3iM4hiC0p3Iq0bFbOui9qt1J0gdONCwQ+eKLQSibGKGlrUhyboI6J5H7k\
zmXn3nC40NbbGN1+hGy/cxcyce/jN","Oeee+d8B3o93Dwq78MSJwZmplPlFBJsBJP79/MkTPfjTsTstrKhteHjnn379WmFgslmx0mnvHIDOqWz6rt1qSKiaWmHvAoBm","v75VuPg439u26bRtg6nmw4fFmUpZqLHSTR3tlzZMW4TOni19qLU5WM0u/9RJKZUEALiuH\
AZwflqAtDYHIFRXzW6sTAl6BWQ7","5pNpSdnp04/TWvM32jaoMivGECllQSkLFVdqv919e0PsEXrxIv01xDRWsxOhAlHyA5q0hwtl/s5P2qxg6fL2QKp3CmZ4E/Uz","MZ4/q3TFGqHe3uFFWnOnH1tjmJV603U+7zb8/OPQwu4t80Ym329qQpGITGAg1zF7xGcjrVS\
YReSf6xl1luzd15prXlDX/+C+","rp9s++A+7gBYFgjoyJGsVSyYHr/wpsIi8vKllYLsP7Awl0onWkpl523mSwOnLJ+ftxFSmeMfSDABtGbd7JzrmRbXM/E1RnuM","eyRA8bNhiDAAoPWjhlSh5CK2Tp3J/DVLa7c7yG405nWEbMerd8YpPqDiqPOVQGYEAWIWI/wSq\
Fh0QRQj0Jiu9FBwUWMzj3tE","yWSp7AXSOO8E6ui40WxrszqMHvCMezeZUMvtMVMtQsY3kC57O8JKFMPer5ZKLndsrqYDh4KkLBNWUSaS7nE2NUd1matEiM74","Ampr+/1jAIvDAuVyu0bnzz054miTwtRAQ8ryen0BJURlJLTifvUJ4fHLtpbPgLd2sd8Uq8zla10\
jPoBECfVtjXqCqK+pPejY","/FxkUhEJHkPxlesDXVcBEl+njpVtfesFcjECy72bt9qXhFmoplBY2/+vc9l/gNYuyKaE8EVEvyY2oMKs9CYAjRGBRmMDEqFM","5LgT3Y0FaMWKgUYQPo/MI5yNBYjY/RJAbUSevEpaZ2IBEsi2yOkS+qG//1MdUw1RewQUJqJDN2+vO\
hnftic6BaAURGUAeATg","FJhWD/yxqvf9H67pHn8DjTCGevdDfW4AAAAASUVORK5CYII="].join("");var Qf=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" width="115" height="100" fill="none" viewBox="0 0 115 10','0"><path fill="black" fill-rule="evenodd" d="M57.5 0 115 100H0z" clip-\
rule="evenodd" style="fill',':black;fill-opacity:1;"/></svg>'].join("");var Xf=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" width="115" height="100" fill="none" viewBox="0 0 115 10','0"><path fill="white" fill-rule="evenodd" d="M57.5 0 115 100H0z" clip-\
rule="evenodd" style="fill',':white;fill-opacity:1;"/></svg>'].join("");var Zf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADlElEQVR42u2YQUgqXRTHj2mI1RRuAhdFJrmrTfbCyFVJEEEE","kpvaBEEQCdImc2GLolWLhIgg3AVRuBAiTASNAkEiqaDQRWkEkmGFlZqS/7er5ht9jV/\
5fS7egbO4M+cefjPzP+feOwIAoDKy","Cioz+wv0FyifBYNB2tvbKx+g5eVl8ng85QGUzWZpa2uLIpFIeQA5nU6Kx+O8gQgltLe3N3R2doKIIBaLkUgkvpxTUiCHwwEi","eneHw/HlnIpSV9dnOzo6+n811NHRwRpLpdL/TkPBYBAmkwm/fv3C5OQkkskkcrkc+vv7I\
RAIMDg4iGQyWToNPTw8wOFwYHZ2","FiqViqUVIsLExMR77OPjI++8RQNlMhnMzc1BIpFwID67WCxGNpst+kFFxWji9vaWhoaGyOfzFYxhGIZkMhlptVoSiUTFC48v","udvtRmNjI+dNKJVKrKys4OrqCqlU6tta/BLo4OAAer0eAoGABSIUCjEzM/MjEF8CBQIBGAw\
GNDc359WHQqHA/v5+SZopB+jk","5ASVlZV5Qaqrq2E2m3mV748BhUIhDgjDMDAYDIhGoyi15f1kAwMDEIlEaG9vx9LSUlF95Lsm+O4xKBaLkd1up0gkQgBIoVCQ","SqWitra20pb9P+3w8BB6vb6g3iQSCVpbW7G+vs4pmLW1NWxubuLi4uJ7nfrs7AwWiwUtLS1/7\
NKfvb6+npVDo9Gw7vf29iIW","i/EDen19hcvlwtTUFORyOW+Iz97Q0MDKOTo6yonp6elBLpcrDOTz+TA2Noba2lrO5KqqqqKAtFotK7fZbM4b5/V6uRu0+/t7","GhkZIbVaTTabjRKJBEtvRqORXl5eyGg08tYowzCscTqdzhsXCATYG7RwOExqtZo2NjYKJu/q6iI\
iou7ubt5ANzc3rPHx8XHe","OIFA8AGUSCSor6+PQqHQj+8a/X4/Wa1Wury8JKvVSl6vN2+cUqn8KPvV1VVeetje3gYA2O3292s6nQ6pVAoulws6na5gG/iT","MwyDp6enD1F7PJ731VwkEmF6ehqxWAzPz8+Yn59/n7izs8MBcjqdLNFGo1EsLCygqamJN5DJZOKWv\
dvtxuLiIs7PzzlVZ7PZ","YLFYkE6nAQB+vx9CoRBSqRTxeLzgmWx3dxfDw8Ooq6vLC1JRUYHx8XHWzvJfLx13d3dUU1NDEomE13H69PSUwuEwXV9fUyaT","IZlMRhqNhuRyOVvc5fZL7zeyVkucJxIGGAAAAABJRU5ErkJggg=="].join("");var Jf=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADl0lEQVR42u2YTUgyXRTHz0SaklkYWotQCbKCkIqKoOgDkWrj","os9FqwoiWhi0CgpyYbUKMYQgahMtDDdBtChbVWihK1cp2dcm2vRpJjX5fzYv9czr2GO\
W7+viOTCLO3Pm8Lv3/s+Zc4chIlAa","WQalmf0F+gvEZ6WlpdTW1pY+QGNjY9Ta2poeQAKBgHp7e0mlUqUHUHt7O+Xn5ycMRP8UxpRcGRkZODw8BABEIhHk5OQk8l7q","gAwGA343g8Hw50mkOrt+t5qamv9XQx6PhzO+vb397zSk0WgwOzuLo6Mj2Gw2iMViMAyDr\
a0tRKNRbGxsQCwWp05DeXl5MBgM","mJmZgcfjwb9tcXHx3Tc3N/crsb8GIhAIMD09jXA4jM8sEokgMzMzmckm7lxQUACXy/UpyMPDA/x+P2w2W7Lbn5ijTqfDxcVF","DIDf78fo6CjUajVEItFP6PFzh8bGRtjtdkSjUQ4Iy7KYm5v7KYjPgSorK2G1WhEMBnm35eT\
kBE1NTakqqNwbWq0WLy8vvCCh","UAhmsznR9P0ZoJKSEl6hWq1WFBYWphIk/pZtbm7i9fUVXq8X4+PjX60j37qY7x6DFAoFdXV1kUqlIoZhKBgMktfrJZ/PRyzL","JhUzqZk0NDTAbrfH1Vs4HIbP58PQ0FBMwgwPD6Ovrw9lZWXfK4wVFRUwmUwIBAJI1K6vrzkx9\
vb2OM+dTifkcnliQEKhEHq9","HgsLCzg9PUUydnl5yYm5uroa47O7uwuGYeID1dfXY2VlBff39zEvPz09fQloZ2eHE9tsNvP6NTc3xzZoMpmM1tbWyO120+Dg","IEmlUo7YLBYLZWdnk8ViSVigj4+PnLFIJOL1q6qq4jZoarWa3G439ff3xw3ucrmIiOjg4CBhoKK\
iIs64urqaP7OADyCpVErb","29uk0Wh+vGusq6sjo9FIxcXFZDQaqaWlhdcvEAh8wI2MjCSkh+7ubhAROjs73+85HA6IRCLo9Xo4HI64ZeBPLYtEIvnQ0PHx","8fuSsSxL8/PzpFAoSCKR0NTU1Dv58/NzzMyWl5cpEomQ0+mknp4eUiqVNDk5Sefn5wmvos1mo1Aox\
C2MOp0OExMTKC8vj8m6","gYEBmEwmZGVlgYhQW1sLlmVxc3MDmUwW90zW0dGB9fV13N3d8a7M29sblpaWOJ1l0p8OuVxOoVCId9X4jtNarZbUajUplUoS","CoV0dXVF+/v7dHZ2xvFl0u2X3i8S9iHoH7Th8gAAAABJRU5ErkJggg=="].join("");var fd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAG4klEQVR42s1YX0wTaxb/zbRQRmrLwEoKen3gRogECQmY6C6J","WZMbYwhKFJ9cow/gLrz5YIgSYgMEdMX4sImLoiYSBcQskYCShgrZgPiHshhJVtyqxZa\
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
6hKKCpm","s5nV6/WHeJ7/ITEx8fuEhIQkjuMMHMfpdTqdbjWe4zidLMtyOByWVr8TBGFJEIRFURQDgiDMLiws/D0QCPylqqrqqdra/wL9","sVACZcHr7AAAAABJRU5ErkJggg=="].join("");var hd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAK8UlEQVR42rWYe4xd1XXGf2ufx33OjM3DzxIXxzW4bkUgEREl","qQJqYyAVjeqMSeQKCAGmtE2ayMzD4xmfOfYM88IhrlrwJIFS12qqGUDUUniVR9KioBI\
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
XMywfi+hP2j+oNiK1+eLRGJYFShpRWrNMtfDnWxZ/du3OXLidvn0s//W8OqSaa9u1hhp+x3XS5K58RTGLDPVPkaEJ9O","w0pOv6PXwFznqLbkDJvEsCpN+c+dnfLD/0tL778BRdXNEFW7gpoAAAAASUVORK5CYII="].join("");var gd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHzklEQVR42u2Xa4xdVRXHf2vtc869d95DaqnSgKBWmaLhkRIV","SYkEYhXlkcyEgEpEM6TlQweQgLRye7EIQUhFIEgVIgGi9oagJIqN4RU+EAXKsxBU3i1\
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
1B3","8f0ExkMKJzCjKD5o+T+y/1f7Nw+CfER3e5ZUAAAAAElFTkSuQmCC"].join("");var bd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACWklEQVR42u2Yy08TURTGvzt3hmljQRa2pkIyXTgJKzQSu6AJ","CQs0wVZ84AO3+h9oNHVBdIHuWBlZKJpoWLGAhpr42EB0QaIsaBc1QiA0aJpISZTWEmb\
mjgsJk4HSB3Y6RHt2d+aem1++87hn","hnzR23TsI+Owz6wGVAP654D4ch3m5igSnzm4D+nw+1VQaiPQ4KADz56L0Dc7l+RjGHqUheRjBf0SCYpk0ghGe0BFvSt/+yOl","NsZYjKLvmmvH8+ZmhkhkDQ5xd98HD50YGanbWo+PZSDL2t5yiDGC6WkesThFf38OHR2q6\
f3yMofRUbE6Sb20RHG2x4XrNw4g","maS4cnkDQ4+z6Lu6YdoXiQjVAQrfdWJxceeWm7fW4fEwU47Mz3PWAqVXOczO5i8hp0NH70WzShMTddYCraZJQcdg0JxL0VcC","GCPWAelFak+SNLS2GpWSSnH4+Ina26lDQXPYohUI218BdXcrEARDyrfveOTWiX1AjY06AgE\
jlzIZgqlJwd7LNRRUtlUbby9Q","Z6eChnojbO8/CFhJk8oDkRLPFEWg65ShkqYBb14XC5tu7TwUCm1rktHC1eY5bDFQ2wkG7xHjKonHKWZm8udSoF3FwQaLgThO","R+iMWaV79x348dMc9+PHVAwM/KrsxLibnetRMDzsgLYp1MICRe8lF053KZCPahgfW4Mss+rN1\
JKP4fwFs0rfvnJ48VKE/6Ra","EkxBhZqaGJ4+yW6tvd7iB4bDOax8J5ic+lNlPA/cuZ0rOuLuaYQt90MglSJoadHgdpd3PKn9bKgB1YD+N6DfCFTBlSkXm/EA","AAAASUVORK5CYII="].join("");var xd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHoElEQVR42q2Yf4xdRRXHP+fMve++3S7ttt0WCnS3hXZtENBq","TVpTBQwINRjRBoxaE6IYCBEjMcYETEr1D7URkYYEEv7BQIIiGkmBGCMY5EdKaUuppYV\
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
"");var yd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACMUlEQVR42uWXz2sTQRTHv2927bYFoQiCf4BHEUGkB8VfIDZo","q6XgrYpWPKhIrIgXwYCCSKDosUIokosELz1YPShCQQyCZxElWMFLUUSx3TTZma8HIXT\
bdbMVZ0jxHd8MzIf3fbzvG4HDmH7B","rYZ4vyKtfcGWwQPyBQB8l0A6wvGE9Ozgod8wzoGosR1ELZZUeIhODrHSK9PcWPfQn+HxbyeOypvlOSuShcSwRHzQ7p4h7wGw","D0RtDjND8cWomZU5O01t8BHk/VRogvVFmUWnR6yu5TL3Q5kBJy8bNTU6Ku9SJSOZh5ZjL\
mYkiWLSQQuoUmFXuMCDjpSpnjot","X1OBGg10Gy1jLmgU8AHrJRKHRWmSe8SYu3YMTebOnFcjfzpOnENsmmED7LRksdW0Uz95pCMHWsIBn6wZKPLUbls9Mj+P73/t","9pMF9uoAgQ2weoD6+LiEa/Iy3cNHAHM2gIImzwIoZQaaKrB70Zh9tpZHpb2nmXsIAH762CY\
Gb63QUGoXrsvn9TsYCwWqPqNH","nNiIMnOXCl2vUyXr081dpKo4+Rpp7wqAdCCtJSd0I5Hy1OP2Td2UTxTecYAT5m+vXtI6u6mL+egIBUPtTVtq1ya8f17FVZIZ","g4sABjL8YYo2KhQDmrjMnqWG3puxtjPWgX4swQvITEv+Ju2/xP8Qsmxxkltj0SuBbI7NJPDcj\
dKG566AWpLdPNncAS39jK+K","Ya/2qy4r1AKikaGEtfXZ1bIsuAT6BWjLzQUZUjTlAAAAAElFTkSuQmCC"].join("");var C1={nous:{name:"Nous Research",light:Of,dark:If,source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{name:"Fireworks \
AI",light:Yc,dark:Yc,source:"https://fireworks.ai/icon.svg"},openrouter:{name:"OpenRouter",light:Df,dark:Gf,source:"https://openrouter.ai/brand"},novita:{name:"Novita AI",light:Vc,dark:Vc,plate:"dark",
source:"https://novita.ai/logo/logo_small.svg"},lmstudio:{name:"LM Studio",light:Qc,dark:Qc,source:"https://lmstudio.ai/brand"},anthropic:{name:"Anthropic",light:Uf,dark:qf,source:"https://www.anthrop\
ic.com/press-kit"},claude:{name:"Claude",light:Xc,dark:Xc,source:"https://www.anthropic.com/press-kit"},openai:{name:"OpenAI",light:zf,dark:Ff,source:"https://openai.com/brand/"},xai:{name:"xAI (Grok)",
light:Wf,dark:jf,source:"https://x.ai/legal/brand-guidelines"},qwen:{name:"Qwen",light:Zc,dark:Zc,plate:"dark",source:"https://github.com/QwenLM/qwen-code"},alibabacloud:{name:"Alibaba Cloud",light:Jc,
dark:Jc,source:"https://www.alibabacloud.com/"},xiaomimimo:{name:"Xiaomi MiMo",light:_c,dark:_c,source:"https://platform.xiaomimimo.com/"},tencentcloud:{name:"Tencent Cloud",light:$c,dark:$c,source:"h\
ttps://cloud.tencent.com/"},nvidia:{name:"NVIDIA",light:ed,dark:ed,source:"https://www.nvidia.com/"},huggingface:{name:"Hugging Face",light:td,dark:td,source:"https://huggingface.co/brand"},gemini:{name:"\
Google AI Studio",light:nd,dark:nd,source:"https://aistudio.google.com/"},vertexai:{name:"Google Cloud Vertex AI",light:rd,dark:rd,source:"https://cloud.google.com/icons"},deepseek:{name:"DeepSeek",light:od,
dark:od,source:"https://github.com/deepseek-ai/awesome-deepseek-integration/tree/main/docs/_logo%20svg"},zai:{name:"Z.AI",light:sd,dark:sd,source:"https://z.ai/"},kimi:{name:"Kimi (Moonshot AI)",light:Lf,
dark:Hf,source:"https://moonshotai.github.io/Branding-Guide/scenarios/04-k-only/"},stepfun:{name:"StepFun",light:id,dark:id,plate:"light",source:"https://www.stepfun.com/"},minimax:{name:"MiniMax",light:ad,
dark:ad,source:"https://agent.minimax.io/"},ollama:{name:"Ollama",light:ld,dark:ld,source:"https://ollama.com/"},arcee:{name:"Arcee AI",light:cd,dark:cd,source:"https://www.arcee.ai/"},gmi:{name:"GMI \
Cloud",light:dd,dark:dd,source:"https://www.gmicloud.ai/"},kilocode:{name:"Kilo Code",light:pd,dark:pd,source:"https://kilo.ai/"},opencode:{name:"OpenCode",light:Yf,dark:Vf,source:"https://opencode.ai\
/brand"},bedrock:{name:"Amazon Bedrock",light:ud,dark:ud,source:"https://aws.amazon.com/architecture/icons/"},azurefoundry:{name:"Microsoft Foundry",light:md,dark:md,source:"https://learn.microsoft.co\
m/en-us/azure/architecture/icons/"},vercel:{name:"Vercel",light:Qf,dark:Xf,source:"https://vercel.com/geist/brands"},actual:{name:"Actual",light:Zf,dark:Jf,source:"https://actual.inc/favicon.svg"},commandcode:{
name:"Command Code",light:fd,dark:fd,source:"https://commandcode.ai/brand"},deepinfra:{name:"DeepInfra",light:hd,dark:hd,source:"https://deepinfra.com/media-center"},meta:{name:"Meta",light:gd,dark:gd,
source:"https://dev.meta.ai/"},nebius:{name:"Nebius",light:bd,dark:bd,source:"https://nebius.com/"},ramp:{name:"Ramp",light:xd,dark:xd,source:"https://router.com/"},upstage:{name:"Upstage",light:yd,dark:yd,
source:"https://www.upstage.ai/resources/brand-resource-center"}},B1={nous:["nous"],fireworks:["fireworks","fireworks-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:[
"lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","openai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:[
"xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding",
"kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],
bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alibaba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-\
cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-\
chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebiu\
s-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["solar","upstage"]},R1=new Map(Object.entries(B1).flatMap(([e,t])=>t.map(n=>[n,e]))),qo=o(e=>C1[R1.
get(String(e??"").toLowerCase())]??null,"providerLogo");function Tt({slug:e,letters:t,className:n}){let r=qo(e),s=lu().renderedMode==="dark";return r?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${r.plate===(s?"dark":"light")?" plate":""}`,"data-bra\
nd":r.name,children:a("img",{alt:"",draggable:!1,src:s?r.dark:r.light})}):a("span",{"aria-hidden":!0,className:n,children:t})}o(Tt,"ProviderMark");var _f="modelCatalogs";var Ad=new Map,wd=null,Os=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),xa=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),vd=o((e,t)=>xa(e).find(n=>n?.slug===t.slug),"rowOf");function $f(e){
wd=e?.storage??null,Ad.clear()}o($f,"keepCatalogs");function eh(){try{let e=wd?.get(_f,null);return Array.isArray(e)?e.filter(Array.isArray):[]}catch{return[]}}o(eh,"saved");var th=o(e=>Ad.get(e)??{providers:eh().
find(([t])=>t===e)?.[1]},"settledOn");function nh(e,t){let n=Os(e),r=Os(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(nh,"keepListed");function M1(e,t){let n=th(e),r=xa(t).map(s=>s.total_models>Os(s).length?nh(vd(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Ad.set(e,{providers:r});try{wd?.set(_f,[...eh().filter(([s])=>s!==e).slice(-3),[e,r]])}catch{}}o(M1,"settle");var P1=o(
(e,t)=>xa(t).length?{...t,providers:t.providers.map(n=>nh(vd(e,n),n))}:t,"keepModels"),T1=o((e,t)=>xa(t).some(n=>Os(vd(e,n)).some(r=>!Os(n).includes(r))),"leavesOut");function Is(e,t,n,r){return{queryKey:t,
queryFn:o(async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:th(l),since:null},u=await r(),h=p.since!==null,
f=h&&c-p.since<5e3;return h&&!f&&!T1(p.first,u)?(s?.promise===i&&M1(l,u),{answer:u,source:l,since:null}):{answer:P1(p.answer,u),source:l,since:f?p.since:Date.now(),first:f?p.first:h?null:u}},"queryFn"),
refetchInterval:o(s=>s.state.status==="success"&&s.state.data.since!==null?5e3:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(Is,"catalogRead");var rh=o(()=>ot()?.route?.connectionId??Ko(),"answering");function Zr(e,t=!0,n={}){let r=oe(D.state.gateway),s=rh(),i=Is(Pe(),[j,"models",s,e??"profile"],()=>s,()=>ze("model.options",e?{session_id:e}:
{},3e4));return Ae({...i,queryFn:o(l=>ys(l,()=>rh()===s,i.queryFn),"queryFn"),enabled:t&&r==="open",staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,...n})}o(Zr,"useModelOptions");var O1=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function I1(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return O1.find(([l])=>l.test(i))?.[1]??null}o(I1,"helperProvider");var D1=o(()=>null,"NO\
NE"),Ds=Ut(D1);function ya(e){let n=Zr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return le(()=>{let i={model:r,provider:s};return l=>I1(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(ya,"useHelperProviders");var oh=o(e=>qe(Ds)(e),"useHelperProvider");function Jr({status:e,model:t=null}){let n=oh(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[qo(n)?a(Tt,{className:"cs-b-hp-logo",slug:n}):a(z,{name:"hubot",size:13}),a("i",{className:"\
cs-b-hp-dot","data-status":e})]})}o(Jr,"HelperAvatar");var sh="buildHelperWidth",Aa=320,ch=420,ih=16,ah=o(e=>Number.isInteger(e)&&e>=Aa?e:null,"saved"),lh=o((e,t)=>Math.round(Math.max(Aa,Math.min(e,t-ch))),"fitWidth");function dh(e){let[t,n]=M(()=>{try{return ah(
e?.storage?.get?.(sh,null))}catch{return null}}),r=we((s,i=!0)=>{let l=ah(s);if(n(l),!!i)try{e?.storage?.set?.(sh,l)}catch{}},[]);return[t,r]}o(dh,"useHelperWidth");var ph=o(e=>e?{"--cs-hp-w":`${e}px`}:
void 0,"widthStyle");function G1(e){let[t,n]=M({now:null,max:null});return he(()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let d=Math.round(s.getBoundingClientRect().
width),p=Math.max(Aa,i.clientWidth-ch);n(u=>u.now===d&&u.max===p?u:{now:d,max:p})},"read");if(l(),typeof ResizeObserver!="function")return;let c=new ResizeObserver(l);return c.observe(s),c.observe(i),
()=>c.disconnect()},[]),t}o(G1,"useBounds");function uh({width:e,onWidth:t}){let n=F(null),r=F(null),[s,i]=M(!1),l=G1(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?t(p.last,!0):p?.last&&t(p.saved,
!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"measure");return a("div",{"aria-lab\
el":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Aa,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"true":void 0,ref:n,role:"separator",
tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?ih:p.key==="ArrowRight"?-ih:0;if(u&&!r.current){p.preventDefault();let{room:h,width:f}=d(p.currentTarget),
g=lh(f+u,h);g!==f&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,...d(p.currentTarget),saved:e,last:null},
i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=lh(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),onPointerUp:c,onPointerCancel:c})}o(uh,
"PanelEdge");var wa={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function mh({name:e,text:t},n){let r=_e({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(mt(t))?`${r} · ${t}`:r}o(mh,"toolLine");function fh(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?mh(t,!t.done):t?.text??""}o(fh,"helperLine");function hh(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>mh(n,t&&r===e.tail.length-1))}o(hh,"helperTail");function Hn(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(Hn,"helperElapsed");function gh(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>Hn(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&Hn(l,t)!=null?l.startedAt+Hn(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(gh,"groupElapsed");var hr=o(e=>e==null?"":Go(e),"elapsedWords");var U1=2500,q1=10,z1=[];function F1(e,t,n,r){let[s,i]=M([]);return U(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let f=0;f<q1;f++){let g=await jm(e,n,d);if(l)return;if(g&&
typeof g.available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(f){h=!ce(f).notLoaded}!l&&r&&h&&(c=setTimeout(
u,U1))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(F1,"useHelperTranscript");function bh({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=qe(Pt),l=e?.items,c=e?.helpers,d=le(()=>Ln(
l??[]),[l]),p=le(()=>ba(ga(d,c),n),[d,c,n]),u=p?.status==="working",h=Ht(u),f=ya(e),g=F1(t,e?.runtime??null,p?.id??null,u),b=le(()=>zn(g,u).filter(k=>k.kind!=="user"),[g,u]),y=F(null),x=F(!0);if(he(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),U(()=>{p||Ji()},[p]),!p)return null;let w=wa[p.status],A=hr(Hn(p,h));return a(Ds.Provider,{value:f,children:m("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(uh,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(Jr,{model:p.model,status:p.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${Qe(p.model).name}`:"Helper"})]}),w?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:w}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Ji,type:"button",children:a(z,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
k=>{let v=k.currentTarget;x.current=v.scrollHeight-v.scrollTop-v.clientHeight<48},"onScroll"),ref:y,children:[p.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Bf(b,i),!u&&p.summary&&!b.some(k=>k.kind==="assistant")?a(Lt,{featuredPaths:z1,item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(Jr,{model:p.model,status:p.status}),a("span",{children:[w,A].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(q,{onClick:o(()=>{ea(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(q,{onClick:Ji,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(bh,"HelperPanel");var Ot="*starred",vn=o((e,t)=>`${e}:${t}`,"starKey");function Gs(e,t,n,r){return le(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||Qe(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Ot)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(vn(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Gs,"useModelRows");function Us({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Ot,"Starred",a(z,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Tt,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
z,{name:"add",size:14})}):null]})}o(Us,"ProviderRail");function W1({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=Qe(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(z,{name:"check",size:11}):null}):null,a(Tt,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(z,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(z,{name:i?"star-full":"star-empty",size:12})})]})}o(W1,"ModelRow");function qs({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:f,empty:g,withProvider:b}){let y=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(z,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&y&&!(p&&!c(y))&&(x.preventDefault(),h(y))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(w=>a(W1,{closed:p&&!c(w),many:d,
mark:t.get(w.provider),on:c(w),onChoose:h,onStar:f,row:w,starred:u.has(vn(w.provider,w.model)),withProvider:b},vn(w.provider,w.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(qs,"ModelList");
var zo=o(e=>()=>{e(),D.navigate?.("/settings?tab=providers")},"connectProvider");var j1="Quicker replies. Uses more of your plan",L1={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1};function zs(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===t:n===0)?0:-1,onKeyDown:o(
i=>{let l=L1[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"onKeyDown")}}o(zs,"radioProp\
s");function xh({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=e?e.reasoning===!1:!1,l=An.filter(([d])=>d!=="none"||e?.can_disable_reasoning!==!1),c=An.find(([d])=>d===t.effort);return m("div",
{className:"cs-b-mp-effort",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:Qe(t.model).name}):
null]}),a("div",{"aria-label":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>m("button",{...zs(l.map(([f])=>f),t.effort,h,f=>f!==t.effort&&s(f),n||i),"aria-checked":t.
effort===d,disabled:n||i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(z,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"\
cs-b-mp-enote",children:i?[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(xh,"Ef\
fortColumn");function yh({speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-\
speed",role:"radiogroup",children:[["normal",!1,"Standard","Standard speed"],["fast",!0,[a(z,{name:"zap",size:11},"zap"),"Fast"],j1]].map(([c,d,p,u],h)=>a("button",{...zs(["normal","fast"],t?"fast":"n\
ormal",h,f=>f==="fast"!==t&&i(f==="fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):
null,a("span",{className:"cs-grow"}),n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${ne} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,
type:"button",children:[r?"Providers":"Manage providers",a(z,{name:"chevron-right",size:11},"go")]})]})}o(yh,"SpeedBar");var H1=560,Y1=500,V1=440;function Q1(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(Q1,"panelArea");function va(e){let[t,n]=M(()=>{try{let s=e?.storage?.get?.("buildModelSta\
rs",[]);return new Set(Array.isArray(s)?s:[])}catch{return new Set}});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i);try{e?.storage?.set?.("buildModelStars",[...i])}catch{}},"toggl\
e")]}o(va,"useModelStars");var X1=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"session\
Provider");function Ah({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,up:f=!0,draft:g=!1}){let[b,y]=M(!1),
[x,w]=M(null),[A,k]=M(""),[v,E]=va(e),S=F(null),N=F(null),R=i?.data,C=le(()=>Array.isArray(R?.providers)?R.providers.filter(te=>te?.authenticated&&Array.isArray(te.models)&&te.models.length):[],[R]),P=g?
null:R,T={model:n?.model??t?.model??P?.model??null,provider:n?.provider??t?.provider??P?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},B=le(()=>Wn(C),[C]),K=X1(C,T.provider),
O=K?.slug??T.provider,I=!!(R&&T.provider&&!K&&Array.isArray(R.providers)),G=K?.capabilities?.[T.model]??null,L=x===Ot||C.find(te=>te.slug===x)?x:K?.slug??C[0]?.slug??null,V=C.find(te=>te.slug===L)??null,
Z=A.trim().toLowerCase(),Y=!Z&&L===O&&_i(O,G),ge=Gs(C,L,Z,v),H=T.model?Qe(T.model).name:"Default model",[J,de]=M(null),ke=!!(J&&J.width<Y1),se=!!(J&&J.width<V1);he(()=>{if(!b||!S.current?.getBoundingClientRect){
de(null);return}let te=o(()=>{if(!S.current)return null;let Be=S.current.getBoundingClientRect().left,{start:at,end:Me,clip:fe}=Q1(S.current),nt=Math.min(H1,Me-at-24),Oe=Math.max(at+12-Be,Math.min(0,Me-
12-Be-nt));return de(We=>We&&We.left===Oe&&We.width===nt?We:{left:Oe,width:nt}),fe},"measure"),me=te(),ie=typeof ResizeObserver=="function"&&me?new ResizeObserver(()=>te()):null;return ie?.observe(me),
window.addEventListener("resize",te),()=>{ie?.disconnect(),window.removeEventListener("resize",te)}},[b]),U(()=>{if(!b)return;k(""),w(null);let te=o(()=>N.current?.focus?.(),"focus");typeof requestAnimationFrame==
"function"?requestAnimationFrame(te):te();let me=o(Be=>{S.current&&!S.current.contains(Be.target)&&y(!1)},"away"),ie=o(Be=>{Be.key==="Escape"&&(Be.preventDefault(),y(!1))},"key");return document.addEventListener(
"mousedown",me),window.addEventListener("keydown",ie),()=>{document.removeEventListener("mousedown",me),window.removeEventListener("keydown",ie)}},[b]),U(()=>{s&&y(!0)},[s?.message]);let Te=o(te=>{y(!1),
!h&&(g||te.model!==T.model||te.provider!==O)&&l({model:te.model,provider:te.provider,...T.fast&&!_i(te.provider,te.caps)?{fast:!1}:{}},te)},"choose"),re=o(()=>y(!1),"close"),X=V?V.total_models??V.models.
length:0,ee=Z?null:L===Ot?[a("b",{children:"Starred"},"b"),ke?null:a("span",{children:"· from every provider"},"n")]:V?[a("b",{title:V.name,children:V.name},"b"),a("span",{children:ke?`· ${X}`:`· ${X}\
 ${X===1?"model":"models"}`},"n")]:null,ue=Z?"No model matches.":L===Ot?"Star a model with its ☆ to keep it here.":!R&&!i?.isError?"Loading…":i?.isError?"Could not list the models.":"No provider i\
s connected.";return m("div",{className:"cs-b-mp",ref:S,children:[m("button",{"aria-expanded":b,"aria-haspopup":"dialog",className:`cs-b-mp-chip${b?" open":""}${I?" warn":""}`,disabled:h,onClick:o(()=>y(
!b),"onClick"),title:T.model?`${T.model} · ${K?.name??T.provider??""}`:"Model and effort",type:"button",children:[I?a(z,{name:"warning",size:12}):a(Tt,{className:"cs-b-mp-mark",letters:B.get(K?.slug)??
yf(O),slug:O}),a("span",{className:"cs-b-mp-name",children:I?`${T.provider} is signed out`:H}),I?null:a("span",{className:"cs-b-mp-dot",children:"·"}),I?null:a("span",{className:"cs-b-mp-effortname",
children:pa(T.effort)}),!I&&T.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(z,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-nex\
t",title:`Switches when ${ne} finishes this turn`,children:"next message"}):null,a(z,{name:"chevron-down",size:11})]}),b?m("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${f?" up":""}${ke?
" narrow":""}${se?" tiny":""}`,role:"dialog",style:J?{left:J.left,width:J.width}:void 0,children:[s?m("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(
q,{onClick:p,size:"sm",children:"Use it"}),a(q,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,m("div",{className:"cs-b-mp-body",children:[a(Us,{marks:B,onConnect:zo(re),onTab:o(te=>{
w(te),k("")},"onTab"),providers:C,tab:Z?null:L}),a(qs,{empty:ue,groups:ge,head:ee,marks:B,onChoose:Te,onStar:o(te=>E(vn(te.provider,te.model)),"onStar"),placeholder:"Search models",query:A,search:N,setQuery:k,
picked:o(te=>te.model===T.model&&te.provider===O,"picked"),stars:v,withProvider:!Z&&L===Ot}),a(xh,{caps:G,disabled:h,narrow:ke,onEffort:c,shown:T})]}),a(yh,{disabled:h||!!s,fast:T.fast,held:r,narrow:ke,
onFast:o(te=>d(te,{model:T.model,provider:T.provider}),"onFast"),onManage:zo(re),speed:Y})]}):null]})}o(Ah,"ModelPicker");function wh({ctx:e,stored:t,chat:n,disabled:r}){let s=Zr(n?.runtime??null);return a(
Ah,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Fm(t),"onCancelConfirm"),onConfirm:o(()=>{qn(t,{confirmed:!0})},
"onConfirm"),onEffort:o(i=>{$i(t,{effort:i})},"onEffort"),onFast:o(i=>{$i(t,{fast:i})},"onFast"),onPick:o((i,l)=>{$i(t,{...i,fastOk:_i(l.provider,l.caps)})},"onPick"),options:s,value:n?.info??null})}o(
wh,"ChatModelPicker");function kd({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Ah,{ctx:e,draft:!0,disabled:i,up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,
fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(kd,"DraftModelPicker");function vh(e,t){let n=Zr(null,t),[r,s]=M(()=>{try{let c=e.storage.get("buildModel",null);return c&&
typeof c=="object"?c:{}}catch{return{}}}),i=o(c=>{s(c);try{e.storage.set("buildModel",c)}catch{}},"update"),l=[r,n.data].find(c=>c?.model&&c?.provider&&c.provider!=="auto");return[{...r,model:l?.model,
provider:l?.provider},i,n]}o(vh,"useDraftPick");var Ed=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Fs(e){return`Build ${Ed(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Fs,"buildPrompt");var Fo={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function Ws({ctx:e,href:t,children:n,variant:r="link"}){return m(q,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(z,{name:"link-external",size:12})]})}o(Ws,"ExternalLink");function kh({command:e}){return m("div",{style:{...ic.row,gap:4},children:[a("code",{className:"font-mono",style:ic.code,children:e}),
a(ki,{appearance:"icon",label:"Copy command",text:e})]})}o(kh,"CommandLine");function Eh({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(Ws,{ctx:e,href:Fo.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Eh,"Footer");function ka({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(ka,"PageHead");function Wo({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=M(!1);return a(pt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(q,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(z,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(Wo,"AsyncButton");function st({children:e}){return a("p",{className:"cs-lede",children:e})}o(st,"Lede");function gr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(gr,
"Small");function Sh({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Sh,"Facts");var Kh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Ge({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Kh,pathLength:100}),a("path",{className:"run",d:Kh,pathLength:100})]}),a("span",{children:e})]})}
o(Ge,"Working");function Sd(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Sd,"playableSha");function Z1(e){return e?.web?.buildId??Sd(e)}o(Z1,"playableIdentity");function jo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=Z1(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(jo,"playableUpdate");function Ch(e,t){return t?.isError?ce(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Ze(t.error,"run the player"):e?.
id===ht&&t?.data?.error?String(t.data.error):null}o(Ch,"playerFailure");function br({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Ch(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(q,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(z,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(br,"PlayerNotice");function Nh({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Ge,{children:`Starting the player for ${e.title}…`})})}o(Nh,"Starting");
var J1=8e3;function _1(e,t){let[n,r]=M(null);return U(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),J1);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(_1,"useFrameShown");function xr({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let f=_1(c??null,s),g=null;if(e){let b=n?.data;Ch(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(st,{children:b.error}),gt(e)?null:a(Wo,{icon:"comme\
nt-discussion",run:o(()=>hn(p,e,Fs(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[f?null:a(Nh,{game:e},"starting"),a(ou,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Nh,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Ge,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[g,h]})}o(xr,"PlayerStage");function Lo({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(st,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(q,{onClick:t,size:"sm",variant:"default",children:[a(z,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(Lo,"PlayerAway");var Bh=0,js=Ut(!0),Ho=Ut({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Rh=ye(null),Ph=ye(null),Th=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function $1(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||D.state.gateway.get()!=="open"||!t.isActive()||Th(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?D.requestProfile(i.route,Ur,c,d):D.request(Ur,c,d),"queryFn")}).catch(
()=>{})}o($1,"recoverOpen");function Oh(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[j,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:Th(l)+ +(l.state.fetchStatus!=="idle")}]));Ph.set({target:t,isCurrent:n,attempts:i})}
o(Oh,"recoverPlayerOpens");function Mh(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Mh,"unavailable");function Yo({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=qe(js)&&d,h=Pe(),f=oe(Ph);oe(D.state.connectionId??Rh),oe(D.state.profile??Rh);let g=Re(),[b,y]=M(null),[x,w]=M(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:Mh(s,null),
key:++Bh})),A=b?.key===x.key?b:null,k=Mh(s,A),v=l&&u?jo(s,A):null,S=x.visit!==g&&(!A||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==k||
v&&v!==x.build,N=S?{target:c,visit:g,id:t,reload:n,enabled:r,empty:k,build:v,key:++Bh}:x;S&&w(N);let R=le(()=>[j,"player",...e?[e]:[],t,n,N.key],[e,t,n,N.key]),C=Ae({queryKey:R,queryFn:i,enabled:r&&u,
staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:P,buildId:T,romSha256:B,builtAt:K}=C.data??{};return U(()=>{if(!r||!u||!f)return;let O=h.getQueryCache().find({queryKey:R,exact:!0}),
I=f.attempts.get(O);I&&(f.attempts.delete(O),$1(h,O,t,I,f))},[r,u,f,h,R,t]),U(()=>{r&&P&&y({key:N.key,url:P,buildId:T,romSha256:B,builtAt:K})},[N.key,r,P,T,B,K]),C}o(Yo,"usePlayerQuery");var Yt=ye(null),Vt=o(e=>{Yt.get()!==e&&Yt.set(e)},"claimLive"),kn=o(e=>{Yt.get()===e&&Yt.set(null)},"releaseLive");var ev={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Kd(e){return String(e??"").replace(/^game-/,"")||"frame"}o(Kd,"targetKind");function Ea(e,t){let n=Kd(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":ev[n]??"Part of the screen"}o(Ea,"targetLabel");function Ih(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(Ih,"targetRect");async function Vo(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await zt(Iu,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Ze(n,"save screenshots")}}}o(Vo,"saveCapture");function tv(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(tv,"annotationText");async function Sa(e,t,n,r=()=>!0){if(!t||gt(t)||!r())return;let{path:s,failure:i}=await Vo(t,typeof n.image=="string"?n.image:"");r()&&(await hn(e,t,tv(t,n,s),r),i&&D.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(Sa,"annotateGame");async function Ka(e,t,n,r=()=>!0){if(!t||gt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await Vo(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await hn(e,t,c,r),l&&D.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Ka,"askAboutGame");function Dh(e){let[t,n]=M({}),r=e.frame.annotating;return U(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:we((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(et.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(et.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(et.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(et.MARK_REMOVE,{id:s}),"remove")}}o(Dh,"useA\
nnotate");function Gh(e){let t=Ih(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(Gh,"markPosition");function nv(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Kd(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(nv,"markDetail");async function Uh({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){D.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await Vo(t,d.image)),!!l())){if(!i()){c(u);return}rv({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(Uh,"sendMarks");function rv({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${Ea(u.
name,u.role)}`,image:u.image,detail:nv(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);da(e,d,p),l&&D.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(rv,"attachMarks");var qh={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Yn(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):qh[e.key]&&r.length?r[(s+qh[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Yn,"moveFocus");var zh="[role^=menuitem]";function Nd({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=M(!1),d=F(null),p=F(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return U(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),f=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(zh)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",f,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(z,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):Yn(h,h.currentTarget,zh),"onKeyDown"),role:"menu",children:r.map(h=>m("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(z,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(z,{name:"check",size:12}):null]},h.id))}):null]})}o(Nd,"BarMe\
nu");var Qo=Object.freeze(["fit",2,3,4]),ov=o(e=>({width:lc*e,height:ym*e}),"screenAt"),sv=o(e=>{let t=lc*e/wm;return{width:t,height:t/Am}},"deviceAt");function iv(e,t){let n=1;for(;n<12;){let r=e(n+1);if(r.
width>t.width||r.height>t.height)break;n+=1}return n}o(iv,"largestStep");function Fh(e,t,n){let r=e==="device"?sv:ov,s=iv(r,n),i=t==="fit"||e==="device"?s:Math.min(Number(t)||s,s);return{...r(i),step:i,
fits:Qo.filter(l=>l==="fit"||l<=s)}}o(Fh,"playerSize");var av=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel");function tt({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,
"data-player-local":c||void 0,className:`cs-ip-btn${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(z,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}
o(tt,"BarButton");function lv({scale:e,fits:t,onScale:n}){return a("span",{"aria-label":"Size",className:"cs-ip-seg",onKeyDown:o(s=>{let i=Yn(s,s.currentTarget,"[role=radio]");i&&n(Qo[Number(i.dataset.
index)])},"pick"),role:"radiogroup",children:Qo.map((s,i)=>a("button",{"aria-checked":s===e,"data-index":i,disabled:!t.includes(s),onClick:o(()=>n(s),"onClick"),role:"radio",tabIndex:s===e?0:-1,title:s===
"fit"?"As big as fits, in whole steps":`${s} times the Game Boy screen`,type:"button",children:av(s)},String(s)))})}o(lv,"ScalePicker");function Wh({title:e,hint:t,prefs:n,setPrefs:r,skins:s,finish:i,
fits:l,frame:c,ready:d,panelToggle:p,onAnnotate:u,onShot:h,onMore:f,onFull:g,onClose:b}){let y=s.find(x=>x.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&!c.paused?"cs-\
b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:`Playing ${e}`}),a("span",{className:"cs-faint cs-ip-hint",children:t}),a("span",{className:"cs-grow"}),n.view==="device"?y?a(Nd,{icon:"\
symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===y.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:y.name}):null:a(lv,{fits:l,onScale:o(x=>r({
scale:x}),"onScale"),scale:n.scale}),a(tt,{icon:"device-mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="devi\
ce",text:"Chromatic"}),p,a("span",{className:"cs-ip-sep"}),a(tt,{disabled:!d,icon:"inspect",label:`Annotate: point at things in the game for ${ne}`,onClick:u,text:"Annotate"}),a(tt,{disabled:!d,icon:c.
muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press("sound"),"onClick")}),a(tt,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",
local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(tt,{disabled:!d,icon:"device-camera",label:"Screenshot into the game's captures",onClick:h}),a(Nd,{disabled:!d,icon:"ellipsis",items:[{id:"restart",
icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record a video"}],label:"More",onPick:f}),a(tt,{disabled:!d,icon:"\
screen-full",label:"Full screen",local:!0,onClick:g}),a(tt,{icon:"close",label:"Close the game",local:!0,onClick:b})]})}o(Wh,"ControlBar");function jh({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(z,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(tt,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(tt,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(jh,"AnnotateBar");function cv({mark:e,onColor:t}){let n=F(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(cv,"Colors");function dv({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:Ea(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:Gh(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(z,{name:"close",size:12})})]}),e.colors?.length?
a(cv,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(dv,"MarkCard");function Lh({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(dv,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${ne}. Change its colours here to try them on the frozen frame.`})]})}o(
Lh,"AnnotatePanel");var pv=[["← ↑ ↓ →","move"],["Z","A"],["X","B"],["Enter","Start"],["Shift","Select"]];function Ca({className:e="cs-ip-keys"}){return a("div",{className:e,children:pv.map(([t,n])=>m("span",{children:[
a("kbd",{children:t}),` ${n}`]},n))})}o(Ca,"KeyHints");var uv={untested:`${ne} didn’t test this`,review:"Needs your review",failed:`Failed in ${ne}’s test`,reported:`Reported · ${ne} is on it`};function mv({
item:e,build:t,asking:n,onToggle:r,onWorked:s,onWrong:i}){let l=e.state==="fixed"?`Fixed in #${t} · check it again`:uv[e.state];return m("li",{className:"cs-ip-check","data-state":e.state,children:[m(
"label",{children:[a("input",{checked:e.state==="done",disabled:e.state==="reported",onChange:o(c=>r(e,c.target.checked),"onChange"),type:"checkbox"}),m("span",{children:[a("span",{className:"cs-ip-ch\
eck-text",children:e.text}),l?a("em",{children:l}):null]})]}),n?m("div",{className:"cs-ip-ask",role:"group","aria-label":`What happened with ${e.text}`,children:[a("span",{children:"What happened?"}),
m("div",{className:"cs-row",children:[a(tt,{icon:"check",label:"It worked",onClick:o(()=>s(e),"onClick"),text:"It worked"}),a(tt,{icon:"comment-discussion",label:`Something's wrong: tell ${ne}`,onClick:o(
()=>i(e),"onClick"),primary:!0,text:"Something’s wrong"})]})]}):null]})}o(mv,"CheckItem");var fv=new Set(["untested","review","failed","fixed"]);function hv({playtest:e,build:t,onWrong:n}){let[r,s]=M(
null),i=o((l,c)=>{c&&fv.has(l.state)?s(r===l.key?null:l.key):e.tick(l.key,c)},"toggle");return a("ul",{className:"cs-ip-checks",children:e.items.map(l=>a(mv,{asking:r===l.key,build:t,item:l,onToggle:i,
onWorked:o(c=>{s(null),e.tick(c.key,!0)},"onWorked"),onWrong:o(c=>{s(null),n(c)},"onWrong")},l.key))})}o(hv,"Checklist");function gv({ready:e,onAsk:t,onAnnotate:n,onShot:r}){return m("div",{className:"\
cs-row cs-ip-moment",children:[a(tt,{disabled:!e,icon:"comment-discussion",label:`Ask ${ne} about what the game shows now`,onClick:t,primary:!0,text:`Ask ${ne}`}),a(tt,{disabled:!e,icon:"inspect",label:"\
Annotate",onClick:n,text:"Annotate"}),a(tt,{disabled:!e,icon:"device-camera",label:"Screenshot",onClick:r})]})}o(gv,"Moment");var Na=o(({children:e,extra:t=null})=>m("div",{className:"cs-ip-sh",children:[
a("span",{children:e}),t]}),"Heading");function Hh({layout:e,note:t,playtest:n,build:r,ready:s,onWrong:i,onAsk:l,onAnnotate:c,onShot:d}){let[p,u]=M(n.items.length?"try":t?"note":"controls"),h=wo(),{done:f,
total:g}=n.counts,b={note:t?m("div",{className:"cs-ip-sec",children:[e==="side"?a(Na,{children:`${ne}’s note`}):null,a("p",{className:"cs-ip-note",children:t})]}):null,try:g?m("div",{className:"cs-i\
p-sec",children:[e==="side"?a(Na,{extra:a("b",{className:"cs-ip-count",children:`${f}/${g}`}),children:"Try this"}):null,a(hv,{build:r,onWrong:i,playtest:n})]}):null,controls:m("div",{className:"cs-ip\
-sec",children:[e==="side"?a(Na,{children:"Controls"}):null,a(Ca,{className:"cs-ip-keys stacked"})]})},y=m("div",{className:"cs-ip-sec",children:[e==="side"?a(Na,{children:"This moment"}):null,a(gv,{onAnnotate:c,
onAsk:l,onShot:d,ready:s})]});if(e==="side")return m("aside",{"aria-label":"Play-test",className:"cs-ip-panel",children:[b.note,b.try,b.controls,y]});let x=[["try",g?`Try this · ${f}/${g}`:null],["no\
te",t?"Note":null],["controls","Controls"]].filter(([,A])=>A),w=b[p]?p:x[0][0];return m("div",{"aria-label":"Play-test",className:"cs-ip-panel tabs",children:[a("div",{"aria-label":"Play-test",className:"\
cs-ip-tabs",onKeyDown:o(A=>{let k=Yn(A,A.currentTarget,"[role=tab]");k&&u(k.dataset.tab)},"onKeyDown"),role:"tablist",children:x.map(([A,k])=>a("button",{"aria-controls":`${h}-panel`,"aria-selected":A===
w,"data-tab":A,id:`${h}-${A}`,onClick:o(()=>u(A),"onClick"),role:"tab",tabIndex:A===w?0:-1,type:"button",children:k},A))}),a("div",{"aria-labelledby":`${h}-${w}`,id:`${h}-panel`,role:"tabpanel",children:b[w]}),
y]})}o(Hh,"PlaytestPanel");function Yh({counts:e,onOpen:t}){let n=e.complete;return m("button",{"aria-label":"Open the play-test panel",className:"cs-ip-fold",onClick:t,type:"button",children:[a(z,{name:"\
checklist",size:14}),e.total?a("span",{className:n?"cs-ip-pill ok":"cs-ip-pill",children:n?"✓":String(e.left)}):null,a("span",{className:"cs-ip-vt",children:n?"All checked":e.total?`Play-test · ${e.
left} left`:"Play-test"})]})}o(Yh,"FoldedPanel");var Vh="inlinePlayer",Qh={view:"screen",scale:"fit",finish:"",panel:!0};function Xh(e){let t={...Qh,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Qo.includes(t.scale)?
t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Qh.finish,panel:t.panel!==!1}}o(Xh,"clean");function Zh(e){let[t,n]=M(()=>Xh(e.storage.get(Vh,null))),r=we(s=>n(i=>{let l=Xh({...i,
...s});return e.storage.set(Vh,l),l}),[]);return[t,r]}o(Zh,"usePlayerPrefs");async function Jh({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await Vo(e,n);s()&&(i?da(t,[{key:i,path:i,name:"this frame"}],r):(Ro(t,r),D.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(Jh,"attachFrame");async function _h({bridge:e,game:t,stored:n,playtest:r,item:s,canUseBackend:i}){i()&&(r.report(s.key,s.text),await Jh({game:t,
stored:n,canUseBackend:i,image:await e.snap(),text:`When I tried “${s.text}”, `}))}o(_h,"reportCheck");async function $h({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await Jh({game:t,stored:n,
canUseBackend:r,image:await e.snap(),text:`About what ${t.title} shows here: `})}o($h,"askAboutMoment");var bv=12,eg=o(e=>String(e).trim().toLowerCase(),"keyOf"),xv={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},tg={failed:0,untested:1,review:1,todo:2};function yv(e){
let t=o((s,i)=>(s??[]).map(l=>({key:eg(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${eg(s.id)}`,text:Ks(s),state:xv[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>tg[s.state]-tg[i.state])}o(yv,"reportChecks");var Cd=o(()=>({ticks:{},reported:{}}),"emptyBuild");function ng(e,t,n={}){
let r=n[t]??Cd(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,f])=>Number(h)>=Number(l)&&Number(h)<t&&f.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":"fixed",from:Number(l)}));for(let l of yv(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.key]?"done":r.reported[l.
key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(ng,"checklist");function rg(e,t,n,r){let s=e[t]??Cd(),i={...s.ticks};return r?i[n]=!0:delete i[n],sg({...e,[t]:{...s,ticks:i}})}
o(rg,"withTick");function og(e,t,n,r){let s=e[t]??Cd(),i={...s.ticks};return delete i[n],sg({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(og,"withReport");function sg(e){let t=Object.keys(e).
map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,bv).map(n=>[n,e[n]]))}o(sg,"trim");function ig(e){let t=e.filter(r=>r.state==="done").length,n=e.filter(r=>r.state!=="done"&&r.state!==
"reported").length;return{done:t,total:e.length,left:n,complete:e.length>0&&t===e.length}}o(ig,"progress");var lg="playtest",Av=40,ag=o(e=>{let t=e.storage.get(lg,null);return t&&typeof t=="object"?t:{}},"readAll");function cg(e,t,n,r){let[s,i]=M(()=>ag(e)[t]??{}),l=we(d=>{let p=ag(e),u=d(p[t]??{}),h=Object.
entries(p).filter(([f])=>f!==t);e.storage.set(lg,Object.fromEntries([...h.slice(-(Av-1)),[t,u]])),i(u)},[t]),c=le(()=>n?ng(r,n,s):[],[r,n,s]);return{items:c,counts:ig(c),tick:we((d,p)=>l(u=>rg(u,n,d,p)),
[l,n]),report:we((d,p)=>l(u=>og(u,n,d,p)),[l,n])}}o(cg,"usePlaytest");var yr=Ut({aside:null,quiet:!1,tail:null}),Ba=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],En=Object.fromEntries(Ba),_r=["style","title","cover"];function dg(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}o(dg,"planStep");var pg=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");var wv=300,vv=220,kv=34,Ev=16,Sv=760,Kv=.74;function Nv(e){let[t,n]=M({width:0,height:typeof window>"u"?800:window.innerHeight});return he(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=typeof ResizeObserver=="function"?new ResizeObserver(s):null;return i?.observe(r),window.addEventListener("resize",s),s(),()=>{i?.disconnect(),window.removeEventListener(
"resize",s)}},[]),t}o(Nv,"useRoom");function Cv(e){let[t,n]=M(!1);return U(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscree\
nchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(Cv,"useFullScreen");function Xo({ctx:e,game:t,stored:n,note:r,report:s,build:i,onClose:l,onFrame:c}){let d=`build:${t.id}`,p=oe(
Yt),u=p===d,h=qe(Di);U(()=>{(p===null||p==="page")&&Vt(d)},[p,d]),U(()=>()=>kn(d),[d]);let[f,g]=M(0),[b,y]=Zh(e),x=h(),w=qe(js)&&x,{key:A,canUseBackend:k}=qe(Ho),v=Yo({scope:"build",id:t.id,reload:f,game:t,
queryFn:Gi(t.id,h),enabled:u,canRequest:x,followBuild:!0,target:A}),E=F(null),S=F(null),N=we(Oe=>{S.current=Oe,c(Oe)},[c]),R=F(null),C=`${A}:${t.id}:${v.data?.buildId??v.data?.romSha256}:${f}`,P=u&&v.
data?.url?`${C}:${v.data.url}`:null,T=F([]);U(()=>{let Oe=T.current.filter(We=>We.frame===S.current);if(T.current=w?[]:Oe,w)for(let We of Oe)We.submit()},[P,w]);let B=ar({ctx:e,frameKey:P,frameRef:S,scopeRef:E,
visible:u}),K=Dh(B),O=cg(e,t.id,i?.n??null,s),{aside:I}=qe(yr),[G,L]=M(()=>!I&&(O.counts.left>0||b.panel&&!O.counts.complete)),[V,Z]=M(!1),Y=Nv(E),ge=Cv(R),H=K.active||G,J=!!I&&!H,de=!J&&Y.width>0&&Y.
width<Sv,ke=O.counts.complete;U(()=>{ke&&L(!1)},[ke]),U(()=>{if(!K.active)return;let Oe=o(We=>{We.key==="Escape"&&!We.target?.closest?.("textarea, input")&&K.cancel()},"escape");return window.addEventListener(
"keydown",Oe),()=>window.removeEventListener("keydown",Oe)},[K.active]);let se=v.data?.skins??[],Te=se.some(Oe=>Oe.id===b.finish)?b.finish:v.data?.skin??"",re=le(()=>`view=${b.view}&color=${Te}`,[P]),
X=!!v.data?.url&&B.frame.ready,ee=o(()=>{B.send(et.VIEW,{view:b.view}),B.send(et.FINISH,{id:Te})},"sync");U(()=>{X&&ee()},[X,b.view,Te]);let ue=J?vv:de?0:H?wv:kv,te=ge?{width:screen.width,height:screen.
height}:{width:Math.max(160,Y.width-ue-2*Ev),height:Math.max(144,Math.round(Y.height*Kv))},me=Fh(b.view,b.scale,te);U(()=>{J&&E.current?.scrollIntoView?.({block:"end"})},[J,me.height]);let ie=o(()=>{L(
!G),y({panel:!G})},"togglePanel"),Be={onAsk:o(()=>{$h({bridge:B,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:K.start,onShot:o(()=>B.press("screenshot"),"onShot")},at=o(async()=>{let Oe=S.current;
if(Oe){Z(!0);try{await Uh({bridge:B,build:i?.n??null,game:t,notes:K.notes,stored:n,canUseBackend:k,sameFrame:o(()=>S.current===Oe,"sameFrame"),defer:o(We=>T.current.push({frame:Oe,submit:We}),"defer")})}finally{
Z(!1)}}},"done"),Me=K.active?a(Lh,{annotate:K,layout:de?"tabs":"side"}):G?a(Hh,{...Be,build:i?.n??null,layout:de?"tabs":"side",note:r,onWrong:o(Oe=>{_h({bridge:B,game:t,item:Oe,playtest:O,stored:n,canUseBackend:k})},
"onWrong"),playtest:O,ready:X}):J?m("div",{className:"cs-ip-aside",children:[a(Ca,{}),I]}):de?null:a(Yh,{counts:O.counts,onOpen:ie}),fe=K.active?a(jh,{busy:V,count:K.marks.length,onCancel:K.cancel,onDone:o(
()=>{at()},"onDone"),title:t.title}):a(Wh,{...Be,fits:me.fits,finish:Te,frame:B.frame,hint:B.focused?"keys go to the game":"click the game to play",onClose:l,onFull:o(()=>{R.current?.requestFullscreen?.()?.
catch?.(()=>{})},"onFull"),onMore:o(Oe=>Oe==="restart"?B.press("restart"):B.press("record-video"),"onMore"),panelToggle:a(tt,{icon:"checklist",label:"Play-test panel",onClick:ie,pressed:G,text:"Play-t\
est"}),prefs:b,ready:X,setPrefs:y,skins:se,title:t.title}),nt=u?m("div",{className:"cs-ip-stage",children:[a(br,{game:t,onRefresh:o(()=>g(Oe=>Oe+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("d\
iv",{className:"cs-ip-screen","data-view":b.view,ref:R,children:a("div",{className:"cs-ip-fit",style:{width:`${me.width}px`,height:`${me.height}px`},children:a(xr,{ctx:e,frameKey:C,frameRef:N,game:t,player:v,
query:re,ready:X,visible:!0})})})]}):a(Lo,{onBring:o(()=>Vt(d),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:de?"cs-ip narrow":"cs-ip",ref:E,children:[
fe,m("div",{className:"cs-ip-body",children:[nt,de?null:Me]}),de?Me:null,H||J?null:a(Ca,{})]})}o(Xo,"InlinePlayer");var Ra=new Map,Ls;function Bv(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ls??=new IntersectionObserver(n=>{for(let r of n)Ra.get(r.target)?.(r.isIntersecting)}),Ra.set(e,t),Ls.
observe(e),()=>{Ra.delete(e),Ls.unobserve(e),Ra.size||(Ls.disconnect(),Ls=null)}}o(Bv,"observe");function Zo(e=!0){let t=F(null),[n,r]=M(!1);return U(()=>e&&t.current?Bv(t.current,r):void 0,[e]),[t,n]}
o(Zo,"useOnScreen");var Rv={get:o(()=>null,"get")};function ug(e,t){let n=oe(D.state.profile??Rv),r=$e().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=Ae({queryKey:[j,"gameImage",r,i,s],queryFn:o(async()=>{let c=await zt(
zu,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(ug,"useGameImageQuery");function mg(e,t){return ug(e,t).image}o(mg,"useGameImage");function Ar(e){let[t,n]=Zo(!!e?.imageVersion),{image:r,pending:s}=ug(
e,n);return[t,r,s]}o(Ar,"useVisibleGameImage");function fg({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(fg,"Screen");function Sn(e,t=!1){return!!(e?.webExport&&Sd(e)||t&&e?.rom)}o(Sn,"canPlayInBuild");function Mv({game:e}){let[t,n]=Ar(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(fg,{className:"cs-b-p\
c-img",game:e,image:n})})}o(Mv,"PlayScreen");function $r({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(Mv,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(z,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o($r,"PlayCard");function hg(e=null,t=void 0){let n=ye(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Ie(Ci,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.
set(ce(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Bo.get(),since:n,capture:s,startedChat:e}}o(hg,"selectionState");async function Bd(e,t){let n=hg(e,t);return await n.
capture(),n}o(Bd,"playerSelection");function Ma(){let e=ye(hg()),t=ye(null),n=null,r=o(s=>{n=null,e.set(s)},"accept");return{state:e,mountedGame:t,accept:r,async choose(s){let i=s?Bd():null;if(n=i,i){
let l=await i;n===i&&(r(l),s())}}}}o(Ma,"createBuildPlayerVisit");function gg({state:e,mountedGame:t},n,r,s){let i=n?.id,l=oe(t),c=we(A=>t.set(A?i:null),[t,i]),{openFor:d,since:p,capture:u}=oe(e),h=oe(
p),f=oe(Bo),g=f[i],b=g?.fromHistory?g:null;U(()=>{u()},[u,b]),U(()=>{if(!i||r?.busy||r?.opening)return;let A=e.get(),k=g&&g.seq>(A.seen[i]?.seq??0),v=A.startedChat&&[g?.sessionId,g?.conversationId].some(
S=>S===A.startedChat||Wt.get(S)===A.startedChat),E=Number.isFinite(g?.t)?typeof h=="number"&&g.t>h:!b&&h!==void 0;A.since===p&&k&&(v||E)&&e.set({...A,openFor:i,seen:f})},[e,i,f,g,b,p,h,r?.busy,r?.opening]);
let y=h!==void 0,x=s&&!r?.busy&&!r?.opening&&!r?.missing&&!r?.failure;return{playerOpen:!!(y&&x&&i&&d===i&&Sn(n,l===i)),onFrame:c,onPlay:o(()=>i&&e.set({...e.get(),openFor:i}),"onPlay"),onClosePlayer:o(
()=>e.set({...e.get(),openFor:null,seen:Bo.get()}),"onClosePlayer")}}o(gg,"useInlinePlayer");function bg({chat:e,onStop:t}){let n=Ht(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(f=>f.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${ne} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${ne} is ${_e(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${ne} is writing`:e.activity==="compacting"?`${ne} is tidying up the conversation`:e.activity==="prepa\
ring"?`${ne} is getting the next step ready`:`${ne} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${ne} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Uo(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(q,{onClick:o(()=>bn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(q,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(bg,"BuildStatus");var Pv=new Set(["project_create","project_create_blank","project_select"]);function xg(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(Pv.has(Je(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(xg,"rootOf");var Rd=o(e=>Xi(e)&&!e.assetChange,"canSendAssetChange"),Md=o(e=>!!(e?.busy||e?.assetChange),"assetRestoreBlocked");async function yg(e,t,n,r){if(!Rd(Se.get()[e]))return!1;let s={path:r[0].path,text:n};
ve(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{let u=Se.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Do(s.path),ve(e,h=>({...h,assetChange:null,
...c?{lastAssetChange:s}:{}})))},"finish"),p=Se.listen(d);try{return c=await Hr(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(yg,"sendAssetChange");var Hs=Symbol("live image");function Ag({path:e,original:t,edit:n,info:r,onRefresh:s,root:i,canRestore:l}){let c=le(()=>({}),[i,e,t,n]),[d,p]=M({scope:c,picked:null}),[u,h]=M(!1);d.scope!==c&&p({scope:c,
picked:null});let f=we(R=>{p(C=>C.scope===c?{scope:c,picked:R}:C)},[c]),g=we(()=>f(Hs),[f]),b=(d.scope===c?d.picked:null)??(n?Hs:null),{state:y,asset:x}=jt(e,b===Hs?null:b?`kept:${b}`:t),w=r?.versions??
[],A=w.find(R=>R.current)?.id??null,k=(b===Hs?null:b)??x?.versionId??null,v=w.find(R=>R.id===k)??null,E=v?w.indexOf(v)+1:null,S=b!==Hs&&!!(v&&A&&v.id!==A);return{currentId:A,loaded:x,older:S,restore:o(
async()=>{if(!(!v||u||!l())){h(!0);try{let R=await Ie(Ki,{path:e,root:i,version:v.id},2e4);if(!R?.ok)throw new Error(R?.error??"It could not be restored.");Do(e,R.path),g(),D.notify({kind:"success",message:`\
v${E} is back in the game. Build again to play it.`}),s()}catch(R){D.notify({kind:"error",message:R instanceof Error?R.message:String(R)})}finally{h(!1)}}},"restore"),restoring:u,setPicked:f,showLive:g,
shownEntry:v,shownId:k,shownNumber:E,state:y,versions:w}}o(Ag,"useVersionHistory");function Ys(e){return e?.at?wn(e.at):""}o(Ys,"versionTime");function Tv({path:e,entry:t,number:n,selected:r,onPick:s}){
let{state:i,asset:l}=jt(e,`kept:${t.id}`);return m("button",{"aria-label":`Version ${n}${t.current?", in the game now":""}`,"aria-pressed":r,className:`cs-v-ver${r?" on":""}`,onClick:o(()=>s(t.id),"on\
Click"),title:`v${n} · ${Ys(t)}${t.current?" · in the game now":""}`,type:"button",children:[i==="ok"?a(yn,{loaded:l}):a("span",{className:"cs-v-ver-ph"}),a("b",{children:`v${n}`}),t.current?a("i",{
"aria-hidden":!0,className:"cs-v-now"}):null]})}o(Tv,"VersionThumb");function wg({path:e,version:t,working:n}){let{versions:r,shownId:s,setPicked:i}=t;return r.length?m("div",{className:"cs-v-vers",children:[
a("span",{className:"cs-eyebrow",children:"Versions"}),...r.map((l,c)=>a(Tv,{entry:l,number:c+1,onPick:i,path:e,selected:l.id===s},l.id)),n?m("span",{className:"cs-v-ver pending",title:"Being made now",
children:[a("span",{className:"cs-b-spin"}),a("b",{children:`v${r.length+1}`})]}):null]}):null}o(wg,"VersionHistory");function vg({asset:e,checks:t,copyColour:n,gameColours:r,info:s,kind:i,palette:l,setGameColours:c,version:d,restoreBlocked:p}){let{currentId:u,older:h,restore:f,restoring:g,setPicked:b,shownEntry:y,shownNumber:x,
versions:w}=d,A=e.step||e.at?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:e.step==="In the reply"?`Shown by ${ne}`:`Made by ${ne}`}),e.ask?a("span",{className:"\
cs-v-quote",children:`“${e.ask.length>140?`${e.ask.slice(0,140)}…`:e.ask}”`}):null,a("span",{className:"cs-faint",children:[e.at?wn(e.at):"",e.step&&e.step!=="In the reply"?e.step:""].filter(Boolean).
join(" · ")})]}):null;return[h?m("div",{className:"cs-v-note",children:[a("span",{children:`This is v${x} from ${Ys(y)}. The game uses v${w.findIndex(k=>k.current)+1}.`}),m("div",{className:"cs-row",
style:{gap:6},children:[a(q,{disabled:g||p,onClick:o(()=>{f()},"onClick"),size:"sm",children:g?"Restoring…":`Restore v${x}`}),a(q,{onClick:o(()=>b(u),"onClick"),size:"sm",variant:"ghost",children:"S\
how the current one"})]})]},"older"):null,A?a("div",{children:A},"made"):null,i==="sprite"&&s?.palette?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"In-game\
 palette"}),m("div",{className:"cs-row",style:{gap:8},children:[a("div",{className:"cs-v-pal",children:s.palette.colors.map((k,v)=>a("button",{onClick:o(()=>{n(k)},"onClick"),style:{background:k},title:`${k}${v===
2?" (not used by sprites)":""}`,type:"button"},v))}),s.palette.name?a("span",{className:"cs-tag",children:s.palette.name}):null]}),m("label",{className:"cs-v-toggle",children:[a("input",{checked:r,onChange:o(
k=>c(k.target.checked),"onChange"),type:"checkbox"}),"Show it in these colours"]})]},"palette"):null,l.length?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:`\
Colours in the file · ${l.length}${l.length>=32?"+":""}`}),a("div",{className:"cs-v-sw",children:l.map(k=>a("button",{onClick:o(()=>{n(k)},"onClick"),style:{background:k},title:`${k} · click to copy`,
type:"button"},k))})]},"colours"):null,t.length?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Checks"}),...t.map((k,v)=>m("span",{className:`cs-v-check${k.ok?
"":" bad"}`,children:[a(z,{name:k.ok?"check":"warning",size:12}),k.text]},v))]},"checks"):null,i==="cover"?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Sho\
wn on"}),a("span",{className:"cs-v-text",children:"Its Games page card and the Build page"})]},"shown"):s?.usedIn?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"\
Used in"}),...s.usedIn.length?s.usedIn.map(k=>m("span",{className:"cs-v-text",children:[a("b",{children:k.scene}),` · ${k.count>1?`${k.count}: `:""}${k.as.join(", ")}`]},k.sceneId)):[a("span",{className:"\
cs-faint",children:"Not placed in any scene yet"},"none")]]},"used"):null]}o(vg,"AssetDetails");function kg({active:e,area:t,asks:n,change:r,disabled:s,image:i,kind:l,loaded:c,name:d,onArea:p,onSend:u,path:h,progress:f,shownView:g,version:b}){let[y,x]=M(""),[w,A]=M(!0),k=F(null),{older:v,shownEntry:E,
shownNumber:S}=b,N=e&&!r;if(U(()=>{N&&k.current?.focus()},[N]),!e)return null;let R=o(async()=>{let C=y.trim();if(!C||!u||s)return;let P=[];t&&i&&P.push(`Only change the area from (${t.x}, ${t.y}) to \
(${t.x+t.w-1}, ${t.y+t.h-1}), in pixels of the ${i.naturalWidth}×${i.naturalHeight} image. Keep everything outside it exactly as it is.`),v&&E&&P.push(`Start from version ${S} (from ${Ys(E)}), kept a\
t ${E.file}. The file in the game is a newer version.`),w&&(l==="sprite"||l==="background")&&P.push("When it is done, build the game and show it to me with chromatic_present_game.");let T=P.length?`${C}\


${P.map(B=>`- ${B}`).join(`
`)}`:C;await u(T,t?`${C} (the marked area)`:C,[{path:h,name:c?.name??mt(h)}])&&x("")},"send");return r?[m("div",{className:"cs-v-card",children:[a("span",{className:"cs-faint",children:"You asked"}),a(
"span",{className:"cs-v-text",children:r.text})]},"asked"),m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Progress"}),...(f.length?f:[]).map(C=>m("span",{className:`\
cs-v-step ${C.state}`,children:[C.state==="running"?a("span",{className:"cs-b-spin"}):a(z,{name:C.state==="failed"?"error":"check",size:12}),_e(C)[C.state==="running"?0:1]]},C.id)),f.length?null:a("sp\
an",{className:"cs-faint",children:"Starting…"})]},"progress"),a("span",{className:"cs-grow"},"grow"),a("span",{className:"cs-faint",children:"You can close this. The new version shows up here and i\
n the chat."},"close")]:[a("textarea",{className:"cs-v-input",disabled:!u,onChange:o(C=>x(C.target.value),"onChange"),onKeyDown:o(C=>{C.key==="Enter"&&!C.shiftKey&&!C.nativeEvent?.isComposing&&(C.preventDefault(),
R())},"onKeyDown"),placeholder:u?`What should ${ne} change in ${d}?`:"Open this game’s conversation to ask for changes.",ref:k,rows:4,value:y},"input"),t?m("div",{className:"cs-row cs-v-sec",style:{
gap:6},children:[a("span",{className:"cs-v-text",children:`Only the marked area · ${t.w}×${t.h}`}),a("span",{className:"cs-grow"}),a(q,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"ghost",children:"\
Clear"})]},"area"):g==="Image"||g==="Sheet"?a("span",{className:"cs-faint",children:"Drag on the picture to change just one area."},"area"):null,v?a("span",{className:"cs-faint",children:`It starts fr\
om v${S}, the version shown.`},"from"):null,l==="sprite"||l==="background"?m("label",{className:"cs-v-toggle",children:[a("input",{checked:w,onChange:o(C=>A(C.target.checked),"onChange"),type:"checkbo\
x"}),"Build and show the game after"]},"rebuild"):null,m(q,{disabled:!u||s||!y.trim(),onClick:o(()=>{R()},"onClick"),size:"sm",children:[`Send to ${ne}`,a("span",{className:"cs-v-kbd",children:"↵"})]},
"send"),a("span",{className:"cs-grow"},"grow"),n.length?m("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Asked before"}),...n.slice(-4).map((C,P)=>a("span",{className:"\
cs-faint",title:C,children:`“${C.length>80?`${C.slice(0,80)}…`:C}”`},P))]},"asks"):null]}o(kg,"ChangeForm");function Eg(e,t,n){if(!e)return[];let r=e.naturalWidth,s=e.naturalHeight,i=[];try{let l=document.createElement("canvas");l.width=r,l.height=s;let c=l.getContext("2d");c.drawImage(e,0,0);let{data:d}=c.
getImageData(0,0,r,s),p=o((f,g)=>{let b=(g*r+f)*4;return d[b+3]<128?-1:d[b]<<16|d[b+1]<<8|d[b+2]},"colour"),u=o((f,g,b)=>{let y=0,x=0,w=new Set;for(let A=0;A+g<=s;A+=g)for(let k=0;k+f<=r;k+=f){let v=new Set,
E="";for(let S=A;S<A+g;S+=1)for(let N=k;N<k+f;N+=1){let R=p(N,S);E+=`${R},`,b(R)||v.add(R)}w.add(E),y=Math.max(y,v.size),x+=v.size>(b===h?4:3)?1:0}return{worst:y,over:x,unique:w.size}},"tileColours"),
h=o(()=>!1,"noSkip");if(t==="sprite"){let f=u(8,16,b=>b===-1||b===6684416||b>>16<130&&(b>>8&255)>215&&(b&255)<80);i.push(f.over?{ok:!1,text:`${f.over} ${f.over===1?"tile uses":"tiles use"} more than 3\
 colours (the hardware shows 3 + transparent)`}:{ok:!0,text:`At most ${f.worst} colours per 8×16 tile`});let g=n?.sprite;if(g){let b=g.canvasWidth%8===0&&g.canvasHeight%16===0,y=g.canvasWidth/8*Math.
max(1,g.canvasHeight/16);i.push(b?{ok:!0,text:`${y} hardware ${y===1?"object":"objects"} per frame (8×16 mode)`}:{ok:!1,text:`Frame is ${g.canvasWidth}×${g.canvasHeight}: not a multiple of 8×16`}),
g.numTiles!=null&&i.push({ok:!0,text:`${g.numTiles} tiles in video memory`})}}else if(t==="background"){let f=u(8,8,h);i.push(f.over?{ok:!1,text:`${f.over} ${f.over===1?"tile uses":"tiles use"} more t\
han 4 colours`}:{ok:!0,text:`At most ${f.worst} colours per 8×8 tile`}),i.push(f.unique>192?{ok:!1,text:`${f.unique} unique tiles (keep it at 192 or fewer)`}:{ok:!0,text:`${f.unique} unique tiles of \
192`})}else if(t==="cover"){let f=new Set,g=!1;for(let b=0;b<s;b+=1)for(let y=0;y<r;y+=1){let x=p(y,b);x===-1?g=!0:f.add(x)}i.push(r===160&&s===144?{ok:!0,text:"160×144, the Chromatic screen size"}:{
ok:!1,text:`${r}×${s}: covers are 160×144`}),i.push(f.size<=32?{ok:!0,text:`${f.size} colours (32 at most)`}:{ok:!1,text:`${f.size} colours: covers use 32 at most`}),i.push(g?{ok:!1,text:"Has transp\
arent pixels: covers are opaque"}:{ok:!0,text:"Opaque"})}}catch{return[]}return i}o(Eg,"artChecks");var Pd={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};function Sg(e,t,n){let r=qe(Pt),[s,i]=M(null);return U(()=>{if(!e){
i(null);return}let l=!0;return Ie(mu,{path:e,root:r},2e4).then(c=>l&&i(c?.ok?{path:e,root:r,answer:c}:null)).catch(()=>l&&i(null)),()=>{l=!1}},[e,r,t,n]),s&&s.path===e&&s.root===r?s.answer:null}o(Sg,"\
useAssetInfo");function Kg(e,t){let n=qe(Pt),r=Gc(),[s,i]=M({}),l=e.join(`
`);return U(()=>{let c=!0;i({});let d=e.map(p=>Dc(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(f=>({...f,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Kg,"useImages");function Ng({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Kg(s,`scene:${r}`),l=F(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return he(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let f of e.actors??[]){let g=i[f.sprite];if(!g)continue;let b=(Number(f.x)||0)*8-Uc(f.canvasWidth),y=((Number(f.y)||0)+
1)*8-f.canvasHeight;Yr(u,fr(g,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:b*t,scale:t,top:y*t,width:f.canvasWidth}),n&&f.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,y*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),u.restore())}},[e,i,t,n,r,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(Ng,"SceneCanvas");function Cg({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ver-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,
n?.genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(Cg,"CoverInGame");function Pa({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=F(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return he(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let f=fr(e,i);l&&(h.globalAlpha=.28,Yr(h,f,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),Yr(h,
f,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Pa,"SpriteFrameCanvas");var Vs=[1,2,3,4,6,8,12,16];function Bg(e){let[t,n]=M({width:0,height:0});return he(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");if(s(),typeof ResizeObserver>
"u")return;let i=new ResizeObserver(s);return i.observe(r),()=>i.disconnect()},[]),t}o(Bg,"useBoxSize");function Rg(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min((e.width-r)/t,(e.
height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(Rg,"fitScale");function Mg({image:e,scale:t,grid:n,gridSize:r=[8,8],area:s,onArea:i,picking:l}){let c=F(null),d=e?e.naturalWidth:0,
p=e?e.naturalHeight:0,u=o(h=>{let f=h.currentTarget.getBoundingClientRect();return{x:Math.max(0,Math.min(d,Math.round((h.clientX-f.left)/t))),y:Math.max(0,Math.min(p,Math.round((h.clientY-f.top)/t)))}},
"point");return m("div",{className:`cs-v-canvas${l?" picking":""}`,onPointerDown:l?h=>{h.currentTarget.setPointerCapture?.(h.pointerId),c.current=u(h),i({x:c.current.x,y:c.current.y,w:0,h:0})}:void 0,
onPointerMove:l?h=>{if(!c.current)return;let f=u(h);i({x:Math.min(f.x,c.current.x),y:Math.min(f.y,c.current.y),w:Math.abs(f.x-c.current.x),h:Math.abs(f.y-c.current.y)})}:void 0,onPointerUp:l?()=>{c.current=
null,i(h=>h&&h.w>=2&&h.h>=2?h:null)}:void 0,style:{height:`${p*t}px`,width:`${d*t}px`},children:[e?a(ff,{frame:{x:0,y:0,w:d,h:p},image:e,scale:t}):null,n&&t>=2?a("span",{"aria-hidden":!0,className:"cs\
-v-grid",style:{backgroundSize:`${r[0]*t}px ${r[1]*t}px`}}):null,s?a("span",{"aria-hidden":!0,className:"cs-v-area",style:{height:`${s.h*t}px`,left:`${s.x*t}px`,top:`${s.y*t}px`,width:`${s.w*t}px`},children:a(
"em",{children:`${s.w}×${s.h} at ${s.x}, ${s.y}`})}):null]})}o(Mg,"ImageStage");function Pg({area:e,children:t,kind:n,picking:r,running:s,shownView:i,stageRef:l,working:c,playback:d,scenePicker:p}){let u=F(null),{animation:h,animations:f,colors:g,frame:b,frames:y,image:x,onion:w,
playing:A,setAnimationIndex:k,setFrame:v,setOnion:E,setPlaying:S,sprite:N}=d,{scene:R,scenes:C,setSceneIndex:P}=p,T=[];return i==="Animation"&&f.length&&T.push(a("div",{className:"cs-v-float tl",children:f.
map((B,K)=>a("button",{"aria-pressed":B===h,className:`cs-v-chip${B===h?" on":""}`,onClick:o(()=>k(K),"onClick"),type:"button",children:B.name},B.slot))},"anims"),m("div",{className:"cs-v-float tr",children:[
a("button",{"aria-label":A?"Pause":"Play",className:"cs-v-chip",onClick:o(()=>S(B=>!B),"onClick"),type:"button",children:a(z,{name:A?"debug-pause":"play",size:12})}),a("span",{className:"cs-v-chip qui\
et",title:"The speed the game plays it at",children:N?.animSpeed!=null&&Number(N.animSpeed)<255?`${Math.round(60/(Number(N.animSpeed)+1)*10)/10} fps`:"Not animated in game"}),a("button",{"aria-pressed":w,
className:`cs-v-chip${w?" on":""}`,onClick:o(()=>E(B=>!B),"onClick"),type:"button",children:"Onion skin"})]},"play"),y.length>1?a("div",{className:"cs-v-float bottom",children:y.map((B,K)=>a("button",
{"aria-label":`Frame ${K+1}`,"aria-pressed":K===b,className:`cs-v-frame${K===b?" on":""}`,onClick:o(()=>{S(!1),v(K)},"onClick"),type:"button",children:a(Pa,{colors:g,flip:h.flip,image:x,scale:Math.max(
1,Math.floor(36/Math.max(N.canvasWidth,N.canvasHeight))),sprite:N,tiles:B})},K))},"frames"):null),i==="In game"&&n!=="cover"&&C.length&&T.push(m("div",{className:"cs-v-float tl",children:[...C.map((B,K)=>a(
"button",{"aria-pressed":B===R,className:`cs-v-chip${B===R?" on":""}`,onClick:o(()=>P(K),"onClick"),type:"button",children:B.name},B.id??K))]},"scenes"),a("span",{className:"cs-v-float br cs-v-chip qu\
iet",children:"As the scene starts, from the project files"},"note")),r&&!e&&T.push(a("span",{className:"cs-v-float bottom cs-v-chip quiet",children:"Drag on the picture to mark the area to change"},"\
hint")),c&&T.push(m("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:s?`${ne}: ${_e(s)[0]}`:`${ne} is working on it`})]},"working")),m("div",{className:`c\
s-v-stage${n==="sprite"&&i!=="In game"?" checker":""}`,children:[a("div",{className:`cs-v-scroll${r?"":" pannable"}`,onPointerDown:o(B=>{let K=l.current;r||B.button!==0||!K||K.scrollWidth<=K.clientWidth&&
K.scrollHeight<=K.clientHeight||(u.current={x:B.clientX,y:B.clientY,left:K.scrollLeft,top:K.scrollTop},K.setPointerCapture?.(B.pointerId))},"onPointerDown"),onPointerMove:o(B=>{let K=l.current;u.current&&
K&&(K.scrollLeft=u.current.left-(B.clientX-u.current.x),K.scrollTop=u.current.top-(B.clientY-u.current.y))},"onPointerMove"),onPointerUp:o(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"\
cs-v-stage-in",children:t})}),...T]})}o(Pg,"StageViewport");function Tg({ctx:e,assets:t,index:n,onIndex:r,onClose:s,onSend:i,opener:l,chat:c,root:d,game:p,stored:u,turns:h}){let f=t[n],g=f?.path??null,[b,y]=M(0),x=c?.lastAssetChange,[w,A]=M(()=>({last:x,byPath:new Map}));
x&&w.last!==x&&A({last:x,byPath:new Map(w.byPath).set(x.path,x)});let k=w.byPath.get(g),v=Sg(g,b,k),E=jt(g,f?.version),S=Ag({path:g,original:f?.version,edit:k,info:v,root:d,canRestore:o(()=>!Md(Se.get()[u]),
"canRestore"),onRefresh:o(()=>y(W=>W+1),"onRefresh")}),{state:N,loaded:R,shownNumber:C}=S,P=zc(R?.dataUrl),T=v?.kind??(R?.sprite?"sprite":E.asset?.kind)??"image",B=v?.sprite??null,K=le(()=>df(B),[B]),
O=v?.scenes??[],I=T==="cover"?["Image","In game"]:T==="sprite"?[...K.length?["Animation"]:[],"Sheet",...O.length?["In game"]:[]]:T==="background"&&O.length?["Image","In game"]:["Image"],[G,L]=M(null),
V=I.includes(G)?G:I[0],[Z,Y]=M("Details"),[ge,H]=M("fit"),[J,de]=M(!1),[ke,se]=M(null),[Te,re]=M(!0),[X,ee]=M(0),[ue,te]=M(0),[me,ie]=M(!0),[Be,at]=M(!1),[Me,fe]=M(0),nt=F(null),Oe=Bg(nt),We=F(null),nr=le(
()=>P?hf(P,32):[],[P]),Xt=le(()=>Eg(P,T,v),[P,T,v]),dn=B?.name||R?.sprite?.name||R?.name||mt(g??""),Mn=K[Math.min(X,Math.max(0,K.length-1))]??null,Le=Mn?.frames??[],rt=la(B?.animSpeed),je=Te?v?.palette?.
colors:null,pn=c?.assetChange,Zt=pn?.path===g,Tr=S.restoring||!Rd(c),go=[...new Set(t.filter(W=>W.path===g&&W.ask).map(W=>W.ask))];U(()=>{L(null),se(null),te(0),ee(0),fe(0),H("fit")},[g,f?.version]),U(
()=>te(0),[X]),U(()=>{if(!K.length)return;let W=K.findIndex($=>/walk|run|moving/i.test($.name)&&$.frames.length>1);ee(W===-1?Math.max(0,K.findIndex($=>$.frames.length>1)):W)},[K]),U(()=>{if(V!=="Anima\
tion"||!me||Le.length<2)return;let W=setInterval(()=>te($=>($+1)%Le.length),rt);return()=>clearInterval(W)},[V,me,Le.length,rt]),U(()=>{Z!=="Change"&&se(null)},[Z]),he(()=>{let W=l??document.activeElement,
$=We.current;return $?.focus({preventScroll:!0}),()=>{let Ke=document.activeElement;W?.isConnected&&($?.contains(Ke)||Ke===document.body)&&W.focus({preventScroll:!0})}},[l]);let It=O[Math.min(Me,Math.
max(0,O.length-1))]??null,un=P?.naturalWidth??0,rr=P?.naturalHeight??0;V==="Animation"&&B?(un=B.canvasWidth,rr=B.canvasHeight):V==="In game"&&It&&(un=(Number(It.width)||20)*8,rr=(Number(It.height)||18)*
8);let Or=Rg(Oe,un,rr,V==="Animation"?140:48),He=ge==="fit"?Or:ge,lt=V!=="In game"||T!=="cover";if(U(()=>{let W=o($=>{let Ke=/^(TEXTAREA|INPUT|SELECT)$/.test($.target?.tagName??"");if($.key==="Escape")
$.preventDefault(),ke?se(null):s();else{if(Ke)return;$.key==="ArrowRight"&&t.length>1?($.preventDefault(),r((n+1)%t.length)):$.key==="ArrowLeft"&&t.length>1?($.preventDefault(),r((n-1+t.length)%t.length)):
($.key===","||$.key===".")&&V==="Animation"&&Le.length>1?($.preventDefault(),ie(!1),te(be=>(be+($.key==="."?1:Le.length-1))%Le.length)):$.key===" "&&V==="Animation"&&!$.target?.closest?.("button")?($.
preventDefault(),ie(be=>!be)):$.key==="+"||$.key==="="?H(be=>Vs.find(Ne=>Ne>(be==="fit"?He:be))??16):$.key==="-"&&H(be=>[...Vs].reverse().find(Ne=>Ne<(be==="fit"?He:be))??1)}},"onKey");return window.addEventListener(
"keydown",W),()=>window.removeEventListener("keydown",W)},[ke,t.length,He,Le.length,n,s,r,V]),U(()=>{let W=nt.current;if(!W||!lt)return;let $=o(Ke=>{Ke.preventDefault(),H(be=>{let Ne=be==="fit"?He:be;
return Ke.deltaY<0?Vs.find(Et=>Et>Ne)??16:[...Vs].reverse().find(Et=>Et<Ne)??1})},"onWheel");return W.addEventListener("wheel",$,{passive:!1}),()=>W.removeEventListener("wheel",$)},[lt,He]),!f)return null;
let Jt=o(async()=>{if(!await e.os?.revealPath?.(g).catch(()=>!1)){let $=await e.os?.writeClipboard?.(g).catch(()=>!1);D.notify({kind:"info",message:$?"The file is on the computer running Hermes. Its p\
ath is copied.":g})}},"reveal"),bo=o(async()=>{try{let W=await(await fetch(R.dataUrl)).blob();await navigator.clipboard.write([new ClipboardItem({[W.type]:W})]),D.notify({kind:"success",message:"Image\
 copied"})}catch{let W=await e.os?.writeClipboard?.(g).catch(()=>!1);D.notify({kind:"info",message:W?"The image could not be copied, so its path was.":"The image could not be copied."})}},"copyImage"),
Pn=o(async W=>{let $=await e.os?.writeClipboard?.(W).catch(()=>!1);D.notify({kind:$?"success":"info",message:$?`${W} copied`:W})},"copyColour"),Ir=Zt?h.findLast(W=>W.user?.assetChange===pn):null,vt=Ir?
Qr(Ir,d).steps.slice(-6):[],Dr=vt.find(W=>W.state==="running")??null,xo=Z==="Change"&&(V==="Image"||V==="Sheet")&&!Zt,kt;if(N==="loading"||!P&&N!=="none")kt=a("span",{className:"cs-b-th lg loading"});else if(!P)
kt=a("p",{className:"cs-small",children:"This picture could not be loaded."});else if(V==="Animation"&&Mn){let W=Le[Math.min(ue,Le.length-1)]??[],$=Be&&Le.length>1?Le[(ue+Le.length-1)%Le.length]:null;
kt=a(Pa,{colors:je,flip:Mn.flip,image:P,scale:He,sprite:B,tiles:W,under:$})}else if(V==="In game"&&T==="cover")kt=a(Cg,{game:p,image:P});else if(V==="In game"&&It)kt=a(Ng,{highlight:T==="sprite"?B?.id:
null,refresh:b,scale:He,scene:It});else{let W=T==="sprite"&&je?fr(P,je):null;kt=a(Mg,{area:ke,grid:J,gridSize:T==="sprite"?[8,16]:[8,8],image:W&&W!==P?pf(W,P):P,onArea:se,picking:xo,scale:He})}return a(
"div",{className:"cs-b-dim",onClick:s,children:m("div",{"aria-label":`${dn}, ${Pd[T]??"Image"}`,"aria-modal":"true",className:"cs-v",onClick:o(W=>W.stopPropagation(),"onClick"),ref:We,role:"dialog",tabIndex:-1,
children:[m("div",{className:"cs-v-top",children:[a("span",{className:"cs-eyebrow",children:Pd[T]??"Image"}),a("b",{className:"cs-v-name",title:g,children:dn}),a("span",{className:"cs-faint cs-b-ell",
title:g,children:[v?.relative??R?.relative??R?.name??"",R?`${R.width}×${R.height}`:"",T==="sprite"&&B?`${K.length} ${K.length===1?"animation":"animations"} of ${B.canvasWidth}×${B.canvasHeight}`:"",
C?`v${C}`:""].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),I.length>1?a("div",{className:"cs-v-seg",role:"tablist",children:I.map(W=>a("button",{"aria-selected":W===V,className:W===V?
"on":"",onClick:o(()=>L(W),"onClick"),role:"tab",type:"button",children:W},W))}):null,lt?m("div",{className:"cs-v-zoom",children:[a("button",{className:`cs-v-chip${ge==="fit"?" on":""}`,onClick:o(()=>H(
"fit"),"onClick"),title:"Fit (the biggest whole zoom that fits)",type:"button",children:"Fit"}),...[1,2,3,4,8].map(W=>a("button",{className:`cs-v-chip${ge===W?" on":""}`,onClick:o(()=>H(W),"onClick"),
type:"button",children:`${W}×`},W)),V==="Image"||V==="Sheet"?a("button",{"aria-pressed":J,className:`cs-v-chip${J?" on":""}`,onClick:o(()=>de(W=>!W),"onClick"),title:T==="sprite"?"8×16 tile grid":"8\
×8 tile grid",type:"button",children:a(z,{name:"symbol-numeric",size:12})}):null]}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:s,type:"button",children:a(z,{name:"close",size:14})})]}),
m("div",{className:"cs-v-body",children:[a(Pg,{area:ke,kind:T,picking:xo,running:Dr,shownView:V,stageRef:nt,working:Zt,playback:{animation:Mn,animations:K,colors:je,frame:ue,frames:Le,image:P,onion:Be,
playing:me,setAnimationIndex:ee,setFrame:te,setOnion:at,setPlaying:ie,sprite:B},scenePicker:{scene:It,scenes:O,setSceneIndex:fe},children:kt}),m("div",{className:"cs-v-side",children:[a("div",{className:"\
cs-v-tabs",role:"tablist",children:["Details","Change"].map(W=>m("button",{"aria-selected":Z===W,className:Z===W?"on":"",onClick:o(()=>Y(W),"onClick"),role:"tab",type:"button",children:[W,W==="Change"&&
Zt?a("span",{className:"cs-b-spin"}):null]},W))}),m("div",{className:"cs-v-pane",children:[Z==="Details"?a(vg,{asset:f,checks:Xt,copyColour:Pn,gameColours:Te,info:v,kind:T,palette:nr,setGameColours:re,
version:S,restoreBlocked:Md(c)}):null,a(kg,{active:Z==="Change",area:ke,asks:go,change:Zt?pn:null,disabled:Tr,image:P,kind:T,loaded:R,name:dn,onArea:se,onSend:i,path:g,progress:vt,shownView:V,version:S},
g)]})]})]}),m("div",{className:"cs-v-foot",children:[a(wg,{path:g,version:S,working:Zt}),a("span",{className:"cs-grow"}),t.length>1?a("span",{className:"cs-faint cs-v-nav",children:`← → other pictures\
 · ${n+1} of ${t.length}`}):null,m(q,{onClick:o(()=>{Jt()},"onClick"),size:"sm",variant:"ghost",children:[a(z,{name:"folder-opened",size:13}),"Show in folder"]}),R?m(q,{onClick:o(()=>{bo()},"onClick"),
size:"sm",variant:"ghost",children:[a(z,{name:"copy",size:13}),"Copy image"]}):null]})]})})}o(Tg,"AssetViewer");var Ov=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Og(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(Ov)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(Og,"readingPlace");var Ta=new Map;function Ig(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
Ta.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):Ta.delete(e)}o(Ig,"keepPlace");function Td(e,t,n){let r=t.findIndex(s=>s.key===Ta.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(Td,"placeLimit");function Dg(e,t){let n=Ta.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Dg,"returnToPlace");function Gg(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Gg,"firstSend");function Ug(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Ug,"settleEntries");var Iv={added:"+",changed:"~",removed:"−"};function qg(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Oo(r)?r:Io(t,r));return s?{path:s,version:n,kind:jn(s),step:e.text}:null}o(qg,"changeImage");
function zg(e,t){let n=fa(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:qg(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&/\.(png|gif|jpe?g|webp)$/i.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).
map(u=>u.image.path),...n.map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{
changes:[...s,...d.map(u=>({kind:"changed",text:mt(u),unlisted:!0,image:qg({asset:u,text:mt(u)},t,c)}))],edited:l,primary:i}}o(zg,"buildCardArt");function Dv({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,
onSend:l}){let c=t?`reply:${t}`:null,d=n?`reply:${n}`:null,p=mr(t?e:null,c),u=mr(e,d),h=qe(Pt),[f,g]=M(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let y=u.asset.sprite?.
name||u.asset.name,x=o(async()=>{g("busy");try{let k=await Ie(Ki,{path:e,root:h,version:p.asset.versionId},2e4);if(!k?.ok)throw new Error(k?.error??"It could not be put back.");Do(e,k.path),g("undone")}catch(k){
g(null),D.notify({kind:"error",message:`Could not undo ${y}: ${ce(k).message}`})}},"undo"),w=o((k,v,E)=>a("button",{"aria-label":b?`Look closer at ${v.toLowerCase()} version of ${y}`:`Look closer at ${y}`,
className:E?"cs-b-ba-side now":"cs-b-ba-side",onClick:o(S=>i?.({path:e,version:E?d:c,kind:jn(e),step:v},S.currentTarget),"onClick"),type:"button",children:a(yn,{loaded:k})}),"side"),A=b&&r&&f!=="kept";
return m("div",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[b?w(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,w(u.
asset,b?"After":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),A&&f!=="undone"?a(q,{disabled:f==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,
A&&f!=="undone"?a(q,{disabled:f==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),A&&f==="undone"?m("div",{className:"cs-row",children:[
a("span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(q,{onClick:o(()=>l?.(`I put back the earlier version of ${mt(e)}. Please build the game \
again.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(Dv,"BeforeAfter");function Fg({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-\
b-bc-mark",children:Iv[e.kind]??"~"}),e.image?a(Vr,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Fg,"ChangeRow");function Gv({change:e,onOpen:t}){let{state:n}=mr(e.image.path,
e.image.version);return n==="none"?null:a(Fg,{change:e,onOpen:t})}o(Gv,"UnlistedRow");function Uv({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?Gv:
Fg,{change:n,onOpen:t},r))})}o(Uv,"ChangeList");function Wg({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(z,{name:e,size:13})})}o(Wg,"Mark");function Od({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>m("li",{children:[a(Wg,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(Od,"Lines");function Jo({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Jo,"Section");function jg({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:f,playLabel:g}){let[b,y]=M(!1),x=s?.state==="failed",{changes:w,edited:A}=e,{tested:k,failed:v,untested:E}=Rm(l),S=l?.notes??
[],N=l?.difficulty,R=i.unfinished,C=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?mt(t):"Done"),P=l?.summary,T=[...new Set([t,...A])].filter(Boolean),B=[[k.length,"check","ok","play-tested"],
[v.length,"close","bad","failed"],[E.length,"circle-large",null,"not tested"],[S.length,"warning","warn",S.length===1?"note":"notes"]].filter(([G])=>G),K=P||w.length||B.length||N||R||n,O=T.map(G=>a(Dv,
{actions:d&&!u,alone:!s&&G===t,from:i.startedAt,onOpen:h,onSend:f,path:G,to:i.endedAt},G)),I=p&&!x;return m("div",{className:x?"cs-b-bc bad":I?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...I?O:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:I?C:void 0,children:C}),x?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?wn(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,R?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...I?[]:O,B.length?a("ul",{className:"cs-b-bc-counts",
children:B.map(([G,L,V,Z])=>m("li",{children:[a(Wg,{icon:L,tone:V}),a("b",{children:G}),a("span",{children:Z})]},Z))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(q,{onClick:o(()=>f?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${ne} to fix it`})}):null,K?m("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>y(!b),"onClick"),type:"button",children:["Details",a(z,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?m("div",{className:"cs-b-bc-details",children:[P?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:P}):null,R?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[R.reason,R.notCurrent,...R.notVerified].
filter(Boolean).map((G,L)=>a("p",{children:G},L))]}):null,w.length?a(Jo,{heading:w.every(G=>G.kind==="added")?"Made":"Changed",wide:!0,children:a(Uv,{changes:w,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,k.length?a(Jo,{heading:"Play-tested",wide:!0,children:a(Od,{icon:"check",lines:k,tone:"ok"})}):null,v.length?a(Jo,{heading:"Failed",wide:!0,children:a(Od,{icon:"close",
lines:v,tone:"bad"})}):null,E.length?a(Jo,{heading:"Not tested",children:a(Od,{icon:"circle-large",lines:E,one:!0})}):null,S.length?a(Jo,{heading:"You might notice",children:S.map((G,L)=>a("p",{children:G},
L))}):null,N?a(Jo,{heading:"Difficulty",children:a("p",{children:N})}):null]}):null]})}o(jg,"BuildCard");function Lg({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>Ro(e,n),"onClick"),type:"button",children:n},n))})}o(Lg,"NextSteps");function Hg({frames:e,onOpen:t}){let[n,r]=M(0),[s,i]=M(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=jt(c.path,c.version),p=l===e.length-1;return U(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(Vr,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(z,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Hg,"FrameReplay");function Yg({helper:e,now:t}){let n=Hn(e,t),r=hh(e),s=[e.model?["Model",Qe(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",hr(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Yg,"HelperCard");function Oa({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=fh(e),time:c=null}){let[d,p]=M(!1),u=wa[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(Jr,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??hr(Hn(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
z,{name:"chevron-right",size:12})})]}),d&&s?a(Yg,{helper:e,now:t}):null]})}o(Oa,"HelperRow");function qv({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(qv,"Summary");function Vg({helpers:e,stored:t,picked:n=null}){
let[r,s]=M(!1),i=e.some(d=>d.status==="working"),l=Ht(i),c=e.map(d=>a(Oa,{helper:d,now:l,onOpen:o(()=>Zi(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(Jr,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(qv,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:hr(gh(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(z,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Vg,"HelperGroup");function Qg({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Oa,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Zi(n,e.helper):null,time:wn(t),title:s})})}o(Qg,"HelperNotice");function Xg({helpers:e,stored:t}){let[n,r]=M(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await ea(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(q,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Xg,"HelperWaiting");var zv="800px 0px",Zg=new WeakMap;function Fv(e,t){let n=e.closest(".cs-b-tx"),r=Zg.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:zv})},Zg.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(Fv,"whenNear");function Jg(){let e=F(null),[t,n]=M(
typeof IntersectionObserver!="function");return U(()=>t||!e.current?void 0:Fv(e.current,()=>n(!0)),[t]),[e,t]}o(Jg,"useNearView");function _o({since:e}){let t=Ht(!!e);return e?Uo(t-e):""}o(_o,"Elapsed");var Wv=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function _g(e){let[t,n]=M({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
Wv()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(_g,"useFoldBody");var Ia=/\s*\((recommended|suggested)\)\s*$/i;function jv({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=M({}),[l,c]=M({}),[d,p]=M(!1),u=r.every(b=>s[b.qid]),h=o((b,y)=>i(x=>({...x,[b]:y})),"pick"),f=F(null);U(()=>{let b=o(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let w=Number(y.key),A=r.find(v=>!s[v.qid])??r[r.length-1],k=Array.isArray(A?.choices)?A.choices:[];w>=1&&w<=k.length&&(y.preventDefault(),h(A.qid,k[w-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await Nc(e,t,s)}finally{p(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((b,y)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,w)=>{let A=Ia.test(x),k=x.replace(Ia,"");return m("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:w+1}),a("span",{className:"cs-grow",children:k}),A?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let w=x.target.value;c(A=>({...A,[b.qid]:w})),h(b.qid,w.trim()?w:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),m("div",{className:"cs-row",children:[a(q,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${ne} is waiting for you`}),a(q,{onClick:o(()=>bn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(jv,"BuildQuestions");function $g({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Bs[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(z,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${ne} needs your OK`:`${ne} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(i=>a(q,
{onClick:o(()=>{Nc(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Bs[i]},i)),a("span",{className:"cs-grow"}),a(q,{onClick:o(()=>bn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(jv,{item:t,stored:e})]})}o($g,"BuildPromptCard");var Lv=[],Da="cs-b-fold";function Hv({text:e}){let t=F(null),[n,r]=M(!1),[s,i]=M(!1),l=F(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");he(
()=>{(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),he(()=>{if(typeof ResizeObserver!="function")return;let h=new ResizeObserver(c);return h.observe(t.current),()=>h.disconnect()},[]);let d=o(()=>{
t.current.dispatchEvent(new window.CustomEvent(Da,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a("span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onCl\
ick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(Hv,
"Thought");function Ga({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[
a("span",{className:"cs-b-ico",children:a(z,{name:t?"thinking":"comment",size:12})}),t?a(Hv,{text:e.text.trim()}):a(Lt,{featuredPaths:Lv,item:e,onOpenAsset:r,root:n})]})})}o(Ga,"Said");function Yv({item:e}){
let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m("div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-t\
ool-line",children:[a("span",{className:"cs-b-ico",children:a(z,{name:"check",size:12})}),a("span",{className:"cs-b-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),
t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).replace(Ia,"")},r))}):null]})}o(Yv,"Answered");function eo({at:e,since:t,children:n}){
return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Uo(e-t):""}),n]})}o(eo,"TraceRow");function Vv({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,
className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(uf,{asset:n})},`${n.path}#${n.version}`))})}o(Vv,"AssetStack");function Qs({parts:e,live:t,startedAt:n,endedAt:r,
status:s,root:i,onOpenAsset:l,foldKey:c=null}){let d=wo(),[p,u]=Ms(c&&`fold:${c}`,null),h=p?.live===t?p.shown:t,f=_g(h&&e.entries.length>0),g=F(null),b=F(!1);he(()=>{let R=g.current?.parentElement.nextElementSibling;
!h&&b.current&&(b.current=!1,g.current.focus()),R&&(R.inert=!h)},[h]);let y=e.steps.length,x=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(z,{name:s==="interrupted"?"debug-stop":s==="erro\
r"?"error":"check",size:12}),A=n&&r?Go(r-n):null,k=t?e.running?_e(e.running)[0]:"Working…":s==="interrupted"?"Stopped":null,v=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(R=>R.type==="tho\
ught")?"Thought":"Activity",E=new Map;for(let R of e.assets){let C=E.get(R.version)??[];C.push(R),E.set(R.version,C)}let S=fa(e,i),N=f.drawn?e.entries.map((R,C)=>R.type==="step"?a(eo,{at:R.tool.startedAt,
since:n,children:a(Xr,{assets:E.get(R.tool.id)??[],freshFrom:x,named:!0,onOpenAsset:l,tool:R.tool})},R.tool.id??`step${C}`):a(eo,{at:R.item.at,since:n,children:R.type==="asked"?a(Yv,{item:R.item}):a(Ga,
{item:R.item,onOpenAsset:l,root:i,thought:R.type==="thought"})},`${R.type}${C}`)):null;return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[m("div",{className:"cs-\
b-wk-row",children:[m("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"cs-b-wk-head",ref:g,onClick:o(()=>u({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`\
cs-b-ico ${s??""}`,children:w}),k?a("b",{children:k}):null,v?a("span",{children:v}):null,t?a("span",{className:"cs-b-dur",children:a(_o,{since:n})}):A?a("span",{className:"cs-b-dur",children:A}):null,
a(z,{name:h?"chevron-down":"chevron-right",size:12})]}),S.length&&!h?m("button",{"aria-label":`See the ${S.length===1?"picture":`${S.length} pictures`} this made`,className:"cs-b-wk-assets",id:d,onClick:o(
R=>l?.(S[0],R.currentTarget),"onClick"),type:"button",children:[a(Vv,{assets:S}),a("span",{children:`${S.length} ${S.length===1?"asset":"assets"}`})]}):null]}),f.drawn?a("div",{className:f.moved?"cs-b\
-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:o(()=>b.current=!1,"onBlur"),onFocus:o(()=>b.current=!0,"onFocus"),onTransitionEnd:f.onTransitionEnd,children:a("div",{children:a("di\
v",{className:"cs-b-wk-body",children:N})})}):null]})}o(Qs,"Worked");function eb({user:e,notice:t=null,stored:n}){return e.notice?a(Qg,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(sa,{item:r},lr(r)))}):null,a("span",{children:e.text})]})}o(eb,"UserMessage");function Qv({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:f,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:w,helpers:A=null,pickedHelper:k=null}){let v=A?.helpers??[],E=Tf(Qr(e,d),A?.stepIds??
[]),S=v.filter(ie=>ie.status==="working"&&(ie.waited||!t)),N=e.user,R=E.end,C=R?.at??null,P=t||e.items.length>0,T=N?.at??R?.startedAt??null,B=!qe(yr).quiet&&(E.entries.length>0||t),K=R?.status==="comp\
lete"&&l?.state==="failed"?"error":R?.status??null,O=E.report,I=!t&&(l||O),G=t?null:zg(E,d),L=l?.state==="failed"?null:G?.primary,V=E.frames,Z=V.at(-1)??null,Y=[...E.assets];for(let ie of[...V,...Ts(E.
replies,d),...G?.changes.map(Be=>Be.image)??[]])ie&&!Y.some(Be=>Be.path===ie.path&&Be.version===ie.version)&&Y.push(ie);N?.text&&Y.forEach((ie,Be)=>{Y[Be]={...ie,ask:N.text}});let ge=F(null);ge.current=
{assets:Y,ask:N?.text};let H=we((ie,Be)=>{let{assets:at,ask:Me}=ge.current,fe=at.findIndex(nt=>nt.path===ie.path&&nt.version===ie.version);fe===-1?y([...at,{...ie,ask:Me}],at.length,Be):y(at,fe,Be)},[
y]),J=h&&!s,[de,ke]=Jg(),se=!t&&l?.state!=="failed"&&!L&&Z?a(Hg,{frames:V,onOpen:H}):null,Te=L?l?[]:[L]:se?V.map(ie=>ie.path):[],re=null,X=null;i&&c&&(s?X=I?a("span",{children:`Playable again when ${ne}\
 finishes`}):null:J?re=a(Xo,{build:l,ctx:p,game:c,note:E.note,onClose:g,onFrame:b,report:O,stored:u},`player:${c.id}`):Sn(c)?re=a($r,{game:c,onPlay:f,state:"ready"}):re=a($r,{game:c,state:"unplayable"}));
let ee=J||I||L?null:re,ue=I||L?a(jg,{art:G,primary:L,replay:se,play:J?null:re,at:C,build:l,chatBusy:s,isLast:w,line:!!l&&!i,onOpenAsset:H,onSend:x,parts:{...E,startedAt:T??null,endedAt:R?.at??null},playLabel:X,
report:O}):se,te=E.outro.map((ie,Be)=>a(Lt,{item:ie,featuredPaths:Te,onOpenAsset:H,root:d},`o${Be}`)),me=m("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:de,children:[N?a(
eb,{notice:A?.notice,stored:u,user:N}):null,...e.items.filter(ie=>ie.kind==="user"&&ie.followup).map((ie,Be)=>a(eb,{user:ie},ie.submission??`followup${Be}`)),P?m("div",{className:"cs-b-her",children:[
N?.model&&r&&(N.model!==r.model||(N.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${Qe(N.model).name}${N.effort?` · ${pa(N.effort)}`:""}`}):null,...E.intro.map((ie,Be)=>a(Lt,{
item:ie,featuredPaths:Te,onOpenAsset:H,root:d},`i${Be}`)),B?a(Qs,{endedAt:R?.at??null,foldKey:u&&`${u}:${e.key}`,live:t,onOpenAsset:H,parts:E,root:d,startedAt:T??n??(t?Date.now():null),status:K},"work\
ed"):null,v.length?a(Vg,{helpers:v,picked:k,stored:u},"helpers"):null,S.length?a(Xg,{helpers:S,stored:u},"waiting"):null,...te,ue,J?re:null,ee&&E.note?m("div",{className:"cs-b-bc",children:[ee,a("div",
{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:E.note})})]}):ee,...E.errors.map((ie,Be)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[
a(z,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:ie.text}),w&&!s&&ie.resend?a("div",{className:"cs-row",children:a(q,{onClick:o(()=>x(ie.resend.
text,ie.resend.shown,ie.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Be}`)),E.buildFailed&&!t&&!I?m("div",{className:"cs-b-card bad",children:[m("\
div",{className:"cs-row",children:[a(z,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:E.buildFailed}),w&&!s?a("div",{className:"cs-row",children:a(
q,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${ne} to fix it`})}):null]}):null,R?.status==="interrupted"&&w&&!s?m("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(q,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,w&&!s&&!t?a(Lg,{stored:u,suggestions:O?.suggestions}):null]}):null]});return a(Oc.Provider,{value:!ke,children:me})}o(Qv,"TurnView");var Xv=o((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),tb=or(Qv,(e,t)=>Xv(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var $o=40,nb=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function rb({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let f=qe(yr),g=t?.items??[],b=le(()=>Ln(g),[g]),y=F(new Map),x=le(()=>{let X=new Map;for(let ee of ma(b)){let ue=JSON.stringify(ee),te=y.current.get(ee.key),me=te&&te.sig===ue?te.build:ee;y.current.set(
ee.key,{sig:ue,build:me}),X.set(ee.index,me)}return X},[b]),w=F(new Map),A=le(()=>{let X=new Map;for(let[ee,ue]of ga(b,t?.helpers)){let te=JSON.stringify(ue),me=w.current.get(ee);w.current.set(ee,me&&
me.sig===te?me:{sig:te,bundle:ue}),X.set(ee,w.current.get(ee).bundle)}return X},[b,t?.helpers]),k=oe(Mo),v=le(()=>k?.stored===n?ba(A,k):null,[A,k,n]),E=qe(Pt),S=F(null),N=F(!0),[R,C]=M(!1),[P,T]=M(()=>Td(
n,b,$o)??$o),B=F(!1),[K,O]=M(null),I=!!t?.busy;he(()=>{let X=Td(n,b,$o);B.current=X!==null,N.current=X===null,T(X??$o),C(X!==null),O(null)},[n]),he(()=>{Gg(g)||Ug(S.current)},[n,P]);let G=F(null);he(()=>{
let X=S.current;X&&(B.current?(B.current=!1,Dg(n,X),V()):G.current!=null?(X.scrollTop=X.scrollHeight-G.current,G.current=null):N.current?X.scrollTop=X.scrollHeight:C(!0))},[g,t?.queued,P]);let L=F(null),
V=o(()=>{L.current=Og(S.current)},"noteReading");U(()=>{let X=S.current,ee=X?.firstElementChild;if(!ee||typeof ResizeObserver!="function")return;let ue=new ResizeObserver(()=>{let me=L.current;G.current==
null&&(N.current?X.scrollTop=X.scrollHeight:me?.node.isConnected&&(X.scrollTop+=me.node.getBoundingClientRect().top-X.getBoundingClientRect().top-me.offset,N.current=!!me.closing&&nb(X),C(ie=>ie&&!N.current)))}),
te=o(me=>{N.current=!1,L.current={...me.detail,node:me.target,offset:me.target.getBoundingClientRect().top-X.getBoundingClientRect().top}},"hold");return ue.observe(ee),X.addEventListener(Da,te),()=>{
ue.disconnect(),X.removeEventListener(Da,te)}},[n]);let Z=o(()=>{let X=S.current;X&&(N.current=nb(X),V(),Ig(n,X,N.current),N.current&&R&&C(!1))},"onScroll"),Y=o(()=>{let X=S.current;N.current=!0,C(!1),
X?.scrollTo?.({behavior:"smooth",top:X.scrollHeight})},"jump"),[ge,H]=M(null);U(()=>{if(!u)return;let X=b.findIndex(ue=>ue.key===u.key);if(X===-1)return;if(X<b.length-P){T(b.length-X);return}let ee=S.
current?.querySelector?.(`[data-turn="${u.key}"]`);ee&&(h(null),N.current=!1,ee.scrollIntoView?.({block:"start"}),V(),H({node:ee}))},[u,P,b,h]),U(()=>{if(!ge)return;let{node:X}=ge;X.setAttribute("data\
-flash","true");let ee=setTimeout(()=>X.removeAttribute("data-flash"),1600);return()=>{clearTimeout(ee),X.removeAttribute("data-flash")}},[ge]);let J=we((X,ee,ue)=>O({assets:X,index:ee,opener:ue}),[]),
de=le(()=>{for(let X=b.length-1;X>=0;X-=1)if(Nf(b[X]))return X;return-1},[b]),ke=Math.max(0,b.length-P),se=b.length-1,Te=le(()=>{let X=[],ee=null;return b.forEach((ue,te)=>{X[te]=ee,ue.user?.model&&(ee=
{model:ue.user.model,effort:ue.user.effort??""})}),X},[b]),re=ya(t);return a(Ds.Provider,{value:re,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:Z,ref:S,children:m(
"div",{className:"cs-b-col",children:[ke>0?a("div",{className:"cs-b-earlier",children:a(q,{onClick:o(()=>{let X=S.current;G.current=X?X.scrollHeight-X.scrollTop:null,T(ee=>ee+$o)},"onClick"),size:"sm",
variant:"ghost",children:`Show ${Math.min(ke,$o)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ke).map((X,ee)=>{let ue=ke+ee;return a(tb,{build:x.get(ue)??null,chatBusy:I,ctx:e,game:ue===
de?r:null,isLast:ue===se,helpers:A.get(X.key)??null,pickedHelper:A.get(X.key)?.helpers.includes(v)?v:null,latestBuild:ue===de,live:I&&ue===se,turnStartedAt:I&&ue===se?t?.turnStartedAt??null:null,previousModel:Te[ue]??
null,onClosePlayer:l,onFrame:c,onOpenAsset:J,onPlay:i,onSend:d,playerOpen:ue===de&&s,root:E,stored:n,turn:X},X.key)}),...kc(t).map((X,ee)=>m("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${ne} reads this when it finishes`}),a("span",{children:X.text})]},`q${ee}`)),t?.lost?.length&&!I?a(Zv,{chat:t,stored:n},
"lost"):null,de===-1&&(s||Sn(r))&&b.length&&!I?a("div",{className:"cs-b-her",children:s?a(Xo,{ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a($r,{game:r,onPlay:i,state:"ready"})}):
null,f.tail]})}),R?m("button",{className:"cs-b-jump",onClick:Y,type:"button",children:[a(z,{name:"arrow-down",size:12}),"Latest"]}):null,K?a(Tg,{assets:K.assets,chat:t,ctx:e,game:r,index:K.index,onClose:o(
()=>O(null),"onClose"),onIndex:o(X=>O(ee=>({...ee,index:X})),"onIndex"),onSend:n?(...X)=>yg(n,...X):null,opener:K.opener,root:E,stored:n,turns:b}):null]})})}o(rb,"Transcript");function Zv({chat:e,stored:t}){
let n=kc(e).length,r=qi();return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(z,{name:"debug-pause",size:14}),a("b",{children:`${ne} stopped partway through`})]}),
a("p",{className:"cs-small",children:`Hermes restarted while ${ne} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n}\
 waiting messages`}.`:`Continue to have ${ne} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(q,{disabled:!!(e.
resuming||r),onClick:o(()=>{tf(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(Zv,"LostTurnCard");async function Kn(e){let t=await Ie(Pu,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Kn,"buildRpc");function ob({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(_o,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(ob,"BuildPill");var Jv=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function sb({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=M(!1),[d,p]=M(null),[u,h]=M(null),[f,g]=M(!1),b=F(null);U(()=>{
if(!l){h(null);return}let v=!0;p(null),ta(n.id,r).then(N=>v&&p(N)).catch(()=>v&&p(!1));let E=o(N=>{b.current&&!b.current.contains(N.target)&&c(!1)},"onDown"),S=o(N=>{N.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",E),window.addEventListener("keydown",S),()=>{v=!1,window.removeEventListener("mousedown",E),window.removeEventListener("keydown",S)}},[l,n.id,r,e]);let y=e[e.
length-1]??null,x=[...e].reverse().map(v=>({build:v,snapshot:na(v,d),key:v.key})),w=x.find(({build:v,snapshot:E})=>v.state==="built"||v.state==="unknown"&&E)?.build??null,A=new Set(x.map(v=>v.snapshot?.
id)),k=[];for(let v of Array.isArray(d)?d:[]){let E=String(v.id),S=v.builds?.length||v.reason==="build"&&!v.buildRefs?.length,N=v.reason==="before-restore"||Number.isFinite(v.backup?.at),R=Number.isFinite(
v.backup?.at)?v.backup.at:v.at,C=new Date(R);(N||S&&!A.has(E))&&Number.isFinite(R)&&Number.isFinite(C.getTime())&&k.push({key:`snapshot:${E}`,snapshot:{id:E},at:R,savedAt:Jv.format(C),backup:N})}return x.
push(...k.sort((v,E)=>E.at-v.at)),m("div",{className:"cs-b-swwrap",ref:b,children:[m(q,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(z,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(z,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:v,snapshot:E,key:S,savedAt:N,
backup:R})=>{let C=v===y,P=v===w,T=!v||v.state!=="failed"&&!(P&&C&&n.state!=="changed"),B=E?.id===u?.snapshot.id&&E?.buildRef===u?.snapshot.buildRef,K=v?.title??(R?"Before-restore backup":"Saved snaps\
hot"),O=v?`build #${v.n}`:`${K.toLowerCase()} from ${N}`,I=v?[v.endAt?wn(v.endAt):null,v.unfinished?"unfinished":null,v.state==="failed"?"didn’t finish":v.state==="unknown"&&!E?"outcome unknown":P?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):R?`${N} · ${E.id}`:N;return m("div",{className:C?"cs-b-brow on":"cs-b-brow",children:[v?a("span",{className:`\
cs-b-bn${v.state==="failed"?" bad":C?"":" old"}`,children:`#${v.n}`}):a(z,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:K}),a("small",{children:I})]}),u?.key===
S?m("span",{className:"cs-b-brow-acts",children:[a(q,{"aria-label":f?"Restoring…":`Restore ${O}`,disabled:f||t||!B||!T,onClick:o(async()=>{g(!0);try{await i(E,O,v?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":v?`Restore #${v.n}`:"Restore snapshot"}),a(q,{disabled:f,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[v?a(q,{onClick:o(()=>{c(!1),s(S)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,T?a(pt,{label:t?`Wait until ${ne} finishes`:E?`Put the game back to ${O}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(q,{disabled:t||f||!E,onClick:o(
()=>h({key:S,snapshot:E}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},S)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(sb,"BuildsMenu");async function ib(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Ie(Tu,{game:e,...t},6e4)}catch(d){return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ce(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return D.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return D.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return D.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ce(d).message}`}),!0}return D.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(ib,"restoreProjectBuild");var _v="/settings?tab=providers";function $v(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o($v,"noProviderReady");function ab(){
let e=Zr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!$v(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(z,{name:"warning",size:14}),m("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Ee} profile yet.`}),` ${ne} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${Ee}.`]}),m(q,{onClick:o(()=>D.navigate?.(_v),"onClick"),size:"sm",variant:"outline",children:[a(z,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(ab,"ProviderNotice");var wr=ye({idea:"",plan:!1,rev:0}),Xs=ye(!1),lb="buildNewGame",Id=null,ek=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function tk(e){
try{Id?.set(lb,e.idea||e.plan?{idea:e.idea,plan:e.plan}:null)}catch{}}o(tk,"save");function cb(e){Id=e?.storage??null;try{let t=Id?.get(lb,null);t&&typeof t=="object"&&wr.set({...ek(t),rev:wr.get().rev})}catch{}}
o(cb,"restoreNewGameDraft");function Ua(e){let t=wr.get(),n={...t,...e,rev:t.rev+1};wr.set(n),tk(n)}o(Ua,"editNewGameDraft");function db(e){wr.get().rev===e&&Ua({idea:"",plan:!1})}o(db,"clearNewGameDr\
aft");var nk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function pb({onStart:e,picker:t=null,updating:n=!1}){let r=oe(wr),s=r.idea,i=r.plan?"plan":"build",l=o(f=>Ua({idea:f}),"setIdea"),
c=o(f=>Ua({plan:f==="plan"}),"setMode"),d=oe(Xs),p=F(null);he(()=>{let f=p.current;f&&(f.style.height="auto",f.style.height=`${Math.min(Math.max(f.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(Xs.
get()||!s.trim()||n)return;let{rev:f}=wr.get();Xs.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&db(f)}finally{Xs.set(!1)}},"start"),h=o(f=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(f.key)){f.preventDefault();let g=i==="build"?"plan":"build";c(g),f.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"\
cs-b-new",children:[m("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(f=>l(f.target.value),"onChange"),onKeyDown:o(f=>{f.key==="Enter"&&!f.shiftKey&&!f.nativeEvent?.isComposing&&(f.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),m("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(z,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(ab,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:nk.map(f=>m("button",{"aria-checked":i===f.id,className:i===f.id?"cs-b-opt on":"cs-b-opt","data-mode":f.id,onClick:o(()=>c(
f.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===f.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:f.title}),a("span",{children:f.
text}),a("em",{children:f.ends})]})]},f.id))})]})}o(pb,"BuildNewGame");var es=[],Dd=new Set,ub=o(()=>{for(let e of Dd)e()},"changed");function Gd(){return es.length?es[es.length-1].id:null}o(Gd,"wantedBackground");function mb(e){return Dd.add(e),()=>Dd.delete(e)}o(mb,"on\
BackgroundChange");function ts({id:e}){return he(()=>{let t={id:e};return es.push(t),ub(),()=>{es.splice(es.indexOf(t),1),ub()}},[e]),null}o(ts,"Background");var fb=`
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
.cs-cart .ph { align-content: center; background: var(--ui-bg-elevated); color: var(--ui-text-tertiary); display: grid; font: 700 5cqw/1.3 ${_}; gap: 3cqw; height: 100%; letter-spacing: .06em; padding\
: 6cqw; text-align: center; text-transform: uppercase; width: 100%; }
.cs-cart .ph small { color: var(--ui-text-quaternary); font-size: 3.6cqw; }
.cs-cart .hov { display: grid; inset: 0; opacity: 0; place-items: center; position: absolute; transition: opacity .15s; }
.cs-gcard:hover .cs-cart .hov, .cs-cart:focus-visible .hov { opacity: 1; }
.cs-cart .hov span { background: var(--ui-accent); border-radius: 50%; color: var(--ui-bg-editor); display: grid; height: 18cqw; place-items: center; width: 18cqw; }
.cs-cart.ghost::before { filter: grayscale(1); opacity: .28; }
.cs-cart.ghost .slot { color: var(--ui-text-secondary); }
.cs-gcard .info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.cs-gcard h3 { font: 700 20px/1 ${ut}; letter-spacing: .03em; margin: 0; overflow: hidden; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
.cs-gtag { color: var(--ui-text-secondary); font-size: 12px; line-height: 1.4; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
`;var hb=`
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
`;async function Vn(e,t={},n){try{return await Ie(Gu,{action:e,...t},n)}catch(r){return{ok:!1,error:Ze(r,"install on your Chromatic")}}}o(Vn,"askDevice");var Ud=ye(0),qd=ye(0),Zs=new Map,rk=["scanning","dispatching","flashing"],ok={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},sk=o(
()=>Ud.set(Ud.get()+1),"followFlashes"),gb=o(()=>qd.set(qd.get()+1),"forgetDeviceStatus");function bb(e){e?.requestId&&Zs.set(e.requestId,on(e)?"following":"told"),sk()}o(bb,"followFlash");var on=o(e=>!!e&&
e.phase!=="settled","writing");function qa(e){return on(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":ok[e?.outcome]??null}o(qa,"flashLabel");function xb(e){e.outcome===
"succeeded"?D.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&D.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(xb,"tell");function ik(e){for(let t of e){let n=Zs.get(t.requestId);on(t)?n!=="told"&&Zs.set(t.requestId,"following"):n==="following"&&(Zs.set(t.requestId,"told"),xb(t))}}o(ik,
"observe");function zd(e){let t=Pe(),n=oe(Ud),r=oe(qd),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=Ae({queryKey:[j,"deviceInstall",r],queryFn:o(()=>Vn("status"),"queryFn"),enabled:n>
0||s.some(on),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(on)||rk.includes(u?.session?.state)||s.some(on)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return U(()=>{n>0&&i.refetch?.()},[n]),U(()=>{ik(l),l.some(p=>p.phase==="\
settled"&&Zs.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[j,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await Vn("check",{game:p.id});u.ok!==!0?D.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?D.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&xb(u.record),t.invalidateQueries({queryKey:[
j,"games"]}),i.refetch?.()},"check")}}o(zd,"useDeviceOps");function yb(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(yb,"Art");async function ak(e,t){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let r=await e.os?.writeClipboard?.(t).catch(()=>!1);D.notify({kind:"info",message:r?"The games folder is on the computer running H\
ermes. Its path is copied.":t})}}o(ak,"openFolder");function Ab({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Ga\
mes folder"}),a("span",{className:"cs-mono",title:t,children:t}),m(q,{onClick:o(()=>{ak(e,t)},"onClick"),size:"sm",variant:"ghost",children:[a(z,{name:"folder-opened",size:14}),"Open games folder"]})]})}
o(Ab,"GamesFolder");function lk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(lk,"createSlots");var Fd=lk();
function ns({name:e,props:t={},slots:n=Fd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(ns,"Slot");function to({game:e,...t}){let[n,r,s]=Ar(e);return a(Nn,{...t,image:r,imageRef:n,pending:s})}o(to,"Cartridge");function Nn({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,f=F(!1);return f.current||=n,m("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:u}):m("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?m("span",{className:"nocover",children:[a(z,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(z,{name:"play",
size:22})})},"hov"):null]})}o(Nn,"CartridgeButton");var no=ye(null),wb=o(()=>oe(no),"useFlash"),ck={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function za(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?ck[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(za,"installBlocked");var Wd=o(e=>no.get()===e,"current");function rs(e,t){let n={...e,...t};return no.set(n),n}o(rs,"show");async function Js(e,t){let n=rs({surface:t,game:e},{step:"finding"}),r=await Vn(
"devices",{game:e.id},12e4);if(!Wd(n)){r.session&&Vn("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?rs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(no.set(null),D.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=rs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await jd(i,s[0].choice)}o(Js,"startFlash");async function jd(e,t){let n=rs(e,{step:"reading"}),r=await Vn("confirm",{session:e.session,choice:t});if(Wd(n)){if(r.ok!==!0){
Fa(),D.notify({kind:"error",message:r.error||"The game could not be read."});return}rs(n,{step:"confirm",facts:r})}}o(jd,"chooseDevice");async function vb(e){let t=rs(e,{step:"sending"}),n=await Vn("f\
lash",{session:e.session,confirm:e.facts.confirm});Wd(t)&&no.set(null),bb(n.record),n.ok!==!0&&D.notify({kind:"error",message:n.error||"Install failed."})}o(vb,"confirmFlash");function Fa(){let e=no.get();
!e||e.step==="sending"||(no.set(null),e.session&&Vn("cancel",{session:e.session}))}o(Fa,"closeFlash");var kb="gameJobs",_s=ye(null),Ld=new Set,ro=ye({}),oo=ye(0),dk={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Er=o(e=>dk[e?.kind]??"Working…","jobLabel"),
Ve=o(e=>e?.state==="running","running");function Eb(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Hd(e,n.
payload)}),t("plugin.hermretro.updates",()=>oo.set(oo.get()+1)))}o(Eb,"watchJobs");function Hd(e,t){let n=ro.get()[t.id];ro.set({...ro.get(),[t.id]:t}),!Ve(t)&&n?.state!==t.state&&(oo.set(oo.get()+1),
pk(t),uk(e,t))}o(Hd,"record");function pk(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Dn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Dn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(pk,"removed");function uk(e,t){vr(e)[t.id]&&(t.state==="failed"&&D.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
D.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&kr(e,t.id))}o(uk,"settle");function vr(e){return _s.get()===null&&_s.set(e.storage.get(kb,{})??{}),_s.get()}o(vr,"started");
function Yd(e,t){e.storage.set(kb,t),_s.set(t)}o(Yd,"keep");function kr(e,t){let{[t]:n,...r}=vr(e);Yd(e,r)}o(kr,"forget");function Vd(e){return vr(e),oe(_s)}o(Vd,"useStarted");async function Sr(e,t,n){
let r=Gr();Yd(e,{...vr(e),[r]:{method:t,params:n}}),Ld.add(r);let s;try{s=await Ie(t,{...n,requestId:r})}catch(i){return i instanceof mn||ce(i).notLoaded?(kr(e,r),{error:Ze(i,"install games")}):{requestId:r}}finally{
mk(e,r)}return s?.ok===!0&&s.job?(Hd(e,s.job),{job:s.job}):(kr(e,r),{error:s?.error||"The change could not start."})}o(Sr,"startJob");function mk(e,t){Ld.delete(t);let n=vr(e)[t];n&&Yd(e,{...vr(e),[t]:{
...n,sentAt:Date.now()}})}o(mk,"sent");function fk(e,t,n){return!Ld.has(t)&&(vr(e)[t]?.sentAt??0)<n}o(fk,"couldSee");function Sb(e,t,n){let r=Pe(),s=oe(ro),i=oe(oo),l=Vd(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(Ve)||(n??[]).some(u=>Ve(u.job)),p=Ae({queryKey:[j,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Ie(ju,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return U(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),h=p.data.askedAt??0,f=o(b=>!u.has(b)&&fk(e,b,h),"\
gone");for(let b of p.data.jobs)Hd(e,b);for(let b of Object.keys(vr(e)))f(b)&&kr(e,b);let g=Object.values(ro.get()).filter(b=>Ve(b)&&f(b.id));g.length&&(ro.set(Object.fromEntries(Object.entries(ro.get()).
filter(([b])=>!g.some(y=>y.id===b)))),oo.set(oo.get()+1))},[p.data]),U(()=>{i&&(r.invalidateQueries({queryKey:[j,"games"]}),r.invalidateQueries({queryKey:[j,"gameBuildStatus"]}))},[i]),s}o(Sb,"useJobs");
function Kr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Ve(r))??n}o(Kr,"jobFor");var hk=36e5;function Kb(e){let t=Pe(),n=Ae({queryKey:[j,"gameUpdates",e],queryFn:o(()=>Ie(Hu,{}),"queryFn"),refetchOnMount:"always",refetchInterval:hk,refetchOnWindowFocus:!1,retry:!1});U(()=>{n.data&&
t.invalidateQueries({queryKey:[j,"games"]})},[n.data])}o(Kb,"useUpdateCheck");function Nb(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(Nb,"updateLabel");function xt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(xt,"formatBytes");var gk={gbstudio:"GB Studio",gbdk:"GBDK"},os={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Cb(e,{kind:t=!0,now:n=Date.now()}={}){return[t?gk[e.kind]??e.kind??null:null,e.rom?.size?xt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Cf(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(Cb,"gameMeta");function Bb(e){return`The last build of ${Ed(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(Bb,"fixPrompt");var Mb="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Rb={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function bk(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:gt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>hn(e,t,Bb(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>hn(e,t,Fs(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${ne} shows it beside the chat when it is built.`,run:o(()=>hn(e,t,Fs(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(bk,"primaryAction");async function xk(e,t){let n=t.projectRoot;if(!await e.os?.revealPath?.(n).catch(()=>!1)){let s=await e.os?.writeClipboard?.(n).catch(()=>!1);
D.notify({kind:"info",message:s?"The game is on the computer running Hermes. Its folder path is copied.":n})}}o(xk,"revealGame");function yk(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;
return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(
e)):null]}o(yk,"changeRows");function Ak({ctx:e,game:t,image:n,busy:r,changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[f,g]=M(!1),[b,y]=M(!1),x=F(null),w=t.
displayTitle||t.title,A=bk(e,t,u),k=!["failed","unbuilt","romChanged"].includes(t.state),v=t.card??null,E=n?.cover??t.cover,S=v?.complete&&(t.imageVersion?E:!0),N=!gt(t),R=za(t,{hardwareOn:l,busy:r});
U(()=>{if(!f)return;let B=o(()=>[...x.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),K=o(I=>{x.current&&!x.current.contains(I.target)&&g(!1)},"onDown"),O=o(I=>{if(I.key===
"Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(I.key==="ArrowDown"||I.key==="ArrowUp"){let G=B(),L=G.indexOf(document.activeElement);I.preventDefault(),G[(L+(I.key==="A\
rrowDown"?1:G.length-1))%G.length]?.focus?.()}},"onKey");return B()[0]?.focus?.(),window.addEventListener("mousedown",K),window.addEventListener("keydown",O),()=>{window.removeEventListener("mousedown",
K),window.removeEventListener("keydown",O)}},[f]);let C=o(async B=>{g(!1),y(!0);try{await B()}finally{y(!1)}},"run"),P=o((B,K,O,{disabled:I=!1,why:G}={})=>m("button",{disabled:I,onClick:o(()=>{C(O)},"\
onClick"),role:"menuitem",title:G,type:"button",children:[a(z,{name:B,size:13}),a("span",{children:K}),G&&I?a("em",{children:G}):null]},K),"item"),T=[...yk(t,s,P),t.state==="changed"&&t.webExport?P("p\
lay","Play last build",()=>u(t.id)):null,k?P("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!R,why:R??void 0}):null,i?.outcome==="unknown"&&d?P("question","Check",()=>d(t)):null,N?P("co\
mment-discussion","Open its chat",()=>hn(e,t)):null,N&&!S&&h?P("sparkle",E?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?P("folder-opened","Show in folder",()=>xk(e,t)):null,p?P("trash",
"Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(ns,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:P}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:x,children:[
a(pt,{label:A.title,children:m("button",{className:`main ${A.tone??"solid"}`,disabled:r||b||A.disabled===!0,onClick:o(()=>{C(A.run)},"onClick"),type:"button",children:[a(z,{name:A.icon,size:13}),A.label]})}),
a("button",{"aria-expanded":f,"aria-haspopup":"menu","aria-label":`More for ${w}`,className:`caret ${A.tone??"solid"}`,disabled:r,onClick:o(()=>g(!f),"onClick"),type:"button",children:a(z,{name:"chevr\
on-down",size:12})}),f&&!r?a("div",{"aria-label":`${w} actions`,className:"cs-gmenu",role:"menu",children:T}):null]})}o(Ak,"GameActions");function wk({layout:e}){let t=[...e?.problems??[],...e?.warnings??
[]];return t.length?m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(wk,"LayoutTag");function vk({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(vk,"DuplicateTag");var kk={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function Ek({game:e,job:t,deviceOp:n}){if(Ve(t))return m("span",{className:"\
cs-gst change warn",children:[a("i",{}),Er(t)]});let r=qa(n),s=o((i,l)=>m("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return on(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",Nb(e.install.update)):r?s(kk[n.outcome]??"bad",r):null}o(Ek,"ChangeTag");function Pb({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,f,g]=Ar(t),b=t.displayTitle||t.title,y=t.card??null,x=Ve(n)||on(s),w=!["unbuilt","failed","romChanged"].includes(t.state),A=w&&!x,[k,v]=Rb[t.state]??
(t.state==="unchecked"?[]:Rb.unbuilt),E=v?Cb(t,{kind:!1}):[],S=E[E.length-1];return m("article",{className:"cs-gcard",children:[a(Nn,{disabled:!A,image:f,imageRef:h,pending:g,label:A?`Play ${b}`:b,note:w?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:A,title:b}),m("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):y?.tagline?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).join(`
`),children:y.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:E.join(" · "),children:[v?m("span",{className:`cs-gst ${k}`,children:[a("i",
{}),v]}):null,a("span",{children:S}),a(Ek,{deviceOp:s,game:t,job:n}),a(wk,{layout:t.layout}),a(vk,{folders:t.duplicateId})]})]}),a(Ak,{ctx:e,game:t,image:f,busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:u,onPlay:p})]})}o(Pb,"GameCard");var Nr=ye(null),Sk={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Ob(e){let t={
game:e,plan:null};Nr.set(t);let n;try{n=await Ie(xs,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Ze(r,"delete games")}}if(Nr.get()===t){if(n?.ok!==!0){Nr.set(null),D.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Nr.set({game:e,plan:n})}}o(Ob,"askDelete");var Tb=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function Kk(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:Sk[e.code]??"Not now"}o(Kk,"why");function Ib({ctx:e}){let t=oe(Nr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Nr.
set(null);let c=await Sr(e,xs,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&D.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=Kk(l,n);return a(q,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[Tb(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Tb(l.part,
n.choices.length===1)},l.part)}):[];return a(St,{open:!!t,onOpenChange:o(l=>{l||Nr.set(null)},"onOpenChange"),children:t?m(Kt,{className:"cs-delete",children:[a(ct,{children:a(dt,{children:`Delete ${r}\
?`})}),n?null:a(Ge,{quiet:!0,children:"Reading the game…"}),a(Nt,{children:[...i,a(q,{onClick:o(()=>Nr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(Ib,
"DeleteDialog");var Db=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function Nk(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(Nk,"lastFlashedLine");function Wa({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Wa,"Fact");function ja({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(ja,"Notes");function Ck(e){if(e.step==="finding")return a(Ge,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(ja,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(q,{onClick:o(()=>{jd(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Db(t)},t.choice))}),a(ja,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(Wa,{label:"Version",value:t.version??"—"}),a(Wa,{label:"Device",value:Db(t.device)}),
a(Wa,{label:"ROM size",value:xt(t.sizeBytes,{unit:"KB"})}),a(Wa,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:Nk(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(ja,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(Ge,{children:"Re\
ading the game…"}),a(ja,{diagnostics:e.diagnostics})]})}o(Ck,"body");function Bk(e){let t=a(q,{disabled:e.step==="sending",onClick:Fa,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(q,{onClick:o(()=>{Js(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(q,{disabled:e.step==="sendin\
g",onClick:o(()=>{vb(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(Bk,"actions");function Qd({surface:e}){let t=wb(),n=!!(t&&t.surface===e);return a(St,{open:n,onOpenChange:o(
r=>{r||Fa()},"onOpenChange"),children:n?m(Kt,{className:"cs-flash",children:[a(ct,{children:a(dt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),Ck(t),a(Nt,{children:Bk(t)})]}):null})}
o(Qd,"FlashDialog");var Rk=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function Mk(e,t,n){let r=t.expect?.baseline??{},s=e?Kr(n,e):null;return!e||Ve(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(Mk,"changedSince");function Gb({ctx:e,jobs:t,games:n}){let r=Vd(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?Mk(i,s,t):!1;U(()=>{s&&l&&kr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(kr(e,s.id),d==="keep_mine"||!p)return;let u=await Sr(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&D.notify({kind:"error",message:u.error})},"choose");return a(St,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&kr(e,s.id)},"onOpenChange"),children:m(Kt,{className:"cs-dl-choice",children:[a(ct,{children:a(
dt,{children:"You edited this game"})}),a(Nt,{children:Rk.map(([d,p])=>a(q,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(Gb,"ChoiceDia\
log");var Pk=66e4;function Ub(){let[e,t]=M(""),[n,r]=M(null),[s,i]=M(null),l=F(""),c=F(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,f;r(u);try{f={link:u,answer:await Ie(Fu,{link:u},Pk)}}catch(g){f={link:u,error:Ze(g,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(f))},"read"),review:s,close:o(()=>i(null),"close")}}o(Ub,"useLinkReview");function qb({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return m("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(q,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(qb,"LinkBox");function Tk(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(Tk,"blocker");var Ok=60,zb=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function Ik(e,t){return[...e].length>Ok?"Too long":t.some(n=>zb(n)===zb(e))?"Taken":null}o(Ik,"titleBlocker");var Dk=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Xd({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Xd,"List");function Gk({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Xd,{items:[...e.deleted,...n?[Dk(n,"chat")]:[]],title:"Deleted"}),a(Xd,{items:e.replaced,title:"Replaced"}),a(Xd,{items:e.added,title:"Added"})]})}
o(Gk,"Changes");function Fb({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=M(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=M(()=>new Set);U(()=>h(new Set),[e]),U(()=>No("game\
s.removed",k=>{k?.left&&h(v=>new Set(v).add(k.id))}),[]);let f=o(()=>{i(null),r()},"close"),g=o(k=>{i(null),n(k)},"choose"),b=o(async()=>{let k={plan:null};i(k);let v;try{v=await Ie(xs,{action:"plan",
id:l.id})}catch(E){v={ok:!1,error:Ze(E,"overwrite games")}}if(v?.ok!==!0){f(),D.notify({kind:"error",message:v?.error||"The game could not be read."});return}i(E=>E===k?{plan:v}:E)},"overwrite"),y=o(()=>[
a(ct,{children:a(dt,{children:`You already have ${l.title}`})},"head"),a(Nt,{children:[a(q,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(q,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(q,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let k=p?Tk(
p):null;return[a(ct,{children:a(dt,{children:`Overwrite ${l.title}?`})},"head"),p?a(Gk,{changes:d,plan:p},"changes"):a(Ge,{quiet:!0,children:"Reading the game…"},"reading"),a(Nt,{children:[a(q,{disabled:!p||
!!k,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:k??void 0,variant:"destructive",children:k?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:k})]}):"Overwrite"},"overwrite"),a(q,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),w=o(()=>{let k=s.title.trim(),v=Ik(k,c.taken.filter(N=>!u.
has(N.id)).map(N=>N.title)),E=!!k&&!v,S=o(()=>{E&&g({choice:"rename",holder:l.id,title:k})},"submit");return[a(ct,{children:a(dt,{children:"Rename"})},"head"),a(Ei,{"aria-label":"Title",autoFocus:!0,onChange:o(
N=>i({title:N.target.value}),"onChange"),onFocus:o(N=>N.target.select(),"onFocus"),onKeyDown:o(N=>{N.key==="Enter"&&!N.nativeEvent?.isComposing&&(N.preventDefault(),S())},"onKeyDown"),value:s.title},"\
title"),a(Nt,{children:[a(q,{disabled:!E,onClick:S,size:"sm",title:v??void 0,variant:"default",children:v?m("span",{children:["Rename",a("em",{className:"cs-why",children:v})]}):"Rename"},"rename"),a(
q,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(St,{open:!!(t&&d),onOpenChange:o(k=>{k||f()},"onOpenChange"),children:t&&d?a(Kt,{className:"cs-dl\
-conflict",children:o(()=>s===null?y():"title"in s?w():x(),"shown")()}):null})}o(Fb,"ConflictDialog");var Wb=[["game","Install game"],["game+source","Install game + source"]];function jb(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(jb,"blocker");var Zd=o(e=>xt(e,e<1e6?{unit:"KB"}:{}),"bytes");function Uk(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Zd(n(t.mode)):null:[n("game")?Zd(n("game")):null,r?`${Zd(r)} with source`:null].filter(Boolean).join(", ")||null}o(Uk,"sizes");function qk(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(qk,"findings");function Lb({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=M(null),[c,d]=M(null),p=i?n[i.requestId]:null,u=Object.values(n).find(C=>C.kind==="install"&&C.game===t.id&&Ve(C))??null,f=(t.alreadyInstalled??[]).find(C=>C.sameSource)??null,g=f?null:t.conflict??
null,b=f?.id??g?.holder.id,y=b?r.find(C=>C.id===b):null,x=y?Kr(n,y):null,w=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",A=Ve(p)||Ve(x)||!!u;U(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let k=o(async(C,P={})=>{let T={source:t.source,commit:t.commit,mode:C,title:t.title,identity:t.id,...P},B=await Sr(e,Wu,T);B.error?D.notify({kind:"error",message:B.error}):l({requestId:B.
job?.id??B.requestId,mode:C})},"install"),v=o((C,P,T,B)=>a("span",{title:T??void 0,children:a(q,{disabled:!!T||A||w,onClick:B,size:"sm",variant:C==="game"?"default":"outline",children:Ve(p)&&i?.mode===
C?Er(p):P})},C),"button"),E=!!f&&f.ref===t.source?.ref&&f.commit===t.commit,S=f?[E?v("installed","Installed","This version is installed.",null):v(f.mode,"Update",jb(t.modes?.[f.mode]),()=>k(f.mode,{holder:f.
id}))]:Wb.map(([C,P])=>v(C,P,jb(t.modes?.[C]),()=>g?d(C):k(C))),N=E?[]:f?[f.mode]:Wb.map(([C])=>C),R=t.containsCode&&N.includes("game+source")?m("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return m("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,m("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,Uk(t,f),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:qk(t).map(C=>a("li",{children:C.message},C.message??C.code))}),m("div",{className:"cs-dl-actions",children:[...S,u&&!(Ve(p)&&u.id===p.id)?m("span",{className:"cs-g\
st",children:[a("i",{}),Er(u)]},"job"):null,R,a(q,{disabled:A,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(Fb,{conflict:g,mode:c,onChoose:o(C=>{let P=c;d(null),k(P,{conflict:C})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(Lb,"ReviewCard");async function Jd(e,t,n){let r=await Sr(e,t,n);r.error&&D.notify({kind:"error",message:r.error})}o(Jd,"changeGame");var Hb=o(e=>({update:o(t=>Jd(e,Vl,{id:t.id}),"update"),goBack:o(t=>Jd(e,qu,{id:t.id}),
"goBack"),reinstall:o(t=>Jd(e,Vl,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function zk({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(zk,"Read");function Fk({job:e}){return m("article",{className:"cs-gcard",children:[a(to,{disabled:!0,game:null,label:e.title,title:e.title}),m("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[a("i",{}),Er(e)]})})]})]})}o(Fk,"Installing");function Wk({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Kr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(Ve).map(s=>`${n[s.game]??s.title}: ${Er(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(Wk,"Announcer");function Yb({ctx:e,cards:t=[],games:n,jobs:r}){let s=Ub(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&Ve(c)&&c.game!==i?.id);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[m("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(qb,{review:s})]}),a(zk,{review:s}),i?a(Lb,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(Fk,{job:c},c.id))]}):null,a(Gb,{ctx:e,games:n,jobs:r}),a(Wk,{games:n,jobs:r})]})}o(Yb,"Downloaded");function jk({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(q,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(jk,"DeviceStrip");function Vb({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=zd([e]),s=za(e,{hardwareOn:t,busy:Ve(e.job)||on(r[e.id]??e.deviceOp)});return[a(Wo,{disabled:!!s,
icon:"desktop-download",run:o(()=>Js(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Qd,{surface:"bar"},"dialog")]}o(Vb,"InstallButton");function Lk({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(Lk,"DeviceChip");function Hk({games:e,ops:t}){let n=e.map(r=>[r,qa(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(Hk,"FlashAnnouncer");function Yk({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(z,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(Yk,"NewGameCard");function Vk({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(Ab,{ctx:e,path:t.data?.gamesDir},"folder"),f=Hb(e),g=m(q,{onClick:c,size:"sm",variant:"default",children:[a(z,{name:"add",size:14}),"New game"]}),b=[a(Qd,{surface:"shelf"},"flash"),a(Ib,
{ctx:e},"delete"),a(Hk,{games:u??[],ops:r.ops},"announce")],y=o(A=>a(Pb,{ctx:e,game:A,job:Kr(n,A),changes:f,deviceOp:r.ops[A.id]??A.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Ob,onInstall:o(
k=>Js(k,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},A.id),"card"),x=a(Yb,{ctx:e,cards:(u??[]).filter(A=>A.section==="downloaded").map(y),games:u??[],jobs:n},"downloaded"),w=s?a(st,{children:s}):null;
return s&&!u?.length?[a(ka,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:w}),a("div",{children:g})]},"err")]:u?u.length?
[a(ka,{title:"Your games",children:[a(Lk,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),w?a("div",{role:"alert",children:w},"err"):null,m("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),m("div",{className:"cs-shelf",children:[...u.filter(A=>A.section!=="downloaded").map(y),
a(Yk,{onNewGame:c},"new")]})]},"mine"),x,h,...b]:[a(jk,{hardwareOn:i,onSetUpDevice:d},"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(st,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(q,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(yb,{})]},"e\
mpty"),x,...b]:[a(ka,{title:"Your games"},"head"),a(Ge,{quiet:!0,children:"Reading your games…"},"wait")]}o(Vk,"GamesPage");function Qb({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=Sb(e.ctx,e.viaProfile,e.games.data?.games),s=zd(e.games.data?.games);return Kb(e.viaProfile),a(Vk,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Dn("games.coverRequested",{game:i,prompt:Mb}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(Qb,"Games");var Xb=`
.cs-dl { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.cs-dl-head { align-items: center; display: flex; flex-wrap: wrap; gap: 10px 18px; }
.cs-dl-title { font: 700 13px/1 ${_}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
.cs-dl-link { align-items: center; display: flex; flex: 1 1 320px; gap: 8px; max-width: 560px; min-width: 0; }
.cs-dl-link input { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 6px; color: var(--ui-text-primary); flex: 1; font: 12.5px ${_}; height: 30px; min-w\
idth: 0; padding: 0 10px; }
.cs-dl-link input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-dl-review { align-items: start; background: var(--ui-bg-quaternary); border-radius: 8px; display: grid; gap: 16px; grid-template-columns: auto minmax(0, 1fr); max-width: 720px; padding: 14px; }
.cs-dl-review .cover { height: 144px; image-rendering: pixelated; width: 160px; }
.cs-dl-review h3 { font: 700 20px/1 ${ut}; letter-spacing: .03em; margin: 0; text-transform: uppercase; }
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
`;var Zb={id:"games",label:"Games",Page:Qb,css:[fb,Xb,hb],register:Eb,listens:{"games.removed":gb},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[Vb]}};function Jb({game:e}){let[t,n]=Ar(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(z,{name:e?"game":"sparkle",size:12})})}o(Jb,"SwitcherThumb");function _b(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${ne} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(os[i.state]??os.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(_b,"switcherEntries");var _d=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${ne} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),Qk=o(e=>(os[e.state]??os.unbuilt)[1],"libraryWhen");function $b({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=M(!1),[f,g]=M("menu");U(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,y]=M(""),[x,w]=M(null),A=F(null),k=F(null),v=e.filter(Y=>Y.key!==n),E=v.filter(Y=>Y.state?.waiting).length,S=v.filter(Y=>Y.state?.busy&&!Y.
state?.waiting).length,N=v.some(Y=>Y.state?.unread),R=b.trim().toLowerCase(),C=R?t.filter(Y=>Y.title.toLowerCase().includes(R)):t,P=o(()=>{h(!1),g("menu"),y(""),w(null)},"close");U(()=>{if(!u)return;let Y=o(
()=>[...A.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ge=o(J=>{A.current&&!A.current.contains(J.target)?P():x&&!J.target.closest?.(".cs-b-ctx")&&
w(null)},"away"),H=o(J=>{if(J.key==="Escape")J.preventDefault(),x?w(null):f==="library"?(g("menu"),y("")):(P(),A.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(J.key==="ArrowDown"||J.key==="\
ArrowUp"){let de=Y(),ke=de.indexOf(document.activeElement);J.preventDefault(),de[(ke+(J.key==="ArrowDown"?1:-1)+de.length)%de.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ge),
window.addEventListener("keydown",H),()=>{document.removeEventListener("mousedown",ge),window.removeEventListener("keydown",H)}},[u,f,!!x]),U(()=>{if(u)if(x)A.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(f==="library")A.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let Y=[...A.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(Y.find(ge=>ge.
getAttribute("aria-current")==="true")??Y[0])?.focus?.()}},[u,f,x?.key]);let T=o(Y=>{P(),s(Y)},"pick"),B=o((Y,ge,H)=>{if(!Y.stored)return;let J=k.current?.getBoundingClientRect?.();w({key:Y.key,x:J?ge-
J.left:16,y:J?H-J.top:16})},"openMenuAt"),K=x?e.find(Y=>Y.key===x.key):null,O=K?m("div",{"aria-label":`${K.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
m("button",{onClick:o(()=>{P(),i(K.stored)},"onClick"),role:"menuitem",type:"button",children:[a(z,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!K.
state?.busy,onClick:o(()=>{P(),K.pending?c(K.pending):l(K.game)},"onClick"),role:"menuitem",title:K.state?.busy?`Wait for ${ne} to finish first`:void 0,type:"button",children:[a(z,{name:"close",size:12}),
K.pending?"Discard":"Stop editing"]})]}):null,G=e.filter(Y=>Y.game).map(Y=>Y.title),L=G.length?G.length===1?`${G[0]} is already open above.`:G.length===2?`${G[0]} and ${G[1]} are already open above.`:
`${G.length} games you’re editing are already open above.`:null,V=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>T("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(z,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(z,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(z,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((Y,ge)=>m("button",{"aria-current":n===Y.key?"true":void 0,className:`cs-b-game${Y.
state?.waiting?" wait":""}`,onClick:o(()=>T(Y.key),"onClick"),onContextMenu:o(H=>{Y.stored&&(H.preventDefault(),B(Y,H.clientX,H.clientY))},"onContextMenu"),onKeyDown:o(H=>{if(Y.stored&&(H.key==="Conte\
xtMenu"||H.shiftKey&&H.key==="F10")){H.preventDefault();let J=H.currentTarget.getBoundingClientRect();B(Y,J.left+40,J.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Jb,{game:Y.game}),
m("span",{className:"nm",children:[a("b",{children:Y.title}),a("small",{children:Y.sub})]}),_d(Y.state),ge<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",ge+1]}):null]},Y.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],Z=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(z,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(z,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(Y=>y(Y.target.value),"onChange"),onKeyDown:o(Y=>{Y.key==="Enter"&&C[0]&&(Y.preventDefault(),T(C[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:C.map(Y=>m("button",{className:"cs-b-game",onClick:o(()=>T(Y.id),"onClick"),role:"menuitem",type:"button",children:[a(Jb,{game:Y}),m("span",{className:"nm",children:[a("b",{children:Y.
title}),a("small",{children:Qk(Y)})]}),a("span",{className:"go",children:"Start editing"})]},Y.id))},"shelf"),C.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:R?"No game by that name.":
"Every game is already open above."},"none"),L?a("p",{className:"cs-b-sw-foot",children:L},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:A,children:[m("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?P():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(z,{name:"chevr\
on-down",size:14})]}),E?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:v.filter(Y=>Y.state?.waiting).map(Y=>Y.title).join(", "),type:"button",children:`${E} needs you`}):S?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${S} working`]}):N?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?m("div",{"aria-label":f===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:k,role:"menu",children:[...f==="library"?Z:V,O]}):null]})}o($b,"BuildSwitcher");var $d=126,ex=560;function Xk(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(Xk,"shelfOrder");function Zk(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(Zk,"labelNote");function Jk(e,t,n){let r=Math.max(1,Math.floor((e+26)/$d));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(Jk,"shelfFit");function tx({entries:e,others:t,onSelect:n,onAll:r}){let s=F(
null),[i,l]=M({width:5*$d,height:ex});U(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*$d),height:u.clientHeight}),
"measure"),f=new ResizeObserver(h);return f.observe(u),h(),()=>f.disconnect()},[]);let c=Xk(e);if(!c.length||i.height<ex)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(
0,Jk(i.width,c.length,t.length>0)),p=c.length-d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>m("div",{className:`cs-b-\
shelf-cart${u.state?.waiting?" wait":""}`,children:[a(to,{game:u.game,label:`${u.title}, ${u.sub}`,note:Zk(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),m("span",{className:"cap",children:[
a("b",{title:u.title,children:u.title}),m("small",{children:[_d(u.state),u.sub]})]})]},u.key)),p?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"\
cs-b-shelf-more",onClick:o(()=>r(c.length>d.length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.
length?"With your library":"Being worked on"})]})]},"all"):null]})}o(tx,"CartShelf");var _k=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],La={height:176,width:264},nx=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage");function $k({at:e,asset:t,text:n,onSave:r,onCancel:s}){let[i,l]=M(n);return m("form",{className:`cs-b-pm-note${e.up?" up":""}`,onSubmit:o(c=>{c.preventDefault(),r(i.trim())},"onSubm\
it"),style:{height:La.height,left:e.x,top:e.y},children:[a("span",{className:"cs-b-pm-eyebrow",children:`Note on ${t.name}`}),a("textarea",{"aria-label":`Note on ${t.name}`,autoFocus:!0,onChange:o(c=>l(
c.target.value),"onChange"),onKeyDown:o(c=>{c.key==="Escape"&&s()},"onKeyDown"),rows:3,value:i}),m("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-\
pm-btn quiet",onClick:s,type:"button",children:"Cancel"}),a("button",{className:"cs-b-pm-btn go",type:"submit",children:n?"Save note":"Add note"})]})]})}o($k,"NotePopover");function rx({game:e,notes:t,
onNotes:n}){let r=ca(e?.id,e?.sourceDigest),[s,i]=M(null),[l,c]=M(null),d=_k.map(([g,b])=>[g,b,(r||[]).filter(y=>y.kind===g)]).filter(([,,g])=>g.length),p=d.find(([g])=>g===s)??d[0],u=o(g=>g.filter(b=>t[b.
path]).length,"noted"),h=o((g,b)=>{let y=g.clientY+La.height>window.innerHeight;c({asset:b,at:{up:y,x:Math.max(8,Math.min(g.clientX,window.innerWidth-La.width-8)),y:y?g.clientY-La.height:g.clientY}})},
"openNote"),f=o(g=>{let{[l.asset.path]:b,...y}=t;n(g?{...y,[l.asset.path]:{name:l.asset.name,text:g}}:y),c(null)},"save");return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:r?`Art · ${d.reduce((g,[,,b])=>g+b.length,0)} pieces`:"Art"}),d.length>1?a("div",{className:"cs-b-pm-tabs",role:"tablist",children:d.map(([g,b,y])=>m("button",{"aria-selected":g===
p[0],className:g===p[0]?"on":"",onClick:o(()=>i(g),"onClick"),role:"tab",type:"button",children:[b,a("b",{className:u(y)?"note":"",children:u(y)?`${y.length} · ${u(y)} noted`:y.length})]},g))}):null,
p?a("div",{className:"cs-b-pm-assets",children:p[2].map(g=>m("div",{className:`cs-b-pm-asset${t[g.path]?" noted":""}${l?.asset.path===g.path?" open":""}`,onClickCapture:o(b=>{b.stopPropagation(),h(b,g)},
"onClickCapture"),children:[a(Vr,{asset:{path:g.path,version:`list:${g.modifiedAt}`},size:"lg"}),a("span",{children:g.name})]},g.path))}):null,l?a($k,{asset:l.asset,at:l.at,onCancel:o(()=>c(null),"onC\
ancel"),onSave:f,text:t[l.asset.path]?.text??""},l.asset.path):null]})}o(rx,"ArtCard");var e2={done:"Done",now:"Building",next:"Next"};function ox(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?_e(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(ox,"doing");function ep({chat:e}){return m("div",{className:"cs-b-pm-working",role:"status",children:[a("i",{className:"cs-b-pm-spin"}),ox(e)]})}o(ep,"PlanWorking");function t2({
ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(to,{disabled:!0,game:t,label:t.title,title:t.title}),m("div",{children:[a("h3",{children:`${t.title}\
 is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[Sn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Play"}):null,a(ns,{name:"emulator\
.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(t2,"Ready");function sx({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,d=c.filter(p=>p.state==="done").length;return!n&&
s&&c.length&&d===c.length?a(t2,{ctx:r,game:s,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[a("h3",{children:`Building ${s?.title??"the \
game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-pm-bar",children:a("i",{className:n?"on":"",style:{
width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>m("li",{className:p.state,children:[m("div",{children:[a("span",{children:p.
name}),p.state==="now"&&n?a("small",{children:ox(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(z,{name:"check",size:12}):null,a("em",{children:e2[p.state]})]},u))}),
!c.length&&n?a(ep,{chat:t}):null]})}o(sx,"BuildProgress");function n2(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(n2,"sections");function ix({plan:e}){let t=_r.map(n=>[n,e.approved.includes(n)?pg(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...n2(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:En[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${ne}`})]})]})}o(ix,"PlanSheet");function ax({plan:e,work:t,onWork:n}){let r=Ba.findIndex(([s])=>s===dg(e));return m("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:Ba.map(([s,i],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(z,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(ax,"PlanTrack");var r2=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function lx({questions:e,onSend:t}){let[n,r]=M(0),[s,i]=M(()=>e.map(()=>"")),l=F(null),c=n===e.length-1;U(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,f)=>f===n?p:h);i(
u),c?t(r2(e,u)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(lx,"QuestionForm");function o2({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${En[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>m("li",{children:[a("i",{}),En[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(o2,"SkipDialog");function cx({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=M(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:En[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(o2,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(cx,"Revie\
wBar");var s2={"D-pad":["←","↑","↓","→"],Up:["↑","W"],Down:["↓","S"],Left:["←","A"],Right:["→","D"],A:["Z"],B:["X"],Start:["Enter"],Select:["Shift"]},dx=o(e=>e.map(t=>a("kbd",{children:t},t)),
"keys");function i2({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),
m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:dx(s2[t.button]??[])}),a("td",{children:dx([t.button])})]},n)),m("tr",{children:[a("td",{children:"M\
ouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}o(i2,"Controls");var px=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[a(
"span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function ux({brief:e}){return m("div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"\
Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),px("How it plays",a("ul",{children:e.plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?px("Controls",a(i2,{controls:e.controls})):
null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(ux,"BriefCard");var a2="ABCDEFGHIJKL";function l2({stage:e,option:t}){return e==="cover"?a(Nn,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(l2,"Pictu\
re");function mx({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:En[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(l2,{option:i,stage:e}),m("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:a2[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(mx,"OptionsCard");function tp({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(tp,"LevelCard");function fx({plan:e,game:t,pick:n,onPick:r,notes:s,onNotes:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?
c.title?a(ux,{brief:c}):null:l==="art"?a(rx,{game:t,notes:s,onNotes:i}):l==="level"?c.tuning?.length?a(tp,{tuning:c.tuning}):null:c.options?.length?a(mx,{onPick:_r.includes(l)?r:null,options:c.options,
pick:n,stage:l}):null}o(fx,"StageCard");function hx({children:e}){let t=F(null);return U(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(hx,
"PlanTail");function c2(e,t,n){let r=_r.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${En[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`Approved: ${s}. Skip the rest of the reviews and buil\
d the game.`:`Approved: ${s}.`}o(c2,"approvalMessage");function d2(e,t,n){let[r,s]=M(null),i=e?JSON.stringify(e):null,l=o(()=>i?Kn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).
catch(()=>{}):s(null),"load");return U(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(d2,"usePlan");function gx({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,f]=d2(p,u,p&&u?r?.items?.length??0:0),[g,b]=M(!1),[y,x]=M(null),[w,A]=M({}),k=h?.shown??null;if(U(()=>{x(null),A({})},
[k]),U(()=>{p&&!u&&c()},[u]),!h)return null;let v=h,E=_r.includes(k)?v.cards[k]?.options??[]:[],S=!!k&&!u,N=Object.keys(w).length,R=S&&k==="level"?v.cards.level?.tuning??[]:[],C=o(async T=>{let B=await Kn(
{action:"approve",...p,pick:y,rest:T,review:v.review,stage:k}).catch(()=>null);B?.ok?s(c2(v,y,T)):D.notify({kind:"error",message:B?.error??"Could not approve it."}),f()},"approve"),P=null;return v.building?
P=a(sx,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:v}):u?P=a(ep,{chat:r}):k&&!(l&&R.length)&&(P=a(fx,{game:t,notes:w,onNotes:A,onPick:x,pick:y,plan:v})),{ask:v.questions.length&&!u?a(lx,{onSend:o(
T=>{s(T)},"onSend"),questions:v.questions},v.questions.join(`
`)):null,placeholder:S?"Or say what to change…":null,review:S?a(cx,{notes:N,onApprove:o(T=>{C(T)},"onApprove"),onNotes:o(()=>{s(nx(w)),A({})},"onNotes"),plan:v,ready:!E.length||y!=null}):null,sheet:a(
ix,{plan:v}),track:a(ax,{onWork:o(()=>b(!g),"onWork"),plan:v,work:g}),view:{aside:R.length?a(tp,{tuning:R}):null,quiet:!g,tail:P?a(hx,{children:P},v.building?"build":u?"working":k):null}}}o(gx,"usePla\
nSession");function bx(e,t,n){let[r]=M(()=>{if(t!==null)return t;try{return e.storage.get("buildSelected","new")||"new"}catch{return"new"}}),s=t??r;return U(()=>{if(t===null){n(s);return}try{e.storage.set("build\
Selected",t)}catch{}},[e,n,s,t]),s}o(bx,"useBuildSelection");function xx({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:f=!1,backendReady:g=!0,
updating:b=!1}){let y=oe(Se),x=oe(Mo),[w,A]=dh(e),k=oe(pr),[v,E]=M({bound:{},released:{}}),S=bx(e,n,r),N=le(()=>t.map(W=>{let $=W.session&&v.released[W.id]!==W.session.storedId?W.session:null,Ke=v.bound[W.
id],be=$?.storedId,Ne=(!be||be===Ke?.replaces?Ke?.stored:null)??be??null;return{...W,session:$,title:W.displayTitle||W.title,buildSession:Ne}}),[t,v.bound,v.released]),R=le(()=>[...Array.isArray(s)?s:
[],...i.filter(W=>!(s??[]).some($=>$.storedId===W.storedId))].filter(W=>!N.some($=>$.buildSession===W.storedId)),[s,i,N]),C=S.startsWith("pending:")?S.slice(8):null,P=C?N.find(W=>W.buildSession===C):null;
U(()=>{P&&r(P.id)},[P?.id]),U(()=>{R.some(W=>y[W.storedId]?.busy===!1)&&u()},[R.map(W=>y[W.storedId]?.busy).join(",")]);let T=P??N.find(W=>W.id===S)??null,B=R.find(W=>W.storedId===C)??null,K=S!=="new"&&
!T&&!B,O=c&&K&&!C&&p.includes(S),I=c&&K&&(C?!y[C]?.busy:!O),G=K&&(!c||!C);U(()=>{I&&me("new")},[I,S]),U(()=>(Qi.set(T?.id??null),()=>Qi.set(null)),[T?.id]);let L=!!(T?.session&&T.session.thisProfile===
!1),V=L?null:T?.buildSession??B?.storedId??null,Z=V?y[V]:null,[Y,ge]=M({}),H=T&&V&&Y[T.id]===V?V:null,J=!!(T&&!L&&(!V||H));U(()=>{ge(W=>{let $=Object.entries(W).filter(([Ke,be])=>N.some(Ne=>Ne.id===Ke&&
Ne.buildSession===be));return $.length===Object.keys(W).length?W:Object.fromEntries($)})},[N]);let[de,ke,se]=vh(e,S==="new"||J),Te=k.has(T?.id),re=!!(Z?.opening||V&&!J&&!Z?.runtime&&!Z?.failure&&!Z?.missing&&
!Z?.deleted);U(()=>{V&&Z?.runtime&&Jm(V,Z.runtime)},[V]),U(()=>{!V||Z?.runtime||Z?.opening||Z?.failure||Z?.deleted||(T?.session?.storedId===V&&T.session.exists===!1?ve(V,W=>W.missing?W:{...W,missing:!0}):
oa(V,T?.id))},[V,Z?.runtime]),U(()=>{V&&Z&&!Z.busy&&(Z.lastCompleteAt??0)>(Z.seenAt??0)&&ve(V,W=>({...W,seenAt:Date.now()}))},[V,Z?.lastCompleteAt,Z?.busy]);let{onClosePlayer:X,onFrame:ee,onPlay:ue,playerOpen:te}=gg(
h,T,Z,!G&&!L),me=o(W=>{g&&h.choose(W===S?null:()=>r(W))},"select"),ie=o(()=>bt()?(D.notify({kind:"warning",message:tn}),!0):!1,"refuseWhileUpdating"),Be=o(async({idea:W,name:$,plan:Ke})=>{if(ie())return!1;
let be=null;try{be=await Sc($.trim()||"New game",de);let Ne=await Kn({action:"start",stored:be,name:$.trim()||null,plan:Ke}),Et=await Bd(be,Ne?.pending?.createdAt);if(!await Hr(be,W.trim(),W.trim(),[],
{mustLand:!0}))return Kn({action:"cancel",stored:be}).catch(()=>{}),bt()||D.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Dt={storedId:be,
name:$.trim()||null,createdAt:Date.now()/1e3};return l(Gt=>[...Gt,Dt]),h.accept(Et),r(`pending:${be}`),u(),!0}catch(Ne){return D.notify({kind:"error",message:`Could not start the conversation: ${ce(Ne).
message}`}),be&&Kn({action:"cancel",stored:be}).catch(()=>{}),!1}},"startGame"),at=o(async W=>{try{await Kn({action:"cancel",stored:W.storedId})}catch($){D.notify({kind:"error",message:`Could not disc\
ard it: ${ce($).message}`});return}l($=>$.filter(Ke=>Ke.storedId!==W.storedId)),me("new"),u()},"discard"),Me=J?null:V,fe=Me?Z:null,nt=fe?.unsettled?null:fe?.items??null,Oe=v.bound[T?.id],We=Oe&&Oe.stored===
V?Oe.replaces??T.id:V??T?.id??"",[nr,Xt]=M(null),[dn,Mn]=M(null),Le=F(null);(!fe?.busy||Le.current===null)&&(Le.current=nt);let rt=le(()=>ma(Ln(Le.current??[])),[Le.current]),je=o(async(W,$=[],Ke=W,be)=>{
if(ie())return!1;let Ne=h.state.get().capture();if(!J)return Ne&&await Ne,V?Hr(V,W,Ke,$,be):!1;let{id:Et,title:Dt}=T;if(pr.get().has(Et))return!1;pr.set(new Set([...pr.get(),Et]));try{let Gt=await Sc(
Dt,de);return ie()?!1:(await Promise.all([Kn({action:"bind",game:Et,stored:Gt,...H?{replace:H}:{}}),Ne]),E(yo=>({...yo,bound:{...yo.bound,[Et]:{stored:Gt,replaces:V}}})),u(),await Hr(Gt,W,Ke,$,be))}catch(Gt){
return D.notify({kind:"error",message:`Could not start the conversation: ${ce(Gt).message}`}),!1}finally{pr.set(new Set([...pr.get()].filter(Gt=>Gt!==Et)))}},"send"),pn=o(()=>{T&&V&&Z?.missing&&!pr.get().
has(T.id)&&ge(W=>({...W,[T.id]:V}))},"startOver"),Zt=o(async W=>{let $=W?.buildSession;if($){try{await Kn({action:"unbind",game:W.id,stored:$})}catch(Ke){D.notify({kind:"error",message:`Could not stop\
 editing ${W.title}: ${ce(Ke).message}`});return}ze("session.set_hidden",{session_id:$,hidden:!1}).catch(Ke=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ce(Ke).message)),
E(Ke=>{let be={...Ke.bound};return delete be[W.id],{...Ke,bound:be,released:{...Ke.released,[W.id]:$}}}),S===W.id&&me("new"),u()}},"stopEditing"),Tr=F({key:"",value:{}}),go=le(()=>{let W={};for(let[Ke,
be]of Object.entries(y))W[Ke]={busy:!!be?.busy,waiting:!!be?.items?.some(Ne=>(Ne.kind==="clarify"||Ne.kind==="approval")&&!Ne.answered),unread:Ke!==V&&(be?.lastCompleteAt??0)>(be?.seenAt??0)};let $=JSON.
stringify(W);return $!==Tr.current.key&&(Tr.current={key:$,value:W}),Tr.current.value},[y,V]),It=T?.title??B?.name??(G?"Build":"New game"),un=le(()=>_b(N,R,go,S),[N,R,go,S]),rr=le(()=>N.filter(W=>!W.buildSession&&
W.id!==S),[N,S]);U(()=>{if(!g)return;let W=o($=>{if(!($.ctrlKey||$.metaKey)||$.altKey||$.shiftKey||!/^[1-9]$/.test($.key))return;let Ke=un[Number($.key)-1];Ke&&($.preventDefault(),me(Ke.key))},"onKey");
return window.addEventListener("keydown",W),()=>window.removeEventListener("keydown",W)},[un,g]);let Or=a($b,{entries:un,library:rr,onRequestSeen:o(()=>Mn(null),"onRequestSeen"),request:dn,onDiscard:o(
W=>at(W),"onDiscard"),onOpenChat:bn,onSelect:me,onStop:Zt,selected:S,title:It}),He=gx({chat:fe,ctx:e,game:T,hardwareOn:f,onLibraryChanged:u,onPlay:ue,pending:B,playing:te,send:o(W=>je(W),"send")}),lt=S===
"new"?a("header",{className:"cs-b-head",children:Or}):m("header",{className:"cs-b-head",children:[Or,He?He.track:a(ob,{builds:rt,chat:fe,game:T}),He?null:a("span",{className:"cs-grow"}),T&&!L?a(sb,{builds:rt,
busy:!!(fe?.busy||fe?.opening||fe?.missing||fe?.failure||Te||b),game:T,stored:Me,onRestore:o((W,$,Ke)=>!ie()&&ib(T.id,W,$,Ke,(be,Ne)=>je(be,[],Ne,{mustLand:!0}),u),"onRestore"),onShow:o(W=>Xt({key:W,stored:Me}),
"onShow")},T.id):null,B&&!fe?.busy?a(q,{onClick:o(()=>{at(B)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Jt=fe?.busy?fe.items?.find(W=>(W.kind==="clarify"||W.kind==="approval")&&
!W.answered)??null:null,bo=a("div",{className:"cs-b-hello",children:m("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:re?"Opening the conversation…":`Tell ${ne} what to make\
 or change in ${It}.`}),re?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),Pn=d||(O?"Could not read the selected game.":null),Ir=Pn?a("p",{className:"cs\
-error cs-b-library-error",role:"alert",children:Pn},"library-error"):null,vt;G?vt=Pn?null:a("div",{className:"cs-b-empty",children:a(Ge,{quiet:!0,children:"Reading your games…"})}):L?vt=a("div",{className:"\
cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${T.session.profileName?`“${T.session.profileName}”`:"other"} Hermes profile. Switch to that profile\
 to keep working on it here.`})}):fe?.missing?vt=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fi\
ne."}),T?a(q,{disabled:Te,onClick:pn,size:"sm",children:"Start a new conversation"}):null]}):fe?.failure?vt=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not op\
en this conversation: ${fe.failure}`}),a(q,{onClick:o(()=>{Rs(Me)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!fe?.items?.length||fe.unsettled)&&!fe?.busy?vt=a("div",{className:"\
cs-b-tx",children:m("div",{className:"cs-b-col",children:[bo,(te||Sn(T))&&!re?a("div",{className:"cs-b-her",children:te?a(Xo,{ctx:e,game:T,note:null,onClose:X,onFrame:ee,stored:Me},`player:${T.id}`):a(
$r,{game:T,onPlay:ue,state:"ready"})}):null]})}):vt=a(rb,{chat:fe,ctx:e,empty:bo,game:T,onClosePlayer:X,onFrame:ee,onPlay:ue,onSend:o((W,$,Ke)=>{je(W,Ke??[],$??W)},"onSend"),focusTurn:nr?.stored===Me?
nr:null,onFocusHandled:Xt,playerOpen:te,stored:Me},Me??"none");let Dr=!G&&a(xf,{busy:!!fe?.busy,game:T,fresh:J,disabled:!!(!g||b||Te||L||fe?.opening||fe?.missing||fe?.failure||!J&&!fe?.runtime),onSend:je,
onStop:o(()=>{Kc(Me)},"onStop"),picker:L||fe?.missing?null:J?a(kd,{ctx:e,disabled:Te||b,onPick:ke,options:se,pick:de}):Me?a(wh,{chat:fe,ctx:e,disabled:!fe?.runtime,stored:Me}):null,placeholder:b?"herm\
retro is updating. You can send again in a moment.":Te?"Starting the conversation…":fe?.busy?`Reply to ${ne}…`:He?.placeholder??`Tell ${ne} what to change in ${It}…`,status:fe?a(bg,{chat:{...fe,
stored:Me},onStop:o(()=>{Kc(Me)},"onStop")}):null,ask:Jt&&Me?a($g,{item:Jt,stored:Me},Jt.requestId??"prompt"):He?.ask??null,review:He?.review??null,stored:Me,draftKey:V??T?.id??null},`composer:${We}`),
xo=S==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a(ts,{id:"platformer"},"level"),lt,Ir,a(pb,{onStart:Be,updating:b,picker:a(kd,{ctx:e,onPick:ke,options:se,pick:de,up:!1})},"new"),a(tx,
{entries:un,onAll:o(W=>Mn($=>({view:W,seq:($?.seq??0)+1})),"onAll"),onSelect:me,others:rr},"shelf")]}):m("div",{className:"cs-b-chat",children:[lt,Ir,...He?[m("div",{className:"cs-b-plan",children:[m(
"div",{className:"cs-b-plan-main",children:[a(yr.Provider,{value:He.view,children:vt},"body"),Dr]},"main"),He.sheet]},"plan")]:[vt,Dr]]}),kt=S!=="new"&&fe&&x?.stored===Me?a(bh,{chat:fe,onWidth:A,picked:x,
stored:Me,width:w},`helper:${Me}:${x.key}`):null;return a(Pt.Provider,{value:xg(T,fe?.items??[]),children:m("div",{className:"cs-b","data-helper":kt?"true":void 0,style:kt?ph(w):void 0,children:[xo,kt]})})}
o(xx,"BuildPage");async function p2(e){if(bt())throw new Error(tn);let{data:t}=await Bt(Ri,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(p2,"createStudioProf\
ile");var np=null;function rp(e){return np??=p2(e).finally(()=>{np=null}),np}o(rp,"createStudioProfileOnce");var Ya=[j,"install"],$s="installStartPending",yx="start_admitted",u2=6e4,m2=new Set(["idle","running","done","failed","cancelled","interrupted"]),an="The install status could not be confirmed.",f2="Th\
e game tools are being installed.";function ss(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&m2.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(ss,"confirmedInstall");function sn(e){return e.storage.get($s,null)}o(sn,"pendingStart");function wx(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(wx,"validAdmission");function Cr(e,t){return wx(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Cr,"sameAdmission");function op(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(op,"installBusy");async function Ax(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Bt(On,s,3e4);if(ss(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ce(s);n={error:i,unsupported:l}}let r=e.getQueryData(Ya);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||an}}o(Ax,"fetchInstall");function Ha(e,t){return e&&t?.ok===!0&&Cr(e.admission,t.expired_admission)}o(Ha,"expired");function sp({ctx:e,
enabled:t,polling:n}){let r=Pe(),s=F(!1),[i,l]=M(null),c=sn(e),d=Ae({queryKey:Ya,queryFn:o(()=>Ax(r,sn(e)),"queryFn"),enabled:t,refetchInterval:t?A=>{let k=A?.state?A.state.data:A;return sn(e)||k?.ok===
!1||op(k)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&ss(d.data),u=op(d.data),h=c&&!Ha(c,d.data),f=i===!0||!!h&&Cr(i,c.admission),g=d.isError?ce(d.error).message:d.data?.error,b=h&&(c.error||
an)||!p&&(g||d.data&&an)||null,y=!h&&!u&&p;return U(()=>{Ha(c,d.data)&&Cr(c.admission,sn(e)?.admission)&&e.storage.set($s,null)},[e,c,d.data]),{...d,busy:u,canStart:y,start:o(async()=>{if(!t||!y||s.current||
sn(e)||bt())return null;s.current=!0,l(!0);let A=null;try{let{data:k}=await Bt(On,{action:"prepare_start"},3e4);if(k?.ok!==!0||!wx(k.admission))return{ok:!1,error:k?.error||an};if(sn(e)||bt())return null;
if(e.storage.set($s,{admission:k.admission}),!Cr(k.admission,sn(e)?.admission))return{ok:!1,error:an};A=k.admission}catch(k){return{ok:!1,error:ce(k).message||an}}finally{s.current=!1,l(A)}try{let k;try{
k=(await Bt(On,{action:yx,admission:A},u2)).data}catch(S){k={error:ce(S).message}}let v=Cr(A,k?.admission)&&ss(k,!0),E=k?.ok===!1&&(Cr(A,k.admission)&&typeof k.code=="string"&&!!k.code&&k.code!=="UNAV\
AILABLE"||k.error===`Unknown action '${yx}'.`);if(!Cr(A,sn(e)?.admission))return null;if(v){if(await r.cancelQueries({queryKey:Ya}),!Cr(A,sn(e)?.admission))return null;r.setQueryData(Ya,k)}if(v||E)e.storage.
set($s,null);else{let S=k?.error||an;e.storage.set($s,{admission:A,error:S}),k={...k,ok:!1,code:"UNAVAILABLE",error:S}}return d.refetch?.(),k}finally{l(k=>k===A?null:k)}},"start"),starting:f,unavailable:b,
confirmIdle:o(async()=>{let A=sn(e),k=await Ax(r,A),v=sn(e);return s.current||op(k)?f2:A&&!Ha(A,k)||v&&!Ha(v,k)?v?.error||A?.error||an:ss(k)?null:k.error},"confirmIdle"),updateBlock:b||(p?null:an)}}o(
sp,"useInstall");function h2(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(h2,"nodeState");var vx=["firmware","devmode","devicecli","hardware"],g2=["profile","toolchain",...vx],b2={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Va={firmware:"firmwareD\
one",devmode:"devmodeDone"};function ei(e){let[t,n]=M(()=>{try{return{...e.storage.get("setup",{})??{}}}catch{return{}}});return[t,o(s=>n(i=>{let l={...i,...s};try{e.storage.set("setup",l)}catch{}return l}),
"update")]}o(ei,"useSetupMemory");function x2(e,t){let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??
[]).length||!r.present||s?"todo":"done"}o(x2,"toolchainState");function ti({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&
s.profile.studio?.claude_login?.signed_in!==!1?"done":"todo":"waiting",toolchain:s?h2(s.node).ok?x2(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?
i.state==="installed"||i.state==="bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return g2.map(c=>({id:c,title:b2[c],hardware:vx.
includes(c),manual:c in Va,state:l[c],complete:l[c]==="done"}))}o(ti,"computeSteps");var ip={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"\
Device software",hardware:"Hardware tools"};var kx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Ex=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Qa=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Br="update",ln="updatePending",y2=3e5;function Qt(e,t,n,r){return e.route?D.requestProfile(
e.route,t,n,r):D.request(t,n,r)}o(Qt,"requestOn");async function ap(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=D.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return null;let s=(await D.profileRoutes().catch(()=>[])??[]).find(i=>Fe(i)===t);return s?{route:s,profile:t}:
null}o(ap,"installTarget");async function Xa(e=!1){let t=Re(),n=ot();if(n)return{route:n.route,profile:Ee,owner:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await D.profileRoutes()??[]).find(i=>Fe(i)===Ee&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Ee,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Xa,"studioReloadTarget");var A2=new Set(["starting","working","waiting","streaming"]);async function cn(e){
if(!e)return[];let t=await Qt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>A2.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(cn,"busyChats");function is(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(is,"busySentence");function Sx(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===j||n?.key===j)??null}o(Sx,"pluginRow");async function Za(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Za,"refreshDesktopHalf");async function w2(e){if(e.owner&&e.owner!==Re())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof D.profileRoutes!="function")return!1;
let i=Fe(t)??e.profile??s.profile;if(t=(await D.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&Fe(c)===i),!t||s!==Re())return!1}let n=o(s=>D.requestProfile(t,"plugins.manage",{action:"\
toggle",name:j,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(w2,"reloadStudio");async function Kx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ee&&e.profile!==Ee){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await Qt(e,Ri,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await w2(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Kx,"loadIntoStudio");async function Ja({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:f=5}){
let g;try{g=await s()}catch(A){return{kind:"failed",error:`Could not check whether a game is being built (${String(A?.message??A)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=o(A=>(r||p(),A),"refuse"),x;try{x=await Qt(e,"plugins.manage",{action:"update",name:j,...n},y2)}catch(A){let k=String(A?.message??A??"The update did not finish.");
return typeof A?.code=="number"?y({kind:"failed",error:k}):{kind:"partial",error:`Hermes's answer was lost (${k}), so the update may not have finished`}}if(x?.scan_blocked){let A=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:A,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let w=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let A=await Kx({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:f});if(!A.ok)return{kind:"partial",error:A.error};w=!A.reloaded||w}return l(
2),u({result:"updated",restart:w,at:Date.now()}),{kind:"updated",restart:w,pageRefreshed:await Za()}}o(Ja,"runUpdate");async function _a({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Kx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Za()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(_a,"runReload");function v2(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,browser:e?.browser,source:e?.source})}o(v2,"requir\
eAnswer");function so({owner:e,route:t,revision:n}){return e===Re()&&fn(e,t,n)}o(so,"bindingCurrent");function $a(e){return e?.state==="repair_profile"||e?.profile_state==="owned"&&!e.studio_route&&["\
installing","verify","connect","repair"].includes(e.state)}o($a,"repairable");async function k2(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>so(e),"current");if(!i())throw new Error("The studio connection c\
hanged.");let l=s?await D.requestProfile(s,t,n,r):await D.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(k2,"readAt");async function ft(e,t,n,r){return v2(await k2(
e,t,n,r))}o(ft,"requestAt");async function el(e){let t=qt.get(),n={owner:e,revision:t,route:null},r;try{if(r=await ft(n,Tn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){
if(!ce(c).notLoaded)throw c}let i=((typeof D.profileRoutes=="function"?await D.profileRoutes():[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(Fe(d)===Ee)-
+(Fe(c)===Ee)),l=!1;for(let c of i){if(r&&Fe(c)!==Ee)continue;let d={owner:e,revision:t,route:c},p;try{p=await ft(d,Tn)}catch(u){if(ce(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){
if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&Fe(c)===Ee};l||=p.session===r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>Fe(d)===Ee),null,...i.filter(d=>Fe(d)!==
Ee)]){let d={owner:e,revision:t,route:c};try{let p=await ft(d,Ct,{sync:!1});if(p.plugin?.id==="hermretro"){let u=Fe(c)??p.profile?.name??e.profile,h=i.find(f=>f.connectionId===(e.connectionId??"local")&&
f.targetProfile===u&&f.profile===(c?.profile??e.profile));return{...d,activationRoute:h,data:{state:"legacy",status:p}}}}catch(p){if(!ce(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway w\
ith the current HermRetro plugin.")}o(el,"readFirstRun");async function E2(e){let{status:t}=e.data,n=Fe(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ee)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error("Restart Hermes to load the updated plugin.");let s={profile:n,route:r},i=await _a({install:null,studio:s,busy:o(()=>cn(s),"busy"),loadedNow:o(
()=>{if(!so(e))throw new Error("The studio connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await ft({...e,route:r},On,{action:"status"});return ss(l)?l.install.state==="runnin\
g"||l.install.elsewhere||l.install.worker_left?"The game tools are being installed.":null:an},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(is(i.chats,"reload"));if(i.kind==="failed")throw new Error(
i.error);if(i.kind==="restart")throw new Error("Restart Hermes to load the updated plugin.")}o(E2,"activate");function Nx({binding:e,reload:t}){let[n,r]=M(!1),[s,i]=M(""),l=o(async()=>{r(!0);try{await E2(
e),so(e)&&t()}catch(c){so(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),
e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>D.navigate(ko),"onClick"),children:"Open plugin settings"}),a("but\
ton",{disabled:n,onClick:t,children:"Check again"})]})}o(Nx,"LegacyGateway");function ni({id:e,label:t}){let n=qo(e);return n?m("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark??n.light})]}):a("b",{"aria-hidden":!0,
children:t.slice(0,1)})}o(ni,"ProviderLogo");var io=o(e=>e.status==="ready","ready"),S2=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"priced");function tl({request:e,onDone:t,onCancel:n}){let[r,s]=M(null),[i,l]=M(null),[c,d]=M(null),[p,u]=M(""),
[h,f]=M(!1),[g,b]=M(null),[y,x]=M({}),[w,A]=M(""),[k,v]=M(!1),[E,S]=M(0),N=F(null);U(()=>{let I=!0;return s(null),l(null),A(""),e("image_options").then(G=>{I&&(N.current=G.selected,s(G.providers),l((G.
providers.find(L=>L.id===G.selected.provider&&io(L))??G.providers.find(io))?.id??null))},G=>{I&&A(G.message)}),()=>{I=!1}},[e,E]),U(()=>{if(!i)return;let I=!0;return d(null),u(""),e("image_models",{provider:i}).
then(G=>{if(!I)return;let L=N.current.provider===i&&G.models.some(V=>V.id===N.current.model);d(G.models),u(L?N.current.model:G.default??G.models[0]?.id??"")},G=>{I&&A(G.message)}),()=>{I=!1}},[e,i]);let R=o(
async I=>{v(!0),A("");try{await I()}catch(G){A(G.message)}finally{v(!1)}},"run"),C=o(I=>R(async()=>{let G;for(let L of I.keys)y[L]?.trim()&&(G=await e("image_key",{provider:I.id,name:L,value:y[L]}));G&&
(s(G.providers),x({}),G.providers.some(L=>L.id===I.id&&io(L))&&(b(null),l(I.id)))}),"saveKeys"),P=r?.find(I=>I.id===i),T=(r??[]).filter(I=>I!==P),B=o(I=>io(I)?a("button",{type:"button",disabled:k,onClick:o(
()=>l(I.id),"onClick"),children:"Use"}):m("span",{children:[!!I.keys.length&&a("button",{type:"button",disabled:k,onClick:o(()=>{x({}),b(I.id)},"onClick"),children:"Add key"}),I.status==="needs_sign_i\
n"&&a("button",{type:"button",onClick:o(()=>D.navigate(pu),"onClick"),children:"Sign in"})]}),"actions"),K=o(I=>[m("div",{className:"cs-fr-row cs-fr-act",children:[a(ni,{id:I.id,label:I.label}),a("str\
ong",{children:I.label}),g===I.id?null:B(I)]},I.id),g===I.id&&m("form",{className:"cs-fr-key",onSubmit:o(G=>{G.preventDefault(),C(I)},"onSubmit"),children:[...I.keys.map(G=>a("input",{type:"password",
autoComplete:"off",placeholder:G,"aria-label":G,disabled:k,value:y[G]??"",onChange:o(L=>x({...y,[G]:L.target.value}),"onChange")},G)),a("button",{type:"submit",disabled:k||!I.keys.some(G=>y[G]?.trim()),
children:"Save"})]},`${I.id}-key`)],"line"),O=o((I,G)=>G.length?[a("div",{className:"cs-fr-group",children:I},I),...G.flatMap(K)]:[],"group");return m("section",{className:"cs-fr-providers","aria-labe\
l":"Image generation",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),r&&a("span",{children:`${r.filter(io).length} ready`})]}),!r&&!w&&a(Ge,{quiet:!0,children:"\
Finding image providers…"}),P&&m("div",{className:"cs-fr-one",children:[a(ni,{id:P.id,label:P.label}),m("div",{children:[a("strong",{children:P.label}),a("small",{children:"Ready"})]}),a("select",{"\
aria-label":"Model",disabled:k||!c,value:p,onChange:o(I=>u(I.target.value),"onChange"),children:(c??[]).map(I=>a("option",{value:I.id,children:S2(I)},I.id))})]}),P&&!!T.length&&m("button",{type:"butto\
n",className:"cs-fr-toggle","aria-expanded":h,onClick:o(()=>f(!h),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${T.length} ${h?"⌄":"›"}`})]}),r&&(h||!P)&&a("div",
{children:[...O("Ready",T.filter(io)),...O("Needs setup",T.filter(I=>!io(I)))]}),w&&a("p",{role:"alert",children:w}),m("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"c\
s-fr-primary",disabled:k||!P||!p,onClick:o(()=>{R(async()=>{await e("image_select",{provider:i,model:p}),t()})},"onClick"),children:n?"Save":"Continue"}),w&&a("button",{type:"button",disabled:k,onClick:o(
()=>S(I=>I+1),"onClick"),children:"Refresh"}),n?a("button",{type:"button",disabled:k,onClick:n,children:"Cancel"}):a("button",{type:"button",disabled:k,onClick:o(()=>{R(async()=>{await e("skip_image"),
t()})},"onClick"),children:"Skip for now"})]})]})}o(tl,"ImagePicker");var K2={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"};function nl({request:e,onDone:t}){let[n,r]=M(null),[s,i]=M({}),[l,c]=M({}),
[d,p]=M(null),[u,h]=M(""),[f,g]=M(""),[b,y]=M(""),[x,w]=M(!1),[A,k]=M(0),[v,E]=M(null);U(()=>{let K=!0;return r(null),i({}),c({}),g(""),E(null),y(""),e("discover_providers").then(O=>{K&&(p(O.model_revision),
r(O.providers))},O=>{K&&y(O.message)}),()=>{K=!1}},[e,A]);let S=o(K=>K.sources.find(O=>O.id===l[K.provider])??K.sources.find(O=>O.kind!=="unavailable")??K.sources[0],"sourceFor"),N=(n??[]).filter(K=>s[K.
provider]).map(S).filter(K=>K.kind!=="unavailable"),R=N.flatMap(K=>K.models.map(O=>({source:K.id,model:O}))),C=R.find(K=>JSON.stringify(K)===f),P=o(async K=>{w(!0),y("");try{K==="skip_providers"?await e(
K):await e(K,{source:v?.source,sources:N.map(O=>O.id),default_model:C?{...C,revision:d}:null},K==="provider_sign_in"?315e3:void 0),t()}catch(O){y(O.message),E(O.code==="SIGN_IN_REQUIRED"?O:null)}finally{
w(!1)}},"perform"),T=o(()=>{E(null),y("")},"revise"),B=(n??[]).filter(K=>K.label.toLowerCase().includes(u.trim().toLowerCase()));return m("section",{className:"cs-fr-providers","aria-label":"Model pro\
viders",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),n&&a("span",{children:`${n.length} found`})]}),n?.length>6&&a("input",{type:"search",placeholder:"\
Find a provider…","aria-label":"Find a provider",value:u,onChange:o(K=>h(K.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:B.map(K=>{let O=S(K),I=!!s[K.provider];return m("div",
{className:"cs-fr-row","data-picked":I||void 0,children:[a(ni,{id:K.provider,label:K.label}),m("div",{children:[a("strong",{children:K.label}),K.sources.length>1?a("select",{"aria-label":`Source for ${K.
label}`,disabled:x,value:O.id,onChange:o(G=>{T(),c({...l,[K.provider]:G.target.value})},"onChange"),children:K.sources.map(G=>a("option",{value:G.id,children:G.profile},G.id))}):a("small",{children:O.
profile})]}),a("small",{title:O.reason||void 0,children:K2[O.kind]}),a("button",{type:"button",disabled:x||O.kind==="unavailable","aria-label":`${I?"Remove":"Add"} ${K.label}`,"aria-pressed":I,onClick:o(
()=>{T(),i({...s,[K.provider]:!I})},"onClick"),children:O.kind==="unavailable"?"–":I?"✓":"+"})]},K.provider)})}),n&&!B.length&&a("p",{children:n.length?"No matching providers":"No provider connect\
ions found"}),!n&&!b&&a("p",{role:"status",children:"Finding providers…"}),!!R.length&&m("label",{className:"cs-fr-model",children:["Default model",m("select",{value:C?f:"",disabled:x,onChange:o(K=>g(
K.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...R.map(K=>a("option",{value:JSON.stringify(K),children:K.model},JSON.stringify(K)))]})]}),b&&a("p",{role:"alert",
children:b}),m("div",{className:"cs-fr-actions",children:[v?.browser&&a("button",{type:"button",disabled:x,onClick:o(()=>{P("provider_sign_in")},"onClick"),children:"Sign in"}),n&&a("button",{type:"bu\
tton",className:"cs-fr-primary",disabled:x||n.length>0&&!N.length,onClick:o(()=>{P("import_providers")},"onClick"),children:n.length?`Import ${N.length||""} provider${N.length===1?"":"s"}`:"Continue"}),
b&&a("button",{type:"button",disabled:x,onClick:o(()=>{T(),k(K=>K+1)},"onClick"),children:"Refresh"}),a("button",{type:"button",disabled:x,onClick:o(()=>{P("skip_providers")},"onClick"),children:"Skip\
 for now"})]})]})}o(nl,"ProviderPicker");var ri=`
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
`;var N2=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],C2={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},Cx={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function B2({manifest:e,
begin:t,busy:n}){return m("div",{className:"cs-fr-intro",children:[...N2.map(([r,s])=>m("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),m("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${xt(e.bytes,{approx:!0})} download · ${xt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(B2,
"Welcome");function lp({flow:e}){let[t,n]=M(!1),[r,s]=M(""),i=o(async f=>{if(!t){n(!0),s("");try{await f(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",h=l==="arrival";return l==="checking"?m("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:ri}),a(Ge,{quiet:!0,
children:Cx.checking})]}):m("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:ri}),a(ts,{id:"\
platformer"}),h?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${Ex}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:kx,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(B2,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(Nx,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(nl,{request:e.request,onDone:e.reload},c.session):
u&&c.image_decision==="pending"?a(tl,{request:e.request,onDone:e.reload},c.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:Cx[l]??(u?"Game tools":"Setup unavaila\
ble")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),$a(c)&&a("button",{disabled:t,
onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"\
Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a("p",{role:"alert",children:r}),u&&m("footer",{className:"c\
s-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${C2[d.current]??d.current}`:d.state==="done"?"Game tools inst\
alled":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.
request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,onClick:o(()=>i(e.cancel),"onClick"),children:"\
Pause"})]})]})]})}o(lp,"FirstRunScreen");var R2={get:Re,listen(e){let t=D.state.connectionId?.listen?.(e),n=D.state.profile?.listen?.(e);return()=>{t?.(),n?.()}}},M2=new Set(["failed","cancelled","interrupted"]),Bx="Restart Hermes to finish.",
Rx=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),P2={state:"checking"},as=null;function cp(){let e=oe(D.state.gateway),t=oe(qt),n=oe(R2),r=F(null),[s,i]=M(null),[l,
c]=M(0),d=we(()=>c(w=>w+1),[]),p=we(async(w,A={},k)=>{let v=r.current;if(!v||v.owner!==n)throw new Error("Reconnect to the current studio.");let{session:E,operation:S,snapshot:N}=v.data;if(w==="mainta\
in"&&(!v.data.studio_route||!v.data.completed||(await cn(v)).length))throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return ft(v,Tn,{session:E,operation:S,snapshot:N,...A,
action:w},k)},[n]),u=F(null),h=F(null),f=F(null);U(()=>{let w=!0,A,k,v=o(N=>{w&&i({owner:n,revision:t,...N})},"publish"),E=o(N=>{w&&(A=setTimeout(S,N))},"later");async function S(){let N=!1;try{let R=k?
{...k,data:await ft(k,Tn)}:await el(n);if(!w)return;if(k){let O=k.data;if(R.data.state===O.state&&R.data.snapshot===O.snapshot&&R.data.session===O.session&&R.data.operation===O.operation){v({state:"er\
ror",data:R.data,error:"Studio verification could not be confirmed."}),E(4e3);return}k=null}r.current=R;let C=R.data,P=C.state;if((P!=="ready"||!C.studio_route)&&(as=null),P==="ready"&&C.studio_route){
u.current===C.session&&f.current!==C.session?(v({data:C,state:"arrival"}),A=setTimeout(()=>{f.current=C.session,E(0)},7500)):(as={owner:n,revision:t,data:C},v({data:C,state:P,arrived:f.current===C.session}),
E(3e4));return}if(["welcome","conflict","legacy","repair_profile"].includes(P)){v({data:C,state:P,shown:R}),E(4e3);return}if(!C.completed&&C.session&&C.provider_decision!=="legacy"&&(u.current=C.session),
P==="recover"||P==="installing"&&C.profile_state==="missing"){v({data:C,state:"profile"}),await p("profile"),E(0);return}if(P==="verify"||P==="connect"){if(R.stale){v({data:C,state:"error",error:Bx}),
E(1800);return}v({data:C,state:"connect"}),C.studio_route&&(N=!0,await p("verify")),E(C.studio_route?0:1800);return}if(!["installing","repair"].includes(P))throw new Error("Reconnect to the updated He\
rmRetro plugin.");let T=(await ft(R,On,{action:"status"})).install;if(!w)return;if(!T||typeof T.state!="string")throw new Error("The installer could not be reached.");let B=T.state==="running"||T.elsewhere||
T.worker_left;if(!B&&P==="repair"&&!C.repair_paused&&h.current!==C.operation){h.current=C.operation;let O=await p("retry_install",{automatic:!0});h.current=O.operation??C.operation,E(0);return}!B&&P===
"installing"&&(!C.admitted||T.run_id!==C.operation)&&(T=(await p("install")).install);let K=!B&&(M2.has(T.state)||P==="repair");if(R.stale&&T.state==="done"&&!B&&!K&&!Rx(C)){v({data:C,state:"error",error:Bx}),
E(1500);return}if(v({data:C,state:"installing",progress:T,retry:K}),K){E(4e3);return}T.state==="done"&&C.studio_route&&!Rx(C)&&!B?(N=!0,await p("verify"),E(0)):E(1500)}catch(R){if(R.code==="SETUP_CHAN\
GED"||R.code==="INSTALL_IN_PROGRESS")E(1500);else if(w){as=null;let C=r.current,P=C?.owner===n&&C.revision===t?C.data:null;i(T=>T?.owner===n&&T.revision===t&&!N&&T.state==="installing"&&T.data.session===
P?.session&&T.data.operation===P?.operation?T:{owner:n,revision:t,state:"error",error:R.message,data:P}),N&&!R.answered&&(k=C),(!N||k)&&E(4e3)}}}return o(S,"tick"),e==="open"&&S(),()=>{w=!1,clearTimeout(
A)}},[e,n,t,l,p]);let g=s?.owner===n&&s.revision===t,b=!s&&as?.owner===n&&as.revision===t,y=g?s:b?{data:as.data,state:"ready"}:P2,x=!g&&s?.state==="ready";return{...y,reconciling:x,state:e==="open"||y.
state==="ready"?y.state:"offline",request:p,reload:d,binding:g?r.current:null,adopt:o(()=>ft(y.shown,Tn,{action:"adopt",session:y.data.session,snapshot:y.data.snapshot,adoptable:y.data.adoptable}),"ad\
opt"),cancel:o(async()=>{let w=r.current;if(!w||y.progress?.run_id!==w.data.operation)throw new Error("This install changed.");await ft(w,On,{action:"cancel",run_id:w.data.operation}),d()},"cancel")}}
o(cp,"useFirstRun");function Mx({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Mx,"Chip");function T2({ctx:e,prompt:t,chat:n,primaryLabel:r="Use in chat",primaryVariant:s="secondary"}){let[i,l]=M(!1),c=o(async()=>{if(!i){l(!0);try{await sc(e,t,n)}finally{l(!1)}}},"run");return m("div",{className:"\
cs-actions",children:[m(q,{disabled:i,onClick:o(()=>{c()},"onClick"),size:"sm",variant:s,children:[a(z,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(ki,{buttonSize:"sm",buttonVariant:"\
outline",label:"Copy",text:t})]})}o(T2,"PromptActions");function Px({ctx:e,prompt:t,chat:n,label:r}){return m("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),
a(T2,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Px,"PromptBlock");var O2="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Ox({step:e,update:t}){return e.state==="done"?a(q,{onClick:o(()=>t({[Va[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(q,{onClick:o(()=>t({[Va[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(z,{name:"check",size:14}),"I've done this"]})}o(
Ox,"Confirm");function Ix({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[a(st,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[a(Ws,{ctx:e,href:Fo.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Ox,{step:t,update:n})]})]})}o(Ix,"FirmwareBody");function Tx({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Tx,"Keys");function Dx({step:e,update:t}){return m("div",{className:"cs-content",children:[a(st,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[a(Tx,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Tx,{keys:["⌘","I"]})]}),a(gr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[a("span",{children:a(
z,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Ox,{step:e,update:t})})]})}
o(Dx,"DevModeBody");function Gx({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(st,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(gr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
a(st,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Sh,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(Ws,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Px,{ctx:e,chat:r,label:"Install in chat",prompt:O2})]}):a(gr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(Gx,"DeviceSoftwareBody");var I2=["Detect the device","Stream","Flash a cartridge","Capture"];function Ux({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[a(st,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:I2.map(n=>a(Mx,{tone:t?"good":"",children:n},n))}),a(gr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:m(q,{onClick:o(()=>D.navigate(gs),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(z,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(Ux,"HardwareBody");function qx({status:e,removeTools:t}){let n=Pe(),[r,s]=M("idle"),i=qi(),l=o(async()=>{if(bt()){D.notify({kind:"error",message:tn}),s("idle");return}s("working");try{let c=t?await t():(await Bt(Bi,{},12e4)).
data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");D.notify({kind:"success",message:`Downloaded tools removed (${xt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),
s("idle")}catch(c){let{message:d,notLoaded:p}=ce(c);D.notify({kind:"error",message:p?"This hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{
e.refetch?.(),n.resetQueries({queryKey:zr})}},"remove");return m("div",{className:"cs-col",style:{gap:8},children:[r==="confirm"?m("div",{className:"cs-actions",children:[a("span",{children:"Delete th\
e downloaded tools? Your games stay. Building again needs a new install (about a minute)."}),a(q,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:"destructive",children:"Remove"}),a(q,{onClick:o(
()=>s("idle"),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(q,{disabled:r==="working"||i,onClick:o(()=>s("confirm"),"onClick"),size:"sm",variant:"ghost",children:r===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(qx,"RemoveTools");var zx=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var rl=`
@font-face { font-display: block; font-family: 'Hermretro Pixel'; font-weight: 100 900; src: url(${zx}) format('truetype'); }
.cs-page { container-type: inline-size; box-sizing: border-box; color: var(--ui-text-primary); display: flex; flex-direction: column; font-size: 13px; line-height: 1.55; min-height: 100%; overflow-x: \
clip; position: relative; width: 100%; }
.cs-page *, .cs-page *::before, .cs-page *::after { box-sizing: border-box; }
.cs-eyebrow { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 700 10.5px/1.3 ${_}; gap: 4px 10px; letter-spacing: .14em; margin: 0; text-transform: uppercase\
; }
.cs-accent { color: var(--ui-accent); }
.cs-word { color: var(--ui-text-primary); font-family: ${ut}; font-weight: 700; line-height: .92; margin: 0; text-transform: uppercase; text-wrap: balance; }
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
`;var Fx=`
.cs-stage { display: flex; flex-direction: column; gap: 22px; min-width: 0; }
.cs-stage-head { display: flex; flex-direction: column; gap: 14px; }
.cs-content { display: flex; flex-direction: column; gap: 18px; }
.cs-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-kbd { background: transparent; border: 1px solid var(--ui-stroke-tertiary); border-bottom-width: 3px; color: var(--ui-text-primary); display: inline-grid; font: 700 12px ${_}; height: 30px; min-wi\
dth: 30px; padding: 0 8px; place-items: center; }
.cs-warnline { align-items: flex-start; color: var(--ui-text-primary); display: flex; font-weight: 500; gap: 10px; }
.cs-warnline > span:first-child { color: var(--ui-yellow); display: inline-flex; padding-top: 2px; }
`;var D2={firmware:Ix,devmode:Dx,devicecli:Gx,hardware:Ux};function dp({ctx:e}){let[t,n]=M(null),[r,s]=M(""),[i,l]=M(!1),[c,d]=M(!1),[p,u]=M(!1),[h,f]=ei(e),g=oe(D.state.connectionId),b=oe(D.state.profile),
y=F(null),x=F(0),w=we(async()=>{let P=++x.current;try{let T=await el(Re()),B,K;T.data.completed&&T.data.studio_route&&(B=await ft(T,Ct,{sync:!1}),K=await ft(T,bs)),P===x.current&&(y.current=T,n({first:T.
data,data:B,report:K}),s(""))}catch(T){P===x.current&&s(T.message)}},[]);U(()=>(y.current=null,n(null),d(!1),u(!1),w(),()=>{x.current++}),[w,g,b]);let A=we((P,T={},B)=>{let K=y.current,{session:O,snapshot:I,
operation:G}=K.data;return ft(K,Tn,{session:O,snapshot:I,operation:G,...T,action:P},B)},[]),k=o(async P=>{l(!0);try{await P(),await w()}catch(T){s(T.message)}finally{l(!1)}},"act"),v=y.current,E=v?.data.
studio_route?{target:{profile:v.route?"hermretro":null,chatRoute:v.route},canUseBackend:o(()=>y.current===v&&so(v),"canUseBackend")}:void 0,S={data:t?.data,refetch:w},N={data:t?.report},R=(t?.report?.
components??[]).filter(P=>P.detected),C=ti({backend:t?.data?"ok":"checking",status:S,doctor:N,memory:h});return m("section",{className:"cs-maintenance",children:[a("style",{children:rl+Fx+ri}),a("h3",
{className:"cs-rst-head",children:"Studio maintenance"}),r&&a("p",{role:"alert",children:r}),t?.data&&a("p",{children:[t.data.plugin?.version&&`HermRetro ${t.data.plugin.version}`,...R.map(P=>`${P.label??
P.id} ${P.detected}`)].filter(Boolean).join(" · ")}),a(q,{disabled:i,onClick:o(()=>{k(async()=>{t?.first.studio_route&&t.first.completed&&await A("verify")})},"onClick"),children:"Check again"}),t?.first.
state==="repair"&&a(q,{disabled:i,onClick:o(()=>{k(()=>A("retry_install"))},"onClick"),children:"Repair game tools"}),$a(t?.first)&&a(q,{disabled:i,onClick:o(()=>{k(()=>A("repair_profile",{},24e4))},"\
onClick"),children:"Repair studio profile"}),t?.first.completed&&t.first.studio_route&&m("div",{children:[c?a(nl,{request:A,onDone:o(()=>{d(!1),w()},"onDone")}):a(q,{disabled:i,onClick:o(()=>{k(async()=>{
await A("manage_providers"),d(!0)})},"onClick"),children:"Manage model providers"}),t.first.image_decision!==void 0&&a("div",{children:p?a(tl,{request:A,onDone:o(()=>{u(!1),w()},"onDone"),onCancel:o(()=>u(
!1),"onCancel")}):a(q,{disabled:i,onClick:o(()=>u(!0),"onClick"),children:"Manage image generation"})}),a(qx,{status:S,removeTools:o(()=>ft(y.current,Bi,{},12e4),"removeTools")}),m("details",{open:h.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...C.filter(P=>P.hardware).map(P=>m("section",{children:[a("h4",{children:P.title}),a(D2[P.id],{ctx:e,step:P,status:S,update:f,chat:E})]},
P.id))]})]})]})}o(dp,"SetupSettings");function Wx({status:e}){let t=e.data?.profile,[n,r]=M(!1),[s,i]=M(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await rp(t),D.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(st,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Ge,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(Ge,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(q,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(Wx,"StudioNeeded");function jx(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(jx,"blockRetainedControls");function G2(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&cc(e)||jx(e)}o(G2,"blockRetainedKeys");function Lx({shell:e}){let t=le(()=>e.gameList.filter(s=>!gt(s)),[e.gameList]);if(!e.retainingBuild&&!ot())return a(
Wx,{status:e.status},"studio-needed");let n=a(xx,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,
localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,
selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?jx:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?G2:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(Lx,"Build");var ol=new Map,ls=null,U2=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function pp(){ls=null;let e=[...ol];ol.clear();
for(let[t,n]of e){ve(t,s=>n.reduce(ef,s));let r=Se.get()[t];r&&!r.busy&&r.heldPick&&qn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&To(t)}}o(pp,"flushChat\
Events");function q2(e,t){let n=ol.get(e);if(n?n.push(t):ol.set(e,[t]),!U2.has(t.type)){ls&&ls.cancel(),pp();return}if(!ls)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(pp);ls={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(pp,50);ls={cancel:o(()=>clearTimeout(s),"cancel")}}}o(q2,"queueChatEvent");var up=[];
function Hx(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;for(let n of up)try{n?.()}catch{}if(up=[],!!t)for(let n of Dm)up.push(t(n,r=>{let s=Wt.get(r?.session_id);
if(s){if(r.type==="session.replay_gap"){Rs(s);return}q2(s,r)}}))}o(Hx,"watchBuildChats");var Yx=`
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
`;var Vx=`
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
`;var Qx=`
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
`;var Xx=`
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
`;var Zx=`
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
`;var Jx=`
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
`;var _x=`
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
.cs-b-opt em { color: var(--ui-text-quaternary, var(--ui-text-tertiary)); display: block; font: 700 10px/1.3 ${_}; font-style: normal; letter-spacing: .1em; margin-top: 7px; text-transform: uppercase;\
 }
.cs-b-provider { align-items: center; -webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: var(--cs-at-glass, var(--ui-bg-tertiary)); box-shadow: ins\
et 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 55%, transparent); color: var(--ui-text-secondary); display: flex; flex-wrap: wrap; font-size: 12.5px; gap: 10px; line-height: 1.45; padding: 10px 12px\
; position: relative; z-index: 1; }
.cs-b-provider > span { flex: 1 1 260px; min-width: 0; }
.cs-b-provider > .codicon { flex: none; }
.cs-b-provider b { color: var(--ui-text-primary); font-weight: 600; }
.cs-b-provider > .codicon:first-child { color: var(--ui-yellow); }
`;var $x=`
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
`;var e0=`
.cs-b-bc { align-items: flex-start; animation: cs-b-in .2s ease-out; display: flex; flex-wrap: wrap; gap: 14px 18px; min-width: 0; }
.cs-b-bc.bad { border-left: 2px solid color-mix(in srgb, var(--ui-red) 70%, transparent); padding-left: 12px; }
.cs-b-bc-info { align-items: flex-start; display: flex; flex: 1 1 220px; flex-direction: column; gap: 8px; min-width: 0; }
.cs-b-bc-title { color: var(--ui-text-primary); font-size: 14.5px; font-weight: 600; line-height: 1.35; min-width: 0; overflow-wrap: anywhere; }
.cs-b-bc.bad .cs-b-bc-title { color: var(--ui-red); }
.cs-b-bc-meta { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 4px 10px; margin-top: -5px; }
.cs-b-bn { border-radius: 5px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); flex: none; font: 700 10.5px/1 ${_}; padding: 4px 6px; }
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
`;var t0=`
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

.cs-b-empty { align-content: center; display: grid; flex: 1; gap: 12px; justify-items: start; padding: 24px; }
.cs-b-hello { padding: 30px 0 4px; }
.cs-b-skel { display: flex; flex-direction: column; gap: 10px; margin-top: 18px; }
.cs-b-skel i { animation: cs-b-skel 1.2s ease-in-out infinite; background: var(--ui-bg-quaternary); border-radius: 8px; display: block; height: 14px; }
.cs-b-skel i:nth-child(1) { align-self: flex-end; height: 34px; width: 46%; } .cs-b-skel i:nth-child(2) { width: 82%; } .cs-b-skel i:nth-child(3) { width: 64%; }
.cs-b-jump { align-items: center; appearance: none; background: var(--ui-bg-secondary); border: 0; border-radius: 999px; bottom: 12px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary), 0 6px 18p\
x color-mix(in srgb, black 30%, transparent); color: var(--ui-text-primary); cursor: pointer; display: inline-flex; font: inherit; font-size: 12px; gap: 6px; left: 50%; padding: 5px 12px; position: ab\
solute; transform: translateX(-50%); }
`;var n0=`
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
`;var r0=`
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
.cs-b-tr-at { color: var(--ui-text-quaternary); font: 10.5px/20px ${_}; font-variant-numeric: tabular-nums; padding-top: 3px; text-align: right; white-space: nowrap; }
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
.cs-b-tool-id { color: var(--ui-text-quaternary); flex: none; font: 11px ${_}; }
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
`;var o0=`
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
`;var s0=`
.cs-b-plan { display: flex; flex: 1; min-height: 0; }
.cs-b-plan-main { display: flex; flex: 1; flex-direction: column; min-height: 0; min-width: 0; }
.cs-b-pm-head { align-items: center; display: flex; flex: 1; gap: 12px; min-width: 0; }
.cs-b-pm-tag { color: var(--ui-accent); font: 700 10px/1 ${_}; letter-spacing: .14em; text-transform: uppercase; }
.cs-b-pm-track { display: flex; flex: 1; gap: 2px; justify-content: flex-end; list-style: none; margin: 0; min-width: 0; overflow: hidden; padding: 0; }
.cs-b-pm-track li { align-items: center; color: var(--ui-text-quaternary, var(--ui-text-tertiary)); display: flex; flex: none; font: 600 10px/1 ${_}; gap: 6px; letter-spacing: .08em; padding: 6px 8px;\
 text-transform: uppercase; }
.cs-b-pm-track li i { background: currentColor; display: block; height: 6px; opacity: .5; width: 6px; }
.cs-b-pm-track li.done { color: var(--ui-green); }
.cs-b-pm-track li.now { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: inset 0 0 0 1px var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-pm-track li.now i { background: var(--ui-accent); opacity: 1; }
.cs-b-pm-quiet { appearance: none; background: transparent; border: 0; color: var(--ui-text-tertiary); cursor: pointer; flex: none; font: inherit; font-size: 12.5px; padding: 6px 4px; }
.cs-b-pm-quiet:hover { color: var(--ui-text-primary); }
.cs-b-pm-eyebrow { color: var(--ui-text-tertiary); font: 700 10px/1 ${_}; letter-spacing: .14em; text-transform: uppercase; }
.cs-b-pm-tail { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; position: relative; }
.cs-b-pm-card { background: var(--ui-bg-secondary); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; font-size: 13.5px; gap: 12px; padding: 14px 16px; pos\
ition: relative; }
.cs-b-pm-card h3 { font: 400 20px/1.1 ${ut}; letter-spacing: .02em; margin: 0; text-transform: uppercase; }
.cs-b-pm-card kbd { background: var(--ui-bg-editor); border-radius: 4px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); font: 600 11px/1 ${_}; margin-right: 4px; padding: 4px 6px; }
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
.cs-b-pm-letter { color: var(--ui-accent); font: 400 16px/1 ${ut}; margin-right: 8px; }
.cs-b-pm-tabs { display: flex; flex-wrap: wrap; gap: 6px; }
.cs-b-pm-tabs button { appearance: none; background: transparent; border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); cursor: pointer; font: 600 11px/1 ${_}\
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
.cs-b-pm-review > b { font: 400 15px/1 ${ut}; letter-spacing: .03em; text-transform: uppercase; }
.cs-b-pm-veil { align-items: center; background: color-mix(in srgb, var(--ui-bg-editor) 84%, transparent); display: flex; inset: 0; justify-content: center; position: fixed; z-index: 40; }
.cs-b-pm-pop { animation: cs-b-pm-in .12s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 14px; box-shadow: 0 0 0 1px var(--u\
i-stroke-secondary), 0 30px 80px color-mix(in srgb, var(--ui-bg-editor) 80%, transparent); display: flex; flex-direction: column; gap: 16px; padding: 22px 24px; width: 380px; }
.cs-b-pm-pop h3 { font: 400 20px/1.15 ${ut}; letter-spacing: .02em; margin: 0; text-transform: uppercase; }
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
.cs-b-pm-sheet { border-left: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; display: flex; flex: none; flex-direction: column; font-size: 13.5px; gap: 16px; overflow-y: auto; padding: 2\
0px 22px; width: 318px; }
.cs-b-pm-sheet h3 { font: 400 17px/1 ${ut}; letter-spacing: .03em; margin: 0; text-transform: uppercase; }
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
.cs-b-pm-working { align-items: center; color: var(--ui-text-secondary); display: flex; font-size: 13px; gap: 10px; }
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
.cs-b-pm-jobs li em { font: 600 10px/1 ${_}; font-style: normal; letter-spacing: .1em; text-transform: uppercase; }
.cs-b-pm-jobs li.done em, .cs-b-pm-jobs li.done .codicon { color: var(--ui-green); }
.cs-b-pm-jobs li.now em { color: var(--ui-accent); }
.cs-b-pm-ready { display: grid; gap: 18px; grid-template-columns: 170px 1fr; }
.cs-b-pm-ready > div { display: flex; flex-direction: column; gap: 14px; }
.cs-b-pm-ready .cs-cart { pointer-events: none; }
@media (max-width: 1100px) { .cs-b-pm-sheet { display: none; } .cs-b-pm-track li:not(.now) { display: none; } }
@media (prefers-reduced-motion: reduce) { .cs-b-pm-spin, .cs-b-pm-bar i.on, .cs-b-pm-note, .cs-b-pm-pop { animation: none; } }
`;function i0({game:e,prompt:t}){if(gt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Ro(n?e.session.storedId:"",t)}o(i0,"coverRequested");var a0={id:"build",label:"Build",
Page:Lx,pad:"build",css:[mm,_x,Zx,r0,dm,o0,$x,t0,Yx,Qx,e0,Xx,Vx,pm,hm,n0,Jx,s0,um],register:o(e=>{Hx(e),cb(e),$f(e)},"register"),listens:{"games.coverRequested":i0,"games.chatPromptRequested":i0,"emul\
ator.presented":o(e=>Im(e),"emulator.presented"),"games.removed":o(e=>Um(e?.deleted),"games.removed")}};async function sl(e,t){let n=await e(Uu,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(sl,"readGameBuildStatus");function F2({game:e,open:t}){let n=Ae({queryKey:[j,"captures",e?.id??null],queryFn:o(()=>zt(Du,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(gr,{children:Ze(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(gr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(F2,"Captures");function il({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===ht;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(pt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(ns,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,gt(t)?null:a(Wo,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(pt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(q,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(z,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(pt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(q,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(z,{name:"screen-full",size:14})})})})]},"bar"),a(F2,{game:t,
open:p&&i},"caps")]}o(il,"EmulatorBar");function al({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(q,{onClick:n,size:"sm",
variant:"default",children:[a(z,{name:"refresh",size:14}),"Load the new build"]}),a(q,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(al,"OverPlayer");var l0=`
.cs-bg[data-bg=platformer] canvas { bottom: 0; filter: saturate(.78); image-rendering: pixelated; image-rendering: crisp-edges; left: 0; opacity: .4; position: absolute; }
`;function ll(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(ll,"rngOf");var Xe=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),yt=32;function c0(e){let t=Math.ceil(e.W/yt)+1,n=Math.ceil((e.H+64)/yt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/yt)),d=Math.min(t-1,Math.floor((l.x+l.w)/yt)),p=Math.max(0,Math.floor((l.y+64)/yt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/yt));for(let h=p;h<=u;h++)for(let f=c;f<=d;f++)i[h*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(c0,"indexColliders");function ao(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/yt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/yt)),d=Math.max(0,Math.floor((n.y-8+64)/yt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/yt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let f of t[u*e.gw+h])f._st!==i&&(f._st=i,s.push(f));if(r)for(let u of r)s.push(u);return s}o(ao,"near");function At(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
ao(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?ao(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)Xe(t,f)&&(t.vx>0&&p+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&p>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let f of c)Xe(t,f)&&(t.vy>0&&u<=f.y+.01?(t.y=f.y-t.h,t.vy=0,s=f):t.vy<0&&h>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,i=f));if(!n&&t.vy>=0)for(let f of d){let g=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&u<=g+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=f)}return{ground:s,bumped:i,wall:l}}o(At,"physStep");function d0(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of ao(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of ao(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(d0,"solidAt");var lo=2,p0=1e3/60,W2=150,j2=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function L2(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/lo),Math.ceil((i.right-n.left)/lo)])}return r}o(L2,"flatSpans");function u0({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:f,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,w="",A="",
k="",v=null,E=null,S=null,N=0,R=null,C=null,P=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*lo}px`);let T=o(()=>{v!==null&&l(v),v=null,S=null},"pause"),B=o(Z=>{if(v=null,g()||
P()){T();return}N+=Math.min(100,Z-(S??Z)),S=Z;let Y=0;for(;N>=p0&&Y<4;)x.step(),N-=p0,Y++;Y&&x.render(),v=i(B)},"frame"),K=o(()=>{if(E=null,g())return;let Z=e.getBoundingClientRect();if(Z.width<40||Z.
height<40){T();return}let Y=Math.ceil(Z.width/lo),ge=Math.ceil(Z.height/lo),H=!!e.querySelector?.('[data-at-flat="arrival"]'),J=L2(e,t),de=JSON.stringify(J),ke=Ui(e,u),se=j2(ke.rgb);if(ke.css!==k&&e.style.
setProperty("--cs-at-bg",ke.css),k=ke.css,!x||x.W!==Y||x.H!==ge||w!==de){let Te=x;if(x=n(s),x.build(Y,ge,{flat:J}),w=de,t.style.width=`${Y*lo}px`,t.style.height=`${ge*lo}px`,x.attach(t,se),P())for(let re=0;re<
90;re++)x.step();Te&&Object.assign(x,{score:Te.score,coinsGot:Te.coinsGot}),(H||Te?.arriving)&&(x.arrive(),x.arriving=H),x.render()}else A!==se&&(x.setPalette(se),x.render());!!x.arriving!==H&&(H&&x.arrive(),
x.arriving=H,x.render()),A=se,!P()&&v===null&&(v=i(B))},"sync"),O=o((Z,Y=!x)=>{g()||E!==null||R||(Y?R=p(()=>{R=null,K()}):E=c(K,Z))},"schedule"),I=o(()=>{R?.(),R=null,E!==null&&d(E),E=null},"cancelSyn\
c"),G=o(()=>{(g()||P())&&T(),!R&&(I(),O(0))},"motionChanged"),L=o(()=>{if(g())T(),C?.(),C=null;else if(!C){let Z=h("data-at-flat",()=>O(W2)),Y=y(()=>O(0));C=o(()=>{Z(),Y()},"unwatchPage")}I(),O(0,!0)},
"visibilityChanged"),V=b(L);return f?.addEventListener("change",G),L(),()=>{T(),I(),C?.(),V(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty("--cs-at-ground"),f?.removeEventListener("chan\
ge",G)}}o(u0,"runAttract");function f0(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of H2(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(f0,"buildSurfaces");function H2(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of ao(e,e.sGrid,d))if(Xe(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(H2,"standRuns");function Y2(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of ao(e,e.sGrid,c))if(Xe(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(Y2,"trimSpan");function po(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(po,"surfaceAt");function Qn(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,f=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=f*1.4;let g=At(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(u===0)continue;return{s:po(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(Qn,"simulate");function h0(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=At(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(h0,"trail");function fp(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=At(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:po(e,r.x+10/2,r.y+28)}return null}o(fp,"landsFrom");var m0=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function g0(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),f=n.get(c.s.id);(!f||h<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of m0)r(Qn(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of m0)r(Qn(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Qn(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(Qn(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(g0,"edgesFor");function dl(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(dl,"withoutMovers");function b0(e){dl(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,g0(e,t))})}o(b0,"buildEdges");function x0(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of uo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(E=>!d.has(E.id)&&!i.has(E.id)).sort((E,S)=>S.y-E.y);if(!p.length)break;let u=p[0],
h=s(u.y),f=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,y=o((E,S)=>{if(E>=e.gTop-1||S<0||S+2>=e.cols)return!1;for(let N=S;N<S+3;N++)if(!t(N,E)||e.at(N,E)!==0||e.at(N,E-1)!==0||e.at(N,E-2)!==0||e.
at(N,E+1)!==0||N>0&&e.at(N-1,E)!==0&&N===S||e.at(N+1,E)!==0&&N===S+2)return!1;return!0},"tryAt");for(let E of[3,2]){for(let S of[f-1,g-1,f-3,g+1,Math.floor((f+g)/2)-1,f-4,g+2])if(y(h+E,S)){b={r:h+E,c:S};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:w}=b;for(let E=w;E<w+3;E++)e.grid[x*e.cols+E]=5;let A={x:w*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(A);let k=e.gw;for(let E=Math.
max(0,Math.floor((A.y+64)/yt));E<=Math.min(e.gh-1,Math.floor((A.y+A.h+64)/yt));E++)for(let S=Math.max(0,Math.floor(A.x/yt));S<=Math.min(k-1,Math.floor((A.x+A.w)/yt));S++)e.oGrid[E*k+S].push(A);let v={
x0:A.x,x1:A.x+A.w,y:A.y,id:e.surfaces.length};if(!Y2(e,v)){i.add(u.id);continue}e.surfaces.push(v),dl(e,()=>{for(let E of e.surfaces)(E===v||Math.abs(E.y-v.y)<160&&E.x1>v.x0-160&&E.x0<v.x1+160)&&e.edges.
set(E.id,g0(e,E))}),l++}return l}o(x0,"connect");function uo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(uo,"shortest");function y0(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(y0,"firstEdge");function A0(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let y of e.solids)if(Xe({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&Xe({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=o((b,y)=>{let x=[];for(let w of b){
let A={x:w.x,y:w.y,w:12,h:16};if(i(A)||c(A))return null;x.push(w)}for(let w of x)y&&(w.arc=y),e.coinSpots.push(w);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));dl(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(w=>w.mode==="jump"&&Math.abs(w.lx-w.tx)>=40&&e.surfaces[w.to].y<=y.y+4).sort(()=>t()-.5);for(let w of x){
let A=h0(e,w.tx,y.y,w.lx);if(!A)continue;let k=[],v=null;for(let C of A)(!v||Math.hypot(C.x-v.x,C.y-v.y)>=30)&&(k.push({x:Math.round(C.x)-6,y:Math.round(C.y)-8}),v=C);let E=k.slice(1,-1).filter(C=>!i(
{x:C.x,y:C.y,w:12,h:16}));if(E.length<3)continue;let S=Math.floor((E.length-Math.min(4,E.length))/2),N={from:b,to:w.to,tx:w.tx,lx:w.lx,coins:[]},R=d(E.slice(S,S+Math.min(4,E.length)),N);if(R){N.coins=
R,e.arcs.push(N);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&f[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of f)b.sort(()=>t()-
.5);let g=[];for(let b=0;f.some(y=>y.length);b++){let y=f[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(w=>w.from===b.id||w.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let w=0;w<y&&e.coinSpots.length<h;w++){let A=b.l+w*x,k=A+x,v=k-A>=90&&t()<.6?3:2,E=30,S=t()<.25?52:0,N=(v-1)*E,R=A+N/2+t()*Math.max(
0,k-A-N);d(Array.from({length:v},(C,P)=>({x:Math.round(R+(P-(v-1)/2)*E)-6,y:b.y-22-S})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let k of e.surfaces)
b.x+6>=k.l-1&&b.x+6<=k.r+1&&k.y>=b.y+16&&(!x||k.y<x.y)&&(x=k);if(!x)return!1;let w={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(Xe(w,y))return!0;let A={...w,vy:-6.6};for(let k=0;k<90;k++){if(At(e,A,
!1),Xe(A,y))return!0;if(A.vy===0&&k>2)break}return!1})}o(A0,"placeCoins");function w0(e,t,n,{flat:r=[]}={}){let s=ll(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((B,K)=>B<0||B>=i||K<0||K>=l?0:d[K*i+B],"at"),u=o((B,K,O)=>{B>=0&&B<i&&
K>=0&&K<l&&(d[K*i+B]=O)},"set"),h=o(B=>c+B*24,"cellY"),f=o((B,K)=>K>=1,"free"),g=l-2;for(let B=0;B<i;B++)u(B,g,1),u(B,g+1,2);let b=new Uint8Array(i),y=o((B,K)=>{for(let O=Math.max(0,B);O<=Math.min(i-1,
K);O++)b[O]=1},"claim"),x=o((B,K)=>{for(let O=B;O<=K;O++)if(O<2||O>i-3||b[O])return!1;return!0},"open"),w=[],A=o((B,K,O)=>{for(let I=1;I<=O;I++)u(B,g-I,6),u(B+1,g-I,6);w.push({c:B,dir:K,h:O,x:B*24,y:h(
g-O),timer:60+Math.floor(s()*300)}),y(B-1,B+2)},"pipe");for(let[B,K]of r)y(Math.floor(B/24)-1,Math.ceil(K/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(A(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(A(i-3,-1,2),y(i-5,i-1));
let B=Math.floor(i/26);for(let K=0;K<B*3&&w.length<2+B;K++){let O=4+Math.floor(s()*(i-8));x(O-1,O+2)&&A(O,s()<.5?-1:1,2)}}let k=[];if(i>=14){let B=Math.max(1,Math.round(i/18));for(let K=0;K<B*6&&k.length<
B;K++){let I=3+Math.floor(s()*(i-6-2));if(x(I-2,I+2+1)){for(let G=I;G<I+2;G++)u(G,g,0),u(G,g+1,0);k.push({c0:I,c1:I+2-1}),y(I-2,I+2+1)}}}if(l>=9){let B=Math.floor(i/22);for(let K=0,O=0;K<B*6&&O<B;K++){
let I=2+Math.floor(s()*2),G=3+Math.floor(s()*(i-6-2*I));if(x(G-1,G+2*I)){for(let L=0;L<I;L++)for(let V=0;V<=L;V++)u(G+L,g-1-V,8),u(G+2*I-1-L,g-1-V,8);y(G-1,G+2*I),O++}}}if(l>=18){let B=Math.floor(i/30);
for(let K=0,O=0;K<B*8&&O<B;K++){let I=4+Math.floor(s()*Math.min(6,l/4)),G=4+Math.floor(s()*(i-9)),L=x(G-1,G+2);for(let V=1;V<=I+2&&L;V++)for(let Z=G-1;Z<=G+2;Z++)(!f(Z,g-V)||p(Z,g-V)!==0)&&(L=!1);if(L){
for(let V=1;V<=I;V++)u(G,g-V,8),u(G+1,g-V,8);u(G-1,g-I,5),u(G+2,g-I,5),y(G-1,G+2),O++}}}let v=[],E=o((B,K,O=3)=>{for(let I=0;I<=O;I++)if(p(B,K+I)!==0&&I>0)return!1;return p(B,K)===0},"clear");{let B=[];
for(let K=g-3;K>=1;K-=3)B.push(K);B[B.length-1]>1&&B.push(1),B.forEach((K,O)=>{let I=O===B.length-1,G=(O%2?0:3)+Math.floor(s()*2),L="";for(;G<i;){let V=I?3+Math.floor(s()*3):3+Math.floor(s()*2),Z=[];for(let se=G;se<
Math.min(i,G+V);se++)Z.push(se);let Y=o(se=>p(se,K-1)===0&&(K<2||p(se,K-2)===0),"head"),ge=Z.filter(se=>f(se,K)&&p(se,K)===0&&Y(se)&&E(se,K,2)),H=Z.filter(se=>f(se,K)&&p(se,K)===0&&Y(se)&&E(se,K,2)),J=s();
(I||O===0)&&(J=0);let de=J<.52?"ledge":J<.84?"brick":"qline";de===L&&de!=="ledge"&&(de="ledge"),de==="island"&&(K>g-4||H.length<3||H.some(se=>!f(se,K+1)||p(se,K+1)!==0))&&(de="ledge"),(de==="brick"||de===
"qline")&&H.length<3&&(de="ledge");let ke=!1;if(de==="ledge")for(let se of ge)u(se,K,5),ke=!0;else if(de==="brick"){for(let Te of H)u(Te,K,3);let se=H[1+Math.floor(s()*(H.length-2))];u(se,K,4),ke=!0}else if(de===
"island"){for(let se of H)u(se,K,1),u(se,K+1,2);ke=!0}else{for(let se=0;se<H.length;se+=2)u(H[se],K,4);ke=!0}ke&&(L=de),G+=V+(ke?2+Math.floor(s()*2):1)}})}let S=[];if(e>=300&&l>=8)for(let B of[1,-1]){
let K=Math.max(4,Math.floor(i/4)),O=[];for(let L=3;L<g-3;L++)for(let V=0;V<K;V++){let Z=B>0?i-1-V:V;(p(Z,L)===5||p(Z,L)===3)&&p(Z,L-1)===0&&p(Z-B,L-1)===0&&f(Z,L-1)&&O.push([Z,L])}if(!O.length)continue;
let[I,G]=O[Math.floor(s()*O.length)];u(I,G-1,7),S.push({c:I,r:G-1,x:I*24,y:h(G-1),timer:100+Math.floor(s()*200),dir:-B})}let N=null;if(i>=18){for(let B=i-5;B>i-11;B--)if(p(B,g)===1&&p(B,g-1)===0&&p(B+
1,g-1)===0){N={x:B*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let B of k){let K=g-3,O=B.c0*24-40,I=(B.c1+1)*24-8+48;for(let G=Math.floor(O/24)-1;G<=Math.ceil(I/24);G++)for(let L of[K,K-1])p(G,L)===
5&&u(G,L,0);for(let G=Math.floor(O/24)-2;G<=Math.ceil(I/24)+1;G++)for(let L of[K-2,K-3])(p(G,L)===3||p(G,L)===4)&&u(G,L,5)}let R=[],C=[];for(let B=0;B<l;B++){let K=0;for(;K<i;){let O=p(K,B);if(O===1||
O===2||O===3||O===6||O===7||O===8){let I=K;for(;I+1<i&&[1,2,3,6,7,8].includes(p(I+1,B));)I++;R.push({x:K*24,y:h(B),w:(I-K+1)*24,h:24,kind:"tile"}),K=I+1}else if(O===4){let I={c:K,r:B,x:K*24,y:h(B),active:!0,
bump:0,reset:0};v.push(I),R.push({x:I.x,y:I.y,w:24,h:24,kind:"block",ref:I}),K++}else if(O===5){let I=K;for(;I+1<i&&p(I+1,B)===5;)I++;C.push({x:K*24,y:h(B),w:(I-K+1)*24,h:8,kind:"ledge"}),K=I+1}else K++}}
let P=[];for(let B of k){let K=h(g-3);if(K<48)continue;let O=B.c0*24-40,I=(B.c1+1)*24-8,G={x:O,y:K,w:48,h:8,x0:O,x1:I,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};P.push(G),C.push(G)}let T={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:R,oneways:C,surfaces:[],edges:new Map,blocks:v,pipes:w,pits:k,movers:P,cannons:S,flag:N,rng:s,groundY:h(g)};c0(T),f0(T),b0(T),T.steps=x0(T,f),A0(T,s),T.decos=[];for(let B=0;B<
i;B++){if(p(B,g)!==1||p(B,g-1)!==0)continue;let K=s();K<.22?T.decos.push({type:"bush",x:B*24,y:T.groundY}):K<.36?T.decos.push({type:"flower",x:B*24+4,y:T.groundY,ph:Math.floor(s()*60)}):K<.42&&T.decos.
push({type:"tree",x:B*24,y:T.groundY})}return T}o(w0,"buildLevel");var v0={pickGoal(e){let t=this.L,n=this.girl,r=uo(t,e.id),s=[],i=o((h,f,g)=>{let b=null;for(let y of t.surfaces)h>=y.x0-2&&h<=y.x1+2&&y.y>=f&&y.y-f<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let f=i(h.x+6,h.y+16,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:f,x:h.x+6,jump:h.y+16<f.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let f=h.live.filter(b=>b.on).length;if(!f||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let f=i(
h.x+24/2,h.y+24,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"block",ref:h,s:f,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let f=i(h.x+11,h.y+h.h-1,40);if(!f)continue;
let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"item",ref:h,s:f,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let f=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,f/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,y=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let f=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));f>u&&(u=f,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let f=l.y+28,g=At(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&Xe(l,p)){if(!(r.stompable&&l.vy>0&&f<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,y=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!Xe(l,y))&&!!po(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(fp(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(fp(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:po(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?po(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=Qn(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=uo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:po(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let f=Qn(
t,r,s,"jump",h);return f&&f.s&&f.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=uo(t,c.id),e.pathsFrom=c.id);let h=y0(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of f){let y=Qn(t,r,s,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let y=Qn(t,r,s,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=At(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&Xe(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)Xe(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var k0={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=At(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=At(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:At(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;d0(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),Xe(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!Xe(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};Xe(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,Xe(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var E0={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},pl={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:E0,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:E0,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var V2=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],hp=V2.map(e=>[...e].reverse().join("")),Q2=22,ul=12,ml=15,gp=o(([e,t])=>[Q2-1-e,t],"ngM"),bp={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(gp),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(gp),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(gp)},S0=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],X2={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function C0(){return Array.from({length:40},()=>Array(30).fill("."))}o(C0,"ngGrid");function Xn(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(Xn,"ngPut");function si(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&Xn(e,n+l,r+i,s[l])})}o(si,"ngStamp");function xp(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;Xn(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(xp,"ngLine");function ii(e,t,n,r,s,i){
xp(e,t,n,r,s,i),xp(e,t+1,n,r+1,s,i)}o(ii,"ngThick");var fl=o(e=>e*Math.PI/180,"ngRad");function K0(e,t,n,r,s,i){let l=e+Math.sin(fl(n))*s,c=t+Math.cos(fl(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(fl(
d))*i,ey:c+Math.cos(fl(d))*i}}o(K0,"ngLimb");function B0(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(B0,"ngOutline");function hl(e,t,n=()=>!0){let r=C0();t(r),B0(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(hl,"n\
gLayer");var mo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function N0(e){let t=C0(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(R=>{let[C,P]=e.legs[R];return{k:R,...K0(n+(R==="f"?1:-2),i,C,-P,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(R=>R.ey)):-e.lift;i+=c;for(let R of l)R.ky+=c,R.ey+=c;let d=e.lean||0,p=i-2,u=p-S0.length,h=u+1,f=n-ul+d,g=u-hp.length+1+(e.lag||0),b=o(R=>{let C=n+d+(R==="\
f"?mo.dx:-mo.dx),[P,T]=e.arms[R];return{sx:C,...K0(C,h+1,P,T,mo.upper,mo.fore)}},"arm"),y=o((R,C)=>{let P=mo.thick?ii:xp,T=mo.ink||"W";P(R,C.sx,h+1,C.kx,C.ky,T),P(R,C.kx,C.ky,C.ex,C.ey,T),mo.hand&&Xn(
R,C.ex,C.ey+1,"W")},"drawArm"),x=o((R,C,P)=>{let T=Math.round(C.ex),B=Math.round(C.ey)+1;for(let K=-1;K<=(P?2:1);K++)Xn(R,T+K,B,"K");Xn(R,T,B-1,"K"),Xn(R,T+1,B-1,"K")},"shoe"),w=hp.slice(ml),A=w.map(R=>R.
slice(0,ul-1)),k=w.map(R=>".".repeat(ul-1)+R.slice(ul-1));si(t,A,f,g+ml);let v=b("b");hl(t,R=>y(R,v));let E=l[0];hl(t,R=>{ii(R,n-2,i,E.kx,E.ky,"W"),ii(R,E.kx,E.ky,E.ex,E.ey,"W")}),x(t,E,!1),si(t,X2[e.
skirt||"still"],n-6,p),si(t,S0,n-5+d,u);let S=l[1];if(hl(t,R=>{ii(R,n+1,i+1,S.kx,S.ky,"W"),ii(R,S.kx,S.ky,S.ex,S.ey,"W")},(R,C,P)=>!(P==="K"&&C<i+1)),x(t,S,!0),si(t,hp.slice(0,ml),f,g),si(t,k,f,g+ml),
e.blink)for(let[R,C]of bp.open)Xn(t,f+R,g+C,"W");if(e.eyes==="x"){for(let[R,C]of bp.hurtW)Xn(t,f+R,g+C,"W");for(let[R,C]of bp.hurtK)Xn(t,f+R,g+C,"K")}let N=b("f");return hl(t,R=>y(R,N)),B0(t),t.map(R=>R.
join(""))}o(N0,"ngDraw");var Z2=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function R0(){let e={};for(let[t,n]of Object.entries(Z2))e[t]=Array.isArray(n)?n.
map(N0):N0(n);return e}o(R0,"ngFrames");var M0=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],P0=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],T0=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],yp=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],O0=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],I0=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Ap=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],D0=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var G0=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],U0=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],q0=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],z0=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],F0=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],W0=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function _n(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(_n,"canvas");function Jn(e,t){let n=_n(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(Jn,"sprite");function J2(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(J2,"outlined");function Zn(e,t){let n=Jn(e,t);return[n,j0(n)]}o(Zn,"pair");function j0(e){let t=_n(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(j0,"flipped");var _2=R0();function L0(e){let t=pl[e],n=o((i,l)=>{let c=i[0].length+2,d=Jn([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
J2(d,t.girlLine),[d,j0(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(_2).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:G0.map(i=>Zn(i,t.bug)),bugFlat:Zn(U0,t.bug),spiny:q0.map(i=>Zn(i,t.spiny)),blob:z0.map(i=>Zn(i,t.blob)),blobFlat:Zn(F0,t.blob),bat:W0.map(i=>Zn(i,t.bat)),bullet:Zn(P0,t.bullet),cannon:Zn(
O0,t.cannon),coin:M0.map(i=>Jn(i,t.coin)),coinHud:Jn(I0,t.coin),wing:Zn(T0,t.wing),heart:Jn(Ap,{K:t.hud[0],R:t.hud[2]}),heartOff:Jn(Ap,{K:t.hud[0],R:t.hud[4]}),spark:D0.map(i=>Jn(i,{W:t.spark})),q:Jn(
yp,{K:t.block[3]}),qHi:Jn(yp,{K:t.block[2]})}}o(L0,"makeSprites");var $2={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},eE={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},ai=new Map;function H0(e,t){return ai.has(e)||(ai.size>300&&ai.clear(),ai.set(e,t())),
ai.get(e)}o(H0,"remember");function gl(e,t){return H0(`t|${e}|${t}`,()=>{let n=_n(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{($2[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(gl,"pixelText");function Y0(e,t){return H0(`s|${e}|${t}`,()=>{let n=_n(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=eE[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(Y0,"smal\
lText");function V0(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=gl("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=gl("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=gl("DEMO PLAY",n.hud[3]),u=gl("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<h-8&&t.drawImage(d,f,s+2),r>420&&
l+14+u.width<f-12&&t.drawImage(u,l+14,s+2)}o(V0,"drawHud");var tE=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),Q0={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=pl[e],this.spr=L0(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=_n(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=_n(n,r),i=s.getContext("2d");{let h=t.sky.length,f=i.createImageData(n,r),g=t.sky.map(tE);for(let b=0;b<
r;b++){let y=b/r*h,x=Math.min(h-1,Math.floor(y)),w=y-x;for(let A=0;A<n;A++){let k=x;x<h-1&&w>.78&&(k=(A+b)%2===0?x+1:x),x<h-1&&w>.9&&(k=x+1-((A+b*3)%4===0?1:0));let v=(b*n+A)*4,E=g[k];f.data[v]=E[0],f.
data[v+1]=E[1],f.data[v+2]=E[2],f.data[v+3]=255}}if(i.putImageData(f,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let y=b/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,b,1,1);if(t.moon){let b=Math.round(
n*.84),y=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let w=-9;w<=9;w++)w*w+x*x<=81&&(w+4)**2+(x-2)**2>40&&i.fillRect(b+w,y+x,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let f=0;f<h;f++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((h,f,g,b,y,x)=>{i.fillStyle=x;for(let w=0;w<n;w++){let A=Math.round(f+h*(.5+.5*Math.sin(w*g+y))+h*.35*Math.sin(w*b+y*2));i.fillRect(w,l-A,1,A)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=_n(n,r),p=d.getContext("2d"),u=o(h=>h===1||h===2||h===3||h===4||h===6||h===7||
h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<e.rows;h++)for(let f=0;f<e.cols;f++){let g=e.at(f,h),b=f*24,y=e.oy+h*24;g===1?this.drawGround(p,b,y,!u(
e.at(f,h-1)),e.at(f-1,h)===0,e.at(f+1,h)===0):g===2?this.drawDirt(p,b,y,e.at(f-1,h)===0,e.at(f+1,h)===0,h<e.gTop&&e.at(f,h+1)===0):g===3?this.drawBrick(p,b,y):g===5?this.drawLedge(p,b,y,e.at(f-1,h)!==
5,e.at(f+1,h)!==5):g===8&&this.drawStone(p,b,y)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(Y0(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||V0(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var li=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=ll(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=w0(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=uo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(At(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(li.prototype,v0,k0,Q0);var X0={id:"platformer",css:[l0],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=u0({host:e,canvasEl:r,
makeWorld:o(i=>new li(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var bl=[X0];var Z0=`
@container (max-width: 1000px) {
  .cs-empty { grid-template-columns: 1fr; }
  .cs-empty > .cs-art { display: none; }
}
/* Below 560px the player bar's buttons keep only their icons: each has a tooltip and an aria-label. */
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
  .cs-page-head { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .cs-lem .run, .cs-reload .dot { animation: none !important; }
  .cs-cart { transition: none; }
}
`;var J0=`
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
`;var _0=`
@media (prefers-reduced-motion:no-preference) {
  .cs-page[data-first-run-handoff] .cs-b-new { animation:cs-first-game-enter .65s ease-out both }
  @keyframes cs-first-game-enter { from {opacity:0} to {opacity:1} }
}

.cs-refresh { border:0; background:transparent; color:var(--ui-text-secondary); cursor:pointer; padding:4px; }
.cs-top { align-items: center; background: var(--ui-bg-editor); border-bottom: 1px solid var(--ui-stroke-tertiary); display: grid; gap: 24px; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\
 padding: 14px clamp(16px, 3.5cqi, 64px); position: sticky; top: 0; z-index: 10; }
.cs-brand { all: unset; color: var(--ui-text-primary); cursor: pointer; font: 700 18px/.9 ${ut}; letter-spacing: .04em; text-transform: uppercase; white-space: nowrap; }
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
.cs-seg .live { background: var(--ui-green); border-radius: 50%; box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 25%, transparent); height: 6px; width: 6px; }
.cs-seg button[aria-current] .live { background: var(--ui-bg-editor); box-shadow: none; }
.cs-top-start { align-items: center; display: flex; min-width: 0; }
.cs-top-end { display: flex; justify-content: flex-end; justify-self: end; }
.cs-pad { display: flex; flex: 1; flex-direction: column; gap: 28px; isolation: isolate; padding: 26px clamp(16px, 3.5cqi, 64px) 36px; position: relative; }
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
.cs-tabs { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 4px; margin-top: -10px; }
.cs-tabs button { appearance: none; background: none; border: 0; border-bottom: 2px solid transparent; color: var(--ui-text-tertiary); cursor: pointer; font: 700 10.5px/1 ${_}; letter-spacing: .12em; \
padding: 8px 12px; text-transform: uppercase; }
.cs-tabs button:hover { color: var(--ui-text-primary); }
.cs-tabs button.on { border-bottom-color: var(--ui-accent); color: var(--ui-text-primary); }
.cs-tabs button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-tab-body { display: contents; }
`;var $0=`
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
.cs-upd-steps li > :first-child { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: block; height: 13px; width: 13px; }
.cs-upd-steps li[data-state=done] { color: var(--ui-text-secondary); }
.cs-upd-steps li[data-state=done] > :first-child { color: var(--ui-green); }
.cs-upd-steps li[data-state=now] { color: var(--ui-text-primary); font-weight: 600; }
.cs-upd-pre { background: var(--ui-bg-quaternary); font: 11.5px/1.5 ${_}; margin: 0; max-height: 160px; overflow: auto; padding: 8px 10px; white-space: pre-wrap; }
`;var ey="";function nE(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[rl,_0,$0,J0,...bl.flatMap(n=>n.css??[]),...e.flatMap(t),Z0].join("")}o(nE,"composeStyles");function ty(e){
ey=nE(e)}o(ty,"installPageStyles");function xl(){return a("style",{children:ey})}o(xl,"PageStyle");var ny=ye(!0),$n=ye(0),ci=ye({}),yl=ye({}),cs=new Map,wp=new Set,vp=o(e=>`side:${e}`,"sideSurface"),ry=o(e=>`${j}.emulator.${e}`,"sideKey");var Al=o((e,t)=>yl.set({...yl.get(),[e]:t}),"wait");function wl(e,t){if(!t||typeof D.openWorkspace!="function")return!1;let n=ry(t.id),r=vp(t.id),s=document.documentElement.dataset.shell==="portal";s?
Al(t.id,!0):Vt(r);try{let i=D.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(z,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(oE,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{cs.delete(t.id),Al(t.id,!1),kn(r)},"onClose")});return cs.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Al(t.id,!1),kn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(wl,"openSideEmulator");function rE(e){let[t,n]=M(typeof ResizeObserver!=
"function");return U(()=>{if(typeof ResizeObserver!="function")return;let r=new ResizeObserver(([s])=>n(s.contentRect.width>0));return r.observe(e.current),()=>r.disconnect()},[]),t}o(rE,"useOnScreen");
function oE({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===ht,i=vp(r),l=oe(Yt),c=oe($n),[d]=M(()=>typeof D.paneVisibility=="function"?D.paneVisibility(n):ny),p=F(null),u=rE(p),h=oe(d)!==!1&&u,f=!!oe(
yl)[r],g=l===i,b=g&&h&&!s;U(()=>{h&&(f||l===null)&&(Al(r,!1),Vt(i))},[l,h,f]),U(()=>()=>kn(i),[]);let y=Ae({queryKey:[j,"gameBuildStatus","side",r],queryFn:o(()=>sl(zt,r),"queryFn"),enabled:b,refetchInterval:b?
5e3:!1,staleTime:2e3,retry:!1}),x=F({checking:b,tick:c}),w=y.data?.code==="NO_GAME";U(()=>No("games.removed",H=>H?.id===r&&void y.refetch?.()),[r]),U(()=>{w&&!y.isError&&!y.isFetching&&cs.get(r)?.()},
[w,y.isError,y.isFetching]),U(()=>{let H=x.current;x.current={checking:b,tick:c},b&&(!H.checking||c!==H.tick)&&y.refetch?.({cancelRefetch:H.checking})},[b,c]);let A=s?Si:y.data?.game??(y.data?.code===
"NO_GAME"?{id:r,title:t.title}:t),[k,v]=M(0),[E,S]=M(null),[N,R]=M(!1),C=oe(ci)[r]??null,P=F(C?.seq??0),[T,B]=M(null);U(()=>{let H=C?.seq??0;H!==P.current&&(P.current=H,S(null),v(J=>J+1))},[C?.seq]);let K=C?.
note&&T!==C.seq?C.note:null,O=Yo({scope:"side",id:r,reload:k,game:y.data?.game,queryFn:o(async()=>(await Bt(Ur,{id:r},3e4)).data,"queryFn"),enabled:g}),I=F(null),G=F(null),L=y.isError?null:jo(y.data?.
game,O.data),V=!!(g&&L&&E!==L),Z=g&&O.data?.url?`${r}:${k}:${O.data.url}`:null,Y=ar({ctx:e,frameKey:Z,frameRef:I,onAnnotate:o(H=>Sa(e,A,H),"onAnnotate"),scopeRef:p,visible:g&&h}),ge=!!y.data?.device?.
hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulator",ref:p,children:[a(xl,{},"style"),...g?[a(il,{capturesOpen:N,ctx:e,focused:Y.focused,game:A,hardwareOn:ge,onAsk:o(()=>Ka(
e,A,Y.snap),"onAsk"),onFull:o(()=>{G.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onToggleCaptures:o(()=>R(H=>!H),"onToggleCaptures"),player:O},"bar"),K?m("div",{className:"cs-side-note",
role:"note",children:[a(z,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:K}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>B(C.seq),"onCl\
ick"),title:"Dismiss",type:"button",children:a(z,{name:"close",size:12})})]},"note"):null,a(br,{game:A,onRefresh:o(()=>v(H=>H+1),"onRefresh"),player:O,refreshing:O.isFetching},"notice"),a(xr,{ctx:e,frameKey:Z,
frameRef:I,game:A,player:O,ready:Y.frame.ready,stageRef:G,visible:!0,over:a(al,{game:A,onLater:o(()=>S(L),"onLater"),onReload:o(()=>v(H=>H+1),"onReload"),rebuilt:V},"over")},"player")]:[a(Lo,{onBring:o(
()=>Vt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(oE,"SideEmulator");function oy({ctx:e,game:t,canMovePlayer:n}){let r=typeof D.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(q,{onClick:o(()=>{n()&&wl(e,t)&&document.documentElement.dataset.shell==="portal"&&D.navigate("/")},"onClick"),
size:"sm",variant:"ghost",children:[a(z,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(oy,"SideEmulatorRow");function sE(e){let t=e?.name==="tool_call"?Ft(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==ks||e.error)return null;let n=rn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(sE,"presentedGame");function sy(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
wp.has(p))return!1;wp.add(p);let u=ci.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let f={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return ci.set(
{...u,[t]:f}),Dn("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),$n.set($n.get()+1),i||bc()===t?!1:wl(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(sy,"presentGame");
function iy(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;if(!t)return;let n=performance.now(),r=null,s=null;t("tool.complete",i=>{let l=i?.payload;if(!l||
i.replayed)return;let d=(l.name==="tool_call"?Ft(l.tool_id??null,"tool_call",l.args)[0]:null)?.name??l.name;if(Em.has(d))$n.set($n.get()+1);else if(d===ks){let p=sE(l);p&&sy(e,p,{fromBuild:p.buildConversation===
!0||Ns(i.session_id),sessionId:i.session_id})}}),t("message.complete",i=>{if(i?.replayed)return;s?.();let l=o(async()=>{$n.set($n.get()+1);let d,p=r;try{d=(await Bt(Ci,{since:p??0})).data}catch{return}
if(!d?.ok)return;Number.isFinite(d.now)&&(r=Math.max(r??0,d.now-1));let u=p??(Number.isFinite(d.now)?d.now-(performance.now()-n)/1e3-5:0),h=Array.isArray(d.presentations)?d.presentations:[],f=new Map;
for(let g of h)g&&typeof g.gameId=="string"&&g.thisProfile!==!1&&g.t>u&&f.set(g.gameId,g);for(let g of f.values()){let b=g.buildConversation===!0||Ns(g.sessionId)||Ns(g.conversationId);sy(e,{gameId:g.
gameId,title:g.title,note:g.note,presentedAt:g.t},{fromBuild:b,fromHistory:!0,sessionId:g.sessionId,conversationId:g.conversationId})}},"run"),c=e.setTimeout?.(()=>{l()},600);s=typeof c=="function"?c:
null}),e.onDispose?.(()=>{for(let i of[...cs.values()])try{i()}catch{}})}o(iy,"watchBuilds");function ay({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=qe(Ho);return[a(il,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(br,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(ay,"Emulator");function ly({shell:e}){let{player:t}=e;return a(al,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(ly,"EmulatorOverPlayer");var cy=`
.cs-rp-over { bottom: 0; display: flex; flex-direction: column; left: 0; position: absolute; right: 0; z-index: 2; }
.cs-reload { align-items: center; animation: cs-watch-in .2s ease-out; background: var(--ui-bg-secondary); box-shadow: 0 -1px 0 var(--ui-stroke-tertiary); color: var(--ui-text-primary); display: flex;\
 flex-wrap: wrap; gap: 12px; padding: 10px clamp(12px, 2cqi, 32px); }
.cs-reload .dot { animation: cs-pulse 1.2s ease-in-out infinite; background: var(--ui-accent); flex: none; height: 8px; width: 8px; }
@keyframes cs-pulse { 50% { opacity: .3; } }
.cs-rp-bar { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; gap: 6px; padding: 8px clamp(12px, 2cqi, 32px); }
.cs-rp-focus { align-items: center; color: var(--ui-text-quaternary); display: inline-flex; font: 700 9.5px ${_}; gap: 6px; letter-spacing: .1em; padding: 0 8px; text-transform: uppercase; }
.cs-rp-focus i { background: var(--ui-text-quaternary); border-radius: 50%; height: 7px; width: 7px; }
.cs-rp-focus.on { color: var(--ui-green); }
.cs-rp-focus.on i { background: var(--ui-green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 25%, transparent); }
.cs-rp-caps { animation: cs-watch-in .2s ease-out; background: var(--ui-bg-quaternary); border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 12px; overflow-x: auto; padding: 12px cl\
amp(12px, 2cqi, 32px); }
.cs-rp-caps figure { display: flex; flex: none; flex-direction: column; gap: 4px; margin: 0; }
.cs-rp-caps img, .cs-rp-caps video { aspect-ratio: auto 10 / 9; background: var(--ui-bg-tertiary); height: 120px; image-rendering: pixelated; }
.cs-rp-caps figcaption { color: var(--ui-text-tertiary); font: 10px ${_}; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
`;function iE({shell:e,canMovePlayer:t}){return a(oy,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(iE,"BelowPlayer");function aE({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(aE,"EmulatorBadge");var dy={id:"emulator",label:"Emulator",Page:ay,Badge:aE,pad:"flush",BelowPlayer:iE,OverPlayer:ly,css:[cy],register:iy,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var pi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Mr=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function fo(e){if(!Mr(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(fo,"d\
uration");var ui=o(e=>Mr(e)?`$${e.toFixed(2)}`:"—","usd"),it=o(e=>Mr(e)?e.toLocaleString("en-US"):"—","count");function vl(e){return Mr(e)?e<1e4?it(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(vl,"compact");function wt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(wt,"batchTitle");var Cn=o(e=>Mr(e.started)?new Date(e.started*1e3).toLocaleString("en-US",{month:"short",day:"numer\
ic",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Rt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:fo},{key:"cost",label:"Cost",of:o(e=>e.result?.cost?.usd,"of"),show:ui},{key:"\
tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:it},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:it},{key:"builds",label:"Builds",of:o(e=>e.result?.builds,
"of"),show:it}],di=o((e,t)=>Mr(e.of(t))?e.of(t):null,"reported"),kp=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),kl=o(e=>kp(e)===0,"isRanked");function Ep(e,t){let n=t.filter(
r=>kl(r)&&di(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(Ep,"best");function py(e,t,n){let r=Math.max(0,...n.map(i=>di(e,i)??0)),s=di(e,t);return s===null||r===0?0:s/r}o(py,
"share");function uy(e,t,n){let r=o(s=>di(t,s),"value");return[...e].sort((s,i)=>kp(s)-kp(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(uy,"boardOrder");var my=o((e,t)=>e.state==="runnin\
g"?{...e,result:{...e.live,seconds:Mr(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function fy(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),n=o(r=>t.length&&t.every(s=>di(
r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Rt[0]),usd:n(Rt[1])}}o(fy,"totals");var lE=[{label:"Fastest",metric:Rt[0]},{label:"\
Cheapest to finish",metric:Rt[1]},{label:"Fewest mistakes",metric:Rt[3]}],hy=o(e=>lE.map(({label:t,metric:n})=>({label:t,run:Ep(n,e),metric:n})).filter(t=>t.run).map(({label:t,run:n,metric:r})=>({label:t,
run:n,value:r.show(r.of(n))})),"verdicts");function gy(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Mr(s)?s:0));return[...t.entries()].sort(
(n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(gy,"toolRows");function Sp(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?pi.stopped:
`${t} of ${e.runs.length} finished`}}o(Sp,"batchState");function El({batch:e}){let{state:t,told:n}=Sp(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(El,"BatchState");function Kp({target:e,store:t,batch:n,folder:r,enabled:s}){let i=Ae({enabled:s,queryKey:[j,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(xu,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(Kp,"useCover");function Sl(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>Qe(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Sl,"run\
Labels");function ds({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=Kp({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Nn,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?pi[r.state]:"No game"})}o(ds,"RunCart");function ps({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(Tt,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(ps,"RunName");var Kl=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:pi[e.state]??e.state}),"RunState");function Nl({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=Kp({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=Qe(r.model);return a(
Nn,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(Nl,"StripCart");function by({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=Zo(),d=wt(n),p=Cn(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(Nl,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(El,{batch:n})]})}o(by,"BatchRow");function Mt({call:e,store:t,reread:n}){let[r,s]=M(!1),[i,l]=M(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Mt,"useStoreChange");function Cl({target:e,store:t,reread:n,onDeleted:r}){let s=Mt({call:e.call,store:t,reread:n}),[i,l]=M(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(gu,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(St,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?m(Kt,{children:[a(ct,{children:a(dt,{children:`Delete ${i.title}?`})}),a(Nt,{children:[a(q,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(q,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(Cl,"useDeleteBatches");var cE=8;function xy({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=M(null),u=(d??[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),h=o(y=>p(u.includes(
y)?u.filter(x=>x!==y):[...u,y]),"tick"),f=Cl({target:e,store:t,reread:n,onDeleted:o(y=>{p(x=>x?.filter(w=>!y.includes(w))??null),c(y)},"onDeleted")}),g=o(()=>{let y=u.length===1?r.find(x=>x.id===u[0]):
null;f.ask(u,y?wt(y):`${u.length} batches`)},"askDelete"),b=d?[a(q,{disabled:f.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(q,{disabled:u.
length<2||u.length>cE,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(q,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(q,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[a(q,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(by,{batch:y,onOpen:o(()=>i(y.id),"onOpen"),onTick:d?()=>h(y.id):null,store:t,target:e,ticked:u.includes(y.id)},y.id))}),f.dialog]})}o(
xy,"AllBatches");var dE=5,yy=212,pE=40,uE=6,mE=o(e=>Math.max(0,Math.min(uE,Math.floor((e+pE)/yy)-1)),"stacksThatFit");function fE({target:e,store:t,batch:n,onOpen:r}){let[s,i]=Zo(),l=wt(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,dE).map(c=>a(Nl,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${Cn(n)}, ${Sp(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(El,{batch:n})]})]})}o(fE,"BatchStack");function Ay({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=F(null),[l,c]=M(5*yy);return U(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure"),u=new ResizeObserver(
p);return u.observe(d),p(),()=>u.disconnect()},[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,mE(l)).map(d=>a(fE,{batch:d,onOpen:o(()=>r(d.id),
"onOpen"),store:t,target:e},d.id)),m("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-til\
e",children:n.length}),a("b",{children:"All batches"})]},"all")]})}o(Ay,"BatchShelf");var Np="benchmark",hE=2e4,gE=3e3,wy=o(()=>Vt(Np),"takePlayer"),mi=o(({onClick:e})=>m(q,{onClick:e,size:"sm",variant:"default",children:[a(z,{name:"play",size:14}),"Play"]}),"PlayButton");function vy({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=oe(Yt)===Np,[d,p]=M(0),[u,h]=M(null),f=F(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};U(()=>()=>kn(Np),[]),
U(()=>{c||l()},[c]);let[b,y]=M({attempt:-1}),x=b.attempt===d?b:{isFetching:!0};U(()=>{let N=c;return N&&t.call(ku,{store:n,batch:r.id,run:s.folder}).then(R=>({data:R?.ok?R:{error:R?.error||"This game \
could not be played."}}),R=>({isError:!0,error:R})).then(R=>N&&y({attempt:d,...R})),()=>{N=!1}},[d,c]);let w=c&&x.data?.url?`${d}:${x.data.url}`:null,k=ar({ctx:e,frameKey:w,frameRef:f,visible:c}).frame.
ready,v=o(()=>p(N=>N+1),"again"),E=F({heard:!1,wait:null});U(()=>{let N=E.current={heard:!1,wait:null},R=o(C=>{f.current&&C.source===f.current.contentWindow&&C.data?.cs===$t.LISTENING&&(N.heard=!0)},"\
listen");return window.addEventListener("message",R),()=>{window.removeEventListener("message",R),clearTimeout(N.wait)}},[w]);let S=o(()=>{let N=E.current,R=o(()=>{N.heard||h(w),N.heard=!1},"judge");clearTimeout(
N.wait),N.heard?R():N.wait=setTimeout(R,gE)},"onLoad");return U(()=>{if(!w||k)return;let N=setTimeout(()=>h(w),hE);return()=>clearTimeout(N)},[w,k]),m("div",{className:"cs-bm-play",children:[m("div",{
className:"cs-bm-top",children:[a(q,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(br,{game:g,onRefresh:v,player:x,refreshing:x.
isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not start"}),a(mi,{onClick:v})]})}):
a(xr,{ctx:e,frameKey:w,frameRef:f,game:g,onLoad:S,player:x,ready:k,visible:!0})]})}o(vy,"PlayView");var bE=[1,2,3,4,5];function Bl({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Mt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(Ku,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:bE.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(Bl,"Stars");var ky=o(e=>e.stopPropagation(),"keep"),xE={key:"time",down:!1};function yE({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(py(e,t,n)*100)}%`}})})]})}o(yE,"Measure");function AE({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Rt.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(z,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(AE,"Head");function wE({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:ky,role:"cell",children:!i&&r.result?a(Bl,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:ky,role:"cell",children:r.game?.playable?a(mi,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(wE,"After");function Ey({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=xE,onSort:p,onRun:u,onPlay:h,refresh:f,reread:g}){let b=Rt.
find(A=>A.key===d.key),y=c?r:uy(r,b,d.down),x=new Map(Rt.map(A=>[A.key,c?null:Ep(A,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(AE,{onSort:o(A=>p({key:A,down:d.key===A&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((A,k)=>m("div",{className:"cs-bm-row","data-state":A.state,onClick:o(()=>u(A.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&kl(A)?k+1:""}),a("span",{role:"cell",children:a(ds,{batch:n.id,label:s.get(A.folder),run:A,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(ps,{catalog:i,label:s.
get(A.folder),marks:l,run:A}),a(Kl,{run:A})]}),...Rt.map(v=>a(yE,{metric:v,off:!c&&!kl(A),run:A,runs:r,top:x.get(v.key)===A},v.key)),a(wE,{batch:n,label:s.get(A.folder),onPlay:h,refresh:f,reread:g,run:A,
running:c,store:t,target:e})]},A.folder))]})}o(Ey,"Board");var Sy="Other",Ky=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],vE=o(e=>Ky.find(([,t])=>t.test(e))?.[0]??Sy,"kindOf"),kE=o(e=>e.reduce((t,n)=>t+n,0),"total");function Ny(e){let t=gy(e);return[...Ky.map(([n])=>n),Sy].map(n=>({name:n,tools:t.
filter(r=>vE(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>kE(n.tools.map(i=>i.counts[s])))}))}o(Ny,"toolKinds");var EE=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function SE({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(z,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:EE(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(SE,"kindRows");function Cy({runs:e,labels:t,open:n=[],onOpen:r}){let s=Ny(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>SE({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Cy,"ToolTable");function KE({target:e,store:t,batch:n,labels:r,onRun:s}){let i=hy(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(ds,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(KE,"Verdicts");
function NE({batch:e,runs:t}){let n=fy(t),r=e.effort?An.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",fo(n.seconds)],["Cost",
ui(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(NE,"Asked");async function CE(e,t){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let r=await e.os?.writeClipboard?.(t).catch(()=>!1);D.notify({kind:"info",message:r?"The export is on the c\
omputer running Hermes. Its path is copied.":t})}}o(CE,"reveal");function By({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:f,onRun:g,
refresh:b,reread:y,again:x}){let w=Mt({call:t.call,store:n,reread:y}),A=Cl({target:t,store:n,reread:y,onDeleted:h}),k=w.busy||A.busy,v=w.problem||A.problem,E=r.state==="running",S=Ht(E),{runs:N}=r,R=N.
filter(K=>!["waiting","running"].includes(K.state)).length,C=E?N.map(K=>my(K,S)):N,P=o(async()=>{await w.ask(Cu,{batch:r.id}),b()},"stop"),T=o(async()=>{let K=await w.ask(yu,{batch:r.id});K&&await CE(
e,K.path)},"exportBatch"),B=o(async()=>{let K=await w.ask(Ni,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:N.map(({provider:O,model:I})=>({
provider:O,model:I})),effort:r.effort,turns:r.turns});K?x.started(K.batch):b()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-lead",children:[m("div",{className:"\
cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(q,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:wt(r)}),a("span",{className:"\
cs-bm-note",children:Cn(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:E?`Running · ${Math.min(R+1,N.length)} of ${N.length}`:r.state}),
E?a(q,{disabled:k,onClick:P,size:"sm",variant:"outline",children:"Stop"}):null,E?null:a(q,{disabled:k,onClick:T,size:"sm",variant:"outline",children:"Export"}),E?null:a(q,{disabled:k,onClick:o(()=>A.ask(
[r.id],wt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),E?null:a(q,{disabled:k||x.off,onClick:B,size:"sm",variant:"default",children:"Run again"})]})]}),a(NE,{batch:r,runs:C})]}),v?a(
"p",{className:"cs-bm-note",role:"alert",children:v}):null,E?null:a(KE,{batch:r,labels:s,onRun:g,store:n,target:t}),a(Ey,{batch:r,catalog:i,labels:s,marks:l,onPlay:f,onRun:g,onSort:o(K=>p({sort:K}),"o\
nSort"),refresh:b,reread:y,running:E,runs:C,sort:c.sort,store:n,target:t}),E?null:a(Cy,{labels:s,onOpen:o(K=>p({open:K}),"onOpen"),open:c.open,runs:N}),A.dialog]})}o(By,"BatchView");var BE="custom";function Rl(e){let t=Ae({...Is(Pe(),[j,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return le(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==BE&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Rl,"useCatalog");var My=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Py=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function RE(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=t.get(s)??{key:s,run:{...r,folder:s},all:[]};i.all.push(r),t.set(s,i)}return[...t.values()].map(({key:n,run:r,all:s})=>{let i=s.filter(l=>l.state==="finished"&&l.game?.
made);return{key:n,run:r,runs:s.length,finished:s.filter(l=>l.state==="finished").length,values:Object.fromEntries(Rt.map(l=>[l.key,My(i.map(l.of).filter(Py))])),rating:My(s.map(l=>l.rating).filter(Py))}})}
o(RE,"modelRows");var ME=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");function Ty({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=Ae(
{queryKey:[j,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(bu,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,retry:1}),c=l.data?.ok?l.data.batches:null,d=le(()=>RE(c??[]),[c]),p=le(()=>Sl(
d.map(f=>f.run),r),[d,r]),u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(q,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"\
cs-bm-batch",children:[h,a("ul",{className:"cs-bm-compared",children:c.map(f=>m("li",{children:[a("b",{children:wt(f)}),a("span",{className:"cs-bm-note",children:Cn(f)})]},f.id))}),a("div",{className:"\
cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),...Rt.map(f=>a("th",{scope:"\
col",children:f.label},f.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(f=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"cs-bm-run-col",children:a(
ps,{catalog:r,label:p.get(f.key),marks:s,run:f.run})})}),a("td",{children:`${it(f.finished)} of ${it(f.runs)}`}),...Rt.map(g=>a("td",{className:ME(d,g.key)===f?"best":"",children:f.values[g.key]===null?
"—":g.show(f.values[g.key])},g.key)),a("td",{children:f.rating===null?"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Ge,
{quiet:!0,children:"Reading the batches…"},"wait")]}o(Ty,"CompareView");var PE=[],Oy=o((e,t)=>e.map((n,r)=>a(Lt,{featuredPaths:PE,item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Iy({items:e,running:t}){let n=Ln(e);return n.flatMap((r,s)=>{let i=Qr(r,null),
l=t&&s===n.length-1;return[...Oy(i.intro,`i${r.key}`),i.entries.length||l?a(Qs,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.
end?.status??null},`w${r.key}`):null,...Oy(i.outro,`o${r.key}`)]})}o(Iy,"SimpleChat");var TE=6,OE=600,IE=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Cp=o(e=>e<10?`${e.toFixed(1)} s`:fo(e),"stepSeconds");function DE(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(DE,"sentCode");function GE(e){let t=rn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(GE,"returnedCode");function UE(e){let t=e.split(IE);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(UE,"colored");function Dy({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=M(!1),c=e.split(`
`,TE).join(`
`).slice(0,OE),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?UE(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Dy,"Clamped");var Gy=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Uy=or(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=M(null),h=p??{args:t,returned:n},f=DE(e,h.args),g=le(()=>typeof h.returned=="string"&&h.returned?GE(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let y=await s();return u(y),!!y}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(_o,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Cp(d)}`}):null,g?a("span",{children:`returned ${vl(r??n.length)} characters`}):null]}),a(Gy,
{label:"Sent",children:f?a(Dy,{code:f,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Gy,{label:"Returned",children:a(Dy,{bad:l==="failed",code:g,more:b})}):null]})});var qE=[];function zE(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(eo,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(Xr,{assets:qE,named:!0,tool:e}),a(Uy,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(zE,"stepView");function FE(e){return a(eo,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Cp(e.took)}`}):null]})},`call${e.number}`)}o(FE,"callView");function WE(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>zE(s,n,r)):e.kind==="call"?FE(e):e.kind==="thought"||e.
kind==="assistant"?a(eo,{at:e.at,since:n,children:a(Ga,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(WE,"itemView");function qy({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>WE(s,i,n,r))})})}o(qy,"TechnicalChat");var jE=2e3,LE=200,HE=32e3,YE=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function VE(e){let{message:t,notLoaded:n}=ce(e);return n||e?.code===4007||YE.test(t.trim())}o(VE,"ref\
used");function QE(e,t,n){let[r,s]=M([]),[i,l]=M(!1),c=F(e.call),d=F({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,U(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,f=0,g=o(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:LE,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=y?.rows??[];p.rows=y?.reset?[...x]:[...p.rows,...x],p.cursor=y?.next_cursor??p.cursor,s(p.rows),f=0,b=!x.length||!y?.next_cursor}}catch(y){
if(u)return;if(VE(y)){l(!0);return}f+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(jE*2**f,HE)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(QE,"useChatRows");var zy=[["s\
imple","Simple"],["technical","Technical"]],XE=zy.map(([e])=>e);function Fy({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=QE(e,t,n),d=le(()=>zn(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=M("simple"),f=F(null),g=F(!0);return he(()=>{g.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:zy.map(([b,y],x)=>a("button",{...zs(XE,u,x,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:f,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Iy,{items:d,running:n}):a(qy,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Fy,"LiveChat");async function ZE(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Yl,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(ZE,"readStored");function Wy({target:e,store:t,batch:n,run:r}){
let s=F(e.call);s.current=e.call;let i=le(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=Ae({enabled:!!(r.result&&r.watch),queryKey:[j,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>ZE(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=le(()=>c?zn(c.messages,!1,null,!0,!0):null,[c]),p=we(async u=>{let h=await s.current(Yl,{...i,call:u.call}).catch(()=>null),
f=h?.ok?h.call:null;return f&&{args:Ft(u.call.replace(/^-?\d+:/,""),f.name,f.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:f.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Wy,"useStoredChat");function JE(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(JE,"clockAt");var _E=o(e=>_e({name:e})[1],"words");function jy({target:e,store:t,batch:n,run:r}){let s=Ae({enabled:!!r.result,queryKey:[j,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(Mu,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(jy,"useTimeline");function Ly({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:JE(t.at)}),a("span",{children:_E(t.tool)}),t.calls>1?a("small",{children:`×${it(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${it(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${it(e.more)} more`}):null]}):null}o(Ly,"Timeline");var $E=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Hy=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),it(n)]),"byUse"),us=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Bp({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(Bp,"List");function eS({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(us,{label:"Time",value:fo(t)}),a(us,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:ui(e.cost?.usd)}),a(us,{label:"Model calls",value:it(e.calls)}),a(us,{label:"Tool calls",value:it(e.tool_calls)}),a(us,{bad:e.tool_errors>0,label:"Mistakes",value:it(e.tool_errors)}),a(us,
{label:"Builds",value:it(e.builds)})]})}o(eS,"Facts");function Yy({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,reread:u}){let h=Pe(),f=Mt({call:e.call,store:t,
reread:u}),g=jy({target:e,store:t,batch:n.id,run:r}),b=Wy({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",w=y??r.live,A=Ht(x),k=o(async()=>{await f.ask(Au,{batch:n.id,run:r.folder})&&
(h.invalidateQueries({queryKey:[j,"games"]}),p())},"keep"),v=y?y.seconds:typeof r.started=="number"?Math.max(0,A/1e3-r.started):null,E=Hy(w?.tools),S=Hy(g?.errors),N=a(Ly,{data:g}),R=[r.game?.playable?
a(mi,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(q,{disabled:f.busy||r.kept,onClick:k,size:"sm",variant:"outline",children:r.kept?"In your games":"Keep"},"keep"):null,r.chat?
a(q,{onClick:o(()=>bn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"cs-bm-one",children:[a("div",{className:"cs-bm-top",
children:a(q,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${wt(n)} · ${Cn(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(ds,{batch:n.id,label:s,run:r,store:t,target:e}),m("div",{className:"\
cs-bm-who",children:[a(ps,{catalog:i,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(Kl,{run:r}),y?a(Bl,{batch:n.id,label:s,refresh:p,reread:u,
run:r,store:t,target:e}):null]}),R.length?a("div",{className:"cs-bm-bar",children:R}):null,f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.problem}):null]}),w?a(eS,{numbers:w,seconds:v}):
null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(Fy,{fallback:N,prompt:n.prompt?.text??null,running:x,session:r.
watch,stored:b,target:e}):N,m("aside",{className:"cs-bm-side",children:[w?a(Bp,{label:"Tokens",rows:$E.map(([C,P])=>[C,vl(w.tokens?.[P])])}):null,E.length?a(Bp,{label:"Tools",rows:E}):null,S.length?a(
Bp,{label:"Mistakes",rows:S}):null]})]})]})}o(Yy,"RunView");var tS=600,nS=new Set(["STORE_CHANGED","FLAG_OFF"]),fi={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Vy=o(e=>Object.keys(fi).find(t=>fi[t].fields.includes(e)),"groupOf"),rS={prompt:null,text:"",models:[],
effort:"high"},Rp=new Map;function oS(e,t){let n=new Set,r=new Set,s={...rS,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,f=0,g=0,b=0,y=0,x=null,w=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(E=>E())},"show"),A=o(E=>{let S=JSON.stringify(s.models);for(let[N,{fields:R}]of Object.entries(fi))r.has(N)||(s={...s,...Object.fromEntries(R.filter(C=>C in E).
map(C=>[C,E[C]]))});g+=JSON.stringify(s.models)===S?0:1},"refresh");async function k(){if(u){h=!0;return}if(p||!c||!r.size)return;let E=[...r],S=Object.fromEntries(E.flatMap(C=>fi[C].fields.map(P=>[P,
s[P]]))),N=[];r.clear(),u=!0,h=!1;try{let C=await c(Ru,{store:e,...S});if(C?.ok){i=null,N=E.filter(T=>!fi[T].kept(C.setup,S));let P=g;A(Object.fromEntries(Object.entries(C.setup).filter(([T])=>!E.includes(
Vy(T))))),b=g===P?b:Date.now()}else N=E,nS.has(C?.code)?(p=!0,d()):i=C?.error||"The benchmark could not be saved.";w()}catch{N=E}finally{u=!1,y=Date.now()}let R=r.size>0||h;N.forEach(C=>r.add(C)),R&&k()}
o(k,"send");let v=o(()=>{clearTimeout(x),x=setTimeout(()=>{k()},tS)},"later");return{get:o(()=>l,"get"),listen:o(E=>(n.add(E),()=>n.delete(E)),"listen"),change:o(E=>{f+="prompt"in E?1:0,Object.keys(E).
forEach(S=>r.add(Vy(S))),s={...s,...E},w(),v()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(x),k()},"flush"),reach:o((E,S)=>{c=E,d=S},"reach"),answered:o((E,S)=>{p=!1,!u&&S>y&&(A(E),
w()),r.size&&v()},"answered")}}o(oS,"makeDraft");function Qy(e,t){let n=JSON.stringify([e,t.store]);return Rp.has(n)||Rp.set(n,oS(t.store,t.setup)),Rp.get(n)}o(Qy,"draftFor");function hi({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
z,{name:"check",size:13}):null},"tick"),r]})}o(hi,"MenuChoice");var Mp="[role^=menuitem]";function Ml(){let[e,t]=M(!1),n=F(null),r=F(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return U(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(Mp))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Ml,"usePop");var Pl=o(e=>e.target.matches(Mp)?Yn(e,e.currentTarget,Mp):null,"menuKeys");function Xy({effort:e,onChange:t}){let n=Ml(),r=An.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(z,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Pl,role:"menu",children:An.map(([i,l])=>a(hi,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(Xy,"EffortMenu");function Zy({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=M(null),[d,p]=M(""),[u,h]=va(e),f=F(null),{providers:g}=t,b=le(()=>Wn(g),[g]),y=le(()=>new Set(n.map(N=>vn(N.provider,
N.model))),[n]),x=l===Ot||g.find(N=>N.slug===l)?l:g[0]?.slug??null,w=g.find(N=>N.slug===x)??null,A=d.trim().toLowerCase(),k=Gs(g,x,A,u),v=w?w.total_models??w.models.length:0,E=A?null:x===Ot?[a("b",{children:"\
Starred"},"b")]:w?[a("b",{title:w.name,children:w.name},"b"),a("span",{children:`· ${v} ${v===1?"model":"models"}`},"n")]:null,S=A?"No model matches.":x===Ot?"No starred models.":t.failed?"Could not \
list the models.":t.known?"No provider is connected.":"Loading…";return m("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:[a(Us,{marks:b,onConnect:s?zo(()=>{}):null,onTab:o(
N=>{c(N),p("")},"onTab"),providers:g,tab:A?null:x}),a(qs,{empty:S,full:r,groups:k,head:E,many:!0,marks:b,onChoose:o(N=>i({provider:N.provider,model:N.model}),"onChoose"),onStar:o(N=>h(vn(N.provider,N.
model)),"onStar"),picked:o(N=>y.has(vn(N.provider,N.model)),"picked"),placeholder:"Search models",query:d,search:f,setQuery:p,stars:u,withProvider:!A&&x===Ot})]})}o(Zy,"ModelPanel");var sS=80;function Tl({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let f=Ml(),[g,b]=M(null),y=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,w=i||c;U(()=>{f.open||(b(null),h())},[f.open]);let A=o(async N=>{let R=f.opening(),C=await N;R()?C&&f.close():h()},"answered"),k=o((N,R)=>{A(p(N,R))},"save"),v=o(N=>{f.close(),d(N)},"\
choose"),E=o((N,R,C)=>m("button",{disabled:R,onClick:C,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),N]},N),"action"),S=g===null?[n?E("Save changes",w||!r||!s,()=>k(
n.name,n.id)):null,E("Save as new",w||!r,()=>b("")),n?E("Delete",w,()=>{A(u())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y} name`,autoFocus:!0,maxLength:sS,onChange:o(
N=>b(N.target.value),"onChange"),onKeyDown:o(N=>{N.key==="Enter"&&g.trim()&&!w&&k(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(q,{disabled:w||!g.trim(),onClick:o(()=>k(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:f.root,children:[m("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(z,{name:"chevron-down",size:12})]}),f.open?m("div",{className:"cs-bm-menu",onKeyDown:Pl,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(N=>a(hi,{disabled:w,on:N.id===n?.id,onClick:o(()=>v(N.id),"onClick"),children:N.name},N.id)),a(hi,{disabled:w,on:!n,onClick:o(()=>v(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),S,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(Tl,"SavedMenu");var Jy=24,iS=6,$y=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(z,{name:"warning",size:12})}),"NotAvailable"),_y=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function aS({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=Qe(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a($y,{}):a(Tt,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(z,{name:"close",size:11})})]})}o(aS,"ModelChip");function eA({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=Mt({call:l,store:n.store,reread:c}),[f,g]=M(!1),b=F(null),[y,x]=M(null),w=n.lineups!==null&&n.asked>=s.alone,A=w?p.find(P=>y?P.id===y.id:_y(P.models,
u))??null:null;U(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let k=le(()=>Wn(i.providers),[i.providers]),v=o(P=>{let T=u.filter(B=>B.provider!==P.provider||B.model!==P.model);(T.length<u.length||u.length<
Jy)&&(x({id:A?.id??null}),r.change({models:T.length<u.length?T:[...u,P]}))},"toggle"),E=o(async(P,T)=>{let B=await h.ask(vu,{id:T,name:P,models:u});return B&&(d({lineups:B.lineups}),x({id:B.lineup})),
!!B},"save"),S=o(async()=>{let P=await h.ask(wu,{id:A.id});return P&&(d({lineups:P.lineups}),x({id:null})),!!P},"remove"),N=o(P=>{let T=p.find(B=>B.id===P);x({id:T?.id??null}),T&&r.change({models:T.models})},
"choose"),R=o(P=>k.get(P.provider)??P.provider.slice(0,1).toUpperCase(),"mark"),C=o(P=>`${P.provider}:${P.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,iS).map(P=>a("i",{children:a(Tt,{className:"cs-bm-chip-mark",letters:R(P),slug:P.
provider})},C(P)))},"marks"):null,u.every(i.available)?null:a($y,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(z,{name:"chevron-down",
size:12},"more")]},"pill"),a(St,{open:f,onOpenChange:g,children:f?m(Kt,{className:"cs-bm-sheet",onCloseAutoFocus:o(P=>{P.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ct,{children:a(dt,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(Tl,{busy:h.busy,changed:A?!_y(A.models,u):!0,chosen:A,items:p,off:!w,onChoose:N,onClosed:h.forget,onDelete:S,onSave:E,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(q,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(P=>a(aS,{mark:R(P),missing:!i.available(P),onRemove:o(()=>v(P),"onRemove"),pair:P,provider:i.providers.find(T=>T.slug===P.provider)},C(P)))}),a(
Zy,{catalog:i,ctx:e,full:u.length>=Jy,models:u,onToggle:v,settingsHere:t.here})]}):null},"sheet")]}o(eA,"ModelsBox");var lS=8e3;function tA({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Mt({call:r,store:e.store,reread:s}),d=l.find(f=>f.id===n.prompt)??null,p=o(async(f,g)=>{let b=t.choices(),y=await c.
ask(Su,{id:g,name:f,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),u=o(async()=>{let{id:f}=d,g=await c.ask(Eu,{id:f});return g&&(i({prompts:g.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!g},"remove"),h=o(f=>{let g=l.find(b=>b.id===f);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(Tl,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:lS,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(tA,"PromptBox");function nA({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Ni,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(q,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(z,{name:"play",size:13}),"Run"]})}o(nA,"RunBox");function rA({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=Qy(t.key,n),c=oe(l),d=Rl(t),p=Mt({call:t.call,reread:r,store:n.store});return U(()=>l.reach(t.call,r)),U(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),U(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(tA,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(
eA,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(Xy,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(nA,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(rA,"Setup");function oA(){let e=Re(),t=ot(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new mn;if(Re()!==e)throw new Error(
"The connection changed.");return n?D.requestProfile(n,s,i):D.request(s,i)},"call")}}o(oA,"benchmarkTarget");var sA=2e3,Ol="plugin.hermretro.benchmark";function iA({target:e,store:t,open:n}){let r=Ae({queryKey:[j,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Bu,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?sA:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=Ae({enabled:!!n,queryKey:[j,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Nu,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?sA:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");U(()=>typeof D.
onEvent=="function"?D.onEvent(Ol,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return U(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(iA,"useWatch");var cS=o(()=>Gr().replaceAll("-","").slice(0,16),"requestId");function dS({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=M(void 0),[d,p]=M(null),[u,h]=M(null),[f,g]=M(!1),[b,y]=M({}),x=F(
null),[w]=M(()=>Date.now()),A=Rl(t),k=le(()=>Wn(A.providers),[A.providers]),{history:v,batch:E,refresh:S}=iA({target:t,store:n.store,open:l?.batch??null}),N=v.data?.ok?v.data.batches:null,R=N?.find(H=>H.
state==="running")??null,C=!!N&&v.dataUpdatedAt>=w;U(()=>{l===void 0&&C&&c(R?{batch:R.id}:null)},[l,C,R]);let P=l&&E.data?.ok&&E.data.batch.id===l.batch?E.data.batch:null,T=P&&l.run?P.runs.find(H=>H.folder===
l.run):null,B={catalog:A,marks:k,store:n.store,target:t},K=o(H=>(x.current?.asked!==H&&(x.current={asked:H,request:cS()}),x.current.request),"requestFor"),O=o(H=>{x.current=null,S(),c({batch:H.id})},"\
started"),I=o(H=>{c(null),h(H)},"compare"),G=o(H=>{c(J=>J&&H.includes(J.batch)?null:J),p(J=>J&&H.includes(J.batch)?null:J),h(J=>J?.some(de=>H.includes(de))?null:J)},"close"),L=o(H=>{S(),G(H)},"left");
U(()=>typeof D.onEvent=="function"?D.onEvent(Ol,H=>H?.payload?.deleted&&G(H.payload.batches??[H.payload.batch])):void 0,[]),U(()=>{N&&!N.length&&g(!1)},[N]);let V=le(()=>Sl(P?.runs??[],A),[P,A]),Z=f?"\
All batches":"Benchmark",Y=d&&P?.id===d.batch?P.runs.find(H=>H.folder===d.run):null,ge=o(H=>{wy(),p({batch:P.id,run:H})},"onPlay");if(Y)return a(vy,{...B,back:T?V.get(T.folder):wt(P),batch:P,ctx:e.ctx,
onBack:o(()=>p(null),"onBack"),run:Y},`play ${Y.folder}`);if(T)return a(Yy,{...B,batch:P,label:V.get(T.folder),onBack:o(()=>c({batch:P.id}),"onBack"),onPlay:ge,refresh:S,reread:r,run:T},"run");if(P)return a(
By,{...B,again:{off:!!R,requestFor:K,started:O},arranged:b.batch===P.id?b:{},back:Z,batch:P,ctx:e.ctx,labels:V,onArrange:o(H=>y(J=>({...J.batch===P.id?J:{},...H,batch:P.id})),"onArrange"),onBack:o(()=>c(
null),"onBack"),onDeleted:L,onPlay:ge,onRun:o(H=>c({batch:P.id,run:H}),"onRun"),refresh:S,reread:r},"batch");if(u&&!l)return a(Ty,{...B,ids:u,onBack:o(()=>h(null),"onBack")},"compare");if(l){let H=E.data?.
error||E.error?.message;return H?[a("div",{className:"cs-bm-top",children:a(q,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${Z}`})},"top"),a("p",{className:"cs-bm-note",role:"\
alert",children:H},"note")]:[i,a(Ge,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&N?.length?a(xy,{batches:N,onBack:o(()=>g(!1),"onBack"),onCompare:I,onDeleted:L,onOpen:o(H=>c({batch:H}),
"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(ts,{id:"platformer"},"level"),i,a(rA,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:C,running:!!R,
requestFor:K,started:O,refresh:S}},"setup"),N?.length?a(Ay,{batches:N,onAll:o(()=>g(!0),"onAll"),onOpen:o(H=>c({batch:H}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(dS,"Views");var Pp=o(e=>a(
"div",{className:"cs-bm",children:e}),"page");function aA({shell:e}){let t=Pe(),n=oA(),r=[j,"benchmark",n.key],s=Ae({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(hu),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(U(()=>typeof D.onEvent=="function"?D.onEvent(Ol,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return Pp(a(dS,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?Pp([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):Pp([i,a(Ge,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(aA,"Benchmark");var lA=`
/* the page's own padding: the shell gives none */
.cs-bm { --cs-bm-foot: 36px; --cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor)); --cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent); display: flex; flex: 1; flex-direction: colum\
n; gap: 28px; min-height: calc(100svh - 130px); padding: 26px clamp(16px, 3.5cqi, 64px) var(--cs-bm-foot); }
.cs-bm-bar { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-grow { flex: 1; }
.cs-bm-note { color: var(--ui-text-secondary); font-size: 13px; margin: 0; }
.cs-bm-label { color: var(--ui-text-tertiary); font: 700 11px/1 ${_}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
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
.cs-bm-state { color: var(--ui-text-tertiary); font: 700 11px/1 ${_}; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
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
.cs-bm-tools tbody th { font: 12px ${_}; }
.cs-bm-tools td { color: var(--ui-text-primary); font: 12px ${_}; text-align: right; }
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
.cs-bm-steps time { color: var(--ui-text-tertiary); flex: none; font: 12px ${_}; min-width: 52px; text-align: right; }
.cs-bm-steps small { color: var(--ui-text-tertiary); font: 12px ${_}; }
.cs-bm-steps small.bad { color: var(--ui-red); }
`;var cA=`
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
.cs-bm-asked dd { color: var(--ui-text-primary); font: 600 14px/1.3 ${_}; margin: 3px 0 0; white-space: nowrap; }
.cs-bm-wins { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
.cs-bm-wins > div { align-content: center; background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; column-gap: 14px; display: grid; grid-template-columns\
: 44px minmax(0, 1fr) auto; padding: 12px 16px 12px 12px; }
.cs-bm-wins .cs-cart { grid-row: span 2; }
.cs-bm-wins small { color: var(--ui-text-tertiary); font-size: 11.5px; grid-column: 2; }
.cs-bm-wins b { color: var(--ui-text-primary); font-size: 14.5px; font-weight: 700; grid-column: 2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-wins span { align-self: center; color: var(--ui-text-primary); font: 600 20px/1 ${_}; grid-column: 3; grid-row: 1 / span 2; letter-spacing: -.02em; }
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
.cs-bm-rank { color: var(--ui-text-quaternary); font: 700 18px/1 ${ut}; text-align: center; }
.cs-bm-who { align-items: center; column-gap: 12px; display: grid; grid-template-columns: auto minmax(0, 1fr); min-width: 0; row-gap: 3px; }
.cs-bm-who .cs-bm-model { grid-column: 1 / -1; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-who .cs-bm-state { align-items: center; display: inline-flex; font: 600 11.5px/1.2 var(--dt-font-sans, inherit); gap: 6px; grid-column: 1; grid-row: 2; letter-spacing: 0; text-transform: none; \
}
.cs-bm-who .cs-bm-state::before { background: currentColor; border-radius: 50%; content: ''; height: 6px; width: 6px; }
.cs-bm-who .cs-bm-by { display: block; grid-column: 2; grid-row: 2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-who .cs-bm-chip-mark { margin-right: 6px; vertical-align: -2px; }
.cs-bm-measure { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.cs-bm-measure b { color: var(--ui-text-primary); font: 600 13px/1 ${_}; }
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
.cs-bm-kinds td span { border-radius: 5px; color: var(--ui-text-primary); display: block; font: 12px ${_}; min-height: 24px; padding: 5px 9px; }
.cs-bm-kind-tool code { color: var(--ui-text-tertiary); font: 11.5px ${_}; padding-left: 18px; }
.cs-bm-kind-tool td span { color: var(--ui-text-secondary); min-height: 0; padding-block: 2px; }
@container (max-width: 760px) {
  .cs-bm-asked { align-items: stretch; flex-direction: column; gap: 12px; }
  .cs-bm-asked dl { flex-wrap: wrap; gap: 12px 28px; }
}
`;var dA=`
.cs-bm-one { display: flex; flex-direction: column; gap: 16px; height: max(360px, calc(100svh - 152px)); }
.cs-bm-hero { align-items: center; display: grid; flex: none; gap: 22px; grid-template-columns: 78px minmax(180px, 1fr) auto; }
.cs-bm-who { align-items: flex-start; display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.cs-bm-who .cs-bm-model { font-size: 19px; margin: 0; }
.cs-bm-who .cs-bm-bar { margin-top: 4px; }
.cs-bm-standing { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 8px; }
.cs-bm-standing .cs-bm-state { font-family: inherit; font-size: 12px; font-weight: 600; letter-spacing: 0; line-height: 1.4; text-transform: none; }
.cs-bm-stats { display: flex; }
.cs-bm-stats > div { border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 5px; min-width: 104px; padding: 2px 20px; }
.cs-bm-stats b { color: var(--ui-text-primary); font: 600 24px/1 ${_}; letter-spacing: -.02em; }
.cs-bm-stats small { color: var(--ui-text-tertiary); font-size: 11.5px; }
.cs-bm-stats .bad b { color: var(--ui-red); }
.cs-bm-under { display: grid; flex: 1 0 160px; gap: 26px; grid-template-columns: minmax(0, 1fr) 216px; min-height: 0; }
.cs-bm-under > .cs-bm-steps { min-height: 0; overflow-y: auto; }
.cs-bm-side { display: flex; flex-direction: column; gap: 22px; grid-column: 2; min-height: 0; overflow-y: auto; }
.cs-bm-list { border-collapse: collapse; font-size: 12px; width: 100%; }
.cs-bm-list caption { color: var(--ui-text-tertiary); font-size: 11.5px; font-weight: 600; padding-bottom: 6px; text-align: left; }
.cs-bm-list th { color: var(--ui-text-secondary); font-weight: 400; max-width: 0; overflow: hidden; padding: 3px 12px 3px 0; text-align: left; text-overflow: ellipsis; white-space: nowrap; width: 100%\
; }
.cs-bm-list td { color: var(--ui-text-primary); font: 12px ${_}; padding: 3px 0; text-align: right; white-space: nowrap; }
.cs-bm-chat { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidde\
n; }
.cs-bm-chat-head { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; gap: 10px; padding: 8px 10px 8px 16px; }
.cs-bm-chat-head b { font-size: 12.5px; font-weight: 600; }
.cs-bm-chat-head .cs-bm-effort { margin-left: auto; }
.cs-bm-partial { color: var(--ui-text-tertiary); font-size: 11.5px; }
.cs-bm-chat-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 18px 20px 20px; }
.cs-bm-chat-body > .cs-b-turn { margin: 0 auto; max-width: 54rem; }
.cs-bm-step { display: flex; flex-direction: column; min-width: 0; }
.cs-bm-call { align-items: baseline; color: var(--ui-text-quaternary); display: flex; font: 10.5px ${_}; gap: 14px; padding: 10px 0 3px; }
.cs-bm-call b { color: var(--ui-text-secondary); font-weight: 600; }
.cs-bm-io { background: color-mix(in srgb, var(--ui-text-primary) 4%, transparent); border-radius: 6px; display: flex; flex-direction: column; gap: 6px; margin: 1px 0 6px 22px; padding: 8px 12px 9px; \
}
.cs-bm-io[data-state='failed'] { background: color-mix(in srgb, var(--ui-red) 8%, transparent); }
.cs-bm-io[data-state='running'] { background: color-mix(in srgb, var(--ui-accent) 9%, transparent); }
.cs-bm-io-meta { align-items: baseline; color: var(--ui-text-quaternary); display: flex; flex-wrap: wrap; font: 10.5px ${_}; gap: 2px 14px; }
.cs-bm-io-meta code { color: var(--ui-text-secondary); font: inherit; }
.cs-bm-io-pair { display: grid; gap: 0 12px; grid-template-columns: 58px minmax(0, 1fr); }
.cs-bm-io-pair > span { color: var(--ui-text-quaternary); font-size: 11px; line-height: 18.4px; }
.cs-bm-code { color: var(--ui-text-secondary); font: 11.5px/1.6 ${_}; margin: 0; overflow-wrap: anywhere; white-space: pre-wrap; -webkit-user-select: text; user-select: text; }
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
`;var pS="96px",uS="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",mS="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",pA=`
.cs-bm-setup { align-items: center; display: flex; flex: 1; flex-direction: column; gap: 28px; }
.cs-bm-setup > * { max-width: 780px; width: 100%; }
.cs-bm-title { margin-top: 18px; text-align: center; text-shadow: 0 2px 0 color-mix(in srgb, var(--cs-bm-page) 70%, black), 0 0 18px var(--cs-bm-page), 0 0 6px var(--cs-bm-page); }
.cs-bm-box { ${uS} border-radius: 20px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 10px; padding: 14px; position: relative; z-index: 1; }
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
.cs-bm-menu { ${mS} border: 1px solid var(--ui-stroke-secondary); border-radius: 14px; box-shadow: 0 18px 50px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; left: \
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
.cs-bm-shelf { --cs-bm-cap: 40px; align-items: flex-end; display: flex; gap: 40px; margin-bottom: calc(var(--cs-at-ground, ${pS}) - var(--cs-bm-cap) - var(--cs-bm-foot)); margin-top: auto; max-width: \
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
); border-radius: 6px; box-sizing: border-box; color: var(--ui-text-secondary); display: grid; font: 700 18px ${_}; justify-content: center; width: 84px; }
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
`;var uA={id:"benchmark",label:"Benchmark",Page:aA,pad:"flush",css:[lA,pA,cA,dA],flag:"benchmark"};var Tp=[a0,Zb,dy,uA];var mA=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!1}}),fA=o(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var fS=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),hS=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),hA=/^[a-z][a-z0-9-]*$/,gS=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,ms=o(e=>typeof e=="function","isFunction");function bS(e,t=mA){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!hA.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!ms(l.Page)&&p.length>
0&&p.every(f=>f?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...gA(l,d,
fS,n,t,u).map(f=>({...f,owner:l.id}))),!ms(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let f of p){let g=`${d} (tab ${f?.id})`;(!hA.test(f?.id??"")||h.
has(f.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),ms(f?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(f?.id),i.push(...gA(f??{},g,hS,n,t,u||f?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!gS.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!ms(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(ms))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(bS,"pageProblems");function gA(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!ms(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(gA,"describe");function xS(e,{events:t,slots:n}){let r=bS(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md, "Adding to the page"`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(xS,"wirePages");var Ip=xS(Tp,{events:As,slots:Fd});ty(Tp);var bA=Ip.pages,xA=o(e=>bA.find(t=>t.id===e)??null,"pageById");function yA(e,t=bA){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(yA,"visiblePages");var Op=[];function AA(e){Op.forEach(t=>t()),Op=
[];for(let t of Ip.registers)t(e);for(let{name:t,fn:n}of Ip.listeners)Op.push(As.on(t,r=>n(r,e)))}o(AA,"startPages");var wA=`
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
`;var ho=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],yS=["games","benchmark"],Il=Object.fromEntries(ho.map(e=>[e.id,yS.includes(e.id)?"keep":"delete"])),qp=o(
e=>ho.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function bi(e){return e?.route?.connectionId||D.activeConnectionId?.()||"local"}o(bi,"connectionOf");function zp(){try{return D.
state.profile?.get?.()??null}catch{return null}}o(zp,"appProfile");var gi="resetDone",Gp=["history","logs","games","benchmark","chats","settings","toolchain"],AS=6e5,Up=o(e=>ho.find(t=>t.id===e)?.label??
e,"label");function vA(e,t={},n=ho){let r={...e},s={};for(let{id:c}of ho)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(vA,"settleChoices");function Fp(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Gp.filter(t).map(n=>({id:n,label:Up(n)})),...t("profile")?[{id:"profile",label:Up("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Fp,"resetSteps");
async function wS(e,t){if(typeof D.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await D.deleteProfile(e.route??Ee),_u(
t,e.route)}o(wS,"deleteStudioProfile");async function Dp(e,t,n={}){let r=await Qt(e,Qu,{part:t,...n},AS);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Up(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(Dp,"backendPart");function kA(e){try{let t=e.storage.get(gi,null);return t&&typeof t=="object"?t:null}catch{return null}}o(
kA,"pendingReset");function Wp(e){Pr(e,gi,null)}o(Wp,"forgetReset");function vS(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===bi(t)}o(vS,"sameInstall");function kS(e,t){try{return e.storage.
get(t,null)}catch{return null}}o(kS,"stored");function Pr(e,t,n){try{e.storage.set(t,n)}catch{}}o(Pr,"remember");async function EA({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,install:l,version:c,
parts:d,onStep:p=o(()=>{},"onStep")}){let u=Re(),h=Fp(t),f=new Set,g=o(()=>qp(d).filter(x=>!f.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,here:n,ambient:r,install:l},
y=t.profile==="delete";for(let[x,w]of h.entries()){p(x);try{if(w.id!=="update"&&!f.has("profile")){let A=await cn(i);if(A.length)throw new Error(is(A,"reset hermretro"))}if(w.id==="stop")await Dp(s,"s\
top",{parts:h.map(A=>A.id).filter(A=>Gp.includes(A))});else if(Gp.includes(w.id))b.deleted+=await Dp(s,w.id);else if(w.id==="profile")await wS(i,u),f.add("profile").add("chats").add("history").add("se\
ttings"),b.kept=g(),b.ambient===Ee&&(b.ambient="default"),l&&await Dp(l,"links");else if(l){let A=kS(e,ln);if(A&&!vS(A,l))throw new Error("Another hermretro update is unfinished. Finish it on the herm\
retro page first.");let k=o(v=>Pr(e,ln,{at:Date.now(),error:v,connectionId:bi(l),profile:l.profile}),"mark");Pr(e,gi,b),b.update=await Ja({install:l,resume:!!A,studio:y?null:i,busy:o(()=>cn(y?null:i),
"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>k(null),"installed"),refused:o(()=>Pr(e,ln,null),"refused"),remember:o(v=>{Pr(e,ln,null),Pr(e,Br,{...v,from:c}),Pr(e,gi,
{...b,update:{kind:"updated",restart:v.restart}})},"remember")}),b.update.kind==="partial"&&k(b.update.error??null)}}catch(A){b.failed={step:w.label,error:String(A?.message??A)},b.deleted+=A?.removed??
0,A?.partly&&(f.add(w.id),b.kept=g());break}w.id!=="stop"&&w.id!=="update"&&(f.add(w.id),b.kept=g())}return b.update&&Pr(e,gi,b),b}o(EA,"runReset");var ES=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],KA="reset";function SS(e,t){let n=t[e]??{},r=n.bytes>0?xt(n.bytes):null;return e==="games"?[`${n.count??0} ${n.count===1?"game":"games"}`,
r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}o(SS,"detail");function KS({reset:e}){let{parts:t}=e.context;
return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"cs-rst-name",children:[a("b",{children:r}),a("span",{children:[
SS(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(iu,{"aria-label":r,disabled:!!e.forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:ES,
sizing:"equal",value:e.choices[n]})})]},n))})}o(KS,"Choose");function SA({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"cs-rst-col","data-kind":t,children:[a("h4",{children:e}),
a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:ho.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?xt(r[i].bytes):"")})]},i))})]})}o(SA,"Column");function NS({reset:e}){
let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[a(SA,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]===
"delete"),parts:n}),a(SA,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:KA})]}),
a(Ei,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(NS,"Confirm");function CS({reset:e}){return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",
{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"data-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(z,
{name:"check",size:13}):n===e.step?a(z,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(CS,"Steps");function BS(e,t,n){switch(e?.kind){case"updated":return e.restart?"Updated. R\
estart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The update needs your review on the hermretro page";case"busy":
return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}o(BS,"versionLine");function RS({reset:e}){let{summary:t}=e,
n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",xt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["Version",BS(t.update,t.from,e.version)]].filter(([,r])=>r);return a(
"dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),a("dd",{children:s})]},r))})}o(RS,"Done");function MS(e){switch(e.
phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(z,{name:"loading",size:13,spinning:!0}),"Reading what hermretro keeps…"]});case"failed":return a("p",{className:"cs-rst-note","\
data-error":"",children:e.error});case"choose":return a(KS,{reset:e});case"confirm":return a(NS,{reset:e});case"running":return a(CS,{reset:e});default:return a(RS,{reset:e})}}o(MS,"body");function PS(e){
let t=a(q,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.phase){case"choose":return[a(q,{className:"cs-rst-left",onClick:e.
deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(q,{onClick:e.confirm,size:"sm",variant:"destructive",children:"Continue"},"go")];case"confirm":return[a(q,{className:"cs-\
rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(q,{disabled:e.typed.trim().toLowerCase()!==KA,onClick:e.run,size:"sm",variant:"destructive",children:"Reset"},"go")];case"\
running":return[];case"done":return[t,a(q,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"Reload & restart gateway"},"restart")];default:
return[t]}}o(PS,"footer");var TS={running:"Resetting hermretro",done:"hermretro is reset"};function NA({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.summary?.failed;return a(St,{open:e.phase!==
"closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(Kt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ct,{children:a(dt,{children:n?"The reset stopped":TS[e.phase]??"Fact\
ory reset hermretro"})}),MS(e),a(Nt,{className:"cs-rst-foot",children:PS(e)})]})})}o(NA,"ResetDialog");var OS="No studio profile",IS="Not made by hermretro";async function jp(e,t){let r=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).find(s=>Fe(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(jp,"profileOn");async function CA(e,t,n=[]){let s=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Fe),
i=[...new Set([Ee,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await jp(l,e);if(c)try{let d=await Qt(c,Ct,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(CA,"\
statusOn");async function BA(e){let t;try{t=await Qt(e,Ql,{},12e4)}catch(n){throw ce(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(BA,"readPlan");async function DS(){let e=bi({route:null}),t=zp(),n=await CA(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Ee?s:await jp(Ee,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await BA(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let w=await CA(e,t,[Ee]);if(!w)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=w,d=s,p=await BA(d)}let h=r.plugin?.installed_in??null,f=h?.linked?null:h?.profile??null,g=f?await jp(f,e):null;if(f&&
!g)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Qt(g,Ql,{},12e4).then(w=>!!w?.ok,()=>!1):!1,y=c?null:u?IS:OS,x=!!h?.linked||h?.profile===
Ee;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof D.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(DS,"readContext");
function RA(e){let t=Pe(),[n,r]=M(()=>{let w=kA(e);return w?{phase:"done",summary:w}:{phase:"closed"}}),[s,i]=M(Il),[l,c]=M(!1),[d,p]=M(""),u=n.context??null,h=qp(u?.parts),f=vA(s,u?.locked,h);U(()=>{
if(n.phase!=="loading")return;let w=!0;return DS().then(A=>w&&r({phase:"choose",context:A}),A=>w&&r({phase:"failed",error:String(A?.message??A)})),()=>{w=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";U(()=>{if(!g||n.version)return;let w=n.summary?.install;w&&Qt(w,Ct,{sync:!1},6e4).then(A=>A?.plugin?.version&&r(k=>({...k,version:A.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let w=Fp(f.choices);r(k=>({...k,phase:"running",steps:w,step:0})),en(!0);let A;try{A=await EA({ctx:e,choices:f.choices,...u,onStep:o(k=>r(v=>({...v,step:k})),"onStep")})}finally{en(!1),f.choices.toolchain===
"delete"&&t.resetQueries({queryKey:zr})}r(k=>({...k,phase:"done",summary:A}))},"run"),y=o(()=>{n.phase!=="running"&&(Wp(e),i(Il),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let w=n.summary?.
here??n.context?.here,A=n.summary?.ambient??n.context?.ambient;if(w&&bi({route:null})!==w||A&&zp()!==A)throw new Error("Hermes is on another connection now.");await D.restartGateway()!==!1&&(Wp(e),await Za())}catch(w){
D.notify({kind:"error",message:`The gateway did not restart: ${String(w?.message??w)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:f.choices,forced:f.forced,notes:f.notes,typed:d,type:p,
choose:o((w,A)=>i(k=>({...k,[w]:A})),"choose"),deleteAll:o(()=>i(Object.fromEntries(Object.keys(Il).map(w=>[w,"delete"]))),"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(()=>r(w=>({...w,
phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(w=>({...w,phase:"choose"}))},"back"),close:y,run:o(()=>{b()},"run"),canRestart:typeof D.restartGateway=="function",restarting:l,restart:o(()=>{x()},"r\
estart")}}o(RA,"useReset");function MA({ctx:e}){let t=RA(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:wA}),a(dp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(tu,{title:"Factory reset",action:a(q,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(NA,{reset:t})]})}o(MA,"SettingsPage");var PA=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASsAAAFUCAYAAAB80BqgAACvQUlEQVR4nO39245lS3bm+YVHxN55TmaSTCaTWaoSUI8gQPfq","ggqtrlapBaEBPYAE6CWoC/Vj9AsIaEGFLqABAf0M6vu6KECiwEoeM5knMjN37HBhOP3\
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
"");var TA=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Lp={hermes:TA,cart:PA};function OA({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[j,"games",r,s],d=JSON.stringify(c),[p,u]=M(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(v=>({enabled:e&&v,refetchInterval:v?3e4:!1,refetchOnWindowFocus:v,staleTime:2e3,retry:!1}),"rules"),f=Ae({...h(t),queryKey:[...c,"catalog"],queryFn:o(v=>i(v,E=>nc(E,{catalog:!0})),"query\
Fn")}),g=Ae({...h(n&&!t),queryKey:c,queryFn:o(v=>i(v,nc),"queryFn"),placeholderData:o(()=>f.data,"placeholderData")}),b=!f.data&&g.data?{...f,data:g.data}:f,y=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??f.data)?.demo,w={...Si,...x&&typeof x=="object"?x:{},id:ht},A=p?.scope===d&&p.id===l?f.data?.games.find(v=>v.id===l):null;return{games:g,demo:w,gameList:y,shelf:t?b:g,catalogPick:A,seedPlay:o(
v=>u({id:v,scope:d}),"seedPlay")}}o(OA,"useGamesShelf");var IA=o(e=>[sr[1],zr[1]].includes(e.queryKey[1]),"backendQuery");async function DA(e,t,n){if(!n())return;let r=Re(),s=Ju({rescan:!0}),i=o(()=>$e()===s,"current");if(await e.invalidateQueries({queryKey:[
j],predicate:IA,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&fn(r,c.route,
d)&&ec(r,c),"routeCurrent");e.prefetchQuery(tc(l.data)),Oh(e,c,p)}e.invalidateQueries({queryKey:[j],predicate:o(c=>!IA(c)&&c.queryKey[1]!=="player","predicate")})}}o(DA,"refreshStudio");function GA(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(GA,"shrinkFrame");function UA({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=M(null),p=F(null),u=F(new Set),h=Pe();return he(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let f=p.current,g=0,b,y=o(A=>A===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async A=>{
if(!y(A))return;let k=await i(),v=y(A)?await GA(k):"";if(y(A)){if(!v){f.attempts+=1,w();return}u.current.add(r);try{await zt(Lu,{id:r,png:v}),h.invalidateQueries({queryKey:[j,"games"]})}catch(E){console.
warn("[hermretro] title screen not saved:",ce(E).message)}}},"capture"),w=o(()=>{let A=++g;b?.(),y(A)&&f.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(A)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",w),w(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",w)}},[e,t,n,r,c,s,h,i]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
UA,"useTitleScreen");var GS=ye(null),Gl="emulatorGame";function qA(e){try{let t=e.storage.get(Gl,null);return typeof t=="string"&&t?t:null}catch{return null}}o(qA,"pickedGame");function zA({frameRef:e,target:t,profile:n,selection:r,
game:s}){let i=F(null),l=i.current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return he(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:
(!d||!c)&&(i.current=null)}),s??(c&&l.profile!==n?l.game:null)}o(zA,"useMountedGame");function xi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,
key:JSON.stringify([r,s]),viaProfile:n?s:null}}o(xi,"playerBackend");var Dl=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function FA({backend:e,canOpenPlayer:t,status:n,page:r,
buildPlayer:s}){let i=Pe(),l=F(null),c=F(!1),d=F(null),p=Re(),u=$e().selection,h=xi(p,u),f=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&fn(p,h.route,f),y=g||e==="checking",x=l.current,w=x&&fn(x.owner,
x.route,x.revision),A=w&&x.key===h.key,k=A||w&&x.owner===p&&x.connection===h.connection&&!!x.route!=!!h.route,v=w&&(y&&x.owner===p||(u?.route?A:p.connectionId===x.owner.connectionId&&(x.route||p.profile===
x.owner.profile))),E=b?{...h,owner:p,revision:f,frameKey:k?x.frameKey:JSON.stringify([h.key,f]),token:A?x.token:{}}:(y||e==="failed")&&v?x:null,S=b;he(()=>(l.current=E,c.current=S,()=>{c.current=!1}),
[E,S]);let N=oe(Yt),R=N==="page",C=F(null),P=oe(s?.mountedGame??GS),T=!S&&!!(E&&R&&C.current),B=!S&&!!(E&&r==="build"&&s&&(P||d.current===s));he(()=>{d.current=B?s:null},[B,s]);let K=o(()=>!!(E&&p===Re()&&
l.current?.token===E.token&&fn(E.owner,E.route,E.revision)),"stillCurrent"),O=o(()=>xi(p,$e().selection).key===E.key,"onServingBackend"),I=o(()=>c.current&&K()&&t()&&O(),"canUseBackend"),G=o(()=>{if(!K()||
!Dl(E,l.current))return!1;let Z=D.state.focusedSessionId.get()??null,Y=i.getQueryData([...sr,Z,p.profile,p.connectionId]);return Y?.routeVisit!==p.stamp||Dl(E,xi(p,Y.doctorTarget))},"metadataCurrent");
return{liveOwner:N,pageLive:R,frameRef:C,buildFrame:P,retainingEmulator:T,retainingBuild:B,canUseBackend:I,actionsReady:S,canMovePlayer:o(()=>G()&&Dl(E,xi(p,$e().selection)),"canMovePlayer"),readMetadata:o(
(Z,Y)=>ys(Z,G,()=>Y((ge,H)=>{let J=xi(p,$e().selection),de=Dl(E,J)?J.route:E.route;return de?D.requestProfile(de,ge,H):D.request(ge,H)})),"readMetadata"),canHandoff:!!(E&&h.key===E.key),playerTarget:E?.
frameKey??"null",gamesProfile:E?.viaProfile??null,metadataScope:E?.key??null}}o(FA,"usePlayerContinuity");var WA={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function jA({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=WA[n]??WA.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(z,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(jA,"UpdateChip");function LA({pages:e,nav:t,onGo:n,onRefresh:r,viaProfile:s=null,update:i=null}){let l=t.page;return m("header",{className:"cs-top",children:[m("div",{className:"cs-top-start",children:[m("button",{"ar\
ia-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),s?a(pt,{label:`Showing the "${s}" profile, where he\
rmretro is switched on.`,children:m("span",{"aria-label":`Showing the "${s}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(z,{name:"account",size:12}),s]})}):null]}),
a("nav",{"aria-label":"Studio pages",className:"cs-seg",children:e.map(({id:c,label:d,Badge:p})=>m("button",{"aria-current":l===c?"page":void 0,onClick:o(()=>n(c),"onClick"),type:"button",children:[d,
p?a(p,{nav:t}):null]},c))}),m("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:m("span",{children:[a(z,{name:"\
refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),i?a(jA,{update:i}):null]})]})}o(LA,"StudioNav");function HA({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:m(q,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(z,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Ge,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Ge,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(st,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ce(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ce(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(st,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(q,{onClick:o(()=>D.navigate(ko),"onClic\
k"),size:"sm",variant:"default",children:[a(z,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(kh,{command:du})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(HA,"NotRunning");var Hp=new Map(bl.map(e=>[e.id,e]));function US(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let f=new Set(r.querySelectorAll(l));for(let g of d)f.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of f)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(f=>f.matches?.(l)||f.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(f=>{f.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(US,"browserEnv");function qS({background:e,shown:t}){let n=F(null);return he(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:US(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(qS,"BackgroundSlot");function YA(){let[e,t]=M(Gd),[n,r]=M([]);he(()=>{let i=o(()=>t(Gd()),"update");return i(),mb(i)},[]),e&&!Hp.has(e)&&console.warn(`[hermre\
tro] no background "${e}" (page/backgrounds/index.js lists them)`);let s=e&&Hp.has(e)&&!n.includes(e)?[...n,e]:n;return he(()=>{s!==n&&r(s)}),s.map(i=>a(qS,{background:Hp.get(i),shown:i===e},i))}o(YA,
"BackgroundLayer");function zS(e,t){try{let n=e?.storage?.get?.(`tab:${t.id}`,null);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}catch{return t.tabs[0]?.id??null}}o(zS,"storedTab");function FS({page:e,shell:t}){let[
n,r]=M(()=>zS(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.tabs[0],i=o(l=>{r(l);try{t.ctx?.storage?.set?.(`tab:${e.id}`,l)}catch{}},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-ta\
bs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tab\
s"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(FS,"TabbedPage");function VA({page:e,
shell:t}){return Array.isArray(e.tabs)?a(FS,{page:e,shell:t}):a(e.Page,{shell:t})}o(VA,"PageView");function QA({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Pe();U(()=>No("games.removed",l=>{let c={queryKey:[j,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[j,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(QA,"useRemovedGames");var WS=[["new","New"],["fixed","Fixed"]];function jS({release:e,dated:t}){let n=WS.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(jS,
"Release");function yi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(jS,{dated:t.length>1,release:n},n.version))}):null}o(
yi,"ReleaseNotes");function Bn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,a(z,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(z,{name:"close",size:16})}):null]})}o(Bn,"UpdateHead");var Rn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),er=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Ai({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(z,{name:"clock",size:13}),e]}):null}o(Ai,"WaitLine");function Ul({
update:e}){return e.queued?a(q,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(q,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Ul,"UpdateButton");function XA({update:e}){let t=F(null),{card:n,later:r}=e,s=F(r);return s.current=r,U(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Bn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(yi,{releases:e.notes},"n"),a(Ai,{text:e.blocked},"w"),a(Rn,{children:[a(q,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(er,{},"fill"),a(Ul,{update:e},"go")]},"f")]})}):
null}o(XA,"UpdateCard");function LS({step:e,waiting:t}){let n=t?.length?Qa.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):Qa;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(z,{name:"check",size:13}):s===e?a(z,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(LS,"Steps");function HS({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(HS,"Findings");var ql=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function YS(e,t){let n={from:e.version,to:e.latest},r=a(q,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Bn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Qa.length*100}%`}})},"bar"),a(LS,{step:e.step,waiting:e.waiting},"s"),a(Rn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Bn,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[ql(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(HS,{review:e.review},"f"):null]},"b"),a(Rn,{children:[a(q,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(er,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Bn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ql(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Rn,{children:[r,a(er,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Bn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:ql(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Ai,{text:e.blocked},"w"),a(Rn,{children:[r,a(er,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Bn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ql(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Rn,{children:[a(er,{},"fill"),a(q,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Bn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(yi,{releases:e.
installedNotes},"n"),a(Rn,{children:[m("span",{className:"cs-upd-ok",children:[a(z,{name:"check",size:13}),"Ready to use"]},"ok"),a(er,{},"fill"),a(q,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Bn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(yi,{releases:e.notes},"n"),e.notes.length?null:m(q,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(z,{name:"link-external",size:12})]},"new"),a(Ai,{text:e.blocked},"w"),a(Rn,{children:[a(q,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(er,{},"fill"),a(Ul,{update:e},"go")]},"f")]}}o(YS,"content");var VS='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function ZA({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=F(null),c=t&&!(n==="idle"&&!e.ready);return U(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(VS)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let f=p();if(!f.length){h.preventDefault();return}let g=f.indexOf(document.activeElement),b=h.shiftKey?
g<=0?f.length-1:g-1:g===-1||g===f.length-1?0:g+1;h.preventDefault(),f[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),U(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:YS(e,s?i:null)})}):null}o(ZA,"UpdateDialog");function JA({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=F(null),[f,g]=M(0);return U(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,en(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[j,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[j]:null}catch{h.current=null}finally{l.current=!1,en(!1),g(y=>y+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),f}o(JA,"useMaintenance");function _A(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(_A,"parts");function $A(e,t){let[n,r]=[_A(e),_A(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o($A,"isNewer");function Yp(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>$A(r.version,t)&&(!n||!$A(r.version,n)))}o(Yp,"releasesBetween");var zl=30*6e4,QS=15*6e4,XS=5e3,ZS=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),ew="updateLater";function Xp(e,t){try{return e.storage.get(t,null)}catch{
return null}}o(Xp,"stored");function Vp(e){let t=Xp(e,ln);return t&&typeof t=="object"?t:null}o(Vp,"pendingUpdate");function JS(e){let t=Xp(e,Br);return t&&tr(e,Br,null),t&&Date.now()-Number(t.at??0)<
QS?t:null}o(JS,"takeMarker");function tr(e,t,n){try{e.storage.set(t,n)}catch{}}o(tr,"remember");function _S(e,t){return t?"The game tools are being installed. The update starts as soon as that finishe\
s.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}o(_S,"queuedSentence");var Qp={
hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function tw({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,maintain:l}){let c=Pe(),d=t.data?.plugin?.installed_in??
null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=Ae({queryKey:[j,"plugin-update",p],queryFn:o(async()=>{let re=await ap(d);return re?{target:re,row:Sx(await Qt(re,"plugins.ma\
nage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:zl,staleTime:zl/2,refetchOnWindowFocus:!1,retry:!1}),f=Ae({queryKey:[j,"releases"],queryFn:o(async()=>(await Bt(
Vu,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:zl,staleTime:zl/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=M(()=>{let re=JS(e);if(re)return{phase:re.restart?"restart":"done",step:0,announce:!!re.
restart,restartFor:"hermes",from:re.from??null};let X=Vp(e);return X?{phase:"partial",step:0,error:X.error??null}:{phase:"idle",step:0}}),[y,x]=M(()=>g.phase==="done"),[w,A]=M(()=>Xp(e,ew)),k=!!t.data?.
restart_needed,v=F(!1),E=F({tried:!1,after:-1}),S=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);U(()=>{g.announce&&D.notify({kind:"warning",message:`hermretro was updated. ${Qp.hermes}\
 to finish loading it.`})},[]);let N=h.data?.row??null,R=h.data?.target??null,C=f.data?.ok?f.data.releases:[],P=Yp(C,u),T=P[0]?.version??null,B=!!R&&(N?.update_available===!0||P.length>0&&!!N&&!N.pinned_sha),
K=N?.update_target??null,O=!!(w&&(T&&w.version===T||K&&w.target===K||!T&&!K&&w.version===null)),I=n&&k&&!!d&&!d.linked,G=Ae({queryKey:[j,"update-busy"],queryFn:o(async()=>cn(await Xa(S)),"queryFn"),enabled:n&&
(B&&g.phase==="idle"||g.phase==="partial"||I),refetchInterval:XS,retry:!1}),L=g.raced&&(G.dataUpdatedAt??0)>g.racedAt,V=!L&&g.raced||(Array.isArray(G.data)?G.data:[]);U(()=>{L&&b(re=>({...re,raced:void 0,
racedAt:void 0}))},[L]);let Z=o(re=>r?ZS(re):s||(V.length?is(V,re):null),"blockedFor"),Y=Z("update"),ge=JA({maintain:l,running:n,ready:B,revision:K??T,blocked:Y,busy:v,phase:g.phase,enabled:!k&&t.data?.
auto_update&&!d?.linked&&!N?.pinned_sha&&Array.isArray(G.data),sampledAt:G.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),H=o(()=>{let re={version:T,target:K};A(re),tr(e,ew,re)},"later"),J=o(async(re={})=>{
if(v.current||!R)return;if(x(!0),Y){s||b(te=>({...te,queued:re}));return}v.current=!0,en(!0),b({phase:"updating",step:0});let X=!!Vp(e),ee;try{let te=null;try{te=await Xa(S)}catch(me){ee={kind:"failed",
error:`Could not reach the hermretro profile (${String(me?.message??me)})`}}ee??=await Ja({install:R,studio:te,options:re,resume:X,busy:o(()=>cn(te),"busy"),confirmInstallIdle:i,onStep:o(me=>b(ie=>({...ie,
step:me})),"onStep"),onWaiting:o(me=>b(ie=>({...ie,waiting:me})),"onWaiting"),installed:o(()=>tr(e,ln,{at:Date.now(),error:null}),"installed"),refused:o(()=>tr(e,ln,null),"refused"),remember:o(me=>{tr(
e,ln,null),tr(e,Br,{...me,from:u})},"remember")})}finally{v.current=!1,en(!1)}c.invalidateQueries({queryKey:[j]}),ee.kind==="partial"||Vp(e)&&["failed","blocked"].includes(ee.kind)?(tr(e,ln,{at:Date.now(),
error:ee.error??null}),b({phase:"partial",step:0,error:ee.error??null})):ee.kind==="updated"?b({phase:ee.restart||!ee.pageRefreshed?"restart":"done",step:2,restartFor:ee.restart?"hermes":"app",from:u}):
ee.kind==="current"?(b({phase:"idle",step:0}),x(!1),H(),D.notify({kind:"success",message:"hermretro is already up to date."})):ee.kind==="busy"?b(te=>({phase:X?"partial":"idle",step:0,error:X?te.error??
null:null,queued:X?!1:re,raced:ee.chats,racedAt:G.dataUpdatedAt??0})):ee.kind==="review"?b({phase:"review",step:0,review:ee}):b({phase:"failed",step:0,error:ee.error})},"start"),de=o(async()=>{if(v.current)
return;v.current=!0,en(!0),b({phase:"updating",step:1});let re;try{let X=null;try{let ue=Re();X=await Xa(S)??{...ue.discovery.selection,owner:ue}}catch(ue){re={kind:"failed",error:`Could not reach the\
 hermretro profile (${String(ue?.message??ue)})`}}let ee=await ap(d);!re&&!ee&&p&&p!==Ee&&(re={kind:"failed",error:`Could not reach the ${p} profile, where hermretro is installed`}),re??=await _a({install:ee,
studio:X,busy:o(()=>cn(X),"busy"),confirmInstallIdle:i,loadedNow:o(()=>tr(e,Br,{result:"updated",restart:!1,at:Date.now(),from:u}),"loadedNow")})}finally{v.current=!1,en(!1)}(re.kind!=="reloaded"||!re.
pageRefreshed)&&tr(e,Br,null),re.kind==="busy"?(E.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):re.kind==="failed"?b({phase:"partial",step:0,error:re.error,reloadOnly:!0}):b({phase:re.
kind==="reloaded"&&re.pageRefreshed?"done":"restart",step:2,restartFor:re.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries({queryKey:[j]})},"reload"),ke=I&&["idle","failed"].includes(g.phase)&&
Array.isArray(G.data)&&(G.dataUpdatedAt??0)>E.current.after&&!Z("reload");U(()=>{k||(E.current={tried:!1,after:-1})},[k]),U(()=>{ke&&!E.current.tried&&!v.current&&(E.current={...E.current,tried:!0},de())},
[ke,ge]),U(()=>{g.queued&&g.phase==="idle"&&!Y&&!v.current&&J(g.queued)},[g.queued,g.phase,Y]);let se=g.phase,Te=o(()=>b(re=>re.phase==="done"?{phase:"idle",step:0}:re),"finished");return{visible:se!==
"idle"||B,ready:B,card:B&&se==="idle"&&!g.queued&&!y&&!O,checked:!!N,linked:!!d?.linked,phase:se,step:g.step,blocked:g.queued&&Y&&!s?_S(V,r):Y,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.
error??null,review:g.review??null,version:u,latest:T,notes:P,installedNotes:g.from?Yp(C,g.from,u):C.filter(re=>re.version===u),restartAdvice:Qp[g.restartFor]??Qp.hermes,open:y,setOpen:o(re=>{x(re),re||
Te()},"setOpen"),start:o(()=>{J()},"start"),finish:o(()=>{g.reloadOnly?de():J()},"finish"),agree:o(()=>{J(g.review?.retry??{})},"agree"),cancel:o(()=>{b({phase:"idle",step:0}),x(!1)},"cancel"),later:H,
whatsNew:o(()=>{e.os?.openExternal?.(Fo.releases)},"whatsNew"),openPlugins:o(()=>D.navigate(ko),"openPlugins")}}o(tw,"usePluginUpdate");function Zp(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Ma():null}}o(Zp,"pageVisit");function nw({ctx:e}){let[t,n]=M({fast:!0,pollDoctor:!1}),
r=cp(),s=lm({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(js.Provider,{value:s.backend==="ok",children:a(Di.Provider,{value:s.canOpenPlayer,children:a($S,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(nw,"StudioPage");function $S({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Pe(),[i,l]=ei(e),[{page:c,buildSelection:d,buildPending:p,buildPlayer:u,visit:h},f]=M(()=>{let ae="build";
try{ae=e.storage.get("page","build")}catch{}return Zp(xA(ae)?ae:"build",0)}),g=we(ae=>{f(Ue=>Ue.page==="build"&&Ue.visit===h?ae(Ue):Ue)},[h]),b=we(ae=>{g(Ue=>Ue.buildSelection===ae?Ue:{...Ue,buildSelection:ae})},
[g]),y=o(ae=>{g(Ue=>({...Ue,buildPending:ae(Ue.buildPending)}))},"changeBuildPending"),{backend:x,canOpenPlayer:w,doctor:A,gateway:k,isCurrentGateway:v,status:E}=t,S=E.isFetching||A.isFetching,N=x==="\
ok",R=ti({backend:x,doctor:A,memory:i,status:E}),C=N?E.data.via_profile??null:null;N&&($e().ambientStudio=!C&&!!E.data.profile?.is_studio);let P=F(null);(P.current===null||E.data&&!E.isFetching)&&(P.current=
fA(E.data));let T=yA(P.current),B=T.find(ae=>ae.id===c)??T[0],K=B.id;N&&K!==c&&f(ae=>ae.page===c?Zp(K,ae.visit+1):ae);let O=!!E.data?.hardware_enabled,I=N&&(!!A.data||A.isError),G=r.state!=="ready"&&!r.
reconciling,L=R.find(ae=>ae.id==="toolchain"),V=N&&L?.state==="todo",Z=r.state==="ready"&&N,Y=sp({ctx:e,enabled:Z,polling:Z&&V}),ge=Y.data?.install?.state??null,H=!!Y.data?.install?.elsewhere,J=tw({ctx:e,
installing:Y.starting||Y.busy,installError:Y.updateBlock,confirmInstallIdle:Y.confirmIdle,maintain:r.request,running:Z,status:E}),de=F(H),ke=Y.data?.install?.finished_at??null,se=Z&&ge==="done"?`${Y.data?.
install?.run_id??""}@${ke??""}`:null,Te=F(null),re=F({fetching:!1,at:0,answerAt:0});U(()=>{let ae=re.current;A.isFetching&&!ae.fetching?ae.at=Date.now():!A.isFetching&&ae.fetching&&(ae.answerAt=ae.at),
ae.fetching=!!A.isFetching},[A.isFetching]),U(()=>{let ae=de.current;de.current=H,Z&&ae&&!H&&A.refetch?.()},[H,Z]),U(()=>{if(!se||Te.current===se)return;let ae=Number(ke)*1e3||0,Ue=re.current,_t=Ue.answerAt||
Math.max(A.dataUpdatedAt??0,A.errorUpdatedAt??0),dw=A.isFetching?Ue.at>=ae:!!(A.data||A.isError)&&_t>=ae;Te.current=se,(!ae||!dw)&&A.refetch?.()},[se,A.isFetching]),U(()=>{let ae=L&&L.state!=="done"&&
L.state!=="checking",Ue={fast:!!ae,pollDoctor:!!ae&&H};n(_t=>_t.fast===Ue.fast&&_t.pollDoctor===Ue.pollDoctor?_t:Ue)},[L?.state,H]);let X=o((ae,Ue=null)=>{if(T.some(_t=>_t.id===ae)){f(_t=>ae===_t.page&&
Ue===null?_t:Zp(ae,_t.visit+1,Ue));try{e.storage.set("page",ae)}catch{}}},"go"),ee=F(X);ee.current=X,U(()=>cm((ae,Ue)=>ee.current(ae,Ue)),[]),U(()=>{r.state==="arrival"&&ee.current("build","new")},[r.
state]);let ue=o(()=>DA(s,E,v),"refresh"),te=o(()=>{l({hardwareWanted:!0}),D.navigate(gs)},"setUpDevice"),{liveOwner:me,pageLive:ie,frameRef:Be,buildFrame:at,playerTarget:Me,gamesProfile:fe,metadataScope:nt,
readMetadata:Oe,retainingEmulator:We,retainingBuild:nr,actionsReady:Xt,canUseBackend:dn,canHandoff:Mn,canMovePlayer:Le}=FA({backend:x,canOpenPlayer:w,status:E,page:K,buildPlayer:u}),rt=K==="emulator",
[je,pn]=M(()=>({id:qA(e),reload:0})),[Zt,Tr]=M(!1),[go,It]=M(null),[un,rr]=M(!1),Or=!!(je.id&&je.id!==ht),He=Xt&&Or,lt=Ae({queryKey:[j,"gameBuildStatus",fe,je.id,nt],queryFn:o(ae=>Oe(ae,Ue=>sl(Ue,je.id)),
"queryFn"),enabled:He,refetchInterval:He&&rt&&ie?5e3:!1,refetchOnWindowFocus:rt&&ie,retry:!1}),Jt=lt.data?.game,{games:bo,shelf:Pn,demo:Ir,gameList:vt,catalogPick:Dr,seedPlay:xo}=OA({enabled:Xt,showingGames:K===
"games",usingShelf:K==="games"||K==="build",gamesProfile:fe,metadataScope:nt,readMetadata:Oe,selectedId:je.id});QA({emulator:We?je.id:null,inline:nr?at:null,refetchBuild:lt.refetch,refetchShelf:bo.refetch,
isCurrentGateway:v});let kt=Pn.isError?Ze(Pn.error,"list your games"):null,W=vt.find(ae=>ae.id===je.id),$=lt.data?.code==="NO_GAME"&&!lt.isFetching&&!lt.isError,Ke=Or&&(N||We)&&$,be=Ke||je.id===ht||!je.
id?Ir:Jt?{...Dr??W,...Jt}:Dr??W??null,Ne=zA({frameRef:ie?Be:null,target:Me,profile:fe,selection:je,game:be}),Et=Ne?null:lt.isError?Ze(lt.error,"read the game build"):kt;U(()=>{if(Ke){pn(ae=>({id:null,
reload:ae.reload}));try{e.storage.set(Gl,null)}catch{}}},[Ke,je.id]),U(()=>{rt&&Ne&&Tr(!0)},[rt,Ne?.id]),U(()=>{rt&&N&&me===null&&Vt("page")},[rt,N,me]),U(()=>()=>kn("page"),[]);let Dt=Yo({id:Ne?.id??
null,reload:je.reload,game:Jt,queryFn:Gi(Ne?.id,()=>!!be&&w()),enabled:(N||We)&&Zt&&!!Ne&&ie,canRequest:Xt&&!!be,target:Me}),Gt=F(null),yo=jo(lt.isError?null:Jt,Dt.data),rw=!!(ie&&yo&&go!==yo),Fl=N&&!G&&
(Zt||rt),fs=(Fl||We)&&ie&&Ne&&Dt.data?.url&&!Dt.isError&&!Dt.data.error?`${Me}:${Ne.id}:${je.reload}:${Dt.data.url}`:null,wi=!!(Fl||fs)&&ie&&rt,Jp=nr||!N&&wi,Ao=ar({ctx:e,frameKey:fs,frameRef:Be,onAnnotate:o(
ae=>Sa(e,Ne,ae,dn),"onAnnotate"),visible:wi}),ow=o(()=>Ka(e,Ne,Ao.snap,dn),"ask"),Wl=lt.isError?null:Jt,_p=mg(Wl,Xt&&rt&&ie),sw=Xt&&rt&&ie&&Wl?.id===Ne?.id&&_p&&!_p.thumb?Wl?.id:null,iw=wi&&Ao.frame.ready&&
!Ao.frame.paused,aw=UA({ctx:e,frameKey:fs,frameRef:Be,gameId:sw,playing:iw,snap:Ao.snap,canUseBackend:dn}),jl={ctx:e,page:K,go:X,refresh:ue,refreshing:S,backend:x,doctor:A,gateway:k,status:E,viaProfile:C,
install:Y,pluginUpdate:J,hardwareOn:O,setUpDevice:te,buildSelection:d,buildPending:p,buildPlayer:u,retainingBuild:nr,changeBuildPending:y,selectBuild:b,games:Pn,gameList:vt,libraryError:kt,gamesChanged:o(
()=>{s.invalidateQueries({queryKey:[j,"games"]})},"gamesChanged"),play:o(ae=>{xo(ae),pn(Ue=>({id:ae,reload:Ue.reload+1}));try{e.storage.set(Gl,ae)}catch{}X("emulator")},"play"),player:{game:Ne,gameError:Et,
query:Dt,focused:Ao.focused,rebuilt:rw,capturesOpen:un,ask:ow,fullScreen:o(()=>{Gt.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>It(yo),"later"),reload:o(()=>pn(ae=>({id:Ne.
id,reload:ae.reload+1})),"reload"),refresh:o(()=>{ue(),pn(ae=>({id:ae.id,reload:ae.reload+1}))},"refresh"),toggleCaptures:o(()=>rr(ae=>!ae),"toggleCaptures")}},Ll=!G&&(N||Jp),$p=N?null:a(HA,{backend:x,
gateway:k,onRefresh:ue,refreshing:S,status:E},"off"),lw=Ll?a(Ho.Provider,{value:{key:Me,actionsReady:Xt,canUseBackend:dn},children:a(VA,{page:B,shell:jl},K)},"page"):G?a(lp,{flow:r},"first-run"):$p,vi=G?
"cs-fr-pad":Ll?B.pad??null:null,Hl=N&&I&&!G?R.find(ae=>!ae.hardware&&!ae.complete):null,cw=Ll&&B.OverPlayer?a(B.OverPlayer,{shell:jl},"over"):null,eu=Fl||fs?ie?a(xr,{ctx:e,frameKey:fs,frameRef:Be,game:Ne,
gameError:Et,onLoad:aw,player:Dt,ready:Ao.frame.ready,stageRef:Gt,visible:wi,over:cw},"player"):rt?a(Lo,{onBring:o(()=>Vt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(
su,{className:"h-full",style:{height:"100%"},children:m("div",{className:"cs-page","data-page":K,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?
"hidden":void 0,"--cs-hermes":`url("${Lp.hermes}")`,"--cs-cart":`url("${Lp.cart}")`},children:[a(xl,{},"style"),!G&&a(XA,{update:J},"update-card"),!G&&a(ZA,{update:J},"update-dialog"),G?null:a(LA,{nav:{
page:K,playing:!!(eu&&Ne&&Dt.data?.url)},onGo:X,onRefresh:ue,pages:T,update:J,viaProfile:C},"nav"),m("div",{className:vi?`cs-pad ${vi}`:"cs-pad",children:[a(YA,{},"background"),Hl?m("div",{className:"\
cs-repair",role:"status",children:[a(z,{name:"warning",size:14}),a("span",{children:`${ip[Hl.id]} needs attention: ${Hl.title.toLowerCase()} again to keep building games.`}),a(q,{onClick:o(()=>D.navigate(
gs),"onClick"),size:"sm",variant:"outline",children:"Repair"})]},"repair"):null,lw,G?null:eu,!G&&vi&&Mn&&be&&B.BelowPlayer?a(B.BelowPlayer,{shell:jl,canMovePlayer:Le},"side"):null,!G&&Jp?$p:null,vi?null:
a(Eh,{ctx:e},"foot")]},"pad")]})})}o($S,"StudioContents");var LJ={id:j,name:"hermretro",register(e){am(e),AA(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(MA,{ctx:e}),"render")}),e.registerMany([{id:"page",area:ru,data:{
path:vo},render:o(()=>a(nw,{ctx:e}),"render")},{id:"nav",area:au,order:60,data:{codicon:"game",label:"HermRetro",path:vo}},{id:"open",area:nu,data:{id:`${j}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>D.navigate(vo),"run")}}])}};export{LJ as default};
