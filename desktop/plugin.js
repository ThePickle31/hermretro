/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 88f1e771b16cee91580135f1a6b531d53860fc018de5c6fbcacbc939262cb3f2
 * body: sha256 414fdcf38b147b30a6a341be93f527f0fb3630616250101ef140f199fead61b2
 */
var b1=Object.defineProperty;var o=(e,t)=>b1(e,"name",{value:t,configurable:!0});import{atom as he,Button as L,Codicon as j,CopyButton as oa,Dialog as _t,DialogContent as It,DialogFooter as Dt,DialogHeader as bt,DialogTitle as xt,host as I,Input as sa,ListRow as Hu,MessageTextContent as zs,
PALETTE_AREA as Yu,randomUuid as ro,ROUTES_AREA as Qu,SandboxedFrame as Vu,ScrollArea as Ju,SegmentedControl as Xu,SIDEBAR_NAV_AREA as Zu,Tip as yt,useQuery as we,useQueryClient as Re,useTheme as em,useValue as Z}from"@hermes/plugin-sdk";
import{createContext as Ht,memo as yr,useCallback as be,useContext as ze,useEffect as O,useId as Oo,useLayoutEffect as ue,useMemo as le,useRef as G,useState as B,useSyncExternalStore as tm}from"react";
import{jsx as a,jsxs as f}from"react/jsx-runtime";var U="hermretro",Go="/hermretro",kt="demo",ia={id:kt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ke="hermretro",nm=`hermes plugins enable ${U}`,Fo=`/settings?tab=plugins&agent=${U}&profi\
le=${ke}`,aa="/settings?tab=providers",Lo=`/capabilities?tab=plugins&plugin=${U}`,oe="HermRetro";var me=Object.freeze({asset:`plugin.${U}.asset`,asset_info:`plugin.${U}.asset_info`,asset_restore:`plugin.${U}.asset_restore`,assets:`plugin.${U}.assets`,benchmark:`plugin.${U}.benchmark`,benchmark_batch_delete:`\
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
aude_sign_in`,studio_profile:`plugin.${U}.studio_profile`}),rm=me.asset,om=me.asset_info,la=me.asset_restore,sm=me.assets,im=me.benchmark,am=me.benchmark_batch_delete,lm=me.benchmark_compare,cm=me.benchmark_cover,
dm=me.benchmark_export,pm=me.benchmark_keep,um=me.benchmark_lineup_delete,mm=me.benchmark_lineup_save,fm=me.benchmark_play,hm=me.benchmark_prompt_delete,gm=me.benchmark_prompt_save,bm=me.benchmark_rate,
xm=me.benchmark_run,ca=me.benchmark_run_start,ym=me.benchmark_run_stop,wm=me.benchmark_runs,vm=me.benchmark_setup_save,Am=me.benchmark_timeline,Zc=me.benchmark_transcript,km=me.build,Sm=me.build_restore,
Em=me.builds,Km=me.capture_image,Nm=me.captures,Cm=me.device_install,Us=me.doctor,Wn=me.first_run,Bm=me.game_build_status,$s=me.game_delete,Rm=me.game_go_back,Mm=me.game_image,Tm=me.game_inspect,Pm=me.
game_install,_m=me.game_jobs,Im=me.game_thumb,ed=me.game_update,Dm=me.game_updates,Om=me.games,qn=me.install,Gm=me.page_art,Hn=me.player,Fm=me.plugin_setting,da=me.presentations,Lm=me.releases,Ws=me.remove_tools,
jm=me.reset,td=me.reset_plan,zm=me.skins_folder,St=me.status,Um=me.studio_claude_sign_in,pa=me.studio_profile;var oo,x1=0,ua,wt=he(0),jo=new Map,Yn=new Map;function $m(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o($m,"newDiscovery");function zo(){try{return I.state.
profile?.get?.()??null}catch{return null}}o(zo,"activeProfile");var Uo=o(()=>I.activeConnectionId?.()??I.state.connectionId?.get()??null,"ambientConnection");function Me(){let e=Uo(),t=zo();if(oo?.connectionId!==
e||oo?.profile!==t){let n=oo,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?jo.set(n.key,s):jo.delete(n.key)}oo={connectionId:e,profile:t,
key:r,id:++x1,stamp:Symbol(),discovery:$m(jo.get(r))},n&&ua?.(n)}return oo}o(Me,"routingVisit");var ha={get:Me,listen(e){let t=I.state.connectionId?.listen?.(e),n=I.state.profile?.listen?.(e);return()=>{
t?.(),n?.()}}};function Wm(e,t){ua=t;let n=I.state.connectionId?.listen?.(Me),r=I.state.profile?.listen?.(Me);e.onDispose?.(()=>{n?.(),r?.();let s=oo;oo=void 0,ua=void 0,jo.clear();for(let{pending:i}of Yn.
values())for(let l of i)l();Yn.clear(),s&&t(s)})}o(Wm,"watchRouting");var at=o(()=>Me().discovery,"currentRouting");function qm({owner:e=Me(),rescan:t=!1}={}){if(e!==Me())return null;let{ambientStudio:n,
scannedAt:r}=e.discovery;return e.discovery=$m(null,t?0:r,n),ua?.(e),e.discovery}o(qm,"forgetRoute");var nd=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),ma=o((e,t)=>nd(t?.connectionId??e.connectionId,
qe(t)??e.profile),"targetRouteKey"),fa=o((e,t)=>(Yn.get(e)?.deletedAt??0)>t,"deletedAfter"),An=o((e,t,n=0)=>!fa(ma(e,t),n),"routeStillPresent");async function rd(e,t,n={},r,s=wt.get()){let i=ma(e,t),l=o(
()=>!fa(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Yn.get(i)??{deletedAt:0,pending:new Set};Yn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.add(p);let u;
try{let h=t?I.requestProfile(t,St,n,r):I.request(St,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Yn.get(i)===c&&Yn.delete(i)}return{
data:u,stillPresent:l,revision:s}}o(rd,"readRouteStatus");function Hm(e,t){let n=Me(),r=nd(t?.connectionId??e.connectionId,qe(t)??ke),s=Yn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=wt.get()+1,
Yn.set(r,s);let i=o((c,d)=>c?.route&&nd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of jo)i(d)&&jo.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=
0;for(let c of s.pending)c();wt.set(s.deletedAt)}o(Hm,"forgetDeletedStudio");var vn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. \
Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Ym(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,wt.set(wt.get()+1))}o(Ym,"setAmbientStudio");function lt(){let{selection:e,
ambientStudio:t}=at();return e?.profile===ke?e:t||zo()===ke?{route:null,profile:null}:null}o(lt,"studioTarget");var Qm=3e4;function qe(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}
o(qe,"routeProfile");async function y1(e,t){if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return[];let n=await I.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(
s=>+(qe(s)===ke)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(y1,"profileRoutes");async function*Vm(e,t,n){let r=wt.get(),s=new Set;for(;t();){
let i=wt.get(),l=await y1(e,t),c=n?l.filter(d=>qe(d)===ke):l.filter(d=>(d?.profile??qe(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;
let p=ma(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await rd(e,d,{},void 0,r),m=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&m&&(yield{data:u,route:d,profile:qe(d),
stillPresent:h,revision:r})}catch{}if(n&&!fa(p,r))return}}if(!c.some(d=>fa(ma(e,d),i)))return}}o(Vm,"probeRoutes");async function od(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=od(e),"resume")}}o(od,"nextCandidate");function Jm(e,t){return od(Vm(e,t,!1))}o(Jm,"findRoute");function Xm(e,t){return od(Vm(e,t,!0))}o(Xm,"readStudioRoute");var xa=Ht(()=>!0);function pe(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(pe,"describeRequestError");var Zm=he(
null);function tf(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:zo(),connectionId:Uo()}}o(tf,"backendTarget");async function sd(e,t,n,r,s=null,i=null){let l=tf(
s,i);return t===St?{...await rd(e,s,n,r),profile:i,target:l}:{data:s?await I.requestProfile(s,t,n,r):await I.request(t,n,r),profile:i,target:l}}o(sd,"requestBackend");function Ot(e,t={},n){let r=Me(),
s=r.discovery;return nf(r,s,()=>at()===s,e,t,n)}o(Ot,"callBackend");function ef(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(ef,"keepFallbackProbe");async function w1(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Qm)return;t.scannedAt=Date.now(),ef(t,Jm(e,()=>at()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
ef(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(w1,"discoverFallback");async function nf(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
ke)try{return await sd(e,r,s,i,l.route,l.profile)}catch(d){if(!pe(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await sd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===St&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!pe(d).notLoaded||!n()||!t.selection?.route&&(await w1(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await sd(e,r,s,i,p.route,p.profile)}catch(u){throw pe(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(nf,"callDiscoveredBackend");async function v1(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await nf(e,t,n,St,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==ke){
let p=t.adoption??={first:Xm(e,()=>at()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==ke&&(t.scan=null,t.selection={route:u.route,profile:ke}),t.selection.route===u.route))return{data:{...u.data,via_profile:ke,doctorTarget:tf(u.
route,ke)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(v1,"fetchStatus");var kn=[U,"status"],
so=[U,"doctor"],ga;function id(e,t){return!t?.doctorTarget||An(e,t.doctorTarget.route,t.routeRevision)}o(id,"statusTargetPresent");function ad(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&
t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(ad,"statusMatchesSelection");function rf(e){
Wm(e,n=>{ga?.cancelQueries({queryKey:kn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})});let t=wt.listen(()=>{ga?.invalidateQueries({queryKey:kn,predicate:o(({queryKey:n,
state:r})=>!id({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})});e.onDispose?.(()=>{t(),ga=void 0})}o(rf,"startBackend");function ba({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(ba,"cancelQuery");async function A1(e,t,n){let r=Me();if(r.profile!==t||r.connectionId!==n)return ba(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>at()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await v1(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(A1,"fetchStatusForQuery");async function qs(e,t,n){
if(!t())return ba(e),null;try{let r=await n();return t()?r:null}finally{t()||ba(e)}}o(qs,"fetchWhileCurrent");async function k1(e,t){if(e?.route)return I.requestProfile(e.route,Us,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return qs(t,()=>e.profile===zo()&&e.connectionId===Uo(),()=>I.request(Us,{},6e4))}o(k1,"fetchDoctor");function ld(e,t=zo()){let n=e?.doctorTarget;return{queryKey:[
...so,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>k1(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(ld,"doctorQueryOptions");function S1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:kn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(S1,"lastStatu\
s");function of({fast:e,pollDoctor:t,enabled:n=!0}){let r=Re();O(()=>{ga=r},[r]);let s=Z(I.state.gateway);Z(I.state.connectionId??Zm),Z(I.state.profile??Zm),Z(wt);let i=Me(),{connectionId:l,profile:c}=i,
d=Z(I.state.focusedSessionId),p=s==="open",u=o(()=>i===Me(),"isCurrentGateway"),h=[...kn,d??null,c,l],m=we({queryKey:h,queryFn:o(E=>A1(E,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,
placeholderData:o(()=>S1(r,c,l),"placeholderData"),retry:!1}),g=m.data,b=!!g?.ok,y=g?.doctorTarget,x=o(()=>u()&&n&&p&&b&&!m.isError&&id(i,g)&&(!y||ad(i,y)&&(g.routeVisit===i.stamp||!!y.route)),"canOpe\
nPlayer"),A=!!(y&&id(i,g)&&(y.route||y.connectionId===l&&y.profile===c)),w=we({...ld(m.data,c),enabled:n&&p&&b&&!m.isError&&A,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),v="\
checking";return p?m.isError?v=pe(m.error).notLoaded?"unavailable":"failed":m.data&&!m.data.ok?v="error":b&&(v="ok"):v="offline",{backend:v,canOpenPlayer:x,connected:p,doctor:w,gateway:s,isCurrentGateway:u,
status:m,statusKey:h}}o(of,"useBackend");async function ct(e,t={},n){let r=at().selection?.route;return r?I.requestProfile(r,e,t,n):I.request(e,t,n)}o(ct,"callStudio");function ya(e,t){let n=Me();return r=>n!==
Me()||!t()?(ba(r),null):ct(Hn,{id:e},3e4)}o(ya,"studioPlayerRequest");async function cd(e=ct,{catalog:t=!1}={}){let n=await e(Om,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(cd,"readGamesShelf");async function De(e,t={},n){let r=lt();if(!r)throw new vn;return r.route?I.requestProfile(r.route,
e,t,n):I.request(e,t,n)}o(De,"callStudioOnly");function He(e,t){let{message:n,notLoaded:r}=pe(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unk\
nown error"}o(He,"studioError");function Ue(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(Ue,"stored");function Ke(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Ke,"remember");function E1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(E1,"createEv\
ents");var Hs=E1(),$o=o((e,t)=>Hs.on(e,t),"on"),Qn=o((e,t)=>Hs.emit(e,t),"emit");var Ys=null;function sf(e){return Ys=e,()=>{Ys===e&&(Ys=null)}}o(sf,"lendGo");async function pd(e,t){try{return await I.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(pd,"insertText");
async function K1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await pd(t,n))return!0}return!1}o(K1,"insertWhenMount\
ed");function wa(e,t){return{target:{profile:e?ke:null,chatRoute:e},canUseBackend:t}}o(wa,"studioChat");var dd=o(()=>I.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function ud(e,t,{
fresh:n=!1,target:r=lt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);I.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await pd(null,t)){dd();return}if(!s())return;
let c=I.state.focusedSessionId.get();if(c&&await pd(c,t)){dd();return}}if(!s())return;if(typeof I.newChat=="function")try{if(await(i?I.newChat(r.chatRoute??i):I.newChat()),await K1(e,"new",t,s)){dd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);I.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(ud,"sendPromptToChat");var Et=o(e=>!!e&&e.id!==kt&&e.source!==!0,"chatless");function Sn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
kt)return n?ud(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Et(t)){if(n&&Qn("games.chatPromptRequested",{game:t,prompt:n}),Ys){Ys("build",t.id);return}Ke(e,"page","build")&&Ke(e,"buildSelected",t.id),I.
navigate(Go)}}}o(Sn,"openGameChat");var af=`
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
`;var lf=`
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
`;var cf=`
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
`;var df=`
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
`;var md={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},X="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ye="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var pf="96px",uf=`
/* --cs-at-ground comes from the platformer background */
.cs-b-attract > .cs-b-shelf, .cs-b-attract > .cs-b-shelf-probe { position: absolute; }
.cs-b-shelf-probe { height: 0; width: 0; }
.cs-b-attract { --cs-b-cap: 38px; }
/* the cartridges' bottoms on the ground's top; their captions hang below it, over the ground, at a fixed height */
.cs-b-shelf { align-items: flex-end; bottom: calc(var(--cs-at-ground, ${pf}) - var(--cs-b-cap)); display: flex; gap: 26px; left: 50%; pointer-events: none; transform: translateX(-50%); }
.cs-b-attract:has(> .cs-b-shelf) .cs-b-new { padding-bottom: calc(var(--cs-at-ground, ${pf}) + 140px); }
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
`;function va(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(va,"backgroundOf");var N1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,C1=/^#[0-9a-f]{6}$/i;var wr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Qs=o(e=>typeof e=="string"&&e.length<=4e6&&N1.test(e)?e:"","cleanImage"),mf=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&C1.test(t)):null,"cleanColors");function ff(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[wr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:wr(
n,600)]))}o(ff,"cleanMetadata");function B1(e,t){let n=mf(e?.colors),r=mf(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:wr(e?.id,200),name:wr(e?.name,120),role:wr(e?.role,40),
metadata:ff(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Qs(e?.image)}}o(B1,"cleanMark");var fd=o(e=>Array.isArray(e)?e.slice(0,20).map(B1).filter(t=>t.id):[],"cleanMarks");function hf(e){
return{target:{name:wr(e?.target?.name,120),role:wr(e?.target?.role,40),metadata:ff(e?.target?.metadata)},note:wr(e?.note,2e3),image:Qs(e?.image)}}o(hf,"cleanNote");var jt=he(null),Aa=new Set,Vs=new Map;function ka(e,t=()=>{}){let n=[...Aa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(ka,"afterSaves");var Yt=o((e,t=()=>{})=>{if(jt.get()!==e&&!Vs.has(e)){let n=o(s=>()=>{Vs.delete(e),s()},
"settled"),r=ka(n(()=>jt.set(e)),n(t));r&&Vs.set(e,r)}},"claimLive"),En=o(e=>{Vs.get(e)?.(),Vs.delete(e),jt.get()===e&&jt.set(null)},"releaseLive"),Wo=o((e,t)=>jt.get()===e?ka(t):t(),"leaveLive");var et=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Qt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks-taken",FLUSHED:"\
flushed"}),D2=Object.freeze(["full","screen","device"]),O2=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),hd=160,gf=144,bf=850/1440,xf=.621177;var M1=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","W","a","A","s","S","d","D","z","Z","x","X","Enter","p","P"]),T1="input, textarea, select, [contenteditable]",P1="button, a[href], [r\
ole=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",_1="[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",yf=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,
recording:!1}),I1=2500;function D1(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||"#3d7bff",background:va(e.parentElement,getComputedStyle).css,ink:t.color}}o(D1,
"appColours");function O1({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cgv-background:${t}!important;--cgv-ink:${n}!important}`}o(O1,"themeCss");function gd(e){
let t=e.target;return!M1.has(e.key)||e.metaKey||e.ctrlKey||e.altKey||t?.closest?.(T1)?!1:e.key==="Enter"?!t?.closest?.(P1):!e.key.startsWith("Arrow")||!t?.closest?.(_1)}o(gd,"forwardsGameKey");function vr({
ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=B(!1),[d,p]=B(yf),[u,h]=B([]),m=G(new Map),g=G(0),b=G({}),y=G(!s),x=G(!1),A=G(new Map);b.current={frameKey:i,onAnnotate:r,
visible:n};let w=be(T=>{try{t.current?.contentWindow?.postMessage(T,"*")}catch{}},[]),v=be((T,_={})=>w({cs:"cmd",..._,type:T}),[]),E=be(()=>v(b.current.visible?et.RELEASE:et.HOLD),[]),K=G(""),N=be(T=>{
let _=t.current?O1(D1(t.current)):"";_&&!(T&&_===K.current)&&(K.current=_,v(et.THEME,{css:_}))},[]),C=be(()=>{for(let{key:T,code:_}of A.current.values())v(et.KEY,{key:T,code:_,down:!1});A.current.clear()},
[]),P=be(()=>{p(yf),h([]),A.current.clear(),x.current=!1;for(let T of m.current.values())T();m.current.clear()},[]);O(P,[i,P]),O(()=>{if(!s)return;let T=o(_=>{y.current=!!(s.current&&_.target&&s.current.
contains(_.target)),y.current||C()},"arm");return window.addEventListener("pointerdown",T,!0),window.addEventListener("focusin",T,!0),()=>{window.removeEventListener("pointerdown",T,!0),window.removeEventListener(
"focusin",T,!0)}},[]);let k=be((T,_,F=I1)=>new Promise(D=>{let Y=++g.current;m.current.set(Y,(z=_)=>D(z)),v(T,{id:Y}),e.setTimeout(()=>{m.current.has(Y)&&(m.current.delete(Y),D(_))},F)}),[]);O(()=>{let T=o(
(D,Y)=>{let z=m.current.get(D);z&&(m.current.delete(D),z(Y))},"answer"),_={[Qt.LISTENING]:D=>{P(),x.current=D.saves===!0,E(),N(!1)},[Qt.FOCUS]:D=>c(!!D.value),[Qt.SNAP]:D=>T(D.id,Qs(D.url)),[Qt.STATE]:D=>{
N(!1),p({key:b.current.frameKey,ready:!0,paused:!!D.paused,muted:!!D.muted,annotating:!!D.annotating,recording:!!D.recording})},[Qt.MARKS]:D=>h(fd(D.marks)),[Qt.TAKEN]:D=>T(D.id,{image:Qs(D.image),marks:fd(
D.marks)}),[Qt.FLUSHED]:D=>T(D.id,D.kept===!0),[Qt.NOTE]:D=>{b.current.onAnnotate?.(hf(D))},[Qt.LOG]:D=>D.level==="error"&&console.warn("[Chromatic player]",String(D.text??"").slice(0,500))},F=o(D=>{let Y=t.
current,z=D.data;Y&&D.source===Y.contentWindow&&z&&typeof z=="object"&&_[z.cs]?.(z)},"onMessage");return window.addEventListener("message",F),()=>window.removeEventListener("message",F)},[]),O(()=>{if(!n)
return;let T=o(_=>{let F=_.type==="keydown",D=_.code||_.key,Y=A.current.get(D);if(!F&&Y){A.current.delete(D),v(et.KEY,{...Y,down:!1});return}!t.current||!y.current||!gd(_)||(_.preventDefault(),_.repeat||
(F&&A.current.set(D,{key:_.key,code:_.code}),v(et.KEY,{key:_.key,code:_.code,down:F})))},"forward");return window.addEventListener("keydown",T),window.addEventListener("keyup",T),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",T),window.removeEventListener("blur",C),C()}},[n]),O(()=>{if(typeof MutationObserver!="function")return;let T=new MutationObserver(
()=>N(!0));return T.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>T.disconnect()},[]),O(E,[n,i]),O(()=>{let T=o(()=>x.current?
{kept:k(et.FLUSH,!1),resume:o(()=>v(et.RESUME),"resume")}:null,"save");return Aa.add(T),()=>Aa.delete(T)},[]);let S=be(T=>v(et.PRESS,{action:T}),[]),M=be(()=>k(et.SNAP,""),[]),R=be(()=>k(et.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:S},marks:u,snap:M,send:v,press:S,takeMarks:R}}o(vr,"usePlayerBridge");var bd=he(!1);function Kt(){return!!bd.get()}o(Kt,"isUpdating");function Sa(){return!!Z(bd)}o(Sa,"useUpdating");function sn(e){bd.set(!!e)}o(sn,"setUpdating");var an="hermretro is updating. You can st\
art again in a moment.";var Ar=o(e=>e.key??e.path,"attachmentKey");function xd(e,t){let n=new Set(e.map(Ar));return[...e,...t.filter(r=>!n.has(Ar(r)))]}o(xd,"mergeAttachments");var wf=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var Js="chromatic_present_game",io="chromatic_rom_build",vf=new Set([io,"chromatic_web_preview"]),Ea="chromatic_build_report",kr="delegate_task";var Ka=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],wd="async_delegation_complete",G1=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Fe=o(e=>typeof e=="string"?e:"","text"),ln=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Vn=o((e,t=220)=>{let n=Fe(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Xs(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Xs,"helperStatus");var kf=o(e=>e.status!=="working","settled");function F1(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(F1,"withTail");
function L1(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(L1,"activityOf");function Sf(e={},t,n=Date.now()){let r=t.payload??{},s=Fe(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&kf(i))return e;let c=t.type==="subagent.complete",d=c?Xs(Fe(r.status),!0):
"working",p=t.type==="subagent.tool"&&Fe(r.tool_name)?{name:r.tool_name,text:Vn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Vn(r.text)?{text:Vn(r.
text)}:null,h=ln(r.duration_seconds),m={id:s,parentId:Fe(r.parent_id)||i?.parentId||null,depth:ln(r.depth)??i?.depth??1,goal:Fe(r.goal)||i?.goal||"",model:Fe(r.model)||i?.model||null,delegationId:Fe(r.
delegation_id)||i?.delegationId||null,childSession:Fe(r.child_session_id)||i?.childSession||null,taskIndex:ln(r.task_index)??i?.taskIndex??0,taskCount:ln(r.task_count)??i?.taskCount??1,status:d,activity:L1(
i?.activity??null,t.type,p,u),tail:p?F1(i?.tail??[],p):i?.tail??[],summary:c&&Vn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:m},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}o(Sf,"reduceHelpers");function Ef(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Fe(s?.subagent_id),l=r[i];
if(!i||l&&kf(l))continue;let c=Xs(Fe(s.status)),d=ln(s.started_at),p=Fe(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Fe(s.parent_id)||l?.parentId||null,depth:ln(s.depth)??l?.depth??1,goal:Fe(s.goal)||l?.goal||"",model:Fe(s.model)||l?.model||null,delegationId:Fe(s.delegation_id)||l?.delegationId||null,childSession:Fe(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Ef,"rosterHelpers");function Af(e,t){return{
index:ln(e.task_index)??t,status:Xs(Fe(e.status)||(e.error?"failed":"completed"),!0),summary:Vn(e.summary||e.error,400)||null,duration:ln(e.duration_seconds),subagentId:Fe(e.subagent_id)||null,model:Fe(
e.model)||null}}o(Af,"outcomeOf");var yd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Kf(e){if(!e||typeof e!="object")return null;let t=yd(e.results),n=Fe(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Vn(d,400)):[],s=yd(e.refused).map(Af),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Fe(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:yd(e.units).
map(d=>({delegationId:Fe(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>ln(p)!=null):[]})),results:t.map(Af)}}o(Kf,"delegationOf");var j1={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},z1=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,U1=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function $1(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o($1,"metadataOf");function W1(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(U1)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Xs(l[2],!0),summary:Vn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Xs(t,!0),summary:Vn(
r,400)||null,duration:s?Number(s):null}]:[]}o(W1,"noticeTasks");function Na(e){return e?.display_kind?e.display_kind===wd:G1.test(Fe(e?.text??e?.content))}o(Na,"isHelperNotice");function Ca(e,t=Fe(e?.
text)||Fe(e?.content)){let n=$1(e),r=Fe(e?.display_text)||Fe(n.display_text),s=z1.exec(r.trim()),i=W1(t),l=ln(n.task_count)??(i.length||1),d=(ln(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?j1[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Fe(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Vn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Ca,"helperNotice");function Ba(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Ba,"noticesOf");function Ra(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Ra,"noticedTask");var q1=new Set(["added","changed","removed"]),H1=new Set(["passed","failed","not run","blocked","needs review"]),Y1=100,Q1=9,V1=160,Kn=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Zs=o((e,t,n)=>Array.isArray(e)?e.map(r=>Kn(r,n)).filter(Boolean).slice(0,t):[],"lines");function vd(e,t,n=null){let r=Kn(e,V1);return r?{reason:r,notVerified:Zs(t,8,300),notCurrent:Kn(n,300)}:null}
o(vd,"normalizeUnfinished");function Ad(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(Ad,"mergeUnfinished");function kd(e){if(!e||typeof e!="object")return null;let t=Kn(e.title,60),n=Kn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Kn(s?.id,Q1),text:Kn(s?.text,100),result:H1.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,Y1);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:q1.has(s?.kind)?s.kind:"changed",text:Kn(s?.text,140),asset:Kn(s?.asset,4096)})).filter(s=>s.text).slice(0,8),tested:Zs(e.tested,6,100),untested:Zs(e.untested,6,100),checks:r,difficulty:Kn(e.difficulty,
240),notes:Zs(e.notes,3,200),suggestions:Zs(e.suggestions,4,60),unfinished:vd(e.unfinished,e.notVerified)}}o(kd,"normalizeReport");var ei=o(e=>`${e.id} · ${e.text}`,"checkLine");function Nf(e){let t=e?.
checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(ei)],failed:t.filter(r=>r.result==="failed").map(ei),untested:[...e?.untested??[],...t.
filter(r=>!n.has(r.result)).map(r=>`${ei(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Nf,"reportLines");var qo=o((e,t)=>String(e??"")===Ea?kd(t):null,"reportOf");function cn(e){if(e&&typeof e=="object")return e._multimodal?cn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(cn,"toolResultObject");function Bf(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Bf,"toolBuildRef");function Rf(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Rf,"jsonValue");function Cf(e){let t=Rf(e);return t&&typeof t=="object"?t:null}o(Cf,"callArgs");function Vt(e,t,n){let r=Cf(n);if(t==="to\
ol_call"){let s=Rf(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Cf(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(Vt,"unwrapCalls");function Ma(e){let t=cn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Ma,"toolFailed");function J1(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(J1,
"engineError");var X1=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],Z1=16;function ao(e){
if(!e||typeof e!="object")return null;let t={};for(let n of X1){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,Z1).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(ao,"stepArgs");function Ta(e,t,n=!0){let r=cn(t),s=n&&e===io?Bf(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Ea&&i.ok===!0?kd(i.report):null,
u=String(e??"")===Js&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===kr?Kf(i):null;return{error:(c(i.error)??J1(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?vd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}o(Ta,"stepInfo");function Jn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Jn,"withInfo");var _a=he(null),Ho=he({});function Mf({gameId:e,...t}){Ho.set({...Ho.get(),[e]:t})}o(Mf,"notePresented");var Sd=o(()=>_a.get(),"buildShowing"),Sr=he({});function Yo(e,t){let n=Sr.get();Sr.set({...n,[e]:{
seq:(n[e]?.seq??0)+1,text:t}})}o(Yo,"injectBuildDraft");var Ne=he({}),Ia=o(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Er=he(new Set),Jt=new Map,ti=o(e=>Jt.
has(e),"isBuildSession"),Pa=new Map,Tf=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating",
"tool.start","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...Ka],Qo=he(null),Da=o((e,{key:t,id:n,
origin:r})=>Qo.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Oa=o(()=>Qo.set(null),"closeHelperPanel"),Pf=o(()=>typeof ro=="function"?ro():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.
random().toString(16).slice(2)}`,"newId");async function Ed(){let e=lt()?.route;if(!e||typeof I.retainProfile!="function")return;let t=`${e.connectionId??""}:${qe(e)??"default"}`;if(!Pa.has(t))try{Pa.
set(t,await I.retainProfile(e,{spawnPriority:"foreground"}))}catch(n){console.warn("[hermretro] could not keep the studio profile connection open:",pe(n).message)}}o(Ed,"retainChatRoute");function _f(){
for(let e of Pa.values())try{e?.()}catch{}Pa.clear()}o(_f,"releaseRetainedChatRoutes");async function $e(e,t={},n){let r=lt();if(!r)throw new vn;let{route:s}=r;return s?I.requestProfile(s,e,t,n,{spawnPriority:"\
foreground"}):I.request(e,t,n)}o($e,"chatRequest");function If(e=[]){let t=new Set(e);for(let[n,r]of Jt)t.has(r)&&Jt.delete(n);for(let n of t)Ne.get()[n]&&Se(n,r=>({...r,runtime:null,opening:!1,busy:!1,
missing:!0,deleted:!0}))}o(If,"forgetDeletedChats");function Se(e,t){let n=Ne.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},s=t(r);s!==r&&Ne.set({...n,[e]:s})}o(Se,"patchChat");var Kd=new Set(["openai-codex","openai-api"]),Vo=o((e,t)=>Kd.has(e)&&t?.fast===!0,"hasFastMode"),Ga=o((e,t)=>({model:t.model,provider:t.provider,...e&&!Vo(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e"),Df=new Map;async function Fa(e,t){let n=Ne.get()[e];return n?.runtime?(Se(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Xn(e)):{ok:!1}}o(Fa,"pickBuildModel");async function Xn(e,{
confirmed:t=!1}={}){let n=Ne.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Se(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await $e("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Se(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Se(e,c=>Jn(c,{model:r.model,provider:r.provider}))}r.effort&&(await $e("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),Se(e,l=>Jn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await $e("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),Se(e,l=>Jn(l,{fast:s}))),Se(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Ne.get()[e];return i?.heldPick&&!i.busy&&Xn(e),{ok:!0}}catch(s){
let{message:i}=pe(s);return Df.set(e,Date.now()),Se(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),I.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(Xn,"applyB\
uildPick");async function Of(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ne.get()[e];if((Df.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await Xn(e)}return{ok:!0}}o(Of,"settleBuildPick");function Gf(e){Se(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Gf,"cancelBuildPick");var eA=200;function tA(e){let t=Ba(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===kr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Ra(t,
s,i)))}))}o(tA,"helpersMayRun");async function Ff(e){let t=Ne.get()[e];if(!(!t?.runtime||!tA(t.items??[])))try{let n=await $e("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Se(e,
r=>({...r,helpers:Ef(r.helpers,n.subagents)}))}catch{}}o(Ff,"refreshHelpers");async function La(e,t){let n=Ne.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>$e("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>pe(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&I.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(La,"stopHelpers");async function Lf(e,t,n=null){let r=Ne.get()[e]?.runtime;return r?$e("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:eA,...n?{cursor:n}:{}}):
null}o(Lf,"readHelperTranscript");var nA=new Set(["signature","projection","data","type"]);function Nd(e,t){if(Array.isArray(e))e.forEach(n=>Nd(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))nA.has(n)||Nd(r,t)}}o(Nd,"nestedReasoning");function rA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),Nd(s,r);return n.join(`

`)}o(rA,"detailsText");function jf(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(jf,"displayRows");function zf(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??rA(n?.reasoning_details)}o(zf,"storedThough\
t");function Cd(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(Cd,"settledThoughts");function Uf(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Uf,"thoughtBeforeWords");function oA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(oA,"messageText");function sA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(sA,"matchingStep");function Zn(e,t=!1,n=null,r=!1,s=!1){let i=[],l=jf(n),c=new Map,d=!1,p=null,u=0,h=0,m=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=o((x,A,w,v,E)=>{let K={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:ao(x.args),report:qo(x.name,x.args),state:x.name===io?"unknown":"done",startedAt:A},N=i[i.length-1];return r&&Object.assign(K,{sent:x.args,call:`${v}:${w}`,member:E}),N?.kind==="to\
ols"?N.tools.push(K):i.push({kind:"tools",tools:[K]}),K},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let A=oA(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,v=w===null?null:w*1e3;if(x.role==="user"){if(!A.trim())continue;if(Na({...x,text:A})){let K=Ca(x,A);b(),i.push({kind:"user",text:K.title,at:v,notice:K});continue}let E=x.display_kind===
"steer";E||b(),i.push({kind:"user",text:A,at:v,followup:E})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:v,took:v&&m?(v-m)/1e3:null});let E=zf(x,l);E&&i.push({kind:"thought",
open:!1,held:!0,text:E,at:v}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:v});for(let K of Array.isArray(x.tool_calls)?x.tool_calls:[]){let N=K?.id??null,C=K?.function?.name??K?.name,P=g?.get(
N)??0,k=Vt(N,C,K?.function?.arguments??K?.args).map((S,M)=>y(S,v,N,P,M));g?.set(N,P+1),N&&c.set(N,{name:C,steps:k,finished:new Set})}}else if(x.role==="tool"){d=!0;let E=x.tool_call_id??null,K=x.name??
x.tool_name,N=c.get(E),C=Vt(E,K,x.args),P=A||x.content,k=cn(P),S=Ma({result:k}),M=C.length===1&&(!N||N.steps.length===1),R=N?.name==="tool_call"&&C.length===1&&["tool_call","tool"].includes(C[0].name),
T;R&&(M||S)?T=N.steps.filter(_=>!N.finished.has(_)):T=C.map((_,F)=>{let D=sA(N,_,F,C.length)??y(_,v,E,(g?.get(E)??0)-1);return D.args=D.args??ao(_.args),r&&(D.sent=D.sent??_.args),D});for(let _ of T)_.
finishedAt=v,v&&_.startedAt&&(_.duration=Math.max(0,(v-_.startedAt)/1e3)),M&&typeof E=="string"&&w!==null&&(_.resultCall={id:E,timestamp:w}),P&&(r&&(_.returned=P),_.info=Ta(_.name,P,M)??_.info,S?_.state=
"failed":_.state==="unknown"&&(_.info?.buildRef||k?.ok===!0||k?.structuredContent?.success===!0)&&(_.state="done")),N?.steps.includes(_)&&N.finished.add(_);N&&(R||N.finished.size===N.steps.length)&&c.
delete(E)}v&&(p=v),s&&(m=v)}if(t)for(let[x,{steps:A,finished:w}]of c)for(let v of A.filter(E=>!w.has(E)))Object.assign(v,{state:"running",callId:x,turn:null});else b();return i}o(Zn,"historyItems");async function ja(e,t){let n=await De(Em,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(ja,"requestBuildSnapshots");function za(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(za,"snapshotFor");var iA=400;async function $f(e){let t=(await $e("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o($f,"thoughtsShown");async function aA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===io&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await ja(t,e).catch(()=>!1);return new Set(
r.filter(i=>za(i,s)))}o(aA,"confirmedBuilds");function Wf(e,t,n,r){return[r.some(s=>s.held)?$f(n).then(s=>({shown:s,confirmed:new Set})):null,aA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Wf,"historyAnswers");function qf(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ne.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,iA);Promise.all(t).then(r)})}o(qf,"answersSo\
on");function Hf(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:Cd(r,t)}o(
Hf,"answered");async function Yf(e,t){if(!Ne.get()[e]?.items.some(r=>r.held))return;let n=await $f(t);n!==null&&Se(e,r=>({...r,items:Cd(r.items,n)}))}o(Yf,"settleThoughts");var Jo=o(e=>e.items[e.items.length-1],"lastItem");function Ve(e){let t=Jo(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(Ve,"sea\
lText");function Qf(e,t,n,r){let s=Jo(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...Ve(e).items,{kind:t,open:!0,text:n,at:r}]}}o(Qf,"appendTe\
xt");function Bd(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Bd,"updateTool");function lo(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(lo,"touched");function lA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===kr&&r.state==="running"))return!0}return!1}o(lA,"waitsOnHelpers");function ni(e,t){return e.activity===t?e:{...e,activity:t}}o(ni,"withActi\
vity");function co(e,t,n=Date.now()){let r=Ve(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
co,"endTurn");function Ua(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(Ua,"lostTurns");function Vf(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Na(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(Vf,"queuedTurns");var Rd=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Jf(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Jo(e)?.kind===
"end"))return e;if(Ka.includes(t.type)){let i=Sf(e.helpers,t,s);return i===e.helpers?e:lA(e)?lo({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||Jo(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===wd){let d=Ca(n);e={...Ve(e),items:[...Ve(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...Ve(e),items:[...Ve(e).items,d],queued:c}}return{...Ve(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return Ve(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?lo(ni({...Qf(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?lo(ni(i?Qf(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?lo({...e,items:Uf(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?lo(ni(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?ni(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?Ve(e):{...Ve(e),items:[...Ve(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?lo(ni(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&Bd(e,n.tool_id,p=>p)!==e)return e;let i=Ve(e),l=Vt(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:ao(p.args),report:qo(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=Jo(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return lo(Bd(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=Vt(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??ao(n.args),report:p.report??qo(p.name,i[0]?.args),state:Ma(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Ta(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=Bd(e,n.tool_id,l);return{...c!==
e?c:{...Ve(e),items:[...Ve(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:ao(p.args),report:qo(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&Jo(e)?.kind==="end")return e;let i=Ve(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),co(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...Ve(e),waiting:!0,lastEventAt:s,items:[...Ve(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Jn(e,n);if(!Array.isArray(n.pending))return i;let l=Ua(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...Ve(e),items:[...Ve(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?co(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(Jf,"reduceChat");var Md=new Map;function cA(e){return!!(e?.busy&&e.items.some(t=>t.kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(cA,"toolRunning");function dA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.
items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method===
"approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}
o(dA,"mergeOpenRequests");async function pA(e){Md.delete(e);let t=Ne.get()[e];if(!(!t?.runtime||!t.busy)){try{let n=await $e("session.resume",{session_id:e,omit_messages:!0}),r=(Array.isArray(n?.open_requests)?
n.open_requests:[]).filter(s=>s&&typeof s.id=="string"&&(s.method==="clarify"||s.method==="approval"));Se(e,s=>{let i=dA(s,r);return n?.running===!1&&!r.length&&i.busy?co(i,"complete"):i}),Se(e,s=>s.unreachable?
{...s,unreachable:0}:s),!Ne.get()[e]?.busy&&Ne.get()[e]?.heldPick&&Xn(e)}catch{Se(e,n=>({...n,unreachable:(n.unreachable??0)+1}))}Ne.get()[e]?.busy&&Xo(e,cA(Ne.get()[e])?2500:4e3)}}o(pA,"checkOpenRequ\
ests");function Xo(e,t=1200){Md.has(e)||Md.set(e,setTimeout(()=>{pA(e)},t))}o(Xo,"schedulePromptCheck");var ri={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function $a(e,t){let n=Ne.get()[e];if(!(n?.runtime||n?.opening)){t??=n?.game,Se(e,r=>({...r,game:t,opening:!0,failure:null})),await Ed();try{let r=await $e("session.resume",{session_id:e,display_projection:!0},
6e4),s=r?.session_id;s&&Jt.set(s,e);let i=typeof r?.running=="boolean"?r.running:!!Ne.get()[e]?.busy,l=r?.pending??r?.info?.pending_submissions,c=Date.now(),d=Zn(r?.messages,i,r?.display_messages),p=!i&&
!n?.items?.length;Se(e,h=>({...Jn(h,r?.info),runtime:s,opening:p,unsettled:p,items:d,queued:Vf(l,c),lost:Ua(l),lostFailure:null,missing:!1,busy:i,turn:null,activity:i?h.activity??"thinking":null,turnStartedAt:i?
h.turnStartedAt??Date.now():null,lastEventAt:Date.now(),unreachable:0})),Ff(e);let u=Wf(e,t,s,d);for(let h of u)h.then(m=>Se(e,g=>({...g,items:Hf(g.items,m)})));p&&(await qf(e,u),Se(e,h=>({...h,opening:!1,
unsettled:!1})))}catch(r){let{message:s}=pe(r),i=r?.code===4007||/^session not found$/i.test(s.trim());Se(e,l=>({...l,opening:!1,unsettled:!1,failure:s,missing:i}))}}}o($a,"openBuildChat");async function oi(e){
if(Ne.get()[e]?.opening)return;for(let[r,s]of Jt)s===e&&Jt.delete(r);Se(e,r=>({...r,runtime:null,seq:null,epoch:null,segments:{},failure:null})),await $a(e);let n=Ne.get()[e];n?.runtime&&n.busy&&Xo(e)}
o(oi,"reopenBuildChat");async function Td(e,t=null){await Ed();let n={...t?.model&&t?.provider?{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="bo\
olean"&&Kd.has(t?.provider)?{fast:t.fast}:{}},r=await $e("session.create",{hidden:!0,source:"gui",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("\
Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.
provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for the new conversation. Your message was not sent.`);return Jt.set(i,s),Se(s,c=>({...Jn(c,l),runtime:i,title:e,
items:[]})),s}o(Td,"createBuildChat");async function po(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null}={}){if(Kt())return I.notify({kind:"warning",message:an}),!1;if(!Ne.get()[e]?.runtime&&(await $a(
e),Kt()))return I.notify({kind:"warning",message:an}),!1;let l=Ne.get()[e],c=l?.runtime&&!l.busy&&l.heldPick?await Of(e):{ok:!0},d=Ne.get()[e];if(i&&(d?.assetChange!==i||!Ia(d)))return!1;let p=Date.now(),
u=!!d?.runtime,h=!!d?.lost?.length,m=!!d?.busy||h,g=Pf();if(Se(e,b=>({...b,busy:u&&!h,activity:u&&!h?"thinking":b.activity,turnStartedAt:u&&!h?b.busy&&b.turnStartedAt?b.turnStartedAt:p:b.turnStartedAt,
lastEventAt:p,items:[...Ve(b).items,{kind:"user",text:n,at:p,submission:g,followup:!!b.busy,...i?{assetChange:i}:{},...b.info?.model?{model:b.info.model,effort:b.info.effort??""}:{},...r.length?{attachments:r}:
{}}]})),!d?.runtime)return Se(e,b=>({...b,items:[...b.items,{kind:"error",text:"This conversation could not be opened, so the message was not sent."}]})),!s;if(!c.ok)return Se(e,b=>co({...b,items:[...b.
items,{kind:"error",text:"The model change did not go through, so the message was not sent.",resend:{text:t,shown:n,attachments:r}}]},"error")),!s;Xo(e);try{let b=r.length?`${r.map(wf).join(`
`)}
${t}`:t,y=await $e("prompt.submit",{session_id:d.runtime,submission_id:g,text:b});m&&(y?.status==="queued"||y?.status==="streaming")&&Se(e,x=>{let A=x.items.findIndex(N=>N.submission===g);if(A===-1)return x;
let w={...x.items[A],followup:!1},v=x.items.filter(N=>N.submission!==g);if(y.status==="queued")return{...x,items:v,queued:[...x.queued??[],w]};let E=v.findIndex((N,C)=>C>=A&&N.kind==="end"),K=E===-1?A:
E+1;return{...x,items:[...v.slice(0,K),w,...v.slice(K)]}})}catch(b){let{message:y}=pe(b);return Se(e,x=>co({...x,items:[...x.items,{kind:"error",text:y,resend:{text:t,shown:n,attachments:r}}]},"error")),
/not.?found|4007|unknown session/i.test(y)&&oi(e),!s}return!0}o(po,"sendBuildChat");async function Pd(e){let t=Ne.get()[e];t?.runtime&&await $e("session.interrupt",{session_id:t.runtime}).catch(()=>{})}
o(Pd,"stopBuildChat");async function Xf(e){let t=Ne.get()[e];if(!(!t?.runtime||t.resuming)){if(Kt()){I.notify({kind:"warning",message:an});return}Se(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await $e(
"session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??n?.info?.pending_submissions??[];for(let l of Ua(s)){if(Kt()){Se(e,c=>({...c,resuming:!1})),I.notify({kind:"\
warning",message:an});return}await $e("prompt.resolve_unknown",{session_id:r,admission_id:l.id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Se(e,l=>({...l,lost:[],resuming:!1})),i||await po(
e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){Se(e,r=>({...r,resuming:!1,lostFailure:pe(n).message}))}}}o(Xf,"resumeBuildChat");async function _d(e,t,n){
let r=Ne.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await $e("clarify.lock",{request_id:t.requestId,question_id:l,
answer:c??""})}catch(l){if(!pe(l).notLoaded)throw l;if((await $e("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=$e("approval.respond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=$e("clarify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),c=typeof n=="string"?[ri[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));Se(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,
answered:l,answers:c}:p)}))}catch(l){I.notify({kind:"error",message:`Could not answer Hermes: ${pe(l).message}`})}}o(_d,"answerBuildPrompt");function Nn(e){let t=lt();t&&typeof I.openSession=="functio\
n"&&I.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>I.notify({kind:"error",message:`Could not open the chat: ${pe(n).message}`}))}o(Nn,"openInFullChat");var Id=new Map;function si(e,t){let[n,r]=B(()=>e!=null&&Id.has(e)?Id.get(e):t);return[n,o(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Id.set(e,c),c}),"set")]}o(si,"useKeptState");var vt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Zo=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),es=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Wa({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||vt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(j,{name:"close",size:10})}):null]})}o(Wa,"AttachmentCh\
ip");var zt=Ht(null),jd=Ht(!1),er=new Map,Cn=new Map,Ha=new Set,Kr=new Set,Gd=he(0),Zf=200,Dd=32*1024*1024,uA=15e3,ii={state:"loading"},eh={state:"none"},qa=0,Od=0,Fd=!1,th=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Ld=o(e=>er.get(e)??Cn.get(e),"findAsset"),nh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>uA,"expired");function zd(e){let t=Cn.get(e);t&&(qa-=t.bytes,Cn.delete(e),Ha.delete(e))}o(zd,"dropCac\
hedAsset");function mA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Cn.size<Zf&&qa+r<=Dd;if(!(r>Dd||!e.listeners.size&&!s))for(e.bytes=r,Cn.set(e.
key,e),e.listeners.size||Ha.add(e.key),qa+=r;Cn.size>Zf||qa>Dd;)zd(Ha.values().next().value??Cn.keys().next().value)}o(mA,"keepCachedAsset");async function fA(e){let{path:t,version:n,root:r}=e,s=eh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,c=await De(rm,{path:t,root:r,...l?{version:l}:i?{at:i}:{}},2e4);s=
c?.ok&&typeof c.dataUrl=="string"?{state:"ok",asset:c}:{state:"none",code:c?.code??null}}catch{}if(er.get(e.key)===e&&!(!e.listeners.size&&(er.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state===
"ok"?0:Date.now(),mA(e);for(let i of e.listeners)i(s)}}o(fA,"loadAsset");function hA(){for(Fd=!1;Od<4&&Kr.size;){let e=Kr.values().next().value;if(Kr.delete(e),!e.listeners.size){er.delete(e.key);continue}
Od+=1,fA(e).finally(()=>{Od-=1,rh()})}}o(hA,"pumpAssets");function rh(){!Fd&&Kr.size&&(Fd=!0,queueMicrotask(hA))}o(rh,"scheduleAssetPump");function Ud(e,t,n,r){let s=th(e,t,n),i=Ld(s),l=nh(i);if(i?l?(zd(
s),i.result=ii,i.failedAt=0,Kr.add(i)):Cn.delete(s)&&(Cn.set(s,i),Ha.delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:ii,failedAt:0},Kr.add(i)),er.set(s,i),i.listeners.add(r),rh(),
l)for(let c of i.listeners)c(i.result);else i.result!==ii&&r(i.result);return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||er.get(s)!==i||(Kr.delete(i)||i.result!==
ii)&&er.delete(s)})}}o(Ud,"subscribeAsset");function ts(...e){let t=new Set(e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Cn)n(s)&&zd(r);for(let[r,s]of er)
n(s)&&(er.delete(r),Kr.delete(s));Gd.set(Gd.get()+1)}o(ts,"forgetAsset");function $d(){return Z(Gd)}o($d,"usePutBack");function Xt(e,t){let n=$d(),r=ze(zt),s=ze(jd),i=e?th(e,t,r):null,l=i&&!s?nh(Ld(i)):
!1,c=be(d=>e&&!s?Ud(e,t,r,d):()=>{},[e,t,r,n,l,s]);return tm(c,()=>i?Ld(i)?.result??ii:eh)}o(Xt,"useAsset");function Nr(e,t){let n=ze(zt),r=Xt(e,t),{state:s,asset:i}=r,l=G(null);ue(()=>{s!=="loading"&&
(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Nr,"useAssetPrevie\
w");var oh=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),sh=new WeakMap;function Cr(e,t){let n=t?t.join(","):"plain",r=sh.get(e);if(r||(r=new Map,sh.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&oh.has(u)){let h=d[oh.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Cr,"paintSheet");function Wd(e){return e<16?0:e/2-8}o(Wd,"spriteOriginX");function uo(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Wd(r);for(let u of n??[]){let h=p+(Number(u.x)||0),m=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,y=s-16-m;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(uo,"drawSpriteFrame");function ih(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(ih,"spriteAnimations");function Ya(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Ya,"spriteFrameMs");function ah(e,t){
return Object.assign(e,{naturalHeight:t.naturalHeight,naturalWidth:t.naturalWidth})}o(ah,"canvasImage");function mo({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Nr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Bn,{animate:n==="lg",loaded:i})})}o(mo,"AssetThumb");function gA({loaded:e,animate:t=!1}){let n=G(null),r=Hd(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=B(0),p=Ya(s.animSpeed);O(()=>{if(!l)return;let b=setInterval(()=>d(y=>(y+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,m=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return ue(()=>{let b=n.current,y=b?.getContext?.("2d");if(!y||!r)return;let x=4;b.width=m*x,b.height=g*
x,y.imageSmoothingEnabled=!1,y.clearRect(0,0,b.width,b.height);let A=Cr(r,s.palette??null);u?.length?uo(y,A,u,{flip:h,height:g,left:0,scale:x,top:0,width:m}):y.drawImage(A,0,0,s.frameWidth??m,s.frameHeight??
g,0,0,m*x,g*x)},[r,u,h,m,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${m} / ${g}`}})}o(gA,"SpriteImage");function Bn({loaded:e,animate:t=!1}){return e.
sprite?a(gA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Bn,"SheetFrame");function lh({asset:e}){let{state:t,asset:n}=Xt(e.path,e.version);return t==="ok"?a(Bn,{loaded:n}):null}
o(lh,"AssetImage");function ch({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(mo,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(ch,"AssetStrip");var qd=new WeakMap;
function Hd(e,t=null){let[n,r]=B(()=>(t&&qd.get(t))??null);return O(()=>{let s=(t&&qd.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&qd.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(Hd,"useImage");function dh({image:e,frame:t,scale:n}){let r=G(null);return ue(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(dh,"FrameCanvas");function ph(e,t=16){
try{let n=document.createElement("canvas");n.width=Math.min(e.naturalWidth,512),n.height=Math.min(e.naturalHeight,512);let r=n.getContext("2d");if(!r)return[];r.drawImage(e,0,0);let{data:s}=r.getImageData(
0,0,n.width,n.height),i=new Map;for(let l=0;l<s.length;l+=4){if(s[l+3]<128)continue;let c=`#${[s[l],s[l+1],s[l+2]].map(d=>d.toString(16).padStart(2,"0")).join("")}`;if(i.set(c,(i.get(c)??0)+1),i.size>
Math.max(64,t))break}return[...i].sort((l,c)=>c[1]-l[1]).slice(0,t).map(([l])=>l)}catch{return[]}}o(ph,"imagePalette");var uh=/(^|\s)@([^\s@]{0,40})$/,Yd=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later"),bA={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",image:"\
Image"};function mh({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[a("span",{className:"\
cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("button",{"aria-selecte\
d":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"button",children:[a(xA,
{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:bA[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-small cs-faint",children:t?
"No asset matches that.":`No pictures yet. They show up here as ${oe} draws them.`}):null]})}o(mh,"MentionPicker");function Qa(e,t){let[n,r]=B(null);return O(()=>{if(!e){r(!1);return}let s=!0;return De(
sm,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Qa,"useProjectAssets");function xA({asset:e}){let{state:t,asset:n}=Xt(e.path,e.version);
return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Bn,{loaded:n}):null})}o(xA,"AssetTile");function Va(e,t,n=""){let r=Sr.get(),s=r[e];Sr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}o(Va,"attachToBuild");function fh({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,
picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:m=null}){let[g,b]=si(m&&`draft:${m}`,""),[y,x]=si(m&&`attached:${m}`,[]),[A,w]=B(null),[v,E]=B(0),K=Z(Sr)[i??""]??null,N=G(null),
C=Qa(A&&d?d.id:null,A?"open":"closed"),P=(A?.query??"").toLowerCase(),k=Array.isArray(C)?C.filter(_=>!P||String(_.name).toLowerCase().includes(P)||String(_.file??"").toLowerCase().includes(P)).slice(0,
8):C===!1?[]:null;O(()=>{if(K&&!K.used){Sr.set({...Sr.get(),[i??""]:{...K,used:!0}}),K.attach?.length&&x(F=>xd(F,K.attach)),K.text&&b(F=>F.trim()?`${F.trimEnd()}
${K.text}`:K.text);let _=o(()=>N.current?.focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(_):_()}},[K?.seq,i]),ue(()=>{let _=N.current;_&&(_.style.height="auto",_.style.
height=`${Math.min(_.scrollHeight,200)}px`)},[g]);let S=o((_,F)=>{let D=d?uh.exec(_.slice(0,F??_.length)):null;D?(w({start:(F??_.length)-D[2].length-1,query:D[2]}),E(0)):w(null)},"track"),M=o(_=>{if(!_||
!A||t)return;let F=N.current,D=F?.selectionStart??g.length,Y=`${g.slice(0,A.start)}${g.slice(D)}`.replace(/^\s+$/,"");b(Y),x(z=>xd(z,[{path:_.path,name:_.name}])),w(null),Yd(()=>{F?.focus?.(),F?.setSelectionRange?.(
A.start,A.start)})},"choose"),R=o(()=>{let _=N.current,F=_?.selectionStart??g.length,D=g.slice(0,F),Y=D&&!/\s$/.test(D)?" @":"@",z=`${D}${Y}${g.slice(F)}`;b(z),w({start:F+Y.length-1,query:""}),E(0),Yd(
()=>{_?.focus?.(),_?.setSelectionRange?.(F+Y.length,F+Y.length)})},"openPicker"),T=o(async()=>{let _=g.trim();!_&&!y.length||t||p&&!await r(_,y)||(b(""),x([]),w(null),p||r(_,y))},"send");return u?f("d\
iv",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(yt,{label:`Stop ${oe}`,children:f("button",{"aria-label":"Stop",
className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,h,A&&d&&!t?a(mh,{index:v,
items:k,onHover:E,onPick:M,query:A.query}):null,y.length?a("div",{className:"cs-b-chips",children:y.map(_=>a(Wa,{item:_,disabled:t,onRemove:o(F=>x(D=>D.filter(Y=>Ar(Y)!==Ar(F))),"onRemove")},Ar(_)))}):
null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),"onBlur"),onChange:o(_=>{b(_.target.value),S(_.target.value,_.target.selectionStart)},"onChange"),onKeyDown:o(_=>{if(A&&
d){let F=k?.length??0;if(_.key==="Escape"){_.preventDefault(),w(null);return}if(F&&(_.key==="ArrowDown"||_.key==="ArrowUp")){_.preventDefault(),E(D=>(D+(_.key==="ArrowDown"?1:F-1))%F);return}if(F&&(_.
key==="Enter"||_.key==="Tab")&&!_.shiftKey){_.preventDefault(),M(k[Math.min(v,F-1)]);return}}_.key==="Enter"&&!_.shiftKey&&!_.nativeEvent?.isComposing&&(_.preventDefault(),T())},"onKeyDown"),placeholder:n,
ref:N,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(yt,{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(L,{"aria-label":"\
Mention an asset",disabled:t,onClick:R,size:"sm",variant:"ghost",children:["@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(yt,{label:`Stop ${oe}`,
children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"\
cs-b-send",disabled:t||!g.trim()&&!y.length,onClick:T,type:"button",children:[a(j,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(fh,"BuildComposer");var Rn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Br=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),Rr=o(e=>Rn.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),Mr=o(e=>Rn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function Je(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(Je,"modelName");var ns=o(e=>{let{name:t,tags:n}=Je(e);return[t,...n].join(" ")},"modelTitle"),hh=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function tr(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(tr,"providerMarks");var gh=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Qd=o((e,t,n="a file")=>r=>{let s=vt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
yA={music:"music",sound:"sound","music sound":"music and sound"},wA=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?yA[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),vA={project_create:["Creating the project","Created the project"],
project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:wA,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
ing the cartridge","Wrote the cartridge"],setup:["Setting up the Chromatic","Set up the Chromatic"],skill_view:o(e=>[`Reading the ${gh(e)} guide`,`Read the ${gh(e)} guide`],"skill_view"),terminal:["Ru\
nning a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Qd("Writing","Wrote"),patch:Qd("Editing","Edited"),read_file:Qd("Reading","Read"),search_files:["Searchi\
ng the files","Searched the files"],vision_analyze:o(e=>{let t=vt(e?.image_url)||"an image";return[`Looking at ${t}`,`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the \
web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:["Handing a task to a helper","A helper finished a task"],image_generate:[
"Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you\
 ${t===1?"a question":`${t} questions`}`]},"clarify")},Ja=new Set(["tool_describe","tool_search","todo","memory","skill_manage","skills_list","session_search","tool_call","session_status","build_repor\
t","plan_ask","plan_review","plan_progress"]),Vd=new Set(["rom_build","web_build","web_preview","present_game"]),ot=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function st(e){let t=ot(e.
name),n=vA[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}
o(st,"stepWords");function bh(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;if(ot(e.name)==="terminal"&&e.args?.command)return e.args.command.
split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(bh,"stepDetail");function xh(e,t){return typeof e!="string"||!/\.(png|gif|jpe?g|webp)$/i.test(e)?null:Zo(e)?e.replace(/^file:\/\//,
""):es(t,e)}o(xh,"imagePath");function yh(e,t){return e.state!=="done"||!ot(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>xh(n,t)).filter(n=>n&&nr(n)==="Playtest frame")}o(yh,"capture\
dFrames");function wh(e,t){let n=[],r=o(s=>{let i=xh(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);
for(let s of e.info?.assetPaths??[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(wh,"stepImages");function nr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.
test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(nr,"ass\
etKind");var AA=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function vh(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(AA)){let i=s[2].trim().replace(/^file:\/\//,""),l=Zo(i)?
i:es(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(vh,"replySegments");function ai(e,t){return e.flatMap(n=>vh(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:nr(r.path),step:"In th\
e reply",at:n.at??null})))}o(ai,"replyAssets");function kA({asset:e,line:t,onOpen:n,featured:r}){let s=Oo(),{state:i,code:l,asset:c}=Nr(e.path,e.version);if(i==="none")return zs?a(zs,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Bn,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(kA,"ReplyImage");var Zt=yr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=vh(e.text,t),i=ai(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(m=>m.path===c.path),u=a(kA,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(zs?a(zs,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Tr=Ht({aside:null,quiet:!1,tail:null}),li=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],Mn=Object.fromEntries(li),fo=["style","title","cover"],Xa="Approved: ",SA=new RegExp(`^${Xa}(${li.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),Ah=o(e=>SA.test(e),"isApproval");function kh(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(kh,"planStep");var Sh=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function rr(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(rr,"deriveTurns");function ho(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(N=>N.kind==="clarify");for(let N of e.items)if((N.
kind==="assistant"||N.kind==="thought")&&!N.held&&N.text.trim())n.push({type:N.kind==="thought"?"thought":"text",item:N});else if(N.kind==="tools")for(let C of N.tools){let P=ot(C.name),k=P==="build_r\
eport"&&C.state!=="failed"?C.info?.report??C.report:null;k&&(l=k,c=C.info?.reportedAt??C.finishedAt??C.startedAt??null),!Ja.has(P)&&!(P==="clarify"&&d)&&n.push({type:"step",tool:C})}else N.kind==="cla\
rify"||N.kind==="approval"?N.answered?n.push({type:"asked",item:N}):r.push(N):N.kind==="error"?s.push(N):N.kind==="end"&&(i=N);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
N=>N.type!=="text"),h=u===-1||u>=p?p:u,m=Math.max(h,n.slice(0,p).findLastIndex(N=>N.type!=="text")+1),g=n.slice(0,h),b=n.slice(m,p),y=[...n.slice(h,m),...n.slice(p)].map(N=>N.type==="text"?{type:"note",
item:N.item}:N),x=y.filter(N=>N.type==="step").map(N=>N.tool),A=[],w=[];for(let N of x){let C=yh(N,t),P=new Map;for(let k of wh(N,t)){let S=A.findIndex(T=>T.path===k),M=KA.test(ot(N.name))&&(S===-1||A[S].
looked);S!==-1&&A.splice(S,1);let R={path:k,version:N.id,kind:nr(k),step:st(N)[1],at:N.startedAt??null,looked:M};A.push(R),P.set(k,R),!C.length&&!M&&R.kind==="Playtest frame"&&w.push(R)}for(let k of C)
w.push(P.get(k))}let v=x.filter(N=>Vd.has(ot(N.name))),E=v[v.length-1]??null,K=[...x].reverse().find(N=>ot(N.name)==="present_game"&&N.state==="done")??null;return{intro:g.map(N=>N.item),outro:b.map(N=>N.
item),replies:n.filter(N=>N.type==="text").map(N=>N.item),entries:y,steps:x,prompts:r,errors:s,end:i,assets:A,frames:w,built:v.some(N=>N.state==="done"),buildFailed:E?.state==="failed"?E.info?.error??
"The build failed.":null,buildState:Xd(Jd(e)),report:l,reportAt:c,note:K?.info?.note??null,unfinished:Ad(l?.unfinished,K?.info?.unfinished),running:x.find(N=>N.state==="running")??null}}o(ho,"turnPart\
s");var EA=new Set(["rom_build","web_build"]);function Jd(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)EA.has(ot(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Jd,"lastCompile");function Xd(e){return e?e.state==="done"?"built":e.state:null}o(Xd,"compileState");function Eh(e){return ot(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Eh,"isGameBuild");function Za(e){let t=[];return e.forEach((n,r)=>{let s=Jd(n),i=Xd(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind===
"tools")for(let g of m.tools){ot(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:ot(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])nr(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=Ah(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!Ad(l?.unfinished,c),buildRef:Eh(s)?s.info?.buildRef??
null:null,resultCall:Eh(s)?s.resultCall??null:null,thumb:p})}),t}o(Za,"buildHistory");function Kh(e){let t=Xd(Jd(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Vd.has(ot(r.name))))}o(Kh,"turnBuilt");var KA=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function el(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of ai(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(el,"madeAssets");function Nh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(Nh,"ago");function en(e,t=1e3){let[n,
r]=B(()=>Date.now());return O(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(en,"useNow");function rs(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(rs,"spanWords");function os(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(os,"clock");function Tn(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(Tn,"timeOfDa\
y");var NA={failed:"error",stopped:"debug-stop",unknown:"question"},CA=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),go=yr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=st(t),d=t.state==="running",p=bh(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(j,{name:NA[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:ot(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(ch,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:rs(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),CA);var BA=[],RA=[];function Ch(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(go,{assets:BA,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Zt,{featuredPaths:RA,item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Ja.has(ot(l.name))));return s(),n}o(Ch,"workBlo\
cks");var MA=o(e=>e.name===kr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Rh=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(MA):[]),"spawnSteps"),tl=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Bh=o((e,t)=>!!tl(e)&&tl(e).slice(0,400)===tl(t).slice(0,400),"sameGoal");function Mh(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:tl(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Mh,"helperOf");function TA(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(N=>N.index===g)??null,y=i?.results.find(N=>N.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,A=c[g]??"",w=o(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?Bh(N.goal,A):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&Bh(N.goal,A)),"matc\
hes"),v=b?null:t.find(N=>!n.has(N.id)&&w(N))??null;v&&n.add(v.id);let E=i?Ra(s,i,g):null,K={delegationId:p,callId:u,index:g,goal:A};h.push(Mh(`${e.id}:${g}`,g,A,{found:v,task:E,result:y,id:x,origin:K,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(TA,"spawnHelpers");function PA(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(PA,"noticedHelper");function _A(e){let t=e.flatMap(Rh).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(_A,"namedIds");function nl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:_A(e),notices:Ba(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=Rh(d).reverse().map(u=>TA(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Mh(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:PA(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(m=>m.stepId),notice:h})}return c}o(
nl,"helperGroups");var IA=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function rl(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&IA(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(rl,"findHelper");function Th(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(Th,
"withoutHelperSteps");var DA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},OA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},GA=new Map(Object.entries(OA).flatMap(([e,t])=>t.map(n=>[n,e]))),Ph=o(e=>DA[GA.get(String(e??"").toLowerCase())]??null,"providerBrand");var FA=[`${U}-session`,"page-art"];function bo(e=null){let{data:t}=we({queryKey:FA,queryFn:o(()=>e(Gm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(bo,"usePageArt");function ol(e){let t=bo()?.logos,n=Ph(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(ol,"useProvider\
Logo");function Ut({slug:e,letters:t,className:n,fallback:r}){let s=ol(e),i=em().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(Ut,"ProviderMark");var _h=5e3,Ih="modelCatalogs",LA=4,Zd=new Map,ep=null,ci=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),sl=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),tp=o((e,t)=>sl(e).find(n=>n?.slug===
t.slug),"rowOf");function Dh(e){ep=e??null,Zd.clear()}o(Dh,"keepCatalogs");function Oh(){let e=Ue(ep,Ih);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Oh,"saved");var Gh=o(e=>Zd.get(e)??{providers:Oh().
find(([t])=>t===e)?.[1]},"settledOn");function Fh(e,t){let n=ci(e),r=ci(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Fh,"keepListed");function jA(e,t){let n=Gh(e),r=sl(t).map(s=>s.total_models>ci(s).length?Fh(tp(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Zd.set(e,{providers:r}),Ke(ep,Ih,[...Oh().filter(([s])=>s!==e).slice(1-LA),[e,r]])}o(jA,"settle");var zA=o((e,t)=>sl(
t).length?{...t,providers:t.providers.map(n=>Fh(tp(e,n),n))}:t,"keepModels"),UA=o((e,t)=>sl(t).some(n=>ci(tp(e,n)).some(r=>!ci(n).includes(r))),"leavesOut");function di(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Gh(l),since:null},u=await r(),h=p.since!==null,m=h&&c-p.
since<_h;return h&&!m&&!UA(p.first,u)?(s?.promise===i&&jA(l,u),{answer:u,source:l,since:null}):{answer:zA(p.answer,u),source:l,since:m?p.since:Date.now(),first:m?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?_h:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(di,"catalogRead");var Lh=o(()=>lt()?.route?.connectionId??Uo(),"answering");function Pr(e,t=!0,n={}){let r=Z(I.state.gateway);Z(wt);let s=lt(),i=Lh(),l=di(Re(),[U,"models",i,e??"profile"],()=>i,()=>$e("model.options",e?
{session_id:e}:{},3e4));return we({...l,queryFn:o(c=>qs(c,()=>Lh()===i,l.queryFn),"queryFn"),enabled:t&&r==="open"&&!!s,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,...n})}o(Pr,"useModelOptions");var $A=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function WA(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return $A.find(([l])=>l.test(i))?.[1]??null}o(WA,"helperProvider");var qA=o(()=>null,"NO\
NE"),pi=Ht(qA);function il(e){let n=Pr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return le(()=>{let i={model:r,provider:s};return l=>WA(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(il,"useHelperProviders");var jh=o(e=>ze(pi)(e),"useHelperProvider");function xo({status:e,model:t=null}){let n=jh(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(Ut,{className:"cs-b-hp-logo",slug:n,fallback:a(j,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(xo,"HelperAvatar");var zh="buildHelperWidth",al=320,qh=420,Uh=16,$h=o(e=>Number.isInteger(e)&&e>=al?e:null,"saved"),Wh=o((e,t)=>Math.round(Math.max(al,Math.min(e,t-qh))),"fitWidth");function Hh(e){let[t,n]=B(()=>$h(Ue(e,
zh))),r=be((s,i=!0)=>{let l=$h(s);n(l),i&&Ke(e,zh,l)},[]);return[t,r]}o(Hh,"useHelperWidth");var Yh=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function HA(e){let[t,n]=B({now:null,max:null});return ue(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let d=Math.round(s.getBoundingClientRect().width),p=Math.max(al,i.clientWidth-qh);n(u=>u.now===d&&u.max===p?
u:{now:d,max:p})},"read");if(l(),typeof ResizeObserver!="function")return;let c=new ResizeObserver(l);return c.observe(s),c.observe(i),()=>c.disconnect()},[]),t}o(HA,"useBounds");function Qh({width:e,
onWidth:t}){let n=G(null),r=G(null),[s,i]=B(!1),l=HA(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs\
-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"measure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.
max??void 0,"aria-valuemin":al,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"true":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(
p=>{let u=p.key==="ArrowLeft"?Uh:p.key==="ArrowRight"?-Uh:0;if(u&&!r.current){p.preventDefault();let{room:h,width:m}=d(p.currentTarget),g=Wh(m+u,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===
0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&
(u.last=Wh(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),onPointerUp:c,onPointerCancel:c})}o(Qh,"PanelEdge");var ll={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Vh({name:e,text:t},n){let r=st({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(vt(t))?`${r} · ${t}`:r}o(Vh,"toolLine");function Jh(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Vh(t,!t.done):t?.text??""}o(Jh,"helperLine");function Xh(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Vh(n,t&&r===e.tail.length-1))}o(Xh,"helperTail");function or(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(or,"helperElapsed");function Zh(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>or(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&or(l,t)!=null?l.startedAt+or(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(Zh,"groupElapsed");var _r=o(e=>e==null?"":rs(e),"elapsedWords");var YA=2500,QA=10,VA=[];function JA(e,t,n,r){let[s,i]=B([]);return O(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let m=0;m<QA;m++){let g=await Lf(e,n,d);if(l)return;if(g&&
typeof g.available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(m){h=!pe(m).notLoaded}!l&&r&&h&&(c=setTimeout(
u,YA))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(JA,"useHelperTranscript");function eg({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=ze(zt),l=e?.items,c=e?.helpers,d=le(()=>rr(
l??[]),[l]),p=le(()=>rl(nl(d,c),n),[d,c,n]),u=p?.status==="working",h=en(u),m=il(e),g=JA(t,e?.runtime??null,p?.id??null,u),b=le(()=>Zn(g,u).filter(v=>v.kind!=="user"),[g,u]),y=G(null),x=G(!0);if(ue(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),O(()=>{p||Oa()},[p]),!p)return null;let A=ll[p.status],w=_r(or(p,h));return a(pi.Provider,{value:m,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(Qh,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(xo,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${Je(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Oa,type:"button",children:a(j,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
v=>{let E=v.currentTarget;x.current=E.scrollHeight-E.scrollTop-E.clientHeight<48},"onScroll"),ref:y,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Ch(b,i),!u&&p.summary&&!b.some(v=>v.kind==="assistant")?a(Zt,{featuredPaths:VA,item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(xo,{model:p.model,status:p.status}),a("span",{children:[A,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(L,{onClick:o(()=>{La(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(L,{onClick:Oa,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(eg,"HelperPanel");var ng="buildModel",np=he({saves:0,unsaved:null});function XA(e){let t=Ue(e,ng);return t&&typeof t=="object"?t:{}}o(XA,"saved");function ZA(e,t){np.set({saves:np.get().saves+1,unsaved:Ke(e,ng,t)?null:
t})}o(ZA,"save");var ek=o((e,t)=>!e||!Br(e)&&Rr(e).some(([n])=>n===t),"effortAllowed");function tg({effort:e,...t},n){return e&&ek(n,e)?{...t,effort:e}:t}o(tg,"withEffort");var cl=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),dl=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),rp=o((e,t,n)=>dl(e,t)?.capabilities?.[n]??null,"modelCaps"),pl=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function op(e,t){let{unsaved:n}=Z(np),r=Pr(null,t),s=n??XA(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=cl(r.data),c=rp(l,i?.provider,i?.model),d=tg({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!pl(u,r)||ZA(e,tg(u,rp(l,u.provider,u.model)))},"update"),r]}o(op,"useDraftPick");function ss(e){let[t,n,r]=op(e,!0),s=le(
()=>cl(r.data),[r.data]),i=dl(s,t.provider)?.slug??t.provider,l=rp(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:Vo(i,l),effortOpen:pl(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,...Ga(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(ss,"useNewChatModel");var $t="*starred",Pn=o((e,t)=>`${e}:${t}`,"starKey");function ui(e,t,n,r){return le(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||Je(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===$t)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Pn(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(ui,"useModelRows");function mi({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i($t,"Starred",a(j,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Ut,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
j,{name:"add",size:14})}):null]})}o(mi,"ProviderRail");function tk({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=Je(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(j,{name:"check",size:11}):null}):null,a(Ut,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(j,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(j,{name:i?"star-full":"star-empty",size:12})})]})}o(tk,"ModelRow");function fi({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:m,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(j,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&y&&!(p&&!c(y))&&(x.preventDefault(),h(y))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(A=>a(tk,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:h,onStar:m,row:A,starred:u.has(Pn(A.provider,A.model)),withProvider:b},Pn(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(fi,"ModelList");
var is=o(e=>()=>{e(),I.navigate?.("/settings?tab=providers")},"connectProvider");var nk="Quicker replies. Uses more of your plan",rk={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1};function hi(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===t:n===0)?0:-1,onKeyDown:o(
i=>{let l=rk[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"onKeyDown")}}o(hi,"radioProp\
s");function rg({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Br(e),l=Rr(e),c=Rn.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effort",children:[f("div",{className:"cs-b-mp-ehe\
ad",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:Je(t.model).name}):null]}),a("div",{"aria-label":"Effort",className:"cs-b-mp-levels",role:"\
radiogroup",children:l.map(([d,p,u],h)=>f("button",{...hi(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&s(m),n||i),"aria-checked":t.effort===d,disabled:n||i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"\
radio",title:u,type:"button",children:[p,t.effort===d?a(j,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?[a("b",{children:"Fixed"},"b"),"This model h\
as a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(rg,"EffortColumn");function og({speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,
onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[["normal",!1,"Standard","Standard speed"],
["fast",!0,[a(j,{name:"zap",size:11},"zap"),"Fast"],nk]].map(([c,d,p,u],h)=>a("button",{...hi(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="fast"),s),"aria-checked":t===d,className:d?
"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),n?a("span",{className:"cs-b-mp-held",children:r?
"Switches after this turn":`Switches when ${oe} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Providers":"Manage providers",a(j,{name:"chevron-right",
size:11},"go")]})]})}o(og,"SpeedBar");var ok=560,sk=500,ik=440;function ak(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(ak,"panelArea");function ul(e){let[t,n]=B(()=>{let s=Ue(e,"buildModelStars",[]);return new Set(
Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Ke(e,"buildModelStars",[...i])},"toggle")]}o(ul,"useModelStars");function sg({ctx:e,value:t,pending:n=null,waiting:r=!1,
confirm:s=null,options:i,onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:b=!1}){let[y,x]=B(!1),[A,w]=B(null),[v,E]=B(""),[K,N]=ul(e),C=G(null),
P=G(null),k=i?.data,S=le(()=>cl(k),[k]),M=b?null:k,R={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??
!1},T=le(()=>tr(S),[S]),_=dl(S,R.provider),F=_?.slug??R.provider,D=!!(k&&R.provider&&!_&&Array.isArray(k.providers)),Y=_?.capabilities?.[R.model]??null,z=A===$t||S.find(te=>te.slug===A)?A:_?.slug??S[0]?.
slug??null,$=S.find(te=>te.slug===z)??null,W=v.trim().toLowerCase(),fe=!W&&z===F&&Vo(F,Y),V=ui(S,z,W,K),J=R.model?Je(R.model).name:"Default model",[ie,xe]=B(null),re=!!(ie&&ie.width<sk),Ge=!!(ie&&ie.width<
ik);ue(()=>{if(!y||!C.current?.getBoundingClientRect){xe(null);return}let te=o(()=>{if(!C.current)return null;let Te=C.current.getBoundingClientRect().left,{start:Pe,end:de,clip:it}=ak(C.current),ut=Math.
min(ok,de-Pe-24),Lt=Math.max(Pe+12-Te,Math.min(0,de-12-Te-ut));return xe(gt=>gt&&gt.left===Lt&&gt.width===ut?gt:{left:Lt,width:ut}),it},"measure"),Oe=te(),ye=typeof ResizeObserver=="function"&&Oe?new ResizeObserver(
()=>te()):null;return ye?.observe(Oe),window.addEventListener("resize",te),()=>{ye?.disconnect(),window.removeEventListener("resize",te)}},[y]),O(()=>{if(!y)return;E(""),w(null);let te=o(()=>P.current?.
focus?.(),"focus");typeof requestAnimationFrame=="function"?requestAnimationFrame(te):te();let Oe=o(Te=>{C.current&&!C.current.contains(Te.target)&&x(!1)},"away"),ye=o(Te=>{Te.key==="Escape"&&(Te.preventDefault(),
x(!1))},"key");return document.addEventListener("mousedown",Oe),window.addEventListener("keydown",ye),()=>{document.removeEventListener("mousedown",Oe),window.removeEventListener("keydown",ye)}},[y]),
O(()=>{s&&x(!0)},[s?.message]);let ae=o(te=>{x(!1),!h&&(b||te.model!==R.model||te.provider!==F)&&l(Ga(R.fast,te),te)},"choose"),Q=o(()=>x(!1),"close"),ee=$?$.total_models??$.models.length:0,ge=W?null:
z===$t?[a("b",{children:"Starred"},"b"),re?null:a("span",{children:"· from every provider"},"n")]:$?[a("b",{title:$.name,children:$.name},"b"),a("span",{children:re?`· ${ee}`:`· ${ee} ${ee===1?"mod\
el":"models"}`},"n")]:null,Ee=W?"No model matches.":z===$t?"Star a model with its ☆ to keep it here.":!k&&!i?.isError?"Loading…":i?.isError?"Could not list the models.":"No provider is connected.";
return f("div",{className:"cs-b-mp",ref:C,children:[f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${D?" warn":""}`,disabled:h,onClick:o(()=>x(!y),"onClic\
k"),title:R.model?`${R.model} · ${_?.name??R.provider??""}`:"Model and effort",type:"button",children:[D?a(j,{name:"warning",size:12}):a(Ut,{className:"cs-b-mp-mark",letters:T.get(_?.slug)??hh(F),slug:F}),
a("span",{className:"cs-b-mp-name",children:D?`${R.provider} is signed out`:J}),D?null:a("span",{className:"cs-b-mp-dot",children:"·"}),D?null:a("span",{className:"cs-b-mp-effortname",children:Mr(R.effort)}),
!D&&R.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(j,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${oe}\
 finishes this turn`,children:"next message"}):null,a(j,{name:"chevron-down",size:11})]}),y?f("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${re?" narrow":""}${Ge?" tiny":""}`,
role:"dialog",style:ie?{left:ie.left,width:ie.width}:void 0,children:[s?f("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(L,{onClick:p,size:"sm",children:"\
Use it"}),a(L,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs-b-mp-body",children:[a(mi,{marks:T,onConnect:is(Q),onTab:o(te=>{w(te),E("")},"onTab"),providers:S,
tab:W?null:z}),a(fi,{empty:Ee,groups:V,head:ge,marks:T,onChoose:ae,onStar:o(te=>N(Pn(te.provider,te.model)),"onStar"),placeholder:"Search models",query:v,search:P,setQuery:E,picked:o(te=>te.model===R.
model&&te.provider===F,"picked"),stars:K,withProvider:!W&&z===$t}),a(rg,{caps:Y,disabled:h||m,narrow:re,onEffort:c,shown:R})]}),a(og,{disabled:h||!!s,fast:R.fast,held:r,narrow:re,onFast:o(te=>d(te,{model:R.
model,provider:R.provider}),"onFast"),onManage:is(Q),speed:fe})]}):null]})}o(sg,"ModelPicker");function ig({ctx:e,stored:t,chat:n,disabled:r}){let s=Pr(n?.runtime??null);return a(sg,{ctx:e,confirm:n?.
pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Gf(t),"onCancelConfirm"),onConfirm:o(()=>{Xn(t,{confirmed:!0})},"onCon\
firm"),onEffort:o(i=>{Fa(t,{effort:i})},"onEffort"),onFast:o(i=>{Fa(t,{fast:i})},"onFast"),onPick:o((i,l)=>{Fa(t,{...i,fastOk:Vo(l.provider,l.caps)})},"onPick"),options:s,value:n?.info??null})}o(ig,"C\
hatModelPicker");function sp({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(sg,{ctx:e,draft:!0,disabled:i,effortLocked:!pl(t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(
l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(sp,"DraftModelPicker");var ip=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function gi(e){return`Build ${ip(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(gi,"buildPrompt");var as={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function bi({ctx:e,href:t,children:n,variant:r="link"}){return f(L,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(j,{name:"link-external",size:12})]})}o(bi,"ExternalLink");function ag({command:e}){return f("div",{style:{...md.row,gap:4},children:[a("code",{className:"font-mono",style:md.code,children:e}),
a(oa,{appearance:"icon",label:"Copy command",text:e})]})}o(ag,"CommandLine");async function _n(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
I.notify({kind:"info",message:s?n:t})}}o(_n,"revealOrCopy");function lg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(bi,{ctx:e,href:as.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(lg,"Footer");function ml({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(ml,"PageHead");function ls({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=B(!1);return a(yt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(L,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(j,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(ls,"AsyncButton");function ft({children:e}){return a("p",{className:"cs-lede",children:e})}o(ft,"Lede");function Ir({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Ir,
"Small");function cg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(cg,"Facts");var dg="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Le({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:dg,pathLength:100}),a("path",{className:"run",d:dg,pathLength:100})]}),a("span",{children:e})]})}
o(Le,"Working");function ap(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(ap,"playableSha");function lk(e){return e?.web?.buildId??ap(e)}o(lk,"playableIdentity");function cs(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=lk(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(cs,"playableUpdate");function ug(e,t){return t?.isError?pe(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":He(t.error,"run the player"):e?.
id===kt&&t?.data?.error?String(t.data.error):null}o(ug,"playerFailure");function Dr({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||ug(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(L,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(j,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Dr,"PlayerNotice");function pg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Le,{children:`Starting the player for ${e.title}…`})})}o(pg,"Starting");
var ck=8e3;function dk(e,t){let[n,r]=B(null);return O(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),ck);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(dk,"useFrameShown");function Or({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let m=dk(c??null,s),g=null;if(e){let b=n?.data;ug(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(ft,{children:b.error}),Et(e)?null:a(ls,{icon:"comme\
nt-discussion",run:o(()=>Sn(p,e,gi(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[m?null:a(pg,{game:e},"starting"),a(Vu,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(pg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Le,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}o(Or,"PlayerStage");function ds({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(ft,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(L,{onClick:t,size:"sm",variant:"default",children:[a(j,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(ds,"PlayerAway");var mg=0,xi=Ht(!0),ps=Ht({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),fg=he(null),gg=he(null),bg=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function pk(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||I.state.gateway.get()!=="open"||!t.isActive()||bg(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?I.requestProfile(i.route,Hn,c,d):I.request(Hn,c,d),"queryFn")}).catch(
()=>{})}o(pk,"recoverOpen");function xg(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[U,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:bg(l)+ +(l.state.fetchStatus!=="idle")}]));gg.set({target:t,isCurrent:n,attempts:i})}
o(xg,"recoverPlayerOpens");function hg(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(hg,"unavailable");function us({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=ze(xi)&&d,h=Re(),m=Z(gg);Z(I.state.connectionId??fg),Z(I.state.profile??fg);let g=Me(),[b,y]=B(null),[x,A]=B(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:hg(s,null),key:++mg})),
[w,v]=B(null),E=b?.key===x.key?b:null,K=hg(s,E),N=l&&u?cs(s,E):null,P=x.visit!==g&&(!E||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==
K||N&&N!==x.build,k=P&&r&&!!E&&w!==x.key,S=P&&!k?{target:c,visit:g,id:t,reload:n,enabled:r,empty:K,build:N,key:++mg}:x;S!==x&&A(S),O(()=>{k&&ka(()=>v(x.key))},[k,x.key,c,t,n,N]);let M=le(()=>[U,"playe\
r",...e?[e]:[],S.id,S.reload,S.key],[e,S]),R=we({queryKey:M,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:T,buildId:_,romSha256:F,builtAt:D}=R.data??
{};return O(()=>{if(!r||!u||!m)return;let Y=h.getQueryCache().find({queryKey:M,exact:!0}),z=m.attempts.get(Y);z&&(m.attempts.delete(Y),pk(h,Y,S.id,z,m))},[r,u,m,h,M,S.id]),O(()=>{r&&T&&y({key:S.key,url:T,
buildId:_,romSha256:F,builtAt:D})},[S.key,r,T,_,F,D]),{player:R,opened:`${S.target}:${S.id}:${S.reload}`}}o(us,"usePlayerQuery");var uk={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function lp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(lp,"targetKind");function fl(e,t){let n=lp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":uk[n]??"Part of the screen"}o(fl,"targetLabel");function yg(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(yg,"targetRect");async function ms(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await ct(Km,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:He(n,"save screenshots")}}}o(ms,"saveCapture");function mk(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(mk,"annotationText");async function hl(e,t,n,r=()=>!0){if(!t||Et(t)||!r())return;let{path:s,failure:i}=await ms(t,typeof n.image=="string"?n.image:"");r()&&(await Sn(e,t,mk(t,n,s),r),i&&I.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(hl,"annotateGame");async function gl(e,t,n,r=()=>!0){if(!t||Et(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await ms(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Sn(e,t,c,r),l&&I.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(gl,"askAboutGame");function wg(e){let[t,n]=B({}),r=e.frame.annotating;return O(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:be((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(et.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(et.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(et.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(et.MARK_REMOVE,{id:s}),"remove")}}o(wg,"useA\
nnotate");function vg(e){let t=yg(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(vg,"markPosition");function fk(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${lp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(fk,"markDetail");async function Ag({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){I.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await ms(t,d.image)),!!l())){if(!i()){c(u);return}hk({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(Ag,"sendMarks");function hk({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${fl(u.
name,u.role)}`,image:u.image,detail:fk(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);Va(e,d,p),l&&I.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(hk,"attachMarks");var kg={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function sr(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):kg[e.key]&&r.length?r[(s+kg[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(sr,"moveFocus");var Sg="[role^=menuitem]";function cp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=B(!1),d=G(null),p=G(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return O(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),m=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(Sg)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",m,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(j,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):sr(h,h.currentTarget,Sg),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(j,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(j,{name:"check",size:12}):null]},h.id))}):null]})}o(cp,"BarMe\
nu");var In=Object.freeze(["fit",2,3,4]),fs=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),gk=o(e=>({width:hd*e,height:gf*e}),"screenAt"),bk=o(e=>{let t=hd*e/xf;return{width:t,height:t/bf}},"deviceAt");function xk(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(xk,"largestStep");function Eg(e,t,n){let r=e==="device"?bk:gk,s=xk(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:In.filter(l=>l==="fit"||l<=s)}}o(Eg,"playerSize");function dt({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(j,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(dt,"BarButton");function yk({scale:e,fits:t,onScale:n}){
return a("span",{"aria-label":"Size",className:"cs-ip-seg",onKeyDown:o(s=>{let i=sr(s,s.currentTarget,"[role=radio]");i&&n(In[Number(i.dataset.index)])},"pick"),role:"radiogroup",children:In.map((s,i)=>a(
"button",{"aria-checked":s===e,"data-index":i,disabled:!t.includes(s),onClick:o(()=>n(s),"onClick"),role:"radio",tabIndex:s===e?0:-1,title:s==="fit"?"As big as fits, in whole steps":`${s} times the Ga\
me Boy screen`,type:"button",children:fs(s)},String(s)))})}o(yk,"ScalePicker");function Kg({title:e,hint:t,prefs:n,setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,panelToggle:p,onAnnotate:u,onShot:h,
onMore:m,onFull:g,onClose:b}){let y=s.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:`\
Playing ${e}`}),a("span",{className:"cs-faint cs-ip-hint",children:t}),a("span",{className:"cs-grow"}),n.view==="device"?y?a(cp,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,
checked:x.id===y.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:y.name}):null:a(yk,{fits:l,onScale:o(x=>r({scale:x}),"onScale"),scale:n.scale}),a(dt,{icon:"device-mobile",label:"\
Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device",text:"Chromatic"}),p,a("span",{className:"cs-ip-sep"}),a(dt,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${oe}`,onClick:u,text:"Annotate"}),a(dt,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(
()=>c.press("sound"),"onClick")}),a(dt,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(dt,{disabled:!d,icon:"devic\
e-camera",label:"Screenshot into the game's captures",onClick:h}),a(cp,{disabled:!d,icon:"ellipsis",items:[{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"d\
ebug-stop":"record",label:c.recording?"Stop recording":"Record a video"}],label:"More",onPick:m}),a(dt,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(dt,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(Kg,"ControlBar");function Ng({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(j,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(dt,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(dt,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(Ng,"AnnotateBar");function wk({mark:e,onColor:t}){let n=G(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(wk,"Colors");function vk({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:fl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:vg(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(j,{name:"close",size:12})})]}),e.colors?.length?
a(wk,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(vk,"MarkCard");function Cg({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(vk,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${oe}. Change its colours here to try them on the frozen frame.`})]})}o(
Cg,"AnnotatePanel");var Ak=[["← ↑ ↓ →","move"],["Z","A"],["X","B"],["Enter","Start"],["P","Select"]];function xl({className:e="cs-ip-keys"}){return a("div",{className:e,children:Ak.map(([t,n])=>f("span",{children:[
a("kbd",{children:t}),` ${n}`]},n))})}o(xl,"KeyHints");var kk={untested:`${oe} didn’t test this`,review:"Needs your review",failed:`Failed in ${oe}’s test`,reported:`Reported · ${oe} is on it`};function Sk({
item:e,build:t,asking:n,onToggle:r,onWorked:s,onWrong:i}){let l=e.state==="fixed"?`Fixed in #${t} · check it again`:kk[e.state];return f("li",{className:"cs-ip-check","data-state":e.state,children:[f(
"label",{children:[a("input",{checked:e.state==="done",disabled:e.state==="reported",onChange:o(c=>r(e,c.target.checked),"onChange"),type:"checkbox"}),f("span",{children:[a("span",{className:"cs-ip-ch\
eck-text",children:e.text}),l?a("em",{children:l}):null]})]}),n?f("div",{className:"cs-ip-ask",role:"group","aria-label":`What happened with ${e.text}`,children:[a("span",{children:"What happened?"}),
f("div",{className:"cs-row",children:[a(dt,{icon:"check",label:"It worked",onClick:o(()=>s(e),"onClick"),text:"It worked"}),a(dt,{icon:"comment-discussion",label:`Something's wrong: tell ${oe}`,onClick:o(
()=>i(e),"onClick"),primary:!0,text:"Something’s wrong"})]})]}):null]})}o(Sk,"CheckItem");var Ek=new Set(["untested","review","failed","fixed"]);function Kk({playtest:e,build:t,onWrong:n}){let[r,s]=B(
null),i=o((l,c)=>{c&&Ek.has(l.state)?s(r===l.key?null:l.key):e.tick(l.key,c)},"toggle");return a("ul",{className:"cs-ip-checks",children:e.items.map(l=>a(Sk,{asking:r===l.key,build:t,item:l,onToggle:i,
onWorked:o(c=>{s(null),e.tick(c.key,!0)},"onWorked"),onWrong:o(c=>{s(null),n(c)},"onWrong")},l.key))})}o(Kk,"Checklist");function Nk({ready:e,onAsk:t,onAnnotate:n,onShot:r}){return f("div",{className:"\
cs-row cs-ip-moment",children:[a(dt,{disabled:!e,icon:"comment-discussion",label:`Ask ${oe} about what the game shows now`,onClick:t,primary:!0,text:`Ask ${oe}`}),a(dt,{disabled:!e,icon:"inspect",label:"\
Annotate",onClick:n,text:"Annotate"}),a(dt,{disabled:!e,icon:"device-camera",label:"Screenshot",onClick:r})]})}o(Nk,"Moment");var bl=o(({children:e,extra:t=null})=>f("div",{className:"cs-ip-sh",children:[
a("span",{children:e}),t]}),"Heading");function Bg({layout:e,note:t,playtest:n,build:r,ready:s,onWrong:i,onAsk:l,onAnnotate:c,onShot:d}){let[p,u]=B(n.items.length?"try":t?"note":"controls"),h=Oo(),{done:m,
total:g}=n.counts,b={note:t?f("div",{className:"cs-ip-sec",children:[e==="side"?a(bl,{children:`${oe}’s note`}):null,a("p",{className:"cs-ip-note",children:t})]}):null,try:g?f("div",{className:"cs-i\
p-sec",children:[e==="side"?a(bl,{extra:a("b",{className:"cs-ip-count",children:`${m}/${g}`}),children:"Try this"}):null,a(Kk,{build:r,onWrong:i,playtest:n})]}):null,controls:f("div",{className:"cs-ip\
-sec",children:[e==="side"?a(bl,{children:"Controls"}):null,a(xl,{className:"cs-ip-keys stacked"})]})},y=f("div",{className:"cs-ip-sec",children:[e==="side"?a(bl,{children:"This moment"}):null,a(Nk,{onAnnotate:c,
onAsk:l,onShot:d,ready:s})]});if(e==="side")return f("aside",{"aria-label":"Play-test",className:"cs-ip-panel",children:[b.note,b.try,b.controls,y]});let x=[["try",g?`Try this · ${m}/${g}`:null],["no\
te",t?"Note":null],["controls","Controls"]].filter(([,w])=>w),A=b[p]?p:x[0][0];return f("div",{"aria-label":"Play-test",className:"cs-ip-panel tabs",children:[a("div",{"aria-label":"Play-test",className:"\
cs-ip-tabs",onKeyDown:o(w=>{let v=sr(w,w.currentTarget,"[role=tab]");v&&u(v.dataset.tab)},"onKeyDown"),role:"tablist",children:x.map(([w,v])=>a("button",{"aria-controls":`${h}-panel`,"aria-selected":w===
A,"data-tab":w,id:`${h}-${w}`,onClick:o(()=>u(w),"onClick"),role:"tab",tabIndex:w===A?0:-1,type:"button",children:v},w))}),a("div",{"aria-labelledby":`${h}-${A}`,id:`${h}-panel`,role:"tabpanel",children:b[A]}),
y]})}o(Bg,"PlaytestPanel");function Rg({counts:e,onOpen:t}){let n=e.complete;return f("button",{"aria-label":"Open the play-test panel",className:"cs-ip-fold",onClick:t,type:"button",children:[a(j,{name:"\
checklist",size:14}),e.total?a("span",{className:n?"cs-ip-pill ok":"cs-ip-pill",children:n?"✓":String(e.left)}):null,a("span",{className:"cs-ip-vt",children:n?"All checked":e.total?`Play-test · ${e.
left} left`:"Play-test"})]})}o(Rg,"FoldedPanel");var Pg="inlinePlayer",Mg={view:"screen",scale:"fit",finish:"",panel:!0},dp=he(null);function _g(e){let t={...Mg,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:In.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Mg.finish,panel:t.panel!==!1}}o(_g,"clean");var Tg=o(e=>dp.get()??_g(e.storage.get(Pg,null)),"current");function hs(e){
let t=Z(dp)??Tg(e),n=be(r=>{let s=_g({...Tg(e),...r});e.storage.set(Pg,s),dp.set(s)},[]);return[t,n]}o(hs,"usePlayerPrefs");async function Ig({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await ms(e,n);s()&&(i?Va(t,[{key:i,path:i,name:"this frame"}],r):(Yo(t,r),I.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(Ig,"attachFrame");async function Dg({bridge:e,game:t,stored:n,playtest:r,item:s,canUseBackend:i}){i()&&(r.report(s.key,s.text),await Ig({game:t,
stored:n,canUseBackend:i,image:await e.snap(),text:`When I tried “${s.text}”, `}))}o(Dg,"reportCheck");async function Og({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await Ig({game:t,stored:n,
canUseBackend:r,image:await e.snap(),text:`About what ${t.title} shows here: `})}o(Og,"askAboutMoment");var Ck=12,Gg=o(e=>String(e).trim().toLowerCase(),"keyOf"),Bk={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},Fg={failed:0,untested:1,review:1,todo:2};function Rk(e){
let t=o((s,i)=>(s??[]).map(l=>({key:Gg(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${Gg(s.id)}`,text:ei(s),state:Bk[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>Fg[s.state]-Fg[i.state])}o(Rk,"reportChecks");var pp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function Lg(e,t,n={}){
let r=n[t]??pp(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":"fixed",from:Number(l)}));for(let l of Rk(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.key]?"done":r.reported[l.
key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(Lg,"checklist");function jg(e,t,n,r){let s=e[t]??pp(),i={...s.ticks};return r?i[n]=!0:delete i[n],Ug({...e,[t]:{...s,ticks:i}})}
o(jg,"withTick");function zg(e,t,n,r){let s=e[t]??pp(),i={...s.ticks};return delete i[n],Ug({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(zg,"withReport");function Ug(e){let t=Object.keys(e).
map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,Ck).map(n=>[n,e[n]]))}o(Ug,"trim");function $g(e){let t=e.filter(r=>r.state==="done").length,n=e.filter(r=>r.state!=="done"&&r.state!==
"reported").length;return{done:t,total:e.length,left:n,complete:e.length>0&&t===e.length}}o($g,"progress");var qg="playtest",Mk=40,Wg=o(e=>{let t=e.storage.get(qg,null);return t&&typeof t=="object"?t:{}},"readAll");function Hg(e,t,n,r){let[s,i]=B(()=>Wg(e)[t]??{}),l=be(d=>{let p=Wg(e),u=d(p[t]??{}),h=Object.
entries(p).filter(([m])=>m!==t);e.storage.set(qg,Object.fromEntries([...h.slice(-(Mk-1)),[t,u]])),i(u)},[t]),c=le(()=>n?Lg(r,n,s):[],[r,n,s]);return{items:c,counts:$g(c),tick:be((d,p)=>l(u=>jg(u,n,d,p)),
[l,n]),report:be((d,p)=>l(u=>zg(u,n,d,p)),[l,n])}}o(Hg,"usePlaytest");var Tk=300,Pk=220,_k=34,Ik=16,Dk=760,Ok=.74;function Gk(e){let[t,n]=B({width:0,height:typeof window>"u"?800:window.innerHeight});return ue(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=typeof ResizeObserver=="function"?new ResizeObserver(s):null;return i?.observe(r),window.addEventListener("resize",s),s(),()=>{i?.disconnect(),window.removeEventListener(
"resize",s)}},[]),t}o(Gk,"useRoom");function Fk(e){let[t,n]=B(!1);return O(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscree\
nchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(Fk,"useFullScreen");function gs({ctx:e,game:t,stored:n,note:r,report:s,build:i,onClose:l,onFrame:c}){let d=`build:${t.id}`,p=Z(
jt),u=p===d,h=ze(xa);O(()=>{(p===null||p==="page")&&Yt(d)},[p,d]),O(()=>()=>En(d),[d]);let[m,g]=B(0),[b,y]=hs(e),x=h(),A=ze(xi)&&x,{key:w,canUseBackend:v}=ze(ps),{player:E,opened:K}=us({scope:"build",
id:t.id,reload:m,game:t,queryFn:ya(t.id,h),enabled:u,canRequest:x,followBuild:!0,target:w}),N=G(null),C=G(null),P=be(Ie=>{C.current=Ie,c(Ie)},[c]),k=G(null),S=`${K}:${E.data?.buildId??E.data?.romSha256}`,
M=u&&E.data?.url?`${S}:${E.data.url}`:null,R=G([]);O(()=>{let Ie=R.current.filter(_e=>_e.frame===C.current);if(R.current=A?[]:Ie,A)for(let _e of Ie)_e.submit()},[M,A]);let T=vr({ctx:e,frameKey:M,frameRef:C,
scopeRef:N,visible:u}),_=wg(T),F=Hg(e,t.id,i?.n??null,s),{aside:D}=ze(Tr),[Y,z]=B(()=>!D&&(F.counts.left>0||b.panel&&!F.counts.complete)),[$,W]=B(!1),fe=Gk(N),V=Fk(k),J=_.active||Y,ie=!!D&&!J,xe=!ie&&
fe.width>0&&fe.width<Dk,re=F.counts.complete,Ge=G(b.panel);O(()=>{Ge.current!==b.panel&&(Ge.current=b.panel,z(b.panel))},[b.panel]),O(()=>{re&&z(!1)},[re]),O(()=>{if(!_.active)return;let Ie=o(_e=>{_e.
key==="Escape"&&!_e.target?.closest?.("textarea, input")&&_.cancel()},"escape");return window.addEventListener("keydown",Ie),()=>window.removeEventListener("keydown",Ie)},[_.active]);let ae=E.data?.skins??
[],Q=G(null),ee=o(Ie=>ae.some(_e=>_e.id===Ie),"has"),ge=Q.current?.frame===M?Q.current.id:null,Ee=ee(b.finish)?b.finish:ge??E.data?.skin??"";ee(Ee)&&(Q.current={frame:M,id:Ee});let te=le(()=>`view=${b.
view}&color=${Ee}`,[M]),Oe=!!E.data?.url&&T.frame.ready,ye=o(()=>{T.send(et.VIEW,{view:b.view}),T.send(et.FINISH,{id:Ee})},"sync");O(()=>{Oe&&ye()},[Oe,b.view,Ee]);let Te=ie?Pk:xe?0:J?Tk:_k,Pe=V?{width:screen.
width,height:screen.height}:{width:Math.max(160,fe.width-Te-2*Ik),height:Math.max(144,Math.round(fe.height*Ok))},de=Eg(b.view,b.scale,Pe);O(()=>{ie&&N.current?.scrollIntoView?.({block:"end"})},[ie,de.
height]);let it=o(()=>{z(!Y),y({panel:!Y})},"togglePanel"),ut={onAsk:o(()=>{Og({bridge:T,game:t,stored:n,canUseBackend:v})},"onAsk"),onAnnotate:_.start,onShot:o(()=>T.press("screenshot"),"onShot")},Lt=o(
async()=>{let Ie=C.current;if(Ie){W(!0);try{await Ag({bridge:T,build:i?.n??null,game:t,notes:_.notes,stored:n,canUseBackend:v,sameFrame:o(()=>C.current===Ie,"sameFrame"),defer:o(_e=>R.current.push({frame:Ie,
submit:_e}),"defer")})}finally{W(!1)}}},"done"),gt=_.active?a(Cg,{annotate:_,layout:xe?"tabs":"side"}):Y?a(Bg,{...ut,build:i?.n??null,layout:xe?"tabs":"side",note:r,onWrong:o(Ie=>{Dg({bridge:T,game:t,
item:Ie,playtest:F,stored:n,canUseBackend:v})},"onWrong"),playtest:F,ready:Oe}):ie?f("div",{className:"cs-ip-aside",children:[a(xl,{}),D]}):xe?null:a(Rg,{counts:F.counts,onOpen:it}),nn=_.active?a(Ng,{
busy:$,count:_.marks.length,onCancel:_.cancel,onDone:o(()=>{Lt()},"onDone"),title:t.title}):a(Kg,{...ut,fits:de.fits,finish:Ee,frame:T.frame,hint:T.focused?"keys go to the game":"click the game to pla\
y",onClose:l,onFull:o(()=>{k.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Ie=>Ie==="restart"?T.press("restart"):T.press("record-video"),"onMore"),panelToggle:a(dt,{icon:"checkli\
st",label:"Play-test panel",onClick:it,pressed:Y,text:"Play-test"}),prefs:b,ready:Oe,setPrefs:y,skins:ae,title:t.title}),rn=u?f("div",{className:"cs-ip-stage",children:[a(Dr,{game:t,onRefresh:o(()=>g(
Ie=>Ie+1),"onRefresh"),player:E,refreshing:E.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,ref:k,children:a("div",{className:"cs-ip-fit",style:{width:`${de.width}px`,height:`${de.height}\
px`},children:a(Or,{ctx:e,frameKey:S,frameRef:P,game:t,player:E,query:te,ready:Oe,visible:!0})})})]}):a(ds,{onBring:o(()=>Yt(d),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`\
Play ${t.title}`,className:xe?"cs-ip narrow":"cs-ip",ref:N,children:[nn,f("div",{className:"cs-ip-body",children:[rn,xe?null:gt]}),xe?gt:null,J||ie?null:a(xl,{})]})}o(gs,"InlinePlayer");var yl=new Map,yi;function Lk(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return yi??=new IntersectionObserver(n=>{for(let r of n)yl.get(r.target)?.(r.isIntersecting)}),yl.set(e,t),yi.
observe(e),()=>{yl.delete(e),yi.unobserve(e),yl.size||(yi.disconnect(),yi=null)}}o(Lk,"observe");function bs(e=!0){let t=G(null),[n,r]=B(!1);return O(()=>e&&t.current?Lk(t.current,r):void 0,[e]),[t,n]}
o(bs,"useOnScreen");var jk={get:o(()=>null,"get")};function Yg(e,t){let n=Z(I.state.profile??jk),r=at().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=we({queryKey:[U,"gameImage",r,i,s],queryFn:o(async()=>{let c=await ct(
Mm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(Yg,"useGameImageQuery");function wl(e,t){return Yg(e,t).image}o(wl,"useGameImage");function Gr(e){let[t,n]=bs(!!e?.imageVersion),{image:r,pending:s}=Yg(
e,n);return[t,r,s]}o(Gr,"useVisibleGameImage");function Qg({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Qg,"Screen");function Dn(e,t=!1){return!!(e?.webExport&&ap(e)||t&&e?.rom)}o(Dn,"canPlayInBuild");function zk({game:e}){let[t,n]=Gr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Qg,{className:"cs-b-p\
c-img",game:e,image:n})})}o(zk,"PlayScreen");function yo({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(zk,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(j,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(yo,"PlayCard");function Vg(e=null,t=void 0){let n=he(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=De(da,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.
set(pe(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Ho.get(),since:n,capture:s,startedChat:e}}o(Vg,"selectionState");async function up(e,t){let n=Vg(e,t);return await n.
capture(),n}o(up,"playerSelection");function vl(){let e=he(Vg()),t=he(null),n=null,r=o(i=>Wo(`build:${t.get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,
accept:s,leave:r,async choose(i){let l=i?up():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}o(vl,"createBuildPlayerVisit");function Jg({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,c=Z(t),d=be(v=>t.
set(v?l:null),[t,l]),{openFor:p,since:u,capture:h}=Z(e),m=Z(u),g=Z(Ho),b=g[l],y=b?.fromHistory?b:null;O(()=>{h()},[h,y]),O(()=>{if(!l||s?.busy||s?.opening)return;let v=e.get(),E=b&&b.seq>(v.seen[l]?.seq??
0),K=v.startedChat&&[b?.sessionId,b?.conversationId].some(C=>C===v.startedChat||Jt.get(C)===v.startedChat),N=Number.isFinite(b?.t)?typeof m=="number"&&b.t>m:!y&&m!==void 0;v.since===u&&E&&(K||N)&&e.set(
{...v,openFor:l,seen:g})},[e,l,g,b,y,u,m,s?.busy,s?.opening]);let x=m!==void 0,A=i&&!s?.busy&&!s?.opening&&!s?.missing&&!s?.failure;return{playerOpen:!!(x&&A&&l&&p===l&&Dn(r,c===l)),onFrame:d,onPlay:o(
()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.set({...e.get(),openFor:null,seen:Ho.get()})),"onClosePlayer")}}o(Jg,"useInlinePlayer");function Xg({chat:e,onStop:t}){let n=en(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${oe} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${oe} is ${st(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${oe} is writing`:e.activity==="compacting"?`${oe} is tidying up the conversation`:e.activity==="prepa\
ring"?`${oe} is getting the next step ready`:`${oe} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${oe} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:os(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(L,{onClick:o(()=>Nn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(L,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Xg,"BuildStatus");var Uk=new Set(["project_create","project_create_blank","project_select"]);function Zg(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(Uk.has(ot(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Zg,"rootOf");var mp=o(e=>Ia(e)&&!e.assetChange,"canSendAssetChange"),fp=o(e=>!!(e?.busy||e?.assetChange),"assetRestoreBlocked");async function eb(e,t,n,r){if(!mp(Ne.get()[e]))return!1;let s={path:r[0].path,text:n};
Se(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{let u=Ne.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&ts(s.path),Se(e,h=>({...h,assetChange:null,
...c?{lastAssetChange:s}:{}})))},"finish"),p=Ne.listen(d);try{return c=await po(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(eb,"sendAssetChange");var wi=Symbol("live image");function tb({path:e,original:t,edit:n,info:r,onRefresh:s,root:i,canRestore:l}){let c=le(()=>({}),[i,e,t,n]),[d,p]=B({scope:c,picked:null}),[u,h]=B(!1);d.scope!==c&&p({scope:c,
picked:null});let m=be(P=>{p(k=>k.scope===c?{scope:c,picked:P}:k)},[c]),g=be(()=>m(wi),[m]),b=(d.scope===c?d.picked:null)??(n?wi:null),{state:y,asset:x}=Xt(e,b===wi?null:b?`kept:${b}`:t),A=r?.versions??
[],w=A.find(P=>P.current)?.id??null,v=(b===wi?null:b)??x?.versionId??null,E=A.find(P=>P.id===v)??null,K=E?A.indexOf(E)+1:null,N=b!==wi&&!!(E&&w&&E.id!==w);return{currentId:w,loaded:x,older:N,restore:o(
async()=>{if(!(!E||u||!l())){h(!0);try{let P=await De(la,{path:e,root:i,version:E.id},2e4);if(!P?.ok)throw new Error(P?.error??"It could not be restored.");ts(e,P.path),g(),I.notify({kind:"success",message:`\
v${K} is back in the game. Build again to play it.`}),s()}catch(P){I.notify({kind:"error",message:P instanceof Error?P.message:String(P)})}finally{h(!1)}}},"restore"),restoring:u,setPicked:m,showLive:g,
shownEntry:E,shownId:v,shownNumber:K,state:y,versions:A}}o(tb,"useVersionHistory");function vi(e){return e?.at?Tn(e.at):""}o(vi,"versionTime");function $k({path:e,entry:t,number:n,selected:r,onPick:s}){
let{state:i,asset:l}=Xt(e,`kept:${t.id}`);return f("button",{"aria-label":`Version ${n}${t.current?", in the game now":""}`,"aria-pressed":r,className:`cs-v-ver${r?" on":""}`,onClick:o(()=>s(t.id),"on\
Click"),title:`v${n} · ${vi(t)}${t.current?" · in the game now":""}`,type:"button",children:[i==="ok"?a(Bn,{loaded:l}):a("span",{className:"cs-v-ver-ph"}),a("b",{children:`v${n}`}),t.current?a("i",{
"aria-hidden":!0,className:"cs-v-now"}):null]})}o($k,"VersionThumb");function nb({path:e,version:t,working:n}){let{versions:r,shownId:s,setPicked:i}=t;return r.length?f("div",{className:"cs-v-vers",children:[
a("span",{className:"cs-eyebrow",children:"Versions"}),...r.map((l,c)=>a($k,{entry:l,number:c+1,onPick:i,path:e,selected:l.id===s},l.id)),n?f("span",{className:"cs-v-ver pending",title:"Being made now",
children:[a("span",{className:"cs-b-spin"}),a("b",{children:`v${r.length+1}`})]}):null]}):null}o(nb,"VersionHistory");function rb({asset:e,checks:t,copyColour:n,gameColours:r,info:s,kind:i,palette:l,setGameColours:c,version:d,restoreBlocked:p}){let{currentId:u,older:h,restore:m,restoring:g,setPicked:b,shownEntry:y,shownNumber:x,
versions:A}=d,w=e.step||e.at?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:e.step==="In the reply"?`Shown by ${oe}`:`Made by ${oe}`}),e.ask?a("span",{className:"\
cs-v-quote",children:`“${e.ask.length>140?`${e.ask.slice(0,140)}…`:e.ask}”`}):null,a("span",{className:"cs-faint",children:[e.at?Tn(e.at):"",e.step&&e.step!=="In the reply"?e.step:""].filter(Boolean).
join(" · ")})]}):null;return[h?f("div",{className:"cs-v-note",children:[a("span",{children:`This is v${x} from ${vi(y)}. The game uses v${A.findIndex(v=>v.current)+1}.`}),f("div",{className:"cs-row",
style:{gap:6},children:[a(L,{disabled:g||p,onClick:o(()=>{m()},"onClick"),size:"sm",children:g?"Restoring…":`Restore v${x}`}),a(L,{onClick:o(()=>b(u),"onClick"),size:"sm",variant:"ghost",children:"S\
how the current one"})]})]},"older"):null,w?a("div",{children:w},"made"):null,i==="sprite"&&s?.palette?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"In-game\
 palette"}),f("div",{className:"cs-row",style:{gap:8},children:[a("div",{className:"cs-v-pal",children:s.palette.colors.map((v,E)=>a("button",{onClick:o(()=>{n(v)},"onClick"),style:{background:v},title:`${v}${E===
2?" (not used by sprites)":""}`,type:"button"},E))}),s.palette.name?a("span",{className:"cs-tag",children:s.palette.name}):null]}),f("label",{className:"cs-v-toggle",children:[a("input",{checked:r,onChange:o(
v=>c(v.target.checked),"onChange"),type:"checkbox"}),"Show it in these colours"]})]},"palette"):null,l.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:`\
Colours in the file · ${l.length}${l.length>=32?"+":""}`}),a("div",{className:"cs-v-sw",children:l.map(v=>a("button",{onClick:o(()=>{n(v)},"onClick"),style:{background:v},title:`${v} · click to copy`,
type:"button"},v))})]},"colours"):null,t.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Checks"}),...t.map((v,E)=>f("span",{className:`cs-v-check${v.ok?
"":" bad"}`,children:[a(j,{name:v.ok?"check":"warning",size:12}),v.text]},E))]},"checks"):null,i==="cover"?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Sho\
wn on"}),a("span",{className:"cs-v-text",children:"Its Games page card and the Build page"})]},"shown"):s?.usedIn?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"\
Used in"}),...s.usedIn.length?s.usedIn.map(v=>f("span",{className:"cs-v-text",children:[a("b",{children:v.scene}),` · ${v.count>1?`${v.count}: `:""}${v.as.join(", ")}`]},v.sceneId)):[a("span",{className:"\
cs-faint",children:"Not placed in any scene yet"},"none")]]},"used"):null]}o(rb,"AssetDetails");function ob({active:e,area:t,asks:n,change:r,disabled:s,image:i,kind:l,loaded:c,name:d,onArea:p,onSend:u,path:h,progress:m,shownView:g,version:b}){let[y,x]=B(""),[A,w]=B(!0),v=G(null),{older:E,shownEntry:K,
shownNumber:N}=b,C=e&&!r;if(O(()=>{C&&v.current?.focus()},[C]),!e)return null;let P=o(async()=>{let k=y.trim();if(!k||!u||s)return;let S=[];t&&i&&S.push(`Only change the area from (${t.x}, ${t.y}) to \
(${t.x+t.w-1}, ${t.y+t.h-1}), in pixels of the ${i.naturalWidth}×${i.naturalHeight} image. Keep everything outside it exactly as it is.`),E&&K&&S.push(`Start from version ${N} (from ${vi(K)}), kept a\
t ${K.file}. The file in the game is a newer version.`),A&&(l==="sprite"||l==="background")&&S.push("When it is done, build the game and show it to me with chromatic_present_game.");let M=S.length?`${k}\


${S.map(R=>`- ${R}`).join(`
`)}`:k;await u(M,t?`${k} (the marked area)`:k,[{path:h,name:c?.name??vt(h)}])&&x("")},"send");return r?[f("div",{className:"cs-v-card",children:[a("span",{className:"cs-faint",children:"You asked"}),a(
"span",{className:"cs-v-text",children:r.text})]},"asked"),f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Progress"}),...(m.length?m:[]).map(k=>f("span",{className:`\
cs-v-step ${k.state}`,children:[k.state==="running"?a("span",{className:"cs-b-spin"}):a(j,{name:k.state==="failed"?"error":"check",size:12}),st(k)[k.state==="running"?0:1]]},k.id)),m.length?null:a("sp\
an",{className:"cs-faint",children:"Starting…"})]},"progress"),a("span",{className:"cs-grow"},"grow"),a("span",{className:"cs-faint",children:"You can close this. The new version shows up here and i\
n the chat."},"close")]:[a("textarea",{className:"cs-v-input",disabled:!u,onChange:o(k=>x(k.target.value),"onChange"),onKeyDown:o(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),
P())},"onKeyDown"),placeholder:u?`What should ${oe} change in ${d}?`:"Open this game’s conversation to ask for changes.",ref:v,rows:4,value:y},"input"),t?f("div",{className:"cs-row cs-v-sec",style:{
gap:6},children:[a("span",{className:"cs-v-text",children:`Only the marked area · ${t.w}×${t.h}`}),a("span",{className:"cs-grow"}),a(L,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"ghost",children:"\
Clear"})]},"area"):g==="Image"||g==="Sheet"?a("span",{className:"cs-faint",children:"Drag on the picture to change just one area."},"area"):null,E?a("span",{className:"cs-faint",children:`It starts fr\
om v${N}, the version shown.`},"from"):null,l==="sprite"||l==="background"?f("label",{className:"cs-v-toggle",children:[a("input",{checked:A,onChange:o(k=>w(k.target.checked),"onChange"),type:"checkbo\
x"}),"Build and show the game after"]},"rebuild"):null,f(L,{disabled:!u||s||!y.trim(),onClick:o(()=>{P()},"onClick"),size:"sm",children:[`Send to ${oe}`,a("span",{className:"cs-v-kbd",children:"↵"})]},
"send"),a("span",{className:"cs-grow"},"grow"),n.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Asked before"}),...n.slice(-4).map((k,S)=>a("span",{className:"\
cs-faint",title:k,children:`“${k.length>80?`${k.slice(0,80)}…`:k}”`},S))]},"asks"):null]}o(ob,"ChangeForm");function sb(e,t,n){if(!e)return[];let r=e.naturalWidth,s=e.naturalHeight,i=[];try{let l=document.createElement("canvas");l.width=r,l.height=s;let c=l.getContext("2d");c.drawImage(e,0,0);let{data:d}=c.
getImageData(0,0,r,s),p=o((m,g)=>{let b=(g*r+m)*4;return d[b+3]<128?-1:d[b]<<16|d[b+1]<<8|d[b+2]},"colour"),u=o((m,g,b)=>{let y=0,x=0,A=new Set;for(let w=0;w+g<=s;w+=g)for(let v=0;v+m<=r;v+=m){let E=new Set,
K="";for(let N=w;N<w+g;N+=1)for(let C=v;C<v+m;C+=1){let P=p(C,N);K+=`${P},`,b(P)||E.add(P)}A.add(K),y=Math.max(y,E.size),x+=E.size>(b===h?4:3)?1:0}return{worst:y,over:x,unique:A.size}},"tileColours"),
h=o(()=>!1,"noSkip");if(t==="sprite"){let m=u(8,16,b=>b===-1||b===6684416||b>>16<130&&(b>>8&255)>215&&(b&255)<80);i.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more than 3\
 colours (the hardware shows 3 + transparent)`}:{ok:!0,text:`At most ${m.worst} colours per 8×16 tile`});let g=n?.sprite;if(g){let b=g.canvasWidth%8===0&&g.canvasHeight%16===0,y=g.canvasWidth/8*Math.
max(1,g.canvasHeight/16);i.push(b?{ok:!0,text:`${y} hardware ${y===1?"object":"objects"} per frame (8×16 mode)`}:{ok:!1,text:`Frame is ${g.canvasWidth}×${g.canvasHeight}: not a multiple of 8×16`}),
g.numTiles!=null&&i.push({ok:!0,text:`${g.numTiles} tiles in video memory`})}}else if(t==="background"){let m=u(8,8,h);i.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more t\
han 4 colours`}:{ok:!0,text:`At most ${m.worst} colours per 8×8 tile`}),i.push(m.unique>192?{ok:!1,text:`${m.unique} unique tiles (keep it at 192 or fewer)`}:{ok:!0,text:`${m.unique} unique tiles of \
192`})}else if(t==="cover"){let m=new Set,g=!1;for(let b=0;b<s;b+=1)for(let y=0;y<r;y+=1){let x=p(y,b);x===-1?g=!0:m.add(x)}i.push(r===160&&s===144?{ok:!0,text:"160×144, the Chromatic screen size"}:{
ok:!1,text:`${r}×${s}: covers are 160×144`}),i.push(m.size<=32?{ok:!0,text:`${m.size} colours (32 at most)`}:{ok:!1,text:`${m.size} colours: covers use 32 at most`}),i.push(g?{ok:!1,text:"Has transp\
arent pixels: covers are opaque"}:{ok:!0,text:"Opaque"})}}catch{return[]}return i}o(sb,"artChecks");var hp={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};function ib(e,t,n){let r=ze(zt),[s,i]=B(null);return O(()=>{if(!e){
i(null);return}let l=!0;return De(om,{path:e,root:r},2e4).then(c=>l&&i(c?.ok?{path:e,root:r,answer:c}:null)).catch(()=>l&&i(null)),()=>{l=!1}},[e,r,t,n]),s&&s.path===e&&s.root===r?s.answer:null}o(ib,"\
useAssetInfo");function ab(e,t){let n=ze(zt),r=$d(),[s,i]=B({}),l=e.join(`
`);return O(()=>{let c=!0;i({});let d=e.map(p=>Ud(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(ab,"useImages");function lb({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=ab(s,`scene:${r}`),l=G(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ue(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let b=(Number(m.x)||0)*8-Wd(m.canvasWidth),y=((Number(m.y)||0)+
1)*8-m.canvasHeight;uo(u,Cr(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:b*t,scale:t,top:y*t,width:m.canvasWidth}),n&&m.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,y*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),u.restore())}},[e,i,t,n,r,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(lb,"SceneCanvas");function cb({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ver-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,
n?.genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(cb,"CoverInGame");function Al({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=G(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return ue(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let m=Cr(e,i);l&&(h.globalAlpha=.28,uo(h,m,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),uo(h,
m,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Al,"SpriteFrameCanvas");var Ai=[1,2,3,4,6,8,12,16];function db(e){let[t,n]=B({width:0,height:0});return ue(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");if(s(),typeof ResizeObserver>
"u")return;let i=new ResizeObserver(s);return i.observe(r),()=>i.disconnect()},[]),t}o(db,"useBoxSize");function pb(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min((e.width-r)/t,(e.
height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(pb,"fitScale");function ub({image:e,scale:t,grid:n,gridSize:r=[8,8],area:s,onArea:i,picking:l}){let c=G(null),d=e?e.naturalWidth:0,
p=e?e.naturalHeight:0,u=o(h=>{let m=h.currentTarget.getBoundingClientRect();return{x:Math.max(0,Math.min(d,Math.round((h.clientX-m.left)/t))),y:Math.max(0,Math.min(p,Math.round((h.clientY-m.top)/t)))}},
"point");return f("div",{className:`cs-v-canvas${l?" picking":""}`,onPointerDown:l?h=>{h.currentTarget.setPointerCapture?.(h.pointerId),c.current=u(h),i({x:c.current.x,y:c.current.y,w:0,h:0})}:void 0,
onPointerMove:l?h=>{if(!c.current)return;let m=u(h);i({x:Math.min(m.x,c.current.x),y:Math.min(m.y,c.current.y),w:Math.abs(m.x-c.current.x),h:Math.abs(m.y-c.current.y)})}:void 0,onPointerUp:l?()=>{c.current=
null,i(h=>h&&h.w>=2&&h.h>=2?h:null)}:void 0,style:{height:`${p*t}px`,width:`${d*t}px`},children:[e?a(dh,{frame:{x:0,y:0,w:d,h:p},image:e,scale:t}):null,n&&t>=2?a("span",{"aria-hidden":!0,className:"cs\
-v-grid",style:{backgroundSize:`${r[0]*t}px ${r[1]*t}px`}}):null,s?a("span",{"aria-hidden":!0,className:"cs-v-area",style:{height:`${s.h*t}px`,left:`${s.x*t}px`,top:`${s.y*t}px`,width:`${s.w*t}px`},children:a(
"em",{children:`${s.w}×${s.h} at ${s.x}, ${s.y}`})}):null]})}o(ub,"ImageStage");function mb({area:e,children:t,kind:n,picking:r,running:s,shownView:i,stageRef:l,working:c,playback:d,scenePicker:p}){let u=G(null),{animation:h,animations:m,colors:g,frame:b,frames:y,image:x,onion:A,
playing:w,setAnimationIndex:v,setFrame:E,setOnion:K,setPlaying:N,sprite:C}=d,{scene:P,scenes:k,setSceneIndex:S}=p,M=[];return i==="Animation"&&m.length&&M.push(a("div",{className:"cs-v-float tl",children:m.
map((R,T)=>a("button",{"aria-pressed":R===h,className:`cs-v-chip${R===h?" on":""}`,onClick:o(()=>v(T),"onClick"),type:"button",children:R.name},R.slot))},"anims"),f("div",{className:"cs-v-float tr",children:[
a("button",{"aria-label":w?"Pause":"Play",className:"cs-v-chip",onClick:o(()=>N(R=>!R),"onClick"),type:"button",children:a(j,{name:w?"debug-pause":"play",size:12})}),a("span",{className:"cs-v-chip qui\
et",title:"The speed the game plays it at",children:C?.animSpeed!=null&&Number(C.animSpeed)<255?`${Math.round(60/(Number(C.animSpeed)+1)*10)/10} fps`:"Not animated in game"}),a("button",{"aria-pressed":A,
className:`cs-v-chip${A?" on":""}`,onClick:o(()=>K(R=>!R),"onClick"),type:"button",children:"Onion skin"})]},"play"),y.length>1?a("div",{className:"cs-v-float bottom",children:y.map((R,T)=>a("button",
{"aria-label":`Frame ${T+1}`,"aria-pressed":T===b,className:`cs-v-frame${T===b?" on":""}`,onClick:o(()=>{N(!1),E(T)},"onClick"),type:"button",children:a(Al,{colors:g,flip:h.flip,image:x,scale:Math.max(
1,Math.floor(36/Math.max(C.canvasWidth,C.canvasHeight))),sprite:C,tiles:R})},T))},"frames"):null),i==="In game"&&n!=="cover"&&k.length&&M.push(f("div",{className:"cs-v-float tl",children:[...k.map((R,T)=>a(
"button",{"aria-pressed":R===P,className:`cs-v-chip${R===P?" on":""}`,onClick:o(()=>S(T),"onClick"),type:"button",children:R.name},R.id??T))]},"scenes"),a("span",{className:"cs-v-float br cs-v-chip qu\
iet",children:"As the scene starts, from the project files"},"note")),r&&!e&&M.push(a("span",{className:"cs-v-float bottom cs-v-chip quiet",children:"Drag on the picture to mark the area to change"},"\
hint")),c&&M.push(f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:s?`${oe}: ${st(s)[0]}`:`${oe} is working on it`})]},"working")),f("div",{className:`c\
s-v-stage${n==="sprite"&&i!=="In game"?" checker":""}`,children:[a("div",{className:`cs-v-scroll${r?"":" pannable"}`,onPointerDown:o(R=>{let T=l.current;r||R.button!==0||!T||T.scrollWidth<=T.clientWidth&&
T.scrollHeight<=T.clientHeight||(u.current={x:R.clientX,y:R.clientY,left:T.scrollLeft,top:T.scrollTop},T.setPointerCapture?.(R.pointerId))},"onPointerDown"),onPointerMove:o(R=>{let T=l.current;u.current&&
T&&(T.scrollLeft=u.current.left-(R.clientX-u.current.x),T.scrollTop=u.current.top-(R.clientY-u.current.y))},"onPointerMove"),onPointerUp:o(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"\
cs-v-stage-in",children:t})}),...M]})}o(mb,"StageViewport");function fb({ctx:e,assets:t,index:n,onIndex:r,onClose:s,onSend:i,opener:l,chat:c,root:d,game:p,stored:u,turns:h}){let m=t[n],g=m?.path??null,[b,y]=B(0),x=c?.lastAssetChange,[A,w]=B(()=>({last:x,byPath:new Map}));
x&&A.last!==x&&w({last:x,byPath:new Map(A.byPath).set(x.path,x)});let v=A.byPath.get(g),E=ib(g,b,v),K=Xt(g,m?.version),N=tb({path:g,original:m?.version,edit:v,info:E,root:d,canRestore:o(()=>!fp(Ne.get()[u]),
"canRestore"),onRefresh:o(()=>y(ne=>ne+1),"onRefresh")}),{state:C,loaded:P,shownNumber:k}=N,S=Hd(P?.dataUrl),M=E?.kind??(P?.sprite?"sprite":K.asset?.kind)??"image",R=E?.sprite??null,T=le(()=>ih(R),[R]),
_=E?.scenes??[],F=M==="cover"?["Image","In game"]:M==="sprite"?[...T.length?["Animation"]:[],"Sheet",..._.length?["In game"]:[]]:M==="background"&&_.length?["Image","In game"]:["Image"],[D,Y]=B(null),
z=F.includes(D)?D:F[0],[$,W]=B("Details"),[fe,V]=B("fit"),[J,ie]=B(!1),[xe,re]=B(null),[Ge,ae]=B(!0),[Q,ee]=B(0),[ge,Ee]=B(0),[te,Oe]=B(!0),[ye,Te]=B(!1),[Pe,de]=B(0),it=G(null),ut=db(it),Lt=G(null),gt=le(
()=>S?ph(S,32):[],[S]),nn=le(()=>sb(S,M,E),[S,M,E]),rn=R?.name||P?.sprite?.name||P?.name||vt(g??""),Ie=T[Math.min(Q,Math.max(0,T.length-1))]??null,_e=Ie?.frames??[],Mt=Ya(R?.animSpeed),At=Ge?E?.palette?.
colors:null,Jr=c?.assetChange,bn=Jr?.path===g,mt=N.restoring||!mp(c),xn=[...new Set(t.filter(ne=>ne.path===g&&ne.ask).map(ne=>ne.ask))];O(()=>{Y(null),re(null),Ee(0),ee(0),de(0),V("fit")},[g,m?.version]),
O(()=>Ee(0),[Q]),O(()=>{if(!T.length)return;let ne=T.findIndex(q=>/walk|run|moving/i.test(q.name)&&q.frames.length>1);ee(ne===-1?Math.max(0,T.findIndex(q=>q.frames.length>1)):ne)},[T]),O(()=>{if(z!=="\
Animation"||!te||_e.length<2)return;let ne=setInterval(()=>Ee(q=>(q+1)%_e.length),Mt);return()=>clearInterval(ne)},[z,te,_e.length,Mt]),O(()=>{$!=="Change"&&re(null)},[$]),ue(()=>{let ne=l??document.activeElement,
q=Lt.current;return q?.focus({preventScroll:!0}),()=>{let ce=document.activeElement;ne?.isConnected&&(q?.contains(ce)||ce===document.body)&&ne.focus({preventScroll:!0})}},[l]);let Tt=_[Math.min(Pe,Math.
max(0,_.length-1))]??null,yn=S?.naturalWidth??0,Un=S?.naturalHeight??0;z==="Animation"&&R?(yn=R.canvasWidth,Un=R.canvasHeight):z==="In game"&&Tt&&(yn=(Number(Tt.width)||20)*8,Un=(Number(Tt.height)||18)*
8);let Io=pb(ut,yn,Un,z==="Animation"?140:48),Ze=fe==="fit"?Io:fe,rt=z!=="In game"||M!=="cover";if(O(()=>{let ne=o(q=>{let ce=/^(TEXTAREA|INPUT|SELECT)$/.test(q.target?.tagName??"");if(q.key==="Escape")
q.preventDefault(),xe?re(null):s();else{if(ce)return;q.key==="ArrowRight"&&t.length>1?(q.preventDefault(),r((n+1)%t.length)):q.key==="ArrowLeft"&&t.length>1?(q.preventDefault(),r((n-1+t.length)%t.length)):
(q.key===","||q.key===".")&&z==="Animation"&&_e.length>1?(q.preventDefault(),Oe(!1),Ee(ve=>(ve+(q.key==="."?1:_e.length-1))%_e.length)):q.key===" "&&z==="Animation"&&!q.target?.closest?.("button")?(q.
preventDefault(),Oe(ve=>!ve)):q.key==="+"||q.key==="="?V(ve=>Ai.find(Be=>Be>(ve==="fit"?Ze:ve))??16):q.key==="-"&&V(ve=>[...Ai].reverse().find(Be=>Be<(ve==="fit"?Ze:ve))??1)}},"onKey");return window.addEventListener(
"keydown",ne),()=>window.removeEventListener("keydown",ne)},[xe,t.length,Ze,_e.length,n,s,r,z]),O(()=>{let ne=it.current;if(!ne||!rt)return;let q=o(ce=>{ce.preventDefault(),V(ve=>{let Be=ve==="fit"?Ze:
ve;return ce.deltaY<0?Ai.find(We=>We>Be)??16:[...Ai].reverse().find(We=>We<Be)??1})},"onWheel");return ne.addEventListener("wheel",q,{passive:!1}),()=>ne.removeEventListener("wheel",q)},[rt,Ze]),!m)return null;
let wn=o(async()=>{try{let ne=await(await fetch(P.dataUrl)).blob();await navigator.clipboard.write([new ClipboardItem({[ne.type]:ne})]),I.notify({kind:"success",message:"Image copied"})}catch{let ne=await e.
os?.writeClipboard?.(g).catch(()=>!1);I.notify({kind:"info",message:ne?"The image could not be copied, so its path was.":"The image could not be copied."})}},"copyImage"),Xr=o(async ne=>{let q=await e.
os?.writeClipboard?.(ne).catch(()=>!1);I.notify({kind:q?"success":"info",message:q?`${ne} copied`:ne})},"copyColour"),gr=bn?h.findLast(ne=>ne.user?.assetChange===Jr):null,Zr=gr?ho(gr,d).steps.slice(-6):
[],Wt=Zr.find(ne=>ne.state==="running")??null,eo=$==="Change"&&(z==="Image"||z==="Sheet")&&!bn,on;if(C==="loading"||!S&&C!=="none")on=a("span",{className:"cs-b-th lg loading"});else if(!S)on=a("p",{className:"\
cs-small",children:"This picture could not be loaded."});else if(z==="Animation"&&Ie){let ne=_e[Math.min(ge,_e.length-1)]??[],q=ye&&_e.length>1?_e[(ge+_e.length-1)%_e.length]:null;on=a(Al,{colors:At,flip:Ie.
flip,image:S,scale:Ze,sprite:R,tiles:ne,under:q})}else if(z==="In game"&&M==="cover")on=a(cb,{game:p,image:S});else if(z==="In game"&&Tt)on=a(lb,{highlight:M==="sprite"?R?.id:null,refresh:b,scale:Ze,scene:Tt});else{
let ne=M==="sprite"&&At?Cr(S,At):null;on=a(ub,{area:xe,grid:J,gridSize:M==="sprite"?[8,16]:[8,8],image:ne&&ne!==S?ah(ne,S):S,onArea:re,picking:eo,scale:Ze})}return a("div",{className:"cs-b-dim",onClick:s,
children:f("div",{"aria-label":`${rn}, ${hp[M]??"Image"}`,"aria-modal":"true",className:"cs-v",onClick:o(ne=>ne.stopPropagation(),"onClick"),ref:Lt,role:"dialog",tabIndex:-1,children:[f("div",{className:"\
cs-v-top",children:[a("span",{className:"cs-eyebrow",children:hp[M]??"Image"}),a("b",{className:"cs-v-name",title:g,children:rn}),a("span",{className:"cs-faint cs-b-ell",title:g,children:[E?.relative??
P?.relative??P?.name??"",P?`${P.width}×${P.height}`:"",M==="sprite"&&R?`${T.length} ${T.length===1?"animation":"animations"} of ${R.canvasWidth}×${R.canvasHeight}`:"",k?`v${k}`:""].filter(Boolean).join(
" · ")}),a("span",{className:"cs-grow"}),F.length>1?a("div",{className:"cs-v-seg",role:"tablist",children:F.map(ne=>a("button",{"aria-selected":ne===z,className:ne===z?"on":"",onClick:o(()=>Y(ne),"on\
Click"),role:"tab",type:"button",children:ne},ne))}):null,rt?f("div",{className:"cs-v-zoom",children:[a("button",{className:`cs-v-chip${fe==="fit"?" on":""}`,onClick:o(()=>V("fit"),"onClick"),title:"F\
it (the biggest whole zoom that fits)",type:"button",children:"Fit"}),...[1,2,3,4,8].map(ne=>a("button",{className:`cs-v-chip${fe===ne?" on":""}`,onClick:o(()=>V(ne),"onClick"),type:"button",children:`${ne}\
×`},ne)),z==="Image"||z==="Sheet"?a("button",{"aria-pressed":J,className:`cs-v-chip${J?" on":""}`,onClick:o(()=>ie(ne=>!ne),"onClick"),title:M==="sprite"?"8×16 tile grid":"8×8 tile grid",type:"butt\
on",children:a(j,{name:"symbol-numeric",size:12})}):null]}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:s,type:"button",children:a(j,{name:"close",size:14})})]}),f("div",{className:"\
cs-v-body",children:[a(mb,{area:xe,kind:M,picking:eo,running:Wt,shownView:z,stageRef:it,working:bn,playback:{animation:Ie,animations:T,colors:At,frame:ge,frames:_e,image:S,onion:ye,playing:te,setAnimationIndex:ee,
setFrame:Ee,setOnion:Te,setPlaying:Oe,sprite:R},scenePicker:{scene:Tt,scenes:_,setSceneIndex:de},children:on}),f("div",{className:"cs-v-side",children:[a("div",{className:"cs-v-tabs",role:"tablist",children:[
"Details","Change"].map(ne=>f("button",{"aria-selected":$===ne,className:$===ne?"on":"",onClick:o(()=>W(ne),"onClick"),role:"tab",type:"button",children:[ne,ne==="Change"&&bn?a("span",{className:"cs-b\
-spin"}):null]},ne))}),f("div",{className:"cs-v-pane",children:[$==="Details"?a(rb,{asset:m,checks:nn,copyColour:Xr,gameColours:Ge,info:E,kind:M,palette:gt,setGameColours:ae,version:N,restoreBlocked:fp(
c)}):null,a(ob,{active:$==="Change",area:xe,asks:xn,change:bn?Jr:null,disabled:mt,image:S,kind:M,loaded:P,name:rn,onArea:re,onSend:i,path:g,progress:Zr,shownView:z,version:N},g)]})]})]}),f("div",{className:"\
cs-v-foot",children:[a(nb,{path:g,version:N,working:bn}),a("span",{className:"cs-grow"}),t.length>1?a("span",{className:"cs-faint cs-v-nav",children:`← → other pictures · ${n+1} of ${t.length}`}):
null,f(L,{onClick:o(()=>{_n(e,g,"The file is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"folder-opened",size:13}),"Show in folder"]}),
P?f(L,{onClick:o(()=>{wn()},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"copy",size:13}),"Copy image"]}):null]})]})})}o(fb,"AssetViewer");var Wk=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function hb(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(Wk)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(hb,"readingPlace");var kl=new Map;function gb(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
kl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):kl.delete(e)}o(gb,"keepPlace");function gp(e,t,n){let r=t.findIndex(s=>s.key===kl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(gp,"placeLimit");function bb(e,t){let n=kl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(bb,"returnToPlace");function xb(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(xb,"firstSend");function yb(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(yb,"settleEntries");var qk={added:"+",changed:"~",removed:"−"};function wb(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Zo(r)?r:es(t,r));return s?{path:s,version:n,kind:nr(s),step:e.text}:null}o(wb,"changeImage");
function vb(e,t){let n=el(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:wb(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&/\.(png|gif|jpe?g|webp)$/i.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).
map(u=>u.image.path),...n.map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{
changes:[...s,...d.map(u=>({kind:"changed",text:vt(u),unlisted:!0,image:wb({asset:u,text:vt(u)},t,c)}))],edited:l,primary:i}}o(vb,"buildCardArt");function Hk({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,
onSend:l}){let c=t?`reply:${t}`:null,d=n?`reply:${n}`:null,p=Nr(t?e:null,c),u=Nr(e,d),h=ze(zt),[m,g]=B(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let y=u.asset.sprite?.
name||u.asset.name,x=o(async()=>{g("busy");try{let v=await De(la,{path:e,root:h,version:p.asset.versionId},2e4);if(!v?.ok)throw new Error(v?.error??"It could not be put back.");ts(e,v.path),g("undone")}catch(v){
g(null),I.notify({kind:"error",message:`Could not undo ${y}: ${pe(v).message}`})}},"undo"),A=o((v,E,K)=>a("button",{"aria-label":b?`Look closer at ${E.toLowerCase()} version of ${y}`:`Look closer at ${y}`,
className:K?"cs-b-ba-side now":"cs-b-ba-side",onClick:o(N=>i?.({path:e,version:K?d:c,kind:nr(e),step:E},N.currentTarget),"onClick"),type:"button",children:a(Bn,{loaded:v})}),"side"),w=b&&r&&m!=="kept";
return f("div",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.
asset,b?"After":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&m!=="undone"?a(L,{disabled:m==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,
w&&m!=="undone"?a(L,{disabled:m==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),w&&m==="undone"?f("div",{className:"cs-row",children:[
a("span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(L,{onClick:o(()=>l?.(`I put back the earlier version of ${vt(e)}. Please build the game \
again.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(Hk,"BeforeAfter");function Ab({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-\
b-bc-mark",children:qk[e.kind]??"~"}),e.image?a(mo,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Ab,"ChangeRow");function Yk({change:e,onOpen:t}){let{state:n}=Nr(e.image.path,
e.image.version);return n==="none"?null:a(Ab,{change:e,onOpen:t})}o(Yk,"UnlistedRow");function Qk({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?Yk:
Ab,{change:n,onOpen:t},r))})}o(Qk,"ChangeList");function kb({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(j,{name:e,size:13})})}o(kb,"Mark");function bp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a(kb,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(bp,"Lines");function xs({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(xs,"Section");function Sb({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:m,playLabel:g}){let[b,y]=B(!1),x=s?.state==="failed",{changes:A,edited:w}=e,{tested:v,failed:E,untested:K}=Nf(l),N=l?.notes??
[],C=l?.difficulty,P=i.unfinished,k=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?vt(t):"Done"),S=l?.summary,M=[...new Set([t,...w])].filter(Boolean),R=[[v.length,"check","ok","play-tested"],
[E.length,"close","bad","failed"],[K.length,"circle-large",null,"not tested"],[N.length,"warning","warn",N.length===1?"note":"notes"]].filter(([D])=>D),T=S||A.length||R.length||C||P||n,_=M.map(D=>a(Hk,
{actions:d&&!u,alone:!s&&D===t,from:i.startedAt,onOpen:h,onSend:m,path:D,to:i.endedAt},D)),F=p&&!x;return f("div",{className:x?"cs-b-bc bad":F?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...F?_:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:F?k:void 0,children:k}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?Tn(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,P?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...F?[]:_,R.length?a("ul",{className:"cs-b-bc-counts",
children:R.map(([D,Y,z,$])=>f("li",{children:[a(kb,{icon:Y,tone:z}),a("b",{children:D}),a("span",{children:$})]},$))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(L,{onClick:o(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${oe} to fix it`})}):null,T?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>y(!b),"onClick"),type:"button",children:["Details",a(j,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[S?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:S}):null,P?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[P.reason,P.notCurrent,...P.notVerified].
filter(Boolean).map((D,Y)=>a("p",{children:D},Y))]}):null,A.length?a(xs,{heading:A.every(D=>D.kind==="added")?"Made":"Changed",wide:!0,children:a(Qk,{changes:A,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,v.length?a(xs,{heading:"Play-tested",wide:!0,children:a(bp,{icon:"check",lines:v,tone:"ok"})}):null,E.length?a(xs,{heading:"Failed",wide:!0,children:a(bp,{icon:"close",
lines:E,tone:"bad"})}):null,K.length?a(xs,{heading:"Not tested",children:a(bp,{icon:"circle-large",lines:K,one:!0})}):null,N.length?a(xs,{heading:"You might notice",children:N.map((D,Y)=>a("p",{children:D},
Y))}):null,C?a(xs,{heading:"Difficulty",children:a("p",{children:C})}):null]}):null]})}o(Sb,"BuildCard");function Eb({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>Yo(e,n),"onClick"),type:"button",children:n},n))})}o(Eb,"NextSteps");function Kb({frames:e,onOpen:t}){let[n,r]=B(0),[s,i]=B(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Xt(c.path,c.version),p=l===e.length-1;return O(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(mo,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(j,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Kb,"FrameReplay");function Nb({helper:e,now:t}){let n=or(e,t),r=Xh(e),s=[e.model?["Model",Je(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",_r(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Nb,"HelperCard");function Sl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=Jh(e),time:c=null}){let[d,p]=B(!1),u=ll[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(xo,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??_r(or(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
j,{name:"chevron-right",size:12})})]}),d&&s?a(Nb,{helper:e,now:t}):null]})}o(Sl,"HelperRow");function Vk({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(Vk,"Summary");function Cb({helpers:e,stored:t,picked:n=null}){
let[r,s]=B(!1),i=e.some(d=>d.status==="working"),l=en(i),c=e.map(d=>a(Sl,{helper:d,now:l,onOpen:o(()=>Da(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(xo,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(Vk,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:_r(Zh(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(j,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Cb,"HelperGroup");function Bb({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Sl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Da(n,e.helper):null,time:Tn(t),title:s})})}o(Bb,"HelperNotice");function Rb({helpers:e,stored:t}){let[n,r]=B(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await La(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(L,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Rb,"HelperWaiting");var Jk="800px 0px",Mb=new WeakMap;function Xk(e,t){let n=e.closest(".cs-b-tx"),r=Mb.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:Jk})},Mb.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(Xk,"whenNear");function Tb(){let e=G(null),[t,n]=B(
typeof IntersectionObserver!="function");return O(()=>t||!e.current?void 0:Xk(e.current,()=>n(!0)),[t]),[e,t]}o(Tb,"useNearView");function ys({since:e}){let t=en(!!e);return e?os(t-e):""}o(ys,"Elapsed");var Zk=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Pb(e){let[t,n]=B({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
Zk()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(Pb,"useFoldBody");var El=/\s*\((recommended|suggested)\)\s*$/i;function eS({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=B({}),[l,c]=B({}),[d,p]=B(!1),u=r.every(b=>s[b.qid]),h=o((b,y)=>i(x=>({...x,[b]:y})),"pick"),m=G(null);O(()=>{let b=o(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let A=Number(y.key),w=r.find(E=>!s[E.qid])??r[r.length-1],v=Array.isArray(w?.choices)?w.choices:[];A>=1&&A<=v.length&&(y.preventDefault(),h(w.qid,v[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await _d(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,A)=>{let w=El.test(x),v=x.replace(El,"");return f("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:v}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let A=x.target.value;c(w=>({...w,[b.qid]:A})),h(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(L,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${oe} is waiting for you`}),a(L,{onClick:o(()=>Nn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(eS,"BuildQuestions");function _b({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ri[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(j,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${oe} needs your OK`:`${oe} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(L,
{onClick:o(()=>{_d(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ri[i]},i)),a("span",{className:"cs-grow"}),a(L,{onClick:o(()=>Nn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(eS,{item:t,stored:e})]})}o(_b,"BuildPromptCard");var tS=[],Kl="cs-b-fold";function nS({text:e}){let t=G(null),[n,r]=B(!1),[s,i]=B(!1),l=G(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ue(
()=>{(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),ue(()=>{if(typeof ResizeObserver!="function")return;let h=new ResizeObserver(c);return h.observe(t.current),()=>h.disconnect()},[]);let d=o(()=>{
t.current.dispatchEvent(new window.CustomEvent(Kl,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a("span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onCl\
ick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(nS,
"Thought");function Nl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[
a("span",{className:"cs-b-ico",children:a(j,{name:t?"thinking":"comment",size:12})}),t?a(nS,{text:e.text.trim()}):a(Zt,{featuredPaths:tS,item:e,onOpenAsset:r,root:n})]})})}o(Nl,"Said");function rS({item:e}){
let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f("div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-t\
ool-line",children:[a("span",{className:"cs-b-ico",children:a(j,{name:"check",size:12})}),a("span",{className:"cs-b-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),
t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).replace(El,"")},r))}):null]})}o(rS,"Answered");function wo({at:e,since:t,children:n}){
return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?os(e-t):""}),n]})}o(wo,"TraceRow");function oS({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,
className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(lh,{asset:n})},`${n.path}#${n.version}`))})}o(oS,"AssetStack");function ki({parts:e,live:t,startedAt:n,endedAt:r,
status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Oo(),[u,h]=si(c&&`fold:${c}`,null),m=u?.live===t?u.shown:t&&!d,g=Pb(m&&e.entries.length>0),b=G(null),y=G(!1);ue(()=>{let k=b.current?.parentElement.
nextElementSibling;!m&&y.current&&(y.current=!1,b.current.focus()),k&&(k.inert=!m)},[m]);let x=e.steps.length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(j,{name:s==="interrupted"?"de\
bug-stop":s==="error"?"error":"check",size:12}),v=n&&r?rs(r-n):null,E=t?e.running?st(e.running)[0]:"Working…":s==="interrupted"?"Stopped":null,K=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(
k=>k.type==="thought")?"Thought":"Activity",N=new Map;for(let k of e.assets){let S=N.get(k.version)??[];S.push(k),N.set(k.version,S)}let C=el(e,i),P=g.drawn?e.entries.map((k,S)=>k.type==="step"?a(wo,{
at:k.tool.startedAt,since:n,children:a(go,{assets:N.get(k.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,tool:k.tool})},k.tool.id??`step${S}`):a(wo,{at:k.item.at,since:n,children:k.type==="asked"?a(rS,
{item:k.item}):a(Nl,{item:k.item,onOpenAsset:l,root:i,thought:k.type==="thought"})},`${k.type}${S}`)):null;return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("\
div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[
a("span",{className:`cs-b-ico ${s??""}`,children:w}),E?a("b",{children:E}):null,K?a("span",{children:K}):null,t?a("span",{className:"cs-b-dur",children:a(ys,{since:n})}):v?a("span",{className:"cs-b-du\
r",children:v}):null,a(j,{name:m?"chevron-down":"chevron-right",size:12})]}),C.length&&!m?f("button",{"aria-label":`See the ${C.length===1?"picture":`${C.length} pictures`} this made`,className:"cs-b-\
wk-assets",id:p,onClick:o(k=>l?.(C[0],k.currentTarget),"onClick"),type:"button",children:[a(oS,{assets:C}),a("span",{children:`${C.length} ${C.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",
{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:o(()=>y.current=!1,"onBlur"),onFocus:o(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a(
"div",{children:a("div",{className:"cs-b-wk-body",children:P})})}):null]})}o(ki,"Worked");function Ib({user:e,notice:t=null,stored:n}){return e.notice?a(Bb,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Wa,{item:r},Ar(r)))}):null,a("span",{children:e.text})]})}o(Ib,"UserMessage");function sS({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:A,helpers:w=null,pickedHelper:v=null}){let E=w?.helpers??[],K=Th(ho(e,d),w?.stepIds??
[]),N=E.filter(ye=>ye.status==="working"&&(ye.waited||!t)),C=e.user,P=K.end,k=P?.at??null,S=t||e.items.length>0,M=C?.at??P?.startedAt??null,R=ze(Tr).quiet,T=t||!R&&K.entries.length>0,_=P?.status==="co\
mplete"&&l?.state==="failed"?"error":P?.status??null,F=K.report,D=!t&&(l||F),Y=t?null:vb(K,d),z=l?.state==="failed"?null:Y?.primary,$=K.frames,W=$.at(-1)??null,fe=[...K.assets];for(let ye of[...$,...ai(
K.replies,d),...Y?.changes.map(Te=>Te.image)??[]])ye&&!fe.some(Te=>Te.path===ye.path&&Te.version===ye.version)&&fe.push(ye);C?.text&&fe.forEach((ye,Te)=>{fe[Te]={...ye,ask:C.text}});let V=G(null);V.current=
{assets:fe,ask:C?.text};let J=be((ye,Te)=>{let{assets:Pe,ask:de}=V.current,it=Pe.findIndex(ut=>ut.path===ye.path&&ut.version===ye.version);it===-1?y([...Pe,{...ye,ask:de}],Pe.length,Te):y(Pe,it,Te)},[
y]),ie=h&&!s,[xe,re]=Tb(),Ge=!t&&l?.state!=="failed"&&!z&&W?a(Kb,{frames:$,onOpen:J}):null,ae=z?l?[]:[z]:Ge?$.map(ye=>ye.path):[],Q=null,ee=null;i&&c&&(s?ee=D?a("span",{children:`Playable again when ${oe}\
 finishes`}):null:ie?Q=a(gs,{build:l,ctx:p,game:c,note:K.note,onClose:g,onFrame:b,report:F,stored:u},`player:${c.id}`):Dn(c)?Q=a(yo,{game:c,onPlay:m,state:"ready"}):Q=a(yo,{game:c,state:"unplayable"}));
let ge=ie||D||z?null:Q,Ee=D||z?a(Sb,{art:Y,primary:z,replay:Ge,play:ie?null:Q,at:k,build:l,chatBusy:s,isLast:A,line:!!l&&!i,onOpenAsset:J,onSend:x,parts:{...K,startedAt:M??null,endedAt:P?.at??null},playLabel:ee,
report:F}):Ge,te=K.outro.map((ye,Te)=>a(Zt,{item:ye,featuredPaths:ae,onOpenAsset:J,root:d},`o${Te}`)),Oe=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:xe,children:[C?a(
Ib,{notice:w?.notice,stored:u,user:C}):null,...e.items.filter(ye=>ye.kind==="user"&&ye.followup).map((ye,Te)=>a(Ib,{user:ye},ye.submission??`followup${Te}`)),S?f("div",{className:"cs-b-her",children:[
C?.model&&r&&(C.model!==r.model||(C.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${Je(C.model).name}${C.effort?` · ${Mr(C.effort)}`:""}`}):null,...K.intro.map((ye,Te)=>a(Zt,{
item:ye,featuredPaths:ae,onOpenAsset:J,root:d},`i${Te}`)),T?a(ki,{endedAt:P?.at??null,folded:R,foldKey:u&&`${u}:${e.key}`,live:t,onOpenAsset:J,parts:K,root:d,startedAt:M??n??(t?Date.now():null),status:_},
"worked"):null,E.length?a(Cb,{helpers:E,picked:v,stored:u},"helpers"):null,N.length?a(Rb,{helpers:N,stored:u},"waiting"):null,...te,Ee,ie?Q:null,ge&&K.note?f("div",{className:"cs-b-bc",children:[ge,a(
"div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:K.note})})]}):ge,...K.errors.map((ye,Te)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(j,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:ye.text}),A&&!s&&ye.resend?a("div",{className:"cs-row",children:a(L,{onClick:o(()=>x(ye.resend.
text,ye.resend.shown,ye.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Te}`)),K.buildFailed&&!t&&!D?f("div",{className:"cs-b-card bad",children:[f("\
div",{className:"cs-row",children:[a(j,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:K.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(
L,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${oe} to fix it`})}):null]}):null,P?.status==="interrupted"&&A&&!s?f("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(L,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,A&&!s&&!t?a(Eb,{stored:u,suggestions:F?.suggestions}):null]}):null]});return a(jd.Provider,{value:!re,children:Oe})}o(sS,"TurnView");var iS=o((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Db=yr(sS,(e,t)=>iS(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var ws=40,Ob=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Gb({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let m=ze(Tr),g=t?.items??[],b=le(()=>rr(g),[g]),y=G(new Map),x=le(()=>{let Q=new Map;for(let ee of Za(b)){let ge=JSON.stringify(ee),Ee=y.current.get(ee.key),te=Ee&&Ee.sig===ge?Ee.build:ee;y.current.set(
ee.key,{sig:ge,build:te}),Q.set(ee.index,te)}return Q},[b]),A=G(new Map),w=le(()=>{let Q=new Map;for(let[ee,ge]of nl(b,t?.helpers)){let Ee=JSON.stringify(ge),te=A.current.get(ee);A.current.set(ee,te&&
te.sig===Ee?te:{sig:Ee,bundle:ge}),Q.set(ee,A.current.get(ee).bundle)}return Q},[b,t?.helpers]),v=Z(Qo),E=le(()=>v?.stored===n?rl(w,v):null,[w,v,n]),K=ze(zt),N=G(null),C=G(!0),[P,k]=B(!1),[S,M]=B(()=>gp(
n,b,ws)??ws),R=G(!1),[T,_]=B(null),F=!!t?.busy;ue(()=>{let Q=gp(n,b,ws);R.current=Q!==null,C.current=Q===null,M(Q??ws),k(Q!==null),_(null)},[n]),ue(()=>{xb(g)||yb(N.current)},[n,S]);let D=G(null);ue(()=>{
let Q=N.current;Q&&(R.current?(R.current=!1,bb(n,Q),z()):D.current!=null?(Q.scrollTop=Q.scrollHeight-D.current,D.current=null):C.current?Q.scrollTop=Q.scrollHeight:k(!0))},[g,t?.queued,S]);let Y=G(null),
z=o(()=>{Y.current=hb(N.current)},"noteReading");O(()=>{let Q=N.current,ee=Q?.firstElementChild;if(!ee||typeof ResizeObserver!="function")return;let ge=new ResizeObserver(()=>{let te=Y.current;D.current==
null&&(C.current?Q.scrollTop=Q.scrollHeight:te?.node.isConnected&&(Q.scrollTop+=te.node.getBoundingClientRect().top-Q.getBoundingClientRect().top-te.offset,C.current=!!te.closing&&Ob(Q),k(Oe=>Oe&&!C.current)))}),
Ee=o(te=>{C.current=!1,Y.current={...te.detail,node:te.target,offset:te.target.getBoundingClientRect().top-Q.getBoundingClientRect().top}},"hold");return ge.observe(ee),Q.addEventListener(Kl,Ee),()=>{
ge.disconnect(),Q.removeEventListener(Kl,Ee)}},[n]);let $=o(()=>{let Q=N.current;Q&&(C.current=Ob(Q),z(),gb(n,Q,C.current),C.current&&P&&k(!1))},"onScroll"),W=o(()=>{let Q=N.current;C.current=!0,k(!1),
Q?.scrollTo?.({behavior:"smooth",top:Q.scrollHeight})},"jump"),[fe,V]=B(null);O(()=>{if(!u)return;let Q=b.findIndex(ge=>ge.key===u.key);if(Q===-1)return;if(Q<b.length-S){M(b.length-Q);return}let ee=N.
current?.querySelector?.(`[data-turn="${u.key}"]`);ee&&(h(null),C.current=!1,ee.scrollIntoView?.({block:"start"}),z(),V({node:ee}))},[u,S,b,h]),O(()=>{if(!fe)return;let{node:Q}=fe;Q.setAttribute("data\
-flash","true");let ee=setTimeout(()=>Q.removeAttribute("data-flash"),1600);return()=>{clearTimeout(ee),Q.removeAttribute("data-flash")}},[fe]);let J=be((Q,ee,ge)=>_({assets:Q,index:ee,opener:ge}),[]),
ie=le(()=>{for(let Q=b.length-1;Q>=0;Q-=1)if(Kh(b[Q]))return Q;return-1},[b]),xe=Math.max(0,b.length-S),re=b.length-1,Ge=le(()=>{let Q=[],ee=null;return b.forEach((ge,Ee)=>{Q[Ee]=ee,ge.user?.model&&(ee=
{model:ge.user.model,effort:ge.user.effort??""})}),Q},[b]),ae=il(t);return a(pi.Provider,{value:ae,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:$,ref:N,children:f(
"div",{className:"cs-b-col",children:[xe>0?a("div",{className:"cs-b-earlier",children:a(L,{onClick:o(()=>{let Q=N.current;D.current=Q?Q.scrollHeight-Q.scrollTop:null,M(ee=>ee+ws)},"onClick"),size:"sm",
variant:"ghost",children:`Show ${Math.min(xe,ws)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(xe).map((Q,ee)=>{let ge=xe+ee;return a(Db,{build:x.get(ge)??null,chatBusy:F,ctx:e,game:ge===
ie?r:null,isLast:ge===re,helpers:w.get(Q.key)??null,pickedHelper:w.get(Q.key)?.helpers.includes(E)?E:null,latestBuild:ge===ie,live:F&&ge===re,turnStartedAt:F&&ge===re?t?.turnStartedAt??null:null,previousModel:Ge[ge]??
null,onClosePlayer:l,onFrame:c,onOpenAsset:J,onPlay:i,onSend:d,playerOpen:ge===ie&&s,root:K,stored:n,turn:Q},Q.key)}),...Rd(t).map((Q,ee)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${oe} reads this when it finishes`}),a("span",{children:Q.text})]},`q${ee}`)),t?.lost?.length&&!F?a(aS,{chat:t,stored:n},
"lost"):null,ie===-1&&(s||Dn(r))&&b.length&&!F?a("div",{className:"cs-b-her",children:s?a(gs,{ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(yo,{game:r,onPlay:i,state:"ready"})}):
null,m.tail]})}),P?f("button",{className:"cs-b-jump",onClick:W,type:"button",children:[a(j,{name:"arrow-down",size:12}),"Latest"]}):null,T?a(fb,{assets:T.assets,chat:t,ctx:e,game:r,index:T.index,onClose:o(
()=>_(null),"onClose"),onIndex:o(Q=>_(ee=>({...ee,index:Q})),"onIndex"),onSend:n?(...Q)=>eb(n,...Q):null,opener:T.opener,root:K,stored:n,turns:b}):null]})})}o(Gb,"Transcript");function aS({chat:e,stored:t}){
let n=Rd(e).length,r=Sa();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(j,{name:"debug-pause",size:14}),a("b",{children:`${oe} stopped partway through`})]}),
a("p",{className:"cs-small",children:`Hermes restarted while ${oe} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n}\
 waiting messages`}.`:`Continue to have ${oe} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(L,{disabled:!!(e.
resuming||r),onClick:o(()=>{Xf(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(aS,"LostTurnCard");async function On(e){let t=await De(km,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(On,"buildRpc");function Fb({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(ys,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(Fb,"BuildPill");var lS=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Lb({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=B(!1),[d,p]=B(null),[u,h]=B(null),[m,g]=B(!1),b=G(null);O(()=>{
if(!l){h(null);return}let E=!0;p(null),ja(n.id,r).then(C=>E&&p(C)).catch(()=>E&&p(!1));let K=o(C=>{b.current&&!b.current.contains(C.target)&&c(!1)},"onDown"),N=o(C=>{C.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",K),window.addEventListener("keydown",N),()=>{E=!1,window.removeEventListener("mousedown",K),window.removeEventListener("keydown",N)}},[l,n.id,r,e]);let y=e[e.
length-1]??null,x=[...e].reverse().map(E=>({build:E,snapshot:za(E,d),key:E.key})),A=x.find(({build:E,snapshot:K})=>E.state==="built"||E.state==="unknown"&&K)?.build??null,w=new Set(x.map(E=>E.snapshot?.
id)),v=[];for(let E of Array.isArray(d)?d:[]){let K=String(E.id),N=E.builds?.length||E.reason==="build"&&!E.buildRefs?.length,C=E.reason==="before-restore"||Number.isFinite(E.backup?.at),P=Number.isFinite(
E.backup?.at)?E.backup.at:E.at,k=new Date(P);(C||N&&!w.has(K))&&Number.isFinite(P)&&Number.isFinite(k.getTime())&&v.push({key:`snapshot:${K}`,snapshot:{id:K},at:P,savedAt:lS.format(k),backup:C})}return x.
push(...v.sort((E,K)=>K.at-E.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(L,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(j,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(j,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:E,snapshot:K,key:N,savedAt:C,
backup:P})=>{let k=E===y,S=E===A,M=!E||E.state!=="failed"&&!(S&&k&&n.state!=="changed"),R=K?.id===u?.snapshot.id&&K?.buildRef===u?.snapshot.buildRef,T=E?.title??(P?"Before-restore backup":"Saved snaps\
hot"),_=E?`build #${E.n}`:`${T.toLowerCase()} from ${C}`,F=E?[E.endAt?Tn(E.endAt):null,E.unfinished?"unfinished":null,E.state==="failed"?"didn’t finish":E.state==="unknown"&&!K?"outcome unknown":S?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):P?`${C} · ${K.id}`:C;return f("div",{className:k?"cs-b-brow on":"cs-b-brow",children:[E?a("span",{className:`\
cs-b-bn${E.state==="failed"?" bad":k?"":" old"}`,children:`#${E.n}`}):a(j,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:T}),a("small",{children:F})]}),u?.key===
N?f("span",{className:"cs-b-brow-acts",children:[a(L,{"aria-label":m?"Restoring…":`Restore ${_}`,disabled:m||t||!R||!M,onClick:o(async()=>{g(!0);try{await i(K,_,E?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:m?"Restoring…":E?`Restore #${E.n}`:"Restore snapshot"}),a(L,{disabled:m,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[E?a(L,{onClick:o(()=>{c(!1),s(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,M?a(yt,{label:t?`Wait until ${oe} finishes`:K?`Put the game back to ${_}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(L,{disabled:t||m||!K,onClick:o(
()=>h({key:N,snapshot:K}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(Lb,"BuildsMenu");async function jb(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await De(Sm,{game:e,...t},6e4)}catch(d){return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${pe(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return I.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return I.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return I.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${pe(d).message}`}),!0}return I.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(jb,"restoreProjectBuild");var cS="/settings?tab=providers";function dS(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(dS,"noProviderReady");function zb(){
let e=Pr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!dS(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(j,{name:"warning",size:14}),f("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${ke} profile yet.`}),` ${oe} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${ke}.`]}),f(L,{onClick:o(()=>I.navigate?.(cS),"onClick"),size:"sm",variant:"outline",children:[a(j,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(zb,"ProviderNotice");var ir=he({idea:"",plan:!1,rev:0}),Ei=he(!1),Ub="buildNewGame",$b="buildStartWith",vs=he(!1),Si=null,pS=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:
0}),"clean");function uS(e){Ke(Si,Ub,e.idea||e.plan!==vs.get()?{idea:e.idea,plan:e.plan}:null)}o(uS,"save");function Wb(e){Si=e??null;try{vs.set(Si?.storage?.get($b,null)==="plan");let t=Si?.storage?.
get(Ub,null);ir.set({...pS(t&&typeof t=="object"?t:{plan:vs.get()}),rev:ir.get().rev})}catch{}}o(Wb,"restoreNewGameDraft");function Ki(e){let t=ir.get(),n={...t,...e,rev:t.rev+1};ir.set(n),uS(n)}o(Ki,
"editNewGameDraft");function qb(e){ir.get().rev===e&&Ki({idea:"",plan:vs.get()})}o(qb,"clearNewGameDraft");function Cl(){let e=o(t=>{vs.set(t),Ke(Si,$b,t?"plan":"build"),ir.get().idea||Ki({plan:t})},"\
choose");return[Z(vs),e]}o(Cl,"useStartPlan");var mS=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Hb({onStart:e,picker:t=null,updating:n=!1}){let r=Z(ir),s=r.idea,i=r.plan?"plan":"build",l=o(m=>Ki({idea:m}),"setIdea"),
c=o(m=>Ki({plan:m==="plan"}),"setMode"),d=Z(Ei),p=G(null);ue(()=>{let m=p.current;m&&(m.style.height="auto",m.style.height=`${Math.min(Math.max(m.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(Ei.
get()||!s.trim()||n)return;let{rev:m}=ir.get();Ei.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&qb(m)}finally{Ei.set(!1)}},"start"),h=o(m=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(m.key)){m.preventDefault();let g=i==="build"?"plan":"build";c(g),m.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"\
cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(m=>l(m.target.value),"onChange"),onKeyDown:o(m=>{m.key==="Enter"&&!m.shiftKey&&!m.nativeEvent?.isComposing&&(m.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),f("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(j,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(zb,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:mS.map(m=>f("button",{"aria-checked":i===m.id,className:i===m.id?"cs-b-opt on":"cs-b-opt","data-mode":m.id,onClick:o(()=>c(
m.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===m.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:m.title}),a("span",{children:m.
text}),a("em",{children:m.ends})]})]},m.id))})]})}o(Hb,"BuildNewGame");var As=[],xp=new Set,Yb=o(()=>{for(let e of xp)e()},"changed");function yp(){return As.length?As[As.length-1].id:null}o(yp,"wantedBackground");function Qb(e){return xp.add(e),()=>xp.delete(e)}o(Qb,"on\
BackgroundChange");function ks({id:e}){return ue(()=>{let t={id:e};return As.push(t),Yb(),()=>{As.splice(As.indexOf(t),1),Yb()}},[e]),null}o(ks,"Background");var Vb=`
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
.cs-gcard h3 { font: 700 20px/1 ${Ye}; letter-spacing: .03em; margin: 0; overflow: hidden; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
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
`;var Jb=`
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
`;async function ar(e,t={},n){try{return await De(Cm,{action:e,...t},n)}catch(r){return{ok:!1,error:He(r,"install on your Chromatic")}}}o(ar,"askDevice");var wp=he(0),vp=he(0),Ni=new Map,fS=["scanning","dispatching","flashing"],hS={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},gS=o(
()=>wp.set(wp.get()+1),"followFlashes"),Xb=o(()=>vp.set(vp.get()+1),"forgetDeviceStatus");function Zb(e){e?.requestId&&Ni.set(e.requestId,dn(e)?"following":"told"),gS()}o(Zb,"followFlash");var dn=o(e=>!!e&&
e.phase!=="settled","writing");function Bl(e){return dn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":hS[e?.outcome]??null}o(Bl,"flashLabel");function ex(e){e.outcome===
"succeeded"?I.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&I.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(ex,"tell");function bS(e){for(let t of e){let n=Ni.get(t.requestId);dn(t)?n!=="told"&&Ni.set(t.requestId,"following"):n==="following"&&(Ni.set(t.requestId,"told"),ex(t))}}o(bS,
"observe");function Ap(e){let t=Re(),n=Z(wp),r=Z(vp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=we({queryKey:[U,"deviceInstall",r],queryFn:o(()=>ar("status"),"queryFn"),enabled:n>
0||s.some(dn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(dn)||fS.includes(u?.session?.state)||s.some(dn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return O(()=>{n>0&&i.refetch?.()},[n]),O(()=>{bS(l),l.some(p=>p.phase==="\
settled"&&Ni.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[U,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await ar("check",{game:p.id});u.ok!==!0?I.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?I.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&ex(u.record),t.invalidateQueries({queryKey:[
U,"games"]}),i.refetch?.()},"check")}}o(Ap,"useDeviceOps");function tx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(tx,"Art");function nx({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(L,{onClick:o(()=>{_n(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(nx,"GamesFolder");function xS(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(xS,"createSlots");var kp=xS();
function Ss({name:e,props:t={},slots:n=kp}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(Ss,"Slot");function vo({game:e,...t}){let[n,r,s]=Gr(e);return a(Gn,{...t,image:r,imageRef:n,pending:s})}o(vo,"Cartridge");function Gn({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,m=G(!1);return m.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?f("span",{className:"nocover",children:[a(j,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(j,{name:"play",
size:22})})},"hov"):null]})}o(Gn,"CartridgeButton");var Ao=he(null),rx=o(()=>Z(Ao),"useFlash"),yS={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartr\
idge ROM"};function Rl(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?yS[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Rl,"installBlocked");var Sp=o(e=>Ao.get()===e,"current");function Es(e,t){let n={...e,...t};return Ao.set(n),n}o(Es,"show");async function Ci(e,t){let n=Es({surface:t,game:e},{step:"finding"}),r=await ar(
"devices",{game:e.id},12e4);if(!Sp(n)){r.session&&ar("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?Es(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(Ao.set(null),I.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=Es(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Ep(i,s[0].choice)}o(Ci,"startFlash");async function Ep(e,t){let n=Es(e,{step:"reading"}),r=await ar("confirm",{session:e.session,choice:t});if(Sp(n)){if(r.ok!==!0){
Ml(),I.notify({kind:"error",message:r.error||"The game could not be read."});return}Es(n,{step:"confirm",facts:r})}}o(Ep,"chooseDevice");async function ox(e){let t=Es(e,{step:"sending"}),n=await ar("f\
lash",{session:e.session,confirm:e.facts.confirm});Sp(t)&&Ao.set(null),Zb(n.record),n.ok!==!0&&I.notify({kind:"error",message:n.error||"Install failed."})}o(ox,"confirmFlash");function Ml(){let e=Ao.get();
!e||e.step==="sending"||(Ao.set(null),e.session&&ar("cancel",{session:e.session}))}o(Ml,"closeFlash");var sx="gameJobs",Bi=he(null),Kp=new Set,ko=he({}),So=he(0),wS={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},jr=o(e=>wS[e?.kind]??"Working…","jobLabel"),
Xe=o(e=>e?.state==="running","running");function ix(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Np(e,n.
payload)}),t("plugin.hermretro.updates",()=>So.set(So.get()+1)))}o(ix,"watchJobs");function Np(e,t){let n=ko.get()[t.id];ko.set({...ko.get(),[t.id]:t}),!Xe(t)&&n?.state!==t.state&&(So.set(So.get()+1),
vS(t),AS(e,t))}o(Np,"record");function vS(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Qn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Qn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(vS,"removed");function AS(e,t){Fr(e)[t.id]&&(t.state==="failed"&&I.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
I.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Lr(e,t.id))}o(AS,"settle");function Fr(e){return Bi.get()===null&&Bi.set(e.storage.get(sx,{})??{}),Bi.get()}o(Fr,"started");
function Cp(e,t){e.storage.set(sx,t),Bi.set(t)}o(Cp,"keep");function Lr(e,t){let{[t]:n,...r}=Fr(e);Cp(e,r)}o(Lr,"forget");function Bp(e){return Fr(e),Z(Bi)}o(Bp,"useStarted");async function zr(e,t,n){
let r=ro();Cp(e,{...Fr(e),[r]:{method:t,params:n}}),Kp.add(r);let s;try{s=await De(t,{...n,requestId:r})}catch(i){return i instanceof vn||pe(i).notLoaded?(Lr(e,r),{error:He(i,"install games")}):{requestId:r}}finally{
kS(e,r)}return s?.ok===!0&&s.job?(Np(e,s.job),{job:s.job}):(Lr(e,r),{error:s?.error||"The change could not start."})}o(zr,"startJob");function kS(e,t){Kp.delete(t);let n=Fr(e)[t];n&&Cp(e,{...Fr(e),[t]:{
...n,sentAt:Date.now()}})}o(kS,"sent");function SS(e,t,n){return!Kp.has(t)&&(Fr(e)[t]?.sentAt??0)<n}o(SS,"couldSee");function ax(e,t,n){let r=Re(),s=Z(ko),i=Z(So),l=Bp(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(Xe)||(n??[]).some(u=>Xe(u.job)),p=we({queryKey:[U,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await De(_m,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return O(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),h=p.data.askedAt??0,m=o(b=>!u.has(b)&&SS(e,b,h),"\
gone");for(let b of p.data.jobs)Np(e,b);for(let b of Object.keys(Fr(e)))m(b)&&Lr(e,b);let g=Object.values(ko.get()).filter(b=>Xe(b)&&m(b.id));g.length&&(ko.set(Object.fromEntries(Object.entries(ko.get()).
filter(([b])=>!g.some(y=>y.id===b)))),So.set(So.get()+1))},[p.data]),O(()=>{i&&(r.invalidateQueries({queryKey:[U,"games"]}),r.invalidateQueries({queryKey:[U,"gameBuildStatus"]}))},[i]),s}o(ax,"useJobs");
function Ur(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Xe(r))??n}o(Ur,"jobFor");var ES=36e5;function lx(e){let t=Re(),n=we({queryKey:[U,"gameUpdates",e],queryFn:o(()=>De(Dm,{}),"queryFn"),refetchOnMount:"always",refetchInterval:ES,refetchOnWindowFocus:!1,retry:!1});O(()=>{n.data&&
t.invalidateQueries({queryKey:[U,"games"]})},[n.data])}o(lx,"useUpdateCheck");function cx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(cx,"updateLabel");function Nt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Nt,"formatBytes");var Tl={gbstudio:"GB Studio",gbdk:"GBDK"},Ks={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function dx(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Tl[e.kind]??e.kind??null:null,e.rom?.size?Nt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Nh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(dx,"gameMeta");function px(e){return`The last build of ${ip(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(px,"fixPrompt");var mx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",ux={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function KS(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Et(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>Sn(e,t,px(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>Sn(e,t,gi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${oe} shows it beside the chat when it is built.`,run:o(()=>Sn(e,t,gi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(KS,"primaryAction");function NS(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(NS,"changeRows");function CS({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[m,g]=B(!1),[b,y]=B(!1),x=G(null),A=t.displayTitle||t.title,w=KS(e,t,u),v=!["failed","unbuilt","romChange\
d"].includes(t.state),E=t.card??null,K=n?.cover??t.cover,N=E?.complete&&(t.imageVersion?K:!0),C=!Et(t),P=Rl(t,{hardwareOn:l,busy:r});O(()=>{if(!m)return;let R=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),T=o(F=>{x.current&&!x.current.contains(F.target)&&g(!1)},"onDown"),_=o(F=>{if(F.key==="Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(F.
key==="ArrowDown"||F.key==="ArrowUp"){let D=R(),Y=D.indexOf(document.activeElement);F.preventDefault(),D[(Y+(F.key==="ArrowDown"?1:D.length-1))%D.length]?.focus?.()}},"onKey");return R()[0]?.focus?.(),
window.addEventListener("mousedown",T),window.addEventListener("keydown",_),()=>{window.removeEventListener("mousedown",T),window.removeEventListener("keydown",_)}},[m]);let k=o(async R=>{g(!1),y(!0);
try{await R()}finally{y(!1)}},"run"),S=o((R,T,_,{disabled:F=!1,why:D}={})=>f("button",{disabled:F,onClick:o(()=>{k(_)},"onClick"),role:"menuitem",title:D,type:"button",children:[a(j,{name:R,size:13}),
a("span",{children:T}),D&&F?a("em",{children:D}):null]},T),"item"),M=[...NS(t,s,S),t.state==="changed"&&t.webExport?S("play","Play last build",()=>u(t.id)):null,v?S("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!P,why:P??void 0}):null,i?.outcome==="unknown"&&d?S("question","Check",()=>d(t)):null,C?S("comment-discussion","Open its chat",()=>Sn(e,t)):null,C&&!N&&h?S("sparkle",K?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?S("folder-opened","Show in folder",()=>_n(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?S("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(Ss,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:S}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:x,
children:[a(yt,{label:w.title,children:f("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{k(w.run)},"onClick"),type:"button",children:[a(j,{name:w.icon,size:13}),
w.label]})}),a("button",{"aria-expanded":m,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!m),"onClick"),type:"button",children:a(j,
{name:"chevron-down",size:12})}),m&&!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"menu",children:M}):null]})}o(CS,"GameActions");function BS({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(BS,"LayoutTag");function RS({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(RS,"DuplicateTag");var MS={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function TS({game:e,job:t,deviceOp:n}){if(Xe(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),jr(t)]});let r=Bl(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return dn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",cx(e.install.update)):r?s(MS[n.outcome]??"bad",r):null}o(TS,"ChangeTag");function fx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,m,g]=Gr(t),b=t.displayTitle||t.title,y=t.card??null,x=Xe(n)||dn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),w=A&&!x,[v,E]=ux[t.state]??
(t.state==="unchecked"?[]:ux.unbuilt),K=E?dx(t,{kind:!1}):[],N=K[K.length-1];return f("article",{className:"cs-gcard",children:[a(Gn,{disabled:!w,image:m,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):y?.tagline?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).join(`
`),children:y.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:K.join(" · "),children:[E?f("span",{className:`cs-gst ${v}`,children:[a("i",
{}),E]}):null,a("span",{children:N}),a(TS,{deviceOp:s,game:t,job:n}),a(BS,{layout:t.layout}),a(RS,{folders:t.duplicateId})]})]}),a(CS,{ctx:e,game:t,image:m,busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:u,onPlay:p})]})}o(fx,"GameCard");var $r=he(null),PS={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function gx(e){let t={
game:e,plan:null};$r.set(t);let n;try{n=await De($s,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:He(r,"delete games")}}if($r.get()===t){if(n?.ok!==!0){$r.set(null),I.notify({kind:"error",message:n?.
error||"The game could not be read."});return}$r.set({game:e,plan:n})}}o(gx,"askDelete");var hx=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function _S(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:PS[e.code]??"Not now"}o(_S,"why");function bx({ctx:e}){let t=Z($r),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{$r.
set(null);let c=await zr(e,$s,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&I.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=_S(l,n);return a(L,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[hx(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):hx(l.part,
n.choices.length===1)},l.part)}):[];return a(_t,{open:!!t,onOpenChange:o(l=>{l||$r.set(null)},"onOpenChange"),children:t?f(It,{className:"cs-delete",children:[a(bt,{children:a(xt,{children:`Delete ${r}\
?`})}),n?null:a(Le,{quiet:!0,children:"Reading the game…"}),a(Dt,{children:[...i,a(L,{onClick:o(()=>$r.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(bx,
"DeleteDialog");var xx=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function IS(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(IS,"lastFlashedLine");function Pl({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Pl,"Fact");function _l({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(_l,"Notes");function DS(e){if(e.step==="finding")return a(Le,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(_l,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(L,{onClick:o(()=>{Ep(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:xx(t)},t.choice))}),a(_l,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Pl,{label:"Version",value:t.version??"—"}),a(Pl,{label:"Device",value:xx(t.device)}),
a(Pl,{label:"ROM size",value:Nt(t.sizeBytes,{unit:"KB"})}),a(Pl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:IS(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(_l,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(Le,{children:"Re\
ading the game…"}),a(_l,{diagnostics:e.diagnostics})]})}o(DS,"body");function OS(e){let t=a(L,{disabled:e.step==="sending",onClick:Ml,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(L,{onClick:o(()=>{Ci(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(L,{disabled:e.step==="sendin\
g",onClick:o(()=>{ox(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(OS,"actions");function Rp({surface:e}){let t=rx(),n=!!(t&&t.surface===e);return a(_t,{open:n,onOpenChange:o(
r=>{r||Ml()},"onOpenChange"),children:n?f(It,{className:"cs-flash",children:[a(bt,{children:a(xt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),DS(t),a(Dt,{children:OS(t)})]}):null})}
o(Rp,"FlashDialog");var GS=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function FS(e,t,n){let r=t.expect?.baseline??{},s=e?Ur(n,e):null;return!e||Xe(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(FS,"changedSince");function yx({ctx:e,jobs:t,games:n}){let r=Bp(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?FS(i,s,t):!1;O(()=>{s&&l&&Lr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Lr(e,s.id),d==="keep_mine"||!p)return;let u=await zr(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&I.notify({kind:"error",message:u.error})},"choose");return a(_t,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Lr(e,s.id)},"onOpenChange"),children:f(It,{className:"cs-dl-choice",children:[a(bt,{children:a(
xt,{children:"You edited this game"})}),a(Dt,{children:GS.map(([d,p])=>a(L,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(yx,"ChoiceDia\
log");var LS=66e4;function wx(){let[e,t]=B(""),[n,r]=B(null),[s,i]=B(null),l=G(""),c=G(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,m;r(u);try{m={link:u,answer:await De(Tm,{link:u},LS)}}catch(g){m={link:u,error:He(g,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(m))},"read"),review:s,close:o(()=>i(null),"close")}}o(wx,"useLinkReview");function vx({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return f("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(L,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(vx,"LinkBox");function jS(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(jS,"blocker");var zS=60,Ax=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function US(e,t){return[...e].length>zS?"Too long":t.some(n=>Ax(n)===Ax(e))?"Taken":null}o(US,"titleBlocker");var $S=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Mp({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Mp,"List");function WS({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Mp,{items:[...e.deleted,...n?[$S(n,"chat")]:[]],title:"Deleted"}),a(Mp,{items:e.replaced,title:"Replaced"}),a(Mp,{items:e.added,title:"Added"})]})}
o(WS,"Changes");function kx({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=B(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=B(()=>new Set);O(()=>h(new Set),[e]),O(()=>$o("game\
s.removed",v=>{v?.left&&h(E=>new Set(E).add(v.id))}),[]);let m=o(()=>{i(null),r()},"close"),g=o(v=>{i(null),n(v)},"choose"),b=o(async()=>{let v={plan:null};i(v);let E;try{E=await De($s,{action:"plan",
id:l.id})}catch(K){E={ok:!1,error:He(K,"overwrite games")}}if(E?.ok!==!0){m(),I.notify({kind:"error",message:E?.error||"The game could not be read."});return}i(K=>K===v?{plan:E}:K)},"overwrite"),y=o(()=>[
a(bt,{children:a(xt,{children:`You already have ${l.title}`})},"head"),a(Dt,{children:[a(L,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(L,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(L,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let v=p?jS(
p):null;return[a(bt,{children:a(xt,{children:`Overwrite ${l.title}?`})},"head"),p?a(WS,{changes:d,plan:p},"changes"):a(Le,{quiet:!0,children:"Reading the game…"},"reading"),a(Dt,{children:[a(L,{disabled:!p||
!!v,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:v??void 0,variant:"destructive",children:v?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:v})]}):"Overwrite"},"overwrite"),a(L,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let v=s.title.trim(),E=US(v,c.taken.filter(C=>!u.
has(C.id)).map(C=>C.title)),K=!!v&&!E,N=o(()=>{K&&g({choice:"rename",holder:l.id,title:v})},"submit");return[a(bt,{children:a(xt,{children:"Rename"})},"head"),a(sa,{"aria-label":"Title",autoFocus:!0,onChange:o(
C=>i({title:C.target.value}),"onChange"),onFocus:o(C=>C.target.select(),"onFocus"),onKeyDown:o(C=>{C.key==="Enter"&&!C.nativeEvent?.isComposing&&(C.preventDefault(),N())},"onKeyDown"),value:s.title},"\
title"),a(Dt,{children:[a(L,{disabled:!K,onClick:N,size:"sm",title:E??void 0,variant:"default",children:E?f("span",{children:["Rename",a("em",{className:"cs-why",children:E})]}):"Rename"},"rename"),a(
L,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(_t,{open:!!(t&&d),onOpenChange:o(v=>{v||m()},"onOpenChange"),children:t&&d?a(It,{className:"cs-dl\
-conflict",children:o(()=>s===null?y():"title"in s?A():x(),"shown")()}):null})}o(kx,"ConflictDialog");var Sx=[["game","Install game"],["game+source","Install game + source"]];function Ex(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(Ex,"blocker");var Tp=o(e=>Nt(e,e<1e6?{unit:"KB"}:{}),"bytes");function qS(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Tp(n(t.mode)):null:[n("game")?Tp(n("game")):null,r?`${Tp(r)} with source`:null].filter(Boolean).join(", ")||null}o(qS,"sizes");function HS(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(HS,"findings");function Kx({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=B(null),[c,d]=B(null),p=i?n[i.requestId]:null,u=Object.values(n).find(k=>k.kind==="install"&&k.game===t.id&&Xe(k))??null,m=(t.alreadyInstalled??[]).find(k=>k.sameSource)??null,g=m?null:t.conflict??
null,b=m?.id??g?.holder.id,y=b?r.find(k=>k.id===b):null,x=y?Ur(n,y):null,A=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",w=Xe(p)||Xe(x)||!!u;O(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let v=o(async(k,S={})=>{let M={source:t.source,commit:t.commit,mode:k,title:t.title,identity:t.id,...S},R=await zr(e,Pm,M);R.error?I.notify({kind:"error",message:R.error}):l({requestId:R.
job?.id??R.requestId,mode:k})},"install"),E=o((k,S,M,R)=>a("span",{title:M??void 0,children:a(L,{disabled:!!M||w||A,onClick:R,size:"sm",variant:k==="game"?"default":"outline",children:Xe(p)&&i?.mode===
k?jr(p):S})},k),"button"),K=!!m&&m.ref===t.source?.ref&&m.commit===t.commit,N=m?[K?E("installed","Installed","This version is installed.",null):E(m.mode,"Update",Ex(t.modes?.[m.mode]),()=>v(m.mode,{holder:m.
id}))]:Sx.map(([k,S])=>E(k,S,Ex(t.modes?.[k]),()=>g?d(k):v(k))),C=K?[]:m?[m.mode]:Sx.map(([k])=>k),P=t.containsCode&&C.includes("game+source")?f("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return f("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,f("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,qS(t,m),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:HS(t).map(k=>a("li",{children:k.message},k.message??k.code))}),f("div",{className:"cs-dl-actions",children:[...N,u&&!(Xe(p)&&u.id===p.id)?f("span",{className:"cs-g\
st",children:[a("i",{}),jr(u)]},"job"):null,P,a(L,{disabled:w,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(kx,{conflict:g,mode:c,onChoose:o(k=>{let S=c;d(null),v(S,{conflict:k})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(Kx,"ReviewCard");async function Pp(e,t,n){let r=await zr(e,t,n);r.error&&I.notify({kind:"error",message:r.error})}o(Pp,"changeGame");var Nx=o(e=>({update:o(t=>Pp(e,ed,{id:t.id}),"update"),goBack:o(t=>Pp(e,Rm,{id:t.id}),
"goBack"),reinstall:o(t=>Pp(e,ed,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function YS({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(YS,"Read");function QS({job:e}){return f("article",{className:"cs-gcard",children:[a(vo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),jr(e)]})})]})]})}o(QS,"Installing");function VS({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Ur(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(Xe).map(s=>`${n[s.game]??s.title}: ${jr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(VS,"Announcer");function Cx({ctx:e,cards:t=[],games:n,jobs:r}){let s=wx(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&Xe(c)&&c.game!==i?.id);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[f("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(vx,{review:s})]}),a(YS,{review:s}),i?a(Kx,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(QS,{job:c},c.id))]}):null,a(yx,{ctx:e,games:n,jobs:r}),a(VS,{games:n,jobs:r})]})}o(Cx,"Downloaded");function JS({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(L,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(JS,"DeviceStrip");function Bx({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Ap([e]),s=Rl(e,{hardwareOn:t,busy:Xe(e.job)||dn(r[e.id]??e.deviceOp)});return[a(ls,{disabled:!!s,
icon:"desktop-download",run:o(()=>Ci(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Rp,{surface:"bar"},"dialog")]}o(Bx,"InstallButton");function XS({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(XS,"DeviceChip");function ZS({games:e,ops:t}){let n=e.map(r=>[r,Bl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(ZS,"FlashAnnouncer");function eE({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(j,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(eE,"NewGameCard");function tE({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(nx,{ctx:e,path:t.data?.gamesDir},"folder"),m=Nx(e),g=f(L,{onClick:c,size:"sm",variant:"default",children:[a(j,{name:"add",size:14}),"New game"]}),b=[a(Rp,{surface:"shelf"},"flash"),a(bx,
{ctx:e},"delete"),a(ZS,{games:u??[],ops:r.ops},"announce")],y=o(w=>a(fx,{ctx:e,game:w,job:Ur(n,w),changes:m,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:gx,onInstall:o(
v=>Ci(v,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},w.id),"card"),x=a(Cx,{ctx:e,cards:(u??[]).filter(w=>w.section==="downloaded").map(y),games:u??[],jobs:n},"downloaded"),A=s?a(ft,{children:s}):null;
return s&&!u?.length?[a(ml,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:A}),a("div",{children:g})]},"err")]:u?u.length?
[a(ml,{title:"Your games",children:[a(XS,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),A?a("div",{role:"alert",children:A},"err"):null,f("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(w=>w.section!=="downloaded").map(y),
a(eE,{onNewGame:c},"new")]})]},"mine"),x,h,...b]:[a(JS,{hardwareOn:i,onSetUpDevice:d},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(ft,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(L,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(tx,{})]},"e\
mpty"),x,...b]:[a(ml,{title:"Your games"},"head"),a(Le,{quiet:!0,children:"Reading your games…"},"wait")]}o(tE,"GamesPage");function Rx({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=ax(e.ctx,e.viaProfile,e.games.data?.games),s=Ap(e.games.data?.games);return lx(e.viaProfile),a(tE,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Qn("games.coverRequested",{game:i,prompt:mx}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(Rx,"Games");var Mx=`
.cs-dl { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.cs-dl-head { align-items: center; display: flex; flex-wrap: wrap; gap: 10px 18px; }
.cs-dl-title { font: 700 13px/1 ${X}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
.cs-dl-link { align-items: center; display: flex; flex: 1 1 320px; gap: 8px; max-width: 560px; min-width: 0; }
.cs-dl-link input { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 6px; color: var(--ui-text-primary); flex: 1; font: 12.5px ${X}; height: 30px; min-w\
idth: 0; padding: 0 10px; }
.cs-dl-link input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-dl-review { align-items: start; background: var(--ui-bg-quaternary); border-radius: 8px; display: grid; gap: 16px; grid-template-columns: auto minmax(0, 1fr); max-width: 720px; padding: 14px; }
.cs-dl-review .cover { height: 144px; image-rendering: pixelated; width: 160px; }
.cs-dl-review h3 { font: 700 20px/1 ${Ye}; letter-spacing: .03em; margin: 0; text-transform: uppercase; }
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
`;var Tx={id:"games",label:"Games",Page:Rx,css:[Vb,Mx,Jb],register:ix,listens:{"games.removed":Xb},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[Bx]}};function Px({game:e}){let[t,n]=Gr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(j,{name:e?"game":"sparkle",size:12})})}o(Px,"SwitcherThumb");function _x(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${oe} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Ks[i.state]??Ks.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(_x,"switcherEntries");var _p=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${oe} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),nE=o(e=>(Ks[e.state]??Ks.unbuilt)[1],"libraryWhen");function Ix({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=B(!1),[m,g]=B("menu");O(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,y]=B(""),[x,A]=B(null),w=G(null),v=G(null),E=e.filter(W=>W.key!==n),K=E.filter(W=>W.state?.waiting).length,N=E.filter(W=>W.state?.busy&&!W.
state?.waiting).length,C=E.some(W=>W.state?.unread),P=b.trim().toLowerCase(),k=P?t.filter(W=>W.title.toLowerCase().includes(P)):t,S=o(()=>{h(!1),g("menu"),y(""),A(null)},"close");O(()=>{if(!u)return;let W=o(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),fe=o(J=>{w.current&&!w.current.contains(J.target)?S():x&&!J.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),V=o(J=>{if(J.key==="Escape")J.preventDefault(),x?A(null):m==="library"?(g("menu"),y("")):(S(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(J.key==="ArrowDown"||J.key==="\
ArrowUp"){let ie=W(),xe=ie.indexOf(document.activeElement);J.preventDefault(),ie[(xe+(J.key==="ArrowDown"?1:-1)+ie.length)%ie.length]?.focus?.()}},"key");return document.addEventListener("mousedown",fe),
window.addEventListener("keydown",V),()=>{document.removeEventListener("mousedown",fe),window.removeEventListener("keydown",V)}},[u,m,!!x]),O(()=>{if(u)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(m==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let W=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(W.find(fe=>fe.
getAttribute("aria-current")==="true")??W[0])?.focus?.()}},[u,m,x?.key]);let M=o(W=>{S(),s(W)},"pick"),R=o((W,fe,V)=>{if(!W.stored)return;let J=v.current?.getBoundingClientRect?.();A({key:W.key,x:J?fe-
J.left:16,y:J?V-J.top:16})},"openMenuAt"),T=x?e.find(W=>W.key===x.key):null,_=T?f("div",{"aria-label":`${T.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:o(()=>{S(),i(T.stored)},"onClick"),role:"menuitem",type:"button",children:[a(j,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!T.
state?.busy,onClick:o(()=>{S(),T.pending?c(T.pending):l(T.game)},"onClick"),role:"menuitem",title:T.state?.busy?`Wait for ${oe} to finish first`:void 0,type:"button",children:[a(j,{name:"close",size:12}),
T.pending?"Discard":"Stop editing"]})]}):null,D=e.filter(W=>W.game).map(W=>W.title),Y=D.length?D.length===1?`${D[0]} is already open above.`:D.length===2?`${D[0]} and ${D[1]} are already open above.`:
`${D.length} games you’re editing are already open above.`:null,z=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>M("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(j,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(j,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(j,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((W,fe)=>f("button",{"aria-current":n===W.key?"true":void 0,className:`cs-b-game${W.
state?.waiting?" wait":""}`,onClick:o(()=>M(W.key),"onClick"),onContextMenu:o(V=>{W.stored&&(V.preventDefault(),R(W,V.clientX,V.clientY))},"onContextMenu"),onKeyDown:o(V=>{if(W.stored&&(V.key==="Conte\
xtMenu"||V.shiftKey&&V.key==="F10")){V.preventDefault();let J=V.currentTarget.getBoundingClientRect();R(W,J.left+40,J.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Px,{game:W.game}),
f("span",{className:"nm",children:[a("b",{children:W.title}),a("small",{children:W.sub})]}),_p(W.state),fe<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",fe+1]}):null]},W.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],$=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(j,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(j,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(W=>y(W.target.value),"onChange"),onKeyDown:o(W=>{W.key==="Enter"&&k[0]&&(W.preventDefault(),M(k[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:k.map(W=>f("button",{className:"cs-b-game",onClick:o(()=>M(W.id),"onClick"),role:"menuitem",type:"button",children:[a(Px,{game:W}),f("span",{className:"nm",children:[a("b",{children:W.
title}),a("small",{children:nE(W)})]}),a("span",{className:"go",children:"Start editing"})]},W.id))},"shelf"),k.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:P?"No game by that name.":
"Every game is already open above."},"none"),Y?a("p",{className:"cs-b-sw-foot",children:Y},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?S():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(j,{name:"chevr\
on-down",size:14})]}),K?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:E.filter(W=>W.state?.waiting).map(W=>W.title).join(", "),type:"button",children:`${K} needs you`}):N?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):C?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:v,role:"menu",children:[...m==="library"?$:z,_]}):null]})}o(Ix,"BuildSwitcher");var Ip=126,Dx=560;function rE(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(rE,"shelfOrder");function oE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(oE,"labelNote");function sE(e,t,n){let r=Math.max(1,Math.floor((e+26)/Ip));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(sE,"shelfFit");function Ox({entries:e,others:t,onSelect:n,onAll:r}){let s=G(
null),[i,l]=B({width:5*Ip,height:Dx});O(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*Ip),height:u.clientHeight}),
"measure"),m=new ResizeObserver(h);return m.observe(u),h(),()=>m.disconnect()},[]);let c=rE(e);if(!c.length||i.height<Dx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(
0,sE(i.width,c.length,t.length>0)),p=c.length-d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-\
shelf-cart${u.state?.waiting?" wait":""}`,children:[a(vo,{game:u.game,label:`${u.title}, ${u.sub}`,note:oE(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[
a("b",{title:u.title,children:u.title}),f("small",{children:[_p(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"\
cs-b-shelf-more",onClick:o(()=>r(c.length>d.length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.
length?"With your library":"Being worked on"})]})]},"all"):null]})}o(Ox,"CartShelf");var iE=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],Il={height:176,width:264},Gx=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage");function aE({at:e,asset:t,text:n,onSave:r,onCancel:s}){let[i,l]=B(n);return f("form",{className:`cs-b-pm-note${e.up?" up":""}`,onSubmit:o(c=>{c.preventDefault(),r(i.trim())},"onSubm\
it"),style:{height:Il.height,left:e.x,top:e.y},children:[a("span",{className:"cs-b-pm-eyebrow",children:`Note on ${t.name}`}),a("textarea",{"aria-label":`Note on ${t.name}`,autoFocus:!0,onChange:o(c=>l(
c.target.value),"onChange"),onKeyDown:o(c=>{c.key==="Escape"&&s()},"onKeyDown"),rows:3,value:i}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-\
pm-btn quiet",onClick:s,type:"button",children:"Cancel"}),a("button",{className:"cs-b-pm-btn go",type:"submit",children:n?"Save note":"Add note"})]})]})}o(aE,"NotePopover");function Fx({game:e,notes:t,
onNotes:n}){let r=Qa(e?.id,e?.sourceDigest),[s,i]=B(null),[l,c]=B(null),d=iE.map(([g,b])=>[g,b,(r||[]).filter(y=>y.kind===g)]).filter(([,,g])=>g.length),p=d.find(([g])=>g===s)??d[0],u=o(g=>g.filter(b=>t[b.
path]).length,"noted"),h=o((g,b)=>{let y=g.currentTarget.closest(".cs-b-tx")?.getBoundingClientRect()??{bottom:window.innerHeight,right:window.innerWidth},x=g.clientY+Il.height>y.bottom;c({asset:b,at:{
up:x,x:Math.max(8,Math.min(g.clientX,y.right-Il.width-8)),y:x?g.clientY-Il.height:g.clientY}})},"openNote"),m=o(g=>{let{[l.asset.path]:b,...y}=t;n(g?{...y,[l.asset.path]:{name:l.asset.name,text:g}}:y),
c(null)},"save");return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${d.reduce((g,[,,b])=>g+b.length,0)} pieces`:"Art"}),d.length>1?a("div",{className:"\
cs-b-pm-tabs",role:"tablist",children:d.map(([g,b,y])=>f("button",{"aria-selected":g===p[0],className:g===p[0]?"on":"",onClick:o(()=>i(g),"onClick"),role:"tab",type:"button",children:[b,a("b",{className:u(
y)?"note":"",children:u(y)?`${y.length} · ${u(y)} noted`:y.length})]},g))}):null,p?a("div",{className:"cs-b-pm-assets",children:p[2].map(g=>f("div",{className:`cs-b-pm-asset${t[g.path]?" noted":""}${l?.
asset.path===g.path?" open":""}`,onClickCapture:o(b=>{b.stopPropagation(),h(b,g)},"onClickCapture"),children:[a(mo,{asset:{path:g.path,version:`list:${g.modifiedAt}`},size:"lg"}),a("span",{children:g.
name})]},g.path))}):null,l?a(aE,{asset:l.asset,at:l.at,onCancel:o(()=>c(null),"onCancel"),onSave:m,text:t[l.asset.path]?.text??""},l.asset.path):null]})}o(Fx,"ArtCard");var lE={done:"Done",now:"Building",next:"Next"};function cE(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?st(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(cE,"doing");function dE({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(vo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Dn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Ss,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(dE,"Ready");function Lx({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(dE,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:cE(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(j,{name:"check",
size:12}):null,a("em",{children:lE[p.state]})]},u))})]})}o(Lx,"BuildProgress");function pE(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(pE,"sections");function jx({plan:e}){let t=fo.map(n=>[n,e.approved.includes(n)?Sh(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...pE(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Mn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${oe}`})]})]})}o(jx,"PlanSheet");function zx({plan:e,work:t,onWork:n}){let r=li.findIndex(([s])=>s===kh(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:li.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(j,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(zx,"PlanTrack");var uE=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Ux({questions:e,onSend:t}){let[n,r]=B(0),[s,i]=B(()=>e.map(()=>"")),l=G(null),c=n===e.length-1;O(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,m)=>m===n?p:h);i(
u),c?t(uE(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Ux,"QuestionForm");function mE({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Mn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),Mn[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(mE,"SkipDialog");function $x({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=B(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Mn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(mE,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o($x,"Revie\
wBar");var fE={"D-pad":["←","↑","↓","→"],Up:["↑","W"],Down:["↓","S"],Left:["←","A"],Right:["→","D"],A:["Z"],B:["X"],Start:["Enter"],Select:["P"]},Wx=o(e=>e.map(t=>a("kbd",{children:t},t)),"ke\
ys");function hE({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f(
"tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:Wx(fE[t.button]??[])}),a("td",{children:Wx([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mou\
se"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}o(hE,"Controls");var qx=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("s\
pan",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Hx({brief:e}){return f("div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Br\
ief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),qx("How it plays",a("ul",{children:e.plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?qx("Controls",a(hE,{controls:e.controls})):
null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Hx,"BriefCard");var gE="ABCDEFGHIJKL";function bE({stage:e,option:t}){return e==="cover"?a(Gn,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(bE,"Pictu\
re");function Yx({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Mn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(bE,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:gE[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Yx,"OptionsCard");function Dp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Dp,"LevelCard");function Qx({plan:e,game:t,pick:n,onPick:r,notes:s,onNotes:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?
c.title?a(Hx,{brief:c}):null:l==="art"?a(Fx,{game:t,notes:s,onNotes:i}):l==="level"?c.tuning?.length?a(Dp,{tuning:c.tuning}):null:c.options?.length?a(Yx,{onPick:fo.includes(l)?r:null,options:c.options,
pick:n,stage:l}):null}o(Qx,"StageCard");function Vx({children:e}){let t=G(null);return O(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Vx,
"PlanTail");function xE(e,t,n){let r=fo.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Mn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Xa}${s}. Skip the rest of the reviews and build the\
 game.`:`${Xa}${s}.`}o(xE,"approvalMessage");function yE(e,t,n){let[r,s]=B(null),i=e?JSON.stringify(e):null,l=o(()=>i?On({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return O(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(yE,"usePlan");function Jx({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,m]=yE(p,u,p&&u?r?.items?.length??0:0),[g,b]=B(!1),[y,x]=B(null),[A,w]=B({}),v=h?.shown??null;if(O(()=>{x(null),w({})},
[v]),O(()=>{p&&!u&&c()},[u]),!h)return null;let E=h,K=fo.includes(v)?E.cards[v]?.options??[]:[],N=!!v&&!u,C=Object.keys(A).length,P=N&&v==="level"?E.cards.level?.tuning??[]:[],k=o(async M=>{let R=await On(
{action:"approve",...p,pick:y,rest:M,review:E.review,stage:v}).catch(()=>null);R?.ok?s(xE(E,y,M)):I.notify({kind:"error",message:R?.error??"Could not approve it."}),m()},"approve"),S=null;return E.building?
S=a(Lx,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:E}):N&&!(l&&P.length)&&(S=a(Qx,{game:t,notes:A,onNotes:w,onPick:x,pick:y,plan:E})),{ask:E.questions.length&&!u?a(Ux,{onSend:o(M=>{s(M)},"o\
nSend"),questions:E.questions},E.questions.join(`
`)):null,placeholder:N?"Or say what to change…":null,review:N?a($x,{notes:C,onApprove:o(M=>{k(M)},"onApprove"),onNotes:o(()=>{s(Gx(A)),w({})},"onNotes"),plan:E,ready:!K.length||y!=null}):null,sheet:a(
jx,{plan:E}),track:a(zx,{onWork:o(()=>b(!g),"onWork"),plan:E,work:g}),view:{aside:P.length?a(Dp,{tuning:P}):null,quiet:!g,tail:S?a(Vx,{children:S},E.building?"build":v):null}}}o(Jx,"usePlanSession");function Xx(e,t,n){let[r]=B(()=>t!==null?t:Ue(e,"buildSelected","new")||"new"),s=t??r;return O(()=>{if(t===null){n(s);return}Ke(e,"buildSelected",t)},[e,n,s,t]),s}o(Xx,"useBuildSelection");function Zx({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:m=!1,backendReady:g=!0,
updating:b=!1}){let y=Z(Ne),x=Z(Qo),[A,w]=Hh(e),v=Z(Er),[E,K]=B({bound:{},released:{}}),N=Xx(e,n,r),C=le(()=>t.map(q=>{let ce=q.session&&E.released[q.id]!==q.session.storedId?q.session:null,ve=E.bound[q.
id],Be=ce?.storedId,We=(!Be||Be===ve?.replaces?ve?.stored:null)??Be??null;return{...q,session:ce,title:q.displayTitle||q.title,buildSession:We}}),[t,E.bound,E.released]),P=le(()=>[...Array.isArray(s)?
s:[],...i.filter(q=>!(s??[]).some(ce=>ce.storedId===q.storedId))].filter(q=>!C.some(ce=>ce.buildSession===q.storedId)),[s,i,C]),k=N.startsWith("pending:")?N.slice(8):null,S=k?C.find(q=>q.buildSession===
k):null;O(()=>{S&&r(S.id)},[S?.id]),O(()=>{P.some(q=>y[q.storedId]?.busy===!1)&&u()},[P.map(q=>y[q.storedId]?.busy).join(",")]);let M=S??C.find(q=>q.id===N)??null,R=P.find(q=>q.storedId===k)??null,T=N!==
"new"&&!M&&!R,_=c&&T&&!k&&p.includes(N),F=c&&T&&(k?!y[k]?.busy:!_),D=T&&(!c||!k);O(()=>{F&&te("new")},[F,N]),O(()=>(_a.set(M?.id??null),()=>_a.set(null)),[M?.id]);let Y=!!(M?.session&&M.session.thisProfile===
!1),z=Y?null:M?.buildSession??R?.storedId??null,$=z?y[z]:null,[W,fe]=B({}),V=M&&z&&W[M.id]===z?z:null,J=!!(M&&!Y&&(!z||V));O(()=>{fe(q=>{let ce=Object.entries(q).filter(([ve,Be])=>C.some(We=>We.id===ve&&
We.buildSession===Be));return ce.length===Object.keys(q).length?q:Object.fromEntries(ce)})},[C]);let[ie,xe,re]=op(e,N==="new"||J),Ge=v.has(M?.id),ae=!!($?.opening||z&&!J&&!$?.runtime&&!$?.failure&&!$?.
missing&&!$?.deleted);O(()=>{z&&$?.runtime&&Yf(z,$.runtime)},[z]),O(()=>{!z||$?.runtime||$?.opening||$?.failure||$?.deleted||(M?.session?.storedId===z&&M.session.exists===!1?Se(z,q=>q.missing?q:{...q,
missing:!0}):$a(z,M?.id))},[z,$?.runtime]),O(()=>{z&&$&&!$.busy&&($.lastCompleteAt??0)>($.seenAt??0)&&Se(z,q=>({...q,seenAt:Date.now()}))},[z,$?.lastCompleteAt,$?.busy]);let{onClosePlayer:Q,onFrame:ee,
onPlay:ge,playerOpen:Ee}=Jg(h,M,$,!D&&!Y),te=o(q=>{g&&h.choose(q===N?null:()=>r(q))},"select"),Oe=o(()=>Kt()?(I.notify({kind:"warning",message:an}),!0):!1,"refuseWhileUpdating"),ye=o(async({idea:q,name:ce,
plan:ve})=>{if(Oe())return!1;let Be=null;try{Be=await Td(ce.trim()||"New game",ie);let We=await On({action:"start",stored:Be,name:ce.trim()||null,plan:ve}),$n=await up(Be,We?.pending?.createdAt);if(!await po(
Be,q.trim(),q.trim(),[],{mustLand:!0}))return On({action:"cancel",stored:Be}).catch(()=>{}),Kt()||I.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first messag\
e."}),!1;let to={storedId:Be,name:ce.trim()||null,createdAt:Date.now()/1e3};return l(qt=>[...qt,to]),h.accept($n,()=>r(`pending:${Be}`)),u(),!0}catch(We){return I.notify({kind:"error",message:`Could n\
ot start the conversation: ${pe(We).message}`}),Be&&On({action:"cancel",stored:Be}).catch(()=>{}),!1}},"startGame"),Te=o(async q=>{try{await On({action:"cancel",stored:q.storedId})}catch(ce){I.notify(
{kind:"error",message:`Could not discard it: ${pe(ce).message}`});return}l(ce=>ce.filter(ve=>ve.storedId!==q.storedId)),te("new"),u()},"discard"),Pe=J?null:z,de=Pe?$:null,it=de?.unsettled?null:de?.items??
null,ut=E.bound[M?.id],Lt=ut&&ut.stored===z?ut.replaces??M.id:z??M?.id??"",[gt,nn]=B(null),[rn,Ie]=B(null),_e=G(null);(!de?.busy||_e.current===null)&&(_e.current=it);let Mt=le(()=>Za(rr(_e.current??[])),
[_e.current]),At=o(async(q,ce=[],ve=q,Be)=>{if(Oe())return!1;let We=h.state.get().capture();if(!J)return We&&await We,z?po(z,q,ve,ce,Be):!1;let{id:$n,title:to}=M;if(Er.get().has($n))return!1;Er.set(new Set(
[...Er.get(),$n]));try{let qt=await Td(to,ie);return Oe()?!1:(await Promise.all([On({action:"bind",game:$n,stored:qt,...V?{replace:V}:{}}),We]),K(ta=>({...ta,bound:{...ta.bound,[$n]:{stored:qt,replaces:z}}})),
u(),await po(qt,q,ve,ce,Be))}catch(qt){return I.notify({kind:"error",message:`Could not start the conversation: ${pe(qt).message}`}),!1}finally{Er.set(new Set([...Er.get()].filter(qt=>qt!==$n)))}},"se\
nd"),Jr=o(()=>{M&&z&&$?.missing&&!Er.get().has(M.id)&&fe(q=>({...q,[M.id]:z}))},"startOver"),bn=o(async q=>{let ce=q?.buildSession;if(ce){try{await On({action:"unbind",game:q.id,stored:ce})}catch(ve){
I.notify({kind:"error",message:`Could not stop editing ${q.title}: ${pe(ve).message}`});return}$e("session.set_hidden",{session_id:ce,hidden:!1}).catch(ve=>console.warn("[hermretro] could not show the\
 old conversation in the sidebar:",pe(ve).message)),K(ve=>{let Be={...ve.bound};return delete Be[q.id],{...ve,bound:Be,released:{...ve.released,[q.id]:ce}}}),N===q.id&&te("new"),u()}},"stopEditing"),mt=G(
{key:"",value:{}}),xn=le(()=>{let q={};for(let[ve,Be]of Object.entries(y))q[ve]={busy:!!Be?.busy,waiting:!!Be?.items?.some(We=>(We.kind==="clarify"||We.kind==="approval")&&!We.answered),unread:ve!==z&&
(Be?.lastCompleteAt??0)>(Be?.seenAt??0)};let ce=JSON.stringify(q);return ce!==mt.current.key&&(mt.current={key:ce,value:q}),mt.current.value},[y,z]),Tt=M?.title??R?.name??(D?"Build":"New game"),yn=le(
()=>_x(C,P,xn,N),[C,P,xn,N]),Un=le(()=>C.filter(q=>!q.buildSession&&q.id!==N),[C,N]);O(()=>{if(!g)return;let q=o(ce=>{if(!(ce.ctrlKey||ce.metaKey)||ce.altKey||ce.shiftKey||!/^[1-9]$/.test(ce.key))return;
let ve=yn[Number(ce.key)-1];ve&&(ce.preventDefault(),te(ve.key))},"onKey");return window.addEventListener("keydown",q),()=>window.removeEventListener("keydown",q)},[yn,g]);let Io=a(Ix,{entries:yn,library:Un,
onRequestSeen:o(()=>Ie(null),"onRequestSeen"),request:rn,onDiscard:o(q=>Te(q),"onDiscard"),onOpenChat:Nn,onSelect:te,onStop:bn,selected:N,title:Tt}),Ze=Jx({chat:de,ctx:e,game:M,hardwareOn:m,onLibraryChanged:u,
onPlay:ge,pending:R,playing:Ee,send:o(q=>At(q),"send")}),rt=N==="new"?a("header",{className:"cs-b-head",children:Io}):f("header",{className:"cs-b-head",children:[Io,Ze?Ze.track:a(Fb,{builds:Mt,chat:de,
game:M}),Ze?null:a("span",{className:"cs-grow"}),M&&!Y?a(Lb,{builds:Mt,busy:!!(de?.busy||de?.opening||de?.missing||de?.failure||Ge||b),game:M,stored:Pe,onRestore:o((q,ce,ve)=>!Oe()&&jb(M.id,q,ce,ve,(Be,We)=>At(
Be,[],We,{mustLand:!0}),u),"onRestore"),onShow:o(q=>nn({key:q,stored:Pe}),"onShow")},M.id):null,R&&!de?.busy?a(L,{onClick:o(()=>{Te(R)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),
wn=de?.busy?de.items?.find(q=>(q.kind==="clarify"||q.kind==="approval")&&!q.answered)??null:null,Xr=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-\
small",children:ae?"Opening the conversation…":`Tell ${oe} what to make or change in ${Tt}.`}),ae?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),gr=d||
(_?"Could not read the selected game.":null),Zr=gr?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:gr},"library-error"):null,Wt;D?Wt=gr?null:a("div",{className:"cs-b-empty",children:a(
Le,{quiet:!0,children:"Reading your games…"})}):Y?Wt=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${M.session.profileName?`“${M.
session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):de?.missing?Wt=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"\
This game’s conversation was removed from Hermes. The game itself is fine."}),M?a(L,{disabled:Ge,onClick:Jr,size:"sm",children:"Start a new conversation"}):null]}):de?.failure?Wt=f("div",{className:"\
cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${de.failure}`}),a(L,{onClick:o(()=>{oi(Pe)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):
(!de?.items?.length||de.unsettled)&&!de?.busy?Wt=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[Xr,(Ee||Dn(M))&&!ae?a("div",{className:"cs-b-her",children:Ee?a(gs,{ctx:e,
game:M,note:null,onClose:Q,onFrame:ee,stored:Pe},`player:${M.id}`):a(yo,{game:M,onPlay:ge,state:"ready"})}):null]})}):Wt=a(Gb,{chat:de,ctx:e,empty:Xr,game:M,onClosePlayer:Q,onFrame:ee,onPlay:ge,onSend:o(
(q,ce,ve)=>{At(q,ve??[],ce??q)},"onSend"),focusTurn:gt?.stored===Pe?gt:null,onFocusHandled:nn,playerOpen:Ee,stored:Pe},Pe??"none");let eo=!D&&a(fh,{busy:!!de?.busy,game:M,fresh:J,disabled:!!(!g||b||Ge||
Y||de?.opening||de?.missing||de?.failure||!J&&!de?.runtime),onSend:At,onStop:o(()=>{Pd(Pe)},"onStop"),picker:Y||de?.missing?null:J?a(sp,{ctx:e,disabled:Ge||b,onPick:xe,options:re,pick:ie}):Pe?a(ig,{chat:de,
ctx:e,disabled:!de?.runtime,stored:Pe}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":Ge?"Starting the conversation…":de?.busy?`Reply to ${oe}…`:Ze?.placeholder??`Tel\
l ${oe} what to change in ${Tt}…`,status:de?a(Xg,{chat:{...de,stored:Pe},onStop:o(()=>{Pd(Pe)},"onStop")}):null,ask:wn&&Pe?a(_b,{item:wn,stored:Pe},wn.requestId??"prompt"):Ze?.ask??null,review:Ze?.review??
null,stored:Pe,draftKey:z??M?.id??null},`composer:${Lt}`),on=N==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(ks,{id:"platformer"},"level"),rt,Zr,a(Hb,{onStart:ye,updating:b,picker:a(
sp,{ctx:e,onPick:xe,options:re,pick:ie,up:!1})},"new"),a(Ox,{entries:yn,onAll:o(q=>Ie(ce=>({view:q,seq:(ce?.seq??0)+1})),"onAll"),onSelect:te,others:Un},"shelf")]}):f("div",{className:"cs-b-chat",children:[
rt,Zr,...Ze?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(Tr.Provider,{value:Ze.view,children:Wt},"body"),eo]},"main"),Ze.sheet]},"plan")]:[Wt,eo]]}),ne=N!==
"new"&&de&&x?.stored===Pe?a(eg,{chat:de,onWidth:w,picked:x,stored:Pe,width:A},`helper:${Pe}:${x.key}`):null;return a(zt.Provider,{value:Zg(M,de?.items??[]),children:f("div",{className:"cs-b","data-hel\
per":ne?"true":void 0,style:ne?Yh(A):void 0,children:[on,ne]})})}o(Zx,"BuildPage");async function wE(e){if(Kt())throw new Error(an);let{data:t}=await Ot(pa,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(wE,"createStudioProf\
ile");var Op=null;function Gp(e){return Op??=wE(e).finally(()=>{Op=null}),Op}o(Gp,"createStudioProfileOnce");var Ol=[U,"install"],Ri="installStartPending",ey="start_admitted",vE=6e4,AE=new Set(["idle","running","done","failed","cancelled","interrupted"]),un="The install status could not be confirmed.",kE="Th\
e game tools are being installed.";function Ns(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&AE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Ns,"confirmedInstall");function pn(e){return e.storage.get(Ri,null)}o(pn,"pendingStart");function ny(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(ny,"validAdmission");function Wr(e,t){return ny(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Wr,"sameAdmission");function Fp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(Fp,"installBusy");async function ty(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ot(qn,s,3e4);if(Ns(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=pe(s);n={error:i,unsupported:l}}let r=e.getQueryData(Ol);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||un}}o(ty,"fetchInstall");function Dl(e,t){return e&&t?.ok===!0&&Wr(e.admission,t.expired_admission)}o(Dl,"expired");function Lp({ctx:e,
enabled:t,polling:n}){let r=Re(),s=G(!1),[i,l]=B(null),c=pn(e),d=we({queryKey:Ol,queryFn:o(()=>ty(r,pn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let v=w?.state?w.state.data:w;return pn(e)||v?.ok===
!1||Fp(v)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Ns(d.data),u=Fp(d.data),h=c&&!Dl(c,d.data),m=i===!0||!!h&&Wr(i,c.admission),g=d.isError?pe(d.error).message:d.data?.error,b=h&&(c.error||
un)||!p&&(g||d.data&&un)||null,y=!h&&!u&&p;return O(()=>{Dl(c,d.data)&&Wr(c.admission,pn(e)?.admission)&&e.storage.set(Ri,null)},[e,c,d.data]),{...d,busy:u,canStart:y,start:o(async()=>{if(!t||!y||s.current||
pn(e)||Kt())return null;s.current=!0,l(!0);let w=null;try{let{data:v}=await Ot(qn,{action:"prepare_start"},3e4);if(v?.ok!==!0||!ny(v.admission))return{ok:!1,error:v?.error||un};if(pn(e)||Kt())return null;
if(e.storage.set(Ri,{admission:v.admission}),!Wr(v.admission,pn(e)?.admission))return{ok:!1,error:un};w=v.admission}catch(v){return{ok:!1,error:pe(v).message||un}}finally{s.current=!1,l(w)}try{let v;try{
v=(await Ot(qn,{action:ey,admission:w},vE)).data}catch(N){v={error:pe(N).message}}let E=Wr(w,v?.admission)&&Ns(v,!0),K=v?.ok===!1&&(Wr(w,v.admission)&&typeof v.code=="string"&&!!v.code&&v.code!=="UNAV\
AILABLE"||v.error===`Unknown action '${ey}'.`);if(!Wr(w,pn(e)?.admission))return null;if(E){if(await r.cancelQueries({queryKey:Ol}),!Wr(w,pn(e)?.admission))return null;r.setQueryData(Ol,v)}if(E||K)e.storage.
set(Ri,null);else{let N=v?.error||un;e.storage.set(Ri,{admission:w,error:N}),v={...v,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),v}finally{l(v=>v===w?null:v)}},"start"),starting:m,unavailable:b,
confirmIdle:o(async()=>{let w=pn(e),v=await ty(r,w),E=pn(e);return s.current||Fp(v)?kE:w&&!Dl(w,v)||E&&!Dl(E,v)?E?.error||w?.error||un:Ns(v)?null:v.error},"confirmIdle"),updateBlock:b||(p?null:un)}}o(
Lp,"useInstall");function SE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(SE,"nodeState");var ry=["firmware","devmode","devicecli","hardware"],EE=["profile","toolchain",...ry],KE={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Cs={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Mi(e){let[t,n]=B(()=>({...Ue(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Ke(e,"setup",l),l}),"update")]}o(Mi,"useSetupMemory");function NE(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(NE,
"toolchainState");function Ti({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?SE(s.node).ok?NE(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return EE.map(c=>({id:c,title:KE[c],hardware:ry.includes(c),manual:c in Cs,state:l[c],
complete:l[c]==="done"}))}o(Ti,"computeSteps");var Bs={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var CE=66e4;function BE(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(BE,"needsClaude");function RE(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(RE,"signInError");function jp({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=B([]),l=G(null);ue(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await ct(Um,{},CE);if(u?.claude_login?.signed_in!==!0)throw new Error(RE(u));let h=l.current;if(h?.scope!==p)return;I.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&I.notify({kind:"error",message:He(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(jp,"useClaudeSignIn");
function ME(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Bs[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Bs[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>I.navigate(Fo),"onClick"),children:"Repair"}}}o(ME,"ban\
nerParts");function zp({step:e,profile:t,signIn:n}){let{text:r,button:s}=ME(e,BE(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(j,{name:"warning",size:14}),a("span",{children:r}),
a(L,{...s,size:"sm",variant:"outline"})]})}o(zp,"RepairBanner");var oy=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var sy=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Gl=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],qr="update",mn="updatePending",TE=3e5;function tn(e,t,n,r){return e.route?I.requestProfile(
e.route,t,n,r):I.request(t,n,r)}o(tn,"requestOn");async function Up(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=I.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return null;let s=(await I.profileRoutes().catch(()=>[])??[]).find(i=>qe(i)===t);return s?{route:s,profile:t}:
null}o(Up,"installTarget");async function Fl(e=!1){let t=Me(),n=lt();if(n)return{route:n.route,profile:ke,owner:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await I.profileRoutes()??[]).find(i=>qe(i)===ke&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Fl,"studioReloadTarget");var PE=new Set(["starting","working","waiting","streaming"]);async function fn(e){
if(!e)return[];let t=await tn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>PE.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(fn,"busyChats");function Rs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Rs,"busySentence");function iy(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===U||n?.key===U)??null}o(iy,"pluginRow");async function Ll(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Ll,"refreshDesktopHalf");async function _E(e){if(e.owner&&e.owner!==Me())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof I.profileRoutes!="function")return!1;
let i=qe(t)??e.profile??s.profile;if(t=(await I.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&qe(c)===i),!t||s!==Me())return!1}let n=o(s=>I.requestProfile(t,"plugins.manage",{action:"\
toggle",name:U,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(_E,"reloadStudio");async function ay({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===ke&&e.profile!==ke){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await tn(e,pa,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await _E(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(ay,"loadIntoStudio");async function jl({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:m=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=o(w=>(r||p(),w),"refuse"),x;try{x=await tn(e,"plugins.manage",{action:"update",name:U,...n},TE)}catch(w){let v=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?y({kind:"failed",error:v}):{kind:"partial",error:`Hermes's answer was lost (${v}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let A=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await ay({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:m});if(!w.ok)return{kind:"partial",error:w.error};A=!w.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await Ll()}}o(jl,"runUpdate");async function zl({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await ay({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Ll()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(zl,"runReload");var Ms="Restart Hermes to load the updated plugin.";function IE(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(IE,"requireAnswer");function Eo({owner:e,route:t,revision:n}){return e===Me()&&An(e,t,n)}o(Eo,"bindingCurrent");function Ts(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Ts,"repairable");async function DE(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>Eo(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await I.requestProfile(s,t,n,r):await I.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(DE,"readAt");async function tt(e,t,n,r){
return IE(await DE(e,t,n,r))}o(tt,"requestAt");async function Ul(e){return!!(await tt(e,St,{sync:!1})).restart_needed}o(Ul,"restartNeeded");async function $l(e){let t=wt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await tt(n,Wn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!pe(c).notLoaded)throw c}let i=((typeof I.profileRoutes=="function"?await I.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(qe(d)===ke)-+(qe(c)===ke)),l=!1;for(let c of i){if(r&&qe(c)!==ke)continue;let d={owner:e,revision:t,route:c},
p;try{p=await tt(d,Wn)}catch(u){if(pe(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&qe(c)===ke};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>qe(d)===ke),null,...i.filter(d=>qe(d)!==ke)]){let d={owner:e,revision:t,route:c};try{let p=await tt(d,St,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=qe(c)??p.profile?.name??e.profile,h=i.find(m=>m.connectionId===(e.connectionId??"local")&&m.targetProfile===u&&m.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!pe(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o($l,"readFirstRun");async function OE(e){let{status:t}=e.data,n=qe(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Ms);let s={profile:n,route:r},i=await zl({install:null,studio:s,busy:o(()=>fn(s),"busy"),loadedNow:o(()=>{if(!Eo(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await tt({...e,route:r},qn,{action:"status"});return Ns(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:un},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Rs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Ms)}o(OE,"activate");function ly({binding:e,reload:t}){let[n,r]=B(!1),[s,i]=B(""),l=o(async()=>{r(!0);try{await OE(e),Eo(e)&&t()}catch(c){Eo(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>I.navigate(Lo),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(ly,"LegacyGateway");function Wl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(Wl,"ImageKeyForm");function Pi({id:e,label:t}){let n=ol(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(Pi,"ProviderLogo");var Fn=o(e=>e.status==="ready","readyImage"),ql=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),cy=o(e=>e.default??e.models[0]?.id??"","defaultModel");function Hl({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=B(null),[i,l]=B(null),[c,d]=B(null),[p,u]=B(""),[h,m]=B(null),[g,b]=B({}),[y,x]=B(""),[A,w]=B(!1),[v,E]=B(0),K=G(null);O(()=>{if(!t)return;let S=!0;return s(null),l(null),m(null),
b({}),x(""),e("image_options").then(M=>{S&&(K.current=M.selected,s(M.providers),l((M.providers.find(R=>R.id===M.selected.provider&&Fn(R))??(n?M.providers.find(Fn):null))?.id??null))},M=>{S&&x(M.message)}),
()=>{S=!1}},[e,v,t]),O(()=>{if(!i)return;let S=!0;return d(null),u(""),e("image_models",{provider:i}).then(M=>{if(!S)return;let R=K.current.provider===i&&M.models.some(T=>T.id===K.current.model);d(M.models),
u(R?K.current.model:cy(M))},M=>{S&&x(M.message)}),()=>{S=!1}},[e,i]);let N=o(async S=>{w(!0),x("");try{return await S()}catch(M){x(M.message)}finally{w(!1)}},"run"),C=o(async(S,M,R=e)=>{await R("image\
_select",{provider:S,model:M}),K.current={provider:S,model:M}},"select"),P=o((S,M=e)=>N(async()=>{let R;for(let _ of S.keys)g[_]?.trim()&&(R=await M("image_key",{provider:S.id,name:_,value:g[_]}));if(!R)
return!1;s(R.providers),b({});let T=R.providers.some(_=>_.id===S.id&&Fn(_));return T&&m(null),T}),"saveKeys"),k=r?.find(S=>S.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:m,keys:g,setKeys:b,error:y,busy:A,run:N,saveKeys:P,chosen:k,others:(r??[]).filter(S=>S!==k),reload:o(()=>E(S=>S+1),"reload"),choose:o(S=>N(async()=>{await C(i,S),u(S)}),"choose"),use:o((S,M=e)=>N(
async()=>(await C(S,cy(await M("image_models",{provider:S})),M),l(S),!0)),"use")}}o(Hl,"useImagePicker");function Yl({request:e,read:t,onDone:n,onCancel:r}){bo(t);let[s,i]=B(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:m,setAdding:g,keys:b,setKeys:y,error:x,busy:A,run:w,saveKeys:v,
chosen:E,others:K,reload:N}=Hl({request:e}),C=o(S=>Fn(S)?a("button",{type:"button",disabled:A,onClick:o(()=>d(S.id),"onClick"),children:"Use"}):f("span",{children:[!!S.keys.length&&m!==S.id&&a("button",
{type:"button",disabled:A,onClick:o(()=>{y({}),g(S.id)},"onClick"),children:"Add key"}),S.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>I.navigate(aa),"onClick"),children:"Sign in"})]}),
"actions"),P=o(S=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(Pi,{id:S.id,label:S.label}),a("strong",{children:S.label}),C(S)]},S.id),m===S.id&&a(Wl,{row:S,keys:b,setKeys:y,busy:A,onSave:o(async()=>{
await v(S)&&d(S.id)},"onSave")},`${S.id}-key`)],"line"),k=o((S,M)=>M.length?[a("div",{className:"cs-fr-group",children:S},S),...M.flatMap(P)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Fn).length} ready`})]}),!l&&!x&&a(Le,{quiet:!0,
children:"Finding image providers…"}),E&&f("div",{className:"cs-fr-one",children:[a(Pi,{id:E.id,label:E.label}),f("div",{children:[a("strong",{children:E.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:A||!p,value:u,onChange:o(S=>h(S.target.value),"onChange"),children:(p??[]).map(S=>a("option",{value:S.id,children:ql(S)},S.id))})]}),E&&!!K.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${K.length} ${s?"⌄":"›"}`})]}),l&&(s||!E)&&a(
"div",{children:[...k("Ready",K.filter(Fn)),...k("Needs setup",K.filter(S=>!Fn(S)))]}),x&&a("p",{role:"alert",children:x}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:A||!E||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),x&&a("button",{type:"button",disabled:A,onClick:N,
children:"Refresh"}),r?a("button",{type:"button",disabled:A,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:A,onClick:o(()=>{w(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o(Yl,"ImagePicker");var $p={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},Wp=o(e=>`${$p[e.kind]} · ${e.profile}`,"sourceLabel"),Ql=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),dy=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function Vl({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=B(null),[c,d]=B({}),[p,u]=B({}),[h,m]=B(null),[g,b]=B(""),[y,x]=B(""),[A,w]=B(!1),[v,E]=B(0),[K,N]=B(null),
[C,P]=B(!1),[k,S]=B(!1),M=G(null);O(()=>{if(!r)return;let z=!0;return l(null),d({}),u({}),b(""),N(null),x(""),P(!1),S(!1),t().then($=>{if($)throw new Error(Ms);return z&&e("manage_providers")}).then($=>{
if($){if(!$.visit)throw new Error(Ms);if(!z){s&&dy(e,$.visit);return}return M.current=$.visit,P(!0),e("discover_providers",{visit:$.visit}).then(W=>{z&&(m(W.model_revision),l(W.providers))})}}).catch(
$=>{z&&x($.message)}),()=>{z=!1,s&&M.current&&dy(e,M.current),M.current=null}},[e,v,r]);let R=o(z=>z.sources.find($=>$.id===p[z.provider])??z.sources.find($=>$.kind!=="unavailable")??z.sources[0],"sou\
rceFor"),T=(i??[]).filter(z=>c[z.provider]).map(R).filter(z=>z.kind!=="unavailable"),_=T.flatMap(z=>z.models.map($=>({source:z.id,model:$}))),F=_.find(z=>JSON.stringify(z)===g),D=o(async z=>{let $=M.current;
if($){w(!0),x("");try{z==="skip_providers"?await e(z,{visit:$}):await e(z,{visit:$,source:K?.source,sources:T.map(W=>W.id),default_model:F?{...F,revision:h}:null},z==="provider_sign_in"?315e3:void 0),
M.current===$&&(M.current=null,P(!1)),n()}catch(W){x(W.message),N(W.code==="SIGN_IN_REQUIRED"?W:null),W.code==="PROVIDERS_REOPENED"&&S(!0)}finally{w(!1)}}},"perform"),Y=o(()=>{N(null),k||x("")},"revis\
e");return{rows:i,picked:c,model:g,setModel:b,error:y,busy:A,login:K,opened:C,sourceFor:R,selected:T,opts:_,choice:F,perform:D,toggle:o(z=>{Y(),d({...c,[z]:!c[z]})},"toggle"),pickSource:o((z,$)=>{Y(),
u({...p,[z]:$})},"pickSource"),reload:o(()=>{Y(),E(z=>z+1)},"reload")}}o(Vl,"useProviderPicker");function Jl({request:e,read:t,restartNeeded:n,onDone:r,skipOnLeave:s}){bo(t);let[i,l]=B(""),{rows:c,picked:d,model:p,setModel:u,error:h,busy:m,login:g,sourceFor:b,selected:y,opts:x,choice:A,perform:w,
toggle:v,pickSource:E,reload:K,opened:N}=Vl({request:e,restartNeeded:n,onDone:r,skipOnLeave:s}),C=(c??[]).filter(P=>P.label.toLowerCase().includes(i.trim().toLowerCase()));return f("section",{className:"\
cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),c&&a("span",{children:`${c.length} found`})]}),c?.length>6&&
a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:o(P=>l(P.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:C.map(P=>{let k=b(
P),S=!!d[P.provider];return f("div",{className:"cs-fr-row","data-picked":S||void 0,children:[a(Pi,{id:P.provider,label:P.label}),f("div",{children:[a("strong",{children:P.label}),P.sources.length>1?a(
"select",{"aria-label":`Source for ${P.label}`,disabled:m,value:k.id,onChange:o(M=>E(P.provider,M.target.value),"onChange"),children:P.sources.map(M=>a("option",{value:M.id,children:M.profile},M.id))}):
a("small",{children:k.profile})]}),a("small",{title:k.reason||void 0,children:$p[k.kind]}),a("button",{type:"button",disabled:m||k.kind==="unavailable","aria-label":`${S?"Remove":"Add"} ${P.label}`,"a\
ria-pressed":S,onClick:o(()=>v(P.provider),"onClick"),children:k.kind==="unavailable"?"–":S?"✓":"+"})]},P.provider)})}),c&&!C.length&&a("p",{children:c.length?"No matching providers":"No provider \
connections found"}),!c&&!h&&a("p",{role:"status",children:"Finding providers…"}),!!x.length&&f("label",{className:"cs-fr-model",children:["Default model",f("select",{value:A?p:"",disabled:m,onChange:o(
P=>u(P.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...x.map(P=>a("option",{value:JSON.stringify(P),children:P.model},JSON.stringify(P)))]})]}),h&&a("p",{role:"\
alert",children:h}),f("div",{className:"cs-fr-actions",children:[g?.browser&&a("button",{type:"button",disabled:m||!N,onClick:o(()=>{w("provider_sign_in")},"onClick"),children:"Sign in"}),c&&a("button",
{type:"button",className:"cs-fr-primary",disabled:m||!N||c.length>0&&!y.length,onClick:o(()=>{w("import_providers")},"onClick"),children:Ql(c,y)}),h&&a("button",{type:"button",disabled:m,onClick:K,children:"\
Refresh"}),a("button",{type:"button",disabled:m||!N,onClick:o(()=>{w("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Jl,"ProviderPicker");var _i=`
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
`;var GE=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],FE={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},py={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function LE({manifest:e,
begin:t,busy:n}){return f("div",{className:"cs-fr-intro",children:[...GE.map(([r,s])=>f("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),f("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${Nt(e.bytes,{approx:!0})} download · ${Nt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(LE,
"Welcome");function qp({flow:e}){let[t,n]=B(!1),[r,s]=B(""),i=o(async m=>{if(!t){n(!0),s("");try{await m(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",h=l==="arrival";return l==="checking"?f("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:_i}),a(Le,{quiet:!0,
children:py.checking})]}):f("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:_i}),a(ks,{id:"\
platformer"}),h?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${sy}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:oy,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(LE,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(ly,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(Jl,{request:e.request,read:e.read,restartNeeded:e.
restartNeeded,onDone:e.reload},c.session):u&&c.image_decision==="pending"?a(Yl,{request:e.request,read:e.read,onDone:e.reload},c.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"s\
tatus",children:py[l]??(u?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Pre\
paring your game tools…"}),Ts(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",
{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a(
"p",{role:"alert",children:r}),u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${FE[d.
current]??d.current}`:d.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),
e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,
onClick:o(()=>i(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(qp,"FirstRunScreen");var jE=new Set(["failed","cancelled","interrupted"]),uy="Restart Hermes to finish.",my=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),zE={state:"checking"},Ps=null;function Hp(){
let e=Z(I.state.gateway),t=Z(wt),n=Z(ha),r=G(null),[s,i]=B(null),[l,c]=B(0),d=be(()=>c(v=>v+1),[]),p=be(async(v,E={},K)=>{let N=r.current;if(!N||N.owner!==n)throw new Error("Reconnect to the current s\
tudio.");let{session:C,operation:P,snapshot:k}=N.data;if(v==="maintain"&&(!N.data.studio_route||!N.data.completed||(await fn(N)).length))throw Object.assign(new Error("The studio is in use."),{code:"S\
TUDIO_BUSY"});return tt(N,Wn,{session:C,operation:P,snapshot:k,...E,action:v},K)},[n]),u=be(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Ul(r.current)},
[n]),h=G(null),m=G(null),g=G(null);O(()=>{let v=!0,E,K,N=o(k=>{v&&i({owner:n,revision:t,...k})},"publish"),C=o(k=>{v&&(E=setTimeout(P,k))},"later");async function P(){let k=!1;try{let S=K?{...K,data:await tt(
K,Wn)}:await $l(n);if(!v)return;if(K){let D=K.data;if(S.data.state===D.state&&S.data.snapshot===D.snapshot&&S.data.session===D.session&&S.data.operation===D.operation){N({state:"error",data:S.data,error:"\
Studio verification could not be confirmed."}),C(4e3);return}K=null}r.current=S;let M=S.data,R=M.state;if((R!=="ready"||!M.studio_route)&&(Ps=null),R==="ready"&&M.studio_route){h.current===M.session&&
g.current!==M.session?(N({data:M,state:"arrival"}),E=setTimeout(()=>{g.current=M.session,C(0)},7500)):(Ps={owner:n,revision:t,data:M},N({data:M,state:R,arrived:g.current===M.session}),C(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(R)){N({data:M,state:R,shown:S}),C(4e3);return}if(!M.completed&&M.session&&M.provider_decision!=="legacy"&&(h.current=M.session),R==="recover"||
R==="installing"&&M.profile_state==="missing"){N({data:M,state:"profile"}),await p("profile"),C(0);return}if(R==="verify"||R==="connect"){if(S.stale){N({data:M,state:"error",error:uy}),C(1800);return}
N({data:M,state:"connect"}),M.studio_route&&(k=!0,await p("verify")),C(M.studio_route?0:1800);return}if(!["installing","repair"].includes(R))throw new Error("Reconnect to the updated HermRetro plugin.");
let T=(await tt(S,qn,{action:"status"})).install;if(!v)return;if(!T||typeof T.state!="string")throw new Error("The installer could not be reached.");let _=T.state==="running"||T.elsewhere||T.worker_left;
if(!_&&R==="repair"&&!M.repair_paused&&m.current!==M.operation){m.current=M.operation;let D=await p("retry_install",{automatic:!0});m.current=D.operation??M.operation,C(0);return}!_&&R==="installing"&&
(!M.admitted||T.run_id!==M.operation)&&(T=(await p("install")).install);let F=!_&&(jE.has(T.state)||R==="repair");if(S.stale&&T.state==="done"&&!_&&!F&&!my(M)){N({data:M,state:"error",error:uy}),C(1500);
return}if(N({data:M,state:"installing",progress:T,retry:F}),F){C(4e3);return}T.state==="done"&&M.studio_route&&!my(M)&&!_?(k=!0,await p("verify"),C(0)):C(1500)}catch(S){if(S.code==="SETUP_CHANGED"||S.
code==="INSTALL_IN_PROGRESS")C(1500);else if(v){Ps=null;let M=r.current,R=M?.owner===n&&M.revision===t?M.data:null;i(T=>T?.owner===n&&T.revision===t&&!k&&T.state==="installing"&&T.data.session===R?.session&&
T.data.operation===R?.operation?T:{owner:n,revision:t,state:"error",error:S.message,data:R}),k&&!S.answered&&(K=M),(!k||K)&&C(4e3)}}}return o(P,"tick"),e==="open"&&P(),()=>{v=!1,clearTimeout(E)}},[e,n,
t,l,p]);let b=s?.owner===n&&s.revision===t,y=!s&&Ps?.owner===n&&Ps.revision===t,x=b?s:y?{data:Ps.data,state:"ready"}:zE,A=!b&&s?.state==="ready",w=b?r.current:null;return{...x,reconciling:A,state:e===
"open"||x.state==="ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:w,read:w?(v,E,K)=>tt(w,v,E,K):null,adopt:o(()=>tt(x.shown,Wn,{action:"adopt",session:x.data.session,snapshot:x.data.
snapshot,adoptable:x.data.adoptable}),"adopt"),cancel:o(async()=>{let v=r.current;if(!v||x.progress?.run_id!==v.data.operation)throw new Error("This install changed.");await tt(v,qn,{action:"cancel",run_id:v.
data.operation}),d()},"cancel")}}o(Hp,"useFirstRun");function fy({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(fy,"Chip");function Yp(e,t,n){let[r,s]=B(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await ud(e,t,n)}finally{s(!1)}}},"send")}}o(Yp,"useSendPrompt");function UE({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=Yp(e,t,n);return f("div",{className:"cs-actions",children:[f(L,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(j,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(oa,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(UE,"PromptActions");function hy({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(UE,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(hy,"PromptBlock");var Qp="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function by({step:e,update:t}){return e.state==="done"?a(L,{onClick:o(()=>t({[Cs[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(L,{onClick:o(()=>t({[Cs[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(j,{name:"check",size:14}),"I've done this"]})}o(
by,"Confirm");function xy({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(ft,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(bi,{ctx:e,href:as.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(by,{step:t,update:n})]})]})}o(xy,"FirmwareBody");function gy({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(gy,"Keys");function yy({step:e,update:t}){return f("div",{className:"cs-content",children:[a(ft,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(gy,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(gy,{keys:["⌘","I"]})]}),a(Ir,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
j,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(by,{step:e,update:t})})]})}
o(yy,"DevModeBody");function wy({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(ft,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Ir,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(ft,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(cg,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(bi,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(hy,{ctx:e,chat:r,label:"Install in chat",prompt:Qp})]}):a(Ir,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(wy,"DeviceSoftwareBody");var $E=["Detect the device","Stream","Flash a cartridge","Capture"];function vy({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(ft,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:$E.map(n=>a(fy,{tone:t?"good":"",children:n},n))}),a(Ir,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(L,{onClick:o(()=>I.navigate(Fo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(j,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(vy,"HardwareBody");var Vp="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Jp({status:e,removeTools:t}){let n=Re(),[r,s]=B("idle"),i=Sa(),l=o(async()=>{if(Kt()){
I.notify({kind:"error",message:an}),s("idle");return}s("working");try{let c=t?await t():(await Ot(Ws,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");I.notify({kind:"\
success",message:`Downloaded tools removed (${Nt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=pe(c);I.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:so})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Jp,"useRemoveTools");function Ay({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Jp({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:Vp}),a(L,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(L,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(L,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(Ay,"RemoveTools");function ky(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return tt(e,Wn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(ky,"sender");function Hr({checks:e=!0}={}){let[t,n]=B(
null),[r,s]=B(""),[i,l]=B(!1),c=Z(I.state.connectionId),d=Z(I.state.profile),p=G(null),u=G(0),h=be(async()=>{let w=++u.current;try{let v=await $l(Me()),E,K;e&&v.data.completed&&v.data.studio_route&&(E=
await tt(v,St,{sync:!1}),K=await tt(v,Us)),w===u.current&&(p.current=v,n({first:v.data,data:E,report:K}),s(""))}catch(v){w===u.current&&s(v.message)}},[e]);O(()=>(p.current=null,n(null),h(),()=>{u.current++}),
[h,c,d]);let m=be((...w)=>ky(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(v){s(v.message)}finally{l(!1)}},"act"),b=be(()=>Ul(p.current),[]),y=be(()=>tt(p.current,Ws,{},12e4),
[]),x=be((w,v,E)=>tt(p.current,w,v,E),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:m,read:x,act:g,removeTools:y,hold:o(()=>{let w=p.current;return{request:ky(w),
removeTools:o(()=>tt(w,Ws,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(Hr,"useStudioSetup");var Sy=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Xl=`
@font-face { font-display: block; font-family: 'Hermretro Pixel'; font-weight: 100 900; src: url(${Sy}) format('truetype'); }
.cs-page { container-type: inline-size; box-sizing: border-box; color: var(--ui-text-primary); display: flex; flex-direction: column; font-size: 13px; line-height: 1.55; min-height: 100%; overflow-x: \
clip; position: relative; width: 100%; }
.cs-page *, .cs-page *::before, .cs-page *::after { box-sizing: border-box; }
.cs-eyebrow { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 700 10.5px/1.3 ${X}; gap: 4px 10px; letter-spacing: .14em; margin: 0; text-transform: uppercase\
; }
.cs-accent { color: var(--ui-accent); }
.cs-word { color: var(--ui-text-primary); font-family: ${Ye}; font-weight: 700; line-height: .92; margin: 0; text-transform: uppercase; text-wrap: balance; }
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
`;var Ey=`
.cs-stage { display: flex; flex-direction: column; gap: 22px; min-width: 0; }
.cs-stage-head { display: flex; flex-direction: column; gap: 14px; }
.cs-content { display: flex; flex-direction: column; gap: 18px; }
.cs-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-kbd { background: transparent; border: 1px solid var(--ui-stroke-tertiary); border-bottom-width: 3px; color: var(--ui-text-primary); display: inline-grid; font: 700 12px ${X}; height: 30px; min-wi\
dth: 30px; padding: 0 8px; place-items: center; }
.cs-warnline { align-items: flex-start; color: var(--ui-text-primary); display: flex; font-weight: 500; gap: 10px; }
.cs-warnline > span:first-child { color: var(--ui-yellow); display: inline-flex; padding-top: 2px; }
`;var WE={firmware:xy,devmode:yy,devicecli:wy,hardware:vy};function Xp({ctx:e}){let[t,n]=B(!1),[r,s]=B(!1),[i,l]=Mi(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:m,refresh:g,request:b,read:y,
act:x,removeTools:A,restartNeeded:w}=Hr();O(()=>{n(!1),s(!1)},[h,m]);let v=u.current,E=v?.data.studio_route?wa(v.route,()=>u.current===v&&Eo(v)):void 0,K={data:c?.data,refetch:g},N={data:c?.report},C=(c?.
report?.components??[]).filter(k=>k.detected),P=Ti({backend:c?.data?"ok":"checking",status:K,doctor:N,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:Xl+Ey+_i}),
a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...C.map(k=>`${k.
label??k.id} ${k.detected}`)].filter(Boolean).join(" · ")}),a(L,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),
c?.first.state==="repair"&&a(L,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),Ts(c?.first)&&a(L,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},
24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(Jl,{request:b,read:y,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{n(!1),g()},"onD\
one")}):a(L,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(Yl,{request:b,read:y,onDone:o(()=>{s(!1),g()},"onDone"),
onCancel:o(()=>s(!1),"onCancel")}):a(L,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(Ay,{status:K,removeTools:A}),f("details",{open:i.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...P.filter(k=>k.hardware).map(k=>f("section",{children:[a("h4",{children:k.title}),a(WE[k.id],{ctx:e,step:k,status:K,update:l,chat:E})]},k.id))]})]})]})}
o(Xp,"SetupSettings");function Ky({status:e}){let t=e.data?.profile,[n,r]=B(!1),[s,i]=B(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await Gp(t),I.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(ft,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Le,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(Le,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(L,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(Ky,"StudioNeeded");function Ny(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(Ny,"blockRetainedControls");function qE(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&gd(e)||Ny(e)}o(qE,"blockRetainedKeys");function Cy({shell:e}){let t=le(()=>e.gameList.filter(s=>!Et(s)),[e.gameList]);if(!e.retainingBuild&&!lt()&&!e.ambientStudio)
return a(Ky,{status:e.status},"studio-needed");let n=a(Zx,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.
libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.
retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?Ny:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?qE:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(Cy,"Build");var Ii=new Map,lr=null,HE=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Zp(){lr=null;let e=[...Ii];Ii.clear();
for(let[t,n]of e){Se(t,s=>n.reduce(Jf,s));let r=Ne.get()[t];r&&!r.busy&&r.heldPick&&Xn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&Xo(t)}}o(Zp,"flushChat\
Events");function YE(e,t){let n=Ii.get(e);if(n?n.push(t):Ii.set(e,[t]),!HE.has(t.type)){lr&&lr.cancel(),Zp();return}if(!lr)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Zp);lr={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Zp,50);lr={cancel:o(()=>clearTimeout(s),"cancel")}}}o(YE,"queueChatEvent");var eu=[];
function By(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null,n=o(()=>{for(let r of eu)try{r?.()}catch{}eu=[],lr&&(lr.cancel(),lr=null),Ii.clear()},"stopAll");
if(n(),!!t){for(let r of Tf)eu.push(t(r,s=>{let i=Jt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){oi(i);return}YE(i,s)}}));e.onDispose?.(()=>{n(),_f()})}}o(By,"watchBuildChats");var Ry=`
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
`;var My=`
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
`;var Ty=`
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
`;var Py=`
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
`;var _y=`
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
`;var Iy=`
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
`;var Dy=`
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
`;var Oy=`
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
`;var Gy=`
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
`;var Fy=`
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
`;var Ly=`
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
`;var jy=`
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
`;var zy=`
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
`;var Uy=`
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
.cs-b-pm-card h3 { font: 400 20px/1.1 ${Ye}; letter-spacing: .02em; margin: 0; text-transform: uppercase; }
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
.cs-b-pm-letter { color: var(--ui-accent); font: 400 16px/1 ${Ye}; margin-right: 8px; }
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
.cs-b-pm-review > b { font: 400 15px/1 ${Ye}; letter-spacing: .03em; text-transform: uppercase; }
.cs-b-pm-veil { align-items: center; background: color-mix(in srgb, var(--ui-bg-editor) 84%, transparent); display: flex; inset: 0; justify-content: center; position: fixed; z-index: 40; }
.cs-b-pm-pop { animation: cs-b-pm-in .12s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 14px; box-shadow: 0 0 0 1px var(--u\
i-stroke-secondary), 0 30px 80px color-mix(in srgb, var(--ui-bg-editor) 80%, transparent); display: flex; flex-direction: column; gap: 16px; padding: 22px 24px; width: 380px; }
.cs-b-pm-pop h3 { font: 400 20px/1.15 ${Ye}; letter-spacing: .02em; margin: 0; text-transform: uppercase; }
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
.cs-b-pm-sheet h3 { background: var(--ui-bg-secondary); border-bottom: 1px solid var(--ui-stroke-secondary); font: 400 17px/1 ${Ye}; letter-spacing: .03em; margin: 0 -20px; padding: 16px 20px 14px; po\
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
`;function $y({game:e,prompt:t}){if(Et(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Yo(n?e.session.storedId:"",t)}o($y,"coverRequested");var Wy={id:"build",label:"Build",
Page:Cy,pad:"build",css:[df,Dy,_y,jy,af,zy,Oy,Fy,Ry,Ty,Gy,Py,My,lf,uf,Ly,Iy,Uy,cf],register:o(e=>{By(e),Wb(e),Dh(e)},"register"),listens:{"games.coverRequested":$y,"games.chatPromptRequested":$y,"emul\
ator.presented":o(e=>Mf(e),"emulator.presented"),"games.removed":o(e=>If(e?.deleted),"games.removed")}};async function Zl(e,t){let n=await e(Bm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Zl,"readGameBuildStatus");function VE({game:e,open:t}){let n=we({queryKey:[U,"captures",e?.id??null],queryFn:o(()=>ct(Nm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Ir,{children:He(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Ir,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(VE,"Captures");function ec({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===kt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(yt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(Ss,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Et(t)?null:a(ls,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(yt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(L,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(j,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(yt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(L,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(j,{name:"screen-full",size:14})})})})]},"bar"),a(VE,{game:t,
open:p&&i},"caps")]}o(ec,"EmulatorBar");function tc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(L,{onClick:n,size:"sm",
variant:"default",children:[a(j,{name:"refresh",size:14}),"Load the new build"]}),a(L,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(tc,"OverPlayer");var qy=`
.cs-bg[data-bg=platformer] canvas { bottom: 0; filter: saturate(.78); image-rendering: pixelated; image-rendering: crisp-edges; left: 0; opacity: .4; position: absolute; }
`;function nc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(nc,"rngOf");var nt=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Ct=32;function Hy(e){let t=Math.ceil(e.W/Ct)+1,n=Math.ceil((e.H+64)/Ct)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Ct)),d=Math.min(t-1,Math.floor((l.x+l.w)/Ct)),p=Math.max(0,Math.floor((l.y+64)/Ct)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Ct));for(let h=p;h<=u;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(Hy,"indexColliders");function Ko(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Ct)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Ct)),d=Math.max(0,Math.floor((n.y-8+64)/Ct)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Ct));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let m of t[u*e.gw+h])m._st!==i&&(m._st=i,s.push(m));if(r)for(let u of r)s.push(u);return s}o(Ko,"near");function Bt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Ko(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Ko(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)nt(t,m)&&(t.vx>0&&p+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&p>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)nt(t,m)&&(t.vy>0&&u<=m.y+.01?(t.y=m.y-t.h,t.vy=0,s=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&u<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=m)}return{ground:s,bumped:i,wall:l}}o(Bt,"physStep");function Yy(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Ko(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Ko(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(Yy,"solidAt");var No=2,Qy=1e3/60,JE=150,XE=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function ZE(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/No),Math.ceil((i.right-n.left)/No)])}return r}o(ZE,"flatSpans");function Vy({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,A="",w="",
v="",E=null,K=null,N=null,C=0,P=null,k=null,S=o(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*No}px`);let M=o(()=>{E!==null&&l(E),E=null,N=null},"pause"),R=o($=>{if(E=null,g()||
S()){M();return}C+=Math.min(100,$-(N??$)),N=$;let W=0;for(;C>=Qy&&W<4;)x.step(),C-=Qy,W++;W&&x.render(),E=i(R)},"frame"),T=o(()=>{if(K=null,g())return;let $={width:e.offsetWidth,height:e.offsetHeight};
if($.width<40||$.height<40){M();return}let W=Math.ceil($.width/No),fe=Math.ceil($.height/No),V=!!e.querySelector?.('[data-at-flat="arrival"]'),J=ZE(e,t),ie=JSON.stringify(J),xe=va(e,u),re=XE(xe.rgb);if(xe.
css!==v&&e.style.setProperty("--cs-at-bg",xe.css),v=xe.css,!x||x.W!==W||x.H!==fe||A!==ie){let Ge=x;if(x=n(s),x.build(W,fe,{flat:J}),A=ie,t.style.width=`${W*No}px`,t.style.height=`${fe*No}px`,x.attach(
t,re),S())for(let ae=0;ae<90;ae++)x.step();Ge&&Object.assign(x,{score:Ge.score,coinsGot:Ge.coinsGot}),(V||Ge?.arriving)&&(x.arrive(),x.arriving=V),x.render()}else w!==re&&(x.setPalette(re),x.render());
!!x.arriving!==V&&(V&&x.arrive(),x.arriving=V,x.render()),w=re,!S()&&E===null&&(E=i(R))},"sync"),_=o(($,W=!x)=>{g()||K!==null||P||(W?P=p(()=>{P=null,T()}):K=c(T,$))},"schedule"),F=o(()=>{P?.(),P=null,
K!==null&&d(K),K=null},"cancelSync"),D=o(()=>{(g()||S())&&M(),!P&&(F(),_(0))},"motionChanged"),Y=o(()=>{if(g())M(),e.style.removeProperty("--cs-at-bg"),v="",k?.(),k=null;else if(!k){let $=h("data-at-f\
lat",()=>_(JE)),W=y(()=>_(0));k=o(()=>{$(),W()},"unwatchPage")}F(),_(0,!0)},"visibilityChanged"),z=b(Y);return m?.addEventListener("change",D),Y(),()=>{M(),F(),k?.(),z(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),m?.removeEventListener("change",D)}}o(Vy,"runAttract");function Xy(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of eK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(Xy,"buildSurfaces");function eK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of Ko(e,e.sGrid,d))if(nt(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(eK,"standRuns");function tK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of Ko(e,e.sGrid,c))if(nt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(tK,"trimSpan");function Bo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Bo,"surfaceAt");function cr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,m=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=m*1.4;let g=Bt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(u===0)continue;return{s:Bo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(cr,"simulate");function Zy(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Bt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(Zy,"trail");function nu(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Bt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Bo(e,r.x+10/2,r.y+28)}return null}o(nu,"landsFrom");var Jy=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function e0(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of Jy)r(cr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Jy)r(cr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(cr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(cr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(e0,"edgesFor");function oc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(oc,"withoutMovers");function t0(e){oc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,e0(e,t))})}o(t0,"buildEdges");function n0(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Ro(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(K=>!d.has(K.id)&&!i.has(K.id)).sort((K,N)=>N.y-K.y);if(!p.length)break;let u=p[0],
h=s(u.y),m=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,y=o((K,N)=>{if(K>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let C=N;C<N+3;C++)if(!t(C,K)||e.at(C,K)!==0||e.at(C,K-1)!==0||e.at(C,K-2)!==0||e.
at(C,K+1)!==0||C>0&&e.at(C-1,K)!==0&&C===N||e.at(C+1,K)!==0&&C===N+2)return!1;return!0},"tryAt");for(let K of[3,2]){for(let N of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(y(h+K,N)){b={r:h+K,c:N};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:A}=b;for(let K=A;K<A+3;K++)e.grid[x*e.cols+K]=5;let w={x:A*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let v=e.gw;for(let K=Math.
max(0,Math.floor((w.y+64)/Ct));K<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Ct));K++)for(let N=Math.max(0,Math.floor(w.x/Ct));N<=Math.min(v-1,Math.floor((w.x+w.w)/Ct));N++)e.oGrid[K*v+N].push(w);let E={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!tK(e,E)){i.add(u.id);continue}e.surfaces.push(E),oc(e,()=>{for(let K of e.surfaces)(K===E||Math.abs(K.y-E.y)<160&&K.x1>E.x0-160&&K.x0<E.x1+160)&&e.edges.
set(K.id,e0(e,K))}),l++}return l}o(n0,"connect");function Ro(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Ro,"shortest");function r0(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(r0,"firstEdge");function o0(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let y of e.solids)if(nt({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&nt({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=o((b,y)=>{let x=[];for(let A of b){
let w={x:A.x,y:A.y,w:12,h:16};if(i(w)||c(w))return null;x.push(A)}for(let A of x)y&&(A.arc=y),e.coinSpots.push(A);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));oc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=y.y+4).sort(()=>t()-.5);for(let A of x){
let w=Zy(e,A.tx,y.y,A.lx);if(!w)continue;let v=[],E=null;for(let k of w)(!E||Math.hypot(k.x-E.x,k.y-E.y)>=30)&&(v.push({x:Math.round(k.x)-6,y:Math.round(k.y)-8}),E=k);let K=v.slice(1,-1).filter(k=>!i(
{x:k.x,y:k.y,w:12,h:16}));if(K.length<3)continue;let N=Math.floor((K.length-Math.min(4,K.length))/2),C={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},P=d(K.slice(N,N+Math.min(4,K.length)),C);if(P){C.coins=
P,e.arcs.push(C);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&m[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of m)b.sort(()=>t()-
.5);let g=[];for(let b=0;m.some(y=>y.length);b++){let y=m[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let A=0;A<y&&e.coinSpots.length<h;A++){let w=b.l+A*x,v=w+x,E=v-w>=90&&t()<.6?3:2,K=30,N=t()<.25?52:0,C=(E-1)*K,P=w+C/2+t()*Math.max(
0,v-w-C);d(Array.from({length:E},(k,S)=>({x:Math.round(P+(S-(E-1)/2)*K)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let v of e.surfaces)
b.x+6>=v.l-1&&b.x+6<=v.r+1&&v.y>=b.y+16&&(!x||v.y<x.y)&&(x=v);if(!x)return!1;let A={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(nt(A,y))return!0;let w={...A,vy:-6.6};for(let v=0;v<90;v++){if(Bt(e,w,
!1),nt(w,y))return!0;if(w.vy===0&&v>2)break}return!1})}o(o0,"placeCoins");function s0(e,t,n,{flat:r=[]}={}){let s=nc(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((R,T)=>R<0||R>=i||T<0||T>=l?0:d[T*i+R],"at"),u=o((R,T,_)=>{R>=0&&R<i&&
T>=0&&T<l&&(d[T*i+R]=_)},"set"),h=o(R=>c+R*24,"cellY"),m=o((R,T)=>T>=1,"free"),g=l-2;for(let R=0;R<i;R++)u(R,g,1),u(R,g+1,2);let b=new Uint8Array(i),y=o((R,T)=>{for(let _=Math.max(0,R);_<=Math.min(i-1,
T);_++)b[_]=1},"claim"),x=o((R,T)=>{for(let _=R;_<=T;_++)if(_<2||_>i-3||b[_])return!1;return!0},"open"),A=[],w=o((R,T,_)=>{for(let F=1;F<=_;F++)u(R,g-F,6),u(R+1,g-F,6);A.push({c:R,dir:T,h:_,x:R*24,y:h(
g-_),timer:60+Math.floor(s()*300)}),y(R-1,R+2)},"pipe");for(let[R,T]of r)y(Math.floor(R/24)-1,Math.ceil(T/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let R=Math.floor(i/26);for(let T=0;T<R*3&&A.length<2+R;T++){let _=4+Math.floor(s()*(i-8));x(_-1,_+2)&&w(_,s()<.5?-1:1,2)}}let v=[];if(i>=14){let R=Math.max(1,Math.round(i/18));for(let T=0;T<R*6&&v.length<
R;T++){let F=3+Math.floor(s()*(i-6-2));if(x(F-2,F+2+1)){for(let D=F;D<F+2;D++)u(D,g,0),u(D,g+1,0);v.push({c0:F,c1:F+2-1}),y(F-2,F+2+1)}}}if(l>=9){let R=Math.floor(i/22);for(let T=0,_=0;T<R*6&&_<R;T++){
let F=2+Math.floor(s()*2),D=3+Math.floor(s()*(i-6-2*F));if(x(D-1,D+2*F)){for(let Y=0;Y<F;Y++)for(let z=0;z<=Y;z++)u(D+Y,g-1-z,8),u(D+2*F-1-Y,g-1-z,8);y(D-1,D+2*F),_++}}}if(l>=18){let R=Math.floor(i/30);
for(let T=0,_=0;T<R*8&&_<R;T++){let F=4+Math.floor(s()*Math.min(6,l/4)),D=4+Math.floor(s()*(i-9)),Y=x(D-1,D+2);for(let z=1;z<=F+2&&Y;z++)for(let $=D-1;$<=D+2;$++)(!m($,g-z)||p($,g-z)!==0)&&(Y=!1);if(Y){
for(let z=1;z<=F;z++)u(D,g-z,8),u(D+1,g-z,8);u(D-1,g-F,5),u(D+2,g-F,5),y(D-1,D+2),_++}}}let E=[],K=o((R,T,_=3)=>{for(let F=0;F<=_;F++)if(p(R,T+F)!==0&&F>0)return!1;return p(R,T)===0},"clear");{let R=[];
for(let T=g-3;T>=1;T-=3)R.push(T);R[R.length-1]>1&&R.push(1),R.forEach((T,_)=>{let F=_===R.length-1,D=(_%2?0:3)+Math.floor(s()*2),Y="";for(;D<i;){let z=F?3+Math.floor(s()*3):3+Math.floor(s()*2),$=[];for(let re=D;re<
Math.min(i,D+z);re++)$.push(re);let W=o(re=>p(re,T-1)===0&&(T<2||p(re,T-2)===0),"head"),fe=$.filter(re=>m(re,T)&&p(re,T)===0&&W(re)&&K(re,T,2)),V=$.filter(re=>m(re,T)&&p(re,T)===0&&W(re)&&K(re,T,2)),J=s();
(F||_===0)&&(J=0);let ie=J<.52?"ledge":J<.84?"brick":"qline";ie===Y&&ie!=="ledge"&&(ie="ledge"),ie==="island"&&(T>g-4||V.length<3||V.some(re=>!m(re,T+1)||p(re,T+1)!==0))&&(ie="ledge"),(ie==="brick"||ie===
"qline")&&V.length<3&&(ie="ledge");let xe=!1;if(ie==="ledge")for(let re of fe)u(re,T,5),xe=!0;else if(ie==="brick"){for(let Ge of V)u(Ge,T,3);let re=V[1+Math.floor(s()*(V.length-2))];u(re,T,4),xe=!0}else if(ie===
"island"){for(let re of V)u(re,T,1),u(re,T+1,2);xe=!0}else{for(let re=0;re<V.length;re+=2)u(V[re],T,4);xe=!0}xe&&(Y=ie),D+=z+(xe?2+Math.floor(s()*2):1)}})}let N=[];if(e>=300&&l>=8)for(let R of[1,-1]){
let T=Math.max(4,Math.floor(i/4)),_=[];for(let Y=3;Y<g-3;Y++)for(let z=0;z<T;z++){let $=R>0?i-1-z:z;(p($,Y)===5||p($,Y)===3)&&p($,Y-1)===0&&p($-R,Y-1)===0&&m($,Y-1)&&_.push([$,Y])}if(!_.length)continue;
let[F,D]=_[Math.floor(s()*_.length)];u(F,D-1,7),N.push({c:F,r:D-1,x:F*24,y:h(D-1),timer:100+Math.floor(s()*200),dir:-R})}let C=null;if(i>=18){for(let R=i-5;R>i-11;R--)if(p(R,g)===1&&p(R,g-1)===0&&p(R+
1,g-1)===0){C={x:R*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let R of v){let T=g-3,_=R.c0*24-40,F=(R.c1+1)*24-8+48;for(let D=Math.floor(_/24)-1;D<=Math.ceil(F/24);D++)for(let Y of[T,T-1])p(D,Y)===
5&&u(D,Y,0);for(let D=Math.floor(_/24)-2;D<=Math.ceil(F/24)+1;D++)for(let Y of[T-2,T-3])(p(D,Y)===3||p(D,Y)===4)&&u(D,Y,5)}let P=[],k=[];for(let R=0;R<l;R++){let T=0;for(;T<i;){let _=p(T,R);if(_===1||
_===2||_===3||_===6||_===7||_===8){let F=T;for(;F+1<i&&[1,2,3,6,7,8].includes(p(F+1,R));)F++;P.push({x:T*24,y:h(R),w:(F-T+1)*24,h:24,kind:"tile"}),T=F+1}else if(_===4){let F={c:T,r:R,x:T*24,y:h(R),active:!0,
bump:0,reset:0};E.push(F),P.push({x:F.x,y:F.y,w:24,h:24,kind:"block",ref:F}),T++}else if(_===5){let F=T;for(;F+1<i&&p(F+1,R)===5;)F++;k.push({x:T*24,y:h(R),w:(F-T+1)*24,h:8,kind:"ledge"}),T=F+1}else T++}}
let S=[];for(let R of v){let T=h(g-3);if(T<48)continue;let _=R.c0*24-40,F=(R.c1+1)*24-8,D={x:_,y:T,w:48,h:8,x0:_,x1:F,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};S.push(D),k.push(D)}let M={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:P,oneways:k,surfaces:[],edges:new Map,blocks:E,pipes:A,pits:v,movers:S,cannons:N,flag:C,rng:s,groundY:h(g)};Hy(M),Xy(M),t0(M),M.steps=n0(M,m),o0(M,s),M.decos=[];for(let R=0;R<
i;R++){if(p(R,g)!==1||p(R,g-1)!==0)continue;let T=s();T<.22?M.decos.push({type:"bush",x:R*24,y:M.groundY}):T<.36?M.decos.push({type:"flower",x:R*24+4,y:M.groundY,ph:Math.floor(s()*60)}):T<.42&&M.decos.
push({type:"tree",x:R*24,y:M.groundY})}return M}o(s0,"buildLevel");var i0={pickGoal(e){let t=this.L,n=this.girl,r=Ro(t,e.id),s=[],i=o((h,m,g)=>{let b=null;for(let y of t.surfaces)h>=y.x0-2&&h<=y.x1+2&&y.y>=m&&y.y-m<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let m=i(h.x+6,h.y+16,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:m,x:h.x+6,jump:h.y+16<m.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let m=h.live.filter(b=>b.on).length;if(!m||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*m)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let m=i(
h.x+24/2,h.y+24,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"block",ref:h,s:m,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let m=i(h.x+11,h.y+h.h-1,40);if(!m)continue;
let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"item",ref:h,s:m,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let m=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,m/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,y=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let m=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));m>u&&(u=m,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let m=l.y+28,g=Bt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&nt(l,p)){if(!(r.stompable&&l.vy>0&&m<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,y=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!nt(l,y))&&!!Bo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(nu(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(nu(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Bo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Bo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=cr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Ro(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Bo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let m=cr(
t,r,s,"jump",h);return m&&m.s&&m.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=Ro(t,c.id),e.pathsFrom=c.id);let h=r0(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of m){let y=cr(t,r,s,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let y=cr(t,r,s,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Bt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&nt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)nt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var a0={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Bt(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Bt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:Bt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;Yy(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),nt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!nt(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};nt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,nt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var l0={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},sc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:l0,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:l0,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var nK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],ru=nK.map(e=>[...e].reverse().join("")),rK=22,ic=12,ac=15,ou=o(([e,t])=>[rK-1-e,t],"ngM"),su={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(ou),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(ou),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(ou)},c0=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],oK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function u0(){return Array.from({length:40},()=>Array(30).fill("."))}o(u0,"ngGrid");function dr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(dr,"ngPut");function Oi(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&dr(e,n+l,r+i,s[l])})}o(Oi,"ngStamp");function iu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;dr(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(iu,"ngLine");function Gi(e,t,n,r,s,i){
iu(e,t,n,r,s,i),iu(e,t+1,n,r+1,s,i)}o(Gi,"ngThick");var lc=o(e=>e*Math.PI/180,"ngRad");function d0(e,t,n,r,s,i){let l=e+Math.sin(lc(n))*s,c=t+Math.cos(lc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(lc(
d))*i,ey:c+Math.cos(lc(d))*i}}o(d0,"ngLimb");function m0(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(m0,"ngOutline");function cc(e,t,n=()=>!0){let r=u0();t(r),m0(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(cc,"n\
gLayer");var Mo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function p0(e){let t=u0(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(P=>{let[k,S]=e.legs[P];return{k:P,...d0(n+(P==="f"?1:-2),i,k,-S,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(P=>P.ey)):-e.lift;i+=c;for(let P of l)P.ky+=c,P.ey+=c;let d=e.lean||0,p=i-2,u=p-c0.length,h=u+1,m=n-ic+d,g=u-ru.length+1+(e.lag||0),b=o(P=>{let k=n+d+(P==="\
f"?Mo.dx:-Mo.dx),[S,M]=e.arms[P];return{sx:k,...d0(k,h+1,S,M,Mo.upper,Mo.fore)}},"arm"),y=o((P,k)=>{let S=Mo.thick?Gi:iu,M=Mo.ink||"W";S(P,k.sx,h+1,k.kx,k.ky,M),S(P,k.kx,k.ky,k.ex,k.ey,M),Mo.hand&&dr(
P,k.ex,k.ey+1,"W")},"drawArm"),x=o((P,k,S)=>{let M=Math.round(k.ex),R=Math.round(k.ey)+1;for(let T=-1;T<=(S?2:1);T++)dr(P,M+T,R,"K");dr(P,M,R-1,"K"),dr(P,M+1,R-1,"K")},"shoe"),A=ru.slice(ac),w=A.map(P=>P.
slice(0,ic-1)),v=A.map(P=>".".repeat(ic-1)+P.slice(ic-1));Oi(t,w,m,g+ac);let E=b("b");cc(t,P=>y(P,E));let K=l[0];cc(t,P=>{Gi(P,n-2,i,K.kx,K.ky,"W"),Gi(P,K.kx,K.ky,K.ex,K.ey,"W")}),x(t,K,!1),Oi(t,oK[e.
skirt||"still"],n-6,p),Oi(t,c0,n-5+d,u);let N=l[1];if(cc(t,P=>{Gi(P,n+1,i+1,N.kx,N.ky,"W"),Gi(P,N.kx,N.ky,N.ex,N.ey,"W")},(P,k,S)=>!(S==="K"&&k<i+1)),x(t,N,!0),Oi(t,ru.slice(0,ac),m,g),Oi(t,v,m,g+ac),
e.blink)for(let[P,k]of su.open)dr(t,m+P,g+k,"W");if(e.eyes==="x"){for(let[P,k]of su.hurtW)dr(t,m+P,g+k,"W");for(let[P,k]of su.hurtK)dr(t,m+P,g+k,"K")}let C=b("f");return cc(t,P=>y(P,C)),m0(t),t.map(P=>P.
join(""))}o(p0,"ngDraw");var sK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function f0(){let e={};for(let[t,n]of Object.entries(sK))e[t]=Array.isArray(n)?n.
map(p0):p0(n);return e}o(f0,"ngFrames");var h0=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],g0=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],b0=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],au=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],x0=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],y0=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],lu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],w0=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var v0=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],A0=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],k0=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],S0=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],E0=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],K0=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function mr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(mr,"canvas");function ur(e,t){let n=mr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(ur,"sprite");function iK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(iK,"outlined");function pr(e,t){let n=ur(e,t);return[n,N0(n)]}o(pr,"pair");function N0(e){let t=mr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(N0,"flipped");var aK=f0();function C0(e){let t=sc[e],n=o((i,l)=>{let c=i[0].length+2,d=ur([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
iK(d,t.girlLine),[d,N0(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(aK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:v0.map(i=>pr(i,t.bug)),bugFlat:pr(A0,t.bug),spiny:k0.map(i=>pr(i,t.spiny)),blob:S0.map(i=>pr(i,t.blob)),blobFlat:pr(E0,t.blob),bat:K0.map(i=>pr(i,t.bat)),bullet:pr(g0,t.bullet),cannon:pr(
x0,t.cannon),coin:h0.map(i=>ur(i,t.coin)),coinHud:ur(y0,t.coin),wing:pr(b0,t.wing),heart:ur(lu,{K:t.hud[0],R:t.hud[2]}),heartOff:ur(lu,{K:t.hud[0],R:t.hud[4]}),spark:w0.map(i=>ur(i,{W:t.spark})),q:ur(
au,{K:t.block[3]}),qHi:ur(au,{K:t.block[2]})}}o(C0,"makeSprites");var lK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},cK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Fi=new Map;function B0(e,t){return Fi.has(e)||(Fi.size>300&&Fi.clear(),Fi.set(e,t())),
Fi.get(e)}o(B0,"remember");function dc(e,t){return B0(`t|${e}|${t}`,()=>{let n=mr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(lK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(dc,"pixelText");function R0(e,t){return B0(`s|${e}|${t}`,()=>{let n=mr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=cK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(R0,"smal\
lText");function M0(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=dc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=dc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=dc("DEMO PLAY",n.hud[3]),u=dc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,s+2),r>420&&
l+14+u.width<m-12&&t.drawImage(u,l+14,s+2)}o(M0,"drawHud");var dK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),T0={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=sc[e],this.spr=C0(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=mr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=mr(n,r),i=s.getContext("2d");{let h=t.sky.length,m=i.createImageData(n,r),g=t.sky.map(dK);for(let b=0;b<
r;b++){let y=b/r*h,x=Math.min(h-1,Math.floor(y)),A=y-x;for(let w=0;w<n;w++){let v=x;x<h-1&&A>.78&&(v=(w+b)%2===0?x+1:x),x<h-1&&A>.9&&(v=x+1-((w+b*3)%4===0?1:0));let E=(b*n+w)*4,K=g[v];m.data[E]=K[0],m.
data[E+1]=K[1],m.data[E+2]=K[2],m.data[E+3]=255}}if(i.putImageData(m,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let y=b/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,b,1,1);if(t.moon){let b=Math.round(
n*.84),y=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let A=-9;A<=9;A++)A*A+x*x<=81&&(A+4)**2+(x-2)**2>40&&i.fillRect(b+A,y+x,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let m=0;m<h;m++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((h,m,g,b,y,x)=>{i.fillStyle=x;for(let A=0;A<n;A++){let w=Math.round(m+h*(.5+.5*Math.sin(A*g+y))+h*.35*Math.sin(A*b+y*2));i.fillRect(A,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=mr(n,r),p=d.getContext("2d"),u=o(h=>h===1||h===2||h===3||h===4||h===6||h===7||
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(R0(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||M0(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Li=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=nc(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=s0(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Ro(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Bt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Li.prototype,i0,a0,T0);var P0={id:"platformer",css:[qy],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=Vy({host:e,canvasEl:r,
makeWorld:o(i=>new Li(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var pc=[P0];var _0=`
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
`;var I0=`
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
`;var D0=`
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
.cs-opt-box h2 { color: var(--ui-text-primary); font: 700 40px/1 ${Ye}; margin: 0 0 6px; text-align: center; text-transform: uppercase; }
.cs-opt-box h2 em { color: var(--ui-text-tertiary); font-style: normal; }
.cs-opt-tabs { display: flex; flex-wrap: wrap; gap: 18px; justify-content: center; margin: 18px 0 24px; }
.cs-opt-tabs button { appearance: none; background: none; border: 0; color: var(--ui-text-tertiary); cursor: pointer; font: 700 15px/1 ${Ye}; padding: 0; text-transform: uppercase; }
.cs-opt-tabs button:hover { color: var(--ui-text-primary); }
.cs-opt-tabs button[aria-selected=true] { color: var(--ui-accent); text-decoration: underline; text-underline-offset: 6px; }
.cs-opt-tabs.at button[aria-selected=true] { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--ui-accent) 14%, transparent); }
.cs-opt-body { display: grid; gap: 28px; grid-template-columns: minmax(0, 1fr); }
.cs-opt-body.aside { grid-template-columns: minmax(0, 1fr) 190px; }
.cs-opt-gap { height: 14px; }
.cs-opt-list { max-height: calc(41px * 12); min-height: 41px; overflow-y: auto; overscroll-behavior: contain; position: relative; scroll-snap-type: y mandatory; }
.cs-opt-list > .cs-opt-row { scroll-snap-align: start; }
.cs-opt-row { --cs-opt-mark: 26px; align-items: center; cursor: pointer; display: grid; font: 700 19px/1 ${Ye}; grid-template-columns: var(--cs-opt-mark) minmax(0, 1fr) minmax(0, max-content); height:\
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
.cs-opt-dlg h3 { color: var(--ui-text-primary); font: 700 26px/1 ${Ye}; margin: 0; text-transform: uppercase; }
.cs-opt-dlg p { color: var(--ui-text-secondary); font: 13px/1.5 ${X}; margin: 0; }
.cs-opt-dlg form { display: grid; gap: 14px; }
.cs-opt-dlg input { background: var(--ui-bg-tertiary); border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); font: 700 22px/1 ${Ye}; letter-spacing: .12em; \
outline: none; padding: 12px; text-align: center; text-transform: uppercase; width: 100%; }
.cs-opt-dlg input:focus { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-opt-dlg input[type=password] { font: 15px/1 ${X}; letter-spacing: normal; text-transform: none; }
.cs-opt-dlg-acts { display: flex; gap: 12px; justify-content: center; }
.cs-opt-dlg button { appearance: none; background: none; border: 0; color: var(--ui-text-primary); cursor: pointer; font: 700 19px/1 ${Ye}; padding: 10px 18px; text-transform: uppercase; }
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
`;var O0=`
@media (prefers-reduced-motion:no-preference) {
  .cs-page[data-first-run-handoff] .cs-b-new { animation:cs-first-game-enter .65s ease-out both }
  @keyframes cs-first-game-enter { from {opacity:0} to {opacity:1} }
}

.cs-refresh { border:0; background:transparent; color:var(--ui-text-secondary); cursor:pointer; padding:4px; }
.cs-top { align-items: center; background: var(--ui-bg-editor); border-bottom: 1px solid var(--ui-stroke-tertiary); display: grid; gap: 24px; grid-template-columns: minmax(max-content, 1fr) auto minma\
x(max-content, 1fr); padding: 14px clamp(16px, 3.5cqi, 64px); position: sticky; top: 0; z-index: 10; }
.cs-brand { all: unset; color: var(--ui-text-primary); cursor: pointer; font: 700 18px/.9 ${Ye}; letter-spacing: .04em; text-transform: uppercase; white-space: nowrap; }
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
`;var G0=`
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
`;var uc="",cu=new WeakMap,F0="hermretro-page-style";function pK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Xl,O0,G0,D0,I0,...pc.flatMap(n=>n.css??[]),...e.flatMap(
t),_0].join("")}o(pK,"composeStyles");function L0(e){uc=pK(e)}o(L0,"installPageStyles");function mc(){return ue(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=cu.get(e);if(!t){let n=e.
getElementById(F0);n||(n=e.createElement("style"),n.id=F0,e.head.appendChild(n)),t={count:0,node:n},cu.set(e,t)}return t.node.textContent!==uc&&(t.node.textContent=uc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),cu.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:uc}):null}o(mc,"PageStyle");var j0=he(!0),fr=he(0),ji=he({}),fc=he({}),_s=new Map,hc=new Set,du=o(e=>`side:${e}`,"sideSurface"),z0=o(e=>`${U}.emulator.${e}`,"sideKey");var gc=o((e,t)=>fc.set({...fc.get(),[e]:t}),"wait");function bc(e,t){if(!t||typeof I.openWorkspace!="function")return!1;let n=z0(t.id),r=du(t.id),s=document.documentElement.dataset.shell==="portal";s?
gc(t.id,!0):Yt(r);try{let i=I.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(j,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(mK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{_s.delete(t.id),gc(t.id,!1),En(r)},"onClose")});return _s.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return gc(t.id,!1),En(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(bc,"openSideEmulator");function uK(e){let[t,n]=B(typeof ResizeObserver!=
"function");return O(()=>{if(typeof ResizeObserver!="function")return;let r=new ResizeObserver(([s])=>n(s.contentRect.width>0));return r.observe(e.current),()=>r.disconnect()},[]),t}o(uK,"useOnScreen");
function mK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===kt,i=du(r),l=Z(jt),c=Z(fr),[d]=B(()=>typeof I.paneVisibility=="function"?I.paneVisibility(n):j0),p=G(null),u=uK(p),h=Z(d)!==!1&&u,m=!!Z(fc)[r],
g=l===i,b=g&&h&&!s;O(()=>{h&&(m||l===null)&&(gc(r,!1),Yt(i))},[l,h,m]),O(()=>()=>En(i),[]);let y=we({queryKey:[U,"gameBuildStatus","side",r],queryFn:o(()=>Zl(ct,r),"queryFn"),enabled:b,refetchInterval:b?
5e3:!1,staleTime:2e3,retry:!1}),x=G({checking:b,tick:c}),A=y.data?.code==="NO_GAME";O(()=>$o("games.removed",J=>J?.id===r&&void y.refetch?.()),[r]),O(()=>{A&&!y.isError&&!y.isFetching&&_s.get(r)?.()},
[A,y.isError,y.isFetching]),O(()=>{let J=x.current;x.current={checking:b,tick:c},b&&(!J.checking||c!==J.tick)&&y.refetch?.({cancelRefetch:J.checking})},[b,c]);let w=s?ia:y.data?.game??(y.data?.code===
"NO_GAME"?{id:r,title:t.title}:t),[v,E]=B(0),[K,N]=B(null),[C,P]=B(!1),k=Z(ji)[r]??null,S=G(k?.seq??0),[M,R]=B(null);O(()=>{let J=k?.seq??0;J!==S.current&&(S.current=J,N(null),E(ie=>ie+1))},[k?.seq]);
let T=k?.note&&M!==k.seq?k.note:null,{player:_,opened:F}=us({scope:"side",id:r,reload:v,game:y.data?.game,queryFn:o(async()=>(await Ot(Hn,{id:r},3e4)).data,"queryFn"),enabled:g}),D=G(null),Y=G(null),z=y.
isError?null:cs(y.data?.game,_.data),$=!!(g&&z&&K!==z),W=g&&_.data?.url?`${F}:${_.data.url}`:null,fe=vr({ctx:e,frameKey:W,frameRef:D,onAnnotate:o(J=>hl(e,w,J),"onAnnotate"),scopeRef:p,visible:g&&h}),V=!!y.
data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulator",ref:p,children:[a(mc,{},"style"),...g?[a(ec,{capturesOpen:C,ctx:e,focused:fe.focused,game:w,hardwareOn:V,
onAsk:o(()=>gl(e,w,fe.snap),"onAsk"),onFull:o(()=>{Y.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onToggleCaptures:o(()=>P(J=>!J),"onToggleCaptures"),player:_},"bar"),T?f("div",{className:"\
cs-side-note",role:"note",children:[a(j,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:T}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>R(
k.seq),"onClick"),title:"Dismiss",type:"button",children:a(j,{name:"close",size:12})})]},"note"):null,a(Dr,{game:w,onRefresh:o(()=>E(J=>J+1),"onRefresh"),player:_,refreshing:_.isFetching},"notice"),a(
Or,{ctx:e,frameKey:W,frameRef:D,game:w,player:_,ready:fe.frame.ready,stageRef:Y,visible:!0,over:a(tc,{game:w,onLater:o(()=>N(z),"onLater"),onReload:o(()=>E(J=>J+1),"onReload"),rebuilt:$},"over")},"pla\
yer")]:[a(ds,{onBring:o(()=>Yt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(mK,"SideEmulator");function U0({ctx:e,game:t,canMovePlayer:n}){let r=typeof I.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(L,{onClick:o(()=>{n()&&bc(e,t)&&document.documentElement.dataset.shell==="portal"&&Wo("page",()=>I.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(U0,"SideEmulatorRow");function fK(e){let t=e?.name==="tool_call"?Vt(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Js||e.error)return null;let n=cn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(fK,"presentedGame");function $0(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
hc.has(p))return!1;hc.add(p);let u=ji.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let m={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return ji.set(
{...u,[t]:m}),Qn("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),fr.set(fr.get()+1),i||Sd()===t?!1:bc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o($0,"presentGame");
function W0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;if(!t)return;let n=performance.now(),r=null,s=null,i=[],l=t("tool.complete",d=>{let p=d?.payload;
if(!p||d.replayed)return;let h=(p.name==="tool_call"?Vt(p.tool_id??null,"tool_call",p.args)[0]:null)?.name??p.name;if(vf.has(h))fr.set(fr.get()+1);else if(h===Js){let m=fK(p);m&&$0(e,m,{fromBuild:m.buildConversation===
!0||ti(d.session_id),sessionId:d.session_id})}});typeof l=="function"&&i.push(l);let c=t("message.complete",d=>{if(d?.replayed)return;s?.();let p=o(async()=>{fr.set(fr.get()+1);let h,m=r;try{h=(await Ot(
da,{since:m??0})).data}catch{return}if(!h?.ok)return;Number.isFinite(h.now)&&(r=Math.max(r??0,h.now-1));let g=m??(Number.isFinite(h.now)?h.now-(performance.now()-n)/1e3-5:0),b=Array.isArray(h.presentations)?
h.presentations:[],y=new Map;for(let x of b)x&&typeof x.gameId=="string"&&x.thisProfile!==!1&&x.t>g&&y.set(x.gameId,x);for(let x of y.values()){let A=x.buildConversation===!0||ti(x.sessionId)||ti(x.conversationId);
$0(e,{gameId:x.gameId,title:x.title,note:x.note,presentedAt:x.t},{fromBuild:A,fromHistory:!0,sessionId:x.sessionId,conversationId:x.conversationId})}},"run"),u=e.setTimeout?.(()=>{p()},600);s=typeof u==
"function"?u:null});typeof c=="function"&&i.push(c),e.onDispose?.(()=>{s?.(),s=null;for(let d of i)try{d()}catch{}i.length=0,hc.clear();for(let d of[..._s.values()])try{d()}catch{}})}o(W0,"watchBuilds");function q0({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=ze(ps);return[a(ec,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Dr,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(q0,"Emulator");function H0({shell:e}){let{player:t}=e;return a(tc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(H0,"EmulatorOverPlayer");var Y0=`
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
`;function hK({shell:e,canMovePlayer:t}){return a(U0,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(hK,"BelowPlayer");function gK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(gK,"EmulatorBadge");var Q0={id:"emulator",label:"Emulator",Page:q0,Badge:gK,pad:"flush",BelowPlayer:hK,OverPlayer:H0,css:[Y0],register:W0,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Ui={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Qr=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function To(e){if(!Qr(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(To,"d\
uration");var $i=o(e=>Qr(e)?`$${e.toFixed(2)}`:"—","usd"),ht=o(e=>Qr(e)?e.toLocaleString("en-US"):"—","count");function xc(e){return Qr(e)?e<1e4?ht(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(xc,"compact");function Rt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Rt,"batchTitle");var uu={gbdk:"GBDK",gbstudio:"GB Studio"},Ln=o(e=>Qr(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Gt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:To},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:$i},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:ht},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:ht},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:ht}],zi=o((e,t)=>Qr(e.of(t))?e.of(t):null,"reported"),pu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),yc=o(e=>pu(e)===0,"isRanked");
function mu(e,t){let n=t.filter(r=>yc(r)&&zi(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(mu,"best");function V0(e,t,n){let r=Math.max(0,...n.map(i=>zi(e,i)??0)),s=zi(e,t);
return s===null||r===0?0:s/r}o(V0,"share");function J0(e,t,n){let r=o(s=>zi(t,s),"value");return[...e].sort((s,i)=>pu(s)-pu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(J0,"boardOrder");
var X0=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Qr(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Z0(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>zi(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Gt[0]),usd:n(Gt[1])}}o(Z0,"totals");var bK=[{label:"\
Fastest",metric:Gt[0]},{label:"Cheapest to finish",metric:Gt[1]},{label:"Fewest mistakes",metric:Gt[3]}],ew=o(e=>bK.map(({label:t,metric:n})=>({label:t,run:mu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function tw(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Qr(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(tw,"toolRows");function fu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Ui.stopped:
`${t} of ${e.runs.length} finished`}}o(fu,"batchState");function wc({batch:e}){let{state:t,told:n}=fu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(wc,"BatchState");function hu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=we({enabled:s,queryKey:[U,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(cm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(hu,"useCover");function vc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>Je(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(vc,"run\
Labels");function Is({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=hu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Gn,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?Ui[r.state]:"No game"})}o(Is,"RunCart");function Ds({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(Ut,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Ds,"RunName");var Ac=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Ui[e.state]??e.state}),"RunState");function kc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=hu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=Je(r.model);return a(
Gn,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(kc,"StripCart");function nw({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=bs(),d=Rt(n),p=Ln(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(kc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(wc,{batch:n})]})}o(nw,"BatchRow");function Ft({call:e,store:t,reread:n}){let[r,s]=B(!1),[i,l]=B(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Ft,"useStoreChange");function Sc({target:e,store:t,reread:n,onDeleted:r}){let s=Ft({call:e.call,store:t,reread:n}),[i,l]=B(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(am,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(_t,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(It,{children:[a(bt,{children:a(xt,{children:`Delete ${i.title}?`})}),a(Dt,{children:[a(L,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(L,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(Sc,"useDeleteBatches");var xK=8;function rw({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=B(null),u=(d??[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),h=o(y=>p(u.includes(
y)?u.filter(x=>x!==y):[...u,y]),"tick"),m=Sc({target:e,store:t,reread:n,onDeleted:o(y=>{p(x=>x?.filter(A=>!y.includes(A))??null),c(y)},"onDeleted")}),g=o(()=>{let y=u.length===1?r.find(x=>x.id===u[0]):
null;m.ask(u,y?Rt(y):`${u.length} batches`)},"askDelete"),b=d?[a(L,{disabled:m.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(L,{disabled:u.
length<2||u.length>xK,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(L,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(L,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(L,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(nw,{batch:y,onOpen:o(()=>i(y.id),"onOpen"),onTick:d?()=>h(y.id):null,store:t,target:e,ticked:u.includes(y.id)},y.id))}),m.dialog]})}o(
rw,"AllBatches");var yK=5,ow=212,wK=40,vK=6,AK=o(e=>Math.max(0,Math.min(vK,Math.floor((e+wK)/ow)-1)),"stacksThatFit");function kK({target:e,store:t,batch:n,onOpen:r}){let[s,i]=bs(),l=Rt(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,yK).map(c=>a(kc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${Ln(n)}, ${fu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(wc,{batch:n})]})]})}o(kK,"BatchStack");function sw({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=G(null),[l,c]=B(5*ow);return O(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure"),u=new ResizeObserver(
p);return u.observe(d),p(),()=>u.disconnect()},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,AK(l)).map(d=>a(kK,{batch:d,onOpen:o(()=>r(d.id),
"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-til\
e",children:n.length}),a("b",{children:"All batches"})]},"all")]})}o(sw,"BatchShelf");var gu="benchmark",SK=2e4,EK=3e3,iw=o(e=>Yt(gu,e),"takePlayer"),Wi=o(({onClick:e})=>f(L,{onClick:e,size:"sm",variant:"default",children:[a(j,{name:"play",size:14}),"Play"]}),"PlayButton");function aw({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=Z(jt)===gu,[d,p]=B(0),[u,h]=B(null),m=G(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};O(()=>()=>En(gu),[]);
let b=G(c);O(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=B({attempt:-1}),A=y.attempt===d?y:{isFetching:!0};O(()=>{let P=c;return P&&t.call(fm,{store:n,batch:r.id,run:s.folder}).then(k=>({data:k?.
ok?k:{error:k?.error||"This game could not be played."}}),k=>({isError:!0,error:k})).then(k=>P&&x({attempt:d,...k})),()=>{P=!1}},[d,c]);let w=c&&A.data?.url?`${d}:${A.data.url}`:null,E=vr({ctx:e,frameKey:w,
frameRef:m,visible:c}).frame.ready,K=o(()=>p(P=>P+1),"again"),N=G({heard:!1,wait:null});O(()=>{let P=N.current={heard:!1,wait:null},k=o(S=>{m.current&&S.source===m.current.contentWindow&&S.data?.cs===
Qt.LISTENING&&(P.heard=!0)},"listen");return window.addEventListener("message",k),()=>{window.removeEventListener("message",k),clearTimeout(P.wait)}},[w]);let C=o(()=>{let P=N.current,k=o(()=>{P.heard||
h(w),P.heard=!1},"judge");clearTimeout(P.wait),P.heard?k():P.wait=setTimeout(k,EK)},"onLoad");return O(()=>{if(!w||E)return;let P=setTimeout(()=>h(w),SK);return()=>clearTimeout(P)},[w,E]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(L,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Dr,{game:g,onRefresh:K,
player:A,refreshing:A.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Wi,{onClick:K})]})}):a(Or,{ctx:e,frameKey:w,frameRef:m,game:g,onLoad:C,player:A,ready:E,visible:!0})]})}o(aw,"PlayView");var KK=[1,2,3,4,5];function Ec({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Ft({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(bm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:KK.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(Ec,"Stars");var lw=o(e=>e.stopPropagation(),"keep"),NK={key:"time",down:!1};function CK({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(V0(e,t,n)*100)}%`}})})]})}o(CK,"Measure");function BK({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Gt.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(j,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(BK,"Head");function RK({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:lw,role:"cell",children:!i&&r.result?a(Ec,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:lw,role:"cell",children:r.game?.playable?a(Wi,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(RK,"After");function cw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=NK,onSort:p,onRun:u,onPlay:h,refresh:m,reread:g}){let b=Gt.
find(w=>w.key===d.key),y=c?r:J0(r,b,d.down),x=new Map(Gt.map(w=>[w.key,c?null:mu(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(BK,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,v)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&yc(w)?v+1:""}),a("span",{role:"cell",children:a(Is,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Ds,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(Ac,{run:w})]}),...Gt.map(E=>a(CK,{metric:E,off:!c&&!yc(w),run:w,runs:r,top:x.get(E.key)===w},E.key)),a(RK,{batch:n,label:s.get(w.folder),onPlay:h,refresh:m,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(cw,"Board");var dw="Other",pw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],MK=o(e=>pw.find(([,t])=>t.test(e))?.[0]??dw,"kindOf"),TK=o(e=>e.reduce((t,n)=>t+n,0),"total");function uw(e){let t=tw(e);return[...pw.map(([n])=>n),dw].map(n=>({name:n,tools:t.
filter(r=>MK(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>TK(n.tools.map(i=>i.counts[s])))}))}o(uw,"toolKinds");var PK=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function _K({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(j,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:PK(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(_K,"kindRows");function mw({runs:e,labels:t,open:n=[],onOpen:r}){let s=uw(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>_K({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(mw,"ToolTable");function IK({target:e,store:t,batch:n,labels:r,onRun:s}){let i=ew(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(Is,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(IK,"Verdicts");
function DK({batch:e,runs:t}){let n=Z0(t),r=e.effort?Rn.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",To(n.seconds)],["Cost",
$i(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(DK,"Asked");function fw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:m,onRun:g,refresh:b,reread:y,again:x}){let A=Ft(
{call:t.call,store:n,reread:y}),w=Sc({target:t,store:n,reread:y,onDeleted:h}),v=A.busy||w.busy,E=A.problem||w.problem,K=r.state==="running",N=en(K),{runs:C}=r,P=C.filter(T=>!["waiting","running"].includes(
T.state)).length,k=K?C.map(T=>X0(T,N)):C,S=o(async()=>{await A.ask(ym,{batch:r.id}),b()},"stop"),M=o(async()=>{let T=await A.ask(dm,{batch:r.id});T&&await _n(e,T.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),R=o(async()=>{let T=await A.ask(ca,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:C.
map(({provider:_,model:F})=>({provider:_,model:F})),effort:r.effort,turns:r.turns});T?x.started(T.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(L,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Rt(
r)}),a("span",{className:"cs-bm-note",children:Ln(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:K?`Running · ${Math.min(P+1,C.length)}\
 of ${C.length}`:r.state}),K?a(L,{disabled:v,onClick:S,size:"sm",variant:"outline",children:"Stop"}):null,K?null:a(L,{disabled:v,onClick:M,size:"sm",variant:"outline",children:"Export"}),K?null:a(L,{disabled:v,
onClick:o(()=>w.ask([r.id],Rt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),K?null:a(L,{disabled:v||x.off,onClick:R,size:"sm",variant:"default",children:"Run again"})]})]}),a(DK,{batch:r,
runs:k})]}),E?a("p",{className:"cs-bm-note",role:"alert",children:E}):null,K?null:a(IK,{batch:r,labels:s,onRun:g,store:n,target:t}),a(cw,{batch:r,catalog:i,labels:s,marks:l,onPlay:m,onRun:g,onSort:o(T=>p(
{sort:T}),"onSort"),refresh:b,reread:y,running:K,runs:k,sort:c.sort,store:n,target:t}),K?null:a(mw,{labels:s,onOpen:o(T=>p({open:T}),"onOpen"),open:c.open,runs:C}),w.dialog]})}o(fw,"BatchView");var OK="custom";function Kc(e){let t=we({...di(Re(),[U,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return le(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==OK&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Kc,"useCatalog");var gw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),bw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function GK(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Gt.map(c=>[c.key,
gw(l.map(c.of).filter(bw))])),rating:gw(i.map(c=>c.rating).filter(bw))}})}o(GK,"modelRows");var FK=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function xw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=we({queryKey:[U,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(lm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=le(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=le(()=>GK(c??[]),[c]),p=le(()=>vc([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(L,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:Rt(m)}),a("span",{className:"cs-bm-note",children:Ln(m)}),a("span",{className:"cs-bm-note",children:uu[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Gt.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Ds,{catalog:r,label:p.get(m.run.folder),marks:s,run:m.run},"name"),a("span",{className:"cs-bm-note",children:uu[m.kind]},"kind")]})}),a("td",{children:`${ht(m.finished)} of ${ht(
m.runs)}`}),...Gt.map(g=>a("td",{className:FK(d.filter(b=>b.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Le,{quiet:!0,children:"Reading the batches…"},"wait")]}o(xw,"CompareVie\
w");var LK=[],yw=o((e,t)=>e.map((n,r)=>a(Zt,{featuredPaths:LK,item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function ww({items:e,running:t}){let n=rr(e);return n.flatMap((r,s)=>{let i=ho(r,null),
l=t&&s===n.length-1;return[...yw(i.intro,`i${r.key}`),i.entries.length||l?a(ki,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.
end?.status??null},`w${r.key}`):null,...yw(i.outro,`o${r.key}`)]})}o(ww,"SimpleChat");var jK=6,zK=600,UK=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,bu=o(e=>e<10?`${e.toFixed(1)} s`:To(e),"stepSeconds");function $K(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o($K,"sentCode");function WK(e){let t=cn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(WK,"returnedCode");function qK(e){let t=e.split(UK);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(qK,"colored");function vw({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=B(!1),c=e.split(`
`,jK).join(`
`).slice(0,zK),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?qK(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(vw,"Clamped");var Aw=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),kw=yr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=B(null),h=p??{args:t,returned:n},m=$K(e,h.args),g=le(()=>typeof h.returned=="string"&&h.returned?WK(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let y=await s();return u(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(ys,{since:c})]}):typeof d=="number"?a("span",{children:`took ${bu(d)}`}):null,g?a("span",{children:`returned ${xc(r??n.length)} characters`}):null]}),a(Aw,
{label:"Sent",children:m?a(vw,{code:m,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Aw,{label:"Returned",children:a(vw,{bad:l==="failed",code:g,more:b})}):null]})});var HK=[];function YK(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(wo,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(go,{assets:HK,named:!0,tool:e}),a(kw,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(YK,"stepView");function QK(e){return a(wo,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${bu(e.took)}`}):null]})},`call${e.number}`)}o(QK,"callView");function VK(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>YK(s,n,r)):e.kind==="call"?QK(e):e.kind==="thought"||e.
kind==="assistant"?a(wo,{at:e.at,since:n,children:a(Nl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(VK,"itemView");function Sw({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>VK(s,i,n,r))})})}o(Sw,"TechnicalChat");var JK=2e3,XK=200,ZK=32e3,eN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function tN(e){let{message:t,notLoaded:n}=pe(e);return n||e?.code===4007||eN.test(t.trim())}o(tN,"ref\
used");function nN(e,t,n){let[r,s]=B([]),[i,l]=B(!1),c=G(e.call),d=G({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,O(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,m=0,g=o(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:XK,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=y?.rows??[];p.rows=y?.reset?[...x]:[...p.rows,...x],p.cursor=y?.next_cursor??p.cursor,s(p.rows),m=0,b=!x.length||!y?.next_cursor}}catch(y){
if(u)return;if(tN(y)){l(!0);return}m+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(JK*2**m,ZK)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(nN,"useChatRows");var Ew=[["s\
imple","Simple"],["technical","Technical"]],rN=Ew.map(([e])=>e);function Kw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=nN(e,t,n),d=le(()=>Zn(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=B("simple"),m=G(null),g=G(!0);return ue(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Ew.map(([b,y],x)=>a("button",{...hi(rN,u,x,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(ww,{items:d,running:n}):a(Sw,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Kw,"LiveChat");async function oN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Zc,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(oN,"readStored");function Nw({target:e,store:t,batch:n,run:r}){
let s=G(e.call);s.current=e.call;let i=le(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=we({enabled:!!(r.result&&r.watch),queryKey:[U,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>oN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=le(()=>c?Zn(c.messages,!1,null,!0,!0):null,[c]),p=be(async u=>{let h=await s.current(Zc,{...i,call:u.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:Vt(u.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:m.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Nw,"useStoredChat");function sN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(sN,"clockAt");var iN=o(e=>st({name:e})[1],"words");function Cw({target:e,store:t,batch:n,run:r}){let s=we({enabled:!!r.result,queryKey:[U,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(Am,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Cw,"useTimeline");function Bw({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:sN(t.at)}),a("span",{children:iN(t.tool)}),t.calls>1?a("small",{children:`×${ht(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${ht(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${ht(e.more)} more`}):null]}):null}o(Bw,"Timeline");var aN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Rw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),ht(n)]),"byUse"),Po=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function xu({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(xu,"List");function lN({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(Po,{label:"Time",value:To(t)}),a(Po,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:$i(e.cost?.usd)}),a(Po,{label:"Model calls",value:ht(e.calls)}),a(Po,{label:"Tool calls",value:ht(e.tool_calls)}),a(Po,{bad:e.tool_errors>0,label:"Mistakes",value:ht(e.tool_errors)}),a(Po,
{label:"Builds",value:ht(e.builds)}),e.kind?a(Po,{label:"Made with",value:Tl[e.kind]}):null]})}o(lN,"Facts");function Mw({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=Re(),m=Ft({call:e.call,store:t,reread:u}),g=Cw({target:e,store:t,batch:n.id,run:r}),b=Nw({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",A=y??r.live,w=en(x),v=o(
async()=>{await m.ask(pm,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[U,"games"]}),p())},"keep"),E=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,K=Rw(A?.tools),
N=Rw(g?.errors),C=a(Bw,{data:g}),P=[r.game?.playable?a(Wi,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(L,{disabled:m.busy||r.kept,onClick:v,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(L,{onClick:o(()=>Nn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(L,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Rt(n)} · ${Ln(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(Is,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Ds,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
Ac,{run:r}),y?a(Ec,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),P.length?a("div",{className:"cs-bm-bar",children:P}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),A?a(lN,{numbers:A,seconds:E}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(Kw,{
fallback:C,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):C,f("aside",{className:"cs-bm-side",children:[A?a(xu,{label:"Tokens",rows:aN.map(([k,S])=>[k,xc(A.tokens?.[S])])}):
null,K.length?a(xu,{label:"Tools",rows:K}):null,N.length?a(xu,{label:"Mistakes",rows:N}):null]})]})]})}o(Mw,"RunView");var cN=600,dN=new Set(["STORE_CHANGED","FLAG_OFF"]),qi={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Tw=o(e=>Object.keys(qi).find(t=>qi[t].fields.includes(e)),"groupOf"),pN={prompt:null,text:"",models:[],
effort:"high"},yu=new Map;function uN(e,t){let n=new Set,r=new Set,s={...pN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,m=0,g=0,b=0,y=0,x=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(K=>K())},"show"),w=o(K=>{let N=JSON.stringify(s.models);for(let[C,{fields:P}]of Object.entries(qi))r.has(C)||(s={...s,...Object.fromEntries(P.filter(k=>k in K).
map(k=>[k,K[k]]))});g+=JSON.stringify(s.models)===N?0:1},"refresh");async function v(){if(u){h=!0;return}if(p||!c||!r.size)return;let K=[...r],N=Object.fromEntries(K.flatMap(k=>qi[k].fields.map(S=>[S,
s[S]]))),C=[];r.clear(),u=!0,h=!1;try{let k=await c(vm,{store:e,...N});if(k?.ok){i=null,C=K.filter(M=>!qi[M].kept(k.setup,N));let S=g;w(Object.fromEntries(Object.entries(k.setup).filter(([M])=>!K.includes(
Tw(M))))),b=g===S?b:Date.now()}else C=K,dN.has(k?.code)?(p=!0,d()):i=k?.error||"The benchmark could not be saved.";A()}catch{C=K}finally{u=!1,y=Date.now()}let P=r.size>0||h;C.forEach(k=>r.add(k)),P&&v()}
o(v,"send");let E=o(()=>{clearTimeout(x),x=setTimeout(()=>{v()},cN)},"later");return{get:o(()=>l,"get"),listen:o(K=>(n.add(K),()=>n.delete(K)),"listen"),change:o(K=>{m+="prompt"in K?1:0,Object.keys(K).
forEach(N=>r.add(Tw(N))),s={...s,...K},A(),E()},"change"),choices:o(()=>m,"choices"),flush:o(()=>{clearTimeout(x),v()},"flush"),reach:o((K,N)=>{c=K,d=N},"reach"),answered:o((K,N)=>{p=!1,!u&&N>y&&(w(K),
A()),r.size&&E()},"answered")}}o(uN,"makeDraft");function Pw(e,t){let n=JSON.stringify([e,t.store]);return yu.has(n)||yu.set(n,uN(t.store,t.setup)),yu.get(n)}o(Pw,"draftFor");function Hi({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
j,{name:"check",size:13}):null},"tick"),r]})}o(Hi,"MenuChoice");var wu="[role^=menuitem]";function Nc(){let[e,t]=B(!1),n=G(null),r=G(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return O(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(wu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Nc,"usePop");var Cc=o(e=>e.target.matches(wu)?sr(e,e.currentTarget,wu):null,"menuKeys");function _w({effort:e,onChange:t}){let n=Nc(),r=Rn.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(j,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Cc,role:"menu",children:Rn.map(([i,l])=>a(Hi,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(_w,"EffortMenu");function Iw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=B(null),[d,p]=B(""),[u,h]=ul(e),m=G(null),{providers:g}=t,b=le(()=>tr(g),[g]),y=le(()=>new Set(n.map(C=>Pn(C.provider,
C.model))),[n]),x=l===$t||g.find(C=>C.slug===l)?l:g[0]?.slug??null,A=g.find(C=>C.slug===x)??null,w=d.trim().toLowerCase(),v=ui(g,x,w,u),E=A?A.total_models??A.models.length:0,K=w?null:x===$t?[a("b",{children:"\
Starred"},"b")]:A?[a("b",{title:A.name,children:A.name},"b"),a("span",{children:`· ${E} ${E===1?"model":"models"}`},"n")]:null,N=w?"No model matches.":x===$t?"No starred models.":t.failed?"Could not \
list the models.":t.known?"No provider is connected.":"Loading…";return f("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:[a(mi,{marks:b,onConnect:s?is(()=>{}):null,onTab:o(
C=>{c(C),p("")},"onTab"),providers:g,tab:w?null:x}),a(fi,{empty:N,full:r,groups:v,head:K,many:!0,marks:b,onChoose:o(C=>i({provider:C.provider,model:C.model}),"onChoose"),onStar:o(C=>h(Pn(C.provider,C.
model)),"onStar"),picked:o(C=>y.has(Pn(C.provider,C.model)),"picked"),placeholder:"Search models",query:d,search:m,setQuery:p,stars:u,withProvider:!w&&x===$t})]})}o(Iw,"ModelPanel");var mN=80;function Bc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let m=Nc(),[g,b]=B(null),y=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,A=i||c;O(()=>{m.open||(b(null),h())},[m.open]);let w=o(async C=>{let P=m.opening(),k=await C;P()?k&&m.close():h()},"answered"),v=o((C,P)=>{w(p(C,P))},"save"),E=o(C=>{m.close(),d(C)},"\
choose"),K=o((C,P,k)=>f("button",{disabled:P,onClick:k,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),C]},C),"action"),N=g===null?[n?K("Save changes",A||!r||!s,()=>v(
n.name,n.id)):null,K("Save as new",A||!r,()=>b("")),n?K("Delete",A,()=>{w(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y} name`,autoFocus:!0,maxLength:mN,onChange:o(
C=>b(C.target.value),"onChange"),onKeyDown:o(C=>{C.key==="Enter"&&g.trim()&&!A&&v(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(L,{disabled:A||!g.trim(),onClick:o(()=>v(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(j,{name:"chevron-down",size:12})]}),m.open?f("div",{className:"cs-bm-menu",onKeyDown:Cc,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(C=>a(Hi,{disabled:A,on:C.id===n?.id,onClick:o(()=>E(C.id),"onClick"),children:C.name},C.id)),a(Hi,{disabled:A,on:!n,onClick:o(()=>E(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),N,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(Bc,"SavedMenu");var Dw=24,fN=6,Gw=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(j,{name:"warning",size:12})}),"NotAvailable"),Ow=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function hN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=Je(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Gw,{}):a(Ut,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(j,{name:"close",size:11})})]})}o(hN,"ModelChip");function Fw({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=Ft({call:l,store:n.store,reread:c}),[m,g]=B(!1),b=G(null),[y,x]=B(null),A=n.lineups!==null&&n.asked>=s.alone,w=A?p.find(S=>y?S.id===y.id:Ow(S.models,
u))??null:null;O(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let v=le(()=>tr(i.providers),[i.providers]),E=o(S=>{let M=u.filter(R=>R.provider!==S.provider||R.model!==S.model);(M.length<u.length||u.length<
Dw)&&(x({id:w?.id??null}),r.change({models:M.length<u.length?M:[...u,S]}))},"toggle"),K=o(async(S,M)=>{let R=await h.ask(mm,{id:M,name:S,models:u});return R&&(d({lineups:R.lineups}),x({id:R.lineup})),
!!R},"save"),N=o(async()=>{let S=await h.ask(um,{id:w.id});return S&&(d({lineups:S.lineups}),x({id:null})),!!S},"remove"),C=o(S=>{let M=p.find(R=>R.id===S);x({id:M?.id??null}),M&&r.change({models:M.models})},
"choose"),P=o(S=>v.get(S.provider)??S.provider.slice(0,1).toUpperCase(),"mark"),k=o(S=>`${S.provider}:${S.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,fN).map(S=>a("i",{children:a(Ut,{className:"cs-bm-chip-mark",letters:P(S),slug:S.
provider})},k(S)))},"marks"):null,u.every(i.available)?null:a(Gw,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(j,{name:"chevron-down",
size:12},"more")]},"pill"),a(_t,{open:m,onOpenChange:g,children:m?f(It,{className:"cs-bm-sheet",onCloseAutoFocus:o(S=>{S.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(bt,{children:a(xt,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(Bc,{busy:h.busy,changed:w?!Ow(w.models,u):!0,chosen:w,items:p,off:!A,onChoose:C,onClosed:h.forget,onDelete:N,onSave:K,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(L,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(S=>a(hN,{mark:P(S),missing:!i.available(S),onRemove:o(()=>E(S),"onRemove"),pair:S,provider:i.providers.find(M=>M.slug===S.provider)},k(S)))}),a(
Iw,{catalog:i,ctx:e,full:u.length>=Dw,models:u,onToggle:E,settingsHere:t.here})]}):null},"sheet")]}o(Fw,"ModelsBox");var gN=8e3;function Lw({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Ft({call:r,store:e.store,reread:s}),d=l.find(m=>m.id===n.prompt)??null,p=o(async(m,g)=>{let b=t.choices(),y=await c.
ask(gm,{id:g,name:m,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),u=o(async()=>{let{id:m}=d,g=await c.ask(hm,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=o(m=>{let g=l.find(b=>b.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(Bc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:gN,onChange:o(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(Lw,"PromptBox");function jw({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(ca,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(L,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(j,{name:"play",size:13}),"Run"]})}o(jw,"RunBox");function zw({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=Pw(t.key,n),c=Z(l),d=Kc(t),p=Ft({call:t.call,reread:r,store:n.store});return O(()=>l.reach(t.call,r)),O(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),O(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(Lw,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
Fw,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(_w,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(jw,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(zw,"Setup");function Uw(){let e=Me(),t=lt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new vn;if(Me()!==e)throw new Error(
"The connection changed.");return n?I.requestProfile(n,s,i):I.request(s,i)},"call")}}o(Uw,"benchmarkTarget");var $w=2e3,Rc="plugin.hermretro.benchmark";function Ww({target:e,store:t,open:n}){let r=we({queryKey:[U,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(wm,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?$w:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=we({enabled:!!n,queryKey:[U,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(xm,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?$w:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");O(()=>typeof I.
onEvent=="function"?I.onEvent(Rc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return O(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(Ww,"useWatch");var bN=o(()=>ro().replaceAll("-","").slice(0,16),"requestId");function xN({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=B(void 0),[d,p]=B(null),[u,h]=B(null),[m,g]=B(!1),[b,y]=B({}),x=G(
null),[A]=B(()=>Date.now()),w=Kc(t),v=le(()=>tr(w.providers),[w.providers]),{history:E,batch:K,refresh:N}=Ww({target:t,store:n.store,open:l?.batch??null}),C=E.data?.ok?E.data.batches:null,P=C?.find(V=>V.
state==="running")??null,k=!!C&&E.dataUpdatedAt>=A;O(()=>{l===void 0&&k&&c(P?{batch:P.id}:null)},[l,k,P]);let S=l&&K.data?.ok&&K.data.batch.id===l.batch?K.data.batch:null,M=S&&l.run?S.runs.find(V=>V.folder===
l.run):null,R={catalog:w,marks:v,store:n.store,target:t},T=o(V=>(x.current?.asked!==V&&(x.current={asked:V,request:bN()}),x.current.request),"requestFor"),_=o(V=>{x.current=null,N(),c({batch:V.id})},"\
started"),F=o(V=>{c(null),h(V)},"compare"),D=o(V=>{c(J=>J&&V.includes(J.batch)?null:J),p(J=>J&&V.includes(J.batch)?null:J),h(J=>J?.some(ie=>V.includes(ie))?null:J)},"close"),Y=o(V=>{N(),D(V)},"left");
O(()=>typeof I.onEvent=="function"?I.onEvent(Rc,V=>V?.payload?.deleted&&D(V.payload.batches??[V.payload.batch])):void 0,[]),O(()=>{C&&!C.length&&g(!1)},[C]);let z=le(()=>vc(S?.runs??[],w),[S,w]),$=m?"\
All batches":"Benchmark",W=d&&S?.id===d.batch?S.runs.find(V=>V.folder===d.run):null,fe=o(V=>{iw(()=>p(null)),p({batch:S.id,run:V})},"onPlay");if(W)return a(aw,{...R,back:M?z.get(M.folder):Rt(S),batch:S,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:W},`play ${W.folder}`);if(M)return a(Mw,{...R,batch:S,label:z.get(M.folder),onBack:o(()=>c({batch:S.id}),"onBack"),onPlay:fe,refresh:N,reread:r,run:M},"run");
if(S)return a(fw,{...R,again:{off:!!P,requestFor:T,started:_},arranged:b.batch===S.id?b:{},back:$,batch:S,ctx:e.ctx,labels:z,onArrange:o(V=>y(J=>({...J.batch===S.id?J:{},...V,batch:S.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:Y,onPlay:fe,onRun:o(V=>c({batch:S.id,run:V}),"onRun"),refresh:N,reread:r},"batch");if(u&&!l)return a(xw,{...R,ids:u,onBack:o(()=>h(null),"onBack")},"compare");
if(l){let V=K.data?.error||K.error?.message;return V?[a("div",{className:"cs-bm-top",children:a(L,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${$}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:V},"note")]:[i,a(Le,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&C?.length?a(rw,{batches:C,onBack:o(()=>g(!1),"onBack"),onCompare:F,onDeleted:Y,onOpen:o(
V=>c({batch:V}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(ks,{id:"platformer"},"level"),i,a(zw,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:k,
running:!!P,requestFor:T,started:_,refresh:N}},"setup"),C?.length?a(sw,{batches:C,onAll:o(()=>g(!0),"onAll"),onOpen:o(V=>c({batch:V}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(xN,"Views");var vu=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function qw({shell:e}){let t=Re(),n=Uw(),r=[U,"benchmark",n.key],s=we({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(im),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(O(()=>typeof I.onEvent=="function"?I.onEvent(Rc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return vu(a(xN,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?vu([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):vu([i,a(Le,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(qw,"Benchmark");var Hw=`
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
`;var Yw=`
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
.cs-bm-rank { color: var(--ui-text-quaternary); font: 700 18px/1 ${Ye}; text-align: center; }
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
`;var Qw=`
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
`;var yN="96px",wN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",vN="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",Vw=`
.cs-bm-setup { align-items: center; display: flex; flex: 1; flex-direction: column; gap: 28px; }
.cs-bm-setup > * { max-width: 780px; width: 100%; }
.cs-bm-title { margin-top: 18px; text-align: center; text-shadow: 0 2px 0 color-mix(in srgb, var(--cs-bm-page) 70%, black), 0 0 18px var(--cs-bm-page), 0 0 6px var(--cs-bm-page); }
.cs-bm-box { ${wN} border-radius: 20px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 10px; padding: 14px; position: relative; z-index: 1; }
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
.cs-bm-menu { ${vN} border: 1px solid var(--ui-stroke-secondary); border-radius: 14px; box-shadow: 0 18px 50px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; left: \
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
.cs-bm-shelf { --cs-bm-cap: 40px; align-items: flex-end; display: flex; gap: 40px; margin-bottom: calc(var(--cs-at-ground, ${yN}) - var(--cs-bm-cap) - var(--cs-bm-foot)); margin-top: auto; max-width: \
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
`;var Jw={id:"benchmark",label:"Benchmark",Page:qw,pad:"flush",css:[Hw,Vw,Yw,Qw],flag:"benchmark"};var Au=[Wy,Tx,Q0,Jw];var Xw=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),Zw=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var AN=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),kN=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),ev=/^[a-z][a-z0-9-]*$/,SN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Os=o(e=>typeof e=="function","isFunction");function EN(e,t=Xw){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!ev.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Os(l.Page)&&p.length>
0&&p.every(m=>m?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...tv(l,d,
AN,n,t,u).map(m=>({...m,owner:l.id}))),!Os(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of p){let g=`${d} (tab ${m?.id})`;(!ev.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Os(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(...tv(m??{},g,kN,n,t,u||m?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!SN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Os(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Os))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(EN,"pageProblems");function tv(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Os(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(tv,"describe");function KN(e,{events:t,slots:n}){let r=EN(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md, "Adding to the page"`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(KN,"wirePages");var Su=KN(Au,{events:Hs,slots:kp});L0(Au);var nv=Su.pages,rv=o(e=>nv.find(t=>t.id===e)??null,"pageById");function ov(e,t=nv){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(ov,"visiblePages");var ku=[];function sv(e){ku.forEach(t=>t()),ku=
[];for(let t of Su.registers)t(e);for(let{name:t,fn:n}of Su.listeners)ku.push(Hs.on(t,r=>n(r,e)))}o(sv,"startPages");var Mc=`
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
`;var _o=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],NN=["games","benchmark"],Tc=Object.fromEntries(_o.map(e=>[e.id,NN.includes(e.id)?"keep":"delete"])),Cu=o(
e=>_o.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Qi(e){return e?.route?.connectionId||I.activeConnectionId?.()||"local"}o(Qi,"connectionOf");function Bu(){try{return I.
state.profile?.get?.()??null}catch{return null}}o(Bu,"appProfile");var Yi="resetDone",Ku=["history","logs","games","benchmark","chats","settings","toolchain"],CN=6e5,Nu=o(e=>_o.find(t=>t.id===e)?.label??
e,"label");function iv(e,t={},n=_o){let r={...e},s={};for(let{id:c}of _o)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(iv,"settleChoices");function Ru(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Ku.filter(t).map(n=>({id:n,label:Nu(n)})),...t("profile")?[{id:"profile",label:Nu("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Ru,"resetSteps");
async function BN(e,t){if(typeof I.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await I.deleteProfile(e.route??ke),Hm(
t,e.route)}o(BN,"deleteStudioProfile");async function Eu(e,t,n={}){let r=await tn(e,jm,{part:t,...n},CN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Nu(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(Eu,"backendPart");function av(e){let t=Ue(e,Yi);return t&&typeof t=="object"?t:null}o(av,"pendingReset");function Mu(e){Ke(
e,Yi,null)}o(Mu,"forgetReset");function RN(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Qi(t)}o(RN,"sameInstall");async function lv({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Me(),h=Ru(t),m=new Set,g=o(()=>Cu(d).filter(x=>!m.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,A]of h.entries()){p(x);try{if(A.id!=="update"&&!m.has("profile")){let w=await fn(i);if(w.length)throw new Error(Rs(w,"reset hermretro"))}if(A.
id==="stop")await Eu(s,"stop",{parts:h.map(w=>w.id).filter(w=>Ku.includes(w))});else if(Ku.includes(A.id))b.deleted+=await Eu(s,A.id);else if(A.id==="profile")await BN(i,u),m.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===ke&&(b.ambient="default"),l&&await Eu(l,"links");else if(l){let w=Ue(e,mn);if(w&&!RN(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let v=o(E=>Ke(e,mn,{at:Date.now(),error:E,connectionId:Qi(l),profile:l.profile}),"mark");Ke(e,Yi,b),b.update=await jl({install:l,resume:!!w,studio:y?null:i,busy:o(
()=>fn(y?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>v(null),"installed"),refused:o(()=>Ke(e,mn,null),"refused"),remember:o(E=>{Ke(e,mn,null),Ke(e,qr,{...E,
from:c}),Ke(e,Yi,{...b,update:{kind:"updated",restart:E.restart}})},"remember")}),b.update.kind==="partial"&&v(b.update.error??null)}}catch(w){b.failed={step:A.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(m.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(m.add(A.id),b.kept=g())}return b.update&&Ke(e,Yi,b),b}o(lv,"runReset");var Tu=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],dv="reset",Pc=o(e=>e.typed.trim().toLowerCase()===dv,"typedReset");function MN(e,t){let n=t[e]??{},r=n.bytes>0?Nt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(MN,"detail");function TN({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[MN(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Xu,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Tu,sizing:"equal",value:e.choices[n]})})]},n))})}o(TN,"Choose");function cv({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:_o.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Nt(r[i].bytes):
"")})]},i))})]})}o(cv,"Column");function PN({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(cv,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(cv,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:dv})]}),a(sa,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(PN,"Confirm");function _N({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(j,{name:"check",size:13}):n===e.step?a(j,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(_N,"Steps");function IN(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(IN,"versionLine");function DN({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Nt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",IN(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(DN,"Done");function ON(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(j,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(TN,{reset:e});case"confirm":return a(PN,{reset:e});case"running":return a(_N,{
reset:e});default:return a(DN,{reset:e})}}o(ON,"body");function GN(e){let t=a(L,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(L,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(L,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(L,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(L,{disabled:!Pc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(L,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(GN,"footer");var FN={running:"Resetting hermretro",done:"hermretro is reset"};function _c({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(_t,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(It,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(bt,{children:a(
xt,{children:n?"The reset stopped":FN[e.phase]??"Factory reset hermretro"})}),ON(e),a(Dt,{className:"cs-rst-foot",children:GN(e)})]})})}o(_c,"ResetDialog");var LN="No studio profile",jN="Not made by hermretro";async function Pu(e,t){let r=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).find(s=>qe(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Pu,"profileOn");async function pv(e,t,n=[]){let s=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(qe),
i=[...new Set([ke,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Pu(l,e);if(c)try{let d=await tn(c,St,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(pv,"\
statusOn");async function uv(e){let t;try{t=await tn(e,td,{},12e4)}catch(n){throw pe(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(uv,"readPlan");async function zN(){let e=Qi({route:null}),t=Bu(),n=await pv(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===ke?s:await Pu(ke,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await uv(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await pv(e,t,[ke]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await uv(d)}let h=r.plugin?.installed_in??null,m=h?.linked?null:h?.profile??null,g=m?await Pu(m,e):null;if(m&&
!g)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await tn(g,td,{},12e4).then(A=>!!A?.ok,()=>!1):!1,y=c?null:u?jN:LN,x=!!h?.linked||h?.profile===
ke;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof I.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(zN,"readContext");
function Ic(e){let t=Re(),[n,r]=B(()=>{let A=av(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=B(Tc),[l,c]=B(!1),[d,p]=B(""),u=n.context??null,h=Cu(u?.parts),m=iv(s,u?.locked,h);O(()=>{
if(n.phase!=="loading")return;let A=!0;return zN().then(w=>A&&r({phase:"choose",context:w}),w=>A&&r({phase:"failed",error:String(w?.message??w)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";O(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&tn(A,St,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(v=>({...v,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=Ru(m.choices);r(v=>({...v,phase:"running",steps:A,step:0})),sn(!0);let w;try{w=await lv({ctx:e,choices:m.choices,...u,onStep:o(v=>r(E=>({...E,step:v})),"onStep")})}finally{sn(!1),m.choices.toolchain===
"delete"&&t.resetQueries({queryKey:so})}r(v=>({...v,phase:"done",summary:w}))},"run"),y=o(()=>{n.phase!=="running"&&(Mu(e),i(Tc),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let A=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(A&&Qi({route:null})!==A||w&&Bu()!==w)throw new Error("Hermes is on another connection now.");await I.restartGateway()!==!1&&(Mu(e),await Ll())}catch(A){
I.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.notes,typed:d,type:p,
choose:o((A,w)=>{p(""),i(v=>({...v,[A]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Tc).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:y,run:o(()=>{b()},"run"),canRestart:typeof I.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(Ic,"useReset");function mv({ctx:e}){let t=Ic(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Mc}),a(Xp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Hu,{title:"Factory reset",action:a(L,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(_c,{reset:t})]})}o(mv,"SettingsPage");var fv=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var hv={hermes:fv};function gv({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[U,"games",r,s],d=JSON.stringify(c),[p,u]=B(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(E=>({enabled:e&&E,refetchInterval:E?3e4:!1,refetchOnWindowFocus:E,staleTime:2e3,retry:!1}),"rules"),m=we({...h(t),queryKey:[...c,"catalog"],queryFn:o(E=>i(E,K=>cd(K,{catalog:!0})),"query\
Fn")}),g=we({...h(n&&!t),queryKey:c,queryFn:o(E=>i(E,cd),"queryFn"),placeholderData:o(()=>m.data,"placeholderData")}),b=!m.data&&g.data?{...m,data:g.data}:m,y=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??m.data)?.demo,A={...ia,...x&&typeof x=="object"?x:{},id:kt},w=p?.scope===d&&p.id===l?m.data?.games.find(E=>E.id===l):null;return{games:g,demo:A,gameList:y,shelf:t?b:g,catalogPick:w,seedPlay:o(
E=>u({id:E,scope:d}),"seedPlay")}}o(gv,"useGamesShelf");var bv=o(e=>[kn[1],so[1]].includes(e.queryKey[1]),"backendQuery");async function xv(e,t,n){if(!n())return;let r=Me(),s=qm({rescan:!0}),i=o(()=>at()===s,"current");if(await e.invalidateQueries({queryKey:[
U],predicate:bv,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&An(r,c.route,
d)&&ad(r,c),"routeCurrent");e.prefetchQuery(ld(l.data)),xg(e,c,p)}e.invalidateQueries({queryKey:[U],predicate:o(c=>!bv(c)&&c.queryKey[1]!=="player","predicate")})}}o(xv,"refreshStudio");function yv(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(yv,"shrinkFrame");function wv({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=B(null),p=G(null),u=G(new Set),h=Re();return ue(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let m=p.current,g=0,b,y=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async w=>{
if(!y(w))return;let v=await i(),E=y(w)?await yv(v):"";if(y(w)){if(!E){m.attempts+=1,A();return}u.current.add(r);try{await ct(Im,{id:r,png:E}),h.invalidateQueries({queryKey:[U,"games"]})}catch(K){console.
warn("[hermretro] title screen not saved:",pe(K).message)}}},"capture"),A=o(()=>{let w=++g;b?.(),y(w)&&m.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(w)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,h,i]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}o(
wv,"useTitleScreen");var UN=he(null),Oc="emulatorGame";function vv(e){let t=Ue(e,Oc);return typeof t=="string"&&t?t:null}o(vv,"pickedGame");function Av({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=G(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ue(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(Av,"useMountedGame");function Vi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Vi,"playerBackend");var Dc=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function kv({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Re(),l=G(null),c=G(!1),d=G(null),p=Me(),u=at().selection,h=Vi(p,u),m=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&An(p,h.route,m),y=g||e==="checking",x=l.current,A=x&&An(x.owner,x.route,x.revision),
w=A&&x.key===h.key,v=w||A&&x.owner===p&&x.connection===h.connection&&!!x.route!=!!h.route,E=A&&(y&&x.owner===p||(u?.route?w:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
K=b?{...h,owner:p,revision:m,frameKey:v?x.frameKey:JSON.stringify([h.key,m]),token:w?x.token:{}}:(y||e==="failed")&&E?x:null,N=b;ue(()=>(l.current=K,c.current=N,()=>{c.current=!1}),[K,N]);let C=Z(jt),
P=C==="page",k=G(null),S=Z(s?.mountedGame??UN),M=!N&&!!(K&&P&&k.current),R=!N&&!!(K&&r==="build"&&s&&(S||d.current===s));ue(()=>{d.current=R?s:null},[R,s]);let T=o(()=>!!(K&&p===Me()&&l.current?.token===
K.token&&An(K.owner,K.route,K.revision)),"stillCurrent"),_=o(()=>Vi(p,at().selection).key===K.key,"onServingBackend"),F=o(()=>c.current&&T()&&t()&&_(),"canUseBackend"),D=o(()=>{if(!T()||!Dc(K,l.current))
return!1;let $=I.state.focusedSessionId.get()??null,W=i.getQueryData([...kn,$,p.profile,p.connectionId]);return W?.routeVisit!==p.stamp||Dc(K,Vi(p,W.doctorTarget))},"metadataCurrent");return{liveOwner:C,
pageLive:P,frameRef:k,buildFrame:S,retainingEmulator:M,retainingBuild:R,canUseBackend:F,actionsReady:N,canMovePlayer:o(()=>D()&&Dc(K,Vi(p,at().selection)),"canMovePlayer"),readMetadata:o(($,W)=>qs($,D,
()=>W((fe,V)=>{let J=Vi(p,at().selection),ie=Dc(K,J)?J.route:K.route;return ie?I.requestProfile(ie,fe,V):I.request(fe,V)})),"readMetadata"),canHandoff:!!(K&&h.key===K.key),playerTarget:K?.frameKey??"n\
ull",gamesProfile:K?.viaProfile??null,metadataScope:K?.key??null}}o(kv,"usePlayerContinuity");function Sv({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(j,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(Sv,"SettingsButton");var Ev={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Kv({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=Ev[n]??Ev.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(j,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(Kv,"UpdateChip");function Nv({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=G(null);return O(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),f("header",{className:"cs-top",children:[f("\
div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(yt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:f("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(j,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:h})=>f("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:f("span",{children:[a(j,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(Kv,{update:l}):null,a(Sv,{onToggle:s.toggle,open:s.open})]})]})}o(Nv,
"StudioNav");function Cv({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(L,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(j,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Le,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Le,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(ft,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:pe(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=pe(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(ft,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(L,{onClick:o(()=>I.navigate(Lo),"onClic\
k"),size:"sm",variant:"default",children:[a(j,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(ag,{command:nm})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(Cv,"NotRunning");var Rv="background",Gc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Bv=he(null);function $N(e){let t=Ue(e,Rv);return Gc.some(n=>n.id===t)?t:Gc[0].id}o($N,"storedLook");function Fc(e){
let t=Z(Bv)??$N(e),n=be(r=>{e.storage.set(Rv,r),Bv.set(r)},[]);return[t,n]}o(Fc,"useLook");var Lc=new Map(pc.map(e=>[e.id,e]));function WN(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(m=>m.matches?.(l)||m.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(WN,"browserEnv");function Mv({background:e,shown:t}){let n=G(null);return ue(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:WN(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(Mv,"BackgroundSlot");var qN=1230;function Tv({id:e}){let t=G(null),[n,r]=B(0);return ue(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/qN),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(Mv,{background:Lc.get(e),shown:!0})})})}o(Tv,"BackgroundPreview");function Pv({ctx:e}){let[t]=Fc(e),[n,r]=B(yp),s=t==="blank"?null:n,[i,l]=B([]);ue(()=>{
let d=o(()=>r(yp()),"update");return d(),Qb(d)},[]),s&&!Lc.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&Lc.has(s)&&!i.includes(s)?[...i,s]:i;
return ue(()=>{c!==i&&l(c)}),c.map(d=>a(Mv,{background:Lc.get(d),shown:d===s},d))}o(Pv,"BackgroundLayer");var HN=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Ji({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(Ji,"row");function pt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Ji({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(pt,"choiceR\
ow");function Xi({on:e,set:t,...n}){return pt({...n,choices:HN,current:e,choose:t})}o(Xi,"toggleRow");function Qe({run:e,...t}){return{...Ji(t),open:e??null}}o(Qe,"actionRow");function Vr({screen:e,...t}){
return{...Ji(t),screen:e}}o(Vr,"screenRow");function hn(e){return Ji(e)}o(hn,"infoRow");function Gs({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?pt(
{...c,choices:s,current:i,choose:l}):{};return{...Ji(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Gs,"itemRow");function gn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Re(),d=i?.[t],p=o(async u=>{let h=await De(Fm,{key:t,value:u}).catch(m=>({ok:!1,error:He(m,"change this sett\
ing")}));if(!h?.ok){I.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:kn})},"set");return r?
Xi({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?hn({id:t,label:n,gap:s}):Xi({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(gn,"useHermesSetting");function YN(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(YN,"shown");function QN({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Cs[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(QN,"action");function VN({studio:e}){let t=gn({studio:e,setting:"hardware_enabled",label:Bs.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>Qe({id:s.id,label:Bs[s.id],...YN(s),run:QN({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(VN,"useSetupRows");var _v={
title:"Set up",useRows:VN};function JN({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[gn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),Vr({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:_v})]}}o(JN,"useChromaticRows");var Iv={id:"chromatic",label:"Chromatic",useRows:JN};function XN({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=ss(e),l=r.flatMap(c=>c.models.map(d=>Gs({id:`${c.slug}:${d}`,label:ns(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(XN,"useModelRows");var Dv={title:"Model",useRows:XN};var ZN=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function eC(e){let t=Br(e)?[]:Rr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Mr("")},...t]}o(eC,"efforts");function tC({ctx:e,studio:t}){
let[n,r]=Cl(),s=ss(e),i=gn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[pt({id:"start",label:"Start with",choices:ZN,current:n,choose:r}),Vr({id:"mod\
el",label:"Model",value:s.pick.model?ns(s.pick.model):"",screen:Dv}),s.effortOpen?pt({id:"effort",label:"Effort",choices:eC(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):hn({id:"effor\
t",label:"Effort"}),s.fastOffered&&Xi({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(tC,"useGameRows");var Ov={id:"game",label:"Game",useRows:tC};function nC({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[gn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),gn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(nC,"useLabsRows");var Gv={id:"labs",label:"Labs",useRows:nC};function rC({ctx:e}){let[t,n]=Fc(e);return{rows:[pt({id:"background",label:"Background",choices:Gc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(Tv,{id:t},t)})}}o(rC,"useLookRows");var Fv={id:"look",label:"Look",useRows:rC};var oC=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],sC=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],iC=In.map(e=>({id:e,label:fs(e)}));async function aC(e){let t=await ct(zm).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){I.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await _n(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(aC,"openSkinsFolder");function lC({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(lC,"SkinArt");function cC({ctx:e,studio:t}){let[n,r]=hs(e),s=we({queryKey:[U,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(Hn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=wl(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[pt({id:"view",label:"View",choices:oC,current:n.view,choose:o(d=>r({view:d}),"choose")}),pt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),pt({id:"scale",label:"Scale",choices:iC,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),pt({id:"panel",label:"Playtest panel",choices:sC,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),Qe({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{aC(e)},"run")})],beside:a(lC,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(cC,"usePlayerRows");var Lv={id:"player",label:"Player",useRows:cC};function Fs({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=G(null);O(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Fs,"OptionsDialog");function jv({request:e,ready:t}){let[n,r]=B("");return O(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(jv,"useImageProvider");function Ls(e){O(()=>{e&&I.notify({kind:"error",message:e})},[e])}o(Ls,"useNotifyError");var jc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function dC(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>I.navigate(aa),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Fn(t))return Qe({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=jc.find(d=>d.id===n.routes[t.id])??jc[0];return Gs(
{...l,value:c.label,verb:c.label,choose:c===jc[0]?s:i,choices:jc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?Qe({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?Qe({...l,value:"Sign in",run:i}):Qe(l)}o(dC,"otherRow");function pC({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:ql(l)}));return[hn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),pt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(pC,"chosenRows");function uC({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Fs,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(Wl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(uC,"KeyDialog");function mC(){let e=Hr({checks:!1}),[t,n]=B({}),r=G(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=Hl(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(h=>({...h,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Ls(e.error||l.error),
l.rows?{rows:[...pC(l),...l.others.map((p,u)=>dC(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(uC,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?Qe({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):hn({id:"finding",label:"Finding image providers…"})]}}o(mC,"useImagesRows");var zv={title:"Images",useRows:mC};function fC(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Gs({id:t.provider,label:t.label,value:r?`Added · ${Wp(n)}`:Wp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(fC,"providerRow");function hC(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return pt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(hC,"\
modelRow");function gC(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&Qe({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),Qe({id:"import",label:Ql(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&Qe({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(gC,"act\
ionRows");function bC({back:e}){let t=Hr({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=Vl({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return Ls(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>fC(s,i)),s.opts.length>0&&hC(s),...gC(s)]}:{rows:[t.error||s.error?Qe({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):hn({id:"find\
ing",label:"Finding providers…"})]}}o(bC,"useProvidersRows");var Uv={title:"Providers",useRows:bC};var xC=["loading","choose","confirm"];function yC({reset:e}){let t=o(()=>Pc(e)&&e.run(),"go");return a(Fs,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!Pc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(yC,"TypeReset");
function wC({studio:e,back:t}){let{reset:n}=e,r=G(n),s=G(!1);return r.current=n,O(()=>(n.phase==="closed"&&n.open(),()=>xC.includes(r.current.phase)&&r.current.close()),[]),O(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>pt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Tu,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),Qe({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Qe({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(yC,{reset:n})}}o(wC,"useResetRows");var $v={title:"Reset",useRows:wC};function vC({removal:e}){return a(Fs,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Vp})})}o(vC,"RemoveDialog");function AC({studio:e}){let t=Hr({checks:!1}),n=G(null),r=Jp({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=jv({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Ls(
t.error),{rows:[gn({studio:e,setting:"auto_update",label:"Auto update"}),hn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&Vr({id:"providers",label:"Model providers",gap:!0,screen:Uv}),
l&&Vr({id:"images",label:"Image generation",value:c,screen:zv}),Qe({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),Ts(s)&&Qe({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&Qe({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),Vr({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:$v})],dialog:r.state==="confirm"&&a(vC,{removal:r})}}o(AC,"useStudioRows");var Wv={id:"studio",label:"Studio",
useRows:AC};var qv=[Ov,Lv,Fv,Iv,Wv,Gv];var kC=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Yv(e,t=!1,n=!1){return kC.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(Yv,"footHints");function SC({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(SC,"Value");var Hv=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Qv({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=G(
null);return ue(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Hv(["Enter"," "]),onKeyUp:c===
t?void 0:Hv([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(SC,{row:l})]},l.id)])})}o(Qv,"OptionRows");var zc=-1;function EC(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(EC,"nextTab");function KC({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:m,onHover:g,onLeave:b}){let{rows:y,beside:x,below:A,dialog:w,start:v=0}=e.useRows({ctx:t,studio:n,back:u}),E=y.filter(Boolean).map((S,M)=>{let R=S.screen?()=>h(S.screen):S.open,T=S.change&&
(_=>{C(M),S.change(_)});return{...S,change:T,open:R&&(()=>{C(M),R(),m()})}}),K=p?s:s==null?v:Math.max(0,E.findIndex(S=>S.id===s)),N=E[K],C=o(S=>{i(p?S:E[S]?.id),c(!0)},"point"),P=o(S=>Math.max(p?zc:0,
Math.min(E.length-1,K+S)),"next"),k=o(S=>P(S)!==K&&C(P(S)),"move");return d.current=(S,M)=>{if(S==="Escape")u();else if(l)if(S==="ArrowUp")k(-1);else if(S==="ArrowDown")k(1);else if(S==="ArrowLeft"||S===
"ArrowRight"){let R=S==="ArrowLeft"?-1:1;K===zc?p(R):N?.change?.(R)}else if(S==="Enter"&&M)(N?.pick??N?.open)?.();else return!1;else return S==="ArrowUp"||S==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(Qv,{at:l?K:null,onHover:o((S,M)=>{C(S),g(M)},"onHover"),onLeave:o(
S=>{c(!1),b(S)},"onLeave"),onPoint:C,rows:E}),x&&a("div",{className:"cs-opt-aside",children:x}),A]}),a("div",{className:"cs-opt-foot",children:Yv(E,!!p,!l).map(([S,M])=>f("span",{children:[a("kbd",{children:S}),
M]},M))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(S=>S.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(KC,"OptionsBody");function NC({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(NC,"Title");function Vv({ctx:e,studio:t,
onClose:n,tabs:r=qv}){let[s,i]=B(r[0].id),[l,c]=B(0),[{screens:d,lit:p},u]=B({screens:[],lit:!1}),h=G(null),m=G(null),g=G(!1),b=G(!1),y=G(null),x=r.find(k=>k.id===s),A=d.at(-1);O(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((k,S)=>{i(k),c(S),v(!1)},"pick"),v=o(k=>u(S=>({...S,lit:k})),"setLit"),E=o(k=>u(S=>({...S,screens:k(S.screens)})),"setScreens"),K=o(k=>{let S=!g.current;u(M=>{let R=k(
M.screens);return R===M.screens?M:{screens:R,lit:S}})},"turn"),N=o(k=>{w(k,zc),h.current?.focus?.({preventScroll:!0})},"switchTab"),C=A?{at:A.at,onBack:o(()=>K(k=>k.at(-1)?.key===A.key?k.slice(0,-1):k),
"onBack"),setAt:o(k=>E(S=>[...S.slice(0,-1),{...S.at(-1),at:k}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(k=>N(EC(r,s,k)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:f("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(k=>{g.current=k.detail>0},"onClickCapture"),onFocus:o(k=>{y.current=b.current?k.target:null},"onFocus"),onKeyDown:o(k=>{g.current=!1,b.current=
!1,!(k.metaKey||k.ctrlKey||k.altKey||k.shiftKey)&&m.current?.(k.key,k.target===k.currentTarget)&&(v(!0),k.preventDefault(),k.stopPropagation(),k.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(NC,{screens:d}),a(KC,{...C,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===zc?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(k=>a("button",{"aria-selected":k.id===s,onClick:o(()=>w(k.id,0),"onClick"),role:"tab",type:"button",children:k.label},k.id))}),ctx:e,
keys:m,lit:p,onHover:o(k=>{let S=h.current?.querySelector("button:focus");S&&!k.contains(S)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(k=>{let S=k.ownerDocument.activeElement;S===y.current&&
k.contains(S)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(k=>K(S=>[...S,{...k,at:null,key:Symbol(k.title)}]),"onOpen"),setLit:v,
studio:t},A?d.map(k=>k.title).join("/"):s)]})})}o(Vv,"OptionsMenu");function CC(e,t){let n=Ue(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(CC,"storedTab");function BC({page:e,shell:t}){let[n,r]=B(()=>CC(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Ke(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(BC,"TabbedPage");function Jv({page:e,shell:t}){return Array.isArray(e.tabs)?a(BC,{page:e,shell:t}):a(e.Page,{shell:t})}
o(Jv,"PageView");function Xv({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Re();O(()=>$o("games.removed",l=>{let c={queryKey:[U,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[U,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(Xv,"useRemovedGames");var RC=[["new","New"],["fixed","Fixed"]];function MC({release:e,dated:t}){let n=RC.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(MC,
"Release");function Zi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(MC,{dated:t.length>1,release:n},n.version))}):null}o(
Zi,"ReleaseNotes");function jn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(j,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(j,{name:"close",size:16})}):null]})}o(jn,"UpdateHead");var zn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),hr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function ea({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(j,{name:"clock",size:13}),e]}):null}o(ea,"WaitLine");function Uc({
update:e}){return e.queued?a(L,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(L,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Uc,"UpdateButton");function Zv({update:e}){let t=G(null),{card:n,later:r}=e,s=G(r);return s.current=r,O(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(jn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Zi,{releases:e.notes},"n"),a(ea,{text:e.blocked},"w"),a(zn,{children:[a(L,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(hr,{},"fill"),a(Uc,{update:e},"go")]},"f")]})}):
null}o(Zv,"UpdateCard");function TC({step:e,waiting:t}){let n=t?.length?Gl.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):Gl;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(j,{name:"check",size:13}):s===e?a(j,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(TC,"Steps");function PC({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(PC,"Findings");var $c=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function _C(e,t){let n={from:e.version,to:e.latest},r=a(L,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(jn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Gl.length*100}%`}})},"bar"),a(TC,{step:e.step,waiting:e.waiting},"s"),a(zn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(jn,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[$c(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(PC,{review:e.review},"f"):null]},"b"),a(zn,{children:[a(L,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(hr,{},"fill"),a(L,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(jn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:$c(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
zn,{children:[r,a(hr,{},"fill"),a(L,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(jn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:$c(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(ea,{text:e.blocked},"w"),a(zn,{children:[r,a(hr,{},"fill"),a(L,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(jn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:$c(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(zn,{children:[a(hr,{},"fill"),a(L,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(jn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Zi,{releases:e.
installedNotes},"n"),a(zn,{children:[f("span",{className:"cs-upd-ok",children:[a(j,{name:"check",size:13}),"Ready to use"]},"ok"),a(hr,{},"fill"),a(L,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(jn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Zi,{releases:e.notes},"n"),e.notes.length?null:f(L,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(j,{name:"link-external",size:12})]},"new"),a(ea,{text:e.blocked},"w"),a(zn,{children:[a(L,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(hr,{},"fill"),a(Uc,{update:e},"go")]},"f")]}}o(_C,"content");var IC='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function e1({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=G(null),c=t&&!(n==="idle"&&!e.ready);return O(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(IC)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let m=p();if(!m.length){h.preventDefault();return}let g=m.indexOf(document.activeElement),b=h.shiftKey?
g<=0?m.length-1:g-1:g===-1||g===m.length-1?0:g+1;h.preventDefault(),m[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),O(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:_C(e,s?i:null)})}):null}o(e1,"UpdateDialog");function t1({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=G(null),[m,g]=B(0);return O(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,sn(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[U,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[U]:null}catch{h.current=null}finally{l.current=!1,sn(!1),g(y=>y+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),m}o(t1,"useMaintenance");function n1(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(n1,"parts");function r1(e,t){let[n,r]=[n1(e),n1(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(r1,"isNewer");function _u(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>r1(r.version,t)&&(!n||!r1(r.version,n)))}o(_u,"releasesBetween");var Wc=30*6e4,DC=15*6e4,OC=5e3,GC=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),o1="updateLater";function Iu(e){let t=Ue(e,mn);return t&&typeof t=="\
object"?t:null}o(Iu,"pendingUpdate");function FC(e){let t=Ue(e,qr);return t&&Ke(e,qr,null),t&&Date.now()-Number(t.at??0)<DC?t:null}o(FC,"takeMarker");function LC(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(LC,"queuedSentence");var Du={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function s1({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Re(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=we({queryKey:[U,"plugin-update",p],queryFn:o(async()=>{let ae=await Up(
d);return ae?{target:ae,row:iy(await tn(ae,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:Wc,staleTime:Wc/2,refetchOnWindowFocus:!1,retry:!1}),
m=we({queryKey:[U,"releases"],queryFn:o(async()=>(await Ot(Lm,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:Wc,staleTime:Wc/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=B(()=>{let ae=FC(e);if(ae)
return{phase:ae.restart?"restart":"done",step:0,announce:!!ae.restart,restartFor:"hermes",from:ae.from??null};let Q=Iu(e);return Q?{phase:"partial",step:0,error:Q.error??null}:{phase:"idle",step:0}}),
[y,x]=B(()=>g.phase==="done"),[A,w]=B(()=>Ue(e,o1)),v=!!t.data?.restart_needed,E=G(!1),K=G({tried:!1,after:-1}),N=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);O(()=>{g.announce&&I.notify(
{kind:"warning",message:`hermretro was updated. ${Du.hermes} to finish loading it.`})},[]);let C=h.data?.row??null,P=h.data?.target??null,k=m.data?.ok?m.data.releases:[],S=_u(k,u),M=S[0]?.version??null,
R=!!P&&(C?.update_available===!0||S.length>0&&!!C&&!C.pinned_sha),T=C?.update_target??null,_=!!(A&&(M&&A.version===M||T&&A.target===T||!M&&!T&&A.version===null)),F=n&&v&&!!d&&!d.linked,D=we({queryKey:[
U,"update-busy"],queryFn:o(async()=>fn(await Fl(N)),"queryFn"),enabled:n&&(R&&g.phase==="idle"||g.phase==="partial"||F),refetchInterval:OC,retry:!1}),Y=g.raced&&(D.dataUpdatedAt??0)>g.racedAt,z=!Y&&g.
raced||(Array.isArray(D.data)?D.data:[]);O(()=>{Y&&b(ae=>({...ae,raced:void 0,racedAt:void 0}))},[Y]);let $=o(ae=>r?GC(ae):s||(z.length?Rs(z,ae):null),"blockedFor"),W=$("update"),fe=t1({maintain:l,running:n,
ready:R,revision:T??M,blocked:W,busy:E,phase:g.phase,enabled:!v&&t.data?.auto_update&&!d?.linked&&!C?.pinned_sha&&Array.isArray(D.data),sampledAt:D.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),V=o(
()=>{let ae={version:M,target:T};w(ae),Ke(e,o1,ae)},"later"),J=o(async(ae={})=>{if(E.current||!P)return;if(x(!0),W){s||b(Ee=>({...Ee,queued:ae}));return}E.current=!0,sn(!0),b({phase:"updating",step:0});
let Q=!!Iu(e),ee;try{let Ee=null;try{Ee=await Fl(N)}catch(te){ee={kind:"failed",error:`Could not reach the hermretro profile (${String(te?.message??te)})`}}ee??=await jl({install:P,studio:Ee,options:ae,
resume:Q,busy:o(()=>fn(Ee),"busy"),confirmInstallIdle:i,onStep:o(te=>b(Oe=>({...Oe,step:te})),"onStep"),onWaiting:o(te=>b(Oe=>({...Oe,waiting:te})),"onWaiting"),installed:o(()=>Ke(e,mn,{at:Date.now(),
error:null}),"installed"),refused:o(()=>Ke(e,mn,null),"refused"),remember:o(te=>{Ke(e,mn,null),Ke(e,qr,{...te,from:u})},"remember")})}finally{E.current=!1,sn(!1)}c.invalidateQueries({queryKey:[U]}),ee.
kind==="partial"||Iu(e)&&["failed","blocked"].includes(ee.kind)?(Ke(e,mn,{at:Date.now(),error:ee.error??null}),b({phase:"partial",step:0,error:ee.error??null})):ee.kind==="updated"?b({phase:ee.restart||
!ee.pageRefreshed?"restart":"done",step:2,restartFor:ee.restart?"hermes":"app",from:u}):ee.kind==="current"?(b({phase:"idle",step:0}),x(!1),V(),I.notify({kind:"success",message:"hermretro is already u\
p to date."})):ee.kind==="busy"?b(Ee=>({phase:Q?"partial":"idle",step:0,error:Q?Ee.error??null:null,queued:Q?!1:ae,raced:ee.chats,racedAt:D.dataUpdatedAt??0})):ee.kind==="review"?b({phase:"review",step:0,
review:ee}):b({phase:"failed",step:0,error:ee.error})},"start"),ie=o(async()=>{if(E.current)return;E.current=!0,sn(!0),b({phase:"updating",step:1});let ae;try{let Q=null;try{let ge=Me();Q=await Fl(N)??
{...ge.discovery.selection,owner:ge}}catch(ge){ae={kind:"failed",error:`Could not reach the hermretro profile (${String(ge?.message??ge)})`}}let ee=await Up(d);!ae&&!ee&&p&&p!==ke&&(ae={kind:"failed",
error:`Could not reach the ${p} profile, where hermretro is installed`}),ae??=await zl({install:ee,studio:Q,busy:o(()=>fn(Q),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Ke(e,qr,{result:"updated",restart:!1,
at:Date.now(),from:u}),"loadedNow")})}finally{E.current=!1,sn(!1)}(ae.kind!=="reloaded"||!ae.pageRefreshed)&&Ke(e,qr,null),ae.kind==="busy"?(K.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):
ae.kind==="failed"?b({phase:"partial",step:0,error:ae.error,reloadOnly:!0}):b({phase:ae.kind==="reloaded"&&ae.pageRefreshed?"done":"restart",step:2,restartFor:ae.kind==="restart"?"hermes":"app",from:u}),
c.invalidateQueries({queryKey:[U]})},"reload"),xe=F&&["idle","failed"].includes(g.phase)&&Array.isArray(D.data)&&(D.dataUpdatedAt??0)>K.current.after&&!$("reload");O(()=>{v||(K.current={tried:!1,after:-1})},
[v]),O(()=>{xe&&!K.current.tried&&!E.current&&(K.current={...K.current,tried:!0},ie())},[xe,fe]),O(()=>{g.queued&&g.phase==="idle"&&!W&&!E.current&&J(g.queued)},[g.queued,g.phase,W]);let re=g.phase,Ge=o(
()=>b(ae=>ae.phase==="done"?{phase:"idle",step:0}:ae),"finished");return{visible:re!=="idle"||R,ready:R,card:R&&re==="idle"&&!g.queued&&!y&&!_,checked:!!C,linked:!!d?.linked,phase:re,step:g.step,blocked:g.
queued&&W&&!s?LC(z,r):W,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:M,notes:S,installedNotes:g.from?_u(k,g.from,u):k.filter(ae=>ae.
version===u),restartAdvice:Du[g.restartFor]??Du.hermes,open:y,setOpen:o(ae=>{x(ae),ae||Ge()},"setOpen"),start:o(()=>{J()},"start"),finish:o(()=>{g.reloadOnly?ie():J()},"finish"),agree:o(()=>{J(g.review?.
retry??{})},"agree"),cancel:o(()=>{b({phase:"idle",step:0}),x(!1)},"cancel"),later:V,whatsNew:o(()=>{e.os?.openExternal?.(as.releases)},"whatsNew"),openPlugins:o(()=>I.navigate(Lo),"openPlugins")}}o(s1,
"usePluginUpdate");var jC=["failed","running","done"];function i1({reset:e}){return jC.includes(e.phase)&&[a("style",{children:Mc},"style"),a(_c,{reset:e},"dialog")]}o(i1,"ResetRun");function Ou(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?vl():null}}o(Ou,"pageVisit");function a1({ctx:e}){let[t,n]=B({fast:!0,pollDoctor:!1}),
r=Hp(),s=of({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(xi.Provider,{value:s.backend==="ok",children:a(xa.Provider,{value:s.canOpenPlayer,children:a(zC,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(a1,"StudioPage");function zC({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Re(),[i,l]=Mi(e),[{page:c,buildSelection:d,buildPending:p,buildPlayer:u,visit:h},m]=B(()=>{let se=Ue(e,"pa\
ge","build");return Ou(rv(se)?se:"build",0)}),g=be(se=>{m(je=>je.page==="build"&&je.visit===h?se(je):je)},[h]),b=be(se=>{g(je=>je.buildSelection===se?je:{...je,buildSelection:se})},[g]),y=o(se=>{g(je=>({
...je,buildPending:se(je.buildPending)}))},"changeBuildPending"),{backend:x,canOpenPlayer:A,doctor:w,gateway:v,isCurrentGateway:E,status:K,statusKey:N}=t,C=K.isFetching||w.isFetching,P=x==="ok",k=Ti({
backend:x,doctor:w,memory:i,status:K}),S=at(),M=P?K.data.via_profile??null:null,R=P?!M&&!!K.data.profile?.is_studio:null;ue(()=>{R!==null&&Ym(S,R)},[S,R]);let T=G(null);(T.current===null||K.data&&!K.isFetching)&&
(T.current=Zw(K.data));let _=ov(T.current),F=_.find(se=>se.id===c)??_[0],D=F.id;O(()=>{P&&D!==c&&m(se=>se.page===c?Ou(D,se.visit+1):se)},[P,D,c]);let Y=!!K.data?.hardware_enabled,z=P&&(!!w.data||w.isError),
$=r.state!=="ready"&&!r.reconciling,W=k.find(se=>se.id==="toolchain"),fe=P&&W?.state==="todo",V=r.state==="ready"&&P,J=Lp({ctx:e,enabled:V,polling:V&&fe}),ie=J.data?.install?.state??null,xe=!!J.data?.
install?.elsewhere,re=s1({ctx:e,installing:J.starting||J.busy,installError:J.updateBlock,confirmInstallIdle:J.confirmIdle,maintain:r.request,running:V,status:K}),Ge=bo(P?ct:null),ae=G(xe),Q=J.data?.install?.
finished_at??null,ee=V&&ie==="done"?`${J.data?.install?.run_id??""}@${Q??""}`:null,ge=G(null),Ee=G({fetching:!1,at:0,answerAt:0});O(()=>{let se=Ee.current;w.isFetching&&!se.fetching?se.at=Date.now():!w.
isFetching&&se.fetching&&(se.answerAt=se.at),se.fetching=!!w.isFetching},[w.isFetching]),O(()=>{let se=ae.current;ae.current=xe,V&&se&&!xe&&w.refetch?.()},[xe,V]),O(()=>{if(!ee||ge.current===ee)return;
let se=Number(Q)*1e3||0,je=Ee.current,xr=je.answerAt||Math.max(w.dataUpdatedAt??0,w.errorUpdatedAt??0),no=w.isFetching?je.at>=se:!!(w.data||w.isError)&&xr>=se;ge.current=ee,(!se||!no)&&w.refetch?.()},
[ee,w.isFetching]),O(()=>{let se=W&&W.state!=="done"&&W.state!=="checking",je={fast:!!se,pollDoctor:!!se&&xe};n(xr=>xr.fast===je.fast&&xr.pollDoctor===je.pollDoctor?xr:je)},[W?.state,xe]);let te=o((se,je=null)=>{
if(!_.some(no=>no.id===se))return;let xr=o(()=>{m(no=>se===no.page&&je===null?no:Ou(se,no.visit+1,je)),Ke(e,"page",se)},"visitPage");u&&(se!==c||je!==null)?u.leave(xr):xr()},"go"),Oe=G(te);Oe.current=
te,O(()=>sf((se,je)=>Oe.current(se,je)),[]),O(()=>{r.state==="arrival"&&Oe.current("build","new")},[r.state]);let ye=o(()=>xv(s,K,E),"refresh"),Te=o(()=>{l({hardwareWanted:!0}),I.navigate(Fo)},"setUpD\
evice"),{liveOwner:Pe,pageLive:de,frameRef:it,buildFrame:ut,playerTarget:Lt,gamesProfile:gt,metadataScope:nn,readMetadata:rn,retainingEmulator:Ie,retainingBuild:_e,actionsReady:Mt,canUseBackend:At,canHandoff:Jr,
canMovePlayer:bn}=kv({backend:x,canOpenPlayer:A,status:K,page:D,buildPlayer:u}),mt=D==="emulator",[xn,Tt]=B(!1),yn=String(Z(ha).id),Un=Ic(e),Io=jp({canUseBackend:At,ready:Mt,scope:nn,onSignedIn:ye}),Ze=Yp(
e,Qp,wa(K.data?.doctorTarget?.route??null,A)),[rt,wn]=B(()=>({id:vv(e),reload:0})),[Xr,gr]=B(!1),[Zr,Wt]=B(null),[eo,on]=B(!1),ne=!!(rt.id&&rt.id!==kt),q=Mt&&ne,ce=we({queryKey:[U,"gameBuildStatus",gt,
rt.id,nn],queryFn:o(se=>rn(se,je=>Zl(je,rt.id)),"queryFn"),enabled:q,refetchInterval:q&&mt&&de?5e3:!1,refetchOnWindowFocus:mt&&de,retry:!1}),ve=ce.data?.game,{games:Be,shelf:We,demo:$n,gameList:to,catalogPick:qt,
seedPlay:ta}=gv({enabled:Mt,showingGames:D==="games",usingShelf:D==="games"||D==="build"||xn,gamesProfile:gt,metadataScope:nn,readMetadata:rn,selectedId:rt.id});Xv({emulator:Ie?rt.id:null,inline:_e?ut:
null,refetchBuild:ce.refetch,refetchShelf:Be.refetch,isCurrentGateway:E});let Gu=We.isError?He(We.error,"list your games"):null,Fu=to.find(se=>se.id===rt.id),l1=ce.data?.code==="NO_GAME"&&!ce.isFetching&&
!ce.isError,qc=ne&&(P||Ie)&&l1,na=qc||rt.id===kt||!rt.id?$n:ve?{...qt??Fu,...ve}:qt??Fu??null,Pt=Av({frameRef:de?it:null,target:Lt,profile:gt,selection:rt,game:na}),Lu=Pt?null:ce.isError?He(ce.error,"\
read the game build"):Gu;O(()=>{qc&&(wn(se=>({id:null,reload:se.reload})),Ke(e,Oc,null))},[qc,rt.id]),O(()=>{mt&&Pt&&gr(!0)},[mt,Pt?.id]),O(()=>{mt&&P&&Pe===null&&Yt("page")},[mt,P,Pe]),O(()=>()=>En("\
page"),[]);let{player:br,opened:c1}=us({id:Pt?.id??null,reload:rt.reload,game:ve,queryFn:ya(Pt?.id,()=>!!na&&A()),enabled:(P||Ie)&&Xr&&!!Pt&&de,canRequest:Mt&&!!na,target:Lt}),ju=G(null),Hc=cs(ce.isError?
null:ve,br.data),d1=!!(de&&Hc&&Zr!==Hc),Yc=P&&!$&&(Xr||mt),js=(Yc||Ie)&&de&&Pt&&br.data?.url&&!br.isError&&!br.data.error?`${c1}:${br.data.url}`:null,ra=!!(Yc||js)&&de&&mt,zu=_e||!P&&ra,Do=vr({ctx:e,frameKey:js,
frameRef:it,onAnnotate:o(se=>hl(e,Pt,se,At),"onAnnotate"),visible:ra&&!xn}),p1=o(()=>gl(e,Pt,Do.snap,At),"ask"),Qc=ce.isError?null:ve,Uu=wl(Qc,Mt&&mt&&de),u1=Mt&&mt&&de&&Qc?.id===Pt?.id&&Uu&&!Uu.thumb?
Qc?.id:null,m1=ra&&Do.frame.ready&&!Do.frame.paused,f1=wv({ctx:e,frameKey:js,frameRef:it,gameId:u1,playing:m1,snap:Do.snap,canUseBackend:At}),Vc={ambientStudio:!!R,ctx:e,page:D,go:te,refresh:ye,refreshing:C,
backend:x,doctor:w,gateway:v,status:K,viaProfile:M,install:J,pluginUpdate:re,hardwareOn:Y,setUpDevice:Te,buildSelection:d,buildPending:p,buildPlayer:u,retainingBuild:_e,changeBuildPending:y,selectBuild:b,
games:We,gameList:to,libraryError:Gu,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[U,"games"]})},"gamesChanged"),play:o(se=>{Wo("page",()=>{ta(se),wn(je=>({id:se,reload:je.reload+1})),Ke(e,Oc,se)}),
te("emulator")},"play"),player:{game:Pt,gameError:Lu,query:br,focused:Do.focused,rebuilt:d1,capturesOpen:eo,ask:p1,fullScreen:o(()=>{ju.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(
()=>Wt(Hc),"later"),reload:o(()=>wn(se=>({id:Pt.id,reload:se.reload+1})),"reload"),refresh:o(()=>{ye(),wn(se=>({id:se.id,reload:se.reload+1}))},"refresh"),toggleCaptures:o(()=>on(se=>!se),"toggleCaptu\
res")}},Jc=!$&&(P||zu),$u=P?null:a(Cv,{backend:x,gateway:v,onRefresh:ye,refreshing:C,status:K},"off"),h1=Jc?a(ps.Provider,{value:{key:Lt,actionsReady:Mt,canUseBackend:At},children:a(Jv,{page:F,shell:Vc},
D)},"page"):$?a(qp,{flow:r},"first-run"):$u,Xc=$?"cs-fr-pad":Jc?F.pad??null:null,Wu=P&&z&&!$?k.find(se=>!se.hardware&&!se.complete):null,g1=Jc&&F.OverPlayer?a(F.OverPlayer,{shell:Vc},"over"):null,qu=Yc||
js?de?a(Or,{ctx:e,frameKey:js,frameRef:it,game:Pt,gameError:Lu,onLoad:f1,player:br,ready:Do.frame.ready,stageRef:ju,visible:ra,over:g1},"player"):mt?a(ds,{onBring:o(()=>Yt("page"),"onBring"),where:"Pl\
aying beside the chat"},"player"):null:null;return a(Ju,{className:"h-full",style:{height:"100%"},children:f("div",{className:"cs-page","data-page":D,"data-first-run-handoff":r.arrived||void 0,inert:r.
reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${hv.hermes}")`,"--cs-cart":Ge?`url("${Ge.cart}")`:void 0},children:[a(mc,{},"style"),!$&&a(Zv,{update:re},"upda\
te-card"),!$&&a(e1,{update:re},"update-dialog"),a(i1,{reset:Un},"reset-run"),$?null:a(Nv,{nav:{page:D,playing:!!(qu&&Pt&&br.data?.url)},onGo:o(se=>{Tt(!1),te(se)},"onGo"),onRefresh:ye,options:{open:xn,
toggle:o(()=>Tt(se=>!se),"toggle")},pages:_,update:re,viaProfile:M},"nav"),f("div",{className:["cs-pad",Xc,!$&&xn?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(Pv,{ctx:e},"background"),!$&&
xn?a(Vv,{ctx:e,onClose:o(()=>Tt(!1),"onClose"),studio:{games:to,read:rn,ready:Mt,scope:nn,status:K.data,statusKey:N,steps:k,updateSetup:l,deviceSoftware:Ze,reset:Un}},yn):null,Wu?a(zp,{step:Wu,profile:K.
data?.profile,signIn:Io},"repair"):null,h1,$?null:qu,!$&&Xc&&Jr&&na&&F.BelowPlayer?a(F.BelowPlayer,{shell:Vc,canMovePlayer:bn},"side"):null,!$&&zu?$u:null,Xc?null:a(lg,{ctx:e},"foot")]},"pad")]})})}o(
zC,"StudioContents");var Mte={id:U,name:"hermretro",register(e){rf(e),sv(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(mv,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Qu,data:{
path:Go},render:o(()=>a(a1,{ctx:e}),"render")},{id:"nav",area:Zu,order:60,data:{codicon:"game",label:"HermRetro",path:Go}},{id:"open",area:Yu,data:{id:`${U}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>I.navigate(Go),"run")}}])}};export{Mte as default};
