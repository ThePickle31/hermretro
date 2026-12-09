/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Embeds provider logos (page/shared/art/providers/): each belongs to its company, is used only to name its
 * provider and is not covered by the MIT licence; its source is beside it in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 4bb47ede2d8ea35e8df8e27d4d240307d041d18b7b26a476efd645f6be41eeab
 * body: sha256 a16663fdbb0847b14eee38a033e43d2ed8cddc147d77364fcc0776f0cc1f9e67
 */
var Ty=Object.defineProperty;var o=(e,t)=>Ty(e,"name",{value:t,configurable:!0});import{atom as we,Button as U,Codicon as G,CopyButton as bi,Dialog as Kt,DialogContent as St,DialogFooter as Nt,DialogHeader as at,DialogTitle as lt,host as T,Input as xi,ListRow as ju,MessageTextContent as ls,
PALETTE_AREA as Fu,randomUuid as Ur,ROUTES_AREA as Lu,SandboxedFrame as Hu,ScrollArea as Yu,SegmentedControl as Vu,SIDEBAR_NAV_AREA as Qu,Tip as ct,useQuery as ge,useQueryClient as Oe,useTheme as Xu,useValue as te}from"@hermes/plugin-sdk";
import{createContext as pn,memo as xo,useCallback as ve,useContext as je,useEffect as q,useId as Ao,useLayoutEffect as ke,useMemo as ae,useRef as W,useState as P,useSyncExternalStore as Zu}from"react";
import{jsx as a,jsxs as h}from"react/jsx-runtime";var j="hermretro",yo="/hermretro",ht="demo",Ai={id:ht,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ke="hermretro",Ju=`hermes plugins enable ${j}`,cs=`/settings?tab=plugins&agent=${j}&profi\
le=${Ke}`,wo=`/capabilities?tab=plugins&plugin=${j}`,re="HermRetro";var me=Object.freeze({activity:`plugin.${j}.activity`,asset:`plugin.${j}.asset`,asset_info:`plugin.${j}.asset_info`,asset_restore:`plugin.${j}.asset_restore`,assets:`plugin.${j}.assets`,benchmark:`plu\
gin.${j}.benchmark`,benchmark_batch_delete:`plugin.${j}.benchmark_batch_delete`,benchmark_compare:`plugin.${j}.benchmark_compare`,benchmark_cover:`plugin.${j}.benchmark_cover`,benchmark_export:`plugin\
.${j}.benchmark_export`,benchmark_keep:`plugin.${j}.benchmark_keep`,benchmark_lineup_delete:`plugin.${j}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${j}.benchmark_lineup_save`,benchmark_play:`\
plugin.${j}.benchmark_play`,benchmark_prompt_delete:`plugin.${j}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${j}.benchmark_prompt_save`,benchmark_rate:`plugin.${j}.benchmark_rate`,benchmark_run:`\
plugin.${j}.benchmark_run`,benchmark_run_start:`plugin.${j}.benchmark_run_start`,benchmark_run_stop:`plugin.${j}.benchmark_run_stop`,benchmark_runs:`plugin.${j}.benchmark_runs`,benchmark_setup_save:`p\
lugin.${j}.benchmark_setup_save`,benchmark_timeline:`plugin.${j}.benchmark_timeline`,benchmark_transcript:`plugin.${j}.benchmark_transcript`,build:`plugin.${j}.build`,build_restore:`plugin.${j}.build_\
restore`,builds:`plugin.${j}.builds`,capture_image:`plugin.${j}.capture_image`,captures:`plugin.${j}.captures`,device_install:`plugin.${j}.device_install`,doctor:`plugin.${j}.doctor`,first_run:`plugin\
.${j}.first_run`,game_build_status:`plugin.${j}.game_build_status`,game_delete:`plugin.${j}.game_delete`,game_go_back:`plugin.${j}.game_go_back`,game_image:`plugin.${j}.game_image`,game_inspect:`plugi\
n.${j}.game_inspect`,game_install:`plugin.${j}.game_install`,game_jobs:`plugin.${j}.game_jobs`,game_thumb:`plugin.${j}.game_thumb`,game_update:`plugin.${j}.game_update`,game_updates:`plugin.${j}.game_\
updates`,games:`plugin.${j}.games`,install:`plugin.${j}.install`,player:`plugin.${j}.player`,presentations:`plugin.${j}.presentations`,releases:`plugin.${j}.releases`,remove_tools:`plugin.${j}.remove_\
tools`,reset:`plugin.${j}.reset`,reset_plan:`plugin.${j}.reset_plan`,status:`plugin.${j}.status`,studio_claude_sign_in:`plugin.${j}.studio_claude_sign_in`,studio_profile:`plugin.${j}.studio_profile`}),
cK=me.activity,_u=me.asset,$u=me.asset_info,yi=me.asset_restore,ep=me.assets,tp=me.benchmark,np=me.benchmark_batch_delete,rp=me.benchmark_compare,op=me.benchmark_cover,sp=me.benchmark_export,ip=me.benchmark_keep,
ap=me.benchmark_lineup_delete,lp=me.benchmark_lineup_save,cp=me.benchmark_play,dp=me.benchmark_prompt_delete,up=me.benchmark_prompt_save,pp=me.benchmark_rate,fp=me.benchmark_run,wi=me.benchmark_run_start,
mp=me.benchmark_run_stop,hp=me.benchmark_runs,gp=me.benchmark_setup_save,bp=me.benchmark_timeline,Ul=me.benchmark_transcript,xp=me.build,Ap=me.build_restore,yp=me.builds,wp=me.capture_image,vp=me.captures,
kp=me.device_install,ds=me.doctor,Mn=me.first_run,Ep=me.game_build_status,us=me.game_delete,Kp=me.game_go_back,Sp=me.game_image,Np=me.game_inspect,Cp=me.game_install,Bp=me.game_jobs,Rp=me.game_thumb,Gl=me.
game_update,Mp=me.game_updates,Pp=me.games,Pn=me.install,Gr=me.player,vi=me.presentations,Tp=me.releases,ki=me.remove_tools,Op=me.reset,zl=me.reset_plan,Ct=me.status,dK=me.studio_claude_sign_in,Ei=me.
studio_profile;var zr,Ki,jt=we(0),vo=new Map,Tn=new Map;function Ip(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Ip,"newDiscovery");function ko(){try{return T.state.profile?.
get?.()??null}catch{return null}}o(ko,"activeProfile");var Ci=o(()=>T.activeConnectionId?.()??T.state.connectionId?.get()??null,"ambientConnection");function Me(){let e=Ci(),t=ko();if(zr?.connectionId!==
e||zr?.profile!==t){let n=zr,r=JSON.stringify([e,t]);if(n){let i=n.discovery.selection;n.connectionId&&i?.route?.connectionId===n.connectionId?vo.set(n.key,i):vo.delete(n.key)}zr={connectionId:e,profile:t,
key:r,stamp:Symbol(),discovery:Ip(vo.get(r))},n&&Ki?.(n)}return zr}o(Me,"routingVisit");function Dp(e,t){Ki=t;let n=T.state.connectionId?.listen?.(Me),r=T.state.profile?.listen?.(Me);e.onDispose?.(()=>{
n?.(),r?.();let i=zr;zr=void 0,Ki=void 0,vo.clear();for(let{pending:s}of Tn.values())for(let l of s)l();Tn.clear(),i&&t(i)})}o(Dp,"watchRouting");var tt=o(()=>Me().discovery,"currentRouting");function qp({
owner:e=Me(),rescan:t=!1}={}){if(e!==Me())return null;let{ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Ip(null,t?0:r,n),Ki?.(e),e.discovery}o(qp,"forgetRoute");var Wl=o((e,t)=>JSON.stringify(
[e??"local",t]),"routeKey"),Si=o((e,t)=>Wl(t?.connectionId??e.connectionId,ze(t)??e.profile),"targetRouteKey"),Ni=o((e,t)=>(Tn.get(e)?.deletedAt??0)>t,"deletedAfter"),mn=o((e,t,n=0)=>!Ni(Si(e,t),n),"r\
outeStillPresent");async function jl(e,t,n={},r,i=jt.get()){let s=Si(e,t),l=o(()=>!Ni(s,i),"stillPresent");if(!l())return{stillPresent:l,revision:i};let c=Tn.get(s)??{deletedAt:0,pending:new Set};Tn.set(
s,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.add(u);let p;try{let m=t?T.requestProfile(t,Ct,n,r):T.request(Ct,n,r);p=await Promise.race([m,d])}catch(m){if(l())throw m}finally{c.pending.
delete(u),!c.deletedAt&&!c.pending.size&&Tn.get(s)===c&&Tn.delete(s)}return{data:p,stillPresent:l,revision:i}}o(jl,"readRouteStatus");function Up(e,t){let n=Me(),r=Wl(t?.connectionId??e.connectionId,ze(
t)??Ke),i=Tn.get(r)??{deletedAt:0,pending:new Set};i.deletedAt=jt.get()+1,Tn.set(r,i);let s=o((c,d)=>c?.route&&Wl(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of vo)s(d)&&vo.delete(c);
let l=n.discovery;s(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of i.pending)c();jt.set(i.deletedAt)}o(Up,"forgetDeletedStudio");var fn=class extends Error{static{o(this,"S\
tudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function gt(){let{selection:e,ambientStudio:t}=tt();
return e?.profile===Ke?e:t||ko()===Ke?{route:null,profile:null}:null}o(gt,"studioTarget");var Gp=3e4;function ze(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}o(ze,"routeProfile");
async function Oy(e,t){if(typeof T.profileRoutes!="function"||typeof T.requestProfile!="function")return[];let n=await T.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(i=>+(ze(i)===Ke)*2+ +(!!e.
connectionId&&i?.connectionId===e.connectionId),"rank");return[...n].sort((i,s)=>r(s)-r(i))}o(Oy,"profileRoutes");async function*zp(e,t,n){let r=jt.get(),i=new Set;for(;t();){let s=jt.get(),l=await Oy(
e,t),c=n?l.filter(d=>ze(d)===Ke):l.filter(d=>(d?.profile??ze(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;let u=Si(e,d);if(!i.has(u)){
i.add(u);try{let{data:p,stillPresent:m}=await jl(e,d,{},void 0,r),f=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&f&&(yield{data:p,route:d,profile:ze(d),stillPresent:m,revision:r})}catch{}
if(n&&!Ni(u,r))return}}if(!c.some(d=>Ni(Si(e,d),s)))return}}o(zp,"probeRoutes");async function Fl(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,resume:o(()=>n??=Fl(e),"resume")}}o(
Fl,"nextCandidate");function Wp(e,t){return Fl(zp(e,t,!1))}o(Wp,"findRoute");function jp(e,t){return Fl(zp(e,t,!0))}o(jp,"readStudioRoute");var Mi=pn(()=>!0);function le(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(le,"describeRequestError");var Fp=we(
null);function Hp(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:ko(),connectionId:Ci()}}o(Hp,"backendTarget");async function Ll(e,t,n,r,i=null,s=null){let l=Hp(
i,s);return t===Ct?{...await jl(e,i,n,r),profile:s,target:l}:{data:i?await T.requestProfile(i,t,n,r):await T.request(t,n,r),profile:s,target:l}}o(Ll,"requestBackend");function Bt(e,t={},n){let r=Me(),
i=r.discovery;return Yp(r,i,()=>tt()===i,e,t,n)}o(Bt,"callBackend");function Lp(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Lp,"keepFallbackProbe");async function Iy(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Gp)return;t.scannedAt=Date.now(),Lp(t,Wp(e,()=>tt()===t))}let i=t.scan,s=await i;if(!n()||!s||!t.scan)return;if(t.scan===i){if(!s.stillPresent()){
Lp(t,s.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:s.route,profile:s.profile});return}}}o(Iy,"discoverFallback");async function Yp(e,t,n,r,i,s){let l=t.selection;if(l?.profile===
Ke)try{return await Ll(e,r,i,s,l.route,l.profile)}catch(d){if(!le(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Ll(e,r,i,s);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Ct&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!le(d).notLoaded||!n()||!t.selection?.route&&(await Iy(e,t,n,c),!n()))throw d;let u=t.selection;
if(!u?.route)throw d;try{return await Ll(e,r,i,s,u.route,u.profile)}catch(p){throw le(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}o(Yp,"callDiscoveredBackend");async function Dy(e,t,n,r){
let{data:i,profile:s,target:l,stillPresent:c,revision:d}=await Yp(e,t,n,Ct,r?{chat:r}:{});if(!n())return null;if(c()&&i?.ok&&i.profile&&!i.profile.is_studio&&i.profile.studio?.installed&&t.selection?.
profile!==Ke){let p=t.adoption??={first:jp(e,()=>tt()===t),waiters:0};p.waiters++;let m;try{for(m=await p.first;n()&&m&&!m.stillPresent();)m=await m.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=
null)}if(!n())return null;if(m?.stillPresent()&&(t.selection?.profile!==Ke&&(t.scan=null,t.selection={route:m.route,profile:Ke}),t.selection.route===m.route))return{data:{...m.data,via_profile:Ke,doctorTarget:Hp(
m.route,Ke)},stillPresent:m.stillPresent,revision:m.revision}}let u=s?{...i,via_profile:s}:i;return{data:u?.ok?{...u,doctorTarget:l}:u,stillPresent:c,revision:d}}o(Dy,"fetchStatus");var ar=[j,"status"],
Wr=[j,"doctor"],Bi;function Hl(e,t){return!t?.doctorTarget||mn(e,t.doctorTarget.route,t.routeRevision)}o(Hl,"statusTargetPresent");function Yl(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&
t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Yl,"statusMatchesSelection");function Vp(e){
Dp(e,n=>{Bi?.cancelQueries({queryKey:ar,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})});let t=jt.listen(()=>{Bi?.invalidateQueries({queryKey:ar,predicate:o(({queryKey:n,
state:r})=>!Hl({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})});e.onDispose?.(()=>{t(),Bi=void 0})}o(Vp,"startBackend");function Ri({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Ri,"cancelQuery");async function qy(e,t,n,r){let i=Me();if(i.profile!==n||i.connectionId!==r)return Ri(e),null;let s=i.discovery,l=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),c=l?.promise,d=o(()=>tt()===s&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=await Dy(i,s,d,t);if(!d()||!u)return null;if(u.stillPresent())
return u.data?.ok?{...u.data,routeVisit:i.stamp,routeRevision:u.revision}:u.data}return null}o(qy,"fetchStatusForQuery");async function Vl(e,t,n){if(!t())return Ri(e),null;try{let r=await n();return t()?
r:null}finally{t()||Ri(e)}}o(Vl,"fetchWhileCurrent");async function Uy(e,t){if(e?.route)return T.requestProfile(e.route,ds,{},6e4);if(!e)throw new Error("The toolchain profile is unavailable.");return Vl(
t,()=>e.profile===ko()&&e.connectionId===Ci(),()=>T.request(ds,{},6e4))}o(Uy,"fetchDoctor");function Ql(e,t=ko()){let n=e?.doctorTarget;return{queryKey:[...Wr,n?.profile??e?.via_profile??e?.profile?.name??
t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.version],queryFn:o(r=>Uy(n,r),"queryFn"),staleTime:o(r=>r.state.status==="success"&&r.state.data?.ok&&r.state.data.missing_required?.
length===0?6e4:0,"staleTime"),retry:!1}}o(Ql,"doctorQueryOptions");function Gy(e,t,n){let r=o(({state:s})=>Math.max(s.dataUpdatedAt,s.errorUpdatedAt),"settled"),i=e.getQueryCache().findAll({queryKey:ar}).
filter(({queryKey:s})=>s[3]===t&&s[4]===n).sort((s,l)=>r(l)-r(s))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}o(Gy,"lastStatus");function Qp({fast:e,pollDoctor:t,enabled:n=!0}){let r=Oe();
q(()=>{Bi=r},[r]);let i=te(T.state.gateway);te(T.state.connectionId??Fp),te(T.state.profile??Fp),te(jt);let s=Me(),{connectionId:l,profile:c}=s,d=te(T.state.focusedSessionId),u=i==="open",p=o(()=>s===
Me(),"isCurrentGateway"),m=ge({queryKey:[...ar,d??null,c,l],queryFn:o(K=>qy(K,d,c,l),"queryFn"),enabled:n&&u,refetchInterval:e?4e3:3e4,staleTime:2e3,placeholderData:o(()=>Gy(r,c,l),"placeholderData"),
retry:!1}),f=m.data,g=!!f?.ok,b=f?.doctorTarget,A=o(()=>p()&&n&&u&&g&&!m.isError&&Hl(s,f)&&(!b||Yl(s,b)&&(f.routeVisit===s.stamp||!!b.route)),"canOpenPlayer"),x=!!(b&&Hl(s,f)&&(b.route||b.connectionId===
l&&b.profile===c)),v=ge({...Ql(m.data,c),enabled:n&&u&&g&&!m.isError&&x,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),y="checking";return u?m.isError?y=le(m.error).notLoaded?
"unavailable":"failed":m.data&&!m.data.ok?y="error":g&&(y="ok"):y="offline",{backend:y,canOpenPlayer:A,connected:u,doctor:v,gateway:i,isCurrentGateway:p,status:m}}o(Qp,"useBackend");async function Rt(e,t={},n){
let r=tt().selection?.route;return r?T.requestProfile(r,e,t,n):T.request(e,t,n)}o(Rt,"callStudio");function Pi(e,t){let n=Me();return r=>n!==Me()||!t()?(Ri(r),null):Rt(Gr,{id:e},3e4)}o(Pi,"studioPlaye\
rRequest");async function jr(e=Rt,{catalog:t=!1}={}){let n=await e(Pp,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.games))throw new Error(n?.error||"The games list could not\
 be read.");return n}o(jr,"readGamesShelf");async function Te(e,t={},n){let r=gt();if(!r)throw new fn;return r.route?T.requestProfile(r.route,e,t,n):T.request(e,t,n)}o(Te,"callStudioOnly");function _e(e,t){
let{message:n,notLoaded:r}=le(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}o(_e,"studioError");function zy(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,i,s){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${i}: one page owns each event`);e.set(r,{owner:i,doc:s})},declared:o(()=>new Map(e),"declared"),on(r,i){n(r);let s=t.
get(r)??new Set;return t.set(r,s),s.add(i),()=>s.delete(i)},emit(r,i){n(r);for(let s of[...t.get(r)??[]])try{s(i)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(zy,"createEv\
ents");var ps=zy(),Eo=o((e,t)=>ps.on(e,t),"on"),On=o((e,t)=>ps.emit(e,t),"emit");var fs=null;function Xp(e){return fs=e,()=>{fs===e&&(fs=null)}}o(Xp,"lendGo");async function Zl(e,t){try{return await T.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Zl,"insertText");
async function Wy(e,t,n,r){let i=o(s=>new Promise(l=>e.setTimeout(l,s)),"sleep");for(let s of[150,250,400,600,900]){if(await i(s),!r())return!1;if(await Zl(t,n))return!0}return!1}o(Wy,"insertWhenMount\
ed");var Xl=o(()=>T.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Jl(e,t,{fresh:n=!1,target:r=gt(),canUseBackend:i=o(()=>!0,"canUseBackend")}={}){if(!i())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);T.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let s=r.profile;if(!s&&!n){if(await Zl(null,t)){Xl();return}if(!i())return;let c=T.state.focusedSessionId.get();if(c&&await Zl(c,t)){Xl();return}}if(!i())
return;if(typeof T.newChat=="function")try{if(await(s?T.newChat(r.chatRoute??s):T.newChat()),await Wy(e,"new",t,i)){Xl();return}}catch{}if(!i())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
T.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}o(Jl,"\
sendPromptToChat");function jy(e){return typeof e.source=="boolean"?e.source:"install"in e?e.install?.mode!=="game":typeof e.projectRoot=="string"}o(jy,"hasSource");var bt=o(e=>!!e&&e.id!==ht&&!jy(e),
"chatless");function hn(e,t,n=null,r=()=>!0){if(r()){if(t.id===ht)return n?Jl(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!bt(t)){if(n&&On("games.chatPromptRequested",{game:t,prompt:n}),fs){fs("build",t.
id);return}try{e.storage.set("page","build"),e.storage.set("buildSelected",t.id)}catch{}T.navigate(yo)}}}o(hn,"openGameChat");var Zp=`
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
`;var Jp=`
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
`;var _p=`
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
`;var $p=`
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
`;var Ot={primary:"var(--ui-text-primary)",secondary:"var(--ui-text-secondary)",tertiary:"var(--ui-text-tertiary)",quaternary:"var(--ui-text-quaternary)",stroke:"var(--ui-stroke-tertiary)",fill:"var(--u\
i-bg-quaternary)",good:"var(--ui-green)",warn:"var(--ui-yellow)",bad:"var(--ui-red)"},_l={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},col:{display:"flex",flexDirection:"column",gap:6,
minWidth:0},muted:{color:Ot.tertiary,fontSize:12,lineHeight:1.5},faint:{color:Ot.quaternary,fontSize:11,lineHeight:1.5},code:{background:Ot.fill,borderRadius:4,color:Ot.primary,fontSize:12,overflowWrap:"\
anywhere",padding:"4px 8px",userSelect:"text"}},$="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",gn="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var ef="96px",tf=`
/* New Game shelf: the games being worked on, standing on the level's floor (--cs-at-ground, from the platformer background) */
.cs-b-attract > .cs-b-shelf, .cs-b-attract > .cs-b-shelf-probe { position: absolute; }
.cs-b-shelf-probe { height: 0; width: 0; }
.cs-b-attract { --cs-b-cap: 38px; }
/* the cartridges' bottoms on the ground's top; their captions hang below it, over the ground, at a fixed height */
.cs-b-shelf { align-items: flex-end; bottom: calc(var(--cs-at-ground, ${ef}) - var(--cs-b-cap)); display: flex; gap: 26px; left: 50%; pointer-events: none; transform: translateX(-50%); }
.cs-b-attract:has(> .cs-b-shelf) .cs-b-new { padding-bottom: calc(var(--cs-at-ground, ${ef}) + 140px); }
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
(--ui-text-tertiary)); border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: grid; font: 700 18px ${$}; justify-content: center; width: 100px; }
.cs-b-shelf-more:hover, .cs-b-shelf-more:focus-visible { border-color: var(--ui-accent); color: var(--ui-accent); }
.cs-b-shelf-more:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 4px; }
`;function Ti(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,i=(r.match(/[\d.]+/g)||[]).map(Number),s=r.startsWith("color(")?255:1;if(i.length>=3&&(i.length<4||i[3]>.5))
return{css:r,rgb:i.slice(0,3).map(l=>l*s)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Ti,"backgroundOf");var Fy=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,Ly=/^#[0-9a-f]{6}$/i;var lr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),ms=o(e=>typeof e=="string"&&e.length<=4e6&&Fy.test(e)?e:"","cleanImage"),nf=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&Ly.test(t)):null,"cleanColors");function rf(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[lr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:lr(
n,600)]))}o(rf,"cleanMetadata");function Hy(e,t){let n=nf(e?.colors),r=nf(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:lr(e?.id,200),name:lr(e?.name,120),role:lr(e?.role,40),
metadata:rf(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:ms(e?.image)}}o(Hy,"cleanMark");var $l=o(e=>Array.isArray(e)?e.slice(0,20).map(Hy).filter(t=>t.id):[],"cleanMarks");function of(e){
return{target:{name:lr(e?.target?.name,120),role:lr(e?.target?.role,40),metadata:rf(e?.target?.metadata)},note:lr(e?.note,2e3),image:ms(e?.image)}}o(of,"cleanNote");var nt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take"}),en=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks-taken"}),LK=Object.freeze(["full","screen",
"device"]),HK=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),ec=160,sf=144,af=850/1440,lf=.621177;var Vy=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","z","Z","x","X","Enter","Shift","p","P"]),Qy="input, textarea, select, [contenteditable]",Xy="button, a[href], [role=button], [role=tab],\
 [role=radio], [role=menuitem], [role=menuitemradio]",Zy="[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",cf=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),Jy=2500;
function _y(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||"#3d7bff",background:Ti(e.parentElement,getComputedStyle).css,ink:t.color}}o(_y,"appColours");function $y({
accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cgv-background:${t}!important;--cgv-ink:${n}!important}`}o($y,"themeCss");function tc(e){let t=e.target;return!Vy.
has(e.key)||e.metaKey||e.ctrlKey||e.altKey||t?.closest?.(Qy)?!1:e.key==="Enter"?!t?.closest?.(Xy):!e.key.startsWith("Arrow")||!t?.closest?.(Zy)}o(tc,"forwardsGameKey");function cr({ctx:e,frameRef:t,visible:n,
onAnnotate:r=null,scopeRef:i=null,frameKey:s=null}){let[l,c]=P(!1),[d,u]=P(cf),[p,m]=P([]),f=W(new Map),g=W(0),b=W({}),A=W(!i),x=W(new Map);b.current={frameKey:s,onAnnotate:r,visible:n};let v=ve(S=>{try{
t.current?.contentWindow?.postMessage(S,"*")}catch{}},[]),y=ve((S,E={})=>v({cs:"cmd",...E,type:S}),[]),K=ve(()=>y(b.current.visible?nt.RELEASE:nt.HOLD),[]),w=W(""),k=ve(S=>{let E=t.current?$y(_y(t.current)):
"";E&&!(S&&E===w.current)&&(w.current=E,y(nt.THEME,{css:E}))},[]),N=ve(()=>{for(let[S,E]of x.current)y(nt.KEY,{key:S,code:E,down:!1});x.current.clear()},[]),C=ve(()=>{u(cf),m([]),x.current.clear();for(let S of f.
current.values())S();f.current.clear()},[]);q(C,[s,C]),q(()=>{if(!i)return;let S=o(E=>{A.current=!!(i.current&&E.target&&i.current.contains(E.target)),A.current||N()},"arm");return window.addEventListener(
"pointerdown",S,!0),window.addEventListener("focusin",S,!0),()=>{window.removeEventListener("pointerdown",S,!0),window.removeEventListener("focusin",S,!0)}},[]);let R=ve((S,E,O=Jy)=>new Promise(D=>{let z=++g.
current;f.current.set(z,(F=E)=>D(F)),y(S,{id:z}),e.setTimeout(()=>{f.current.has(z)&&(f.current.delete(z),D(E))},O)}),[]);q(()=>{let S=o((D,z)=>{let F=f.current.get(D);F&&(f.current.delete(D),F(z))},"\
answer"),E={[en.LISTENING]:()=>{C(),K(),k(!1)},[en.FOCUS]:D=>c(!!D.value),[en.SNAP]:D=>S(D.id,ms(D.url)),[en.STATE]:D=>{k(!1),u({key:b.current.frameKey,ready:!0,paused:!!D.paused,muted:!!D.muted,annotating:!!D.
annotating,recording:!!D.recording})},[en.MARKS]:D=>m($l(D.marks)),[en.TAKEN]:D=>S(D.id,{image:ms(D.image),marks:$l(D.marks)}),[en.NOTE]:D=>{b.current.onAnnotate?.(of(D))},[en.LOG]:D=>D.level==="error"&&
console.warn("[Chromatic player]",String(D.text??"").slice(0,500))},O=o(D=>{let z=t.current,F=D.data;z&&D.source===z.contentWindow&&F&&typeof F=="object"&&E[F.cs]?.(F)},"onMessage");return window.addEventListener(
"message",O),()=>window.removeEventListener("message",O)},[]),q(()=>{if(!n)return;let S=o(E=>{let O=E.type==="keydown";if(!O&&x.current.has(E.key)){x.current.delete(E.key),y(nt.KEY,{key:E.key,code:E.code,
down:!1});return}!t.current||!A.current||!tc(E)||(E.preventDefault(),E.repeat||(O&&x.current.set(E.key,E.code),y(nt.KEY,{key:E.key,code:E.code,down:O})))},"forward");return window.addEventListener("ke\
ydown",S),window.addEventListener("keyup",S),window.addEventListener("blur",N),()=>{window.removeEventListener("keydown",S),window.removeEventListener("keyup",S),window.removeEventListener("blur",N),N()}},
[n]),q(()=>{if(typeof MutationObserver!="function")return;let S=new MutationObserver(()=>k(!0));return S.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-m\
ode","data-hermes-theme"]}),()=>S.disconnect()},[]),q(K,[n,s]);let B=ve(S=>y(nt.PRESS,{action:S}),[]),M=ve(()=>R(nt.SNAP,""),[]),I=ve(()=>R(nt.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.
ready&&d.key===s,press:B},marks:p,snap:M,send:y,press:B,takeMarks:I}}o(cr,"usePlayerBridge");var hs="chromatic_present_game",Fr="chromatic_rom_build",df=new Set([Fr,"chromatic_web_preview"]),Oi="chromatic_build_report",dr="delegate_task";var nc=we(!1);function xt(){return!!nc.get()}o(xt,"isUpdating");function Ii(){return!!te(nc)}o(Ii,"useUpdating");function tn(e){nc.set(!!e)}o(tn,"setUpdating");var nn="hermretro is updating. You can s\
tart again in a moment.";async function Di(e,t){let n=await Te(yp,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(Di,"requestBuildSnapshots");function qi(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let i=Array.isArray(r.buildRefs)?r.buildRefs:[],s=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:s.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>i.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(qi,"snapshotFor");var ur=o(e=>e.key??e.path,"attachmentKey");function rc(e,t){let n=new Set(e.map(ur));return[...e,...t.filter(r=>!n.has(ur(r)))]}o(rc,"mergeAttachments");var uf=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var Ui=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],sc="async_delegation_complete",ew=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ie=o(e=>typeof e=="string"?e:"","text"),rn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),In=o((e,t=220)=>{let n=Ie(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function gs(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(gs,"helperStatus");var ff=o(e=>e.status!=="working","settled");function tw(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(tw,"withTail");
function nw(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(nw,"activityOf");function mf(e={},t,n=Date.now()){let r=t.payload??{},i=Ie(r.subagent_id);if(!i)
return e;let s=e[i],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!s&&!l&&t.type!=="subagent.complete"||s&&ff(s))return e;let c=t.type==="subagent.complete",d=c?gs(Ie(r.status),!0):
"working",u=t.type==="subagent.tool"&&Ie(r.tool_name)?{name:r.tool_name,text:In(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&In(r.text)?{text:In(r.
text)}:null,m=rn(r.duration_seconds),f={id:i,parentId:Ie(r.parent_id)||s?.parentId||null,depth:rn(r.depth)??s?.depth??1,goal:Ie(r.goal)||s?.goal||"",model:Ie(r.model)||s?.model||null,delegationId:Ie(r.
delegation_id)||s?.delegationId||null,childSession:Ie(r.child_session_id)||s?.childSession||null,taskIndex:rn(r.task_index)??s?.taskIndex??0,taskCount:rn(r.task_count)??s?.taskCount??1,status:d,activity:nw(
s?.activity??null,t.type,u,p),tail:u?tw(s?.tail??[],u):s?.tail??[],summary:c&&In(r.summary||r.text,400)||null,startedAt:s?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[i]:f},b=Object.keys(
g);for(let A of b.slice(0,Math.max(0,b.length-60)))delete g[A];return g}o(mf,"reduceHelpers");function hf(e={},t=[],n=Date.now()){let r=e;for(let i of Array.isArray(t)?t:[]){let s=Ie(i?.subagent_id),l=r[s];
if(!s||l&&ff(l))continue;let c=gs(Ie(i.status)),d=rn(i.started_at),u=Ie(i.last_tool);r={...r,[s]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:s,parentId:Ie(i.parent_id)||l?.parentId||null,depth:rn(i.depth)??l?.depth??1,goal:Ie(i.goal)||l?.goal||"",model:Ie(i.model)||l?.model||null,delegationId:Ie(i.delegation_id)||l?.delegationId||null,childSession:Ie(
i.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(hf,"rosterHelpers");function pf(e,t){return{
index:rn(e.task_index)??t,status:gs(Ie(e.status)||(e.error?"failed":"completed"),!0),summary:In(e.summary||e.error,400)||null,duration:rn(e.duration_seconds),subagentId:Ie(e.subagent_id)||null,model:Ie(
e.model)||null}}o(pf,"outcomeOf");var oc=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function gf(e){if(!e||typeof e!="object")return null;let t=oc(e.results),n=Ie(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>In(d,400)):[],i=oc(e.refused).map(pf),s=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ie(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!i.some(u=>u.index===d)):s.map((d,u)=>u),c=[];return s.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:i,units:oc(e.units).
map(d=>({delegationId:Ie(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>rn(u)!=null):[]})),results:t.map(pf)}}o(gf,"delegationOf");var rw={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},ow=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,sw=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function iw(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(iw,"metadataOf");function aw(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let s=[...e.matchAll(sw)];return s.map((l,c)=>{let d=s[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:gs(l[2],!0),summary:In(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",i=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:gs(t,!0),summary:In(
r,400)||null,duration:i?Number(i):null}]:[]}o(aw,"noticeTasks");function Gi(e){return e?.display_kind?e.display_kind===sc:ew.test(Ie(e?.text??e?.content))}o(Gi,"isHelperNotice");function zi(e,t=Ie(e?.
text)||Ie(e?.content)){let n=iw(e),r=Ie(e?.display_text)||Ie(n.display_text),i=ow.exec(r.trim()),s=aw(t),l=rn(n.task_count)??(s.length||1),d=(rn(n.failed_count)??s.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=i?rw[i[1]]??(/Issues/.test(i[1])?d:"failed"):s.length?d:"done";return{delegationId:Ie(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:In(
i?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?s[0]?.summary??null:null,count:l,tasks:s,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(zi,"helperNotice");function Wi(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Wi,"noticesOf");function ji(e,t,n){let r=[t.delegationId,...t.
units.filter(s=>s.indexes.includes(n)).map(s=>s.delegationId)],i=null;for(let s of r.flatMap(l=>l?e.get(l)??[]:[]))i=s.tasks.find(l=>l.index===n)??(s.tasks.length||s.early?null:{index:n,status:s.outcome,
summary:null,duration:null})??i;return i}o(ji,"noticedTask");var lw=new Set(["added","changed","removed"]),cw=new Set(["passed","failed","not run","blocked","needs review"]),dw=100,uw=9,pw=160,bn=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),bs=o((e,t,n)=>Array.isArray(e)?e.map(r=>bn(r,n)).filter(Boolean).slice(0,t):[],"lines");function ic(e,t,n=null){let r=bn(e,pw);return r?{reason:r,notVerified:bs(t,8,300),notCurrent:bn(n,300)}:null}
o(ic,"normalizeUnfinished");function ac(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(ac,"mergeUnfinished");function lc(e){if(!e||typeof e!="object")return null;let t=bn(e.title,60),n=bn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(i=>({
id:bn(i?.id,uw),text:bn(i?.text,100),result:cw.has(i?.result)?i.result:"not run"})).filter(i=>i.id&&i.text).slice(0,dw);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(i=>({
kind:lw.has(i?.kind)?i.kind:"changed",text:bn(i?.text,140),asset:bn(i?.asset,4096)})).filter(i=>i.text).slice(0,8),tested:bs(e.tested,6,100),untested:bs(e.untested,6,100),checks:r,difficulty:bn(e.difficulty,
240),notes:bs(e.notes,3,200),suggestions:bs(e.suggestions,4,60),unfinished:ic(e.unfinished,e.notVerified)}}o(lc,"normalizeReport");var xs=o(e=>`${e.id} · ${e.text}`,"checkLine");function bf(e){let t=e?.
checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(xs)],failed:t.filter(r=>r.result==="failed").map(xs),untested:[...e?.untested??[],...t.
filter(r=>!n.has(r.result)).map(r=>`${xs(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(bf,"reportLines");var Ko=o((e,t)=>String(e??"")===Oi?lc(t):null,"reportOf");function on(e){if(e&&typeof e=="object")return e._multimodal?on(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(on,"toolResultObject");function Af(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Af,"toolBuildRef");function yf(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(yf,"jsonValue");function xf(e){let t=yf(e);return t&&typeof t=="object"?t:null}o(xf,"callArgs");function Ft(e,t,n){let r=xf(n);if(t==="to\
ol_call"){let i=yf(r?.calls??(r?.name?[r]:null)),s=Array.isArray(i)?i:i&&typeof i=="object"?[i]:[];if(s.length)return s.map((l,c)=>({id:e==null||s.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:xf(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(Ft,"unwrapCalls");function Fi(e){let t=on(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Fi,"toolFailed");function fw(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(i=>i?.severity==="error"&&typeof i.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(fw,
"engineError");var mw=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],hw=16;function Lr(e){
if(!e||typeof e!="object")return null;let t={};for(let n of mw){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
i=>typeof i=="string"?i:String(i?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,hw).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(Lr,"stepArgs");function Li(e,t,n=!0){let r=on(t),i=n&&e===Fr?Af(t,r):null;if(!r&&!i)return null;let s=r??{},l=s.structuredContent&&typeof s.structuredContent=="object"?s.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(s.images)?s.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===Oi&&s.ok===!0?lc(s.report):null,
p=String(e??"")===hs&&s.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),f=String(e??"")===dr?gf(s):null;return{error:(c(s.error)??fw(s,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:i,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(s.studio?.note):null,unfinished:p?ic(s.unfinished?.request,s.unfinished?.notVerified,s.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(s.reportedAt)&&
s.reportedAt>0?s.reportedAt:null,...f?{helpers:f}:{}}}o(Li,"stepInfo");function Dn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Dn,"withInfo");var gw=new Set(["signature","projection","data","type"]);function cc(e,t){if(Array.isArray(e))e.forEach(n=>cc(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))gw.has(n)||cc(r,t)}}o(cc,"nestedReasoning");function bw(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(i=>{let s=typeof i=="string"?i.trim():"";s&&!n.includes(s)&&n.push(s)},"keep");for(let i of Array.isArray(t)?t:[t])r(typeof i=="string"?i:[i?.summary,i?.thinking,
i?.content,i?.text].find(s=>typeof s=="string"&&s.trim())),cc(i,r);return n.join(`

`)}o(bw,"detailsText");function wf(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(wf,"displayRows");function vf(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(i=>typeof i=="string"&&i.trim())?.trim()??bw(n?.reasoning_details)}o(vf,"storedThough\
t");function kf(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(kf,"settledThoughts");function Ef(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Ef,"thoughtBeforeWords");var Hi=we(null),So=we({});function Sf({gameId:e,...t}){So.set({...So.get(),[e]:t})}o(Sf,"notePresented");var dc=o(()=>Hi.get(),"buildShowing"),pr=we({});function No(e,t){let n=pr.get();pr.set({...n,[e]:{
seq:(n[e]?.seq??0)+1,text:t}})}o(No,"injectBuildDraft");var Ne=we({}),Yi=o(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),fr=we(new Set),Lt=new Map,As=o(e=>Lt.
has(e),"isBuildSession"),Kf=new Map,Nf=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating",
"tool.start","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...Ui],Co=we(null),Vi=o((e,{key:t,id:n,
origin:r})=>Co.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Qi=o(()=>Co.set(null),"closeHelperPanel"),Cf=o(()=>typeof Ur=="function"?Ur():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.
random().toString(16).slice(2)}`,"newId");async function uc(){let e=gt()?.route;if(!e||typeof T.retainProfile!="function")return;let t=ze(e)??"default";if(!Kf.has(t))try{Kf.set(t,await T.retainProfile(
e,{spawnPriority:"foreground"}))}catch(n){console.warn("[hermretro] could not keep the studio profile connection open:",le(n).message)}}o(uc,"retainChatRoute");async function Bf(e,t){if(!Ne.get()[e]?.
items.some(r=>r.held))return;let n=(await qe("config.get",{key:"show_reasoning",session_id:t},1e4).catch(()=>null))?.value;(n==="1"||n==="0")&&Se(e,r=>({...r,items:kf(r.items,n==="1")}))}o(Bf,"settleT\
houghts");async function qe(e,t={},n){let r=gt();if(!r)throw new fn;let{route:i}=r;return i?T.requestProfile(i,e,t,n,{spawnPriority:"foreground"}):T.request(e,t,n)}o(qe,"chatRequest");function Rf(e=[]){
let t=new Set(e);for(let[n,r]of Lt)t.has(r)&&Lt.delete(n);for(let n of t)Ne.get()[n]&&Se(n,r=>({...r,runtime:null,opening:!1,busy:!1,missing:!0,deleted:!0}))}o(Rf,"forgetDeletedChats");function Se(e,t){
let n=Ne.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},i=t(r);i!==r&&Ne.set({...n,[e]:i})}o(Se,"patchChat");var pc=new Set(["openai-codex","openai-api"]),Xi=o((e,t)=>pc.has(e)&&t?.fast===!0,"hasFastMode"),Mf=new Map;async function Zi(e,t){let n=Ne.get()[e];return n?.runtime?(Se(e,r=>({...r,heldPick:{...r.heldPick??
{},...t}})),n.busy?{ok:!0,held:!0}:qn(e)):{ok:!1}}o(Zi,"pickBuildModel");async function qn(e,{confirmed:t=!1}={}){let n=Ne.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Se(e,
i=>({...i,applyingPick:!0}));try{if(r.model&&r.provider){let l=await qe("config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:
{}});if(l?.confirm_required)return Se(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Se(e,c=>Dn(c,{model:r.model,provider:r.
provider}))}r.effort&&(await qe("config.set",{session_id:n.runtime,key:"reasoning",value:r.effort}),Se(e,l=>Dn(l,{reasoning_effort:r.effort})));let i=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof i==
"boolean"&&(await qe("config.set",{session_id:n.runtime,key:"fast",value:i?"fast":"normal"}),Se(e,l=>Dn(l,{fast:i}))),Se(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,m=c&&c!==r?c:null;return m?
{...p,heldPick:m}:p});let s=Ne.get()[e];return s?.heldPick&&!s.busy&&qn(e),{ok:!0}}catch(i){let{message:s}=le(i);return Mf.set(e,Date.now()),Se(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;
return p}),T.notify({kind:"error",message:`Could not switch: ${s}`}),{ok:!1}}}o(qn,"applyBuildPick");async function Pf(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ne.get()[e];if((Mf.get(e)??
0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(i=>setTimeout(i,25)):await qn(e)}return{ok:!0}}o(Pf,"settleBuildPick");function Tf(e){Se(e,t=>{let{heldPick:n,
pickConfirm:r,applyingPick:i,...s}=t;return s})}o(Tf,"cancelBuildPick");var xw=200;function Aw(e){let t=Wi(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let i=r.info?.helpers;return r.name===dr&&(r.state==="running"||i&&!i.results.length&&i.started.some(s=>!ji(t,
i,s)))}))}o(Aw,"helpersMayRun");async function Of(e){let t=Ne.get()[e];if(!(!t?.runtime||!Aw(t.items??[])))try{let n=await qe("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Se(e,
r=>({...r,helpers:hf(r.helpers,n.subagents)}))}catch{}}o(Of,"refreshHelpers");async function Ji(e,t){let n=Ne.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(s=>qe("subagent.in\
terrupt",{session_id:n,subagent_id:s}).then(l=>l?.found===!1?"It had already finished.":null,l=>le(l).message))),i=r.find(Boolean);i&&r.every(Boolean)&&T.notify({kind:"error",message:`Could not stop t\
he helper: ${i}`})}o(Ji,"stopHelpers");async function If(e,t,n=null){let r=Ne.get()[e]?.runtime;return r?qe("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:xw,...n?{cursor:n}:{}}):
null}o(If,"readHelperTranscript");function yw(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(yw,"messageText");function ww(e,t,n,r){if(!e)return null;let{steps:i,finished:s}=e;if(r===i.length){let c=i[n];return!s.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=i.filter(c=>c.name===
t.name&&!s.has(c));return l.length===1?l[0]:null}o(ww,"matchingStep");function Un(e,t=!1,n=null,r=!1,i=!1){let s=[],l=wf(n),c=new Map,d=!1,u=null,p=0,m=0,f=null,g=r?new Map:null,b=o(()=>{if(d){let x=s.
findLast(v=>v.kind==="user"&&!v.followup)?.at??null;s.push({kind:"end",status:"complete",at:u,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),A=o((x,v,y,K,w)=>{let k={id:`history-${p++}`,gatewayId:x.
id,name:x.name,args:Lr(x.args),report:Ko(x.name,x.args),state:x.name===Fr?"unknown":"done",startedAt:v},N=s[s.length-1];return r&&Object.assign(k,{sent:x.args,call:`${K}:${y}`,member:w}),N?.kind==="to\
ols"?N.tools.push(k):s.push({kind:"tools",tools:[k]}),k},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let v=yw(x),y=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,K=y===null?null:y*1e3;if(x.role==="user"){if(!v.trim())continue;if(Gi({...x,text:v})){let k=zi(x,v);b(),s.push({kind:"user",text:k.title,at:K,notice:k});continue}let w=x.display_kind===
"steer";w||b(),s.push({kind:"user",text:v,at:K,followup:w})}else if(x.role==="assistant"){d=!0,i&&s.push({kind:"call",number:++m,at:K,took:K&&f?(K-f)/1e3:null});let w=vf(x,l);w&&s.push({kind:"thought",
open:!1,held:!0,text:w,at:K}),v.trim()&&s.push({kind:"assistant",open:!1,text:v,at:K});for(let k of Array.isArray(x.tool_calls)?x.tool_calls:[]){let N=k?.id??null,C=k?.function?.name??k?.name,R=g?.get(
N)??0,B=Ft(N,C,k?.function?.arguments??k?.args).map((M,I)=>A(M,K,N,R,I));g?.set(N,R+1),N&&c.set(N,{name:C,steps:B,finished:new Set})}}else if(x.role==="tool"){d=!0;let w=x.tool_call_id??null,k=x.name??
x.tool_name,N=c.get(w),C=Ft(w,k,x.args),R=v||x.content,B=on(R),M=Fi({result:B}),I=C.length===1&&(!N||N.steps.length===1),S=N?.name==="tool_call"&&C.length===1&&["tool_call","tool"].includes(C[0].name),
E;S&&(I||M)?E=N.steps.filter(O=>!N.finished.has(O)):E=C.map((O,D)=>{let z=ww(N,O,D,C.length)??A(O,K,w,(g?.get(w)??0)-1);return z.args=z.args??Lr(O.args),r&&(z.sent=z.sent??O.args),z});for(let O of E)O.
finishedAt=K,K&&O.startedAt&&(O.duration=Math.max(0,(K-O.startedAt)/1e3)),I&&typeof w=="string"&&y!==null&&(O.resultCall={id:w,timestamp:y}),R&&(r&&(O.returned=R),O.info=Li(O.name,R,I)??O.info,M?O.state=
"failed":O.state==="unknown"&&(O.info?.buildRef||B?.ok===!0||B?.structuredContent?.success===!0)&&(O.state="done")),N?.steps.includes(O)&&N.finished.add(O);N&&(S||N.finished.size===N.steps.length)&&c.
delete(w)}K&&(u=K),i&&(f=K)}if(t)for(let[x,{steps:v,finished:y}]of c)for(let K of v.filter(w=>!y.has(w)))Object.assign(K,{state:"running",callId:x,turn:null});else b();return s}o(Un,"historyItems");var Bo=o(e=>e.items[e.items.length-1],"lastItem");function Ye(e){let t=Bo(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(Ye,"sea\
lText");function Df(e,t,n,r){let i=Bo(e);return i?.kind===t&&i.open?{...e,items:[...e.items.slice(0,-1),{...i,text:i.text+n}]}:{...e,items:[...Ye(e).items,{kind:t,open:!0,text:n,at:r}]}}o(Df,"appendTe\
xt");function fc(e,t,n){if(!t)return e;let r=o(i=>i.callId===t&&i.state==="running"&&i.turn===(e.turn??null),"matches");for(let i=e.items.length-1;i>=0;i--){let s=e.items[i];if(s.kind==="user"&&!s.followup||
s.kind==="end")break;if(s.kind==="tools"&&s.tools.some(r)){let l=[...e.items];return l[i]={...s,tools:s.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(fc,"updateTool");function Hr(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Hr,"touched");function vw(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===dr&&r.state==="running"))return!0}return!1}o(vw,"waitsOnHelpers");function ys(e,t){return e.activity===t?e:{...e,activity:t}}o(ys,"withActi\
vity");function Yr(e,t,n=Date.now()){let r=Ye(e).items.map(i=>i.kind==="tools"&&i.tools.some(s=>s.state==="running")?{...i,tools:i.tools.map(s=>s.state==="running"?{...s,state:t==="interrupted"?"stopp\
ed":"done"}:s)}:i);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
Yr,"endTurn");function _i(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(_i,"lostTurns");function qf(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Gi(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(qf,"queuedTurns");var mc=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Uf(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let i=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Bo(e)?.kind===
"end"))return e;if(Ui.includes(t.type)){let s=mf(e.helpers,t,i);return s===e.helpers?e:vw(e)?Hr({...e,helpers:s},i):{...e,helpers:s}}switch(t.type){case"message.start":{let s=!e.busy||Bo(e)?.kind==="e\
nd",[l,...c]=s?e.queued??[]:[];if(n.display_kind===sc){let d=zi(n);e={...Ye(e),items:[...Ye(e).items,{kind:"user",text:d.title,at:i,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:i}:{...l,at:i};e={...Ye(e),items:[...Ye(e).items,d],queued:c}}return{...Ye(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:i,lastEventAt:i}}case"message.delta":{if(n.text==null)return Ye(e);let s=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+s.length<=c)return e;s=n.offset<c?s.slice(c-n.offset):s,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return s?Hr(ys({...Df(e,"assistant",s,i),turnText:(e.turnText??0)+s.length},
"writing"),i):e}case"reasoning.delta":case"thinking.delta":{let s=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Hr(ys(s?Df(e,"thought",s,i):e,"thinking"),i):e}case"reason\
ing.available":return e.busy&&n.text?Hr({...e,items:Ef(e.items,String(n.text),i)},i):e;case"status.update":{let s=String(n.kind??"");return/compress|compact/.test(s)&&e.busy?Hr(ys(e,"compacting"),i):e.
activity==="compacting"&&s==="ready"?ys(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?Ye(e):{...Ye(e),items:[...Ye(e).items,{kind:"assistant",open:!1,text:String(n.text),at:i}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Hr(ys(e,"preparing"),i):e;case"tool.start":{if(n.tool_id!=null&&fc(e,n.tool_id,u=>u)!==e)return e;let s=Ye(e),l=Ft(n.tool_id??`t${i}`,String(
n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:Lr(u.args),report:Ko(u.name,u.args),preview:n.preview??n.context??null,state:"running",startedAt:i})),c=Bo(s),d=c?.
kind==="tools"?[...s.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...s.items,{kind:"tools",tools:l}];return{...s,items:d,activity:"tool",lastEventAt:i}}case"tool.progress":{let s={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return Hr(fc(e,n.tool_id,l=>({...l,progress:s})),i)}case"tool.complete":{let s=Ft(n.tool_id||`t${i}`,String(n.name??""),n.args),l=o(u=>({...u,
args:u.args??Lr(n.args),report:u.report??Ko(u.name,s[0]?.args),state:Fi(n)?"failed":"done",summary:n.summary??null,finishedAt:i,duration:typeof n.duration_s=="number"?n.duration_s:u.startedAt?(i-u.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Li(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&s.length===1),progress:null}),"done"),c=fc(e,n.tool_id,l);return{...c!==
e?c:{...Ye(e),items:[...Ye(e).items,{kind:"tools",tools:s.map(u=>l({id:u.id,name:u.name,args:Lr(u.args),report:Ko(u.name,u.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:i}}case"message\
.complete":{if(!e.busy&&Bo(e)?.kind==="end")return e;let s=Ye(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(s={...s,items:[...s.items,{kind:"assistant",open:!1,text:l,
at:i}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(s={...s,items:[...s.items,{kind:"error",text:String(c)}]}),Yr(s,n.status==="interrupted"?"interrupted":
c?"error":"complete",i)}case"approval.request":case"clarify.request":{let s=n.request_id??n.prompt_id??null;return s&&e.items.some(l=>l.requestId===s)?e:{...Ye(e),waiting:!0,lastEventAt:i,items:[...Ye(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:s}]}}case"approval.settled":case"clarify.settled":{let s=n.request_id??n.prompt_id??null,l=e.items.map(c=>s&&c.requestId===
s&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let s=Dn(e,n);if(!Array.isArray(n.pending))return s;let l=_i(n.pending),
c=s.lost??[],u=l.length!==c.length||l.some((p,m)=>p.id!==c[m].id)?{...s,lost:l}:s;return l.length&&u.busy&&n.running===!1?{...u,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:u}case"error":{let s={
...Ye(e),items:[...Ye(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Yr(s,"error",i):{...s,busy:!1,waiting:!1}}default:return e}}o(Uf,"reduceChat");var hc=new Map;function kw(e){return!!(e?.busy&&e.items.some(t=>t.kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(kw,"toolRunning");function Ew(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.
items.filter(l=>l.requestId).map(l=>l.requestId)),i=e.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),s=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method===
"approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}}));return s.length||i.some((l,c)=>l!==e.items[c])?{...e,items:[...i,...s],waiting:s.length>0||i.some(l=>l.requestId&&!l.answered)}:e}
o(Ew,"mergeOpenRequests");async function Kw(e){hc.delete(e);let t=Ne.get()[e];if(!(!t?.runtime||!t.busy)){try{let n=await qe("session.resume",{session_id:e,omit_messages:!0}),r=(Array.isArray(n?.open_requests)?
n.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Se(e,i=>{let s=Ew(i,r);return n?.running===!1&&!r.length&&s.busy?Yr(s,"complete"):s}),Se(e,i=>i.unreachable?
{...i,unreachable:0}:i),!Ne.get()[e]?.busy&&Ne.get()[e]?.heldPick&&qn(e)}catch{Se(e,n=>({...n,unreachable:(n.unreachable??0)+1}))}Ne.get()[e]?.busy&&Ro(e,kw(Ne.get()[e])?2500:4e3)}}o(Kw,"checkOpenRequ\
ests");function Ro(e,t=1200){hc.has(e)||hc.set(e,setTimeout(()=>{Kw(e)},t))}o(Ro,"schedulePromptCheck");var ws={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function $i(e,t){let n=Ne.get()[e];if(!(n?.runtime||n?.opening)){t??=n?.game,Se(e,r=>({...r,game:t,opening:!0,failure:null})),await uc();try{let r=await qe("session.resume",{session_id:e,display_projection:!0},
6e4),i=r?.session_id;i&&Lt.set(i,e);let s=typeof r?.running=="boolean"?r.running:!!Ne.get()[e]?.busy,l=r?.pending??r?.info?.pending_submissions,c=Date.now(),d=Un(r?.messages,s,r?.display_messages);Se(
e,u=>({...Dn(u,r?.info),runtime:i,opening:!1,items:d,queued:qf(l,c),lost:_i(l),lostFailure:null,missing:!1,busy:s,turn:null,activity:s?u.activity??"thinking":null,turnStartedAt:s?u.turnStartedAt??Date.
now():null,lastEventAt:Date.now(),unreachable:0})),t&&Sw(e,t,d),Of(e)}catch(r){let{message:i}=le(r),s=r?.code===4007||/^session not found$/i.test(i.trim());Se(e,l=>({...l,opening:!1,failure:i,missing:s}))}}}
o($i,"openBuildChat");async function Sw(e,t,n){let r=n.flatMap(l=>l.kind==="tools"?l.tools:[]).filter(l=>l.name===Fr&&l.state==="unknown"&&l.resultCall&&!l.args?.sourcePath);if(!r.length)return;let i=await Di(
t,e).catch(()=>!1),s=new Set(r.filter(l=>qi(l,i)));s.size&&Se(e,l=>({...l,items:l.items.map(c=>c.kind==="tools"&&c.tools.some(d=>s.has(d))?{...c,tools:c.tools.map(d=>s.has(d)?{...d,state:"done"}:d)}:c)}))}
o(Sw,"confirmStoredBuilds");async function vs(e){if(Ne.get()[e]?.opening)return;for(let[r,i]of Lt)i===e&&Lt.delete(r);Se(e,r=>({...r,runtime:null,seq:null,epoch:null,segments:{},failure:null})),await $i(
e);let n=Ne.get()[e];n?.runtime&&n.busy&&Ro(e)}o(vs,"reopenBuildChat");async function gc(e,t=null){await uc();let n={...t?.model&&t?.provider?{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.
effort}:{},...typeof t?.fast=="boolean"&&pc.has(t?.provider)?{fast:t.fast}:{}},r=await qe("session.create",{hidden:!0,source:"gui",...n},6e4),i=r?.stored_session_id??r?.session_id,s=r?.session_id,l=r?.
info;if(!i||!s)throw new Error("Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(n.
model&&(l?.model!==n.model||l?.provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for the new conversation. Your message was not sent.`);return Lt.set(s,i),Se(i,
c=>({...Dn(c,l),runtime:s,title:e,items:[]})),i}o(gc,"createBuildChat");async function Vr(e,t,n=t,r=[],{mustLand:i=!1,assetChange:s=null}={}){if(xt())return T.notify({kind:"warning",message:nn}),!1;if(!Ne.
get()[e]?.runtime&&(await $i(e),xt()))return T.notify({kind:"warning",message:nn}),!1;let l=Ne.get()[e],c=l?.runtime&&!l.busy&&l.heldPick?await Pf(e):{ok:!0},d=Ne.get()[e];if(s&&(d?.assetChange!==s||!Yi(
d)))return!1;let u=Date.now(),p=!!d?.runtime,m=!!d?.lost?.length,f=!!d?.busy||m,g=Cf();if(Se(e,b=>({...b,busy:p&&!m,activity:p&&!m?"thinking":b.activity,turnStartedAt:p&&!m?b.busy&&b.turnStartedAt?b.turnStartedAt:
u:b.turnStartedAt,lastEventAt:u,items:[...Ye(b).items,{kind:"user",text:n,at:u,submission:g,followup:!!b.busy,...s?{assetChange:s}:{},...b.info?.model?{model:b.info.model,effort:b.info.effort??""}:{},
...r.length?{attachments:r}:{}}]})),!d?.runtime)return Se(e,b=>({...b,items:[...b.items,{kind:"error",text:"This conversation could not be opened, so the message was not sent."}]})),!i;if(!c.ok)return Se(
e,b=>Yr({...b,items:[...b.items,{kind:"error",text:"The model change did not go through, so the message was not sent.",resend:{text:t,shown:n,attachments:r}}]},"error")),!i;Ro(e);try{let b=r.length?`${r.
map(uf).join(`
`)}
${t}`:t,A=await qe("prompt.submit",{session_id:d.runtime,submission_id:g,text:b});f&&(A?.status==="queued"||A?.status==="streaming")&&Se(e,x=>{let v=x.items.findIndex(N=>N.submission===g);if(v===-1)return x;
let y={...x.items[v],followup:!1},K=x.items.filter(N=>N.submission!==g);if(A.status==="queued")return{...x,items:K,queued:[...x.queued??[],y]};let w=K.findIndex((N,C)=>C>=v&&N.kind==="end"),k=w===-1?v:
w+1;return{...x,items:[...K.slice(0,k),y,...K.slice(k)]}})}catch(b){let{message:A}=le(b);return Se(e,x=>Yr({...x,items:[...x.items,{kind:"error",text:A,resend:{text:t,shown:n,attachments:r}}]},"error")),
/not.?found|4007|unknown session/i.test(A)&&vs(e),!i}return!0}o(Vr,"sendBuildChat");async function bc(e){let t=Ne.get()[e];t?.runtime&&await qe("session.interrupt",{session_id:t.runtime}).catch(()=>{})}
o(bc,"stopBuildChat");async function Gf(e){let t=Ne.get()[e];if(!(!t?.runtime||t.resuming)){if(xt()){T.notify({kind:"warning",message:nn});return}Se(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await qe(
"session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,i=n?.pending??n?.info?.pending_submissions??[];for(let l of _i(i)){if(xt()){Se(e,c=>({...c,resuming:!1})),T.notify({kind:"\
warning",message:nn});return}await qe("prompt.resolve_unknown",{session_id:r,admission_id:l.id})}let s=Array.isArray(i)&&i.some(l=>l?.status==="queued");Se(e,l=>({...l,lost:[],resuming:!1})),s||await Vr(
e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){Se(e,r=>({...r,resuming:!1,lostFailure:le(n).message}))}}}o(Gf,"resumeBuildChat");async function xc(e,t,n){
let r=Ne.get()[e];if(!r?.runtime)return;let i=t.payload??{},s;if(t.requestId&&t.kind==="clarify")s=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await qe("clarify.lock",{request_id:t.requestId,question_id:l,
answer:c??""})}catch(l){if(!le(l).notLoaded)throw l;if((await qe("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")s=qe("approval.respond",{session_id:r.runtime,choice:n,...i.request_id?{request_id:i.request_id}:{}});else{let l=i.prompt_id??i.request_id,c=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");s=qe("clarify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await s;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),c=typeof n=="string"?[ws[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));Se(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,
answered:l,answers:c}:u)}))}catch(l){T.notify({kind:"error",message:`Could not answer Hermes: ${le(l).message}`})}}o(xc,"answerBuildPrompt");function xn(e){let t=gt();t&&typeof T.openSession=="functio\
n"&&T.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>T.notify({kind:"error",message:`Could not open the chat: ${le(n).message}`}))}o(xn,"openInFullChat");var dt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Mo=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Po=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function ea({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||dt(e.path);return h("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(G,{name:"close",size:10})}):null]})}o(ea,"AttachmentCh\
ip");var It=pn(null),Ec=pn(!1),Gn=new Map,An=new Map,na=new Set,mr=new Set,wc=we(0),zf=200,Ac=32*1024*1024,Nw=15e3,ks={state:"loading"},Wf={state:"none"},ta=0,yc=0,vc=!1,jf=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),kc=o(e=>Gn.get(e)??An.get(e),"findAsset"),Ff=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>Nw,"expired");function Kc(e){let t=An.get(e);t&&(ta-=t.bytes,An.delete(e),na.delete(e))}o(Kc,"dropCac\
hedAsset");function Cw(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),i=An.size<zf&&ta+r<=Ac;if(!(r>Ac||!e.listeners.size&&!i))for(e.bytes=r,An.set(e.
key,e),e.listeners.size||na.add(e.key),ta+=r;An.size>zf||ta>Ac;)Kc(na.values().next().value??An.keys().next().value)}o(Cw,"keepCachedAsset");async function Bw(e){let{path:t,version:n,root:r}=e,i=Wf;try{
let s=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,c=await Te(_u,{path:t,root:r,...l?{version:l}:s?{at:s}:{}},2e4);i=
c?.ok&&typeof c.dataUrl=="string"?{state:"ok",asset:c}:{state:"none",code:c?.code??null}}catch{}if(Gn.get(e.key)===e&&!(!e.listeners.size&&(Gn.delete(e.key),i.state!=="ok"))){e.result=i,e.failedAt=i.state===
"ok"?0:Date.now(),Cw(e);for(let s of e.listeners)s(i)}}o(Bw,"loadAsset");function Rw(){for(vc=!1;yc<4&&mr.size;){let e=mr.values().next().value;if(mr.delete(e),!e.listeners.size){Gn.delete(e.key);continue}
yc+=1,Bw(e).finally(()=>{yc-=1,Lf()})}}o(Rw,"pumpAssets");function Lf(){!vc&&mr.size&&(vc=!0,queueMicrotask(Rw))}o(Lf,"scheduleAssetPump");function Sc(e,t,n,r){let i=jf(e,t,n),s=kc(i),l=Ff(s);if(s?l?(Kc(
i),s.result=ks,s.failedAt=0,mr.add(s)):An.delete(i)&&(An.set(i,s),na.delete(i)):(s={key:i,path:e,version:t,root:n,listeners:new Set,result:ks,failedAt:0},mr.add(s)),Gn.set(i,s),s.listeners.add(r),Lf(),
l)for(let c of s.listeners)c(s.result);else s.result!==ks&&r(s.result);return()=>{s.listeners.delete(r),s.listeners.size||queueMicrotask(()=>{s.listeners.size||Gn.get(i)!==s||(mr.delete(s)||s.result!==
ks)&&Gn.delete(i)})}}o(Sc,"subscribeAsset");function To(...e){let t=new Set(e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,i]of An)n(i)&&Kc(r);for(let[r,i]of Gn)
n(i)&&(Gn.delete(r),mr.delete(i));wc.set(wc.get()+1)}o(To,"forgetAsset");function Nc(){return te(wc)}o(Nc,"usePutBack");function Ht(e,t){let n=Nc(),r=je(It),i=je(Ec),s=e?jf(e,t,r):null,l=s&&!i?Ff(kc(s)):
!1,c=ve(d=>e&&!i?Sc(e,t,r,d):()=>{},[e,t,r,n,l,i]);return Zu(c,()=>s?kc(s)?.result??ks:Wf)}o(Ht,"useAsset");function hr(e,t){let n=je(It),r=Ht(e,t),{state:i,asset:s}=r,l=W(null);ke(()=>{i!=="loading"&&
(l.current=i==="ok"?{path:e,version:t,root:n,asset:s}:null)},[e,t,n,i,s]);let c=l.current;return i==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(hr,"useAssetPrevie\
w");var Hf=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Yf=new WeakMap;function gr(e,t){let n=t?t.join(","):"plain",r=Yf.get(e);if(r||(r=new Map,Yf.set(e,r)),r.has(n))return r.get(n);let i=document.
createElement("canvas");i.width=e.naturalWidth,i.height=e.naturalHeight;let s=i.getContext("2d");if(!s)return e;s.drawImage(e,0,0);try{let l=s.getImageData(0,0,i.width,i.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&Hf.has(p)){let m=d[Hf.get(p)];c[u]=m>>16&
255,c[u+1]=m>>8&255,c[u+2]=m&255}}s.putImageData(l,0,0)}catch{}return r.set(n,i),i}o(gr,"paintSheet");function Cc(e){return e<16?0:e/2-8}o(Cc,"spriteOriginX");function Qr(e,t,n,{width:r,height:i,left:s,
top:l,scale:c,flip:d=!1}){let u=Cc(r);for(let p of n??[]){let m=u+(Number(p.x)||0),f=Number(p.y)||0,g=!!p.flipX!==d,b=d?r-m-8:m,A=i-16-f;e.save(),e.translate(s+(b+(g?8:0))*c,l+(A+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(Qr,"drawSpriteFrame");function Vf(e){let t=e?.animations??[],n=o(r=>r.some(i=>i.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let i=t.find(s=>s.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(i&&n(i.frames))return{
...r,frames:i.frames,flip:!0}}return null}).filter(Boolean)}o(Vf,"spriteAnimations");function ra(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(ra,"spriteFrameMs");function Qf(e,t){
return Object.assign(e,{naturalHeight:t.naturalHeight,naturalWidth:t.naturalWidth})}o(Qf,"canvasImage");function Es({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:i,asset:s}=hr(e.path,e.version);return i==="none"?null:i==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${s.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${s.name} · ${s.width}×${s.height}`,
type:"button",children:a(zn,{animate:n==="lg",loaded:s})})}o(Es,"AssetThumb");function Xf({loaded:e,animate:t=!1,className:n="cs-b-spr"}){let r=W(null),i=Bc(e.dataUrl),s=e.sprite,l=s.moving?.frames?.length>
1?s.moving:null,c=t&&l?l.frames:null,[d,u]=P(0),p=ra(s.animSpeed);q(()=>{if(!c)return;let A=setInterval(()=>u(x=>(x+1)%c.length),p);return()=>clearInterval(A)},[c?.length,p]);let m=c?c[d%c.length]:s.standing?.
tiles,f=c?!!l.flip:!!s.standing?.flip,g=s.canvasWidth??s.frameWidth??16,b=s.canvasHeight??s.frameHeight??16;return ke(()=>{let A=r.current,x=A?.getContext?.("2d");if(!x||!i)return;let v=4;A.width=g*v,
A.height=b*v,x.imageSmoothingEnabled=!1,x.clearRect(0,0,A.width,A.height);let y=gr(i,s.palette??null);m?.length?Qr(x,y,m,{flip:f,height:b,left:0,scale:v,top:0,width:g}):x.drawImage(y,0,0,s.frameWidth??
g,s.frameHeight??b,0,0,g*v,b*v)},[i,m,f,g,b,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:n,ref:r,style:{aspectRatio:`${g} / ${b}`}})}o(Xf,"SpriteImage");function zn({loaded:e,animate:t=!1}){
return e.sprite?a(Xf,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(zn,"SheetFrame");function Zf({asset:e,className:t,fallback:n=null}){let{state:r,asset:i}=Ht(e.path,e.version);
return r!=="ok"?n:i.sprite?a(Xf,{className:t?`cs-b-spr ${t}`:"cs-b-spr",loaded:i}):a("img",{alt:"",className:t,draggable:!1,src:i.dataUrl})}o(Zf,"AssetImage");function Jf({assets:e,onOpen:t,size:n="sm",
max:r=6,freshFrom:i=null}){if(!e.length)return null;let s=e.slice(-r);return h("span",{className:"cs-b-strip",children:[...s.map(l=>a(Es,{asset:l,fresh:i!=null&&l.at!=null&&l.at>=i,onOpen:t,size:n},`${l.
path}#${l.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(Jf,"AssetStrip");function Bc(e){let[t,n]=P(null);return q(()=>{if(!e){n(null);return}
let r=!0,i=document.createElement("img");return i.onload=()=>r&&n(i),i.src=e,()=>{r=!1}},[e]),t}o(Bc,"useImage");function _f({image:e,frame:t,scale:n,className:r}){let i=W(null);return ke(()=>{let s=i.
current;if(!s||!e||!t?.w||!t?.h)return;let l=s.getContext?.("2d");l&&(s.width=t.w*n,s.height=t.h*n,l.imageSmoothingEnabled=!1,l.clearRect(0,0,s.width,s.height),l.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,
t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{className:r,ref:i})}o(_f,"FrameCanvas");function $f(e,t=16){try{let n=document.createElement("canvas");n.width=Math.min(e.naturalWidth,512),n.height=Math.
min(e.naturalHeight,512);let r=n.getContext("2d");if(!r)return[];r.drawImage(e,0,0);let{data:i}=r.getImageData(0,0,n.width,n.height),s=new Map;for(let l=0;l<i.length;l+=4){if(i[l+3]<128)continue;let c=`\
#${[i[l],i[l+1],i[l+2]].map(d=>d.toString(16).padStart(2,"0")).join("")}`;if(s.set(c,(s.get(c)??0)+1),s.size>Math.max(64,t))break}return[...s].sort((l,c)=>c[1]-l[1]).slice(0,t).map(([l])=>l)}catch{return[]}}
o($f,"imagePalette");var em=/(^|\s)@([^\s@]{0,40})$/,Rc=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later"),Mw={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",image:"\
Image"};function tm({items:e,query:t,index:n,onPick:r,onHover:i}){return h("div",{className:"cs-b-mention",role:"listbox",children:[h("div",{className:"cs-b-mention-head",children:[a("span",{className:"\
cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((s,l)=>h("button",{"aria-selecte\
d":l===n,className:"cs-b-mention-row",onClick:o(()=>r(s),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>i(l),"onMouseEnter"),role:"option",type:"button",children:[a(Pw,
{asset:{path:s.path,version:`list:${s.modifiedAt}`}}),a("b",{children:s.name}),a("span",{className:"cs-faint",children:Mw[s.kind]??"Image"})]},s.path)):e?a("p",{className:"cs-small cs-faint",children:t?
"No asset matches that.":`No pictures yet. They show up here as ${re} draws them.`}):null]})}o(tm,"MentionPicker");function nm(e,t){let[n,r]=P(null);return q(()=>{if(!e){r(!1);return}let i=!0;return Te(
ep,{game:e},2e4).then(s=>i&&r(s?.ok&&Array.isArray(s.assets)?s.assets:!1)).catch(()=>i&&r(!1)),()=>{i=!1}},[e,t]),n}o(nm,"useProjectAssets");function Pw({asset:e,size:t="sm",animate:n=!1}){let{state:r,
asset:i}=Ht(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th ${t}${r==="loading"?" loading":""}`,children:r==="ok"?a(zn,{animate:n,loaded:i}):null})}o(Pw,"AssetTile");function oa(e,t,n=""){let r=pr.get(),i=r[e];pr.set({...r,[e]:{seq:(i?.seq??0)+1,text:n,attach:t}})}o(oa,"attachToBuild");function rm({busy:e,disabled:t,placeholder:n,onSend:r,onStop:i,stored:s=null,status:l=null,
picker:c=null,game:d=null,fresh:u=!1,ask:p=null}){let[m,f]=P(""),[g,b]=P([]),[A,x]=P(null),[v,y]=P(0),K=te(pr)[s??""]??null,w=W(null),k=nm(A&&d?d.id:null,A?"open":"closed"),N=(A?.query??"").toLowerCase(),
C=Array.isArray(k)?k.filter(S=>!N||String(S.name).toLowerCase().includes(N)||String(S.file??"").toLowerCase().includes(N)).slice(0,8):k===!1?[]:null;q(()=>{if(K&&!K.used){pr.set({...pr.get(),[s??""]:{
...K,used:!0}}),K.attach?.length&&b(E=>rc(E,K.attach)),K.text&&f(E=>E.trim()?`${E.trimEnd()}
${K.text}`:K.text);let S=o(()=>w.current?.focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(S):S()}},[K?.seq,s]),ke(()=>{let S=w.current;S&&(S.style.height="auto",S.style.
height=`${Math.min(S.scrollHeight,200)}px`)},[m]);let R=o((S,E)=>{let O=d?em.exec(S.slice(0,E??S.length)):null;O?(x({start:(E??S.length)-O[2].length-1,query:O[2]}),y(0)):x(null)},"track"),B=o(S=>{if(!S||
!A||t)return;let E=w.current,O=E?.selectionStart??m.length,D=`${m.slice(0,A.start)}${m.slice(O)}`.replace(/^\s+$/,"");f(D),b(z=>rc(z,[{path:S.path,name:S.name}])),x(null),Rc(()=>{E?.focus?.(),E?.setSelectionRange?.(
A.start,A.start)})},"choose"),M=o(()=>{let S=w.current,E=S?.selectionStart??m.length,O=m.slice(0,E),D=O&&!/\s$/.test(O)?" @":"@",z=`${O}${D}${m.slice(E)}`;f(z),x({start:E+D.length-1,query:""}),y(0),Rc(
()=>{S?.focus?.(),S?.setSelectionRange?.(E+D.length,E+D.length)})},"openPicker"),I=o(async()=>{let S=m.trim();!S&&!g.length||t||u&&!await r(S,g)||(f(""),b([]),x(null),u||r(S,g))},"send");return p?h("d\
iv",{className:"cs-b-comp asking",children:[l,p,e?a("div",{className:"cs-b-comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(ct,{label:`Stop ${re}`,children:h("button",{"aria-label":"Stop",
className:"cs-b-stop",onClick:i,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):h("div",{className:"cs-b-comp",children:[l,A&&d&&!t?a(tm,{index:v,
items:C,onHover:y,onPick:B,query:A.query}):null,g.length?a("div",{className:"cs-b-chips",children:g.map(S=>a(ea,{item:S,disabled:t,onRemove:o(E=>b(O=>O.filter(D=>ur(D)!==ur(E))),"onRemove")},ur(S)))}):
null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>x(null),"onBlur"),onChange:o(S=>{f(S.target.value),R(S.target.value,S.target.selectionStart)},"onChange"),onKeyDown:o(S=>{if(A&&
d){let E=C?.length??0;if(S.key==="Escape"){S.preventDefault(),x(null);return}if(E&&(S.key==="ArrowDown"||S.key==="ArrowUp")){S.preventDefault(),y(O=>(O+(S.key==="ArrowDown"?1:E-1))%E);return}if(E&&(S.
key==="Enter"||S.key==="Tab")&&!S.shiftKey){S.preventDefault(),B(C[Math.min(v,E-1)]);return}}S.key==="Enter"&&!S.shiftKey&&!S.nativeEvent?.isComposing&&(S.preventDefault(),I())},"onKeyDown"),placeholder:n,
ref:w,rows:1,value:m}),h("div",{className:"cs-b-comp-row",children:[d?a(ct,{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:h(U,{"aria-label":"\
Mention an asset",disabled:t,onClick:M,size:"sm",variant:"ghost",children:["@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(ct,{label:`Stop ${re}`,
children:h("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:i,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"\
cs-b-send",disabled:t||!m.trim()&&!g.length,onClick:I,type:"button",children:[a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(rm,"BuildComposer");var yn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],sa=o(e=>yn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),
"effortLabel");function Xe(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(s,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(s,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,
"");let r=[];for(let s of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(s)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${s}`:r.push(s)}return{name:r.map(s=>/^gpt$/i.test(s)?"GPT":/^[a-z]/.test(
s)?s[0].toUpperCase()+s.slice(1):s).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(Xe,"modelName");var om=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"pro\
viderMark");function Wn(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,i)=>[r.slug,n.filter(s=>s===n[i]).length>
1?n[i]+(t[i][1]??"").toLowerCase():n[i]]))}o(Wn,"providerMarks");var sm=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Mc=o((e,t,n="a file")=>r=>{let i=dt(r?.path??r?.file_path)||n;return[`${e} ${i}`,`${t} ${i}`]},"fileWords"),
Tw={music:"music",sound:"sound","music sound":"music and sound"},Ow=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(i=>i?.kind))].sort(),n=t.filter(i=>i==="music"||i==="sound"),r=n.
length===0?"art":n.length===t.length?Tw[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),Iw={project_create:["Creating the project","Created the project"],
project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:Ow,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
`Reading the ${sm(e)} guide`,`Read the ${sm(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Mc("Writing","Wrote"),
patch:Mc("Editing","Edited"),read_file:Mc("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=dt(e?.image_url)||"an image";return[`Looking at ${t}`,`\
Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},ia=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status","build_report"]),Pc=new Set(["rom_build","web_build","web_preview","present_game"]),$e=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTo\
ol");function st(e){let t=$e(e.name),n=Iw[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;let i=t.replace(/[_.]/g," ");
return[`Using ${i}`,`Used ${i}`]}o(st,"stepWords");function im(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;if($e(e.name)==="terminal"&&
e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(im,"stepDetail");function am(e,t){return typeof e!="string"||!/\.(png|gif|jpe?g|webp)$/i.test(e)?null:Mo(e)?e.replace(/^file:\/\//,
""):Po(t,e)}o(am,"imagePath");function lm(e,t){return e.state!=="done"||!$e(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>am(n,t)).filter(n=>n&&jn(n)==="Playtest frame")}o(lm,"capture\
dFrames");function cm(e,t){let n=[],r=o(i=>{let s=am(i,t);s&&!n.includes(s)&&n.push(s)},"add");r(e.image);for(let i of e.info?.images??[])r(i);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);
for(let i of e.info?.assetPaths??[])r(i);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(cm,"stepImages");function jn(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.
test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(jn,"ass\
etKind");var Dw=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function dm(e,t){let n=[],r=0;for(let i of String(e??"").matchAll(Dw)){let s=i[2].trim().replace(/^file:\/\//,""),l=Mo(s)?
s:Po(t,s);l&&(n.push({type:"text",text:e.slice(r,i.index)}),n.push({type:"image",path:l,line:i[0]}),r=i.index+i[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(i=>i.type===
"image"||i.text.trim())}o(dm,"replySegments");function Ks(e,t){return e.flatMap(n=>dm(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:jn(r.path),step:"In th\
e reply",at:n.at??null})))}o(Ks,"replyAssets");function qw({asset:e,line:t,onOpen:n,featured:r}){let i=Ao(),{state:s,code:l,asset:c}=hr(e.path,e.version);if(s==="none")return ls?a(ls,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(s==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return h("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:i,onClick:o(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(zn,{loaded:c})}),h("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(qw,"ReplyImage");var Yt=xo(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let i=dm(e.text,t),s=Ks(
[e],t),l=[];return i.forEach((c,d)=>{if(c.type==="image"){let u=s.find(f=>f.path===c.path),p=a(qw,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(ls?a(ls,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));function Fn(e){let t=[],n=null;return e.forEach((r,i)=>{r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${i}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0)}),t}o(Fn,"deriveTurns");function Xr(e,t){let n=[],r=[],i=[],s=null,l=null,c=null,d=e.items.some(N=>N.kind==="clarify");for(let N of e.items)if((N.kind===
"assistant"||N.kind==="thought")&&!N.held&&N.text.trim())n.push({type:N.kind==="thought"?"thought":"text",item:N});else if(N.kind==="tools")for(let C of N.tools){let R=$e(C.name),B=R==="build_report"&&
C.state!=="failed"?C.info?.report??C.report:null;B&&(l=B,c=C.info?.reportedAt??C.finishedAt??C.startedAt??null),!ia.has(R)&&!(R==="clarify"&&d)&&n.push({type:"step",tool:C})}else N.kind==="clarify"||N.
kind==="approval"?N.answered?n.push({type:"asked",item:N}):r.push(N):N.kind==="error"?i.push(N):N.kind==="end"&&(s=N);let u=n.length;for(;s&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(N=>N.type!==
"text"),m=p===-1||p>=u?u:p,f=Math.max(m,n.slice(0,u).findLastIndex(N=>N.type!=="text")+1),g=n.slice(0,m),b=n.slice(f,u),A=[...n.slice(m,f),...n.slice(u)].map(N=>N.type==="text"?{type:"note",item:N.item}:
N),x=A.filter(N=>N.type==="step").map(N=>N.tool),v=[],y=[];for(let N of x){let C=lm(N,t),R=new Map;for(let B of cm(N,t)){let M=v.findIndex(E=>E.path===B),I=Gw.test($e(N.name))&&(M===-1||v[M].looked);M!==
-1&&v.splice(M,1);let S={path:B,version:N.id,kind:jn(B),step:st(N)[1],at:N.startedAt??null,looked:I};v.push(S),R.set(B,S),!C.length&&!I&&S.kind==="Playtest frame"&&y.push(S)}for(let B of C)y.push(R.get(
B))}let K=x.filter(N=>Pc.has($e(N.name))),w=K[K.length-1]??null,k=[...x].reverse().find(N=>$e(N.name)==="present_game"&&N.state==="done")??null;return{intro:g.map(N=>N.item),outro:b.map(N=>N.item),replies:n.
filter(N=>N.type==="text").map(N=>N.item),entries:A,steps:x,prompts:r,errors:i,end:s,assets:v,frames:y,built:K.some(N=>N.state==="done"),buildFailed:w?.state==="failed"?w.info?.error??"The build faile\
d.":null,buildState:Oc(Tc(e)),report:l,reportAt:c,note:k?.info?.note??null,unfinished:ac(l?.unfinished,k?.info?.unfinished),running:x.find(N=>N.state==="running")??null}}o(Xr,"turnParts");var Uw=new Set(
["rom_build","web_build"]);function Tc(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)Uw.has($e(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}o(Tc,
"lastCompile");function Oc(e){return e?e.state==="done"?"built":e.state:null}o(Oc,"compileState");function um(e){return $e(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}o(um,"isGameBu\
ild");function aa(e){let t=[];return e.forEach((n,r)=>{let i=Tc(n),s=Oc(i);if(!s)return;let l=null,c=null,d=null,u=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind==="tools")for(let f of m.
tools){$e(f.name)==="build_report"&&f.state!=="failed"?l=f.info?.report??f.report??l:$e(f.name)==="present_game"&&f.state==="done"&&(c=f.info?.unfinished??null);for(let g of f.state==="failed"?[]:f.info?.
images??[])jn(g)==="Playtest frame"&&(u={path:g,version:f.id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim().split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:s,title:l?.title??(p?p.length>48?`${p.slice(0,47)}…`:p:`Build ${t.length+1}`),endAt:d,unfinished:!!ac(l?.unfinished,c),buildRef:um(i)?i.info?.buildRef??
null:null,resultCall:um(i)?i.resultCall??null:null,thumb:u})}),t}o(aa,"buildHistory");function pm(e){let t=Oc(Tc(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Pc.has($e(r.name))))}o(pm,"turnBuilt");var Gw=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function la(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ks(e.replies,t))r.kind!=="Playtest frame"&&!n.some(i=>i.path===r.path)&&n.push(r);return n}o(la,"madeAssets");function fm(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(fm,"ago");function Vt(e,t=1e3){let[n,
r]=P(()=>Date.now());return q(()=>{if(!e)return;r(Date.now());let i=setInterval(()=>r(Date.now()),t);return()=>clearInterval(i)},[e,t]),n}o(Vt,"useNow");function Oo(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(Oo,"spanWords");function Io(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Io,"clock");function wn(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(wn,"timeOfDa\
y");var zw={failed:"error",stopped:"debug-stop",unknown:"question"};function Zr({tool:e,assets:t,onOpenAsset:n,freshFrom:r,named:i=!1}){let[s,l]=st(e),c=e.state==="running",d=im(e),u=typeof e.progress?.percent==
"number"?Math.max(0,Math.min(100,e.progress.percent)):null;return h("div",{className:"cs-b-tool","data-state":e.state,children:[h("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-\
ico",children:c?a("i",{className:"cs-b-spin"}):a(G,{name:zw[e.state]??"check",size:12})}),a("span",{className:c?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:c?s:e.state==="failed"?`${s} fai\
led`:l}),i?a("code",{className:"cs-b-tool-id",children:$e(e.name)}):null,d?a("span",{className:"cs-b-tool-detail",title:d,children:d}):null,t.length?a(Jf,{assets:t,freshFrom:r,onOpen:n,size:"xs"}):null,
a("span",{className:"cs-grow"}),c?null:typeof e.duration=="number"&&e.duration>=1?a("span",{className:"cs-b-dur",children:Oo(e.duration*1e3)}):null]}),u!=null&&c?a("div",{className:"cs-b-bar",children:a(
"i",{style:{width:`${u}%`}})}):null]})}o(Zr,"StepRow");var Ww=[],jw=[];function mm(e,t){let n=[],r=[],i=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(s=>a(Zr,{assets:Ww,tool:s},s.id))},`s${n.length}`)),r=[])},"endRun");for(let s of e)
s.kind==="assistant"?(i(),n.push(a(Yt,{featuredPaths:jw,item:s,onOpenAsset:null,root:t},`a${n.length}`))):s.kind==="tools"&&r.push(...s.tools.filter(l=>!ia.has($e(l.name))));return i(),n}o(mm,"workBlo\
cks");var Fw=o(e=>e.name===dr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),gm=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(Fw):[]),"spawnSteps"),ca=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),hm=o((e,t)=>!!ca(e)&&ca(e).slice(0,400)===ca(t).slice(0,400),"sameGoal");function bm(e,t,n,{found:r=null,task:i=null,result:s=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:i?.status??s?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:ca(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??s?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??i?.summary??s?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??i?.duration??s?.duration??null,waited:d.state==="running",live:!!r,noticed:!!i}}o(bm,"helperOf");function Lw(e,{live:t,claimed:n,named:r,notices:i}){let s=e.info?.helpers??
null,l=new Set([s?.delegationId,...s?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:s?.goals??[],d=Math.max(c.length,s?.results.length??
0,s?.subagentIds.length??0),u=s?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let b=s?.refused.find(N=>N.index===g)??null,A=s?.results.find(N=>N.index===g)??b,x=s?.subagentIds[g]??
A?.subagentId??null,v=c[g]??"",y=o(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?hm(N.goal,v):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&hm(N.goal,v)),"matc\
hes"),K=b?null:t.find(N=>!n.has(N.id)&&y(N))??null;K&&n.add(K.id);let w=s?ji(i,s,g):null,k={delegationId:u,callId:p,index:g,goal:v};m.push(bm(`${e.id}:${g}`,g,v,{found:K,task:w,result:A,id:x,origin:k,
tool:e}))}return(!!s||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:s,helpers:m}:null}o(Lw,"spawnHelpers");function Hw(e,t){let n=e.find(i=>i.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(i=>i.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(i=>i.index===r)??null}o(Hw,"noticedHelper");function Yw(e){let t=e.flatMap(gm).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(i=>i.subagentId)]:[]});return new Set(t.filter(Boolean))}o(Yw,"namedIds");function da(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:Yw(e),notices:Wi(e.map(d=>d.user).filter(Boolean))},i=new Map;for(let d of[...e].reverse()){let u=gm(d).reverse().map(p=>Lw(p,r)).filter(Boolean).reverse();
u.length&&i.set(d.key,u)}let s=[...i.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>bm(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=i.get(d.key)??[],p=[...u.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:Hw(s,d.user.notice)}:null;(p.length||m)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(f=>f.stepId),notice:m})}return c}o(
da,"helperGroups");var Vw=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function ua(e,t){let n=[...e.values()].
flatMap(i=>i.helpers);if(t?.id)return n.find(i=>i.id===t.id)??null;let r=t?.origin?n.filter(i=>i.origin&&Vw(i.origin,t.origin)):[];return r.length===1?r[0]:null}o(ua,"findHelper");function xm(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(s=>s.type!=="step"||!n.has(s.tool.id)),i=e.steps.filter(s=>!n.has(s.id));return{...e,entries:r,steps:i,running:i.find(s=>s.state==="running")??null}}o(xm,
"withoutHelperSteps");var Am=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1ElEQVR42qWYbWiVZRjHf+c552w7czm3qSsLp2wOsbZelJwv","y4gE5yCCohWtMCrqSxb1oYJKCBIK6kMUReQgSXohoqiQXlFKzGjarHxbrtZctpatbe7\
lbOecpy//e1zePWfTeuDhOee5X67/","9fa/rvuJMfMVB3JAaN6VAyuBdcAaoBr4C+gGDgGfAHuAUbNH9ixkEZthLCYwAJcB9cD5wAngMPAzsAy4DbjH7BcK2HbgJWD4","XEDls4q71ktjZyV3DwLbgHmat1wgQgl2834CNmhO8H/AXCANLYisgFlwfwIbtaYa6NL7S\
d1u3Z3/BZSbvAHoMUIzERYKjcDQ","gFoLpAUiqzljuhvOBZSbdKsRMgGcNv9zEjIB/KLfLwC3AO8AddrjWQ94D/Am0AJUmPicEcxG4AjQJ6scBvql8bAn5BXgCa07","D/hCwR1T4HcDb8iFW4yyz0xnpbg2CIX8EoFYBJwCngMuBL4FngZelJX2AluV2o8Dm+SOXqB\
dcRUCB4CDQAlQDFwP3AS8Bfwt","UGEUIIArgN3Al8qM48Ax4DXgd4EFOAm8C4wAcwW6ASgEGoEO4HuBeA8oBVo1JwHUCvjeKEAJvZgL3A+MyxrLBXAhkARScluh","4ZkTiq9Sk3kx4GrgawnrF3f1aK8RzWmRtdPGQ2dcTWLagYhMsoHZmyfbLPfsk/bHDC+556jWT\
8qaPudNBVYjUGYsZktFzizs","NOwdmjG7V63JokGle7FiMiXgCeBaY+1/bbJQAyltFBj+CaRRJfCdCdiMAeXXuouBGtFAHJgjD9hyNS2gmOdLJ6RdnJPU3Abg","UwlJ6hnodoLmKKBzwCygAJht3OVkLgXmS2bMBjXAb2YgNEL6gHtV1WtlofdVVIsVlI7Z6z2lAqN\
cIOsPiF5CAa8F/tD4GYV3","hSaN69kFPKzsc9dVwDfAUeBl8ZO7apRBNv56RRcu6E+KTlwFCE19S1geCrQ4rhajV+n9gwpsh+YO6dmq+FkrVu+XtndrXUyU","8DawH6iSywrE3guMF/qAD6JS35m3BbhdaXtQfJLQggSwBGgDHlCDVqR1SxQjzkKZiMKcE2EOGSse8\
OIvb7O2A/hcvRBm0Wy5","qsxT5PKItiTqdzfwq3k/DCy2e9kCF8oKgTTer4xKmA2H5NIBr2Iv9rpLX0H3e55qGLJciZJhao5fcV0DllJNq1Qlj5k7MD53","gurOst8qVCyljew1UbGDEVJimJWIcmJJ0D3rzf8wDxgXyHFlma0SgauFiYiF5bJMtdJ5TPWpOyLmstK\
4xos1H0hMQV8ki0+a","8Tq1O11AYDcIDKBZwCpps1ocVOHFg3tWeoHZJT7zrwm5qsKMpyVrddQpKG5YN1TwNYpjouLNzV9lXJVWFzkSUecG9D6jvdOq","izkdJgDigdi43GTIIj1Lgbu0uNBwUdxr7GoMyH3A63liM6V94qKPcdMPXam4zQbmgOd8vcwQWqss4E4RG\
XOayJlOwdWsbuBJ","xYrNwiEDxoFMyWI5KVXl3NCkvsUF4EovxduAG0WSNwOP6U5pvMwAalax7PB4KRUR6EkFd0ZAp6hjUFZKAjeY4BudpjsMdaIA","eNDMa9a7nV7PFOahjkOSFZqTCbv04rhZsMNU6oypRxkBdtX6DhVR18J+KKDZaRSxgDpNh/GqTdOPzUeEh+T\
zStWdnPG9a8yS","+t8mRX7UXs1ya5CHGEOPw0rM3iUO0CllzyPSeL6astNqQRLmRGFLzIjc9SiwWWntuCVnQLgkiHlfR0JzisWSZQHwfMTJdCvw","lXeiyBr3LjXrUZ/zkVk/FvEdYCDP94GcDqIkFA+bdUbfIndtB65R4Zs0LnI1p0r99RGtB7hIMbZT3LVCibFL8\
VguzisSM1eZ","9jamYj7lz6T5KNUuV7kGardnnZxh8gU6VG5TIqxXb/SZGNtP9xLgOlmj0+x1VGORpaNJXyqeAi5VQ+9/hHIb7dG9SdYuF5j7","vNNx3DsQNimrMjoerXMe+AfFIDoJML+CnwAAAABJRU5ErkJggg=="].join("");var ym=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAGjElEQVR42p2Ya4xdVRXHf+vOTOv0RTtTKILpIy0Eqx3UEktb","WgyhSUuNftCkEEElEtEPYgIflARpopGIiTESiMQAiVWCGmNiIiGAGgw2WANqFXkIFIc\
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
AAASUVO","RK5CYII="].join("");var Ic=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">%0A  <rect width="32" he','ight="32" rx="7" fill="%23f9f7f5"/>%0A  <g transform="translate(3.2 3.\
2) scale(0.301176)">%0A   ',' <path d="M81.7059 54.1818C78.5142 54.6039 55.4095 56.7847 55.4095 56.7847C55.4095 56.7847 73.55',"55 41.8118 75.8594 40.0496L72.5652 32.0864L53.2692 51.3455C47.3171 57.28\
57 49.3284 62.1476 57.73","76 62.1466L85 62.1447L81.7059 54.1818ZM12.4348 32.0864L9.14057 40.0496C11.4445 41.8118 29.5906 5","6.7847 29.5906 56.7847C29.5906 56.7847 6.48583 54.6039 3.29425 54.1818L3.8\
147e-06 62.1447L27.262","5 62.1466C35.6717 62.1476 37.683 57.2857 31.7308 51.3455L12.4348 32.0864ZM58.7645 22.8534L48.344","5 48.046C45.1308 55.8169 39.8694 55.8169 36.6556 48.046L26.2356 22.8534H34.8\
532C35.6009 25.6561 ",'42.5 48.1476 42.5 48.1476C42.5 48.1476 49.3169 25.9641 50.147 22.8534H58.7645Z" fill="%23280016"',"/>%0A  </g>%0A</svg>%0A"].join("");var wm=["data:image/svg+xml,",'<svg width="1024" height="730" viewBox="0 0 1024 730" fill="none" xmlns="http://www.w3.org/2000/','svg">%0A<path d="M795.893 0C915.776 0 1012.95 97.9963 1012.95 218.88C1\
012.95 339.764 915.776 437',".76 795.893 437.76L1011.2 654.869C1038.55 682.447 1019.18 729.6 980.504 729.6H361.77C161.97 729.","6 0 566.273 0 364.8C0 163.327 161.97 0 361.77 0L795.893 0ZM361.77 145.92\
C241.89 145.92 144.708 2","43.916 144.708 364.8C144.708 485.684 241.89 583.68 361.77 583.68C481.649 583.68 578.831 485.684 ",'578.831 364.8C578.831 243.916 481.649 145.92 361.77 145.92Z" fill="%237624\
F4"/>%0A</svg>%0A'].join("");var vm=["data:image/svg+xml,",'<svg width="1024" height="730" viewBox="0 0 1024 730" fill="none" xmlns="http://www.w3.org/2000/','svg">%0A<path d="M795.893 0C915.776 0 1012.95 97.9963 1012.95 218.88C1\
012.95 339.764 915.776 437',".76 795.893 437.76L1011.2 654.869C1038.55 682.447 1019.18 729.6 980.504 729.6H361.77C161.97 729.","6 0 566.273 0 364.8C0 163.327 161.97 0 361.77 0L795.893 0ZM361.77 145.92\
C241.89 145.92 144.708 2","43.916 144.708 364.8C144.708 485.684 241.89 583.68 361.77 583.68C481.649 583.68 578.831 485.684 ",'578.831 364.8C578.831 243.916 481.649 145.92 361.77 145.92Z" fill="%23C8FF\
00"/>%0A</svg>%0A'].join("");var Dc=["data:image/svg+xml,",'<svg width="24" height="15" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">%','0A<path d="M24 14.8323V14.8326H14.3246L9.16716 9.67507V14.8326H0V14.83\
14L9.16716 5.66422V0H9.167','74L24 14.8323Z" fill="black"/>%0A</svg>%0A'].join("");var qc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFnklEQVR42r2YTWwdZxWGn++bGceOXcdOUggISFuElMobQoyE","UFGVIBCgogpVQiqJhMSCClQoYpFNViy7QCzYAItKqI0XBFVFiHaBBFkQWNhxo0JRq9I\
mpWnt1n+X6+v7O3NeFjOeO3OZe2M7","ErOZq3PnfOed8/Oec8YxcD15sTaP0wVJp0m4X6YpEErkkGZkgAkklN9TmaTCncL/qmESApkagpsktuzj5PIzL55aKtp3uz8u","Xly7p+mjX2J6vOLAkuGRYExkhvvPmZAGdDOZzBZareSJK1fnGjmgDMyfMZ2pBDPiwLsBU\
9BdanXt7JWrcw0PkHnmTP7w/wtM","3978eOB/AeCevFibBy2WQlBSTj1WJasEU8qlDEyFrJwOqa6RzIc4XVBSBuOdODROpuyQwEMGYlcmgEwnvTe3DXlwBvIOYkN7","BIMJD+dDS/QZVwBz4kOeH//wCJOTnv1eqys9Fp7ZIO6mhiwRK7c71DfjajBFL6deP+2ddF9\
eKSbmTkUHAgNw4iMRx46F+Vs7","xPR0QHVuDoIRMh7wMo0Xhcs3OqyuJvsGI8Gbr3dYe7+XG056YnOtNyTZVVEUGnfff2q9JunIEELLKmR49Qyrsr1UXoXuVigp","GqVclN3/QMT5b88ycbgf0iAA54qu+l/vJbH425/qLF+r52C6bePdW23iuGQjCjFFewEjE1/7+\
jSfuG/sQPn15W/M8vfFRu6h","KPJMzwRsvm/FMI55mcJyKxgeptdebXPQ69Yb7X6YJCwRrYYN5lQUIrlBMhzWMP/4hzo3FptMTLg0T5TGKApd/hzskiGk3VTE","PfHerTZJ3H/BuCt6HSvZwHDhsE6NiakpxyOPHmF6JkiNS4SRIwxdxobFvFFebUlPLF3b5s1/NnN\
+m5wKWF/pksRWWfK7snAY","GEk8+tgMD39x6kAhevDTh/nZpXewJDt32hN3EjZWbSgYTITDwGCiXksOnDOtHcMKOSNLPVdBhiWaCIslP8gNv3++xsrtLkeP","90PmA8fYmMNlIZMKzJg9020bryw22Frr5TnTaRrbtbiylxVlYVEIYv6zExy/N8iNBQE5AMn186UAJ\
u4Y/1jeYWO1mx4MdFvG","9lYPs9GNdVAWFsv7S1+Z4pvnZw/MMz//ye1SWFYDsbna3TMYBL5I9VNT/sA5c2jcE3hXGjUCz97BZC0rLE5zL/2uTuDh2PEw","C4cIQ0cUury+pcEWIZJYvPzXbdZXO3nF9NoJGyu9kV2+SlZi6WYj4Te/3ixVQhQ6Tnw0wrtMKcurwFM\
esjKu2a2q7diIxkhf","Rg4zo9MUNgKMsqRWztYDnOQEl57+GCc/eWj/44jBb3+1wmvLjZxSWjsxN1/dQVVgUpDymOLKVcZg4rA/EBgA5+Hkpyb6Iw1i","fMLjYRgYZPRCiR6mqGqu2anHPP/sOp8/O40P0jxybmDkUDWg+mbMX17aoNvqM3NtrUc82DrKy0XXfeext\
/oD2p0GquLwdYeB","fdhgX62b5+NWKKm7l1Vm1IHfvfRxHvrqLEHghoawttZj4af/5oN3O2DCTGyudFi52Sp6rOcxte4GzOQ9AQ8/cnQkGICZeyPm","Pjedn+GAox8ew6lUZS0v4+29gNEQ2U4t5sa1+h2TvN1MeP36dnpGpvufD4qtRZDoZoh0XaYv3HG7LA5xBZl\
JPP2DfzEx6dN+","Z/35qFhR7Z2YuJtumruVF/cGBjS55TBJkste7kejd/RqMEXOatbj8hpepTt0DU9fxGEL/tkXTy0JLYzePPa05JUN7xOMZM+9","sH7uugdotZInZFoauXlYxZJnQ8Bon54Ri4e8/x5k3xCuXJ1rtGOdlely2fDekv1uwEj2XOQ5d2XtbKP0BW33+\
tZDr5xxjgtK","OI10EtORwhg6ux8yzHuiacv6IGuY3pb0soPLL6yfu160/18IDPttLLHKFwAAAABJRU5ErkJggg=="].join("");var km=["data:image/svg+xml,",'<svg width="92" height="64" viewBox="0 0 92 64" fill="none" xmlns="http://www.w3.org/2000/svg">%','0A<path d="M66.4915 0H52.5029L78.0115 64H92.0001L66.4915 0Z" fill="%23\
141413"/>%0A<path d="M26.0',"8 0L0.571472 64H14.8343L20.0512 50.56H46.7374L51.9543 64H66.2172L40.7086 0H26.08ZM24.6647 38.674",'3L33.3943 16.1829L42.1239 38.6743H24.6647Z" fill="%23141413"/>%0A</svg>%\
0A'].join("");var Em=["data:image/svg+xml,",'<svg width="92" height="64" viewBox="0 0 92 64" fill="none" xmlns="http://www.w3.org/2000/svg">%','0A<path d="M65.92 0H51.9314L77.44 64H91.4286L65.92 0Z" fill="%23FAF9F5\
"/>%0A<path d="M25.5086 0L',"0 64H14.2629L19.4798 50.56H46.166L51.3829 64H65.6457L40.1371 0H25.5086ZM24.0933 38.6743L32.8229 ",'16.1829L41.5525 38.6743H24.0933Z" fill="%23FAF9F5"/>%0A</svg>%0A'].join(
"");var Uc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHBklEQVR42rWYf3BU1RXHP+e+TUjAYFFUAkgbJdkElELpWBlR","oR2czghURx4bpGUcxTJjC5VqsglM66IWslGLYse21im2tTXJ2jJIS51SCtoWtKgjyo9\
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
xz5R478","fIP3PJ0uIXrV5+uatqros2mG/8w/G4oKO24UcSrK615+7ZxwXF15NTDOg36iLx3+w/p9R2yp6fh42oD/EQYSSPEMR3LNJeIk","RYgDeUCfgCQSSXp0ckF+WPXZyusbjqE8qCq7sbLmQtSy/wdYQsgp+B/9aQAAAABJRU5ErkJggg=="].join("");var Km=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFXklEQVR42qWYeWxUVRTGfzMthRJpi+KWEJYYlQpStQQ3xEgN","oqEYG1fUmKitRmlcgok7+ocaFDHBKouoAdcooiaCKJqgMWKAuCGopEUR0CpIStCCXeb\
5z3ebL9c3w6g3eZk3dz33O+d855yX","obiWBXL6nQacB5wEDAH+ADYDHwFvAL8DGaBEazP6zelJ+J8tbHwu8Ik2zPf8ANxUxH6ZfIOZIpGZCTymvu3AK8AG4FdgEDAG","uASo1ZyXgGXASKAc2CcU1+k9CNb7b5DJ6vc6Q+AJqSlfexToKoDgj8AsoCo6oyg1ZYFRu\
lEC3GXjpUCZqfMw4D7gJ83tBdYD","8yXkc8B3JthGQzNbDDL99P6MNnjTBCmJNrkC+MYOeweYYMKGViaH+FzzdgGnHEwo3+QYoAPoAcbJ3kptfAKwygTZAFyYsmf/","aN/BwAqt2QxUau9MPmFGA4vlvgnwpW4QFgw35BKgXUZfbiiGVh6pOSBfaajekwJG359GoRI\
Oy8ljQjtChhnGFwIjUmCvESe1","AbdIXcGrw3uDGfpA9/ogzO120PPAU3pfZAedrL4OYFJ0+yDwbKAz8q51wNRofrl4KwEmxpeqk2ckwP2GVgIssI3GCLWtKeq5","3g5IgBeAGcD31rdclwrtVe3X5PuVyUUTYJ5Bd2uKQCeqb5shWwessUM/BM6xNYcCDwJ7NX4Ae\
FxcNEd9MzW3H/KMRAxcaQc1","FxCoVWgtSSG/pcBRKWHiBOBlm/etHCYRkn0ILRRss9U5oIBAY6XaTrtxt8hvrqm9Q0Q5KEW1k4GPI8epc+daq4EG3aaQQDVR","aHhbHBXaqSLGML5JMS42/oxQCVHgRc8QtkSW3j8SaKGpcayIci9wcUQbJRF77zXBVgKn58kgwrx\
rw+AX6jg/UtkMwdliLlmj","uVvtpiV5UoudEn6fqWY+MMxCCcANtmdl1txydMTcA7T5JHlNDthvwg20g7AkLJHtlOr/RRIkA9wIfCY1d2vOYhn3SJlNn4Tr","dVCpFo8HdhjsC4B63XpbzK72npFA7Vo3XGNnW8RvjrRxt4RfgvKb7ZrYGME5FHhSQiTyrh5TWRyD3\
Jt+0ZpRxsDP6uDGSKBA","PWuzwG7gIQ3MkaF1aZMdus0Z8p5yCTAYuFJres2oe9R3jTit23LpEhGfR/aQX+/3YBzym0Ba+xQQS1Nu3QB8ZWp8FzgzSkne","t/EDwPE2Hoi0KbLT6er/wA+cakaZAJ8CU1LUMRC4E9hjc1v0hP+/6dbdBxEoUExYO9cPusMi80bb/DW\
FjNjNDxeh5aLQ0QIc","K7dPgOMKCJRVhrArMLYnXsGQ3wNOU5XRKaZdCzys3DlUCuOUC4X1q4CzxF/bIlXnK4VyCjtDVNetcYSa3fUsVCyz27cCtymN","SCwNvTxSbUZelhNaMUJXmxMlwF8KO/+g8UShpCy64QUW88KzB7gXqEgx/npVtAlQbf1L1fc08Lrt1eiyB\
MgHGR/Vmxqzlqvc","rIC5xGzD3bhaKa+jV2UCLY9sbqehm5pTz9LEr8UjQZDSqIqIPa8KeCBKwuYCR5rQ/SxM/azxEfnKoHDLKqP3Fcr2XOiyFAOd","LiTCrd+yesuFnih02oGj8zB9aulcKzcMJVBDhEpQ5WSlq4nFwmkpKUk4cLWV4wH5oqrWIJQzcpuYfJ7sZ5O\
NbVH+fUhUZrua","H7FqdZi0UXRdHyZWKAq3Fvh40CV+yteGKqCG+ZcerHTOFCCuXgsVtYraFQoJbcBVehCay2RLf8qYxwOXifS6xHOL/stnGPJk","g2mtKaq70p7VFoBLijm0mDlZ80SvFhLRQ4PCRrVSiN2KhyslkH/8Ktj+Bpo61yAZ1ur8AAAAAElFTkSuQmCC"].
join("");var Sm=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1klEQVR42qWYeYjVVRTHv/e9mdGRdNzKBDEjTM0tG8ksFTds","wYWGzLIiqLQwhxYM2q0/KrQyMMs0K7SsyKUCNcsWlchQKc20NLXMLMsFZUxNx/fpn3P\
ldPnNm5EOPH6/d5dzz/2e/RfUAAJy","IYQCkJM0UtKVki6W1FrSEUlbJK2StCiEcAAIkvK2PdizIKkQQkD/h4C8PYcCX1KcfgYm1MfPBM6k0EBkJkl61oZ3S3pH0npJ","f0pqKqmbpNGSKm3NfEkLJZ0vqVxSjaG4NoRQEwULIZw6E2Ry9rzdIfAC0LrInqnAiSII/\
gJMBpr7MxqkJiAHdAZqjNlDbr4E","KHPqbAU8Bvxqa08B64CZJuTrwI9OsE1AZYOEMkFK7f1VY/C+EyTvmQA3At+7w5YA/aKwbl0ZMBL4xtbtAy4pKpRnAlwAHAJq","gd5AAErcfD9guRNkPTAqg2ejhG8LYKnt2QJUGO9Qlzd1BeYAB2zTBkMt2Px5DjmAvcAkoDy\
i6HiWJ2qOyFc4VB9JwfDCjDNU","IhWA+W7dOWaYkWYBHVLYgZ7AImAHcA9QZuPBvVc5Q28S570w97uD3gBesvfZ7qBeNnYIGOxv7wSeAhxNvGstMDxBq9ziFsCA","/1wKGGKeAfC4QwvgFceom6G2M0M9d7gDAN4EJgJb3dhioJfb867xG3+an1n/Otsw3UF7b4ZA3\
W1sl0N2CLDSHfoZMMjtaQk8","CRy2+ePA80Bz4Dkbm2RrSwWMssHdZmzxoOoiAm03tOZmBL95wLlpmgAuAt52634whwGY6BGaZbBNscHGRQTqYao96m580oLf","NKf2QxYom2aodhiwOnGcIaedC1hjE1WmqmIC9UxSw4dAbzffxwJjpM3A6AzjD2ZfMQu8ZWN5Ads\
SS2+UCDTLqbGHBcrDwHVJ","qskn0fuwE2wZ0LeOCiKuuy1OfmsDVycqm2hwznAppaet3elums8qLYA9JnyNU81MoH1MJfa8M/IEKnKStkpCUtck6je28mQw","MCiEUJB0zOZyQBMrtgpuTyGEgNlOic1dK2mm8bpL0tem5pOmwjmSNlipUpWT9IUtHmOBqdZuuVrSH\
kldJH1uttRJ0qlidZTL","SUgqlfRTCGGCpIF2+baS+tplSqwmWmDrBwpobS4PMC6Bsx3wokGPeVdtVFlGQvbe9Ift6exqq9dMdeMS84ihZ00uhLBf0lPG","5zlgaAjhhFWLv4UQqiVdLmmJVX95SS2AmyQphHAqGnUIodYOuFVShaSTpsaCCV5q6HoU5Uyh3BdjMWj\
VWEIsybh1FbDRec9H","wBVJSfKJmz8OdHLzMZDGVNHYHGOsjX/qY8NwgzPSV8BVGTGkCfAgcNCtnWG/SH8BxyxoFhMohpi4d5o/6AGXmTc55u8B3VM3","B862gFZIUscMoKO5PcCFRQTKWYWwL0bsnNNnmT0/lnSZdRlHrZtYAzwtqZXrFHpL6uD2L5fUP4QwUdIuc\
/u6KA8ECyVTrb9b","JWmlR6japJybpIqF7vbbgfusjMCVoTcktU4wLysAHTMQusX+x2z/D9AnK4xjqaQsMeZrXM6LdBB4FGiWYfwjgCO2rosbn2dj","LwMLHK9xPrnGUN/UxaMRrlOIMaQUuNsS5txoG75AB7oA8xP0mjuBFic2tyeiW1dNPdkWfgdUOEH87RtleF5\
z4ImkCJsGtHFC","l7rq8Xeb75DZBsVbGuPY0C0FWiaJsywjVYw1JCJ9EPutROgBhs5eoG1WpK+rda40N4wtUJVHxalymJWrkdYBI9OSxKG/Irbj","DvlcQ/v5yiQi77BIPt3sZ7Ob22b191lJm+3V/IzrVtubNnJn+pGhGfCwuXpddMLiU1282llCjXR9ff18qKulj\
gHQmrhKSZ0l","NbNEuEPSzfaTpI32+WWLpL8ltZF0qaQxFvROSKoOIcw+488wiaHn61kzPum7smhFTMD18av3g5UruHKubMB+sTqskFQlqb8V","c+WS9kvaJGlZCGGF//hV33n/AiTQL8b0eEBSAAAAAElFTkSuQmCC"].join("");var Nm=["data:image/svg+xml,",'<svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/200','0/svg">%0A<path d="M395.479 633.828L735.91 381.105C752.599 368.715 776\
.454 373.548 784.406 392.7',"92C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.27","7L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776\
 672.843 927.708 535.937"," 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1",'021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916" fill="%230A\
0A0A"/>%0A<path d="M32',"5.226 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634",".026 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C53\
3.19 86.9942 367.693"," 115.465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739",' 828.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.\
339" fill="%230A0A','0A"/>%0A</svg>%0A'].join("");var Cm=["data:image/svg+xml,",'<svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/200','0/svg">%0A<path d="M395.479 633.828L735.91 381.105C752.599 368.715 776\
.454 373.548 784.406 392.7',"92C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.27","7L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776\
 672.843 927.708 535.937"," 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1",'021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916" fill="white\
"/>%0A<path d="M325.22',"6 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634.026"," 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C533.19\
 86.9942 367.693 115",".465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739 828",'.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.339"\
 fill="white"/>%0A',"</svg>%0A"].join("");var Gc=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="17.5 27.7 135.6 135.6">%0A  <path fill="%23082D','FF" d="M130.06,43.66h-33.37c0-1.42-.37-2.84-1.1-4.11l-4.47-7.74c-1.47-\
2.54-4.18-4.11-7.12-4.11h-',"8.93c-2.94,0-5.65,1.57-7.12,4.11l-13.68,23.69c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74c1.47,2.54,4.","18,4.11,7.12,4.11h64.19c2.94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1\
.47-5.67,0-8.22l-4.47-7.",'74c-1.47-2.54-4.18-4.11-7.12-4.11Z" />%0A  <path fill="%23082DFF" d="M19.75,83.66l16.68,28.9c-1.',"23.71-2.27,1.74-3.01,3.01l-4.47,7.74c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74\
c1.47,2.54,4.18,4.11,7",".12,4.11h27.35c2.94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1.47-5.67,0-8.22l-32.1-55.59c-1.47","-2.54-4.18-4.11-7.12-4.11h-8.93c-2.94,0-5.65,1.57-7.12,4.11l-4.47,7.74c-1.47\
,2.54-1.47,5.67,0,8.",'22Z" />%0A  <path fill="%23082DFF" d="M109.55,159.19l16.68-28.9c1.23.71,2.64,1.1,4.11,1.1h8.93c2',".94,0,5.65-1.57,7.12-4.11l4.47-7.74c1.47-2.54,1.47-5.67,0-8.22l-13.68-23.69c-1\
.47-2.54-4.18-4.11","-7.12-4.11h-8.93c-2.94,0-5.65,1.57-7.12,4.11l-32.1,55.59c-1.47,2.54-1.47,5.67,0,8.22l4.47,7.74c1",'.47,2.54,4.18,4.11,7.12,4.11h8.93c2.94,0,5.65-1.57,7.12-4.11Z" />%0A</svg>%0A'].
join("");var zc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABU0lEQVR42u2XMW6DMBSGP1DkNb1BjpAr0KkeLCU5QejKkt6g","OUJygpITJJEY2MoVeoP0Bu3KQpdHh8rBJgLRqvwTwvb7f377vWeChyfDkAgZGKOAUcC\
kfsjLbAlsgbljzb1WprAN5GUWAa+O","9W/AVitz+nYgL7MUOHqQ76+RA8jY3hFjDhyFk6BKiIEXx6JP4KSViX1sleBLYOqY+hhUCRdgZhl8B05AUdvVFrKtkYixcgRV","QmVTppVJuzxseZlZnbZlwblrcjkfKXD2ERD3mHWxU4BW5qMvdlvsSYs9jORA+aBoStebB\
Aj5c4v5xd8qxR5Ifb8KuHQuQCtz","aRP45m6Yl9ldX3bbYodXrO4LqY+AhZRNeijFi5/vf0UzGrQdh9IkDo6JU2Cdl9nOg3wHrD3ID1qZNJQUi4GVXJeasJGS3FSu","Nx5XslXtZjD+GY0C/r2AL3Dbem2/HdotAAAAAElFTkSuQmCC"].join("");var Wc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAGa0lEQVR42u2YW0hUXRvH/2vtPTOKhxoNOqAdpDxkMXWRKRaG","Qd11pNCLRMmBssI0IngLQiksESOqq0KoICw6EUkYk5CR4qECKyzsQi9KxXJm0HLj7L3\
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
ZGUF6ejra","2toiykRWVhaGh4cxMDAAANi5cydWrFiB9+/f48GDB5iYmPiRDn0V/8Td/v+sY9PXMinllNuFVd/CozadXXi+Wb4suJ+9sYg/","fz/+3O1/AdDvBCVVANp/FZv/MowAoP0HbVq+SmcMIWQAAAAASUVORK5CYII="].join("");var jc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADN0lEQVR42u3XW4hWVRgG4GfN5DQahYqVWjMTzaa8qCAy/AsL","oahIw6Kxk246QdFpgm4SKogwCLv7KaIDFhhZTAcyootqOkK7IJq6qtzaWFGIhzCkccy\
Z3YXrz800/7gnBW9m3e13fet73/Ud","1lo7FEXhaI4WR3lMCQiTsu4tpuMmLMMinBR9bMeX2IgN6uGvIy+gt1iFJzH3EJbb8aB6ePHICOgtpuFZ3DrO7DBGMX2cuXW4","Uz3sP9waeG4M+Rbcgw710K4eZqAD9+Knkt1tce1hRKC3uBGvlJAXcJ962NvEvh3P4JYSm\
qqHlycvoLdowyDmReR59XBHhZSF","GP6GiG3oUg/Dk03BdSXyX3B/pWKthwJ3R/E/4HssbGZ+zASulpbdqoehyh1TD0N6i9OjmEnWQJafgxW2HH8ZjrO3dZ+5Q++Z","Pfy0WvJbJQHri/lYhQsxC7vxLfqk4bvxBWT5rFhA1zdx+zeewGNqyf4mxNPwCFZjWhM/r+E\
uafjjoIAsn4ePcUaF/X2EFWrJ","zjHkM/AmLq/g40cskYbfgywP+BSL42QRW+9V/IoFsaguKjnIcYVasjmSn4h3cX7J5jM8FclOjZFdWYr657g4yPKr8VYER3Ct","WvL2mLoIeABrS50zoJacG8n7cVZpxWqslY4pwvXFcryB1ohcE2T5RlwVgcfVkoebBi7Ll2MDd\
mGJTd17Y0qSaDGK26XhpQkK","dA0eil/vBFm+E7Mj0KWW/Dxh9rL8POy2qXsE76O7VKQrpaHvEB3Sia3xa1eQ5Y0w7VNLjq3YZkks2lNK5D3SsLHi+mG0NU7C","PRFuk+UzKyw+G5+UyIdw5STIZzbIsacFA6XpGyqQ92N+wwGWScMHk3jWlDkGWuLB0BhrZHnShHx\
RbK05EfkTl0pDf2XqA6lb","Uz6UgixvjxdGVwR34FG8rpZsiwsXxz4/oWSzVBq+qkh8Mnqi38YGtmJB4yS8AB+O87IZMtK62WBnt9GW8ty+mPsqo21cv1wi","DV+U74KF6MNp/2IjrZts7egw0tp+BB/Cg7Fjvv7vbXggHTejx0jrHIOdZ47Z+f8dO/BNPHHXSQ8+T\
sLUr9mUgKMt4B+B4voP","aiZMiQAAAABJRU5ErkJggg=="].join("");var Fc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAALJElEQVR42u1XZ1hU1xZd597pFEea2JUgikQFFcWORnyxRU1g","EoNPTbHHSsSokRFjrDEqRI3RaLA7o8byhNiw0hEFRFEQEB0VAZEZBphy734/SHmmfIn\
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
8Gf4LLGRRbhEQvgEAAAAASUVORK5CYII="].join("");var Lc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAG60lEQVR42u2YXWxcRxWAv7l37/7/eHdt73rXzp8TO3YcJyZu","TOIotkSBQKoClQpqVSoeQEJVeUB94JlKRUKIVqAKCZBAqOWnaqWK0lYQUCE0TpMKJ07\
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
9ZJ/ed2","4wyfA77zP34ggB9TWfg8k6fGWJor46rSCLdHCO/fhlAuAr8HXhFCTN9LXeYB2lfK5giQBi4KIcY2GJ9YKbNjK5foJHBJCLF4","/+/Fffmk5b8qjcJ3D2n9EAAAAABJRU5ErkJggg=="].join("");var Hc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAIZ0lEQVR42s2YbaxcRRnHf8/MnHN2977f2t6+oSUEsSBF0ooY","EtEPGKN8MIa9CA0QE1JMAPElaKIJy2pCIgbfICSCUYEophtionwo+NI0JobEVGiiJsR\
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
V","vJ2iYLRatXoOQT/LRZW3CXBK8/KOfOn6H5T/AFHnWOqHp7fcAAAAAElFTkSuQmCC"].join("");var Yc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFDElEQVR42u2YW2yURRTHf2e++XapUJVL0QeCdzDBSxBKJEpo","2bZEEhMvocbLg6gxgg9egICXQAsoJCKJxmui6IvWtN4SE6Fla31QiriggRAFMRA0GjZ\
QgS2wu9/sd3xgG6DsLqVrNFHPy87O","/M+Zf86cy8wH/8u/TX6/ZWLVbzWTRpVrZ9rzqaqapiNntSOlFpM1E4Zhz9uniqqXGXtxx7ajgyFT05QcZvzz9gFqI0PHdiyU","onZMKUOHKzIBSlKUZMo75gbrnYoRVQGQBJJeFFeWqxVET/Gki3v3BnF7xG3w7immUxCjK\
qjK2fYzAzhTFdBTpuqASoT6Empn","YkQUES2LkIIkY9WvJmPVr+hZ4q20m1VmrEgtjz2XWlYWoZ6G6jHAPODR/HhQMrP5yHBEnlHk2ZtXHho+aELZrOcVGveXCa2z","IxNaZ0eKrbc3XdCjcJ/CfV89deEfpfa05daXqa2zK4Iw3AlozTv3j/9yzrvpQriuZ4a9PxB\
7plxC2Yq0AD4QyQw9KuUWxrIJ","bbn1s2PHjbnquDFXdTe2HS9WGH2VncY3Oxte0KF/6ZGpyK8oKPJL39yOxrbefunZiwBCCoBo5SjC3HCArEtXAUf/MkLWuGYX","2nXWuM19c5M+uHMugm6566M3ALwwtzzw/N3WuRYAk0MHWjRKErKBd1C93GFAPVIHAKQWB25jH\
2bKx7ePDLO8hsLU1tmt3Y1t","PTKTJAQvFbIZcaWplYyhqq+/TilmvGKuHv3ljl4AbWd0ttN/XNsZDbD5jk8OispCFV3Q3djWUwhjLDrgEzgb4KLOb/af1qc8","+7SoPuaMvQTcEwDf3v3h6lIY41TDvF9CK1IWof0zpjxiJNSqzsSbAGqkRUK9Qo209GGu/PyWKMD\
uWesyxTB9Erq0DPo+9Gts","ysgIegAgau3IC9q7ewoWRg13oeiw45XjChXGhqbUaOfLfgDjeZfEF1fsG5CHVBHXaZ9SlZRvg9eldvPB/bEpi5BQC5EB0Fxw","EeKNAUgPOXQxsLc/pqOpMjljRe9CDDa+uGKfdmED588V0UobcytFTsbYaR5KfxEd74W5H/N/E6GaB\
6L12e2nxccG7x4VeV1E","H7GxXMuNLbdd6sTbA2A1d9mmuz/d2x9zqn5mQ+RaI+FaYDJALvTGDWnI/FQwy6K1mV3AGiAEJhsJE0HcLtEE/smaJ+OA8/O/","Ra4tZ2I0gR/E7RIjYSJPJgTWROszu4umvQjq17n5CNMQfgQiQLM7bLdm4341gP3DLddQqu1Bt6JoHPT\
DZOKR69whuwloBiKC","/gzU+XVu/qnHVbQO+TG30Ro3EaUZCFCuEXRjELerqMKPNAQJaSRXNFMayUUaggSXY4JOu8gQfgvcADjgZS+Xu96vc13nVBil","lrRf75rUSDXwXT4BFuWctz3osNNPBvXQnnxvOpofn7gFbPBvdIfs9yir8p7eoSI3+XXuMZlZvJcNqMNoA\
t8dtk+iLMsbDwV9","y/Ny86WW3ur37rxcfKObG9v26EYq3DG7FFgAeHmvvGizbqnMIlPWu6y/ZNoj1xgvXAtUn1DWPSrykB9zXwAEHfYmDG8D4/Mq","21RkTiQWbB3oHud8cdcurHN2AcJSYAiggr6Wz655eZtplGZr3eoTzXjgMuiXRLoreqUX5t5Cmd5vqTtU82C\
0PvvD3/7uV0Wy","cf/hIG5TQdweCzrtIm3F+8c/SOh6Ruh6Rvz/aeY/KX8Cl5Q2QEQE2CQAAAAASUVORK5CYII="].join("");var Vc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAbCAYAAAAULC3gAAAEnUlEQVR42q2XW2xUVRSGv393SlsqCiRUixE0kipIghHQkKjx","QQOUTuuDiFyUWFOUThusSghqsL6UmFQxTDuYisYYEUy90JlixVYRNSoPXmPUlEQwEJB\
W641LWzpn+TBTHKYz7dSyns45a2Xt","f6/9r3+vI8Zo/nU2zXkUWZRoTjcfNzcrmugvqbL75XmzIqGs9Znk8w3nvK3WfOO7mO3EVCfygT4zjjrI9uTdiWkZA3aVBxh0","MElfAX8l5pDZg0hFC2ts894t6hkJkFLuutJuluwRg0VAXgYbO51rurQ5pJNDcgW8k0C+o\
NOkDZEGWkCWHLfkIZvtsmzTeRVa","WmkX9cprAFttozu5caeNAiAJkAlsHLEKFmH2TknAXm5t5IHaWnNfdnO9wWWCeWCPAWfOVai03CZYnn0E3PA/6fQLnlZHtml/","UoUOAjOSDqYC7FHg2qQc7W5wJ5Znu8YABmA6ztpLKu2+pCq9NTTUXkwBBqQ3HEBpFSuBYsZ\
u2ZK94g/YhnNr+NwW4AQjs/n7","3Gxel3+NjSfbOoHLuYAm9Hi4UZsHmwRZCzA5TWd1elkqad2qg04+Fl1oMDESW50/YJvAFAnpUzndniLsCFgdZzSvdasOxnTI","eWWYAA7Hztv1mLxCmebHOZU9BlhP+wN2nWQ15p2/aed0R0tQHUOE0UzzYgKmZ8Mh1zBUBrgHb\
G0GhD8FtgNTAaIUiDeM7jaz","JcDvSSVMySsHFMQVY8j5Nod0MtKo7ZFGNxfTCuDXYQAdRm53boGWOaeFSZqUD0xLePfGeRxKB+jieMyM4bYfCWlnVrZmmtGR","JuRqzPP3dnt1LUF1CFUMk64zlaoDOEFXvLQLRmLE7uf159QBFUv2agp3LmixxBSAcKN2Cd5MySz\
ZJ+nWcAbH4s8zStfaNSOB","amrS2ZwTrhx4L4X7SjPdsnSNXRKjSazth7a5ezctILAD/yH37s2kd5qbFR1wWgb8kMJ9VW+2feMPRLdK1pTC/9uAaEtfIXPt","CdK9trTcJmQCqi2ov+VpOdCXqlKgajPmpjiwprag+tIC6h/PhwktOdnL8zZmqjLhbfoO9NQohKnH8\
1z9cAHu/XqdMrNgguSv","91fa/ExXyO2iHtiX0XViqtizTX8MCwjgbI4Lcq7b8CHbXVZpVyQHlwXsptJA9LWSarsxkU+SVgHdI6AJhUN6eyTQDmDvFvXI","U3lsjgJgqifbVxywosTgqKPX0Ep59oW/Kvrc4mrLAQg36Jih5UBvmnXaC/vdw5lU0SXwYQ+yZxKFLgv\
73F9lKwY/tAb1bVwY","hanG59mBsmqbBdDaqA/k6S6gPwWRDx3PozCzKSHJSgLROqGN5187fOakltiQbzXA9AT3GUNP5k2hoblW/SUBKxa2A5iYlDoq","CEdNT+wJ6cfRDvmVyOozHPAHMx03s/0OjhgqAgqBOUBO4h2GaVUkpJ2jAgSwpNJmOtlLwAJGZ12SKsINC\
peW24RoDkU+H5MG","oM+Dn9qC6h71b1CilQbsVpOtw1gYv7XT2c+GXjCP7SO19pgAJf405p9gTpZjjhnZiIkY/8hxVB5ft4R05EJMmv8Cvz3NNPhm","uNMAAAAASUVORK5CYII="].join("");var Qc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADpUlEQVR42s2YT0jqWRTHv/enTqGBv0W6+Jn9mQjCR4s2LVwF","tYz5s5DqiQlBUNQsok0pFYRkiwIXMTEIEfxKKadZDNg+qEUt2szwKzKSMA17UhI9q9G\
fd1ZP3jyeV9Mx31ne+73nfLjn3nMv","B/jGjHw5QCltTSaT1lQqZeI4TlWJoNlsNq1WqyWe532EkIuvAlFKFbe3t79Go9EfRVHUx2IxUsmdEASB2my2Dw0NDX/qdLpR","Qoj8H6B4PP7b9va21ev1at4yRSMjIx8HBgb8er1+BAC4T2mKRqM/vTUMAHi9Xk0kEvmBU\
tqWA0omk+9FUdRV6yCLoqi7u7uz","5oBSqZQpEomQagFdXV2Rp6end5+nTJXJZKp21WVZBqVUBQBKltBsNqO9vb0opwcHB7i4uMDg4CBqamry6tLpNHw+H2RZ/uo8","E6inpwcWi6UgzOXlJba2tmC32zE5OcnUejyevDC5lJVjz8/PmJmZQUtLCyYmJpjak5MTbGx\
sMDXMHdrd3cXR0VHeeUopJElC","IpGAz+eDSpW/sD8+PsLhcCCbzZYOJEkSJEkquEsOhwNtbW1MjcvlQiwWK+ir7JSZzWb09/czNcFgEHt7e0X5KwuI53m4XC4Q","kr+ExeNxuN3uon2WBbSwsID6+nrWqw6n04mHh4fKA1ksFnR3dzM16+vrOD4+fpXfkoCMRiOmp\
qaYmtPTU6ytrb3a96uBFAoF","lpaWoFarmbVpenoa6XS68kDj4+Po6OhgapaXlxEOh0s6Cq8C6uzsxPDwMFNzeHiIQCBQ8kUpGqiurg5utxscl3/J/f09Zmdn","QSmtPJDD4YAgCMxnZG5uDolEoqxCWxRQb28v+vr6mJqdnR3s7++X/TdSFhLo9XrMz88zNeFwGCs\
rKzAYDDCZTMzKfX19zXwf","mUAcx2FxcRFarTavJpPJwOl0oqmpCaIoora2lgkfCARKB7Lb7ejq6mIGWF1dxfn5Ofx+f0GYslKmUCiQyWTg8XjyLn55eYHf","70drayuCwWBRAc/OzkoDkmUZoigWFSQUCiEUCv0vH34OAAghaaVSiWqZQqEAISSdA1Kr1VJjY2O2W\
kDNzc1Uo9H8lQPieX7L","ZrMlqgU0NDT0ged53+cpuxQE4Y+xsbHHt4YZHR39KAjC7qe2zJftmNWbm5ufNzc3dZFIhKskiNFozFqt1oTBYPhdp9P9QgjJ","5mtYfZ9MJt+nUql3HMd9V6GG1T8ajeZvrVbrI4SE8S3bv2DFadQ9pNEdAAAAAElFTkSuQmCC"].join(
"");var Bm=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACMAAAAkCAYAAAAD3IPhAAAB8UlEQVR42tXXO0gcQRjA8f+sogGFiEFyRLBKlUrEaKz0yoQc","VhohQvARsbILWuQIhGCrportFYEgWORRWAgiRjBNBAshRTrBbS6KRkRxx2aEQ3d3dm/\
25cI2u/P47cx8O99Ahi6RRqf3PsjW","GhizJDkpWbeLfEEImTgmNysfyQt+Ak0Vjz/bRfEyccz99/IrgsKNKZL0WSksjE63x1LQbqWwZO64Gh3+WBkJpLV9yUot8BGo","rxwxYBo4DNlgP/DM491v4JNqfQPBAzVlZSFZbbzLvD0lnKvOr98PQ0JeAOcebR0DfUEbM\
sUM+kD+A/kwX2WC0Y1IPuziqRYz","FNXUmGJ0kN5qwyosZgS48Kh3CPSYxHgYzKgP5AB4YvrDCYrRQbqj+PsFwYz5QP4BXVH9inWY8aQgOsxrDeRx1JuUF2YCcDze","l8E9FYgD880HIoG5uLZvWeVdAhqygpHALtCeFYwETlX+YyWFWfOJqsp11hI35p0qlwf2NGV\
t4GlcmOK1si3AD00dB1gA6qLE","zPicQt8AZxrUFtARBeZtgHrdwN8Ao7QMDAPNcaedTcBSwCBY1DVmGo4HwADwCjgx7SuqQ1xJ7VU7Jo1EeaLcVZneolorqWJQ","UzWp8uDvYVG1wKbL8fbIEPULKABtwHOV92xzm65LEs9vRwINrIEAAAAASUVORK5CYII="].join(
"");var Rm=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACMAAAAkCAYAAAAD3IPhAAACCElEQVR42tXXO2gUQRjA8f93BhUUDEowKFhZWQVJTFKZKxWD","lQ9QEI2KlZ3EwiCI2PqoTJtCEMHCR2EhBFFBGwWLgIWd4DUxQQ2i5P42VwS9vdu93Xs\
45e7MN7+dmW9mB3qoRDc63Xbdnetg","qiSDyovKDPeJsOOYwRvucZVXQP+ax/cqM3Gi45jt13xEMPnPFMlEqQsLY7jeY4OhUheWzMa6xiofSz2SSPNf5FmfegfYsHbE","gOmIWM4STT0MHEx4/S4i7taivyTYUZuyxZDnm7dwq3Ixqli/7M4IOab+Toj1XZ1IGygXR\
j3aAPJDLWf5qpYxKUakTMYhbgmj","Hi9kavJiUkD2t5RTWTHqaXU1od2yOt5ygmfBqGcaQJbUsVy7TVpMCsho7q0vDUadagD5qu4rZB9uhlHPdgTSDKOeawIZKfSE","SsKo59VqwvtFdbjw4zKhs8cNIKo323J223qZUzf1CkZ1QR3qFYzqT3VaLXUKM98gq9aus4F\
2Y67W6pXVz03qVtQD7cLM/FV3","QH3apE1Vva2uLxJzOaF+qJfUX01Qb9S9RWCupGg3qn5KMUoP1ZPq1nb/dvarD1ImwWyzeLnSMSKWIuIIcApYydtXIZe4iJgD","hoEPeeIUdqOMiAVgDJgFql3F1EArEXEBGAeeZEX1Aa/rXG+/5US9BSbVXcAhYAR4z/9U/gDr5\
LJX+I+e9QAAAABJRU5ErkJg","gg=="].join("");var Xc=["data:image/svg+xml,",'<?xml version="1.0" encoding="UTF-8"?>%0A<svg id="_%E5%9B%BE%E5%B1%82_1" data-name="%E5%9B%BE%E5','%B1%82 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">%0A  \
<defs>%0A    <style>%0A   ','   .cls-1 {%0A        fill: %23fff;%0A      }%0A    </style>%0A  </defs>%0A  <path class="cls-1"',' d="M10,0C4.48,0,0,4.48,0,10s4.48,10,10,10,10-4.48,10-10S15.52,0,10,0ZM7\
.3,16.34h-3.65v-3.65h3.6',"5v3.65ZM11.82,16.34h-3.65v-3.65h3.65v3.65ZM11.82,11.83h-3.65v-3.66h3.65v3.66ZM11.82,7.31h-3.65v-",'3.65h3.65v3.65ZM16.34,7.31h-3.65v-3.66h3.65v3.66Z"/>%0A  <rect x="3.65" y=\
"12.69" width="3.65" h','eight="3.65"/>%0A  <rect x="8.17" y="12.69" width="3.65" height="3.65"/>%0A  <rect x="8.17" y="8','.17" width="3.65" height="3.66"/>%0A  <rect x="8.17" y="3.66" width="3.65" h\
eight="3.65"/>%0A  <','rect x="12.69" y="3.65" width="3.65" height="3.66"/>%0A</svg>'].join("");var Zc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAF1klEQVR42t2YSYgdRRjHf7V091syeU4m0Uw0MYtGcCFuMYo3","8eBFxYMKXgyIZxEVRETx4tGjByEHPal4ETwEby4XjQQ3cAsuUbLMJDPJmHlbV1d5+Kp\
n+m0ziSCKDUV3v+qu+tf///2//uqp","EELgP3Ro/mOH/TsvBSCE2OJ9eShAKzkr9Q8DCoD3oLVMyjoTOi/P6UsApibFUMlCuVIfBgf+5Rx8cQK+PwPzHSgCbEjh6hbc","thVuvByaiTxbVN4NQcZTlwKoCGDU6H3u4d1v4K2j8PHv0O0BRUSvYzPSrp2Bh66HJ2+Ba\
6ZHJx6eY12GLjg40YbpFLbU4KM/","4LkP4cgxIAcSkU4BykQwCnxsFNJaLXjmTnjhLgFxsgOba9C0F8GQj1q9eQpe/Q6OzcGshns2wXvfQm8BjBZAvojBHFbBrLBk","QSegDbgY9Qf2QG7g6BLs3QTP74PHd4zKtwLIx7F+7MB1nwId2GHh+BywKCB0H3wvMlRKpSq\
tZCoBUrlXKehU2MHCzAyc9dL3","/X1wXXN17gGXlT9sz+CNG2BfEz6bg6dOQ5JB7iSw8atyrPicCKbKVgQYLBQGbApew+4WvH0z/NqF7bXRZDiiZF3Dk9vgXA73","/wBBgUPOK5OHITuqyqqGGYtSOgU6gyNn4ZsleHrP4DATM3URhIQXj8FcB0wK3lTksJVrVXFWx\
WErz5hB9wVAJfDSj3C8I6/7","tQAFxIqLDt5dANUAn8SYsJWWDJ1NjJlkqOlBgMGAtnChC++cjEYKawAqOz+5APOAyiBkQD22GpDFc3ldbekQsHRoIZExlcDh","hRh6alA6O8wQwOe96A4geMmuAx8riwSWH7K7GQJQlS6C8UqY+noZlhxstGsAKo8TAUJdekMEoeI\
5GKA/5DQ9xvZ6CEw12IGl","HObzVUBqHKDy69zTkGawx8KigrMK8krSU30IJUN+vKsGmNODYEo1en7UqYOSxY6NCjYa2J7ANg1/apgzMG9gOYWQR8kKUD6m","hDBG+3EVQczcBpgyg0RMlGxnAkpDlkDdwBYLVxo4n8DpHsz34byDXiExtpK1/ZgzlWslk4cCtiawJ\
V2nHiqR3l2D15SAahoB","hYGZBGZTWOrDOQdnHJzJ4XwB/aKSxd0QmEqc6VjK7J+Gmh78bIwA0vH9/ZmwNO/h8hSyEpSGnoUNFqZy2ORgq5W8dcrBfAGF","i4srIMQBVZQuWHBRpkdmV1ONniRZWTXUFRzcAC8vwjWJAEgtpFquGxYafVjOBWgzh5aBjQ7+0NDWIkv\
JUogBnlhIFdzTggdm","VhPxmiWsjuMcnILDXfi5gCkLTkMjE2B1I1K2E2j2YclCPYeag1YOpywsFpAHWWBNwYyBzQZmLLyyRxY3zM5YQKVhmgpuzuDQ","Euy00DAwpSFRYDXULdRyYauZi4SXFbAph60O2h66XuqhuhJHJRp2N2Bvc9RdEyvGIqaTD9pw/5ywcUcCe\
1O4KoFpLWCtF1ny","AnoO2g66BSw76Dgpd3NfqcsRVlyA21vwxLbB6mVNhgDeaAtVvQA/ObhMQ0ML/XUN1oI10PDgLEx56HvoOnFcEe+dj+bzq1un","nztwsgfbssEsPfZbVlrwPKs18+kAvxXQLARMQEqSaQOJgZoFFYSRfiH5qeNj0gzyW9eDK/scLBcXsXNVMYU\
A3JXJymwU9LiH","3xz8msNuAzs0LMdkZ4w4qJHIVmhLBgeaMJNJXV23UDMSe20vzprNLnIrXVaizzbhzrp8b4ocFvrwSwGP1uHhOtxkYcELE70Q","F6KgULDZiiHubUpGXvKwkItMbQcPboYNZlSuidug8sFOgEPL8FVXYuixKbglkf4LAV5fFtddYUTKRIk0t1phs\
awIv+1I3OCl","Vt9VHw9m3Z3ruBd8hdov+/B+R4K9peVTcK2B/akE56QxApe4c62+WJS5KSYxPTToqQKO5dI3a2CXnbwI1tlGrwvoYv58UPDv","/x0znNWrwNS/CWhSDfa/+gftL+WCQe8Wa1o9AAAAAElFTkSuQmCC"].join("");var Jc=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAIGklEQVR42p1YXUhU6xp+vrXGtMkOgo05ppRYcKRsxkpOhCBq","BrqtxiACdTdCHOquuqidUEmF3XjTz9XZe2eBUVdRQWFmEBhpkxV2TrOzuhLnnO1PopW\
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
LzU","0tISB1pWVuabmZl5mZg8ttNCsisZ3T6jk2Q4HB4oLS31JdPx3RdWksm6sPqZ5MPEE8o3KGrxNMgLq5aWloVfWNlp9+7dagJQ","r3VSuWXN4x9slvpgfbtl7fF+TVYy+j9ZUlhWiGd8cgAAAABJRU5ErkJggg=="].join("");var _c=["data:image/svg+xml,",'<svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/sv','g">%0A<rect width="140" height="140" rx="16" fill="url(%23paint0_linea\
r_11734_16342)"/>%0A<path ','d="M69.9184 20L18.4663 110.622H30.3901L75.9619 30.5141L69.9184 20Z" fill="%2317CFCF"/>%0A<path d','="M85.7622 48.0376L36.2703 110.788H49.5008L91.1524 57.8841L85.5989 48.03\
76H85.7622Z" fill="%2317','CFCF"/>%0A<path d="M106.506 84.42L101.279 75.241L55.2175 110.622H72.3682L106.506 84.42Z" fill="%','2317CFCF"/>%0A<path d="M115.98 101.109L79.5554 110.622H121.534L116.144 101\
.109H115.98Z" fill="%2','317CFCF"/>%0A<defs>%0A<linearGradient id="paint0_linear_11734_16342" x1="70" y1="0" x2="70" y2="','140" gradientUnits="userSpaceOnUse">%0A<stop stop-color="%23314040"/>%0A<sto\
p offset="1"/>%0A</l',"inearGradient>%0A</defs>%0A</svg>%0A"].join("");var $c=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACl0lEQVR42u1WPUskQRSsft06s4KCzi6IoxsIRgYmgqF/QvwP","gqEYCJuY+AsMTMz9SM0FwVAQE8FATWRYVBZlnd3Z7vcuuHPA05lzF+9uuZsHDQPv0VN\
dVVPTCoCgj4rQZ1UAKgAVgP47QKbn","kxBBKfVhT0TAzD3tq/otqbtiSCkFrTWcc1heXsbS0hKccyCilBUiwsHBAQ4PD9PZbkt6Wdvb25JVOzs7AkCMMV3v2xVDo6Oj","8DwPnU4HnufBWgvnHIwxaDQaiOMYAwMDuLm56VmyXA8REbTWYGZUq1WcnJygVCqBmTEyM\
pIau9FoYHFxEXd3dzDG4OnpCdZa","KKUgIl0b/lNUTkxMZErUbDZlbGxMepX/l5K9nmxubg6zs7OI4xgzMzOpQZVSuLq6wtnZGTzPQxRFaLfbIPoea1NTU1hYWAAz","p9HAzDDG4PLyEufn5x+yl8kQEQkA2dvbe8dGp9MREZHV1dX3p/th4vX19Uw29/f3cw2fm9R\
a62ydJTu+rLVgZiRJ8s4veXtm","5tDry7a2tnB0dIQ4jjE9PY3NzU0QEZgZKysrmJ+fh+/7qNfr2NjYQLvdhlLqzWJm1Go1XF9fw/d9XFxcAEBuPn3KbOPj45ky","xHEsQRCks2tra2kvSRIJw/BrcoiIYIwBM2NoaAhRFMH3fTjnMDw8nLLw/PyMSqWSpnar1cLj4\
yOUUmg2myiVSjDGgIhSOb8k","qcvlsoRhKEEQyO7urlhrpdVqibVW6vW63N7eShRFUqvVJAgCmZyclHK5/PuS+v7+Pn1+eXmB1jo1aaVSSXthGOLh4eHP/lxP","T09RrVaRJAm01hAROOcwODiI4+PjN7N5X+S/df34ma28C1o3rPQ1Q8UlvwBUACoA/e36BitOKWk\
7TYLyAAAAAElFTkSuQmCC"].join("");var ed=["data:image/svg+xml,",'<?xml version="1.0" encoding="UTF-8"?>%0A<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" ve','rsion="1.1" viewBox="0 0 32 32">%0A  <rect width="32" height="32" fill\
="%23FFDD00"/>%0A  <g fill','="%23000000">%0A    <path d="M23,26v-2h3v-5l-2-2h-4v2h-3v5l2,2h4ZM20,20h3v3h-3v-3Z"/>%0A    <rec','t x="12" y="17" width="3" height="3"/>%0A    <polygon points="26 12 23 1\
2 23 9 20 6 17 6 17 9 20',' 9 20 12 17 12 17 15 26 15 26 12"/>%0A    <path d="M0,0v32h32V0H0ZM29,29H3V3h26v26Z"/>%0A    <po','lygon points="15 26 15 23 9 23 9 17 6 17 6 23.1875 8.8125 26 15 26"/>%0A  \
  <rect x="12" y="6" w','idth="3" height="3"/>%0A    <polygon points="9 12 12 12 12 15 15 15 15 12 12 9 9 9 9 6 6 6 6 15 ','9 15 9 12"/>%0A  </g>%0A</svg>%0A'].join("");var Mm=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAo0lEQVR42u3YMQoDIRAF0FFG0+opzF28QtpcKnWuk35Pod1C","MoymCqTLriwhZP/vhIH/ihFBQ2/pvfta652+mBjjwRjzeJ0t/VgAAujvQLxidrLWnkZ\
KWmtXIjpuDZpDCLcRUCllxg4BhGv/","KSLic86XkRIR8c65bUGqykR0HgGp6rQUhB0CCCCAAAJoN689M/uU0jRUwuyXzhp8NmCpAdob6AmLYSsrbN4XNgAAAABJRU5E","rkJggg=="].join("");var Pm=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAp0lEQVR42u3YMQoDIRAF0DGupvEOtgFvY502l0qd66QRBqw9","gywkMpgqkC4bWULI/t8Jwn/FiKiil4QQbK31Rl+Mc27PzPfnekc/FoAA+jvQ9MHe3Hs\
/jpQopS5EdFgbNJdSriMg7/2MGQII","x/5djDE2pXQeKYkx2tbauiCt9UREpxGQ1jovBWGGAAIIIIAA2sxtLyKWmfNIiYjYxQ8CfDZgqAHaGugBijwvtIzxkAIAAAAA","SUVORK5CYII="].join("");var td=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAE3UlEQVR42u2Yf0zUdRjHX9+T44cgcOBxiUL8UEo4EPAkPEmE","EivQzTVnK3VTtD9sZmvr19pCo9mmuZa2mgq2BihuubLSBJGJJilKzPOEEs/jhx4eIHc\
g4P2mP5LLC8U7w+XKz1/ffb/P8/m8","9jzvz+fzfB9BKN86xEM0RDxk4xHQ/wMoPjCUwsQ5ZMsiGScI/x5QsNiHT1PmsT9jEUaLiXXTUtDkreYLxbPMDp00JkBeblEL","AvnRcgoT59Bg7CSlogST3cbW3+sJFHuzMDyWfco8In/Y5fRRhMj4KDED3c1+3mw4htFqH\
psITZsg4fT8l8kMi2CDupbWgT5M","dpvze5/VQllrE6K/pW532gI+b27AYDHx1vRZY5eyReExHNRpWXbqEFdv9rs9sYCAAAgeaswtDd24Q7hfjU1ipkR2V5+VdYfZ","mjKP2IBgtjSdeTCi1t0c4FdDJwCpkjDC/fzvanu2R0+1vo0ijcpt/bgt6uFRb9BTb9A/0HN\
oVCB50ERejIgDoPJaK+d7uwFI","CAplrnQKJS2NTluZrz+XcvNd/Md7ebnY3DdQqLcvhUkZZEqn8J7qBADlyjxquq6gG7zBiugE1tVXc7Jb5/TRmwaYerD4ngvK","fMdjtJgxO+zuAxXIlQzarKRUlCAWiRiwWTnc0cKmpAxyJkWhqCylz2rxOB0b5UpWRMUjEgTyj\
n/rjPg9gbxFImo623kjLpU1","sYkoKsvotZqp6WwnwEt8Rxipz3jO5LwyKtATE0KQffclK6MTWB4Vz9vnjruvoaK0HEpamkg/sodeqxmJty9LI58kWSIlKViK","ytjlYm+wmFha++OoQDsU89k+MxuFRMaHF055Jup19dWUtjYB8Lh/INVZS9hxSUV522/snZ3Lpsb\
TlN36DmAbcnC5v3dUoMU/","H2BJRBwl2kZquq54BtR729nROtCHsmovetMgAEeuteI3ztVV4u3LPmXeiHmsDgcF6lo0/Ub6bVa+0l7wfJdZHA4ywyKouNaK","5dZu8BJE5MfIKb6sxuywu+ySrLAIBu02dmlUI+aaGhBMuTKXNXWVOGBEqt0C2qiupTApg4YFy3n33\
HFCvH0pkCvZoK51sZvs","F8CW5ExiAoIw221U6dtGzFWlbyNbFsnX6c//qU3NebY3N3gGdN1iYu3ZKuRBE9k5az4Wh52nj5Y7L1exSMT6uFTWTk3m48bT","LDulpmfxa7xz261usJjZeStiMl9/8usqANg8Y67nQMND3dvN/vaLAE6YrLAIPkvN4mS3DkVlKT0WEwA\
OhjBY/tJdYeIcJ9A3","7RcpTluAAM53Y3KXLQyP4f2EdFbVVXC2x/VOG7RZXRb7ICHd+by9uYFjne0AdzwM7xvop44WDnZocQyN/m+5Pi6VUB8/Xo9L","YdvFBrdAPCo/Joh9nGfNMMyskMf4JDlzhG1ysJRVMXKePlrO6phEZgRLx7ZA+153mdzwaErTX2CyXwCBY\
m+2pWZTnJbDgauX","Rtg7bqsYgXtG0+OUNd8w8NSRPeRHyznxzEv4iMaxW6tGUVmGxWF3FvnDC6uMXRRpzrM5eS47NCq3U+UsfT1pNgSLfSiQz+a5","SdEUaVRkSKeQIgnjUIeWEu0Ffrne8Y8LNOF+uh/xgaEsi5pOlb6Nms527ENj10ARHrVjHgH914D+AMyf6Qf\
a+31XAAAAAElF","TkSuQmCC"].join("");var nd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADSklEQVR42u2YTWgVVxTH/+e+ecl7JppgKSJKYgJV/CBqWwwk","GEVBSyUgra3iM4hiC0p3Iq0bFbOui9qt1J0gdONCwQ+eKLQSibGKGlrUhyboI6J5H7k\
zmXn3nC40NbbGN1+hGy/cxcyce/jN","Oeee+d8B3o93Dwq78MSJwZmplPlFBJsBJP79/MkTPfjTsTstrKhteHjnn379WmFgslmx0mnvHIDOqWz6rt1qSKiaWmHvAoBm","v75VuPg439u26bRtg6nmw4fFmUpZqLHSTR3tlzZMW4TOni19qLU5WM0u/9RJKZUEALiuH\
AZwflqAtDYHIFRXzW6sTAl6BWQ7","5pNpSdnp04/TWvM32jaoMivGECllQSkLFVdqv919e0PsEXrxIv01xDRWsxOhAlHyA5q0hwtl/s5P2qxg6fL2QKp3CmZ4E/Uz","MZ4/q3TFGqHe3uFFWnOnH1tjmJV603U+7zb8/OPQwu4t80Ym329qQpGITGAg1zF7xGcjrVS\
YReSf6xl1luzd15prXlDX/+C+","rp9s++A+7gBYFgjoyJGsVSyYHr/wpsIi8vKllYLsP7Awl0onWkpl523mSwOnLJ+ftxFSmeMfSDABtGbd7JzrmRbXM/E1RnuM","eyRA8bNhiDAAoPWjhlSh5CK2Tp3J/DVLa7c7yG405nWEbMerd8YpPqDiqPOVQGYEAWIWI/wSq\
Fh0QRQj0Jiu9FBwUWMzj3tE","yWSp7AXSOO8E6ui40WxrszqMHvCMezeZUMvtMVMtQsY3kC57O8JKFMPer5ZKLndsrqYDh4KkLBNWUSaS7nE2NUd1matEiM74","Ampr+/1jAIvDAuVyu0bnzz054miTwtRAQ8ryen0BJURlJLTifvUJ4fHLtpbPgLd2sd8Uq8zla10\
jPoBECfVtjXqCqK+pPejY","/FxkUhEJHkPxlesDXVcBEl+njpVtfesFcjECy72bt9qXhFmoplBY2/+vc9l/gNYuyKaE8EVEvyY2oMKs9CYAjRGBRmMDEqFM","5LgT3Y0FaMWKgUYQPo/MI5yNBYjY/RJAbUSevEpaZ2IBEsi2yOkS+qG//1MdUw1RewQUJqJDN2+vO\
hnftic6BaAURGUAeATg","FJhWD/yxqvf9H67pHn8DjTCGevdDfW4AAAAASUVORK5CYII="].join("");var Tm=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" width="115" height="100" fill="none" viewBox="0 0 115 10','0"><path fill="black" fill-rule="evenodd" d="M57.5 0 115 100H0z" clip-\
rule="evenodd" style="fill',':black;fill-opacity:1;"/></svg>'].join("");var Om=["data:image/svg+xml,",'<svg xmlns="http://www.w3.org/2000/svg" width="115" height="100" fill="none" viewBox="0 0 115 10','0"><path fill="white" fill-rule="evenodd" d="M57.5 0 115 100H0z" clip-\
rule="evenodd" style="fill',':white;fill-opacity:1;"/></svg>'].join("");var Im=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADlElEQVR42u2YQUgqXRTHj2mI1RRuAhdFJrmrTfbCyFVJEEEE","kpvaBEEQCdImc2GLolWLhIgg3AVRuBAiTASNAkEiqaDQRWkEkmGFlZqS/7er5ht9jV/\
5fS7egbO4M+cefjPzP+feOwIAoDKy","Cioz+wv0FyifBYNB2tvbKx+g5eVl8ng85QGUzWZpa2uLIpFIeQA5nU6Kx+O8gQgltLe3N3R2doKIIBaLkUgkvpxTUiCHwwEi","eneHw/HlnIpSV9dnOzo6+n811NHRwRpLpdL/TkPBYBAmkwm/fv3C5OQkkskkcrkc+vv7I\
RAIMDg4iGQyWToNPTw8wOFwYHZ2","FiqViqUVIsLExMR77OPjI++8RQNlMhnMzc1BIpFwID67WCxGNpst+kFFxWji9vaWhoaGyOfzFYxhGIZkMhlptVoSiUTFC48v","udvtRmNjI+dNKJVKrKys4OrqCqlU6tta/BLo4OAAer0eAoGABSIUCjEzM/MjEF8CBQIBGAw\
GNDc359WHQqHA/v5+SZopB+jk","5ASVlZV5Qaqrq2E2m3mV748BhUIhDgjDMDAYDIhGoyi15f1kAwMDEIlEaG9vx9LSUlF95Lsm+O4xKBaLkd1up0gkQgBIoVCQ","SqWitra20pb9P+3w8BB6vb6g3iQSCVpbW7G+vs4pmLW1NWxubuLi4uJ7nfrs7AwWiwUtLS1/7\
NKfvb6+npVDo9Gw7vf29iIW","i/EDen19hcvlwtTUFORyOW+Iz97Q0MDKOTo6yonp6elBLpcrDOTz+TA2Noba2lrO5KqqqqKAtFotK7fZbM4b5/V6uRu0+/t7","GhkZIbVaTTabjRKJBEtvRqORXl5eyGg08tYowzCscTqdzhsXCATYG7RwOExqtZo2NjYKJu/q6iI\
iou7ubt5ANzc3rPHx8XHe","OIFA8AGUSCSor6+PQqHQj+8a/X4/Wa1Wury8JKvVSl6vN2+cUqn8KPvV1VVeetje3gYA2O3292s6nQ6pVAoulws6na5gG/iT","MwyDp6enD1F7PJ731VwkEmF6ehqxWAzPz8+Yn59/n7izs8MBcjqdLNFGo1EsLCygqamJN5DJZOKWv\
dvtxuLiIs7PzzlVZ7PZ","YLFYkE6nAQB+vx9CoRBSqRTxeLzgmWx3dxfDw8Ooq6vLC1JRUYHx8XHWzvJfLx13d3dUU1NDEomE13H69PSUwuEwXV9fUyaT","IZlMRhqNhuRyOVvc5fZL7zeyVkucJxIGGAAAAABJRU5ErkJggg=="].join("");var Dm=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADl0lEQVR42u2YTUgyXRTHz0SaklkYWotQCbKCkIqKoOgDkWrj","os9FqwoiWhi0CgpyYbUKMYQgahMtDDdBtChbVWihK1cp2dcm2vRpJjX5fzYv9czr2GO\
W7+viOTCLO3Pm8Lv3/s+Zc4chIlAa","WQalmf0F+gvEZ6WlpdTW1pY+QGNjY9Ta2poeQAKBgHp7e0mlUqUHUHt7O+Xn5ycMRP8UxpRcGRkZODw8BABEIhHk5OQk8l7q","gAwGA343g8Hw50mkOrt+t5qamv9XQx6PhzO+vb397zSk0WgwOzuLo6Mj2Gw2iMViMAyDr\
a0tRKNRbGxsQCwWp05DeXl5MBgM","mJmZgcfjwb9tcXHx3Tc3N/crsb8GIhAIMD09jXA4jM8sEokgMzMzmckm7lxQUACXy/UpyMPDA/x+P2w2W7Lbn5ijTqfDxcVF","DIDf78fo6CjUajVEItFP6PFzh8bGRtjtdkSjUQ4Iy7KYm5v7KYjPgSorK2G1WhEMBnm35eT\
kBE1NTakqqNwbWq0WLy8vvCCh","UAhmsznR9P0ZoJKSEl6hWq1WFBYWphIk/pZtbm7i9fUVXq8X4+PjX60j37qY7x6DFAoFdXV1kUqlIoZhKBgMktfrJZ/PRyzL","JhUzqZk0NDTAbrfH1Vs4HIbP58PQ0FBMwgwPD6Ovrw9lZWXfK4wVFRUwmUwIBAJI1K6vrzkx9\
vb2OM+dTifkcnliQEKhEHq9","HgsLCzg9PUUydnl5yYm5uroa47O7uwuGYeID1dfXY2VlBff39zEvPz09fQloZ2eHE9tsNvP6NTc3xzZoMpmM1tbWyO120+Dg","IEmlUo7YLBYLZWdnk8ViSVigj4+PnLFIJOL1q6qq4jZoarWa3G439ff3xw3ucrmIiOjg4CBhoKK\
iIs64urqaP7OADyCpVErb","29uk0Wh+vGusq6sjo9FIxcXFZDQaqaWlhdcvEAh8wI2MjCSkh+7ubhAROjs73+85HA6IRCLo9Xo4HI64ZeBPLYtEIvnQ0PHx","8fuSsSxL8/PzpFAoSCKR0NTU1Dv58/NzzMyWl5cpEomQ0+mknp4eUiqVNDk5Sefn5wmvos1mo1Aox\
C2MOp0OExMTKC8vj8m6","gYEBmEwmZGVlgYhQW1sLlmVxc3MDmUwW90zW0dGB9fV13N3d8a7M29sblpaWOJ1l0p8OuVxOoVCId9X4jtNarZbUajUplUoS","CoV0dXVF+/v7dHZ2xvFl0u2X3i8S9iHoH7Th8gAAAABJRU5ErkJggg=="].join("");var rd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAG4klEQVR42s1YX0wTaxb/zbRQRmrLwEoKen3gRogECQmY6C6J","WZMbYwhKFJ9cow/gLrz5YIgSYgMEdMX4sImLoiYSBcQskYCShgrZgPiHshhJVtyqxZa\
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
6hKKCpm","s5nV6/WHeJ7/ITEx8fuEhIQkjuMMHMfpdTqdbjWe4zidLMtyOByWVr8TBGFJEIRFURQDgiDMLiws/D0QCPylqqrqqdra/wL9","sVACZcHr7AAAAABJRU5ErkJggg=="].join("");var od=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAK8UlEQVR42rWYe4xd1XXGf2ufx33OjM3DzxIXxzW4bkUgEREl","qQJqYyAVjeqMSeQKCAGmtE2ayMzD4xmfOfYM88IhrlrwJIFS12qqGUDUUniVR9KioBI\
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
XMywfi+hP2j+oNiK1+eLRGJYFShpRWrNMtfDnWxZ/du3OXLidvn0s//W8OqSaa9u1hhp+x3XS5K58RTGLDPVPkaEJ9O","w0pOv6PXwFznqLbkDJvEsCpN+c+dnfLD/0tL778BRdXNEFW7gpoAAAAASUVORK5CYII="].join("");var sd=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHzklEQVR42u2Xa4xdVRXHf2vtc869d95DaqnSgKBWmaLhkRIV","SYkEYhXlkcyEgEpEM6TlQweQgLRye7EIQUhFIEgVIgGi9oagJIqN4RU+EAXKsxBU3i1\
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
1B3","8f0ExkMKJzCjKD5o+T+y/1f7Nw+CfER3e5ZUAAAAAElFTkSuQmCC"].join("");var id=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACWklEQVR42u2Yy08TURTGvzt3hmljQRa2pkIyXTgJKzQSu6AJ","CQs0wVZ84AO3+h9oNHVBdIHuWBlZKJpoWLGAhpr42EB0QaIsaBc1QiA0aJpISZTWEmb\
mjgsJk4HSB3Y6RHt2d+aem1++87hn","hnzR23TsI+Owz6wGVAP654D4ch3m5igSnzm4D+nw+1VQaiPQ4KADz56L0Dc7l+RjGHqUheRjBf0SCYpk0ghGe0BFvSt/+yOl","NsZYjKLvmmvH8+ZmhkhkDQ5xd98HD50YGanbWo+PZSDL2t5yiDGC6WkesThFf38OHR2q6\
f3yMofRUbE6Sb20RHG2x4XrNw4g","maS4cnkDQ4+z6Lu6YdoXiQjVAQrfdWJxceeWm7fW4fEwU47Mz3PWAqVXOczO5i8hp0NH70WzShMTddYCraZJQcdg0JxL0VcC","GCPWAelFak+SNLS2GpWSSnH4+Ina26lDQXPYohUI218BdXcrEARDyrfveOTWiX1AjY06AgE\
jlzIZgqlJwd7LNRRUtlUbby9Q","Z6eChnojbO8/CFhJk8oDkRLPFEWg65ShkqYBb14XC5tu7TwUCm1rktHC1eY5bDFQ2wkG7xHjKonHKWZm8udSoF3FwQaLgThO","R+iMWaV79x348dMc9+PHVAwM/KrsxLibnetRMDzsgLYp1MICRe8lF053KZCPahgfW4Mss+rN1\
JKP4fwFs0rfvnJ48VKE/6Ra","EkxBhZqaGJ4+yW6tvd7iB4bDOax8J5ic+lNlPA/cuZ0rOuLuaYQt90MglSJoadHgdpd3PKn9bKgB1YD+N6DfCFTBlSkXm/EA","AAAASUVORK5CYII="].join("");var ad=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAHoElEQVR42q2Yf4xdRRXHP+fMve++3S7ttt0WCnS3hXZtENBq","TVpTBQwINRjRBoxaE6IYCBEjMcYETEr1D7URkYYEEv7BQIIiGkmBGCMY5EdKaUuppYV\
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
"");var ld=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAACMUlEQVR42uWXz2sTQRTHv2927bYFoQiCf4BHEUGkB8VfIDZo","q6XgrYpWPKhIrIgXwYCCSKDosUIokosELz1YPShCQQyCZxElWMFLUUSx3TTZma8HIXT\
bdbMVZ0jxHd8MzIf3fbzvG4HDmH7B","rYZ4vyKtfcGWwQPyBQB8l0A6wvGE9Ozgod8wzoGosR1ELZZUeIhODrHSK9PcWPfQn+HxbyeOypvlOSuShcSwRHzQ7p4h7wGw","D0RtDjND8cWomZU5O01t8BHk/VRogvVFmUWnR6yu5TL3Q5kBJy8bNTU6Ku9SJSOZh5ZjL\
mYkiWLSQQuoUmFXuMCDjpSpnjot","X1OBGg10Gy1jLmgU8AHrJRKHRWmSe8SYu3YMTebOnFcjfzpOnENsmmED7LRksdW0Uz95pCMHWsIBn6wZKPLUbls9Mj+P73/t","9pMF9uoAgQ2weoD6+LiEa/Iy3cNHAHM2gIImzwIoZQaaKrB70Zh9tpZHpb2nmXsIAH762CY\
Gb63QUGoXrsvn9TsYCwWqPqNH","nNiIMnOXCl2vUyXr081dpKo4+Rpp7wqAdCCtJSd0I5Hy1OP2Td2UTxTecYAT5m+vXtI6u6mL+egIBUPtTVtq1ya8f17FVZIZ","g4sABjL8YYo2KhQDmrjMnqWG3puxtjPWgX4swQvITEv+Ju2/xP8Qsmxxkltj0SuBbI7NJPDcj\
dKG566AWpLdPNncAS39jK+K","Ya/2qy4r1AKikaGEtfXZ1bIsuAT6BWjLzQUZUjTlAAAAAElFTkSuQmCC"].join("");var Qw={nous:{name:"Nous Research",light:Am,dark:ym,source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{name:"Fireworks \
AI",light:Ic,dark:Ic,source:"https://fireworks.ai/icon.svg"},openrouter:{name:"OpenRouter",light:wm,dark:vm,source:"https://openrouter.ai/brand"},novita:{name:"Novita AI",light:Dc,dark:Dc,plate:"dark",
source:"https://novita.ai/logo/logo_small.svg"},lmstudio:{name:"LM Studio",light:qc,dark:qc,source:"https://lmstudio.ai/brand"},anthropic:{name:"Anthropic",light:km,dark:Em,source:"https://www.anthrop\
ic.com/press-kit"},claude:{name:"Claude",light:Uc,dark:Uc,source:"https://www.anthropic.com/press-kit"},openai:{name:"OpenAI",light:Km,dark:Sm,source:"https://openai.com/brand/"},xai:{name:"xAI (Grok)",
light:Nm,dark:Cm,source:"https://x.ai/legal/brand-guidelines"},qwen:{name:"Qwen",light:Gc,dark:Gc,plate:"dark",source:"https://github.com/QwenLM/qwen-code"},alibabacloud:{name:"Alibaba Cloud",light:zc,
dark:zc,source:"https://www.alibabacloud.com/"},xiaomimimo:{name:"Xiaomi MiMo",light:Wc,dark:Wc,source:"https://platform.xiaomimimo.com/"},tencentcloud:{name:"Tencent Cloud",light:jc,dark:jc,source:"h\
ttps://cloud.tencent.com/"},nvidia:{name:"NVIDIA",light:Fc,dark:Fc,source:"https://www.nvidia.com/"},huggingface:{name:"Hugging Face",light:Lc,dark:Lc,source:"https://huggingface.co/brand"},gemini:{name:"\
Google AI Studio",light:Hc,dark:Hc,source:"https://aistudio.google.com/"},vertexai:{name:"Google Cloud Vertex AI",light:Yc,dark:Yc,source:"https://cloud.google.com/icons"},deepseek:{name:"DeepSeek",light:Vc,
dark:Vc,source:"https://github.com/deepseek-ai/awesome-deepseek-integration/tree/main/docs/_logo%20svg"},zai:{name:"Z.AI",light:Qc,dark:Qc,source:"https://z.ai/"},kimi:{name:"Kimi (Moonshot AI)",light:Bm,
dark:Rm,source:"https://moonshotai.github.io/Branding-Guide/scenarios/04-k-only/"},stepfun:{name:"StepFun",light:Xc,dark:Xc,plate:"light",source:"https://www.stepfun.com/"},minimax:{name:"MiniMax",light:Zc,
dark:Zc,source:"https://agent.minimax.io/"},ollama:{name:"Ollama",light:Jc,dark:Jc,source:"https://ollama.com/"},arcee:{name:"Arcee AI",light:_c,dark:_c,source:"https://www.arcee.ai/"},gmi:{name:"GMI \
Cloud",light:$c,dark:$c,source:"https://www.gmicloud.ai/"},kilocode:{name:"Kilo Code",light:ed,dark:ed,source:"https://kilo.ai/"},opencode:{name:"OpenCode",light:Mm,dark:Pm,source:"https://opencode.ai\
/brand"},bedrock:{name:"Amazon Bedrock",light:td,dark:td,source:"https://aws.amazon.com/architecture/icons/"},azurefoundry:{name:"Microsoft Foundry",light:nd,dark:nd,source:"https://learn.microsoft.co\
m/en-us/azure/architecture/icons/"},vercel:{name:"Vercel",light:Tm,dark:Om,source:"https://vercel.com/geist/brands"},actual:{name:"Actual",light:Im,dark:Dm,source:"https://actual.inc/favicon.svg"},commandcode:{
name:"Command Code",light:rd,dark:rd,source:"https://commandcode.ai/brand"},deepinfra:{name:"DeepInfra",light:od,dark:od,source:"https://deepinfra.com/media-center"},meta:{name:"Meta",light:sd,dark:sd,
source:"https://dev.meta.ai/"},nebius:{name:"Nebius",light:id,dark:id,source:"https://nebius.com/"},ramp:{name:"Ramp",light:ad,dark:ad,source:"https://router.com/"},upstage:{name:"Upstage",light:ld,dark:ld,
source:"https://www.upstage.ai/resources/brand-resource-center"}},Xw={nous:["nous"],fireworks:["fireworks","fireworks-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:[
"lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],
tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-co\
ding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:[
"bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alibaba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alib\
aba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","co\
mmandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfa\
ctory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["solar","upstage"]},Zw=new Map(Object.entries(Xw).flatMap(([e,t])=>t.map(n=>[n,e]))),Do=o(e=>Qw[Zw.get(
String(e??"").toLowerCase())]??null,"providerLogo");function Dt({slug:e,letters:t,className:n}){let r=Do(e),i=Xu().renderedMode==="dark";return r?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${r.plate===(i?"dark":"light")?" plate":""}`,"data-bra\
nd":r.name,children:a("img",{alt:"",draggable:!1,src:i?r.dark:r.light})}):a("span",{"aria-hidden":!0,className:n,children:t})}o(Dt,"ProviderMark");function Ss(e,t=!0){let n=te(T.state.gateway);return ge({queryKey:[j,"models",e??"profile"],queryFn:o(()=>qe("model.options",e?{session_id:e}:{},3e4),"queryFn"),enabled:t&&n==="open",staleTime:5*6e4,refetchOnWindowFocus:!1,
retry:1})}o(Ss,"useModelOptions");var Jw=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function _w(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let i=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(i.length===1)return i[0].slug??null;let s=r.split("/").pop().toLowerCase();return Jw.find(([l])=>l.test(s))?.[1]??null}o(_w,"helperProvider");var $w=o(()=>null,"NO\
NE"),Ns=pn($w);function pa(e){let n=Ss(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,i=e?.info?.provider??null;return ae(()=>{let s={model:r,provider:i};return l=>_w(l,s,Array.isArray(n)?n:
[])},[r,i,n])}o(pa,"useHelperProviders");var qm=o(e=>je(Ns)(e),"useHelperProvider");function Jr({status:e,model:t=null}){let n=qm(t);return h("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[Do(n)?a(Dt,{className:"cs-b-hp-logo",slug:n}):a(G,{name:"hubot",size:13}),a("i",{className:"\
cs-b-hp-dot","data-status":e})]})}o(Jr,"HelperAvatar");var Um="buildHelperWidth",fa=320,jm=420,Gm=16,zm=o(e=>Number.isInteger(e)&&e>=fa?e:null,"saved"),Wm=o((e,t)=>Math.round(Math.max(fa,Math.min(e,t-jm))),"fitWidth");function Fm(e){let[t,n]=P(()=>{try{return zm(
e?.storage?.get?.(Um,null))}catch{return null}}),r=ve((i,s=!0)=>{let l=zm(i);if(n(l),!!s)try{e?.storage?.set?.(Um,l)}catch{}},[]);return[t,r]}o(Fm,"useHelperWidth");var Lm=o(e=>e?{"--cs-hp-w":`${e}px`}:
void 0,"widthStyle");function e1(e){let[t,n]=P({now:null,max:null});return ke(()=>{let r=e.current,i=r?.parentElement,s=r?.closest(".cs-b");if(!i||!s)return;let l=o(()=>{let d=Math.round(i.getBoundingClientRect().
width),u=Math.max(fa,s.clientWidth-jm);n(p=>p.now===d&&p.max===u?p:{now:d,max:u})},"read");if(l(),typeof ResizeObserver!="function")return;let c=new ResizeObserver(l);return c.observe(i),c.observe(s),
()=>c.disconnect()},[]),t}o(e1,"useBounds");function Hm({width:e,onWidth:t}){let n=W(null),r=W(null),[i,s]=P(!1),l=e1(n),c=o(()=>{let u=r.current;u?.last&&u.last!==u.width?t(u.last,!0):u?.last&&t(u.saved,
!1),r.current=null,s(!1)},"end"),d=o(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"measure");return a("div",{"aria-lab\
el":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":fa,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":i?"true":void 0,ref:n,role:"separator",
tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(u=>{let p=u.key==="ArrowLeft"?Gm:u.key==="ArrowRight"?-Gm:0;if(p&&!r.current){u.preventDefault();let{room:m,width:f}=d(u.currentTarget),
g=Wm(f+p,m);g!==f&&t(g)}},"onKeyDown"),onPointerDown:o(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,...d(u.currentTarget),saved:e,last:null},
s(!0))},"onPointerDown"),onPointerMove:o(u=>{let p=r.current;p&&(p.last=Wm(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),onPointerUp:c,onPointerCancel:c})}o(Hm,
"PanelEdge");var ma={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Ym({name:e,text:t},n){let r=st({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(dt(t))?`${r} · ${t}`:r}o(Ym,"toolLine");function Vm(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Ym(t,!t.done):t?.text??""}o(Vm,"helperLine");function Qm(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Ym(n,t&&r===e.tail.length-1))}o(Qm,"helperTail");function Ln(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(Ln,"helperElapsed");function Xm(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>Ln(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let i=Math.min(...n),s=e.map(l=>l.startedAt&&Ln(l,t)!=null?l.startedAt+Ln(l,t):null).filter(Boolean);return s.length?Math.max(...s)-i:null}
o(Xm,"groupElapsed");var br=o(e=>e==null?"":Oo(e),"elapsedWords");var t1=2500,n1=10,r1=[];function o1(e,t,n,r){let[i,s]=P([]);return q(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=o(async()=>{let m=!0;try{for(let f=0;f<n1;f++){let g=await If(e,n,d);if(l)return;if(g&&
typeof g.available!="boolean"){m=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,s(u),!g.rows?.length))break}}catch(f){m=!le(f).notLoaded}!l&&r&&m&&(c=setTimeout(
p,t1))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),i}o(o1,"useHelperTranscript");function Zm({chat:e,stored:t,picked:n,width:r,onWidth:i}){let s=je(It),l=e?.items,c=e?.helpers,d=ae(()=>Fn(
l??[]),[l]),u=ae(()=>ua(da(d,c),n),[d,c,n]),p=u?.status==="working",m=Vt(p),f=pa(e),g=o1(t,e?.runtime??null,u?.id??null,p),b=ae(()=>Un(g,p).filter(K=>K.kind!=="user"),[g,p]),A=W(null),x=W(!0);if(ke(()=>{
x.current&&A.current&&(A.current.scrollTop=A.current.scrollHeight)},[b]),q(()=>{u||Qi()},[u]),!u)return null;let v=ma[u.status],y=br(Ln(u,m));return a(Ns.Provider,{value:f,children:h("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(Hm,{onWidth:i,width:r}),h("div",{className:"cs-b-hp-panel-head",children:[a(Jr,{model:u.model,status:u.status}),h("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${Xe(u.model).name}`:"Helper"})]}),v?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:v}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Qi,type:"button",children:a(G,{name:"close",size:14})})]}),h("div",{className:"cs-b-hp-panel-body",onScroll:o(
K=>{let w=K.currentTarget;x.current=w.scrollHeight-w.scrollTop-w.clientHeight<48},"onScroll"),ref:A,children:[u.goal?h("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...mm(b,s),!p&&u.summary&&!b.some(K=>K.kind==="assistant")?a(Yt,{featuredPaths:r1,item:{text:u.summary},onOpenAsset:null,root:s},"summary"):null]}),h("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Jr,{model:u.model,status:u.status}),a("span",{children:[v,y].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(U,{onClick:o(()=>{Ji(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(U,{onClick:Qi,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(Zm,"HelperPanel");var qt="*starred",vn=o((e,t)=>`${e}:${t}`,"starKey");function Cs(e,t,n,r){return ae(()=>{let i=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||Xe(c).name.toLowerCase().includes(n)).map(c=>i(l,c))})).filter(l=>l.rows.length);if(t===qt)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(vn(l.slug,c))).map(c=>i(l,c)))}];let s=e.find(l=>l.slug===t);return s?[{name:null,rows:s.models.map(l=>i(s,l))}]:[]},[e,t,n,r])}o(Cs,"useModelRows");function Bs({providers:e,marks:t,
tab:n,onTab:r,onConnect:i}){let s=o((l,c,d,u={})=>h("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return h("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[s(qt,"Starred",a(G,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>s(l.slug,l.name,a(Dt,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),i?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:i,title:"Connect another provider",type:"button",children:a(
G,{name:"add",size:14})}):null]})}o(Bs,"ProviderRail");function s1({row:e,mark:t,on:n,many:r,closed:i,starred:s,withProvider:l,onChoose:c,onStar:d}){let u=Xe(e.model);return h("div",{className:`cs-b-m\
p-item${n?" on":""}${s?" starred":""}`,children:[h("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:i,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(G,{name:"check",size:11}):null}):null,a(Dt,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?h("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(G,{name:"check",size:12})}):null]}),a("button",{"aria-label":s?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":s,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:s?"Unstar":"Star",type:"button",children:a(G,{name:s?"star-full":"star-empty",size:12})})]})}o(s1,"ModelRow");function Rs({groups:e,
marks:t,head:n,search:r,query:i,setQuery:s,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:f,empty:g,withProvider:b}){let A=e[0]?.rows[0];return h("div",{className:"cs-b-mp-models",
children:[h("label",{className:"cs-b-mp-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>s(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&A&&!(u&&!c(A))&&(x.preventDefault(),m(A))},"onKeyDown"),placeholder:l,ref:r,value:i})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(v=>a(s1,{closed:u&&!c(v),many:d,
mark:t.get(v.provider),on:c(v),onChoose:m,onStar:f,row:v,starred:p.has(vn(v.provider,v.model)),withProvider:b},vn(v.provider,v.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Rs,"ModelList");
var qo=o(e=>()=>{e(),T.navigate?.("/settings?tab=providers")},"connectProvider");var i1="Quicker replies. Uses more of your plan",a1={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1};function Ms(e,t,n,r,i){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===t:n===0)?0:-1,onKeyDown:o(
s=>{let l=a1[s.key];if(!l||i)return;s.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),s.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"onKeyDown")}}o(Ms,"radioProp\
s");function Jm({caps:e,shown:t,disabled:n,narrow:r,onEffort:i}){let s=e?e.reasoning===!1:!1,l=yn.filter(([d])=>d!=="none"||e?.can_disable_reasoning!==!1),c=yn.find(([d])=>d===t.effort);return h("div",
{className:"cs-b-mp-effort",children:[h("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:Xe(t.model).name}):
null]}),a("div",{"aria-label":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],m)=>h("button",{...Ms(l.map(([f])=>f),t.effort,m,f=>f!==t.effort&&i(f),n||s),"aria-checked":t.
effort===d,disabled:n||s,onClick:o(()=>d!==t.effort&&i(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(G,{name:"check",size:12},"check"):null]},d))}),r?null:h("div",{className:"\
cs-b-mp-enote",children:s?[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Jm,"Ef\
fortColumn");function _m({speed:e,fast:t,held:n,narrow:r,disabled:i,onFast:s,onManage:l}){return h("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-\
speed",role:"radiogroup",children:[["normal",!1,"Standard","Standard speed"],["fast",!0,[a(G,{name:"zap",size:11},"zap"),"Fast"],i1]].map(([c,d,u,p],m)=>a("button",{...Ms(["normal","fast"],t?"fast":"n\
ormal",m,f=>f==="fast"!==t&&s(f==="fast"),i),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:i,onClick:o(()=>d!==t&&s(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):
null,a("span",{className:"cs-grow"}),n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${re} finishes this turn`}):h("button",{className:"cs-b-mp-manage",onClick:l,
type:"button",children:[r?"Providers":"Manage providers",a(G,{name:"chevron-right",size:11},"go")]})]})}o(_m,"SpeedBar");var l1=560,c1=500,d1=440;function u1(e){let t=0,n=window.innerWidth||1200,r=null;for(let i=e.parentElement;i&&i!==document.body;i=i.parentElement){let s=i.getBoundingClientRect();if(s.width>0&&getComputedStyle(
i).overflowX!=="visible"){t=Math.max(t,s.left),n=Math.min(n,s.right),r=i;break}}return{start:t,end:n,clip:r}}o(u1,"panelArea");function ha(e){let[t,n]=P(()=>{try{let i=e?.storage?.get?.("buildModelSta\
rs",[]);return new Set(Array.isArray(i)?i:[])}catch{return new Set}});return[t,o(i=>{let s=new Set(t);s.has(i)?s.delete(i):s.add(i),n(s);try{e?.storage?.set?.("buildModelStars",[...s])}catch{}},"toggl\
e")]}o(ha,"useModelStars");var p1=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"session\
Provider");function $m({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:i=null,options:s,onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,up:f=!0,draft:g=!1}){let[b,A]=P(!1),
[x,v]=P(null),[y,K]=P(""),[w,k]=ha(e),N=W(null),C=W(null),R=s?.data,B=ae(()=>Array.isArray(R?.providers)?R.providers.filter(se=>se?.authenticated&&Array.isArray(se.models)&&se.models.length):[],[R]),M=g?
null:R,I={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},S=ae(()=>Wn(B),[B]),E=p1(B,I.provider),
O=E?.slug??I.provider,D=!!(R&&I.provider&&!E&&Array.isArray(R.providers)),z=E?.capabilities?.[I.model]??null,F=x===qt||B.find(se=>se.slug===x)?x:E?.slug??B[0]?.slug??null,V=B.find(se=>se.slug===F)??null,
ee=y.trim().toLowerCase(),L=!ee&&F===O&&Xi(O,z),pe=Cs(B,F,ee,w),Y=I.model?Xe(I.model).name:"Default model",[Q,fe]=P(null),ye=!!(Q&&Q.width<c1),ne=!!(Q&&Q.width<d1);ke(()=>{if(!b||!N.current?.getBoundingClientRect){
fe(null);return}let se=o(()=>{if(!N.current)return null;let de=N.current.getBoundingClientRect().left,{start:Ee,end:pt,clip:Pe}=u1(N.current),We=Math.min(l1,pt-Ee-24),un=Math.max(Ee+12-de,Math.min(0,pt-
12-de-We));return fe(ft=>ft&&ft.left===un&&ft.width===We?ft:{left:un,width:We}),Pe},"measure"),De=se(),ie=typeof ResizeObserver=="function"&&De?new ResizeObserver(()=>se()):null;return ie?.observe(De),
window.addEventListener("resize",se),()=>{ie?.disconnect(),window.removeEventListener("resize",se)}},[b]),q(()=>{if(!b)return;K(""),v(null);let se=o(()=>C.current?.focus?.(),"focus");typeof requestAnimationFrame==
"function"?requestAnimationFrame(se):se();let De=o(de=>{N.current&&!N.current.contains(de.target)&&A(!1)},"away"),ie=o(de=>{de.key==="Escape"&&(de.preventDefault(),A(!1))},"key");return document.addEventListener(
"mousedown",De),window.addEventListener("keydown",ie),()=>{document.removeEventListener("mousedown",De),window.removeEventListener("keydown",ie)}},[b]),q(()=>{i&&A(!0)},[i?.message]);let Z=o(se=>{A(!1),
!m&&(g||se.model!==I.model||se.provider!==O)&&l({model:se.model,provider:se.provider,...I.fast&&!Xi(se.provider,se.caps)?{fast:!1}:{}},se)},"choose"),X=o(()=>A(!1),"close"),ce=V?V.total_models??V.models.
length:0,he=ee?null:F===qt?[a("b",{children:"Starred"},"b"),ye?null:a("span",{children:"· from every provider"},"n")]:V?[a("b",{title:V.name,children:V.name},"b"),a("span",{children:ye?`· ${ce}`:`· ${ce}\
 ${ce===1?"model":"models"}`},"n")]:null,xe=ee?"No model matches.":F===qt?"Star a model with its ☆ to keep it here.":!R&&!s?.isError?"Loading…":s?.isError?"Could not list the models.":"No provider\
 is connected.";return h("div",{className:"cs-b-mp",ref:N,children:[h("button",{"aria-expanded":b,"aria-haspopup":"dialog",className:`cs-b-mp-chip${b?" open":""}${D?" warn":""}`,disabled:m,onClick:o(()=>A(
!b),"onClick"),title:I.model?`${I.model} · ${E?.name??I.provider??""}`:"Model and effort",type:"button",children:[D?a(G,{name:"warning",size:12}):a(Dt,{className:"cs-b-mp-mark",letters:S.get(E?.slug)??
om(O),slug:O}),a("span",{className:"cs-b-mp-name",children:D?`${I.provider} is signed out`:Y}),D?null:a("span",{className:"cs-b-mp-dot",children:"·"}),D?null:a("span",{className:"cs-b-mp-effortname",
children:sa(I.effort)}),!D&&I.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(G,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-nex\
t",title:`Switches when ${re} finishes this turn`,children:"next message"}):null,a(G,{name:"chevron-down",size:11})]}),b?h("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${f?" up":""}${ye?
" narrow":""}${ne?" tiny":""}`,role:"dialog",style:Q?{left:Q.left,width:Q.width}:void 0,children:[i?h("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:i.message}),a(
U,{onClick:u,size:"sm",children:"Use it"}),a(U,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,h("div",{className:"cs-b-mp-body",children:[a(Bs,{marks:S,onConnect:qo(X),onTab:o(se=>{v(
se),K("")},"onTab"),providers:B,tab:ee?null:F}),a(Rs,{empty:xe,groups:pe,head:he,marks:S,onChoose:Z,onStar:o(se=>k(vn(se.provider,se.model)),"onStar"),placeholder:"Search models",query:y,search:C,setQuery:K,
picked:o(se=>se.model===I.model&&se.provider===O,"picked"),stars:w,withProvider:!ee&&F===qt}),a(Jm,{caps:z,disabled:m,narrow:ye,onEffort:c,shown:I})]}),a(_m,{disabled:m||!!i,fast:I.fast,held:r,narrow:ye,
onFast:o(se=>d(se,{model:I.model,provider:I.provider}),"onFast"),onManage:qo(X),speed:L})]}):null]})}o($m,"ModelPicker");function eh({ctx:e,stored:t,chat:n,disabled:r}){let i=Ss(n?.runtime??null);return a(
$m,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Tf(t),"onCancelConfirm"),onConfirm:o(()=>{qn(t,{confirmed:!0})},
"onConfirm"),onEffort:o(s=>{Zi(t,{effort:s})},"onEffort"),onFast:o(s=>{Zi(t,{fast:s})},"onFast"),onPick:o((s,l)=>{Zi(t,{...s,fastOk:Xi(l.provider,l.caps)})},"onPick"),options:i,value:n?.info??null})}o(
eh,"ChatModelPicker");function cd({ctx:e,pick:t,onPick:n,options:r,up:i=!0,disabled:s=!1}){return a($m,{ctx:e,draft:!0,disabled:s,up:i,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,
fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(cd,"DraftModelPicker");function th(e,t){let n=Ss(null,t),[r,i]=P(()=>{try{let c=e.storage.get("buildModel",null);return c&&
typeof c=="object"?c:{}}catch{return{}}}),s=o(c=>{i(c);try{e.storage.set("buildModel",c)}catch{}},"update"),l=[r,n.data].find(c=>c?.model&&c?.provider&&c.provider!=="auto");return[{...r,model:l?.model,
provider:l?.provider},s,n]}o(th,"useDraftPick");var dd=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ps(e){return`Build ${dd(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Ps,"buildPrompt");var Uo={node:"https://nodejs.org/",firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-qu\
ickstart-guide-By1iOlcMg",releases:"https://github.com/ThePickle31/hermretro/releases"};function Ts({ctx:e,href:t,children:n,variant:r="link"}){return h(U,{onClick:o(()=>{e.os.openExternal(t)},"onClic\
k"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(G,{name:"link-external",size:12})]})}o(Ts,"ExternalLink");function nh({command:e}){return h("div",{style:{..._l.row,gap:4},children:[a("code",
{className:"font-mono",style:_l.code,children:e}),a(bi,{appearance:"icon",label:"Copy command",text:e})]})}o(nh,"CommandLine");function et({children:e}){return a("p",{className:"cs-lede",children:e})}o(et,"Lede");function xr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(xr,
"Small");function rh({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(rh,"Facts");function oh({ctx:e}){return h("footer",{className:"cs-foot",children:[h("div",{className:"cs-row",style:{gap:16},children:[a(Ts,{ctx:e,href:Uo.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(oh,"Footer");function ga({number:e,label:t,title:n,lede:r,children:i}){return h("div",{className:"cs-page-head",children:[h("div",{className:"cs-col",children:[
t?h("p",{className:"cs-eyebrow",children:[a("span",{className:"cs-accent",children:e}),t]}):null,a("h2",{className:"cs-word cs-title",children:n}),r?a(et,{children:r}):null]}),i?a("div",{className:"cs\
-row",children:i}):null]})}o(ga,"PageHead");function Go({run:e,disabled:t,icon:n,title:r,variant:i="outline",children:s}){let[l,c]=P(!1);return a(ct,{label:r??s,children:a("span",{style:{display:"inli\
ne-flex"},children:h(U,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:i,"aria-label":n&&typeof s=="string"?s:void 0,children:[n?a(G,{name:l?"loadin\
g":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:s}):s]})})})}o(Go,"AsyncButton");var sh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Ge({children:e,quiet:t=!1}){return h("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[h("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:sh,pathLength:100}),a("path",{className:"run",d:sh,pathLength:100})]}),a("span",{children:e})]})}
o(Ge,"Working");function ud(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(ud,"playableSha");function f1(e){return e?.web?.buildId??ud(e)}o(f1,"playableIdentity");function zo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=f1(e),i=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!i?r:null}o(zo,"playableUpdate");function ah(e,t){return t?.isError?le(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":_e(t.error,"run the player"):e?.
id===ht&&t?.data?.error?String(t.data.error):null}o(ah,"playerFailure");function Ar({game:e,gameError:t,player:n,onRefresh:r,refreshing:i}){let s=t||ah(e,n);return s?h("div",{className:"cs-rp-note",role:"\
alert",children:[h("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:s})]}),h(U,{disabled:i,onClick:r,size:"sm",variant:"outline",children:[a(G,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Ar,"PlayerNotice");function ih({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Ge,{children:`Starting the player for ${e.title}…`})})}o(ih,"Starting");
var m1=8e3;function h1(e,t){let[n,r]=P(null);return q(()=>{if(r(null),!e||t)return;let i=setTimeout(()=>r(e),m1);return()=>clearTimeout(i)},[e,t]),t||e!==null&&n===e}o(h1,"useFrameShown");function yr({
game:e,gameError:t,player:n,visible:r,ready:i=!1,frameRef:s,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:m=null}){let f=h1(c??null,i),g=null;if(e){let b=n?.data;ah(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=h("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(et,{children:b.error}),bt(e)?null:a(Go,{icon:"comme\
nt-discussion",run:o(()=>hn(u,e,Ps(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[f?null:a(ih,{game:e},"starting"),a(Hu,{onLoad:d,ref:s,sandbox:"allow-scripts allow-downloads",
src:p?`${b.url}?${p}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(ih,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Ge,{quiet:!0,children:"Reading your games…"})}));
return a("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[g,m]})}o(yr,"PlayerStage");function Wo({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:h("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(et,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),h(U,{onClick:t,size:"sm",variant:"default",children:[a(G,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(Wo,"PlayerAway");var lh=0,Os=pn(!0),wr=pn({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),ch=we(null),uh=we(null),ph=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function g1(e,t,n,{
promise:r,expectedCount:i},{target:s,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||T.state.gateway.get()!=="open"||!t.isActive()||ph(t)!==i||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>s.route?T.requestProfile(s.route,Gr,c,d):T.request(Gr,c,d),"queryFn")}).catch(
()=>{})}o(g1,"recoverOpen");function fh(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),i=e.getQueryCache().findAll(
{queryKey:[j,"player"],predicate:r});if(!i.length)return;let s=new WeakMap(i.map(l=>[l,{promise:l.promise,expectedCount:ph(l)+ +(l.state.fetchStatus!=="idle")}]));uh.set({target:t,isCurrent:n,attempts:s})}
o(fh,"recoverPlayerOpens");function dh(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(dh,"unavailable");function jo({scope:e,id:t,reload:n,enabled:r,game:i,queryFn:s,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let p=je(Os)&&d,m=Oe(),f=te(uh);te(T.state.connectionId??ch),te(T.state.profile??ch);let g=Me(),[b,A]=P(null),[x,v]=P(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:dh(i,null),
key:++lh})),y=b?.key===x.key?b:null,K=dh(i,y),w=l&&p?zo(i,y):null,N=x.visit!==g&&(!y||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==K||
w&&w!==x.build,C=N?{target:c,visit:g,id:t,reload:n,enabled:r,empty:K,build:w,key:++lh}:x;N&&v(C);let R=ae(()=>[j,"player",...e?[e]:[],t,n,C.key],[e,t,n,C.key]),B=ge({queryKey:R,queryFn:s,enabled:r&&p,
staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:M,buildId:I,romSha256:S,builtAt:E}=B.data??{};return q(()=>{if(!r||!p||!f)return;let O=m.getQueryCache().find({queryKey:R,exact:!0}),
D=f.attempts.get(O);D&&(f.attempts.delete(O),g1(m,O,t,D,f))},[r,p,f,m,R,t]),q(()=>{r&&M&&A({key:C.key,url:M,buildId:I,romSha256:S,builtAt:E})},[C.key,r,M,I,S,E]),B}o(jo,"usePlayerQuery");var Qt=we(null),Xt=o(e=>{Qt.get()!==e&&Qt.set(e)},"claimLive"),kn=o(e=>{Qt.get()===e&&Qt.set(null)},"releaseLive");var b1={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function pd(e){return String(e??"").replace(/^game-/,"")||"frame"}o(pd,"targetKind");function ba(e,t){let n=pd(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":b1[n]??"Part of the screen"}o(ba,"targetLabel");function mh(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(mh,"targetRect");async function Fo(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Rt(wp,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:_e(n,"save screenshots")}}}o(Fo,"saveCapture");function x1(e,t,n){let r=t.target??{},i=String(r.role??"").replace(/^game-/,""),s=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${i?` (${i})`:""}.`];return t.note&&s.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&s.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&s.push(`Screenshot: ${n}`),s.join(`
`)}o(x1,"annotationText");async function xa(e,t,n,r=()=>!0){if(!t||bt(t)||!r())return;let{path:i,failure:s}=await Fo(t,typeof n.image=="string"?n.image:"");r()&&(await hn(e,t,x1(t,n,i),r),s&&T.notify(
{kind:"warning",message:`The screenshot was not saved: ${s}`}))}o(xa,"annotateGame");async function Aa(e,t,n,r=()=>!0){if(!t||bt(t)||!r())return;let i=await n();if(!r())return;let{path:s,failure:l}=await Fo(
t,i);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,s?`Screenshot: ${s}`:null].filter(Boolean).join(`
`)+`
`;await hn(e,t,c,r),l&&T.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Aa,"askAboutGame");function hh(e){let[t,n]=P({}),r=e.frame.annotating;return q(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:ve((i,s)=>n(l=>({...l,[i]:s})),[]),start:o(()=>e.send(nt.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(nt.ANNOTATE,{on:!1}),"cancel"),setColor:o((i,s,l)=>e.send(nt.MARK_COLOR,{id:i,index:s,value:l}),"setColor"),remove:o(i=>e.send(nt.MARK_REMOVE,{id:i}),"remove")}}o(hh,"useA\
nnotate");function gh(e){let t=mh(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(gh,"markPosition");function A1(e,t,n){let r=(e.colors??[]).some((s,l)=>s!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${pd(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(A1,"markDetail");async function bh({bridge:e,game:t,stored:n,build:r,notes:i,canUseBackend:s,
sameFrame:l,defer:c}){if(!s())return;let d=await e.takeMarks();if(!l())return;if(!d){T.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=o(async()=>{if(l()&&(s()&&(u??=await Fo(t,d.image)),!!l())){if(!s()){c(p);return}y1({stored:n,build:r,notes:i,taken:d,capture:u})}},"submit");await p()}
o(bh,"sendMarks");function y1({stored:e,build:t,notes:n,taken:r,capture:i}){let{path:s,failure:l}=i,c=s||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:s??"",name:`${p.n} · ${ba(p.
name,p.role)}`,image:p.image,detail:A1(p,s,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);oa(e,d,u),l&&T.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(y1,"attachMarks");var xh={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Hn(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),i=r.indexOf(e.target),s=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):xh[e.key]&&r.length?r[(i+xh[e.key]+r.length)%r.length]:null;return s?(e.preventDefault(),s.focus(),s):null}o(Hn,"moveFocus");var Ah="[role^=menuitem]";function fd({label:e,icon:t,text:n=null,items:r,onPick:i,disabled:s=!1}){let[l,c]=P(!1),d=W(null),u=W(null),p=o((m=!0)=>{c(!1),m&&u.current?.focus()},"close");return q(()=>{if(!l)
return;let m=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),f=o(g=>{g.key==="Escape"&&(g.stopPropagation(),p())},"escape");return d.current?.querySelector(Ah)?.focus(),window.addEventListener("po\
interdown",m,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",m,!0),window.removeEventListener("keydown",f,!0)}},[l]),h("span",{className:"cs-ip-menu",ref:d,children:[
h("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:s,onClick:o(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(G,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(m=>m.key==="Tab"?p(!1):Hn(m,m.currentTarget,Ah),"onKeyDown"),role:"menu",children:r.map(m=>h("button",{"aria\
-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:o(()=>{p(),i(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(G,{name:m.icon,size:13}):null,a("span",{children:m.label}),m.checked?a(G,{name:"check",size:12}):null]},m.id))}):null]})}o(fd,"BarMe\
nu");var Lo=Object.freeze(["fit",2,3,4]),w1=o(e=>({width:ec*e,height:sf*e}),"screenAt"),v1=o(e=>{let t=ec*e/lf;return{width:t,height:t/af}},"deviceAt");function k1(e,t){let n=1;for(;n<12;){let r=e(n+1);if(r.
width>t.width||r.height>t.height)break;n+=1}return n}o(k1,"largestStep");function yh(e,t,n){let r=e==="device"?v1:w1,i=k1(r,n),s=t==="fit"||e==="device"?i:Math.min(Number(t)||i,i);return{...r(s),step:s,
fits:Lo.filter(l=>l==="fit"||l<=i)}}o(yh,"playerSize");var E1=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel");function rt({icon:e,label:t,text:n=null,onClick:r,pressed:i,disabled:s=!1,primary:l=!1,local:c=!1}){return h("button",{"aria-label":t,"aria-pressed":i,
"data-player-local":c||void 0,className:`cs-ip-btn${l?" primary":""}`,disabled:s,onClick:r,title:t,type:"button",children:[a(G,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}
o(rt,"BarButton");function K1({scale:e,fits:t,onScale:n}){return a("span",{"aria-label":"Size",className:"cs-ip-seg",onKeyDown:o(i=>{let s=Hn(i,i.currentTarget,"[role=radio]");s&&n(Lo[Number(s.dataset.
index)])},"pick"),role:"radiogroup",children:Lo.map((i,s)=>a("button",{"aria-checked":i===e,"data-index":s,disabled:!t.includes(i),onClick:o(()=>n(i),"onClick"),role:"radio",tabIndex:i===e?0:-1,title:i===
"fit"?"As big as fits, in whole steps":`${i} times the Game Boy screen`,type:"button",children:E1(i)},String(i)))})}o(K1,"ScalePicker");function wh({title:e,hint:t,prefs:n,setPrefs:r,skins:i,finish:s,
fits:l,frame:c,ready:d,panelToggle:u,onAnnotate:p,onShot:m,onMore:f,onFull:g,onClose:b}){let A=i.find(x=>x.id===s);return h("div",{className:"cs-ip-bar",children:[a("span",{className:d&&!c.paused?"cs-\
b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:`Playing ${e}`}),a("span",{className:"cs-faint cs-ip-hint",children:t}),a("span",{className:"cs-grow"}),n.view==="device"?A?a(fd,{icon:"\
symbol-color",items:i.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===A.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:A.name}):null:a(K1,{fits:l,onScale:o(x=>r({
scale:x}),"onScale"),scale:n.scale}),a(rt,{icon:"device-mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="devi\
ce",text:"Chromatic"}),u,a("span",{className:"cs-ip-sep"}),a(rt,{disabled:!d,icon:"inspect",label:`Annotate: point at things in the game for ${re}`,onClick:p,text:"Annotate"}),a(rt,{disabled:!d,icon:c.
muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press("sound"),"onClick")}),a(rt,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",
local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(rt,{disabled:!d,icon:"device-camera",label:"Screenshot into the game's captures",onClick:m}),a(fd,{disabled:!d,icon:"ellipsis",items:[{id:"restart",
icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record a video"}],label:"More",onPick:f}),a(rt,{disabled:!d,icon:"\
screen-full",label:"Full screen",local:!0,onClick:g}),a(rt,{icon:"close",label:"Close the game",local:!0,onClick:b})]})}o(wh,"ControlBar");function vh({title:e,count:t,busy:n,onCancel:r,onDone:i}){return h("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(G,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(rt,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(rt,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:i,primary:!0,
text:"Add to message"})]})}o(vh,"AnnotateBar");function S1({mark:e,onColor:t}){let n=W(null),r=o((s,l)=>{let c=n.current===null;n.current={index:s,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),i=(e.colors??[]).some((s,l)=>s!==e.original?.[l]);return h("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((s,l)=>h("label",{className:s!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${s}`,children:[a("i",{style:{background:s}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:s})]},l)),i?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((s,l)=>s!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(S1,"Colors");function N1({mark:e,note:t,onNote:n,onColor:r,onRemove:i,onCancel:s}){return h("li",{className:"cs-ip-mark",children:[h("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,h("div",{className:"cs-ip-mark-name",children:[a("b",{children:ba(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:gh(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>i(e.id),"onClick"),type:"button",children:a(G,{name:"close",size:12})})]}),e.colors?.length?
a(S1,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&s()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(N1,"MarkCard");function kh({layout:e,annotate:t}){return h("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(N1,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${re}. Change its colours here to try them on the frozen frame.`})]})}o(
kh,"AnnotatePanel");var C1=[["← ↑ ↓ →","move"],["Z","A"],["X","B"],["Enter","Start"],["Shift","Select"]];function md({className:e="cs-ip-keys"}){return a("div",{className:e,children:C1.map(([t,n])=>h("span",{children:[
a("kbd",{children:t}),` ${n}`]},n))})}o(md,"KeyHints");var B1={untested:`${re} didn’t test this`,review:"Needs your review",failed:`Failed in ${re}’s test`,reported:`Reported · ${re} is on it`};function R1({
item:e,build:t,asking:n,onToggle:r,onWorked:i,onWrong:s}){let l=e.state==="fixed"?`Fixed in #${t} · check it again`:B1[e.state];return h("li",{className:"cs-ip-check","data-state":e.state,children:[h(
"label",{children:[a("input",{checked:e.state==="done",disabled:e.state==="reported",onChange:o(c=>r(e,c.target.checked),"onChange"),type:"checkbox"}),h("span",{children:[a("span",{className:"cs-ip-ch\
eck-text",children:e.text}),l?a("em",{children:l}):null]})]}),n?h("div",{className:"cs-ip-ask",role:"group","aria-label":`What happened with ${e.text}`,children:[a("span",{children:"What happened?"}),
h("div",{className:"cs-row",children:[a(rt,{icon:"check",label:"It worked",onClick:o(()=>i(e),"onClick"),text:"It worked"}),a(rt,{icon:"comment-discussion",label:`Something's wrong: tell ${re}`,onClick:o(
()=>s(e),"onClick"),primary:!0,text:"Something’s wrong"})]})]}):null]})}o(R1,"CheckItem");var M1=new Set(["untested","review","failed","fixed"]);function P1({playtest:e,build:t,onWrong:n}){let[r,i]=P(
null),s=o((l,c)=>{c&&M1.has(l.state)?i(r===l.key?null:l.key):e.tick(l.key,c)},"toggle");return a("ul",{className:"cs-ip-checks",children:e.items.map(l=>a(R1,{asking:r===l.key,build:t,item:l,onToggle:s,
onWorked:o(c=>{i(null),e.tick(c.key,!0)},"onWorked"),onWrong:o(c=>{i(null),n(c)},"onWrong")},l.key))})}o(P1,"Checklist");function T1({ready:e,onAsk:t,onAnnotate:n,onShot:r}){return h("div",{className:"\
cs-row cs-ip-moment",children:[a(rt,{disabled:!e,icon:"comment-discussion",label:`Ask ${re} about what the game shows now`,onClick:t,primary:!0,text:`Ask ${re}`}),a(rt,{disabled:!e,icon:"inspect",label:"\
Annotate",onClick:n,text:"Annotate"}),a(rt,{disabled:!e,icon:"device-camera",label:"Screenshot",onClick:r})]})}o(T1,"Moment");var ya=o(({children:e,extra:t=null})=>h("div",{className:"cs-ip-sh",children:[
a("span",{children:e}),t]}),"Heading");function Eh({layout:e,note:t,playtest:n,build:r,ready:i,onWrong:s,onAsk:l,onAnnotate:c,onShot:d}){let[u,p]=P(n.items.length?"try":t?"note":"controls"),m=Ao(),{done:f,
total:g}=n.counts,b={note:t?h("div",{className:"cs-ip-sec",children:[e==="side"?a(ya,{children:`${re}’s note`}):null,a("p",{className:"cs-ip-note",children:t})]}):null,try:g?h("div",{className:"cs-i\
p-sec",children:[e==="side"?a(ya,{extra:a("b",{className:"cs-ip-count",children:`${f}/${g}`}),children:"Try this"}):null,a(P1,{build:r,onWrong:s,playtest:n})]}):null,controls:h("div",{className:"cs-ip\
-sec",children:[e==="side"?a(ya,{children:"Controls"}):null,a(md,{className:"cs-ip-keys stacked"})]})},A=h("div",{className:"cs-ip-sec",children:[e==="side"?a(ya,{children:"This moment"}):null,a(T1,{onAnnotate:c,
onAsk:l,onShot:d,ready:i})]});if(e==="side")return h("aside",{"aria-label":"Play-test",className:"cs-ip-panel",children:[b.note,b.try,b.controls,A]});let x=[["try",g?`Try this · ${f}/${g}`:null],["no\
te",t?"Note":null],["controls","Controls"]].filter(([,y])=>y),v=b[u]?u:x[0][0];return h("div",{"aria-label":"Play-test",className:"cs-ip-panel tabs",children:[a("div",{"aria-label":"Play-test",className:"\
cs-ip-tabs",onKeyDown:o(y=>{let K=Hn(y,y.currentTarget,"[role=tab]");K&&p(K.dataset.tab)},"onKeyDown"),role:"tablist",children:x.map(([y,K])=>a("button",{"aria-controls":`${m}-panel`,"aria-selected":y===
v,"data-tab":y,id:`${m}-${y}`,onClick:o(()=>p(y),"onClick"),role:"tab",tabIndex:y===v?0:-1,type:"button",children:K},y))}),a("div",{"aria-labelledby":`${m}-${v}`,id:`${m}-panel`,role:"tabpanel",children:b[v]}),
A]})}o(Eh,"PlaytestPanel");function Kh({counts:e,onOpen:t}){let n=e.complete;return h("button",{"aria-label":"Open the play-test panel",className:"cs-ip-fold",onClick:t,type:"button",children:[a(G,{name:"\
checklist",size:14}),e.total?a("span",{className:n?"cs-ip-pill ok":"cs-ip-pill",children:n?"✓":String(e.left)}):null,a("span",{className:"cs-ip-vt",children:n?"All checked":e.total?`Play-test · ${e.
left} left`:"Play-test"})]})}o(Kh,"FoldedPanel");var Sh="inlinePlayer",Nh={view:"screen",scale:"fit",finish:"",panel:!0};function Ch(e){let t={...Nh,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Lo.includes(t.scale)?
t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Nh.finish,panel:t.panel!==!1}}o(Ch,"clean");function Bh(e){let[t,n]=P(()=>Ch(e.storage.get(Sh,null))),r=ve(i=>n(s=>{let l=Ch({...s,
...i});return e.storage.set(Sh,l),l}),[]);return[t,r]}o(Bh,"usePlayerPrefs");async function Rh({game:e,stored:t,image:n,text:r,canUseBackend:i}){if(!t||!i())return;let{path:s,failure:l}=await Fo(e,n);i()&&(s?oa(t,[{key:s,path:s,name:"this frame"}],r):(No(t,r),T.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(Rh,"attachFrame");async function Mh({bridge:e,game:t,stored:n,playtest:r,item:i,canUseBackend:s}){s()&&(r.report(i.key,i.text),await Rh({game:t,
stored:n,canUseBackend:s,image:await e.snap(),text:`When I tried “${i.text}”, `}))}o(Mh,"reportCheck");async function Ph({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await Rh({game:t,stored:n,
canUseBackend:r,image:await e.snap(),text:`About what ${t.title} shows here: `})}o(Ph,"askAboutMoment");var O1=12,Th=o(e=>String(e).trim().toLowerCase(),"keyOf"),I1={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},Oh={failed:0,untested:1,review:1,todo:2};function D1(e){
let t=o((i,s)=>(i??[]).map(l=>({key:Th(l),text:l,state:s})),"lines"),n=(e?.checks??[]).map(i=>({key:`#${Th(i.id)}`,text:xs(i),state:I1[i.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(i=>i.key&&!r.has(i.key)&&r.add(i.key)).sort((i,s)=>Oh[i.state]-Oh[s.state])}o(D1,"reportChecks");var hd=o(()=>({ticks:{},reported:{}}),"emptyBuild");function Ih(e,t,n={}){
let r=n[t]??hd(),i=[],s=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,f])=>Number(m)>=Number(l)&&Number(m)<t&&f.
ticks?.[d])&&!s.has(d)&&(s.add(d),i.push({key:d,text:u,state:r.ticks[d]?"done":"fixed",from:Number(l)}));for(let l of D1(e)){if(s.has(l.key))continue;s.add(l.key);let c=r.ticks[l.key]?"done":r.reported[l.
key]?"reported":l.state;i.push({key:l.key,text:l.text,state:c})}return i}o(Ih,"checklist");function Dh(e,t,n,r){let i=e[t]??hd(),s={...i.ticks};return r?s[n]=!0:delete s[n],Uh({...e,[t]:{...i,ticks:s}})}
o(Dh,"withTick");function qh(e,t,n,r){let i=e[t]??hd(),s={...i.ticks};return delete s[n],Uh({...e,[t]:{ticks:s,reported:{...i.reported,[n]:r}}})}o(qh,"withReport");function Uh(e){let t=Object.keys(e).
map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,O1).map(n=>[n,e[n]]))}o(Uh,"trim");function Gh(e){let t=e.filter(r=>r.state==="done").length,n=e.filter(r=>r.state!=="done"&&r.state!==
"reported").length;return{done:t,total:e.length,left:n,complete:e.length>0&&t===e.length}}o(Gh,"progress");var Wh="playtest",q1=40,zh=o(e=>{let t=e.storage.get(Wh,null);return t&&typeof t=="object"?t:{}},"readAll");function jh(e,t,n,r){let[i,s]=P(()=>zh(e)[t]??{}),l=ve(d=>{let u=zh(e),p=d(u[t]??{}),m=Object.
entries(u).filter(([f])=>f!==t);e.storage.set(Wh,Object.fromEntries([...m.slice(-(q1-1)),[t,p]])),s(p)},[t]),c=ae(()=>n?Ih(r,n,i):[],[r,n,i]);return{items:c,counts:Gh(c),tick:ve((d,u)=>l(p=>Dh(p,n,d,u)),
[l,n]),report:ve((d,u)=>l(p=>qh(p,n,d,u)),[l,n])}}o(jh,"usePlaytest");var U1=300,G1=34,z1=16,W1=760,j1=.74;function F1(e){let[t,n]=P({width:0,height:typeof window>"u"?800:window.innerHeight});return ke(()=>{let r=e.current;if(!r)return;let i=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),s=typeof ResizeObserver=="function"?new ResizeObserver(i):null;return s?.observe(r),window.addEventListener("resize",i),i(),()=>{s?.disconnect(),window.removeEventListener(
"resize",i)}},[]),t}o(F1,"useRoom");function L1(e){let[t,n]=P(!1);return q(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscree\
nchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(L1,"useFullScreen");function Ho({ctx:e,game:t,stored:n,note:r,report:i,build:s,onClose:l,onFrame:c}){let d=`build:${t.id}`,u=te(
Qt),p=u===d,m=je(Mi);q(()=>{(u===null||u==="page")&&Xt(d)},[u,d]),q(()=>()=>kn(d),[d]);let[f,g]=P(0),[b,A]=Bh(e),x=m(),v=je(Os)&&x,{key:y,canUseBackend:K}=je(wr),w=jo({scope:"build",id:t.id,reload:f,game:t,
queryFn:Pi(t.id,m),enabled:p,canRequest:x,followBuild:!0,target:y}),k=W(null),N=W(null),C=ve(Pe=>{N.current=Pe,c(Pe)},[c]),R=W(null),B=`${y}:${t.id}:${w.data?.buildId??w.data?.romSha256}:${f}`,M=p&&w.
data?.url?`${B}:${w.data.url}`:null,I=W([]);q(()=>{let Pe=I.current.filter(We=>We.frame===N.current);if(I.current=v?[]:Pe,v)for(let We of Pe)We.submit()},[M,v]);let S=cr({ctx:e,frameKey:M,frameRef:N,scopeRef:k,
visible:p}),E=hh(S),O=jh(e,t.id,s?.n??null,i),[D,z]=P(()=>O.counts.left>0||b.panel&&!O.counts.complete),[F,V]=P(!1),ee=F1(k),L=L1(R),pe=ee.width>0&&ee.width<W1,Y=E.active||D,Q=O.counts.complete;q(()=>{
Q&&z(!1)},[Q]),q(()=>{if(!E.active)return;let Pe=o(We=>{We.key==="Escape"&&!We.target?.closest?.("textarea, input")&&E.cancel()},"escape");return window.addEventListener("keydown",Pe),()=>window.removeEventListener(
"keydown",Pe)},[E.active]);let fe=w.data?.skins??[],ye=fe.some(Pe=>Pe.id===b.finish)?b.finish:w.data?.skin??"",ne=ae(()=>`view=${b.view}&color=${ye}`,[M]),Z=!!w.data?.url&&S.frame.ready,X=o(()=>{S.send(
nt.VIEW,{view:b.view}),S.send(nt.FINISH,{id:ye})},"sync");q(()=>{Z&&X()},[Z,b.view,ye]);let ce=pe?0:Y?U1:G1,he=L?{width:screen.width,height:screen.height}:{width:Math.max(160,ee.width-ce-2*z1),height:Math.
max(144,Math.round(ee.height*j1))},xe=yh(b.view,b.scale,he),se=o(()=>{z(!D),A({panel:!D})},"togglePanel"),De={onAsk:o(()=>{Ph({bridge:S,game:t,stored:n,canUseBackend:K})},"onAsk"),onAnnotate:E.start,onShot:o(
()=>S.press("screenshot"),"onShot")},ie=o(async()=>{let Pe=N.current;if(Pe){V(!0);try{await bh({bridge:S,build:s?.n??null,game:t,notes:E.notes,stored:n,canUseBackend:K,sameFrame:o(()=>N.current===Pe,"\
sameFrame"),defer:o(We=>I.current.push({frame:Pe,submit:We}),"defer")})}finally{V(!1)}}},"done"),de=E.active?a(kh,{annotate:E,layout:pe?"tabs":"side"}):D?a(Eh,{...De,build:s?.n??null,layout:pe?"tabs":
"side",note:r,onWrong:o(Pe=>{Mh({bridge:S,game:t,item:Pe,playtest:O,stored:n,canUseBackend:K})},"onWrong"),playtest:O,ready:Z}):pe?null:a(Kh,{counts:O.counts,onOpen:se}),Ee=E.active?a(vh,{busy:F,count:E.
marks.length,onCancel:E.cancel,onDone:o(()=>{ie()},"onDone"),title:t.title}):a(wh,{...De,fits:xe.fits,finish:ye,frame:S.frame,hint:S.focused?"keys go to the game":"click the game to play",onClose:l,onFull:o(
()=>{R.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Pe=>Pe==="restart"?S.press("restart"):S.press("record-video"),"onMore"),panelToggle:a(rt,{icon:"checklist",label:"Play-test p\
anel",onClick:se,pressed:D,text:"Play-test"}),prefs:b,ready:Z,setPrefs:A,skins:fe,title:t.title}),pt=p?h("div",{className:"cs-ip-stage",children:[a(Ar,{game:t,onRefresh:o(()=>g(Pe=>Pe+1),"onRefresh"),
player:w,refreshing:w.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,ref:R,children:a("div",{className:"cs-ip-fit",style:{width:`${xe.width}px`,height:`${xe.height}px`},children:a(yr,
{ctx:e,frameKey:B,frameRef:C,game:t,player:w,query:ne,ready:Z,visible:!0})})})]}):a(Wo,{onBring:o(()=>Xt(d),"onBring"),where:"Playing beside the chat"});return h("div",{"aria-label":`Play ${t.title}`,
className:pe?"cs-ip narrow":"cs-ip",ref:k,children:[Ee,h("div",{className:"cs-ip-body",children:[pt,pe?null:de]}),pe?de:null,Y?null:a(md,{})]})}o(Ho,"InlinePlayer");var wa=new Map,Is;function H1(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Is??=new IntersectionObserver(n=>{for(let r of n)wa.get(r.target)?.(r.isIntersecting)}),wa.set(e,t),Is.
observe(e),()=>{wa.delete(e),Is.unobserve(e),wa.size||(Is.disconnect(),Is=null)}}o(H1,"observe");function Yo(e=!0){let t=W(null),[n,r]=P(!1);return q(()=>e&&t.current?H1(t.current,r):void 0,[e]),[t,n]}
o(Yo,"useOnScreen");var Y1={get:o(()=>null,"get")};function Fh(e,t){let n=te(T.state.profile??Y1),r=tt().selection?.profile??n,i=e?.imageVersion,s=e?.id,l=ge({queryKey:[j,"gameImage",r,s,i],queryFn:o(async()=>{let c=await Rt(
Sp,{id:s,version:i});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&s&&i),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return i?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:e.thumb,cover:e.cover}:null,pending:!1}}o(Fh,"useGameImageQuery");function Lh(e,t){return Fh(e,t).image}o(Lh,"useGameImage");function vr(e){let[t,n]=Yo(!!e?.imageVersion),{image:r,pending:i}=Fh(
e,n);return[t,r,i]}o(vr,"useVisibleGameImage");function Hh({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Hh,"Screen");function kr(e,t=!1){return!!(e?.webExport&&ud(e)||t&&e?.rom)}o(kr,"canPlayInBuild");function V1({game:e}){let[t,n]=vr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Hh,{className:"cs-b-p\
c-img",game:e,image:n})})}o(V1,"PlayScreen");function _r({game:e,state:t,onPlay:n}){let r=t==="ready";return h("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(V1,{game:e})}),r?h("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(G,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(_r,"PlayCard");function Yh(e=null,t=void 0){let n=we(Number.isFinite(t)?t:void 0),r=null,i=o(()=>(n.get()==null&&!r&&(r=Te(vi,{cursorOnly:!0},3e3).then(s=>{n.set(s?.ok&&Number.isFinite(s.now)?s.now:null)}).catch(s=>n.
set(le(s).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:So.get(),since:n,capture:i,startedChat:e}}o(Yh,"selectionState");async function gd(e,t){let n=Yh(e,t);return await n.
capture(),n}o(gd,"playerSelection");function va(){let e=we(Yh()),t=we(null),n=null,r=o(i=>{n=null,e.set(i)},"accept");return{state:e,mountedGame:t,accept:r,async choose(i){let s=i?gd():null;if(n=s,s){
let l=await s;n===s&&(r(l),i())}}}}o(va,"createBuildPlayerVisit");function Vh({state:e,mountedGame:t},n,r,i){let s=n?.id,l=te(t),c=ve(y=>t.set(y?s:null),[t,s]),{openFor:d,since:u,capture:p}=te(e),m=te(
u),f=te(So),g=f[s],b=g?.fromHistory?g:null;q(()=>{p()},[p,b]),q(()=>{if(!s||r?.busy||r?.opening)return;let y=e.get(),K=g&&g.seq>(y.seen[s]?.seq??0),w=y.startedChat&&[g?.sessionId,g?.conversationId].some(
N=>N===y.startedChat||Lt.get(N)===y.startedChat),k=Number.isFinite(g?.t)?typeof m=="number"&&g.t>m:!b&&m!==void 0;y.since===u&&K&&(w||k)&&e.set({...y,openFor:s,seen:f})},[e,s,f,g,b,u,m,r?.busy,r?.opening]);
let A=m!==void 0,x=i&&!r?.busy&&!r?.opening&&!r?.missing&&!r?.failure;return{playerOpen:!!(A&&x&&s&&d===s&&kr(n,l===s)),onFrame:c,onPlay:o(()=>s&&e.set({...e.get(),openFor:s}),"onPlay"),onClosePlayer:o(
()=>e.set({...e.get(),openFor:null,seen:So.get()}),"onClosePlayer")}}o(Vh,"useInlinePlayer");function Qh({chat:e,onStop:t}){let n=Vt(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),i=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(f=>f.state==="running")),s=i?[...i.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=s&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(s.name),d="",u,p=null;return l?(d="wait",u=`${re} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=s?`${re} is ${st(s)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${re} is writing`:e.activity==="compacting"?`${re} is tidying up the conversation`:e.activity==="prepa\
ring"?`${re} is getting the next step ready`:`${re} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${re} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:h("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Io(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(U,{onClick:o(()=>xn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(U,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Qh,"BuildStatus");var Q1=new Set(["project_create","project_create_blank","project_select"]);function Xh(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(Q1.has($e(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Xh,"rootOf");var bd=o(e=>Yi(e)&&!e.assetChange,"canSendAssetChange"),xd=o(e=>!!(e?.busy||e?.assetChange),"assetRestoreBlocked");async function Zh(e,t,n,r){if(!bd(Ne.get()[e]))return!1;let i={path:r[0].path,text:n};
Se(e,p=>({...p,assetChange:i}));let s=!1,l=!1,c=null,d=o(()=>{let p=Ne.get()[e];s||=p.items.at(-1)?.assetChange===i,l||=s&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&To(i.path),Se(e,m=>({...m,assetChange:null,
...c?{lastAssetChange:i}:{}})))},"finish"),u=Ne.listen(d);try{return c=await Vr(e,t,n,r,{assetChange:i,mustLand:!0}),c}finally{c??=!1,d()}}o(Zh,"sendAssetChange");var Ds=Symbol("live image");function Jh({path:e,original:t,edit:n,info:r,onRefresh:i,root:s,canRestore:l}){let c=ae(()=>({}),[s,e,t,n]),[d,u]=P({scope:c,picked:null}),[p,m]=P(!1);d.scope!==c&&u({scope:c,
picked:null});let f=ve(R=>{u(B=>B.scope===c?{scope:c,picked:R}:B)},[c]),g=ve(()=>f(Ds),[f]),b=(d.scope===c?d.picked:null)??(n?Ds:null),{state:A,asset:x}=Ht(e,b===Ds?null:b?`kept:${b}`:t),v=r?.versions??
[],y=v.find(R=>R.current)?.id??null,K=(b===Ds?null:b)??x?.versionId??null,w=v.find(R=>R.id===K)??null,k=w?v.indexOf(w)+1:null,N=b!==Ds&&!!(w&&y&&w.id!==y);return{currentId:y,loaded:x,older:N,restore:o(
async()=>{if(!(!w||p||!l())){m(!0);try{let R=await Te(yi,{path:e,root:s,version:w.id},2e4);if(!R?.ok)throw new Error(R?.error??"It could not be restored.");To(e,R.path),g(),T.notify({kind:"success",message:`\
v${k} is back in the game. Build again to play it.`}),i()}catch(R){T.notify({kind:"error",message:R instanceof Error?R.message:String(R)})}finally{m(!1)}}},"restore"),restoring:p,setPicked:f,showLive:g,
shownEntry:w,shownId:K,shownNumber:k,state:A,versions:v}}o(Jh,"useVersionHistory");function qs(e){return e?.at?wn(e.at):""}o(qs,"versionTime");function X1({path:e,entry:t,number:n,selected:r,onPick:i}){
let{state:s,asset:l}=Ht(e,`kept:${t.id}`);return h("button",{"aria-label":`Version ${n}${t.current?", in the game now":""}`,"aria-pressed":r,className:`cs-v-ver${r?" on":""}`,onClick:o(()=>i(t.id),"on\
Click"),title:`v${n} · ${qs(t)}${t.current?" · in the game now":""}`,type:"button",children:[s==="ok"?a(zn,{loaded:l}):a("span",{className:"cs-v-ver-ph"}),a("b",{children:`v${n}`}),t.current?a("i",{
"aria-hidden":!0,className:"cs-v-now"}):null]})}o(X1,"VersionThumb");function _h({path:e,version:t,working:n}){let{versions:r,shownId:i,setPicked:s}=t;return r.length?h("div",{className:"cs-v-vers",children:[
a("span",{className:"cs-eyebrow",children:"Versions"}),...r.map((l,c)=>a(X1,{entry:l,number:c+1,onPick:s,path:e,selected:l.id===i},l.id)),n?h("span",{className:"cs-v-ver pending",title:"Being made now",
children:[a("span",{className:"cs-b-spin"}),a("b",{children:`v${r.length+1}`})]}):null]}):null}o(_h,"VersionHistory");function $h({asset:e,checks:t,copyColour:n,gameColours:r,info:i,kind:s,palette:l,setGameColours:c,version:d,restoreBlocked:u}){let{currentId:p,older:m,restore:f,restoring:g,setPicked:b,shownEntry:A,shownNumber:x,
versions:v}=d,y=e.step||e.at?h("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:e.step==="In the reply"?`Shown by ${re}`:`Made by ${re}`}),e.ask?a("span",{className:"\
cs-v-quote",children:`“${e.ask.length>140?`${e.ask.slice(0,140)}…`:e.ask}”`}):null,a("span",{className:"cs-faint",children:[e.at?wn(e.at):"",e.step&&e.step!=="In the reply"?e.step:""].filter(Boolean).
join(" · ")})]}):null;return[m?h("div",{className:"cs-v-note",children:[a("span",{children:`This is v${x} from ${qs(A)}. The game uses v${v.findIndex(K=>K.current)+1}.`}),h("div",{className:"cs-row",
style:{gap:6},children:[a(U,{disabled:g||u,onClick:o(()=>{f()},"onClick"),size:"sm",children:g?"Restoring…":`Restore v${x}`}),a(U,{onClick:o(()=>b(p),"onClick"),size:"sm",variant:"ghost",children:"S\
how the current one"})]})]},"older"):null,y?a("div",{children:y},"made"):null,s==="sprite"&&i?.palette?h("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"In-game\
 palette"}),h("div",{className:"cs-row",style:{gap:8},children:[a("div",{className:"cs-v-pal",children:i.palette.colors.map((K,w)=>a("button",{onClick:o(()=>{n(K)},"onClick"),style:{background:K},title:`${K}${w===
2?" (not used by sprites)":""}`,type:"button"},w))}),i.palette.name?a("span",{className:"cs-tag",children:i.palette.name}):null]}),h("label",{className:"cs-v-toggle",children:[a("input",{checked:r,onChange:o(
K=>c(K.target.checked),"onChange"),type:"checkbox"}),"Show it in these colours"]})]},"palette"):null,l.length?h("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:`\
Colours in the file · ${l.length}${l.length>=32?"+":""}`}),a("div",{className:"cs-v-sw",children:l.map(K=>a("button",{onClick:o(()=>{n(K)},"onClick"),style:{background:K},title:`${K} · click to copy`,
type:"button"},K))})]},"colours"):null,t.length?h("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Checks"}),...t.map((K,w)=>h("span",{className:`cs-v-check${K.ok?
"":" bad"}`,children:[a(G,{name:K.ok?"check":"warning",size:12}),K.text]},w))]},"checks"):null,s==="cover"?h("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Sho\
wn on"}),a("span",{className:"cs-v-text",children:"Its Games page card and the Build page"})]},"shown"):i?.usedIn?h("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"\
Used in"}),...i.usedIn.length?i.usedIn.map(K=>h("span",{className:"cs-v-text",children:[a("b",{children:K.scene}),` · ${K.count>1?`${K.count}: `:""}${K.as.join(", ")}`]},K.sceneId)):[a("span",{className:"\
cs-faint",children:"Not placed in any scene yet"},"none")]]},"used"):null]}o($h,"AssetDetails");function eg({active:e,area:t,asks:n,change:r,disabled:i,image:s,kind:l,loaded:c,name:d,onArea:u,onSend:p,path:m,progress:f,shownView:g,version:b}){let[A,x]=P(""),[v,y]=P(!0),K=W(null),{older:w,shownEntry:k,
shownNumber:N}=b,C=e&&!r;if(q(()=>{C&&K.current?.focus()},[C]),!e)return null;let R=o(async()=>{let B=A.trim();if(!B||!p||i)return;let M=[];t&&s&&M.push(`Only change the area from (${t.x}, ${t.y}) to \
(${t.x+t.w-1}, ${t.y+t.h-1}), in pixels of the ${s.naturalWidth}×${s.naturalHeight} image. Keep everything outside it exactly as it is.`),w&&k&&M.push(`Start from version ${N} (from ${qs(k)}), kept a\
t ${k.file}. The file in the game is a newer version.`),v&&(l==="sprite"||l==="background")&&M.push("When it is done, build the game and show it to me with chromatic_present_game.");let I=M.length?`${B}\


${M.map(S=>`- ${S}`).join(`
`)}`:B;await p(I,t?`${B} (the marked area)`:B,[{path:m,name:c?.name??dt(m)}])&&x("")},"send");return r?[h("div",{className:"cs-v-card",children:[a("span",{className:"cs-faint",children:"You asked"}),a(
"span",{className:"cs-v-text",children:r.text})]},"asked"),h("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Progress"}),...(f.length?f:[]).map(B=>h("span",{className:`\
cs-v-step ${B.state}`,children:[B.state==="running"?a("span",{className:"cs-b-spin"}):a(G,{name:B.state==="failed"?"error":"check",size:12}),st(B)[B.state==="running"?0:1]]},B.id)),f.length?null:a("sp\
an",{className:"cs-faint",children:"Starting…"})]},"progress"),a("span",{className:"cs-grow"},"grow"),a("span",{className:"cs-faint",children:"You can close this. The new version shows up here and i\
n the chat."},"close")]:[a("textarea",{className:"cs-v-input",disabled:!p,onChange:o(B=>x(B.target.value),"onChange"),onKeyDown:o(B=>{B.key==="Enter"&&!B.shiftKey&&!B.nativeEvent?.isComposing&&(B.preventDefault(),
R())},"onKeyDown"),placeholder:p?`What should ${re} change in ${d}?`:"Open this game’s conversation to ask for changes.",ref:K,rows:4,value:A},"input"),t?h("div",{className:"cs-row cs-v-sec",style:{
gap:6},children:[a("span",{className:"cs-v-text",children:`Only the marked area · ${t.w}×${t.h}`}),a("span",{className:"cs-grow"}),a(U,{onClick:o(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"\
Clear"})]},"area"):g==="Image"||g==="Sheet"?a("span",{className:"cs-faint",children:"Drag on the picture to change just one area."},"area"):null,w?a("span",{className:"cs-faint",children:`It starts fr\
om v${N}, the version shown.`},"from"):null,l==="sprite"||l==="background"?h("label",{className:"cs-v-toggle",children:[a("input",{checked:v,onChange:o(B=>y(B.target.checked),"onChange"),type:"checkbo\
x"}),"Build and show the game after"]},"rebuild"):null,h(U,{disabled:!p||i||!A.trim(),onClick:o(()=>{R()},"onClick"),size:"sm",children:[`Send to ${re}`,a("span",{className:"cs-v-kbd",children:"↵"})]},
"send"),a("span",{className:"cs-grow"},"grow"),n.length?h("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Asked before"}),...n.slice(-4).map((B,M)=>a("span",{className:"\
cs-faint",title:B,children:`“${B.length>80?`${B.slice(0,80)}…`:B}”`},M))]},"asks"):null]}o(eg,"ChangeForm");function tg(e,t,n){if(!e)return[];let r=e.naturalWidth,i=e.naturalHeight,s=[];try{let l=document.createElement("canvas");l.width=r,l.height=i;let c=l.getContext("2d");c.drawImage(e,0,0);let{data:d}=c.
getImageData(0,0,r,i),u=o((f,g)=>{let b=(g*r+f)*4;return d[b+3]<128?-1:d[b]<<16|d[b+1]<<8|d[b+2]},"colour"),p=o((f,g,b)=>{let A=0,x=0,v=new Set;for(let y=0;y+g<=i;y+=g)for(let K=0;K+f<=r;K+=f){let w=new Set,
k="";for(let N=y;N<y+g;N+=1)for(let C=K;C<K+f;C+=1){let R=u(C,N);k+=`${R},`,b(R)||w.add(R)}v.add(k),A=Math.max(A,w.size),x+=w.size>(b===m?4:3)?1:0}return{worst:A,over:x,unique:v.size}},"tileColours"),
m=o(()=>!1,"noSkip");if(t==="sprite"){let f=p(8,16,b=>b===-1||b===6684416||b>>16<130&&(b>>8&255)>215&&(b&255)<80);s.push(f.over?{ok:!1,text:`${f.over} ${f.over===1?"tile uses":"tiles use"} more than 3\
 colours (the hardware shows 3 + transparent)`}:{ok:!0,text:`At most ${f.worst} colours per 8×16 tile`});let g=n?.sprite;if(g){let b=g.canvasWidth%8===0&&g.canvasHeight%16===0,A=g.canvasWidth/8*Math.
max(1,g.canvasHeight/16);s.push(b?{ok:!0,text:`${A} hardware ${A===1?"object":"objects"} per frame (8×16 mode)`}:{ok:!1,text:`Frame is ${g.canvasWidth}×${g.canvasHeight}: not a multiple of 8×16`}),
g.numTiles!=null&&s.push({ok:!0,text:`${g.numTiles} tiles in video memory`})}}else if(t==="background"){let f=p(8,8,m);s.push(f.over?{ok:!1,text:`${f.over} ${f.over===1?"tile uses":"tiles use"} more t\
han 4 colours`}:{ok:!0,text:`At most ${f.worst} colours per 8×8 tile`}),s.push(f.unique>192?{ok:!1,text:`${f.unique} unique tiles (keep it at 192 or fewer)`}:{ok:!0,text:`${f.unique} unique tiles of \
192`})}else if(t==="cover"){let f=new Set,g=!1;for(let b=0;b<i;b+=1)for(let A=0;A<r;A+=1){let x=u(A,b);x===-1?g=!0:f.add(x)}s.push(r===160&&i===144?{ok:!0,text:"160×144, the Chromatic screen size"}:{
ok:!1,text:`${r}×${i}: covers are 160×144`}),s.push(f.size<=32?{ok:!0,text:`${f.size} colours (32 at most)`}:{ok:!1,text:`${f.size} colours: covers use 32 at most`}),s.push(g?{ok:!1,text:"Has transp\
arent pixels: covers are opaque"}:{ok:!0,text:"Opaque"})}}catch{return[]}return s}o(tg,"artChecks");var Ad={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};function ng(e,t,n){let r=je(It),[i,s]=P(null);return q(()=>{if(!e){
s(null);return}let l=!0;return Te($u,{path:e,root:r},2e4).then(c=>l&&s(c?.ok?{path:e,root:r,answer:c}:null)).catch(()=>l&&s(null)),()=>{l=!1}},[e,r,t,n]),i&&i.path===e&&i.root===r?i.answer:null}o(ng,"\
useAssetInfo");function rg(e,t){let n=je(It),r=Nc(),[i,s]=P({}),l=e.join(`
`);return q(()=>{let c=!0;s({});let d=e.map(u=>Sc(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>c&&s(f=>({...f,[u]:m})),m.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),i}o(rg,"useImages");function og({scene:e,scale:t,highlight:n,refresh:r}){let i=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],s=rg(i,`scene:${r}`),l=W(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ke(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
s[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let f of e.actors??[]){let g=s[f.sprite];if(!g)continue;let b=(Number(f.x)||0)*8-Cc(f.canvasWidth),A=((Number(f.y)||0)+
1)*8-f.canvasHeight;Qr(p,gr(g,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:b*t,scale:t,top:A*t,width:f.canvasWidth}),n&&f.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(b*t-3,A*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),p.restore())}},[e,s,t,n,r,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(og,"SceneCanvas");function sg({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",i=e?.src??null;return h("div",{className:"cs-v-ingame",children:[h("figure",{children:[h("div",{className:"cs-v-gcard",children:[i?a("img",{alt:"",
src:i}):a("span",{className:"cs-v-ver-ph"}),h("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,
n?.genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(s=>a("span",{className:"cs-tag",children:s},s))}):null]})]}),a("figcaption",{children:"Games page"})]}),h("figure",{children:[
h("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:i?a("img",{alt:"",src:i}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),h("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),h("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(sg,"CoverInGame");function ka({image:e,sprite:t,tiles:n,flip:r,scale:i,colors:s,under:l=null}){let c=W(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return ke(()=>{let p=c.current,m=p?.getContext?.("2d");if(!m||!e)return;
p.width=d*i,p.height=u*i,m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let f=gr(e,s);l&&(m.globalAlpha=.28,Qr(m,f,l,{flip:r,height:u,left:0,scale:i,top:0,width:d}),m.globalAlpha=1),Qr(m,
f,n,{flip:r,height:u,left:0,scale:i,top:0,width:d})},[e,n,l,r,i,s?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}o(ka,"SpriteFrameCanvas");var Us=[1,2,3,4,6,8,12,16];function ig(e){let[t,n]=P({width:0,height:0});return ke(()=>{let r=e.current;if(!r)return;let i=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");if(i(),typeof ResizeObserver>
"u")return;let s=new ResizeObserver(i);return s.observe(r),()=>s.disconnect()},[]),t}o(ig,"useBoxSize");function ag(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let i=Math.min((e.width-r)/t,(e.
height-r)/n);return i>=1?Math.min(16,Math.floor(i)):Math.max(.1,i)}o(ag,"fitScale");function lg({image:e,scale:t,grid:n,gridSize:r=[8,8],area:i,onArea:s,picking:l}){let c=W(null),d=e?e.naturalWidth:0,
u=e?e.naturalHeight:0,p=o(m=>{let f=m.currentTarget.getBoundingClientRect();return{x:Math.max(0,Math.min(d,Math.round((m.clientX-f.left)/t))),y:Math.max(0,Math.min(u,Math.round((m.clientY-f.top)/t)))}},
"point");return h("div",{className:`cs-v-canvas${l?" picking":""}`,onPointerDown:l?m=>{m.currentTarget.setPointerCapture?.(m.pointerId),c.current=p(m),s({x:c.current.x,y:c.current.y,w:0,h:0})}:void 0,
onPointerMove:l?m=>{if(!c.current)return;let f=p(m);s({x:Math.min(f.x,c.current.x),y:Math.min(f.y,c.current.y),w:Math.abs(f.x-c.current.x),h:Math.abs(f.y-c.current.y)})}:void 0,onPointerUp:l?()=>{c.current=
null,s(m=>m&&m.w>=2&&m.h>=2?m:null)}:void 0,style:{height:`${u*t}px`,width:`${d*t}px`},children:[e?a(_f,{frame:{x:0,y:0,w:d,h:u},image:e,scale:t}):null,n&&t>=2?a("span",{"aria-hidden":!0,className:"cs\
-v-grid",style:{backgroundSize:`${r[0]*t}px ${r[1]*t}px`}}):null,i?a("span",{"aria-hidden":!0,className:"cs-v-area",style:{height:`${i.h*t}px`,left:`${i.x*t}px`,top:`${i.y*t}px`,width:`${i.w*t}px`},children:a(
"em",{children:`${i.w}×${i.h} at ${i.x}, ${i.y}`})}):null]})}o(lg,"ImageStage");function cg({area:e,children:t,kind:n,picking:r,running:i,shownView:s,stageRef:l,working:c,playback:d,scenePicker:u}){let p=W(null),{animation:m,animations:f,colors:g,frame:b,frames:A,image:x,onion:v,
playing:y,setAnimationIndex:K,setFrame:w,setOnion:k,setPlaying:N,sprite:C}=d,{scene:R,scenes:B,setSceneIndex:M}=u,I=[];return s==="Animation"&&f.length&&I.push(a("div",{className:"cs-v-float tl",children:f.
map((S,E)=>a("button",{"aria-pressed":S===m,className:`cs-v-chip${S===m?" on":""}`,onClick:o(()=>K(E),"onClick"),type:"button",children:S.name},S.slot))},"anims"),h("div",{className:"cs-v-float tr",children:[
a("button",{"aria-label":y?"Pause":"Play",className:"cs-v-chip",onClick:o(()=>N(S=>!S),"onClick"),type:"button",children:a(G,{name:y?"debug-pause":"play",size:12})}),a("span",{className:"cs-v-chip qui\
et",title:"The speed the game plays it at",children:C?.animSpeed!=null&&Number(C.animSpeed)<255?`${Math.round(60/(Number(C.animSpeed)+1)*10)/10} fps`:"Not animated in game"}),a("button",{"aria-pressed":v,
className:`cs-v-chip${v?" on":""}`,onClick:o(()=>k(S=>!S),"onClick"),type:"button",children:"Onion skin"})]},"play"),A.length>1?a("div",{className:"cs-v-float bottom",children:A.map((S,E)=>a("button",
{"aria-label":`Frame ${E+1}`,"aria-pressed":E===b,className:`cs-v-frame${E===b?" on":""}`,onClick:o(()=>{N(!1),w(E)},"onClick"),type:"button",children:a(ka,{colors:g,flip:m.flip,image:x,scale:Math.max(
1,Math.floor(36/Math.max(C.canvasWidth,C.canvasHeight))),sprite:C,tiles:S})},E))},"frames"):null),s==="In game"&&n!=="cover"&&B.length&&I.push(h("div",{className:"cs-v-float tl",children:[...B.map((S,E)=>a(
"button",{"aria-pressed":S===R,className:`cs-v-chip${S===R?" on":""}`,onClick:o(()=>M(E),"onClick"),type:"button",children:S.name},S.id??E))]},"scenes"),a("span",{className:"cs-v-float br cs-v-chip qu\
iet",children:"As the scene starts, from the project files"},"note")),r&&!e&&I.push(a("span",{className:"cs-v-float bottom cs-v-chip quiet",children:"Drag on the picture to mark the area to change"},"\
hint")),c&&I.push(h("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:i?`${re}: ${st(i)[0]}`:`${re} is working on it`})]},"working")),h("div",{className:`c\
s-v-stage${n==="sprite"&&s!=="In game"?" checker":""}`,children:[a("div",{className:`cs-v-scroll${r?"":" pannable"}`,onPointerDown:o(S=>{let E=l.current;r||S.button!==0||!E||E.scrollWidth<=E.clientWidth&&
E.scrollHeight<=E.clientHeight||(p.current={x:S.clientX,y:S.clientY,left:E.scrollLeft,top:E.scrollTop},E.setPointerCapture?.(S.pointerId))},"onPointerDown"),onPointerMove:o(S=>{let E=l.current;p.current&&
E&&(E.scrollLeft=p.current.left-(S.clientX-p.current.x),E.scrollTop=p.current.top-(S.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"\
cs-v-stage-in",children:t})}),...I]})}o(cg,"StageViewport");function dg({ctx:e,assets:t,index:n,onIndex:r,onClose:i,onSend:s,opener:l,chat:c,root:d,game:u,stored:p,turns:m}){let f=t[n],g=f?.path??null,[b,A]=P(0),x=c?.lastAssetChange,[v,y]=P(()=>({last:x,byPath:new Map}));
x&&v.last!==x&&y({last:x,byPath:new Map(v.byPath).set(x.path,x)});let K=v.byPath.get(g),w=ng(g,b,K),k=Ht(g,f?.version),N=Jh({path:g,original:f?.version,edit:K,info:w,root:d,canRestore:o(()=>!xd(Ne.get()[p]),
"canRestore"),onRefresh:o(()=>A(_=>_+1),"onRefresh")}),{state:C,loaded:R,shownNumber:B}=N,M=Bc(R?.dataUrl),I=w?.kind??(R?.sprite?"sprite":k.asset?.kind)??"image",S=w?.sprite??null,E=ae(()=>Vf(S),[S]),
O=w?.scenes??[],D=I==="cover"?["Image","In game"]:I==="sprite"?[...E.length?["Animation"]:[],"Sheet",...O.length?["In game"]:[]]:I==="background"&&O.length?["Image","In game"]:["Image"],[z,F]=P(null),
V=D.includes(z)?z:D[0],[ee,L]=P("Details"),[pe,Y]=P("fit"),[Q,fe]=P(!1),[ye,ne]=P(null),[Z,X]=P(!0),[ce,he]=P(0),[xe,se]=P(0),[De,ie]=P(!0),[de,Ee]=P(!1),[pt,Pe]=P(0),We=W(null),un=ig(We),ft=W(null),Dr=ae(
()=>M?$f(M,32):[],[M]),Jt=ae(()=>tg(M,I,w),[M,I,w]),Ut=S?.name||R?.sprite?.name||R?.name||dt(g??""),Nn=E[Math.min(ce,Math.max(0,E.length-1))]??null,Qe=Nn?.frames??[],ot=ra(S?.animSpeed),Le=Z?w?.palette?.
colors:null,Gt=c?.assetChange,zt=Gt?.path===g,qr=N.restoring||!bd(c),nr=[...new Set(t.filter(_=>_.path===g&&_.ask).map(_=>_.ask))];q(()=>{F(null),ne(null),se(0),he(0),Pe(0),Y("fit")},[g,f?.version]),q(
()=>se(0),[ce]),q(()=>{if(!E.length)return;let _=E.findIndex(be=>/walk|run|moving/i.test(be.name)&&be.frames.length>1);he(_===-1?Math.max(0,E.findIndex(be=>be.frames.length>1)):_)},[E]),q(()=>{if(V!==
"Animation"||!De||Qe.length<2)return;let _=setInterval(()=>se(be=>(be+1)%Qe.length),ot);return()=>clearInterval(_)},[V,De,Qe.length,ot]),q(()=>{ee!=="Change"&&ne(null)},[ee]),ke(()=>{let _=l??document.
activeElement,be=ft.current;return be?.focus({preventScroll:!0}),()=>{let Et=document.activeElement;_?.isConnected&&(be?.contains(Et)||Et===document.body)&&_.focus({preventScroll:!0})}},[l]);let _t=O[Math.
min(pt,Math.max(0,O.length-1))]??null,rr=M?.naturalWidth??0,or=M?.naturalHeight??0;V==="Animation"&&S?(rr=S.canvasWidth,or=S.canvasHeight):V==="In game"&&_t&&(rr=(Number(_t.width)||20)*8,or=(Number(_t.
height)||18)*8);let sr=ag(un,rr,or,V==="Animation"?140:48),kt=pe==="fit"?sr:pe,He=V!=="In game"||I!=="cover";if(q(()=>{let _=o(be=>{let Et=/^(TEXTAREA|INPUT|SELECT)$/.test(be.target?.tagName??"");if(be.
key==="Escape")be.preventDefault(),ye?ne(null):i();else{if(Et)return;be.key==="ArrowRight"&&t.length>1?(be.preventDefault(),r((n+1)%t.length)):be.key==="ArrowLeft"&&t.length>1?(be.preventDefault(),r((n-
1+t.length)%t.length)):(be.key===","||be.key===".")&&V==="Animation"&&Qe.length>1?(be.preventDefault(),ie(!1),se(Je=>(Je+(be.key==="."?1:Qe.length-1))%Qe.length)):be.key===" "&&V==="Animation"&&!be.target?.
closest?.("button")?(be.preventDefault(),ie(Je=>!Je)):be.key==="+"||be.key==="="?Y(Je=>Us.find(Fe=>Fe>(Je==="fit"?kt:Je))??16):be.key==="-"&&Y(Je=>[...Us].reverse().find(Fe=>Fe<(Je==="fit"?kt:Je))??1)}},
"onKey");return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[ye,t.length,kt,Qe.length,n,i,r,V]),q(()=>{let _=We.current;if(!_||!He)return;let be=o(Et=>{Et.preventDefault(),
Y(Je=>{let Fe=Je==="fit"?kt:Je;return Et.deltaY<0?Us.find(Rn=>Rn>Fe)??16:[...Us].reverse().find(Rn=>Rn<Fe)??1})},"onWheel");return _.addEventListener("wheel",be,{passive:!1}),()=>_.removeEventListener(
"wheel",be)},[He,kt]),!f)return null;let Tt=o(async()=>{if(!await e.os?.revealPath?.(g).catch(()=>!1)){let be=await e.os?.writeClipboard?.(g).catch(()=>!1);T.notify({kind:"info",message:be?"The file i\
s on the computer running Hermes. Its path is copied.":g})}},"reveal"),Wt=o(async()=>{try{let _=await(await fetch(R.dataUrl)).blob();await navigator.clipboard.write([new ClipboardItem({[_.type]:_})]),
T.notify({kind:"success",message:"Image copied"})}catch{let _=await e.os?.writeClipboard?.(g).catch(()=>!1);T.notify({kind:"info",message:_?"The image could not be copied, so its path was.":"The image\
 could not be copied."})}},"copyImage"),Cn=o(async _=>{let be=await e.os?.writeClipboard?.(_).catch(()=>!1);T.notify({kind:be?"success":"info",message:be?`${_} copied`:_})},"copyColour"),Bn=zt?m.findLast(
_=>_.user?.assetChange===Gt):null,J=Bn?Xr(Bn,d).steps.slice(-6):[],ue=J.find(_=>_.state==="running")??null,Re=ee==="Change"&&(V==="Image"||V==="Sheet")&&!zt,Be;if(C==="loading"||!M&&C!=="none")Be=a("s\
pan",{className:"cs-b-th lg loading"});else if(!M)Be=a("p",{className:"cs-small",children:"This picture could not be loaded."});else if(V==="Animation"&&Nn){let _=Qe[Math.min(xe,Qe.length-1)]??[],be=de&&
Qe.length>1?Qe[(xe+Qe.length-1)%Qe.length]:null;Be=a(ka,{colors:Le,flip:Nn.flip,image:M,scale:kt,sprite:S,tiles:_,under:be})}else if(V==="In game"&&I==="cover")Be=a(sg,{game:u,image:M});else if(V==="I\
n game"&&_t)Be=a(og,{highlight:I==="sprite"?S?.id:null,refresh:b,scale:kt,scene:_t});else{let _=I==="sprite"&&Le?gr(M,Le):null;Be=a(lg,{area:ye,grid:Q,gridSize:I==="sprite"?[8,16]:[8,8],image:_&&_!==M?
Qf(_,M):M,onArea:ne,picking:Re,scale:kt})}return a("div",{className:"cs-b-dim",onClick:i,children:h("div",{"aria-label":`${Ut}, ${Ad[I]??"Image"}`,"aria-modal":"true",className:"cs-v",onClick:o(_=>_.stopPropagation(),
"onClick"),ref:ft,role:"dialog",tabIndex:-1,children:[h("div",{className:"cs-v-top",children:[a("span",{className:"cs-eyebrow",children:Ad[I]??"Image"}),a("b",{className:"cs-v-name",title:g,children:Ut}),
a("span",{className:"cs-faint cs-b-ell",title:g,children:[w?.relative??R?.relative??R?.name??"",R?`${R.width}×${R.height}`:"",I==="sprite"&&S?`${E.length} ${E.length===1?"animation":"animations"} of ${S.
canvasWidth}×${S.canvasHeight}`:"",B?`v${B}`:""].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),D.length>1?a("div",{className:"cs-v-seg",role:"tablist",children:D.map(_=>a("button",{"\
aria-selected":_===V,className:_===V?"on":"",onClick:o(()=>F(_),"onClick"),role:"tab",type:"button",children:_},_))}):null,He?h("div",{className:"cs-v-zoom",children:[a("button",{className:`cs-v-chip${pe===
"fit"?" on":""}`,onClick:o(()=>Y("fit"),"onClick"),title:"Fit (the biggest whole zoom that fits)",type:"button",children:"Fit"}),...[1,2,3,4,8].map(_=>a("button",{className:`cs-v-chip${pe===_?" on":""}`,
onClick:o(()=>Y(_),"onClick"),type:"button",children:`${_}×`},_)),V==="Image"||V==="Sheet"?a("button",{"aria-pressed":Q,className:`cs-v-chip${Q?" on":""}`,onClick:o(()=>fe(_=>!_),"onClick"),title:I===
"sprite"?"8×16 tile grid":"8×8 tile grid",type:"button",children:a(G,{name:"symbol-numeric",size:12})}):null]}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:i,type:"button",children:a(
G,{name:"close",size:14})})]}),h("div",{className:"cs-v-body",children:[a(cg,{area:ye,kind:I,picking:Re,running:ue,shownView:V,stageRef:We,working:zt,playback:{animation:Nn,animations:E,colors:Le,frame:xe,
frames:Qe,image:M,onion:de,playing:De,setAnimationIndex:he,setFrame:se,setOnion:Ee,setPlaying:ie,sprite:S},scenePicker:{scene:_t,scenes:O,setSceneIndex:Pe},children:Be}),h("div",{className:"cs-v-side",
children:[a("div",{className:"cs-v-tabs",role:"tablist",children:["Details","Change"].map(_=>h("button",{"aria-selected":ee===_,className:ee===_?"on":"",onClick:o(()=>L(_),"onClick"),role:"tab",type:"\
button",children:[_,_==="Change"&&zt?a("span",{className:"cs-b-spin"}):null]},_))}),h("div",{className:"cs-v-pane",children:[ee==="Details"?a($h,{asset:f,checks:Jt,copyColour:Cn,gameColours:Z,info:w,kind:I,
palette:Dr,setGameColours:X,version:N,restoreBlocked:xd(c)}):null,a(eg,{active:ee==="Change",area:ye,asks:nr,change:zt?Gt:null,disabled:qr,image:M,kind:I,loaded:R,name:Ut,onArea:ne,onSend:s,path:g,progress:J,
shownView:V,version:N},g)]})]})]}),h("div",{className:"cs-v-foot",children:[a(_h,{path:g,version:N,working:zt}),a("span",{className:"cs-grow"}),t.length>1?a("span",{className:"cs-faint cs-v-nav",children:`\
← → other pictures · ${n+1} of ${t.length}`}):null,h(U,{onClick:o(()=>{Tt()},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"folder-opened",size:13}),"Show in folder"]}),R?h(U,{onClick:o(
()=>{Wt()},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"copy",size:13}),"Copy image"]}):null]})]})})}o(dg,"AssetViewer");var Z1=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function ug(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],i=r.findIndex(p=>p.getBoundingClientRect().bottom>
t),s=r.slice(Math.max(i,0),i+2).flatMap(p=>[...p.querySelectorAll(Z1)]),l=s.map(p=>p.getBoundingClientRect()),c=l.findIndex(p=>p.top>=t&&p.top<n),d=l.findLastIndex(p=>p.top<t&&p.bottom>t),u=i===-1?null:
s[c]??s[d]??r[i];return u?{node:u,offset:u.getBoundingClientRect().top-t}:null}o(ug,"readingPlace");function pg(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(pg,"firstSend");
function fg(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(fg,"settleEntries");var J1={added:"+",changed:"~",removed:"−"};function mg(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),i=r&&(Mo(r)?r:Po(t,r));return i?{path:i,version:n,kind:jn(i),step:e.text}:null}o(mg,"changeImage");
function hg(e,t){let n=la(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),i=(e.report?.changes??[]).map(p=>({...p,image:mg(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),s=i.find(p=>p.kind!==
"removed"&&/\.(png|gif|jpe?g|webp)$/i.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...i.filter(p=>p.kind==="changed"&&p.image).
map(p=>p.image.path),...n.map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([s,...n.map(p=>p.path)])].filter(p=>p&&!i.some(m=>m.image?.path===p)).slice(0,6);return{
changes:[...i,...d.map(p=>({kind:"changed",text:dt(p),unlisted:!0,image:mg({asset:p,text:dt(p)},t,c)}))],edited:l,primary:s}}o(hg,"buildCardArt");function _1({path:e,from:t,to:n,actions:r,alone:i=!1,onOpen:s,
onSend:l}){let c=t?`reply:${t}`:null,d=n?`reply:${n}`:null,u=hr(t?e:null,c),p=hr(e,d),m=je(It),[f,g]=P(null),b=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!b&&!i)return null;let A=p.asset.sprite?.
name||p.asset.name,x=o(async()=>{g("busy");try{let K=await Te(yi,{path:e,root:m,version:u.asset.versionId},2e4);if(!K?.ok)throw new Error(K?.error??"It could not be put back.");To(e,K.path),g("undone")}catch(K){
g(null),T.notify({kind:"error",message:`Could not undo ${A}: ${le(K).message}`})}},"undo"),v=o((K,w,k)=>a("button",{"aria-label":b?`Look closer at ${w.toLowerCase()} version of ${A}`:`Look closer at ${A}`,
className:k?"cs-b-ba-side now":"cs-b-ba-side",onClick:o(N=>s?.({path:e,version:k?d:c,kind:jn(e),step:w},N.currentTarget),"onClick"),type:"button",children:a(zn,{loaded:K})}),"side"),y=b&&r&&f!=="kept";
return h("div",{className:"cs-b-ba",children:[h("div",{className:"cs-b-ba-pair",children:[b?v(u.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,v(p.
asset,b?"After":A,!0),b?null:a("span",{className:"cs-b-ba-cap",children:A}),y&&f!=="undone"?a(U,{disabled:f==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,
y&&f!=="undone"?a(U,{disabled:f==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),y&&f==="undone"?h("div",{className:"cs-row",children:[
a("span",{className:"cs-small cs-grow",children:`Put back the earlier ${A}. Rebuild to see it in the game.`}),a(U,{onClick:o(()=>l?.(`I put back the earlier version of ${dt(e)}. Please build the game \
again.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(_1,"BeforeAfter");function gg({change:e,onOpen:t}){return h("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-\
b-bc-mark",children:J1[e.kind]??"~"}),e.image?a(Es,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(gg,"ChangeRow");function $1({change:e,onOpen:t}){let{state:n}=hr(e.image.path,
e.image.version);return n==="none"?null:a(gg,{change:e,onOpen:t})}o($1,"UnlistedRow");function ev({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?$1:
gg,{change:n,onOpen:t},r))})}o(ev,"ChangeList");function bg({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(G,{name:e,size:13})})}o(bg,"Mark");function yd({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((i,s)=>h("li",{children:[a(bg,{icon:e,tone:t}),a("span",{children:i})]},s))})}o(yd,"Lines");function Vo({
heading:e,wide:t=!1,children:n}){return h("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Vo,"Section");function xg({art:e,primary:t,replay:n,play:r,
build:i,parts:s,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:m,onSend:f,playLabel:g}){let[b,A]=P(!1),x=i?.state==="failed",{changes:v,edited:y}=e,{tested:K,failed:w,untested:k}=bf(l),N=l?.notes??
[],C=l?.difficulty,R=s.unfinished,B=x?`Build #${i.n} didn’t finish`:l?.title??i?.title??(t?dt(t):"Done"),M=l?.summary,I=[...new Set([t,...y])].filter(Boolean),S=[[K.length,"check","ok","play-tested"],
[w.length,"close","bad","failed"],[k.length,"circle-large",null,"not tested"],[N.length,"warning","warn",N.length===1?"note":"notes"]].filter(([z])=>z),E=M||v.length||S.length||C||R||n,O=I.map(z=>a(_1,
{actions:d&&!p,alone:!i&&z===t,from:s.startedAt,onOpen:m,onSend:f,path:z,to:s.endedAt},z)),D=u&&!x;return h("div",{className:x?"cs-b-bc bad":D?"cs-b-bc line":"cs-b-bc","data-build":i?.n??void 0,children:[
x?null:r,...D?O:[],h("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:D?B:void 0,children:B}),x?null:h("div",{className:"cs-b-bc-meta",children:[a("span",{children:[i?`\
Build #${i.n}`:null,c?wn(c):null].filter(Boolean).join(" · ")}),i?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,R?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&s.buildFailed?a("pre",{className:"cs-b-cmd",children:s.buildFailed}):null,r&&s.note?a("p",{className:"cs-b-bc-note",children:s.note}):null,...D?[]:O,S.length?a("ul",{className:"cs-b-bc-counts",
children:S.map(([z,F,V,ee])=>h("li",{children:[a(bg,{icon:F,tone:V}),a("b",{children:z}),a("span",{children:ee})]},ee))}):null,x&&d&&!p?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>f?.("The\
 build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${re} to fix it`})}):null,E?h("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>A(!b),"onClick"),type:"button",children:["Details",a(G,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?h("div",{className:"cs-b-bc-details",children:[M?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:M}):null,R?h("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[R.reason,R.notCurrent,...R.notVerified].
filter(Boolean).map((z,F)=>a("p",{children:z},F))]}):null,v.length?a(Vo,{heading:v.every(z=>z.kind==="added")?"Made":"Changed",wide:!0,children:a(ev,{changes:v,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,K.length?a(Vo,{heading:"Play-tested",wide:!0,children:a(yd,{icon:"check",lines:K,tone:"ok"})}):null,w.length?a(Vo,{heading:"Failed",wide:!0,children:a(yd,{icon:"close",
lines:w,tone:"bad"})}):null,k.length?a(Vo,{heading:"Not tested",children:a(yd,{icon:"circle-large",lines:k,one:!0})}):null,N.length?a(Vo,{heading:"You might notice",children:N.map((z,F)=>a("p",{children:z},
F))}):null,C?a(Vo,{heading:"Difficulty",children:a("p",{children:C})}):null]}):null]})}o(xg,"BuildCard");function Ag({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>No(e,n),"onClick"),type:"button",children:n},n))})}o(Ag,"NextSteps");function yg({frames:e,onOpen:t}){let[n,r]=P(0),[i,s]=P(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Ht(c.path,c.version),u=l===e.length-1;return q(()=>{if(!i||d==="loading")return;if(d==="none"){s(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):s(!1)},350);return()=>clearTimeout(p)},[i,l,e.length,d]),h("div",{className:"cs-b-replay",children:[a(Es,{asset:c,onOpen:t,size:"lg"}),h("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?h("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(p=>{s(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),h("button",{className:"cs-b-link",onClick:o(()=>{!i&&u&&r(0),s(!i)},"onClick"),type:"button",children:[a(G,{name:i?"debug-pause":"play",size:12}),i?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
o(yg,"FrameReplay");function wg({helper:e,now:t}){let n=Ln(e,t),r=Qm(e),i=[e.model?["Model",Xe(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",br(n)]:null].filter(Boolean);return h("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),i.length?a("dl",{children:i.flatMap(([s,l])=>[a("dt",{children:s},`t${s}`),a("dd",{children:l},`d${s}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(wg,"HelperCard");function Ea({helper:e,now:t,selected:n=!1,onOpen:r=null,card:i=!0,title:s=e.title,line:l=Vm(e),time:c=null}){let[d,u]=P(!1),p=ma[e.status];return h("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>u(
!0),"onMouseEnter"),onMouseLeave:o(()=>u(!1),"onMouseLeave"),children:[h("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>u(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>u(!0),
"onFocus"),type:"button",children:[a(Jr,{model:e.model,status:e.status}),h("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:s}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??br(Ln(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
G,{name:"chevron-right",size:12})})]}),d&&i?a(wg,{helper:e,now:t}):null]})}o(Ea,"HelperRow");function tv({helpers:e}){let t=o(i=>e.filter(s=>s.status===i).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([i])=>i).map(([i,s])=>`${i}\
 ${s}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?h("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(tv,"Summary");function vg({helpers:e,stored:t,picked:n=null}){
let[r,i]=P(!1),s=e.some(d=>d.status==="working"),l=Vt(s),c=e.map(d=>a(Ea,{helper:d,now:l,onOpen:o(()=>Vi(t,d),"onOpen"),selected:d===n},d.key));return h("div",{className:"cs-b-hp-group","data-settled":s?
void 0:"true",children:e.length===1?c:[h("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>i(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(Jr,{model:d.model,status:d.status},d.key))}),h("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(tv,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:br(Xm(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(G,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(vg,"HelperGroup");function kg({notice:e,at:t,stored:n}){let i=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Ea,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:i,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Vi(n,e.helper):null,time:wn(t),title:i})})}o(kg,"HelperNotice");function Eg({helpers:e,stored:t}){let[n,r]=P(!1),i=e.map(l=>l.id).filter(Boolean),s=o(async()=>{r(!0);try{await Ji(t,i)}finally{r(!1)}},"stop");return h("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),i.length?a(U,{disabled:n,onClick:o(()=>{s()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Eg,"HelperWaiting");var nv="800px 0px",Kg=new WeakMap;function rv(e,t){let n=e.closest(".cs-b-tx"),r=Kg.get(n);if(!r){let i=new Map;r={targets:i,observer:new IntersectionObserver(s=>{for(let l of s)l.isIntersecting&&i.get(
l.target)?.()},{root:n,rootMargin:nv})},Kg.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(rv,"whenNear");function Sg(){let e=W(null),[t,n]=P(
typeof IntersectionObserver!="function");return q(()=>t||!e.current?void 0:rv(e.current,()=>n(!0)),[t]),[e,t]}o(Sg,"useNearView");function Qo({since:e}){let t=Vt(!!e);return e?Io(t-e):""}o(Qo,"Elapsed");var Ka=/\s*\((recommended|suggested)\)\s*$/i;function ov({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[i,s]=P({}),[l,c]=P({}),[d,u]=P(!1),p=r.every(b=>i[b.qid]),m=o((b,A)=>s(x=>({...x,[b]:A})),"pick"),f=W(null);q(()=>{let b=o(A=>{let x=A.target;if(A.metaKey||A.ctrlKey||A.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let v=Number(A.key),y=r.find(w=>!i[w.qid])??r[r.length-1],K=Array.isArray(y?.choices)?y.choices:[];v>=1&&v<=K.length&&(A.preventDefault(),m(y.qid,K[v-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[i]);let g=o(async()=>{u(!0);try{await xc(e,t,i)}finally{u(!1)}},"send");return h("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((b,A)=>h("div",{className:"cs-b-q",children:[h("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${A+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,v)=>{let y=Ka.test(x),K=x.replace(Ka,"");return h("button",{"aria-pressed":i[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>m(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:v+1}),a("span",{className:"cs-grow",children:K}),y?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let v=x.target.value;c(y=>({...y,[b.qid]:v})),m(b.qid,v.trim()?v:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),h("div",{className:"cs-row",children:[a(U,{disabled:!p||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${re} is waiting for you`}),a(U,{onClick:o(()=>xn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(ov,"BuildQuestions");function Ng({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",i=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(s=>ws[s]);return h("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[h("div",{className:"cs-row",children:[a(G,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${re} needs your OK`:`${re} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?h("div",{className:"cs-row",children:[...i.map(s=>a(U,
{onClick:o(()=>{xc(e,t,s)},"onClick"),size:"sm",variant:s==="deny"?"ghost":"outline",children:ws[s]},s)),a("span",{className:"cs-grow"}),a(U,{onClick:o(()=>xn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(ov,{item:t,stored:e})]})}o(Ng,"BuildPromptCard");var sv=[],Sa="cs-b-fold";function iv({text:e}){let t=W(null),[n,r]=P(!1),[i,s]=P(!1);ke(()=>{let u=t.current,p=o(()=>s(u.scrollHeight>2*parseFloat(window.getComputedStyle(u).lineHeight)),"measure");if(p(),
typeof ResizeObserver!="function")return;let m=new ResizeObserver(p);return m.observe(u),()=>m.disconnect()},[e]);let l=o(()=>{t.current.dispatchEvent(new window.CustomEvent(Sa,{bubbles:!0,detail:{closing:n}})),
r(!n)},"flip");return a("span",{...i?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&l()},"onClick"),onKeyDown:o(u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),l())},"onK\
eyDown"),role:"button",tabIndex:0}:{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(iv,"Thought");function Na({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?
"cs-b-tool cs-b-thought":"cs-b-tool cs-b-note",children:h("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(G,{name:t?"thinking":"comment",size:12})}),t?a(
iv,{text:e.text.trim()}):a(Yt,{featuredPaths:sv,item:e,onOpenAsset:r,root:n})]})})}o(Na,"Said");function av({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered else\
where"?[e.answered]:[]);return h("div",{className:"cs-b-tool","data-state":"done",children:[h("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(G,{name:"check",size:12})}),
a("span",{className:"cs-b-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-\
b-chip",children:String(n).replace(Ka,"")},r))}):null]})}o(av,"Answered");function $r({at:e,since:t,children:n}){return h("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&
t?Io(e-t):""}),n]})}o($r,"TraceRow");function lv({assets:e,max:t=4}){let n=e.slice(-t);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:n.map(r=>a("span",{className:"cs-b-stack-i",children:a(
Zf,{asset:r})},`${r.path}#${r.version}`))})}o(lv,"AssetStack");function Gs({parts:e,live:t,startedAt:n,endedAt:r,status:i,root:s,onOpenAsset:l}){let c=Ao(),[d,u]=P(null),p=d?.live===t?d.shown:t,m=e.steps.
length,f=t?Date.now()-4e3:null,g=t?a("i",{className:"cs-b-spin"}):a(G,{name:i==="interrupted"?"debug-stop":i==="error"?"error":"check",size:12}),b=n&&r?Oo(r-n):null,A=t?e.running?st(e.running)[0]:"Wor\
king…":i==="interrupted"?"Stopped":null,x=m?`${m} ${m===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",v=new Map;for(let K of e.assets){let w=v.get(K.version)??
[];w.push(K),v.set(K.version,w)}let y=la(e,s);return h("div",{className:`cs-b-wk${t?" live":""}`,"data-open":p?"true":"false",children:[h("div",{className:"cs-b-wk-row",children:[h("button",{"aria-exp\
anded":p,title:p?"Hide steps":"Show steps",className:"cs-b-wk-head",onClick:o(()=>u({live:t,shown:!p}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${i??""}`,children:g}),A?a("b",{
children:A}):null,x?a("span",{children:x}):null,t?a("span",{className:"cs-b-dur",children:a(Qo,{since:n})}):b?a("span",{className:"cs-b-dur",children:b}):null,a(G,{name:p?"chevron-down":"chevron-right",
size:12})]}),y.length&&!p?h("button",{"aria-label":`See the ${y.length===1?"picture":`${y.length} pictures`} this made`,className:"cs-b-wk-assets",id:c,onClick:o(K=>l?.(y[0],K.currentTarget),"onClick"),
type:"button",children:[a(lv,{assets:y}),a("span",{children:`${y.length} ${y.length===1?"asset":"assets"}`})]}):null]}),p&&e.entries.length?a("div",{className:"cs-b-wk-body",children:e.entries.map((K,w)=>K.
type==="step"?a($r,{at:K.tool.startedAt,since:n,children:a(Zr,{assets:v.get(K.tool.id)??[],freshFrom:f,named:!0,onOpenAsset:l,tool:K.tool})},K.tool.id??`step${w}`):a($r,{at:K.item.at,since:n,children:K.
type==="asked"?a(av,{item:K.item}):a(Na,{item:K.item,onOpenAsset:l,root:s,thought:K.type==="thought"})},`${K.type}${w}`))}):null]})}o(Gs,"Worked");function Cg({user:e,notice:t=null,stored:n}){return e.notice?a(kg,{at:e.at,notice:t??e.notice,stored:n}):h("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(ea,{item:r},ur(r)))}):null,a("span",{children:e.text})]})}o(Cg,"UserMessage");function cv({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:i,latestBuild:s,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:m,onPlay:f,onClosePlayer:g,onFrame:b,onOpenAsset:A,onSend:x,isLast:v,helpers:y=null,pickedHelper:K=null}){let w=y?.helpers??[],k=xm(Xr(e,d),y?.stepIds??
[]),N=w.filter(ie=>ie.status==="working"&&(ie.waited||!t)),C=e.user,R=k.end,B=R?.at??null,M=t||e.items.length>0,I=C?.at??R?.startedAt??null,S=k.entries.length>0||t,E=R?.status==="complete"&&l?.state===
"failed"?"error":R?.status??null,O=k.report,D=!t&&(l||O),z=t?null:hg(k,d),F=l?.state==="failed"?null:z?.primary,V=k.frames,ee=V.at(-1)??null,L=[...k.assets];for(let ie of[...V,...Ks(k.replies,d),...z?.
changes.map(de=>de.image)??[]])ie&&!L.some(de=>de.path===ie.path&&de.version===ie.version)&&L.push(ie);C?.text&&L.forEach((ie,de)=>{L[de]={...ie,ask:C.text}});let pe=W(null);pe.current={assets:L,ask:C?.
text};let Y=ve((ie,de)=>{let{assets:Ee,ask:pt}=pe.current,Pe=Ee.findIndex(We=>We.path===ie.path&&We.version===ie.version);Pe===-1?A([...Ee,{...ie,ask:pt}],Ee.length,de):A(Ee,Pe,de)},[A]),Q=m&&!i,[fe,ye]=Sg(),
ne=!t&&l?.state!=="failed"&&!F&&ee?a(yg,{frames:V,onOpen:Y}):null,Z=F?l?[]:[F]:ne?V.map(ie=>ie.path):[],X=null,ce=null;s&&c&&(i?ce=D?a("span",{children:`Playable again when ${re} finishes`}):null:Q?X=
a(Ho,{build:l,ctx:u,game:c,note:k.note,onClose:g,onFrame:b,report:O,stored:p},`player:${c.id}`):kr(c)?X=a(_r,{game:c,onPlay:f,state:"ready"}):X=a(_r,{game:c,state:"unplayable"}));let he=Q||D||F?null:X,
xe=D||F?a(xg,{art:z,primary:F,replay:ne,play:Q?null:X,at:B,build:l,chatBusy:i,isLast:v,line:!!l&&!s,onOpenAsset:Y,onSend:x,parts:{...k,startedAt:I??null,endedAt:R?.at??null},playLabel:ce,report:O}):ne,
se=k.outro.map((ie,de)=>a(Yt,{item:ie,featuredPaths:Z,onOpenAsset:Y,root:d},`o${de}`)),De=h("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:fe,children:[C?a(Cg,{notice:y?.
notice,stored:p,user:C}):null,...e.items.filter(ie=>ie.kind==="user"&&ie.followup).map((ie,de)=>a(Cg,{user:ie},ie.submission??`followup${de}`)),M?h("div",{className:"cs-b-her",children:[C?.model&&r&&(C.
model!==r.model||(C.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${Xe(C.model).name}${C.effort?` · ${sa(C.effort)}`:""}`}):null,...k.intro.map((ie,de)=>a(Yt,{item:ie,featuredPaths:Z,
onOpenAsset:Y,root:d},`i${de}`)),S?a(Gs,{endedAt:R?.at??null,live:t,onOpenAsset:Y,parts:k,root:d,startedAt:I??n??(t?Date.now():null),status:E},"worked"):null,w.length?a(vg,{helpers:w,picked:K,stored:p},
"helpers"):null,N.length?a(Eg,{helpers:N,stored:p},"waiting"):null,...se,xe,Q?X:null,he&&k.note?h("div",{className:"cs-b-bc",children:[he,a("div",{className:"cs-b-bc-info",children:a("p",{className:"c\
s-b-bc-note",children:k.note})})]}):he,...k.errors.map((ie,de)=>h("div",{className:"cs-b-card bad",children:[h("div",{className:"cs-row",children:[a(G,{name:"error",size:14}),a("b",{children:"Somethin\
g went wrong"})]}),a("p",{className:"cs-small",children:ie.text}),v&&!i&&ie.resend?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>x(ie.resend.text,ie.resend.shown,ie.resend.attachments??[]),"\
onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${de}`)),k.buildFailed&&!t&&!D?h("div",{className:"cs-b-card bad",children:[h("div",{className:"cs-row",children:[a(G,{name:"err\
or",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:k.buildFailed}),v&&!i?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>x("The build failed. Please fix\
 it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${re} to fix it`})}):null]}):null,R?.status==="interrupted"&&v&&!i?h("div",{className:"cs-b-stopped",children:[a("span",{children:"\
You stopped it here. Nothing is lost, and the last build still plays."}),a(U,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,
v&&!i&&!t?a(Ag,{stored:p,suggestions:O?.suggestions}):null]}):null]});return a(Ec.Provider,{value:!ye,children:De})}o(cv,"TurnView");var dv=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"same\
Items"),Bg=xo(cv,(e,t)=>dv(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Ca=40,Rg=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Mg({ctx:e,chat:t,stored:n,game:r,playerOpen:i,onPlay:s,onClosePlayer:l,onFrame:c,onSend:d,empty:u,focusTurn:p=null,onFocusHandled:m}){
let f=t?.items??[],g=ae(()=>Fn(f),[f]),b=W(new Map),A=ae(()=>{let Z=new Map;for(let X of aa(g)){let ce=JSON.stringify(X),he=b.current.get(X.key),xe=he&&he.sig===ce?he.build:X;b.current.set(X.key,{sig:ce,
build:xe}),Z.set(X.index,xe)}return Z},[g]),x=W(new Map),v=ae(()=>{let Z=new Map;for(let[X,ce]of da(g,t?.helpers)){let he=JSON.stringify(ce),xe=x.current.get(X);x.current.set(X,xe&&xe.sig===he?xe:{sig:he,
bundle:ce}),Z.set(X,x.current.get(X).bundle)}return Z},[g,t?.helpers]),y=te(Co),K=ae(()=>y?.stored===n?ua(v,y):null,[v,y,n]),w=je(It),k=W(null),N=W(!0),[C,R]=P(!1),[B,M]=P(Ca),[I,S]=P(null),E=!!t?.busy;
ke(()=>{N.current=!0,M(Ca),R(!1),S(null)},[n]),ke(()=>{pg(f)||fg(k.current)},[n,B]);let O=W(null);ke(()=>{let Z=k.current;Z&&(O.current!=null?(Z.scrollTop=Z.scrollHeight-O.current,O.current=null):N.current?
Z.scrollTop=Z.scrollHeight:R(!0))},[f,t?.queued,B]);let D=W(null),z=o(()=>{D.current=ug(k.current)},"noteReading");q(()=>{let Z=k.current,X=Z?.firstElementChild;if(!X||typeof ResizeObserver!="function")
return;let ce=new ResizeObserver(()=>{let xe=D.current;O.current==null&&(N.current?Z.scrollTop=Z.scrollHeight:xe?.node.isConnected&&(Z.scrollTop+=xe.node.getBoundingClientRect().top-Z.getBoundingClientRect().
top-xe.offset,N.current=!!xe.closing&&Rg(Z),R(se=>se&&!N.current)))}),he=o(xe=>{N.current=!1,D.current={...xe.detail,node:xe.target,offset:xe.target.getBoundingClientRect().top-Z.getBoundingClientRect().
top}},"hold");return ce.observe(X),Z.addEventListener(Sa,he),()=>{ce.disconnect(),Z.removeEventListener(Sa,he)}},[n]);let F=o(()=>{let Z=k.current;Z&&(N.current=Rg(Z),z(),N.current&&C&&R(!1))},"onScro\
ll"),V=o(()=>{let Z=k.current;N.current=!0,R(!1),Z?.scrollTo?.({behavior:"smooth",top:Z.scrollHeight})},"jump"),[ee,L]=P(null);q(()=>{if(!p)return;let Z=g.findIndex(ce=>ce.key===p.key);if(Z===-1)return;
if(Z<g.length-B){M(g.length-Z);return}let X=k.current?.querySelector?.(`[data-turn="${p.key}"]`);X&&(m(null),N.current=!1,X.scrollIntoView?.({block:"start"}),z(),L({node:X}))},[p,B,g,m]),q(()=>{if(!ee)
return;let{node:Z}=ee;Z.setAttribute("data-flash","true");let X=setTimeout(()=>Z.removeAttribute("data-flash"),1600);return()=>{clearTimeout(X),Z.removeAttribute("data-flash")}},[ee]);let pe=ve((Z,X,ce)=>S(
{assets:Z,index:X,opener:ce}),[]),Y=ae(()=>{for(let Z=g.length-1;Z>=0;Z-=1)if(pm(g[Z]))return Z;return-1},[g]),Q=Math.max(0,g.length-B),fe=g.length-1,ye=ae(()=>{let Z=[],X=null;return g.forEach((ce,he)=>{
Z[he]=X,ce.user?.model&&(X={model:ce.user.model,effort:ce.user.effort??""})}),Z},[g]),ne=pa(t);return a(Ns.Provider,{value:ne,children:h("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs\
-b-tx",onScroll:F,ref:k,children:h("div",{className:"cs-b-col",children:[Q>0?a("div",{className:"cs-b-earlier",children:a(U,{onClick:o(()=>{let Z=k.current;O.current=Z?Z.scrollHeight-Z.scrollTop:null,
M(X=>X+Ca)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(Q,Ca)} earlier messages`})},"earlier"):null,g.length?null:u,...g.slice(Q).map((Z,X)=>{let ce=Q+X;return a(Bg,{build:A.get(ce)??
null,chatBusy:E,ctx:e,game:ce===Y?r:null,isLast:ce===fe,helpers:v.get(Z.key)??null,pickedHelper:v.get(Z.key)?.helpers.includes(K)?K:null,latestBuild:ce===Y,live:E&&ce===fe,turnStartedAt:E&&ce===fe?t?.
turnStartedAt??null:null,previousModel:ye[ce]??null,onClosePlayer:l,onFrame:c,onOpenAsset:pe,onPlay:s,onSend:d,playerOpen:ce===Y&&i,root:w,stored:n,turn:Z},Z.key)}),...mc(t).map((Z,X)=>h("div",{className:"\
cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${re} reads this when it finishes`}),a("span",{children:Z.text})]},
`q${X}`)),t?.lost?.length&&!E?a(uv,{chat:t,stored:n},"lost"):null,Y===-1&&(i||kr(r))&&g.length&&!E?a("div",{className:"cs-b-her",children:i?a(Ho,{ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`\
player:${r.id}`):a(_r,{game:r,onPlay:s,state:"ready"})}):null]})}),C?h("button",{className:"cs-b-jump",onClick:V,type:"button",children:[a(G,{name:"arrow-down",size:12}),"Latest"]}):null,I?a(dg,{assets:I.
assets,chat:t,ctx:e,game:r,index:I.index,onClose:o(()=>S(null),"onClose"),onIndex:o(Z=>S(X=>({...X,index:Z})),"onIndex"),onSend:n?(...Z)=>Zh(n,...Z):null,opener:I.opener,root:w,stored:n,turns:g}):null]})})}
o(Mg,"Transcript");function uv({chat:e,stored:t}){let n=mc(e).length,r=Ii();return h("div",{className:"cs-b-card warn",children:[h("div",{className:"cs-row",children:[a(G,{name:"debug-pause",size:14}),
a("b",{children:`${re} stopped partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${re} was working, so its last turn did not finish. What it already made is kept. ${n?
`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to have ${re} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,
a("div",{className:"cs-row",children:a(U,{disabled:!!(e.resuming||r),onClick:o(()=>{Gf(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(uv,"LostTurnCard");var Pg="Ask the user a few quick questions in one short message, offering sensible defaults. Once they have answered, reply with a short list of what you will make (concept, controls, core loop, rooms\
 or levels, characters, how to win and lose, art and colours, what is left out) and end your turn: change the list whenever the user asks, and create nothing until they approve it. Once the user appro\
ves the list, create the project, save the approved list in it as docs/game/FIRST-BUILD.md and build all of it in one go. Before presenting, check every item against the build: keep building while any\
 is missing, and name in the build report only an item no tool can make. Then playtest it yourself using chromatic_emulator_run and chromatic_emulator_step; fill in its game card with chromatic_game_i\
nfo; show it with chromatic_present_game in the hermretro emulator; end the turn with chromatic_build_report.",Tg="Plan it first: load hermretro:game-planning, interview the user briefly, create the p\
roject, write the game brief, backlog and test plan into it, and wait for the user to approve the brief before authoring or building. Record the approval in the brief. Once the user approves the brief\
, build everything in its scope in one go, then check the test plan against the build before presenting. Then playtest it yourself using chromatic_emulator_run and chromatic_emulator_step; fill in its\
 game card with chromatic_game_info; show it with chromatic_present_game in the hermretro emulator; end the turn with chromatic_build_report.";async function eo(e){try{let t=await Te(xp,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}catch(t){if(le(t).notLoaded)return null;throw t}}o(
eo,"buildRpc");function Og({name:e,idea:t,plan:n}){let r=t.trim()||"a small game",i=e.trim();return`Use hermretro to ${n?"help me plan":"make"} a new Game Boy Color game${i?` called "${i}"`:""}: ${r}.\
 ${n?Tg:Pg}`}o(Og,"newGamePrompt");function Ig({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,i=[...e].reverse().find(c=>c.state==="built")??null,s="quiet",l;return t?.busy?h("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Qo,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(s="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(s="warn",l=i?`Edited since build #${i.n}`:"Edited since the last build"):i?(s="good",l=`Build #${i.n} · up to date`):n.state==="ready"?(s="good",l="Built · up to date"):n.state==="failed"?
(s="bad",l="The last build failed"):l="No builds yet":l="Setting up",h("span",{className:`cs-b-pill ${s}`,children:[s==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(Ig,"BuildPill");var pv=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Dg({builds:e,busy:t,game:n,stored:r,onShow:i,onRestore:s}){let[l,c]=P(!1),[d,u]=P(null),[p,m]=P(null),[f,g]=P(!1),b=W(null);q(()=>{
if(!l){m(null);return}let w=!0;u(null),Di(n.id,r).then(C=>w&&u(C)).catch(()=>w&&u(!1));let k=o(C=>{b.current&&!b.current.contains(C.target)&&c(!1)},"onDown"),N=o(C=>{C.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",k),window.addEventListener("keydown",N),()=>{w=!1,window.removeEventListener("mousedown",k),window.removeEventListener("keydown",N)}},[l,n.id,r,e]);let A=e[e.
length-1]??null,x=[...e].reverse().map(w=>({build:w,snapshot:qi(w,d),key:w.key})),v=x.find(({build:w,snapshot:k})=>w.state==="built"||w.state==="unknown"&&k)?.build??null,y=new Set(x.map(w=>w.snapshot?.
id)),K=[];for(let w of Array.isArray(d)?d:[]){let k=String(w.id),N=w.builds?.length||w.reason==="build"&&!w.buildRefs?.length,C=w.reason==="before-restore"||Number.isFinite(w.backup?.at),R=Number.isFinite(
w.backup?.at)?w.backup.at:w.at,B=new Date(R);(C||N&&!y.has(k))&&Number.isFinite(R)&&Number.isFinite(B.getTime())&&K.push({key:`snapshot:${k}`,snapshot:{id:k},at:R,savedAt:pv.format(B),backup:C})}return x.
push(...K.sort((w,k)=>k.at-w.at)),h("div",{className:"cs-b-swwrap",ref:b,children:[h(U,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(G,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(G,{name:"chevron-down",size:11})]}),l?h("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:w,snapshot:k,key:N,savedAt:C,
backup:R})=>{let B=w===A,M=w===v,I=!w||w.state!=="failed"&&!(M&&B&&n.state!=="changed"),S=k?.id===p?.snapshot.id&&k?.buildRef===p?.snapshot.buildRef,E=w?.title??(R?"Before-restore backup":"Saved snaps\
hot"),O=w?`build #${w.n}`:`${E.toLowerCase()} from ${C}`,D=w?[w.endAt?wn(w.endAt):null,w.unfinished?"unfinished":null,w.state==="failed"?"didn’t finish":w.state==="unknown"&&!k?"outcome unknown":M?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):R?`${C} · ${k.id}`:C;return h("div",{className:B?"cs-b-brow on":"cs-b-brow",children:[w?a("span",{className:`\
cs-b-bn${w.state==="failed"?" bad":B?"":" old"}`,children:`#${w.n}`}):a(G,{name:"history",size:16}),h("span",{className:"cs-col cs-grow",children:[a("b",{children:E}),a("small",{children:D})]}),p?.key===
N?h("span",{className:"cs-b-brow-acts",children:[a(U,{"aria-label":f?"Restoring…":`Restore ${O}`,disabled:f||t||!S||!I,onClick:o(async()=>{g(!0);try{await s(k,O,w?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":w?`Restore #${w.n}`:"Restore snapshot"}),a(U,{disabled:f,onClick:o(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):h("span",{className:"\
cs-b-brow-acts",children:[w?a(U,{onClick:o(()=>{c(!1),i(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,I?a(ct,{label:t?`Wait until ${re} finishes`:k?`Put the game back to ${O}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(U,{disabled:t||f||!k,onClick:o(
()=>m({key:N,snapshot:k}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(Dg,"BuildsMenu");async function qg(e,t,n,r,i,s){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Te(Ap,{game:e,...t},6e4)}catch(d){return s(),T.notify({kind:"error",message:`Could not confirm restore of ${n}: ${le(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){s();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return T.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return s(),T.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return T.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;s();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await i(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return T.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${le(d).message}`}),!0}return T.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(qg,"restoreProjectBuild");var fv="/settings?tab=providers";function mv(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(mv,"noProviderReady");function Ug(){
let e=te(T.state.gateway),t=ge({queryKey:[j,"models","profile"],queryFn:o(()=>qe("model.options",{},3e4),"queryFn"),enabled:e==="open",staleTime:5*6e4,refetchOnMount:"always",refetchOnWindowFocus:!1,retry:1});
return t.isFetching||!mv(t.data)?null:h("div",{className:"cs-b-provider",role:"status",children:[a(G,{name:"warning",size:14}),h("span",{className:"cs-grow",children:[a("b",{children:`No model provide\
r is signed in for the ${Ke} profile yet.`}),` ${re} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Ke}.`]}),h(U,{onClick:o(
()=>T.navigate?.(fv),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:"settings-gear",size:14}),"Open provider settings"]})]})}o(Ug,"ProviderNotice");var Yn=we({idea:"",plan:!1,seq:0,rev:0}),zs=we(!1),Gg="buildNewGame",wd=null,hv=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,seq:Number.isFinite(e?.seq)?e.seq:0,rev:Number.isFinite(
e?.rev)?e.rev:0}),"clean");function gv(e){try{wd?.set(Gg,e.idea||e.plan?{idea:e.idea,plan:e.plan}:null)}catch{}}o(gv,"save");function zg(e){wd=e?.storage??null;try{let t=wd?.get(Gg,null);t&&typeof t==
"object"&&Yn.set({...hv(t),seq:Yn.get().seq,rev:Yn.get().rev})}catch{}}o(zg,"restoreNewGameDraft");function Ba(e){let t=Yn.get(),n={...t,...e,rev:t.rev+1};Yn.set(n),gv(n)}o(Ba,"editNewGameDraft");function Wg(e){
Yn.get().rev===e&&Ba({idea:"",plan:!1})}o(Wg,"clearNewGameDraft");var bv=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Start a project for the brief,\
 backlog and test plan. Approve the brief before authoring begins.",ends:"Ends with a plan to review"}],jg=0;function Fg({onStart:e,picker:t=null,updating:n=!1}){let r=te(Yn),i=r.idea,s=r.plan?"plan":
"build",l=o(f=>Ba({idea:f}),"setIdea"),c=o(f=>Ba({plan:f==="plan"}),"setMode"),d=te(zs),u=W(null);q(()=>{let f=u.current;r.seq&&r.seq!==jg&&f&&(jg=r.seq,f.focus?.(),f.setSelectionRange?.(f.value.length,
f.value.length))},[r.seq]),ke(()=>{let f=u.current;f&&(f.style.height="auto",f.style.height=`${Math.min(Math.max(f.scrollHeight,66),220)}px`)},[i]);let p=o(async()=>{if(zs.get()||!i.trim()||n)return;let{
rev:f}=Yn.get();zs.set(!0);try{await e({idea:i,name:"",plan:s==="plan"})===!0&&Wg(f)}finally{zs.set(!1)}},"start"),m=o(f=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(f.key)){f.preventDefault();
let g=s==="build"?"plan":"build";c(g),f.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return h("section",{className:"cs-b-new",children:[h("h1",{className:"\
cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),h("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:d,onChange:o(
f=>l(f.target.value),"onChange"),onKeyDown:o(f=>{f.key==="Enter"&&!f.shiftKey&&!f.nativeEvent?.isComposing&&(f.preventDefault(),p())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the \
lamp lit through one stormy night…",ref:u,rows:3,value:i}),h("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-label":s==="plan"?"Start planning":"Start \
building",className:"cs-b-send",disabled:d||n||!i.trim(),onClick:o(()=>{p()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":s==="plan"?"Start planning":"Start building",type:"b\
utton",children:[a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(Ug,{},"providers"),a("div",{"aria-label":"How to start",className:"\
cs-b-opts",role:"radiogroup",children:bv.map(f=>h("button",{"aria-checked":s===f.id,className:s===f.id?"cs-b-opt on":"cs-b-opt","data-mode":f.id,onClick:o(()=>c(f.id),"onClick"),onKeyDown:m,role:"radi\
o",tabIndex:s===f.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),h("span",{children:[a("b",{children:f.title}),a("span",{children:f.text}),a("em",{children:f.ends})]})]},
f.id))})]})}o(Fg,"BuildNewGame");var Xo=[],vd=new Set,Lg=o(()=>{for(let e of vd)e()},"changed");function kd(){return Xo.length?Xo[Xo.length-1].id:null}o(kd,"wantedBackground");function Hg(e){return vd.add(e),()=>vd.delete(e)}o(Hg,"on\
BackgroundChange");function Zo({id:e}){return ke(()=>{let t={id:e};return Xo.push(t),Lg(),()=>{Xo.splice(Xo.indexOf(t),1),Lg()}},[e]),null}o(Zo,"Background");var Yg=`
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
.cs-cart .slot img.late { animation: cs-watch-in .2s ease-out; }
.cs-cart .ph { align-content: center; background: var(--ui-bg-elevated); color: var(--ui-text-tertiary); display: grid; font: 700 5cqw/1.3 ${$}; gap: 3cqw; height: 100%; letter-spacing: .06em; padding\
: 6cqw; text-align: center; text-transform: uppercase; width: 100%; }
.cs-cart .ph small { color: var(--ui-text-quaternary); font-size: 3.6cqw; }
.cs-cart .hov { display: grid; inset: 0; opacity: 0; place-items: center; position: absolute; transition: opacity .15s; }
.cs-gcard:hover .cs-cart .hov, .cs-cart:focus-visible .hov { opacity: 1; }
.cs-cart .hov span { background: var(--ui-accent); border-radius: 50%; color: var(--ui-bg-editor); display: grid; height: 18cqw; place-items: center; width: 18cqw; }
.cs-cart.ghost::before { filter: grayscale(1); opacity: .28; }
.cs-cart.ghost .slot { color: var(--ui-text-secondary); }
.cs-gcard .info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.cs-gcard h3 { font: 700 20px/1 ${gn}; letter-spacing: .03em; margin: 0; overflow: hidden; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
.cs-gtag { color: var(--ui-text-secondary); font-size: 12px; line-height: 1.4; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-meta { color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 11px ${$}; gap: 4px 12px; }
.cs-gtag.none { color: var(--ui-text-quaternary); font-style: italic; }
.cs-gtag.bad { color: var(--ui-red); }
.cs-gline { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 11px ${$}; gap: 4px 12px; min-height: 18px; }
.cs-gst { align-items: center; display: inline-flex; font: 700 10px/1 ${$}; gap: 6px; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
.cs-gst i { background: currentColor; border-radius: 50%; height: 7px; width: 7px; }
.cs-gst.good { color: var(--ui-green); } .cs-gst.warn { color: var(--ui-yellow); } .cs-gst.bad { color: var(--ui-red); } .cs-gst.quiet { color: var(--ui-text-tertiary); }
.cs-cart .nocover { align-items: center; background: color-mix(in srgb, black 72%, transparent); border-radius: 1cqw; bottom: 17.5%; color: white; display: inline-flex; font: 700 3.4cqw/1 ${$}; gap: 1\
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
ont: 700 10.5px/1 ${$}; gap: 8px; letter-spacing: .08em; padding: 7px 11px; text-transform: uppercase; white-space: nowrap; }
button.cs-hwchip { cursor: pointer; }
button.cs-hwchip:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-hwchip i { background: var(--ui-text-quaternary); border-radius: 50%; height: 7px; width: 7px; }
.cs-hwchip.on i { background: var(--ui-green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 22%, transparent); }
.cs-empty { align-items: start; display: grid; gap: 48px; grid-template-columns: minmax(0, 560px) minmax(0, 1fr); }
.cs-empty > .cs-col { gap: 16px; }
.cs-empty > .cs-art { max-width: 340px; }
.cs-gfolder { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 10px; margin-top: 8px; min-width: 0; }
.cs-gfolder > .cs-mono { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`;var Vg=`
/* games: My games, and the Install on Chromatic and Delete dialogs (device/, delete/) */
.cs-mine { display: flex; flex-direction: column; gap: 14px; }
.cs-sr { clip: rect(0 0 0 0); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
.cs-flash .cs-col { gap: 10px; }
.cs-flash-facts { display: grid; gap: 6px 14px; grid-template-columns: max-content minmax(0, 1fr); margin: 0; }
.cs-flash-fact { display: contents; }
.cs-flash-fact dt { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-flash-fact dd { color: var(--ui-text-primary); font-size: 12.5px; margin: 0; min-width: 0; }
.cs-flash-fact dd.mono { font: 11.5px ${$}; overflow-wrap: anywhere; }
.cs-flash-warn { color: var(--ui-yellow); font-size: 12.5px; margin: 0; }
.cs-flash-notes { color: var(--ui-text-secondary); display: flex; flex-direction: column; font-size: 12px; gap: 4px; margin: 0; padding-left: 16px; }
.cs-flash-devices { display: flex; flex-direction: column; gap: 6px; }
.cs-delete .cs-why { font-size: 11px; font-style: normal; margin-left: 8px; opacity: .8; }
`;async function Vn(e,t={},n){try{return await Te(kp,{action:e,...t},n)}catch(r){return{ok:!1,error:_e(r,"install on your Chromatic")}}}o(Vn,"askDevice");var Ed=we(0),Kd=we(0),Ws=new Map,xv=["scanning","dispatching","flashing"],Av={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},yv=o(
()=>Ed.set(Ed.get()+1),"followFlashes"),Qg=o(()=>Kd.set(Kd.get()+1),"forgetDeviceStatus");function Xg(e){e?.requestId&&Ws.set(e.requestId,sn(e)?"following":"told"),yv()}o(Xg,"followFlash");var sn=o(e=>!!e&&
e.phase!=="settled","writing");function Ra(e){return sn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":Av[e?.outcome]??null}o(Ra,"flashLabel");function Zg(e){e.outcome===
"succeeded"?T.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&T.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(Zg,"tell");function wv(e){for(let t of e){let n=Ws.get(t.requestId);sn(t)?n!=="told"&&Ws.set(t.requestId,"following"):n==="following"&&(Ws.set(t.requestId,"told"),Zg(t))}}o(wv,
"observe");function Sd(e){let t=Oe(),n=te(Ed),r=te(Kd),i=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),s=ge({queryKey:[j,"deviceInstall",r],queryFn:o(()=>Vn("status"),"queryFn"),enabled:n>
0||i.some(sn),refetchInterval:o(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(sn)||xv.includes(p?.session?.state)||i.some(sn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=s.data?.ok===!0?Object.values(s.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...i,...l].map(u=>[u.game,u]));return q(()=>{n>0&&s.refetch?.()},[n]),q(()=>{wv(l),l.some(u=>u.phase==="\
settled"&&Ws.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[j,"games"]})},[s.data]),{ops:c,check:o(async u=>{let p=await Vn("check",{game:u.id});p.ok!==!0?T.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?T.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&Zg(p.record),t.invalidateQueries({queryKey:[
j,"games"]}),s.refetch?.()},"check")}}o(Sd,"useDeviceOps");function Jg(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(Jg,"Art");async function vv(e,t){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let r=await e.os?.writeClipboard?.(t).catch(()=>!1);T.notify({kind:"info",message:r?"The games folder is on the computer running H\
ermes. Its path is copied.":t})}}o(vv,"openFolder");function _g({ctx:e,path:t}){return typeof t!="string"||!t?null:h("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Ga\
mes folder"}),a("span",{className:"cs-mono",title:t,children:t}),h(U,{onClick:o(()=>{vv(e,t)},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"folder-opened",size:14}),"Open games folder"]})]})}
o(_g,"GamesFolder");function kv(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,i,s){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${i}: one page hosts each slot`);e.set(r,{owner:i,doc:s}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,i,s){
if(n(r),typeof i!="function")throw new Error(`${s} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(i)},contributions(r){return n(r),t.get(r)}}}o(kv,"createSlots");var Nd=kv();
function Ma({name:e,props:t={},slots:n=Nd}){let r=n.contributions(e);return r.length?r.map((i,s)=>a(i,{...t},`${e}:${s}`)):null}o(Ma,"Slot");function js({game:e,...t}){let[n,r,i]=vr(e);return a(Er,{...t,image:r,imageRef:n,pending:i})}o(js,"Cartridge");function Er({image:e,imageRef:t,pending:n=!1,title:r,note:i=null,label:s,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,f=W(!1);return f.current||=n,h("button",{"aria-label":s??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:p}):h("span",{className:"ph",children:[r,i&&!n?a("small",{children:i},
"note"):null]})},"slot"),p&&!m?h("span",{className:"nocover",children:[a(G,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(G,{name:"play",
size:22})})},"hov"):null]})}o(Er,"CartridgeButton");var to=we(null),$g=o(()=>te(to),"useFlash"),Ev={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function Pa(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?Ev[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Pa,"installBlocked");var Cd=o(e=>to.get()===e,"current");function Jo(e,t){let n={...e,...t};return to.set(n),n}o(Jo,"show");async function Fs(e,t){let n=Jo({surface:t,game:e},{step:"finding"}),r=await Vn(
"devices",{game:e.id},12e4);if(!Cd(n)){r.session&&Vn("cancel",{session:r.session});return}let i=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!i.length){r.ok===!0||r.code==="NO_DEVICE"?Jo(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(to.set(null),T.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let s=Jo(n,{step:"choose",session:r.session,devices:i,diagnostics:r.
diagnostics??[]});i.length===1&&await Bd(s,i[0].choice)}o(Fs,"startFlash");async function Bd(e,t){let n=Jo(e,{step:"reading"}),r=await Vn("confirm",{session:e.session,choice:t});if(Cd(n)){if(r.ok!==!0){
Ta(),T.notify({kind:"error",message:r.error||"The game could not be read."});return}Jo(n,{step:"confirm",facts:r})}}o(Bd,"chooseDevice");async function eb(e){let t=Jo(e,{step:"sending"}),n=await Vn("f\
lash",{session:e.session,confirm:e.facts.confirm});Cd(t)&&to.set(null),Xg(n.record),n.ok!==!0&&T.notify({kind:"error",message:n.error||"Install failed."})}o(eb,"confirmFlash");function Ta(){let e=to.get();
!e||e.step==="sending"||(to.set(null),e.session&&Vn("cancel",{session:e.session}))}o(Ta,"closeFlash");var tb="gameJobs",Ls=we(null),Rd=new Set,no=we({}),ro=we(0),Kv={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Nr=o(e=>Kv[e?.kind]??"Working…","jobLabel"),
Ve=o(e=>e?.state==="running","running");function nb(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof T.onEvent=="function"?T.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Md(e,n.
payload)}),t("plugin.hermretro.updates",()=>ro.set(ro.get()+1)))}o(nb,"watchJobs");function Md(e,t){let n=no.get()[t.id];no.set({...no.get(),[t.id]:t}),!Ve(t)&&n?.state!==t.state&&(ro.set(ro.get()+1),
Sv(t),Nv(e,t))}o(Md,"record");function Sv(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";On("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&On("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(Sv,"removed");function Nv(e,t){Kr(e)[t.id]&&(t.state==="failed"&&T.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
T.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Sr(e,t.id))}o(Nv,"settle");function Kr(e){return Ls.get()===null&&Ls.set(e.storage.get(tb,{})??{}),Ls.get()}o(Kr,"started");
function Pd(e,t){e.storage.set(tb,t),Ls.set(t)}o(Pd,"keep");function Sr(e,t){let{[t]:n,...r}=Kr(e);Pd(e,r)}o(Sr,"forget");function Td(e){return Kr(e),te(Ls)}o(Td,"useStarted");async function Cr(e,t,n){
let r=Ur();Pd(e,{...Kr(e),[r]:{method:t,params:n}}),Rd.add(r);let i;try{i=await Te(t,{...n,requestId:r})}catch(s){return s instanceof fn||le(s).notLoaded?(Sr(e,r),{error:_e(s,"install games")}):{requestId:r}}finally{
Cv(e,r)}return i?.ok===!0&&i.job?(Md(e,i.job),{job:i.job}):(Sr(e,r),{error:i?.error||"The change could not start."})}o(Cr,"startJob");function Cv(e,t){Rd.delete(t);let n=Kr(e)[t];n&&Pd(e,{...Kr(e),[t]:{
...n,sentAt:Date.now()}})}o(Cv,"sent");function Bv(e,t,n){return!Rd.has(t)&&(Kr(e)[t]?.sentAt??0)<n}o(Bv,"couldSee");function rb(e,t,n){let r=Oe(),i=te(no),s=te(ro),l=Td(e),d=Object.keys(l??{}).some(p=>!i[p])||
Object.values(i).some(Ve)||(n??[]).some(p=>Ve(p.job)),u=ge({queryKey:[j,"gameJobs",t],queryFn:o(async()=>{let p=Date.now();return{...await Te(Bp,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return q(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))return;let p=new Set(u.data.jobs.map(b=>b.id)),m=u.data.askedAt??0,f=o(b=>!p.has(b)&&Bv(e,b,m),"\
gone");for(let b of u.data.jobs)Md(e,b);for(let b of Object.keys(Kr(e)))f(b)&&Sr(e,b);let g=Object.values(no.get()).filter(b=>Ve(b)&&f(b.id));g.length&&(no.set(Object.fromEntries(Object.entries(no.get()).
filter(([b])=>!g.some(A=>A.id===b)))),ro.set(ro.get()+1))},[u.data]),q(()=>{s&&(r.invalidateQueries({queryKey:[j,"games"]}),r.invalidateQueries({queryKey:[j,"gameBuildStatus"]}))},[s]),i}o(rb,"useJobs");
function Br(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Ve(r))??n}o(Br,"jobFor");var Rv=36e5;function ob(e){let t=Oe(),n=ge({queryKey:[j,"gameUpdates",e],queryFn:o(()=>Te(Mp,{}),"queryFn"),refetchOnMount:"always",refetchInterval:Rv,refetchOnWindowFocus:!1,retry:!1});q(()=>{n.data&&
t.invalidateQueries({queryKey:[j,"games"]})},[n.data])}o(ob,"useUpdateCheck");function sb(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(sb,"updateLabel");function At(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,i=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${i}`:i}o(At,"formatBytes");var Mv={gbstudio:"GB Studio",gbdk:"GBDK"},oo={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Od(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Mv[e.kind]??e.kind??null:null,e.rom?.size?At(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${fm(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(Od,"gameMeta");function ib(e){return`The last build of ${dd(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(ib,"fixPrompt");var lb="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",ab={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function Pv(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:bt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>hn(e,t,ib(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>hn(e,t,Ps(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${re} shows it beside the chat when it is built.`,run:o(()=>hn(e,t,Ps(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(Pv,"primaryAction");async function Tv(e,t){let n=t.projectRoot;if(!await e.os?.revealPath?.(n).catch(()=>!1)){let i=await e.os?.writeClipboard?.(n).catch(()=>!1);
T.notify({kind:"info",message:i?"The game is on the computer running Hermes. Its folder path is copied.":n})}}o(Tv,"revealGame");function Ov(e,t,n){let r=e.install;if(!r||!t)return[];let i=r.previous;
return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):null,i?n("history",i.version?`Go back to ${i.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(
e)):null]}o(Ov,"changeRows");function Iv({ctx:e,game:t,image:n,busy:r,changes:i,deviceOp:s,hardwareOn:l,onInstall:c,onCheck:d,onDelete:u,onPlay:p,onMakeCover:m}){let[f,g]=P(!1),[b,A]=P(!1),x=W(null),v=t.
displayTitle||t.title,y=Pv(e,t,p),K=!["failed","unbuilt","romChanged"].includes(t.state),w=t.card??null,k=n?.cover??t.cover,N=w?.complete&&(t.imageVersion?k:!0),C=!bt(t),R=Pa(t,{hardwareOn:l,busy:r});
q(()=>{if(!f)return;let S=o(()=>[...x.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),E=o(D=>{x.current&&!x.current.contains(D.target)&&g(!1)},"onDown"),O=o(D=>{if(D.key===
"Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(D.key==="ArrowDown"||D.key==="ArrowUp"){let z=S(),F=z.indexOf(document.activeElement);D.preventDefault(),z[(F+(D.key==="A\
rrowDown"?1:z.length-1))%z.length]?.focus?.()}},"onKey");return S()[0]?.focus?.(),window.addEventListener("mousedown",E),window.addEventListener("keydown",O),()=>{window.removeEventListener("mousedown",
E),window.removeEventListener("keydown",O)}},[f]);let B=o(async S=>{g(!1),A(!0);try{await S()}finally{A(!1)}},"run"),M=o((S,E,O,{disabled:D=!1,why:z}={})=>h("button",{disabled:D,onClick:o(()=>{B(O)},"\
onClick"),role:"menuitem",title:z,type:"button",children:[a(G,{name:S,size:13}),a("span",{children:E}),z&&D?a("em",{children:z}):null]},E),"item"),I=[...Ov(t,i,M),t.state==="changed"&&t.webExport?M("p\
lay","Play last build",()=>p(t.id)):null,K?M("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!R,why:R??void 0}):null,s?.outcome==="unknown"&&d?M("question","Check",()=>d(t)):null,C?M("co\
mment-discussion","Open its chat",()=>hn(e,t)):null,C&&!N&&m?M("sparkle",k?"Finish card":"Make cover art",()=>m(t)):null,t.projectRoot?M("folder-opened","Show in folder",()=>Tv(e,t)):null,u?M("trash",
"Delete",()=>u(t),{disabled:r,why:r?"Busy":void 0}):null,a(Ma,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:M}},"more")].filter(Boolean);return h("div",{className:"cs-split",ref:x,children:[
a(ct,{label:y.title,children:h("button",{className:`main ${y.tone??"solid"}`,disabled:r||b||y.disabled===!0,onClick:o(()=>{B(y.run)},"onClick"),type:"button",children:[a(G,{name:y.icon,size:13}),y.label]})}),
a("button",{"aria-expanded":f,"aria-haspopup":"menu","aria-label":`More for ${v}`,className:`caret ${y.tone??"solid"}`,disabled:r,onClick:o(()=>g(!f),"onClick"),type:"button",children:a(G,{name:"chevr\
on-down",size:12})}),f&&!r?a("div",{"aria-label":`${v} actions`,className:"cs-gmenu",role:"menu",children:I}):null]})}o(Iv,"GameActions");function Dv({layout:e}){let t=[...e?.problems??[],...e?.warnings??
[]];return t.length?h("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(Dv,"LayoutTag");function qv({folders:e}){return e?.length?h("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(qv,"DuplicateTag");var Uv={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function Gv({game:e,job:t,deviceOp:n}){if(Ve(t))return h("span",{className:"\
cs-gst change warn",children:[a("i",{}),Nr(t)]});let r=Ra(n),i=o((s,l)=>h("span",{className:`cs-gst change ${s}`,children:[a("i",{}),l]}),"tag");return sn(n)?i("warn",r):n?.outcome==="unknown"?i("bad",
r):e.install?.update?.available?i("good",sb(e.install.update)):r?i(Uv[n.outcome]??"bad",r):null}o(Gv,"ChangeTag");function cb({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:i=null,hardwareOn:s,onInstall:l,
onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let[m,f,g]=vr(t),b=t.displayTitle||t.title,A=t.card??null,x=Ve(n)||sn(i),v=!["unbuilt","failed","romChanged"].includes(t.state),y=v&&!x,[K,w]=ab[t.state]??
(t.state==="unchecked"?[]:ab.unbuilt),k=w?Od(t,{kind:!1}):[],N=k[k.length-1];return h("article",{className:"cs-gcard",children:[a(Er,{disabled:!y,image:f,imageRef:m,pending:g,label:y?`Play ${b}`:b,note:v?
"Title screen after first play":"No build yet",onClick:o(()=>u(t.id),"onClick"),play:y,title:b}),h("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):A?.tagline?a("p",{className:"cs-gtag",title:[A.description||A.tagline,A.genres?.length?A.genres.join(" · "):null].filter(Boolean).join(`
`),children:A.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),h("div",{className:"cs-gline",title:k.join(" · "),children:[w?h("span",{className:`cs-gst ${K}`,children:[a("i",
{}),w]}):null,a("span",{children:N}),a(Gv,{deviceOp:i,game:t,job:n}),a(Dv,{layout:t.layout}),a(qv,{folders:t.duplicateId})]})]}),a(Iv,{ctx:e,game:t,image:f,busy:x,changes:r,deviceOp:i,hardwareOn:s,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}o(cb,"GameCard");var Rr=we(null),zv={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function ub(e){let t={
game:e,plan:null};Rr.set(t);let n;try{n=await Te(us,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:_e(r,"delete games")}}if(Rr.get()===t){if(n?.ok!==!0){Rr.set(null),T.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Rr.set({game:e,plan:n})}}o(ub,"askDelete");var db=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function Wv(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:zv[e.code]??"Not now"}o(Wv,"why");function pb({ctx:e}){let t=te(Rr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",i=o(async l=>{Rr.
set(null);let c=await Cr(e,us,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&T.notify({kind:"error",message:c.error})},"choose"),s=n?n.choices.map(l=>{let c=Wv(l,n);return a(U,{disabled:!!c,
onClick:o(()=>{i(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?h("span",{children:[db(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):db(l.part,
n.choices.length===1)},l.part)}):[];return a(Kt,{open:!!t,onOpenChange:o(l=>{l||Rr.set(null)},"onOpenChange"),children:t?h(St,{className:"cs-delete",children:[a(at,{children:a(lt,{children:`Delete ${r}\
?`})}),n?null:a(Ge,{quiet:!0,children:"Reading the game…"}),a(Nt,{children:[...s,a(U,{onClick:o(()=>Rr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(pb,
"DeleteDialog");var fb=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function jv(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(jv,"lastFlashedLine");function Oa({label:e,value:t,mono:n=!1}){return h("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Oa,"Fact");function Ia({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Ia,"Notes");function Fv(e){if(e.step==="finding")return a(Ge,{children:"Looking for your Chromatic…"});if(e.step==="none")return h("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Ia,{diagnostics:e.diagnostics})]});if(e.step==="choose")return h("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(U,{onClick:o(()=>{Bd(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:fb(t)},t.choice))}),a(Ia,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return h("div",{className:"cs-col",children:[h("dl",{className:"cs-flash-facts",children:[a(Oa,{label:"Version",value:t.version??"—"}),a(Oa,{label:"Device",value:fb(t.device)}),
a(Oa,{label:"ROM size",value:At(t.sizeBytes,{unit:"KB"})}),a(Oa,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:jv(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Ia,{diagnostics:e.diagnostics})]})}return h("div",{className:"cs-col",children:[a(Ge,{children:"Re\
ading the game…"}),a(Ia,{diagnostics:e.diagnostics})]})}o(Fv,"body");function Lv(e){let t=a(U,{disabled:e.step==="sending",onClick:Ta,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(U,{onClick:o(()=>{Fs(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(U,{disabled:e.step==="sendin\
g",onClick:o(()=>{eb(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(Lv,"actions");function Id({surface:e}){let t=$g(),n=!!(t&&t.surface===e);return a(Kt,{open:n,onOpenChange:o(
r=>{r||Ta()},"onOpenChange"),children:n?h(St,{className:"cs-flash",children:[a(at,{children:a(lt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),Fv(t),a(Nt,{children:Lv(t)})]}):null})}
o(Id,"FlashDialog");var Hv=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function Yv(e,t,n){let r=t.expect?.baseline??{},i=e?Br(n,e):null;return!e||Ve(i)&&i.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(Yv,"changedSince");function mb({ctx:e,jobs:t,games:n}){let r=Td(e),i=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,s=i?n.find(d=>d.id===i.game)??
null:null,l=i?Yv(s,i,t):!1;q(()=>{i&&l&&Sr(e,i.id)},[i?.id,l]);let c=o(async d=>{let u=r[i.id];if(Sr(e,i.id),d==="keep_mine"||!u)return;let p=await Cr(e,u.method,{...u.params,choice:d,expect:i.expect});
p.error&&T.notify({kind:"error",message:p.error})},"choose");return a(Kt,{open:!!(i&&!l),onOpenChange:o(d=>{!d&&i&&Sr(e,i.id)},"onOpenChange"),children:h(St,{className:"cs-dl-choice",children:[a(at,{children:a(
lt,{children:"You edited this game"})}),a(Nt,{children:Hv.map(([d,u])=>a(U,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:u},d))})]})})}o(mb,"ChoiceDia\
log");var Vv=66e4;function hb(){let[e,t]=P(""),[n,r]=P(null),[i,s]=P(null),l=W(""),c=W(0);return{link:e,change:o(p=>{l.current=p,t(p),s(m=>m&&m.link!==p.trim()?null:m)},"change"),reading:n,read:o(async()=>{
let p=l.current.trim();if(!p)return;let m=++c.current,f;r(p);try{f={link:p,answer:await Te(Np,{link:p},Vv)}}catch(g){f={link:p,error:_e(g,"read game links")}}m===c.current&&(r(null),l.current.trim()===
p&&s(f))},"read"),review:i,close:o(()=>s(null),"close")}}o(hb,"useLinkReview");function gb({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return h("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(U,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(gb,"LinkBox");function Qv(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(Qv,"blocker");var Xv=60,bb=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function Zv(e,t){return[...e].length>Xv?"Too long":t.some(n=>bb(n)===bb(e))?"Taken":null}o(Zv,"titleBlocker");var Jv=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Dd({title:e,
items:t}){return t.length?h("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Dd,"List");function _v({changes:e,plan:t}){let n=t.chats?.length??0;
return h("div",{className:"cs-dl-changes",children:[a(Dd,{items:[...e.deleted,...n?[Jv(n,"chat")]:[]],title:"Deleted"}),a(Dd,{items:e.replaced,title:"Replaced"}),a(Dd,{items:e.added,title:"Added"})]})}
o(_v,"Changes");function xb({conflict:e,mode:t,onChoose:n,onClose:r}){let[i,s]=P(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=i?.plan,[p,m]=P(()=>new Set);q(()=>m(new Set),[e]),q(()=>Eo("game\
s.removed",K=>{K?.left&&m(w=>new Set(w).add(K.id))}),[]);let f=o(()=>{s(null),r()},"close"),g=o(K=>{s(null),n(K)},"choose"),b=o(async()=>{let K={plan:null};s(K);let w;try{w=await Te(us,{action:"plan",
id:l.id})}catch(k){w={ok:!1,error:_e(k,"overwrite games")}}if(w?.ok!==!0){f(),T.notify({kind:"error",message:w?.error||"The game could not be read."});return}s(k=>k===K?{plan:w}:k)},"overwrite"),A=o(()=>[
a(at,{children:a(lt,{children:`You already have ${l.title}`})},"head"),a(Nt,{children:[a(U,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(U,{onClick:o(
()=>s({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let K=u?Qv(
u):null;return[a(at,{children:a(lt,{children:`Overwrite ${l.title}?`})},"head"),u?a(_v,{changes:d,plan:u},"changes"):a(Ge,{quiet:!0,children:"Reading the game…"},"reading"),a(Nt,{children:[a(U,{disabled:!u||
!!K,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:K??void 0,variant:"destructive",children:K?h("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:K})]}):"Overwrite"},"overwrite"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),v=o(()=>{let K=i.title.trim(),w=Zv(K,c.taken.filter(C=>!p.
has(C.id)).map(C=>C.title)),k=!!K&&!w,N=o(()=>{k&&g({choice:"rename",holder:l.id,title:K})},"submit");return[a(at,{children:a(lt,{children:"Rename"})},"head"),a(xi,{"aria-label":"Title",autoFocus:!0,onChange:o(
C=>s({title:C.target.value}),"onChange"),onFocus:o(C=>C.target.select(),"onFocus"),onKeyDown:o(C=>{C.key==="Enter"&&!C.nativeEvent?.isComposing&&(C.preventDefault(),N())},"onKeyDown"),value:i.title},"\
title"),a(Nt,{children:[a(U,{disabled:!k,onClick:N,size:"sm",title:w??void 0,variant:"default",children:w?h("span",{children:["Rename",a("em",{className:"cs-why",children:w})]}):"Rename"},"rename"),a(
U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(Kt,{open:!!(t&&d),onOpenChange:o(K=>{K||f()},"onOpenChange"),children:t&&d?a(St,{className:"cs-dl\
-conflict",children:o(()=>i===null?A():"title"in i?v():x(),"shown")()}):null})}o(xb,"ConflictDialog");var Ab=[["game","Install game"],["game+source","Install game + source"]];function yb(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(yb,"blocker");var qd=o(e=>At(e,e<1e6?{unit:"KB"}:{}),"bytes");function $v(e,t){let n=o(i=>e.modes?.[i]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
qd(n(t.mode)):null:[n("game")?qd(n("game")):null,r?`${qd(r)} with source`:null].filter(Boolean).join(", ")||null}o($v,"sizes");function ek(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let i=r.message??r.code;return t.has(i)?!1:t.add(i)})}o(ek,"findings");function wb({ctx:e,answer:t,jobs:n,games:r,onClose:i}){let[s,
l]=P(null),[c,d]=P(null),u=s?n[s.requestId]:null,p=Object.values(n).find(B=>B.kind==="install"&&B.game===t.id&&Ve(B))??null,f=(t.alreadyInstalled??[]).find(B=>B.sameSource)??null,g=f?null:t.conflict??
null,b=f?.id??g?.holder.id,A=b?r.find(B=>B.id===b):null,x=A?Br(n,A):null,v=u?.state==="failed"&&u.error?.code==="SOURCE_MOVED",y=Ve(u)||Ve(x)||!!p;q(()=>{(u?.state==="succeeded"||u?.state==="needsChoi\
ce")&&i()},[u?.state]);let K=o(async(B,M={})=>{let I={source:t.source,commit:t.commit,mode:B,title:t.title,identity:t.id,...M},S=await Cr(e,Cp,I);S.error?T.notify({kind:"error",message:S.error}):l({requestId:S.
job?.id??S.requestId,mode:B})},"install"),w=o((B,M,I,S)=>a("span",{title:I??void 0,children:a(U,{disabled:!!I||y||v,onClick:S,size:"sm",variant:B==="game"?"default":"outline",children:Ve(u)&&s?.mode===
B?Nr(u):M})},B),"button"),k=!!f&&f.ref===t.source?.ref&&f.commit===t.commit,N=f?[k?w("installed","Installed","This version is installed.",null):w(f.mode,"Update",yb(t.modes?.[f.mode]),()=>K(f.mode,{holder:f.
id}))]:Ab.map(([B,M])=>w(B,M,yb(t.modes?.[B]),()=>g?d(B):K(B))),C=k?[]:f?[f.mode]:Ab.map(([B])=>B),R=t.containsCode&&C.includes("game+source")?h("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return h("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,h("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,$v(t,f),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:ek(t).map(B=>a("li",{children:B.message},B.message??B.code))}),h("div",{className:"cs-dl-actions",children:[...N,p&&!(Ve(u)&&p.id===u.id)?h("span",{className:"cs-g\
st",children:[a("i",{}),Nr(p)]},"job"):null,R,a(U,{disabled:y,onClick:i,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(xb,{conflict:g,mode:c,onChoose:o(B=>{let M=c;d(null),K(M,{conflict:B})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(wb,"ReviewCard");async function Ud(e,t,n){let r=await Cr(e,t,n);r.error&&T.notify({kind:"error",message:r.error})}o(Ud,"changeGame");var vb=o(e=>({update:o(t=>Ud(e,Gl,{id:t.id}),"update"),goBack:o(t=>Ud(e,Kp,{id:t.id}),
"goBack"),reinstall:o(t=>Ud(e,Gl,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function tk({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(tk,"Read");function nk({job:e}){return h("article",{className:"cs-gcard",children:[a(js,{disabled:!0,game:null,label:e.title,title:e.title}),h("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:h("span",{className:"cs-gst warn",children:[a("i",{}),Nr(e)]})})]})]})}o(nk,"Installing");function rk({jobs:e,games:t}){let n=Object.
fromEntries(t.map(i=>[i.id,i.displayTitle||i.title])),r=[...t.map(i=>Br(e,i)),...Object.values(e).filter(i=>i.kind==="install")].filter(Ve).map(i=>`${n[i.game]??i.title}: ${Nr(i)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(rk,"Announcer");function kb({ctx:e,cards:t=[],games:n,jobs:r}){let i=hb(),s=i.review?.answer?.ok?i.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&Ve(c)&&c.game!==s?.id);return h("section",{"aria-label":"Downloaded",className:"cs-dl",children:[h("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(gb,{review:i})]}),a(tk,{review:i}),s?a(wb,{ctx:e,answer:s,games:n,jobs:r,onClose:i.close},`${i.review.link}:${s.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(nk,{job:c},c.id))]}):null,a(mb,{ctx:e,games:n,jobs:r}),a(rk,{games:n,jobs:r})]})}o(kb,"Downloaded");function ok({hardwareOn:e,onSetUpDevice:t}){return e?h("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):h("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(U,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(ok,"DeviceStrip");function Eb({ctx:e,game:t,hardwareOn:n,label:r="Install"}){let{ops:i}=Sd([t]),s=Pa(t,{hardwareOn:n,busy:Ve(t.job)||sn(i[t.id]??t.deviceOp)});return[a(Go,{
disabled:!!s,icon:"desktop-download",run:o(()=>Fs(t,"bar"),"run"),title:s??void 0,variant:"outline",children:r},"install"),a(Id,{surface:"bar"},"dialog")]}o(Eb,"InstallButton");function sk({hardwareOn:e,
onSetUpDevice:t}){return e?h("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):h("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}o(sk,"DeviceChip");function ik({games:e,ops:t}){let n=e.map(r=>[r,Ra(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,i])=>`${r.displayTitle||r.title}: ${i}`).join(". ")})}o(ik,"FlashAnnouncer");function ak({onNewGame:e}){return h("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:h("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(G,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),h("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}o(ak,"NewGameCard");function lk({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:i,hardwareOn:s,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:u}){
let p=t.data?.games,m=a(_g,{ctx:e,path:t.data?.gamesDir},"folder"),f=vb(e),g=h(U,{onClick:c,size:"sm",variant:"default",children:[a(G,{name:"add",size:14}),"New game"]}),b=[a(Id,{surface:"shelf"},"fla\
sh"),a(pb,{ctx:e},"delete"),a(ik,{games:p??[],ops:r.ops},"announce")],A=o(y=>a(cb,{ctx:e,game:y,job:Br(n,y),changes:f,deviceOp:r.ops[y.id]??y.deviceOp??null,hardwareOn:s,onCheck:r.check,onDelete:ub,onInstall:o(
K=>Fs(K,"shelf"),"onInstall"),onMakeCover:u,onPlay:l},y.id),"card"),x=a(kb,{ctx:e,cards:(p??[]).filter(y=>y.section==="downloaded").map(A),games:p??[],jobs:n},"downloaded"),v=i?a(et,{children:i}):null;
return i&&!p?.length?[a(ga,{title:"Your games"},"head"),h("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:v}),a("div",{children:g})]},"err")]:p?p.length?
[a(ga,{title:"Your games",children:[a(sk,{hardwareOn:s,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),v?a("div",{role:"alert",children:v},"err"):null,h("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),h("div",{className:"cs-shelf",children:[...p.filter(y=>y.section!=="downloaded").map(A),
a(ak,{onNewGame:c},"new")]})]},"mine"),x,m,...b]:[a(ok,{hardwareOn:s,onSetUpDevice:d},"dev"),h("div",{className:"cs-empty",children:[h("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(et,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(U,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),m]}),a(Jg,{})]},"e\
mpty"),x,...b]:[a(ga,{title:"Your games"},"head"),a(Ge,{quiet:!0,children:"Reading your games…"},"wait")]}o(lk,"GamesPage");function Kb({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=rb(e.ctx,e.viaProfile,e.games.data?.games),i=Sd(e.games.data?.games);return ob(e.viaProfile),a(lk,{ctx:e.ctx,games:e.games,jobs:r,device:i,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(s=>{On("games.coverRequested",{game:s,prompt:lb}),e.go("build",s.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(Kb,"Games");var Sb=`
/* games: the Downloaded section (install/) */
.cs-dl { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.cs-dl-head { align-items: center; display: flex; flex-wrap: wrap; gap: 10px 18px; }
.cs-dl-title { font: 700 13px/1 ${$}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
.cs-dl-link { align-items: center; display: flex; flex: 1 1 320px; gap: 8px; max-width: 560px; min-width: 0; }
.cs-dl-link input { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 6px; color: var(--ui-text-primary); flex: 1; font: 12.5px ${$}; height: 30px; min-w\
idth: 0; padding: 0 10px; }
.cs-dl-link input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-dl-review { align-items: start; background: var(--ui-bg-quaternary); border-radius: 8px; display: grid; gap: 16px; grid-template-columns: auto minmax(0, 1fr); max-width: 720px; padding: 14px; }
.cs-dl-review .cover { height: 144px; image-rendering: pixelated; width: 160px; }
.cs-dl-review h3 { font: 700 20px/1 ${gn}; letter-spacing: .03em; margin: 0; text-transform: uppercase; }
.cs-dl-meta { color: var(--ui-text-tertiary); font: 11.5px ${$}; margin: 0; }
.cs-dl-findings { color: var(--ui-text-secondary); display: flex; flex-direction: column; font-size: 12px; gap: 4px; margin: 0; padding-left: 16px; }
.cs-dl-findings:empty { display: none; }
.cs-dl-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px 10px; margin-top: 4px; }
.cs-gline .cs-gst.change { line-height: 1.3; white-space: normal; }
.cs-gline .cs-gst.change i { flex: none; }
.cs-dl .cs-sr { clip: rect(0 0 0 0); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
.cs-dl-conflict .cs-why { font-size: 11px; font-style: normal; margin-left: 8px; opacity: .8; }
.cs-dl-changes { display: flex; flex-direction: column; gap: 12px; max-height: 50vh; overflow-y: auto; }
.cs-dl-changes h4 { font: 700 11px/1 ${$}; letter-spacing: .08em; margin: 0 0 6px; text-transform: uppercase; }
.cs-dl-changes ul { color: var(--ui-text-secondary); display: flex; flex-direction: column; font: 12px ${$}; gap: 2px; margin: 0; overflow-wrap: anywhere; padding-left: 16px; }
@container (max-width: 520px) { .cs-dl-review { grid-template-columns: 1fr; } }
`;var Nb={id:"games",label:"Games",Page:Kb,css:[Yg,Sb,Vg],register:nb,listens:{"games.removed":Qg},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[Eb]}};function Cb({game:e}){let[t,n]=vr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(G,{name:e?"game":"sparkle",size:12})})}o(Cb,"SwitcherThumb");function Bb(e,t,n,r){let i=o((s,l)=>s?.waiting?"Needs your answer":s?.busy?`${re} is working…`:s?.unread?"New reply":l,"s\
ub");return[...t.map(s=>{let l=n[s.storedId]??null;return{key:`pending:${s.storedId}`,title:s.name||"New game",sub:i(l,"Setting up…"),state:l,game:null,pending:s,stored:s.storedId}}),...e.filter(s=>s.
buildSession||s.id===r).map(s=>{let l=s.buildSession?n[s.buildSession]??null:null,c=!!s.buildSession&&s.session?.thisProfile!==!1;return{key:s.id,title:s.title,sub:s.buildSession?i(l,(oo[s.state]??oo.
unbuilt)[1]):"New editing chat",state:l,game:s,stored:c?s.buildSession:null}})]}o(Bb,"switcherEntries");var Gd=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${re} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),ck=o(e=>(oo[e.state]??oo.unbuilt)[1],"libraryWhen");function Rb({
entries:e,library:t,selected:n,title:r,onSelect:i,onOpenChat:s,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=o(()=>{},"onRequestSeen")}){let[p,m]=P(!1),[f,g]=P("menu");q(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[b,A]=P(""),[x,v]=P(null),y=W(null),K=W(null),w=e.filter(L=>L.key!==n),k=w.filter(L=>L.state?.waiting).length,N=w.filter(L=>L.state?.busy&&!L.
state?.waiting).length,C=w.some(L=>L.state?.unread),R=b.trim().toLowerCase(),B=R?t.filter(L=>L.title.toLowerCase().includes(R)):t,M=o(()=>{m(!1),g("menu"),A(""),v(null)},"close");q(()=>{if(!p)return;let L=o(
()=>[...y.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),pe=o(Q=>{y.current&&!y.current.contains(Q.target)?M():x&&!Q.target.closest?.(".cs-b-ctx")&&
v(null)},"away"),Y=o(Q=>{if(Q.key==="Escape")Q.preventDefault(),x?v(null):f==="library"?(g("menu"),A("")):(M(),y.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Q.key==="ArrowDown"||Q.key==="\
ArrowUp"){let fe=L(),ye=fe.indexOf(document.activeElement);Q.preventDefault(),fe[(ye+(Q.key==="ArrowDown"?1:-1)+fe.length)%fe.length]?.focus?.()}},"key");return document.addEventListener("mousedown",pe),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",pe),window.removeEventListener("keydown",Y)}},[p,f,!!x]),q(()=>{if(p)if(x)y.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(f==="library")y.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let L=[...y.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(L.find(pe=>pe.
getAttribute("aria-current")==="true")??L[0])?.focus?.()}},[p,f,x?.key]);let I=o(L=>{M(),i(L)},"pick"),S=o((L,pe,Y)=>{if(!L.stored)return;let Q=K.current?.getBoundingClientRect?.();v({key:L.key,x:Q?pe-
Q.left:16,y:Q?Y-Q.top:16})},"openMenuAt"),E=x?e.find(L=>L.key===x.key):null,O=E?h("div",{"aria-label":`${E.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
h("button",{onClick:o(()=>{M(),s(E.stored)},"onClick"),role:"menuitem",type:"button",children:[a(G,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),h("button",{className:"danger",disabled:!!E.
state?.busy,onClick:o(()=>{M(),E.pending?c(E.pending):l(E.game)},"onClick"),role:"menuitem",title:E.state?.busy?`Wait for ${re} to finish first`:void 0,type:"button",children:[a(G,{name:"close",size:12}),
E.pending?"Discard":"Stop editing"]})]}):null,z=e.filter(L=>L.game).map(L=>L.title),F=z.length?z.length===1?`${z[0]} is already open above.`:z.length===2?`${z[0]} and ${z[1]} are already open above.`:
`${z.length} games you’re editing are already open above.`:null,V=[h("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>I("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(G,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?h("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(G,{name:"edit",size:12})}),h("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(G,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((L,pe)=>h("button",{"aria-current":n===L.key?"true":void 0,className:`cs-b-game${L.
state?.waiting?" wait":""}`,onClick:o(()=>I(L.key),"onClick"),onContextMenu:o(Y=>{L.stored&&(Y.preventDefault(),S(L,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:o(Y=>{if(L.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let Q=Y.currentTarget.getBoundingClientRect();S(L,Q.left+40,Q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Cb,{game:L.game}),
h("span",{className:"nm",children:[a("b",{children:L.title}),a("small",{children:L.sub})]}),Gd(L.state),pe<9?h("span",{className:"cs-b-sw-key",children:["Ctrl ",pe+1]}):null]},L.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],ee=[h("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),A("")},"onClic\
k"),type:"button",children:[a(G,{name:"chevron-left",size:13}),"Edit a game"]},"back"),h("label",{className:"cs-b-sw-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search your\
 games",onChange:o(L=>A(L.target.value),"onChange"),onKeyDown:o(L=>{L.key==="Enter"&&B[0]&&(L.preventDefault(),I(B[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{
className:"cs-b-sw-list",children:B.map(L=>h("button",{className:"cs-b-game",onClick:o(()=>I(L.id),"onClick"),role:"menuitem",type:"button",children:[a(Cb,{game:L}),h("span",{className:"nm",children:[
a("b",{children:L.title}),a("small",{children:ck(L)})]}),a("span",{className:"go",children:"Start editing"})]},L.id))},"shelf"),B.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:R?"No g\
ame by that name.":"Every game is already open above."},"none"),F?a("p",{className:"cs-b-sw-foot",children:F},"foot"):null];return h("div",{className:"cs-b-swwrap",ref:y,children:[h("button",{"aria-ex\
panded":p,"aria-haspopup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:o(()=>p?M():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),
a(G,{name:"chevron-down",size:14})]}),k?a("button",{className:"cs-b-needs",onClick:o(()=>m(!0),"onClick"),title:w.filter(L=>L.state?.waiting).map(L=>L.title).join(", "),type:"button",children:`${k} ne\
eds you`}):N?h("span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):C?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?h("div",
{"aria-label":f==="library"?"Edit a game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:K,role:"menu",children:[...f==="library"?ee:V,O]}):null]})}o(Rb,"BuildSwitcher");var zd=126,Mb=560;function dk(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,i)=>({entry:r,index:i})).sort((r,i)=>t(r.entry)-
t(i.entry)||n(i.entry)-n(r.entry)||r.index-i.index).map(r=>r.entry)}o(dk,"shelfOrder");function uk(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(uk,"labelNote");function pk(e,t,n){let r=Math.max(1,Math.floor((e+26)/zd));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(pk,"shelfFit");function Pb({entries:e,others:t,onSelect:n,onAll:r}){let i=W(
null),[s,l]=P({width:5*zd,height:Mb});q(()=>{let p=i.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=o(()=>l({width:Math.min(p.clientWidth-48,8*zd),height:p.clientHeight}),
"measure"),f=new ResizeObserver(m);return f.observe(p),m(),()=>f.disconnect()},[]);let c=dk(e);if(!c.length||s.height<Mb)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:i});let d=c.slice(
0,pk(s.width,c.length,t.length>0)),u=c.length-d.length+t.length;return h("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:i,children:[...d.map(p=>h("div",{className:`cs-b-\
shelf-cart${p.state?.waiting?" wait":""}`,children:[a(js,{game:p.game,label:`${p.title}, ${p.sub}`,note:uk(p.game),onClick:o(()=>n(p.key),"onClick"),title:p.title}),h("span",{className:"cap",children:[
a("b",{title:p.title,children:p.title}),h("small",{children:[Gd(p.state),p.sub]})]})]},p.key)),u?h("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"\
cs-b-shelf-more",onClick:o(()=>r(c.length>d.length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),h("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.
length?"With your library":"Being worked on"})]})]},"all"):null]})}o(Pb,"CartShelf");var Hs=o(e=>e?.code===-32601,"buildStatusUnsupported");async function Ys(e,t){let n=await e(Ep,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read \
the game build.")}o(Ys,"readGameBuildStatus");async function Tb(e){try{return await Ys(Rt,e)}catch(r){if(!Hs(r))throw r}let t=await jr();if(Array.isArray(t.unavailable)&&t.unavailable.includes(e))throw new Error(
"Could not read the game build.");return{ok:!0,game:t.games.find(r=>r?.id===e)??null,device:t.device}}o(Tb,"readSideBuildStatus");function Ob(e,t,n){let[r]=P(()=>{if(t!==null)return t;try{return e.storage.get("buildSelected","new")||"new"}catch{return"new"}}),i=t??r;return q(()=>{if(t===null){n(i);return}try{e.storage.set("build\
Selected",t)}catch{}},[e,n,i,t]),i}o(Ob,"useBuildSelection");function Ib(e,t){let n=Array.isArray(t),r=ge({queryKey:[j,"buildSelectionStatus",e],queryFn:o(()=>Ys(Rt,e),"queryFn"),enabled:!!e&&!n,retry:!1});
if(!e)return{removed:!1,error:null};let i=n?!t.includes(e):r.data?.code==="NO_GAME"&&!r.isError&&!r.isFetching,s=n||r.isError||!!r.data&&!r.isFetching;return{removed:i,error:s&&!i?"Could not read the \
selected game.":null}}o(Ib,"useMissingBuildGame");function Db({ctx:e,games:t,selection:n,onSelect:r,pendingGames:i,localPending:s,changePending:l,loaded:c,libraryError:d,unavailable:u,onLibraryChanged:p,playerVisit:m,backendReady:f=!0,updating:g=!1}){
let b=te(Ne),A=te(Co),[x,v]=Fm(e),y=te(fr),[K,w]=P({bound:{},released:{}}),k=Ob(e,n,r),N=ae(()=>t.map(J=>{let ue=J.session&&K.released[J.id]!==J.session.storedId?J.session:null,Re=K.bound[J.id],Be=ue?.
storedId,_=(!Be||Be===Re?.replaces?Re?.stored:null)??Be??null;return{...J,session:ue,title:J.displayTitle||J.title,buildSession:_}}),[t,K.bound,K.released]),C=ae(()=>[...Array.isArray(i)?i:[],...s.filter(
J=>!(i??[]).some(ue=>ue.storedId===J.storedId))].filter(J=>!N.some(ue=>ue.buildSession===J.storedId)),[i,s,N]),R=k.startsWith("pending:")?k.slice(8):null,B=R?N.find(J=>J.buildSession===R):null;q(()=>{
B&&r(B.id)},[B?.id]),q(()=>{C.some(J=>b[J.storedId]?.busy===!1)&&p()},[C.map(J=>b[J.storedId]?.busy).join(",")]);let M=B??N.find(J=>J.id===k)??null,I=C.find(J=>J.storedId===R)??null,S=k!=="new"&&!M&&!I,
E=Ib(c&&S&&!R?k:null,u),O=c&&S&&(R?!b[R]?.busy:E.removed),D=S&&(!c||!R);q(()=>{O&&xe("new")},[O,k]),q(()=>(Hi.set(M?.id??null),()=>Hi.set(null)),[M?.id]);let z=!!(M?.session&&M.session.thisProfile===!1),
F=z?null:M?.buildSession??I?.storedId??null,V=F?b[F]:null,[ee,L]=P({}),pe=M&&F&&ee[M.id]===F?F:null,Y=!!(M&&!z&&(!F||pe));q(()=>{L(J=>{let ue=Object.entries(J).filter(([Re,Be])=>N.some(_=>_.id===Re&&_.
buildSession===Be));return ue.length===Object.keys(J).length?J:Object.fromEntries(ue)})},[N]);let[Q,fe,ye]=th(e,k==="new"||Y),ne=y.has(M?.id);q(()=>{F&&V?.runtime&&Bf(F,V.runtime),!(!F||V?.runtime||V?.
opening||V?.failure||V?.deleted)&&(M?.session?.storedId===F&&M.session.exists===!1?Se(F,J=>J.missing?J:{...J,missing:!0}):$i(F,M?.id))},[F,V?.runtime]),q(()=>{F&&V&&!V.busy&&(V.lastCompleteAt??0)>(V.seenAt??
0)&&Se(F,J=>({...J,seenAt:Date.now()}))},[F,V?.lastCompleteAt,V?.busy]);let{onClosePlayer:Z,onFrame:X,onPlay:ce,playerOpen:he}=Vh(m,M,V,!D&&!z),xe=o(J=>{f&&m.choose(J===k?null:()=>r(J))},"select"),se=o(
()=>xt()?(T.notify({kind:"warning",message:nn}),!0):!1,"refuseWhileUpdating"),De=o(async({idea:J,name:ue,plan:Re})=>{if(se())return!1;let Be=null;try{Be=await gc(ue.trim()||"New game",Q);let _=await eo(
{action:"start",stored:Be,name:ue.trim()||null,plan:Re}),be=await gd(Be,_?.pending?.createdAt),Et=_?J.trim():Og({idea:J,name:ue,plan:Re});if(!await Vr(Be,Et,J.trim(),[],{mustLand:!0}))return eo({action:"\
cancel",stored:Be}).catch(()=>{}),xt()||T.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Je={storedId:Be,name:ue.trim()||null,createdAt:Date.
now()/1e3};return l(Fe=>[...Fe,Je]),m.accept(be),r(`pending:${Be}`),p(),!0}catch(_){return T.notify({kind:"error",message:`Could not start the conversation: ${le(_).message}`}),Be&&eo({action:"cancel",
stored:Be}).catch(()=>{}),!1}},"startGame"),ie=o(async J=>{try{await eo({action:"cancel",stored:J.storedId})}catch(ue){T.notify({kind:"error",message:`Could not discard it: ${le(ue).message}`});return}
l(ue=>ue.filter(Re=>Re.storedId!==J.storedId)),xe("new"),p()},"discard"),de=Y?null:F,Ee=de?V:null,pt=Ee?.items??null,Pe=K.bound[M?.id],We=Pe&&Pe.stored===F?Pe.replaces??M.id:F??M?.id??"",[un,ft]=P(null),
[Dr,Jt]=P(null),Ut=W(null);Ee?.busy||(Ut.current=pt);let Nn=ae(()=>aa(Fn(Ut.current??[])),[Ut.current]),Qe=o(async(J,ue=[],Re=J,Be)=>{if(se())return!1;let _=m.state.get().capture();if(!Y)return _&&await _,
F?Vr(F,J,Re,ue,Be):!1;let{id:be,title:Et,projectRoot:Je}=M;if(fr.get().has(be))return!1;fr.set(new Set([...fr.get(),be]));try{let Fe=await gc(Et,Q);if(se())return!1;let[Rn]=await Promise.all([eo({action:"\
bind",game:be,stored:Fe,...pe?{replace:pe}:{}}),_]);return w(go=>({...go,bound:{...go.bound,[be]:{stored:Fe,replaces:F}}})),p(),await Vr(Fe,Rn?J:`Work on my existing hermretro game "${Et}" at ${Je} (s\
elect that project first). ${J}`,Re,ue,Be)}catch(Fe){return T.notify({kind:"error",message:`Could not start the conversation: ${le(Fe).message}`}),!1}finally{fr.set(new Set([...fr.get()].filter(Fe=>Fe!==
be)))}},"send"),ot=o(()=>{M&&F&&V?.missing&&!fr.get().has(M.id)&&L(J=>({...J,[M.id]:F}))},"startOver"),Le=o(async J=>{let ue=J?.buildSession;if(ue){try{await eo({action:"unbind",game:J.id,stored:ue})}catch(Re){
T.notify({kind:"error",message:`Could not stop editing ${J.title}: ${le(Re).message}`});return}qe("session.set_hidden",{session_id:ue,hidden:!1}).catch(Re=>console.warn("[hermretro] could not show the\
 old conversation in the sidebar:",le(Re).message)),w(Re=>{let Be={...Re.bound};return delete Be[J.id],{...Re,bound:Be,released:{...Re.released,[J.id]:ue}}}),k===J.id&&xe("new"),p()}},"stopEditing"),Gt=W(
{key:"",value:{}}),zt=ae(()=>{let J={};for(let[Re,Be]of Object.entries(b))J[Re]={busy:!!Be?.busy,waiting:!!Be?.items?.some(_=>(_.kind==="clarify"||_.kind==="approval")&&!_.answered),unread:Re!==F&&(Be?.
lastCompleteAt??0)>(Be?.seenAt??0)};let ue=JSON.stringify(J);return ue!==Gt.current.key&&(Gt.current={key:ue,value:J}),Gt.current.value},[b,F]),qr=M?.title??I?.name??(D?"Build":"New game"),nr=ae(()=>Bb(
N,C,zt,k),[N,C,zt,k]),_t=ae(()=>N.filter(J=>!J.buildSession&&J.id!==k),[N,k]);q(()=>{if(!f)return;let J=o(ue=>{if(!(ue.ctrlKey||ue.metaKey)||ue.altKey||ue.shiftKey||!/^[1-9]$/.test(ue.key))return;let Re=nr[Number(
ue.key)-1];Re&&(ue.preventDefault(),xe(Re.key))},"onKey");return window.addEventListener("keydown",J),()=>window.removeEventListener("keydown",J)},[nr,f]);let rr=a(Rb,{entries:nr,library:_t,onRequestSeen:o(
()=>Jt(null),"onRequestSeen"),request:Dr,onDiscard:o(J=>ie(J),"onDiscard"),onOpenChat:xn,onSelect:xe,onStop:Le,selected:k,title:qr}),or=k==="new"?a("header",{className:"cs-b-head",children:rr}):h("hea\
der",{className:"cs-b-head",children:[rr,a(Ig,{builds:Nn,chat:Ee,game:M}),a("span",{className:"cs-grow"}),M&&!z?a(Dg,{builds:Nn,busy:!!(Ee?.busy||Ee?.opening||Ee?.missing||Ee?.failure||ne||g),game:M,stored:de,
onRestore:o((J,ue,Re)=>!se()&&qg(M.id,J,ue,Re,(Be,_)=>Qe(Be,[],_,{mustLand:!0}),p),"onRestore"),onShow:o(J=>ft({key:J,stored:de}),"onShow")},M.id):null,I&&!Ee?.busy?a(U,{onClick:o(()=>{ie(I)},"onClick"),
size:"sm",variant:"ghost",children:"Discard"}):null]}),sr=Ee?.busy?Ee.items?.find(J=>(J.kind==="clarify"||J.kind==="approval")&&!J.answered)??null:null,kt=a("div",{className:"cs-b-hello",children:h("d\
iv",{className:"cs-col",children:[a("p",{className:"cs-small",children:V?.opening?"Opening the conversation…":`Tell ${re} what to make or change in ${qr}.`}),V?.opening?a("div",{className:"cs-b-skel",
children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),He=d||E.error,Tt=He?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:He},"library-error"):null,Wt;D?Wt=He?null:a("d\
iv",{className:"cs-b-empty",children:a(Ge,{quiet:!0,children:"Reading your games…"})}):z?Wt=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is\
 in the ${M.session.profileName?`“${M.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):Ee?.missing?Wt=h("div",{className:"cs-b-empty",children:[
a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),M?a(U,{disabled:ne,onClick:ot,size:"sm",children:"Start a new conversation"}):null]}):
Ee?.failure?Wt=h("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${Ee.failure}`}),a(U,{onClick:o(()=>{vs(de)},"onClick"),size:"sm",variant:"\
outline",children:"Try again"})]}):!Ee?.items?.length&&!Ee?.busy?Wt=a("div",{className:"cs-b-tx",children:h("div",{className:"cs-b-col",children:[kt,(he||kr(M))&&!V?.opening?a("div",{className:"cs-b-h\
er",children:he?a(Ho,{ctx:e,game:M,note:null,onClose:Z,onFrame:X,stored:de},`player:${M.id}`):a(_r,{game:M,onPlay:ce,state:"ready"})}):null]})}):Wt=a(Mg,{chat:Ee,ctx:e,empty:kt,game:M,onClosePlayer:Z,
onFrame:X,onPlay:ce,onSend:o((J,ue,Re)=>{Qe(J,Re??[],ue??J)},"onSend"),focusTurn:un?.stored===de?un:null,onFocusHandled:ft,playerOpen:he,stored:de},de??"none");let Cn=k==="new"?h("div",{className:"cs-\
b-chat cs-b-attract",children:[a(Zo,{id:"platformer"},"level"),or,Tt,a(Fg,{onStart:De,updating:g,picker:a(cd,{ctx:e,onPick:fe,options:ye,pick:Q,up:!1})},"new"),a(Pb,{entries:nr,onAll:o(J=>Jt(ue=>({view:J,
seq:(ue?.seq??0)+1})),"onAll"),onSelect:xe,others:_t},"shelf")]}):h("div",{className:"cs-b-chat",children:[or,Tt,Wt,!D&&a(rm,{busy:!!Ee?.busy,game:M,fresh:Y,disabled:!!(!f||g||ne||z||Ee?.opening||Ee?.
missing||Ee?.failure||!Y&&!Ee?.runtime),onSend:Qe,onStop:o(()=>{bc(de)},"onStop"),picker:z||Ee?.missing?null:Y?a(cd,{ctx:e,disabled:ne||g,onPick:fe,options:ye,pick:Q}):de?a(eh,{chat:Ee,ctx:e,disabled:!Ee?.
runtime,stored:de}):null,placeholder:g?"hermretro is updating. You can send again in a moment.":ne?"Starting the conversation…":Ee?.busy?`Reply to ${re}…`:`Tell ${re} what to change in ${qr}…`,status:Ee?
a(Qh,{chat:{...Ee,stored:de},onStop:o(()=>{bc(de)},"onStop")}):null,ask:sr&&de?a(Ng,{item:sr,stored:de},sr.requestId??"prompt"):null,stored:de},`composer:${We}`)]}),Bn=k!=="new"&&Ee&&A?.stored===de?a(
Zm,{chat:Ee,onWidth:v,picked:A,stored:de,width:x},`helper:${de}:${A.key}`):null;return a(It.Provider,{value:Xh(M,Ee?.items??[]),children:h("div",{className:"cs-b","data-helper":Bn?"true":void 0,style:Bn?
Lm(x):void 0,children:[Cn,Bn]})})}o(Db,"BuildPage");async function fk(e){if(xt())throw new Error(nn);let{data:t}=await Bt(Ei,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(fk,"createStudioProf\
ile");var Wd=null;function jd(e){return Wd??=fk(e).finally(()=>{Wd=null}),Wd}o(jd,"createStudioProfileOnce");var qa=[j,"install"],Vs="installStartPending",qb="start_admitted",mk=6e4,hk=new Set(["idle","running","done","failed","cancelled","interrupted"]),ln="The install status could not be confirmed.",gk="Th\
e game tools are being installed.";function _o(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&hk.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r||e.legacy_progress===!0&&!Object.hasOwn(n,"run_id"))}o(_o,"confirmedInstall");function an(e){return e.storage.get(Vs,null)}o(an,"pendingSt\
art");function Gb(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Gb,"validAdmission");function Mr(e,t){return typeof e=="number"?e===t:Gb(e)&&e.boot_id===
t?.boot_id&&e.deadline===t?.deadline}o(Mr,"sameAdmission");function Fd(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(Fd,"installBusy");async function Ub(e,t,n=!1){
let r;try{let s={action:"status"};t&&(s.admission=t.admission),n&&(s.retire_legacy=!0);let{data:l}=await Bt(Pn,s,3e4);if(_o(l))return l;r=l}catch(s){let{message:l,notLoaded:c}=le(s);r={error:l,unsupported:c}}
let i=e.getQueryData(qa);return{...i,...r,ok:!1,install:i?.install,legacy_progress:i?.legacy_progress,code:r?.code,expired_admission:void 0,unsupported:!!r?.unsupported,error:r?.error||ln}}o(Ub,"fetch\
Install");function Da(e,t){return e&&t?.ok===!0&&Mr(e.admission,t.expired_admission)}o(Da,"expired");function Ld({ctx:e,enabled:t,polling:n}){let r=Oe(),i=W(!1),[s,l]=P(null),c=an(e),d=ge({queryKey:qa,
queryFn:o(()=>Ub(r,an(e)),"queryFn"),enabled:t,refetchInterval:t?K=>{let w=K?.state?K.state.data:K;return an(e)||w?.ok===!1||Fd(w)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&_o(d.data),p=Fd(
d.data),m=!d.isError&&d.data?.code==="BROKER_LEGACY"&&!p,f=c&&!Da(c,d.data),g=s===!0||!!f&&Mr(s,c.admission),b=d.isError?le(d.error).message:d.data?.error,A=f&&(c.error||ln)||!u&&(b||d.data&&ln)||null,
x=!f&&!p&&(u||m);return q(()=>{Da(c,d.data)&&Mr(c.admission,an(e)?.admission)&&e.storage.set(Vs,null)},[e,c,d.data]),{...d,busy:p,canStart:x,start:o(async()=>{if(!t||!x||i.current||an(e)||xt())return null;
i.current=!0,l(!0);let K=null;try{let{data:w}=await Bt(Pn,{action:"prepare_start"},3e4);if(w?.ok!==!0||!Gb(w.admission))return{ok:!1,error:w?.error||ln};if(an(e)||xt())return null;if(e.storage.set(Vs,
{admission:w.admission}),!Mr(w.admission,an(e)?.admission))return{ok:!1,error:ln};K=w.admission}catch(w){return{ok:!1,error:le(w).message||ln}}finally{i.current=!1,l(K)}try{let w;try{w=(await Bt(Pn,{action:qb,
admission:K},mk)).data}catch(C){w={error:le(C).message}}let k=Mr(K,w?.admission)&&_o(w,!0),N=w?.ok===!1&&(Mr(K,w.admission)&&typeof w.code=="string"&&!!w.code&&w.code!=="UNAVAILABLE"||w.error===`Unkno\
wn action '${qb}'.`);if(!Mr(K,an(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:qa}),!Mr(K,an(e)?.admission))return null;r.setQueryData(qa,w)}if(k||N)e.storage.set(Vs,null);else{let C=w?.
error||ln;e.storage.set(Vs,{admission:K,error:C}),w={...w,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),w}finally{l(w=>w===K?null:w)}},"start"),starting:g,unavailable:A,confirmIdle:o(async()=>{
let K=an(e),w=await Ub(r,K,!0),k=an(e);return i.current||Fd(w)?gk:K&&!Da(K,w)||k&&!Da(k,w)?k?.error||K?.error||ln:_o(w)?null:w.error},"confirmIdle"),updateBlock:m&&!f?null:A||(u?null:ln)}}o(Ld,"useIns\
tall");function bk(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(bk,"nodeState");var zb=["firmware","devmode","devicecli","hardware"],xk=["profile","toolchain",...zb],Ak={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Ua={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Qs(e){let[t,n]=P(()=>{try{return{...e.storage.get("setup",{})??{}}}catch{return{}}});return[t,o(i=>n(s=>{let l={...s,...i};try{e.storage.set("setup",l)}catch{}return l}),
"update")]}o(Qs,"useSetupMemory");function Wb(e,t){let n=t.data,r=e.engine??{};return t.isError||n&&!n.ok?"error":n?(n.missing_required??[]).length||!r.present||r.verified===!1?"todo":"done":"checking"}o(Wb,"toolchainState");function Xs({
backend:e,status:t,doctor:n,memory:r}){let i=e==="ok"?t.data:null,s=i?.deps?.device_cli,l={profile:i?!i.profile||i.profile.is_studio&&i.profile.studio?.claude_login?.signed_in!==!1?"done":"todo":"wait\
ing",toolchain:i?bk(i.node).ok?Wb(i,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:s?s.state==="installed"||s.state==="bundled"?"done":s.state===
"unsupported"?"blocked":"todo":"waiting",hardware:i?i.hardware_enabled?"done":"todo":"waiting"};return xk.map(c=>{let d=zb.includes(c),u=d&&r.hardwareSkipped&&l[c]!=="done"?"skipped":l[c];return{id:c,
title:Ak[c],hardware:d,manual:c in Ua,state:u,complete:u==="done"||u==="skipped"}})}o(Xs,"computeSteps");var Hd={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Develo\
per Mode",devicecli:"Device software",hardware:"Hardware tools"};var jb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Fb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Ga=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Pr="update",cn="updatePending",yk=3e5;function Zt(e,t,n,r){return e.route?T.requestProfile(
e.route,t,n,r):T.request(t,n,r)}o(Zt,"requestOn");async function Yd(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=T.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof T.profileRoutes!="function"||typeof T.requestProfile!="function")return null;let i=(await T.profileRoutes().catch(()=>[])??[]).find(s=>ze(s)===t);return i?{route:i,profile:t}:
null}o(Yd,"installTarget");async function za(e=!1){let t=Me(),n=gt();if(n)return{route:n.route,profile:Ke,owner:t};if(typeof T.profileRoutes!="function"||typeof T.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let i=(await T.profileRoutes()??[]).find(s=>ze(s)===Ke&&(s.connectionId??"local")===(t.connectionId??"local"));if(i)return{route:i,
profile:Ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(za,"studioReloadTarget");var wk=new Set(["starting","working","waiting","streaming"]);async function dn(e){
if(!e)return[];let t=await Zt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>wk.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(dn,"busyChats");function $o(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o($o,"busySentence");function Lb(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===j||n?.key===j)??null}o(Lb,"pluginRow");async function Wa(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Wa,"refreshDesktopHalf");async function vk(e){if(e.owner&&e.owner!==Me())return!1;let t=e.route;if(!t?.connectionId){let i=e.owner;if(!i||typeof T.profileRoutes!="function")return!1;
let s=ze(t)??e.profile??i.profile;if(t=(await T.profileRoutes())?.find(c=>c.connectionId===(i.connectionId??"local")&&ze(c)===s),!t||i!==Me())return!1}let n=o(i=>T.requestProfile(t,"plugins.manage",{action:"\
toggle",name:j,enable:i},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let i=0;i<2&&!r?.ok;i+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(vk,"reloadStudio");async function Hb({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i=o(()=>{},"onWaiting"),
waitMs:s=2e3,checkTries:l=5}){if(e&&t.profile===Ke&&e.profile!==Ke){let d=await r();if(d)return{ok:!1,error:d};let u;try{u=await Zt(e,Ei,{},24e4)}catch(p){u={ok:!1,error:String(p?.message??p)}}if(!u?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??"no answer"})`}}for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;u&&i(u),await new Promise(p=>globalThis.setTimeout(p,s))}i(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await vk(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Hb,"loadIntoStudio");async function ja({install:e,studio:t,options:n={},resume:r=!1,busy:i=o(async()=>[],"busy"),
confirmInstallIdle:s,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:u=o(()=>{},"refused"),remember:p=o(()=>{},"remember"),waitMs:m=2e3,checkTries:f=5}){
let g;try{g=await i()}catch(y){return{kind:"failed",error:`Could not check whether a game is being built (${String(y?.message??y)})`}}if(g.length)return{kind:"busy",chats:g};let b=await s();if(b)return{
kind:"failed",error:b};l(0),d();let A=o(y=>(r||u(),y),"refuse"),x;try{x=await Zt(e,"plugins.manage",{action:"update",name:j,...n},yk)}catch(y){let K=String(y?.message??y??"The update did not finish.");
return typeof y?.code=="number"?A({kind:"failed",error:K}):{kind:"partial",error:`Hermes's answer was lost (${K}), so the update may not have finished`}}if(x?.scan_blocked){let y=Array.isArray(x.scan_findings)?
x.scan_findings:[];return A(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:y,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return A(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return A({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return A({kind:"current"});let v=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let y=await Hb({install:e,studio:t,busy:i,confirmInstallIdle:s,onWaiting:c,waitMs:m,checkTries:f});if(!y.ok)return{kind:"partial",error:y.error};v=!y.reloaded||v}return l(
2),p({result:"updated",restart:v,at:Date.now()}),{kind:"updated",restart:v,pageRefreshed:await Wa()}}o(ja,"runUpdate");async function Fa({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:i=o(()=>{},"loadedNow"),onWaiting:s,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Could not check whether a game is being built (${String(p?.message??p)}\
)`}}if(d.length)return{kind:"busy",chats:d};let u=await Hb({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s,waitMs:l,checkTries:c});return u.ok?u.reloaded?(i(),{kind:"reloaded",pageRefreshed:await Wa()}):
{kind:"restart"}:{kind:"failed",error:u.error}}o(Fa,"runReload");function kk(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,browser:e?.browser,source:e?.source})}o(kk,"requir\
eAnswer");function so({owner:e,route:t,revision:n}){return e===Me()&&mn(e,t,n)}o(so,"bindingCurrent");function La(e){return e?.state==="repair_profile"||e?.profile_state==="owned"&&!e.studio_route&&["\
installing","verify","connect","repair"].includes(e.state)}o(La,"repairable");async function Ek(e,t,n={},r=6e4){let{route:i}=e,s=o(()=>so(e),"current");if(!s())throw new Error("The studio connection c\
hanged.");let l=i?await T.requestProfile(i,t,n,r):await T.request(t,n,r);if(!s())throw new Error("The studio connection changed.");return l}o(Ek,"readAt");async function ut(e,t,n,r){return kk(await Ek(
e,t,n,r))}o(ut,"requestAt");async function Ha(e){let t=jt.get(),n={owner:e,revision:t,route:null},r;try{if(r=await ut(n,Mn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){
if(!le(c).notLoaded)throw c}let s=((typeof T.profileRoutes=="function"?await T.profileRoutes():[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(ze(d)===Ke)-
+(ze(c)===Ke)),l=!1;for(let c of s){if(r&&ze(c)!==Ke)continue;let d={owner:e,revision:t,route:c},u;try{u=await ut(d,Mn)}catch(p){if(le(p).notLoaded)continue;throw p}if(!(r&&u.installation!==r.installation)){
if(u.studio_route||!r)return{...d,data:u,stale:!u.studio_route&&ze(c)===Ke};l||=u.session===r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...s.filter(d=>ze(d)===Ke),null,...s.filter(d=>ze(d)!==
Ke)]){let d={owner:e,revision:t,route:c};try{let u=await ut(d,Ct,{sync:!1});if(u.plugin?.id==="hermretro"){let p=ze(c)??u.profile?.name??e.profile,m=s.find(f=>f.connectionId===(e.connectionId??"local")&&
f.targetProfile===p&&f.profile===(c?.profile??e.profile));return{...d,activationRoute:m,data:{state:"legacy",status:u}}}}catch(u){if(!le(u).notLoaded)throw u}}throw new Error("Reconnect to a gateway w\
ith the current HermRetro plugin.")}o(Ha,"readFirstRun");async function Kk(e){let{status:t}=e.data,n=ze(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error("Restart Hermes to load the updated plugin.");let i={profile:n,route:r},s=await Fa({install:null,studio:i,busy:o(()=>dn(i),"busy"),loadedNow:o(
()=>{if(!so(e))throw new Error("The studio connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await ut({...e,route:r},Pn,{action:"status"});return _o(l)?l.install.state==="runnin\
g"||l.install.elsewhere||l.install.worker_left?"The game tools are being installed.":null:ln},"confirmInstallIdle")});if(s.kind==="busy")throw new Error($o(s.chats,"reload"));if(s.kind==="failed")throw new Error(
s.error);if(s.kind==="restart")throw new Error("Restart Hermes to load the updated plugin.")}o(Kk,"activate");function Yb({binding:e,reload:t}){let[n,r]=P(!1),[i,s]=P(""),l=o(async()=>{r(!0);try{await Kk(
e),so(e)&&t()}catch(c){so(e)&&s(c.message)}finally{r(!1)}},"load");return h("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),i&&a("p",{role:"alert",children:i}),
e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>T.navigate(wo),"onClick"),children:"Open plugin settings"}),a("but\
ton",{disabled:n,onClick:t,children:"Check again"})]})}o(Yb,"LegacyGateway");var Sk={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"};function Ya({request:e,onDone:t}){let[n,r]=P(null),[i,s]=P({}),[l,c]=P({}),
[d,u]=P(null),[p,m]=P(""),[f,g]=P(""),[b,A]=P(""),[x,v]=P(!1),[y,K]=P(0),[w,k]=P(null);q(()=>{let E=!0;return r(null),s({}),c({}),g(""),k(null),A(""),e("discover_providers").then(O=>{E&&(u(O.model_revision),
r(O.providers))},O=>{E&&A(O.message)}),()=>{E=!1}},[e,y]);let N=o(E=>E.sources.find(O=>O.id===l[E.provider])??E.sources.find(O=>O.kind!=="unavailable")??E.sources[0],"sourceFor"),C=(n??[]).filter(E=>i[E.
provider]).map(N).filter(E=>E.kind!=="unavailable"),R=C.flatMap(E=>E.models.map(O=>({source:E.id,model:O}))),B=R.find(E=>JSON.stringify(E)===f),M=o(async E=>{v(!0),A("");try{E==="skip_providers"?await e(
E):await e(E,{source:w?.source,sources:C.map(O=>O.id),default_model:B?{...B,revision:d}:null},E==="provider_sign_in"?315e3:void 0),t()}catch(O){A(O.message),k(O.code==="SIGN_IN_REQUIRED"?O:null)}finally{
v(!1)}},"perform"),I=o(()=>{k(null),A("")},"revise"),S=(n??[]).filter(E=>E.label.toLowerCase().includes(p.trim().toLowerCase()));return h("section",{className:"cs-fr-providers","aria-label":"Model pro\
viders",children:[h("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),n&&a("span",{children:`${n.length} found`})]}),n?.length>6&&a("input",{type:"search",placeholder:"\
Find a provider…","aria-label":"Find a provider",value:p,onChange:o(E=>m(E.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:S.map(E=>{let O=N(E),D=!!i[E.provider],z=Do(E.provider);
return h("div",{className:"cs-fr-row","data-picked":D||void 0,children:[z?h("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:z.light}),a("img",{alt:"",src:z.dark??z.light})]}):
a("b",{"aria-hidden":!0,children:E.label.slice(0,1)}),h("div",{children:[a("strong",{children:E.label}),E.sources.length>1?a("select",{"aria-label":`Source for ${E.label}`,disabled:x,value:O.id,onChange:o(
F=>{I(),c({...l,[E.provider]:F.target.value})},"onChange"),children:E.sources.map(F=>a("option",{value:F.id,children:F.profile},F.id))}):a("small",{children:O.profile})]}),a("small",{title:O.reason||void 0,
children:Sk[O.kind]}),a("button",{type:"button",disabled:x||O.kind==="unavailable","aria-label":`${D?"Remove":"Add"} ${E.label}`,"aria-pressed":D,onClick:o(()=>{I(),s({...i,[E.provider]:!D})},"onClick"),
children:O.kind==="unavailable"?"–":D?"✓":"+"})]},E.provider)})}),n&&!S.length&&a("p",{children:n.length?"No matching providers":"No provider connections found"}),!n&&!b&&a("p",{role:"status",children:"\
Finding providers…"}),!!R.length&&h("label",{className:"cs-fr-model",children:["Default model",h("select",{value:B?f:"",disabled:x,onChange:o(E=>g(E.target.value),"onChange"),children:[a("option",{value:"",
children:"Choose a model"}),...R.map(E=>a("option",{value:JSON.stringify(E),children:E.model},JSON.stringify(E)))]})]}),b&&a("p",{role:"alert",children:b}),h("div",{className:"cs-fr-actions",children:[
w?.browser&&a("button",{type:"button",disabled:x,onClick:o(()=>{M("provider_sign_in")},"onClick"),children:"Sign in"}),n&&a("button",{type:"button",className:"cs-fr-primary",disabled:x||n.length>0&&!C.
length,onClick:o(()=>{M("import_providers")},"onClick"),children:n.length?`Import ${C.length||""} provider${C.length===1?"":"s"}`:"Continue"}),b&&a("button",{type:"button",disabled:x,onClick:o(()=>{I(),
K(E=>E+1)},"onClick"),children:"Refresh"}),a("button",{type:"button",disabled:x,onClick:o(()=>{M("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Ya,"ProviderPicker");var Zs=`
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
.cs-fr[data-scene=checking] { align-items:center; justify-content:center; }
.cs-fr-ready { position:absolute; top:55%; width:100%; text-align:center; margin:0; color:var(--ui-text-primary); font:800 clamp(25px,5cqi,62px)/1.1 system-ui,sans-serif; letter-spacing:-.05em; text-s\
hadow:0 2px 0 var(--ui-bg-editor); animation:cs-fr-finish 7.5s both; }
@keyframes cs-fr-finish { 0%,100% {opacity:0} 12%,87% {opacity:1} }
@container(max-width:520px) { .cs-fr-columns {grid-template-columns:1fr;gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}.cs-fr-list{max-height:30vh} }
@media(prefers-reduced-motion:reduce) { .cs-fr-ready {animation:none} }
`;var Nk=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."]],Ck={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the em\
ulator"},Vb={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile a\
lready uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function Bk({manifest:e,begin:t,busy:n}){return h("div",{className:"cs-fr-intro",children:[...Nk.map(([r,i])=>h(
"section",{children:[a("h2",{children:r}),a("p",{children:i})]},r)),h("div",{className:"cs-fr-spec",children:[e&&a("span",{children:`${At(e.bytes,{approx:!0})} download · ${At(e.disk_bytes,{approx:!0})}\
 on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(Bk,"Welcome");function Vd({flow:e}){let[t,n]=P(!1),[r,i]=P(""),s=o(async f=>{if(!t){n(!0),i(
"");try{await f(),e.reload()}catch(g){i(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,u=Number.isFinite(d?.fraction)?Math.round(d.fraction*100):null,p=l==="installing",m=l==="arriva\
l";return l==="checking"?h("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:Zs}),a(Ge,{quiet:!0,children:Vb.checking})]}):h("main",{className:"cs-fr","data-scene":l,style:p&&u!==
null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,u))/100)}:void 0,children:[a("style",{children:Zs}),a(Zo,{id:"platformer"}),m?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"\
HermRetro is ready"}):h("div",{className:"cs-fr-manual",children:[h("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${Fb}")`}})]}),
h("div",{className:"cs-fr-columns",children:[a("img",{src:jb,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(Bk,{manifest:c.manifest,busy:t,begin:o(()=>s(()=>e.request("begin")),"begin")}):l==="legacy"?
a(Yb,{binding:e.binding,reload:e.reload}):p&&c.provider_decision==="pending"?a(Ya,{request:e.request,onDone:e.reload},c.session):h("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:Vb[l]??
(p?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),p&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),
La(c)&&a("button",{disabled:t,onClick:o(()=>s(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",{disabled:t,onClick:o(()=>s(
e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a("p",{role:"alert",children:r}),
p&&h("footer",{className:"cs-fr-progress",children:[h("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${Ck[d.current]??d.current}`:d.state===
"done"?"Game tools installed":"Installing game tools"}),a("b",{children:u===null?"":`${u}%`}),a("progress",{max:100,value:u??void 0,"aria-label":"Game tools installed"})]}),e.retry?a("button",{disabled:t,
onClick:o(()=>s(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,onClick:o(()=>s(e.cancel),
"onClick"),children:"Pause"})]})]})]})}o(Vd,"FirstRunScreen");var Rk={get:Me,listen(e){let t=T.state.connectionId?.listen?.(e),n=T.state.profile?.listen?.(e);return()=>{t?.(),n?.()}}},Mk=new Set(["failed","cancelled","interrupted"]),Qb="Restart Hermes to finish.",
Pk={state:"checking"},es=null;function Qd(){let e=te(T.state.gateway),t=te(jt),n=te(Rk),r=W(null),[i,s]=P(null),[l,c]=P(0),d=ve(()=>c(v=>v+1),[]),u=ve(async(v,y={},K)=>{let w=r.current;if(!w||w.owner!==
n)throw new Error("Reconnect to the current studio.");let{session:k,operation:N,snapshot:C}=w.data;if(v==="maintain"&&(!w.data.studio_route||!w.data.completed||(await dn(w)).length))throw Object.assign(
new Error("The studio is in use."),{code:"STUDIO_BUSY"});return ut(w,Mn,{session:k,operation:N,snapshot:C,...y,action:v},K)},[n]),p=W(null),m=W(null),f=W(null);q(()=>{let v=!0,y,K,w=o(C=>{v&&s({owner:n,
revision:t,...C})},"publish"),k=o(C=>{v&&(y=setTimeout(N,C))},"later");async function N(){let C=!1;try{let R=K?{...K,data:await ut(K,Mn)}:await Ha(n);if(!v)return;if(K){let O=K.data;if(R.data.state===
O.state&&R.data.snapshot===O.snapshot&&R.data.session===O.session&&R.data.operation===O.operation){w({state:"error",data:R.data,error:"Studio verification could not be confirmed."}),k(4e3);return}K=null}
r.current=R;let B=R.data,M=B.state;if((M!=="ready"||!B.studio_route)&&(es=null),M==="ready"&&B.studio_route){p.current===B.session&&f.current!==B.session?(w({data:B,state:"arrival"}),y=setTimeout(()=>{
f.current=B.session,k(0)},7500)):(es={owner:n,revision:t,data:B},w({data:B,state:M,arrived:f.current===B.session}),k(3e4));return}if(["welcome","conflict","legacy","repair_profile"].includes(M)){w({data:B,
state:M,shown:R}),k(4e3);return}if(!B.completed&&B.session&&B.provider_decision!=="legacy"&&(p.current=B.session),M==="recover"||M==="installing"&&B.profile_state==="missing"){w({data:B,state:"profile"}),
await u("profile"),k(0);return}if(M==="verify"||M==="connect"){if(R.stale){w({data:B,state:"error",error:Qb}),k(1800);return}w({data:B,state:"connect"}),B.studio_route&&(C=!0,await u("verify")),k(B.studio_route?
0:1800);return}if(!["installing","repair"].includes(M))throw new Error("Reconnect to the updated HermRetro plugin.");let I=(await ut(R,Pn,{action:"status"})).install;if(!v)return;if(!I||typeof I.state!=
"string")throw new Error("The installer could not be reached.");let S=I.state==="running"||I.elsewhere||I.worker_left;if(!S&&M==="repair"&&!B.repair_paused&&m.current!==B.operation){m.current=B.operation;
let O=await u("retry_install",{automatic:!0});m.current=O.operation??B.operation,k(0);return}!S&&M==="installing"&&(!B.admitted||I.run_id!==B.operation)&&(I=(await u("install")).install);let E=!S&&(Mk.
has(I.state)||M==="repair");if(R.stale&&I.state==="done"&&!S&&!E&&B.provider_decision!=="pending"){w({data:B,state:"error",error:Qb}),k(1500);return}if(w({data:B,state:"installing",progress:I,retry:E}),
E){k(4e3);return}I.state==="done"&&B.studio_route&&B.provider_decision!=="pending"&&!S?(C=!0,await u("verify"),k(0)):k(1500)}catch(R){if(R.code==="SETUP_CHANGED"||R.code==="INSTALL_IN_PROGRESS")k(1500);else if(v){
es=null;let B=r.current,M=B?.owner===n&&B.revision===t?B.data:null;s(I=>I?.owner===n&&I.revision===t&&!C&&I.state==="installing"&&I.data.session===M?.session&&I.data.operation===M?.operation?I:{owner:n,
revision:t,state:"error",error:R.message,data:M}),C&&!R.answered&&(K=B),(!C||K)&&k(4e3)}}}return o(N,"tick"),e==="open"&&N(),()=>{v=!1,clearTimeout(y)}},[e,n,t,l,u]);let g=i?.owner===n&&i.revision===t,
b=!i&&es?.owner===n&&es.revision===t,A=g?i:b?{data:es.data,state:"ready"}:Pk,x=!g&&i?.state==="ready";return{...A,reconciling:x,state:e==="open"||A.state==="ready"?A.state:"offline",request:u,reload:d,
binding:g?r.current:null,adopt:o(()=>ut(A.shown,Mn,{action:"adopt",session:A.data.session,snapshot:A.data.snapshot,adoptable:A.data.adoptable}),"adopt"),cancel:o(async()=>{let v=r.current;if(!v||A.progress?.
run_id!==v.data.operation)throw new Error("This install changed.");await ut(v,Pn,{action:"cancel",run_id:v.data.operation}),d()},"cancel")}}o(Qd,"useFirstRun");var kq={done:{icon:"pass-filled",color:Ot.good,label:"Done"},todo:{icon:"circle-large-outline",color:Ot.warn,label:"To do"},optional:{icon:"circle-large-outline",color:Ot.quaternary,label:"Optional"},
waiting:{icon:"circle-large-outline",color:Ot.quaternary,label:"Waiting"},checking:{icon:"loading",color:Ot.tertiary,label:"Checking",spinning:!0},error:{icon:"error",color:Ot.bad,label:"Problem"},skipped:{
icon:"dash",color:Ot.quaternary,label:"Skipped"},blocked:{icon:"circle-slash",color:Ot.warn,label:"Not available"}};function Xb({tone:e="",children:t}){return h("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Xb,"Chip");function Tk({ctx:e,prompt:t,chat:n,primaryLabel:r="Use in chat",primaryVariant:i="secondary"}){let[s,l]=P(!1),c=o(async()=>{if(!s){l(!0);try{await Jl(e,t,n)}finally{l(!1)}}},"run");return h("div",{className:"\
cs-actions",children:[h(U,{disabled:s,onClick:o(()=>{c()},"onClick"),size:"sm",variant:i,children:[a(G,{name:s?"loading":"comment-discussion",size:14,spinning:s}),r]}),a(bi,{buttonSize:"sm",buttonVariant:"\
outline",label:"Copy",text:t})]})}o(Tk,"PromptActions");function Zb({ctx:e,prompt:t,chat:n,label:r}){return h("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),
a(Tk,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Zb,"PromptBlock");var Ok="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function _b({step:e,update:t}){return e.state==="done"?a(U,{onClick:o(()=>t({[Ua[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):h(U,{onClick:o(()=>t({[Ua[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(G,{name:"check",size:14}),"I've done this"]})}o(
_b,"Confirm");function $b({ctx:e,step:t,update:n}){return h("div",{className:"cs-content",children:[a(et,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),h("div",{className:"cs-actions",children:[a(Ts,{ctx:e,href:Uo.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(_b,{step:t,update:n})]})]})}o($b,"FirmwareBody");function Jb({keys:e}){return h("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Jb,"Keys");function ex({step:e,update:t}){return h("div",{className:"cs-content",children:[a(et,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),h("div",{className:"cs-row",style:{gap:10},children:[a(Jb,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Jb,{keys:["⌘","I"]})]}),a(xr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),h("div",{className:"cs-warnline",children:[a("span",{children:a(
G,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(_b,{step:e,update:t})})]})}
o(ex,"DevModeBody");function tx({ctx:e,step:t,status:n,chat:r}){let i=n.data?.deps?.device_cli;return i?t.state==="done"?a(et,{children:`ModRetro Chromatic CLI${i.version?` ${i.version}`:""} is instal\
led in hermretro's folder.`}):i.state==="unsupported"?a(xr,{tone:"warn",children:i.detail||"ModRetro does not publish its device software for this computer."}):h("div",{className:"cs-content",children:[
a(et,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(rh,{rows:[["Source",h("span",{children:["ModRetro's npm package, checked against pinned hashes. ",i.terms?a(Ts,{ctx:e,href:i.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Zb,{ctx:e,chat:r,label:"Install in chat",prompt:Ok})]}):a(xr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(tx,"DeviceSoftwareBody");var Ik=["Detect the device","Stream","Flash a cartridge","Capture"];function nx({step:e}){let t=e.
state==="done";return h("div",{className:"cs-content",children:[a(et,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:Ik.map(n=>a(Xb,{tone:t?"good":"",children:n},n))}),a(xr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:h(U,{onClick:o(()=>T.navigate(cs),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(G,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(nx,"HardwareBody");function rx({status:e,removeTools:t}){let n=Oe(),[r,i]=P("idle"),s=Ii(),l=o(async()=>{if(xt()){T.notify({kind:"error",message:nn}),i("idle");return}i("working");try{let c=t?await t():(await Bt(ki,{},12e4)).
data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");T.notify({kind:"success",message:`Downloaded tools removed (${At(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),
i("idle")}catch(c){let{message:d,notLoaded:u}=le(c);T.notify({kind:"error",message:u?"This hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),i("idle")}finally{
e.refetch?.(),n.resetQueries({queryKey:Wr})}},"remove");return h("div",{className:"cs-col",style:{gap:8},children:[r==="confirm"?h("div",{className:"cs-actions",children:[a("span",{children:"Delete th\
e downloaded tools? Your games stay. Building again needs a new install (about a minute)."}),a(U,{disabled:s,onClick:o(()=>{l()},"onClick"),size:"sm",variant:"destructive",children:"Remove"}),a(U,{onClick:o(
()=>i("idle"),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(U,{disabled:r==="working"||s,onClick:o(()=>i("confirm"),"onClick"),size:"sm",variant:"ghost",children:r===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(rx,"RemoveTools");var ox=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Va=`
@font-face { font-display: block; font-family: 'Hermretro Pixel'; font-weight: 100 900; src: url(${ox}) format('truetype'); }
.cs-page { container-type: inline-size; box-sizing: border-box; color: var(--ui-text-primary); display: flex; flex-direction: column; font-size: 13px; line-height: 1.55; min-height: 100%; overflow-x: \
clip; position: relative; width: 100%; }
.cs-page *, .cs-page *::before, .cs-page *::after { box-sizing: border-box; }
.cs-eyebrow { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 700 10.5px/1.3 ${$}; gap: 4px 10px; letter-spacing: .14em; margin: 0; text-transform: uppercase\
; }
.cs-accent { color: var(--ui-accent); }
.cs-word { color: var(--ui-text-primary); font-family: ${gn}; font-weight: 700; line-height: .92; margin: 0; text-transform: uppercase; text-wrap: balance; }
.cs-title { font-size: clamp(28px, 3.4cqi, 60px); }
.cs-lede { color: var(--ui-text-secondary); font-size: 14px; line-height: 1.6; margin: 0; max-width: 62ch; text-wrap: pretty; }
.cs-small { color: var(--ui-text-tertiary); font-size: 12px; line-height: 1.55; margin: 0; }
.cs-faint { color: var(--ui-text-quaternary); font-size: 11.5px; line-height: 1.5; margin: 0; overflow-wrap: anywhere; }
.cs-mono { font-family: ${$}; }
.cs-row { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-col { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.cs-grow { flex: 1; }
.cs-error { color: var(--ui-red); font: 12px/1.5 ${$}; margin: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
.cs-warn { color: var(--ui-yellow); }
.cs-bad { color: var(--ui-red); }
.cs-good { color: var(--ui-green); }
.cs-facts { display: grid; gap: 9px 22px; grid-template-columns: max-content 1fr; margin: 0; }
.cs-facts dt { color: var(--ui-text-tertiary); font: 700 10px/2 ${$}; letter-spacing: .12em; text-transform: uppercase; }
.cs-facts dd { color: var(--ui-text-secondary); margin: 0; }
.cs-foot { border-top: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 10px; padding-top: 16px; }
.cs-screen { aspect-ratio: 10 / 9; background: var(--ui-bg-tertiary); display: block; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-screen.ph { align-content: center; color: var(--ui-text-quaternary); display: grid; font: 700 10px/1.4 ${$}; letter-spacing: .1em; padding: 10px; text-align: center; text-transform: uppercase; }
.cs-link { all: unset; color: var(--ui-accent); cursor: pointer; font: 700 10px ${$}; letter-spacing: .12em; text-transform: uppercase; }
.cs-link:hover { text-decoration: underline; text-underline-offset: 3px; }
.cs-link:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
`;var Qa=`
.cs-glyph .cs-dash { animation: cs-dash 1s linear infinite; }
@keyframes cs-dash { to { stroke-dashoffset: -10; } }
`;var sx=`
.cs-stage { display: flex; flex-direction: column; gap: 22px; min-width: 0; }
.cs-stage-head { display: flex; flex-direction: column; gap: 14px; }
.cs-content { display: flex; flex-direction: column; gap: 18px; }
.cs-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-kbd { background: transparent; border: 1px solid var(--ui-stroke-tertiary); border-bottom-width: 3px; color: var(--ui-text-primary); display: inline-grid; font: 700 12px ${$}; height: 30px; min-wi\
dth: 30px; padding: 0 8px; place-items: center; }
.cs-warnline { align-items: flex-start; color: var(--ui-text-primary); display: flex; font-weight: 500; gap: 10px; }
.cs-warnline > span:first-child { color: var(--ui-yellow); display: inline-flex; padding-top: 2px; }
.cs-choice { border-bottom: 1px solid var(--ui-stroke-tertiary); border-top: 1px solid var(--ui-stroke-tertiary); display: grid; grid-template-columns: 1fr 1fr; }
.cs-choice > div { display: flex; flex-direction: column; gap: 8px; padding: 20px 24px 22px 0; }
.cs-choice > div + div { border-left: 1px solid var(--ui-stroke-tertiary); padding-left: 24px; padding-right: 0; }
.cs-choice h3 { color: var(--ui-text-primary); font-size: 16px; font-weight: 600; margin: 0; }
.cs-choice .cs-actions { margin-top: auto; padding-top: 8px; }
`;var Dk={firmware:$b,devmode:ex,devicecli:tx,hardware:nx};function Xd({ctx:e}){let[t,n]=P(null),[r,i]=P(""),[s,l]=P(!1),[c,d]=P(!1),[u,p]=Qs(e),m=te(T.state.connectionId),f=te(T.state.profile),g=W(null),
b=W(0),A=ve(async()=>{let R=++b.current;try{let B=await Ha(Me()),M,I;B.data.completed&&B.data.studio_route&&(M=await ut(B,Ct,{sync:!1}),I=await ut(B,ds)),R===b.current&&(g.current=B,n({first:B.data,data:M,
report:I}),i(""))}catch(B){R===b.current&&i(B.message)}},[]);q(()=>(g.current=null,n(null),d(!1),A(),()=>{b.current++}),[A,m,f]);let x=ve((R,B={},M)=>{let I=g.current,{session:S,snapshot:E,operation:O}=I.
data;return ut(I,Mn,{session:S,snapshot:E,operation:O,...B,action:R},M)},[]),v=o(async R=>{l(!0);try{await R(),await A()}catch(B){i(B.message)}finally{l(!1)}},"act"),y=g.current,K=y?.data.studio_route?
{target:{profile:y.route?"hermretro":null,chatRoute:y.route},canUseBackend:o(()=>g.current===y&&so(y),"canUseBackend")}:void 0,w={data:t?.data,refetch:A},k={data:t?.report},N=(t?.report?.components??[]).
filter(R=>R.detected),C=Xs({backend:t?.data?"ok":"checking",status:w,doctor:k,memory:u});return h("section",{className:"cs-maintenance",children:[a("style",{children:Va+Qa+sx+Zs}),a("h3",{className:"c\
s-rst-head",children:"Studio maintenance"}),r&&a("p",{role:"alert",children:r}),t?.data&&a("p",{children:[t.data.plugin?.version&&`HermRetro ${t.data.plugin.version}`,...N.map(R=>`${R.label??R.id} ${R.
detected}`)].filter(Boolean).join(" · ")}),a(U,{disabled:s,onClick:o(()=>{v(async()=>{t?.first.studio_route&&t.first.completed&&await x("verify")})},"onClick"),children:"Check again"}),t?.first.state===
"repair"&&a(U,{disabled:s,onClick:o(()=>{v(()=>x("retry_install"))},"onClick"),children:"Repair game tools"}),La(t?.first)&&a(U,{disabled:s,onClick:o(()=>{v(()=>x("repair_profile",{},24e4))},"onClick"),
children:"Repair studio profile"}),t?.first.completed&&t.first.studio_route&&h("div",{children:[c?a(Ya,{request:x,onDone:o(()=>{d(!1),A()},"onDone")}):a(U,{disabled:s,onClick:o(()=>{v(async()=>{await x(
"manage_providers"),d(!0)})},"onClick"),children:"Manage model providers"}),a(rx,{status:w,removeTools:o(()=>ut(g.current,ki,{},12e4),"removeTools")}),h("details",{open:u.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...C.filter(R=>R.hardware).map(R=>h("section",{children:[a("h4",{children:R.title}),a(Dk[R.id],{ctx:e,step:R,status:w,update:p,chat:K})]},R.id))]})]})]})}
o(Xd,"SetupSettings");function ix({status:e}){let t=e.data?.profile,[n,r]=P(!1),[i,s]=P(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),s(null);try{await jd(t),T.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){s(String(u?.message??u))}finally{r(!1)}}},"repair");return h("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(et,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Ge,{children:l?"Repairing the profile…":"Creating the profile…"}):h("div",{className:"cs-col",children:[
c?a(Ge,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(U,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),i?a("p",{className:"cs-error",children:i}):null]})}o(ix,"StudioNeeded");function ax(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(ax,"blockRetainedControls");function qk(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&tc(e)||ax(e)}o(qk,"blockRetainedKeys");function lx({shell:e}){let t=ae(()=>e.gameList.filter(i=>!bt(i)),[e.gameList]);if(!e.retainingBuild&&!gt())return a(
ix,{status:e.status},"studio-needed");let n=a(Db,{ctx:e.ctx,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,
changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,
unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?ax:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?qk:void 0,onSubmitCapture:r,
style:{display:"contents"},children:n})}o(lx,"Build");var Xa=new Map,ts=null,Uk=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Zd(){ts=null;let e=[...Xa];Xa.clear();
for(let[t,n]of e){Se(t,i=>n.reduce(Uf,i));let r=Ne.get()[t];r&&!r.busy&&r.heldPick&&qn(t),n.some(i=>i.type==="message.start"||i.type==="tool.start"||i.type==="tool.generating")&&Ro(t)}}o(Zd,"flushChat\
Events");function Gk(e,t){let n=Xa.get(e);if(n?n.push(t):Xa.set(e,[t]),!Uk.has(t.type)){ts&&ts.cancel(),Zd();return}if(!ts)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let i=requestAnimationFrame(Zd);ts={cancel:o(()=>cancelAnimationFrame(i),"cancel")}}else{let i=setTimeout(Zd,50);ts={cancel:o(()=>clearTimeout(i),"cancel")}}}o(Gk,"queueChatEvent");var Jd=[];
function cx(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof T.onEvent=="function"?T.onEvent:null;for(let n of Jd)try{n?.()}catch{}if(Jd=[],!!t)for(let n of Nf)Jd.push(t(n,r=>{let i=Lt.get(r?.session_id);
if(i){if(r.type==="session.replay_gap"){vs(i);return}Gk(i,r)}}))}o(cx,"watchBuildChats");var dx=`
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
`;var ux=`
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
`;var px=`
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
`;var fx=`
/* the header: the game title and switcher (switcher.js), status pill and Builds menu (builds-menu.js) */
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
`;var mx=`
/* the conversation */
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
`;var hx=`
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
`;var gx=`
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
.cs-b-opt em { color: var(--ui-text-quaternary, var(--ui-text-tertiary)); display: block; font: 700 10px/1.3 ${$}; font-style: normal; letter-spacing: .1em; margin-top: 7px; text-transform: uppercase;\
 }
/* No signed-in model provider in the studio profile: one frosted line with the way to fix it */
.cs-b-provider { align-items: center; -webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: var(--cs-at-glass, var(--ui-bg-tertiary)); box-shadow: ins\
et 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 55%, transparent); color: var(--ui-text-secondary); display: flex; flex-wrap: wrap; font-size: 12.5px; gap: 10px; line-height: 1.45; padding: 10px 12px\
; position: relative; z-index: 1; }
.cs-b-provider > span { flex: 1 1 260px; min-width: 0; }
.cs-b-provider > .codicon { flex: none; }
.cs-b-provider b { color: var(--ui-text-primary); font-weight: 600; }
.cs-b-provider > .codicon:first-child { color: var(--ui-yellow); }
`;var bx=`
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
.cs-ip-seg button { background: none; border: 0; color: var(--ui-text-secondary); cursor: pointer; font: 600 11px ${$}; height: 24px; padding: 0 7px; }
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
.cs-ip-sh { align-items: center; color: var(--ui-text-quaternary); display: flex; font: 700 10px ${$}; justify-content: space-between; letter-spacing: .08em; margin-top: 10px; text-transform: uppercas\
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
.cs-ip-keys kbd { border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 3px; color: var(--ui-text-tertiary); font: 600 10px ${$}; padding: 0 4px; }
.cs-ip-moment { flex-wrap: wrap; gap: 4px; }
.cs-ip-tabs { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; margin: 0 -14px 8px; padding: 0 6px; }
.cs-ip-tabs button { background: none; border: 0; color: var(--ui-text-secondary); cursor: pointer; font: inherit; font-size: 12px; padding: 8px 10px; }
.cs-ip-tabs button[aria-selected=true] { box-shadow: inset 0 -2px var(--ui-accent); color: var(--ui-text-primary); }
.cs-ip-fold { align-items: center; background: var(--ui-bg-secondary); border: 0; border-left: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-secondary); cursor: pointer; display: flex; fle\
x: none; flex-direction: column; gap: 10px; padding: 12px 0; width: 34px; }
.cs-ip-fold:hover { color: var(--ui-text-primary); }
.cs-ip-pill { background: var(--ui-yellow); border-radius: 999px; color: black; font: 700 10px ${$}; padding: 2px 5px; }
.cs-ip-pill.ok { background: var(--ui-green); }
.cs-ip-vt { font-size: 12px; writing-mode: vertical-rl; }
.cs-ip-mark { border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 8px; padding: 8px; }
.cs-ip-mark-head { align-items: center; display: flex; gap: 8px; }
.cs-ip-n { background: var(--ui-accent); border-radius: 50%; color: white; display: grid; flex: none; font: 700 10.5px ${$}; height: 18px; place-items: center; width: 18px; }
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
`;var xx=`
/* a build: the game's picture, with its name, number and counts beside it; no box around it */
.cs-b-bc { align-items: flex-start; animation: cs-b-in .2s ease-out; display: flex; flex-wrap: wrap; gap: 14px 18px; min-width: 0; }
.cs-b-bc.bad { border-left: 2px solid color-mix(in srgb, var(--ui-red) 70%, transparent); padding-left: 12px; }
.cs-b-bc-info { align-items: flex-start; display: flex; flex: 1 1 220px; flex-direction: column; gap: 8px; min-width: 0; }
.cs-b-bc-title { color: var(--ui-text-primary); font-size: 14.5px; font-weight: 600; line-height: 1.35; min-width: 0; overflow-wrap: anywhere; }
.cs-b-bc.bad .cs-b-bc-title { color: var(--ui-red); }
.cs-b-bc-meta { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 4px 10px; margin-top: -5px; }
.cs-b-bn { border-radius: 5px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); flex: none; font: 700 10.5px/1 ${$}; padding: 4px 6px; }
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
.cs-b-bc-mark { color: var(--ui-yellow); flex: none; font: 700 12px ${$}; text-align: center; width: 10px; }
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
/* a build that is not the newest: its name, number and counts on one line, the name cut short to make room;
   a narrow chat lets them wrap, each within the chat's width */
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
/* next steps (a reply's suggestions): on the user's side, as messages not yet sent */
.cs-b-next-steps { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
.cs-b-sugg-chip { appearance: none; background: transparent; border: 1px dashed var(--ui-stroke-secondary); border-radius: 14px; color: var(--ui-text-secondary); cursor: pointer; font: inherit; font-s\
ize: 13px; line-height: 1.4; padding: 6px 13px; text-align: left; transition: border-color .12s ease, color .12s ease; }
.cs-b-sugg-chip:hover:not(:disabled) { border-color: var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-sugg-chip:disabled { cursor: default; opacity: .5; }
`;var Ax=`
/* cards */
.cs-b-card { animation: cs-b-in .2s ease-out; border-radius: 12px; display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; }
/* a question or an approval, asked in the message box: no box of its own */
.cs-b-comp .cs-b-card.ask, .cs-b-comp .cs-b-card.warn { animation: none; gap: 8px; padding: 2px 0; }
.cs-b-comp .cs-b-card > .cs-row:first-child { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-b-comp .cs-b-card > .cs-row:first-child b { font-weight: 500; }
.cs-b-card.warn > .cs-row:first-child > .codicon { color: var(--ui-yellow); }
/* in the thread (something went wrong, a turn that stopped): a rule beside it, no fill */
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
.cs-b-choice kbd { border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 3px; color: var(--ui-text-tertiary); font: 600 10px ${$}; padding: 0 4px; }
.cs-b-choice[aria-pressed='true'] { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-choice[aria-pressed='true'] kbd { border-color: var(--ui-text-secondary); color: var(--ui-text-primary); }
.cs-b-sugg { color: var(--ui-text-quaternary); flex: none; font-size: 11.5px; }
.cs-b-own { background: transparent; border: 0; color: var(--ui-text-primary); font: inherit; outline: none; padding: 6px 8px 2px 36px; }
.cs-b-own::placeholder { color: var(--ui-text-quaternary); }
.cs-b-own:focus-visible { border-radius: 6px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); }
.cs-b-cmd { background: var(--ui-bg-quaternary); border-radius: 6px; font: 11px/1.5 ${$}; margin: 0; overflow: auto; padding: 8px 10px; white-space: pre-wrap; }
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
`;var yx=`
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
`;var wx=`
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
.cs-b-tr-at { color: var(--ui-text-quaternary); font: 10.5px/20px ${$}; font-variant-numeric: tabular-nums; padding-top: 3px; text-align: right; white-space: nowrap; }
.cs-b-tool { animation: cs-b-in .16s ease-out; color: var(--ui-text-tertiary); display: flex; flex-direction: column; font-size: 12.5px; gap: 5px; padding: 3px 0; }
.cs-b-tool-line { align-items: center; display: flex; gap: 8px; min-height: 20px; min-width: 0; }
.cs-b-tool[data-state='running'] { color: var(--ui-text-primary); }
.cs-b-tool[data-state='running'] .cs-b-ico { color: var(--ui-accent); }
.cs-b-tool[data-state='failed'] .cs-b-ico { color: var(--ui-red); }
.cs-b-tool[data-state='stopped'] .cs-b-ico { color: var(--ui-text-quaternary); }
.cs-b-tool-name { flex: none; }
.cs-b-tr .cs-b-tool-name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-tool-id { color: var(--ui-text-quaternary); flex: none; font: 11px ${$}; }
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
.cs-b-tr .cs-b-tool-detail { font: 11px ${$}; }
.cs-b-tool[data-state='failed'] .cs-b-tool-detail { color: var(--ui-red); font-family: inherit; white-space: normal; }
.cs-b-dur { color: var(--ui-text-quaternary); flex: none; font: 600 10.5px ${$}; font-variant-numeric: tabular-nums; }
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
`;var vx=`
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
`;function kx({game:e,prompt:t}){if(bt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;No(n?e.session.storedId:"",t)}o(kx,"coverRequested");var Ex={id:"build",label:"Build",
Page:lx,pad:"build",css:[$p,gx,mx,wx,Zp,vx,bx,Ax,dx,px,xx,fx,ux,Jp,tf,yx,hx,_p],register:o(e=>{cx(e),zg(e)},"register"),listens:{"games.coverRequested":kx,"games.chatPromptRequested":kx,"emulator.pres\
ented":o(e=>Sf(e),"emulator.presented"),"games.removed":o(e=>Rf(e?.deleted),"games.removed")}};function Za({ctx:e,game:t,player:n,focused:r,hardwareOn:i,capturesOpen:s,onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===ht;return h("div",{className:"cs-rp-bar",children:[a("spa\
n",{className:"cs-grow"}),a(ct,{label:"Lit while the player has keyboard focus. Keys typed on this page also reach the game.",children:h("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a(
"i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?a(Ma,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:i}}):null,bt(t)?null:a(Go,{disabled:!u||!n?.data?.url,icon:"com\
ment-discussion",run:l,title:"Puts this frame and a note into the game's chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(ct,{label:"Screenshots and videos of this game",children:a("span",{style:{
display:"inline-flex"},children:h(U,{"aria-label":"Captures",disabled:!u||!t,onClick:c,size:"sm",variant:s?"secondary":"ghost",children:[a(G,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",
children:"Captures"})]})})}),a(ct,{label:"Full screen",children:a("span",{style:{display:"inline-flex"},children:a(U,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"gho\
st",children:a(G,{name:"screen-full",size:14})})})})]})}o(Za,"EmulatorBar");function Wk({game:e,open:t}){let n=ge({queryKey:[j,"captures",e?.id??null],queryFn:o(()=>Rt(vp,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(xr,{children:_e(n.error,"list captures")}):r.length?r.map(i=>h("figure",{children:[i.kind==="screenshot"||/\.png$/i.test(i.path??
"")?a("img",{alt:"",src:i.url}):a("video",{controls:!0,src:i.url}),a("figcaption",{title:i.path,children:String(i.path??"").split("/").pop()})]},i.path??i.url)):a(xr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(Wk,"Captures");function Ja({game:e,rebuilt:t,capturesOpen:n,onReload:r,onLater:i}){return h(
"div",{className:"cs-rp-over",children:[a(Wk,{game:e,open:n},"caps"),t?h("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),h("span",{children:[a("b",{children:`Hermes re\
built ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),h(U,{onClick:r,size:"sm",variant:"default",children:[
a(G,{name:"refresh",size:14}),"Load the new build"]}),a(U,{onClick:i,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null]})}o(Ja,"OverPlayer");var Kx=`
.cs-bg[data-bg=platformer] canvas { bottom: 0; filter: saturate(.78); image-rendering: pixelated; image-rendering: crisp-edges; left: 0; opacity: .4; position: absolute; }
`;function _a(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(_a,"rngOf");var Ze=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),yt=32;function Sx(e){let t=Math.ceil(e.W/yt)+1,n=Math.ceil((e.H+64)/yt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),i=o((s,l)=>{let c=Math.max(0,Math.
floor(l.x/yt)),d=Math.min(t-1,Math.floor((l.x+l.w)/yt)),u=Math.max(0,Math.floor((l.y+64)/yt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/yt));for(let m=u;m<=p;m++)for(let f=c;f<=d;f++)s[m*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let s of e.solids)i(e.sGrid,s);for(let s of e.oneways)s.mover||i(e.oGrid,s);e.stamp=0}o(Sx,"indexColliders");function io(e,t,n,r){let i=[],s=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/yt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/yt)),d=Math.max(0,Math.floor((n.y-8+64)/yt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/yt));for(let p=d;p<=u;p++)for(let m=l;m<=
c;m++)for(let f of t[p*e.gw+m])f._st!==s&&(f._st=s,i.push(f));if(r)for(let p of r)i.push(p);return i}o(io,"near");function wt(e,t,n,r=.25){let i=null,s=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
io(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?io(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)Ze(t,f)&&(t.vx>0&&u+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&u>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let f of c)Ze(t,f)&&(t.vy>0&&p<=f.y+.01?(t.y=f.y-t.h,t.vy=0,i=f):t.vy<0&&m>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,s=f));if(!n&&t.vy>=0)for(let f of d){let g=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&p<=g+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,i=f)}return{ground:i,bumped:s,wall:l}}o(wt,"physStep");function Nx(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let i of io(e,e.sGrid,r))if(t>=i.x&&t<i.x+i.w&&n>=i.y&&n<i.y+i.h)return!0;for(let i of io(e,e.oGrid,r))if(t>=i.x&&t<i.x+i.w&&n>=i.y&&n<i.y+4)return!0;return!1}o(Nx,"solidAt");var ao=2,Cx=1e3/60,jk=150,Fk=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function Lk(e,t){let n=t.getBoundingClientRect(),r=[];for(let i of e.querySelectorAll("[data-at-flat]")){if(i.
getAttribute?.("data-at-flat")==="arrival")continue;let s=i.getBoundingClientRect();s.width>=4&&r.push([Math.floor((s.left-n.left)/ao),Math.ceil((s.right-n.left)/ao)])}return r}o(Lk,"flatSpans");function Bx({
host:e,canvasEl:t,makeWorld:n,env:r,seed:i}){let{raf:s,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:f,isHidden:g,onVisibilityChange:b,onThemeChange:A}=r,x=null,v="",y="",
K="",w=null,k=null,N=null,C=0,R=null,B=null,M=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ao}px`);let I=o(()=>{w!==null&&l(w),w=null,N=null},"pause"),S=o(ee=>{if(w=null,g()||
M()){I();return}C+=Math.min(100,ee-(N??ee)),N=ee;let L=0;for(;C>=Cx&&L<4;)x.step(),C-=Cx,L++;L&&x.render(),w=s(S)},"frame"),E=o(()=>{if(k=null,g())return;let ee=e.getBoundingClientRect();if(ee.width<40||
ee.height<40){I();return}let L=Math.ceil(ee.width/ao),pe=Math.ceil(ee.height/ao),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),Q=Lk(e,t),fe=JSON.stringify(Q),ye=Ti(e,p),ne=Fk(ye.rgb);if(ye.css!==K&&
e.style.setProperty("--cs-at-bg",ye.css),K=ye.css,!x||x.W!==L||x.H!==pe||v!==fe){let Z=x;if(x=n(i),x.build(L,pe,{flat:Q}),v=fe,t.style.width=`${L*ao}px`,t.style.height=`${pe*ao}px`,x.attach(t,ne),M())
for(let X=0;X<90;X++)x.step();Z&&Object.assign(x,{score:Z.score,coinsGot:Z.coinsGot}),(Y||Z?.arriving)&&(x.arrive(),x.arriving=Y),x.render()}else y!==ne&&(x.setPalette(ne),x.render());!!x.arriving!==Y&&
(Y&&x.arrive(),x.arriving=Y,x.render()),y=ne,!M()&&w===null&&(w=s(S))},"sync"),O=o((ee,L=!x)=>{g()||k!==null||R||(L?R=u(()=>{R=null,E()}):k=c(E,ee))},"schedule"),D=o(()=>{R?.(),R=null,k!==null&&d(k),k=
null},"cancelSync"),z=o(()=>{(g()||M())&&I(),!R&&(D(),O(0))},"motionChanged"),F=o(()=>{if(g())I(),B?.(),B=null;else if(!B){let ee=m("data-at-flat",()=>O(jk)),L=A(()=>O(0));B=o(()=>{ee(),L()},"unwatchP\
age")}D(),O(0,!0)},"visibilityChanged"),V=b(F);return f?.addEventListener("change",z),F(),()=>{I(),D(),B?.(),V(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty("--cs-at-ground"),f?.removeEventListener(
"change",z)}}o(Bx,"runAttract");function Mx(e){let t=[],n=o(s=>s>=1&&s<=8,"isTop");for(let s=0;s<e.rows;s++){let l=0;for(;l<e.cols;){let c=e.at(l,s);if(n(c)&&!n(e.at(l,s-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,s))&&!n(e.at(d+1,s-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+s*24}),l=d+1}else l++}}let r=[];for(let s of t){let l=Math.max(0,s.x0),c=Math.min(e.W,s.x1);c-l>=12&&r.push({...s,x0:l,x1:c})}let i=[];for(let s of r)for(let l of Hk(
e,s))l.id=i.length,i.push(l);e.surfaces=i}o(Mx,"buildSurfaces");function Hk(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of io(e,e.sGrid,d))if(Ze(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),i=Math.min(t.x1-4,e.W-10/2-1),s=[],l=null;for(let c=Math.ceil(r);c<=i+1;c++){let d=c<=i&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&s.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!s.length&&i<r&&n((t.x0+t.x1)/2)&&s.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),s}o(Hk,"standRuns");function Yk(e,t){let n=o((s,l)=>{let c={x:s-10/2,
y:l-28,w:10,h:28-.5};for(let d of io(e,e.sGrid,c))if(Ze(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),i=Math.min(t.x1-4,e.W-10/2-1);for(i<r&&(r=i=(t.x0+t.x1)/2);r<=i&&!n(r,t.y);)r++;for(;i>=
r&&!n(i,t.y);)i--;return t.l=r,t.r=i,i>=r}o(Yk,"trimSpan");function co(e,t,n){let r=null;for(let i of e.surfaces)Math.abs(i.y-n)<.6&&t>=i.x0-10/2&&t<=i.x1+10/2&&(!r||t>=i.x0&&t<=i.x1)&&(r=i);return r}
o(co,"surfaceAt");function Qn(e,t,n,r,i){let s={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,s.y+28),!u&&p>0&&s.vy>=-.5&&(s.vy=-5.2,u=!0);let m=s.x+10/2,f=Math.abs(i-m)>1.2?Math.sign(i-m):0;s.vx=f*1.4;let g=wt(e,s,c>0||!1,.25);if(c>0&&c--,s.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(p===0)continue;return{s:co(e,s.x+10/2,s.y+28),frames:p,rise:n-d}}l=!0}return null}o(Qn,"simulate");function Px(e,t,n,r){let i={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},s=[];for(let l=0;l<200;l++){let c=i.x+10/2;i.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=wt(e,i,!1,.25);if(i.y>e.groundY+10)return null;if(s.push({x:i.x+10/2,y:i.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:s}return null}o(Px,"trail");function $d(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let i=0;i<200;i++){let s=r.x+10/2;r.vx=Math.abs(n-s)>1.2?Math.sign(n-s)*1.4:
0;let l=wt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:co(e,r.x+10/2,r.y+28)}return null}o($d,"landsFrom");var Rx=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Tx(e,t){let n=new Map,r=o((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(p==="walk"?0:p==="djump"?16:6),f=n.get(c.s.id);(!f||m<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),i=new Set([Math.round(t.l),Math.round(t.r)]),s=Math.max(16,(t.r-t.l)/9);for(let c=t.l+s;c<t.r-6;c+=s)i.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of i){for(let d of Rx)r(Qn(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Rx)r(Qn(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Qn(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Qn(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}o(Tx,"edgesFor");function el(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(i=>!i.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(el,"withoutMovers");function Ox(e){el(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Tx(e,t))})}o(Ox,"buildEdges");function Ix(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of uo(e,d.id).dist.keys())c.add(
u);return c},"reach"),i=o(c=>Math.round((c-e.oy)/24),"rowOf"),s=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(k=>!d.has(k.id)&&!s.has(k.id)).sort((k,N)=>N.y-k.y);if(!u.length)break;let p=u[0],
m=i(p.y),f=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,b=null,A=o((k,N)=>{if(k>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let C=N;C<N+3;C++)if(!t(C,k)||e.at(C,k)!==0||e.at(C,k-1)!==0||e.at(C,k-2)!==0||e.
at(C,k+1)!==0||C>0&&e.at(C-1,k)!==0&&C===N||e.at(C+1,k)!==0&&C===N+2)return!1;return!0},"tryAt");for(let k of[3,2]){for(let N of[f-1,g-1,f-3,g+1,Math.floor((f+g)/2)-1,f-4,g+2])if(A(m+k,N)){b={r:m+k,c:N};
break}if(b)break}if(!b){s.add(p.id);continue}let{r:x,c:v}=b;for(let k=v;k<v+3;k++)e.grid[x*e.cols+k]=5;let y={x:v*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(y);let K=e.gw;for(let k=Math.
max(0,Math.floor((y.y+64)/yt));k<=Math.min(e.gh-1,Math.floor((y.y+y.h+64)/yt));k++)for(let N=Math.max(0,Math.floor(y.x/yt));N<=Math.min(K-1,Math.floor((y.x+y.w)/yt));N++)e.oGrid[k*K+N].push(y);let w={
x0:y.x,x1:y.x+y.w,y:y.y,id:e.surfaces.length};if(!Yk(e,w)){s.add(p.id);continue}e.surfaces.push(w),el(e,()=>{for(let k of e.surfaces)(k===w||Math.abs(k.y-w.y)<160&&k.x1>w.x0-160&&k.x0<w.x1+160)&&e.edges.
set(k.id,Tx(e,k))}),l++}return l}o(Ix,"connect");function uo(e,t){let n=new Map([[t,0]]),r=new Map,i=new Set;for(;;){let s=null,l=1/0;for(let[c,d]of n)!i.has(c)&&d<l&&(l=d,s=c);if(s===null)break;i.add(
s);for(let c of e.edges.get(s)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:s,e:c}))}}return{dist:n,prev:r}}o(uo,"shortest");function Dx(e,t,n){let r=n,i=null,s=0;for(;r!==
t&&s++<200;){let l=e.prev.get(r);if(!l)return null;i=l.e,r=l.from}return i}o(Dx,"firstEdge");function qx(e,t){let n=e.W,r=e.H,i=e.cols;e.coinSpots=[],e.arcs=[];let s=o(b=>{for(let A of e.solids)if(Ze({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},A))return!0;for(let A of e.oneways)if(!A.mover&&Ze({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},A))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(A=>Math.hypot(A.x-b.x,A.y-b.y)<l),"crowded"),d=o((b,A)=>{let x=[];for(let v of b){
let y={x:v.x,y:v.y,w:12,h:16};if(s(y)||c(y))return null;x.push(v)}for(let v of x)A&&(v.arc=A),e.coinSpots.push(v);return x},"add"),u=e.surfaces.map(b=>b.id).sort(()=>t()-.5),p=Math.max(3,Math.round(i/
5));el(e,()=>{for(let b of u){if(e.arcs.length>=p)break;let A=e.surfaces[b],x=(e.edges.get(b)||[]).filter(v=>v.mode==="jump"&&Math.abs(v.lx-v.tx)>=40&&e.surfaces[v.to].y<=A.y+4).sort(()=>t()-.5);for(let v of x){
let y=Px(e,v.tx,A.y,v.lx);if(!y)continue;let K=[],w=null;for(let B of y)(!w||Math.hypot(B.x-w.x,B.y-w.y)>=30)&&(K.push({x:Math.round(B.x)-6,y:Math.round(B.y)-8}),w=B);let k=K.slice(1,-1).filter(B=>!s(
{x:B.x,y:B.y,w:12,h:16}));if(k.length<3)continue;let N=Math.floor((k.length-Math.min(4,k.length))/2),C={from:b,to:v.to,tx:v.tx,lx:v.lx,coins:[]},R=d(k.slice(N,N+Math.min(4,k.length)),C);if(R){C.coins=
R,e.arcs.push(C);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&f[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of f)b.sort(()=>t()-
.5);let g=[];for(let b=0;f.some(A=>A.length);b++){let A=f[b%4];A.length&&g.push(A.shift())}for(let b of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(v=>v.from===b.id||v.to===b.id)&&t()<(l<50?.2:.6))
continue;let A=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/A;for(let v=0;v<A&&e.coinSpots.length<m;v++){let y=b.l+v*x,K=y+x,w=K-y>=90&&t()<.6?3:2,k=30,N=t()<.25?52:0,C=(w-1)*k,R=y+C/2+t()*Math.max(
0,K-y-C);d(Array.from({length:w},(B,M)=>({x:Math.round(R+(M-(w-1)/2)*k)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let A={x:b.x,y:b.y,w:12,h:16},x=null;for(let K of e.surfaces)
b.x+6>=K.l-1&&b.x+6<=K.r+1&&K.y>=b.y+16&&(!x||K.y<x.y)&&(x=K);if(!x)return!1;let v={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(Ze(v,A))return!0;let y={...v,vy:-6.6};for(let K=0;K<90;K++){if(wt(e,y,
!1),Ze(y,A))return!0;if(y.vy===0&&K>2)break}return!1})}o(qx,"placeCoins");function Ux(e,t,n,{flat:r=[]}={}){let i=_a(n),s=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(s*l),u=o((S,E)=>S<0||S>=s||E<0||E>=l?0:d[E*s+S],"at"),p=o((S,E,O)=>{S>=0&&S<s&&
E>=0&&E<l&&(d[E*s+S]=O)},"set"),m=o(S=>c+S*24,"cellY"),f=o((S,E)=>E>=1,"free"),g=l-2;for(let S=0;S<s;S++)p(S,g,1),p(S,g+1,2);let b=new Uint8Array(s),A=o((S,E)=>{for(let O=Math.max(0,S);O<=Math.min(s-1,
E);O++)b[O]=1},"claim"),x=o((S,E)=>{for(let O=S;O<=E;O++)if(O<2||O>s-3||b[O])return!1;return!0},"open"),v=[],y=o((S,E,O)=>{for(let D=1;D<=O;D++)p(S,g-D,6),p(S+1,g-D,6);v.push({c:S,dir:E,h:O,x:S*24,y:m(
g-O),timer:60+Math.floor(i()*300)}),A(S-1,S+2)},"pipe");for(let[S,E]of r)A(Math.floor(S/24)-1,Math.ceil(E/24));if(s>=10&&l>=6){!b[1]&&!b[2]&&(y(1,1,2),A(0,4)),!b[s-3]&&!b[s-2]&&(y(s-3,-1,2),A(s-5,s-1));
let S=Math.floor(s/26);for(let E=0;E<S*3&&v.length<2+S;E++){let O=4+Math.floor(i()*(s-8));x(O-1,O+2)&&y(O,i()<.5?-1:1,2)}}let K=[];if(s>=14){let S=Math.max(1,Math.round(s/18));for(let E=0;E<S*6&&K.length<
S;E++){let D=3+Math.floor(i()*(s-6-2));if(x(D-2,D+2+1)){for(let z=D;z<D+2;z++)p(z,g,0),p(z,g+1,0);K.push({c0:D,c1:D+2-1}),A(D-2,D+2+1)}}}if(l>=9){let S=Math.floor(s/22);for(let E=0,O=0;E<S*6&&O<S;E++){
let D=2+Math.floor(i()*2),z=3+Math.floor(i()*(s-6-2*D));if(x(z-1,z+2*D)){for(let F=0;F<D;F++)for(let V=0;V<=F;V++)p(z+F,g-1-V,8),p(z+2*D-1-F,g-1-V,8);A(z-1,z+2*D),O++}}}if(l>=18){let S=Math.floor(s/30);
for(let E=0,O=0;E<S*8&&O<S;E++){let D=4+Math.floor(i()*Math.min(6,l/4)),z=4+Math.floor(i()*(s-9)),F=x(z-1,z+2);for(let V=1;V<=D+2&&F;V++)for(let ee=z-1;ee<=z+2;ee++)(!f(ee,g-V)||u(ee,g-V)!==0)&&(F=!1);
if(F){for(let V=1;V<=D;V++)p(z,g-V,8),p(z+1,g-V,8);p(z-1,g-D,5),p(z+2,g-D,5),A(z-1,z+2),O++}}}let w=[],k=o((S,E,O=3)=>{for(let D=0;D<=O;D++)if(u(S,E+D)!==0&&D>0)return!1;return u(S,E)===0},"clear");{let S=[];
for(let E=g-3;E>=1;E-=3)S.push(E);S[S.length-1]>1&&S.push(1),S.forEach((E,O)=>{let D=O===S.length-1,z=(O%2?0:3)+Math.floor(i()*2),F="";for(;z<s;){let V=D?3+Math.floor(i()*3):3+Math.floor(i()*2),ee=[];
for(let ne=z;ne<Math.min(s,z+V);ne++)ee.push(ne);let L=o(ne=>u(ne,E-1)===0&&(E<2||u(ne,E-2)===0),"head"),pe=ee.filter(ne=>f(ne,E)&&u(ne,E)===0&&L(ne)&&k(ne,E,2)),Y=ee.filter(ne=>f(ne,E)&&u(ne,E)===0&&
L(ne)&&k(ne,E,2)),Q=i();(D||O===0)&&(Q=0);let fe=Q<.52?"ledge":Q<.84?"brick":"qline";fe===F&&fe!=="ledge"&&(fe="ledge"),fe==="island"&&(E>g-4||Y.length<3||Y.some(ne=>!f(ne,E+1)||u(ne,E+1)!==0))&&(fe="\
ledge"),(fe==="brick"||fe==="qline")&&Y.length<3&&(fe="ledge");let ye=!1;if(fe==="ledge")for(let ne of pe)p(ne,E,5),ye=!0;else if(fe==="brick"){for(let Z of Y)p(Z,E,3);let ne=Y[1+Math.floor(i()*(Y.length-
2))];p(ne,E,4),ye=!0}else if(fe==="island"){for(let ne of Y)p(ne,E,1),p(ne,E+1,2);ye=!0}else{for(let ne=0;ne<Y.length;ne+=2)p(Y[ne],E,4);ye=!0}ye&&(F=fe),z+=V+(ye?2+Math.floor(i()*2):1)}})}let N=[];if(e>=
300&&l>=8)for(let S of[1,-1]){let E=Math.max(4,Math.floor(s/4)),O=[];for(let F=3;F<g-3;F++)for(let V=0;V<E;V++){let ee=S>0?s-1-V:V;(u(ee,F)===5||u(ee,F)===3)&&u(ee,F-1)===0&&u(ee-S,F-1)===0&&f(ee,F-1)&&
O.push([ee,F])}if(!O.length)continue;let[D,z]=O[Math.floor(i()*O.length)];p(D,z-1,7),N.push({c:D,r:z-1,x:D*24,y:m(z-1),timer:100+Math.floor(i()*200),dir:-S})}let C=null;if(s>=18){for(let S=s-5;S>s-11;S--)
if(u(S,g)===1&&u(S,g-1)===0&&u(S+1,g-1)===0){C={x:S*24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let S of K){let E=g-3,O=S.c0*24-40,D=(S.c1+1)*24-8+48;for(let z=Math.floor(O/24)-1;z<=Math.ceil(D/24);z++)
for(let F of[E,E-1])u(z,F)===5&&p(z,F,0);for(let z=Math.floor(O/24)-2;z<=Math.ceil(D/24)+1;z++)for(let F of[E-2,E-3])(u(z,F)===3||u(z,F)===4)&&p(z,F,5)}let R=[],B=[];for(let S=0;S<l;S++){let E=0;for(;E<
s;){let O=u(E,S);if(O===1||O===2||O===3||O===6||O===7||O===8){let D=E;for(;D+1<s&&[1,2,3,6,7,8].includes(u(D+1,S));)D++;R.push({x:E*24,y:m(S),w:(D-E+1)*24,h:24,kind:"tile"}),E=D+1}else if(O===4){let D={
c:E,r:S,x:E*24,y:m(S),active:!0,bump:0,reset:0};w.push(D),R.push({x:D.x,y:D.y,w:24,h:24,kind:"block",ref:D}),E++}else if(O===5){let D=E;for(;D+1<s&&u(D+1,S)===5;)D++;B.push({x:E*24,y:m(S),w:(D-E+1)*24,
h:8,kind:"ledge"}),E=D+1}else E++}}let M=[];for(let S of K){let E=m(g-3);if(E<48)continue;let O=S.c0*24-40,D=(S.c1+1)*24-8,z={x:O,y:E,w:48,h:8,x0:O,x1:D,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};M.push(z),
B.push(z)}let I={W:e,H:t,cols:s,rows:l,oy:c,gTop:g,grid:d,at:u,solids:R,oneways:B,surfaces:[],edges:new Map,blocks:w,pipes:v,pits:K,movers:M,cannons:N,flag:C,rng:i,groundY:m(g)};Sx(I),Mx(I),Ox(I),I.steps=
Ix(I,f),qx(I,i),I.decos=[];for(let S=0;S<s;S++){if(u(S,g)!==1||u(S,g-1)!==0)continue;let E=i();E<.22?I.decos.push({type:"bush",x:S*24,y:I.groundY}):E<.36?I.decos.push({type:"flower",x:S*24+4,y:I.groundY,
ph:Math.floor(i()*60)}):E<.42&&I.decos.push({type:"tree",x:S*24,y:I.groundY})}return I}o(Ux,"buildLevel");var Gx={pickGoal(e){let t=this.L,n=this.girl,r=uo(t,e.id),i=[],s=o((m,f,g)=>{let b=null;for(let A of t.surfaces)m>=A.x0-2&&m<=A.x1+2&&A.y>=f&&A.y-f<=g&&(!b||A.y<b.y)&&(b=A);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let f=s(m.x+6,m.y+16,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&i.push({kind:"\
coin",ref:m,s:f,x:m.x+6,jump:m.y+16<f.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let f=m.live.filter(b=>b.on).length;if(!f||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&i.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let f=s(
m.x+24/2,m.y+24,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&i.push({kind:"block",ref:m,s:f,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let f=s(m.x+11,m.y+m.h-1,40);if(!f)continue;
let g=r.dist.get(f.id);g!==void 0&&i.push({kind:"item",ref:m,s:f,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let f=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,f/2400);if(g<.25)continue;let b=Math.abs(m.y-t.groundY)<1,A=(t.groundY-m.y)/t.groundY;i.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(b?1.5:1+.35*A),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of i){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let f=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));f>p&&(p=f,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,i="jump"){let s=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=i!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let f=l.y+28,g=wt(s,l,!1);if(r.path){let b=r.
path(p+1);u.x=b.x-2,u.y=b.y}else u.x+=r.vx;if(!d&&Ze(l,u)){if(!(r.stompable&&l.vy>0&&f<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let b=r.path?r.path(p+10):null,A=b?{x:b.x-2,y:b.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!Ze(l,A))&&!!co(s,l.x+10/2,l.y+28)}if(l.y>s.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,i=n.y+28;for(let s of this.enemies)if(s.state==="walk"&&
Math.abs(s.x+s.w/2-r)<110&&Math.abs(s.y+s.h-i)<64&&!this.safeJump(r,i,e,{x:s.x,y:s.y,w:s.w,h:s.h,vx:s.vx,path:this.enemyPath(s),stompable:s.kind!=="spiny"},t))return!1;for(let s of this.bullets)if(Math.
abs(s.x+8-r)<120&&Math.abs(s.y-i)<140&&!this.safeJump(r,i,e,{x:s.x,y:s.y,w:s.w,h:s.h,vx:s.vx,stompable:!0},t))return!1;for(let s of this.bats){if(s.dead)continue;let l=o(d=>({x:s.x+1+s.vx*d,y:s.baseY+
Math.sin((s.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>i-170&&c.y<i+20&&!this.safeJump(r,i,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let i=t-(r.x+8);if(Math.sign(i)===Math.sign(r.vx)&&Math.abs(i)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if($d(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if($d(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let i=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let s=Math.sign(t-i)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!s&&Math.sign(i-t)===Math.sign(e.vx)&&e.vx!==0;if(s&&Math.abs(i-t)<64||l&&Math.abs(i-t)<32){let c=Math.sign(i-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?i+r.vx*22:i+c,alt:[i+c,i+r.vx*22,i+c*1.6,t],stomp:d,from:i,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let i=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(i-t)<64&&Math.sign(t-i)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:i,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let i=r.x+11,s=r.baseY+Math.sin(r.t*.045)*20;if(s+12>e.y-4&&s<n&&Math.abs(i-t)<64&&Math.
sign(t-i)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:i,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:co(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let i=e.ground&&!e.ground.mover?co(this.L,t,n):null;if(!i){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Qn(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let s=uo(this.L,i.id),l=this.L.surfaces.filter(c=>s.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:s.dist.get(c.id)},e.goalT=900,e.paths=s,e.pathsFrom=i.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,i=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,i)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,i))}else if(e.ground){
let c=e.ground.mover?null:co(t,r,i),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,i,m,d.box):(()=>{let f=Qn(
t,r,i,"jump",m);return f&&f.s&&f.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=uo(t,c.id),e.pathsFrom=c.id);let m=Dx(
e.paths,c.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let b of f){let A=Qn(t,r,i,"jump",r+b);if(A&&A.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
m*40,-m*40,m*70,-m*70]){let A=Qn(t,r,i,"walk",r+b);if(A&&A.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let s=wt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=s.ground,e.dist=(e.dist||0)+Math.abs(e.vx),s.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),s.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,s.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),s.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),s.bumped&&s.bumped.kind==="block"&&this.bumpBlock(s.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&Ze(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)Ze(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var zx={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,i={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},s=!1;for(let l=0;l<80;l++){let c=wt(t,i,!1);if(c.
wall)break;if(c.ground){s=Math.abs(i.y-e.y)<30;break}}s||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=wt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let i=0;i<t;i++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=i=>r[Math.min(r.length-1,Math.max(0,i-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let s of e.pipes)if(!(--s.timer>0)&&(s.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-s.x-14)<40&&Math.abs(l.y-s.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:s.x+24-d[0]/2,y:s.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*s.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:s.y,hopT:40+Math.floor(n()*60),dir:s.dir})}let i=e.surfaces.filter(s=>s.x1-s.x0>=72&&
s.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&i.length&&!this.enemies.some(s=>s.dropped)){let s=i[Math.floor(n()*i.length)],l={x:s.x0,w:s.x1-s.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let s of this.enemies){if(s.t++,s.state==="emerge"){s.y-=.35,s.y+s.h<=s.pipeY&&(s.y=s.
pipeY-s.h,s.state="walk",s.noTurn=90);continue}if(s.noTurn>0&&s.noTurn--,s.state==="squish"){s.t>30&&(s.dead=!0);continue}if(s.state==="flip"){s.vy+=.25,s.y+=s.vy,s.x+=s.vx,s.y>this.H+20&&(s.dead=!0);
continue}if(s.state==="leave"){s.x+=s.vx,++s.leaveT>50&&(s.dead=!0);continue}if(s.kind==="blob"&&(this.blobStep(s),s.dead))continue;let l=s.kind==="blob"?s.res:wt(e,s,!1);if(l.wall&&s.t>500&&e.pipes.some(
c=>s.y+s.h>c.y&&s.y<c.y+c.h*24&&(s.vx>0?Math.abs(s.x+s.w-c.x)<3:Math.abs(s.x-c.x-48)<3))){s.state="leave",s.leaveT=0;continue}if(l.wall&&s.kind!=="blob"&&(s.vx=-s.vx),e.tunnel&&l.ground&&Math.abs(s.y+
s.h-e.groundY)<1){let c=s.vx>0?s.x+s.w:s.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(s.x+s.w>e.tunnel.x0&&s.x<e.tunnel.x1&&s.inTunnel)&&(s.vx=-s.vx,s.x+=s.vx*2,s.kind==="blob"&&(s.dir=-(s.dir||1))),s.inTunnel=s.
x+s.w>e.tunnel.x0&&s.x<e.tunnel.x1}if(l.ground&&s.edgeTurn&&!(s.noTurn>0)&&s.kind!=="blob"){let c=s.vx>0?s.x+s.w+1:s.x-1;Nx(e,c,s.y+s.h+1)||(s.vx=-s.vx)}s.y>e.groundY+16&&(s.dead=!0,this.parts.push({type:"\
splash",x:s.x+10,y:e.groundY+14,t:0,life:22})),Ze(t,s)&&(s.kind!=="spiny"&&t.vy>0&&t.y+28-s.y<11?(this.kill(s,!1),t.vy=-4.2,this.sparkle(s.x+7,s.y),this.replanAir()):t.power>0?this.kill(s,!0):t.inv===
0&&this.hit(!1,s.kind))}for(let s=0;s<this.enemies.length;s++)for(let l=s+1;l<this.enemies.length;l++){let c=this.enemies[s],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!Ze(c,d)||Math.abs(
c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies=this.enemies.filter(s=>!s.dead);for(let s of this.bats){if(s.dead){--s.dead===0&&(s.x=s.vx>0?-16:
this.W+2,s.t=0);continue}s.t++,s.x+=s.vx,s.x>this.W+20&&(s.x=-20),s.x<-20&&(s.x=this.W+20);let l={x:s.x+1,y:s.baseY+Math.sin(s.t*.045)*20,w:20,h:12};Ze(t,l)&&(t.vy>0&&t.y+28-l.y<10?(s.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(s.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let s of e.cannons)--s.timer>0||(s.timer=200+
Math.floor(n()*220),this.bullets.push({x:s.dir<0?s.x-17:s.x+27,y:s.y+5,vx:1*s.dir,w:16,h:11}),this.parts.push({type:"dust",x:s.dir<0?s.x-4:s.x+28,y:s.y+10,vx:.3*s.dir,vy:-.2,t:0,life:14}));for(let s of this.
bullets)s.x+=s.vx,Ze(t,s)&&(t.vy>0&&t.y+28-s.y<9?(s.dead=!0,t.vy=-4.2,this.addScore(200,s.x,s.y),this.replanAir()):t.power>0?s.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(s.x<-20||s.x>this.W+20)&&(s.dead=
!0);this.bullets=this.bullets.filter(s=>!s.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Wx={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},tl={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Wx,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Wx,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var Vk=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],eu=Vk.map(e=>[...e].reverse().join("")),Qk=22,nl=12,rl=15,tu=o(([e,t])=>[Qk-1-e,t],"ngM"),nu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(tu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(tu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(tu)},jx=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],Xk={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Hx(){return Array.from({length:40},()=>Array(30).fill("."))}o(Hx,"ngGrid");function Xn(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(Xn,"ngPut");function _s(e,t,n,r){t.forEach((i,s)=>{for(let l=0;l<i.length;l++)i[l]!=="."&&Xn(e,n+l,r+s,i[l])})}o(_s,"ngStamp");function ru(e,t,n,r,i,s){t=Math.round(t),n=Math.round(n),r=Math.round(r),
i=Math.round(i);let l=Math.abs(r-t),c=-Math.abs(i-n),d=t<r?1:-1,u=n<i?1:-1,p=l+c;for(;Xn(e,t,n,s),!(t===r&&n===i);){let m=2*p;m>=c&&(p+=c,t+=d),m<=l&&(p+=l,n+=u)}}o(ru,"ngLine");function $s(e,t,n,r,i,s){
ru(e,t,n,r,i,s),ru(e,t+1,n,r+1,i,s)}o($s,"ngThick");var ol=o(e=>e*Math.PI/180,"ngRad");function Fx(e,t,n,r,i,s){let l=e+Math.sin(ol(n))*i,c=t+Math.cos(ol(n))*i,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(ol(
d))*s,ey:c+Math.cos(ol(d))*s}}o(Fx,"ngLimb");function Yx(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([i,s])=>e[n+s]&&e[n+s][r+i]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Yx,"ngOutline");function sl(e,t,n=()=>!0){let r=Hx();t(r),Yx(r);for(let i=0;i<40;i++)for(let s=0;s<30;s++)r[i][s]!=="."&&n(s,i,r[i][s])&&(e[i][s]=r[i][s])}o(sl,"n\
gLayer");var po={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Lx(e){let t=Hx(),n=14,r=3,i=4,s=38-r-i+(e.bob||0),l=["b","f"].map(R=>{let[B,M]=e.legs[R];return{k:R,...Fx(n+(R==="f"?1:-2),s,B,-M,
r,i)}}),c=e.lift==null?38-Math.max(...l.map(R=>R.ey)):-e.lift;s+=c;for(let R of l)R.ky+=c,R.ey+=c;let d=e.lean||0,u=s-2,p=u-jx.length,m=p+1,f=n-nl+d,g=p-eu.length+1+(e.lag||0),b=o(R=>{let B=n+d+(R==="\
f"?po.dx:-po.dx),[M,I]=e.arms[R];return{sx:B,...Fx(B,m+1,M,I,po.upper,po.fore)}},"arm"),A=o((R,B)=>{let M=po.thick?$s:ru,I=po.ink||"W";M(R,B.sx,m+1,B.kx,B.ky,I),M(R,B.kx,B.ky,B.ex,B.ey,I),po.hand&&Xn(
R,B.ex,B.ey+1,"W")},"drawArm"),x=o((R,B,M)=>{let I=Math.round(B.ex),S=Math.round(B.ey)+1;for(let E=-1;E<=(M?2:1);E++)Xn(R,I+E,S,"K");Xn(R,I,S-1,"K"),Xn(R,I+1,S-1,"K")},"shoe"),v=eu.slice(rl),y=v.map(R=>R.
slice(0,nl-1)),K=v.map(R=>".".repeat(nl-1)+R.slice(nl-1));_s(t,y,f,g+rl);let w=b("b");sl(t,R=>A(R,w));let k=l[0];sl(t,R=>{$s(R,n-2,s,k.kx,k.ky,"W"),$s(R,k.kx,k.ky,k.ex,k.ey,"W")}),x(t,k,!1),_s(t,Xk[e.
skirt||"still"],n-6,u),_s(t,jx,n-5+d,p);let N=l[1];if(sl(t,R=>{$s(R,n+1,s+1,N.kx,N.ky,"W"),$s(R,N.kx,N.ky,N.ex,N.ey,"W")},(R,B,M)=>!(M==="K"&&B<s+1)),x(t,N,!0),_s(t,eu.slice(0,rl),f,g),_s(t,K,f,g+rl),
e.blink)for(let[R,B]of nu.open)Xn(t,f+R,g+B,"W");if(e.eyes==="x"){for(let[R,B]of nu.hurtW)Xn(t,f+R,g+B,"W");for(let[R,B]of nu.hurtK)Xn(t,f+R,g+B,"K")}let C=b("f");return sl(t,R=>A(R,C)),Yx(t),t.map(R=>R.
join(""))}o(Lx,"ngDraw");var Zk=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,i=o(s=>[38*Math.sin(s),12+62*Math.max(0,Math.cos(s))*(.6+.4*Math.max(0,Math.sin(s)+.4))],"leg");e.run.push({legs:{f:i(r),b:i(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Vx(){let e={};for(let[t,n]of Object.entries(Zk))e[t]=Array.isArray(n)?n.
map(Lx):Lx(n);return e}o(Vx,"ngFrames");var Qx=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Xx=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Zx=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],ou=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Jx=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],_x=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],su=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],$x=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var e0=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],t0=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],n0=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],r0=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],o0=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],s0=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function _n(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(_n,"canvas");function Jn(e,t){let n=_n(e[0].length,e.length),r=n.getContext("2d");return e.forEach((i,s)=>{for(let l=0;l<
i.length;l++){let c=i[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,s,1,1))}}),n}o(Jn,"sprite");function Jk(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),i=e.width,s=e.height,
l=o((d,u)=>d>=0&&u>=0&&d<i&&u<s&&r.data[(u*i+d)*4+3]>0,"on"),c=[];for(let d=0;d<s;d++)for(let u=0;u<i;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}o(Jk,"outlined");function Zn(e,t){let n=Jn(e,t);return[n,i0(n)]}o(Zn,"pair");function i0(e){let t=_n(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(i0,"flipped");var _k=Vx();function a0(e){let t=tl[e],n=o((s,l)=>{let c=s[0].length+2,d=Jn([".".repeat(c),...s.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
Jk(d,t.girlLine),[d,i0(d)]},"pairO"),r=o(s=>Object.fromEntries(Object.entries(_k).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,s)):n(c,s)])),"set"),i=r(t.girl);return i.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:i,bug:e0.map(s=>Zn(s,t.bug)),bugFlat:Zn(t0,t.bug),spiny:n0.map(s=>Zn(s,t.spiny)),blob:r0.map(s=>Zn(s,t.blob)),blobFlat:Zn(o0,t.blob),bat:s0.map(s=>Zn(s,t.bat)),bullet:Zn(Xx,t.bullet),cannon:Zn(
Jx,t.cannon),coin:Qx.map(s=>Jn(s,t.coin)),coinHud:Jn(_x,t.coin),wing:Zn(Zx,t.wing),heart:Jn(su,{K:t.hud[0],R:t.hud[2]}),heartOff:Jn(su,{K:t.hud[0],R:t.hud[4]}),spark:$x.map(s=>Jn(s,{W:t.spark})),q:Jn(
ou,{K:t.block[3]}),qHi:Jn(ou,{K:t.block[2]})}}o(a0,"makeSprites");var $k={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},e2={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},ei=new Map;function l0(e,t){return ei.has(e)||(ei.size>300&&ei.clear(),ei.set(e,t())),
ei.get(e)}o(l0,"remember");function il(e,t){return l0(`t|${e}|${t}`,()=>{let n=_n(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((i,s)=>{($k[i]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(s*6+u,d,1,1)})}),n})}o(il,"pixelText");function c0(e,t){return l0(`s|${e}|${t}`,()=>{let n=_n(e.length*4+2,7),r=n.getContext("2d");for(let i=0;i<e.length;i++){
let s=e2[e[i]];if(s)for(let l=0;l<15;l++){if(s[l]!=="1")continue;let c=i*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(c0,"smal\
lText");function d0(e,t){let n=e.p,r=e.W,i=e.H-10,s=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,i,r,10),t.fillStyle=n.hud[4],t.fillRect(0,i,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?s.heart:
s.heartOff,l,i+2),l+=9;l+=6,t.drawImage(s.coinHud,l,i+1),l+=10;let c=il("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,i+2),l+=c.width+6;let d=il("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=il("DEMO PLAY",n.hud[3]),p=il("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,i+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<m-8&&t.drawImage(d,f,i+2),r>420&&
l+14+p.width<f-12&&t.drawImage(p,l+14,i+2)}o(d0,"drawHud");var t2=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),u0={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=tl[e],this.spr=a0(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,i=_n(t,n+2),s=i.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);s.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],s.fillRect(c,l,1,1)}return i},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let i=this.bg=_n(n,r),s=i.getContext("2d");{let m=t.sky.length,f=s.createImageData(n,r),g=t.sky.map(t2);for(let b=0;b<
r;b++){let A=b/r*m,x=Math.min(m-1,Math.floor(A)),v=A-x;for(let y=0;y<n;y++){let K=x;x<m-1&&v>.78&&(K=(y+b)%2===0?x+1:x),x<m-1&&v>.9&&(K=x+1-((y+b*3)%4===0?1:0));let w=(b*n+y)*4,k=g[K];f.data[w]=k[0],f.
data[w+1]=k[1],f.data[w+2]=k[2],f.data[w+3]=255}}if(s.putImageData(f,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let A=b/4%2*2;A<n;A+=4)s.fillStyle=t.dither,s.fillRect(A,b,1,1);if(t.moon){let b=Math.round(
n*.84),A=Math.round(Math.min(40,r*.14));s.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let v=-9;v<=9;v++)v*v+x*x<=81&&(v+4)**2+(x-2)**2>40&&s.fillRect(b+v,A+x,1,1)}}if(this.stars=[],t.stars){let m=Math.
round(n*r/1500);for(let f=0;f<m;f++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((m,f,g,b,A,x)=>{s.fillStyle=x;for(let v=0;v<n;v++){let y=Math.round(f+m*(.5+.5*Math.sin(v*g+A))+m*.35*Math.sin(v*b+A*2));s.fillRect(v,l-y,1,y)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=_n(n,r),u=d.getContext("2d"),p=o(m=>m===1||m===2||m===3||m===4||m===6||m===7||
m===8,"isSolidTop");for(let m of e.decos)m.type==="tree"&&this.drawTree(u,m.x,m.y);for(let m=0;m<e.rows;m++)for(let f=0;f<e.cols;f++){let g=e.at(f,m),b=f*24,A=e.oy+m*24;g===1?this.drawGround(u,b,A,!p(
e.at(f,m-1)),e.at(f-1,m)===0,e.at(f+1,m)===0):g===2?this.drawDirt(u,b,A,e.at(f-1,m)===0,e.at(f+1,m)===0,m<e.gTop&&e.at(f,m+1)===0):g===3?this.drawBrick(u,b,A):g===5?this.drawLedge(u,b,A,e.at(f-1,m)!==
5,e.at(f+1,m)!==5):g===8&&this.drawStone(u,b,A)}for(let m of e.pipes)this.drawPipe(u,m.x,m.y,m.h);for(let m of e.cannons)this.drawCannon(u,m.x,m.y,m.dir);e.flag&&this.drawPole(u,e.flag);for(let m of e.
decos)m.type==="bush"&&this.drawBush(u,m.x,m.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.spr,i=this.frame;e.imageSmoothingEnabled=!1,e.clearRect(0,0,this.W,this.H),e.drawImage(this.bg,0,0);for(let l of this.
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(c0(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||d0(this,e)},px(e,t,n,r,i=1,s=1){e.fillStyle=t,e.fillRect(n,r,i,s)},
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
e,i.ledge[2],t+s,n+4,2,2)}};var ti=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=_a(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Ux(t,n,this.seed,r);let i=this.L;this.coins=i.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of i.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let s=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<s;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=i.surfaces.filter(u=>Math.abs(u.y-i.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||i.surfaces[0];this.spawnSurface=
c;let d=uo(i,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let i=this.
rng,s=26+Math.floor(i()*26),l=10+Math.floor(i()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+i()*(s-12),cy:l-4-i()*(l-8),r:4+i()*(l*.55)});return c.push({cx:s/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:s,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(wt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(ti.prototype,Gx,zx,u0);var p0={id:"platformer",css:[Kx],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let i=Bx({host:e,canvasEl:r,
makeWorld:o(s=>new ti(s),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{i(),r.remove()}}};var al=[p0];var f0=`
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
`;var m0=`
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
`;var h0=`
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
`;var g0=`
@media (prefers-reduced-motion:no-preference) {
  .cs-page[data-first-run-handoff] .cs-b-new { animation:cs-first-game-enter .65s ease-out both }
  @keyframes cs-first-game-enter { from {opacity:0} to {opacity:1} }
}

/* header: wordmark, one segmented control, the update chip */
.cs-refresh { border:0; background:transparent; color:var(--ui-text-secondary); cursor:pointer; padding:4px; }
.cs-top { align-items: center; background: var(--ui-bg-editor); border-bottom: 1px solid var(--ui-stroke-tertiary); display: grid; gap: 24px; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\
 padding: 14px clamp(16px, 3.5cqi, 64px); position: sticky; top: 0; z-index: 10; }
.cs-brand { all: unset; color: var(--ui-text-primary); cursor: pointer; font: 700 18px/.9 ${gn}; letter-spacing: .04em; text-transform: uppercase; white-space: nowrap; }
.cs-brand span { color: var(--ui-accent); }
.cs-brand:hover span { text-decoration: underline; text-underline-offset: 4px; }
.cs-brand:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 4px; }
.cs-seg { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: inline-flex; margin: 0 auto; }
.cs-seg button { align-items: center; appearance: none; background: transparent; border: 0; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; font: 700 10.5px/1 ${$}; gap: 7px; le\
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
.cs-chip { align-items: center; background: var(--ui-bg-quaternary); color: var(--ui-text-secondary); display: inline-flex; font: 400 11px/1 ${$}; gap: 6px; padding: 5px 8px; white-space: nowrap; }
.cs-chip > i { background: var(--ui-text-quaternary); display: block; flex: none; height: 6px; width: 6px; }
.cs-chip.good > i { background: var(--ui-green); }
.cs-chip.warn > i { background: var(--ui-yellow); }
.cs-chip.bad > i { background: var(--ui-red); }
.cs-chip.accent > i { background: var(--ui-accent); }
.cs-tag { font: 700 9.5px/1 ${$}; letter-spacing: .1em; padding: 4px 6px; text-transform: uppercase; white-space: nowrap; }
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
.cs-key { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-tertiary); font: 700 10px ${$}; padding: 2px 5px; }
.cs-note { align-items: center; display: flex; flex-wrap: wrap; gap: 10px; }
/* a page's tab bar (app/page-view.js), for pages that declare tabs */
.cs-tabs { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 4px; margin-top: -10px; }
.cs-tabs button { appearance: none; background: none; border: 0; border-bottom: 2px solid transparent; color: var(--ui-text-tertiary); cursor: pointer; font: 700 10.5px/1 ${$}; letter-spacing: .12em; \
padding: 8px 12px; text-transform: uppercase; }
.cs-tabs button:hover { color: var(--ui-text-primary); }
.cs-tabs button.on { border-bottom-color: var(--ui-accent); color: var(--ui-text-primary); }
.cs-tabs button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-tab-body { display: contents; }
`;var b0=`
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
.cs-upd-ver { align-items: center; color: var(--ui-text-secondary); display: flex; font: 700 11px ${$}; gap: 8px; letter-spacing: .1em; }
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
.cs-upd-relh b { color: var(--ui-text-primary); font: 700 12px ${$}; letter-spacing: .08em; }
.cs-upd-relh span { color: var(--ui-text-tertiary); font: 11px ${$}; }
.cs-upd-grp { display: flex; flex-direction: column; gap: 6px; }
.cs-upd-tag { align-self: flex-start; border-radius: 3px; font: 700 9.5px ${$}; letter-spacing: .14em; padding: 2px 6px; text-transform: uppercase; }
.cs-upd-tag[data-kind=new] { background: color-mix(in srgb, var(--ui-accent) 16%, transparent); color: var(--ui-accent); }
.cs-upd-tag[data-kind=fixed] { background: color-mix(in srgb, var(--ui-green) 14%, transparent); color: var(--ui-green); }
.cs-upd-grp ul { display: flex; flex-direction: column; gap: 5px; margin: 0; padding-left: 18px; }
.cs-upd-grp li { color: var(--ui-text-secondary); font-size: 13.5px; line-height: 1.45; }
.cs-upd-link { align-self: flex-start; margin: 0 24px 12px; }
.cs-upd-foot { align-items: center; border-top: 1px solid var(--ui-stroke-secondary); display: flex; flex-wrap: wrap; gap: 10px; padding: 14px 24px; }
.cs-upd-card .cs-upd-foot { padding: 12px 18px; }
.cs-upd-fill { flex: 1; }
.cs-upd-note { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-upd-ok { align-items: center; color: var(--ui-green); display: flex; font: 700 11px ${$}; gap: 8px; letter-spacing: .12em; text-transform: uppercase; }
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
.cs-upd-pre { background: var(--ui-bg-quaternary); font: 11.5px/1.5 ${$}; margin: 0; max-height: 160px; overflow: auto; padding: 8px 10px; white-space: pre-wrap; }
`;var x0="";function n2(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Va,g0,b0,m0,Qa,h0,...al.flatMap(n=>n.css??[]),...e.flatMap(t),f0].join("")}o(n2,"composeStyles");
function A0(e){x0=n2(e)}o(A0,"installPageStyles");function ll(){return a("style",{children:x0})}o(ll,"PageStyle");var y0=we(!0),$n=we(0),ni=we({}),cl=we({}),fo=new Map,iu=new Set,au=o(e=>`side:${e}`,"sideSurface"),w0=o(e=>`${j}.emulator.${e}`,"sideKey");var dl=o((e,t)=>cl.set({...cl.get(),[e]:t}),"wait");function ul(e,t){if(!t||typeof T.openWorkspace!="function")return!1;let n=w0(t.id),r=au(t.id),i=document.documentElement.dataset.shell==="portal";i?
dl(t.id,!0):Xt(r);try{let s=T.openWorkspace(n,{...i?{surface:"tool-panel",tabLead:o(()=>a(G,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(o2,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{fo.delete(t.id),dl(t.id,!1),kn(r)},"onClose")});return fo.set(t.id,typeof s=="function"?s:()=>{}),
!0}catch(s){return dl(t.id,!1),kn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(s?.message??s)),!1}}o(ul,"openSideEmulator");function r2(e){let[t,n]=P(typeof ResizeObserver!=
"function");return q(()=>{if(typeof ResizeObserver!="function")return;let r=new ResizeObserver(([i])=>n(i.contentRect.width>0));return r.observe(e.current),()=>r.disconnect()},[]),t}o(r2,"useOnScreen");
function o2({ctx:e,initialGame:t,paneId:n}){let r=t.id,i=r===ht,s=au(r),l=te(Qt),c=te($n),[d]=P(()=>typeof T.paneVisibility=="function"?T.paneVisibility(n):y0),u=W(null),p=r2(u),m=te(d)!==!1&&p,f=!!te(
cl)[r],g=l===s,b=g&&m&&!i;q(()=>{m&&(f||l===null)&&(dl(r,!1),Xt(s))},[l,m,f]),q(()=>()=>kn(s),[]);let A=ge({queryKey:[j,"gameBuildStatus","side",r],queryFn:o(()=>Tb(r),"queryFn"),enabled:b,refetchInterval:b?
5e3:!1,staleTime:2e3,retry:!1}),x=W({checking:b,tick:c}),v=A.data?.code==="NO_GAME",y=A.data?.summary===!0;q(()=>Eo("games.removed",Q=>Q?.id===r&&void A.refetch?.()),[r]),q(()=>{if(!v)return;if(y&&!A.
isError&&!A.isFetching){fo.get(r)?.();return}if(y)return;let Q=!1;return jr().then(fe=>{let ye=fe.games.some(ne=>ne?.id===r)||(fe.unavailable??[]).includes(r);!Q&&!ye&&fo.get(r)?.()}).catch(()=>{}),()=>{
Q=!0}},[v,y,A.isError,A.isFetching]),q(()=>{let Q=x.current;x.current={checking:b,tick:c},b&&(!Q.checking||c!==Q.tick)&&A.refetch?.({cancelRefetch:Q.checking})},[b,c]);let K=i?Ai:A.data?.game??(A.data?.
code==="NO_GAME"?{id:r,title:t.title}:t),[w,k]=P(0),[N,C]=P(null),[R,B]=P(!1),M=te(ni)[r]??null,I=W(M?.seq??0),[S,E]=P(null);q(()=>{let Q=M?.seq??0;Q!==I.current&&(I.current=Q,C(null),k(fe=>fe+1))},[M?.
seq]);let O=M?.note&&S!==M.seq?M.note:null,D=jo({scope:"side",id:r,reload:w,game:A.data?.game,queryFn:o(async()=>(await Bt(Gr,{id:r},3e4)).data,"queryFn"),enabled:g}),z=W(null),F=W(null),V=A.isError?null:
zo(A.data?.game,D.data),ee=!!(g&&V&&N!==V),L=g&&D.data?.url?`${r}:${w}:${D.data.url}`:null,pe=cr({ctx:e,frameKey:L,frameRef:z,onAnnotate:o(Q=>xa(e,K,Q),"onAnnotate"),scopeRef:u,visible:g&&m}),Y=!!A.data?.
device?.hardwareEnabled;return h("div",{className:"cs-page cs-side","data-page":"emulator",ref:u,children:[a(ll,{},"style"),...g?[a(Za,{capturesOpen:R,ctx:e,focused:pe.focused,game:K,hardwareOn:Y,onAsk:o(
()=>Aa(e,K,pe.snap),"onAsk"),onFull:o(()=>{F.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onToggleCaptures:o(()=>B(Q=>!Q),"onToggleCaptures"),player:D},"bar"),O?h("div",{className:"cs-si\
de-note",role:"note",children:[a(G,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:O}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>E(M.seq),
"onClick"),title:"Dismiss",type:"button",children:a(G,{name:"close",size:12})})]},"note"):null,a(Ar,{game:K,onRefresh:o(()=>k(Q=>Q+1),"onRefresh"),player:D,refreshing:D.isFetching},"notice"),a(yr,{ctx:e,
frameKey:L,frameRef:z,game:K,player:D,ready:pe.frame.ready,stageRef:F,visible:!0,over:a(Ja,{capturesOpen:R,game:K,onLater:o(()=>C(V),"onLater"),onReload:o(()=>k(Q=>Q+1),"onReload"),rebuilt:ee},"over")},
"player")]:[a(Wo,{onBring:o(()=>Xt(s),"onBring"),where:"Playing in hermretro"},"away")]]})}o(o2,"SideEmulator");function v0({ctx:e,game:t,canMovePlayer:n}){let r=typeof T.openWorkspace=="function";return h("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?h(U,{onClick:o(()=>{n()&&ul(e,t)&&document.documentElement.dataset.shell==="portal"&&T.navigate("/")},"onClick"),
size:"sm",variant:"ghost",children:[a(G,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(v0,"SideEmulatorRow");function s2(e){let t=e?.name==="tool_call"?Ft(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==hs||e.error)return null;let n=on(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(s2,"presentedGame");function k0(e,{gameId:t,title:n,note:r,presentedAt:i},{fromBuild:s=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${i??""}`;if(i!=null&&
iu.has(u))return!1;iu.add(u);let p=ni.get();if(Number.isFinite(i)&&p[t]?.t!=null&&i<p[t].t)return!1;let f={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:i??null};return ni.set(
{...p,[t]:f}),On("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),$n.set($n.get()+1),s||dc()===t?!1:ul(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(k0,"presentGame");
function E0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof T.onEvent=="function"?T.onEvent:null;if(!t)return;let n=performance.now(),r=null,i=null;t("tool.complete",s=>{let l=s?.payload;if(!l||
s.replayed)return;let d=(l.name==="tool_call"?Ft(l.tool_id??null,"tool_call",l.args)[0]:null)?.name??l.name;if(df.has(d))$n.set($n.get()+1);else if(d===hs){let u=s2(l);u&&k0(e,u,{fromBuild:u.buildConversation===
!0||As(s.session_id),sessionId:s.session_id})}}),t("message.complete",s=>{if(s?.replayed)return;i?.();let l=o(async()=>{$n.set($n.get()+1);let d,u=r;try{d=(await Bt(vi,{since:u??0})).data}catch{return}
if(!d?.ok)return;Number.isFinite(d.now)&&(r=Math.max(r??0,d.now-1));let p=u??(Number.isFinite(d.now)?d.now-(performance.now()-n)/1e3-5:0),m=Array.isArray(d.presentations)?d.presentations:[],f=new Map;
for(let g of m)g&&typeof g.gameId=="string"&&g.thisProfile!==!1&&g.t>p&&f.set(g.gameId,g);for(let g of f.values()){let b=g.buildConversation===!0||As(g.sessionId)||As(g.conversationId);k0(e,{gameId:g.
gameId,title:g.title,note:g.note,presentedAt:g.t},{fromBuild:b,fromHistory:!0,sessionId:g.sessionId,conversationId:g.conversationId})}},"run"),c=e.setTimeout?.(()=>{l()},600);i=typeof c=="function"?c:
null}),e.onDispose?.(()=>{for(let s of[...fo.values()])try{s()}catch{}})}o(E0,"watchBuilds");function K0({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:i}=je(wr);return[a(Za,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&i,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Ar,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(K0,"Emulator");function S0({shell:e}){let{player:t}=e,{actionsReady:n}=je(wr);return a(Ja,{capturesOpen:e.backend==="ok"&&n&&t.capturesOpen,game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.
rebuilt})}o(S0,"EmulatorOverPlayer");var N0=`
/* emulator: bar above ModRetro's real player */
.cs-rp-over { bottom: 0; display: flex; flex-direction: column; left: 0; position: absolute; right: 0; z-index: 2; }
.cs-reload { align-items: center; animation: cs-watch-in .2s ease-out; background: var(--ui-bg-secondary); box-shadow: 0 -1px 0 var(--ui-stroke-tertiary); color: var(--ui-text-primary); display: flex;\
 flex-wrap: wrap; gap: 12px; padding: 10px clamp(12px, 2cqi, 32px); }
.cs-reload .dot { animation: cs-pulse 1.2s ease-in-out infinite; background: var(--ui-accent); flex: none; height: 8px; width: 8px; }
@keyframes cs-pulse { 50% { opacity: .3; } }
.cs-rp-bar { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; gap: 6px; padding: 8px clamp(12px, 2cqi, 32px); }
.cs-rp-focus { align-items: center; color: var(--ui-text-quaternary); display: inline-flex; font: 700 9.5px ${$}; gap: 6px; letter-spacing: .1em; padding: 0 8px; text-transform: uppercase; }
.cs-rp-focus i { background: var(--ui-text-quaternary); border-radius: 50%; height: 7px; width: 7px; }
.cs-rp-focus.on { color: var(--ui-green); }
.cs-rp-focus.on i { background: var(--ui-green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-green) 25%, transparent); }
.cs-rp-caps { animation: cs-watch-in .2s ease-out; background: linear-gradient(var(--ui-bg-quaternary), var(--ui-bg-quaternary)), var(--ui-bg-editor); border-top: 1px solid var(--ui-stroke-tertiary); \
display: flex; gap: 12px; overflow-x: auto; padding: 12px clamp(12px, 2cqi, 32px); }
.cs-rp-caps figure { display: flex; flex: none; flex-direction: column; gap: 4px; margin: 0; }
.cs-rp-caps img, .cs-rp-caps video { aspect-ratio: auto 10 / 9; background: var(--ui-bg-tertiary); height: 120px; image-rendering: pixelated; }
.cs-rp-caps figcaption { color: var(--ui-text-tertiary); font: 10px ${$}; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
`;function i2({shell:e,canMovePlayer:t}){return a(v0,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(i2,"BelowPlayer");function a2({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(a2,"EmulatorBadge");var C0={id:"emulator",label:"Emulator",Page:K0,Badge:a2,pad:"flush",BelowPlayer:i2,OverPlayer:S0,css:[N0],register:E0,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var oi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Or=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function mo(e){if(!Or(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(mo,"d\
uration");var si=o(e=>Or(e)?`$${e.toFixed(2)}`:"—","usd"),it=o(e=>Or(e)?e.toLocaleString("en-US"):"—","count");function pl(e){return Or(e)?e<1e4?it(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(pl,"compact");function vt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(vt,"batchTitle");var En=o(e=>Or(e.started)?new Date(e.started*1e3).toLocaleString("en-US",{month:"short",day:"numer\
ic",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Mt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:mo},{key:"cost",label:"Cost",of:o(e=>e.result?.cost?.usd,"of"),show:si},{key:"\
tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:it},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:it},{key:"builds",label:"Builds",of:o(e=>e.result?.builds,
"of"),show:it}],ri=o((e,t)=>Or(e.of(t))?e.of(t):null,"reported"),lu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),fl=o(e=>lu(e)===0,"isRanked");function cu(e,t){let n=t.filter(
r=>fl(r)&&ri(e,r)!==null);return n.length?n.reduce((r,i)=>e.of(i)<e.of(r)?i:r):null}o(cu,"best");function B0(e,t,n){let r=Math.max(0,...n.map(s=>ri(e,s)??0)),i=ri(e,t);return i===null||r===0?0:i/r}o(B0,
"share");function R0(e,t,n){let r=o(i=>ri(t,i),"value");return[...e].sort((i,s)=>lu(i)-lu(s)||(r(i)===null)-(r(s)===null)||(n?r(s)-r(i):r(i)-r(s)))}o(R0,"boardOrder");var M0=o((e,t)=>e.state==="runnin\
g"?{...e,result:{...e.live,seconds:Or(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function P0(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),n=o(r=>t.length&&t.every(i=>ri(
r,i)!==null)?t.reduce((i,s)=>i+r.of(s),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Mt[0]),usd:n(Mt[1])}}o(P0,"totals");var l2=[{label:"Fastest",metric:Mt[0]},{label:"\
Cheapest to finish",metric:Mt[1]},{label:"Fewest mistakes",metric:Mt[3]}],T0=o(e=>l2.map(({label:t,metric:n})=>({label:t,run:cu(n,e),metric:n})).filter(t=>t.run).map(({label:t,run:n,metric:r})=>({label:t,
run:n,value:r.show(r.of(n))})),"verdicts");function O0(e){let t=new Map;for(let n of e)for(let[r,i]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Or(i)?i:0));return[...t.entries()].sort(
(n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(O0,"toolRows");function du(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?oi.stopped:
`${t} of ${e.runs.length} finished`}}o(du,"batchState");function ml({batch:e}){let{state:t,told:n}=du(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(ml,"BatchState");function uu({target:e,store:t,batch:n,folder:r,enabled:i}){let s=ge({enabled:i,queryKey:[j,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(op,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return s.data?.ok?s.data.cover:null}o(uu,"useCover");function hl(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>Xe(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],i=new Map(e.map(c=>[c.folder,0])),s=o(c=>r[i.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>i.get(c.folder)<r.length-1&&e.some(d=>d!==c&&s(d)===s(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>i.set(d.folder,i.get(d.folder)+1));return new Map(e.map(c=>[c.folder,s(c)]))}o(hl,"run\
Labels");function ns({target:e,store:t,batch:n,run:r,label:i,onClick:s}){let l=!!r.game?.made,c=uu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Er,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:i,onClick:s,title:l?r.game.title??i:d?oi[r.state]:"No game"})}o(ns,"RunCart");function rs({run:e,
label:t,catalog:n,marks:r}){let i=n.providers.find(s=>s.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),h("span",{className:"cs-bm-by",children:[a(Dt,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),i?.name??e.provider]},"by")]}o(rs,"RunName");var gl=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:oi[e.state]??e.state}),"RunState");function bl({target:e,store:t,batch:n,run:r,onScreen:i}){let s=!["waiting","running","not_run"].includes(r.state),l=uu({target:e,store:t,batch:n,folder:r.folder,enabled:i&&s}),{name:c}=Xe(r.model);return a(
Er,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(bl,"StripCart");function I0({target:e,store:t,batch:n,ticked:r,onTick:i,onOpen:s}){let[l,c]=Yo(),d=vt(n),u=En(n);return h("li",{className:i?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[i?a("input",{"aria-lab\
el":`Choose ${d}, ${u}`,checked:r,disabled:n.state==="running",onChange:i,type:"checkbox"}):null,h("button",{className:"cs-bm-open",onClick:s,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(bl,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(ml,{batch:n})]})}o(I0,"BatchRow");function Pt({call:e,store:t,reread:n}){let[r,i]=P(!1),[s,l]=P(null);return{busy:r,problem:s,forget:o(()=>l(null),"forget"),ask:o(async(d,u)=>{i(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{i(!1)}return null},"ask")}}o(Pt,"useStoreChange");function xl({target:e,store:t,reread:n,onDeleted:r}){let i=Pt({call:e.call,store:t,reread:n}),[s,l]=P(null),c=o(async()=>{let{ids:u}=s;l(null);let p=await i.ask(np,{batches:u});p&&r(p.deleted)},"remov\
e"),d=a(Kt,{open:!!s,onOpenChange:o(u=>{u||l(null)},"onOpenChange"),children:s?h(St,{children:[a(at,{children:a(lt,{children:`Delete ${s.title}?`})}),a(Nt,{children:[a(U,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(U,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((u,p)=>l({ids:u,title:p}),
"ask"),dialog:d,busy:i.busy,problem:i.problem}}o(xl,"useDeleteBatches");var c2=8;function D0({target:e,store:t,reread:n,batches:r,onBack:i,onOpen:s,onCompare:l,onDeleted:c}){let[d,u]=P(null),p=(d??[]).filter(A=>r.some(x=>x.id===A&&x.state!=="running")),m=o(A=>u(p.includes(
A)?p.filter(x=>x!==A):[...p,A]),"tick"),f=xl({target:e,store:t,reread:n,onDeleted:o(A=>{u(x=>x?.filter(v=>!A.includes(v))??null),c(A)},"onDeleted")}),g=o(()=>{let A=p.length===1?r.find(x=>x.id===p[0]):
null;f.ask(p,A?vt(A):`${p.length} batches`)},"askDelete"),b=d?[a(U,{disabled:f.busy||!p.length,onClick:g,size:"sm",variant:"outline",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(U,{disabled:p.
length<2||p.length>c2,onClick:o(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:"Compare"},"compare"),a(U,{onClick:o(()=>u(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(U,{onClick:o(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return h("div",{className:"cs-bm-all-batches",children:[h("div",{className:"\
cs-bm-top",children:[a(U,{onClick:i,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(A=>a(I0,{batch:A,onOpen:o(()=>s(A.id),"onOpen"),onTick:d?()=>m(A.id):null,store:t,target:e,ticked:p.includes(A.id)},A.id))}),f.dialog]})}o(
D0,"AllBatches");var d2=5,q0=212,u2=40,p2=6,f2=o(e=>Math.max(0,Math.min(p2,Math.floor((e+u2)/q0)-1)),"stacksThatFit");function m2({target:e,store:t,batch:n,onOpen:r}){let[i,s]=Yo(),l=vt(n);return h("div",{className:"c\
s-bm-stack",ref:i,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,d2).map(c=>a(bl,{batch:n.id,onScreen:s,run:c,store:t,target:e},c.folder))}),h("button",{"aria-lab\
el":`${l}, ${En(n)}, ${du(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(ml,{batch:n})]})]})}o(m2,"BatchStack");function U0({target:e,store:t,batches:n,
onOpen:r,onAll:i}){let s=W(null),[l,c]=P(5*q0);return q(()=>{let d=s.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=o(()=>c(d.clientWidth),"measure"),p=new ResizeObserver(
u);return p.observe(d),u(),()=>p.disconnect()},[]),h("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:s,children:[...n.slice(0,f2(l)).map(d=>a(m2,{batch:d,onOpen:o(()=>r(d.id),
"onOpen"),store:t,target:e},d.id)),h("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:i,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-til\
e",children:n.length}),a("b",{children:"All batches"})]},"all")]})}o(U0,"BatchShelf");var pu="benchmark",h2=2e4,g2=3e3,G0=o(()=>Xt(pu),"takePlayer"),ii=o(({onClick:e})=>h(U,{onClick:e,size:"sm",variant:"default",children:[a(G,{name:"play",size:14}),"Play"]}),"PlayButton");function z0({
ctx:e,target:t,store:n,batch:r,run:i,back:s,onBack:l}){let c=te(Qt)===pu,[d,u]=P(0),[p,m]=P(null),f=W(null),g={id:`benchmark:${r.id}/${i.folder}`,title:i.game?.title??s,source:!1};q(()=>()=>kn(pu),[]),
q(()=>{c||l()},[c]);let[b,A]=P({attempt:-1}),x=b.attempt===d?b:{isFetching:!0};q(()=>{let C=c;return C&&t.call(cp,{store:n,batch:r.id,run:i.folder}).then(R=>({data:R?.ok?R:{error:R?.error||"This game \
could not be played."}}),R=>({isError:!0,error:R})).then(R=>C&&A({attempt:d,...R})),()=>{C=!1}},[d,c]);let v=c&&x.data?.url?`${d}:${x.data.url}`:null,K=cr({ctx:e,frameKey:v,frameRef:f,visible:c}).frame.
ready,w=o(()=>u(C=>C+1),"again"),k=W({heard:!1,wait:null});q(()=>{let C=k.current={heard:!1,wait:null},R=o(B=>{f.current&&B.source===f.current.contentWindow&&B.data?.cs===en.LISTENING&&(C.heard=!0)},"\
listen");return window.addEventListener("message",R),()=>{window.removeEventListener("message",R),clearTimeout(C.wait)}},[v]);let N=o(()=>{let C=k.current,R=o(()=>{C.heard||m(v),C.heard=!1},"judge");clearTimeout(
C.wait),C.heard?R():C.wait=setTimeout(R,g2)},"onLoad");return q(()=>{if(!v||K)return;let C=setTimeout(()=>m(v),h2);return()=>clearTimeout(C)},[v,K]),h("div",{className:"cs-bm-play",children:[h("div",{
className:"cs-bm-top",children:[a(U,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${s}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Ar,{game:g,onRefresh:w,player:x,refreshing:x.
isFetching}),v&&p===v?a("div",{className:"cs-rp-stage",children:h("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not start"}),a(ii,{onClick:w})]})}):
a(yr,{ctx:e,frameKey:v,frameRef:f,game:g,onLoad:N,player:x,ready:K,visible:!0})]})}o(z0,"PlayView");var b2=[1,2,3,4,5];function Al({target:e,store:t,batch:n,run:r,label:i,refresh:s,reread:l}){let c=Pt({call:e.call,store:t,reread:l}),d=o(async u=>{await c.ask(pp,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),s()},"rate");return h("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${i}`,role:"radiogroup",children:b2.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(Al,"Stars");var W0=o(e=>e.stopPropagation(),"keep"),x2={key:"time",down:!1};function A2({metric:e,run:t,runs:n,top:r,off:i}){let s=["cs-bm-measure",r?"best":"",i?"off":""].filter(Boolean).join(" ");return h("span",
{className:s,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(B0(e,t,n)*100)}%`}})})]})}o(A2,"Measure");function y2({sort:e,running:t,onSort:n}){
let r=o((i,s)=>a("span",{role:"columnheader",...s,children:i}),"header");return h("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Mt.map(i=>t?r(i.label):r(h("button",{className:i.key===e.key?"on":"",onClick:o(()=>n(i.key),"onClick"),type:"button",children:[i.label,i.key===e.key?a(G,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":i.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(y2,"Head");function w2({target:e,
store:t,batch:n,run:r,label:i,running:s,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:W0,role:"cell",children:!s&&r.result?a(Al,{batch:n.id,label:i,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:W0,role:"cell",children:r.game?.playable?a(ii,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(w2,"After");function j0({target:e,store:t,batch:n,runs:r,labels:i,catalog:s,marks:l,running:c,sort:d=x2,onSort:u,onRun:p,onPlay:m,refresh:f,reread:g}){let b=Mt.
find(y=>y.key===d.key),A=c?r:R0(r,b,d.down),x=new Map(Mt.map(y=>[y.key,c?null:cu(y,r)]));return h("div",{className:"cs-bm-board",role:"table",children:[a(y2,{onSort:o(y=>u({key:y,down:d.key===y&&!d.down}),
"sortBy"),running:c,sort:d}),...A.map((y,K)=>h("div",{className:"cs-bm-row","data-state":y.state,onClick:o(()=>p(y.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&fl(y)?K+1:""}),a("span",{role:"cell",children:a(ns,{batch:n.id,label:i.get(y.folder),run:y,store:t,target:e})}),h("div",{className:"cs-bm-who",role:"rowheader",children:[a(rs,{catalog:s,label:i.
get(y.folder),marks:l,run:y}),a(gl,{run:y})]}),...Mt.map(w=>a(A2,{metric:w,off:!c&&!fl(y),run:y,runs:r,top:x.get(w.key)===y},w.key)),a(w2,{batch:n,label:i.get(y.folder),onPlay:m,refresh:f,reread:g,run:y,
running:c,store:t,target:e})]},y.folder))]})}o(j0,"Board");var F0="Other",L0=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],v2=o(e=>L0.find(([,t])=>t.test(e))?.[0]??F0,"kindOf"),k2=o(e=>e.reduce((t,n)=>t+n,0),"total");function H0(e){let t=O0(e);return[...L0.map(([n])=>n),F0].map(n=>({name:n,tools:t.
filter(r=>v2(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,i)=>k2(n.tools.map(s=>s.counts[i])))}))}o(H0,"toolKinds");var E2=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function K2({kind:e,runs:t,most:n,open:r,onToggle:i}){return[h("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:h("button",{"aria-expanded":r,onClick:i,type:"button",children:[a(G,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((s,l)=>a(
"td",{children:a("span",{style:E2(s,n),children:s||""})},t[l].folder))]},e.name),...r?e.tools.map(s=>h("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:s.name.
replace(/^chromatic_/,"")})}),...s.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},s.name)):[]]}o(K2,"kindRows");function Y0({runs:e,labels:t,open:n=[],onOpen:r}){let i=H0(
e),s=Math.max(...i.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return i.length?a("div",{className:"cs-bm-scroll",children:h("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:h("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:i.flatMap(c=>K2({kind:c,runs:e,most:s,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Y0,"ToolTable");function S2({target:e,store:t,batch:n,labels:r,onRun:i}){let s=T0(n.runs);return s.length?a("div",{className:"cs-bm-wins",children:s.map(l=>h("div",{children:[a(ns,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>i(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(S2,"Verdicts");
function N2({batch:e,runs:t}){let n=P0(t),r=e.effort?yn.find(([s])=>s===e.effort)?.[1]??e.effort:null,i=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",mo(n.seconds)],["Cost",
si(n.usd)]].filter(Boolean);return h("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:i.map(([s,l])=>h("div",{children:[a("dt",{children:s}),a("dd",{children:l})]},
s))})]})}o(N2,"Asked");async function C2(e,t){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let r=await e.os?.writeClipboard?.(t).catch(()=>!1);T.notify({kind:"info",message:r?"The export is on the c\
omputer running Hermes. Its path is copied.":t})}}o(C2,"reveal");function V0({ctx:e,target:t,store:n,batch:r,labels:i,catalog:s,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:f,onRun:g,
refresh:b,reread:A,again:x}){let v=Pt({call:t.call,store:n,reread:A}),y=xl({target:t,store:n,reread:A,onDeleted:m}),K=v.busy||y.busy,w=v.problem||y.problem,k=r.state==="running",N=Vt(k),{runs:C}=r,R=C.
filter(E=>!["waiting","running"].includes(E.state)).length,B=k?C.map(E=>M0(E,N)):C,M=o(async()=>{await v.ask(mp,{batch:r.id}),b()},"stop"),I=o(async()=>{let E=await v.ask(sp,{batch:r.id});E&&await C2(
e,E.path)},"exportBatch"),S=o(async()=>{let E=await v.ask(wi,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:C.map(({provider:O,model:D})=>({
provider:O,model:D})),effort:r.effort,turns:r.turns});E?x.started(E.batch):b()},"runAgain");return h("div",{className:"cs-bm-batch",children:[h("div",{className:"cs-bm-lead",children:[h("div",{className:"\
cs-bm-top",children:[h("div",{className:"cs-bm-named",children:[a(U,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:vt(r)}),a("span",{className:"\
cs-bm-note",children:En(r)})]}),h("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:k?`Running · ${Math.min(R+1,C.length)} of ${C.length}`:r.state}),
k?a(U,{disabled:K,onClick:M,size:"sm",variant:"outline",children:"Stop"}):null,k?null:a(U,{disabled:K,onClick:I,size:"sm",variant:"outline",children:"Export"}),k?null:a(U,{disabled:K,onClick:o(()=>y.ask(
[r.id],vt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),k?null:a(U,{disabled:K||x.off,onClick:S,size:"sm",variant:"default",children:"Run again"})]})]}),a(N2,{batch:r,runs:B})]}),w?a(
"p",{className:"cs-bm-note",role:"alert",children:w}):null,k?null:a(S2,{batch:r,labels:i,onRun:g,store:n,target:t}),a(j0,{batch:r,catalog:s,labels:i,marks:l,onPlay:f,onRun:g,onSort:o(E=>u({sort:E}),"o\
nSort"),refresh:b,reread:A,running:k,runs:B,sort:c.sort,store:n,target:t}),k?null:a(Y0,{labels:i,onOpen:o(E=>u({open:E}),"onOpen"),open:c.open,runs:C}),y.dialog]})}o(V0,"BatchView");var B2="custom";function yl(e){let t=ge({queryKey:[j,"benchmarkModels",e.key],queryFn:o(()=>e.call("model.options",{}),"queryFn"),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ae(
()=>{let r=Array.isArray(n)?n.filter(s=>s?.authenticated&&s.slug!==B2&&Array.isArray(s.models)&&s.models.length):[],i=Array.isArray(n);return{providers:r,known:i,failed:t.isError,available:o(s=>{let l=r.
find(c=>c.slug===s.provider);return!i||!!(l&&(l.models.includes(s.model)||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(yl,"useCatalog");var X0=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Z0=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function R2(e){let t=new Map;for(let n of e)for(let r of n.runs){let i=JSON.
stringify([r.provider,r.model]),s=t.get(i)??{key:i,run:{...r,folder:i},all:[]};s.all.push(r),t.set(i,s)}return[...t.values()].map(({key:n,run:r,all:i})=>{let s=i.filter(l=>l.state==="finished"&&l.game?.
made);return{key:n,run:r,runs:i.length,finished:i.filter(l=>l.state==="finished").length,values:Object.fromEntries(Mt.map(l=>[l.key,X0(s.map(l.of).filter(Z0))])),rating:X0(i.map(l=>l.rating).filter(Z0))}})}
o(R2,"modelRows");var M2=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");function J0({target:e,store:t,ids:n,catalog:r,marks:i,onBack:s}){let l=ge(
{queryKey:[j,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(rp,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,retry:1}),c=l.data?.ok?l.data.batches:null,d=ae(()=>R2(c??[]),[c]),u=ae(()=>hl(
d.map(f=>f.run),r),[d,r]),p=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(U,{onClick:s,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?h("div",{className:"\
cs-bm-batch",children:[m,a("ul",{className:"cs-bm-compared",children:c.map(f=>h("li",{children:[a("b",{children:vt(f)}),a("span",{className:"cs-bm-note",children:En(f)})]},f.id))}),a("div",{className:"\
cs-bm-scroll",children:h("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:h("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),...Mt.map(f=>a("th",{scope:"\
col",children:f.label},f.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(f=>h("tr",{children:[a("th",{scope:"row",children:a("div",{className:"cs-bm-run-col",children:a(
rs,{catalog:r,label:u.get(f.key),marks:i,run:f.run})})}),a("td",{children:`${it(f.finished)} of ${it(f.runs)}`}),...Mt.map(g=>a("td",{className:M2(d,g.key)===f?"best":"",children:f.values[g.key]===null?
"—":g.show(f.values[g.key])},g.key)),a("td",{children:f.rating===null?"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(Ge,
{quiet:!0,children:"Reading the batches…"},"wait")]}o(J0,"CompareView");var P2=[],_0=o((e,t)=>e.map((n,r)=>a(Yt,{featuredPaths:P2,item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function $0({items:e,running:t}){let n=Fn(e);return n.flatMap((r,i)=>{let s=Xr(r,null),
l=t&&i===n.length-1;return[..._0(s.intro,`i${r.key}`),s.entries.length||l?a(Gs,{endedAt:s.end?.at??null,live:l,onOpenAsset:null,parts:s,root:null,startedAt:r.user?.at??s.end?.startedAt??null,status:s.
end?.status??null},`w${r.key}`):null,..._0(s.outro,`o${r.key}`)]})}o($0,"SimpleChat");var T2=6,O2=600,I2=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,fu=o(e=>e<10?`${e.toFixed(1)} s`:mo(e),"stepSeconds");function D2(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(D2,"sentCode");function q2(e){let t=on(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(q2,"returnedCode");function U2(e){let t=e.split(I2);return t.map((n,r)=>{if(r%2===0)return n;let i=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:i,children:n},r)})}o(U2,"colored");function eA({code:{text:e,json:t},bad:n,more:r,held:i}){let[s,l]=P(!1),c=e.split(`
`,T2).join(`
`).slice(0,O2),d=!s&&c.length<e.length,u=d?`${c}…`:e,p=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?U2(u):u},"code"),d||i?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}o(eA,"Clamped");var tA=o(({label:e,children:t})=>h("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),nA=xo(
({name:e,args:t,result:n,size:r,load:i,held:s,state:l,startedAt:c,took:d})=>{let[u,p]=P(null),m=u??{args:t,returned:n},f=D2(e,m.args),g=ae(()=>typeof m.returned=="string"&&m.returned?q2(m.returned):null,
[m.returned]),b=i&&!u?async()=>{let A=await i();return p(A),!!A}:null;return h("div",{className:"cs-bm-io","data-state":l,children:[h("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?h("span",{children:["running ",a(Qo,{since:c})]}):typeof d=="number"?a("span",{children:`took ${fu(d)}`}):null,g?a("span",{children:`returned ${pl(r??n.length)} characters`}):null]}),a(tA,
{label:"Sent",children:f?a(eA,{code:f,held:s&&!u,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(tA,{label:"Returned",children:a(eA,{bad:l==="failed",code:g,more:b})}):null]})});var G2=[];function z2(e,t,n){let r=n?.cut[e.call],i=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a($r,{at:e.startedAt,since:t,children:h("div",{className:"cs-bm-step",children:[
a(Zr,{assets:G2,named:!0,tool:e}),a(nA,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:i})]})},e.id)}o(z2,"stepView");function W2(e){return a($r,{children:h("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${fu(e.took)}`}):null]})},`call${e.number}`)}o(W2,"callView");function j2(e,t,n,r){return e.kind==="tools"?e.tools.map(i=>z2(i,n,r)):e.kind==="call"?W2(e):e.kind==="thought"||e.
kind==="assistant"?a($r,{at:e.at,since:n,children:a(Na,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(j2,"itemView");function rA({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((i,s)=>j2(i,s,n,r))})})}o(rA,"TechnicalChat");var F2=2e3,L2=200,H2=32e3,Y2=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function V2(e){let{message:t,notLoaded:n}=le(e);return n||e?.code===4007||Y2.test(t.trim())}o(V2,"ref\
used");function Q2(e,t,n){let[r,i]=P([]),[s,l]=P(!1),c=W(e.call),d=W({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,q(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},i([]),l(!1));let u=d.current,p=!1,m=null,f=0,g=o(async()=>{let b=!1;try{for(;!b;){let A=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:L2,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let x=A?.rows??[];u.rows=A?.reset?[...x]:[...u.rows,...x],u.cursor=A?.next_cursor??u.cursor,i(u.rows),f=0,b=!x.length||!A?.next_cursor}}catch(A){
if(p)return;if(V2(A)){l(!0);return}f+=1}!p&&(n||!b)&&(m=setTimeout(g,Math.min(F2*2**f,H2)))},"pull");return g(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:s}}o(Q2,"useChatRows");var oA=[["s\
imple","Simple"],["technical","Technical"]],X2=oA.map(([e])=>e);function sA({target:e,session:t,running:n,prompt:r,fallback:i,stored:s}){let{rows:l,gone:c}=Q2(e,t,n),d=ae(()=>Un(l,n,null,!0),[l,n]),u=d.
find(b=>b.kind==="user")?.at,[p,m]=P("simple"),f=W(null),g=W(!0);return ke(()=>{g.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,p]),c&&!l.length&&!s?i:h("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[h("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,s?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:oA.map(([b,A],x)=>a("button",{...Ms(X2,p,x,m,!1),"aria-checked":b===p,onClick:o(
()=>m(b),"onClick"),role:"radio",type:"button",children:A},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let A=b.currentTarget;g.current=A.scrollHeight-A.scrollTop-A.clientHeight<48},"o\
nScroll"),ref:f,children:h("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a($0,{items:d,running:n}):a(rA,{items:s?.items??d,running:n,since:u,stored:s},s?"stored":"rows")})]})})]})}o(sA,"LiveChat");async function Z2(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let i=await e(Ul,{...t,from:r}),s=i?.ok?i.transcript:null;if(!s)return null;n.partial=s.partial,n.messages.
push(...s.messages),Object.assign(n.seconds,s.seconds);for(let[l,c]of Object.entries(s.cut))n.cut[l]={...n.cut[l],...c};r=s.next}return n}o(Z2,"readStored");function iA({target:e,store:t,batch:n,run:r}){
let i=W(e.call);i.current=e.call;let s=ae(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ge({enabled:!!(r.result&&r.watch),queryKey:[j,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>Z2(
i.current,s),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ae(()=>c?Un(c.messages,!1,null,!0,!0):null,[c]),u=ve(async p=>{let m=await i.current(Ul,{...s,call:p.call}).catch(()=>null),
f=m?.ok?m.call:null;return f&&{args:Ft(p.call.replace(/^-?\d+:/,""),f.name,f.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:f.returned??p.returned}},[s]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}o(iA,"useStoredChat");function J2(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(J2,"clockAt");var _2=o(e=>st({name:e})[1],"words");function aA({target:e,store:t,batch:n,run:r}){let i=ge({enabled:!!r.result,queryKey:[j,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(bp,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return i.data?.ok?i.data:null}o(aA,"useTimeline");function lA({data:e}){return e?.
steps.length?h("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>h("li",{className:t.errors?"bad":"",children:[
a("time",{children:J2(t.at)}),a("span",{children:_2(t.tool)}),t.calls>1?a("small",{children:`×${it(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${it(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${it(e.more)} more`}):null]}):null}o(lA,"Timeline");var $2=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],cA=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),it(n)]),"byUse"),os=o(({label:e,value:t,bad:n=!1})=>h("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function mu({
label:e,rows:t}){return h("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>h("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(mu,"List");function eE({numbers:e,seconds:t}){return h("div",{className:"cs-bm-stats",children:[a(os,{label:"Time",value:mo(t)}),a(os,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:si(e.cost?.usd)}),a(os,{label:"Model calls",value:it(e.calls)}),a(os,{label:"Tool calls",value:it(e.tool_calls)}),a(os,{bad:e.tool_errors>0,label:"Mistakes",value:it(e.tool_errors)}),a(os,
{label:"Builds",value:it(e.builds)})]})}o(eE,"Facts");function dA({target:e,store:t,batch:n,run:r,label:i,catalog:s,marks:l,onBack:c,onPlay:d,refresh:u,reread:p}){let m=Oe(),f=Pt({call:e.call,store:t,
reread:p}),g=aA({target:e,store:t,batch:n.id,run:r}),b=iA({target:e,store:t,batch:n.id,run:r}),A=r.result,x=r.state==="running",v=A??r.live,y=Vt(x),K=o(async()=>{await f.ask(ip,{batch:n.id,run:r.folder})&&
(m.invalidateQueries({queryKey:[j,"games"]}),u())},"keep"),w=A?A.seconds:typeof r.started=="number"?Math.max(0,y/1e3-r.started):null,k=cA(v?.tools),N=cA(g?.errors),C=a(lA,{data:g}),R=[r.game?.playable?
a(ii,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(U,{disabled:f.busy||r.kept,onClick:K,size:"sm",variant:"outline",children:r.kept?"In your games":"Keep"},"keep"):null,r.chat?
a(U,{onClick:o(()=>xn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return h("div",{className:"cs-bm-one",children:[a("div",{className:"cs-bm-top",
children:a(U,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${vt(n)} · ${En(n)}`})}),h("div",{className:"cs-bm-hero",children:[a(ns,{batch:n.id,label:i,run:r,store:t,target:e}),h("div",{className:"\
cs-bm-who",children:[a(rs,{catalog:s,label:i,marks:l,run:r}),h("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(gl,{run:r}),A?a(Al,{batch:n.id,label:i,refresh:u,reread:p,
run:r,store:t,target:e}):null]}),R.length?a("div",{className:"cs-bm-bar",children:R}):null,f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.problem}):null]}),v?a(eE,{numbers:v,seconds:w}):
null]}),A?.error?a("p",{className:"cs-bm-note",role:"alert",children:A.error}):null,h("div",{className:"cs-bm-under",children:[r.watch?a(sA,{fallback:C,prompt:n.prompt?.text??null,running:x,session:r.
watch,stored:b,target:e}):C,h("aside",{className:"cs-bm-side",children:[v?a(mu,{label:"Tokens",rows:$2.map(([B,M])=>[B,pl(v.tokens?.[M])])}):null,k.length?a(mu,{label:"Tools",rows:k}):null,N.length?a(
mu,{label:"Mistakes",rows:N}):null]})]})]})}o(dA,"RunView");var tE=600,nE=new Set(["STORE_CHANGED","FLAG_OFF"]),ss={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},uA=o(e=>Object.keys(ss).find(t=>ss[t].fields.includes(e)),"groupOf"),rE={prompt:null,text:"",models:[],
effort:"high"},hu=new Map;function oE(e,t){let n=new Set,r=new Set,i={...rE,...t},s=null,l={...i,problem:s,taken:0,alone:0},c=null,d=o(()=>{},"reread"),u=!1,p=!1,m=!1,f=0,g=0,b=0,A=0,x=null,v=o(()=>{l=
{...i,problem:s,taken:g,alone:b},n.forEach(k=>k())},"show"),y=o(k=>{let N=JSON.stringify(i.models);for(let[C,{fields:R}]of Object.entries(ss))r.has(C)||(i={...i,...Object.fromEntries(R.filter(B=>B in k).
map(B=>[B,k[B]]))});g+=JSON.stringify(i.models)===N?0:1},"refresh");async function K(){if(p){m=!0;return}if(u||!c||!r.size)return;let k=[...r],N=Object.fromEntries(k.flatMap(B=>ss[B].fields.map(M=>[M,
i[M]]))),C=[];r.clear(),p=!0,m=!1;try{let B=await c(gp,{store:e,...N});if(B?.ok){s=null,C=k.filter(I=>!ss[I].fields.every(S=>S in B.setup)||!ss[I].kept(B.setup,N));let M=g;y(Object.fromEntries(Object.
entries(B.setup).filter(([I])=>!k.includes(uA(I))))),b=g===M?b:Date.now()}else C=k,nE.has(B?.code)?(u=!0,d()):s=B?.error||"The benchmark could not be saved.";v()}catch{C=k}finally{p=!1,A=Date.now()}let R=r.
size>0||m;C.forEach(B=>r.add(B)),R&&K()}o(K,"send");let w=o(()=>{clearTimeout(x),x=setTimeout(()=>{K()},tE)},"later");return{get:o(()=>l,"get"),listen:o(k=>(n.add(k),()=>n.delete(k)),"listen"),change:o(
k=>{f+="prompt"in k?1:0,Object.keys(k).forEach(N=>r.add(uA(N))),i={...i,...k},v(),w()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(x),K()},"flush"),reach:o((k,N)=>{c=k,d=N},"reach"),
answered:o((k,N)=>{u=!1,!p&&N>A&&(y(k),v()),r.size&&w()},"answered")}}o(oE,"makeDraft");function pA(e,t){let n=JSON.stringify([e,t.store]);return hu.has(n)||hu.set(n,oE(t.store,t.setup)),hu.get(n)}o(pA,
"draftFor");function ai({on:e,disabled:t,onClick:n,children:r}){return h("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
G,{name:"check",size:13}):null},"tick"),r]})}o(ai,"MenuChoice");var gu="[role^=menuitem]";function wl(){let[e,t]=P(!1),n=W(null),r=W(0),i=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return q(()=>{if(!e)return;let l=n.current,c=o(p=>{l.contains(
p.target)||t(!1)},"away"),d=o(p=>{p.relatedTarget&&!l.contains(p.relatedTarget)&&t(!1)},"left"),u=o(p=>{p.key==="Escape"&&(p.stopPropagation(),i())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(gu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",u,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",u,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:i,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(wl,"usePop");var vl=o(e=>e.target.matches(gu)?Hn(e,e.currentTarget,gu):null,"menuKeys");function fA({effort:e,onChange:t}){let n=wl(),r=yn.find(([s])=>s===e)?.[1]??e,i=o(s=>{n.close(),t(s)},"choose");return h("span",{className:"cs-bm-pop",ref:n.root,children:[h("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(G,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:vl,role:"menu",children:yn.map(([s,l])=>a(ai,{on:s===e,onClick:o(()=>i(s),"onClick"),children:l},s))}):null]})}o(fA,"EffortMenu");function mA({ctx:e,catalog:t,models:n,full:r,settingsHere:i,onToggle:s}){let[l,c]=P(null),[d,u]=P(""),[p,m]=ha(e),f=W(null),{providers:g}=t,b=ae(()=>Wn(g),[g]),A=ae(()=>new Set(n.map(C=>vn(C.provider,
C.model))),[n]),x=l===qt||g.find(C=>C.slug===l)?l:g[0]?.slug??null,v=g.find(C=>C.slug===x)??null,y=d.trim().toLowerCase(),K=Cs(g,x,y,p),w=v?v.total_models??v.models.length:0,k=y?null:x===qt?[a("b",{children:"\
Starred"},"b")]:v?[a("b",{title:v.name,children:v.name},"b"),a("span",{children:`· ${w} ${w===1?"model":"models"}`},"n")]:null,N=y?"No model matches.":x===qt?"No starred models.":t.failed?"Could not \
list the models.":t.known?"No provider is connected.":"Loading…";return h("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:[a(Bs,{marks:b,onConnect:i?qo(()=>{}):null,onTab:o(
C=>{c(C),u("")},"onTab"),providers:g,tab:y?null:x}),a(Rs,{empty:N,full:r,groups:K,head:k,many:!0,marks:b,onChoose:o(C=>s({provider:C.provider,model:C.model}),"onChoose"),onStar:o(C=>m(vn(C.provider,C.
model)),"onStar"),picked:o(C=>A.has(vn(C.provider,C.model)),"picked"),placeholder:"Search models",query:d,search:f,setQuery:u,stars:p,withProvider:!y&&x===qt})]})}o(mA,"ModelPanel");var sE=80;function kl({what:e,items:t,chosen:n,savable:r,changed:i,busy:s,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let f=wl(),[g,b]=P(null),A=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,v=s||c;q(()=>{f.open||(b(null),m())},[f.open]);let y=o(async C=>{let R=f.opening(),B=await C;R()?B&&f.close():m()},"answered"),K=o((C,R)=>{y(u(C,R))},"save"),w=o(C=>{f.close(),d(C)},"\
choose"),k=o((C,R,B)=>h("button",{disabled:R,onClick:B,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),C]},C),"action"),N=g===null?[n?k("Save changes",v||!r||!i,()=>K(
n.name,n.id)):null,k("Save as new",v||!r,()=>b("")),n?k("Delete",v,()=>{y(p())}):null]:h("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${A} name`,autoFocus:!0,maxLength:sE,onChange:o(
C=>b(C.target.value),"onChange"),onKeyDown:o(C=>{C.key==="Enter"&&g.trim()&&!v&&K(g,null)},"onKeyDown"),placeholder:`${A} name`,value:g}),a(U,{disabled:v||!g.trim(),onClick:o(()=>K(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return h("span",{className:"cs-bm-pop",ref:f.root,children:[h("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(G,{name:"chevron-down",size:12})]}),f.open?h("div",{className:"cs-bm-menu",onKeyDown:vl,role:"menu",children:[
h("div",{className:"cs-bm-choices",children:[...t.map(C=>a(ai,{disabled:v,on:C.id===n?.id,onClick:o(()=>w(C.id),"onClick"),children:C.name},C.id)),a(ai,{disabled:v,on:!n,onClick:o(()=>w(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),N,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(kl,"SavedMenu");var hA=24,iE=6,bA=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(G,{name:"warning",size:12})}),"NotAvailable"),gA=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function aE({pair:e,mark:t,provider:n,missing:r,onRemove:i}){let{name:s}=Xe(e.model);return h("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(bA,{}):a(Dt,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:s}),
a("button",{"aria-label":`Remove ${s}`,onClick:i,title:"Remove",type:"button",children:a(G,{name:"close",size:11})})]})}o(aE,"ModelChip");function xA({ctx:e,target:t,state:n,kept:r,draft:i,catalog:s,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=i,m=Pt({call:l,store:n.store,reread:c}),[f,g]=P(!1),b=W(null),[A,x]=P(null),v=n.lineups!==null&&n.asked>=i.alone,y=v?u.find(M=>A?M.id===A.id:gA(M.models,
p))??null:null;q(()=>{x(null),n.asked<i.alone&&c()},[i.taken]);let K=ae(()=>Wn(s.providers),[s.providers]),w=o(M=>{let I=p.filter(S=>S.provider!==M.provider||S.model!==M.model);(I.length<p.length||p.length<
hA)&&(x({id:y?.id??null}),r.change({models:I.length<p.length?I:[...p,M]}))},"toggle"),k=o(async(M,I)=>{let S=await m.ask(lp,{id:I,name:M,models:p});return S&&(d({lineups:S.lineups}),x({id:S.lineup})),
!!S},"save"),N=o(async()=>{let M=await m.ask(ap,{id:y.id});return M&&(d({lineups:M.lineups}),x({id:null})),!!M},"remove"),C=o(M=>{let I=u.find(S=>S.id===M);x({id:I?.id??null}),I&&r.change({models:I.models})},
"choose"),R=o(M=>K.get(M.provider)??M.provider.slice(0,1).toUpperCase(),"mark"),B=o(M=>`${M.provider}:${M.model}`,"id");return[h("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,iE).map(M=>a("i",{children:a(Dt,{className:"cs-bm-chip-mark",letters:R(M),slug:M.
provider})},B(M)))},"marks"):null,p.every(s.available)?null:a(bA,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(G,{name:"chevron-down",
size:12},"more")]},"pill"),a(Kt,{open:f,onOpenChange:g,children:f?h(St,{className:"cs-bm-sheet",onCloseAutoFocus:o(M=>{M.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(at,{children:a(lt,{children:"Models"})}),h("div",{className:"cs-bm-foot",children:[a(kl,{busy:m.busy,changed:y?!gA(y.models,p):!0,chosen:y,items:u,off:!v,onChoose:C,onClosed:m.forget,onDelete:N,onSave:k,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(U,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(M=>a(aE,{mark:R(M),missing:!s.available(M),onRemove:o(()=>w(M),"onRemove"),pair:M,provider:s.providers.find(I=>I.slug===M.provider)},B(M)))}),a(
mA,{catalog:s,ctx:e,full:p.length>=hA,models:p,onToggle:w,settingsHere:t.here})]}):null},"sheet")]}o(xA,"ModelsBox");var lE=8e3;function AA({state:e,kept:t,draft:n,call:r,reread:i,show:s}){let{prompts:l}=e,c=Pt({call:r,store:e.store,reread:i}),d=l.find(f=>f.id===n.prompt)??null,u=o(async(f,g)=>{let b=t.choices(),A=await c.
ask(up,{id:g,name:f,text:n.text});return A&&(s({prompts:A.prompts}),t.choices()===b&&t.change({prompt:A.prompt})),!!A},"save"),p=o(async()=>{let{id:f}=d,g=await c.ask(dp,{id:f});return g&&(s({prompts:g.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!g},"remove"),m=o(f=>{let g=l.find(b=>b.id===f);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return h("div",{className:"cs-bm-\
prompt",children:[a(kl,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:lE,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(AA,"PromptBox");function yA({state:e,draft:t,change:n,runs:r}){let i=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),s=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(wi,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:i?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return h(U,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:s,children:[a(G,{name:"play",size:13}),"Run"]})}o(yA,"RunBox");function wA({ctx:e,target:t,state:n,reread:r,show:i,runs:s}){let l=pA(t.key,n),c=te(l),d=yl(t),u=Pt({call:t.call,reread:r,store:n.store});q(()=>l.reach(t.call,r)),q(()=>l.answered(n.setup,n.asked),[l,
n.setup,n.asked]),q(()=>()=>l.flush(),[l]);let p="models"in n.setup;return[h("div",{className:"cs-bm-box",children:[a(AA,{call:t.call,draft:c,kept:l,reread:r,show:i,state:n},"prompt"),p?h("div",{className:"\
cs-bm-foot",children:[a(xA,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:i,state:n,target:t},"models"),a(fA,{effort:c.effort,onChange:o(m=>l.change({effort:m}),"onChange")},"effort"),a("sp\
an",{className:"cs-bm-grow"},"grow"),a(yA,{change:u,draft:c,runs:s,state:n},"run")]},"foot"):null]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,u.problem?
a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}o(wA,"Setup");function vA(){let e=Me(),t=gt(),n=t?.route??null;return{here:!!t&&!n,key:JSON.stringify([n?.connectionId??e.connectionId,!!t]),call:o(async(r,i={})=>{if(!t)throw new fn;if(Me()!==e)throw new Error("Th\
e connection changed.");return n?T.requestProfile(n,r,i):T.request(r,i)},"call")}}o(vA,"benchmarkTarget");var kA=2e3,El="plugin.hermretro.benchmark";function EA({target:e,store:t,open:n}){let r=ge({queryKey:[j,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(hp,{store:t}),"queryFn"),refetchInterval:o(u=>u.state.
data?.batches?.some(p=>p.state==="running")?kA:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=ge({enabled:!!n,queryKey:[j,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(fp,{store:t,batch:n}),
"queryFn"),refetchInterval:o(u=>u.state.data?.batch?.state==="running"?kA:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=r.refetch,l=i.refetch,c=o(()=>{s(),n&&l()},"refresh");q(()=>typeof T.
onEvent=="function"?T.onEvent(El,c):void 0,[s,l,n]);let d=i.data?.batch?.state;return q(()=>{d&&d!=="running"&&s()},[d,s]),{history:r,batch:i,refresh:c}}o(EA,"useWatch");var cE=o(()=>Ur().replaceAll("-","").slice(0,16),"requestId");function dE({shell:e,target:t,state:n,reread:r,show:i,head:s}){let[l,c]=P(void 0),[d,u]=P(null),[p,m]=P(null),[f,g]=P(!1),[b,A]=P({}),x=W(
null),[v]=P(()=>Date.now()),y=yl(t),K=ae(()=>Wn(y.providers),[y.providers]),{history:w,batch:k,refresh:N}=EA({target:t,store:n.store,open:l?.batch??null}),C=w.data?.ok?w.data.batches:null,R=C?.find(Y=>Y.
state==="running")??null,B=!!C&&w.dataUpdatedAt>=v;q(()=>{l===void 0&&B&&c(R?{batch:R.id}:null)},[l,B,R]);let M=l&&k.data?.ok&&k.data.batch.id===l.batch?k.data.batch:null,I=M&&l.run?M.runs.find(Y=>Y.folder===
l.run):null,S={catalog:y,marks:K,store:n.store,target:t},E=o(Y=>(x.current?.asked!==Y&&(x.current={asked:Y,request:cE()}),x.current.request),"requestFor"),O=o(Y=>{x.current=null,N(),c({batch:Y.id})},"\
started"),D=o(Y=>{c(null),m(Y)},"compare"),z=o(Y=>{c(Q=>Q&&Y.includes(Q.batch)?null:Q),u(Q=>Q&&Y.includes(Q.batch)?null:Q),m(Q=>Q?.some(fe=>Y.includes(fe))?null:Q)},"close"),F=o(Y=>{N(),z(Y)},"left");
q(()=>typeof T.onEvent=="function"?T.onEvent(El,Y=>Y?.payload?.deleted&&z(Y.payload.batches??[Y.payload.batch])):void 0,[]),q(()=>{C&&!C.length&&g(!1)},[C]);let V=ae(()=>hl(M?.runs??[],y),[M,y]),ee=f?
"All batches":"Benchmark",L=d&&M?.id===d.batch?M.runs.find(Y=>Y.folder===d.run):null,pe=o(Y=>{G0(),u({batch:M.id,run:Y})},"onPlay");if(L)return a(z0,{...S,back:I?V.get(I.folder):vt(M),batch:M,ctx:e.ctx,
onBack:o(()=>u(null),"onBack"),run:L},`play ${L.folder}`);if(I)return a(dA,{...S,batch:M,label:V.get(I.folder),onBack:o(()=>c({batch:M.id}),"onBack"),onPlay:pe,refresh:N,reread:r,run:I},"run");if(M)return a(
V0,{...S,again:{off:!!R,requestFor:E,started:O},arranged:b.batch===M.id?b:{},back:ee,batch:M,ctx:e.ctx,labels:V,onArrange:o(Y=>A(Q=>({...Q.batch===M.id?Q:{},...Y,batch:M.id})),"onArrange"),onBack:o(()=>c(
null),"onBack"),onDeleted:F,onPlay:pe,onRun:o(Y=>c({batch:M.id,run:Y}),"onRun"),refresh:N,reread:r},"batch");if(p&&!l)return a(J0,{...S,ids:p,onBack:o(()=>m(null),"onBack")},"compare");if(l){let Y=k.data?.
error||k.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(U,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${ee}`})},"top"),a("p",{className:"cs-bm-note",role:"\
alert",children:Y},"note")]:[s,a(Ge,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&C?.length?a(D0,{batches:C,onBack:o(()=>g(!1),"onBack"),onCompare:D,onDeleted:F,onOpen:o(Y=>c({batch:Y}),
"onOpen"),reread:r,store:n.store,target:t},"all"):h("div",{className:"cs-bm-setup",children:[a(Zo,{id:"platformer"},"level"),s,a(wA,{ctx:e.ctx,target:t,state:n,reread:r,show:i,runs:{ready:B,running:!!R,
requestFor:E,started:O,refresh:N}},"setup"),C?.length?a(U0,{batches:C,onAll:o(()=>g(!0),"onAll"),onOpen:o(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(dE,"Views");var bu=o(e=>a(
"div",{className:"cs-bm",children:e}),"page");function KA({shell:e}){let t=Oe(),n=vA(),r=[j,"benchmark",n.key],i=ge({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(tp),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),s=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=i.refetch;if(q(()=>typeof T.onEvent=="function"?T.onEvent(El,c=>c?.payload?.
reset&&void l()):void 0,[l]),i.data?.ok){let c=i.data.store;return bu(a(dE,{head:s,shell:e,target:n,state:i.data,reread:o(()=>{i.refetch()},"reread"),show:o(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${i.data.store}`))}return i.data||i.isError?bu([s,a("p",{className:"cs-bm-note",role:"alert",children:i.data?.error||i.error?.message||"The benchmark could not be read\
."},"note")]):bu([s,a(Ge,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(KA,"Benchmark");var SA=`
/* benchmark: the page's own padding (the shell gives none), what every view shares */
.cs-bm { --cs-bm-foot: 36px; --cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor)); --cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent); display: flex; flex: 1; flex-direction: colum\
n; gap: 28px; min-height: calc(100svh - 130px); padding: 26px clamp(16px, 3.5cqi, 64px) var(--cs-bm-foot); }
.cs-bm-bar { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-grow { flex: 1; }
.cs-bm-note { color: var(--ui-text-secondary); font-size: 13px; margin: 0; }
/* the switch over a run's chat, the lineup's chips, the panel that adds models */
.cs-bm-label { color: var(--ui-text-tertiary); font: 700 11px/1 ${$}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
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
.cs-bm-state { color: var(--ui-text-tertiary); font: 700 11px/1 ${$}; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
.cs-bm-state[data-state='running'] { color: var(--ui-accent); }
.cs-bm-state[data-state='finished'] { color: var(--ui-green); }
.cs-bm-state[data-state='incomplete'] { color: var(--ui-yellow); }
.cs-bm-state[data-state='failed'], .cs-bm-state[data-state='interrupted'] { color: var(--ui-red); }
.cs-bm-state[data-state='stopped'] { color: var(--ui-yellow); }
/* batches side by side: which they are, a row per model */
.cs-bm-compared { display: flex; flex-direction: column; gap: 4px; list-style: none; margin: 0; padding: 0; }
.cs-bm-compared li { align-items: baseline; display: flex; gap: 10px; }
.cs-bm-compared b { color: var(--ui-text-primary); font-size: 14px; }
.cs-bm-models tbody th { font: inherit; white-space: normal; }
.cs-bm-models .cs-bm-run-col { padding: 2px 0; }
.cs-bm-models td.best { color: var(--ui-accent); font-weight: 700; }
/* one batch: its head, the verdicts, a column per model, the tools */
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
.cs-bm-tools tbody th { font: 12px ${$}; }
.cs-bm-tools td { color: var(--ui-text-primary); font: 12px ${$}; text-align: right; }
/* a run's game in the player */
.cs-bm-play { display: flex; flex-direction: column; gap: 14px; }
/* one run */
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
.cs-bm-steps time { color: var(--ui-text-tertiary); flex: none; font: 12px ${$}; min-width: 52px; text-align: right; }
.cs-bm-steps small { color: var(--ui-text-tertiary); font: 12px ${$}; }
.cs-bm-steps small.bad { color: var(--ui-red); }
`;var NA=`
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
.cs-bm-asked dd { color: var(--ui-text-primary); font: 600 14px/1.3 ${$}; margin: 3px 0 0; white-space: nowrap; }
.cs-bm-wins { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
.cs-bm-wins > div { align-content: center; background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; column-gap: 14px; display: grid; grid-template-columns\
: 44px minmax(0, 1fr) auto; padding: 12px 16px 12px 12px; }
.cs-bm-wins .cs-cart { grid-row: span 2; }
.cs-bm-wins small { color: var(--ui-text-tertiary); font-size: 11.5px; grid-column: 2; }
.cs-bm-wins b { color: var(--ui-text-primary); font-size: 14.5px; font-weight: 700; grid-column: 2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-wins span { align-self: center; color: var(--ui-text-primary); font: 600 20px/1 ${$}; grid-column: 3; grid-row: 1 / span 2; letter-spacing: -.02em; }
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
.cs-bm-rank { color: var(--ui-text-quaternary); font: 700 18px/1 ${gn}; text-align: center; }
.cs-bm-who { align-items: center; column-gap: 12px; display: grid; grid-template-columns: auto minmax(0, 1fr); min-width: 0; row-gap: 3px; }
.cs-bm-who .cs-bm-model { grid-column: 1 / -1; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-who .cs-bm-state { align-items: center; display: inline-flex; font: 600 11.5px/1.2 var(--dt-font-sans, inherit); gap: 6px; grid-column: 1; grid-row: 2; letter-spacing: 0; text-transform: none; \
}
.cs-bm-who .cs-bm-state::before { background: currentColor; border-radius: 50%; content: ''; height: 6px; width: 6px; }
.cs-bm-who .cs-bm-by { display: block; grid-column: 2; grid-row: 2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-who .cs-bm-chip-mark { margin-right: 6px; vertical-align: -2px; }
.cs-bm-measure { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.cs-bm-measure b { color: var(--ui-text-primary); font: 600 13px/1 ${$}; }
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
.cs-bm-kinds td span { border-radius: 5px; color: var(--ui-text-primary); display: block; font: 12px ${$}; min-height: 24px; padding: 5px 9px; }
.cs-bm-kind-tool code { color: var(--ui-text-tertiary); font: 11.5px ${$}; padding-left: 18px; }
.cs-bm-kind-tool td span { color: var(--ui-text-secondary); min-height: 0; padding-block: 2px; }
@container (max-width: 760px) {
  .cs-bm-asked { align-items: stretch; flex-direction: column; gap: 12px; }
  .cs-bm-asked dl { flex-wrap: wrap; gap: 12px 28px; }
}
`;var CA=`
.cs-bm-one { display: flex; flex-direction: column; gap: 16px; height: max(360px, calc(100svh - 152px)); }
.cs-bm-hero { align-items: center; display: grid; flex: none; gap: 22px; grid-template-columns: 78px minmax(180px, 1fr) auto; }
.cs-bm-who { align-items: flex-start; display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.cs-bm-who .cs-bm-model { font-size: 19px; margin: 0; }
.cs-bm-who .cs-bm-bar { margin-top: 4px; }
.cs-bm-standing { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 8px; }
.cs-bm-standing .cs-bm-state { font-family: inherit; font-size: 12px; font-weight: 600; letter-spacing: 0; line-height: 1.4; text-transform: none; }
.cs-bm-stats { display: flex; }
.cs-bm-stats > div { border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 5px; min-width: 104px; padding: 2px 20px; }
.cs-bm-stats b { color: var(--ui-text-primary); font: 600 24px/1 ${$}; letter-spacing: -.02em; }
.cs-bm-stats small { color: var(--ui-text-tertiary); font-size: 11.5px; }
.cs-bm-stats .bad b { color: var(--ui-red); }
.cs-bm-under { display: grid; flex: 1 0 160px; gap: 26px; grid-template-columns: minmax(0, 1fr) 216px; min-height: 0; }
.cs-bm-under > .cs-bm-steps { min-height: 0; overflow-y: auto; }
.cs-bm-side { display: flex; flex-direction: column; gap: 22px; grid-column: 2; min-height: 0; overflow-y: auto; }
.cs-bm-list { border-collapse: collapse; font-size: 12px; width: 100%; }
.cs-bm-list caption { color: var(--ui-text-tertiary); font-size: 11.5px; font-weight: 600; padding-bottom: 6px; text-align: left; }
.cs-bm-list th { color: var(--ui-text-secondary); font-weight: 400; max-width: 0; overflow: hidden; padding: 3px 12px 3px 0; text-align: left; text-overflow: ellipsis; white-space: nowrap; width: 100%\
; }
.cs-bm-list td { color: var(--ui-text-primary); font: 12px ${$}; padding: 3px 0; text-align: right; white-space: nowrap; }
.cs-bm-chat { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidde\
n; }
.cs-bm-chat-head { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; gap: 10px; padding: 8px 10px 8px 16px; }
.cs-bm-chat-head b { font-size: 12.5px; font-weight: 600; }
.cs-bm-chat-head .cs-bm-effort { margin-left: auto; }
.cs-bm-partial { color: var(--ui-text-tertiary); font-size: 11.5px; }
.cs-bm-chat-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 18px 20px 20px; }
.cs-bm-chat-body > .cs-b-turn { margin: 0 auto; max-width: 54rem; }
.cs-bm-step { display: flex; flex-direction: column; min-width: 0; }
.cs-bm-call { align-items: baseline; color: var(--ui-text-quaternary); display: flex; font: 10.5px ${$}; gap: 14px; padding: 10px 0 3px; }
.cs-bm-call b { color: var(--ui-text-secondary); font-weight: 600; }
.cs-bm-io { background: color-mix(in srgb, var(--ui-text-primary) 4%, transparent); border-radius: 6px; display: flex; flex-direction: column; gap: 6px; margin: 1px 0 6px 22px; padding: 8px 12px 9px; \
}
.cs-bm-io[data-state='failed'] { background: color-mix(in srgb, var(--ui-red) 8%, transparent); }
.cs-bm-io[data-state='running'] { background: color-mix(in srgb, var(--ui-accent) 9%, transparent); }
.cs-bm-io-meta { align-items: baseline; color: var(--ui-text-quaternary); display: flex; flex-wrap: wrap; font: 10.5px ${$}; gap: 2px 14px; }
.cs-bm-io-meta code { color: var(--ui-text-secondary); font: inherit; }
.cs-bm-io-pair { display: grid; gap: 0 12px; grid-template-columns: 58px minmax(0, 1fr); }
.cs-bm-io-pair > span { color: var(--ui-text-quaternary); font-size: 11px; line-height: 18.4px; }
.cs-bm-code { color: var(--ui-text-secondary); font: 11.5px/1.6 ${$}; margin: 0; overflow-wrap: anywhere; white-space: pre-wrap; -webkit-user-select: text; user-select: text; }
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
`;var uE="96px",pE="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",fE="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",BA=`
.cs-bm-setup { align-items: center; display: flex; flex: 1; flex-direction: column; gap: 28px; }
.cs-bm-setup > * { max-width: 780px; width: 100%; }
.cs-bm-title { margin-top: 18px; text-align: center; text-shadow: 0 2px 0 color-mix(in srgb, var(--cs-bm-page) 70%, black), 0 0 18px var(--cs-bm-page), 0 0 6px var(--cs-bm-page); }
.cs-bm-box { ${pE} border-radius: 20px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 10px; padding: 14px; position: relative; z-index: 1; }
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
.cs-bm-menu { ${fE} border: 1px solid var(--ui-stroke-secondary); border-radius: 14px; box-shadow: 0 18px 50px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; left: \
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
.cs-bm-shelf { --cs-bm-cap: 40px; align-items: flex-end; display: flex; gap: 40px; margin-bottom: calc(var(--cs-at-ground, ${uE}) - var(--cs-bm-cap) - var(--cs-bm-foot)); margin-top: auto; max-width: \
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
); border-radius: 6px; box-sizing: border-box; color: var(--ui-text-secondary); display: grid; font: 700 18px ${$}; justify-content: center; width: 84px; }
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
`;var RA={id:"benchmark",label:"Benchmark",Page:KA,pad:"flush",css:[SA,BA,NA,CA],flag:"benchmark"};var xu=[Ex,Nb,C0,RA];var MA=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!1}}),PA=o(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var mE=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),hE=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),TA=/^[a-z][a-z0-9-]*$/,gE=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,is=o(e=>typeof e=="function","isFunction");function bE(e,t=MA){let n=[],r=new Set,i={events:new Set,
slots:new Set},s=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!TA.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!is(l.Page)&&u.length>
0&&u.every(f=>f?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),s.push(...OA(l,d,
mE,n,t,p).map(f=>({...f,owner:l.id}))),!is(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let f of u){let g=`${d} (tab ${f?.id})`;(!TA.test(f?.id??"")||m.
has(f.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),is(f?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(f?.id),s.push(...OA(f??{},g,hE,n,t,p||f?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of s.filter(p=>p.kind==="events"||p.kind==="slots"))!gE.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):i[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),i[l].add(c);for(let{kind:l,name:c,where:d,value:u}of s)l===
"listens"&&!i.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!is(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!i.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(is))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(bE,"pageProblems");function OA(e,t,n,r,i,s){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!is(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(i,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(i).join(", ")||"none"})`),s)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}o(OA,"describe");function xE(e,{events:t,slots:n}){let r=bE(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md, "Adding to the page"`);let i=e.flatMap(s=>[{owner:s.id,item:s},...(s.tabs??[]).map(l=>({owner:s.id,item:l}))]);for(let{owner:s,item:l}of i)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,s,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,s,d));for(let{owner:s,item:l}of i)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,s)));return{pages:e,listeners:i.flatMap(({owner:s,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:s}))),registers:e.filter(s=>s.register).map(s=>s.
register)}}o(xE,"wirePages");var yu=xE(xu,{events:ps,slots:Nd});A0(xu);var IA=yu.pages,DA=o(e=>IA.find(t=>t.id===e)??null,"pageById");function qA(e,t=IA){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let i=r.tabs?.filter(n);return!i||i.length===r.tabs.length?[r]:i.length||r.Page?[{...r,tabs:i}]:[]})}o(qA,"visiblePages");var Au=[];function UA(e){Au.forEach(t=>t()),Au=
[];for(let t of yu.registers)t(e);for(let{name:t,fn:n}of yu.listeners)Au.push(ps.on(t,r=>n(r,e)))}o(UA,"startPages");var GA=`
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
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],AE=["games","benchmark"],Kl=Object.fromEntries(ho.map(e=>[e.id,AE.includes(e.id)?"keep":"delete"])),Eu=o(
e=>ho.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function ci(e){return e?.route?.connectionId||T.activeConnectionId?.()||"local"}o(ci,"connectionOf");function Ku(){try{return T.
state.profile?.get?.()??null}catch{return null}}o(Ku,"appProfile");var li="resetDone",vu=["history","logs","games","benchmark","chats","settings","toolchain"],yE=6e5,ku=o(e=>ho.find(t=>t.id===e)?.label??
e,"label");function zA(e,t={},n=ho){let r={...e},i={};for(let{id:c}of ho)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",i[c]=d);let s=o((c,d,u)=>{r[c]==="delete"&&
!i[d]&&(r[d]="delete",i[d]=u)},"takes");s("profile","chats","Deleted with the studio profile"),s("profile","settings","Deleted with the studio profile"),s("profile","history","Deleted with the studio \
profile"),s("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!i.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!i.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:i,notes:l}}o(zA,"settleChoices");function Su(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...vu.filter(t).map(n=>({id:n,label:ku(n)})),...t("profile")?[{id:"profile",label:ku("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Su,"resetSteps");
async function wE(e,t){if(typeof T.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await T.deleteProfile(e.route??Ke),Up(
t,e.route)}o(wE,"deleteStudioProfile");async function wu(e,t,n={}){let r=await Zt(e,Op,{part:t,...n},yE);if(!r?.ok)throw Object.assign(new Error(r?.error||`${ku(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(wu,"backendPart");function WA(e){try{let t=e.storage.get(li,null);return t&&typeof t=="object"?t:null}catch{return null}}o(
WA,"pendingReset");function Nu(e){Ir(e,li,null)}o(Nu,"forgetReset");function vE(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===ci(t)}o(vE,"sameInstall");function kE(e,t){try{return e.storage.
get(t,null)}catch{return null}}o(kE,"stored");function Ir(e,t,n){try{e.storage.set(t,n)}catch{}}o(Ir,"remember");async function jA({ctx:e,choices:t,here:n,ambient:r,target:i,studio:s,install:l,version:c,
parts:d,onStep:u=o(()=>{},"onStep")}){let p=Me(),m=Su(t),f=new Set,g=o(()=>Eu(d).filter(x=>!f.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,here:n,ambient:r,install:l},
A=t.profile==="delete";for(let[x,v]of m.entries()){u(x);try{if(v.id!=="update"&&!f.has("profile")){let y=await dn(s);if(y.length)throw new Error($o(y,"reset hermretro"))}if(v.id==="stop")await wu(i,"s\
top",{parts:m.map(y=>y.id).filter(y=>vu.includes(y))});else if(vu.includes(v.id))b.deleted+=await wu(i,v.id);else if(v.id==="profile")await wE(s,p),f.add("profile").add("chats").add("history").add("se\
ttings"),b.kept=g(),b.ambient===Ke&&(b.ambient="default"),l&&await wu(l,"links");else if(l){let y=kE(e,cn);if(y&&!vE(y,l))throw new Error("Another hermretro update is unfinished. Finish it on the herm\
retro page first.");let K=o(w=>Ir(e,cn,{at:Date.now(),error:w,connectionId:ci(l),profile:l.profile}),"mark");Ir(e,li,b),b.update=await ja({install:l,resume:!!y,studio:A?null:s,busy:o(()=>dn(A?null:s),
"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>K(null),"installed"),refused:o(()=>Ir(e,cn,null),"refused"),remember:o(w=>{Ir(e,cn,null),Ir(e,Pr,{...w,from:c}),Ir(e,li,
{...b,update:{kind:"updated",restart:w.restart}})},"remember")}),b.update.kind==="partial"&&K(b.update.error??null)}}catch(y){b.failed={step:v.label,error:String(y?.message??y)},b.deleted+=y?.removed??
0,y?.partly&&(f.add(v.id),b.kept=g());break}v.id!=="stop"&&v.id!=="update"&&(f.add(v.id),b.kept=g())}return b.update&&Ir(e,li,b),b}o(jA,"runReset");var EE=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],LA="reset";function KE(e,t){let n=t[e]??{},r=n.bytes>0?At(n.bytes):null;return e==="games"?[`${n.count??0} ${n.count===1?"game":"games"}`,
r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}o(KE,"detail");function SE({reset:e}){let{parts:t}=e.context;
return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>h("li",{className:"cs-rst-part",children:[h("div",{className:"cs-rst-name",children:[a("b",{children:r}),a("span",{children:[
KE(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Vu,{"aria-label":r,disabled:!!e.forced[n],onChange:o(i=>e.choose(n,i),"onChange"),options:EE,
sizing:"equal",value:e.choices[n]})})]},n))})}o(SE,"Choose");function FA({title:e,kind:t,ids:n,parts:r,notes:i={}}){return h("div",{className:"cs-rst-col","data-kind":t,children:[a("h4",{children:e}),
a("ul",{children:n.map(s=>h("li",{children:[a("span",{children:ho.find(l=>l.id===s).label}),a("span",{children:i[s]??(r[s]?.bytes>0?At(r[s].bytes):"")})]},s))})]})}o(FA,"Column");function NE({reset:e}){
let t=e.offered.map(r=>r.id),{parts:n}=e.context;return h("div",{className:"cs-rst-confirm",children:[h("div",{className:"cs-rst-cols",children:[a(FA,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]===
"delete"),parts:n}),a(FA,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),h("label",{className:"cs-rst-type",children:[h("span",{children:["Type ",a("b",{children:LA})]}),
a(xi,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(NE,"Confirm");function CE({reset:e}){return h("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",
{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>h("li",{"data-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(G,
{name:"check",size:13}):n===e.step?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(CE,"Steps");function BE(e,t,n){switch(e?.kind){case"updated":return e.restart?"Updated. R\
estart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The update needs your review on the hermretro page";case"busy":
return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}o(BE,"versionLine");function RE({reset:e}){let{summary:t}=e,
n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",At(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["Version",BE(t.update,t.from,e.version)]].filter(([,r])=>r);return a(
"dl",{className:"cs-rst-done",children:n.map(([r,i])=>h("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),a("dd",{children:i})]},r))})}o(RE,"Done");function ME(e){switch(e.
phase){case"loading":return h("p",{className:"cs-rst-note",children:[a(G,{name:"loading",size:13,spinning:!0}),"Reading what hermretro keeps…"]});case"failed":return a("p",{className:"cs-rst-note","\
data-error":"",children:e.error});case"choose":return a(SE,{reset:e});case"confirm":return a(NE,{reset:e});case"running":return a(CE,{reset:e});default:return a(RE,{reset:e})}}o(ME,"body");function PE(e){
let t=a(U,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.phase){case"choose":return[a(U,{className:"cs-rst-left",onClick:e.
deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(U,{onClick:e.confirm,size:"sm",variant:"destructive",children:"Continue"},"go")];case"confirm":return[a(U,{className:"cs-\
rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(U,{disabled:e.typed.trim().toLowerCase()!==LA,onClick:e.run,size:"sm",variant:"destructive",children:"Reset"},"go")];case"\
running":return[];case"done":return[t,a(U,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"Reload & restart gateway"},"restart")];default:
return[t]}}o(PE,"footer");var TE={running:"Resetting hermretro",done:"hermretro is reset"};function HA({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.summary?.failed;return a(Kt,{open:e.phase!==
"closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:h(St,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(at,{children:a(lt,{children:n?"The reset stopped":TE[e.phase]??"Fact\
ory reset hermretro"})}),ME(e),a(Nt,{className:"cs-rst-foot",children:PE(e)})]})})}o(HA,"ResetDialog");var OE="No studio profile",IE="Not made by hermretro";async function Cu(e,t){let r=(typeof T.profileRoutes=="function"?await T.profileRoutes()??[]:[]).find(i=>ze(i)===e&&(i.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Cu,"profileOn");async function YA(e,t,n=[]){let i=(typeof T.profileRoutes=="function"?await T.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(ze),
s=[...new Set([Ke,t,...i].filter(l=>l&&!n.includes(l)))];for(let l of s){let c=await Cu(l,e);if(c)try{let d=await Zt(c,Ct,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(YA,"\
statusOn");async function VA(e){let t;try{t=await Zt(e,zl,{},12e4)}catch(n){throw le(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(VA,"readPlan");async function DE(){let e=ci({route:null}),t=Ku(),n=await YA(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:i}=n,s=r.profile?.studio??{},l=!!(r.profile?.is_studio||s.exists&&s.ours&&s.installed),c=l?i.profile===Ke?i:await Cu(Ke,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??i,u=await VA(d),p=!l&&!!s.exists;if(c&&!u.parts.profile?.ours){let v=await YA(e,t,[Ke]);if(!v)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,p=!0,{status:r,answered:i}=v,d=i,u=await VA(d)}let m=r.plugin?.installed_in??null,f=m?.linked?null:m?.profile??null,g=f?await Cu(f,e):null;if(f&&
!g)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Zt(g,zl,{},12e4).then(v=>!!v?.ok,()=>!1):!1,A=c?null:p?IE:OE,x=!!m?.linked||m?.profile===
Ke;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:u.parts,locked:{chats:A,profile:A??(x?"hermretro is installed here":u.parts.profile?.holds?"Holds your game\
s":typeof T.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:u.parts.toolchain?.custom?"A folder you chose":null}}}o(DE,"readContext");
function QA(e){let t=Oe(),[n,r]=P(()=>{let v=WA(e);return v?{phase:"done",summary:v}:{phase:"closed"}}),[i,s]=P(Kl),[l,c]=P(!1),[d,u]=P(""),p=n.context??null,m=Eu(p?.parts),f=zA(i,p?.locked,m);q(()=>{
if(n.phase!=="loading")return;let v=!0;return DE().then(y=>v&&r({phase:"choose",context:y}),y=>v&&r({phase:"failed",error:String(y?.message??y)})),()=>{v=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";q(()=>{if(!g||n.version)return;let v=n.summary?.install;v&&Zt(v,Ct,{sync:!1},6e4).then(y=>y?.plugin?.version&&r(K=>({...K,version:y.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let v=Su(f.choices);r(K=>({...K,phase:"running",steps:v,step:0})),tn(!0);let y;try{y=await jA({ctx:e,choices:f.choices,...p,onStep:o(K=>r(w=>({...w,step:K})),"onStep")})}finally{tn(!1),f.choices.toolchain===
"delete"&&t.resetQueries({queryKey:Wr})}r(K=>({...K,phase:"done",summary:y}))},"run"),A=o(()=>{n.phase!=="running"&&(Nu(e),s(Kl),u(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let v=n.summary?.
here??n.context?.here,y=n.summary?.ambient??n.context?.ambient;if(v&&ci({route:null})!==v||y&&Ku()!==y)throw new Error("Hermes is on another connection now.");await T.restartGateway()!==!1&&(Nu(e),await Wa())}catch(v){
T.notify({kind:"error",message:`The gateway did not restart: ${String(v?.message??v)}`})}finally{c(!1)}},"restart");return{...n,offered:m,choices:f.choices,forced:f.forced,notes:f.notes,typed:d,type:u,
choose:o((v,y)=>s(K=>({...K,[v]:y})),"choose"),deleteAll:o(()=>s(Object.fromEntries(Object.keys(Kl).map(v=>[v,"delete"]))),"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(()=>r(v=>({...v,
phase:"confirm"})),"confirm"),back:o(()=>{u(""),r(v=>({...v,phase:"choose"}))},"back"),close:A,run:o(()=>{b()},"run"),canRestart:typeof T.restartGateway=="function",restarting:l,restart:o(()=>{x()},"r\
estart")}}o(QA,"useReset");function XA({ctx:e}){let t=QA(e);return h("div",{className:"cs-rst-page",children:[a("style",{children:GA}),a(Xd,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(ju,{title:"Factory reset",action:a(U,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(HA,{reset:t})]})}o(XA,"SettingsPage");var ZA=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASsAAAFUCAYAAAB80BqgAACvQUlEQVR4nO39245lS3bm+YVHxN55TmaSTCaTWaoSUI8gQPfq","ggqtrlapBaEBPYAE6CWoC/Vj9AsIaEGFLqABAf0M6vu6KECiwEoeM5knMjN37HBhOP3\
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
"");var JA=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAIvAQMAAAD0z3QFAAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAOMpJREFU","eNqNvHlAE1f3Pv7MJMiACHHHlaioCC60te7KqFQjbojEBVzoXrUqXVQUJXGpUu2Ctlh\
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
AIs/3XYURuv7By4CTwPbe90D+3z","NzE8e1EBx8jhyfMA5FsVPN98rtj1eUU3wPFlCMOzN6awSWBSPFWJ2nzIRABuaEjVxPNg0pvUrRt8BwIA/j81XV9RxbRU7QAA","AABJRU5ErkJggg=="].join("");var _A=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAVQAAAFPAQMAAAAoTaSuAAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAHl1JREFU","eNqNW2lYE2fXPjOZJJOwDauIApMYNCACKqhVlgGhBlwKMUG0LtSlVVxKF6t1Y0CsqH0\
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
BBSP+XIcD/A8v1ejmzCkW","tAAAAABJRU5ErkJggg=="].join("");var $A=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var di={hermes:$A,cart:ZA,chromBody:JA,chromWing:_A};function ey({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:i,readMetadata:s,selectedId:l}){let c=[j,"games",r,i],d=JSON.stringify(c),[u,p]=P(null);u&&e&&(u.scope!==d||u.id!==l)&&p(
null);let m=o(w=>({enabled:e&&w,refetchInterval:w?3e4:!1,refetchOnWindowFocus:w,staleTime:2e3,retry:!1}),"rules"),f=ge({...m(t),queryKey:[...c,"catalog"],queryFn:o(w=>s(w,k=>jr(k,{catalog:!0})),"query\
Fn")}),g=ge({...m(n&&!t),queryKey:c,queryFn:o(w=>s(w,jr),"queryFn"),placeholderData:o(()=>f.data,"placeholderData")}),b=!f.data&&g.data?{...f,data:g.data}:f,A=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??f.data)?.demo,v={...Ai,...x&&typeof x=="object"?x:{},id:ht},y=u?.scope===d&&u.id===l?f.data?.games.find(w=>w.id===l):null;return{games:g,demo:v,gameList:A,shelf:t?b:g,catalogPick:y,seedPlay:o(
w=>p({id:w,scope:d}),"seedPlay")}}o(ey,"useGamesShelf");var ty=o(e=>[ar[1],Wr[1]].includes(e.queryKey[1]),"backendQuery");async function ny(e,t,n){if(!n())return;let r=Me(),i=qp({rescan:!0}),s=o(()=>tt()===i,"current");if(await e.invalidateQueries({queryKey:[
j],predicate:ty,refetchType:"none"}),!s())return;let l=await t.refetch?.();if(s()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=o(()=>s()&&mn(r,c.route,
d)&&Yl(r,c),"routeCurrent");e.prefetchQuery(Ql(l.data)),fh(e,c,u)}e.invalidateQueries({queryKey:[j],predicate:o(c=>!ty(c)&&c.queryKey[1]!=="player","predicate")})}}o(ny,"refreshStudio");function ry(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let i=r.getContext("2d");i.imageSmoothingEnabled=!1,i.drawImage(
n,0,0,160,144);let s=i.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<s.length&&!l;c+=4)l=s[c]!==s[0]||s[c+1]!==s[1]||s[c+2]!==s[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(ry,"shrinkFrame");function oy({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:i,snap:s,canUseBackend:l}){let[c,d]=P(null),u=W(null),p=W(new Set),m=Oe();return ke(()=>{if(!r||!i||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let f=u.current,g=0,b,A=o(y=>y===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async y=>{
if(!A(y))return;let K=await s(),w=A(y)?await ry(K):"";if(A(y)){if(!w){f.attempts+=1,v();return}p.current.add(r);try{await Rt(Rp,{id:r,png:w}),m.invalidateQueries({queryKey:[j,"games"]})}catch(k){console.
warn("[hermretro] title screen not saved:",le(k).message)}}},"capture"),v=o(()=>{let y=++g;b?.(),A(y)&&f.attempts<4&&!p.current.has(r)&&(b=e.setTimeout(()=>{x(y)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",v),v(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",v)}},[e,t,n,r,c,i,m,s]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
oy,"useTitleScreen");var qE=we(null),Nl="emulatorGame";function sy(e){try{let t=e.storage.get(Nl,null);return typeof t=="string"&&t?t:null}catch{return null}}o(sy,"pickedGame");function iy({frameRef:e,target:t,profile:n,selection:r,
game:i,absent:s}){let l=W(null),c=l.current,d=c&&c.frame===e?.current&&c.target===t&&c.selection===r;return ke(()=>{let u=e?.current;u&&i&&i.id===r.id?l.current={frame:u,target:t,profile:n,selection:r,
game:i}:(!u||!d||s)&&(l.current=null)}),i??(d&&c.profile!==n&&!s?c.game:null)}o(iy,"useMountedGame");function ui(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,i=n?t.profile:e.profile;return{
route:n,connection:r,key:JSON.stringify([r,i]),viaProfile:n?i:null}}o(ui,"playerBackend");var Sl=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function ay({backend:e,canOpenPlayer:t,
status:n,page:r,buildPlayer:i}){let s=Oe(),l=W(null),c=W(!1),d=W(null),u=Me(),p=tt().selection,m=ui(u,p),f=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&mn(u,m.route,f),A=g||e==="checking",x=l.current,
v=x&&mn(x.owner,x.route,x.revision),y=v&&x.key===m.key,K=y||v&&x.owner===u&&x.connection===m.connection&&!!x.route!=!!m.route,w=v&&(A&&x.owner===u||(p?.route?y:u.connectionId===x.owner.connectionId&&(x.
route||u.profile===x.owner.profile))),k=b?{...m,owner:u,revision:f,frameKey:K?x.frameKey:JSON.stringify([m.key,f]),token:y?x.token:{}}:(A||e==="failed")&&w?x:null,N=b;ke(()=>(l.current=k,c.current=N,()=>{
c.current=!1}),[k,N]);let C=te(Qt),R=C==="page",B=W(null),M=te(i?.mountedGame??qE),I=!N&&!!(k&&R&&B.current),S=!N&&!!(k&&r==="build"&&i&&(M||d.current===i));ke(()=>{d.current=S?i:null},[S,i]);let E=o(
()=>!!(k&&u===Me()&&l.current?.token===k.token&&mn(k.owner,k.route,k.revision)),"stillCurrent"),O=o(()=>ui(u,tt().selection).key===k.key,"onServingBackend"),D=o(()=>c.current&&E()&&t()&&O(),"canUseBac\
kend"),z=o(()=>{if(!E()||!Sl(k,l.current))return!1;let ee=T.state.focusedSessionId.get()??null,L=s.getQueryData([...ar,ee,u.profile,u.connectionId]);return L?.routeVisit!==u.stamp||Sl(k,ui(u,L.doctorTarget))},
"metadataCurrent");return{liveOwner:C,pageLive:R,frameRef:B,buildFrame:M,retainingEmulator:I,retainingBuild:S,canUseBackend:D,actionsReady:N,canMovePlayer:o(()=>z()&&Sl(k,ui(u,tt().selection)),"canMov\
ePlayer"),readMetadata:o((ee,L)=>Vl(ee,z,()=>L((pe,Y)=>{let Q=ui(u,tt().selection),fe=Sl(k,Q)?Q.route:k.route;return fe?T.requestProfile(fe,pe,Y):T.request(pe,Y)})),"readMetadata"),canHandoff:!!(k&&m.
key===k.key),playerTarget:k?.frameKey??"null",gamesProfile:k?.viaProfile??null,metadataScope:k?.key??null}}o(ay,"usePlayerContinuity");var ly={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function cy({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[i,s]=ly[n]??ly.idle;return a("span",{className:"cs-upd",children:h("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${s}`,className:`cs-chip cs-upd-chip ${i}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:s,type:"button",children:[n==="updating"?a(G,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:s})]})})}o(cy,"UpdateChip");function dy({pages:e,nav:t,onGo:n,onRefresh:r,viaProfile:i=null,update:s=null}){let l=t.page;return h("header",{className:"cs-top",children:[h("div",{className:"cs-top-start",children:[h("button",{"ar\
ia-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),i?a(ct,{label:`Showing the "${i}" profile, where he\
rmretro is switched on.`,children:h("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(G,{name:"account",size:12}),i]})}):null]}),
a("nav",{"aria-label":"Studio pages",className:"cs-seg",children:e.map(({id:c,label:d,Badge:u})=>h("button",{"aria-current":l===c?"page":void 0,onClick:o(()=>n(c),"onClick"),type:"button",children:[d,
u?a(u,{nav:t}):null]},c))}),h("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:h("span",{children:[a(G,{name:"\
refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),s?a(cy,{update:s}):null]})]})}o(dy,"StudioNav");function uy({backend:e,status:t,gateway:n,onRefresh:r,refreshing:i}){let s=a("div",{className:"cs-actions",children:h(U,{disabled:i,onClick:r,size:"sm",variant:"default",children:[a(G,{name:"refresh",
size:14,spinning:i}),"Refresh"]})}),l="Checking hermretro…",c=a(Ge,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Ge,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=h("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),s]});else if(e==="failed")l="Could not read hermretro's status",c=h("div",{className:"cs-content",children:[a(et,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:le(t.error).message||"Unknown error"}),s]});else if(e==="unavailable"){let{message:d,notLoaded:u}=le(t.error);l=
"hermretro is not switched on in any profile",c=h("div",{className:"cs-content",children:[a(et,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:h(U,{onClick:o(()=>T.navigate(wo),"onClic\
k"),size:"sm",variant:"default",children:[a(G,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),h("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(nh,{command:Ju})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:h("div",{className:"cs-stage",style:{display:"contents"},children:[h("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(uy,"NotRunning");var Bu=new Map(al.map(e=>[e.id,e]));function UE(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(i=>n.requestAnimationFrame(i),"raf"),caf:o(i=>n.cancelAnimationFrame(i),"caf"),setTimer:o(
(i,s)=>n.setTimeout(i,s),"setTimer"),clearTimer:o(i=>n.clearTimeout(i),"clearTimer"),afterPaint:o(i=>{let s=null,l=new n.ResizeObserver(()=>{l.disconnect(),s=n.setTimeout(i,0)});return l.observe(r),()=>{
l.disconnect(),s!==null&&n.clearTimeout(s)}},"afterPaint"),getStyle:o(i=>n.getComputedStyle(i),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(i=>{let s=new n.MutationObserver(i);return s.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",i),()=>{s.disconnect(),t.removeEventListener(
"visibilitychange",i)}},"onVisibilityChange"),onThemeChange:o(i=>{let s=new n.MutationObserver(i),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&i()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];s.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)s.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",i),()=>{s.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",i)}},"onThemeChange"),observeLayout:o((i,s)=>{let l=`[${i}]`,c=n.ResizeObserver&&new n.ResizeObserver(s),d=new Set,u=o(()=>{let f=new Set(r.querySelectorAll(l));for(let g of d)f.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of f)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=o(f=>f.matches?.(l)||f.querySelector?.(l),"hasMarker"),m=new n.MutationObserver(f=>{f.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(p))&&(u(),s())});return c?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[i]}),()=>{m.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(UE,"browserEnv");function GE({background:e,shown:t}){let n=W(null);return ke(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:UE(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(GE,"BackgroundSlot");function py(){let[e,t]=P(kd),[n,r]=P([]);ke(()=>{let s=o(()=>t(kd()),"update");return s(),Hg(s)},[]),e&&!Bu.has(e)&&console.warn(`[hermre\
tro] no background "${e}" (page/backgrounds/index.js lists them)`);let i=e&&Bu.has(e)&&!n.includes(e)?[...n,e]:n;return ke(()=>{i!==n&&r(i)}),i.map(s=>a(GE,{background:Bu.get(s),shown:s===e},s))}o(py,
"BackgroundLayer");function zE(e,t){try{let n=e?.storage?.get?.(`tab:${t.id}`,null);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}catch{return t.tabs[0]?.id??null}}o(zE,"storedTab");function WE({page:e,shell:t}){let[
n,r]=P(()=>zE(t.ctx,e)),i=e.tabs.find(l=>l.id===n)??e.tabs[0],s=o(l=>{r(l);try{t.ctx?.storage?.set?.(`tab:${e.id}`,l)}catch{}},"pick");return[i?a("div",{"aria-label":`${e.label} tabs`,className:"cs-ta\
bs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===i.id,className:l.id===i.id?"on":"",onClick:o(()=>s(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tab\
s"):null,e.Page?a(e.Page,{shell:t,tab:i?.id??null},"page"):null,i?h("div",{className:"cs-tab-body",role:"tabpanel",children:[a(i.Page,{shell:t},i.id)]},"tab"):null]}o(WE,"TabbedPage");function fy({page:e,
shell:t}){return Array.isArray(e.tabs)?a(WE,{page:e,shell:t}):a(e.Page,{shell:t})}o(fy,"PageView");function my({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:i}){let s=Oe();q(()=>{let l=o(async()=>{let c=await n?.(),d=c?.data;(Hs(c?.error)||d?.code==="NO_GAME"&&!d.summary)&&i()&&
r?.()},"refetchEmulator");return Eo("games.removed",c=>{let d={queryKey:[j,"games"]},u=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===void 0,"firstCatalog");s.cancelQueries({...d,predicate:u}),s.invalidateQueries(
d),s.invalidateQueries({queryKey:[j,"gameBuildStatus"]}),!(!c?.id||!i())&&(c.id===t?r?.():c.id===e&&l())})},[s,e,t,n,r,i])}o(my,"useRemovedGames");var jE=[["new","New"],["fixed","Fixed"]];function FE({release:e,dated:t}){let n=jE.map(([i,s])=>[i,s,e.notes.filter(l=>l.kind===i)]).filter(([,,i])=>i.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return h("section",{className:"cs-upd-rel",children:[t?h("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([i,s,l])=>h("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":i,children:s}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},i))]})}o(FE,
"Release");function pi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(FE,{dated:t.length>1,release:n},n.version))}):null}o(
pi,"ReleaseNotes");function Kn({title:e,accent:t=null,from:n=null,to:r=null,onClose:i=null}){return h("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),h("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?h("div",{className:"cs-upd-ver",children:[n,a(G,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,i?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:i,type:"button",children:a(G,{name:"close",size:16})}):null]})}o(Kn,"UpdateHead");var Sn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),er=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function fi({text:e}){return e?h("p",{className:"cs-upd-wait",role:"status",children:[a(G,{name:"clock",size:13}),e]}):null}o(fi,"WaitLine");function Cl({
update:e}){return e.queued?a(U,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(U,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Cl,"UpdateButton");function hy({update:e}){let t=W(null),{card:n,later:r}=e,i=W(r);return i.current=r,q(()=>{if(!n)return;let s=o(c=>{t.current?.contains(c.target)||i.current()},"away"),l=o(c=>{c.key==="Escape"&&i.current()},
"escape");return window.addEventListener("pointerdown",s,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",s,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Kn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(pi,{releases:e.notes},"n"),a(fi,{text:e.blocked},"w"),a(Sn,{children:[a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(er,{},"fill"),a(Cl,{update:e},"go")]},"f")]})}):
null}o(hy,"UpdateCard");function LE({step:e,waiting:t}){let n=t?.length?Ga.map((r,i)=>i===1?`Waiting for "${t[0]}" to finish building`:r):Ga;return a("ol",{className:"cs-upd-steps",children:n.map((r,i)=>h("li",{"data-state":i<
e?"done":i===e?"now":"todo",children:[i<e?a(G,{name:"check",size:13}):i===e?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(LE,"Steps");function HE({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(HE,"Findings");var Bl=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function YE(e,t){let n={from:e.version,to:e.latest},r=a(U,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Kn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Ga.length*100}%`}})},"bar"),a(LE,{step:e.step,waiting:e.waiting},"s"),a(Sn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Kn,{title:"\
Review the new version",onClose:t,...n},"h"),h("div",{className:"cs-upd-body",children:[Bl(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(HE,{review:e.review},"f"):null]},"b"),a(Sn,{children:[a(U,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(er,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Kn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Bl(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Sn,{children:[r,a(er,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Kn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Bl(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(fi,{text:e.blocked},"w"),a(Sn,{children:[r,a(er,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Kn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Bl(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Sn,{children:[a(er,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Kn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(pi,{releases:e.
installedNotes},"n"),a(Sn,{children:[h("span",{className:"cs-upd-ok",children:[a(G,{name:"check",size:13}),"Ready to use"]},"ok"),a(er,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Kn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(pi,{releases:e.notes},"n"),e.notes.length?null:h(U,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(G,{name:"link-external",size:12})]},"new"),a(fi,{text:e.blocked},"w"),a(Sn,{children:[a(U,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(er,{},"fill"),a(Cl,{update:e},"go")]},"f")]}}o(YE,"content");var VE='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function gy({
update:e}){let{open:t,phase:n,setOpen:r}=e,i=n!=="updating",s=o(()=>r(!1),"close"),l=W(null),c=t&&!(n==="idle"&&!e.ready);return q(()=>{if(!c)return;let d=document.activeElement,u=o(()=>[...l.current?.
querySelectorAll(VE)??[]],"inside");(u()[0]??l.current)?.focus();let p=o(m=>{if(m.key!=="Tab")return;let f=u();if(!f.length){m.preventDefault();return}let g=f.indexOf(document.activeElement),b=m.shiftKey?
g<=0?f.length-1:g-1:g===-1||g===f.length-1?0:g+1;m.preventDefault(),f[b].focus()},"tab");return window.addEventListener("keydown",p,!0),()=>{window.removeEventListener("keydown",p,!0),d?.focus?.()}},[
c]),q(()=>{if(!c||!i)return;let d=o(u=>{u.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,i]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{i&&d.target===d.currentTarget&&s()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:YE(e,i?s:null)})}):null}o(gy,"UpdateDialog");function by({maintain:e,running:t,ready:n,revision:r,enabled:i,blocked:s,busy:l,phase:c,sampledAt:d,confirmInstallIdle:u,queryClient:p}){let m=W(null),[f,g]=P(0);return q(()=>{!e||!t||!n||!r||!i||s||l.
current||c!=="idle"||m.current===r||(m.current=r,l.current=!0,tn(!0),(async()=>{let b=null;try{if(await u()){m.current=null;return}b=[j,"status"];let A=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(A.result)?[j]:null}catch{m.current=null}finally{l.current=!1,tn(!1),g(A=>A+1),b&&p.invalidateQueries({queryKey:b})}})())},[t,n,r,d,s,c,e,i]),f}o(by,"useMaintenance");function xy(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(xy,"parts");function Ay(e,t){let[n,r]=[xy(e),xy(t)];if(!n||!r)return!1;let i=n.findIndex(
(s,l)=>s!==r[l]);return i!==-1&&n[i]>r[i]}o(Ay,"isNewer");function Ru(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Ay(r.version,t)&&(!n||!Ay(r.version,n)))}o(Ru,"releasesBetween");var Rl=30*6e4,QE=15*6e4,XE=5e3,ZE=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),yy="updateLater";function Tu(e,t){try{return e.storage.get(t,null)}catch{
return null}}o(Tu,"stored");function Mu(e){let t=Tu(e,cn);return t&&typeof t=="object"?t:null}o(Mu,"pendingUpdate");function JE(e){let t=Tu(e,Pr);return t&&tr(e,Pr,null),t&&Date.now()-Number(t.at??0)<
QE?t:null}o(JE,"takeMarker");function tr(e,t,n){try{e.storage.set(t,n)}catch{}}o(tr,"remember");function _E(e,t){return t?"The game tools are being installed. The update starts as soon as that finishe\
s.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}o(_E,"queuedSentence");var Pu={
hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function wy({ctx:e,status:t,running:n,installing:r=!1,installError:i=null,confirmInstallIdle:s,maintain:l}){let c=Oe(),d=t.data?.plugin?.installed_in??
null,u=d&&!d.linked?d.profile??null:null,p=t.data?.plugin?.version??null,m=ge({queryKey:[j,"plugin-update",u],queryFn:o(async()=>{let X=await Yd(d);return X?{target:X,row:Lb(await Zt(X,"plugins.manage",
{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!u,refetchInterval:Rl,staleTime:Rl/2,refetchOnWindowFocus:!1,retry:!1}),f=ge({queryKey:[j,"releases"],queryFn:o(async()=>(await Bt(
Tp,{},3e4)).data,"queryFn"),enabled:n&&!!u,refetchInterval:Rl,staleTime:Rl/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=P(()=>{let X=JE(e);if(X)return{phase:X.restart?"restart":"done",step:0,announce:!!X.
restart,restartFor:"hermes",from:X.from??null};let ce=Mu(e);return ce?{phase:"partial",step:0,error:ce.error??null}:{phase:"idle",step:0}}),[A,x]=P(()=>g.phase==="done"),[v,y]=P(()=>Tu(e,yy)),K=!!t.data?.
restart_needed,w=W(!1),k=W({tried:!1,after:-1}),N=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);q(()=>{g.announce&&T.notify({kind:"warning",message:`hermretro was updated. ${Pu.hermes}\
 to finish loading it.`})},[]);let C=m.data?.row??null,R=m.data?.target??null,B=f.data?.ok?f.data.releases:[],M=Ru(B,p),I=M[0]?.version??null,S=!!R&&(C?.update_available===!0||M.length>0&&!!C&&!C.pinned_sha),
E=C?.update_target??null,O=!!(v&&(I&&v.version===I||E&&v.target===E||!I&&!E&&v.version===null)),D=n&&K&&!!d&&!d.linked,z=ge({queryKey:[j,"update-busy"],queryFn:o(async()=>dn(await za(N)),"queryFn"),enabled:n&&
(S&&g.phase==="idle"||g.phase==="partial"||D),refetchInterval:XE,retry:!1}),F=g.raced&&(z.dataUpdatedAt??0)>g.racedAt,V=!F&&g.raced||(Array.isArray(z.data)?z.data:[]);q(()=>{F&&b(X=>({...X,raced:void 0,
racedAt:void 0}))},[F]);let ee=o(X=>r?ZE(X):i||(V.length?$o(V,X):null),"blockedFor"),L=ee("update"),pe=by({maintain:l,running:n,ready:S,revision:E??I,blocked:L,busy:w,phase:g.phase,enabled:!K&&t.data?.
auto_update&&!d?.linked&&!C?.pinned_sha&&Array.isArray(z.data),sampledAt:z.dataUpdatedAt,confirmInstallIdle:s,queryClient:c}),Y=o(()=>{let X={version:I,target:E};y(X),tr(e,yy,X)},"later"),Q=o(async(X={})=>{
if(w.current||!R)return;if(x(!0),L){i||b(se=>({...se,queued:X}));return}w.current=!0,tn(!0),b({phase:"updating",step:0});let ce=!!Mu(e),he;try{let se=null;try{se=await za(N)}catch(De){he={kind:"failed",
error:`Could not reach the hermretro profile (${String(De?.message??De)})`}}he??=await ja({install:R,studio:se,options:X,resume:ce,busy:o(()=>dn(se),"busy"),confirmInstallIdle:s,onStep:o(De=>b(ie=>({...ie,
step:De})),"onStep"),onWaiting:o(De=>b(ie=>({...ie,waiting:De})),"onWaiting"),installed:o(()=>tr(e,cn,{at:Date.now(),error:null}),"installed"),refused:o(()=>tr(e,cn,null),"refused"),remember:o(De=>{tr(
e,cn,null),tr(e,Pr,{...De,from:p})},"remember")})}finally{w.current=!1,tn(!1)}c.invalidateQueries({queryKey:[j]}),he.kind==="partial"||Mu(e)&&["failed","blocked"].includes(he.kind)?(tr(e,cn,{at:Date.now(),
error:he.error??null}),b({phase:"partial",step:0,error:he.error??null})):he.kind==="updated"?b({phase:he.restart||!he.pageRefreshed?"restart":"done",step:2,restartFor:he.restart?"hermes":"app",from:p}):
he.kind==="current"?(b({phase:"idle",step:0}),x(!1),Y(),T.notify({kind:"success",message:"hermretro is already up to date."})):he.kind==="busy"?b(se=>({phase:ce?"partial":"idle",step:0,error:ce?se.error??
null:null,queued:ce?!1:X,raced:he.chats,racedAt:z.dataUpdatedAt??0})):he.kind==="review"?b({phase:"review",step:0,review:he}):b({phase:"failed",step:0,error:he.error})},"start"),fe=o(async()=>{if(w.current)
return;w.current=!0,tn(!0),b({phase:"updating",step:1});let X;try{let ce=null;try{let xe=Me();ce=await za(N)??{...xe.discovery.selection,owner:xe}}catch(xe){X={kind:"failed",error:`Could not reach the\
 hermretro profile (${String(xe?.message??xe)})`}}let he=await Yd(d);!X&&!he&&u&&u!==Ke&&(X={kind:"failed",error:`Could not reach the ${u} profile, where hermretro is installed`}),X??=await Fa({install:he,
studio:ce,busy:o(()=>dn(ce),"busy"),confirmInstallIdle:s,loadedNow:o(()=>tr(e,Pr,{result:"updated",restart:!1,at:Date.now(),from:p}),"loadedNow")})}finally{w.current=!1,tn(!1)}(X.kind!=="reloaded"||!X.
pageRefreshed)&&tr(e,Pr,null),X.kind==="busy"?(k.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):X.kind==="failed"?b({phase:"partial",step:0,error:X.error,reloadOnly:!0}):b({phase:X.kind===
"reloaded"&&X.pageRefreshed?"done":"restart",step:2,restartFor:X.kind==="restart"?"hermes":"app",from:p}),c.invalidateQueries({queryKey:[j]})},"reload"),ye=D&&["idle","failed"].includes(g.phase)&&Array.
isArray(z.data)&&(z.dataUpdatedAt??0)>k.current.after&&!ee("reload");q(()=>{K||(k.current={tried:!1,after:-1})},[K]),q(()=>{ye&&!k.current.tried&&!w.current&&(k.current={...k.current,tried:!0},fe())},
[ye,pe]),q(()=>{g.queued&&g.phase==="idle"&&!L&&!w.current&&Q(g.queued)},[g.queued,g.phase,L]);let ne=g.phase,Z=o(()=>b(X=>X.phase==="done"?{phase:"idle",step:0}:X),"finished");return{visible:ne!=="id\
le"||S,ready:S,card:S&&ne==="idle"&&!g.queued&&!A&&!O,checked:!!C,linked:!!d?.linked,phase:ne,step:g.step,blocked:g.queued&&L&&!i?_E(V,r):L,queued:!!g.queued,queueable:!i,waiting:g.waiting??null,error:g.
error??null,review:g.review??null,version:p,latest:I,notes:M,installedNotes:g.from?Ru(B,g.from,p):B.filter(X=>X.version===p),restartAdvice:Pu[g.restartFor]??Pu.hermes,open:A,setOpen:o(X=>{x(X),X||Z()},
"setOpen"),start:o(()=>{Q()},"start"),finish:o(()=>{g.reloadOnly?fe():Q()},"finish"),agree:o(()=>{Q(g.review?.retry??{})},"agree"),cancel:o(()=>{b({phase:"idle",step:0}),x(!1)},"cancel"),later:Y,whatsNew:o(
()=>{e.os?.openExternal?.(Uo.releases)},"whatsNew"),openPlugins:o(()=>T.navigate(wo),"openPlugins")}}o(wy,"usePluginUpdate");function Ou(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?va():null}}o(Ou,"pageVisit");function vy({ctx:e}){let[t,n]=P({fast:!0,pollDoctor:!1}),
r=Qd(),i=Qp({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(Os.Provider,{value:i.backend==="ok",children:a(Mi.Provider,{value:i.canOpenPlayer,children:a($E,{ctx:e,backendState:i,setPolling:n,
flow:r})})})}o(vy,"StudioPage");function $E({ctx:e,backendState:t,setPolling:n,flow:r}){let i=Oe(),[s,l]=Qs(e),[{page:c,buildSelection:d,buildPending:u,buildPlayer:p,visit:m},f]=P(()=>{let oe="build";
try{oe=e.storage.get("page","build")}catch{}return Ou(DA(oe)?oe:"build",0)}),g=ve(oe=>{f(Ue=>Ue.page==="build"&&Ue.visit===m?oe(Ue):Ue)},[m]),b=ve(oe=>{g(Ue=>Ue.buildSelection===oe?Ue:{...Ue,buildSelection:oe})},
[g]),A=o(oe=>{g(Ue=>({...Ue,buildPending:oe(Ue.buildPending)}))},"changeBuildPending"),{backend:x,canOpenPlayer:v,doctor:y,gateway:K,isCurrentGateway:w,status:k}=t,N=k.isFetching||y.isFetching,C=x==="\
ok",R=Xs({backend:x,doctor:y,memory:s,status:k}),B=C?k.data.via_profile??null:null;C&&(tt().ambientStudio=!B&&!!k.data.profile?.is_studio);let M=W(null);(M.current===null||k.data&&!k.isFetching)&&(M.current=
PA(k.data));let I=qA(M.current),S=I.find(oe=>oe.id===c)??I[0],E=S.id;C&&E!==c&&f(oe=>oe.page===c?Ou(E,oe.visit+1):oe);let O=!!k.data?.hardware_enabled,D=C&&(!!y.data||y.isError),z=r.state!=="ready"&&!r.
reconciling,F=R.find(oe=>oe.id==="toolchain"),V=C&&F?.state==="todo",ee=r.state==="ready"&&C,L=Ld({ctx:e,enabled:ee,polling:ee&&V}),pe=L.data?.install?.state??null,Y=!!L.data?.install?.elsewhere,Q=wy(
{ctx:e,installing:L.starting||L.busy,installError:L.updateBlock,confirmInstallIdle:L.confirmIdle,maintain:r.request,running:ee,status:k}),fe=W(Y),ye=L.data?.install?.finished_at??null,ne=ee&&pe==="don\
e"?`${L.data?.install?.run_id??""}@${ye??""}`:null,Z=W(null),X=W({fetching:!1,at:0,answerAt:0});q(()=>{let oe=X.current;y.isFetching&&!oe.fetching?oe.at=Date.now():!y.isFetching&&oe.fetching&&(oe.answerAt=
oe.at),oe.fetching=!!y.isFetching},[y.isFetching]),q(()=>{let oe=fe.current;fe.current=Y,ee&&oe&&!Y&&y.refetch?.()},[Y,ee]),q(()=>{if(!ne||Z.current===ne)return;let oe=Number(ye)*1e3||0,Ue=X.current,$t=Ue.
answerAt||Math.max(y.dataUpdatedAt??0,y.errorUpdatedAt??0),Py=y.isFetching?Ue.at>=oe:!!(y.data||y.isError)&&$t>=oe;Z.current=ne,(!oe||!Py)&&y.refetch?.()},[ne,y.isFetching]),q(()=>{let oe=F&&F.state!==
"done"&&F.state!=="checking",Ue={fast:!!oe,pollDoctor:!!oe&&Y};n($t=>$t.fast===Ue.fast&&$t.pollDoctor===Ue.pollDoctor?$t:Ue)},[F?.state,Y]);let ce=o((oe,Ue=null)=>{if(I.some($t=>$t.id===oe)){f($t=>oe===
$t.page&&Ue===null?$t:Ou(oe,$t.visit+1,Ue));try{e.storage.set("page",oe)}catch{}}},"go"),he=W(ce);he.current=ce,q(()=>Xp((oe,Ue)=>he.current(oe,Ue)),[]),q(()=>{r.state==="arrival"&&he.current("build",
"new")},[r.state]);let xe=o(()=>ny(i,k,w),"refresh"),se=o(()=>{l({hardwareSkipped:!1,hardwareWanted:!0}),T.navigate(cs)},"setUpDevice"),{liveOwner:De,pageLive:ie,frameRef:de,buildFrame:Ee,playerTarget:pt,
gamesProfile:Pe,metadataScope:We,readMetadata:un,retainingEmulator:ft,retainingBuild:Dr,actionsReady:Jt,canUseBackend:Ut,canHandoff:Nn,canMovePlayer:Qe}=ay({backend:x,canOpenPlayer:v,status:k,page:E,buildPlayer:p}),
ot=E==="emulator",[Le,Gt]=P(()=>({id:sy(e),reload:0})),[zt,qr]=P(!1),[nr,_t]=P(null),[rr,or]=P(!1),sr=!!(Le.id&&Le.id!==ht),kt=Jt&&sr,He=ge({queryKey:[j,"gameBuildStatus",Pe,Le.id,We],queryFn:o(oe=>un(
oe,Ue=>Ys(Ue,Le.id)),"queryFn"),enabled:kt,refetchInterval:kt&&ot&&ie?5e3:!1,refetchOnWindowFocus:ot&&ie,retry:!1}),Tt=He.data?.game,Wt=!!(Tt&&"imageVersion"in Tt),Cn=Hs(He.error),Bn=Tt&&!Wt||He.data?.
code==="NO_GAME"&&!He.data.summary,J=E==="games"||E==="build"||ot&&(Cn||Bn),{games:ue,shelf:Re,demo:Be,gameList:_,catalogPick:be,seedPlay:Et}=ey({enabled:Jt,showingGames:E==="games",usingShelf:!!J,gamesProfile:Pe,
metadataScope:We,readMetadata:un,selectedId:Le.id});my({emulator:ft?Le.id:null,inline:Dr?Ee:null,refetchBuild:He.refetch,refetchShelf:ue.refetch,isCurrentGateway:w});let Je=Re.isError?_e(Re.error,"lis\
t your games"):null,Fe=_.find(oe=>oe.id===Le.id),Rn=Array.isArray(ue.data?.unavailable)&&ue.data.unavailable.includes(Le.id),go=ue.data?.ok===!0&&!ue.isFetching&&!ue.isError,ky=He.data?.code==="NO_GAM\
E"&&!He.isFetching&&!He.isError,Ml=sr&&(C||ft)&&ky&&(He.data.summary===!0||go&&!Fe&&!Rn),mi=Ml||Le.id===ht||!Le.id?Be:Tt?{...be??Fe,...Tt}:be??Fe??null,mt=iy({frameRef:ie?de:null,target:pt,profile:Pe,
selection:Le,game:mi,absent:Cn&&go&&!Fe&&!Rn}),Iu=mt?null:He.isError?_e(He.error,"read the game build"):Je;q(()=>{if(Ml){Gt(oe=>({id:null,reload:oe.reload}));try{e.storage.set(Nl,null)}catch{}}},[Ml,Le.
id]),q(()=>{ot&&mt&&qr(!0)},[ot,mt?.id]),q(()=>{ot&&C&&De===null&&Xt("page")},[ot,C,De]),q(()=>()=>kn("page"),[]);let ir=jo({id:mt?.id??null,reload:Le.reload,game:Tt,queryFn:Pi(mt?.id,()=>!!mi&&v()),enabled:(C||
ft)&&zt&&!!mt&&ie,canRequest:Jt&&!!mi,target:pt}),Du=W(null),Ey=Cn&&!ue.isError&&ue.data?.ok===!0?Fe:null,Pl=zo(He.isError?Ey:Tt,ir.data),Ky=!!(ie&&Pl&&nr!==Pl),Tl=C&&!z&&(zt||ot),as=(Tl||ft)&&ie&&mt&&
ir.data?.url&&!ir.isError&&!ir.data.error?`${pt}:${mt.id}:${Le.reload}:${ir.data.url}`:null,hi=!!(Tl||as)&&ie&&ot,qu=Dr||!C&&hi,bo=cr({ctx:e,frameKey:as,frameRef:de,onAnnotate:o(oe=>xa(e,mt,oe,Ut),"on\
Annotate"),visible:hi}),Sy=o(()=>Aa(e,mt,bo.snap,Ut),"ask"),Ol=Wt&&!Cn?He.isError?null:Tt:(Cn||Bn)&&go&&!Rn?Fe:null,Uu=Lh(Ol,Jt&&ot&&ie),Ny=Jt&&ot&&ie&&Ol?.id===mt?.id&&Uu&&!Uu.thumb?Ol?.id:null,Cy=hi&&
bo.frame.ready&&!bo.frame.paused,By=oy({ctx:e,frameKey:as,frameRef:de,gameId:Ny,playing:Cy,snap:bo.snap,canUseBackend:Ut}),Il={ctx:e,page:E,go:ce,refresh:xe,refreshing:N,backend:x,doctor:y,gateway:K,status:k,
viaProfile:B,install:L,pluginUpdate:Q,hardwareOn:O,setUpDevice:se,buildSelection:d,buildPending:u,buildPlayer:p,retainingBuild:Dr,changeBuildPending:A,selectBuild:b,games:Re,gameList:_,libraryError:Je,
gamesChanged:o(()=>{i.invalidateQueries({queryKey:[j,"games"]})},"gamesChanged"),play:o(oe=>{Et(oe),Gt(Ue=>({id:oe,reload:Ue.reload+1}));try{e.storage.set(Nl,oe)}catch{}ce("emulator")},"play"),player:{
game:mt,gameError:Iu,query:ir,focused:bo.focused,rebuilt:Ky,capturesOpen:rr,ask:Sy,fullScreen:o(()=>{Du.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>_t(Pl),"later"),reload:o(
()=>Gt(oe=>({id:mt.id,reload:oe.reload+1})),"reload"),refresh:o(()=>{xe(),Gt(oe=>({id:oe.id,reload:oe.reload+1}))},"refresh"),toggleCaptures:o(()=>or(oe=>!oe),"toggleCaptures")}},Dl=!z&&(C||qu),Gu=C?null:
a(uy,{backend:x,gateway:K,onRefresh:xe,refreshing:N,status:k},"off"),zu={key:pt,actionsReady:Jt,canUseBackend:Ut},Ry=Dl?a(wr.Provider,{value:zu,children:a(fy,{page:S,shell:Il},E)},"page"):z?a(Vd,{flow:r},
"first-run"):Gu,gi=z?"cs-fr-pad":Dl?S.pad??null:null,ql=C&&D&&!z?R.find(oe=>!oe.hardware&&!oe.complete):null,My=Dl&&S.OverPlayer?a(wr.Provider,{value:zu,children:a(S.OverPlayer,{shell:Il})},"over"):null,
Wu=Tl||as?ie?a(yr,{ctx:e,frameKey:as,frameRef:de,game:mt,gameError:Iu,onLoad:By,player:ir,ready:bo.frame.ready,stageRef:Du,visible:hi,over:My},"player"):ot?a(Wo,{onBring:o(()=>Xt("page"),"onBring"),where:"\
Playing beside the chat"},"player"):null:null;return a(Yu,{className:"h-full",style:{height:"100%"},children:h("div",{className:"cs-page","data-page":E,"data-first-run-handoff":r.arrived||void 0,inert:r.
reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${di.hermes}")`,"--cs-cart":`url("${di.cart}")`,"--cs-fly-body":`url("${di.chromBody}")`,"--cs-fly-wing":`url("${di.
chromWing}")`},children:[a(ll,{},"style"),!z&&a(hy,{update:Q},"update-card"),!z&&a(gy,{update:Q},"update-dialog"),z?null:a(dy,{nav:{page:E,playing:!!(Wu&&mt&&ir.data?.url)},onGo:ce,onRefresh:xe,pages:I,
update:Q,viaProfile:B},"nav"),h("div",{className:gi?`cs-pad ${gi}`:"cs-pad",children:[a(py,{},"background"),ql?h("div",{className:"cs-repair",role:"status",children:[a(G,{name:"warning",size:14}),a("s\
pan",{children:`${Hd[ql.id]} needs attention: ${ql.title.toLowerCase()} again to keep building games.`}),a(U,{onClick:o(()=>T.navigate(cs),"onClick"),size:"sm",variant:"outline",children:"Repair"})]},
"repair"):null,Ry,z?null:Wu,!z&&gi&&Nn&&mi&&S.BelowPlayer?a(S.BelowPlayer,{shell:Il,canMovePlayer:Qe},"side"):null,!z&&qu?Gu:null,gi?null:a(oh,{ctx:e},"foot")]},"pad")]})})}o($E,"StudioContents");var NX={id:j,name:"hermretro",register(e){Vp(e),UA(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(XA,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Lu,data:{
path:yo},render:o(()=>a(vy,{ctx:e}),"render")},{id:"nav",area:Qu,order:60,data:{codicon:"game",label:"HermRetro",path:yo}},{id:"open",area:Fu,data:{id:`${j}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>T.navigate(yo),"run")}}])}};export{NX as default};
