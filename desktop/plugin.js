/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 f0f465f6623842670cff82077a6a0ad6996696a03b3dc822ee12f6cb26963210
 * body: sha256 66d942f7695e549c9df495ee6704f658ce1295194e53fdec7c376e7ea9e44a1c
 */
var _1=Object.defineProperty;var o=(e,t)=>_1(e,"name",{value:t,configurable:!0});import{atom as de,Button as z,Codicon as L,CopyButton as Ji,Dialog as Mt,DialogContent as Pt,DialogFooter as Tt,DialogHeader as gt,DialogTitle as bt,host as D,Input as Xi,ListRow as Lu,MessageTextContent as _s,
PALETTE_AREA as ju,randomUuid as $r,ROUTES_AREA as Uu,SandboxedFrame as zu,ScrollArea as Wu,SegmentedControl as qu,SIDEBAR_NAV_AREA as $u,Tip as xt,useQuery as ye,useQueryClient as _e,useTheme as Hu,useValue as Z}from"@hermes/plugin-sdk";
import{createContext as _t,createElement as AB,memo as ar,useCallback as Ke,useContext as Oe,useEffect as I,useId as Zi,useLayoutEffect as le,useMemo as ae,useRef as G,useState as C,useSyncExternalStore as Yu}from"react";
import{Fragment as ea,jsx as a,jsxs as f}from"react/jsx-runtime";function I1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(I1,"createEv\
ents");var Is=I1(),Eo=o((e,t)=>Is.on(e,t),"on"),Rn=o((e,t)=>Is.emit(e,t),"emit");function dn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(dn,"createRegistration");var q="hermretro",Ko="/hermretro",wt="demo",ta={id:wt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ke="hermretro",Qu=`hermes plugins enable ${q}`,No=`/settings?tab=plugins&agent=${q}&profi\
le=${ke}`,na="/settings?tab=providers",Co=`/capabilities?tab=plugins&plugin=${q}`,ue="HermRetro";var pe=Object.freeze({asset:`plugin.${q}.asset`,asset_info:`plugin.${q}.asset_info`,asset_restore:`plugin.${q}.asset_restore`,assets:`plugin.${q}.assets`,benchmark:`plugin.${q}.benchmark`,benchmark_batch_delete:`\
plugin.${q}.benchmark_batch_delete`,benchmark_compare:`plugin.${q}.benchmark_compare`,benchmark_cover:`plugin.${q}.benchmark_cover`,benchmark_export:`plugin.${q}.benchmark_export`,benchmark_keep:`plug\
in.${q}.benchmark_keep`,benchmark_lineup_delete:`plugin.${q}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${q}.benchmark_lineup_save`,benchmark_play:`plugin.${q}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${q}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${q}.benchmark_prompt_save`,benchmark_rate:`plugin.${q}.benchmark_rate`,benchmark_run:`plugin.${q}.benchmark_run`,benchmark_run_start:`\
plugin.${q}.benchmark_run_start`,benchmark_run_stop:`plugin.${q}.benchmark_run_stop`,benchmark_runs:`plugin.${q}.benchmark_runs`,benchmark_setup_save:`plugin.${q}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${q}.benchmark_timeline`,benchmark_transcript:`plugin.${q}.benchmark_transcript`,build:`plugin.${q}.build`,build_restore:`plugin.${q}.build_restore`,builds:`plugin.${q}.builds`,capture_image:`p\
lugin.${q}.capture_image`,captures:`plugin.${q}.captures`,device_install:`plugin.${q}.device_install`,doctor:`plugin.${q}.doctor`,first_run:`plugin.${q}.first_run`,game_build_status:`plugin.${q}.game_\
build_status`,game_delete:`plugin.${q}.game_delete`,game_go_back:`plugin.${q}.game_go_back`,game_image:`plugin.${q}.game_image`,game_inspect:`plugin.${q}.game_inspect`,game_install:`plugin.${q}.game_i\
nstall`,game_jobs:`plugin.${q}.game_jobs`,game_thumb:`plugin.${q}.game_thumb`,game_update:`plugin.${q}.game_update`,game_updates:`plugin.${q}.game_updates`,games:`plugin.${q}.games`,install:`plugin.${q}\
.install`,page_art:`plugin.${q}.page_art`,player:`plugin.${q}.player`,plugin_setting:`plugin.${q}.plugin_setting`,presentations:`plugin.${q}.presentations`,releases:`plugin.${q}.releases`,remove_tools:`\
plugin.${q}.remove_tools`,reset:`plugin.${q}.reset`,reset_plan:`plugin.${q}.reset_plan`,skins_folder:`plugin.${q}.skins_folder`,status:`plugin.${q}.status`,studio_claude_sign_in:`plugin.${q}.studio_cl\
aude_sign_in`,studio_profile:`plugin.${q}.studio_profile`}),Vu=pe.asset,Ju=pe.asset_info,Xu=pe.asset_restore,Zu=pe.assets,em=pe.benchmark,tm=pe.benchmark_batch_delete,nm=pe.benchmark_compare,rm=pe.benchmark_cover,
om=pe.benchmark_export,sm=pe.benchmark_keep,im=pe.benchmark_lineup_delete,am=pe.benchmark_lineup_save,lm=pe.benchmark_play,cm=pe.benchmark_prompt_delete,dm=pe.benchmark_prompt_save,pm=pe.benchmark_rate,
um=pe.benchmark_run,ra=pe.benchmark_run_start,mm=pe.benchmark_run_stop,fm=pe.benchmark_runs,hm=pe.benchmark_setup_save,gm=pe.benchmark_timeline,Yc=pe.benchmark_transcript,bm=pe.build,xm=pe.build_restore,
ym=pe.builds,wm=pe.capture_image,vm=pe.captures,Am=pe.device_install,Ds=pe.doctor,Mn=pe.first_run,km=pe.game_build_status,Os=pe.game_delete,Sm=pe.game_go_back,Em=pe.game_image,Km=pe.game_inspect,Nm=pe.
game_install,Cm=pe.game_jobs,Bm=pe.game_thumb,Qc=pe.game_update,Rm=pe.game_updates,Mm=pe.games,Pn=pe.install,Pm=pe.page_art,Tn=pe.player,Tm=pe.plugin_setting,oa=pe.presentations,_m=pe.releases,Gs=pe.remove_tools,
Im=pe.reset,Vc=pe.reset_plan,Dm=pe.skins_folder,vt=pe.status,Om=pe.studio_claude_sign_in,sa=pe.studio_profile;var D1=dn(),Hr,O1=0,ia,It=de(0),aa=de(0),Bo=new Map,_n=new Map;function Gm(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Gm,"newDiscovery");function Ro(){try{
return D.state.profile?.get?.()??null}catch{return null}}o(Ro,"activeProfile");var lr=o(()=>D.activeConnectionId?.()??D.state.connectionId?.get()??null,"ambientConnection");function Ie(){let e=lr(),t=Ro();
if(Hr?.connectionId!==e||Hr?.profile!==t){let n=Hr,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?Bo.set(n.key,s):Bo.delete(n.key)}Hr=
{connectionId:e,profile:t,key:r,id:++O1,stamp:Symbol(),discovery:Gm(Bo.get(r))},n&&ia?.(n)}return Hr}o(Ie,"routingVisit");var da={get:Ie,listen(e){let t=D.state.connectionId?.listen?.(e),n=D.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Fm(e,t){ia=t;let n=D1(e,()=>{let r=Hr;Hr=void 0,ia=void 0,Bo.clear();for(let{pending:s}of _n.values())for(let i of s)i();_n.clear(),r&&t(r)});n.add(D.state.
connectionId?.listen?.(Ie)),n.add(D.state.profile?.listen?.(Ie))}o(Fm,"watchRouting");var ct=o(()=>Ie().discovery,"currentRouting");function Lm({owner:e=Ie(),rescan:t=!1}={}){if(e!==Ie())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Gm(null,t?0:r,n),ia?.(e),e.discovery}o(Lm,"forgetRoute");var Jc=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),la=o((e,t)=>Jc(t?.connectionId??
e.connectionId,Qe(t)??e.profile),"targetRouteKey"),ca=o((e,t)=>(_n.get(e)?.deletedAt??0)>t,"deletedAfter"),un=o((e,t,n=0)=>!ca(la(e,t),n),"routeStillPresent");async function Xc(e,t,n={},r,s=It.get()){
let i=la(e,t),l=o(()=>!ca(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=_n.get(i)??{deletedAt:0,pending:new Set};_n.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h=t?D.requestProfile(t,vt,n,r):D.request(vt,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&_n.get(i)===c&&_n.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(Xc,"readRouteStatus");function jm(e,t){let n=Ie(),r=Jc(t?.connectionId??e.connectionId,Qe(t)??ke),s=_n.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=It.
get()+1,_n.set(r,s);let i=o((c,d)=>c?.route&&Jc(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Bo)i(d)&&Bo.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();It.set(s.deletedAt)}o(jm,"forgetDeletedStudio");var pn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Um(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,aa.set(aa.get()+1))}o(Um,"setAmbientStudio");function dt(){
let{selection:e,ambientStudio:t}=ct();return e?.profile===ke?e:t||Ro()===ke?{route:null,profile:null}:null}o(dt,"studioTarget");var zm=3e4;function Qe(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(Qe,"routeProfile");async function G1(e,t){if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return[];let n=await D.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(Qe(s)===ke)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(G1,"profileRoutes");async function*Wm(e,t,n){let r=It.get(),s=new Set;
for(;t();){let i=It.get(),l=await G1(e,t),c=n?l.filter(d=>Qe(d)===ke):l.filter(d=>(d?.profile??Qe(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=la(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await Xc(e,d,{},void 0,r),m=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&m&&(yield{data:u,route:d,profile:Qe(
d),stillPresent:h,revision:r})}catch{}if(n&&!ca(p,r))return}}if(!c.some(d=>ca(la(e,d),i)))return}}o(Wm,"probeRoutes");async function Zc(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=Zc(e),"resume")}}o(Zc,"nextCandidate");function qm(e,t){return Zc(Wm(e,t,!1))}o(qm,"findRoute");function $m(e,t){return Zc(Wm(e,t,!0))}o($m,"readStudioRoute");var ma=_t(()=>!0);function ce(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ce,"describeRequestError");var Hm=de(
null);function Qm(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Ro(),connectionId:lr()}}o(Qm,"backendTarget");async function ed(e,t,n,r,s=null,i=null){let l=Qm(
s,i);return t===vt?{...await Xc(e,s,n,r),profile:i,target:l}:{data:s?await D.requestProfile(s,t,n,r):await D.request(t,n,r),profile:i,target:l}}o(ed,"requestBackend");function Dt(e,t={},n){let r=Ie(),
s=r.discovery;return Vm(r,s,()=>ct()===s,e,t,n)}o(Dt,"callBackend");function Ym(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Ym,"keepFallbackProbe");async function F1(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<zm)return;t.scannedAt=Date.now(),Ym(t,qm(e,()=>ct()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
Ym(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(F1,"discoverFallback");async function Vm(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
ke)try{return await ed(e,r,s,i,l.route,l.profile)}catch(d){if(!ce(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await ed(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===vt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ce(d).notLoaded||!n()||!t.selection?.route&&(await F1(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await ed(e,r,s,i,p.route,p.profile)}catch(u){throw ce(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Vm,"callDiscoveredBackend");async function L1(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Vm(e,t,n,vt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==ke){
let p=t.adoption??={first:$m(e,()=>ct()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==ke&&(t.scan=null,t.selection={route:u.route,profile:ke}),t.selection.route===u.route))return{data:{...u.data,via_profile:ke,doctorTarget:Qm(u.
route,ke)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(L1,"fetchStatus");var mn=[q,"status"],
Yr=[q,"doctor"],j1=dn(),pa;function td(e,t){return!t?.doctorTarget||un(e,t.doctorTarget.route,t.routeRevision)}o(td,"statusTargetPresent");function nd(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(nd,"statusMatchesSelectio\
n");function Jm(e){Fm(e,n=>{pa?.cancelQueries({queryKey:mn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),j1(e,()=>{pa=void 0}).add(It.listen(()=>{pa?.invalidateQueries(
{queryKey:mn,predicate:o(({queryKey:n,state:r})=>!td({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Jm,"startBackend");function ua({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(ua,"cancelQuery");async function U1(e,t,n){let r=Ie();if(r.profile!==t||r.connectionId!==n)return ua(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>ct()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await L1(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(U1,"fetchStatusForQuery");async function Fs(e,t,n){
if(!t())return ua(e),null;try{let r=await n();return t()?r:null}finally{t()||ua(e)}}o(Fs,"fetchWhileCurrent");async function z1(e,t){if(e?.route)return D.requestProfile(e.route,Ds,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Fs(t,()=>e.profile===Ro()&&e.connectionId===lr(),()=>D.request(Ds,{},6e4))}o(z1,"fetchDoctor");function rd(e,t=Ro()){let n=e?.doctorTarget;return{queryKey:[
...Yr,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>z1(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(rd,"doctorQueryOptions");function W1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:mn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(W1,"lastStatu\
s");function Xm({fast:e,pollDoctor:t,enabled:n=!0}){let r=_e();I(()=>{pa=r},[r]);let s=Z(D.state.gateway);Z(D.state.connectionId??Hm),Z(D.state.profile??Hm),Z(It);let i=Ie(),{connectionId:l,profile:c}=i,
d=Z(D.state.focusedSessionId),p=s==="open",u=o(()=>i===Ie(),"isCurrentGateway"),h=[...mn,d??null,c,l],m=ye({queryKey:h,queryFn:o(S=>U1(S,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,
placeholderData:o(()=>W1(r,c,l),"placeholderData"),retry:!1}),g=m.data,b=!!g?.ok,y=g?.doctorTarget,x=o(()=>u()&&n&&p&&b&&!m.isError&&td(i,g)&&(!y||nd(i,y)&&(g.routeVisit===i.stamp||!!y.route)),"canOpe\
nPlayer"),E=!!(y&&td(i,g)&&(y.route||y.connectionId===l&&y.profile===c)),w=ye({...rd(m.data,c),enabled:n&&p&&b&&!m.isError&&E,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),A="\
checking";return p?m.isError?A=ce(m.error).notLoaded?"unavailable":"failed":m.data&&!m.data.ok?A="error":b&&(A="ok"):A="offline",{backend:A,canOpenPlayer:x,connected:p,doctor:w,gateway:s,isCurrentGateway:u,
status:m,statusKey:h}}o(Xm,"useBackend");async function pt(e,t={},n){let r=ct().selection?.route;return r?D.requestProfile(r,e,t,n):D.request(e,t,n)}o(pt,"callStudio");function fa(e,t){let n=Ie();return r=>n!==
Ie()||!t()?(ua(r),null):pt(Tn,{id:e},3e4)}o(fa,"studioPlayerRequest");async function od(e=pt,{catalog:t=!1}={}){let n=await e(Mm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(od,"readGamesShelf");async function Fe(e,t={},n,r){let s=dt();if(!s)throw new pn;return s.route?r?D.requestProfile(s.route,
e,t,n,r):D.requestProfile(s.route,e,t,n):D.request(e,t,n)}o(Fe,"callStudioOnly");function Xe(e,t){let{message:n,notLoaded:r}=ce(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Xe,"studioError");function He(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(He,"stored");function Se(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Se,"remember");var Ls=null;function Zm(e){return Ls=e,()=>{Ls===e&&(Ls=null)}}o(Zm,"lendGo");async function id(e,t){try{return await D.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(id,"insertText");
async function q1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await id(t,n))return!0}return!1}o(q1,"insertWhenMount\
ed");function ha(e,t){return{target:{profile:e?ke:null,chatRoute:e},canUseBackend:t}}o(ha,"studioChat");var sd=o(()=>D.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function ad(e,t,{
fresh:n=!1,target:r=dt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);D.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await id(null,t)){sd();return}if(!s())return;
let c=D.state.focusedSessionId.get();if(c&&await id(c,t)){sd();return}}if(!s())return;if(typeof D.newChat=="function")try{if(await(i?D.newChat(r.chatRoute??i):D.newChat()),await q1(e,"new",t,s)){sd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);D.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(ad,"sendPromptToChat");var At=o(e=>!!e&&e.id!==wt&&e.source!==!0,"chatless");function fn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
wt)return n?ad(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!At(t)){if(n&&Rn("games.chatPromptRequested",{game:t,prompt:n}),Ls){Ls("build",t.id);return}Se(e,"page","build")&&Se(e,"buildSelected",t.id),D.
navigate(Ko)}}}o(fn,"openGameChat");var ef=5e3,tf="modelCatalogs",$1=4,ld=new Map,cd=null,js=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),ga=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),dd=o((e,t)=>ga(e).find(n=>n?.slug===
t.slug),"rowOf");function nf(e){cd=e??null,ld.clear()}o(nf,"keepCatalogs");function rf(){let e=He(cd,tf);return Array.isArray(e)?e.filter(Array.isArray):[]}o(rf,"saved");var of=o(e=>ld.get(e)??{providers:rf().
find(([t])=>t===e)?.[1]},"settledOn");function sf(e,t){let n=js(e),r=js(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(sf,"keepListed");function H1(e,t){let n=of(e),r=ga(t).map(s=>s.total_models>js(s).length?sf(dd(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));ld.set(e,{providers:r}),Se(cd,tf,[...rf().filter(([s])=>s!==e).slice(1-$1),[e,r]])}o(H1,"settle");var Y1=o((e,t)=>ga(
t).length?{...t,providers:t.providers.map(n=>sf(dd(e,n),n))}:t,"keepModels"),Q1=o((e,t)=>ga(t).some(n=>js(dd(e,n)).some(r=>!js(n).includes(r))),"leavesOut");function ba(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:of(l),since:null},u=await r(),h=p.since!==null,m=h&&c-p.
since<ef;return h&&!m&&!Q1(p.first,u)?(s?.promise===i&&H1(l,u),{answer:u,source:l,since:null}):{answer:Y1(p.answer,u),source:l,since:m?p.since:Date.now(),first:m?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?ef:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(ba,"catalogRead");var Lt=de(null),xa=new Set,Us=new Map;function ya(e,t=()=>{}){let n=[...xa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(ya,"afterSaves");var jt=o((e,t=()=>{})=>{if(Lt.get()!==e&&!Us.has(e)){let n=o(s=>()=>{Us.delete(e),s()},
"settled"),r=ya(n(()=>Lt.set(e)),n(t));r&&Us.set(e,r)}},"claimLive"),hn=o(e=>{Us.get(e)?.(),Us.delete(e),Lt.get()===e&&Lt.set(null)},"releaseLive"),Mo=o((e,t)=>Lt.get()===e?ya(t):t(),"leaveLive");var Po=de({});function af({gameId:e,...t}){Po.set({...Po.get(),[e]:t})}o(af,"notePresented");function lf(e=null,t=void 0){let n=de(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Fe(
oa,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(ce(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Po.get(),since:n,
capture:s,startedChat:e}}o(lf,"selectionState");async function pd(e,t){let n=lf(e,t);return await n.capture(),n}o(pd,"playerSelection");function cf(){let e=de(lf()),t=de(null),n=null,r=o(i=>Mo(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?pd():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(cf,"createBuildPlayerVisit");var df=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var pf=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var uf=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var mf=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var ud={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},V="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",je="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var ff="96px",hf=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${ff}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${ff}) +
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
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;function wa(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(wa,"backgroundOf");var V1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,J1=/^#[0-9a-f]{6}$/i;var cr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),zs=o(e=>typeof e=="string"&&e.length<=4e6&&V1.test(e)?e:"","cleanImage"),gf=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&J1.test(t)):null,"cleanColors");function bf(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[cr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:cr(
n,600)]))}o(bf,"cleanMetadata");function X1(e,t){let n=gf(e?.colors),r=gf(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:cr(e?.id,200),name:cr(e?.name,120),role:cr(e?.role,40),
metadata:bf(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:zs(e?.image)}}o(X1,"cleanMark");var md=o(e=>Array.isArray(e)?e.slice(0,20).map(X1).filter(t=>t.id):[],"cleanMarks");function xf(e){
return{target:{name:cr(e?.target?.name,120),role:cr(e?.target?.role,40),metadata:bf(e?.target?.metadata)},note:cr(e?.note,2e3),image:zs(e?.image)}}o(xf,"cleanNote");var yf={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},wf={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},vf=o(e=>Object.hasOwn(wf,e)?wf[e]:e.length===1?e.toUpperCase():e,"cap"),Z1=new Set(["shift","control","alt","meta","tab","escape"]);function fd(e){
let t=new Map;for(let[r,s]of Object.entries(yf)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!Z1.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(yf).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(vf(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(fd,"bindingsFor");var Af=fd(),Ws=Af.buttons;function kf(e,t=Af){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?vf(n):null}
o(kf,"gameKey");var ot=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),kt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),S2=Object.freeze(["full","screen","device"]),E2=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Qr=160,To=144,Sf=850/1440,Ef=.621177;var tA="input, textarea, select, [contenteditable]",nA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",rA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Kf=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),oA=2500;function sA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:wa(e.parentElement,getComputedStyle).css,ink:t.color}}o(sA,"appColours");function iA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(iA,"themeCss");function hd(e,t){let n=e.target;return!kf(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(tA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(nA):!e.key.startsWith("Arrow")||!n?.closest?.(rA)}o(hd,"forwardsGameKey");function dr({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=C(!1),[
d,p]=C(Kf),[u,h]=C([]),m=G(new Map),g=G(0),b=G({}),y=G(),x=G(!s),E=G(!1),w=G(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let A=Ke(B=>{try{t.current?.contentWindow?.postMessage(B,"*")}catch{}},
[]),S=Ke((B,O={})=>A({cs:"cmd",...O,type:B}),[]),v=Ke(()=>S(b.current.visible?ot.RELEASE:ot.HOLD),[]),N=G(""),M=Ke(B=>{let O=t.current?iA(sA(t.current)):"";O&&!(B&&O===N.current)&&(N.current=O,S(ot.THEME,
{css:O}))},[]),R=Ke(()=>{for(let{key:B,code:O}of w.current.values())S(ot.KEY,{key:B,code:O,down:!1});w.current.clear()},[]),K=Ke(()=>{y.current=void 0,p(Kf),h([]),w.current.clear(),E.current=!1;for(let B of m.
current.values())B();m.current.clear()},[]);I(K,[i,K]),I(()=>{if(!s)return;let B=o(O=>{x.current=!!(s.current&&O.target&&s.current.contains(O.target)),x.current||R()},"arm");return window.addEventListener(
"pointerdown",B,!0),window.addEventListener("focusin",B,!0),()=>{window.removeEventListener("pointerdown",B,!0),window.removeEventListener("focusin",B,!0)}},[]);let k=Ke((B,O,F=oA)=>new Promise(U=>{let W=++g.
current;m.current.set(W,(H=O)=>U(H)),S(B,{id:W}),e.setTimeout(()=>{m.current.has(W)&&(m.current.delete(W),U(O))},F)}),[]);I(()=>{let B=o((U,W)=>{let H=m.current.get(U);H&&(m.current.delete(U),H(W))},"\
answer"),O={[kt.LISTENING]:U=>{K(),E.current=U.saves===!0,v(),M(!1)},[kt.FOCUS]:U=>c(!!U.value),[kt.SNAP]:U=>B(U.id,zs(U.url)),[kt.STATE]:U=>{M(!1),y.current=fd(U.controls),p({key:b.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!U.paused,muted:!!U.muted,annotating:!!U.annotating,recording:!!U.recording})},[kt.MARKS]:U=>h(md(U.marks)),[kt.TAKEN]:U=>B(U.id,{image:zs(U.image),marks:md(U.marks)}),
[kt.FLUSHED]:U=>B(U.id,U.kept===!0),[kt.NOTE]:U=>{b.current.onAnnotate?.(xf(U))},[kt.LOG]:U=>U.level==="error"&&console.warn("[Chromatic player]",String(U.text??"").slice(0,500))},F=o(U=>{let W=t.current,
H=U.data;W&&U.source===W.contentWindow&&H&&typeof H=="object"&&O[H.cs]?.(H)},"onMessage");return window.addEventListener("message",F),()=>window.removeEventListener("message",F)},[]),I(()=>{if(!n)return;
let B=o(O=>{let F=O.type==="keydown",U=O.code||O.key,W=w.current.get(U);if(!F&&W){w.current.delete(U),S(ot.KEY,{...W,down:!1});return}!t.current||!x.current||!hd(O,y.current)||(O.preventDefault(),O.repeat||
(F&&w.current.set(U,{key:O.key,code:O.code}),S(ot.KEY,{key:O.key,code:O.code,down:F})))},"forward");return window.addEventListener("keydown",B),window.addEventListener("keyup",B),window.addEventListener(
"blur",R),()=>{window.removeEventListener("keydown",B),window.removeEventListener("keyup",B),window.removeEventListener("blur",R),R()}},[n]),I(()=>{if(typeof MutationObserver!="function")return;let B=new MutationObserver(
()=>M(!0));return B.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>B.disconnect()},[]),I(v,[n,i]),I(()=>{let B=o(()=>E.current?
{kept:k(ot.FLUSH,!1),resume:o(()=>S(ot.RESUME),"resume")}:null,"save");return xa.add(B),()=>xa.delete(B)},[]);let _=Ke(B=>S(ot.PRESS,{action:B}),[]),P=Ke(()=>k(ot.SNAP,""),[]),T=Ke(()=>k(ot.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:_},marks:u,snap:P,send:S,press:_,takeMarks:T}}o(dr,"usePlayerBridge");var _o=[],gd=new Set,Nf=o(()=>{for(let e of gd)e()},"changed");function bd(){return _o.length?_o[_o.length-1].id:null}o(bd,"wantedBackground");function Cf(e){return gd.add(e),()=>gd.delete(e)}o(Cf,"on\
BackgroundChange");function Io({id:e}){return le(()=>{let t={id:e};return _o.push(t),Nf(),()=>{_o.splice(_o.indexOf(t),1),Nf()}},[e]),null}o(Io,"Background");var Bf="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function We({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Bf,pathLength:100}),a("path",{className:"run",d:Bf,pathLength:100})]}),a("span",{children:e})]})}
o(We,"Working");var Ut=_t(null),kd=_t(!1),In=new Map,gn=new Map,Aa=new Set,pr=new Set,wd=de(0),Rf=200,xd=32*1024*1024,aA=15e3,qs={state:"loading"},Mf={state:"none"},va=0,yd=0,vd=!1,Pf=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Ad=o(e=>In.get(e)??gn.get(e),"findAsset"),Tf=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>aA,"expired");function Sd(e){let t=gn.get(e);t&&(va-=t.bytes,gn.delete(e),Aa.delete(e))}o(Sd,"dropCac\
hedAsset");function lA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=gn.size<Rf&&va+r<=xd;if(!(r>xd||!e.listeners.size&&!s))for(e.bytes=r,gn.set(e.
key,e),e.listeners.size||Aa.add(e.key),va+=r;gn.size>Rf||va>xd;)Sd(Aa.values().next().value??gn.keys().next().value)}o(lA,"keepCachedAsset");async function cA(e){let{path:t,version:n,root:r}=e,s=Mf;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Fe(Vu,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(In.get(e.key)===e&&!(!e.listeners.size&&(In.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),lA(e);for(let i of e.listeners)i(s)}}o(cA,"loadAsset");
function dA(){for(vd=!1;yd<4&&pr.size;){let e=pr.values().next().value;if(pr.delete(e),!e.listeners.size){In.delete(e.key);continue}yd+=1,cA(e).finally(()=>{yd-=1,_f()})}}o(dA,"pumpAssets");function _f(){
!vd&&pr.size&&(vd=!0,queueMicrotask(dA))}o(_f,"scheduleAssetPump");function Ed(e,t,n,r){let s=Pf(e,t,n),i=Ad(s),l=Tf(i);if(i?l?(Sd(s),i.result=qs,i.failedAt=0,pr.add(i)):gn.delete(s)&&(gn.set(s,i),Aa.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:qs,failedAt:0},pr.add(i)),In.set(s,i),i.listeners.add(r),_f(),l)for(let c of i.listeners)c(i.result);else i.result!==qs&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||In.get(s)!==i||(pr.delete(i)||i.result!==qs)&&In.delete(s)})}}o(Ed,"subscribeAsset");function ka(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of gn)n(s)&&Sd(r);for(let[r,s]of In)n(s)&&(In.delete(r),pr.delete(s));wd.set(wd.get()+1)}o(ka,"forgetAsset");
function Kd(){return Z(wd)}o(Kd,"usePutBack");function St(e,t){let n=Kd(),r=Oe(Ut),s=Oe(kd),i=e?Pf(e,t,r):null,l=i&&!s?Tf(Ad(i)):!1,c=Ke(d=>e&&!s?Ed(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Yu(c,()=>i?Ad(
i)?.result??qs:Mf)}o(St,"useAsset");function ur(e,t){let n=Oe(Ut),r=St(e,t),{state:s,asset:i}=r,l=G(null);le(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(ur,"useAssetPreview");var Nd=de(!1);function Et(){return!!Nd.get()}o(Et,"isUpdating");function Sa(){return!!Z(Nd)}o(Sa,"useUpdating");function Yt(e){Nd.set(!!e)}o(Yt,"setUpdating");var Qt="hermretro is updating. You can st\
art again in a moment.";var mr=o(e=>e.key??e.path,"attachmentKey");function Cd(e,t){let n=new Set(e.map(mr));return[...e,...t.filter(r=>!n.has(mr(r)))]}o(Cd,"mergeAttachments");var If=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var Ea=new Set(["openai-codex","openai-api"]),Vr=o((e,t)=>Ea.has(e)&&t?.fast===!0,"hasFastMode"),$s=o((e,t)=>({model:t.model,provider:t.provider,...e&&!Vr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var Hs="chromatic_present_game",Jr="chromatic_rom_build",Df=new Set([Jr,"chromatic_web_preview"]),Ka="chromatic_build_report",fr="delegate_task";var Na=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Rd="async_delegation_complete",pA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var qe=o(e=>typeof e=="string"?e:"","text"),Vt=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Dn=o((e,t=220)=>{let n=qe(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Ys(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Ys,"helperStatus");var Gf=o(e=>e.status!=="working","settled");function uA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(uA,"withTail");
function mA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(mA,"activityOf");function Ff(e={},t,n=Date.now()){let r=t.payload??{},s=qe(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Gf(i))return e;let c=t.type==="subagent.complete",d=c?Ys(qe(r.status),!0):
"working",p=t.type==="subagent.tool"&&qe(r.tool_name)?{name:r.tool_name,text:Dn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Dn(r.text)?{text:Dn(r.
text)}:null,h=Vt(r.duration_seconds),m={id:s,parentId:qe(r.parent_id)||i?.parentId||null,depth:Vt(r.depth)??i?.depth??1,goal:qe(r.goal)||i?.goal||"",model:qe(r.model)||i?.model||null,delegationId:qe(r.
delegation_id)||i?.delegationId||null,childSession:qe(r.child_session_id)||i?.childSession||null,taskIndex:Vt(r.task_index)??i?.taskIndex??0,taskCount:Vt(r.task_count)??i?.taskCount??1,status:d,activity:mA(
i?.activity??null,t.type,p,u),tail:p?uA(i?.tail??[],p):i?.tail??[],summary:c&&Dn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:m},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}o(Ff,"reduceHelpers");function Lf(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=qe(s?.subagent_id),l=r[i];
if(!i||l&&Gf(l))continue;let c=Ys(qe(s.status)),d=Vt(s.started_at),p=qe(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:qe(s.parent_id)||l?.parentId||null,depth:Vt(s.depth)??l?.depth??1,goal:qe(s.goal)||l?.goal||"",model:qe(s.model)||l?.model||null,delegationId:qe(s.delegation_id)||l?.delegationId||null,childSession:qe(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Lf,"rosterHelpers");function Of(e,t){return{
index:Vt(e.task_index)??t,status:Ys(qe(e.status)||(e.error?"failed":"completed"),!0),summary:Dn(e.summary||e.error,400)||null,duration:Vt(e.duration_seconds),subagentId:qe(e.subagent_id)||null,model:qe(
e.model)||null}}o(Of,"outcomeOf");var Bd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function jf(e){if(!e||typeof e!="object")return null;let t=Bd(e.results),n=qe(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Dn(d,400)):[],s=Bd(e.refused).map(Of),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>qe(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:Bd(e.units).
map(d=>({delegationId:qe(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>Vt(p)!=null):[]})),results:t.map(Of)}}o(jf,"delegationOf");var fA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},hA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,gA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function bA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(bA,"metadataOf");function xA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(gA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Ys(l[2],!0),summary:Dn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Ys(t,!0),summary:Dn(
r,400)||null,duration:s?Number(s):null}]:[]}o(xA,"noticeTasks");function Ca(e){return e?.display_kind?e.display_kind===Rd:pA.test(qe(e?.text??e?.content))}o(Ca,"isHelperNotice");function Ba(e,t=qe(e?.
text)||qe(e?.content)){let n=bA(e),r=qe(e?.display_text)||qe(n.display_text),s=hA.exec(r.trim()),i=xA(t),l=Vt(n.task_count)??(i.length||1),d=(Vt(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?fA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:qe(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Dn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Ba,"helperNotice");function Ra(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Ra,"noticesOf");function Ma(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Ma,"noticedTask");var yA=new Set(["added","changed","removed"]),wA=new Set(["passed","failed","not run","blocked","needs review"]),vA=100,AA=9,kA=160,zt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Do=o((e,t,n)=>Array.isArray(e)?e.map(r=>zt(r,n)).filter(Boolean).slice(0,t):[],"lines");function Md(e,t,n=null){let r=zt(e,kA);return r?{reason:r,notVerified:Do(t,8,300),notCurrent:zt(n,300)}:null}
o(Md,"normalizeUnfinished");function Pd(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(Pd,"mergeUnfinished");function Td(e){if(!e||typeof e!="object")return null;let t=zt(e.title,60),n=zt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:zt(s?.id,AA),text:zt(s?.text,100),result:wA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,vA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:yA.has(s?.kind)?s.kind:"changed",text:zt(s?.text,140),asset:zt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:zt(s?.
check,80),question:zt(s?.question,140),works:zt(s?.works,32),issues:Do(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:Do(e.tested,6,100),untested:Do(e.untested,6,100),
checks:r,difficulty:zt(e.difficulty,240),notes:Do(e.notes,3,200),suggestions:Do(e.suggestions,4,60),unfinished:Md(e.unfinished,e.notVerified)}}o(Td,"normalizeReport");var Qs=o(e=>`${e.id} · ${e.text}`,
"checkLine");function Uf(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Qs)],failed:t.filter(r=>r.result==="failed").map(
Qs),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Qs(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Uf,"reportLines");var Oo=o((e,t)=>String(e??"")===Ka?Td(t):null,"rep\
ortOf");function bn(e){if(e&&typeof e=="object")return e._multimodal?bn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(bn,"toolResultObject");function Wf(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Wf,"toolBuildRef");function qf(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(qf,"jsonValue");function zf(e){let t=qf(e);return t&&typeof t=="object"?t:null}o(zf,"callArgs");function Jt(e,t,n){let r=zf(n);if(t==="to\
ol_call"){let s=qf(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:zf(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(Jt,"unwrapCalls");function Pa(e){let t=bn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Pa,"toolFailed");function SA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(SA,
"engineError");var EA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],KA=16;function Xr(e){
if(!e||typeof e!="object")return null;let t={};for(let n of EA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,KA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(Xr,"stepArgs");function Ta(e,t,n=!0){let r=bn(t),s=n&&e===Jr?Wf(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Ka&&i.ok===!0?Td(i.report):null,
u=String(e??"")===Hs&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===fr?jf(i):null;return{error:(c(i.error)??SA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?Md(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}o(Ta,"stepInfo");function On(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(On,"withInfo");var _a=de(null),_d=o(()=>_a.get(),"buildShowing"),hr=de({});function Fo(e,t){let n=hr.get();hr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(Fo,"injectBuildDraft");var Ce=de({}),Ia=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),gr=de(new Set),Wt=new Map,Vs=o(e=>Wt.has(e),"isBuildSession"),Go=new Map,$f=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...Na],Lo=de(null),Da=o((e,{key:t,id:n,origin:r})=>Lo.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Oa=o(()=>Lo.set(null),
"closeHelperPanel"),Hf=o(()=>typeof $r=="function"?$r():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Id(){let e=dt()?.route;if(!e||
typeof D.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??lr(),Qe(e)??"default"]),n=Go.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>D.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{Go.get(t)===r&&Go.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",ce(s).message)});Go.set(t,r),await r}o(Id,"retainChatRoute");function Ga(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(Ga,"detachedChat");function Yf(){for(let n of Go.values())n.then(r=>r?.()).catch(
()=>{});Go.clear(),Wt.clear();let e=Ce.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=Ga(s);Ce.set(n)}}o(Yf,"releaseBuildChats");async function Je(e,t={},n){
let r=dt();if(!r)throw new pn;let{route:s}=r;return s?D.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):D.request(e,t,n)}o(Je,"chatRequest");function Qf(e=[]){let t=new Set(e);for(let[n,r]of Wt)t.
has(r)&&Wt.delete(n);for(let n of t)Ce.get()[n]&&Be(n,r=>({...Ga(r),busy:!1,missing:!0,deleted:!0}))}o(Qf,"forgetDeletedChats");function Be(e,t){let n=Ce.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ce.set({...n,[e]:s})}o(Be,"patchChat");var Vf=new Map;async function Fa(e,t){let n=Ce.get()[e];return n?.runtime?(Be(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Gn(e)):{ok:!1}}o(Fa,"pickBuildModel");async function Gn(e,{
confirmed:t=!1}={}){let n=Ce.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Be(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await Je("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Be(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Be(e,c=>On(c,{model:r.model,provider:r.provider}))}r.effort&&(await Je("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),Be(e,l=>On(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await Je("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),Be(e,l=>On(l,{fast:s}))),Be(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Ce.get()[e];return i?.heldPick&&!i.busy&&Gn(e),{ok:!0}}catch(s){
let{message:i}=ce(s);return Vf.set(e,Date.now()),Be(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),D.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(Gn,"applyB\
uildPick");async function Jf(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ce.get()[e];if((Vf.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await Gn(e)}return{ok:!0}}o(Jf,"settleBuildPick");function Xf(e){Be(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Xf,"cancelBuildPick");var NA=200;function CA(e){let t=Ra(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===fr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Ma(t,
s,i)))}))}o(CA,"helpersMayRun");async function Zf(e){let t=Ce.get()[e];if(!(!t?.runtime||!CA(t.items??[])))try{let n=await Je("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Be(e,
r=>({...r,helpers:Lf(r.helpers,n.subagents)}))}catch{}}o(Zf,"refreshHelpers");async function La(e,t){let n=Ce.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>Je("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ce(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&D.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(La,"stopHelpers");async function eh(e,t,n=null){let r=Ce.get()[e]?.runtime;return r?Je("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:NA,...n?{cursor:n}:{}}):
null}o(eh,"readHelperTranscript");var BA=new Set(["signature","projection","data","type"]);function Dd(e,t){if(Array.isArray(e))e.forEach(n=>Dd(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))BA.has(n)||Dd(r,t)}}o(Dd,"nestedReasoning");function RA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),Dd(s,r);return n.join(`

`)}o(RA,"detailsText");function th(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(th,"displayRows");function nh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??RA(n?.reasoning_details)}o(nh,"storedThough\
t");function Od(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(Od,"settledThoughts");function rh(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(rh,"thoughtBeforeWords");function MA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(MA,"messageText");function PA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(PA,"matchingStep");function Fn(e,t=!1,n=null,r=!1,s=!1){let i=[],l=th(n),c=new Map,d=!1,p=null,u=0,h=0,m=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(E=>E.kind==="user"&&!E.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=o((x,E,w,A,S)=>{let v={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:Xr(x.args),report:Oo(x.name,x.args),state:x.name===Jr?"unknown":"done",startedAt:E},N=i[i.length-1];return r&&Object.assign(v,{sent:x.args,call:`${A}:${w}`,member:S}),N?.kind==="to\
ols"?N.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let E=MA(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,A=w===null?null:w*1e3;if(x.role==="user"){if(!E.trim())continue;if(Ca({...x,text:E})){let v=Ba(x,E);b(),i.push({kind:"user",text:v.title,at:A,notice:v});continue}let S=x.display_kind===
"steer";S||b(),i.push({kind:"user",text:E,at:A,followup:S})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:A,took:A&&m?(A-m)/1e3:null});let S=nh(x,l);S&&i.push({kind:"thought",
open:!1,held:!0,text:S,at:A}),E.trim()&&i.push({kind:"assistant",open:!1,text:E,at:A});for(let v of Array.isArray(x.tool_calls)?x.tool_calls:[]){let N=v?.id??null,M=v?.function?.name??v?.name,R=g?.get(
N)??0,K=Jt(N,M,v?.function?.arguments??v?.args).map((k,_)=>y(k,A,N,R,_));g?.set(N,R+1),N&&c.set(N,{name:M,steps:K,finished:new Set})}}else if(x.role==="tool"){d=!0;let S=x.tool_call_id??null,v=x.name??
x.tool_name,N=c.get(S),M=Jt(S,v,x.args),R=E||x.content,K=bn(R),k=Pa({result:K}),_=M.length===1&&(!N||N.steps.length===1),P=N?.name==="tool_call"&&M.length===1&&["tool_call","tool"].includes(M[0].name),
T;P&&(_||k)?T=N.steps.filter(B=>!N.finished.has(B)):T=M.map((B,O)=>{let F=PA(N,B,O,M.length)??y(B,A,S,(g?.get(S)??0)-1);return F.args=F.args??Xr(B.args),r&&(F.sent=F.sent??B.args),F});for(let B of T)B.
finishedAt=A,A&&B.startedAt&&(B.duration=Math.max(0,(A-B.startedAt)/1e3)),_&&typeof S=="string"&&w!==null&&(B.resultCall={id:S,timestamp:w}),R&&(r&&(B.returned=R),B.info=Ta(B.name,R,_)??B.info,k?B.state=
"failed":B.state==="unknown"&&(B.info?.buildRef||K?.ok===!0||K?.structuredContent?.success===!0)&&(B.state="done")),N?.steps.includes(B)&&N.finished.add(B);N&&(P||N.finished.size===N.steps.length)&&c.
delete(S)}A&&(p=A),s&&(m=A)}if(t)for(let[x,{steps:E,finished:w}]of c)for(let A of E.filter(S=>!w.has(S)))Object.assign(A,{state:"running",callId:x,turn:null});else b();return i}o(Fn,"historyItems");async function ja(e,t){let n=await Fe(ym,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(ja,"requestBuildSnapshots");function Ua(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(Ua,"snapshotFor");var TA=400;async function oh(e){let t=(await Je("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(oh,"thoughtsShown");async function _A(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Jr&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await ja(t,e).catch(()=>!1);return new Set(
r.filter(i=>Ua(i,s)))}o(_A,"confirmedBuilds");function sh(e,t,n,r){return[r.some(s=>s.held)?oh(n).then(s=>({shown:s,confirmed:new Set})):null,_A(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(sh,"historyAnswers");function ih(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ce.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,TA);Promise.all(t).then(r)})}o(ih,"answersSo\
on");function ah(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:Od(r,t)}o(
ah,"answered");async function lh(e,t){if(!Ce.get()[e]?.items.some(r=>r.held))return;let n=await oh(t);n!==null&&Be(e,r=>({...r,items:Od(r.items,n)}))}o(lh,"settleThoughts");var jo=o(e=>e.items[e.items.length-1],"lastItem");function nt(e){let t=jo(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(nt,"sea\
lText");function ch(e,t,n,r){let s=jo(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...nt(e).items,{kind:t,open:!0,text:n,at:r}]}}o(ch,"appendTe\
xt");function Gd(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Gd,"updateTool");function Zr(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Zr,"touched");function IA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===fr&&r.state==="running"))return!0}return!1}o(IA,"waitsOnHelpers");function Js(e,t){return e.activity===t?e:{...e,activity:t}}o(Js,"withActi\
vity");function Uo(e,t,n=Date.now()){let r=nt(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
Uo,"endTurn");function za(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(za,"lostTurns");function dh(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Ca(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(dh,"queuedTurns");var Fd=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function ph(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&jo(e)?.kind===
"end"))return e;if(Na.includes(t.type)){let i=Ff(e.helpers,t,s);return i===e.helpers?e:IA(e)?Zr({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||jo(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Rd){let d=Ba(n);e={...nt(e),items:[...nt(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...nt(e),items:[...nt(e).items,d],queued:c}}return{...nt(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return nt(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?Zr(Js({...ch(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Zr(Js(i?ch(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?Zr({...e,items:rh(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?Zr(Js(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Js(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?nt(e):{...nt(e),items:[...nt(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Zr(Js(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&Gd(e,n.tool_id,p=>p)!==e)return e;let i=nt(e),l=Jt(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:Xr(p.args),report:Oo(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=jo(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return Zr(Gd(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=Jt(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??Xr(n.args),report:p.report??Oo(p.name,i[0]?.args),state:Pa(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Ta(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=Gd(e,n.tool_id,l);return{...c!==
e?c:{...nt(e),items:[...nt(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:Xr(p.args),report:Oo(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&jo(e)?.kind==="end")return e;let i=nt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),Uo(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...nt(e),waiting:!0,lastEventAt:s,items:[...nt(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=On(e,n);if(!Array.isArray(n.pending))return i;let l=za(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...nt(e),items:[...nt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Uo(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(ph,"reduceChat");var Ln=null;function uh(){Ln??=new Map}o(uh,"startPromptChecks");function mh(){for(let e of Ln.values())clearTimeout(e);Ln=null}o(mh,"stopPromptChecks");function DA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(DA,"toolRunning");function OA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(OA,"mergeOpenRequests");async function GA(e,t){if(Ln!==t)return;
t.delete(e);let n=Ce.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await Je("session.resume",{session_id:e,omit_messages:!0});if(Ln!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Be(e,i=>{let l=OA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?Uo(l,"complete"):
l}),Ln===t&&!Ce.get()[e]?.busy&&Ce.get()[e]?.heldPick&&Gn(e)}catch{if(Ln!==t)return;Be(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Ln===t&&Ce.get()[e]?.busy&&zo(e,DA(Ce.get()[e])?2500:4e3)}}o(GA,"\
checkOpenRequests");function zo(e,t=1200){let n=Ln;n&&!n.has(e)&&n.set(e,setTimeout(()=>{GA(e,n)},t))}o(zo,"schedulePromptCheck");var Xs={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function Wa(e,t){let n=Ce.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Ce.get()[e]?.openId===r,"active");Be(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await Id(),!s())return;let i=await Je("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Wt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Ce.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=Fn(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Be(e,g=>({...On(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:dh(d,p),lost:za(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&zo(e),Zf(e);let m=sh(e,t,l,u);for(let g of m)g.then(b=>{s()&&Be(e,y=>({...y,items:ah(y.items,b)}))});if(h){if(await ih(e,m),!s())return;Be(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=ce(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Be(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(Wa,"openBuildChat");
async function Zs(e){if(!Ce.get()[e]?.opening){for(let[n,r]of Wt)r===e&&Wt.delete(n);Be(e,Ga),await Wa(e)}}o(Zs,"reopenBuildChat");async function Ld(e,t=null){await Id();let n={...t?.model&&t?.provider?
{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="boolean"&&Ea.has(t?.provider)?{fast:t.fast}:{}},r=await Je("session.create",{hidden:!0,source:"gu\
i",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("He\
rmes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for t\
he new conversation. Your message was not sent.`);return Wt.set(i,s),Be(s,c=>({...On(c,l),runtime:i,title:e,items:[]})),s}o(Ld,"createBuildChat");async function eo(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null,
retryInPlayer:l=!1}={}){if(Et())return D.notify({kind:"warning",message:Qt}),!1;if(!Ce.get()[e]?.runtime&&(await Wa(e),Et()))return D.notify({kind:"warning",message:Qt}),!1;let c=Ce.get()[e],d=c?.runtime&&
!c.busy&&c.heldPick?await Jf(e):{ok:!0},p=Ce.get()[e];if(i&&(p?.assetChange!==i||!Ia(p)))return!1;let u=Date.now(),h=!!p?.runtime,m=!!p?.lost?.length,g=!!p?.busy||m,b=Hf(),y={kind:"user",text:n,at:u,submission:b,
followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Be(e,E=>({...E,busy:h&&!m,activity:h&&!m?"thinking":E.activity,
turnStartedAt:h&&!m?E.busy&&E.turnStartedAt?E.turnStartedAt:u:E.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...nt(E).items,y]}));function x(E){let w={kind:"error",text:E};l||(w.resend={text:t,shown:n,
attachments:r}),Be(e,A=>{let S=Uo({...A,items:[...A.items,w]},"error");return{...S,failedTurn:[{...y,followup:!1},w,S.items.at(-1)]}})}if(o(x,"failed"),!p?.runtime)return x("This conversation could no\
t be opened, so the message was not sent."),!s;if(!d.ok)return x("The model change did not go through, so the message was not sent."),!s;zo(e);try{let E=r.length?`${r.map(If).join(`
`)}
${t}`:t,w=await Je("prompt.submit",{session_id:p.runtime,submission_id:b,text:E});g&&(w?.status==="queued"||w?.status==="streaming")&&Be(e,A=>{let S=A.items.findIndex(K=>K.submission===b);if(S===-1)return A;
let v={...A.items[S],followup:!1},N=A.items.filter(K=>K.submission!==b);if(w.status==="queued")return{...A,items:N,queued:[...A.queued??[],v]};let M=N.findIndex((K,k)=>k>=S&&K.kind==="end"),R=M===-1?S:
M+1;return{...A,items:[...N.slice(0,R),v,...N.slice(R)]}})}catch(E){let{message:w}=ce(E);return x(w),/not.?found|4007|unknown session/i.test(w)&&Zs(e),!s}return!0}o(eo,"sendBuildChat");async function jd(e){
let t=Ce.get()[e];t?.runtime&&await Je("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(jd,"stopBuildChat");async function fh(e){let t=Ce.get()[e];if(!(!t?.runtime||t.resuming)){if(Et()){D.
notify({kind:"warning",message:Qt});return}Be(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await Je("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of za(s)){if(Et()){Be(e,c=>({...c,resuming:!1})),D.notify({kind:"warning",message:Qt});return}await Je("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Be(e,l=>({...l,lost:[],resuming:!1})),i||await eo(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Be(e,r=>({...r,resuming:!1,lostFailure:ce(n).message}))}}}o(fh,"resumeBuildChat");async function Ud(e,t,n){let r=Ce.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await Je("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!ce(l).notLoaded)throw l;if((await Je(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=Je("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=Je("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Xs[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Be(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){D.notify({kind:"error",
message:`Could not answer Hermes: ${ce(l).message}`})}}o(Ud,"answerBuildPrompt");function xn(e){let t=dt();t&&typeof D.openSession=="function"&&D.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>D.notify({kind:"error",message:`Could not open the chat: ${ce(n).message}`}))}o(xn,"openInFullChat");var zd=o(e=>Ia(e)&&!e.assetChange,"canSendAssetChange");async function hh(e,t,n,r){if(!zd(Ce.get()[e]))return!1;let s={path:r[0].path,text:n};Be(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Ce.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&ka(s.path),Be(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Ce.
listen(d);try{return c=await eo(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(hh,"sendAssetChange");async function gh(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Fe(xm,{game:e,...t},6e4)}catch(d){return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ce(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return D.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return D.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return D.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ce(d).message}`}),!0}return D.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(gh,"restoreProjectBuild");function bh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(bh,"ago");function Xt(e,t=1e3){let[n,
r]=C(()=>Date.now());return I(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(Xt,"useNow");function Wo(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(Wo,"spanWords");function ei(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(ei,"clock");function qo(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(qo,"timeOfDa\
y");function $o({since:e}){let t=Xt(!!e);return e?ei(t-e):""}o($o,"Elapsed");function xh({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a($o,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(xh,"BuildPill");var FA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function yh({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=C(!1),[d,p]=C(null),[u,h]=C(null),[m,g]=C(!1),b=G(null);I(()=>{
if(!l){h(null);return}let S=!0;p(null),ja(n.id,r).then(M=>S&&p(M)).catch(()=>S&&p(!1));let v=o(M=>{b.current&&!b.current.contains(M.target)&&c(!1)},"onDown"),N=o(M=>{M.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",N),()=>{S=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",N)}},[l,n.id,r,e]);let y=e[e.
length-1]??null,x=[...e].reverse().map(S=>({build:S,snapshot:Ua(S,d),key:S.key})),E=x.find(({build:S,snapshot:v})=>S.state==="built"||S.state==="unknown"&&v)?.build??null,w=new Set(x.map(S=>S.snapshot?.
id)),A=[];for(let S of Array.isArray(d)?d:[]){let v=String(S.id),N=S.builds?.length||S.reason==="build"&&!S.buildRefs?.length,M=S.reason==="before-restore"||Number.isFinite(S.backup?.at),R=Number.isFinite(
S.backup?.at)?S.backup.at:S.at,K=new Date(R);(M||N&&!w.has(v))&&Number.isFinite(R)&&Number.isFinite(K.getTime())&&A.push({key:`snapshot:${v}`,snapshot:{id:v},at:R,savedAt:FA.format(K),backup:M})}return x.
push(...A.sort((S,v)=>v.at-S.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(z,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(L,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(L,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:S,snapshot:v,key:N,savedAt:M,
backup:R})=>{let K=S===y,k=S===E,_=!S||S.state!=="failed"&&!(k&&K&&n.state!=="changed"),P=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,T=S?.title??(R?"Before-restore backup":"Saved snaps\
hot"),B=S?`build #${S.n}`:`${T.toLowerCase()} from ${M}`,O=S?[S.endAt?qo(S.endAt):null,S.unfinished?"unfinished":null,S.state==="failed"?"didn’t finish":S.state==="unknown"&&!v?"outcome unknown":k?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):R?`${M} · ${v.id}`:M;return f("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[S?a("span",{className:`\
cs-b-bn${S.state==="failed"?" bad":K?"":" old"}`,children:`#${S.n}`}):a(L,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:T}),a("small",{children:O})]}),u?.key===
N?f("span",{className:"cs-b-brow-acts",children:[a(z,{"aria-label":m?"Restoring…":`Restore ${B}`,disabled:m||t||!P||!_,onClick:o(async()=>{g(!0);try{await i(v,B,S?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:m?"Restoring…":S?`Restore #${S.n}`:"Restore snapshot"}),a(z,{disabled:m,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[S?a(z,{onClick:o(()=>{c(!1),s(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,_?a(xt,{label:t?`Wait until ${ue} finishes`:v?`Put the game back to ${B}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(z,{disabled:t||m||!v,onClick:o(
()=>h({key:N,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(yh,"BuildsMenu");var qa=new Map,ti;function LA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return ti??=new IntersectionObserver(n=>{for(let r of n)qa.get(r.target)?.(r.isIntersecting)}),qa.set(e,t),ti.
observe(e),()=>{qa.delete(e),ti.unobserve(e),qa.size||(ti.disconnect(),ti=null)}}o(LA,"observe");function Ho(e=!0){let t=G(null),[n,r]=C(!1);return I(()=>e&&t.current?LA(t.current,r):void 0,[e]),[t,n]}
o(Ho,"useOnScreen");var jA={get:o(()=>null,"get")};function wh(e,t){let n=Z(D.state.profile??jA),r=ct().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=ye({queryKey:[q,"gameImage",r,i,s],queryFn:o(async()=>{let c=await pt(
Em,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(wh,"useGameImageQuery");function $a(e,t){return wh(e,t).image}o($a,"useGameImage");function br(e){let[t,n]=Ho(!!e?.imageVersion),{image:r,pending:s}=wh(
e,n);return[t,r,s]}o(br,"useVisibleGameImage");function Yo({game:e,...t}){let[n,r,s]=br(e);return a(jn,{...t,image:r,imageRef:n,pending:s})}o(Yo,"Cartridge");function jn({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,m=G(!1);return m.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?f("span",{className:"nocover",children:[a(L,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(L,{name:"play",
size:22})})},"hov"):null]})}o(jn,"CartridgeButton");function yt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(yt,"watchSize");function Kt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Kt,"formatBytes");var Wd=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function ni(e){return`Build ${Wd(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(ni,"buildPrompt");var qd={gbstudio:"GB Studio",gbdk:"GBDK"},ri={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function vh(e,{kind:t=!0,now:n=Date.now()}={}){return[t?qd[e.kind]??e.kind??null:null,e.rom?.size?Kt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${bh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(vh,"gameMeta");function Ah(e){return`The last build of ${Wd(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(Ah,"fixPrompt");function kh({game:e}){let[t,n]=br(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(L,{name:e?"game":"sparkle",size:12})})}o(kh,"SwitcherThumb");function Sh(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${ue} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(ri[i.state]??ri.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(Sh,"switcherEntries");var $d=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${ue} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),UA=o(e=>(ri[e.state]??ri.unbuilt)[1],"libraryWhen");function Eh({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=C(!1),[m,g]=C("menu");I(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,y]=C(""),[x,E]=C(null),w=G(null),A=G(null),S=e.filter($=>$.key!==n),v=S.filter($=>$.state?.waiting).length,N=S.filter($=>$.state?.busy&&!$.
state?.waiting).length,M=S.some($=>$.state?.unread),R=b.trim().toLowerCase(),K=R?t.filter($=>$.title.toLowerCase().includes(R)):t,k=o(()=>{h(!1),g("menu"),y(""),E(null)},"close");I(()=>{if(!u)return;let $=o(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),oe=o(Y=>{w.current&&!w.current.contains(Y.target)?k():x&&!Y.target.closest?.(".cs-b-ctx")&&
E(null)},"away"),J=o(Y=>{if(Y.key==="Escape")Y.preventDefault(),x?E(null):m==="library"?(g("menu"),y("")):(k(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Y.key==="ArrowDown"||Y.key==="\
ArrowUp"){let re=$(),se=re.indexOf(document.activeElement);Y.preventDefault(),re[(se+(Y.key==="ArrowDown"?1:-1)+re.length)%re.length]?.focus?.()}},"key");return document.addEventListener("mousedown",oe),
window.addEventListener("keydown",J),()=>{document.removeEventListener("mousedown",oe),window.removeEventListener("keydown",J)}},[u,m,!!x]),I(()=>{if(u)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(m==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let $=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];($.find(oe=>oe.
getAttribute("aria-current")==="true")??$[0])?.focus?.()}},[u,m,x?.key]);let _=o($=>{k(),s($)},"pick"),P=o(($,oe,J)=>{if(!$.stored)return;let Y=A.current?.getBoundingClientRect?.();E({key:$.key,x:Y?oe-
Y.left:16,y:Y?J-Y.top:16})},"openMenuAt"),T=x?e.find($=>$.key===x.key):null,B=T?f("div",{"aria-label":`${T.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:o(()=>{k(),i(T.stored)},"onClick"),role:"menuitem",type:"button",children:[a(L,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!T.
state?.busy,onClick:o(()=>{k(),T.pending?c(T.pending):l(T.game)},"onClick"),role:"menuitem",title:T.state?.busy?`Wait for ${ue} to finish first`:void 0,type:"button",children:[a(L,{name:"close",size:12}),
T.pending?"Discard":"Stop editing"]})]}):null,F=e.filter($=>$.game).map($=>$.title),U=F.length?F.length===1?`${F[0]} is already open above.`:F.length===2?`${F[0]} and ${F[1]} are already open above.`:
`${F.length} games you’re editing are already open above.`:null,W=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>_("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(L,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(L,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(L,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map(($,oe)=>f("button",{"aria-current":n===$.key?"true":void 0,className:`cs-b-game${$.
state?.waiting?" wait":""}`,onClick:o(()=>_($.key),"onClick"),onContextMenu:o(J=>{$.stored&&(J.preventDefault(),P($,J.clientX,J.clientY))},"onContextMenu"),onKeyDown:o(J=>{if($.stored&&(J.key==="Conte\
xtMenu"||J.shiftKey&&J.key==="F10")){J.preventDefault();let Y=J.currentTarget.getBoundingClientRect();P($,Y.left+40,Y.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(kh,{game:$.game}),
f("span",{className:"nm",children:[a("b",{children:$.title}),a("small",{children:$.sub})]}),$d($.state),oe<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",oe+1]}):null]},$.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(L,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o($=>y($.target.value),"onChange"),onKeyDown:o($=>{$.key==="Enter"&&K[0]&&($.preventDefault(),_(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map($=>f("button",{className:"cs-b-game",onClick:o(()=>_($.id),"onClick"),role:"menuitem",type:"button",children:[a(kh,{game:$}),f("span",{className:"nm",children:[a("b",{children:$.
title}),a("small",{children:UA($)})]}),a("span",{className:"go",children:"Start editing"})]},$.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:R?"No game by that name.":
"Every game is already open above."},"none"),U?a("p",{className:"cs-b-sw-foot",children:U},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?k():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(L,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:S.filter($=>$.state?.waiting).map($=>$.title).join(", "),type:"button",children:`${v} needs you`}):N?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):M?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:A,role:"menu",children:[...m==="library"?H:W,B]}):null]})}o(Eh,"BuildSwitcher");var Hd=126,Kh=560;function zA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(zA,"shelfOrder");function WA(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(WA,"labelNote");function qA(e,t,n){let r=Math.max(1,Math.floor((e+26)/Hd));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(qA,"shelfFit");function Nh({entries:e,others:t,onSelect:n,onAll:r}){let s=G(
null),[i,l]=C({width:5*Hd,height:Kh});I(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*Hd),height:u.clientHeight}),
"measure");return h(),yt(h,u)},[]);let c=zA(e);if(!c.length||i.height<Kh)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,qA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(Yo,{game:u.game,label:`${u.title}, ${u.sub}`,note:WA(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),f("small",{
children:[$d(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(Nh,"CartShelf");var to=new Map;function Yd(e,t){e===t||!to.has(e)||(to.set(t,to.get(e)),to.delete(e))}o(Yd,"moveKeptState");function oi(e,t){let[n,r]=C(()=>e!=null&&to.has(e)?to.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&to.set(e,c),c}),"set")]}o(oi,"useKeptState");var ut=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Qo=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Vo=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Ha({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||ut(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(L,{name:"close",size:10})}):null]})}o(Ha,"AttachmentCh\
ip");var Jo=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Ch=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Bh=new WeakMap;function xr(e,t){let n=t?t.join(","):"plain",r=Bh.get(e);if(r||(r=new Map,Bh.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&Ch.has(u)){let h=d[Ch.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(xr,"paintSheet");function Qd(e){return e<16?0:e/2-8}o(Qd,"spriteOriginX");function Un(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Qd(r);for(let u of n??[]){let h=p+(Number(u.x)||0),m=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,y=s-16-m;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(Un,"drawSpriteFrame");function Ya(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(Ya,"spriteAnimations");function Xo(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Xo,"spriteFrameMs");function si({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=ur(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(yr,{animate:n==="lg",loaded:i})})}o(si,"AssetThumb");function $A({loaded:e,animate:t=!1}){let n=G(null),r=no(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=C(0),p=Xo(s.animSpeed);I(()=>{if(!l)return;let b=setInterval(()=>d(y=>(y+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,m=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return le(()=>{let b=n.current,y=b?.getContext?.("2d");if(!y||!r)return;let x=4;b.width=m*x,b.height=g*
x,y.imageSmoothingEnabled=!1,y.clearRect(0,0,b.width,b.height);let E=xr(r,s.palette??null);u?.length?Un(y,E,u,{flip:h,height:g,left:0,scale:x,top:0,width:m}):y.drawImage(E,0,0,s.frameWidth??m,s.frameHeight??
g,0,0,m*x,g*x)},[r,u,h,m,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${m} / ${g}`}})}o($A,"SpriteImage");function yr({loaded:e,animate:t=!1}){return e.
sprite?a($A,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(yr,"SheetFrame");function Zo({asset:e}){let{state:t,asset:n}=St(e.path,e.version);return t==="ok"?a(yr,{loaded:n}):null}
o(Zo,"AssetImage");function Rh({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(si,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(Rh,"AssetStrip");var Vd=new WeakMap;
function no(e,t=null){let[n,r]=C(()=>(t&&Vd.get(t))??null);return I(()=>{let s=(t&&Vd.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Vd.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(no,"useImage");function Mh({image:e,frame:t,scale:n}){let r=G(null);return le(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Mh,"FrameCanvas");var Qa={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Ph=/(^|\s)@([^\s@]{0,40})$/;function Th({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(HA,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Qa[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${ue} draws them.`}):null]})}o(Th,"MentionPicker");function es(e,t){let[n,r]=C(null);return I(()=>{if(!e){r(!1);
return}let s=!0;return Fe(Zu,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(es,"useProjectAssets");function HA({asset:e}){let{state:t,
asset:n}=St(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(yr,{loaded:n}):null})}o(HA,"AssetTile");function _h(e,t){Yd(`draft:${e}`,`draft:${t}`),Yd(`attached:${e}`,`attached:${t}`)}o(_h,"moveBuildDraft");function Va(e,t,n=""){let r=hr.get(),s=r[e];hr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(Va,"attachToBuild");function Ih({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:m=null}){let[g,b]=oi(
m&&`draft:${m}`,""),[y,x]=oi(m&&`attached:${m}`,[]),[E,w]=C(null),[A,S]=C(0),v=Z(hr)[i??""]??null,N=G(null),M=es(E&&d?d.id:null,E?"open":"closed"),R=(E?.query??"").toLowerCase(),K=Array.isArray(M)?M.filter(
B=>!R||String(B.name).toLowerCase().includes(R)||String(B.file??"").toLowerCase().includes(R)).slice(0,8):M===!1?[]:null;I(()=>{v&&!v.used&&(hr.set({...hr.get(),[i??""]:{...v,used:!0}}),v.attach?.length&&
x(B=>Cd(B,v.attach)),v.text&&b(B=>B.trim()?`${B.trimEnd()}
${v.text}`:v.text),Jo(()=>N.current?.focus?.()))},[v?.seq,i]),le(()=>{let B=N.current;B&&(B.style.height="auto",B.style.height=`${Math.min(B.scrollHeight,200)}px`)},[g]);let k=o((B,O)=>{let F=d?Ph.exec(
B.slice(0,O??B.length)):null;F?(w({start:(O??B.length)-F[2].length-1,query:F[2]}),S(0)):w(null)},"track"),_=o(B=>{if(!B||!E||t)return;let O=N.current,F=O?.selectionStart??g.length,U=`${g.slice(0,E.start)}${g.
slice(F)}`.replace(/^\s+$/,"");b(U),x(W=>Cd(W,[{path:B.path,name:B.name}])),w(null),Jo(()=>{O?.focus?.(),O?.setSelectionRange?.(E.start,E.start)})},"choose"),P=o(()=>{let B=N.current,O=B?.selectionStart??
g.length,F=g.slice(0,O),U=F&&!/\s$/.test(F)?" @":"@",W=`${F}${U}${g.slice(O)}`;b(W),w({start:O+U.length-1,query:""}),S(0),Jo(()=>{B?.focus?.(),B?.setSelectionRange?.(O+U.length,O+U.length)})},"openPic\
ker"),T=o(async()=>{let B=g.trim();!B&&!y.length||t||p&&!await r(B,y)||(b(""),x([]),w(null),p||r(B,y))},"send");return u?f("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(xt,{label:`Stop ${ue}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,h,E&&d&&!t?a(Th,{index:A,items:K,onHover:S,onPick:_,query:E.query}):null,y.length?a("div",{className:"\
cs-b-chips",children:y.map(B=>a(Ha,{item:B,disabled:t,onRemove:o(O=>x(F=>F.filter(U=>mr(U)!==mr(O))),"onRemove")},mr(B)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(B=>{b(B.target.value),k(B.target.value,B.target.selectionStart)},"onChange"),onKeyDown:o(B=>{if(E&&d){let O=K?.length??0;if(B.key==="Escape"){B.preventDefault(),w(null);return}if(O&&
(B.key==="ArrowDown"||B.key==="ArrowUp")){B.preventDefault(),S(F=>(F+(B.key==="ArrowDown"?1:O-1))%O);return}if(O&&(B.key==="Enter"||B.key==="Tab")&&!B.shiftKey){B.preventDefault(),_(K[Math.min(A,O-1)]);
return}}B.key==="Enter"&&!B.shiftKey&&!B.nativeEvent?.isComposing&&(B.preventDefault(),T())},"onKeyDown"),placeholder:n,ref:N,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(xt,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(z,{"aria-label":"Mention an asset",disabled:t,onClick:P,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(xt,{label:`Stop ${ue}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!y.length,onClick:T,type:"button",children:[
a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Ih,"BuildComposer");var zn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],ts=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),ns=o(e=>zn.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),rs=o(e=>zn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function st(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(st,"modelName");var Ja=o(e=>{let{name:t,tags:n}=st(e);return[t,...n].join(" ")},"modelTitle"),Dh=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function wr(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(wr,"providerMarks");var YA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},QA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},VA=new Map(Object.entries(QA).flatMap(([e,t])=>t.map(n=>[n,e]))),Oh=o(e=>YA[VA.get(String(e??"").toLowerCase())]??null,"providerBrand");var JA=[`${q}-session`,"page-art"];function ro(e=null){let{data:t}=ye({queryKey:JA,queryFn:o(()=>e(Pm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(ro,"usePageArt");function Xa(e){let t=ro()?.logos,n=Oh(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(Xa,"useProvider\
Logo");function qt({slug:e,letters:t,className:n,fallback:r}){let s=Xa(e),i=Hu().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(qt,"ProviderMark");var Gh=o(()=>dt()?.route?.connectionId??lr(),"answering");function vr(e,t=!0,n={}){let r=Z(D.state.gateway);Z(It),Z(aa);let s=dt(),i=Gh(),l=ba(_e(),[q,"models",i,e??"profile"],()=>i,()=>Fe("model.opti\
ons",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"}));return ye({...l,queryFn:o(c=>Fs(c,()=>Gh()===i,l.queryFn),"queryFn"),enabled:t&&r==="open"&&!!s,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,
...n})}o(vr,"useModelOptions");var Lh="buildModel",Jd=de({saves:0,unsaved:null});function XA(e){let t=He(e,Lh);return t&&typeof t=="object"?t:{}}o(XA,"saved");function ZA(e,t){Jd.set({saves:Jd.get().saves+1,unsaved:Se(e,Lh,t)?null:
t})}o(ZA,"save");var ek=o((e,t)=>!e||!ts(e)&&ns(e).some(([n])=>n===t),"effortAllowed");function Fh({effort:e,...t},n){return e&&ek(n,e)?{...t,effort:e}:t}o(Fh,"withEffort");var Za=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),el=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Xd=o((e,t,n)=>el(e,t)?.capabilities?.[n]??null,"modelCaps"),tl=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function Zd(e,t){let{unsaved:n}=Z(Jd),r=vr(null,t),s=n??XA(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=Za(r.data),c=Xd(l,i?.provider,i?.model),d=Fh({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!tl(u,r)||ZA(e,Fh(u,Xd(l,u.provider,u.model)))},"update"),r]}o(Zd,"useDraftPick");function nl(e){let[t,n,r]=Zd(e,!0),s=ae(
()=>Za(r.data),[r.data]),i=el(s,t.provider)?.slug??t.provider,l=Xd(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:Vr(i,l),effortOpen:tl(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,...$s(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(nl,"useNewChatModel");var oo="*starred",Ar=o((e,t)=>`${e}:${t}`,"starKey");function jh(e,t,n,r){return ae(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||st(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===oo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Ar(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(jh,"useModelRows");function Uh({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(oo,"Starred",a(L,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(qt,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
L,{name:"add",size:14})}):null]})}o(Uh,"ProviderRail");function tk({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=st(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(L,{name:"check",size:11}):null}):null,a(qt,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(L,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(L,{name:i?"star-full":"star-empty",size:12})})]})}o(tk,"ModelRow");function zh({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:m,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&y&&!(p&&!c(y))&&(x.preventDefault(),h(y))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(E=>a(tk,{closed:p&&!c(E),many:d,
mark:t.get(E.provider),on:c(E),onChoose:h,onStar:m,row:E,starred:u.has(Ar(E.provider,E.model)),withProvider:b},Ar(E.provider,E.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(zh,"ModelList");
var ii=o(e=>()=>{e(),D.navigate?.("/settings?tab=providers")},"connectProvider");function rl(e){let[t,n]=C(()=>{let s=He(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Se(e,"buildModelStars",[...i])},
"toggle")]}o(rl,"useModelStars");function ol(e,t,n=null){let[r,s]=C(null),[i,l]=C(""),c=r===oo||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=jh(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(ol,"useModelBrowse");function nk({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===oo)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(nk,"listHead");function rk({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===oo?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(rk,"\
listEmpty");function sl({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:m,narrow:g=!1,many:b=!1,full:y=!1}){let{
activeTab:x,groups:E,needle:w,openTab:A,query:S,setQuery:v}=e,N=t.find(M=>M.slug===x)??null;return[a(Uh,{marks:n,onConnect:d,onTab:A,providers:t,tab:w?null:x},"rail"),a(zh,{empty:rk(e,u,h,m),full:y,groups:E,
head:nk(e,N,g,p),many:b,marks:n,onChoose:c,onStar:o(M=>s(Ar(M.provider,M.model)),"onStar"),picked:l,placeholder:"Search models",query:S,search:i,setQuery:v,stars:r,withProvider:!w&&x===oo},"list")]}o(
sl,"ModelBrowser");var ep={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function il(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):ep[e.key]&&r.length?r[(s+ep[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(il,"moveFocus");function ai(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=ep[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(ai,"radioProps");var ok="Quicker replies. Uses more of your plan";function Wh({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=ts(e),l=ns(e),c=zn.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effo\
rt",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:st(t.model).name}):null]}),a("div",{"aria-l\
abel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>f("button",{...ai(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&s(m),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(L,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Wh,"EffortColumn");function qh({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(L,{name:"zap",size:11},"zap"),"Fast"],ok]].map(([c,d,p,u],h)=>a("button",{...ai(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${ue} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(L,{name:"chevron-right",size:11},"go")]})]})}o(qh,"SpeedBar");var sk=560,ik=500,ak=440;function lk(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(lk,"panelArea");function $h({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:b=!1}){let[y,x]=C(!1),[E,w]=rl(e),A=G(null),S=G(null),v=i?.data,N=ae(()=>Za(v),[v]),M=b?null:v,
R={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=ae(()=>wr(N),[N]),k=el(N,R.provider),_=k?.
slug??R.provider,P=!!(v&&R.provider&&!k&&Array.isArray(v.providers)),T=k?.capabilities?.[R.model]??null,B=ol(N,E,k?.slug),O=!B.needle&&B.activeTab===_&&Vr(_,T),F=R.model?st(R.model).name:"Default mode\
l",[U,W]=C(null),H=!!(U&&U.width<ik),$=!!(U&&U.width<ak);le(()=>{if(!y||!A.current?.getBoundingClientRect){W(null);return}let Y=o(()=>{if(!A.current)return null;let ne=A.current.getBoundingClientRect().
left,{start:Ne,end:j,clip:X}=lk(A.current),te=Math.min(sk,j-Ne-24),we=Math.max(Ne+12-ne,Math.min(0,j-12-ne-te));return W(xe=>xe&&xe.left===we&&xe.width===te?xe:{left:we,width:te}),X},"measure"),re=Y(),
se=typeof ResizeObserver=="function"&&re?new ResizeObserver(()=>Y()):null;return se?.observe(re),window.addEventListener("resize",Y),()=>{se?.disconnect(),window.removeEventListener("resize",Y)}},[y]),
I(()=>{if(!y)return;B.openTab(null),Jo(()=>S.current?.focus?.());let Y=o(se=>{A.current&&!A.current.contains(se.target)&&x(!1)},"away"),re=o(se=>{se.key==="Escape"&&(se.preventDefault(),x(!1))},"key");
return document.addEventListener("mousedown",Y),window.addEventListener("keydown",re),()=>{document.removeEventListener("mousedown",Y),window.removeEventListener("keydown",re)}},[y]),I(()=>{s&&x(!0)},
[s?.message]);let oe=o(Y=>{x(!1),!h&&(b||Y.model!==R.model||Y.provider!==_)&&l($s(R.fast,Y),Y)},"choose"),J=o(()=>x(!1),"close");return f("div",{className:"cs-b-mp",ref:A,children:[f("button",{"aria-e\
xpanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${P?" warn":""}`,disabled:h,onClick:o(()=>x(!y),"onClick"),title:R.model?`${R.model} · ${k?.name??R.provider??""}`:"Model and\
 effort",type:"button",children:[P?a(L,{name:"warning",size:12}):a(qt,{className:"cs-b-mp-mark",letters:K.get(k?.slug)??Dh(_),slug:_}),a("span",{className:"cs-b-mp-name",children:P?`${R.provider} is s\
igned out`:F}),P?null:a("span",{className:"cs-b-mp-dot",children:"·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:rs(R.effort)}),!P&&R.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(L,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${ue} finishes this turn`,children:"next message"}):null,
a(L,{name:"chevron-down",size:11})]}),y?f("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${H?" narrow":""}${$?" tiny":""}`,role:"dialog",style:U?{left:U.left,width:U.width}:
void 0,children:[s?f("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(z,{onClick:p,size:"sm",children:"Use it"}),a(z,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,f("div",{className:"cs-b-mp-body",children:[a(sl,{browse:B,failed:i?.isError,known:!!v,marks:K,narrow:H,onChoose:oe,onConnect:ii(J),onStar:w,picked:o(Y=>Y.model===R.model&&
Y.provider===_,"picked"),providers:N,search:S,stars:E,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Wh,{caps:T,disabled:h||m,narrow:H,onEffort:c,shown:R})]}),
a(qh,{disabled:h||!!s,fast:R.fast,held:r,narrow:H,onFast:o(Y=>d(Y,{model:R.model,provider:R.provider}),"onFast"),onManage:ii(J),speed:O})]}):null]})}o($h,"ModelPicker");function Hh({ctx:e,stored:t,chat:n,
disabled:r}){let s=vr(n?.runtime??null);return a($h,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Xf(
t),"onCancelConfirm"),onConfirm:o(()=>{Gn(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{Fa(t,{effort:i})},"onEffort"),onFast:o(i=>{Fa(t,{fast:i})},"onFast"),onPick:o((i,l)=>{Fa(t,{...i,fastOk:Vr(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Hh,"ChatModelPicker");function tp({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a($h,{ctx:e,draft:!0,disabled:i,effortLocked:!tl(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(tp,"DraftModelPicker");var np={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Working with GitHub","Worked with GitHub"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var Yh=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),rp=o((e,t,n="a file")=>r=>{let s=ut(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
ck={music:"music",sound:"sound","music sound":"music and sound"},dk=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?ck[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),pk={...np,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:dk,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
"Getting the player ready","Got the player ready"],web_preview_close:["Closing the player","Closed the player"],emulator_run:["Starting the emulator","Started the emulator"],emulator_replay:["Replayin\
g the playtest","Replayed the playtest"],emulator_step:["Playing the game","Played the game"],emulator_observe:["Looking at the screen","Looked at the screen"],emulator_inspect:["Reading the game’s me\
mory","Read the game’s memory"],emulator_audio:["Checking game audio","Checked game audio"],emulator_debug:["Checking the game state","Checked the game state"],emulator_checkpoint:["Saving a checkpo\
int","Saved a checkpoint"],emulator_clip:["Recording a clip","Recorded a clip"],emulator_review:["Reviewing the playtest","Reviewed the playtest"],emulator_recording:["Saving the recording","Saved the\
 recording"],emulator_status:["Checking the emulator","Checked the emulator"],emulator_close:["Closing the emulator","Closed the emulator"],toolchain_prepare:["Installing the toolchain","Installed the\
 toolchain"],toolchain_doctor:["Checking the toolchain","Checked the toolchain"],device:["Checking the Chromatic","Checked the Chromatic"],device_capture:["Opening the Chromatic feed","Opened the Chro\
matic feed"],play:["Streaming to the Chromatic","Streamed to the Chromatic"],flash:["Writing the cartridge","Wrote the cartridge"],setup:["Setting up the Chromatic","Set up the Chromatic"],skill_view:o(
e=>[`Reading the ${Yh(e)} guide`,`Read the ${Yh(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:rp("Writing","Wro\
te"),patch:rp("Editing","Edited"),read_file:rp("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=ut(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},li=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(np))t===null&&li.add(e);var op=new Set(["rom_build","web_build","web_preview","present_game"]),sp=/\.(png|gif|jpe?g|webp)$/i,
lt=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Nt(e){let t=lt(e.name),n=pk[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Nt,"stepWords");function Qh(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(lt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Qh,"stepDetail");function Vh(e,t){return typeof e!="string"||!sp.test(e)?null:Qo(e)?e.replace(/^file:\/\//,""):Vo(t,e)}o(Vh,"image\
Path");function Jh(e,t){return e.state!=="done"||!lt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Vh(n,t)).filter(n=>n&&Wn(n)==="Playtest frame")}o(Jh,"capturedFrames");function Xh(e,t){
let n=[],r=o(s=>{let i=Vh(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Xh,"stepImages");function Wn(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(Wn,"assetKind");var uk=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Zh(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(uk)){let i=s[2].trim().replace(/^file:\/\//,""),l=Qo(i)?
i:Vo(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Zh,"replySegments");function ci(e,t){return e.flatMap(n=>Zh(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Wn(r.path),step:"In th\
e reply",at:n.at??null})))}o(ci,"replyAssets");function mk({asset:e,line:t,onOpen:n,featured:r}){let s=Zi(),{state:i,code:l,asset:c}=ur(e.path,e.version);if(i==="none")return _s?a(_s,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(yr,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(mk,"ReplyImage");var $t=ar(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Zh(e.text,t),i=ci(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(m=>m.path===c.path),u=a(mk,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(_s?a(_s,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var kr=_t({aside:null,quiet:!1,tail:null}),di=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],yn=Object.fromEntries(di),so=["style","title","cover"],al="Approved: ",fk=new RegExp(`^${al}(${di.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),eg=o(e=>fk.test(e),"isApproval");function tg(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(tg,"planStep");var ng=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function qn(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(qn,"deriveTurns");function pi(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(N=>N.kind==="clarify");for(let N of e.items)if((N.
kind==="assistant"||N.kind==="thought")&&!N.held&&N.text.trim())n.push({type:N.kind==="thought"?"thought":"text",item:N});else if(N.kind==="tools")for(let M of N.tools){let R=lt(M.name),K=R==="build_r\
eport"&&M.state!=="failed"?M.info?.report??M.report:null;K&&(l=K,c=M.info?.reportedAt??M.finishedAt??M.startedAt??null),!li.has(R)&&!(R==="clarify"&&d)&&n.push({type:"step",tool:M})}else N.kind==="cla\
rify"||N.kind==="approval"?N.answered?n.push({type:"asked",item:N}):r.push(N):N.kind==="error"?s.push(N):N.kind==="end"&&(i=N);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
N=>N.type!=="text"),h=u===-1||u>=p?p:u,m=Math.max(h,n.slice(0,p).findLastIndex(N=>N.type!=="text")+1),g=n.slice(0,h),b=n.slice(m,p),y=[...n.slice(h,m),...n.slice(p)].map(N=>N.type==="text"?{type:"note",
item:N.item}:N),x=y.filter(N=>N.type==="step").map(N=>N.tool),E=[],w=[];for(let N of x){let M=Jh(N,t),R=new Map;for(let K of Xh(N,t)){let k=E.findIndex(T=>T.path===K),_=gk.test(lt(N.name))&&(k===-1||E[k].
looked);k!==-1&&E.splice(k,1);let P={path:K,version:N.id,kind:Wn(K),step:Nt(N)[1],at:N.startedAt??null,looked:_};E.push(P),R.set(K,P),!M.length&&!_&&P.kind==="Playtest frame"&&w.push(P)}for(let K of M)
w.push(R.get(K))}let A=x.filter(N=>op.has(lt(N.name))),S=A[A.length-1]??null,v=[...x].reverse().find(N=>lt(N.name)==="present_game"&&N.state==="done")??null;return{intro:g.map(N=>N.item),outro:b.map(N=>N.
item),replies:n.filter(N=>N.type==="text").map(N=>N.item),entries:y,steps:x,prompts:r,errors:s,end:i,assets:E,frames:w,built:A.some(N=>N.state==="done"),buildFailed:S?.state==="failed"?S.info?.error??
"The build failed.":null,buildState:ap(ip(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:Pd(l?.unfinished,v?.info?.unfinished),running:x.find(N=>N.state==="running")??null}}o(pi,"turnPart\
s");var hk=new Set(["rom_build","web_build"]);function ip(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)hk.has(lt(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(ip,"lastCompile");function ap(e){return e?e.state==="done"?"built":e.state:null}o(ap,"compileState");function rg(e){return lt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(rg,"isGameBuild");function ll(e){let t=[];return e.forEach((n,r)=>{let s=ip(n),i=ap(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind===
"tools")for(let g of m.tools){lt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:lt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])Wn(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=eg(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!Pd(l?.unfinished,c),buildRef:rg(s)?s.info?.buildRef??
null:null,resultCall:rg(s)?s.resultCall??null:null,thumb:p})}),t}o(ll,"buildHistory");function og(e){let t=ap(ip(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&op.has(lt(r.name))))}o(og,"turnBuilt");var gk=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function cl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of ci(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(cl,"madeAssets");var bk={failed:"error",stopped:"debug-stop",unknown:"question"},xk=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),io=ar(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Nt(t),d=t.state==="running",p=Qh(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(L,{name:bk[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:lt(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(Rh,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Wo(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),xk);var yk=[];function sg(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(io,{assets:yk,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a($t,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!li.has(lt(l.name))));return s(),n}o(sg,"workBlo\
cks");var wk=o(e=>e.name===fr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),ag=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(wk):[]),"spawnSteps"),dl=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),ig=o((e,t)=>!!dl(e)&&dl(e).slice(0,400)===dl(t).slice(0,400),"sameGoal");function lg(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:dl(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(lg,"helperOf");function vk(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(N=>N.index===g)??null,y=i?.results.find(N=>N.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,E=c[g]??"",w=o(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?ig(N.goal,E):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&ig(N.goal,E)),"matc\
hes"),A=b?null:t.find(N=>!n.has(N.id)&&w(N))??null;A&&n.add(A.id);let S=i?Ma(s,i,g):null,v={delegationId:p,callId:u,index:g,goal:E};h.push(lg(`${e.id}:${g}`,g,E,{found:A,task:S,result:y,id:x,origin:v,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(vk,"spawnHelpers");function Ak(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(Ak,"noticedHelper");function kk(e){let t=e.flatMap(ag).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(kk,"namedIds");function pl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:kk(e),notices:Ra(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=ag(d).reverse().map(u=>vk(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>lg(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:Ak(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(m=>m.stepId),notice:h})}return c}o(
pl,"helperGroups");var Sk=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function ul(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&Sk(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(ul,"findHelper");function cg(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(cg,
"withoutHelperSteps");var Ek=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function Kk(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return Ek.find(([l])=>l.test(i))?.[1]??null}o(Kk,"helperProvider");var Nk=o(()=>null,"NO\
NE"),ui=_t(Nk);function ml(e){let n=vr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return ae(()=>{let i={model:r,provider:s};return l=>Kk(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(ml,"useHelperProviders");var dg=o(e=>Oe(ui)(e),"useHelperProvider");function ao({status:e,model:t=null}){let n=dg(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(qt,{className:"cs-b-hp-logo",slug:n,fallback:a(L,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(ao,"HelperAvatar");var pg="buildHelperWidth",fl=320,hg=420,ug=16,mg=o(e=>Number.isInteger(e)&&e>=fl?e:null,"saved"),fg=o((e,t)=>Math.round(Math.max(fl,Math.min(e,t-hg))),"fitWidth");function gg(e){let[t,n]=C(()=>mg(He(e,
pg))),r=Ke((s,i=!0)=>{let l=mg(s);n(l),i&&Se(e,pg,l)},[]);return[t,r]}o(gg,"useHelperWidth");var bg=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function Ck(e){let[t,n]=C({now:null,max:null});return le(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(fl,i.clientWidth-hg);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),yt(l,s,i)},[]),t}o(Ck,"useBounds");function xg({width:e,onWidth:t}){let n=G(null),r=G(null),[s,i]=C(!1),l=Ck(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":fl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?ug:p.key==="ArrowRight"?-ug:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:m}=d(p.currentTarget),g=fg(m+u,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=fg(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(xg,"PanelEdge");var hl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function yg({name:e,text:t},n){let r=Nt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(ut(t))?`${r} · ${t}`:r}o(yg,"toolLine");function wg(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?yg(t,!t.done):t?.text??""}o(wg,"helperLine");function vg(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>yg(n,t&&r===e.tail.length-1))}o(vg,"helperTail");function $n(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o($n,"helperElapsed");function Ag(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>$n(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&$n(l,t)!=null?l.startedAt+$n(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(Ag,"groupElapsed");var Sr=o(e=>e==null?"":Wo(e),"elapsedWords");var Bk=2500,Rk=10;function Mk(e,t,n,r){let[s,i]=C([]);return I(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let m=0;m<Rk;m++){let g=await eh(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(m){h=!ce(m).notLoaded}!l&&r&&h&&(c=setTimeout(u,
Bk))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(Mk,"useHelperTranscript");function kg({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=Oe(Ut),l=e?.items,c=e?.helpers,d=ae(()=>qn(
l??[]),[l]),p=ae(()=>ul(pl(d,c),n),[d,c,n]),u=p?.status==="working",h=Xt(u),m=ml(e),g=Mk(t,e?.runtime??null,p?.id??null,u),b=ae(()=>Fn(g,u).filter(A=>A.kind!=="user"),[g,u]),y=G(null),x=G(!0);if(le(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),I(()=>{p||Oa()},[p]),!p)return null;let E=hl[p.status],w=Sr($n(p,h));return a(ui.Provider,{value:m,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(xg,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(ao,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${st(p.model).name}`:"Helper"})]}),E?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:E}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Oa,type:"button",children:a(L,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
A=>{let S=A.currentTarget;x.current=S.scrollHeight-S.scrollTop-S.clientHeight<48},"onScroll"),ref:y,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...sg(b,i),!u&&p.summary&&!b.some(A=>A.kind==="assistant")?a($t,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(ao,{model:p.model,status:p.status}),a("span",{children:[E,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(z,{onClick:o(()=>{La(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(z,{onClick:Oa,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(kg,"HelperPanel");var Pk="/settings?tab=providers";function Tk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(Tk,"noProviderReady");function Sg(){
let e=vr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!Tk(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(L,{name:"warning",size:14}),f("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${ke} profile yet.`}),` ${ue} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${ke}.`]}),f(z,{onClick:o(()=>D.navigate?.(Pk),"onClick"),size:"sm",variant:"outline",children:[a(L,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(Sg,"ProviderNotice");var Eg="buildStartWith",lo=de(!1),lp=null,Kg=null;function Ng(e){Kg=e}o(Ng,"setStartPlanListener");function Cg(e){lp=e??null;try{lo.set(lp?.storage?.get(Eg,null)==="plan")}catch{}}o(Cg,"restoreStartPl\
an");function Bg(){let e=o(t=>{lo.set(t),Se(lp,Eg,t?"plan":"build"),Kg?.(t)},"choose");return[Z(lo),e]}o(Bg,"useStartPlan");var Hn=de({idea:"",plan:!1,rev:0}),mi=de(!1),Rg="buildNewGame",cp=null,_k=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function Ik(e){
Se(cp,Rg,e.idea||e.plan!==lo.get()?{idea:e.idea,plan:e.plan}:null)}o(Ik,"save");function Mg(e){cp=e??null,Cg(e),Ng(t=>{Hn.get().idea||fi({plan:t})});try{let t=cp?.storage?.get(Rg,null);Hn.set({..._k(t&&
typeof t=="object"?t:{plan:lo.get()}),rev:Hn.get().rev})}catch{}}o(Mg,"restoreNewGameDraft");function fi(e){let t=Hn.get(),n={...t,...e,rev:t.rev+1};Hn.set(n),Ik(n)}o(fi,"editNewGameDraft");function Pg(e){
Hn.get().rev===e&&fi({idea:"",plan:lo.get()})}o(Pg,"clearNewGameDraft");var Dk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Tg({onStart:e,picker:t=null,updating:n=!1}){let r=Z(Hn),s=r.idea,i=r.plan?"plan":"build",l=o(m=>fi({idea:m}),"setIdea"),
c=o(m=>fi({plan:m==="plan"}),"setMode"),d=Z(mi),p=G(null);le(()=>{let m=p.current;m&&(m.style.height="auto",m.style.height=`${Math.min(Math.max(m.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(mi.
get()||!s.trim()||n)return;let{rev:m}=Hn.get();mi.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&Pg(m)}finally{mi.set(!1)}},"start"),h=o(m=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(m.key)){m.preventDefault();let g=i==="build"?"plan":"build";c(g),m.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"\
cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(m=>l(m.target.value),"onChange"),onKeyDown:o(m=>{m.key==="Enter"&&!m.shiftKey&&!m.nativeEvent?.isComposing&&(m.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),f("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(Sg,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:Dk.map(m=>f("button",{"aria-checked":i===m.id,className:i===m.id?"cs-b-opt on":"cs-b-opt","data-mode":m.id,onClick:o(()=>c(
m.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===m.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:m.title}),a("span",{children:m.
text}),a("em",{children:m.ends})]})]},m.id))})]})}o(Tg,"BuildNewGame");async function wn(e){let t=await Fe(bm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(wn,"buildRpc");var dp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],Ok=["Right","Left","Up","Down"],Gk=/^(.*?)\s*\b(right|left|up|down)$/i,hi=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function _g(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>dp.some(([p])=>p===d.kind)).map(d=>i(hi(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...dp.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(_g,"pieceSections");function gl(e){let t=[];for(let n of e){let r=n.name.match(Gk),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(gl,"spriteStates");var bl=o(e=>Ok.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),os=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function Ig(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(Ig,"livelyState");var Dg=o(e=>dp.find(([t])=>t===e)?.[1]??null,"sectionName");function ss({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=G(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return le(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let m=xr(e,i);l&&(h.globalAlpha=.28,Un(h,m,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),Un(h,
m,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(ss,"SpriteFrameCanvas");function Yn(e=t=>t.parentElement){let t=G(null),[n,r]=C(typeof IntersectionObserver!="function");return I(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(Yn,"useInList");function Fk({piece:e}){let{asset:t}=St(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??ut(e.path)})}o(Fk,"PieceName");function pp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Zo,{asset:e}):null})}o(pp,"PieceThumb");function Lk({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=Yn();return I(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(L,{name:r?"chevron-down":"chevron-right",size:12}):null,a(pp,{near:l||
t,piece:e}),l||t?a(Fk,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??ut(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(Lk,"P\
ieceRow");function jk({sprite:e,state:t,position:n}){let r=os(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(ss,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(jk,"StateRow");function Og({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
Lk,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,h)=>a(jk,{position:h,sprite:r,state:u},`${c.key}:${h}`)):[]]})])})}o(Og,"PieceList");var Uk=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function Gg({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:Uk.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(Gg,"ArtRail");var Er=_t(()=>{});function up({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o(up,"artMarks");function xl({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=Yn(),
l=Oe(Er),c=hi(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[f("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(Zo,{asset:c}):null,...up({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(xl,"ArtTile");function yl(e,t){let n=Oe(Ut),[r,s]=C(null);return I(()=>{if(!e){s(null);return}let i=!0;return Fe(Ju,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(yl,"useAssetInfo");function Fg(e,t){let n=Oe(Ut),r=Kd(),[s,i]=C({}),l=e.join(`
`);return I(()=>{let c=!0;i({});let d=e.map(p=>Ed(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Fg,"useImages");function Lg({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=os(e,bl(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return f("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(ss,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(Lg,"StateTile");function jg({asset:e,awake:t}){let n=Oe(Er),r=hi(e),[s,i]=C(t);t&&!s&&i(!0);let l=yl(s?e.path:null,e.modifiedAt),{asset:c}=St(t?r.path:null,r.version),d=no(c?.dataUrl,c),p=l?.sprite??null,u=ae(()=>gl(
Ya(p)),[p]),h=t&&u.some(b=>Object.values(b.byDirection).some(y=>y.frames.length>1)),[m,g]=C(0);return I(()=>{if(!h)return;let b=setInterval(()=>g(y=>y+1),Xo(p?.animSpeed));return()=>clearInterval(b)},
[h,p?.animSpeed]),a("div",{className:"cs-b-pm-states",children:u.length?u.map((b,y)=>a(Lg,{colors:l?.palette?.colors??null,image:d,onOpen:o(x=>n({assets:[r],index:0,opener:x,state:b.name}),"onOpen"),sprite:p,
state:b,tick:m},y)):a(xl,{asset:e,awake:t})})}o(jg,"SpriteSet");function Ug({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=Yn();return a("div",{className:"cs-b-pm-set",ref:s,children:[f("b",{children:[a("span",{children:e.name},"name"),...up({fresh:n,noted:r})]},"nam\
e"),i?a(jg,{asset:e,awake:t},"states"):null]})}o(Ug,"SpriteRow");var mp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],zk=["all","new","noted"],zg=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),Wg=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function Wk(e,t,n){let r=(e||[]).filter(s=>mp.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(mp.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(Wk,"artFilters");function qg({game:e,notes:t,since:n}){let r=es(e?.
id,e?.sourceDigest),[s,i]=C("all"),[l,c]=Yn(()=>null),d=G(null),p=Wk(r,t,n),u=new Set(p.new.map(m=>m.path)),h=o(m=>({asset:m,awake:c,fresh:u.has(m.path),noted:!!t[m.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),I(()=>{d.current&&(d.current.scrollTop=0)},[s]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?f("div",{className:"cs-b-pm-art",children:[a(Gg,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:mp.flatMap(([m,g])=>{
let b=p[s].filter(y=>y.kind===m);return b.length?[zk.includes(s)?a("small",{children:g},`h:${m}`):null,...b.map(y=>a(m==="sprite"?Ug:xl,h(y),y.path))]:[]})})]}):null]})}o(qg,"ArtCard");function qk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(qk,"createSlots");var fp=qk();
function is({name:e,props:t={},slots:n=fp}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(is,"Slot");var as={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function gi({ctx:e,href:t,children:n,variant:r="link"}){return f(z,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(L,{name:"link-external",size:12})]})}o(gi,"ExternalLink");function $g({command:e}){return f("div",{style:{...ud.row,gap:4},children:[a("code",{className:"font-mono",style:ud.code,children:e}),
a(Ji,{appearance:"icon",label:"Copy command",text:e})]})}o($g,"CommandLine");async function Kr(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
D.notify({kind:"info",message:s?n:t})}}o(Kr,"revealOrCopy");function Hg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(gi,{ctx:e,href:as.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Hg,"Footer");function wl({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(wl,"PageHead");function ls({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=C(!1);return a(xt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(z,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(L,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(ls,"AsyncButton");function ft({children:e}){return a("p",{className:"cs-lede",children:e})}o(ft,"Lede");function Yg({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Yg,"Chip");
function Nr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Nr,"Small");function Qg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Qg,"Facts");function hp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(hp,"playableSha");function $k(e){return e?.web?.buildId??hp(e)}o($k,"playableIdentity");function cs(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=$k(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(cs,"playableUpdate");function Jg(e,t){return t?.isError?ce(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Xe(t.error,"run the player"):e?.
id===wt&&t?.data?.error?String(t.data.error):null}o(Jg,"playerFailure");function Cr({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Jg(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(z,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(L,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Cr,"PlayerNotice");function Vg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(We,{children:`Starting the player for ${e.title}…`})})}o(Vg,"Starting");
var Hk=8e3;function Yk(e,t){let[n,r]=C(null);return I(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),Hk);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(Yk,"useFrameShown");function Br({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let m=Yk(c??null,s),g=null;if(e){let b=n?.data;Jg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(ft,{children:b.error}),At(e)?null:a(ls,{icon:"comme\
nt-discussion",run:o(()=>fn(p,e,ni(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[m?null:a(Vg,{game:e},"starting"),a(zu,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Vg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(We,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}o(Br,"PlayerStage");function ds({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(ft,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(z,{onClick:t,size:"sm",variant:"default",children:[a(L,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(ds,"PlayerAway");function Xg({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Xg,"Screen");function vn(e,t=!1){return!!(e?.webExport&&hp(e)||t&&e?.rom)}o(vn,"canPlayInBuild");function Qk({game:e}){let[t,n]=br(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Xg,{className:"cs-b-p\
c-img",game:e,image:n})})}o(Qk,"PlayScreen");function co({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(Qk,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(L,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(co,"PlayCard");var Vk={done:"Done",now:"Building",next:"Next"};function Jk(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Nt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(Jk,"doing");function Xk({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Yo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[vn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(is,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(Xk,"Ready");function Zg({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(Xk,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:Jk(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(L,{name:"check",
size:12}):null,a("em",{children:Vk[p.state]})]},u))})]})}o(Zg,"BuildProgress");function Zk(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(Zk,"sections");function eb({plan:e}){let t=so.map(n=>[n,e.approved.includes(n)?ng(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...Zk(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:yn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${ue}`})]})]})}o(eb,"PlanSheet");function tb({plan:e,work:t,onWork:n}){let r=di.findIndex(([s])=>s===tg(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:di.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(L,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(tb,"PlanTrack");var eS=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function nb({questions:e,onSend:t}){let[n,r]=C(0),[s,i]=C(()=>e.map(()=>"")),l=G(null),c=n===e.length-1;I(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,m)=>m===n?p:h);i(
u),c?t(eS(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(nb,"QuestionForm");function tS({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${yn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),yn[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(tS,"SkipDialog");function rb({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=C(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:yn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(tS,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(rb,"Revie\
wBar");var nS={...Ws,"D-pad":["←","↑","↓","→"]},ob=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function rS({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:ob(nS[t.
button]??[])}),a("td",{children:ob([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(rS,"Controls");var sb=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function ib({brief:e}){return f("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),sb("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?sb("Controls",a(rS,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(ib,"BriefCard");var oS="ABCDEFGHIJKL";function sS({stage:e,option:t}){return e==="cover"?a(jn,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(sS,"Pictu\
re");function ab({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:yn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(sS,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:oS[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(ab,"OptionsCard");function gp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(gp,"LevelCard");function lb({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a(ib,{brief:c}):null:l==="art"?a(qg,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(gp,{tuning:c.tuning}):null:c.options?.length?a(ab,{onPick:so.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(lb,"StageCard");function cb({children:e}){let t=G(null);return I(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(cb,"PlanTa\
il");function iS(e,t,n){let r=so.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${yn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${al}${s}. Skip the rest of the reviews and build the\
 game.`:`${al}${s}.`}o(iS,"approvalMessage");function aS(e,t,n){let[r,s]=C(null),i=e?JSON.stringify(e):null,l=o(()=>i?wn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return I(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(aS,"usePlan");function db({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,m]=aS(p,u,p&&u?r?.items?.length??0:0),[g,b]=C(!1),[y,x]=C(null),[E,w]=C({}),A=h?.shown??null;if(I(()=>{x(null),w({})},
[A]),I(()=>{p&&!u&&c()},[u]),!h)return null;let S=h,v=so.includes(A)?S.cards[A]?.options??[]:[],N=!!A&&!u,M=Object.keys(E).length,R=N&&A==="art",K=N&&A==="level"?S.cards.level?.tuning??[]:[],k=o(async P=>{
let T=await wn({action:"approve",...p,pick:y,rest:P,review:S.review,stage:A}).catch(()=>null);T?.ok?s(iS(S,y,P)):D.notify({kind:"error",message:T?.error??"Could not approve it."}),m()},"approve"),_=null;
return S.building?_=a(Zg,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:S}):N&&!(l&&K.length)&&(_=a(lb,{game:t,notes:E,onPick:x,pick:y,plan:S,since:Wg(r?.items)})),{ask:S.questions.length&&!u?
a(nb,{onSend:o(P=>{s(P)},"onSend"),questions:S.questions},S.questions.join(`
`)):null,notes:R?E:null,onNotes:R?w:null,placeholder:N?"Or say what to change…":null,review:N?a(rb,{notes:M,onApprove:o(P=>{k(P)},"onApprove"),onNotes:o(()=>{s(zg(E)),w({})},"onNotes"),plan:S,ready:!v.
length||y!=null}):null,sheet:a(eb,{plan:S}),track:a(tb,{onWork:o(()=>b(!g),"onWork"),plan:S,work:g}),view:{aside:K.length?a(gp,{tuning:K}):null,quiet:!g,tail:_?a(cb,{children:_},S.building?"build":A):
null}}}o(db,"usePlanSession");var pb=0,bi=_t(!0),Rr=_t({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),ub=de(null),fb=de(null),hb=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function lS(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||D.state.gateway.get()!=="open"||!t.isActive()||hb(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?D.requestProfile(i.route,Tn,c,d):D.request(Tn,c,d),"queryFn")}).catch(
()=>{})}o(lS,"recoverOpen");function gb(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[q,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:hb(l)+ +(l.state.fetchStatus!=="idle")}]));fb.set({target:t,isCurrent:n,attempts:i})}
o(gb,"recoverPlayerOpens");function mb(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(mb,"unavailable");function ps({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=Oe(bi)&&d,h=_e(),m=Z(fb);Z(D.state.connectionId??ub),Z(D.state.profile??ub);let g=Ie(),[b,y]=C(null),[x,E]=C(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:mb(s,null),key:++pb})),
[w,A]=C(null),S=b?.key===x.key?b:null,v=mb(s,S),N=l&&u?cs(s,S):null,R=x.visit!==g&&(!S||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==
v||N&&N!==x.build,K=R&&r&&!!S&&w!==x.key,k=R&&!K?{target:c,visit:g,id:t,reload:n,enabled:r,empty:v,build:N,key:++pb}:x;k!==x&&E(k),I(()=>{K&&ya(()=>A(x.key))},[K,x.key,c,t,n,N]);let _=ae(()=>[q,"playe\
r",...e?[e]:[],k.id,k.reload,k.key],[e,k]),P=ye({queryKey:_,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:T,buildId:B,romSha256:O,builtAt:F}=P.data??
{};return I(()=>{if(!r||!u||!m)return;let U=h.getQueryCache().find({queryKey:_,exact:!0}),W=m.attempts.get(U);W&&(m.attempts.delete(U),lS(h,U,k.id,W,m))},[r,u,m,h,_,k.id]),I(()=>{r&&T&&y({key:k.key,url:T,
buildId:B,romSha256:O,builtAt:F})},[k.key,r,T,B,O,F]),{player:P,opened:`${k.target}:${k.id}:${k.reload}`}}o(ps,"usePlayerQuery");var cS={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function bp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(bp,"targetKind");function vl(e,t){let n=bp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":cS[n]??"Part of the screen"}o(vl,"targetLabel");function bb(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(bb,"targetRect");async function Mr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await pt(wm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Xe(n,"save screenshots")}}}o(Mr,"saveCapture");function dS(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(dS,"annotationText");async function Al(e,t,n,r=()=>!0){if(!t||At(t)||!r())return;let{path:s,failure:i}=await Mr(t,typeof n.image=="string"?n.image:"");r()&&(await fn(e,t,dS(t,n,s),r),i&&D.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(Al,"annotateGame");async function kl(e,t,n,r=()=>!0){if(!t||At(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await Mr(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await fn(e,t,c,r),l&&D.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(kl,"askAboutGame");function xb(e){let[t,n]=C({}),r=e.frame.annotating;return I(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Ke((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(ot.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(ot.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(ot.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(ot.MARK_REMOVE,{id:s}),"remove")}}o(xb,"useA\
nnotate");function yb(e){let t=bb(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(yb,"markPosition");function pS(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${bp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(pS,"markDetail");async function wb({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){D.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await Mr(t,d.image)),!!l())){if(!i()){c(u);return}uS({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(wb,"sendMarks");function uS({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${vl(u.
name,u.role)}`,image:u.image,detail:pS(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);Va(e,d,p),l&&D.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(uS,"attachMarks");var vb="[role^=menuitem]";function xp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=C(!1),d=G(null),p=G(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return I(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),m=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(vb)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",m,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(L,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):il(h,h.currentTarget,vb),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(L,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(L,{name:"check",size:12}):null]},h.id))}):null]})}o(xp,"BarMe\
nu");var Pr=Object.freeze(["fit",2,3,4]),Sl=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),mS=o(e=>({width:Qr*e,height:To*e}),"screenAt"),fS=o(e=>{let t=Qr*e/Ef;return{width:t,height:t/Sf}},"deviceAt");function hS(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(hS,"largestStep");function Ab(e,t,n){let r=e==="device"?fS:mS,s=hS(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Pr.filter(l=>l==="fit"||l<=s)}}o(Ab,"playerSize");function An({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(L,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(An,"BarButton");function kb({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:m,onFull:g,onClose:b}){let y=s.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
xp,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===y.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:y.name}):null,a(An,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(An,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${ue}`,onClick:u}),a(An,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(An,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(An,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(xp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Pr.map(x=>({id:x,checked:n.scale===x,disabled:!l.includes(x),label:Sl(x)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${ue}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(x=>{Pr.includes(x)?r({scale:x}):x==="ask"?p():m(x)},"onPick")}),a(An,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(An,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(kb,"ControlBar");function Sb({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(L,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(An,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(An,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(Sb,"AnnotateBar");function gS({mark:e,onColor:t}){let n=G(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(gS,"Colors");function bS({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:vl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:yb(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(L,{name:"close",size:12})})]}),e.colors?.length?
a(gS,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(bS,"MarkCard");function Eb({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(bS,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${ue}. Change its colours here to try them on the frozen frame.`})]})}o(
Eb,"AnnotatePanel");var xS=12,Kb=o(e=>String(e).trim().toLowerCase(),"keyOf"),yS={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},Nb={failed:0,untested:1,review:1,todo:2};function wS(e){
let t=o((s,i)=>(s??[]).map(l=>({key:Kb(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${Kb(s.id)}`,text:Qs(s),state:yS[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>Nb[s.state]-Nb[i.state])}o(wS,"reportChecks");var yp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function Cb(e,t,n={}){
let r=n[t]??yp(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of wS(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(Cb,"checklist");function Bb(e,t,n,r){let s=e[t]??yp(),i={...s.ticks};return r?i[n]=!0:delete i[n],Mb(
{...e,[t]:{...s,ticks:i}})}o(Bb,"withTick");function Rb(e,t,n,r){let s=e[t]??yp(),i={...s.ticks};return delete i[n],Mb({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(Rb,"withReport");function Mb(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,xS).map(n=>[n,e[n]]))}o(Mb,"trim");function Pb(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(Pb,"promptFor");function Tb(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(Tb,"messageFor");var _b="playtest",vS=40,Ib=o(e=>{let t=e.storage.get(_b,null);return t&&typeof t=="object"?t:{}},"readAll"),Qn=new Map,wp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function Db(e,t,n){for(let[
r,s]of[...Qn]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(Qn.delete(r),Qn.set(wp(e,t,n,d,p),s))}}o(Db,"bindPlaytest");function AS(e){let t=Qn.get(e)??de({entries:[],sending:!1});return Qn.delete(
e),Qn.set(e,t),Qn.size>6&&Qn.delete(Qn.keys().next().value),t}o(AS,"sessionFor");function kS(e,t,n,r){let s=Ib(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?Bb(i,n,c.key,!0):Rb(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(_b,Object.fromEntries([...l.slice(-(vS-1)),[t,i]]))}o(kS,"remember");function Ob({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=C(()=>AS(s)),{entries:p,sending:u}=Z(d),h=G(!1);I(()=>(h.current=!0,()=>{h.current=!1}),[]);let m=p.map(([,w])=>w).filter(w=>w.text.trim()),g=Ib(e)[t.id],b=ae(
()=>Cb(r,n,n?g:{}),[r,n,g]),y=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),x=o((w,A)=>{let S=d.get();if(S.sending)return;let v=new Map(S.entries);A?v.set(w,A):v.delete(w),d.set(
{entries:[...v],sending:!1})},"update"),E=o(async()=>{if(!l()||d.get().sending||!m.length)return!1;let w=c.current,A=o(()=>h.current&&w&&c.current===w&&l(),"current"),S=[];d.set({entries:p,sending:!0});
try{for(let[M,R]of m.entries()){if(!R.image)continue;if(!A())return!1;let{path:K,failure:k}=await Mr(t,R.image);if(!K)return D.notify({kind:"warning",message:"Could not attach frame: "+k}),!1;let _="F\
rame "+(M+1);S.push({path:K,name:_,image:R.image,detail:_+" for item "+(M+1)+": "+K})}if(!A())return!1;let v=Tb(t,n,m);return await i(v,v,S,{mustLand:!0,retryInPlayer:!0,onBound:_h})?(d.set({entries:[],
sending:!1}),n&&kS(e,t.id,n,m),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:m,items:b,pending:y,update:x,drafts:new Map(p),sending:u,send:E}}o(Ob,"usePlaytest");var xi=o((e,t)=>({x:Math.max(0,Math.min(Qr-1,Math.floor(e))),y:Math.max(0,Math.min(To-1,Math.floor(t)))}),"position");function vp({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Qr*100+"%",top:(e.y+.5)/To*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(vp,"Pin");function Gb({capture:e,cancel:t}){let[n,r]=C(e.pin),s=G(null);return I(()=>{s.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??xi(80,72);r(xi(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??xi(80,72):xi(Qr*(c.clientX-d.left)/d.width,To*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(vp,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:xi(80,72)),children:[a(L,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(Gb,"PinEditor");var kn={key:null,text:"Report issue"},Fb={text:"",image:"",pin:null},SS=o(e=>e.state!=="done"&&e.state!=="reported","available");function Lb({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(vp,{point:e.pin})]}):null}o(Lb,"Thumbnail");function ES({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return f(ea,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(Lb,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??kn),children:a(L,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(L,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(L,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(L,{name:"send",size:14}),
"Send feedback"]})]})]})}o(ES,"Review");function KS({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(SS(i)?i.
state==="todo"?1:0:2)===r);return s.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(L,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(KS,"CheckList");function jb(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:m,items:g,pending:b,update:y,send:x,sending:E}=Ob(e),[w,A]=C("question"),[S,v]=C(null),[N,M]=C(!1),R=G(null),[K,k]=C(!1),_=G(null),P=G(null),T=b.filter(fe=>!m.get(fe.key)?.text.trim()),B=S??T[0]??
b[0]??kn,O=B===kn,F=m.get(B.key)??Fb,U=O?{text:kn.text,replies:[]}:Pb(B,s),W=w==="review"&&h.length>0,H=w==="list"||!W&&!S&&!b.length&&g.length>0,$=b.findIndex(fe=>fe.key===B.key),oe=!N&&!O&&b.slice($+
1).find(fe=>!m.get(fe.key)?.text.trim()),J=h.length,Y=E||K,re=c&&O&&!H&&!W;le(()=>{re&&(R.current=m.get(null))},[re]);let se=o((fe,Ee=!1)=>{v(fe),M(Ee),A("question"),d(!0)},"select"),ne=o(()=>{A("revi\
ew"),d(!0)},"showReview"),Ne=o(fe=>{v(B);let Ee={item:O?null:B,question:U.text,...F,...fe},$e=Ee.choice==="Other"?"":Ee.choice;Ee.text=[$e,Ee.note?.trim()].filter(Boolean).join(" · "),y(B.key,Ee)},"c\
hange"),j=o(()=>{oe?se(oe):J?ne():(v(null),d(!1))},"next"),X=o(async(fe,Ee=B)=>{let $e=p.current,et=m.get(Ee.key);k(!0);try{let Ue=fe&&et?.image||await t.snap();if(!$e||p.current!==$e)return;if(!Ue){D.
notify({kind:"warning",message:"The game frame could not be captured."});return}let Te=o(ee=>y(Ee.key,{...Fb,item:Ee===kn?null:Ee,question:Ee===kn?kn.text:U.text,...et,image:Ue,pin:ee}),"apply");v(Ee),
fe?l({image:Ue,pin:et?.pin,apply:Te}):Te(null)}finally{k(!1)}},"capture"),te=o(()=>{se(kn),n&&!m.get(null)?.image&&X(!1,kn)},"reportIssue"),we=o(()=>{y(null,R.current),v(null),N?ne():d(!1)},"cancelIss\
ue"),xe=o(async()=>{await x()&&(v(null),A("question"),d(!1))},"submit");I(()=>{if(!c||!P.current)return;let fe=P.current;return yt(()=>fe.scrollIntoView?.({block:"nearest"}),fe)},[c]);let De=O||F.choice===
"Other"||F.addNote||F.image||N;I(()=>{c&&De&&!Y&&!W&&!H&&_.current?.focus()},[c,De,Y,W,H,B.key]);let Ye=J?f("button",{type:"button",className:"cs-b-link",onClick:ne,children:[a(L,{name:"note",size:14}),
" Review (",J,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"cs-b-pm-btn","aria-label":"Playtest",onClick:()=>se(null),children:[a(L,{name:"c\
hecklist",size:14}),"Playtest",T.length?a("span",{className:"cs-pt-badge",children:T.length}):null]}),i?a("span",{className:"cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Ye,f(
"button",{type:"button",className:"cs-ip-btn",disabled:Y,onClick:te,children:[a(L,{name:"flag",size:14}),"Report issue"]})]});let be=o(()=>{T.length?se(T[0]):g.length?A("list"):d(!1)},"back"),Re=o(fe=>{
y(fe.item?.key??null,null),J===1&&se(fe.item??kn)},"remove");return f("fieldset",{ref:P,className:"cs-pt-panel",disabled:Y,"aria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[
a("b",{children:W?"Review feedback":H?"All checks":O?"Report issue":"Playtest"}),W&&r?f("span",{className:"cs-b-bn",children:["Build #",r]}):null,!H&&!W&&$>=0?f("span",{className:"cs-pt-progress",children:[
$+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!W&&!H&&g.length?f("button",{type:"button",className:"cs-b-link",onClick:()=>A("list"),children:["All checks (",g.length,")"]}):null,W?null:
Ye,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(L,{name:"chevron-down",size:14})})]}),W?a(ES,{answers:h,edit:fe=>se(fe,!0),remove:Re,send:xe,
enabled:u,back:be}):H?a(KS,{items:g,choose:fe=>se(fe)}):f(ea,{children:[O?null:f(ea,{children:[a("div",{className:"cs-pt-question",children:U.text}),a("div",{className:"cs-pt-row",children:[...U.replies,
"Other"].map((fe,Ee)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":F.choice===fe,onClick:()=>Ne({choice:fe,outcome:fe==="Other"?null:Ee===0?"works":"issue"}),children:fe},fe))})]}),
De?f("div",{className:"cs-pt-entry",children:[a(Lb,{answer:F}),a("textarea",{ref:_,"aria-label":"Playtest feedback",maxLength:1e3,placeholder:"What happened?",rows:2,value:F.note??"",onChange:fe=>Ne({
note:fe.target.value,addNote:!0})}),F.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove frame",onClick:()=>Ne({image:"",pin:null}),children:a(L,{name:"close",size:14})}):null]}):
null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{X(!0)},children:[a(L,{name:"location",size:14}),F.pin?"Edit pin":"Pinpoint"]}),F.
image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{X(!1)},children:a(L,{name:"device-camera",size:14})}),!De&&F.choice?f("button",{type:"bu\
tton",className:"cs-ip-btn",onClick:()=>Ne({addNote:!0}),children:[a(L,{name:"note",size:14}),"Add note"]}):null,a("span",{className:"cs-grow"}),O?a("button",{type:"button",className:"cs-ip-btn",onClick:we,
children:"Cancel"}):F.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(B.key,null),children:"Clear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:j,children:"Skip"}),F.text.
trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:j,children:[oe?"Save & next":"Review",a(L,{name:"arrow-right",size:14})]}):null]})]})]})}o(jb,"PlaytestPanel");var NS=["Left","Up","Down","Right"],CS=["A","B","Start","Select"];function BS(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of NS){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===Ws[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...CS.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(BS,"rows");function Ub({controls:e,bindings:t=Ws,frameRef:n,active:r}){let[
s,i]=C([]);return I(()=>{if(!r){i([]);return}let l=o(c=>{if(!n.current||c.source!==n.current.contentWindow)return;let d=c.data;d?.cs===kt.KEYS&&Array.isArray(d.keys)&&i(d.keys.slice(0,12)),d?.cs===kt.
LISTENING&&i([])},"listen");return window.addEventListener("message",l),()=>window.removeEventListener("message",l)},[r,n]),a("aside",{className:"cs-pc","aria-label":"PC controls",children:f("div",{className:"\
cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(L,{name:"record-keys",size:16}),"PC controls"]}),BS(e,t).map(({label:l,button:c,keys:d,pad:p})=>f("div",{className:"cs-pc-row",children:[
f("div",{className:"cs-pc-name",children:[l||c,l&&l!==c?a("span",{children:c}):null]}),a("div",{className:"cs-pc-caps",children:d.map(u=>a("div",{className:p?"cs-pc-pad":"",children:u.map(h=>a("kbd",{
className:r&&s.includes(h)?"held":"",children:h},h))},u[0]))})]},c))]})})}o(Ub,"PcControls");var qb="inlinePlayer",zb={view:"screen",scale:"fit",finish:"",panel:!1},Ap=de(null);function $b(e){let t={...zb,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Pr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:zb.finish,panel:t.panel===!0}}o($b,"clean");var Wb=o(e=>Ap.get()??$b(e.storage.get(qb,null)),"current");function El(e){
let t=Z(Ap)??Wb(e),n=Ke(r=>{let s=$b({...Wb(e),...r});e.storage.set(qb,s),Ap.set(s)},[]);return[t,n]}o(El,"usePlayerPrefs");async function RS({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await Mr(e,n);s()&&(i?Va(t,[{key:i,path:i,name:"this frame"}],r):(Fo(t,r),D.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(RS,"attachFrame");async function Hb({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await RS({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(Hb,"askAboutMoment");var MS=300,PS=220,Yb=176,Qb=16,TS=760,_S=.74;function IS(e){let[t,n]=C({width:0,height:typeof window>"u"?800:window.innerHeight});return le(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=yt(s,r);return window.addEventListener("resize",s),s(),()=>{i?.(),window.removeEventListener("resize",s)}},[]),t}o(IS,"useRoom");function DS(e){let[t,n]=C(!1);
return I(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},
[]),t}o(DS,"useFullScreen");function us({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,onFrame:d}){let p=`build:${t.id}`,u=Z(Lt),h=u===p,m=Oe(ma);I(()=>{(u===null||u==="page")&&jt(p)},
[u,p]),I(()=>()=>hn(p),[p]);let[g,b]=C(0),[y,x]=El(e),E=m(),w=Oe(bi)&&E,{key:A,canUseBackend:S}=Oe(Rr),{player:v,opened:N}=ps({scope:"build",id:t.id,reload:g,game:t,queryFn:fa(t.id,m),enabled:h,canRequest:E,
followBuild:!0,target:A}),M=G(null),R=G(null),K=Ke(Ge=>{R.current=Ge,d(Ge)},[d]),k=G(null),_=`${N}:${v.data?.buildId??v.data?.romSha256}`,P=h&&v.data?.url?`${_}:${v.data.url}`:null,T=G([]);I(()=>{let Ge=T.
current.filter(Le=>Le.frame===R.current);if(T.current=w?[]:Ge,w)for(let Le of Ge)Le.submit()},[P,w]);let[B,O]=C(null),F=B&&B.frame===P&&h?B:null,U=dr({ctx:e,frameKey:P,frameRef:R,scopeRef:M,visible:h&&
!F}),W=xb(U),{aside:H}=Oe(kr),[$,oe]=C(()=>!H&&y.panel),[J,Y]=C(!1),re=IS(M),se=DS(k),ne=!!H&&!W.active&&!$,Ne=re.width<(W.active?TS:Yb+320+2*Qb),j=wp(A,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),
X=G(y.panel);I(()=>{X.current!==y.panel&&(X.current=y.panel,oe(y.panel))},[y.panel]),I(()=>O(null),[P,j]),I(()=>{if(!W.active)return;let Ge=o(Le=>{Le.key==="Escape"&&!Le.target?.closest?.("textarea, i\
nput")&&W.cancel()},"escape");return window.addEventListener("keydown",Ge),()=>window.removeEventListener("keydown",Ge)},[W.active]);let te=v.data?.skins??[],we=G(null),xe=o(Ge=>te.some(Le=>Le.id===Ge),
"has"),De=we.current?.frame===P?we.current.id:null,Ye=xe(y.finish)?y.finish:De??v.data?.skin??"";xe(Ye)&&(we.current={frame:P,id:Ye});let be=ae(()=>`view=${y.view}&color=${Ye}`,[P]),Re=!!v.data?.url&&
U.frame.ready,fe=o(()=>{U.send(ot.VIEW,{view:y.view}),U.send(ot.FINISH,{id:Ye})},"sync");I(()=>{Re&&fe()},[Re,y.view,Ye]);let Ee=$&&!F&&!W.active,$e=Ne?0:ne?PS:W.active?MS:Yb,et=se?{width:screen.width,
height:screen.height}:{width:Math.max(160,re.width-$e-2*Qb),height:Math.max(144,Math.round(re.height*(Ee?.38:_S)))},Ue=Ab(y.view,y.scale,et);I(()=>{ne&&M.current?.scrollIntoView?.({block:"end"})},[ne,
Ue.height]);let Te={onAsk:o(()=>{Hb({bridge:U,game:t,stored:n,canUseBackend:S})},"onAsk"),onAnnotate:W.start,onShot:o(()=>U.press("screenshot"),"onShot")},ee=o(async()=>{let Ge=R.current;if(Ge){Y(!0);
try{await wb({bridge:U,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:S,sameFrame:o(()=>R.current===Ge,"sameFrame"),defer:o(Le=>T.current.push({frame:Ge,submit:Le}),"defer")})}finally{Y(
!1)}}},"done"),me=a(Ub,{controls:t.card?.controls,bindings:U.frame.buttons,frameRef:R,active:Re&&!F&&!U.frame.paused},_),Me=W.active?a(Eb,{annotate:W,layout:Ne?"tabs":"side"}):ne?f("div",{className:"c\
s-ip-aside",children:[me,H]}):me,he=v.data?.url&&a(jb,{bridge:U,build:i?.n,canUseBackend:S,ctx:e,enabled:w&&Re,frameRef:R,game:t,note:r,onSend:l,open:$,ready:Re,report:s,sessionKey:j,setOpen:oe,onPin:o(
Ge=>O({...Ge,frame:P}),"onPin")},j),ie=W.active?a(Sb,{busy:J,count:W.marks.length,onCancel:W.cancel,onDone:o(()=>{ee()},"onDone"),title:t.title}):a(kb,{...Te,fits:Ue.fits,finish:Ye,frame:U.frame,build:i?.
n,onClose:c,onFull:o(()=>{k.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Ge=>Ge==="restart"?U.press("restart"):U.press("record-video"),"onMore"),prefs:y,ready:Re,setPrefs:x,skins:te,
title:t.title}),ze=h?f("div",{className:F?"cs-ip-stage marking":"cs-ip-stage",children:[a(Cr,{game:t,onRefresh:o(()=>b(Ge=>Ge+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-\
ip-screen","data-view":y.view,inert:F?!0:void 0,ref:k,children:a("div",{className:"cs-ip-fit",style:{width:`${Ue.width}px`,height:`${Ue.height}px`},children:a(Br,{ctx:e,frameKey:_,frameRef:K,game:t,player:v,
query:be,ready:Re,visible:!0})})}),F?a(Gb,{capture:F,cancel:o(()=>O(null),"cancel")}):null]}):a(ds,{onBring:o(()=>jt(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.
title}`,className:`cs-ip${Ne?" narrow":""}${Ee?" testing":""}`,ref:M,children:[F?null:ie,f("div",{className:"cs-ip-body",children:[ze,Ne?null:Me]}),Ne?Me:null,a("div",{hidden:!!(F||W.active||!h),children:he})]})}
o(us,"InlinePlayer");var OS=new Set(["project_create","project_create_blank","project_select"]);function Vb(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(OS.has(lt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Vb,"rootOf");var Kl=/\s*\((recommended|suggested)\)\s*$/i;function GS({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=C({}),[l,c]=C({}),[d,p]=C(!1),u=r.every(b=>s[b.qid]),h=o((b,y)=>i(x=>({...x,[b]:y})),"pick"),m=G(null);I(()=>{let b=o(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let E=Number(y.key),w=r.find(S=>!s[S.qid])??r[r.length-1],A=Array.isArray(w?.choices)?w.choices:[];E>=1&&E<=A.length&&(y.preventDefault(),h(w.qid,A[E-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await Ud(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,E)=>{let w=Kl.test(x),A=x.replace(Kl,"");return f("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:E+1}),a("span",{className:"cs-grow",children:A}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let E=x.target.value;c(w=>({...w,[b.qid]:E})),h(b.qid,E.trim()?E:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(z,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${ue} is waiting for you`}),a(z,{onClick:o(()=>xn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(GS,"BuildQuestions");function Jb({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Xs[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(L,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${ue} needs your OK`:`${ue} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(z,
{onClick:o(()=>{Ud(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Xs[i]},i)),a("span",{className:"cs-grow"}),a(z,{onClick:o(()=>xn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(GS,{item:t,stored:e})]})}o(Jb,"BuildPromptCard");function Xb({chat:e,onStop:t}){let n=Xt(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${ue} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${ue} is ${Nt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${ue} is writing`:e.activity==="compacting"?`${ue} is tidying up the conversation`:e.activity==="prepa\
ring"?`${ue} is getting the next step ready`:`${ue} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${ue} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:ei(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(z,{onClick:o(()=>xn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(z,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Xb,"BuildStatus");var FS=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Zb(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(FS)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(Zb,"readingPlace");var Nl=new Map;function ex(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
Nl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):Nl.delete(e)}o(ex,"keepPlace");function kp(e,t,n){let r=t.findIndex(s=>s.key===Nl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(kp,"placeLimit");function tx(e,t){let n=Nl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(tx,"returnToPlace");function nx(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(nx,"firstSend");function rx(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(rx,"settleEntries");var LS={added:"+",changed:"~",removed:"−"};function ox(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Qo(r)?r:Vo(t,r));return s?{path:s,version:n,kind:Wn(s),step:e.text}:null}o(ox,"changeImage");
function sx(e,t){let n=cl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:ox(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&sp.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:ut(u),unlisted:!0,image:ox({asset:u,text:ut(u)},t,c)}))],edited:l,primary:i}}o(sx,"buildCardArt");function jS({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=ur(t?e:null,c),u=ur(e,d),h=Oe(Ut),[m,g]=C(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let y=u.asset.sprite?.name||u.asset.name,
x=o(async()=>{g("busy");try{let A=await Fe(Xu,{path:e,root:h,version:p.asset.versionId},2e4);if(!A?.ok)throw new Error(A?.error??"It could not be put back.");ka(e,A.path),g("undone")}catch(A){g(null),
D.notify({kind:"error",message:`Could not undo ${y}: ${ce(A).message}`})}},"undo"),E=o((A,S,v)=>a("button",{"aria-label":b?`Look closer at ${S.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(N=>i?.({path:e,version:v?d:c,kind:Wn(e),step:S},N.currentTarget),"onClick"),type:"button",children:a(yr,{loaded:A})}),"side"),w=b&&r&&m!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?E(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,E(u.asset,b?"A\
fter":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&m!=="undone"?a(z,{disabled:m==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&m!==
"undone"?a(z,{disabled:m==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),w&&m==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(z,{onClick:o(()=>l?.(`I put back the earlier version of ${ut(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(jS,"BeforeAfter");function ix({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:LS[e.kind]??"~"}),e.image?a(si,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(ix,"ChangeRow");function US({change:e,onOpen:t}){let{state:n}=ur(e.image.path,
e.image.version);return n==="none"?null:a(ix,{change:e,onOpen:t})}o(US,"UnlistedRow");function zS({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?US:
ix,{change:n,onOpen:t},r))})}o(zS,"ChangeList");function ax({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(L,{name:e,size:13})})}o(ax,"Mark");function Sp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a(ax,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(Sp,"Lines");function ms({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(ms,"Section");function lx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:m,playLabel:g}){let[b,y]=C(!1),x=s?.state==="failed",{changes:E,edited:w}=e,{tested:A,failed:S,untested:v}=Uf(l),N=l?.notes??
[],M=l?.difficulty,R=i.unfinished,K=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?ut(t):"Done"),k=l?.summary,_=[...new Set([t,...w])].filter(Boolean),P=[[A.length,"check","ok","play-tested"],
[S.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[N.length,"warning","warn",N.length===1?"note":"notes"]].filter(([F])=>F),T=k||E.length||P.length||M||R||n,B=_.map(F=>a(jS,
{actions:d&&!u,alone:!s&&F===t,from:i.startedAt,onOpen:h,onSend:m,path:F,to:i.endedAt},F)),O=p&&!x;return f("div",{className:x?"cs-b-bc bad":O?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...O?B:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:O?K:void 0,children:K}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?qo(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,R?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...O?[]:B,P.length?a("ul",{className:"cs-b-bc-counts",
children:P.map(([F,U,W,H])=>f("li",{children:[a(ax,{icon:U,tone:W}),a("b",{children:F}),a("span",{children:H})]},H))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${ue} to fix it`})}):null,T?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>y(!b),"onClick"),type:"button",children:["Details",a(L,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[k?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:k}):null,R?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[R.reason,R.notCurrent,...R.notVerified].
filter(Boolean).map((F,U)=>a("p",{children:F},U))]}):null,E.length?a(ms,{heading:E.every(F=>F.kind==="added")?"Made":"Changed",wide:!0,children:a(zS,{changes:E,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,A.length?a(ms,{heading:"Play-tested",wide:!0,children:a(Sp,{icon:"check",lines:A,tone:"ok"})}):null,S.length?a(ms,{heading:"Failed",wide:!0,children:a(Sp,{icon:"close",
lines:S,tone:"bad"})}):null,v.length?a(ms,{heading:"Not tested",children:a(Sp,{icon:"circle-large",lines:v,one:!0})}):null,N.length?a(ms,{heading:"You might notice",children:N.map((F,U)=>a("p",{children:F},
U))}):null,M?a(ms,{heading:"Difficulty",children:a("p",{children:M})}):null]}):null]})}o(lx,"BuildCard");function cx({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>Fo(e,n),"onClick"),type:"button",children:n},n))})}o(cx,"NextSteps");function dx({frames:e,onOpen:t}){let[n,r]=C(0),[s,i]=C(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=St(c.path,c.version),p=l===e.length-1;return I(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(si,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(L,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(dx,"FrameReplay");function px({helper:e,now:t}){let n=$n(e,t),r=vg(e),s=[e.model?["Model",st(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Sr(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(px,"HelperCard");function Cl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=wg(e),time:c=null}){let[d,p]=C(!1),u=hl[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(ao,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Sr($n(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
L,{name:"chevron-right",size:12})})]}),d&&s?a(px,{helper:e,now:t}):null]})}o(Cl,"HelperRow");function WS({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(WS,"Summary");function ux({helpers:e,stored:t,picked:n=null}){
let[r,s]=C(!1),i=e.some(d=>d.status==="working"),l=Xt(i),c=e.map(d=>a(Cl,{helper:d,now:l,onOpen:o(()=>Da(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(ao,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(WS,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Sr(Ag(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(L,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(ux,"HelperGroup");function mx({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Cl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Da(n,e.helper):null,time:qo(t),title:s})})}o(mx,"HelperNotice");function fx({helpers:e,stored:t}){let[n,r]=C(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await La(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(z,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(fx,"HelperWaiting");var qS="800px 0px",hx=new WeakMap;function $S(e,t){let n=e.closest(".cs-b-tx"),r=hx.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:qS})},hx.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o($S,"whenNear");function gx(){let e=G(null),[t,n]=C(
typeof IntersectionObserver!="function");return I(()=>t||!e.current?void 0:$S(e.current,()=>n(!0)),[t]),[e,t]}o(gx,"useNearView");var HS=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function bx(e){let[t,n]=C({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
HS()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(bx,"useFoldBody");var Bl="cs-b-fold";function YS({text:e}){let t=G(null),[n,r]=C(!1),[s,i]=C(!1),l=G(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");le(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),le(()=>yt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(Bl,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(YS,"Thought");function Rl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(L,{name:t?"thinking":"comment",size:12})}),t?a(YS,{text:e.text.trim()}):
a($t,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(Rl,"Said");function QS({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(L,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Kl,"")},r))}):null]})}o(QS,"Answered");function po({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?ei(e-t):""}),n]})}o(po,
"TraceRow");function VS({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Zo,{asset:n})},`${n.path}\
#${n.version}`))})}o(VS,"AssetStack");function yi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Zi(),[u,h]=oi(c&&`fold:${c}`,null),m=u?.live===
t?u.shown:t&&!d,g=bx(m&&e.entries.length>0),b=G(null),y=G(!1);le(()=>{let K=b.current?.parentElement.nextElementSibling;!m&&y.current&&(y.current=!1,b.current.focus()),K&&(K.inert=!m)},[m]);let x=e.steps.
length,E=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(L,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),A=n&&r?Wo(r-n):null,S=t?e.running?Nt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",N=new Map;for(let K of e.assets){let k=N.get(K.version)??
[];k.push(K),N.set(K.version,k)}let M=cl(e,i),R=g.drawn?e.entries.map((K,k)=>K.type==="step"?a(po,{at:K.tool.startedAt,since:n,children:a(io,{assets:N.get(K.tool.id)??[],freshFrom:E,named:!0,onOpenAsset:l,
tool:K.tool})},K.tool.id??`step${k}`):a(po,{at:K.item.at,since:n,children:K.type==="asked"?a(QS,{item:K.item}):a(Rl,{item:K.item,onOpenAsset:l,root:i,thought:K.type==="thought"})},`${K.type}${k}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),S?a("b",{children:S}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a($o,{since:n})}):A?a("span",{className:"cs-b-dur",children:A}):null,a(L,{name:m?"chevron-down":"chevron-right",size:12})]}),M.length&&!m?f("button",{"aria-la\
bel":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(K=>l?.(M[0],K.currentTarget),"onClick"),type:"button",children:[a(VS,{assets:M}),a("\
span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:o(()=>y.current=!1,
"onBlur"),onFocus:o(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:R})})}):null]})}o(yi,"Worked");function xx({user:e,notice:t=null,stored:n}){return e.notice?a(mx,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Ha,{item:r},mr(r)))}):null,a("span",{children:e.text})]})}o(xx,"UserMessage");function JS({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:E,helpers:w=null,pickedHelper:A=null}){let S=w?.helpers??[],v=cg(pi(e,d),w?.stepIds??
[]),N=S.filter(be=>be.status==="working"&&(be.waited||!t)),M=e.user,R=v.end,K=R?.at??null,k=t||e.items.length>0,_=M?.at??R?.startedAt??null,P=Oe(kr).quiet,T=t||!P&&v.entries.length>0,B=R?.status==="co\
mplete"&&l?.state==="failed"?"error":R?.status??null,O=v.report,F=!t&&(l||O),U=t?null:sx(v,d),W=l?.state==="failed"?null:U?.primary,H=v.frames,$=H.at(-1)??null,oe=[...v.assets];for(let be of[...H,...ci(
v.replies,d),...U?.changes.map(Re=>Re.image)??[]])be&&!oe.some(Re=>Re.path===be.path&&Re.version===be.version)&&oe.push(be);let J=G(null);J.current=oe;let Y=Ke((be,Re)=>{let fe=J.current,Ee=fe.findIndex(
$e=>$e.path===be.path&&$e.version===be.version);Ee===-1?y([...fe,be],fe.length,Re):y(fe,Ee,Re)},[y]),re=h&&!s,[se,ne]=gx(),Ne=!t&&l?.state!=="failed"&&!W&&$?a(dx,{frames:H,onOpen:Y}):null,j=W?l?[]:[W]:
Ne?H.map(be=>be.path):[],X=null,te=null;i&&c&&(s?te=F?a("span",{children:`Playable again when ${ue} finishes`}):null:re?X=a(us,{onSend:x,build:l,ctx:p,game:c,note:v.note,onClose:g,onFrame:b,report:O,stored:u},
`player:${c.id}`):vn(c)?X=a(co,{game:c,onPlay:m,state:"ready"}):X=a(co,{game:c,state:"unplayable"}));let we=re||F||W?null:X,xe=F||W?a(lx,{art:U,primary:W,replay:Ne,play:re?null:X,at:K,build:l,chatBusy:s,
isLast:E,line:!!l&&!i,onOpenAsset:Y,onSend:x,parts:{...v,startedAt:_??null,endedAt:R?.at??null},playLabel:te,report:O}):Ne,De=v.outro.map((be,Re)=>a($t,{item:be,featuredPaths:j,onOpenAsset:Y,root:d},`\
o${Re}`)),Ye=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:se,children:[M?a(xx,{notice:w?.notice,stored:u,user:M}):null,...e.items.filter(be=>be.kind==="user"&&be.followup).
map((be,Re)=>a(xx,{user:be},be.submission??`followup${Re}`)),k?f("div",{className:"cs-b-her",children:[M?.model&&r&&(M.model!==r.model||(M.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${st(
M.model).name}${M.effort?` · ${rs(M.effort)}`:""}`}):null,...v.intro.map((be,Re)=>a($t,{item:be,featuredPaths:j,onOpenAsset:Y,root:d},`i${Re}`)),T?a(yi,{endedAt:R?.at??null,folded:P,foldKey:u&&`${u}:${e.
key}`,live:t,onOpenAsset:Y,parts:v,root:d,startedAt:_??n??(t?Date.now():null),status:B},"worked"):null,S.length?a(ux,{helpers:S,picked:A,stored:u},"helpers"):null,N.length?a(fx,{helpers:N,stored:u},"w\
aiting"):null,...De,xe,re?X:null,we&&v.note?f("div",{className:"cs-b-bc",children:[we,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):we,...v.errors.map(
(be,Re)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(L,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:be.
text}),E&&!s&&be.resend?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>x(be.resend.text,be.resend.shown,be.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):
null]},`e${Re}`)),v.buildFailed&&!t&&!F?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(L,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"\
cs-small",children:v.buildFailed}),E&&!s?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`\
Ask ${ue} to fix it`})}):null]}):null,R?.status==="interrupted"&&E&&!s?f("div",{className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still pl\
ays."}),a(z,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,E&&!s&&!t?a(cx,{stored:u,suggestions:O?.suggestions}):null]}):null]});
return a(kd.Provider,{value:!ne,children:Ye})}o(JS,"TurnView");var XS=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),yx=ar(JS,(e,t)=>XS(e.turn.items,t.turn.items)&&e.turn.user===t.
turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===
t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===
t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var fs=40,wx=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function vx({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let m=Oe(kr),g=t?.items??[],b=ae(()=>qn(g),[g]),y=G(new Map),x=ae(()=>{let j=new Map;for(let X of ll(b)){let te=JSON.stringify(X),we=y.current.get(X.key),xe=we&&we.sig===te?we.build:X;y.current.set(X.
key,{sig:te,build:xe}),j.set(X.index,xe)}return j},[b]),E=G(new Map),w=ae(()=>{let j=new Map;for(let[X,te]of pl(b,t?.helpers)){let we=JSON.stringify(te),xe=E.current.get(X);E.current.set(X,xe&&xe.sig===
we?xe:{sig:we,bundle:te}),j.set(X,E.current.get(X).bundle)}return j},[b,t?.helpers]),A=Z(Lo),S=ae(()=>A?.stored===n?ul(w,A):null,[w,A,n]),v=Oe(Ut),N=G(null),M=G(!0),[R,K]=C(!1),[k,_]=C(()=>kp(n,b,fs)??
fs),P=G(!1),T=!!t?.busy;le(()=>{let j=kp(n,b,fs);P.current=j!==null,M.current=j===null,_(j??fs),K(j!==null)},[n]),le(()=>{nx(g)||rx(N.current)},[n,k]);let B=G(null);le(()=>{let j=N.current;j&&(P.current?
(P.current=!1,tx(n,j),F()):B.current!=null?(j.scrollTop=j.scrollHeight-B.current,B.current=null):M.current?j.scrollTop=j.scrollHeight:K(!0))},[g,t?.queued,k]);let O=G(null),F=o(()=>{O.current=Zb(N.current)},
"noteReading");I(()=>{let j=N.current,X=j?.firstElementChild;if(!X||typeof ResizeObserver!="function")return;let te=new ResizeObserver(()=>{let xe=O.current;B.current==null&&(M.current?j.scrollTop=j.scrollHeight:
xe?.node.isConnected&&(j.scrollTop+=xe.node.getBoundingClientRect().top-j.getBoundingClientRect().top-xe.offset,M.current=!!xe.closing&&wx(j),K(De=>De&&!M.current)))}),we=o(xe=>{M.current=!1,O.current=
{...xe.detail,node:xe.target,offset:xe.target.getBoundingClientRect().top-j.getBoundingClientRect().top}},"hold");return te.observe(X),j.addEventListener(Bl,we),()=>{te.disconnect(),j.removeEventListener(
Bl,we)}},[n]);let U=o(()=>{let j=N.current;j&&(M.current=wx(j),F(),ex(n,j,M.current),M.current&&R&&K(!1))},"onScroll"),W=o(()=>{let j=N.current;M.current=!0,K(!1),j?.scrollTo?.({behavior:"smooth",top:j.
scrollHeight})},"jump"),[H,$]=C(null);I(()=>{if(!u)return;let j=b.findIndex(te=>te.key===u.key);if(j===-1)return;if(j<b.length-k){_(b.length-j);return}let X=N.current?.querySelector?.(`[data-turn="${u.
key}"]`);X&&(h(null),M.current=!1,X.scrollIntoView?.({block:"start"}),F(),$({node:X}))},[u,k,b,h]),I(()=>{if(!H)return;let{node:j}=H;j.setAttribute("data-flash","true");let X=setTimeout(()=>j.removeAttribute(
"data-flash"),1600);return()=>{clearTimeout(X),j.removeAttribute("data-flash")}},[H]);let oe=Oe(Er),J=Ke((j,X,te)=>oe({assets:j,index:X,opener:te}),[oe]),Y=ae(()=>{for(let j=b.length-1;j>=0;j-=1)if(og(
b[j]))return j;return-1},[b]),re=Math.max(0,b.length-k),se=b.length-1,ne=ae(()=>{let j=[],X=null;return b.forEach((te,we)=>{j[we]=X,te.user?.model&&(X={model:te.user.model,effort:te.user.effort??""})}),
j},[b]),Ne=ml(t);return a(ui.Provider,{value:Ne,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:U,ref:N,children:f("div",{className:"cs-b-col",children:[re>0?
a("div",{className:"cs-b-earlier",children:a(z,{onClick:o(()=>{let j=N.current;B.current=j?j.scrollHeight-j.scrollTop:null,_(X=>X+fs)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(re,
fs)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(re).map((j,X)=>{let te=re+X;return a(yx,{build:x.get(te)??null,chatBusy:T,ctx:e,game:te===Y?r:null,isLast:te===se,helpers:w.get(j.key)??
null,pickedHelper:w.get(j.key)?.helpers.includes(S)?S:null,latestBuild:te===Y,live:T&&te===se,turnStartedAt:T&&te===se?t?.turnStartedAt??null:null,previousModel:ne[te]??null,onClosePlayer:l,onFrame:c,
onOpenAsset:J,onPlay:i,onSend:d,playerOpen:te===Y&&s,root:v,stored:n,turn:j},j.key)}),...Fd(t).map((j,X)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.
length?"Waiting · sent when you continue":`Queued · ${ue} reads this when it finishes`}),a("span",{children:j.text})]},`q${X}`)),t?.lost?.length&&!T?a(ZS,{chat:t,stored:n},"lost"):null,Y===-1&&(s||vn(
r))&&b.length&&!T?a("div",{className:"cs-b-her",children:s?a(us,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(co,{game:r,onPlay:i,state:"ready"})}):null,m.tail]})}),
R?f("button",{className:"cs-b-jump",onClick:W,type:"button",children:[a(L,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(vx,"Transcript");function ZS({chat:e,stored:t}){let n=Fd(e).length,r=Sa();
return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(L,{name:"debug-pause",size:14}),a("b",{children:`${ue} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${ue} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${ue} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(z,{disabled:!!(e.resuming||r),onClick:o(
()=>{fh(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(ZS,"LostTurnCard");function Ax({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=Oe(Rr),d=Z(t),p=Ke(S=>t.set(S?l:null),[t,l]),{openFor:u,since:h,capture:m}=Z(e),g=Z(h),b=Z(Po),y=b[l],x=y?.fromHistory?y:null;I(()=>{
m()},[m,x]),I(()=>{if(!l||s?.busy||s?.opening)return;let S=e.get(),v=y&&y.seq>(S.seen[l]?.seq??0),N=S.startedChat&&[y?.sessionId,y?.conversationId].some(R=>R===S.startedChat||Wt.get(R)===S.startedChat),
M=Number.isFinite(y?.t)?typeof g=="number"&&y.t>g:!x&&g!==void 0;S.since===h&&v&&(N||M)&&e.set({...S,openFor:l,seen:b})},[e,l,b,y,x,h,g,s?.busy,s?.opening]);let E=g!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(E&&w&&l&&u===l&&vn(r,d===l)),onBound:o(S=>Db(c,l,S),"onBound"),onFrame:p,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:Po.get()})),"onClosePlayer")}}o(Ax,"useInlinePlayer");function kx(e,t,n){let[r]=C(()=>t!==null?t:He(e,"buildSelected","new")||"new"),s=t??r;return I(()=>{if(t===null){n(s);return}Se(e,"buildSelected",t)},[e,n,s,t]),s}o(kx,"useBuildSelection");function Sx({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let m=Z(Ce),g=Z(gr),[b,y]=C({bound:{},
released:{}}),x=kx(n,u,c),E=ae(()=>r.map(ee=>{let me=ee.session&&b.released[ee.id]!==ee.session.storedId?ee.session:null,Me=b.bound[ee.id],he=me?.storedId,ie=(!he||he===Me?.replaces?Me?.stored:null)??
he??null;return{...ee,session:me,title:ee.displayTitle||ee.title,buildSession:ie}}),[r,b.bound,b.released]),w=ae(()=>[...Array.isArray(d)?d:[],...i.filter(ee=>!(d??[]).some(me=>me.storedId===ee.storedId))].
filter(ee=>!E.some(me=>me.buildSession===ee.storedId)),[d,i,E]),A=x.startsWith("pending:")?x.slice(8):null,S=A?E.find(ee=>ee.buildSession===A):null;I(()=>{S&&c(S.id)},[S?.id]),I(()=>{w.some(ee=>m[ee.storedId]?.
busy===!1)&&l()},[w.map(ee=>m[ee.storedId]?.busy).join(",")]);let v=S??E.find(ee=>ee.id===x)??null,N=w.find(ee=>ee.storedId===A)??null,M=x!=="new"&&!v&&!N,R=s&&M&&!A&&h.includes(x),K=s&&M&&(A?!m[A]?.busy:
!R),k=M&&(!s||!A),_=o(ee=>{e&&p.choose(ee===x?null:()=>c(ee))},"select");I(()=>{K&&_("new")},[K,x]),I(()=>(_a.set(v?.id??null),()=>_a.set(null)),[v?.id]);let P=!!(v?.session&&v.session.thisProfile===!1),
T=P?null:v?.buildSession??N?.storedId??null,B=T?m[T]:null,[O,F]=C({}),U=v&&T&&O[v.id]===T?T:null,W=!!(v&&!P&&(!T||U));I(()=>{F(ee=>{let me=Object.entries(ee).filter(([Me,he])=>E.some(ie=>ie.id===Me&&ie.
buildSession===he));return me.length===Object.keys(ee).length?ee:Object.fromEntries(me)})},[E]);let[H,$,oe]=Zd(n,x==="new"||W),J=g.has(v?.id),Y=!!(B?.opening||T&&!W&&!B?.runtime&&!B?.failure&&!B?.missing&&
!B?.deleted);I(()=>{T&&B?.runtime&&lh(T,B.runtime)},[T]),I(()=>{!T||B?.runtime||B?.opening||B?.failure||B?.deleted||(v?.session?.storedId===T&&v.session.exists===!1?Be(T,ee=>ee.missing?ee:{...ee,missing:!0}):
Wa(T,v?.id))},[T,B?.runtime]),I(()=>{T&&B&&!B.busy&&(B.lastCompleteAt??0)>(B.seenAt??0)&&Be(T,ee=>({...ee,seenAt:Date.now()}))},[T,B?.lastCompleteAt,B?.busy]);let re=Ax(p,v,B,!k&&!P),se=o(()=>Et()?(D.
notify({kind:"warning",message:Qt}),!0):!1,"refuseWhileUpdating"),ne=o(async({idea:ee,name:me,plan:Me})=>{if(se())return!1;let he=null;try{he=await Ld(me.trim()||"New game",H);let ie=await wn({action:"\
start",stored:he,name:me.trim()||null,plan:Me}),ze=await pd(he,ie?.pending?.createdAt);if(!await eo(he,ee.trim(),ee.trim(),[],{mustLand:!0}))return wn({action:"cancel",stored:he}).catch(()=>{}),Et()||
D.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Ge={storedId:he,name:me.trim()||null,createdAt:Date.now()/1e3};return t(Le=>[...Le,Ge]),
p.accept(ze,()=>c(`pending:${he}`)),l(),!0}catch(ie){return D.notify({kind:"error",message:`Could not start the conversation: ${ce(ie).message}`}),he&&wn({action:"cancel",stored:he}).catch(()=>{}),!1}},
"startGame"),Ne=o(async ee=>{try{await wn({action:"cancel",stored:ee.storedId})}catch(me){D.notify({kind:"error",message:`Could not discard it: ${ce(me).message}`});return}t(me=>me.filter(Me=>Me.storedId!==
ee.storedId)),_("new"),l()},"discard"),j=W?null:T,X=j?B:null,te=X?.unsettled?null:X?.items??null,we=b.bound[v?.id],xe=we&&we.stored===T?we.replaces??v.id:T??v?.id??"",De=G(null);(!X?.busy||De.current===
null)&&(De.current=te);let Ye=ae(()=>ll(qn(De.current??[])),[De.current]),be=o(async(ee,me=[],Me=ee,he)=>{if(se())return!1;let ie=p.state.get().capture();if(!W)return ie&&await ie,T?eo(T,ee,Me,me,he):
!1;let{id:ze,title:Ge}=v;if(gr.get().has(ze))return!1;gr.set(new Set([...gr.get(),ze]));try{let Le=await Ld(Ge,H);return se()?!1:(await Promise.all([wn({action:"bind",game:ze,stored:Le,...U?{replace:U}:
{}}),ie]),re.onBound(Le),he?.onBound?.(T??ze,Le),y(ln=>({...ln,bound:{...ln.bound,[ze]:{stored:Le,replaces:T}}})),l(),await eo(Le,ee,Me,me,he))}catch(Le){return D.notify({kind:"error",message:`Could n\
ot start the conversation: ${ce(Le).message}`}),!1}finally{gr.set(new Set([...gr.get()].filter(Le=>Le!==ze)))}},"send"),Re=o(()=>{v&&T&&B?.missing&&!gr.get().has(v.id)&&F(ee=>({...ee,[v.id]:T}))},"sta\
rtOver"),fe=o(async ee=>{let me=ee?.buildSession;if(me){try{await wn({action:"unbind",game:ee.id,stored:me})}catch(Me){D.notify({kind:"error",message:`Could not stop editing ${ee.title}: ${ce(Me).message}`});
return}Je("session.set_hidden",{session_id:me,hidden:!1}).catch(Me=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ce(Me).message)),y(Me=>{let he={...Me.bound};return delete he[ee.
id],{...Me,bound:he,released:{...Me.released,[ee.id]:me}}}),x===ee.id&&_("new"),l()}},"stopEditing"),Ee=G({key:"",value:{}}),$e=ae(()=>{let ee={};for(let[Me,he]of Object.entries(m))ee[Me]={busy:!!he?.
busy,waiting:!!he?.items?.some(ie=>(ie.kind==="clarify"||ie.kind==="approval")&&!ie.answered),unread:Me!==T&&(he?.lastCompleteAt??0)>(he?.seenAt??0)};let me=JSON.stringify(ee);return me!==Ee.current.key&&
(Ee.current={key:me,value:ee}),Ee.current.value},[m,T]),et=v?.title??N?.name??(k?"Build":"New game"),Ue=ae(()=>Sh(E,w,$e,x),[E,w,$e,x]),Te=ae(()=>E.filter(ee=>!ee.buildSession&&ee.id!==x),[E,x]);return I(
()=>{if(!e)return;let ee=o(me=>{if(!(me.ctrlKey||me.metaKey)||me.altKey||me.shiftKey||!/^[1-9]$/.test(me.key))return;let Me=Ue[Number(me.key)-1];Me&&(me.preventDefault(),_(Me.key))},"onKey");return window.
addEventListener("keydown",ee),()=>window.removeEventListener("keydown",ee)},[Ue,e]),{builds:Ye,composerKey:xe,discard:Ne,draftOptions:oe,draftPick:H,elsewhere:P,entries:Ue,fresh:W,game:v,inlinePlayer:re,
library:Te,opening:Y,pendingItem:N,refuseWhileUpdating:se,select:_,selected:x,send:be,setDraftPick:$,shownChat:X,shownStored:j,startGame:ne,startingGame:J,startOver:Re,stopEditing:fe,stored:T,title:et,
unreadable:R,waitingForSelection:k}}o(Sx,"useBuildConversation");function Ex({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Fg(s,`scene:${r}`),l=G(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return le(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let b=(Number(m.x)||0)*8-Qd(m.canvasWidth),y=((Number(m.y)||0)+
1)*8-m.canvasHeight;Un(u,xr(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:b*t,scale:t,top:y*t,width:m.canvasWidth}),n&&m.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,y*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(Ex,"SceneCanvas");function Kx({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(Kx,"CoverInGame");function Nx({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}o(Nx,"HintBar");function Ep({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=C(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(Ep,"NoteBar");var Zt={width:160,height:144};function Cx({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=G(null),{asset:d}=St(e.path,e.version),p=no(d?.dataUrl,d),{canvasWidth:u,canvasHeight:h}=t;
return le(()=>{let m=c.current,g=m?.getContext?.("2d");if(g&&(m.width=Zt.width*l,m.height=Zt.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,m.width,m.height),p&&g.drawImage(p,0,0,Zt.width,Zt.height,
0,0,Zt.width*l,Zt.height*l),n&&i)){let b=Math.floor((Zt.width-u)/2),y=Math.floor((Zt.height-h)/2);Un(g,xr(n,r),i,{flip:s?.flip,height:h,left:b*l,scale:l,top:y*l,width:u})}},[p,n,i,s,l,r?.join(","),u,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(Cx,"OnBackground");function eE({background:e,on:t,onPick:n}){let[r,s]=Yn();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(pp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(eE,"BackgroundChoice");function Bx({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(eE,{background:r,on:r===t,onPick:n},r.key))]})}o(Bx,"BackgroundStrip");var tE=[["½×",.5],["1×",1],["2×",2]];function nE({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(nE,"Scrubber");function Rx({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(L,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(L,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(L,{name:"debug-step-over",size:14})}),a(nE,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:tE.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(Rx,"PlaybackBar");var rE={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Mx(e,t){let n=G(e);n.current=e,I(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=rE[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(Mx,"usePopupKeys");var Px=[1,2,3,4,6,8,12,16],wi=o(e=>Px.find(t=>t>e)??16,"zoomIn"),vi=o(e=>[...Px].reverse().find(t=>t<e)??1,"zoomOut");function Tx(e){let[t,n]=C({width:0,height:0});return le(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),yt(s,r)},[]),t}o(Tx,"useBoxSize");function _x(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(_x,"fitScale");function Ix({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Mh,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(Ix,"ImageStage");function oE({scale:e,setZoom:t}){return f("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(vi(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(wi(e)),"onClick"),type:"button",children:"+"})]})}o(oE,"ZoomControl");function Dx({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=G(null);return I(
()=>{let u=l.current;if(!u||!d)return;let h=o(m=>{m.preventDefault(),i(m.deltaY<0?wi(s):vi(s))},"onWheel");return u.addEventListener("wheel",h,{passive:!1}),()=>u.removeEventListener("wheel",h)},[d,s]),
f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let h=l.current;u.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let h=l.current;p.current&&h&&(h.scrollLeft=p.current.left-
(u.clientX-p.current.x),h.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(L,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(L,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(oE,{scale:s,setZoom:i}):null,c?f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${ue} is working on it`})]}):null]})}o(Dx,"StageViewport");function Ox(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(Ox,"isCurr\
ent");var Sn="On a background";function Ml({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(Ml,"Segment");function Gx({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=es(
i?.id,i?.sourceDigest),h=s?.lastAssetChange,[m,g]=C(()=>({last:h,paths:new Set}));h&&m.last!==h&&g({last:h,paths:new Set(m.paths).add(h.path)});let b=ae(()=>_g(e,e[t],u,m.paths),[e,t,u,m.paths]),y=b.flatMap(
([,ge])=>ge),[x,E]=C(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=y.find(ge=>ge.key===x.key)??y.find(ge=>ge.path===x.path)??null,A=x.path,{state:S,asset:v}=St(A,m.paths.
has(A)?null:x.version),N=no(v?.dataUrl,v),M=s?.lastCompleteAt??0,R=yl(A,M),K=R?.kind??(v?.sprite?"sprite":v?.kind)??"image",k=K==="sprite"?R?.sprite??null:null,_=ae(()=>gl(Ya(k)),[k]),P=R?.scenes??[],
T=y.filter(ge=>ge.kind==="background"),B=K==="sprite"?["Alone",...k&&T.length?[Sn]:[],...P.length?["In game"]:[]]:K==="cover"?["Image","In game"]:K==="background"?["Image",...P.length?["In game"]:[]]:
[],[O,F]=C(null),U=B.includes(O)?O:B[0]??"Image",[W,H]=C(null),[$,oe]=C(null),[J,Y]=C(0),[re,se]=C(!0),[ne,Ne]=C(1),[j,X]=C("fit"),[te,we]=C(null),[xe,De]=C(0),Ye=G(null),be=G(null),Re=G(null),fe=Tx(Re),
Ee=_[W]??_.find(ge=>ge.name===x.state)??_[Ig(_)]??null,$e=bl(Ee),et=$e.includes($)?$:$e[0]??"",Ue=os(Ee,et),Te=Ue?.frames??[],ee=Te.length?J%Te.length:0,me=(U==="Alone"||U===Sn)&&Te.length>1,Me=U==="A\
lone"&&Te.length>1,he=R?.palette?.colors??null,ie=T.find(ge=>ge.key===te)??T[0]??null,ze=P[xe]??P[0]??null,Ge=s?.assetChange?.path===A,Le=!!c,Ve=Ox(v,R)&&(Le||!!(d&&zd(s))),Ft=w?.name??v?.name??ut(A),
cn=k?.name||Ft,or=K==="sprite"?[cn,_.length>1?Ee?.name:""].filter(Boolean).join(" "):Ft;I(()=>{F(null),X("fit"),Y(0),H(null),De(0),se(!0)},[A,x.version]),I(()=>Y(0),[W,et]),I(()=>{if(!me||!re)return;let ge=setInterval(
()=>Y(Ps=>(Ps+1)%Te.length),Xo(k?.animSpeed)/ne);return()=>clearInterval(ge)},[me,re,Te.length,k?.animSpeed,ne]),le(()=>{let ge=r??document.activeElement,Ps=Ye.current;return Ps?.focus({preventScroll:!0}),
()=>{let Ts=document.activeElement;ge?.isConnected&&(Ps?.contains(Ts)||Ts===document.body)&&ge.focus({preventScroll:!0})}},[r]);let Bn=[N?.naturalWidth??0,N?.naturalHeight??0,48];U===Sn?Bn=[Zt.width,Zt.
height,48]:U==="In game"&&ze?Bn=[(Number(ze.width)||20)*8,(Number(ze.height)||18)*8,48]:Ue&&(Bn=[k.canvasWidth,k.canvasHeight,140]);let ve=j==="fit"?_x(fe,...Bn):j,tt=U!=="In game"||K!=="cover",Rs=o(ge=>{
F(ge),X("fit")},"showView"),sr=o(ge=>E({key:ge.key,path:ge.path,version:ge.version}),"pick"),Hc=o(ge=>sr(y[(y.indexOf(w)+ge+y.length)%y.length]),"stepPiece"),Gu=o(ge=>{se(!1),Y((ee+ge+Te.length)%Te.length)},
"stepFrame"),Ms=y.length>1&&w;Mx({background:B.includes(Sn)?()=>Rs(U===Sn?"Alone":Sn):null,close:p,note:Ve?()=>be.current?.focus():null,piece:Ms?Hc:null,play:me?()=>se(ge=>!ge):null,side:Me?Gu:Ms?Hc:null,
zoom:tt?ge=>X(ge>0?wi(ve):vi(ve)):null},be);let ir;S==="loading"||!N&&S!=="none"?ir=a("span",{className:"cs-b-th lg loading"}):N?U===Sn?ir=a(Cx,{animation:Ue,background:ie,colors:he,image:N,scale:ve,sprite:k,
tiles:Te[ee]}):U==="In game"&&K==="cover"?ir=a(Kx,{game:i,image:N}):U==="In game"&&ze?ir=a(Ex,{highlight:k?.id??null,refresh:M,scale:ve,scene:ze}):Ue?ir=a(ss,{colors:he,flip:Ue.flip,image:N,scale:ve,sprite:k,
tiles:Te[ee]}):ir=a(Ix,{image:N,scale:ve}):ir=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Vi=null;U==="In game"&&K!=="cover"&&P.length>1?Vi=a(Ml,{labels:P.map(ge=>ge.
name),onPick:De,value:P.indexOf(ze)}):U!=="In game"&&$e.length>1&&(Vi=a(Ml,{labels:$e,onPick:o(ge=>oe($e[ge]),"onPick"),value:$e.indexOf(et)}));let Fu=U!=="In game"&&_.length>1?a(Ml,{className:"cs-v-s\
tates",labels:_.map(ge=>ge.name||cn),onPick:H,value:_.indexOf(Ee)}):null,T1=o(ge=>{let{[A]:Ps,...Ts}=l;return c(ge?{...Ts,[A]:{name:Ft,text:ge}}:Ts),!1},"saveNote");return a("div",{className:"cs-b-dim",
onClick:p,children:f("div",{"aria-label":or,"aria-modal":"true",className:"cs-v",onClick:o(ge=>ge.stopPropagation(),"onClick"),ref:Ye,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs-v-top",
children:[a("span",{className:"cs-v-crumb",children:K==="sprite"?`Sprites / ${cn}`:Dg(K)??Qa[K]??"Image"}),a("h2",{className:"cs-v-name",title:A,children:or}),a("span",{className:"cs-grow"}),a("button",
{"aria-label":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(L,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(Og,{notes:l,onPick:sr,sections:b,selected:w,sprite:k&&
_.length?{colors:he,direction:et,image:N,info:k,onState:H,stateIndex:_.indexOf(Ee),states:_}:null}),f("div",{className:"cs-v-main",children:[B.length>1||Vi||Fu?f("div",{className:"cs-v-views",children:[
B.length>1?a(Ml,{labels:B,onPick:o(ge=>Rs(B[ge]),"onPick"),value:B.indexOf(U)}):null,Fu,a("span",{className:"cs-grow"}),Vi]}):null,a(Dx,{dark:U===Sn,frameTag:Me?`Frame ${ee+1} / ${Te.length}`:null,onStep:Ms?
Hc:null,scale:ve,setZoom:X,stageRef:Re,working:Ge,zoomable:tt,children:ir}),U===Sn?a(Bx,{backgrounds:T,onPick:o(ge=>we(ge.key),"onPick"),picked:ie}):null,Me?a(Rx,{frame:ee,frames:Te.length,onFrame:o(ge=>{
se(!1),Y(ge)},"onFrame"),onPlaying:se,onSpeed:Ne,onStep:Gu,playing:re,speed:ne}):null,Le?a(Ep,{action:"Save note",disabled:!Ve,initial:l[A]?.text??"",inputRef:be,onSubmit:T1,placeholder:"Note on this \
piece"},A):a(Ep,{action:"Send",disabled:!Ve,inputRef:be,onSubmit:o(ge=>!!ge&&d(ge,ge,[{path:A,name:v?.name??ut(A)}]),"onSubmit"),placeholder:"Ask for a change"},A),a(Nx,{hints:[Ms?["↑ ↓","Pieces"]:
null,Me?["← →","Frames"]:Ms?["← →","Pieces"]:null,me?["Space","Play"]:null,tt?["+ −","Zoom"]:null,B.includes(Sn)?["B","Background"]:null,Ve?["N",Le?"Note":"Change"]:null,["Esc","Close"]].filter(
Boolean)})]})]})]})})}o(Gx,"AssetPopup");function Fx({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:m=!1,backendReady:g=!0,
updating:b=!1}){let y=Z(Lo),[x,E]=gg(e),[w,A]=C(null),[S,v]=C(null),N=Sx({backendReady:g,changePending:l,ctx:e,games:t,loaded:c,localPending:i,onLibraryChanged:u,onSelect:r,pendingGames:s,playerVisit:h,
selection:n,unavailable:p}),{builds:M,composerKey:R,discard:K,draftOptions:k,draftPick:_,elsewhere:P,entries:T,fresh:B,game:O,inlinePlayer:{onClosePlayer:F,onFrame:U,onPlay:W,playerOpen:H},library:$,opening:oe,
pendingItem:J,refuseWhileUpdating:Y,select:re,selected:se,send:ne,setDraftPick:Ne,shownChat:j,shownStored:X,startGame:te,startingGame:we,startOver:xe,stopEditing:De,stored:Ye,title:be,unreadable:Re,waitingForSelection:fe}=N,
[Ee,$e]=C(null);I(()=>$e(null),[X,O?.id]);let et=o((Ve,Ft,cn,or)=>ne(Ve,cn??[],Ft??Ve,or),"sendFromTurn"),Ue=a(Eh,{entries:T,library:$,onRequestSeen:o(()=>v(null),"onRequestSeen"),request:S,onDiscard:o(
Ve=>K(Ve),"onDiscard"),onOpenChat:xn,onSelect:re,onStop:De,selected:se,title:be}),Te=db({chat:j,ctx:e,game:O,hardwareOn:m,onLibraryChanged:u,onPlay:W,pending:J,playing:H,send:o(Ve=>ne(Ve),"send")}),ee=se===
"new"?a("header",{className:"cs-b-head",children:Ue}):f("header",{className:"cs-b-head",children:[Ue,Te?Te.track:a(xh,{builds:M,chat:j,game:O}),Te?null:a("span",{className:"cs-grow"}),O&&!P?a(yh,{builds:M,
busy:!!(j?.busy||j?.opening||j?.missing||j?.failure||we||b),game:O,stored:X,onRestore:o((Ve,Ft,cn)=>!Y()&&gh(O.id,Ve,Ft,cn,(or,Bn)=>ne(or,[],Bn,{mustLand:!0}),u),"onRestore"),onShow:o(Ve=>A({key:Ve,stored:X}),
"onShow")},O.id):null,J&&!j?.busy?a(z,{onClick:o(()=>{K(J)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),me=j?.runtime&&j.busy?j.items?.find(Ve=>(Ve.kind==="clarify"||Ve.kind==="a\
pproval")&&!Ve.answered):null,Me=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:oe?"Opening the conversation…":`Tell ${ue} what t\
o make or change in ${be}.`}),oe?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),he=d||(Re?"Could not read the selected game.":null),ie=he?a("p",{className:"\
cs-error cs-b-library-error",role:"alert",children:he},"library-error"):null,ze;fe?ze=he?null:a("div",{className:"cs-b-empty",children:a(We,{quiet:!0,children:"Reading your games…"})}):P?ze=a("div",
{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${O.session.profileName?`“${O.session.profileName}”`:"other"} Hermes profile. Switch to \
that profile to keep working on it here.`})}):j?.missing?ze=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game i\
tself is fine."}),O?a(z,{disabled:we,onClick:xe,size:"sm",children:"Start a new conversation"}):null]}):j?.failure?ze=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Co\
uld not open this conversation: ${j.failure}`}),a(z,{onClick:o(()=>{Zs(X)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!j?.items?.length||j.unsettled)&&!j?.busy?ze=a("div",{className:"\
cs-b-tx",children:f("div",{className:"cs-b-col",children:[Me,(H||vn(O))&&!oe?a("div",{className:"cs-b-her",children:H?a(us,{ctx:e,game:O,onSend:et,note:null,onClose:F,onFrame:U,stored:X},`player:${O.id}`):
a(co,{game:O,onPlay:W,state:"ready"})}):null]})}):ze=a(vx,{chat:j,ctx:e,empty:Me,game:O,onClosePlayer:F,onFrame:U,onPlay:W,onSend:et,focusTurn:w?.stored===X?w:null,onFocusHandled:A,playerOpen:H,stored:X},
X??"none");let Ge=!fe&&a(Ih,{busy:!!j?.busy,game:O,fresh:B,disabled:!!(!g||b||we||P||j?.opening||j?.missing||j?.failure||!B&&!j?.runtime),onSend:ne,onStop:o(()=>{jd(X)},"onStop"),picker:P||j?.missing?
null:B?a(tp,{ctx:e,disabled:we||b,onPick:Ne,options:k,pick:_}):X?a(Hh,{chat:j,ctx:e,disabled:!j?.runtime,stored:X}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":we?"Star\
ting the conversation…":j?.busy?`Reply to ${ue}…`:Te?.placeholder??`Tell ${ue} what to change in ${be}…`,status:j?a(Xb,{chat:{...j,stored:X},onStop:o(()=>{jd(X)},"onStop")}):null,ask:me&&X?a(Jb,
{item:me,stored:X},me.requestId??"prompt"):Te?.ask??null,review:Te?.review??null,stored:X,draftKey:Ye??O?.id??null},`composer:${R}`),Le=se==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[
a(Io,{id:"platformer"},"level"),ee,ie,a(Tg,{onStart:te,updating:b,picker:a(tp,{ctx:e,onPick:Ne,options:k,pick:_,up:!1})},"new"),a(Nh,{entries:T,onAll:o(Ve=>v(Ft=>({view:Ve,seq:(Ft?.seq??0)+1})),"onAll"),
onSelect:re,others:$},"shelf")]}):f("div",{className:"cs-b-chat",children:[ee,ie,f("div",{className:"cs-b-body",children:[...Te?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-\
main",children:[a(kr.Provider,{value:Te.view,children:ze},"body"),Ge]},"main"),Te.sheet]},"plan")]:[ze,Ge],Ee?a(Gx,{...Ee,chat:j,game:O,notes:Te?.notes,onClose:o(()=>$e(null),"onClose"),onNotes:Te?.onNotes,
onSend:X?(...Ve)=>hh(X,...Ve):null},"popup"):null]})]}),ln=se!=="new"&&j&&y?.stored===X?a(kg,{chat:j,onWidth:E,picked:y,stored:X,width:x},`helper:${X}:${y.key}`):null;return a(Ut.Provider,{value:Vb(O,
j?.items??[]),children:a(Er.Provider,{value:$e,children:f("div",{className:"cs-b","data-helper":ln?"true":void 0,style:ln?bg(x):void 0,children:[Le,ln]})})})}o(Fx,"BuildPage");async function sE(e){if(Et())throw new Error(Qt);let{data:t}=await Dt(sa,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(sE,"createStudioProf\
ile");var Kp=null;function Np(e){return Kp??=sE(e).finally(()=>{Kp=null}),Kp}o(Np,"createStudioProfileOnce");var Tl=[q,"install"],Ai="installStartPending",Lx="start_admitted",iE=6e4,aE=new Set(["idle","running","done","failed","cancelled","interrupted"]),tn="The install status could not be confirmed.",lE="Th\
e game tools are being installed.";function hs(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&aE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(hs,"confirmedInstall");function en(e){return e.storage.get(Ai,null)}o(en,"pendingStart");function Ux(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Ux,"validAdmission");function Tr(e,t){return Ux(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Tr,"sameAdmission");function Cp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(Cp,"installBusy");async function jx(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Dt(Pn,s,3e4);if(hs(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ce(s);n={error:i,unsupported:l}}let r=e.getQueryData(Tl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||tn}}o(jx,"fetchInstall");function Pl(e,t){return e&&t?.ok===!0&&Tr(e.admission,t.expired_admission)}o(Pl,"expired");function Bp({ctx:e,
enabled:t,polling:n}){let r=_e(),s=G(!1),[i,l]=C(null),c=en(e),d=ye({queryKey:Tl,queryFn:o(()=>jx(r,en(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let A=w?.state?w.state.data:w;return en(e)||A?.ok===
!1||Cp(A)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&hs(d.data),u=Cp(d.data),h=c&&!Pl(c,d.data),m=i===!0||!!h&&Tr(i,c.admission),g=d.isError?ce(d.error).message:d.data?.error,b=h&&(c.error||
tn)||!p&&(g||d.data&&tn)||null,y=!h&&!u&&p;return I(()=>{Pl(c,d.data)&&Tr(c.admission,en(e)?.admission)&&e.storage.set(Ai,null)},[e,c,d.data]),{...d,busy:u,canStart:y,start:o(async()=>{if(!t||!y||s.current||
en(e)||Et())return null;s.current=!0,l(!0);let w=null;try{let{data:A}=await Dt(Pn,{action:"prepare_start"},3e4);if(A?.ok!==!0||!Ux(A.admission))return{ok:!1,error:A?.error||tn};if(en(e)||Et())return null;
if(e.storage.set(Ai,{admission:A.admission}),!Tr(A.admission,en(e)?.admission))return{ok:!1,error:tn};w=A.admission}catch(A){return{ok:!1,error:ce(A).message||tn}}finally{s.current=!1,l(w)}try{let A;try{
A=(await Dt(Pn,{action:Lx,admission:w},iE)).data}catch(N){A={error:ce(N).message}}let S=Tr(w,A?.admission)&&hs(A,!0),v=A?.ok===!1&&(Tr(w,A.admission)&&typeof A.code=="string"&&!!A.code&&A.code!=="UNAV\
AILABLE"||A.error===`Unknown action '${Lx}'.`);if(!Tr(w,en(e)?.admission))return null;if(S){if(await r.cancelQueries({queryKey:Tl}),!Tr(w,en(e)?.admission))return null;r.setQueryData(Tl,A)}if(S||v)e.storage.
set(Ai,null);else{let N=A?.error||tn;e.storage.set(Ai,{admission:w,error:N}),A={...A,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),A}finally{l(A=>A===w?null:A)}},"start"),starting:m,unavailable:b,
confirmIdle:o(async()=>{let w=en(e),A=await jx(r,w),S=en(e);return s.current||Cp(A)?lE:w&&!Pl(w,A)||S&&!Pl(S,A)?S?.error||w?.error||tn:hs(A)?null:A.error},"confirmIdle"),updateBlock:b||(p?null:tn)}}o(
Bp,"useInstall");function cE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(cE,"nodeState");var zx=["firmware","devmode","devicecli","hardware"],dE=["profile","toolchain",...zx],pE={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},gs={firmware:"firmwareD\
one",devmode:"devmodeDone"};function ki(e){let[t,n]=C(()=>({...He(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Se(e,"setup",l),l}),"update")]}o(ki,"useSetupMemory");function uE(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(uE,
"toolchainState");function Si({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?cE(s.node).ok?uE(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return dE.map(c=>({id:c,title:pE[c],hardware:zx.includes(c),manual:c in gs,state:l[c],
complete:l[c]==="done"}))}o(Si,"computeSteps");var bs={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var mE=66e4;function fE(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(fE,"needsClaude");function hE(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(hE,"signInError");function Rp({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=C([]),l=G(null);le(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await pt(Om,{},mE);if(u?.claude_login?.signed_in!==!0)throw new Error(hE(u));let h=l.current;if(h?.scope!==p)return;D.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&D.notify({kind:"error",message:Xe(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(Rp,"useClaudeSignIn");
function gE(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${bs[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${bs[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>D.navigate(No),"onClick"),children:"Repair"}}}o(gE,"ban\
nerParts");function Mp({step:e,profile:t,signIn:n}){let{text:r,button:s}=gE(e,fE(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(L,{name:"warning",size:14}),a("span",{children:r}),
a(z,{...s,size:"sm",variant:"outline"})]})}o(Mp,"RepairBanner");var Wx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var qx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var _l=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],_r="update",nn="updatePending",bE=3e5;function Ht(e,t,n,r){return e.route?D.requestProfile(
e.route,t,n,r):D.request(t,n,r)}o(Ht,"requestOn");async function Pp(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=D.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return null;let s=(await D.profileRoutes().catch(()=>[])??[]).find(i=>Qe(i)===t);return s?{route:s,profile:t}:
null}o(Pp,"installTarget");async function Il(e=!1){let t=Ie(),n=dt();if(n)return{route:n.route,profile:ke,owner:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await D.profileRoutes()??[]).find(i=>Qe(i)===ke&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Il,"studioReloadTarget");var xE=new Set(["starting","working","waiting","streaming"]);async function rn(e){
if(!e)return[];let t=await Ht(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>xE.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(rn,"busyChats");function xs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(xs,"busySentence");function $x(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===q||n?.key===q)??null}o($x,"pluginRow");async function Dl(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Dl,"refreshDesktopHalf");async function yE(e){if(e.owner&&e.owner!==Ie())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof D.profileRoutes!="function")return!1;
let i=Qe(t)??e.profile??s.profile;if(t=(await D.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&Qe(c)===i),!t||s!==Ie())return!1}let n=o(s=>D.requestProfile(t,"plugins.manage",{action:"\
toggle",name:q,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(yE,"reloadStudio");async function Hx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===ke&&e.profile!==ke){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await Ht(e,sa,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await yE(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Hx,"loadIntoStudio");async function Ol({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:m=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=o(w=>(r||p(),w),"refuse"),x;try{x=await Ht(e,"plugins.manage",{action:"update",name:q,...n},bE)}catch(w){let A=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?y({kind:"failed",error:A}):{kind:"partial",error:`Hermes's answer was lost (${A}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let E=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await Hx({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:m});if(!w.ok)return{kind:"partial",error:w.error};E=!w.reloaded||E}return l(
2),u({result:"updated",restart:E,at:Date.now()}),{kind:"updated",restart:E,pageRefreshed:await Dl()}}o(Ol,"runUpdate");async function Gl({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Hx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Dl()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(Gl,"runReload");var ys="Restart Hermes to load the updated plugin.";function wE(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(wE,"requireAnswer");function uo({owner:e,route:t,revision:n}){return e===Ie()&&un(e,t,n)}o(uo,"bindingCurrent");function ws(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(ws,"repairable");async function vE(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>uo(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await D.requestProfile(s,t,n,r):await D.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(vE,"readAt");async function it(e,t,n,r){
return wE(await vE(e,t,n,r))}o(it,"requestAt");async function Fl(e){return!!(await it(e,vt,{sync:!1})).restart_needed}o(Fl,"restartNeeded");async function Ll(e){let t=It.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await it(n,Mn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!ce(c).notLoaded)throw c}let i=((typeof D.profileRoutes=="function"?await D.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(Qe(d)===ke)-+(Qe(c)===ke)),l=!1;for(let c of i){if(r&&Qe(c)!==ke)continue;let d={owner:e,revision:t,route:c},
p;try{p=await it(d,Mn)}catch(u){if(ce(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&Qe(c)===ke};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>Qe(d)===ke),null,...i.filter(d=>Qe(d)!==ke)]){let d={owner:e,revision:t,route:c};try{let p=await it(d,vt,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=Qe(c)??p.profile?.name??e.profile,h=i.find(m=>m.connectionId===(e.connectionId??"local")&&m.targetProfile===u&&m.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!ce(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Ll,"readFirstRun");async function AE(e){let{status:t}=e.data,n=Qe(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(ys);let s={profile:n,route:r},i=await Gl({install:null,studio:s,busy:o(()=>rn(s),"busy"),loadedNow:o(()=>{if(!uo(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await it({...e,route:r},Pn,{action:"status"});return hs(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:tn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(xs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
ys)}o(AE,"activate");function Yx({binding:e,reload:t}){let[n,r]=C(!1),[s,i]=C(""),l=o(async()=>{r(!0);try{await AE(e),uo(e)&&t()}catch(c){uo(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>D.navigate(Co),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(Yx,"LegacyGateway");function jl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(jl,"ImageKeyForm");function Ei({id:e,label:t}){let n=Xa(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(Ei,"ProviderLogo");var En=o(e=>e.status==="ready","readyImage"),Ul=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),Qx=o(e=>e.default??e.models[0]?.id??"","defaultModel");function zl({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=C(null),[i,l]=C(null),[c,d]=C(null),[p,u]=C(""),[h,m]=C(null),[g,b]=C({}),[y,x]=C(""),[E,w]=C(!1),[A,S]=C(0),v=G(null);I(()=>{if(!t)return;let k=!0;return s(null),l(null),m(null),
b({}),x(""),e("image_options").then(_=>{k&&(v.current=_.selected,s(_.providers),l((_.providers.find(P=>P.id===_.selected.provider&&En(P))??(n?_.providers.find(En):null))?.id??null))},_=>{k&&x(_.message)}),
()=>{k=!1}},[e,A,t]),I(()=>{if(!i)return;let k=!0;return d(null),u(""),e("image_models",{provider:i}).then(_=>{if(!k)return;let P=v.current.provider===i&&_.models.some(T=>T.id===v.current.model);d(_.models),
u(P?v.current.model:Qx(_))},_=>{k&&x(_.message)}),()=>{k=!1}},[e,i]);let N=o(async k=>{w(!0),x("");try{return await k()}catch(_){x(_.message)}finally{w(!1)}},"run"),M=o(async(k,_,P=e)=>{await P("image\
_select",{provider:k,model:_}),v.current={provider:k,model:_}},"select"),R=o((k,_=e)=>N(async()=>{let P;for(let B of k.keys)g[B]?.trim()&&(P=await _("image_key",{provider:k.id,name:B,value:g[B]}));if(!P)
return!1;s(P.providers),b({});let T=P.providers.some(B=>B.id===k.id&&En(B));return T&&m(null),T}),"saveKeys"),K=r?.find(k=>k.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:m,keys:g,setKeys:b,error:y,busy:E,run:N,saveKeys:R,chosen:K,others:(r??[]).filter(k=>k!==K),reload:o(()=>S(k=>k+1),"reload"),choose:o(k=>N(async()=>{await M(i,k),u(k)}),"choose"),use:o((k,_=e)=>N(
async()=>(await M(k,Qx(await _("image_models",{provider:k})),_),l(k),!0)),"use")}}o(zl,"useImagePicker");function Wl({request:e,read:t,onDone:n,onCancel:r}){ro(t);let[s,i]=C(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:m,setAdding:g,keys:b,setKeys:y,error:x,busy:E,run:w,saveKeys:A,
chosen:S,others:v,reload:N}=zl({request:e}),M=o(k=>En(k)?a("button",{type:"button",disabled:E,onClick:o(()=>d(k.id),"onClick"),children:"Use"}):f("span",{children:[!!k.keys.length&&m!==k.id&&a("button",
{type:"button",disabled:E,onClick:o(()=>{y({}),g(k.id)},"onClick"),children:"Add key"}),k.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>D.navigate(na),"onClick"),children:"Sign in"})]}),
"actions"),R=o(k=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(Ei,{id:k.id,label:k.label}),a("strong",{children:k.label}),M(k)]},k.id),m===k.id&&a(jl,{row:k,keys:b,setKeys:y,busy:E,onSave:o(async()=>{
await A(k)&&d(k.id)},"onSave")},`${k.id}-key`)],"line"),K=o((k,_)=>_.length?[a("div",{className:"cs-fr-group",children:k},k),..._.flatMap(R)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(En).length} ready`})]}),!l&&!x&&a(We,{quiet:!0,
children:"Finding image providers…"}),S&&f("div",{className:"cs-fr-one",children:[a(Ei,{id:S.id,label:S.label}),f("div",{children:[a("strong",{children:S.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:E||!p,value:u,onChange:o(k=>h(k.target.value),"onChange"),children:(p??[]).map(k=>a("option",{value:k.id,children:Ul(k)},k.id))})]}),S&&!!v.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${v.length} ${s?"⌄":"›"}`})]}),l&&(s||!S)&&a(
"div",{children:[...K("Ready",v.filter(En)),...K("Needs setup",v.filter(k=>!En(k)))]}),x&&a("p",{role:"alert",children:x}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:E||!S||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),x&&a("button",{type:"button",disabled:E,onClick:N,
children:"Refresh"}),r?a("button",{type:"button",disabled:E,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:E,onClick:o(()=>{w(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o(Wl,"ImagePicker");var Tp={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},_p=o(e=>`${Tp[e.kind]} · ${e.profile}`,"sourceLabel"),ql=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),Vx=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function $l({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=C(null),[c,d]=C({}),[p,u]=C({}),[h,m]=C(null),[g,b]=C(""),[y,x]=C(""),[E,w]=C(!1),[A,S]=C(0),[v,N]=C(null),
[M,R]=C(!1),[K,k]=C(!1),_=G(null);I(()=>{if(!r)return;let W=!0;return l(null),d({}),u({}),b(""),N(null),x(""),R(!1),k(!1),t().then(H=>{if(H)throw new Error(ys);return W&&e("manage_providers")}).then(H=>{
if(H){if(!H.visit)throw new Error(ys);if(!W){s&&Vx(e,H.visit);return}return _.current=H.visit,R(!0),e("discover_providers",{visit:H.visit}).then($=>{W&&(m($.model_revision),l($.providers))})}}).catch(
H=>{W&&x(H.message)}),()=>{W=!1,s&&_.current&&Vx(e,_.current),_.current=null}},[e,A,r]);let P=o(W=>W.sources.find(H=>H.id===p[W.provider])??W.sources.find(H=>H.kind!=="unavailable")??W.sources[0],"sou\
rceFor"),T=(i??[]).filter(W=>c[W.provider]).map(P).filter(W=>W.kind!=="unavailable"),B=T.flatMap(W=>W.models.map(H=>({source:W.id,model:H}))),O=B.find(W=>JSON.stringify(W)===g),F=o(async W=>{let H=_.current;
if(H){w(!0),x("");try{W==="skip_providers"?await e(W,{visit:H}):await e(W,{visit:H,source:v?.source,sources:T.map($=>$.id),default_model:O?{...O,revision:h}:null},W==="provider_sign_in"?315e3:void 0),
_.current===H&&(_.current=null,R(!1)),n()}catch($){x($.message),N($.code==="SIGN_IN_REQUIRED"?$:null),$.code==="PROVIDERS_REOPENED"&&k(!0)}finally{w(!1)}}},"perform"),U=o(()=>{N(null),K||x("")},"revis\
e");return{rows:i,picked:c,model:g,setModel:b,error:y,busy:E,login:v,opened:M,sourceFor:P,selected:T,opts:B,choice:O,perform:F,toggle:o(W=>{U(),d({...c,[W]:!c[W]})},"toggle"),pickSource:o((W,H)=>{U(),
u({...p,[W]:H})},"pickSource"),reload:o(()=>{U(),S(W=>W+1)},"reload")}}o($l,"useProviderPicker");function Hl({request:e,read:t,restartNeeded:n,onDone:r,skipOnLeave:s}){ro(t);let[i,l]=C(""),{rows:c,picked:d,model:p,setModel:u,error:h,busy:m,login:g,sourceFor:b,selected:y,opts:x,choice:E,perform:w,
toggle:A,pickSource:S,reload:v,opened:N}=$l({request:e,restartNeeded:n,onDone:r,skipOnLeave:s}),M=(c??[]).filter(R=>R.label.toLowerCase().includes(i.trim().toLowerCase()));return f("section",{className:"\
cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),c&&a("span",{children:`${c.length} found`})]}),c?.length>6&&
a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:o(R=>l(R.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:M.map(R=>{let K=b(
R),k=!!d[R.provider];return f("div",{className:"cs-fr-row","data-picked":k||void 0,children:[a(Ei,{id:R.provider,label:R.label}),f("div",{children:[a("strong",{children:R.label}),R.sources.length>1?a(
"select",{"aria-label":`Source for ${R.label}`,disabled:m,value:K.id,onChange:o(_=>S(R.provider,_.target.value),"onChange"),children:R.sources.map(_=>a("option",{value:_.id,children:_.profile},_.id))}):
a("small",{children:K.profile})]}),a("small",{title:K.reason||void 0,children:Tp[K.kind]}),a("button",{type:"button",disabled:m||K.kind==="unavailable","aria-label":`${k?"Remove":"Add"} ${R.label}`,"a\
ria-pressed":k,onClick:o(()=>A(R.provider),"onClick"),children:K.kind==="unavailable"?"–":k?"✓":"+"})]},R.provider)})}),c&&!M.length&&a("p",{children:c.length?"No matching providers":"No provider \
connections found"}),!c&&!h&&a("p",{role:"status",children:"Finding providers…"}),!!x.length&&f("label",{className:"cs-fr-model",children:["Default model",f("select",{value:E?p:"",disabled:m,onChange:o(
R=>u(R.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...x.map(R=>a("option",{value:JSON.stringify(R),children:R.model},JSON.stringify(R)))]})]}),h&&a("p",{role:"\
alert",children:h}),f("div",{className:"cs-fr-actions",children:[g?.browser&&a("button",{type:"button",disabled:m||!N,onClick:o(()=>{w("provider_sign_in")},"onClick"),children:"Sign in"}),c&&a("button",
{type:"button",className:"cs-fr-primary",disabled:m||!N||c.length>0&&!y.length,onClick:o(()=>{w("import_providers")},"onClick"),children:ql(c,y)}),h&&a("button",{type:"button",disabled:m,onClick:v,children:"\
Refresh"}),a("button",{type:"button",disabled:m||!N,onClick:o(()=>{w("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Hl,"ProviderPicker");var Ki=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
@media(prefers-reduced-motion:reduce){.cs-fr-ready{animation:none}}`;var kE=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],SE={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},Jx={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function EE({manifest:e,
begin:t,busy:n}){return f("div",{className:"cs-fr-intro",children:[...kE.map(([r,s])=>f("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),f("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${Kt(e.bytes,{approx:!0})} download · ${Kt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(EE,
"Welcome");function Ip({flow:e}){let[t,n]=C(!1),[r,s]=C(""),i=o(async m=>{if(!t){n(!0),s("");try{await m(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",h=l==="arrival";return l==="checking"?f("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:Ki}),a(We,{quiet:!0,
children:Jx.checking})]}):f("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:Ki}),a(Io,{id:"\
platformer"}),h?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${qx}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:Wx,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(EE,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(Yx,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(Hl,{request:e.request,read:e.read,restartNeeded:e.
restartNeeded,onDone:e.reload},c.session):u&&c.image_decision==="pending"?a(Wl,{request:e.request,read:e.read,onDone:e.reload},c.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"s\
tatus",children:Jx[l]??(u?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Pre\
paring your game tools…"}),ws(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",
{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a(
"p",{role:"alert",children:r}),u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${SE[d.
current]??d.current}`:d.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),
e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,
onClick:o(()=>i(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(Ip,"FirstRunScreen");var KE=new Set(["failed","cancelled","interrupted"]),Xx="Restart Hermes to finish.",Zx=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),NE={state:"checking"},vs=null;function Dp(){
let e=Z(D.state.gateway),t=Z(It),n=Z(da),r=G(null),[s,i]=C(null),[l,c]=C(0),d=Ke(()=>c(A=>A+1),[]),p=Ke(async(A,S={},v)=>{let N=r.current;if(!N||N.owner!==n)throw new Error("Reconnect to the current s\
tudio.");let{session:M,operation:R,snapshot:K}=N.data;if(A==="maintain"&&(!N.data.studio_route||!N.data.completed||(await rn(N)).length))throw Object.assign(new Error("The studio is in use."),{code:"S\
TUDIO_BUSY"});return it(N,Mn,{session:M,operation:R,snapshot:K,...S,action:A},v)},[n]),u=Ke(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Fl(r.current)},
[n]),h=G(null),m=G(null),g=G(null);I(()=>{let A=!0,S,v,N=o(K=>{A&&i({owner:n,revision:t,...K})},"publish"),M=o(K=>{A&&(S=setTimeout(R,K))},"later");async function R(){let K=!1;try{let k=v?{...v,data:await it(
v,Mn)}:await Ll(n);if(!A)return;if(v){let F=v.data;if(k.data.state===F.state&&k.data.snapshot===F.snapshot&&k.data.session===F.session&&k.data.operation===F.operation){N({state:"error",data:k.data,error:"\
Studio verification could not be confirmed."}),M(4e3);return}v=null}r.current=k;let _=k.data,P=_.state;if((P!=="ready"||!_.studio_route)&&(vs=null),P==="ready"&&_.studio_route){h.current===_.session&&
g.current!==_.session?(N({data:_,state:"arrival"}),S=setTimeout(()=>{g.current=_.session,M(0)},7500)):(vs={owner:n,revision:t,data:_},N({data:_,state:P,arrived:g.current===_.session}),M(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(P)){N({data:_,state:P,shown:k}),M(4e3);return}if(!_.completed&&_.session&&_.provider_decision!=="legacy"&&(h.current=_.session),P==="recover"||
P==="installing"&&_.profile_state==="missing"){N({data:_,state:"profile"}),await p("profile"),M(0);return}if(P==="verify"||P==="connect"){if(k.stale){N({data:_,state:"error",error:Xx}),M(1800);return}
N({data:_,state:"connect"}),_.studio_route&&(K=!0,await p("verify")),M(_.studio_route?0:1800);return}if(!["installing","repair"].includes(P))throw new Error("Reconnect to the updated HermRetro plugin.");
let T=(await it(k,Pn,{action:"status"})).install;if(!A)return;if(!T||typeof T.state!="string")throw new Error("The installer could not be reached.");let B=T.state==="running"||T.elsewhere||T.worker_left;
if(!B&&P==="repair"&&!_.repair_paused&&m.current!==_.operation){m.current=_.operation;let F=await p("retry_install",{automatic:!0});m.current=F.operation??_.operation,M(0);return}!B&&P==="installing"&&
(!_.admitted||T.run_id!==_.operation)&&(T=(await p("install")).install);let O=!B&&(KE.has(T.state)||P==="repair");if(k.stale&&T.state==="done"&&!B&&!O&&!Zx(_)){N({data:_,state:"error",error:Xx}),M(1500);
return}if(N({data:_,state:"installing",progress:T,retry:O}),O){M(4e3);return}T.state==="done"&&_.studio_route&&!Zx(_)&&!B?(K=!0,await p("verify"),M(0)):M(1500)}catch(k){if(k.code==="SETUP_CHANGED"||k.
code==="INSTALL_IN_PROGRESS")M(1500);else if(A){vs=null;let _=r.current,P=_?.owner===n&&_.revision===t?_.data:null;i(T=>T?.owner===n&&T.revision===t&&!K&&T.state==="installing"&&T.data.session===P?.session&&
T.data.operation===P?.operation?T:{owner:n,revision:t,state:"error",error:k.message,data:P}),K&&!k.answered&&(v=_),(!K||v)&&M(4e3)}}}return o(R,"tick"),e==="open"&&R(),()=>{A=!1,clearTimeout(S)}},[e,n,
t,l,p]);let b=s?.owner===n&&s.revision===t,y=!s&&vs?.owner===n&&vs.revision===t,x=b?s:y?{data:vs.data,state:"ready"}:NE,E=!b&&s?.state==="ready",w=b?r.current:null;return{...x,reconciling:E,state:e===
"open"||x.state==="ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:w,read:w?(A,S,v)=>it(w,A,S,v):null,adopt:o(()=>it(x.shown,Mn,{action:"adopt",session:x.data.session,snapshot:x.data.
snapshot,adoptable:x.data.adoptable}),"adopt"),cancel:o(async()=>{let A=r.current;if(!A||x.progress?.run_id!==A.data.operation)throw new Error("This install changed.");await it(A,Pn,{action:"cancel",run_id:A.
data.operation}),d()},"cancel")}}o(Dp,"useFirstRun");function Op(e,t,n){let[r,s]=C(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await ad(e,t,n)}finally{s(!1)}}},"send")}}o(Op,"useSendPrompt");function CE({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=Op(e,t,n);return f("div",{className:"cs-actions",children:[f(z,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(L,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Ji,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(CE,"PromptActions");function ey({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(CE,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(ey,"PromptBlock");var Gp="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function ny({step:e,update:t}){return e.state==="done"?a(z,{onClick:o(()=>t({[gs[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(z,{onClick:o(()=>t({[gs[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(L,{name:"check",size:14}),"I've done this"]})}o(
ny,"Confirm");function ry({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(ft,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(gi,{ctx:e,href:as.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(ny,{step:t,update:n})]})]})}o(ry,"FirmwareBody");function ty({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(ty,"Keys");function oy({step:e,update:t}){return f("div",{className:"cs-content",children:[a(ft,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(ty,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(ty,{keys:["⌘","I"]})]}),a(Nr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
L,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(ny,{step:e,update:t})})]})}
o(oy,"DevModeBody");function sy({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(ft,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Nr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(ft,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Qg,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(gi,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(ey,{ctx:e,chat:r,label:"Install in chat",prompt:Gp})]}):a(Nr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(sy,"DeviceSoftwareBody");var BE=["Detect the device","Stream","Flash a cartridge","Capture"];function iy({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(ft,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:BE.map(n=>a(Yg,{tone:t?"good":"",children:n},n))}),a(Nr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(z,{onClick:o(()=>D.navigate(No),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(L,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(iy,"HardwareBody");var Fp="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Lp({status:e,removeTools:t}){let n=_e(),[r,s]=C("idle"),i=Sa(),l=o(async()=>{if(Et()){
D.notify({kind:"error",message:Qt}),s("idle");return}s("working");try{let c=t?await t():(await Dt(Gs,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");D.notify({kind:"\
success",message:`Downloaded tools removed (${Kt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=ce(c);D.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:Yr})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Lp,"useRemoveTools");function ay({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Lp({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:Fp}),a(z,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(z,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(z,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(ay,"RemoveTools");function ly(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return it(e,Mn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(ly,"sender");function Ir({checks:e=!0}={}){let[t,n]=C(
null),[r,s]=C(""),[i,l]=C(!1),c=Z(D.state.connectionId),d=Z(D.state.profile),p=G(null),u=G(0),h=Ke(async()=>{let w=++u.current;try{let A=await Ll(Ie()),S,v;e&&A.data.completed&&A.data.studio_route&&(S=
await it(A,vt,{sync:!1}),v=await it(A,Ds)),w===u.current&&(p.current=A,n({first:A.data,data:S,report:v}),s(""))}catch(A){w===u.current&&s(A.message)}},[e]);I(()=>(p.current=null,n(null),h(),()=>{u.current++}),
[h,c,d]);let m=Ke((...w)=>ly(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(A){s(A.message)}finally{l(!1)}},"act"),b=Ke(()=>Fl(p.current),[]),y=Ke(()=>it(p.current,Gs,{},12e4),
[]),x=Ke((w,A,S)=>it(p.current,w,A,S),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:m,read:x,act:g,removeTools:y,hold:o(()=>{let w=p.current;return{request:ly(w),
removeTools:o(()=>it(w,Gs,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(Ir,"useStudioSetup");var cy=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Yl=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${cy}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${V};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${je};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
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
text-align:center;text-transform:uppercase}`;var dy=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${V}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var RE={firmware:ry,devmode:oy,devicecli:sy,hardware:iy};function jp({ctx:e}){let[t,n]=C(!1),[r,s]=C(!1),[i,l]=ki(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:m,refresh:g,request:b,read:y,
act:x,removeTools:E,restartNeeded:w}=Ir();I(()=>{n(!1),s(!1)},[h,m]);let A=u.current,S=A?.data.studio_route?ha(A.route,()=>u.current===A&&uo(A)):void 0,v={data:c?.data,refetch:g},N={data:c?.report},M=(c?.
report?.components??[]).filter(K=>K.detected),R=Si({backend:c?.data?"ok":"checking",status:v,doctor:N,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:Yl+dy+Ki}),
a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...M.map(K=>`${K.
label??K.id} ${K.detected}`)].filter(Boolean).join(" · ")}),a(z,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),
c?.first.state==="repair"&&a(z,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),ws(c?.first)&&a(z,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},
24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(Hl,{request:b,read:y,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{n(!1),g()},"onD\
one")}):a(z,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(Wl,{request:b,read:y,onDone:o(()=>{s(!1),g()},"onDone"),
onCancel:o(()=>s(!1),"onCancel")}):a(z,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(ay,{status:v,removeTools:E}),f("details",{open:i.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...R.filter(K=>K.hardware).map(K=>f("section",{children:[a("h4",{children:K.title}),a(RE[K.id],{ctx:e,step:K,status:v,update:l,chat:S})]},K.id))]})]})]})}
o(jp,"SetupSettings");function py({status:e}){let t=e.data?.profile,[n,r]=C(!1),[s,i]=C(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await Np(t),D.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(ft,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(We,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(We,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(z,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(py,"StudioNeeded");function uy(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(uy,"blockRetainedControls");function ME(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&hd(e)||uy(e)}o(ME,"blockRetainedKeys");function my({shell:e}){let t=ae(()=>e.gameList.filter(s=>!At(s)),[e.gameList]);if(!e.retainingBuild&&!dt()&&!e.ambientStudio)
return a(py,{status:e.status},"studio-needed");let n=a(Fx,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.
libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.
retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?uy:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?ME:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(my,"Build");var Ni=new Map,Dr=null,PE=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Up(){Dr=null;let e=[...Ni];Ni.clear();
for(let[t,n]of e){Be(t,s=>n.reduce(ph,s));let r=Ce.get()[t];r&&!r.busy&&r.heldPick&&Gn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&zo(t)}}o(Up,"flushChat\
Events");function TE(e,t){let n=Ni.get(e);if(n?n.push(t):Ni.set(e,[t]),!PE.has(t.type)){Dr&&Dr.cancel(),Up();return}if(!Dr)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Up);Dr={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Up,50);Dr={cancel:o(()=>clearTimeout(s),"cancel")}}}o(TE,"queueChatEvent");var _E=dn();
function fy(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;uh();let n=_E(e,()=>{mh(),Dr?.cancel(),Dr=null,Ni.clear(),Yf()});if(t)for(let r of $f)n.add(t(r,
s=>{if(!n.active())return;let i=Wt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Zs(i);return}TE(i,s)}}))}o(fy,"watchBuildChats");var hy=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var gy=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var by=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var xy=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var yy=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var wy=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var vy=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
)}`;var Ay=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
dary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${je};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
accent)}
.cs-pc-row{align-items:center;display:flex;font-size:12.5px;gap:6px;justify-content:space-between;padding:10px 0}.cs-pc-row+.cs-pc-row{border-top:1px solid var(--ui-stroke-tertiary)}.cs-pc-row:last-ch\
ild{
padding-bottom:0}.cs-pc-name{font-weight:600;line-height:1.4;min-width:0;overflow-wrap:anywhere}.cs-pc-name span{color:var(--ui-text-tertiary);display:block;font-size:11.5px;font-weight:400}.cs-pc-cap\
s{
display:grid;flex:none;gap:4px;max-width:100%}.cs-pc-caps>div{display:flex;flex-wrap:wrap;gap:3px}.cs-pc-caps kbd{background:var(--ui-bg-tertiary);border:1px solid var(--ui-stroke-secondary);border-bo\
ttom-width:2px;
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${V};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
border-color:var(--ui-accent);color:white;transform:translateY(1px)}.cs-ip:not(.narrow) .cs-pc-row:has(.cs-pc-pad){flex-direction:column;text-align:center}.cs-ip:not(.narrow) .cs-pc-caps:has(.cs-pc-pa\
d){
display:flex;gap:12px}.cs-ip:not(.narrow) .cs-pc-caps .cs-pc-pad{display:grid;gap:2px;grid-template-columns:repeat(3,21px)}.cs-ip:not(.narrow) .cs-pc-pad kbd:nth-child(2){grid-area:1 / 2}.cs-ip:not(.n\
arrow)
.cs-pc-pad kbd:first-child{grid-area:2 / 1}.cs-ip:not(.narrow) .cs-pc-pad kbd:nth-child(3){grid-area:2 / 2}.cs-ip:not(.narrow) .cs-pc-pad kbd:last-child{grid-area:2 / 3}.cs-ip.testing .cs-pc-row{paddi\
ng-block:6px}
.cs-ip.testing .cs-pc-heading{padding-bottom:10px}.cs-ip.narrow .cs-pc{border:0;border-top:1px solid var(--ui-stroke-tertiary);padding:10px;width:100%}.cs-ip.narrow .cs-pc-heading{display:none}.cs-ip.\
narrow
.cs-pc-inner{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:space-evenly}.cs-ip.narrow .cs-pc-row{border:0;flex-direction:column-reverse;font-size:11.5px;gap:4px;padding:0;text-align:center}\

.cs-ip.narrow .cs-pc-caps{display:flex;gap:7px}.cs-ip.narrow .cs-pc-caps .cs-pc-pad:last-child kbd:nth-child(2){order:-1}.cs-ip.narrow .cs-pc-caps kbd{height:21px;min-width:18px;padding:0 3px}.cs-pt-f\
ooter,
.cs-pt-row,.cs-pt-entry{align-items:center;display:flex;gap:8px}.cs-pt-footer,.cs-pt-row{flex-wrap:wrap}.cs-pt-footer,.cs-pt-panel{background:var(--ui-bg-secondary);border:0;border-top:1px solid var(-\
-ui-stroke-tertiary);
margin:0;min-width:0;padding:10px 14px}.cs-pt-footer .cs-b-pm-btn,.cs-pt-panel .cs-b-pm-btn,.cs-pt-editor .cs-b-pm-btn,.cs-pt-panel .cs-b-link,.cs-pt-footer .cs-b-link{align-items:center;display:inlin\
e-flex;
gap:6px}.cs-pt-note{color:var(--ui-text-secondary);flex:1 1 110px;font-size:12px;overflow-wrap:anywhere}.cs-pt-note+.cs-grow{display:none}.cs-pt-badge{background:color-mix(in srgb,var(--ui-accent) 18%\
,transparent);
border-radius:5px;font:600 11px ${V};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-margin-block:12px}.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}
.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${V}}.cs-pt-question{font-size:14.5px;font-weight:600;line-height:1.4;overflow-wrap:anywhere}.cs-p\
t-panel
.cs-b-sugg-chip{font-size:12.5px;overflow-wrap:anywhere;padding:6px 12px}.cs-pt-panel .cs-b-sugg-chip[aria-pressed=true]{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);border:1px solid\

var(--ui-accent);color:var(--ui-text-primary)}.cs-pt-entry{background:var(--ui-bg-editor);border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);padding:8px 10px}.cs-pt-entry:focus-wi\
thin{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-pt-entry textarea{background:none;border:0;color:inherit;flex:1;font:inherit;min-width:0;outline:none;padding:0;resize:vertical}.cs-pt-thumb{flex:none;p\
osition:relative;
width:50px}.cs-pt-thumb img,.cs-pt-image img{border-radius:5px;display:block;image-rendering:pixelated;width:100%}.cs-pt-answer{border-bottom:1px solid var(--ui-stroke-tertiary);padding:10px 0}.cs-pt-\
answer
.cs-grow{min-width:80px;overflow-wrap:anywhere;white-space:pre-wrap}.cs-pt-list{max-height:260px;overflow-y:auto}.cs-pt-list .cs-b-pm-eyebrow{display:block;margin:10px 0 5px}.cs-pt-check{align-items:c\
enter;
background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;gap:8px;justify-content:space-between;overflow-wrap:anywhere;padding:7px;text-align:l\
eft;
width:100%}.cs-pt-check:hover{background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-stage.marking{position:relative}.cs-ip-stage.marking .cs-ip-screen{visibility:hidden}.cs-pt-editor{al\
ign-items:center;
container-type:size;background:var(--ui-bg-editor);display:flex;flex-direction:column;gap:12px;inset:0;justify-content:center;padding:12px;position:absolute}.cs-pt-image{aspect-ratio:10 / 9;background\
:transparent;
border:0;cursor:crosshair;display:block;padding:0;position:relative;width:min(100cqw,calc((100cqh - 48px) * 10 / 9))}.cs-pt-pin{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);border:2p\
x
solid white;border-radius:4px;box-shadow:0 0 0 2px var(--ui-accent);height:8%;left:50%;pointer-events:none;position:absolute;top:50%;transform:translate(-50%,-50%);width:7.2%}.cs-pt-pin .cs-ip-n{box-s\
hadow:0
0 0 1px white;position:absolute;right:-10px;top:-10px}.cs-pt-thumb .cs-pt-pin{background:var(--ui-accent);border-radius:50%;height:8px;width:8px}.cs-pt-thumb .cs-ip-n{display:none}@container (max-widt\
h:
460px){.cs-ip-bar .cs-b-bn,.cs-ip-bar .cs-ip-sep{display:none}.cs-ip-bar{gap:1px;padding-left:8px}.cs-ip-bar .cs-ip-btn{padding:0 5px}.cs-pt-panel,.cs-pt-footer{padding:10px}.cs-pt-row,.cs-pt-footer,.\
cs-pt-panel
.cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var ky=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
color:white}.cs-ip-btn.primary:hover:not(:disabled){background:color-mix(in srgb,var(--ui-accent) 85%,white);color:white}.cs-ip-menu{flex:none;position:relative}.cs-ip-pop{background:linear-gradient(v\
ar(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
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
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${V};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shado\
w:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var Sy=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var Ey=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var Ky=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var Ny=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var Cy="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",By=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${V};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${je};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${V};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Cy} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${V};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${je};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${Cy}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var DE="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Ry=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
ate-columns:150px minmax(0,1fr);height:420px}.cs-b-pm-rail{border-right:1px solid var(--ui-stroke-tertiary);display:flex;
flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:poi\
nter;
display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary)}.cs-b-pm-rail button i{color:var(--ui-text-tertiary);\

font:600 10px/1 ${V};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-\
text-primary)}
.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:st\
art;
display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right:4px}.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5p\
x/1
${V};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color\
:inherit;
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${DE};box-shadow:inset 0 0 0 1px
var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background .cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{heigh\
t:100%;
image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-height:100%;max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focu\
s-visible
.cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{color:var(--ui-text-secondary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${V};font-style:normal;letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic>\

i{left:4px;position:absolute;top:4px}.cs-b-pm-pic>em{background:var(--ui-yellow);height:7px;position:absolute;right:5px;top:5px;width:7px}.cs-b-pm-set{border-top:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:12px;grid-column:1 / -1;grid-template-columns:188px minmax(0,1fr);padding:8px 0}.cs-b-pm-art-scroll>small+.cs-b-pm-set,.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only\
-child{
min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${je};gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-tr\
ansform:uppercase}
.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set b>i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-\
pm-states{
display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .cs-b-pm-pic{height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);gri\
d-template-rows:auto
minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-right:0;flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:c\
olumn}}`;var My=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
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
h3{font:400 20px/1.1 ${je};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${je};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${je};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${je};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
e;
margin:0;padding:0}.cs-b-pm-pop li{align-items:center;display:flex;gap:9px}.cs-b-pm-pop li i{box-shadow:inset 0 0 0 1px var(--ui-text-tertiary);display:block;height:6px;width:6px}.cs-b-pm-form{display\
:flex;
flex-direction:column;margin:-10px -10px -8px -12px}.cs-b-pm-one{border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:14px;padding:20px 20px 16px}.cs-b-pm-one label\
{
font-size:17px;line-height:1.4}.cs-b-pm-one textarea{min-height:84px}.cs-b-pm-foot{align-items:center;display:flex;gap:8px;padding:10px 12px 10px 16px}.cs-b-pm-dots{display:flex;gap:5px}.cs-b-pm-dots \
i{
background:var(--ui-stroke-secondary);display:block;height:6px;width:18px}.cs-b-pm-dots i.done{background:var(--ui-green)}.cs-b-pm-dots i.now{background:var(--ui-accent)}.cs-b-pm-sheet{border-left:1px\

solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;flex-direction:column;font-size:13.5px;gap:16px;overflow-y:auto;padding:0 20px 16px;width:340px}.cs-b-pm-sheet h3{border-bo\
ttom:1px
solid var(--ui-stroke-tertiary);font:400 17px/1 ${je};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
pm-sec
p{align-items:baseline;display:flex;gap:8px;line-height:1.45;margin:0}.cs-b-pm-sec p::before{background:var(--ui-accent);content:"";flex:none;height:5px;transform:translateY(-2px);width:5px}.cs-b-pm-s\
ec
p.agent::before{background:var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-sec p.open{color:var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-sec p.open::before{background:transp\
arent;
box-shadow:inset 0 0 0 1px var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-sec img{align-self:flex-start;height:72px;image-rendering:pixelated}.cs-b-pm-key{border-top:1px solid var(--ui-st\
roke-tertiary);
color:var(--ui-text-tertiary);display:flex;font-size:11.5px;gap:14px;padding-top:12px}.cs-b-pm-key span::before{background:var(--ui-accent);content:"";display:inline-block;height:5px;margin-right:6px;\

transform:translateY(-1px);width:5px}.cs-b-pm-key span+span::before{background:var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-spin{animation:cs-b-pm-spin .9s linear infinite;border:2px so\
lid
color-mix(in srgb,var(--ui-accent) 30%,transparent);border-radius:50%;border-top-color:var(--ui-accent);display:block;flex:none;height:9px;width:9px}@keyframes cs-b-pm-spin{to{transform:rotate(360deg)\
}}
.cs-b-pm-bar{background:var(--ui-stroke-tertiary);height:6px}.cs-b-pm-bar i{background:var(--ui-accent);display:block;height:100%;transition:width .3s ease}.cs-b-pm-bar i.on{animation:cs-b-pm-slide .8\
s
linear infinite;background:repeating-linear-gradient(115deg,var(--ui-accent) 0 8px,color-mix(in srgb,var(--ui-accent) 62%,transparent) 8px 14px);background-size:28px 100%}@keyframes cs-b-pm-slide{to{b\
ackground-position:28px
0}}.cs-b-pm-jobs{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-b-pm-jobs li{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-tertiary);\

display:flex;gap:12px;padding:9px 0}.cs-b-pm-jobs li>div{display:flex;flex:1;flex-direction:column;gap:3px;min-width:0}.cs-b-pm-jobs li small{color:var(--ui-text-tertiary);font-size:12px}.cs-b-pm-jobs\

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${V};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs\

li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-directio\
n:column;
gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduce\
d-motion:reduce){
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function Py({game:e,prompt:t}){if(At(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Fo(n?e.session.storedId:"",t)}o(Py,"coverRequested");var Ty={id:"build",label:"Build",
Page:my,pad:"build",css:[mf,vy,yy,Ny,df,By,ky,Ey,hy,by,Sy,xy,gy,pf,hf,Ky,wy,My,Ry,Ay,uf],register:o(e=>{fy(e),Mg(e),nf(e)},"register"),listens:{"games.coverRequested":Py,"games.chatPromptRequested":Py,
"emulator.presented":o(e=>af(e),"emulator.presented"),"games.removed":o(e=>Qf(e?.deleted),"games.removed")}};var _y=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${je};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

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
white-space:nowrap}`;var Iy=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${V};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text\
-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function Vn(e,t={},n){try{return await Fe(Am,{action:e,...t},n)}catch(r){return{ok:!1,error:Xe(r,"install on your Chromatic")}}}o(Vn,"askDevice");var zp=de(0),Wp=de(0),Ci=new Map,OE=["scanning","dispatching","flashing"],GE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},FE=o(
()=>zp.set(zp.get()+1),"followFlashes"),Dy=o(()=>Wp.set(Wp.get()+1),"forgetDeviceStatus");function Oy(e){e?.requestId&&Ci.set(e.requestId,on(e)?"following":"told"),FE()}o(Oy,"followFlash");var on=o(e=>!!e&&
e.phase!=="settled","writing");function Ql(e){return on(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":GE[e?.outcome]??null}o(Ql,"flashLabel");function Gy(e){e.outcome===
"succeeded"?D.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&D.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(Gy,"tell");function LE(e){for(let t of e){let n=Ci.get(t.requestId);on(t)?n!=="told"&&Ci.set(t.requestId,"following"):n==="following"&&(Ci.set(t.requestId,"told"),Gy(t))}}o(LE,
"observe");function qp(e){let t=_e(),n=Z(zp),r=Z(Wp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=ye({queryKey:[q,"deviceInstall",r],queryFn:o(()=>Vn("status"),"queryFn"),enabled:n>
0||s.some(on),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(on)||OE.includes(u?.session?.state)||s.some(on)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return I(()=>{n>0&&i.refetch?.()},[n]),I(()=>{LE(l),l.some(p=>p.phase==="\
settled"&&Ci.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[q,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await Vn("check",{game:p.id});u.ok!==!0?D.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?D.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&Gy(u.record),t.invalidateQueries({queryKey:[
q,"games"]}),i.refetch?.()},"check")}}o(qp,"useDeviceOps");function Fy(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(Fy,"Art");function Ly({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(z,{onClick:o(()=>{Kr(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(Ly,"GamesFolder");var mo=de(null),jy=o(()=>Z(mo),"useFlash"),jE={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartr\
idge ROM"};function Vl(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?jE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Vl,"installBlocked");var $p=o(e=>mo.get()===e,"current");function As(e,t){let n={...e,...t};return mo.set(n),n}o(As,"show");async function Bi(e,t){let n=As({surface:t,game:e},{step:"finding"}),r=await Vn(
"devices",{game:e.id},12e4);if(!$p(n)){r.session&&Vn("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?As(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(mo.set(null),D.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=As(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Hp(i,s[0].choice)}o(Bi,"startFlash");async function Hp(e,t){let n=As(e,{step:"reading"}),r=await Vn("confirm",{session:e.session,choice:t});if($p(n)){if(r.ok!==!0){
Jl(),D.notify({kind:"error",message:r.error||"The game could not be read."});return}As(n,{step:"confirm",facts:r})}}o(Hp,"chooseDevice");async function Uy(e){let t=As(e,{step:"sending"}),n=await Vn("f\
lash",{session:e.session,confirm:e.facts.confirm});$p(t)&&mo.set(null),Oy(n.record),n.ok!==!0&&D.notify({kind:"error",message:n.error||"Install failed."})}o(Uy,"confirmFlash");function Jl(){let e=mo.get();
!e||e.step==="sending"||(mo.set(null),e.session&&Vn("cancel",{session:e.session}))}o(Jl,"closeFlash");var zy="gameJobs",Ri=de(null),Yp=new Set,fo=de({}),ho=de(0),UE={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Fr=o(e=>UE[e?.kind]??"Working…","jobLabel"),
rt=o(e=>e?.state==="running","running");function Wy(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Qp(e,n.
payload)}),t("plugin.hermretro.updates",()=>ho.set(ho.get()+1)))}o(Wy,"watchJobs");function Qp(e,t){let n=fo.get()[t.id];fo.set({...fo.get(),[t.id]:t}),!rt(t)&&n?.state!==t.state&&(ho.set(ho.get()+1),
zE(t),WE(e,t))}o(Qp,"record");function zE(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Rn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Rn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(zE,"removed");function WE(e,t){Or(e)[t.id]&&(t.state==="failed"&&D.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
D.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Gr(e,t.id))}o(WE,"settle");function Or(e){return Ri.get()===null&&Ri.set(e.storage.get(zy,{})??{}),Ri.get()}o(Or,"started");
function Vp(e,t){e.storage.set(zy,t),Ri.set(t)}o(Vp,"keep");function Gr(e,t){let{[t]:n,...r}=Or(e);Vp(e,r)}o(Gr,"forget");function Jp(e){return Or(e),Z(Ri)}o(Jp,"useStarted");async function Lr(e,t,n){
let r=$r();Vp(e,{...Or(e),[r]:{method:t,params:n}}),Yp.add(r);let s;try{s=await Fe(t,{...n,requestId:r})}catch(i){return i instanceof pn||ce(i).notLoaded?(Gr(e,r),{error:Xe(i,"install games")}):{requestId:r}}finally{
qE(e,r)}return s?.ok===!0&&s.job?(Qp(e,s.job),{job:s.job}):(Gr(e,r),{error:s?.error||"The change could not start."})}o(Lr,"startJob");function qE(e,t){Yp.delete(t);let n=Or(e)[t];n&&Vp(e,{...Or(e),[t]:{
...n,sentAt:Date.now()}})}o(qE,"sent");function $E(e,t,n){return!Yp.has(t)&&(Or(e)[t]?.sentAt??0)<n}o($E,"couldSee");function qy(e,t,n){let r=_e(),s=Z(fo),i=Z(ho),l=Jp(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(rt)||(n??[]).some(u=>rt(u.job)),p=ye({queryKey:[q,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Fe(Cm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return I(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),h=p.data.askedAt??0,m=o(b=>!u.has(b)&&$E(e,b,h),"\
gone");for(let b of p.data.jobs)Qp(e,b);for(let b of Object.keys(Or(e)))m(b)&&Gr(e,b);let g=Object.values(fo.get()).filter(b=>rt(b)&&m(b.id));g.length&&(fo.set(Object.fromEntries(Object.entries(fo.get()).
filter(([b])=>!g.some(y=>y.id===b)))),ho.set(ho.get()+1))},[p.data]),I(()=>{i&&(r.invalidateQueries({queryKey:[q,"games"]}),r.invalidateQueries({queryKey:[q,"gameBuildStatus"]}))},[i]),s}o(qy,"useJobs");
function jr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&rt(r))??n}o(jr,"jobFor");var HE=36e5;function $y(e){let t=_e(),n=ye({queryKey:[q,"gameUpdates",e],queryFn:o(()=>Fe(Rm,{}),"queryFn"),refetchOnMount:"always",refetchInterval:HE,refetchOnWindowFocus:!1,retry:!1});I(()=>{n.data&&
t.invalidateQueries({queryKey:[q,"games"]})},[n.data])}o($y,"useUpdateCheck");function Hy(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(Hy,"updateLabel");var Qy="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Yy={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function YE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:At(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>fn(e,t,Ah(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>fn(e,t,ni(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${ue} shows it beside the chat when it is built.`,run:o(()=>fn(e,t,ni(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(YE,"primaryAction");function QE(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(QE,"changeRows");function VE({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[m,g]=C(!1),[b,y]=C(!1),x=G(null),E=t.displayTitle||t.title,w=YE(e,t,u),A=!["failed","unbuilt","romChange\
d"].includes(t.state),S=t.card??null,v=n?.cover??t.cover,N=S?.complete&&(t.imageVersion?v:!0),M=!At(t),R=Vl(t,{hardwareOn:l,busy:r});I(()=>{if(!m)return;let P=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),T=o(O=>{x.current&&!x.current.contains(O.target)&&g(!1)},"onDown"),B=o(O=>{if(O.key==="Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(O.
key==="ArrowDown"||O.key==="ArrowUp"){let F=P(),U=F.indexOf(document.activeElement);O.preventDefault(),F[(U+(O.key==="ArrowDown"?1:F.length-1))%F.length]?.focus?.()}},"onKey");return P()[0]?.focus?.(),
window.addEventListener("mousedown",T),window.addEventListener("keydown",B),()=>{window.removeEventListener("mousedown",T),window.removeEventListener("keydown",B)}},[m]);let K=o(async P=>{g(!1),y(!0);
try{await P()}finally{y(!1)}},"run"),k=o((P,T,B,{disabled:O=!1,why:F}={})=>f("button",{disabled:O,onClick:o(()=>{K(B)},"onClick"),role:"menuitem",title:F,type:"button",children:[a(L,{name:P,size:13}),
a("span",{children:T}),F&&O?a("em",{children:F}):null]},T),"item"),_=[...QE(t,s,k),t.state==="changed"&&t.webExport?k("play","Play last build",()=>u(t.id)):null,A?k("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!R,why:R??void 0}):null,i?.outcome==="unknown"&&d?k("question","Check",()=>d(t)):null,M?k("comment-discussion","Open its chat",()=>fn(e,t)):null,M&&!N&&h?k("sparkle",v?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?k("folder-opened","Show in folder",()=>Kr(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?k("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(is,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:k}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:x,
children:[a(xt,{label:w.title,children:f("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{K(w.run)},"onClick"),type:"button",children:[a(L,{name:w.icon,size:13}),
w.label]})}),a("button",{"aria-expanded":m,"aria-haspopup":"menu","aria-label":`More for ${E}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!m),"onClick"),type:"button",children:a(L,
{name:"chevron-down",size:12})}),m&&!r?a("div",{"aria-label":`${E} actions`,className:"cs-gmenu",role:"menu",children:_}):null]})}o(VE,"GameActions");function JE({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(JE,"LayoutTag");function XE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(XE,"DuplicateTag");var ZE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function eK({game:e,job:t,deviceOp:n}){if(rt(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),Fr(t)]});let r=Ql(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return on(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",Hy(e.install.update)):r?s(ZE[n.outcome]??"bad",r):null}o(eK,"ChangeTag");function Vy({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,m,g]=br(t),b=t.displayTitle||t.title,y=t.card??null,x=rt(n)||on(s),E=!["unbuilt","failed","romChanged"].includes(t.state),w=E&&!x,[A,S]=Yy[t.state]??
(t.state==="unchecked"?[]:Yy.unbuilt),v=S?vh(t,{kind:!1}):[],N=v[v.length-1];return f("article",{className:"cs-gcard",children:[a(jn,{disabled:!w,image:m,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:E?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):y?.tagline?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).join(`
`),children:y.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:v.join(" · "),children:[S?f("span",{className:`cs-gst ${A}`,children:[a("i",
{}),S]}):null,a("span",{children:N}),a(eK,{deviceOp:s,game:t,job:n}),a(JE,{layout:t.layout}),a(XE,{folders:t.duplicateId})]})]}),a(VE,{ctx:e,game:t,image:m,busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:u,onPlay:p})]})}o(Vy,"GameCard");var Ur=de(null),tK={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Xy(e){let t={
game:e,plan:null};Ur.set(t);let n;try{n=await Fe(Os,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Xe(r,"delete games")}}if(Ur.get()===t){if(n?.ok!==!0){Ur.set(null),D.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Ur.set({game:e,plan:n})}}o(Xy,"askDelete");var Jy=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function nK(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:tK[e.code]??"Not now"}o(nK,"why");function Zy({ctx:e}){let t=Z(Ur),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Ur.
set(null);let c=await Lr(e,Os,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&D.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=nK(l,n);return a(z,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[Jy(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Jy(l.part,
n.choices.length===1)},l.part)}):[];return a(Mt,{open:!!t,onOpenChange:o(l=>{l||Ur.set(null)},"onOpenChange"),children:t?f(Pt,{className:"cs-delete",children:[a(gt,{children:a(bt,{children:`Delete ${r}\
?`})}),n?null:a(We,{quiet:!0,children:"Reading the game…"}),a(Tt,{children:[...i,a(z,{onClick:o(()=>Ur.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(Zy,
"DeleteDialog");var e0=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function rK(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(rK,"lastFlashedLine");function Xl({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Xl,"Fact");function Zl({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Zl,"Notes");function oK(e){if(e.step==="finding")return a(We,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Zl,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(z,{onClick:o(()=>{Hp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:e0(t)},t.choice))}),a(Zl,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Xl,{label:"Version",value:t.version??"—"}),a(Xl,{label:"Device",value:e0(t.device)}),
a(Xl,{label:"ROM size",value:Kt(t.sizeBytes,{unit:"KB"})}),a(Xl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:rK(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Zl,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(We,{children:"Re\
ading the game…"}),a(Zl,{diagnostics:e.diagnostics})]})}o(oK,"body");function sK(e){let t=a(z,{disabled:e.step==="sending",onClick:Jl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(z,{onClick:o(()=>{Bi(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(z,{disabled:e.step==="sendin\
g",onClick:o(()=>{Uy(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(sK,"actions");function Xp({surface:e}){let t=jy(),n=!!(t&&t.surface===e);return a(Mt,{open:n,onOpenChange:o(
r=>{r||Jl()},"onOpenChange"),children:n?f(Pt,{className:"cs-flash",children:[a(gt,{children:a(bt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),oK(t),a(Tt,{children:sK(t)})]}):null})}
o(Xp,"FlashDialog");var iK=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function aK(e,t,n){let r=t.expect?.baseline??{},s=e?jr(n,e):null;return!e||rt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(aK,"changedSince");function t0({ctx:e,jobs:t,games:n}){let r=Jp(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?aK(i,s,t):!1;I(()=>{s&&l&&Gr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Gr(e,s.id),d==="keep_mine"||!p)return;let u=await Lr(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&D.notify({kind:"error",message:u.error})},"choose");return a(Mt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Gr(e,s.id)},"onOpenChange"),children:f(Pt,{className:"cs-dl-choice",children:[a(gt,{children:a(
bt,{children:"You edited this game"})}),a(Tt,{children:iK.map(([d,p])=>a(z,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(t0,"ChoiceDia\
log");var lK=66e4;function n0(){let[e,t]=C(""),[n,r]=C(null),[s,i]=C(null),l=G(""),c=G(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,m;r(u);try{m={link:u,answer:await Fe(Km,{link:u},lK)}}catch(g){m={link:u,error:Xe(g,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(m))},"read"),review:s,close:o(()=>i(null),"close")}}o(n0,"useLinkReview");function r0({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return f("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(z,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(r0,"LinkBox");function cK(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(cK,"blocker");var dK=60,o0=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function pK(e,t){return[...e].length>dK?"Too long":t.some(n=>o0(n)===o0(e))?"Taken":null}o(pK,"titleBlocker");var uK=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Zp({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Zp,"List");function mK({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Zp,{items:[...e.deleted,...n?[uK(n,"chat")]:[]],title:"Deleted"}),a(Zp,{items:e.replaced,title:"Replaced"}),a(Zp,{items:e.added,title:"Added"})]})}
o(mK,"Changes");function s0({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=C(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=C(()=>new Set);I(()=>h(new Set),[e]),I(()=>Eo("game\
s.removed",A=>{A?.left&&h(S=>new Set(S).add(A.id))}),[]);let m=o(()=>{i(null),r()},"close"),g=o(A=>{i(null),n(A)},"choose"),b=o(async()=>{let A={plan:null};i(A);let S;try{S=await Fe(Os,{action:"plan",
id:l.id})}catch(v){S={ok:!1,error:Xe(v,"overwrite games")}}if(S?.ok!==!0){m(),D.notify({kind:"error",message:S?.error||"The game could not be read."});return}i(v=>v===A?{plan:S}:v)},"overwrite"),y=o(()=>[
a(gt,{children:a(bt,{children:`You already have ${l.title}`})},"head"),a(Tt,{children:[a(z,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(z,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(z,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let A=p?cK(
p):null;return[a(gt,{children:a(bt,{children:`Overwrite ${l.title}?`})},"head"),p?a(mK,{changes:d,plan:p},"changes"):a(We,{quiet:!0,children:"Reading the game…"},"reading"),a(Tt,{children:[a(z,{disabled:!p||
!!A,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:A??void 0,variant:"destructive",children:A?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:A})]}):"Overwrite"},"overwrite"),a(z,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),E=o(()=>{let A=s.title.trim(),S=pK(A,c.taken.filter(M=>!u.
has(M.id)).map(M=>M.title)),v=!!A&&!S,N=o(()=>{v&&g({choice:"rename",holder:l.id,title:A})},"submit");return[a(gt,{children:a(bt,{children:"Rename"})},"head"),a(Xi,{"aria-label":"Title",autoFocus:!0,onChange:o(
M=>i({title:M.target.value}),"onChange"),onFocus:o(M=>M.target.select(),"onFocus"),onKeyDown:o(M=>{M.key==="Enter"&&!M.nativeEvent?.isComposing&&(M.preventDefault(),N())},"onKeyDown"),value:s.title},"\
title"),a(Tt,{children:[a(z,{disabled:!v,onClick:N,size:"sm",title:S??void 0,variant:"default",children:S?f("span",{children:["Rename",a("em",{className:"cs-why",children:S})]}):"Rename"},"rename"),a(
z,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(Mt,{open:!!(t&&d),onOpenChange:o(A=>{A||m()},"onOpenChange"),children:t&&d?a(Pt,{className:"cs-dl\
-conflict",children:o(()=>s===null?y():"title"in s?E():x(),"shown")()}):null})}o(s0,"ConflictDialog");var i0=[["game","Install game"],["game+source","Install game + source"]];function a0(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(a0,"blocker");var eu=o(e=>Kt(e,e<1e6?{unit:"KB"}:{}),"bytes");function fK(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
eu(n(t.mode)):null:[n("game")?eu(n("game")):null,r?`${eu(r)} with source`:null].filter(Boolean).join(", ")||null}o(fK,"sizes");function hK(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(hK,"findings");function l0({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=C(null),[c,d]=C(null),p=i?n[i.requestId]:null,u=Object.values(n).find(K=>K.kind==="install"&&K.game===t.id&&rt(K))??null,m=(t.alreadyInstalled??[]).find(K=>K.sameSource)??null,g=m?null:t.conflict??
null,b=m?.id??g?.holder.id,y=b?r.find(K=>K.id===b):null,x=y?jr(n,y):null,E=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",w=rt(p)||rt(x)||!!u;I(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let A=o(async(K,k={})=>{let _={source:t.source,commit:t.commit,mode:K,title:t.title,identity:t.id,...k},P=await Lr(e,Nm,_);P.error?D.notify({kind:"error",message:P.error}):l({requestId:P.
job?.id??P.requestId,mode:K})},"install"),S=o((K,k,_,P)=>a("span",{title:_??void 0,children:a(z,{disabled:!!_||w||E,onClick:P,size:"sm",variant:K==="game"?"default":"outline",children:rt(p)&&i?.mode===
K?Fr(p):k})},K),"button"),v=!!m&&m.ref===t.source?.ref&&m.commit===t.commit,N=m?[v?S("installed","Installed","This version is installed.",null):S(m.mode,"Update",a0(t.modes?.[m.mode]),()=>A(m.mode,{holder:m.
id}))]:i0.map(([K,k])=>S(K,k,a0(t.modes?.[K]),()=>g?d(K):A(K))),M=v?[]:m?[m.mode]:i0.map(([K])=>K),R=t.containsCode&&M.includes("game+source")?f("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return f("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,f("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,fK(t,m),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:hK(t).map(K=>a("li",{children:K.message},K.message??K.code))}),f("div",{className:"cs-dl-actions",children:[...N,u&&!(rt(p)&&u.id===p.id)?f("span",{className:"cs-g\
st",children:[a("i",{}),Fr(u)]},"job"):null,R,a(z,{disabled:w,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(s0,{conflict:g,mode:c,onChoose:o(K=>{let k=c;d(null),A(k,{conflict:K})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(l0,"ReviewCard");async function tu(e,t,n){let r=await Lr(e,t,n);r.error&&D.notify({kind:"error",message:r.error})}o(tu,"changeGame");var c0=o(e=>({update:o(t=>tu(e,Qc,{id:t.id}),"update"),goBack:o(t=>tu(e,Sm,{id:t.id}),
"goBack"),reinstall:o(t=>tu(e,Qc,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function gK({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(gK,"Read");function bK({job:e}){return f("article",{className:"cs-gcard",children:[a(Yo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),Fr(e)]})})]})]})}o(bK,"Installing");function xK({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>jr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(rt).map(s=>`${n[s.game]??s.title}: ${Fr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(xK,"Announcer");function d0({ctx:e,cards:t=[],games:n,jobs:r}){let s=n0(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&rt(c)&&c.game!==i?.id);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[f("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(r0,{review:s})]}),a(gK,{review:s}),i?a(l0,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(bK,{job:c},c.id))]}):null,a(t0,{ctx:e,games:n,jobs:r}),a(xK,{games:n,jobs:r})]})}o(d0,"Downloaded");function yK({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(z,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(yK,"DeviceStrip");function p0({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=qp([e]),s=Vl(e,{hardwareOn:t,busy:rt(e.job)||on(r[e.id]??e.deviceOp)});return[a(ls,{disabled:!!s,
icon:"desktop-download",run:o(()=>Bi(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Xp,{surface:"bar"},"dialog")]}o(p0,"InstallButton");function wK({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(wK,"DeviceChip");function vK({games:e,ops:t}){let n=e.map(r=>[r,Ql(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(vK,"FlashAnnouncer");function AK({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(L,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(AK,"NewGameCard");function kK({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(Ly,{ctx:e,path:t.data?.gamesDir},"folder"),m=c0(e),g=f(z,{onClick:c,size:"sm",variant:"default",children:[a(L,{name:"add",size:14}),"New game"]}),b=[a(Xp,{surface:"shelf"},"flash"),a(Zy,
{ctx:e},"delete"),a(vK,{games:u??[],ops:r.ops},"announce")],y=o(w=>a(Vy,{ctx:e,game:w,job:jr(n,w),changes:m,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Xy,onInstall:o(
A=>Bi(A,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},w.id),"card"),x=a(d0,{ctx:e,cards:(u??[]).filter(w=>w.section==="downloaded").map(y),games:u??[],jobs:n},"downloaded"),E=s?a(ft,{children:s}):null;
return s&&!u?.length?[a(wl,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:E}),a("div",{children:g})]},"err")]:u?u.length?
[a(wl,{title:"Your games",children:[a(wK,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),E?a("div",{role:"alert",children:E},"err"):null,f("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(w=>w.section!=="downloaded").map(y),
a(AK,{onNewGame:c},"new")]})]},"mine"),x,h,...b]:[a(yK,{hardwareOn:i,onSetUpDevice:d},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(ft,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(z,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(Fy,{})]},"e\
mpty"),x,...b]:[a(wl,{title:"Your games"},"head"),a(We,{quiet:!0,children:"Reading your games…"},"wait")]}o(kK,"GamesPage");function u0({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=qy(e.ctx,e.viaProfile,e.games.data?.games),s=qp(e.games.data?.games);return $y(e.viaProfile),a(kK,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Rn("games.coverRequested",{game:i,prompt:Qy}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(u0,"Games");var m0=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${V};letter-spacing:.1em\
;margin:0;
text-transform:uppercase}.cs-dl-link{align-items:center;display:flex;flex:1 1 320px;gap:8px;max-width:560px;min-width:0}.cs-dl-link input{background:var(--ui-bg-secondary);border:1px solid var(--ui-st\
roke-secondary);
border-radius:6px;color:var(--ui-text-primary);flex:1;font:12.5px ${V};height:30px;min-width:0;padding:0 10px}.cs-dl-link input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}
.cs-dl-review{align-items:start;background:var(--ui-bg-quaternary);border-radius:8px;display:grid;gap:16px;grid-template-columns:auto minmax(0,1fr);max-width:720px;padding:14px}.cs-dl-review .cover{he\
ight:144px;
image-rendering:pixelated;width:160px}.cs-dl-review h3{font:700 20px/1 ${je};letter-spacing:.03em;margin:0;text-transform:uppercase}.cs-dl-meta{color:var(--ui-text-tertiary);font:11.5px ${V};margin:0}\

.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-actions{align-items:center\
;
display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 0 0);height:1px;ove\
rflow:hidden;
position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height\
:50vh;
overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${V};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;\

font:12px ${V};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}@container (max-width: 520px){.cs-dl-review{grid-template-columns:1fr}}`;var f0={id:"games",label:"Games",Page:u0,css:[_y,m0,Iy],register:Wy,listens:{"games.removed":Dy},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[p0]}};async function ec(e,t){let n=await e(km,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(ec,"readGameBuildStatus");function SK({game:e,open:t}){let n=ye({queryKey:[q,"captures",e?.id??null],queryFn:o(()=>pt(vm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Nr,{children:Xe(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Nr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(SK,"Captures");function tc({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===wt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(xt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(is,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,At(t)?null:a(ls,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(xt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(z,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(L,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(xt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(z,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(L,{name:"screen-full",size:14})})})})]},"bar"),a(SK,{game:t,
open:p&&i},"caps")]}o(tc,"EmulatorBar");function nc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(z,{onClick:n,size:"sm",
variant:"default",children:[a(L,{name:"refresh",size:14}),"Load the new build"]}),a(z,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(nc,"OverPlayer");var h0=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function rc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(rc,"rngOf");var at=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Ct=32;function g0(e){let t=Math.ceil(e.W/Ct)+1,n=Math.ceil((e.H+64)/Ct)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Ct)),d=Math.min(t-1,Math.floor((l.x+l.w)/Ct)),p=Math.max(0,Math.floor((l.y+64)/Ct)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Ct));for(let h=p;h<=u;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(g0,"indexColliders");function go(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Ct)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Ct)),d=Math.max(0,Math.floor((n.y-8+64)/Ct)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Ct));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let m of t[u*e.gw+h])m._st!==i&&(m._st=i,s.push(m));if(r)for(let u of r)s.push(u);return s}o(go,"near");function Bt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
go(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?go(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)at(t,m)&&(t.vx>0&&p+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&p>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)at(t,m)&&(t.vy>0&&u<=m.y+.01?(t.y=m.y-t.h,t.vy=0,s=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&u<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=m)}return{ground:s,bumped:i,wall:l}}o(Bt,"physStep");function b0(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of go(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of go(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(b0,"solidAt");var bo=2,x0=1e3/60,EK=150,KK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function NK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/bo),Math.ceil((i.right-n.left)/bo)])}return r}o(NK,"flatSpans");function y0({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,E="",w="",
A="",S=null,v=null,N=null,M=0,R=null,K=null,k=o(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*bo}px`);let _=o(()=>{S!==null&&l(S),S=null,N=null},"pause"),P=o(H=>{if(S=null,g()||
k()){_();return}M+=Math.min(100,H-(N??H)),N=H;let $=0;for(;M>=x0&&$<4;)x.step(),M-=x0,$++;$&&x.render(),S=i(P)},"frame"),T=o(()=>{if(v=null,g())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){_();return}let $=Math.ceil(H.width/bo),oe=Math.ceil(H.height/bo),J=!!e.querySelector?.('[data-at-flat="arrival"]'),Y=NK(e,t),re=JSON.stringify(Y),se=wa(e,u),ne=KK(se.rgb);if(se.
css!==A&&e.style.setProperty("--cs-at-bg",se.css),A=se.css,!x||x.W!==$||x.H!==oe||E!==re){let Ne=x;if(x=n(s),x.build($,oe,{flat:Y}),E=re,t.style.width=`${$*bo}px`,t.style.height=`${oe*bo}px`,x.attach(
t,ne),k())for(let j=0;j<90;j++)x.step();Ne&&Object.assign(x,{score:Ne.score,coinsGot:Ne.coinsGot}),(J||Ne?.arriving)&&(x.arrive(),x.arriving=J),x.render()}else w!==ne&&(x.setPalette(ne),x.render());!!x.
arriving!==J&&(J&&x.arrive(),x.arriving=J,x.render()),w=ne,!k()&&S===null&&(S=i(P))},"sync"),B=o((H,$=!x)=>{g()||v!==null||R||($?R=p(()=>{R=null,T()}):v=c(T,H))},"schedule"),O=o(()=>{R?.(),R=null,v!==
null&&d(v),v=null},"cancelSync"),F=o(()=>{(g()||k())&&_(),!R&&(O(),B(0))},"motionChanged"),U=o(()=>{if(g())_(),e.style.removeProperty("--cs-at-bg"),A="",K?.(),K=null;else if(!K){let H=h("data-at-flat",
()=>B(EK)),$=y(()=>B(0));K=o(()=>{H(),$()},"unwatchPage")}O(),B(0,!0)},"visibilityChanged"),W=b(U);return m?.addEventListener("change",F),U(),()=>{_(),O(),K?.(),W(),e.style.removeProperty("--cs-at-bg"),
e.style.removeProperty("--cs-at-ground"),m?.removeEventListener("change",F)}}o(y0,"runAttract");function v0(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of CK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(v0,"buildSurfaces");function CK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of go(e,e.sGrid,d))if(at(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(CK,"standRuns");function BK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of go(e,e.sGrid,c))if(at(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(BK,"trimSpan");function yo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(yo,"surfaceAt");function Jn(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,m=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=m*1.4;let g=Bt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(u===0)continue;return{s:yo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(Jn,"simulate");function A0(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Bt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(A0,"trail");function ru(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Bt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:yo(e,r.x+10/2,r.y+28)}return null}o(ru,"landsFrom");var w0=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function k0(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of w0)r(Jn(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of w0)r(Jn(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Jn(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(Jn(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(k0,"edgesFor");function sc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(sc,"withoutMovers");function S0(e){sc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,k0(e,t))})}o(S0,"buildEdges");function E0(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of wo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,N)=>N.y-v.y);if(!p.length)break;let u=p[0],
h=s(u.y),m=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,y=o((v,N)=>{if(v>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let M=N;M<N+3;M++)if(!t(M,v)||e.at(M,v)!==0||e.at(M,v-1)!==0||e.at(M,v-2)!==0||e.
at(M,v+1)!==0||M>0&&e.at(M-1,v)!==0&&M===N||e.at(M+1,v)!==0&&M===N+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let N of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(y(h+v,N)){b={r:h+v,c:N};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:E}=b;for(let v=E;v<E+3;v++)e.grid[x*e.cols+v]=5;let w={x:E*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let A=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Ct));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Ct));v++)for(let N=Math.max(0,Math.floor(w.x/Ct));N<=Math.min(A-1,Math.floor((w.x+w.w)/Ct));N++)e.oGrid[v*A+N].push(w);let S={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!BK(e,S)){i.add(u.id);continue}e.surfaces.push(S),sc(e,()=>{for(let v of e.surfaces)(v===S||Math.abs(v.y-S.y)<160&&v.x1>S.x0-160&&v.x0<S.x1+160)&&e.edges.
set(v.id,k0(e,v))}),l++}return l}o(E0,"connect");function wo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(wo,"shortest");function K0(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(K0,"firstEdge");function N0(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let y of e.solids)if(at({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&at({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=o((b,y)=>{let x=[];for(let E of b){
let w={x:E.x,y:E.y,w:12,h:16};if(i(w)||c(w))return null;x.push(E)}for(let E of x)y&&(E.arc=y),e.coinSpots.push(E);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));sc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(E=>E.mode==="jump"&&Math.abs(E.lx-E.tx)>=40&&e.surfaces[E.to].y<=y.y+4).sort(()=>t()-.5);for(let E of x){
let w=A0(e,E.tx,y.y,E.lx);if(!w)continue;let A=[],S=null;for(let K of w)(!S||Math.hypot(K.x-S.x,K.y-S.y)>=30)&&(A.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),S=K);let v=A.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(v.length<3)continue;let N=Math.floor((v.length-Math.min(4,v.length))/2),M={from:b,to:E.to,tx:E.tx,lx:E.lx,coins:[]},R=d(v.slice(N,N+Math.min(4,v.length)),M);if(R){M.coins=
R,e.arcs.push(M);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&m[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of m)b.sort(()=>t()-
.5);let g=[];for(let b=0;m.some(y=>y.length);b++){let y=m[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(E=>E.from===b.id||E.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let E=0;E<y&&e.coinSpots.length<h;E++){let w=b.l+E*x,A=w+x,S=A-w>=90&&t()<.6?3:2,v=30,N=t()<.25?52:0,M=(S-1)*v,R=w+M/2+t()*Math.max(
0,A-w-M);d(Array.from({length:S},(K,k)=>({x:Math.round(R+(k-(S-1)/2)*v)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let A of e.surfaces)
b.x+6>=A.l-1&&b.x+6<=A.r+1&&A.y>=b.y+16&&(!x||A.y<x.y)&&(x=A);if(!x)return!1;let E={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(at(E,y))return!0;let w={...E,vy:-6.6};for(let A=0;A<90;A++){if(Bt(e,w,
!1),at(w,y))return!0;if(w.vy===0&&A>2)break}return!1})}o(N0,"placeCoins");function C0(e,t,n,{flat:r=[]}={}){let s=rc(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((P,T)=>P<0||P>=i||T<0||T>=l?0:d[T*i+P],"at"),u=o((P,T,B)=>{P>=0&&P<i&&
T>=0&&T<l&&(d[T*i+P]=B)},"set"),h=o(P=>c+P*24,"cellY"),m=o((P,T)=>T>=1,"free"),g=l-2;for(let P=0;P<i;P++)u(P,g,1),u(P,g+1,2);let b=new Uint8Array(i),y=o((P,T)=>{for(let B=Math.max(0,P);B<=Math.min(i-1,
T);B++)b[B]=1},"claim"),x=o((P,T)=>{for(let B=P;B<=T;B++)if(B<2||B>i-3||b[B])return!1;return!0},"open"),E=[],w=o((P,T,B)=>{for(let O=1;O<=B;O++)u(P,g-O,6),u(P+1,g-O,6);E.push({c:P,dir:T,h:B,x:P*24,y:h(
g-B),timer:60+Math.floor(s()*300)}),y(P-1,P+2)},"pipe");for(let[P,T]of r)y(Math.floor(P/24)-1,Math.ceil(T/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let P=Math.floor(i/26);for(let T=0;T<P*3&&E.length<2+P;T++){let B=4+Math.floor(s()*(i-8));x(B-1,B+2)&&w(B,s()<.5?-1:1,2)}}let A=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let T=0;T<P*6&&A.length<
P;T++){let O=3+Math.floor(s()*(i-6-2));if(x(O-2,O+2+1)){for(let F=O;F<O+2;F++)u(F,g,0),u(F,g+1,0);A.push({c0:O,c1:O+2-1}),y(O-2,O+2+1)}}}if(l>=9){let P=Math.floor(i/22);for(let T=0,B=0;T<P*6&&B<P;T++){
let O=2+Math.floor(s()*2),F=3+Math.floor(s()*(i-6-2*O));if(x(F-1,F+2*O)){for(let U=0;U<O;U++)for(let W=0;W<=U;W++)u(F+U,g-1-W,8),u(F+2*O-1-U,g-1-W,8);y(F-1,F+2*O),B++}}}if(l>=18){let P=Math.floor(i/30);
for(let T=0,B=0;T<P*8&&B<P;T++){let O=4+Math.floor(s()*Math.min(6,l/4)),F=4+Math.floor(s()*(i-9)),U=x(F-1,F+2);for(let W=1;W<=O+2&&U;W++)for(let H=F-1;H<=F+2;H++)(!m(H,g-W)||p(H,g-W)!==0)&&(U=!1);if(U){
for(let W=1;W<=O;W++)u(F,g-W,8),u(F+1,g-W,8);u(F-1,g-O,5),u(F+2,g-O,5),y(F-1,F+2),B++}}}let S=[],v=o((P,T,B=3)=>{for(let O=0;O<=B;O++)if(p(P,T+O)!==0&&O>0)return!1;return p(P,T)===0},"clear");{let P=[];
for(let T=g-3;T>=1;T-=3)P.push(T);P[P.length-1]>1&&P.push(1),P.forEach((T,B)=>{let O=B===P.length-1,F=(B%2?0:3)+Math.floor(s()*2),U="";for(;F<i;){let W=O?3+Math.floor(s()*3):3+Math.floor(s()*2),H=[];for(let ne=F;ne<
Math.min(i,F+W);ne++)H.push(ne);let $=o(ne=>p(ne,T-1)===0&&(T<2||p(ne,T-2)===0),"head"),oe=H.filter(ne=>m(ne,T)&&p(ne,T)===0&&$(ne)&&v(ne,T,2)),J=H.filter(ne=>m(ne,T)&&p(ne,T)===0&&$(ne)&&v(ne,T,2)),Y=s();
(O||B===0)&&(Y=0);let re=Y<.52?"ledge":Y<.84?"brick":"qline";re===U&&re!=="ledge"&&(re="ledge"),re==="island"&&(T>g-4||J.length<3||J.some(ne=>!m(ne,T+1)||p(ne,T+1)!==0))&&(re="ledge"),(re==="brick"||re===
"qline")&&J.length<3&&(re="ledge");let se=!1;if(re==="ledge")for(let ne of oe)u(ne,T,5),se=!0;else if(re==="brick"){for(let Ne of J)u(Ne,T,3);let ne=J[1+Math.floor(s()*(J.length-2))];u(ne,T,4),se=!0}else if(re===
"island"){for(let ne of J)u(ne,T,1),u(ne,T+1,2);se=!0}else{for(let ne=0;ne<J.length;ne+=2)u(J[ne],T,4);se=!0}se&&(U=re),F+=W+(se?2+Math.floor(s()*2):1)}})}let N=[];if(e>=300&&l>=8)for(let P of[1,-1]){
let T=Math.max(4,Math.floor(i/4)),B=[];for(let U=3;U<g-3;U++)for(let W=0;W<T;W++){let H=P>0?i-1-W:W;(p(H,U)===5||p(H,U)===3)&&p(H,U-1)===0&&p(H-P,U-1)===0&&m(H,U-1)&&B.push([H,U])}if(!B.length)continue;
let[O,F]=B[Math.floor(s()*B.length)];u(O,F-1,7),N.push({c:O,r:F-1,x:O*24,y:h(F-1),timer:100+Math.floor(s()*200),dir:-P})}let M=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(p(P,g)===1&&p(P,g-1)===0&&p(P+
1,g-1)===0){M={x:P*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let P of A){let T=g-3,B=P.c0*24-40,O=(P.c1+1)*24-8+48;for(let F=Math.floor(B/24)-1;F<=Math.ceil(O/24);F++)for(let U of[T,T-1])p(F,U)===
5&&u(F,U,0);for(let F=Math.floor(B/24)-2;F<=Math.ceil(O/24)+1;F++)for(let U of[T-2,T-3])(p(F,U)===3||p(F,U)===4)&&u(F,U,5)}let R=[],K=[];for(let P=0;P<l;P++){let T=0;for(;T<i;){let B=p(T,P);if(B===1||
B===2||B===3||B===6||B===7||B===8){let O=T;for(;O+1<i&&[1,2,3,6,7,8].includes(p(O+1,P));)O++;R.push({x:T*24,y:h(P),w:(O-T+1)*24,h:24,kind:"tile"}),T=O+1}else if(B===4){let O={c:T,r:P,x:T*24,y:h(P),active:!0,
bump:0,reset:0};S.push(O),R.push({x:O.x,y:O.y,w:24,h:24,kind:"block",ref:O}),T++}else if(B===5){let O=T;for(;O+1<i&&p(O+1,P)===5;)O++;K.push({x:T*24,y:h(P),w:(O-T+1)*24,h:8,kind:"ledge"}),T=O+1}else T++}}
let k=[];for(let P of A){let T=h(g-3);if(T<48)continue;let B=P.c0*24-40,O=(P.c1+1)*24-8,F={x:B,y:T,w:48,h:8,x0:B,x1:O,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};k.push(F),K.push(F)}let _={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:R,oneways:K,surfaces:[],edges:new Map,blocks:S,pipes:E,pits:A,movers:k,cannons:N,flag:M,rng:s,groundY:h(g)};g0(_),v0(_),S0(_),_.steps=E0(_,m),N0(_,s),_.decos=[];for(let P=0;P<
i;P++){if(p(P,g)!==1||p(P,g-1)!==0)continue;let T=s();T<.22?_.decos.push({type:"bush",x:P*24,y:_.groundY}):T<.36?_.decos.push({type:"flower",x:P*24+4,y:_.groundY,ph:Math.floor(s()*60)}):T<.42&&_.decos.
push({type:"tree",x:P*24,y:_.groundY})}return _}o(C0,"buildLevel");var B0={pickGoal(e){let t=this.L,n=this.girl,r=wo(t,e.id),s=[],i=o((h,m,g)=>{let b=null;for(let y of t.surfaces)h>=y.x0-2&&h<=y.x1+2&&y.y>=m&&y.y-m<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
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
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&at(l,p)){if(!(r.stompable&&l.vy>0&&m<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,y=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!at(l,y))&&!!yo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(ru(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(ru(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:yo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?yo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=Jn(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=wo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:yo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let m=Jn(
t,r,s,"jump",h);return m&&m.s&&m.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=wo(t,c.id),e.pathsFrom=c.id);let h=K0(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of m){let y=Jn(t,r,s,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let y=Jn(t,r,s,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Bt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&at(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)at(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var R0={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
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
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;b0(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),at(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!at(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};at(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,at(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var M0={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},ic={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:M0,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:M0,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var RK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],ou=RK.map(e=>[...e].reverse().join("")),MK=22,ac=12,lc=15,su=o(([e,t])=>[MK-1-e,t],"ngM"),iu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(su),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(su),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(su)},P0=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],PK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function I0(){return Array.from({length:40},()=>Array(30).fill("."))}o(I0,"ngGrid");function Xn(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(Xn,"ngPut");function Pi(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&Xn(e,n+l,r+i,s[l])})}o(Pi,"ngStamp");function au(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;Xn(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(au,"ngLine");function Ti(e,t,n,r,s,i){
au(e,t,n,r,s,i),au(e,t+1,n,r+1,s,i)}o(Ti,"ngThick");var cc=o(e=>e*Math.PI/180,"ngRad");function T0(e,t,n,r,s,i){let l=e+Math.sin(cc(n))*s,c=t+Math.cos(cc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(cc(
d))*i,ey:c+Math.cos(cc(d))*i}}o(T0,"ngLimb");function D0(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(D0,"ngOutline");function dc(e,t,n=()=>!0){let r=I0();t(r),D0(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(dc,"n\
gLayer");var vo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function _0(e){let t=I0(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(R=>{let[K,k]=e.legs[R];return{k:R,...T0(n+(R==="f"?1:-2),i,K,-k,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(R=>R.ey)):-e.lift;i+=c;for(let R of l)R.ky+=c,R.ey+=c;let d=e.lean||0,p=i-2,u=p-P0.length,h=u+1,m=n-ac+d,g=u-ou.length+1+(e.lag||0),b=o(R=>{let K=n+d+(R==="\
f"?vo.dx:-vo.dx),[k,_]=e.arms[R];return{sx:K,...T0(K,h+1,k,_,vo.upper,vo.fore)}},"arm"),y=o((R,K)=>{let k=vo.thick?Ti:au,_=vo.ink||"W";k(R,K.sx,h+1,K.kx,K.ky,_),k(R,K.kx,K.ky,K.ex,K.ey,_),vo.hand&&Xn(
R,K.ex,K.ey+1,"W")},"drawArm"),x=o((R,K,k)=>{let _=Math.round(K.ex),P=Math.round(K.ey)+1;for(let T=-1;T<=(k?2:1);T++)Xn(R,_+T,P,"K");Xn(R,_,P-1,"K"),Xn(R,_+1,P-1,"K")},"shoe"),E=ou.slice(lc),w=E.map(R=>R.
slice(0,ac-1)),A=E.map(R=>".".repeat(ac-1)+R.slice(ac-1));Pi(t,w,m,g+lc);let S=b("b");dc(t,R=>y(R,S));let v=l[0];dc(t,R=>{Ti(R,n-2,i,v.kx,v.ky,"W"),Ti(R,v.kx,v.ky,v.ex,v.ey,"W")}),x(t,v,!1),Pi(t,PK[e.
skirt||"still"],n-6,p),Pi(t,P0,n-5+d,u);let N=l[1];if(dc(t,R=>{Ti(R,n+1,i+1,N.kx,N.ky,"W"),Ti(R,N.kx,N.ky,N.ex,N.ey,"W")},(R,K,k)=>!(k==="K"&&K<i+1)),x(t,N,!0),Pi(t,ou.slice(0,lc),m,g),Pi(t,A,m,g+lc),
e.blink)for(let[R,K]of iu.open)Xn(t,m+R,g+K,"W");if(e.eyes==="x"){for(let[R,K]of iu.hurtW)Xn(t,m+R,g+K,"W");for(let[R,K]of iu.hurtK)Xn(t,m+R,g+K,"K")}let M=b("f");return dc(t,R=>y(R,M)),D0(t),t.map(R=>R.
join(""))}o(_0,"ngDraw");var TK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function O0(){let e={};for(let[t,n]of Object.entries(TK))e[t]=Array.isArray(n)?n.
map(_0):_0(n);return e}o(O0,"ngFrames");var G0=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],F0=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],L0=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],lu=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],j0=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],U0=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],cu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],z0=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var W0=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],q0=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],$0=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],H0=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Y0=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Q0=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function tr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(tr,"canvas");function er(e,t){let n=tr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(er,"sprite");function _K(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(_K,"outlined");function Zn(e,t){let n=er(e,t);return[n,V0(n)]}o(Zn,"pair");function V0(e){let t=tr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(V0,"flipped");var IK=O0();function J0(e){let t=ic[e],n=o((i,l)=>{let c=i[0].length+2,d=er([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
_K(d,t.girlLine),[d,V0(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(IK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:W0.map(i=>Zn(i,t.bug)),bugFlat:Zn(q0,t.bug),spiny:$0.map(i=>Zn(i,t.spiny)),blob:H0.map(i=>Zn(i,t.blob)),blobFlat:Zn(Y0,t.blob),bat:Q0.map(i=>Zn(i,t.bat)),bullet:Zn(F0,t.bullet),cannon:Zn(
j0,t.cannon),coin:G0.map(i=>er(i,t.coin)),coinHud:er(U0,t.coin),wing:Zn(L0,t.wing),heart:er(cu,{K:t.hud[0],R:t.hud[2]}),heartOff:er(cu,{K:t.hud[0],R:t.hud[4]}),spark:z0.map(i=>er(i,{W:t.spark})),q:er(
lu,{K:t.block[3]}),qHi:er(lu,{K:t.block[2]})}}o(J0,"makeSprites");var DK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},OK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},_i=new Map;function X0(e,t){return _i.has(e)||(_i.size>300&&_i.clear(),_i.set(e,t())),
_i.get(e)}o(X0,"remember");function pc(e,t){return X0(`t|${e}|${t}`,()=>{let n=tr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(DK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(pc,"pixelText");function Z0(e,t){return X0(`s|${e}|${t}`,()=>{let n=tr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=OK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(Z0,"smal\
lText");function ew(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=pc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=pc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=pc("DEMO PLAY",n.hud[3]),u=pc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,s+2),r>420&&
l+14+u.width<m-12&&t.drawImage(u,l+14,s+2)}o(ew,"drawHud");var GK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),tw={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=ic[e],this.spr=J0(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=tr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=tr(n,r),i=s.getContext("2d");{let h=t.sky.length,m=i.createImageData(n,r),g=t.sky.map(GK);for(let b=0;b<
r;b++){let y=b/r*h,x=Math.min(h-1,Math.floor(y)),E=y-x;for(let w=0;w<n;w++){let A=x;x<h-1&&E>.78&&(A=(w+b)%2===0?x+1:x),x<h-1&&E>.9&&(A=x+1-((w+b*3)%4===0?1:0));let S=(b*n+w)*4,v=g[A];m.data[S]=v[0],m.
data[S+1]=v[1],m.data[S+2]=v[2],m.data[S+3]=255}}if(i.putImageData(m,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let y=b/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,b,1,1);if(t.moon){let b=Math.round(
n*.84),y=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let E=-9;E<=9;E++)E*E+x*x<=81&&(E+4)**2+(x-2)**2>40&&i.fillRect(b+E,y+x,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let m=0;m<h;m++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((h,m,g,b,y,x)=>{i.fillStyle=x;for(let E=0;E<n;E++){let w=Math.round(m+h*(.5+.5*Math.sin(E*g+y))+h*.35*Math.sin(E*b+y*2));i.fillRect(E,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=tr(n,r),p=d.getContext("2d"),u=o(h=>h===1||h===2||h===3||h===4||h===6||h===7||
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(Z0(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||ew(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Ii=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=rc(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=C0(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=wo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Bt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Ii.prototype,B0,R0,tw);var nw={id:"platformer",css:[h0],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=y0({host:e,canvasEl:r,
makeWorld:o(i=>new Ii(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var uc=[nw];var rw=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var ow=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var sw=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${V};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-pad.cs-opt-open>:not(.cs-bg):not(.cs-opt\
){
visibility:hidden}.cs-opt{inset:0;pointer-events:none;position:absolute}.cs-opt-box{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:color-mix(in srgb\
,var(--ui-bg-editor)
72%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:34px auto 0;max-width:820px;outline:none;padding:30px 40px;pointer-\
events:auto;
position:sticky;top:92px;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${je};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var\
(--ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${je};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${je};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${je};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${V};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${je};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${V};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${je};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var iw=`@media(prefers-reduced-motion:no-preference){.cs-page[data-first-run-handoff] .cs-b-new{animation:cs-first-game-enter .65s ease-out both}@keyframes cs-first-game-enter{from{opacity:0}to{opacit\
y:1}}}.cs-refresh{
border:0;background:transparent;color:var(--ui-text-secondary);cursor:pointer;padding:4px}.cs-top{align-items:center;background:var(--ui-bg-editor);border-bottom:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:24px;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);padding:14px clamp(16px,3.5cqi,64px);position:sticky;top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primar\
y);
cursor:pointer;font:700 18px/.9 ${je};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var aw=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
${V};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var mc="",du=new WeakMap,lw="hermretro-page-style";function FK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Yl,iw,aw,sw,ow,...uc.flatMap(n=>n.css??[]),...e.flatMap(
t),rw].join("")}o(FK,"composeStyles");function cw(e){mc=FK(e)}o(cw,"installPageStyles");function fc(){return le(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=du.get(e);if(!t){let n=e.
getElementById(lw);n||(n=e.createElement("style"),n.id=lw,e.head.appendChild(n)),t={count:0,node:n},du.set(e,t)}return t.node.textContent!==mc&&(t.node.textContent=mc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),du.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:mc}):null}o(fc,"PageStyle");var dw=de(!0),nr=de(0),Di=de({}),hc=de({}),ks=new Map,gc=new Set,pu=o(e=>`side:${e}`,"sideSurface"),pw=o(e=>`${q}.emulator.${e}`,"sideKey");var bc=o((e,t)=>hc.set({...hc.get(),[e]:t}),"wait");function xc(e,t){if(!t||typeof D.openWorkspace!="function")return!1;let n=pw(t.id),r=pu(t.id),s=document.documentElement.dataset.shell==="portal";s?
bc(t.id,!0):jt(r);try{let i=D.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(L,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(jK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{ks.delete(t.id),bc(t.id,!1),hn(r)},"onClose")});return ks.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return bc(t.id,!1),hn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(xc,"openSideEmulator");function LK(e){let[t,n]=C(typeof ResizeObserver!=
"function");return I(()=>yt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(LK,"useOnScreen");function jK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===wt,i=pu(r),l=Z(Lt),c=Z(nr),[d]=C(()=>typeof D.
paneVisibility=="function"?D.paneVisibility(n):dw),p=G(null),u=LK(p),h=Z(d)!==!1&&u,m=!!Z(hc)[r],g=l===i,b=g&&h&&!s;I(()=>{h&&(m||l===null)&&(bc(r,!1),jt(i))},[l,h,m]),I(()=>()=>hn(i),[]);let y=ye({queryKey:[
q,"gameBuildStatus","side",r],queryFn:o(()=>ec(pt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=G({checking:b,tick:c}),E=y.data?.code==="NO_GAME";I(()=>Eo("games.removed",
Y=>Y?.id===r&&void y.refetch?.()),[r]),I(()=>{E&&!y.isError&&!y.isFetching&&ks.get(r)?.()},[E,y.isError,y.isFetching]),I(()=>{let Y=x.current;x.current={checking:b,tick:c},b&&(!Y.checking||c!==Y.tick)&&
y.refetch?.({cancelRefetch:Y.checking})},[b,c]);let w=s?ta:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[A,S]=C(0),[v,N]=C(null),[M,R]=C(!1),K=Z(Di)[r]??null,k=G(K?.seq??0),[_,P]=C(
null);I(()=>{let Y=K?.seq??0;Y!==k.current&&(k.current=Y,N(null),S(re=>re+1))},[K?.seq]);let T=K?.note&&_!==K.seq?K.note:null,{player:B,opened:O}=ps({scope:"side",id:r,reload:A,game:y.data?.game,queryFn:o(
async()=>(await Dt(Tn,{id:r},3e4)).data,"queryFn"),enabled:g}),F=G(null),U=G(null),W=y.isError?null:cs(y.data?.game,B.data),H=!!(g&&W&&v!==W),$=g&&B.data?.url?`${O}:${B.data.url}`:null,oe=dr({ctx:e,frameKey:$,
frameRef:F,onAnnotate:o(Y=>Al(e,w,Y),"onAnnotate"),scopeRef:p,visible:g&&h}),J=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulator",ref:p,children:[a(fc,
{},"style"),...g?[a(tc,{capturesOpen:M,ctx:e,focused:oe.focused,game:w,hardwareOn:J,onAsk:o(()=>kl(e,w,oe.snap),"onAsk"),onFull:o(()=>{U.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onToggleCaptures:o(
()=>R(Y=>!Y),"onToggleCaptures"),player:B},"bar"),T?f("div",{className:"cs-side-note",role:"note",children:[a(L,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:T}),a("button",
{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>P(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(L,{name:"close",size:12})})]},"note"):null,a(Cr,{game:w,onRefresh:o(()=>S(
Y=>Y+1),"onRefresh"),player:B,refreshing:B.isFetching},"notice"),a(Br,{ctx:e,frameKey:$,frameRef:F,game:w,player:B,ready:oe.frame.ready,stageRef:U,visible:!0,over:a(nc,{game:w,onLater:o(()=>N(W),"onLa\
ter"),onReload:o(()=>S(Y=>Y+1),"onReload"),rebuilt:H},"over")},"player")]:[a(ds,{onBring:o(()=>jt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(jK,"SideEmulator");function uw({ctx:e,game:t,canMovePlayer:n}){let r=typeof D.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(z,{onClick:o(()=>{n()&&xc(e,t)&&document.documentElement.dataset.shell==="portal"&&Mo("page",()=>D.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(uw,"SideEmulatorRow");function UK(e){let t=e?.name==="tool_call"?Jt(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Hs||e.error)return null;let n=bn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(UK,"presentedGame");function mw(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
gc.has(p))return!1;gc.add(p);let u=Di.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let m={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Di.set(
{...u,[t]:m}),Rn("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),nr.set(nr.get()+1),i||_d()===t?!1:xc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(mw,"presentGame");
var zK=dn();function fw(e){let t=zK(e,()=>{gc.clear();for(let l of[...ks.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?Jt(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Df.has(p))nr.set(nr.get()+1);else if(p===Hs){let u=UK(c);u&&mw(e,u,{fromBuild:u.buildConversation===!0||Vs(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;nr.set(nr.get()+1);let p,u=s;try{p=(await Dt(oa,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),m=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of m)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let y=b.buildConversation===!0||Vs(b.sessionId)||Vs(b.conversationId);mw(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:y,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(fw,"watchBuilds");function hw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=Oe(Rr);return[a(tc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Cr,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(hw,"Emulator");function gw({shell:e}){let{player:t}=e;return a(nc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(gw,"EmulatorOverPlayer");var bw=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function WK({shell:e,canMovePlayer:t}){return a(uw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(WK,"BelowPlayer");function qK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(qK,"EmulatorBadge");var xw={id:"emulator",label:"Emulator",Page:hw,Badge:qK,pad:"flush",BelowPlayer:WK,OverPlayer:gw,css:[bw],register:fw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Gi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Wr=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Ao(e){if(!Wr(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Ao,"d\
uration");var Fi=o(e=>Wr(e)?`$${e.toFixed(2)}`:"—","usd"),ht=o(e=>Wr(e)?e.toLocaleString("en-US"):"—","count");function yc(e){return Wr(e)?e<1e4?ht(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(yc,"compact");function Rt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Rt,"batchTitle");var mu={gbdk:"GBDK",gbstudio:"GB Studio"},Kn=o(e=>Wr(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Ot=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Ao},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:Fi},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:ht},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:ht},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:ht}],Oi=o((e,t)=>Wr(e.of(t))?e.of(t):null,"reported"),uu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),wc=o(e=>uu(e)===0,"isRanked");
function fu(e,t){let n=t.filter(r=>wc(r)&&Oi(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(fu,"best");function yw(e,t,n){let r=Math.max(0,...n.map(i=>Oi(e,i)??0)),s=Oi(e,t);
return s===null||r===0?0:s/r}o(yw,"share");function ww(e,t,n){let r=o(s=>Oi(t,s),"value");return[...e].sort((s,i)=>uu(s)-uu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(ww,"boardOrder");
var vw=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Wr(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Aw(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>Oi(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Ot[0]),usd:n(Ot[1])}}o(Aw,"totals");var $K=[{label:"\
Fastest",metric:Ot[0]},{label:"Cheapest to finish",metric:Ot[1]},{label:"Fewest mistakes",metric:Ot[3]}],kw=o(e=>$K.map(({label:t,metric:n})=>({label:t,run:fu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Sw(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Wr(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(Sw,"toolRows");function hu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Gi.stopped:
`${t} of ${e.runs.length} finished`}}o(hu,"batchState");function vc({batch:e}){let{state:t,told:n}=hu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(vc,"BatchState");function gu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=ye({enabled:s,queryKey:[q,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(rm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(gu,"useCover");function Ac(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>st(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Ac,"run\
Labels");function Ss({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=gu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(jn,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?Gi[r.state]:"No game"})}o(Ss,"RunCart");function Es({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(qt,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Es,"RunName");var kc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Gi[e.state]??e.state}),"RunState");function Sc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=gu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=st(r.model);return a(
jn,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(Sc,"StripCart");function Ew({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=Ho(),d=Rt(n),p=Kn(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(Sc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(vc,{batch:n})]})}o(Ew,"BatchRow");function Gt({call:e,store:t,reread:n}){let[r,s]=C(!1),[i,l]=C(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Gt,"useStoreChange");function Ec({target:e,store:t,reread:n,onDeleted:r}){let s=Gt({call:e.call,store:t,reread:n}),[i,l]=C(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(tm,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(Mt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(Pt,{children:[a(gt,{children:a(bt,{children:`Delete ${i.title}?`})}),a(Tt,{children:[a(z,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(z,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(Ec,"useDeleteBatches");var HK=8;function Kw({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=C(null),u=(d??[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),h=o(y=>p(u.includes(
y)?u.filter(x=>x!==y):[...u,y]),"tick"),m=Ec({target:e,store:t,reread:n,onDeleted:o(y=>{p(x=>x?.filter(E=>!y.includes(E))??null),c(y)},"onDeleted")}),g=o(()=>{let y=u.length===1?r.find(x=>x.id===u[0]):
null;m.ask(u,y?Rt(y):`${u.length} batches`)},"askDelete"),b=d?[a(z,{disabled:m.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(z,{disabled:u.
length<2||u.length>HK,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(z,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(z,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(z,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(Ew,{batch:y,onOpen:o(()=>i(y.id),"onOpen"),onTick:d?()=>h(y.id):null,store:t,target:e,ticked:u.includes(y.id)},y.id))}),m.dialog]})}o(
Kw,"AllBatches");var YK=5,Nw=212,QK=40,VK=6,JK=o(e=>Math.max(0,Math.min(VK,Math.floor((e+QK)/Nw)-1)),"stacksThatFit");function XK({target:e,store:t,batch:n,onOpen:r}){let[s,i]=Ho(),l=Rt(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,YK).map(c=>a(Sc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${Kn(n)}, ${hu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(vc,{batch:n})]})]})}o(XK,"BatchStack");function Cw({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=G(null),[l,c]=C(5*Nw);return I(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),yt(p,d)},
[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,JK(l)).map(d=>a(XK,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),f("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(Cw,"BatchShelf");var bu="benchmark",ZK=2e4,eN=3e3,Bw=o(e=>jt(bu,e),"takePlayer"),Li=o(({onClick:e})=>f(z,{onClick:e,size:"sm",variant:"default",children:[a(L,{name:"play",size:14}),"Play"]}),"PlayButton");function Rw({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=Z(Lt)===bu,[d,p]=C(0),[u,h]=C(null),m=G(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};I(()=>()=>hn(bu),[]);
let b=G(c);I(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=C({attempt:-1}),E=y.attempt===d?y:{isFetching:!0};I(()=>{let R=c;return R&&t.call(lm,{store:n,batch:r.id,run:s.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>R&&x({attempt:d,...K})),()=>{R=!1}},[d,c]);let w=c&&E.data?.url?`${d}:${E.data.url}`:null,S=dr({ctx:e,frameKey:w,
frameRef:m,visible:c}).frame.ready,v=o(()=>p(R=>R+1),"again"),N=G({heard:!1,wait:null});I(()=>{let R=N.current={heard:!1,wait:null},K=o(k=>{m.current&&k.source===m.current.contentWindow&&k.data?.cs===
kt.LISTENING&&(R.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(R.wait)}},[w]);let M=o(()=>{let R=N.current,K=o(()=>{R.heard||
h(w),R.heard=!1},"judge");clearTimeout(R.wait),R.heard?K():R.wait=setTimeout(K,eN)},"onLoad");return I(()=>{if(!w||S)return;let R=setTimeout(()=>h(w),ZK);return()=>clearTimeout(R)},[w,S]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(z,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Cr,{game:g,onRefresh:v,
player:E,refreshing:E.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Li,{onClick:v})]})}):a(Br,{ctx:e,frameKey:w,frameRef:m,game:g,onLoad:M,player:E,ready:S,visible:!0})]})}o(Rw,"PlayView");var tN=[1,2,3,4,5];function Kc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Gt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(pm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:tN.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(Kc,"Stars");var Mw=o(e=>e.stopPropagation(),"keep"),nN={key:"time",down:!1};function rN({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(yw(e,t,n)*100)}%`}})})]})}o(rN,"Measure");function oN({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Ot.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(L,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(oN,"Head");function sN({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:Mw,role:"cell",children:!i&&r.result?a(Kc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Mw,role:"cell",children:r.game?.playable?a(Li,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(sN,"After");function Pw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=nN,onSort:p,onRun:u,onPlay:h,refresh:m,reread:g}){let b=Ot.
find(w=>w.key===d.key),y=c?r:ww(r,b,d.down),x=new Map(Ot.map(w=>[w.key,c?null:fu(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(oN,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,A)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&wc(w)?A+1:""}),a("span",{role:"cell",children:a(Ss,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Es,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(kc,{run:w})]}),...Ot.map(S=>a(rN,{metric:S,off:!c&&!wc(w),run:w,runs:r,top:x.get(S.key)===w},S.key)),a(sN,{batch:n,label:s.get(w.folder),onPlay:h,refresh:m,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(Pw,"Board");var Tw="Other",_w=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],iN=o(e=>_w.find(([,t])=>t.test(e))?.[0]??Tw,"kindOf"),aN=o(e=>e.reduce((t,n)=>t+n,0),"total");function Iw(e){let t=Sw(e);return[..._w.map(([n])=>n),Tw].map(n=>({name:n,tools:t.
filter(r=>iN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>aN(n.tools.map(i=>i.counts[s])))}))}o(Iw,"toolKinds");var lN=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function cN({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(L,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:lN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(cN,"kindRows");function Dw({runs:e,labels:t,open:n=[],onOpen:r}){let s=Iw(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>cN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Dw,"ToolTable");function dN({target:e,store:t,batch:n,labels:r,onRun:s}){let i=kw(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(Ss,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(dN,"Verdicts");
function pN({batch:e,runs:t}){let n=Aw(t),r=e.effort?zn.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Ao(n.seconds)],["Cost",
Fi(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(pN,"Asked");function Ow({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:m,onRun:g,refresh:b,reread:y,again:x}){let E=Gt(
{call:t.call,store:n,reread:y}),w=Ec({target:t,store:n,reread:y,onDeleted:h}),A=E.busy||w.busy,S=E.problem||w.problem,v=r.state==="running",N=Xt(v),{runs:M}=r,R=M.filter(T=>!["waiting","running"].includes(
T.state)).length,K=v?M.map(T=>vw(T,N)):M,k=o(async()=>{await E.ask(mm,{batch:r.id}),b()},"stop"),_=o(async()=>{let T=await E.ask(om,{batch:r.id});T&&await Kr(e,T.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=o(async()=>{let T=await E.ask(ra,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:M.
map(({provider:B,model:O})=>({provider:B,model:O})),effort:r.effort,turns:r.turns});T?x.started(T.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(z,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Rt(
r)}),a("span",{className:"cs-bm-note",children:Kn(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(R+1,M.length)}\
 of ${M.length}`:r.state}),v?a(z,{disabled:A,onClick:k,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(z,{disabled:A,onClick:_,size:"sm",variant:"outline",children:"Export"}),v?null:a(z,{disabled:A,
onClick:o(()=>w.ask([r.id],Rt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(z,{disabled:A||x.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(pN,{batch:r,
runs:K})]}),S?a("p",{className:"cs-bm-note",role:"alert",children:S}):null,v?null:a(dN,{batch:r,labels:s,onRun:g,store:n,target:t}),a(Pw,{batch:r,catalog:i,labels:s,marks:l,onPlay:m,onRun:g,onSort:o(T=>p(
{sort:T}),"onSort"),refresh:b,reread:y,running:v,runs:K,sort:c.sort,store:n,target:t}),v?null:a(Dw,{labels:s,onOpen:o(T=>p({open:T}),"onOpen"),open:c.open,runs:M}),w.dialog]})}o(Ow,"BatchView");var uN="custom";function Nc(e){let t=ye({...ba(_e(),[q,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ae(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==uN&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Nc,"useCatalog");var Fw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Lw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function mN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Ot.map(c=>[c.key,
Fw(l.map(c.of).filter(Lw))])),rating:Fw(i.map(c=>c.rating).filter(Lw))}})}o(mN,"modelRows");var fN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function jw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=ye({queryKey:[q,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(nm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ae(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=ae(()=>mN(c??[]),[c]),p=ae(()=>Ac([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(z,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:Rt(m)}),a("span",{className:"cs-bm-note",children:Kn(m)}),a("span",{className:"cs-bm-note",children:mu[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Ot.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Es,{catalog:r,label:p.get(m.run.folder),marks:s,run:m.run},"name"),a("span",{className:"cs-bm-note",children:mu[m.kind]},"kind")]})}),a("td",{children:`${ht(m.finished)} of ${ht(
m.runs)}`}),...Ot.map(g=>a("td",{className:fN(d.filter(b=>b.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(We,{quiet:!0,children:"Reading the batches…"},"wait")]}o(jw,"CompareVie\
w");var Uw=o((e,t)=>e.map((n,r)=>a($t,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function zw({items:e,running:t}){let n=qn(e);return n.flatMap((r,s)=>{let i=pi(r,null),l=t&&
s===n.length-1;return[...Uw(i.intro,`i${r.key}`),i.entries.length||l?a(yi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Uw(i.outro,`o${r.key}`)]})}o(zw,"SimpleChat");var hN=6,gN=600,bN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,xu=o(e=>e<10?`${e.toFixed(1)} s`:Ao(e),"stepSeconds");function xN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(xN,"sentCode");function yN(e){let t=bn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(yN,"returnedCode");function wN(e){let t=e.split(bN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(wN,"colored");function Ww({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=C(!1),c=e.split(`
`,hN).join(`
`).slice(0,gN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?wN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Ww,"Clamped");var qw=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),$w=ar(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=C(null),h=p??{args:t,returned:n},m=xN(e,h.args),g=ae(()=>typeof h.returned=="string"&&h.returned?yN(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let y=await s();return u(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a($o,{since:c})]}):typeof d=="number"?a("span",{children:`took ${xu(d)}`}):null,g?a("span",{children:`returned ${yc(r??n.length)} characters`}):null]}),a(qw,
{label:"Sent",children:m?a(Ww,{code:m,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(qw,{label:"Returned",children:a(Ww,{bad:l==="failed",code:g,more:b})}):null]})});var vN=[];function AN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(po,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(io,{assets:vN,named:!0,tool:e}),a($w,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(AN,"stepView");function kN(e){return a(po,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${xu(e.took)}`}):null]})},`call${e.number}`)}o(kN,"callView");function SN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>AN(s,n,r)):e.kind==="call"?kN(e):e.kind==="thought"||e.
kind==="assistant"?a(po,{at:e.at,since:n,children:a(Rl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(SN,"itemView");function Hw({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>SN(s,i,n,r))})})}o(Hw,"TechnicalChat");var EN=2e3,KN=200,NN=32e3,CN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function BN(e){let{message:t,notLoaded:n}=ce(e);return n||e?.code===4007||CN.test(t.trim())}o(BN,"ref\
used");function RN(e,t,n){let[r,s]=C([]),[i,l]=C(!1),c=G(e.call),d=G({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,I(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,m=0,g=o(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:KN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=y?.rows??[];p.rows=y?.reset?[...x]:[...p.rows,...x],p.cursor=y?.next_cursor??p.cursor,s(p.rows),m=0,b=!x.length||!y?.next_cursor}}catch(y){
if(u)return;if(BN(y)){l(!0);return}m+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(EN*2**m,NN)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(RN,"useChatRows");var Yw=[["s\
imple","Simple"],["technical","Technical"]],MN=Yw.map(([e])=>e);function Qw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=RN(e,t,n),d=ae(()=>Fn(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=C("simple"),m=G(null),g=G(!0);return le(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Yw.map(([b,y],x)=>a("button",{...ai(MN,u,x,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(zw,{items:d,running:n}):a(Hw,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Qw,"LiveChat");async function PN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Yc,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(PN,"readStored");function Vw({target:e,store:t,batch:n,run:r}){
let s=G(e.call);s.current=e.call;let i=ae(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ye({enabled:!!(r.result&&r.watch),queryKey:[q,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>PN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ae(()=>c?Fn(c.messages,!1,null,!0,!0):null,[c]),p=Ke(async u=>{let h=await s.current(Yc,{...i,call:u.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:Jt(u.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:m.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Vw,"useStoredChat");function TN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(TN,"clockAt");var _N=o(e=>Nt({name:e})[1],"words");function Jw({target:e,store:t,batch:n,run:r}){let s=ye({enabled:!!r.result,queryKey:[q,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(gm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Jw,"useTimeline");function Xw({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:TN(t.at)}),a("span",{children:_N(t.tool)}),t.calls>1?a("small",{children:`×${ht(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${ht(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${ht(e.more)} more`}):null]}):null}o(Xw,"Timeline");var IN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Zw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),ht(n)]),"byUse"),ko=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function yu({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(yu,"List");function DN({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(ko,{label:"Time",value:Ao(t)}),a(ko,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Fi(e.cost?.usd)}),a(ko,{label:"Model calls",value:ht(e.calls)}),a(ko,{label:"Tool calls",value:ht(e.tool_calls)}),a(ko,{bad:e.tool_errors>0,label:"Mistakes",value:ht(e.tool_errors)}),a(ko,
{label:"Builds",value:ht(e.builds)}),e.kind?a(ko,{label:"Made with",value:qd[e.kind]}):null]})}o(DN,"Facts");function ev({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=_e(),m=Gt({call:e.call,store:t,reread:u}),g=Jw({target:e,store:t,batch:n.id,run:r}),b=Vw({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",E=y??r.live,w=Xt(x),A=o(
async()=>{await m.ask(sm,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[q,"games"]}),p())},"keep"),S=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=Zw(E?.tools),
N=Zw(g?.errors),M=a(Xw,{data:g}),R=[r.game?.playable?a(Li,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(z,{disabled:m.busy||r.kept,onClick:A,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(z,{onClick:o(()=>xn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(z,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Rt(n)} · ${Kn(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(Ss,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Es,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
kc,{run:r}),y?a(Kc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),R.length?a("div",{className:"cs-bm-bar",children:R}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),E?a(DN,{numbers:E,seconds:S}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(Qw,{
fallback:M,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):M,f("aside",{className:"cs-bm-side",children:[E?a(yu,{label:"Tokens",rows:IN.map(([K,k])=>[K,yc(E.tokens?.[k])])}):
null,v.length?a(yu,{label:"Tools",rows:v}):null,N.length?a(yu,{label:"Mistakes",rows:N}):null]})]})]})}o(ev,"RunView");var ON=600,GN=new Set(["STORE_CHANGED","FLAG_OFF"]),ji={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},tv=o(e=>Object.keys(ji).find(t=>ji[t].fields.includes(e)),"groupOf"),FN={prompt:null,text:"",models:[],
effort:"high"},wu=new Map;function LN(e,t){let n=new Set,r=new Set,s={...FN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,m=0,g=0,b=0,y=0,x=null,E=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=o(v=>{let N=JSON.stringify(s.models);for(let[M,{fields:R}]of Object.entries(ji))r.has(M)||(s={...s,...Object.fromEntries(R.filter(K=>K in v).
map(K=>[K,v[K]]))});g+=JSON.stringify(s.models)===N?0:1},"refresh");async function A(){if(u){h=!0;return}if(p||!c||!r.size)return;let v=[...r],N=Object.fromEntries(v.flatMap(K=>ji[K].fields.map(k=>[k,
s[k]]))),M=[];r.clear(),u=!0,h=!1;try{let K=await c(hm,{store:e,...N});if(K?.ok){i=null,M=v.filter(_=>!ji[_].kept(K.setup,N));let k=g;w(Object.fromEntries(Object.entries(K.setup).filter(([_])=>!v.includes(
tv(_))))),b=g===k?b:Date.now()}else M=v,GN.has(K?.code)?(p=!0,d()):i=K?.error||"The benchmark could not be saved.";E()}catch{M=v}finally{u=!1,y=Date.now()}let R=r.size>0||h;M.forEach(K=>r.add(K)),R&&A()}
o(A,"send");let S=o(()=>{clearTimeout(x),x=setTimeout(()=>{A()},ON)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{m+="prompt"in v?1:0,Object.keys(v).
forEach(N=>r.add(tv(N))),s={...s,...v},E(),S()},"change"),choices:o(()=>m,"choices"),flush:o(()=>{clearTimeout(x),A()},"flush"),reach:o((v,N)=>{c=v,d=N},"reach"),answered:o((v,N)=>{p=!1,!u&&N>y&&(w(v),
E()),r.size&&S()},"answered")}}o(LN,"makeDraft");function nv(e,t){let n=JSON.stringify([e,t.store]);return wu.has(n)||wu.set(n,LN(t.store,t.setup)),wu.get(n)}o(nv,"draftFor");function Ui({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
L,{name:"check",size:13}):null},"tick"),r]})}o(Ui,"MenuChoice");var vu="[role^=menuitem]";function Cc(){let[e,t]=C(!1),n=G(null),r=G(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return I(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(vu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Cc,"usePop");var Bc=o(e=>e.target.matches(vu)?il(e,e.currentTarget,vu):null,"menuKeys");function rv({effort:e,onChange:t}){let n=Cc(),r=zn.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(L,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Bc,role:"menu",children:zn.map(([i,l])=>a(Ui,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(rv,"EffortMenu");function ov({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=rl(e),d=G(null),{providers:p}=t,u=ae(()=>wr(p),[p]),h=ae(()=>new Set(n.map(g=>Ar(g.provider,g.model))),[n]),m=ol(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(sl,{browse:m,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?ii(()=>{}):null,onStar:c,picked:o(g=>h.has(Ar(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(ov,"ModelPanel");var jN=80;function Rc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let m=Cc(),[g,b]=C(null),y=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,E=i||c;I(()=>{m.open||(b(null),h())},[m.open]);let w=o(async M=>{let R=m.opening(),K=await M;R()?K&&m.close():h()},"answered"),A=o((M,R)=>{w(p(M,R))},"save"),S=o(M=>{m.close(),d(M)},"\
choose"),v=o((M,R,K)=>f("button",{disabled:R,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),M]},M),"action"),N=g===null?[n?v("Save changes",E||!r||!s,()=>A(
n.name,n.id)):null,v("Save as new",E||!r,()=>b("")),n?v("Delete",E,()=>{w(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y} name`,autoFocus:!0,maxLength:jN,onChange:o(
M=>b(M.target.value),"onChange"),onKeyDown:o(M=>{M.key==="Enter"&&g.trim()&&!E&&A(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(z,{disabled:E||!g.trim(),onClick:o(()=>A(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(L,{name:"chevron-down",size:12})]}),m.open?f("div",{className:"cs-bm-menu",onKeyDown:Bc,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(M=>a(Ui,{disabled:E,on:M.id===n?.id,onClick:o(()=>S(M.id),"onClick"),children:M.name},M.id)),a(Ui,{disabled:E,on:!n,onClick:o(()=>S(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),N,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(Rc,"SavedMenu");var sv=24,UN=6,av=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(L,{name:"warning",size:12})}),"NotAvailable"),iv=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function zN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=st(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(av,{}):a(qt,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(L,{name:"close",size:11})})]})}o(zN,"ModelChip");function lv({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=Gt({call:l,store:n.store,reread:c}),[m,g]=C(!1),b=G(null),[y,x]=C(null),E=n.lineups!==null&&n.asked>=s.alone,w=E?p.find(k=>y?k.id===y.id:iv(k.models,
u))??null:null;I(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let A=ae(()=>wr(i.providers),[i.providers]),S=o(k=>{let _=u.filter(P=>P.provider!==k.provider||P.model!==k.model);(_.length<u.length||u.length<
sv)&&(x({id:w?.id??null}),r.change({models:_.length<u.length?_:[...u,k]}))},"toggle"),v=o(async(k,_)=>{let P=await h.ask(am,{id:_,name:k,models:u});return P&&(d({lineups:P.lineups}),x({id:P.lineup})),
!!P},"save"),N=o(async()=>{let k=await h.ask(im,{id:w.id});return k&&(d({lineups:k.lineups}),x({id:null})),!!k},"remove"),M=o(k=>{let _=p.find(P=>P.id===k);x({id:_?.id??null}),_&&r.change({models:_.models})},
"choose"),R=o(k=>A.get(k.provider)??k.provider.slice(0,1).toUpperCase(),"mark"),K=o(k=>`${k.provider}:${k.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,UN).map(k=>a("i",{children:a(qt,{className:"cs-bm-chip-mark",letters:R(k),slug:k.
provider})},K(k)))},"marks"):null,u.every(i.available)?null:a(av,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(L,{name:"chevron-down",
size:12},"more")]},"pill"),a(Mt,{open:m,onOpenChange:g,children:m?f(Pt,{className:"cs-bm-sheet",onCloseAutoFocus:o(k=>{k.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(gt,{children:a(bt,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(Rc,{busy:h.busy,changed:w?!iv(w.models,u):!0,chosen:w,items:p,off:!E,onChoose:M,onClosed:h.forget,onDelete:N,onSave:v,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(z,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(k=>a(zN,{mark:R(k),missing:!i.available(k),onRemove:o(()=>S(k),"onRemove"),pair:k,provider:i.providers.find(_=>_.slug===k.provider)},K(k)))}),a(
ov,{catalog:i,ctx:e,full:u.length>=sv,models:u,onToggle:S,settingsHere:t.here})]}):null},"sheet")]}o(lv,"ModelsBox");var WN=8e3;function cv({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Gt({call:r,store:e.store,reread:s}),d=l.find(m=>m.id===n.prompt)??null,p=o(async(m,g)=>{let b=t.choices(),y=await c.
ask(dm,{id:g,name:m,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),u=o(async()=>{let{id:m}=d,g=await c.ask(cm,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=o(m=>{let g=l.find(b=>b.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(Rc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:WN,onChange:o(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(cv,"PromptBox");function dv({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(ra,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(z,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(L,{name:"play",size:13}),"Run"]})}o(dv,"RunBox");function pv({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=nv(t.key,n),c=Z(l),d=Nc(t),p=Gt({call:t.call,reread:r,store:n.store});return I(()=>l.reach(t.call,r)),I(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),I(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(cv,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
lv,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(rv,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(dv,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(pv,"Setup");function uv(){let e=Ie(),t=dt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new pn;if(Ie()!==e)throw new Error(
"The connection changed.");return n?D.requestProfile(n,s,i):D.request(s,i)},"call")}}o(uv,"benchmarkTarget");var mv=2e3,Mc="plugin.hermretro.benchmark";function fv({target:e,store:t,open:n}){let r=ye({queryKey:[q,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(fm,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?mv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=ye({enabled:!!n,queryKey:[q,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(um,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?mv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");I(()=>typeof D.
onEvent=="function"?D.onEvent(Mc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return I(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(fv,"useWatch");var qN=o(()=>$r().replaceAll("-","").slice(0,16),"requestId");function $N({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=C(void 0),[d,p]=C(null),[u,h]=C(null),[m,g]=C(!1),[b,y]=C({}),x=G(
null),[E]=C(()=>Date.now()),w=Nc(t),A=ae(()=>wr(w.providers),[w.providers]),{history:S,batch:v,refresh:N}=fv({target:t,store:n.store,open:l?.batch??null}),M=S.data?.ok?S.data.batches:null,R=M?.find(J=>J.
state==="running")??null,K=!!M&&S.dataUpdatedAt>=E;I(()=>{l===void 0&&K&&c(R?{batch:R.id}:null)},[l,K,R]);let k=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,_=k&&l.run?k.runs.find(J=>J.folder===
l.run):null,P={catalog:w,marks:A,store:n.store,target:t},T=o(J=>(x.current?.asked!==J&&(x.current={asked:J,request:qN()}),x.current.request),"requestFor"),B=o(J=>{x.current=null,N(),c({batch:J.id})},"\
started"),O=o(J=>{c(null),h(J)},"compare"),F=o(J=>{c(Y=>Y&&J.includes(Y.batch)?null:Y),p(Y=>Y&&J.includes(Y.batch)?null:Y),h(Y=>Y?.some(re=>J.includes(re))?null:Y)},"close"),U=o(J=>{N(),F(J)},"left");
I(()=>typeof D.onEvent=="function"?D.onEvent(Mc,J=>J?.payload?.deleted&&F(J.payload.batches??[J.payload.batch])):void 0,[]),I(()=>{M&&!M.length&&g(!1)},[M]);let W=ae(()=>Ac(k?.runs??[],w),[k,w]),H=m?"\
All batches":"Benchmark",$=d&&k?.id===d.batch?k.runs.find(J=>J.folder===d.run):null,oe=o(J=>{Bw(()=>p(null)),p({batch:k.id,run:J})},"onPlay");if($)return a(Rw,{...P,back:_?W.get(_.folder):Rt(k),batch:k,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:$},`play ${$.folder}`);if(_)return a(ev,{...P,batch:k,label:W.get(_.folder),onBack:o(()=>c({batch:k.id}),"onBack"),onPlay:oe,refresh:N,reread:r,run:_},"run");
if(k)return a(Ow,{...P,again:{off:!!R,requestFor:T,started:B},arranged:b.batch===k.id?b:{},back:H,batch:k,ctx:e.ctx,labels:W,onArrange:o(J=>y(Y=>({...Y.batch===k.id?Y:{},...J,batch:k.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:U,onPlay:oe,onRun:o(J=>c({batch:k.id,run:J}),"onRun"),refresh:N,reread:r},"batch");if(u&&!l)return a(jw,{...P,ids:u,onBack:o(()=>h(null),"onBack")},"compare");
if(l){let J=v.data?.error||v.error?.message;return J?[a("div",{className:"cs-bm-top",children:a(z,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:J},"note")]:[i,a(We,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&M?.length?a(Kw,{batches:M,onBack:o(()=>g(!1),"onBack"),onCompare:O,onDeleted:U,onOpen:o(
J=>c({batch:J}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Io,{id:"platformer"},"level"),i,a(pv,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:K,
running:!!R,requestFor:T,started:B,refresh:N}},"setup"),M?.length?a(Cw,{batches:M,onAll:o(()=>g(!0),"onAll"),onOpen:o(J=>c({batch:J}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o($N,"Views");var Au=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function hv({shell:e}){let t=_e(),n=uv(),r=[q,"benchmark",n.key],s=ye({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(em),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(I(()=>typeof D.onEvent=="function"?D.onEvent(Mc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return Au(a($N,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?Au([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):Au([i,a(We,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(hv,"Benchmark");var gv=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${V}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var bv=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${je};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var xv=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var HN="96px",YN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",QN="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",yv=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${YN}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${QN}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${HN}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var wv={id:"benchmark",label:"Benchmark",Page:hv,pad:"flush",css:[gv,yv,bv,xv],flag:"benchmark"};var ku=[Ty,f0,xw,wv];var vv=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),Av=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var VN=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),JN=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),kv=/^[a-z][a-z0-9-]*$/,XN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Ks=o(e=>typeof e=="function","isFunction");function ZN(e,t=vv){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!kv.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Ks(l.Page)&&p.length>
0&&p.every(m=>m?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Sv(l,d,
VN,n,t,u).map(m=>({...m,owner:l.id}))),!Ks(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of p){let g=`${d} (tab ${m?.id})`;(!kv.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Ks(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(...Sv(m??{},g,JN,n,t,u||m?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!XN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Ks(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Ks))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(ZN,"pageProblems");function Sv(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Ks(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(Sv,"describe");function eC(e,{events:t,slots:n}){let r=ZN(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(eC,"wirePages");var Su=eC(ku,{events:Is,slots:fp});cw(ku);var Ev=Su.pages,Kv=o(e=>Ev.find(t=>t.id===e)??null,"pageById");function Nv(e,t=Ev){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(Nv,"visiblePages");var tC=dn();function Cv(e){let t=tC(e);for(let n of Su.
registers)n(e);for(let{name:n,fn:r}of Su.listeners)t.add(Is.on(n,s=>{t.active()&&r(s,e)}))}o(Cv,"startPages");var Pc=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var So=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],nC=["games","benchmark"],Tc=Object.fromEntries(So.map(e=>[e.id,nC.includes(e.id)?"keep":"delete"])),Cu=o(
e=>So.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Wi(e){return e?.route?.connectionId||D.activeConnectionId?.()||"local"}o(Wi,"connectionOf");function Bu(){try{return D.
state.profile?.get?.()??null}catch{return null}}o(Bu,"appProfile");var zi="resetDone",Ku=["history","logs","games","benchmark","chats","settings","toolchain"],rC=6e5,Nu=o(e=>So.find(t=>t.id===e)?.label??
e,"label");function Bv(e,t={},n=So){let r={...e},s={};for(let{id:c}of So)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(Bv,"settleChoices");function Ru(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Ku.filter(t).map(n=>({id:n,label:Nu(n)})),...t("profile")?[{id:"profile",label:Nu("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Ru,"resetSteps");
async function oC(e,t){if(typeof D.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await D.deleteProfile(e.route??ke),jm(
t,e.route)}o(oC,"deleteStudioProfile");async function Eu(e,t,n={}){let r=await Ht(e,Im,{part:t,...n},rC);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Nu(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(Eu,"backendPart");function Rv(e){let t=He(e,zi);return t&&typeof t=="object"?t:null}o(Rv,"pendingReset");function Mu(e){Se(
e,zi,null)}o(Mu,"forgetReset");function sC(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Wi(t)}o(sC,"sameInstall");async function Mv({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Ie(),h=Ru(t),m=new Set,g=o(()=>Cu(d).filter(x=>!m.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,E]of h.entries()){p(x);try{if(E.id!=="update"&&!m.has("profile")){let w=await rn(i);if(w.length)throw new Error(xs(w,"reset hermretro"))}if(E.
id==="stop")await Eu(s,"stop",{parts:h.map(w=>w.id).filter(w=>Ku.includes(w))});else if(Ku.includes(E.id))b.deleted+=await Eu(s,E.id);else if(E.id==="profile")await oC(i,u),m.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===ke&&(b.ambient="default"),l&&await Eu(l,"links");else if(l){let w=He(e,nn);if(w&&!sC(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let A=o(S=>Se(e,nn,{at:Date.now(),error:S,connectionId:Wi(l),profile:l.profile}),"mark");Se(e,zi,b),b.update=await Ol({install:l,resume:!!w,studio:y?null:i,busy:o(
()=>rn(y?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>A(null),"installed"),refused:o(()=>Se(e,nn,null),"refused"),remember:o(S=>{Se(e,nn,null),Se(e,_r,{...S,
from:c}),Se(e,zi,{...b,update:{kind:"updated",restart:S.restart}})},"remember")}),b.update.kind==="partial"&&A(b.update.error??null)}}catch(w){b.failed={step:E.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(m.add(E.id),b.kept=g());break}E.id!=="stop"&&E.id!=="update"&&(m.add(E.id),b.kept=g())}return b.update&&Se(e,zi,b),b}o(Mv,"runReset");var Pu=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],Tv="reset",_c=o(e=>e.typed.trim().toLowerCase()===Tv,"typedReset");function iC(e,t){let n=t[e]??{},r=n.bytes>0?Kt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(iC,"detail");function aC({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[iC(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(qu,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Pu,sizing:"equal",value:e.choices[n]})})]},n))})}o(aC,"Choose");function Pv({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:So.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Kt(r[i].bytes):
"")})]},i))})]})}o(Pv,"Column");function lC({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(Pv,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(Pv,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:Tv})]}),a(Xi,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(lC,"Confirm");function cC({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(L,{name:"check",size:13}):n===e.step?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(cC,"Steps");function dC(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(dC,"versionLine");function pC({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Kt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",dC(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(pC,"Done");function uC(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(L,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(aC,{reset:e});case"confirm":return a(lC,{reset:e});case"running":return a(cC,{
reset:e});default:return a(pC,{reset:e})}}o(uC,"body");function mC(e){let t=a(z,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(z,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(z,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(z,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(z,{disabled:!_c(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(z,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(mC,"footer");var fC={running:"Resetting hermretro",done:"hermretro is reset"};function Ic({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(Mt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(Pt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(gt,{children:a(
bt,{children:n?"The reset stopped":fC[e.phase]??"Factory reset hermretro"})}),uC(e),a(Tt,{className:"cs-rst-foot",children:mC(e)})]})})}o(Ic,"ResetDialog");var hC="No studio profile",gC="Not made by hermretro";async function Tu(e,t){let r=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).find(s=>Qe(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Tu,"profileOn");async function _v(e,t,n=[]){let s=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Qe),
i=[...new Set([ke,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Tu(l,e);if(c)try{let d=await Ht(c,vt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(_v,"\
statusOn");async function Iv(e){let t;try{t=await Ht(e,Vc,{},12e4)}catch(n){throw ce(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(Iv,"readPlan");async function bC(){let e=Wi({route:null}),t=Bu(),n=await _v(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===ke?s:await Tu(ke,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await Iv(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let E=await _v(e,t,[ke]);if(!E)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=E,d=s,p=await Iv(d)}let h=r.plugin?.installed_in??null,m=h?.linked?null:h?.profile??null,g=m?await Tu(m,e):null;if(m&&
!g)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Ht(g,Vc,{},12e4).then(E=>!!E?.ok,()=>!1):!1,y=c?null:u?gC:hC,x=!!h?.linked||h?.profile===
ke;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof D.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(bC,"readContext");
function Dc(e){let t=_e(),[n,r]=C(()=>{let E=Rv(e);return E?{phase:"done",summary:E}:{phase:"closed"}}),[s,i]=C(Tc),[l,c]=C(!1),[d,p]=C(""),u=n.context??null,h=Cu(u?.parts),m=Bv(s,u?.locked,h);I(()=>{
if(n.phase!=="loading")return;let E=!0;return bC().then(w=>E&&r({phase:"choose",context:w}),w=>E&&r({phase:"failed",error:String(w?.message??w)})),()=>{E=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";I(()=>{if(!g||n.version)return;let E=n.summary?.install;E&&Ht(E,vt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(A=>({...A,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let E=Ru(m.choices);r(A=>({...A,phase:"running",steps:E,step:0})),Yt(!0);let w;try{w=await Mv({ctx:e,choices:m.choices,...u,onStep:o(A=>r(S=>({...S,step:A})),"onStep")})}finally{Yt(!1),m.choices.toolchain===
"delete"&&t.resetQueries({queryKey:Yr})}r(A=>({...A,phase:"done",summary:w}))},"run"),y=o(()=>{n.phase!=="running"&&(Mu(e),i(Tc),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let E=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(E&&Wi({route:null})!==E||w&&Bu()!==w)throw new Error("Hermes is on another connection now.");await D.restartGateway()!==!1&&(Mu(e),await Dl())}catch(E){
D.notify({kind:"error",message:`The gateway did not restart: ${String(E?.message??E)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.notes,typed:d,type:p,
choose:o((E,w)=>{p(""),i(A=>({...A,[E]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Tc).map(E=>[E,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(E=>({...E,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(E=>({...E,phase:"choose"}))},"back"),close:y,run:o(()=>{b()},"run"),canRestart:typeof D.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(Dc,"useReset");function Dv({ctx:e}){let t=Dc(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Pc}),a(jp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Lu,{title:"Factory reset",action:a(z,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Ic,{reset:t})]})}o(Dv,"SettingsPage");var Ov=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Gv={hermes:Ov};var Lv="background",Oc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Fv=de(null);function xC(e){let t=He(e,Lv);return Oc.some(n=>n.id===t)?t:Oc[0].id}o(xC,"storedLook");function Gc(e){
let t=Z(Fv)??xC(e),n=Ke(r=>{e.storage.set(Lv,r),Fv.set(r)},[]);return[t,n]}o(Gc,"useLook");var Fc=new Map(uc.map(e=>[e.id,e]));function yC(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(m=>m.matches?.(l)||m.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(yC,"browserEnv");function jv({background:e,shown:t}){let n=G(null);return le(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:yC(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(jv,"BackgroundSlot");var wC=1230;function Uv({id:e}){let t=G(null),[n,r]=C(0);return le(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/wC),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(jv,{background:Fc.get(e),shown:!0})})})}o(Uv,"BackgroundPreview");function zv({ctx:e}){let[t]=Gc(e),[n,r]=C(bd),s=t==="blank"?null:n,[i,l]=C([]);le(()=>{
let d=o(()=>r(bd()),"update");return d(),Cf(d)},[]),s&&!Fc.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&Fc.has(s)&&!i.includes(s)?[...i,s]:i;
return le(()=>{c!==i&&l(c)}),c.map(d=>a(jv,{background:Fc.get(d),shown:d===s},d))}o(zv,"BackgroundLayer");function Wv({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(L,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(Wv,"SettingsButton");var qv={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function $v({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=qv[n]??qv.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(L,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o($v,"UpdateChip");function Hv({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=G(null);return I(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),f("header",{className:"cs-top",children:[f("\
div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(xt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:f("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(L,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:h})=>f("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:f("span",{children:[a(L,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a($v,{update:l}):null,a(Wv,{onToggle:s.toggle,open:s.open})]})]})}o(Hv,
"StudioNav");function Yv({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(z,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(L,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(We,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(We,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(ft,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ce(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ce(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(ft,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(z,{onClick:o(()=>D.navigate(Co),"onClic\
k"),size:"sm",variant:"default",children:[a(L,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a($g,{command:Qu})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(Yv,"NotRunning");var vC=[{id:!0,label:"On"},{id:!1,label:"Off"}];function qi({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(qi,"row");function mt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...qi({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(mt,"choiceR\
ow");function $i({on:e,set:t,...n}){return mt({...n,choices:vC,current:e,choose:t})}o($i,"toggleRow");function Ze({run:e,...t}){return{...qi(t),open:e??null}}o(Ze,"actionRow");function qr({screen:e,...t}){
return{...qi(t),screen:e}}o(qr,"screenRow");function sn(e){return qi(e)}o(sn,"infoRow");function Ns({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?mt(
{...c,choices:s,current:i,choose:l}):{};return{...qi(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Ns,"itemRow");function an({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=_e(),d=i?.[t],p=o(async u=>{let h=await Fe(Tm,{key:t,value:u}).catch(m=>({ok:!1,error:Xe(m,"change this sett\
ing")}));if(!h?.ok){D.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:mn})},"set");return r?
$i({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?sn({id:t,label:n,gap:s}):$i({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(an,"useHermesSetting");function AC(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(AC,"shown");function kC({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[gs[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(kC,"action");function SC({studio:e}){let t=an({studio:e,setting:"hardware_enabled",label:bs.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>Ze({id:s.id,label:bs[s.id],...AC(s),run:kC({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(SC,"useSetupRows");var Qv={
title:"Set up",useRows:SC};function EC({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[an({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),qr({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:Qv})]}}o(EC,"useChromaticRows");var Vv={id:"chromatic",label:"Chromatic",useRows:EC};function KC({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=nl(e),l=r.flatMap(c=>c.models.map(d=>Ns({id:`${c.slug}:${d}`,label:Ja(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(KC,"useModelRows");var Jv={title:"Model",useRows:KC};var NC=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function CC(e){let t=ts(e)?[]:ns(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:rs("")},...t]}o(CC,"efforts");function BC({ctx:e,studio:t}){
let[n,r]=Bg(),s=nl(e),i=an({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[mt({id:"start",label:"Start with",choices:NC,current:n,choose:r}),qr({id:"mod\
el",label:"Model",value:s.pick.model?Ja(s.pick.model):"",screen:Jv}),s.effortOpen?mt({id:"effort",label:"Effort",choices:CC(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):sn({id:"effor\
t",label:"Effort"}),s.fastOffered&&$i({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(BC,"useGameRows");var Xv={id:"game",label:"Game",useRows:BC};function RC({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[an({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),an({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(RC,"useLabsRows");var Zv={id:"labs",label:"Labs",useRows:RC};function MC({ctx:e}){let[t,n]=Gc(e);return{rows:[mt({id:"background",label:"Background",choices:Oc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(Uv,{id:t},t)})}}o(MC,"useLookRows");var e1={id:"look",label:"Look",useRows:MC};var PC=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],TC=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],_C=Pr.map(e=>({id:e,label:Sl(e)}));async function IC(e){let t=await pt(Dm).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){D.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Kr(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(IC,"openSkinsFolder");function DC({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(DC,"SkinArt");function OC({ctx:e,studio:t}){let[n,r]=El(e),s=ye({queryKey:[q,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(Tn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=$a(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[mt({id:"view",label:"View",choices:PC,current:n.view,choose:o(d=>r({view:d}),"choose")}),mt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),mt({id:"scale",label:"Scale",choices:_C,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),mt({id:"panel",label:"Playtest panel",choices:TC,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),Ze({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{IC(e)},"run")})],beside:a(DC,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(OC,"usePlayerRows");var t1={id:"player",label:"Player",useRows:OC};function Cs({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=G(null);I(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Cs,"OptionsDialog");function n1({request:e,ready:t}){let[n,r]=C("");return I(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(n1,"useImageProvider");function Bs(e){I(()=>{e&&D.notify({kind:"error",message:e})},[e])}o(Bs,"useNotifyError");var Lc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function GC(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>D.navigate(na),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(En(t))return Ze({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=Lc.find(d=>d.id===n.routes[t.id])??Lc[0];return Ns(
{...l,value:c.label,verb:c.label,choose:c===Lc[0]?s:i,choices:Lc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?Ze({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?Ze({...l,value:"Sign in",run:i}):Ze(l)}o(GC,"otherRow");function FC({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:Ul(l)}));return[sn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),mt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(FC,"chosenRows");function LC({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Cs,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(jl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(LC,"KeyDialog");function jC(){let e=Ir({checks:!1}),[t,n]=C({}),r=G(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=zl(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(h=>({...h,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Bs(e.error||l.error),
l.rows?{rows:[...FC(l),...l.others.map((p,u)=>GC(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(LC,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?Ze({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):sn({id:"finding",label:"Finding image providers…"})]}}o(jC,"useImagesRows");var r1={title:"Images",useRows:jC};function UC(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Ns({id:t.provider,label:t.label,value:r?`Added · ${_p(n)}`:_p(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(UC,"providerRow");function zC(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return mt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(zC,"\
modelRow");function WC(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&Ze({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),Ze({id:"import",label:ql(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&Ze({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(WC,"act\
ionRows");function qC({back:e}){let t=Ir({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=$l({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return Bs(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>UC(s,i)),s.opts.length>0&&zC(s),...WC(s)]}:{rows:[t.error||s.error?Ze({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):sn({id:"find\
ing",label:"Finding providers…"})]}}o(qC,"useProvidersRows");var o1={title:"Providers",useRows:qC};var $C=["loading","choose","confirm"];function HC({reset:e}){let t=o(()=>_c(e)&&e.run(),"go");return a(Cs,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!_c(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(HC,"TypeReset");
function YC({studio:e,back:t}){let{reset:n}=e,r=G(n),s=G(!1);return r.current=n,I(()=>(n.phase==="closed"&&n.open(),()=>$C.includes(r.current.phase)&&r.current.close()),[]),I(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>mt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Pu,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),Ze({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Ze({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(HC,{reset:n})}}o(YC,"useResetRows");var s1={title:"Reset",useRows:YC};function QC({removal:e}){return a(Cs,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Fp})})}o(QC,"RemoveDialog");function VC({studio:e}){let t=Ir({checks:!1}),n=G(null),r=Lp({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=n1({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Bs(
t.error),{rows:[an({studio:e,setting:"auto_update",label:"Auto update"}),sn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&qr({id:"providers",label:"Model providers",gap:!0,screen:o1}),
l&&qr({id:"images",label:"Image generation",value:c,screen:r1}),Ze({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),ws(s)&&Ze({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&Ze({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),qr({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:s1})],dialog:r.state==="confirm"&&a(QC,{removal:r})}}o(VC,"useStudioRows");var i1={id:"studio",label:"Studio",
useRows:VC};var a1=[Xv,t1,e1,Vv,i1,Zv];var JC=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function c1(e,t=!1,n=!1){return JC.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(c1,"footHints");function XC({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(XC,"Value");var l1=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function d1({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=G(
null);return le(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:l1(["Enter"," "]),onKeyUp:c===
t?void 0:l1([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(XC,{row:l})]},l.id)])})}o(d1,"OptionRows");var jc=-1;function ZC(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(ZC,"nextTab");function eB({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:m,onHover:g,onLeave:b}){let{rows:y,beside:x,below:E,dialog:w,start:A=0}=e.useRows({ctx:t,studio:n,back:u}),S=y.filter(Boolean).map((k,_)=>{let P=k.screen?()=>h(k.screen):k.open,T=k.change&&
(B=>{M(_),k.change(B)});return{...k,change:T,open:P&&(()=>{M(_),P(),m()})}}),v=p?s:s==null?A:Math.max(0,S.findIndex(k=>k.id===s)),N=S[v],M=o(k=>{i(p?k:S[k]?.id),c(!0)},"point"),R=o(k=>Math.max(p?jc:0,
Math.min(S.length-1,v+k)),"next"),K=o(k=>R(k)!==v&&M(R(k)),"move");return d.current=(k,_)=>{if(k==="Escape")u();else if(l)if(k==="ArrowUp")K(-1);else if(k==="ArrowDown")K(1);else if(k==="ArrowLeft"||k===
"ArrowRight"){let P=k==="ArrowLeft"?-1:1;v===jc?p(P):N?.change?.(P)}else if(k==="Enter"&&_)(N?.pick??N?.open)?.();else return!1;else return k==="ArrowUp"||k==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(d1,{at:l?v:null,onHover:o((k,_)=>{M(k),g(_)},"onHover"),onLeave:o(
k=>{c(!1),b(k)},"onLeave"),onPoint:M,rows:S}),x&&a("div",{className:"cs-opt-aside",children:x}),E]}),a("div",{className:"cs-opt-foot",children:c1(S,!!p,!l).map(([k,_])=>f("span",{children:[a("kbd",{children:k}),
_]},_))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(k=>k.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(eB,"OptionsBody");function tB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(tB,"Title");function p1({ctx:e,studio:t,
onClose:n,tabs:r=a1}){let[s,i]=C(r[0].id),[l,c]=C(0),[{screens:d,lit:p},u]=C({screens:[],lit:!1}),h=G(null),m=G(null),g=G(!1),b=G(!1),y=G(null),x=r.find(K=>K.id===s),E=d.at(-1);I(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((K,k)=>{i(K),c(k),A(!1)},"pick"),A=o(K=>u(k=>({...k,lit:K})),"setLit"),S=o(K=>u(k=>({...k,screens:K(k.screens)})),"setScreens"),v=o(K=>{let k=!g.current;u(_=>{let P=K(
_.screens);return P===_.screens?_:{screens:P,lit:k}})},"turn"),N=o(K=>{w(K,jc),h.current?.focus?.({preventScroll:!0})},"switchTab"),M=E?{at:E.at,onBack:o(()=>v(K=>K.at(-1)?.key===E.key?K.slice(0,-1):K),
"onBack"),setAt:o(K=>S(k=>[...k.slice(0,-1),{...k.at(-1),at:K}]),"setAt"),view:E}:{at:l,onBack:n,onTab:o(K=>N(ZC(r,s,K)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:f("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(K=>{g.current=K.detail>0},"onClickCapture"),onFocus:o(K=>{y.current=b.current?K.target:null},"onFocus"),onKeyDown:o(K=>{g.current=!1,b.current=
!1,!(K.metaKey||K.ctrlKey||K.altKey||K.shiftKey)&&m.current?.(K.key,K.target===K.currentTarget)&&(A(!0),K.preventDefault(),K.stopPropagation(),K.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(tB,{screens:d}),a(eB,{...M,bar:E?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===jc?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(K=>a("button",{"aria-selected":K.id===s,onClick:o(()=>w(K.id,0),"onClick"),role:"tab",type:"button",children:K.label},K.id))}),ctx:e,
keys:m,lit:p,onHover:o(K=>{let k=h.current?.querySelector("button:focus");k&&!K.contains(k)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(K=>{let k=K.ownerDocument.activeElement;k===y.current&&
K.contains(k)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(K=>v(k=>[...k,{...K,at:null,key:Symbol(K.title)}]),"onOpen"),setLit:A,
studio:t},E?d.map(K=>K.title).join("/"):s)]})})}o(p1,"OptionsMenu");function nB(e,t){let n=He(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(nB,"storedTab");function rB({page:e,shell:t}){let[n,r]=C(()=>nB(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Se(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(rB,"TabbedPage");function u1({page:e,shell:t}){return Array.isArray(e.tabs)?a(rB,{page:e,shell:t}):a(e.Page,{shell:t})}
o(u1,"PageView");var oB=de(null),zc="emulatorGame";function m1(e){let t=He(e,zc);return typeof t=="string"&&t?t:null}o(m1,"pickedGame");function f1({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=G(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return le(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(f1,"useMountedGame");function Hi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Hi,"playerBackend");var Uc=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function h1({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=_e(),l=G(null),c=G(!1),d=G(null),p=Ie(),u=ct().selection,h=Hi(p,u),m=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&un(p,h.route,m),y=g||e==="checking",x=l.current,E=x&&un(x.owner,x.route,x.revision),
w=E&&x.key===h.key,A=w||E&&x.owner===p&&x.connection===h.connection&&!!x.route!=!!h.route,S=E&&(y&&x.owner===p||(u?.route?w:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
v=b?{...h,owner:p,revision:m,frameKey:A?x.frameKey:JSON.stringify([h.key,m]),token:w?x.token:{}}:(y||e==="failed")&&S?x:null,N=b;le(()=>(l.current=v,c.current=N,()=>{c.current=!1}),[v,N]);let M=Z(Lt),
R=M==="page",K=G(null),k=Z(s?.mountedGame??oB),_=!N&&!!(v&&R&&K.current),P=!N&&!!(v&&r==="build"&&s&&(k||d.current===s));le(()=>{d.current=P?s:null},[P,s]);let T=o(()=>!!(v&&p===Ie()&&l.current?.token===
v.token&&un(v.owner,v.route,v.revision)),"stillCurrent"),B=o(()=>Hi(p,ct().selection).key===v.key,"onServingBackend"),O=o(()=>c.current&&T()&&t()&&B(),"canUseBackend"),F=o(()=>{if(!T()||!Uc(v,l.current))
return!1;let H=D.state.focusedSessionId.get()??null,$=i.getQueryData([...mn,H,p.profile,p.connectionId]);return $?.routeVisit!==p.stamp||Uc(v,Hi(p,$.doctorTarget))},"metadataCurrent");return{liveOwner:M,
pageLive:R,frameRef:K,buildFrame:k,retainingEmulator:_,retainingBuild:P,canUseBackend:O,actionsReady:N,canMovePlayer:o(()=>F()&&Uc(v,Hi(p,ct().selection)),"canMovePlayer"),readMetadata:o((H,$)=>Fs(H,F,
()=>$((oe,J)=>{let Y=Hi(p,ct().selection),re=Uc(v,Y)?Y.route:v.route;return re?D.requestProfile(re,oe,J):D.request(oe,J)})),"readMetadata"),canHandoff:!!(v&&h.key===v.key),playerTarget:v?.frameKey??"n\
ull",gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(h1,"usePlayerContinuity");function g1({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[q,"games",r,s],d=JSON.stringify(c),[p,u]=C(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(S=>({enabled:e&&S,refetchInterval:S?3e4:!1,refetchOnWindowFocus:S,staleTime:2e3,retry:!1}),"rules"),m=ye({...h(t),queryKey:[...c,"catalog"],queryFn:o(S=>i(S,v=>od(v,{catalog:!0})),"query\
Fn")}),g=ye({...h(n&&!t),queryKey:c,queryFn:o(S=>i(S,od),"queryFn"),placeholderData:o(()=>m.data,"placeholderData")}),b=!m.data&&g.data?{...m,data:g.data}:m,y=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??m.data)?.demo,E={...ta,...x&&typeof x=="object"?x:{},id:wt},w=p?.scope===d&&p.id===l?m.data?.games.find(S=>S.id===l):null;return{games:g,demo:E,gameList:y,shelf:t?b:g,catalogPick:w,seedPlay:o(
S=>u({id:S,scope:d}),"seedPlay")}}o(g1,"useGamesShelf");function b1({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=_e();I(()=>Eo("games.removed",l=>{let c={queryKey:[q,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[q,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(b1,"useRemovedGames");function x1(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(x1,"shrinkFrame");function y1({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=C(null),p=G(null),u=G(new Set),h=_e();return le(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let m=p.current,g=0,b,y=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async w=>{
if(!y(w))return;let A=await i(),S=y(w)?await x1(A):"";if(y(w)){if(!S){m.attempts+=1,E();return}u.current.add(r);try{await pt(Bm,{id:r,png:S}),h.invalidateQueries({queryKey:[q,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",ce(v).message)}}},"capture"),E=o(()=>{let w=++g;b?.(),y(w)&&m.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(w)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",E),E(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",E)}},[e,t,n,r,c,s,h,i]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}o(
y1,"useTitleScreen");function w1({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:m,page:g,pageLive:b,playerTarget:y,
readMetadata:x,retainingBuild:E,retainingEmulator:w,running:A}){let S=g==="emulator",[v,N]=C(()=>({id:m1(s),reload:0})),[M,R]=C(!1),[K,k]=C(null),[_,P]=C(!1),T=!!(v.id&&v.id!==wt),B=e&&T,O=ye({queryKey:[
q,"gameBuildStatus",c,v.id,h],queryFn:o(he=>x(he,ie=>ec(ie,v.id)),"queryFn"),enabled:B,refetchInterval:B&&S&&b?5e3:!1,refetchOnWindowFocus:S&&b,retry:!1}),F=O.data?.game,{games:U,shelf:W,demo:H,gameList:$,
catalogPick:oe,seedPlay:J}=g1({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||m,gamesProfile:c,metadataScope:h,readMetadata:x,selectedId:v.id});b1({emulator:w?v.id:null,inline:E?
t:null,refetchBuild:O.refetch,refetchShelf:U.refetch,isCurrentGateway:p});let Y=W.isError?Xe(W.error,"list your games"):null,re=$.find(he=>he.id===v.id),se=O.data?.code==="NO_GAME"&&!O.isFetching&&!O.
isError,ne=T&&(A||w)&&se,Ne=ne||v.id===wt||!v.id?H:F?{...oe??re,...F}:oe??re??null,j=f1({frameRef:b?i:null,target:y,profile:c,selection:v,game:Ne}),X=j?null:O.isError?Xe(O.error,"read the game build"):
Y;I(()=>{ne&&(N(he=>({id:null,reload:he.reload})),Se(s,zc,null))},[ne,v.id]),I(()=>{S&&j&&R(!0)},[S,j?.id]),I(()=>{S&&A&&u===null&&jt("page")},[S,A,u]),I(()=>()=>hn("page"),[]);let{player:te,opened:we}=ps(
{id:j?.id??null,reload:v.reload,game:F,queryFn:fa(j?.id,()=>!!Ne&&n()),enabled:(A||w)&&M&&!!j&&b,canRequest:e&&!!Ne,target:y}),xe=G(null),De=cs(O.isError?null:F,te.data),Ye=!!(b&&De&&K!==De),be=A&&!l&&
(M||S),Re=(be||w)&&b&&j&&te.data?.url&&!te.isError&&!te.data.error?`${we}:${te.data.url}`:null,fe=!!(be||Re)&&b&&S,Ee=dr({ctx:s,frameKey:Re,frameRef:i,onAnnotate:o(he=>Al(s,j,he,r),"onAnnotate"),visible:fe&&
!m}),$e=o(()=>kl(s,j,Ee.snap,r),"ask"),et=O.isError?null:F,Ue=$a(et,e&&S&&b),Te=e&&S&&b&&et?.id===j?.id&&Ue&&!Ue.thumb?et?.id:null,ee=fe&&Ee.frame.ready&&!Ee.frame.paused,me=y1({ctx:s,frameKey:Re,frameRef:i,
gameId:Te,playing:ee,snap:Ee.snap,canUseBackend:r});return{ask:$e,bridge:Ee,capturesOpen:_,currentBuild:De,frameKey:Re,game:j,gameError:X,gameList:$,games:U,libraryError:Y,onEmulator:S,onFrameLoad:me,
play:o(he=>{Mo("page",()=>{J(he),N(ie=>({id:he,reload:ie.reload+1})),Se(s,zc,he)}),d("emulator")},"play"),player:te,playerVisible:fe,rebuilt:Ye,selected:Ne,setCapturesOpen:P,setDismissed:k,setEmu:N,shelf:W,
showPlayerStage:be,stageRef:xe}}o(w1,"useStudioEmulator");var sB=["failed","running","done"];function v1({reset:e}){return sB.includes(e.phase)&&[a("style",{children:Pc},"style"),a(Ic,{reset:e},"dialog")]}o(v1,"ResetRun");function A1({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=G(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=G(null),h=G({fetching:!1,at:0,answerAt:0});I(()=>{let m=h.current;e.isFetching&&!m.fetching?m.at=Date.now():!e.isFetching&&m.fetching&&(m.answerAt=
m.at),m.fetching=!!e.isFetching},[e.isFetching]),I(()=>{let m=c.current;c.current=l,r&&m&&!l&&e.refetch?.()},[l,r]),I(()=>{if(!p||u.current===p)return;let m=Number(d)*1e3||0,g=h.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),y=e.isFetching?g.at>=m:!!(e.data||e.isError)&&b>=m;u.current=p,(!m||!y)&&e.refetch?.()},[p,e.isFetching]),I(()=>{let m=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!m,pollDoctor:!!m&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(A1,"useInstallVerification");var k1=o(e=>[mn[1],Yr[1]].includes(e.queryKey[1]),"backendQuery");async function S1(e,t,n){if(!n())return;let r=Ie(),s=Lm({rescan:!0}),i=o(()=>ct()===s,"current");if(await e.invalidateQueries({queryKey:[
q],predicate:k1,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&un(r,c.route,
d)&&nd(r,c),"routeCurrent");e.prefetchQuery(rd(l.data)),gb(e,c,p)}e.invalidateQueries({queryKey:[q],predicate:o(c=>!k1(c)&&c.queryKey[1]!=="player","predicate")})}}o(S1,"refreshStudio");var iB=[["new","New"],["fixed","Fixed"]];function aB({release:e,dated:t}){let n=iB.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(aB,
"Release");function Yi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(aB,{dated:t.length>1,release:n},n.version))}):null}o(
Yi,"ReleaseNotes");function Nn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(L,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(L,{name:"close",size:16})}):null]})}o(Nn,"UpdateHead");var Cn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),rr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Qi({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(L,{name:"clock",size:13}),e]}):null}o(Qi,"WaitLine");function Wc({
update:e}){return e.queued?a(z,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(z,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Wc,"UpdateButton");function E1({update:e}){let t=G(null),{card:n,later:r}=e,s=G(r);return s.current=r,I(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Nn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Yi,{releases:e.notes},"n"),a(Qi,{text:e.blocked},"w"),a(Cn,{children:[a(z,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(rr,{},"fill"),a(Wc,{update:e},"go")]},"f")]})}):
null}o(E1,"UpdateCard");function lB({step:e,waiting:t}){let n=t?.length?_l.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):_l;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(L,{name:"check",size:13}):s===e?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(lB,"Steps");function cB({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(cB,"Findings");var qc=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function dB(e,t){let n={from:e.version,to:e.latest},r=a(z,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Nn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/_l.length*100}%`}})},"bar"),a(lB,{step:e.step,waiting:e.waiting},"s"),a(Cn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Nn,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[qc(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(cB,{review:e.review},"f"):null]},"b"),a(Cn,{children:[a(z,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(rr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Nn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:qc(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Cn,{children:[r,a(rr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Nn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:qc(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Qi,{text:e.blocked},"w"),a(Cn,{children:[r,a(rr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Nn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:qc(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Cn,{children:[a(rr,{},"fill"),a(z,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Nn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Yi,{releases:e.
installedNotes},"n"),a(Cn,{children:[f("span",{className:"cs-upd-ok",children:[a(L,{name:"check",size:13}),"Ready to use"]},"ok"),a(rr,{},"fill"),a(z,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Nn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Yi,{releases:e.notes},"n"),e.notes.length?null:f(z,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(L,{name:"link-external",size:12})]},"new"),a(Qi,{text:e.blocked},"w"),a(Cn,{children:[a(z,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(rr,{},"fill"),a(Wc,{update:e},"go")]},"f")]}}o(dB,"content");var pB='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function K1({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=G(null),c=t&&!(n==="idle"&&!e.ready);return I(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(pB)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let m=p();if(!m.length){h.preventDefault();return}let g=m.indexOf(document.activeElement),b=h.shiftKey?
g<=0?m.length-1:g-1:g===-1||g===m.length-1?0:g+1;h.preventDefault(),m[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),I(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:dB(e,s?i:null)})}):null}o(K1,"UpdateDialog");function N1({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=G(null),[m,g]=C(0);return I(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,Yt(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[q,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[q]:null}catch{h.current=null}finally{l.current=!1,Yt(!1),g(y=>y+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),m}o(N1,"useMaintenance");function C1(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(C1,"parts");function B1(e,t){let[n,r]=[C1(e),C1(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(B1,"isNewer");function _u(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>B1(r.version,t)&&(!n||!B1(r.version,n)))}o(_u,"releasesBetween");var $c=30*6e4,uB=15*6e4,mB=5e3,fB=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),R1="updateLater";function Iu(e){let t=He(e,nn);return t&&typeof t=="\
object"?t:null}o(Iu,"pendingUpdate");function hB(e){let t=He(e,_r);return t&&Se(e,_r,null),t&&Date.now()-Number(t.at??0)<uB?t:null}o(hB,"takeMarker");function gB(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(gB,"queuedSentence");var Du={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function M1({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=_e(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=ye({queryKey:[q,"plugin-update",p],queryFn:o(async()=>{let j=await Pp(
d);return j?{target:j,row:$x(await Ht(j,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:$c,staleTime:$c/2,refetchOnWindowFocus:!1,retry:!1}),m=ye(
{queryKey:[q,"releases"],queryFn:o(async()=>(await Dt(_m,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:$c,staleTime:$c/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=C(()=>{let j=hB(e);if(j)return{
phase:j.restart?"restart":"done",step:0,announce:!!j.restart,restartFor:"hermes",from:j.from??null};let X=Iu(e);return X?{phase:"partial",step:0,error:X.error??null}:{phase:"idle",step:0}}),[y,x]=C(()=>g.
phase==="done"),[E,w]=C(()=>He(e,R1)),A=!!t.data?.restart_needed,S=G(!1),v=G({tried:!1,after:-1}),N=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);I(()=>{g.announce&&D.notify({kind:"w\
arning",message:`hermretro was updated. ${Du.hermes} to finish loading it.`})},[]);let M=h.data?.row??null,R=h.data?.target??null,K=m.data?.ok?m.data.releases:[],k=_u(K,u),_=k[0]?.version??null,P=!!R&&
(M?.update_available===!0||k.length>0&&!!M&&!M.pinned_sha),T=M?.update_target??null,B=!!(E&&(_&&E.version===_||T&&E.target===T||!_&&!T&&E.version===null)),O=n&&A&&!!d&&!d.linked,F=ye({queryKey:[q,"upd\
ate-busy"],queryFn:o(async()=>rn(await Il(N)),"queryFn"),enabled:n&&(P&&g.phase==="idle"||g.phase==="partial"||O),refetchInterval:mB,retry:!1}),U=g.raced&&(F.dataUpdatedAt??0)>g.racedAt,W=!U&&g.raced||
(Array.isArray(F.data)?F.data:[]);I(()=>{U&&b(j=>({...j,raced:void 0,racedAt:void 0}))},[U]);let H=o(j=>r?fB(j):s||(W.length?xs(W,j):null),"blockedFor"),$=H("update"),oe=N1({maintain:l,running:n,ready:P,
revision:T??_,blocked:$,busy:S,phase:g.phase,enabled:!A&&t.data?.auto_update&&!d?.linked&&!M?.pinned_sha&&Array.isArray(F.data),sampledAt:F.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),J=o(()=>{
let j={version:_,target:T};w(j),Se(e,R1,j)},"later"),Y=o(async(j={})=>{if(S.current||!R)return;if(x(!0),$){s||b(xe=>({...xe,queued:j}));return}S.current=!0,Yt(!0),b({phase:"updating",step:0});let X=!!Iu(
e),te;try{let xe=null;try{xe=await Il(N)}catch(De){te={kind:"failed",error:`Could not reach the hermretro profile (${String(De?.message??De)})`}}te??=await Ol({install:R,studio:xe,options:j,resume:X,busy:o(
()=>rn(xe),"busy"),confirmInstallIdle:i,onStep:o(De=>b(Ye=>({...Ye,step:De})),"onStep"),onWaiting:o(De=>b(Ye=>({...Ye,waiting:De})),"onWaiting"),installed:o(()=>Se(e,nn,{at:Date.now(),error:null}),"in\
stalled"),refused:o(()=>Se(e,nn,null),"refused"),remember:o(De=>{Se(e,nn,null),Se(e,_r,{...De,from:u})},"remember")})}finally{S.current=!1,Yt(!1)}c.invalidateQueries({queryKey:[q]}),te.kind==="partial"||
Iu(e)&&["failed","blocked"].includes(te.kind)?(Se(e,nn,{at:Date.now(),error:te.error??null}),b({phase:"partial",step:0,error:te.error??null})):te.kind==="updated"?b({phase:te.restart||!te.pageRefreshed?
"restart":"done",step:2,restartFor:te.restart?"hermes":"app",from:u}):te.kind==="current"?(b({phase:"idle",step:0}),x(!1),J(),D.notify({kind:"success",message:"hermretro is already up to date."})):te.
kind==="busy"?b(xe=>({phase:X?"partial":"idle",step:0,error:X?xe.error??null:null,queued:X?!1:j,raced:te.chats,racedAt:F.dataUpdatedAt??0})):te.kind==="review"?b({phase:"review",step:0,review:te}):b({
phase:"failed",step:0,error:te.error})},"start"),re=o(async()=>{if(S.current)return;S.current=!0,Yt(!0),b({phase:"updating",step:1});let j;try{let X=null;try{let we=Ie();X=await Il(N)??{...we.discovery.
selection,owner:we}}catch(we){j={kind:"failed",error:`Could not reach the hermretro profile (${String(we?.message??we)})`}}let te=await Pp(d);!j&&!te&&p&&p!==ke&&(j={kind:"failed",error:`Could not rea\
ch the ${p} profile, where hermretro is installed`}),j??=await Gl({install:te,studio:X,busy:o(()=>rn(X),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Se(e,_r,{result:"updated",restart:!1,at:Date.now(),
from:u}),"loadedNow")})}finally{S.current=!1,Yt(!1)}(j.kind!=="reloaded"||!j.pageRefreshed)&&Se(e,_r,null),j.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):j.kind==="fa\
iled"?b({phase:"partial",step:0,error:j.error,reloadOnly:!0}):b({phase:j.kind==="reloaded"&&j.pageRefreshed?"done":"restart",step:2,restartFor:j.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries(
{queryKey:[q]})},"reload"),se=O&&["idle","failed"].includes(g.phase)&&Array.isArray(F.data)&&(F.dataUpdatedAt??0)>v.current.after&&!H("reload");I(()=>{A||(v.current={tried:!1,after:-1})},[A]),I(()=>{se&&
!v.current.tried&&!S.current&&(v.current={...v.current,tried:!0},re())},[se,oe]),I(()=>{g.queued&&g.phase==="idle"&&!$&&!S.current&&Y(g.queued)},[g.queued,g.phase,$]);let ne=g.phase,Ne=o(()=>b(j=>j.phase===
"done"?{phase:"idle",step:0}:j),"finished");return{visible:ne!=="idle"||P,ready:P,card:P&&ne==="idle"&&!g.queued&&!y&&!B,checked:!!M,linked:!!d?.linked,phase:ne,step:g.step,blocked:g.queued&&$&&!s?gB(
W,r):$,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:_,notes:k,installedNotes:g.from?_u(K,g.from,u):K.filter(j=>j.version===u),restartAdvice:Du[g.
restartFor]??Du.hermes,open:y,setOpen:o(j=>{x(j),j||Ne()},"setOpen"),start:o(()=>{Y()},"start"),finish:o(()=>{g.reloadOnly?re():Y()},"finish"),agree:o(()=>{Y(g.review?.retry??{})},"agree"),cancel:o(()=>{
b({phase:"idle",step:0}),x(!1)},"cancel"),later:J,whatsNew:o(()=>{e.os?.openExternal?.(as.releases)},"whatsNew"),openPlugins:o(()=>D.navigate(Co),"openPlugins")}}o(M1,"usePluginUpdate");function Ou(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?cf():null}}o(Ou,"pageVisit");function P1({ctx:e}){let[t,n]=C({fast:!0,pollDoctor:!1}),
r=Dp(),s=Xm({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(bi.Provider,{value:s.backend==="ok",children:a(ma.Provider,{value:s.canOpenPlayer,children:a(bB,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(P1,"StudioPage");function bB({ctx:e,backendState:t,setPolling:n,flow:r}){let s=_e(),[i,l]=ki(e),[c,d]=C(()=>{let ve=He(e,"page","build");return Ou(Kv(ve)?ve:"build",0)}),p=c.page,{backend:u,
canOpenPlayer:h,doctor:m,gateway:g,isCurrentGateway:b,status:y,statusKey:x}=t,E=y.isFetching||m.isFetching,w=u==="ok",A=Si({backend:u,doctor:m,memory:i,status:y}),S=ct(),v=w?y.data.via_profile??null:null,
N=w?!v&&!!y.data.profile?.is_studio:null;le(()=>{N!==null&&Um(S,N)},[S,N]);let M=G(null);(M.current===null||y.data&&!y.isFetching)&&(M.current=Av(y.data));let R=Nv(M.current),K=R.find(ve=>ve.id===p)??
R[0],k=K.id,_=ae(()=>k===p?c:Ou(k,c.visit+1),[k,p,c]);le(()=>{w&&_!==c&&d(ve=>ve===c?_:ve)},[w,_,c]);let{buildSelection:P,buildPending:T,buildPlayer:B,visit:O}=_,F=Ke(ve=>{d(tt=>tt.page==="build"&&tt.
visit===O?ve(tt):tt)},[O]),U=Ke(ve=>{F(tt=>tt.buildSelection===ve?tt:{...tt,buildSelection:ve})},[F]),W=o(ve=>{F(tt=>({...tt,buildPending:ve(tt.buildPending)}))},"changeBuildPending"),H=!!y.data?.hardware_enabled,
$=w&&(!!m.data||m.isError),oe=r.state!=="ready"&&!r.reconciling,J=A.find(ve=>ve.id==="toolchain"),Y=w&&J?.state==="todo",re=r.state==="ready"&&w,se=Bp({ctx:e,enabled:re,polling:re&&Y}),ne=M1({ctx:e,installing:se.
starting||se.busy,installError:se.updateBlock,confirmInstallIdle:se.confirmIdle,maintain:r.request,running:re,status:y}),Ne=ro(w?pt:null);A1({doctor:m,install:se,setPolling:n,studioActive:re,toolchainStep:J});
let j=o((ve,tt=null)=>{if(!R.some(sr=>sr.id===ve))return;let Rs=o(()=>{d(sr=>ve===sr.page&&tt===null?sr:Ou(ve,sr.visit+1,tt)),Se(e,"page",ve)},"visitPage");B&&(ve!==p||tt!==null)?B.leave(Rs):Rs()},"go"),
X=G(j);X.current=j,I(()=>Zm((ve,tt)=>X.current(ve,tt)),[]),I(()=>{r.state==="arrival"&&X.current("build","new")},[r.state]);let te=o(()=>S1(s,y,b),"refresh"),we=o(()=>{l({hardwareWanted:!0}),D.navigate(
No)},"setUpDevice"),xe=h1({backend:u,canOpenPlayer:h,status:y,page:k,buildPlayer:B}),{pageLive:De,frameRef:Ye,readMetadata:be,retainingBuild:Re,actionsReady:fe,canUseBackend:Ee,canHandoff:$e,canMovePlayer:et}=xe,
[Ue,Te]=C(!1),ee=String(Z(da).id),me=Dc(e),Me=Rp({canUseBackend:Ee,ready:fe,scope:xe.metadataScope,onSignedIn:te}),he=Op(e,Gp,ha(y.data?.doctorTarget?.route??null,h)),ie=w1({...xe,canOpenPlayer:h,ctx:e,
gated:oe,go:j,isCurrentGateway:b,optionsOpen:Ue,page:k,running:w}),ze=Re||!w&&ie.playerVisible,Ge={ambientStudio:!!N,ctx:e,page:k,go:j,refresh:te,refreshing:E,backend:u,doctor:m,gateway:g,status:y,viaProfile:v,
install:se,pluginUpdate:ne,hardwareOn:H,setUpDevice:we,buildSelection:P,buildPending:T,buildPlayer:B,retainingBuild:Re,changeBuildPending:W,selectBuild:U,games:ie.shelf,gameList:ie.gameList,libraryError:ie.
libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[q,"games"]})},"gamesChanged"),play:ie.play,player:{game:ie.game,gameError:ie.gameError,query:ie.player,focused:ie.bridge.focused,rebuilt:ie.
rebuilt,capturesOpen:ie.capturesOpen,ask:ie.ask,fullScreen:o(()=>{ie.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>ie.setDismissed(ie.currentBuild),"later"),reload:o(
()=>ie.setEmu(ve=>({id:ie.game.id,reload:ve.reload+1})),"reload"),refresh:o(()=>{te(),ie.setEmu(ve=>({id:ve.id,reload:ve.reload+1}))},"refresh"),toggleCaptures:o(()=>ie.setCapturesOpen(ve=>!ve),"toggl\
eCaptures")}},Le=!oe&&(w||ze),ln=w?null:a(Yv,{backend:u,gateway:g,onRefresh:te,refreshing:E,status:y},"off"),Ve=Le?a(Rr.Provider,{value:{key:xe.playerTarget,actionsReady:fe,canUseBackend:Ee},children:a(
u1,{page:K,shell:Ge},k)},"page"):oe?a(Ip,{flow:r},"first-run"):ln,Ft=oe?"cs-fr-pad":Le?K.pad??null:null,cn=w&&$&&!oe?A.find(ve=>!ve.hardware&&!ve.complete):null,or=Le&&K.OverPlayer?a(K.OverPlayer,{shell:Ge},
"over"):null,Bn=ie.showPlayerStage||ie.frameKey?De?a(Br,{ctx:e,frameKey:ie.frameKey,frameRef:Ye,game:ie.game,gameError:ie.gameError,onLoad:ie.onFrameLoad,player:ie.player,ready:ie.bridge.frame.ready,stageRef:ie.
stageRef,visible:ie.playerVisible,over:or},"player"):ie.onEmulator?a(ds,{onBring:o(()=>jt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Wu,{className:"h-full",style:{
height:"100%"},children:f("div",{className:"cs-page","data-page":k,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`\
url("${Gv.hermes}")`,"--cs-cart":Ne?`url("${Ne.cart}")`:void 0},children:[a(fc,{},"style"),!oe&&a(E1,{update:ne},"update-card"),!oe&&a(K1,{update:ne},"update-dialog"),a(v1,{reset:me},"reset-run"),oe?null:
a(Hv,{nav:{page:k,playing:!!(Bn&&ie.game&&ie.player.data?.url)},onGo:o(ve=>{Te(!1),j(ve)},"onGo"),onRefresh:te,options:{open:Ue,toggle:o(()=>Te(ve=>!ve),"toggle")},pages:R,update:ne,viaProfile:v},"nav"),
f("div",{className:["cs-pad",Ft,!oe&&Ue?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(zv,{ctx:e},"background"),!oe&&Ue?a(p1,{ctx:e,onClose:o(()=>Te(!1),"onClose"),studio:{games:ie.gameList,
read:be,ready:fe,scope:xe.metadataScope,status:y.data,statusKey:x,steps:A,updateSetup:l,deviceSoftware:he,reset:me}},ee):null,cn?a(Mp,{step:cn,profile:y.data?.profile,signIn:Me},"repair"):null,Ve,oe?null:
Bn,!oe&&Ft&&$e&&ie.selected&&K.BelowPlayer?a(K.BelowPlayer,{shell:Ge,canMovePlayer:et},"side"):null,!oe&&ze?ln:null,Ft?null:a(Hg,{ctx:e},"foot")]},"pad")]})})}o(bB,"StudioContents");var Coe={id:q,name:"hermretro",register(e){Jm(e),Cv(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(Dv,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Uu,data:{
path:Ko},render:o(()=>a(P1,{ctx:e}),"render")},{id:"nav",area:$u,order:60,data:{codicon:"game",label:"HermRetro",path:Ko}},{id:"open",area:ju,data:{id:`${q}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>D.navigate(Ko),"run")}}])}};export{Coe as default};
