/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 8208ad799edd7259a28cffe0da5a03ad075914eb8a434fc2c61918554d7741bf
 * body: sha256 aa94b9ca0a2e5ff195101efb79c38bbe466bbf97d0991ea817e6d39ac1727a86
 */
var P1=Object.defineProperty;var o=(e,t)=>P1(e,"name",{value:t,configurable:!0});import{atom as me,Button as z,Codicon as j,CopyButton as No,Dialog as xt,DialogContent as yt,DialogFooter as _t,DialogHeader as ct,DialogTitle as dt,host as O,Input as Xi,ListRow as Gu,MessageTextContent as Is,
PALETTE_AREA as Fu,randomUuid as Yr,ROUTES_AREA as Lu,SandboxedFrame as ju,ScrollArea as zu,SegmentedControl as Uu,SIDEBAR_NAV_AREA as Wu,Tip as wt,useQuery as ye,useQueryClient as De,useTheme as qu,useValue as ee}from"@hermes/plugin-sdk";
import{createContext as It,createElement as vB,memo as pr,useCallback as Ce,useContext as Fe,useEffect as D,useId as Zi,useLayoutEffect as ae,useMemo as le,useRef as L,useState as N,useSyncExternalStore as $u}from"react";
import{Fragment as At,jsx as a,jsxs as m}from"react/jsx-runtime";function T1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(T1,"createEv\
ents");var Ds=T1(),Bo=o((e,t)=>Ds.on(e,t),"on"),On=o((e,t)=>Ds.emit(e,t),"emit");function fn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(fn,"createRegistration");var q="hermretro",Ro="/hermretro",kt="demo",ea={id:kt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ee="hermretro",Hu=`hermes plugins enable ${q}`,Mo=`/settings?tab=plugins&agent=${q}&profi\
le=${Ee}`,ta="/settings?tab=providers",Po=`/capabilities?tab=plugins&plugin=${q}`,he="HermRetro";var de=Object.freeze({asset:`plugin.${q}.asset`,asset_info:`plugin.${q}.asset_info`,asset_restore:`plugin.${q}.asset_restore`,assets:`plugin.${q}.assets`,benchmark:`plugin.${q}.benchmark`,benchmark_batch_delete:`\
plugin.${q}.benchmark_batch_delete`,benchmark_compare:`plugin.${q}.benchmark_compare`,benchmark_cover:`plugin.${q}.benchmark_cover`,benchmark_export:`plugin.${q}.benchmark_export`,benchmark_keep:`plug\
in.${q}.benchmark_keep`,benchmark_lineup_delete:`plugin.${q}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${q}.benchmark_lineup_save`,benchmark_play:`plugin.${q}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${q}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${q}.benchmark_prompt_save`,benchmark_rate:`plugin.${q}.benchmark_rate`,benchmark_run:`plugin.${q}.benchmark_run`,benchmark_run_start:`\
plugin.${q}.benchmark_run_start`,benchmark_run_stop:`plugin.${q}.benchmark_run_stop`,benchmark_runs:`plugin.${q}.benchmark_runs`,benchmark_setup_save:`plugin.${q}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${q}.benchmark_timeline`,benchmark_transcript:`plugin.${q}.benchmark_transcript`,build:`plugin.${q}.build`,build_restore:`plugin.${q}.build_restore`,builds:`plugin.${q}.builds`,capture_image:`p\
lugin.${q}.capture_image`,captures:`plugin.${q}.captures`,device_install:`plugin.${q}.device_install`,doctor:`plugin.${q}.doctor`,first_run:`plugin.${q}.first_run`,game_build_status:`plugin.${q}.game_\
build_status`,game_delete:`plugin.${q}.game_delete`,game_go_back:`plugin.${q}.game_go_back`,game_image:`plugin.${q}.game_image`,game_inspect:`plugin.${q}.game_inspect`,game_install:`plugin.${q}.game_i\
nstall`,game_jobs:`plugin.${q}.game_jobs`,game_share:`plugin.${q}.game_share`,game_share_setup:`plugin.${q}.game_share_setup`,game_thumb:`plugin.${q}.game_thumb`,game_update:`plugin.${q}.game_update`,
game_updates:`plugin.${q}.game_updates`,games:`plugin.${q}.games`,install:`plugin.${q}.install`,page_art:`plugin.${q}.page_art`,player:`plugin.${q}.player`,plugin_setting:`plugin.${q}.plugin_setting`,
presentations:`plugin.${q}.presentations`,releases:`plugin.${q}.releases`,remove_tools:`plugin.${q}.remove_tools`,reset:`plugin.${q}.reset`,reset_plan:`plugin.${q}.reset_plan`,skins_folder:`plugin.${q}\
.skins_folder`,status:`plugin.${q}.status`,studio_claude_sign_in:`plugin.${q}.studio_claude_sign_in`,studio_profile:`plugin.${q}.studio_profile`}),Yu=de.asset,Qu=de.asset_info,Vu=de.asset_restore,Ju=de.
assets,Xu=de.benchmark,Zu=de.benchmark_batch_delete,em=de.benchmark_compare,tm=de.benchmark_cover,nm=de.benchmark_export,rm=de.benchmark_keep,om=de.benchmark_lineup_delete,sm=de.benchmark_lineup_save,
im=de.benchmark_play,am=de.benchmark_prompt_delete,lm=de.benchmark_prompt_save,cm=de.benchmark_rate,dm=de.benchmark_run,na=de.benchmark_run_start,pm=de.benchmark_run_stop,um=de.benchmark_runs,mm=de.benchmark_setup_save,
fm=de.benchmark_timeline,$c=de.benchmark_transcript,hm=de.build,gm=de.build_restore,bm=de.builds,xm=de.capture_image,ym=de.captures,wm=de.device_install,Os=de.doctor,Gn=de.first_run,vm=de.game_build_status,
Gs=de.game_delete,Am=de.game_go_back,km=de.game_image,Sm=de.game_inspect,Em=de.game_install,Km=de.game_jobs,Fs=de.game_share,Qr=de.game_share_setup,Cm=de.game_thumb,Hc=de.game_update,Nm=de.game_updates,
Bm=de.games,Fn=de.install,Rm=de.page_art,Ln=de.player,Mm=de.plugin_setting,ra=de.presentations,Pm=de.releases,Ls=de.remove_tools,Tm=de.reset,Yc=de.reset_plan,_m=de.skins_folder,St=de.status,Im=de.studio_claude_sign_in,
oa=de.studio_profile;var _1=fn(),Vr,I1=0,sa,Dt=me(0),ia=me(0),To=new Map,jn=new Map;function Dm(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Dm,"newDiscovery");function _o(){try{
return O.state.profile?.get?.()??null}catch{return null}}o(_o,"activeProfile");var ur=o(()=>O.activeConnectionId?.()??O.state.connectionId?.get()??null,"ambientConnection");function Oe(){let e=ur(),t=_o();
if(Vr?.connectionId!==e||Vr?.profile!==t){let n=Vr,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?To.set(n.key,s):To.delete(n.key)}Vr=
{connectionId:e,profile:t,key:r,id:++I1,stamp:Symbol(),discovery:Dm(To.get(r))},n&&sa?.(n)}return Vr}o(Oe,"routingVisit");var ca={get:Oe,listen(e){let t=O.state.connectionId?.listen?.(e),n=O.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Om(e,t){sa=t;let n=_1(e,()=>{let r=Vr;Vr=void 0,sa=void 0,To.clear();for(let{pending:s}of jn.values())for(let i of s)i();jn.clear(),r&&t(r)});n.add(O.state.
connectionId?.listen?.(Oe)),n.add(O.state.profile?.listen?.(Oe))}o(Om,"watchRouting");var pt=o(()=>Oe().discovery,"currentRouting");function Gm({owner:e=Oe(),rescan:t=!1}={}){if(e!==Oe())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Dm(null,t?0:r,n),sa?.(e),e.discovery}o(Gm,"forgetRoute");var Qc=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),aa=o((e,t)=>Qc(t?.connectionId??
e.connectionId,Ye(t)??e.profile),"targetRouteKey"),la=o((e,t)=>(jn.get(e)?.deletedAt??0)>t,"deletedAfter"),gn=o((e,t,n=0)=>!la(aa(e,t),n),"routeStillPresent");async function Vc(e,t,n={},r,s=Dt.get()){
let i=aa(e,t),l=o(()=>!la(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=jn.get(i)??{deletedAt:0,pending:new Set};jn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h=t?O.requestProfile(t,St,n,r):O.request(St,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&jn.get(i)===c&&jn.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(Vc,"readRouteStatus");function Fm(e,t){let n=Oe(),r=Qc(t?.connectionId??e.connectionId,Ye(t)??Ee),s=jn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=Dt.
get()+1,jn.set(r,s);let i=o((c,d)=>c?.route&&Qc(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of To)i(d)&&To.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();Dt.set(s.deletedAt)}o(Fm,"forgetDeletedStudio");var hn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Lm(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,ia.set(ia.get()+1))}o(Lm,"setAmbientStudio");function ut(){
let{selection:e,ambientStudio:t}=pt();return e?.profile===Ee?e:t||_o()===Ee?{route:null,profile:null}:null}o(ut,"studioTarget");var jm=3e4;function Ye(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(Ye,"routeProfile");async function D1(e,t){if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function")return[];let n=await O.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(Ye(s)===Ee)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(D1,"profileRoutes");async function*zm(e,t,n){let r=Dt.get(),s=new Set;
for(;t();){let i=Dt.get(),l=await D1(e,t),c=n?l.filter(d=>Ye(d)===Ee):l.filter(d=>(d?.profile??Ye(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=aa(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await Vc(e,d,{},void 0,r),f=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&f&&(yield{data:u,route:d,profile:Ye(
d),stillPresent:h,revision:r})}catch{}if(n&&!la(p,r))return}}if(!c.some(d=>la(aa(e,d),i)))return}}o(zm,"probeRoutes");async function Jc(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=Jc(e),"resume")}}o(Jc,"nextCandidate");function Um(e,t){return Jc(zm(e,t,!1))}o(Um,"findRoute");function Wm(e,t){return Jc(zm(e,t,!0))}o(Wm,"readStudioRoute");var ua=It(()=>!0);function pe(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(pe,"describeRequestError");var qm=me(
null);function Hm(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:_o(),connectionId:ur()}}o(Hm,"backendTarget");async function Xc(e,t,n,r,s=null,i=null){let l=Hm(
s,i);return t===St?{...await Vc(e,s,n,r),profile:i,target:l}:{data:s?await O.requestProfile(s,t,n,r):await O.request(t,n,r),profile:i,target:l}}o(Xc,"requestBackend");function Ot(e,t={},n){let r=Oe(),
s=r.discovery;return Ym(r,s,()=>pt()===s,e,t,n)}o(Ot,"callBackend");function $m(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o($m,"keepFallbackProbe");async function O1(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<jm)return;t.scannedAt=Date.now(),$m(t,Um(e,()=>pt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
$m(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(O1,"discoverFallback");async function Ym(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Ee)try{return await Xc(e,r,s,i,l.route,l.profile)}catch(d){if(!pe(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Xc(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===St&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!pe(d).notLoaded||!n()||!t.selection?.route&&(await O1(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await Xc(e,r,s,i,p.route,p.profile)}catch(u){throw pe(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Ym,"callDiscoveredBackend");async function G1(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Ym(e,t,n,St,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ee){
let p=t.adoption??={first:Wm(e,()=>pt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Ee&&(t.scan=null,t.selection={route:u.route,profile:Ee}),t.selection.route===u.route))return{data:{...u.data,via_profile:Ee,doctorTarget:Hm(u.
route,Ee)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(G1,"fetchStatus");var bn=[q,"status"],
Jr=[q,"doctor"],F1=fn(),da;function Zc(e,t){return!t?.doctorTarget||gn(e,t.doctorTarget.route,t.routeRevision)}o(Zc,"statusTargetPresent");function ed(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(ed,"statusMatchesSelectio\
n");function Qm(e){Om(e,n=>{da?.cancelQueries({queryKey:bn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),F1(e,()=>{da=void 0}).add(Dt.listen(()=>{da?.invalidateQueries(
{queryKey:bn,predicate:o(({queryKey:n,state:r})=>!Zc({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Qm,"startBackend");function pa({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(pa,"cancelQuery");async function L1(e,t,n){let r=Oe();if(r.profile!==t||r.connectionId!==n)return pa(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>pt()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await G1(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(L1,"fetchStatusForQuery");async function js(e,t,n){
if(!t())return pa(e),null;try{let r=await n();return t()?r:null}finally{t()||pa(e)}}o(js,"fetchWhileCurrent");async function j1(e,t){if(e?.route)return O.requestProfile(e.route,Os,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return js(t,()=>e.profile===_o()&&e.connectionId===ur(),()=>O.request(Os,{},6e4))}o(j1,"fetchDoctor");function td(e,t=_o()){let n=e?.doctorTarget;return{queryKey:[
...Jr,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>j1(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(td,"doctorQueryOptions");function z1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:bn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(z1,"lastStatu\
s");function Vm({fast:e,pollDoctor:t,enabled:n=!0}){let r=De();D(()=>{da=r},[r]);let s=ee(O.state.gateway);ee(O.state.connectionId??qm),ee(O.state.profile??qm),ee(Dt);let i=Oe(),{connectionId:l,profile:c}=i,
d=ee(O.state.focusedSessionId),p=s==="open",u=o(()=>i===Oe(),"isCurrentGateway"),h=[...bn,d??null,c,l],f=ye({queryKey:h,queryFn:o(A=>L1(A,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,
placeholderData:o(()=>z1(r,c,l),"placeholderData"),retry:!1}),b=f.data,g=!!b?.ok,y=b?.doctorTarget,x=o(()=>u()&&n&&p&&g&&!f.isError&&Zc(i,b)&&(!y||ed(i,y)&&(b.routeVisit===i.stamp||!!y.route)),"canOpe\
nPlayer"),S=!!(y&&Zc(i,b)&&(y.route||y.connectionId===l&&y.profile===c)),w=ye({...td(f.data,c),enabled:n&&p&&g&&!f.isError&&S,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),K="\
checking";return p?f.isError?K=pe(f.error).notLoaded?"unavailable":"failed":f.data&&!f.data.ok?K="error":g&&(K="ok"):K="offline",{backend:K,canOpenPlayer:x,connected:p,doctor:w,gateway:s,isCurrentGateway:u,
status:f,statusKey:h}}o(Vm,"useBackend");async function mt(e,t={},n){let r=pt().selection?.route;return r?O.requestProfile(r,e,t,n):O.request(e,t,n)}o(mt,"callStudio");function ma(e,t){let n=Oe();return r=>n!==
Oe()||!t()?(pa(r),null):mt(Ln,{id:e},3e4)}o(ma,"studioPlayerRequest");async function nd(e=mt,{catalog:t=!1}={}){let n=await e(Bm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(nd,"readGamesShelf");async function Pe(e,t={},n,r){let s=ut();if(!s)throw new hn;return s.route?r?O.requestProfile(s.route,
e,t,n,r):O.requestProfile(s.route,e,t,n):O.request(e,t,n)}o(Pe,"callStudioOnly");function $e(e,t){let{message:n,notLoaded:r}=pe(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o($e,"studioError");function He(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(He,"stored");function Ke(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Ke,"remember");var zs=null;function Jm(e){return zs=e,()=>{zs===e&&(zs=null)}}o(Jm,"lendGo");async function od(e,t){try{return await O.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(od,"insertText");
async function U1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await od(t,n))return!0}return!1}o(U1,"insertWhenMount\
ed");function fa(e,t){return{target:{profile:e?Ee:null,chatRoute:e},canUseBackend:t}}o(fa,"studioChat");var rd=o(()=>O.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function sd(e,t,{
fresh:n=!1,target:r=ut(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);O.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await od(null,t)){rd();return}if(!s())return;
let c=O.state.focusedSessionId.get();if(c&&await od(c,t)){rd();return}}if(!s())return;if(typeof O.newChat=="function")try{if(await(i?O.newChat(r.chatRoute??i):O.newChat()),await U1(e,"new",t,s)){rd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);O.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(sd,"sendPromptToChat");var Et=o(e=>!!e&&e.id!==kt&&e.source!==!0,"chatless");function xn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
kt)return n?sd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Et(t)){if(n&&On("games.chatPromptRequested",{game:t,prompt:n}),zs){zs("build",t.id);return}Ke(e,"page","build")&&Ke(e,"buildSelected",t.id),O.
navigate(Ro)}}}o(xn,"openGameChat");var Xm=5e3,Zm="modelCatalogs",W1=4,id=new Map,ad=null,Us=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),ha=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),ld=o((e,t)=>ha(e).find(n=>n?.slug===
t.slug),"rowOf");function ef(e){ad=e??null,id.clear()}o(ef,"keepCatalogs");function tf(){let e=He(ad,Zm);return Array.isArray(e)?e.filter(Array.isArray):[]}o(tf,"saved");var nf=o(e=>id.get(e)??{providers:tf().
find(([t])=>t===e)?.[1]},"settledOn");function rf(e,t){let n=Us(e),r=Us(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(rf,"keepListed");function q1(e,t){let n=nf(e),r=ha(t).map(s=>s.total_models>Us(s).length?rf(ld(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));id.set(e,{providers:r}),Ke(ad,Zm,[...tf().filter(([s])=>s!==e).slice(1-W1),[e,r]])}o(q1,"settle");var $1=o((e,t)=>ha(
t).length?{...t,providers:t.providers.map(n=>rf(ld(e,n),n))}:t,"keepModels"),H1=o((e,t)=>ha(t).some(n=>Us(ld(e,n)).some(r=>!Us(n).includes(r))),"leavesOut");function ga(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:nf(l),since:null},u=await r(),h=p.since!==null,f=h&&c-p.
since<Xm;return h&&!f&&!H1(p.first,u)?(s?.promise===i&&q1(l,u),{answer:u,source:l,since:null}):{answer:$1(p.answer,u),source:l,since:f?p.since:Date.now(),first:f?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Xm:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(ga,"catalogRead");var jt=me(null),ba=new Set,Ws=new Map;function xa(e,t=()=>{}){let n=[...ba].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(xa,"afterSaves");var zt=o((e,t=()=>{})=>{if(jt.get()!==e&&!Ws.has(e)){let n=o(s=>()=>{Ws.delete(e),s()},
"settled"),r=xa(n(()=>jt.set(e)),n(t));r&&Ws.set(e,r)}},"claimLive"),yn=o(e=>{Ws.get(e)?.(),Ws.delete(e),jt.get()===e&&jt.set(null)},"releaseLive"),Io=o((e,t)=>jt.get()===e?xa(t):t(),"leaveLive");var Do=me({});function of({gameId:e,...t}){Do.set({...Do.get(),[e]:t})}o(of,"notePresented");function sf(e=null,t=void 0){let n=me(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Pe(
ra,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(pe(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Do.get(),since:n,
capture:s,startedChat:e}}o(sf,"selectionState");async function cd(e,t){let n=sf(e,t);return await n.capture(),n}o(cd,"playerSelection");function af(){let e=me(sf()),t=me(null),n=null,r=o(i=>Io(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?cd():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(af,"createBuildPlayerVisit");var lf=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var cf=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var df=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var pf=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var dd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},X="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",je="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var uf="96px",mf=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${uf}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${uf}) +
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
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${X};justify-content:center;width:100px}.cs-b-shelf-more:h\
over,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;function ya(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(ya,"backgroundOf");var Y1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,Q1=/^#[0-9a-f]{6}$/i;var mr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),qs=o(e=>typeof e=="string"&&e.length<=4e6&&Y1.test(e)?e:"","cleanImage"),ff=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&Q1.test(t)):null,"cleanColors");function hf(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[mr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:mr(
n,600)]))}o(hf,"cleanMetadata");function V1(e,t){let n=ff(e?.colors),r=ff(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:mr(e?.id,200),name:mr(e?.name,120),role:mr(e?.role,40),
metadata:hf(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:qs(e?.image)}}o(V1,"cleanMark");var pd=o(e=>Array.isArray(e)?e.slice(0,20).map(V1).filter(t=>t.id):[],"cleanMarks");function gf(e){
return{target:{name:mr(e?.target?.name,120),role:mr(e?.target?.role,40),metadata:hf(e?.target?.metadata)},note:mr(e?.note,2e3),image:qs(e?.image)}}o(gf,"cleanNote");var bf={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},xf={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},yf=o(e=>Object.hasOwn(xf,e)?xf[e]:e.length===1?e.toUpperCase():e,"cap"),J1=new Set(["shift","control","alt","meta","tab","escape"]);function ud(e){
let t=new Map;for(let[r,s]of Object.entries(bf)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!J1.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(bf).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(yf(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(ud,"bindingsFor");var wf=ud(),$s=wf.buttons;function vf(e,t=wf){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?yf(n):null}
o(vf,"gameKey");var ot=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Kt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),k2=Object.freeze(["full","screen","device"]),S2=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Xr=160,Oo=144,Af=850/1440,kf=.621177;var Z1="input, textarea, select, [contenteditable]",eA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",tA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Sf=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),nA=2500;function rA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:ya(e.parentElement,getComputedStyle).css,ink:t.color}}o(rA,"appColours");function oA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(oA,"themeCss");function md(e,t){let n=e.target;return!vf(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(Z1)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(eA):!e.key.startsWith("Arrow")||!n?.closest?.(tA)}o(md,"forwardsGameKey");function fr({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=N(!1),[
d,p]=N(Sf),[u,h]=N([]),f=L(new Map),b=L(0),g=L({}),y=L(),x=L(!s),S=L(!1),w=L(new Map);g.current={frameKey:i,onAnnotate:r,visible:n};let K=Ce(B=>{try{t.current?.contentWindow?.postMessage(B,"*")}catch{}},
[]),A=Ce((B,G={})=>K({cs:"cmd",...G,type:B}),[]),v=Ce(()=>A(g.current.visible?ot.RELEASE:ot.HOLD),[]),C=L(""),M=Ce(B=>{let G=t.current?oA(rA(t.current)):"";G&&!(B&&G===C.current)&&(C.current=G,A(ot.THEME,
{css:G}))},[]),R=Ce(()=>{for(let{key:B,code:G}of w.current.values())A(ot.KEY,{key:B,code:G,down:!1});w.current.clear()},[]),E=Ce(()=>{y.current=void 0,p(Sf),h([]),w.current.clear(),S.current=!1;for(let B of f.
current.values())B();f.current.clear()},[]);D(E,[i,E]),D(()=>{if(!s)return;let B=o(G=>{x.current=!!(s.current&&G.target&&s.current.contains(G.target)),x.current||R()},"arm");return window.addEventListener(
"pointerdown",B,!0),window.addEventListener("focusin",B,!0),()=>{window.removeEventListener("pointerdown",B,!0),window.removeEventListener("focusin",B,!0)}},[]);let k=Ce((B,G,F=nA)=>new Promise(U=>{let W=++b.
current;f.current.set(W,(H=G)=>U(H)),A(B,{id:W}),e.setTimeout(()=>{f.current.has(W)&&(f.current.delete(W),U(G))},F)}),[]);D(()=>{let B=o((U,W)=>{let H=f.current.get(U);H&&(f.current.delete(U),H(W))},"\
answer"),G={[Kt.LISTENING]:U=>{E(),S.current=U.saves===!0,v(),M(!1)},[Kt.FOCUS]:U=>c(!!U.value),[Kt.SNAP]:U=>B(U.id,qs(U.url)),[Kt.STATE]:U=>{M(!1),y.current=ud(U.controls),p({key:g.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!U.paused,muted:!!U.muted,annotating:!!U.annotating,recording:!!U.recording})},[Kt.MARKS]:U=>h(pd(U.marks)),[Kt.TAKEN]:U=>B(U.id,{image:qs(U.image),marks:pd(U.marks)}),
[Kt.FLUSHED]:U=>B(U.id,U.kept===!0),[Kt.NOTE]:U=>{g.current.onAnnotate?.(gf(U))},[Kt.LOG]:U=>U.level==="error"&&console.warn("[Chromatic player]",String(U.text??"").slice(0,500))},F=o(U=>{let W=t.current,
H=U.data;W&&U.source===W.contentWindow&&H&&typeof H=="object"&&G[H.cs]?.(H)},"onMessage");return window.addEventListener("message",F),()=>window.removeEventListener("message",F)},[]),D(()=>{if(!n)return;
let B=o(G=>{let F=G.type==="keydown",U=G.code||G.key,W=w.current.get(U);if(!F&&W){w.current.delete(U),A(ot.KEY,{...W,down:!1});return}!t.current||!x.current||!md(G,y.current)||(G.preventDefault(),G.repeat||
(F&&w.current.set(U,{key:G.key,code:G.code}),A(ot.KEY,{key:G.key,code:G.code,down:F})))},"forward");return window.addEventListener("keydown",B),window.addEventListener("keyup",B),window.addEventListener(
"blur",R),()=>{window.removeEventListener("keydown",B),window.removeEventListener("keyup",B),window.removeEventListener("blur",R),R()}},[n]),D(()=>{if(typeof MutationObserver!="function")return;let B=new MutationObserver(
()=>M(!0));return B.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>B.disconnect()},[]),D(v,[n,i]),D(()=>{let B=o(()=>S.current?
{kept:k(ot.FLUSH,!1),resume:o(()=>A(ot.RESUME),"resume")}:null,"save");return ba.add(B),()=>ba.delete(B)},[]);let _=Ce(B=>A(ot.PRESS,{action:B}),[]),T=Ce(()=>k(ot.SNAP,""),[]),P=Ce(()=>k(ot.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:_},marks:u,snap:T,send:A,press:_,takeMarks:P}}o(fr,"usePlayerBridge");function sA(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(sA,"createSlots");var fd=sA();
function hr({name:e,props:t={},slots:n=fd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(hr,"Slot");var Go=[],hd=new Set,Ef=o(()=>{for(let e of hd)e()},"changed");function gd(){return Go.length?Go[Go.length-1].id:null}o(gd,"wantedBackground");function Kf(e){return hd.add(e),()=>hd.delete(e)}o(Kf,"on\
BackgroundChange");function Fo({id:e}){return ae(()=>{let t={id:e};return Go.push(t),Ef(),()=>{Go.splice(Go.indexOf(t),1),Ef()}},[e]),null}o(Fo,"Background");var Cf="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Ue({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Cf,pathLength:100}),a("path",{className:"run",d:Cf,pathLength:100})]}),a("span",{children:e})]})}
o(Ue,"Working");var Ut=It(null),Ad=It(!1),zn=new Map,wn=new Map,va=new Set,gr=new Set,yd=me(0),Nf=200,bd=32*1024*1024,iA=15e3,Hs={state:"loading"},Bf={state:"none"},wa=0,xd=0,wd=!1,Rf=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),vd=o(e=>zn.get(e)??wn.get(e),"findAsset"),Mf=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>iA,"expired");function kd(e){let t=wn.get(e);t&&(wa-=t.bytes,wn.delete(e),va.delete(e))}o(kd,"dropCac\
hedAsset");function aA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=wn.size<Nf&&wa+r<=bd;if(!(r>bd||!e.listeners.size&&!s))for(e.bytes=r,wn.set(e.
key,e),e.listeners.size||va.add(e.key),wa+=r;wn.size>Nf||wa>bd;)kd(va.values().next().value??wn.keys().next().value)}o(aA,"keepCachedAsset");async function lA(e){let{path:t,version:n,root:r}=e,s=Bf;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Pe(Yu,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(zn.get(e.key)===e&&!(!e.listeners.size&&(zn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),aA(e);for(let i of e.listeners)i(s)}}o(lA,"loadAsset");
function cA(){for(wd=!1;xd<4&&gr.size;){let e=gr.values().next().value;if(gr.delete(e),!e.listeners.size){zn.delete(e.key);continue}xd+=1,lA(e).finally(()=>{xd-=1,Pf()})}}o(cA,"pumpAssets");function Pf(){
!wd&&gr.size&&(wd=!0,queueMicrotask(cA))}o(Pf,"scheduleAssetPump");function Sd(e,t,n,r){let s=Rf(e,t,n),i=vd(s),l=Mf(i);if(i?l?(kd(s),i.result=Hs,i.failedAt=0,gr.add(i)):wn.delete(s)&&(wn.set(s,i),va.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:Hs,failedAt:0},gr.add(i)),zn.set(s,i),i.listeners.add(r),Pf(),l)for(let c of i.listeners)c(i.result);else i.result!==Hs&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||zn.get(s)!==i||(gr.delete(i)||i.result!==Hs)&&zn.delete(s)})}}o(Sd,"subscribeAsset");function Aa(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of wn)n(s)&&kd(r);for(let[r,s]of zn)n(s)&&(zn.delete(r),gr.delete(s));yd.set(yd.get()+1)}o(Aa,"forgetAsset");
function Ed(){return ee(yd)}o(Ed,"usePutBack");function Wt(e,t){let n=Ed(),r=Fe(Ut),s=Fe(Ad),i=e?Rf(e,t,r):null,l=i&&!s?Mf(vd(i)):!1,c=Ce(d=>e&&!s?Sd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return $u(c,()=>i?vd(
i)?.result??Hs:Bf)}o(Wt,"useAsset");function br(e,t){let n=Fe(Ut),r=Wt(e,t),{state:s,asset:i}=r,l=L(null);ae(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(br,"useAssetPreview");var Kd=me(!1);function Ct(){return!!Kd.get()}o(Ct,"isUpdating");function ka(){return!!ee(Kd)}o(ka,"useUpdating");function Jt(e){Kd.set(!!e)}o(Jt,"setUpdating");var Xt="hermretro is updating. You can s\
tart again in a moment.";var xr=o(e=>e.key??e.path,"attachmentKey");function Cd(e,t){let n=new Set(e.map(xr));return[...e,...t.filter(r=>!n.has(xr(r)))]}o(Cd,"mergeAttachments");var Tf=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var Sa=new Set(["openai-codex","openai-api"]),Zr=o((e,t)=>Sa.has(e)&&t?.fast===!0,"hasFastMode"),Ys=o((e,t)=>({model:t.model,provider:t.provider,...e&&!Zr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var Qs="chromatic_present_game",eo="chromatic_rom_build",_f=new Set([eo,"chromatic_web_preview"]),Ea="chromatic_build_report",yr="delegate_task";var Ka=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Bd="async_delegation_complete",dA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var We=o(e=>typeof e=="string"?e:"","text"),Zt=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Un=o((e,t=220)=>{let n=We(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Vs(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Vs,"helperStatus");var Df=o(e=>e.status!=="working","settled");function pA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(pA,"withTail");
function uA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(uA,"activityOf");function Of(e={},t,n=Date.now()){let r=t.payload??{},s=We(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Df(i))return e;let c=t.type==="subagent.complete",d=c?Vs(We(r.status),!0):
"working",p=t.type==="subagent.tool"&&We(r.tool_name)?{name:r.tool_name,text:Un(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Un(r.text)?{text:Un(r.
text)}:null,h=Zt(r.duration_seconds),f={id:s,parentId:We(r.parent_id)||i?.parentId||null,depth:Zt(r.depth)??i?.depth??1,goal:We(r.goal)||i?.goal||"",model:We(r.model)||i?.model||null,delegationId:We(r.
delegation_id)||i?.delegationId||null,childSession:We(r.child_session_id)||i?.childSession||null,taskIndex:Zt(r.task_index)??i?.taskIndex??0,taskCount:Zt(r.task_count)??i?.taskCount??1,status:d,activity:uA(
i?.activity??null,t.type,p,u),tail:p?pA(i?.tail??[],p):i?.tail??[],summary:c&&Un(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},b={...e,[s]:f},g=Object.keys(
b);for(let y of g.slice(0,Math.max(0,g.length-60)))delete b[y];return b}o(Of,"reduceHelpers");function Gf(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=We(s?.subagent_id),l=r[i];
if(!i||l&&Df(l))continue;let c=Vs(We(s.status)),d=Zt(s.started_at),p=We(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:We(s.parent_id)||l?.parentId||null,depth:Zt(s.depth)??l?.depth??1,goal:We(s.goal)||l?.goal||"",model:We(s.model)||l?.model||null,delegationId:We(s.delegation_id)||l?.delegationId||null,childSession:We(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Gf,"rosterHelpers");function If(e,t){return{
index:Zt(e.task_index)??t,status:Vs(We(e.status)||(e.error?"failed":"completed"),!0),summary:Un(e.summary||e.error,400)||null,duration:Zt(e.duration_seconds),subagentId:We(e.subagent_id)||null,model:We(
e.model)||null}}o(If,"outcomeOf");var Nd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Ff(e){if(!e||typeof e!="object")return null;let t=Nd(e.results),n=We(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Un(d,400)):[],s=Nd(e.refused).map(If),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>We(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:Nd(e.units).
map(d=>({delegationId:We(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>Zt(p)!=null):[]})),results:t.map(If)}}o(Ff,"delegationOf");var mA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},fA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,hA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function gA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(gA,"metadataOf");function bA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(hA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Vs(l[2],!0),summary:Un(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Vs(t,!0),summary:Un(
r,400)||null,duration:s?Number(s):null}]:[]}o(bA,"noticeTasks");function Ca(e){return e?.display_kind?e.display_kind===Bd:dA.test(We(e?.text??e?.content))}o(Ca,"isHelperNotice");function Na(e,t=We(e?.
text)||We(e?.content)){let n=gA(e),r=We(e?.display_text)||We(n.display_text),s=fA.exec(r.trim()),i=bA(t),l=Zt(n.task_count)??(i.length||1),d=(Zt(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?mA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:We(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Un(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Na,"helperNotice");function Ba(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Ba,"noticesOf");function Ra(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Ra,"noticedTask");var xA=new Set(["added","changed","removed"]),yA=new Set(["passed","failed","not run","blocked","needs review"]),wA=100,vA=9,AA=160,qt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Lo=o((e,t,n)=>Array.isArray(e)?e.map(r=>qt(r,n)).filter(Boolean).slice(0,t):[],"lines");function Rd(e,t,n=null){let r=qt(e,AA);return r?{reason:r,notVerified:Lo(t,8,300),notCurrent:qt(n,300)}:null}
o(Rd,"normalizeUnfinished");function Md(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(Md,"mergeUnfinished");function Pd(e){if(!e||typeof e!="object")return null;let t=qt(e.title,60),n=qt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:qt(s?.id,vA),text:qt(s?.text,100),result:yA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,wA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:xA.has(s?.kind)?s.kind:"changed",text:qt(s?.text,140),asset:qt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:qt(s?.
check,80),question:qt(s?.question,140),works:qt(s?.works,32),issues:Lo(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:Lo(e.tested,6,100),untested:Lo(e.untested,6,100),
checks:r,difficulty:qt(e.difficulty,240),notes:Lo(e.notes,3,200),suggestions:Lo(e.suggestions,4,60),unfinished:Rd(e.unfinished,e.notVerified)}}o(Pd,"normalizeReport");var Js=o(e=>`${e.id} · ${e.text}`,
"checkLine");function Lf(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Js)],failed:t.filter(r=>r.result==="failed").map(
Js),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Js(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Lf,"reportLines");var jo=o((e,t)=>String(e??"")===Ea?Pd(t):null,"rep\
ortOf");function vn(e){if(e&&typeof e=="object")return e._multimodal?vn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(vn,"toolResultObject");function zf(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(zf,"toolBuildRef");function Uf(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Uf,"jsonValue");function jf(e){let t=Uf(e);return t&&typeof t=="object"?t:null}o(jf,"callArgs");function en(e,t,n){let r=jf(n);if(t==="to\
ol_call"){let s=Uf(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:jf(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(en,"unwrapCalls");function Ma(e){let t=vn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Ma,"toolFailed");function kA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(kA,
"engineError");var SA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],EA=16;function to(e){
if(!e||typeof e!="object")return null;let t={};for(let n of SA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,EA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(to,"stepArgs");function Pa(e,t,n=!0){let r=vn(t),s=n&&e===eo?zf(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(b=>typeof b==
"string"&&b?b:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(b=>typeof b?.file=="string"?b.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Ea&&i.ok===!0?Pd(i.report):null,
u=String(e??"")===Qs&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(b=>c(b?.assetPath)).filter(Boolean),f=String(e??"")===yr?Ff(i):null;return{error:(c(i.error)??kA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?Rd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...f?{helpers:f}:{}}}o(Pa,"stepInfo");function Wn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Wn,"withInfo");var Ta=me(null),Td=o(()=>Ta.get(),"buildShowing"),wr=me({});function Uo(e,t){let n=wr.get();wr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(Uo,"injectBuildDraft");var Be=me({}),_a=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),vr=me(new Set),$t=new Map,Xs=o(e=>$t.has(e),"isBuildSession"),zo=new Map,Wf=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...Ka],Wo=me(null),Ia=o((e,{key:t,id:n,origin:r})=>Wo.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Da=o(()=>Wo.set(null),
"closeHelperPanel"),qf=o(()=>typeof Yr=="function"?Yr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function _d(){let e=ut()?.route;if(!e||
typeof O.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??ur(),Ye(e)??"default"]),n=zo.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>O.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{zo.get(t)===r&&zo.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",pe(s).message)});zo.set(t,r),await r}o(_d,"retainChatRoute");function Oa(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(Oa,"detachedChat");function $f(){for(let n of zo.values())n.then(r=>r?.()).catch(
()=>{});zo.clear(),$t.clear();let e=Be.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=Oa(s);Be.set(n)}}o($f,"releaseBuildChats");async function Ve(e,t={},n){
let r=ut();if(!r)throw new hn;let{route:s}=r;return s?O.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):O.request(e,t,n)}o(Ve,"chatRequest");function Hf(e=[]){let t=new Set(e);for(let[n,r]of $t)t.
has(r)&&$t.delete(n);for(let n of t)Be.get()[n]&&Re(n,r=>({...Oa(r),busy:!1,missing:!0,deleted:!0}))}o(Hf,"forgetDeletedChats");function Re(e,t){let n=Be.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Be.set({...n,[e]:s})}o(Re,"patchChat");var Yf=new Map;async function Ga(e,t){let n=Be.get()[e];return n?.runtime?(Re(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:qn(e)):{ok:!1}}o(Ga,"pickBuildModel");async function qn(e,{
confirmed:t=!1}={}){let n=Be.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Re(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await Ve("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Re(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Re(e,c=>Wn(c,{model:r.model,provider:r.provider}))}r.effort&&(await Ve("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),Re(e,l=>Wn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await Ve("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),Re(e,l=>Wn(l,{fast:s}))),Re(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Be.get()[e];return i?.heldPick&&!i.busy&&qn(e),{ok:!0}}catch(s){
let{message:i}=pe(s);return Yf.set(e,Date.now()),Re(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),O.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(qn,"applyB\
uildPick");async function Qf(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Be.get()[e];if((Yf.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await qn(e)}return{ok:!0}}o(Qf,"settleBuildPick");function Vf(e){Re(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Vf,"cancelBuildPick");var KA=200;function CA(e){let t=Ba(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===yr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Ra(t,
s,i)))}))}o(CA,"helpersMayRun");async function Jf(e){let t=Be.get()[e];if(!(!t?.runtime||!CA(t.items??[])))try{let n=await Ve("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Re(e,
r=>({...r,helpers:Gf(r.helpers,n.subagents)}))}catch{}}o(Jf,"refreshHelpers");async function Fa(e,t){let n=Be.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>Ve("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>pe(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&O.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(Fa,"stopHelpers");async function Xf(e,t,n=null){let r=Be.get()[e]?.runtime;return r?Ve("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:KA,...n?{cursor:n}:{}}):
null}o(Xf,"readHelperTranscript");var NA=new Set(["signature","projection","data","type"]);function Id(e,t){if(Array.isArray(e))e.forEach(n=>Id(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))NA.has(n)||Id(r,t)}}o(Id,"nestedReasoning");function BA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),Id(s,r);return n.join(`

`)}o(BA,"detailsText");function Zf(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Zf,"displayRows");function eh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??BA(n?.reasoning_details)}o(eh,"storedThough\
t");function Dd(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(Dd,"settledThoughts");function th(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(th,"thoughtBeforeWords");function RA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(RA,"messageText");function MA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(MA,"matchingStep");function $n(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Zf(n),c=new Map,d=!1,p=null,u=0,h=0,f=null,b=r?new Map:null,g=o(()=>{if(d){let x=i.
findLast(S=>S.kind==="user"&&!S.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=o((x,S,w,K,A)=>{let v={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:to(x.args),report:jo(x.name,x.args),state:x.name===eo?"unknown":"done",startedAt:S},C=i[i.length-1];return r&&Object.assign(v,{sent:x.args,call:`${K}:${w}`,member:A}),C?.kind==="to\
ols"?C.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let S=RA(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,K=w===null?null:w*1e3;if(x.role==="user"){if(!S.trim())continue;if(Ca({...x,text:S})){let v=Na(x,S);g(),i.push({kind:"user",text:v.title,at:K,notice:v});continue}let A=x.display_kind===
"steer";A||g(),i.push({kind:"user",text:S,at:K,followup:A})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:K,took:K&&f?(K-f)/1e3:null});let A=eh(x,l);A&&i.push({kind:"thought",
open:!1,held:!0,text:A,at:K}),S.trim()&&i.push({kind:"assistant",open:!1,text:S,at:K});for(let v of Array.isArray(x.tool_calls)?x.tool_calls:[]){let C=v?.id??null,M=v?.function?.name??v?.name,R=b?.get(
C)??0,E=en(C,M,v?.function?.arguments??v?.args).map((k,_)=>y(k,K,C,R,_));b?.set(C,R+1),C&&c.set(C,{name:M,steps:E,finished:new Set})}}else if(x.role==="tool"){d=!0;let A=x.tool_call_id??null,v=x.name??
x.tool_name,C=c.get(A),M=en(A,v,x.args),R=S||x.content,E=vn(R),k=Ma({result:E}),_=M.length===1&&(!C||C.steps.length===1),T=C?.name==="tool_call"&&M.length===1&&["tool_call","tool"].includes(M[0].name),
P;T&&(_||k)?P=C.steps.filter(B=>!C.finished.has(B)):P=M.map((B,G)=>{let F=MA(C,B,G,M.length)??y(B,K,A,(b?.get(A)??0)-1);return F.args=F.args??to(B.args),r&&(F.sent=F.sent??B.args),F});for(let B of P)B.
finishedAt=K,K&&B.startedAt&&(B.duration=Math.max(0,(K-B.startedAt)/1e3)),_&&typeof A=="string"&&w!==null&&(B.resultCall={id:A,timestamp:w}),R&&(r&&(B.returned=R),B.info=Pa(B.name,R,_)??B.info,k?B.state=
"failed":B.state==="unknown"&&(B.info?.buildRef||E?.ok===!0||E?.structuredContent?.success===!0)&&(B.state="done")),C?.steps.includes(B)&&C.finished.add(B);C&&(T||C.finished.size===C.steps.length)&&c.
delete(A)}K&&(p=K),s&&(f=K)}if(t)for(let[x,{steps:S,finished:w}]of c)for(let K of S.filter(A=>!w.has(A)))Object.assign(K,{state:"running",callId:x,turn:null});else g();return i}o($n,"historyItems");async function La(e,t){let n=await Pe(bm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(La,"requestBuildSnapshots");function ja(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(ja,"snapshotFor");var PA=400;async function nh(e){let t=(await Ve("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(nh,"thoughtsShown");async function TA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===eo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await La(t,e).catch(()=>!1);return new Set(
r.filter(i=>ja(i,s)))}o(TA,"confirmedBuilds");function rh(e,t,n,r){return[r.some(s=>s.held)?nh(n).then(s=>({shown:s,confirmed:new Set})):null,TA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(rh,"historyAnswers");function oh(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Be.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,PA);Promise.all(t).then(r)})}o(oh,"answersSo\
on");function sh(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:Dd(r,t)}o(
sh,"answered");async function ih(e,t){if(!Be.get()[e]?.items.some(r=>r.held))return;let n=await nh(t);n!==null&&Re(e,r=>({...r,items:Dd(r.items,n)}))}o(ih,"settleThoughts");var qo=o(e=>e.items[e.items.length-1],"lastItem");function nt(e){let t=qo(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(nt,"sea\
lText");function ah(e,t,n,r){let s=qo(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...nt(e).items,{kind:t,open:!0,text:n,at:r}]}}o(ah,"appendTe\
xt");function Od(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Od,"updateTool");function no(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(no,"touched");function _A(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===yr&&r.state==="running"))return!0}return!1}o(_A,"waitsOnHelpers");function Zs(e,t){return e.activity===t?e:{...e,activity:t}}o(Zs,"withActi\
vity");function $o(e,t,n=Date.now()){let r=nt(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
$o,"endTurn");function za(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(za,"lostTurns");function lh(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Ca(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(lh,"queuedTurns");var Gd=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function ch(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&qo(e)?.kind===
"end"))return e;if(Ka.includes(t.type)){let i=Of(e.helpers,t,s);return i===e.helpers?e:_A(e)?no({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||qo(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Bd){let d=Na(n);e={...nt(e),items:[...nt(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...nt(e),items:[...nt(e).items,d],queued:c}}return{...nt(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return nt(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?no(Zs({...ah(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?no(Zs(i?ah(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?no({...e,items:th(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?no(Zs(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Zs(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?nt(e):{...nt(e),items:[...nt(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?no(Zs(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&Od(e,n.tool_id,p=>p)!==e)return e;let i=nt(e),l=en(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:to(p.args),report:jo(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=qo(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return no(Od(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=en(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??to(n.args),report:p.report??jo(p.name,i[0]?.args),state:Ma(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Pa(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=Od(e,n.tool_id,l);return{...c!==
e?c:{...nt(e),items:[...nt(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:to(p.args),report:jo(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&qo(e)?.kind==="end")return e;let i=nt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),$o(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...nt(e),waiting:!0,lastEventAt:s,items:[...nt(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Wn(e,n);if(!Array.isArray(n.pending))return i;let l=za(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...nt(e),items:[...nt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?$o(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(ch,"reduceChat");var Hn=null;function dh(){Hn??=new Map}o(dh,"startPromptChecks");function ph(){for(let e of Hn.values())clearTimeout(e);Hn=null}o(ph,"stopPromptChecks");function IA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(IA,"toolRunning");function DA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(DA,"mergeOpenRequests");async function OA(e,t){if(Hn!==t)return;
t.delete(e);let n=Be.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await Ve("session.resume",{session_id:e,omit_messages:!0});if(Hn!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Re(e,i=>{let l=DA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?$o(l,"complete"):
l}),Hn===t&&!Be.get()[e]?.busy&&Be.get()[e]?.heldPick&&qn(e)}catch{if(Hn!==t)return;Re(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Hn===t&&Be.get()[e]?.busy&&Ho(e,IA(Be.get()[e])?2500:4e3)}}o(OA,"\
checkOpenRequests");function Ho(e,t=1200){let n=Hn;n&&!n.has(e)&&n.set(e,setTimeout(()=>{OA(e,n)},t))}o(Ho,"schedulePromptCheck");var ei={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function Ua(e,t){let n=Be.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Be.get()[e]?.openId===r,"active");Re(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await _d(),!s())return;let i=await Ve("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&$t.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Be.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=$n(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Re(e,b=>({...Wn(b,i?.info),runtime:l,opening:h,unsettled:h,items:b.
failedTurn?[...u,...b.failedTurn]:u,queued:lh(d,p),lost:za(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?b.activity??"thinking":null,turnStartedAt:c?b.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&Ho(e),Jf(e);let f=rh(e,t,l,u);for(let b of f)b.then(g=>{s()&&Re(e,y=>({...y,items:sh(y.items,g)}))});if(h){if(await oh(e,f),!s())return;Re(e,b=>({...b,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=pe(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Re(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(Ua,"openBuildChat");
async function ti(e){if(!Be.get()[e]?.opening){for(let[n,r]of $t)r===e&&$t.delete(n);Re(e,Oa),await Ua(e)}}o(ti,"reopenBuildChat");async function Fd(e,t=null){await _d();let n={...t?.model&&t?.provider?
{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="boolean"&&Sa.has(t?.provider)?{fast:t.fast}:{}},r=await Ve("session.create",{hidden:!0,source:"gu\
i",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("He\
rmes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for t\
he new conversation. Your message was not sent.`);return $t.set(i,s),Re(s,c=>({...Wn(c,l),runtime:i,title:e,items:[]})),s}o(Fd,"createBuildChat");async function ro(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null,
retryInPlayer:l=!1}={}){if(Ct())return O.notify({kind:"warning",message:Xt}),!1;if(!Be.get()[e]?.runtime&&(await Ua(e),Ct()))return O.notify({kind:"warning",message:Xt}),!1;let c=Be.get()[e],d=c?.runtime&&
!c.busy&&c.heldPick?await Qf(e):{ok:!0},p=Be.get()[e];if(i&&(p?.assetChange!==i||!_a(p)))return!1;let u=Date.now(),h=!!p?.runtime,f=!!p?.lost?.length,b=!!p?.busy||f,g=qf(),y={kind:"user",text:n,at:u,submission:g,
followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Re(e,S=>({...S,busy:h&&!f,activity:h&&!f?"thinking":S.activity,
turnStartedAt:h&&!f?S.busy&&S.turnStartedAt?S.turnStartedAt:u:S.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...nt(S).items,y]}));function x(S){let w={kind:"error",text:S};l||(w.resend={text:t,shown:n,
attachments:r}),Re(e,K=>{let A=$o({...K,items:[...K.items,w]},"error");return{...A,failedTurn:[{...y,followup:!1},w,A.items.at(-1)]}})}if(o(x,"failed"),!p?.runtime)return x("This conversation could no\
t be opened, so the message was not sent."),!s;if(!d.ok)return x("The model change did not go through, so the message was not sent."),!s;Ho(e);try{let S=r.length?`${r.map(Tf).join(`
`)}
${t}`:t,w=await Ve("prompt.submit",{session_id:p.runtime,submission_id:g,text:S});b&&(w?.status==="queued"||w?.status==="streaming")&&Re(e,K=>{let A=K.items.findIndex(E=>E.submission===g);if(A===-1)return K;
let v={...K.items[A],followup:!1},C=K.items.filter(E=>E.submission!==g);if(w.status==="queued")return{...K,items:C,queued:[...K.queued??[],v]};let M=C.findIndex((E,k)=>k>=A&&E.kind==="end"),R=M===-1?A:
M+1;return{...K,items:[...C.slice(0,R),v,...C.slice(R)]}})}catch(S){let{message:w}=pe(S);return x(w),/not.?found|4007|unknown session/i.test(w)&&ti(e),!s}return!0}o(ro,"sendBuildChat");async function Ld(e){
let t=Be.get()[e];t?.runtime&&await Ve("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(Ld,"stopBuildChat");async function uh(e){let t=Be.get()[e];if(!(!t?.runtime||t.resuming)){if(Ct()){O.
notify({kind:"warning",message:Xt});return}Re(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await Ve("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of za(s)){if(Ct()){Re(e,c=>({...c,resuming:!1})),O.notify({kind:"warning",message:Xt});return}await Ve("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Re(e,l=>({...l,lost:[],resuming:!1})),i||await ro(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Re(e,r=>({...r,resuming:!1,lostFailure:pe(n).message}))}}}o(uh,"resumeBuildChat");async function jd(e,t,n){let r=Be.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await Ve("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!pe(l).notLoaded)throw l;if((await Ve(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=Ve("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=Ve("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[ei[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Re(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){O.notify({kind:"error",
message:`Could not answer Hermes: ${pe(l).message}`})}}o(jd,"answerBuildPrompt");function An(e){let t=ut();t&&typeof O.openSession=="function"&&O.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>O.notify({kind:"error",message:`Could not open the chat: ${pe(n).message}`}))}o(An,"openInFullChat");var zd=o(e=>_a(e)&&!e.assetChange,"canSendAssetChange");async function mh(e,t,n,r){if(!zd(Be.get()[e]))return!1;let s={path:r[0].path,text:n};Re(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Be.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Aa(s.path),Re(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Be.
listen(d);try{return c=await ro(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(mh,"sendAssetChange");async function fh(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Pe(gm,{game:e,...t},6e4)}catch(d){return i(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${pe(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return O.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return O.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return O.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${pe(d).message}`}),!0}return O.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(fh,"restoreProjectBuild");function hh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(hh,"ago");function tn(e,t=1e3){let[n,
r]=N(()=>Date.now());return D(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(tn,"useNow");function Yo(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(Yo,"spanWords");function ni(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(ni,"clock");function Qo(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(Qo,"timeOfDa\
y");function Vo({since:e}){let t=tn(!!e);return e?ni(t-e):""}o(Vo,"Elapsed");function gh({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Vo,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(gh,"BuildPill");var GA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function bh({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=N(!1),[d,p]=N(null),[u,h]=N(null),[f,b]=N(!1),g=L(null);D(()=>{
if(!l){h(null);return}let A=!0;p(null),La(n.id,r).then(M=>A&&p(M)).catch(()=>A&&p(!1));let v=o(M=>{g.current&&!g.current.contains(M.target)&&c(!1)},"onDown"),C=o(M=>{M.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",C),()=>{A=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",C)}},[l,n.id,r,e]);let y=e[e.
length-1]??null,x=[...e].reverse().map(A=>({build:A,snapshot:ja(A,d),key:A.key})),S=x.find(({build:A,snapshot:v})=>A.state==="built"||A.state==="unknown"&&v)?.build??null,w=new Set(x.map(A=>A.snapshot?.
id)),K=[];for(let A of Array.isArray(d)?d:[]){let v=String(A.id),C=A.builds?.length||A.reason==="build"&&!A.buildRefs?.length,M=A.reason==="before-restore"||Number.isFinite(A.backup?.at),R=Number.isFinite(
A.backup?.at)?A.backup.at:A.at,E=new Date(R);(M||C&&!w.has(v))&&Number.isFinite(R)&&Number.isFinite(E.getTime())&&K.push({key:`snapshot:${v}`,snapshot:{id:v},at:R,savedAt:GA.format(E),backup:M})}return x.
push(...K.sort((A,v)=>v.at-A.at)),m("div",{className:"cs-b-swwrap",ref:g,children:[m(z,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(j,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(j,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:A,snapshot:v,key:C,savedAt:M,
backup:R})=>{let E=A===y,k=A===S,_=!A||A.state!=="failed"&&!(k&&E&&n.state!=="changed"),T=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,P=A?.title??(R?"Before-restore backup":"Saved snaps\
hot"),B=A?`build #${A.n}`:`${P.toLowerCase()} from ${M}`,G=A?[A.endAt?Qo(A.endAt):null,A.unfinished?"unfinished":null,A.state==="failed"?"didn’t finish":A.state==="unknown"&&!v?"outcome unknown":k?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):R?`${M} · ${v.id}`:M;return m("div",{className:E?"cs-b-brow on":"cs-b-brow",children:[A?a("span",{className:`\
cs-b-bn${A.state==="failed"?" bad":E?"":" old"}`,children:`#${A.n}`}):a(j,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:G})]}),u?.key===
C?m("span",{className:"cs-b-brow-acts",children:[a(z,{"aria-label":f?"Restoring…":`Restore ${B}`,disabled:f||t||!T||!_,onClick:o(async()=>{b(!0);try{await i(v,B,A?.title)&&c(!1)}finally{b(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":A?`Restore #${A.n}`:"Restore snapshot"}),a(z,{disabled:f,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[A?a(z,{onClick:o(()=>{c(!1),s(C)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,_?a(wt,{label:t?`Wait until ${he} finishes`:v?`Put the game back to ${B}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(z,{disabled:t||f||!v,onClick:o(
()=>h({key:C,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},C)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(bh,"BuildsMenu");var Wa=new Map,ri;function FA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return ri??=new IntersectionObserver(n=>{for(let r of n)Wa.get(r.target)?.(r.isIntersecting)}),Wa.set(e,t),ri.
observe(e),()=>{Wa.delete(e),ri.unobserve(e),Wa.size||(ri.disconnect(),ri=null)}}o(FA,"observe");function Jo(e=!0){let t=L(null),[n,r]=N(!1);return D(()=>e&&t.current?FA(t.current,r):void 0,[e]),[t,n]}
o(Jo,"useOnScreen");var LA={get:o(()=>null,"get")};function xh(e,t){let n=ee(O.state.profile??LA),r=pt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=ye({queryKey:[q,"gameImage",r,i,s],queryFn:o(async()=>{let c=await mt(
km,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(xh,"useGameImageQuery");function Xo(e,t){return xh(e,t).image}o(Xo,"useGameImage");function Ar(e){let[t,n]=Jo(!!e?.imageVersion),{image:r,pending:s}=xh(
e,n);return[t,r,s]}o(Ar,"useVisibleGameImage");function Zo({game:e,...t}){let[n,r,s]=Ar(e);return a(Yn,{...t,image:r,imageRef:n,pending:s})}o(Zo,"Cartridge");function Yn({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,f=L(!1);return f.current||=n,m("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:u}):m("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?m("span",{className:"nocover",children:[a(j,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(j,{name:"play",
size:22})})},"hov"):null]})}o(Yn,"CartridgeButton");function vt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(vt,"watchSize");function Nt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Nt,"formatBytes");var Ud=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function oi(e){return`Build ${Ud(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(oi,"buildPrompt");var Wd={gbstudio:"GB Studio",gbdk:"GBDK"},si={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function yh(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Wd[e.kind]??e.kind??null:null,e.rom?.size?Nt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${hh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(yh,"gameMeta");function wh(e){return`The last build of ${Ud(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(wh,"fixPrompt");function vh({game:e}){let[t,n]=Ar(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(j,{name:e?"game":"sparkle",size:12})})}o(vh,"SwitcherThumb");function Ah(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${he} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(si[i.state]??si.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(Ah,"switcherEntries");var qd=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${he} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),jA=o(e=>(si[e.state]??si.unbuilt)[1],"libraryWhen");function kh({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=N(!1),[f,b]=N("menu");D(()=>{d&&(b(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[g,y]=N(""),[x,S]=N(null),w=L(null),K=L(null),A=e.filter($=>$.key!==n),v=A.filter($=>$.state?.waiting).length,C=A.filter($=>$.state?.busy&&!$.
state?.waiting).length,M=A.some($=>$.state?.unread),R=g.trim().toLowerCase(),E=R?t.filter($=>$.title.toLowerCase().includes(R)):t,k=o(()=>{h(!1),b("menu"),y(""),S(null)},"close");D(()=>{if(!u)return;let $=o(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),re=o(Y=>{w.current&&!w.current.contains(Y.target)?k():x&&!Y.target.closest?.(".cs-b-ctx")&&
S(null)},"away"),J=o(Y=>{if(Y.key==="Escape")Y.preventDefault(),x?S(null):f==="library"?(b("menu"),y("")):(k(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Y.key==="ArrowDown"||Y.key==="\
ArrowUp"){let ne=$(),ie=ne.indexOf(document.activeElement);Y.preventDefault(),ne[(ie+(Y.key==="ArrowDown"?1:-1)+ne.length)%ne.length]?.focus?.()}},"key");return document.addEventListener("mousedown",re),
window.addEventListener("keydown",J),()=>{document.removeEventListener("mousedown",re),window.removeEventListener("keydown",J)}},[u,f,!!x]),D(()=>{if(u)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(f==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let $=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];($.find(re=>re.
getAttribute("aria-current")==="true")??$[0])?.focus?.()}},[u,f,x?.key]);let _=o($=>{k(),s($)},"pick"),T=o(($,re,J)=>{if(!$.stored)return;let Y=K.current?.getBoundingClientRect?.();S({key:$.key,x:Y?re-
Y.left:16,y:Y?J-Y.top:16})},"openMenuAt"),P=x?e.find($=>$.key===x.key):null,B=P?m("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
m("button",{onClick:o(()=>{k(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(j,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!P.
state?.busy,onClick:o(()=>{k(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${he} to finish first`:void 0,type:"button",children:[a(j,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,F=e.filter($=>$.game).map($=>$.title),U=F.length?F.length===1?`${F[0]} is already open above.`:F.length===2?`${F[0]} and ${F[1]} are already open above.`:
`${F.length} games you’re editing are already open above.`:null,W=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>_("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(j,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>b("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(j,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(j,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map(($,re)=>m("button",{"aria-current":n===$.key?"true":void 0,className:`cs-b-game${$.
state?.waiting?" wait":""}`,onClick:o(()=>_($.key),"onClick"),onContextMenu:o(J=>{$.stored&&(J.preventDefault(),T($,J.clientX,J.clientY))},"onContextMenu"),onKeyDown:o(J=>{if($.stored&&(J.key==="Conte\
xtMenu"||J.shiftKey&&J.key==="F10")){J.preventDefault();let Y=J.currentTarget.getBoundingClientRect();T($,Y.left+40,Y.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(vh,{game:$.game}),
m("span",{className:"nm",children:[a("b",{children:$.title}),a("small",{children:$.sub})]}),qd($.state),re<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",re+1]}):null]},$.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{b("menu"),y("")},"onClick"),
type:"button",children:[a(j,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(j,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o($=>y($.target.value),"onChange"),onKeyDown:o($=>{$.key==="Enter"&&E[0]&&($.preventDefault(),_(E[0].id))},"onKeyDown"),placeholder:"Search your games",value:g})]},"search"),a("div",{className:"\
cs-b-sw-list",children:E.map($=>m("button",{className:"cs-b-game",onClick:o(()=>_($.id),"onClick"),role:"menuitem",type:"button",children:[a(vh,{game:$}),m("span",{className:"nm",children:[a("b",{children:$.
title}),a("small",{children:jA($)})]}),a("span",{className:"go",children:"Start editing"})]},$.id))},"shelf"),E.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:R?"No game by that name.":
"Every game is already open above."},"none"),U?a("p",{className:"cs-b-sw-foot",children:U},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:w,children:[m("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?k():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(j,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:A.filter($=>$.state?.waiting).map($=>$.title).join(", "),type:"button",children:`${v} needs you`}):C?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${C} working`]}):M?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?m("div",{"aria-label":f===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:K,role:"menu",children:[...f==="library"?H:W,B]}):null]})}o(kh,"BuildSwitcher");var $d=126,Sh=560;function zA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(zA,"shelfOrder");function UA(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(UA,"labelNote");function WA(e,t,n){let r=Math.max(1,Math.floor((e+26)/$d));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(WA,"shelfFit");function Eh({entries:e,others:t,onSelect:n,onAll:r}){let s=L(
null),[i,l]=N({width:5*$d,height:Sh});D(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*$d),height:u.clientHeight}),
"measure");return h(),vt(h,u)},[]);let c=zA(e);if(!c.length||i.height<Sh)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,WA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>m("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(Zo,{game:u.game,label:`${u.title}, ${u.sub}`,note:UA(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),m("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),m("small",{
children:[qd(u.state),u.sub]})]})]},u.key)),p?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(Eh,"CartShelf");var oo=new Map;function Hd(e,t){e===t||!oo.has(e)||(oo.set(t,oo.get(e)),oo.delete(e))}o(Hd,"moveKeptState");function ii(e,t){let[n,r]=N(()=>e!=null&&oo.has(e)?oo.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&oo.set(e,c),c}),"set")]}o(ii,"useKeptState");var ft=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),es=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),ts=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function qa({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||ft(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(j,{name:"close",size:10})}):null]})}o(qa,"AttachmentCh\
ip");var ns=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Kh=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Ch=new WeakMap;function kr(e,t){let n=t?t.join(","):"plain",r=Ch.get(e);if(r||(r=new Map,Ch.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&Kh.has(u)){let h=d[Kh.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(kr,"paintSheet");function Yd(e){return e<16?0:e/2-8}o(Yd,"spriteOriginX");function Qn(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Yd(r);for(let u of n??[]){let h=p+(Number(u.x)||0),f=Number(u.y)||0,b=!!u.flipX!==d,g=d?r-h-8:h,y=s-16-f;e.save(),e.translate(i+(g+(b?8:0))*c,l+(y+(u.flipY?16:0))*c),e.
scale(b?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(Qn,"drawSpriteFrame");function Nh(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(Nh,"spriteAnimations");function $a(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o($a,"spriteFrameMs");function so({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=br(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Sr,{animate:n==="lg",loaded:i})})}o(so,"AssetThumb");function qA({loaded:e,animate:t=!1}){let n=L(null),r=ai(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=N(0),p=$a(s.animSpeed);D(()=>{if(!l)return;let g=setInterval(()=>d(y=>(y+1)%l.length),p);return()=>clearInterval(g)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,f=s.canvasWidth??s.frameWidth??16,b=s.canvasHeight??s.frameHeight??16;return ae(()=>{let g=n.current,y=g?.getContext?.("2d");if(!y||!r)return;let x=4;g.width=f*x,g.height=b*
x,y.imageSmoothingEnabled=!1,y.clearRect(0,0,g.width,g.height);let S=kr(r,s.palette??null);u?.length?Qn(y,S,u,{flip:h,height:b,left:0,scale:x,top:0,width:f}):y.drawImage(S,0,0,s.frameWidth??f,s.frameHeight??
b,0,0,f*x,b*x)},[r,u,h,f,b,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${f} / ${b}`}})}o(qA,"SpriteImage");function Sr({loaded:e,animate:t=!1}){return e.
sprite?a(qA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Sr,"SheetFrame");function Ha({asset:e}){let{state:t,asset:n}=Wt(e.path,e.version);return t==="ok"?a(Sr,{loaded:n}):null}
o(Ha,"AssetImage");function Bh({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(i=>a(so,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(Bh,"AssetStrip");var Qd=new WeakMap;
function ai(e,t=null){let[n,r]=N(()=>(t&&Qd.get(t))??null);return D(()=>{let s=(t&&Qd.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Qd.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(ai,"useImage");function Rh({image:e,frame:t,scale:n}){let r=L(null);return ae(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Rh,"FrameCanvas");var Ya={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Mh=/(^|\s)@([^\s@]{0,40})$/;function Ph({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a($A,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Ya[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${he} draws them.`}):null]})}o(Ph,"MentionPicker");function rs(e,t){let[n,r]=N(null);return D(()=>{if(!e){r(!1);
return}let s=!0;return Pe(Ju,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(rs,"useProjectAssets");function $A({asset:e}){let{state:t,
asset:n}=Wt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Sr,{loaded:n}):null})}o($A,"AssetTile");function Th(e,t){Hd(`draft:${e}`,`draft:${t}`),Hd(`attached:${e}`,`attached:${t}`)}o(Th,"moveBuildDraft");function Qa(e,t,n=""){let r=wr.get(),s=r[e];wr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(Qa,"attachToBuild");function _h({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:f=null}){let[b,g]=ii(
f&&`draft:${f}`,""),[y,x]=ii(f&&`attached:${f}`,[]),[S,w]=N(null),[K,A]=N(0),v=ee(wr)[i??""]??null,C=L(null),M=rs(S&&d?d.id:null,S?"open":"closed"),R=(S?.query??"").toLowerCase(),E=Array.isArray(M)?M.
filter(B=>!R||String(B.name).toLowerCase().includes(R)||String(B.file??"").toLowerCase().includes(R)).slice(0,8):M===!1?[]:null;D(()=>{v&&!v.used&&(wr.set({...wr.get(),[i??""]:{...v,used:!0}}),v.attach?.
length&&x(B=>Cd(B,v.attach)),v.text&&g(B=>B.trim()?`${B.trimEnd()}
${v.text}`:v.text),ns(()=>C.current?.focus?.()))},[v?.seq,i]),ae(()=>{let B=C.current;B&&(B.style.height="auto",B.style.height=`${Math.min(B.scrollHeight,200)}px`)},[b]);let k=o((B,G)=>{let F=d?Mh.exec(
B.slice(0,G??B.length)):null;F?(w({start:(G??B.length)-F[2].length-1,query:F[2]}),A(0)):w(null)},"track"),_=o(B=>{if(!B||!S||t)return;let G=C.current,F=G?.selectionStart??b.length,U=`${b.slice(0,S.start)}${b.
slice(F)}`.replace(/^\s+$/,"");g(U),x(W=>Cd(W,[{path:B.path,name:B.name}])),w(null),ns(()=>{G?.focus?.(),G?.setSelectionRange?.(S.start,S.start)})},"choose"),T=o(()=>{let B=C.current,G=B?.selectionStart??
b.length,F=b.slice(0,G),U=F&&!/\s$/.test(F)?" @":"@",W=`${F}${U}${b.slice(G)}`;g(W),w({start:G+U.length-1,query:""}),A(0),ns(()=>{B?.focus?.(),B?.setSelectionRange?.(G+U.length,G+U.length)})},"openPic\
ker"),P=o(async()=>{let B=b.trim();!B&&!y.length||t||p&&!await r(B,y)||(g(""),x([]),w(null),p||r(B,y))},"send");return u?m("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(wt,{label:`Stop ${he}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[l,h,S&&d&&!t?a(Ph,{index:K,items:E,onHover:A,onPick:_,query:S.query}):null,y.length?a("div",{className:"\
cs-b-chips",children:y.map(B=>a(qa,{item:B,disabled:t,onRemove:o(G=>x(F=>F.filter(U=>xr(U)!==xr(G))),"onRemove")},xr(B)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(B=>{g(B.target.value),k(B.target.value,B.target.selectionStart)},"onChange"),onKeyDown:o(B=>{if(S&&d){let G=E?.length??0;if(B.key==="Escape"){B.preventDefault(),w(null);return}if(G&&
(B.key==="ArrowDown"||B.key==="ArrowUp")){B.preventDefault(),A(F=>(F+(B.key==="ArrowDown"?1:G-1))%G);return}if(G&&(B.key==="Enter"||B.key==="Tab")&&!B.shiftKey){B.preventDefault(),_(E[Math.min(K,G-1)]);
return}}B.key==="Enter"&&!B.shiftKey&&!B.nativeEvent?.isComposing&&(B.preventDefault(),P())},"onKeyDown"),placeholder:n,ref:C,rows:1,value:b}),m("div",{className:"cs-b-comp-row",children:[d?a(wt,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(z,{"aria-label":"Mention an asset",disabled:t,onClick:T,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(wt,{label:`Stop ${he}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!b.trim()&&!y.length,onClick:P,type:"button",children:[
a(j,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(_h,"BuildComposer");var Vn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],os=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),ss=o(e=>Vn.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),is=o(e=>Vn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function st(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(st,"modelName");var Va=o(e=>{let{name:t,tags:n}=st(e);return[t,...n].join(" ")},"modelTitle"),Ih=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function Er(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Er,"providerMarks");var HA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},YA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},QA=new Map(Object.entries(YA).flatMap(([e,t])=>t.map(n=>[n,e]))),Dh=o(e=>HA[QA.get(String(e??"").toLowerCase())]??null,"providerBrand");var VA=[`${q}-session`,"page-art"];function io(e=null){let{data:t}=ye({queryKey:VA,queryFn:o(()=>e(Rm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(io,"usePageArt");function Ja(e){let t=io()?.logos,n=Dh(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(Ja,"useProvider\
Logo");function Yt({slug:e,letters:t,className:n,fallback:r}){let s=Ja(e),i=qu().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(Yt,"ProviderMark");var Oh=o(()=>ut()?.route?.connectionId??ur(),"answering");function Kr(e,t=!0,n={}){let r=ee(O.state.gateway);ee(Dt),ee(ia);let s=ut(),i=Oh(),l=ga(De(),[q,"models",i,e??"profile"],()=>i,()=>Pe("model.o\
ptions",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"}));return ye({...l,queryFn:o(c=>js(c,()=>Oh()===i,l.queryFn),"queryFn"),enabled:t&&r==="open"&&!!s,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,
...n})}o(Kr,"useModelOptions");var Fh="buildModel",Vd=me({saves:0,unsaved:null});function JA(e){let t=He(e,Fh);return t&&typeof t=="object"?t:{}}o(JA,"saved");function XA(e,t){Vd.set({saves:Vd.get().saves+1,unsaved:Ke(e,Fh,t)?null:
t})}o(XA,"save");var ZA=o((e,t)=>!e||!os(e)&&ss(e).some(([n])=>n===t),"effortAllowed");function Gh({effort:e,...t},n){return e&&ZA(n,e)?{...t,effort:e}:t}o(Gh,"withEffort");var Xa=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Za=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Jd=o((e,t,n)=>Za(e,t)?.capabilities?.[n]??null,"modelCaps"),el=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function Xd(e,t){let{unsaved:n}=ee(Vd),r=Kr(null,t),s=n??JA(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=Xa(r.data),c=Jd(l,i?.provider,i?.model),d=Gh({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!el(u,r)||XA(e,Gh(u,Jd(l,u.provider,u.model)))},"update"),r]}o(Xd,"useDraftPick");function tl(e){let[t,n,r]=Xd(e,!0),s=le(
()=>Xa(r.data),[r.data]),i=Za(s,t.provider)?.slug??t.provider,l=Jd(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:Zr(i,l),effortOpen:el(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,...Ys(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(tl,"useNewChatModel");var ao="*starred",Cr=o((e,t)=>`${e}:${t}`,"starKey");function Lh(e,t,n,r){return le(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||st(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===ao)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Cr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Lh,"useModelRows");function jh({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(ao,"Starred",a(j,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Yt,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
j,{name:"add",size:14})}):null]})}o(jh,"ProviderRail");function ek({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=st(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(j,{name:"check",size:11}):null}):null,a(Yt,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(j,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(j,{name:i?"star-full":"star-empty",size:12})})]})}o(ek,"ModelRow");function zh({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:f,empty:b,withProvider:g}){let y=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(j,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&y&&!(p&&!c(y))&&(x.preventDefault(),h(y))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(S=>a(ek,{closed:p&&!c(S),many:d,
mark:t.get(S.provider),on:c(S),onChoose:h,onStar:f,row:S,starred:u.has(Cr(S.provider,S.model)),withProvider:g},Cr(S.provider,S.model)))]):a("p",{className:"cs-faint",children:b})})]})}o(zh,"ModelList");
var li=o(e=>()=>{e(),O.navigate?.("/settings?tab=providers")},"connectProvider");function nl(e){let[t,n]=N(()=>{let s=He(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Ke(e,"buildModelStars",[...i])},
"toggle")]}o(nl,"useModelStars");function rl(e,t,n=null){let[r,s]=N(null),[i,l]=N(""),c=r===ao||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Lh(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(rl,"useModelBrowse");function tk({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===ao)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(tk,"listHead");function nk({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===ao?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(nk,"\
listEmpty");function ol({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:f,narrow:b=!1,many:g=!1,full:y=!1}){let{
activeTab:x,groups:S,needle:w,openTab:K,query:A,setQuery:v}=e,C=t.find(M=>M.slug===x)??null;return[a(jh,{marks:n,onConnect:d,onTab:K,providers:t,tab:w?null:x},"rail"),a(zh,{empty:nk(e,u,h,f),full:y,groups:S,
head:tk(e,C,b,p),many:g,marks:n,onChoose:c,onStar:o(M=>s(Cr(M.provider,M.model)),"onStar"),picked:l,placeholder:"Search models",query:A,search:i,setQuery:v,stars:r,withProvider:!w&&x===ao},"list")]}o(
ol,"ModelBrowser");var Zd={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function sl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Zd[e.key]&&r.length?r[(s+Zd[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(sl,"moveFocus");function ci(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Zd[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(ci,"radioProps");var rk="Quicker replies. Uses more of your plan";function Uh({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=os(e),l=ss(e),c=Vn.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effo\
rt",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:st(t.model).name}):null]}),a("div",{"aria-l\
abel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>m("button",{...ci(l.map(([f])=>f),t.effort,h,f=>f!==t.effort&&s(f),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(j,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Uh,"EffortColumn");function Wh({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(j,{name:"zap",size:11},"zap"),"Fast"],rk]].map(([c,d,p,u],h)=>a("button",{...ci(["normal","fast"],t?"fast":"normal",h,f=>f==="fast"!==t&&i(f==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${he} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(j,{name:"chevron-right",size:11},"go")]})]})}o(Wh,"SpeedBar");var ok=560,sk=500,ik=440;function ak(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(ak,"panelArea");function qh({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:f=!1,up:b=!0,draft:g=!1}){let[y,x]=N(!1),[S,w]=nl(e),K=L(null),A=L(null),v=i?.data,C=le(()=>Xa(v),[v]),M=g?null:v,
R={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},E=le(()=>Er(C),[C]),k=Za(C,R.provider),_=k?.
slug??R.provider,T=!!(v&&R.provider&&!k&&Array.isArray(v.providers)),P=k?.capabilities?.[R.model]??null,B=rl(C,S,k?.slug),G=!B.needle&&B.activeTab===_&&Zr(_,P),F=R.model?st(R.model).name:"Default mode\
l",[U,W]=N(null),H=!!(U&&U.width<sk),$=!!(U&&U.width<ik);ae(()=>{if(!y||!K.current?.getBoundingClientRect){W(null);return}let Y=o(()=>{if(!K.current)return null;let oe=K.current.getBoundingClientRect().
left,{start:ve,end:I,clip:Q}=ak(K.current),Z=Math.min(ok,I-ve-24),ce=Math.max(ve+12-oe,Math.min(0,I-12-oe-Z));return W(fe=>fe&&fe.left===ce&&fe.width===Z?fe:{left:ce,width:Z}),Q},"measure"),ne=Y(),ie=typeof ResizeObserver==
"function"&&ne?new ResizeObserver(()=>Y()):null;return ie?.observe(ne),window.addEventListener("resize",Y),()=>{ie?.disconnect(),window.removeEventListener("resize",Y)}},[y]),D(()=>{if(!y)return;B.openTab(
null),ns(()=>A.current?.focus?.());let Y=o(ie=>{K.current&&!K.current.contains(ie.target)&&x(!1)},"away"),ne=o(ie=>{ie.key==="Escape"&&(ie.preventDefault(),x(!1))},"key");return document.addEventListener(
"mousedown",Y),window.addEventListener("keydown",ne),()=>{document.removeEventListener("mousedown",Y),window.removeEventListener("keydown",ne)}},[y]),D(()=>{s&&x(!0)},[s?.message]);let re=o(Y=>{x(!1),
!h&&(g||Y.model!==R.model||Y.provider!==_)&&l(Ys(R.fast,Y),Y)},"choose"),J=o(()=>x(!1),"close");return m("div",{className:"cs-b-mp",ref:K,children:[m("button",{"aria-expanded":y,"aria-haspopup":"dialo\
g",className:`cs-b-mp-chip${y?" open":""}${T?" warn":""}`,disabled:h,onClick:o(()=>x(!y),"onClick"),title:R.model?`${R.model} · ${k?.name??R.provider??""}`:"Model and effort",type:"button",children:[
T?a(j,{name:"warning",size:12}):a(Yt,{className:"cs-b-mp-mark",letters:E.get(k?.slug)??Ih(_),slug:_}),a("span",{className:"cs-b-mp-name",children:T?`${R.provider} is signed out`:F}),T?null:a("span",{className:"\
cs-b-mp-dot",children:"·"}),T?null:a("span",{className:"cs-b-mp-effortname",children:is(R.effort)}),!T&&R.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",
children:a(j,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${he} finishes this turn`,children:"next message"}):null,a(j,{name:"chevron-down",size:11})]}),y?m("\
div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${b?" up":""}${H?" narrow":""}${$?" tiny":""}`,role:"dialog",style:U?{left:U.left,width:U.width}:void 0,children:[s?m("div",{className:"cs-b\
-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(z,{onClick:p,size:"sm",children:"Use it"}),a(z,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,m("div",{className:"\
cs-b-mp-body",children:[a(ol,{browse:B,failed:i?.isError,known:!!v,marks:E,narrow:H,onChoose:re,onConnect:li(J),onStar:w,picked:o(Y=>Y.model===R.model&&Y.provider===_,"picked"),providers:C,search:A,stars:S,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Uh,{caps:P,disabled:h||f,narrow:H,onEffort:c,shown:R})]}),a(Wh,{disabled:h||!!s,fast:R.fast,held:r,narrow:H,
onFast:o(Y=>d(Y,{model:R.model,provider:R.provider}),"onFast"),onManage:li(J),speed:G})]}):null]})}o(qh,"ModelPicker");function $h({ctx:e,stored:t,chat:n,disabled:r}){let s=Kr(n?.runtime??null);return a(
qh,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Vf(t),"onCancelConfirm"),onConfirm:o(()=>{qn(t,{confirmed:!0})},
"onConfirm"),onEffort:o(i=>{Ga(t,{effort:i})},"onEffort"),onFast:o(i=>{Ga(t,{fast:i})},"onFast"),onPick:o((i,l)=>{Ga(t,{...i,fastOk:Zr(l.provider,l.caps)})},"onPick"),options:s,value:n?.info??null})}o(
$h,"ChatModelPicker");function ep({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(qh,{ctx:e,draft:!0,disabled:i,effortLocked:!el(t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),
onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(ep,"DraftModelPicker");var tp={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to share"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var Hh=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),np=o((e,t,n="a file")=>r=>{let s=ft(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
lk={music:"music",sound:"sound","music sound":"music and sound"},ck=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?lk[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),dk={...tp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:ck,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Hh(e)} guide`,`Read the ${Hh(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:np("Writing","Wro\
te"),patch:np("Editing","Edited"),read_file:np("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=ft(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},di=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(tp))t===null&&di.add(e);var rp=new Set(["rom_build","web_build","web_preview","present_game"]),op=/\.(png|gif|jpe?g|webp)$/i,
lt=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Bt(e){let t=lt(e.name),n=dk[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Bt,"stepWords");function Yh(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(lt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Yh,"stepDetail");function Qh(e,t){return typeof e!="string"||!op.test(e)?null:es(e)?e.replace(/^file:\/\//,""):ts(t,e)}o(Qh,"image\
Path");function Vh(e,t){return e.state!=="done"||!lt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Qh(n,t)).filter(n=>n&&Jn(n)==="Playtest frame")}o(Vh,"capturedFrames");function Jh(e,t){
let n=[],r=o(s=>{let i=Qh(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Jh,"stepImages");function Jn(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(Jn,"assetKind");var pk=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Xh(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(pk)){let i=s[2].trim().replace(/^file:\/\//,""),l=es(i)?
i:ts(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Xh,"replySegments");function pi(e,t){return e.flatMap(n=>Xh(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Jn(r.path),step:"In th\
e reply",at:n.at??null})))}o(pi,"replyAssets");function uk({asset:e,line:t,onOpen:n,featured:r}){let s=Zi(),{state:i,code:l,asset:c}=br(e.path,e.version);if(i==="none")return Is?a(Is,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Sr,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(uk,"ReplyImage");var Qt=pr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Xh(e.text,t),i=pi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(f=>f.path===c.path),u=a(uk,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(Is?a(Is,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Nr=It({aside:null,quiet:!1,tail:null}),ui=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],kn=Object.fromEntries(ui),lo=["style","title","cover"],il="Approved: ",mk=new RegExp(`^${il}(${ui.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),Zh=o(e=>mk.test(e),"isApproval");function eg(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(eg,"planStep");var tg=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Xn(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(Xn,"deriveTurns");function mi(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(C=>C.kind==="clarify");for(let C of e.items)if((C.
kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thought":"text",item:C});else if(C.kind==="tools")for(let M of C.tools){let R=lt(M.name),E=R==="build_r\
eport"&&M.state!=="failed"?M.info?.report??M.report:null;E&&(l=E,c=M.info?.reportedAt??M.finishedAt??M.startedAt??null),!di.has(R)&&!(R==="clarify"&&d)&&n.push({type:"step",tool:M})}else C.kind==="cla\
rify"||C.kind==="approval"?C.answered?n.push({type:"asked",item:C}):r.push(C):C.kind==="error"?s.push(C):C.kind==="end"&&(i=C);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
C=>C.type!=="text"),h=u===-1||u>=p?p:u,f=Math.max(h,n.slice(0,p).findLastIndex(C=>C.type!=="text")+1),b=n.slice(0,h),g=n.slice(f,p),y=[...n.slice(h,f),...n.slice(p)].map(C=>C.type==="text"?{type:"note",
item:C.item}:C),x=y.filter(C=>C.type==="step").map(C=>C.tool),S=[],w=[];for(let C of x){let M=Vh(C,t),R=new Map;for(let E of Jh(C,t)){let k=S.findIndex(P=>P.path===E),_=hk.test(lt(C.name))&&(k===-1||S[k].
looked);k!==-1&&S.splice(k,1);let T={path:E,version:C.id,kind:Jn(E),step:Bt(C)[1],at:C.startedAt??null,looked:_};S.push(T),R.set(E,T),!M.length&&!_&&T.kind==="Playtest frame"&&w.push(T)}for(let E of M)
w.push(R.get(E))}let K=x.filter(C=>rp.has(lt(C.name))),A=K[K.length-1]??null,v=[...x].reverse().find(C=>lt(C.name)==="present_game"&&C.state==="done")??null;return{intro:b.map(C=>C.item),outro:g.map(C=>C.
item),replies:n.filter(C=>C.type==="text").map(C=>C.item),entries:y,steps:x,prompts:r,errors:s,end:i,assets:S,frames:w,built:K.some(C=>C.state==="done"),buildFailed:A?.state==="failed"?A.info?.error??
"The build failed.":null,buildState:ip(sp(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:Md(l?.unfinished,v?.info?.unfinished),running:x.find(C=>C.state==="running")??null}}o(mi,"turnPart\
s");var fk=new Set(["rom_build","web_build"]);function sp(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)fk.has(lt(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(sp,"lastCompile");function ip(e){return e?e.state==="done"?"built":e.state:null}o(ip,"compileState");function ng(e){return lt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(ng,"isGameBuild");function al(e){let t=[];return e.forEach((n,r)=>{let s=sp(n),i=ip(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let f of n.items)if(f.kind==="end")d=f.at??d;else if(f.kind===
"tools")for(let b of f.tools){lt(b.name)==="build_report"&&b.state!=="failed"?l=b.info?.report??b.report??l:lt(b.name)==="present_game"&&b.state==="done"&&(c=b.info?.unfinished??null);for(let g of b.state===
"failed"?[]:b.info?.images??[])Jn(g)==="Playtest frame"&&(p={path:g,version:b.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=Zh(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!Md(l?.unfinished,c),buildRef:ng(s)?s.info?.buildRef??
null:null,resultCall:ng(s)?s.resultCall??null:null,thumb:p})}),t}o(al,"buildHistory");function rg(e){let t=ip(sp(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&rp.has(lt(r.name))))}o(rg,"turnBuilt");var hk=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function ll(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of pi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(ll,"madeAssets");var gk={failed:"error",stopped:"debug-stop",unknown:"question"},bk=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),co=pr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Bt(t),d=t.state==="running",p=Yh(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(j,{name:gk[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:lt(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(Bh,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Yo(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),bk);var xk=[];function og(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(co,{assets:xk,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Qt,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!di.has(lt(l.name))));return s(),n}o(og,"workBlo\
cks");var yk=o(e=>e.name===yr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),ig=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(yk):[]),"spawnSteps"),cl=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),sg=o((e,t)=>!!cl(e)&&cl(e).slice(0,400)===cl(t).slice(0,400),"sameGoal");function ag(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:cl(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(ag,"helperOf");function wk(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(b=>b.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let b=0;b<d;b++){let g=i?.refused.find(C=>C.index===b)??null,y=i?.results.find(C=>C.index===b)??g,x=i?.subagentIds[b]??
y?.subagentId??null,S=c[b]??"",w=o(C=>x?C.id===x:!r.has(C.id)&&(l.size?l.has(C.delegationId)&&(C.taskIndex==null?sg(C.goal,S):C.taskIndex===b):(C.taskIndex==null||C.taskIndex===b)&&sg(C.goal,S)),"matc\
hes"),K=g?null:t.find(C=>!n.has(C.id)&&w(C))??null;K&&n.add(K.id);let A=i?Ra(s,i,b):null,v={delegationId:p,callId:u,index:b,goal:S};h.push(ag(`${e.id}:${b}`,b,S,{found:K,task:A,result:y,id:x,origin:v,
tool:e}))}return(!!i||h.some(b=>b.live||b.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(wk,"spawnHelpers");function vk(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(vk,"noticedHelper");function Ak(e){let t=e.flatMap(ig).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(Ak,"namedIds");function dl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:Ak(e),notices:Ba(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=ig(d).reverse().map(u=>wk(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>ag(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:vk(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(f=>f.stepId),notice:h})}return c}o(
dl,"helperGroups");var kk=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function pl(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&kk(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(pl,"findHelper");function lg(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(lg,
"withoutHelperSteps");var Sk=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function Ek(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return Sk.find(([l])=>l.test(i))?.[1]??null}o(Ek,"helperProvider");var Kk=o(()=>null,"NO\
NE"),fi=It(Kk);function ul(e){let n=Kr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return le(()=>{let i={model:r,provider:s};return l=>Ek(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(ul,"useHelperProviders");var cg=o(e=>Fe(fi)(e),"useHelperProvider");function po({status:e,model:t=null}){let n=cg(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(Yt,{className:"cs-b-hp-logo",slug:n,fallback:a(j,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(po,"HelperAvatar");var dg="buildHelperWidth",ml=320,fg=420,pg=16,ug=o(e=>Number.isInteger(e)&&e>=ml?e:null,"saved"),mg=o((e,t)=>Math.round(Math.max(ml,Math.min(e,t-fg))),"fitWidth");function hg(e){let[t,n]=N(()=>ug(He(e,
dg))),r=Ce((s,i=!0)=>{let l=ug(s);n(l),i&&Ke(e,dg,l)},[]);return[t,r]}o(hg,"useHelperWidth");var gg=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function Ck(e){let[t,n]=N({now:null,max:null});return ae(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(ml,i.clientWidth-fg);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),vt(l,s,i)},[]),t}o(Ck,"useBounds");function bg({width:e,onWidth:t}){let n=L(null),r=L(null),[s,i]=N(!1),l=Ck(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":ml,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?pg:p.key==="ArrowRight"?-pg:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:f}=d(p.currentTarget),b=mg(f+u,h);b!==f&&t(b)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=mg(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(bg,"PanelEdge");var fl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function xg({name:e,text:t},n){let r=Bt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(ft(t))?`${r} · ${t}`:r}o(xg,"toolLine");function yg(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?xg(t,!t.done):t?.text??""}o(yg,"helperLine");function wg(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>xg(n,t&&r===e.tail.length-1))}o(wg,"helperTail");function Zn(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(Zn,"helperElapsed");function vg(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>Zn(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&Zn(l,t)!=null?l.startedAt+Zn(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(vg,"groupElapsed");var Br=o(e=>e==null?"":Yo(e),"elapsedWords");var Nk=2500,Bk=10;function Rk(e,t,n,r){let[s,i]=N([]);return D(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let f=0;f<Bk;f++){let b=await Xf(e,n,d);if(l)return;if(b&&typeof b.
available!="boolean"){h=!1;break}if(!b?.available||(p=b.reset?[...b.rows??[]]:[...p,...b.rows??[]],d=b.next_cursor??d,i(p),!b.rows?.length))break}}catch(f){h=!pe(f).notLoaded}!l&&r&&h&&(c=setTimeout(u,
Nk))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(Rk,"useHelperTranscript");function Ag({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=Fe(Ut),l=e?.items,c=e?.helpers,d=le(()=>Xn(
l??[]),[l]),p=le(()=>pl(dl(d,c),n),[d,c,n]),u=p?.status==="working",h=tn(u),f=ul(e),b=Rk(t,e?.runtime??null,p?.id??null,u),g=le(()=>$n(b,u).filter(K=>K.kind!=="user"),[b,u]),y=L(null),x=L(!0);if(ae(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[g]),D(()=>{p||Da()},[p]),!p)return null;let S=fl[p.status],w=Br(Zn(p,h));return a(fi.Provider,{value:f,children:m("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(bg,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(po,{model:p.model,status:p.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${st(p.model).name}`:"Helper"})]}),S?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:S}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Da,type:"button",children:a(j,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
K=>{let A=K.currentTarget;x.current=A.scrollHeight-A.scrollTop-A.clientHeight<48},"onScroll"),ref:y,children:[p.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...og(g,i),!u&&p.summary&&!g.some(K=>K.kind==="assistant")?a(Qt,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(po,{model:p.model,status:p.status}),a("span",{children:[S,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(z,{onClick:o(()=>{Fa(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(z,{onClick:Da,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(Ag,"HelperPanel");var Mk="/settings?tab=providers";function Pk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(Pk,"noProviderReady");function kg(){
let e=Kr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!Pk(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(j,{name:"warning",size:14}),m("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Ee} profile yet.`}),` ${he} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${Ee}.`]}),m(z,{onClick:o(()=>O.navigate?.(Mk),"onClick"),size:"sm",variant:"outline",children:[a(j,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(kg,"ProviderNotice");var Sg="buildStartWith",uo=me(!1),ap=null,Eg=null;function Kg(e){Eg=e}o(Kg,"setStartPlanListener");function Cg(e){ap=e??null;try{uo.set(ap?.storage?.get(Sg,null)==="plan")}catch{}}o(Cg,"restoreStartPl\
an");function Ng(){let e=o(t=>{uo.set(t),Ke(ap,Sg,t?"plan":"build"),Eg?.(t)},"choose");return[ee(uo),e]}o(Ng,"useStartPlan");var er=me({idea:"",plan:!1,rev:0}),hi=me(!1),Bg="buildNewGame",lp=null,Tk=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function _k(e){
Ke(lp,Bg,e.idea||e.plan!==uo.get()?{idea:e.idea,plan:e.plan}:null)}o(_k,"save");function Rg(e){lp=e??null,Cg(e),Kg(t=>{er.get().idea||gi({plan:t})});try{let t=lp?.storage?.get(Bg,null);er.set({...Tk(t&&
typeof t=="object"?t:{plan:uo.get()}),rev:er.get().rev})}catch{}}o(Rg,"restoreNewGameDraft");function gi(e){let t=er.get(),n={...t,...e,rev:t.rev+1};er.set(n),_k(n)}o(gi,"editNewGameDraft");function Mg(e){
er.get().rev===e&&gi({idea:"",plan:uo.get()})}o(Mg,"clearNewGameDraft");var Ik=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Pg({onStart:e,picker:t=null,updating:n=!1}){let r=ee(er),s=r.idea,i=r.plan?"plan":"build",l=o(f=>gi({idea:f}),"setIdea"),
c=o(f=>gi({plan:f==="plan"}),"setMode"),d=ee(hi),p=L(null);ae(()=>{let f=p.current;f&&(f.style.height="auto",f.style.height=`${Math.min(Math.max(f.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(hi.
get()||!s.trim()||n)return;let{rev:f}=er.get();hi.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&Mg(f)}finally{hi.set(!1)}},"start"),h=o(f=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(f.key)){f.preventDefault();let b=i==="build"?"plan":"build";c(b),f.currentTarget.parentElement?.querySelector(`[data-mode="${b}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"\
cs-b-new",children:[m("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(f=>l(f.target.value),"onChange"),onKeyDown:o(f=>{f.key==="Enter"&&!f.shiftKey&&!f.nativeEvent?.isComposing&&(f.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),m("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(j,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(kg,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:Ik.map(f=>m("button",{"aria-checked":i===f.id,className:i===f.id?"cs-b-opt on":"cs-b-opt","data-mode":f.id,onClick:o(()=>c(
f.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===f.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:f.title}),a("span",{children:f.
text}),a("em",{children:f.ends})]})]},f.id))})]})}o(Pg,"BuildNewGame");async function Sn(e){let t=await Pe(hm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Sn,"buildRpc");var as=It(()=>{});var cp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],Dk=["Right","Left","Up","Down"],Ok=/^(.*?)\s*\b(right|left|up|down)$/i,dp=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function Tg(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>cp.some(([p])=>p===d.kind)).map(d=>i(dp(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...cp.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(Tg,"pieceSections");function _g(e){let t=[];for(let n of e){let r=n.name.match(Ok),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(_g,"spriteStates");var Ig=o(e=>Dk.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),hl=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function Dg(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(Dg,"livelyState");var Og=o(e=>cp.find(([t])=>t===e)?.[1]??null,"sectionName");var Gk=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],Gg=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage");function Fg({game:e,notes:t}){let n=rs(e?.id,e?.sourceDigest),[r,s]=N(null),i=Fe(as),l=Gk.map(([p,u])=>[p,u,(n||[]).filter(h=>h.kind===p)]).filter(([,,p])=>p.length),c=l.find(([p])=>p===
r)??l[0],d=o(p=>p.filter(u=>t[u.path]).length,"noted");return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:n?`Art · ${l.reduce((p,[,,u])=>p+u.length,0)} \
pieces`:"Art"}),l.length>1?a("div",{className:"cs-b-pm-tabs",role:"tablist",children:l.map(([p,u,h])=>m("button",{"aria-selected":p===c[0],className:p===c[0]?"on":"",onClick:o(()=>s(p),"onClick"),role:"\
tab",type:"button",children:[u,a("b",{className:d(h)?"note":"",children:d(h)?`${h.length} · ${d(h)} noted`:h.length})]},p))}):null,c?a("div",{className:"cs-b-pm-assets",children:c[2].map(p=>m("div",{
className:`cs-b-pm-asset${t[p.path]?" noted":""}`,onClickCapture:o(u=>{u.stopPropagation(),i({assets:[dp(p)],index:0,opener:u.currentTarget.querySelector("button")})},"onClickCapture"),children:[a(so,
{asset:{path:p.path,version:`list:${p.modifiedAt}`},size:"lg"}),a("span",{children:p.name})]},p.path))}):null]})}o(Fg,"ArtCard");var ls={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function nn({ctx:e,href:t,children:n,variant:r="link"}){return m(z,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(j,{name:"link-external",size:12})]})}o(nn,"ExternalLink");function Lg({command:e}){return m("div",{style:{...dd.row,gap:4},children:[a("code",{className:"font-mono",style:dd.code,children:e}),
a(No,{appearance:"icon",label:"Copy command",text:e})]})}o(Lg,"CommandLine");async function En(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
O.notify({kind:"info",message:s?n:t})}}o(En,"revealOrCopy");function jg({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(nn,{ctx:e,href:ls.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(jg,"Footer");function gl({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(gl,"PageHead");function cs({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=N(!1);return a(wt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(z,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(j,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(cs,"AsyncButton");function gt({children:e}){return a("p",{className:"cs-lede",children:e})}o(gt,"Lede");function zg({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(zg,"Chip");
function Rr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Rr,"Small");function Ug({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Ug,"Facts");function pp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(pp,"playableSha");function Fk(e){return e?.web?.buildId??pp(e)}o(Fk,"playableIdentity");function ds(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=Fk(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(ds,"playableUpdate");function qg(e,t){return t?.isError?pe(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":$e(t.error,"run the player"):e?.
id===kt&&t?.data?.error?String(t.data.error):null}o(qg,"playerFailure");function Mr({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||qg(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(z,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(j,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Mr,"PlayerNotice");function Wg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Ue,{children:`Starting the player for ${e.title}…`})})}o(Wg,"Starting");
var Lk=8e3;function jk(e,t){let[n,r]=N(null);return D(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),Lk);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(jk,"useFrameShown");function Pr({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let f=jk(c??null,s),b=null;if(e){let g=n?.data;qg(e,n)?b=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):g?.error?b=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(gt,{children:g.error}),Et(e)?null:a(cs,{icon:"comme\
nt-discussion",run:o(()=>xn(p,e,oi(e)),"run"),variant:"default",children:"Build it in chat"})]}):g?.url?b=[f?null:a(Wg,{game:e},"starting"),a(ju,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${g.url}?${u}`:g.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:b=a(Wg,{game:e})}else t||(b=a("div",{className:"cs-rp-msg",children:a(Ue,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[b,h]})}o(Pr,"PlayerStage");function ps({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(gt,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(z,{onClick:t,size:"sm",variant:"default",children:[a(j,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(ps,"PlayerAway");function $g({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o($g,"Screen");function Kn(e,t=!1){return!!(e?.webExport&&pp(e)||t&&e?.rom)}o(Kn,"canPlayInBuild");function zk({game:e}){let[t,n]=Ar(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a($g,{className:"cs-b-p\
c-img",game:e,image:n})})}o(zk,"PlayScreen");function mo({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(zk,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(j,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(mo,"PlayCard");var Uk={done:"Done",now:"Building",next:"Next"};function Wk(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Bt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(Wk,"doing");function qk({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Zo,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[Kn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(hr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(qk,"Ready");function Hg({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(qk,{ctx:r,game:s,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>m("li",{className:p.state,
children:[m("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:Wk(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(j,{name:"check",
size:12}):null,a("em",{children:Uk[p.state]})]},u))})]})}o(Hg,"BuildProgress");function $k(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o($k,"sections");function Yg({plan:e}){let t=lo.map(n=>[n,e.approved.includes(n)?tg(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...$k(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:kn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${he}`})]})]})}o(Yg,"PlanSheet");function Qg({plan:e,work:t,onWork:n}){let r=ui.findIndex(([s])=>s===eg(e));return m("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:ui.map(([s,i],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(j,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Qg,"PlanTrack");var Hk=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Vg({questions:e,onSend:t}){let[n,r]=N(0),[s,i]=N(()=>e.map(()=>"")),l=L(null),c=n===e.length-1;D(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,f)=>f===n?p:h);i(
u),c?t(Hk(e,u)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Vg,"QuestionForm");function Yk({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${kn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>m("li",{children:[a("i",{}),kn[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(Yk,"SkipDialog");function Jg({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=N(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:kn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(Yk,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Jg,"Revie\
wBar");var Qk={...$s,"D-pad":["←","↑","↓","→"]},Xg=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function Vk({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:Xg(Qk[t.
button]??[])}),a("td",{children:Xg([t.button])})]},n)),m("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(Vk,"Controls");var Zg=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function eb({brief:e}){return m("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Zg("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Zg("Controls",a(Vk,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(eb,"BriefCard");var Jk="ABCDEFGHIJKL";function Xk({stage:e,option:t}){return e==="cover"?a(Yn,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(Xk,"Pictu\
re");function tb({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:kn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(Xk,{option:i,stage:e}),m("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:Jk[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(tb,"OptionsCard");function up({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(up,"LevelCard");function nb({plan:e,game:t,pick:n,onPick:r,notes:s}){let i=e.shown,l=e.cards[i]??{};return i==="brief"?l.title?a(
eb,{brief:l}):null:i==="art"?a(Fg,{game:t,notes:s}):i==="level"?l.tuning?.length?a(up,{tuning:l.tuning}):null:l.options?.length?a(tb,{onPick:lo.includes(i)?r:null,options:l.options,pick:n,stage:i}):null}
o(nb,"StageCard");function rb({children:e}){let t=L(null);return D(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(rb,"PlanTail");function Zk(e,t,n){let r=lo.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${kn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${il}${s}. Skip the rest of the reviews and build the\
 game.`:`${il}${s}.`}o(Zk,"approvalMessage");function eS(e,t,n){let[r,s]=N(null),i=e?JSON.stringify(e):null,l=o(()=>i?Sn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return D(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(eS,"usePlan");function ob({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,f]=eS(p,u,p&&u?r?.items?.length??0:0),[b,g]=N(!1),[y,x]=N(null),[S,w]=N({}),K=h?.shown??null;if(D(()=>{x(null),w({})},
[K]),D(()=>{p&&!u&&c()},[u]),!h)return null;let A=h,v=lo.includes(K)?A.cards[K]?.options??[]:[],C=!!K&&!u,M=Object.keys(S).length,R=C&&K==="art",E=C&&K==="level"?A.cards.level?.tuning??[]:[],k=o(async T=>{
let P=await Sn({action:"approve",...p,pick:y,rest:T,review:A.review,stage:K}).catch(()=>null);P?.ok?s(Zk(A,y,T)):O.notify({kind:"error",message:P?.error??"Could not approve it."}),f()},"approve"),_=null;
return A.building?_=a(Hg,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:A}):C&&!(l&&E.length)&&(_=a(nb,{game:t,notes:S,onPick:x,pick:y,plan:A})),{ask:A.questions.length&&!u?a(Vg,{onSend:o(T=>{
s(T)},"onSend"),questions:A.questions},A.questions.join(`
`)):null,notes:R?S:null,onNotes:R?w:null,placeholder:C?"Or say what to change…":null,review:C?a(Jg,{notes:M,onApprove:o(T=>{k(T)},"onApprove"),onNotes:o(()=>{s(Gg(S)),w({})},"onNotes"),plan:A,ready:!v.
length||y!=null}):null,sheet:a(Yg,{plan:A}),track:a(Qg,{onWork:o(()=>g(!b),"onWork"),plan:A,work:b}),view:{aside:E.length?a(up,{tuning:E}):null,quiet:!b,tail:_?a(rb,{children:_},A.building?"build":K):
null}}}o(ob,"usePlanSession");var sb=0,bi=It(!0),Tr=It({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),ib=me(null),lb=me(null),cb=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function tS(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||O.state.gateway.get()!=="open"||!t.isActive()||cb(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?O.requestProfile(i.route,Ln,c,d):O.request(Ln,c,d),"queryFn")}).catch(
()=>{})}o(tS,"recoverOpen");function db(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[q,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:cb(l)+ +(l.state.fetchStatus!=="idle")}]));lb.set({target:t,isCurrent:n,attempts:i})}
o(db,"recoverPlayerOpens");function ab(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(ab,"unavailable");function us({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=Fe(bi)&&d,h=De(),f=ee(lb);ee(O.state.connectionId??ib),ee(O.state.profile??ib);let b=Oe(),[g,y]=N(null),[x,S]=N(()=>({target:c,visit:b,id:t,reload:n,enabled:r,empty:ab(s,null),
key:++sb})),[w,K]=N(null),A=g?.key===x.key?g:null,v=ab(s,A),C=l&&u?ds(s,A):null,R=x.visit!==b&&(!A||c===null&&x.visit.connectionId!==b.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==
r||x.empty!==v||C&&C!==x.build,E=R&&r&&!!A&&w!==x.key,k=R&&!E?{target:c,visit:b,id:t,reload:n,enabled:r,empty:v,build:C,key:++sb}:x;k!==x&&S(k),D(()=>{E&&xa(()=>K(x.key))},[E,x.key,c,t,n,C]);let _=le(
()=>[q,"player",...e?[e]:[],k.id,k.reload,k.key],[e,k]),T=ye({queryKey:_,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:P,buildId:B,romSha256:G,builtAt:F}=T.
data??{};return D(()=>{if(!r||!u||!f)return;let U=h.getQueryCache().find({queryKey:_,exact:!0}),W=f.attempts.get(U);W&&(f.attempts.delete(U),tS(h,U,k.id,W,f))},[r,u,f,h,_,k.id]),D(()=>{r&&P&&y({key:k.
key,url:P,buildId:B,romSha256:G,builtAt:F})},[k.key,r,P,B,G,F]),{player:T,opened:`${k.target}:${k.id}:${k.reload}`}}o(us,"usePlayerQuery");var nS={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function mp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(mp,"targetKind");function bl(e,t){let n=mp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":nS[n]??"Part of the screen"}o(bl,"targetLabel");function pb(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(pb,"targetRect");async function _r(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await mt(xm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:$e(n,"save screenshots")}}}o(_r,"saveCapture");function rS(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(rS,"annotationText");async function xl(e,t,n,r=()=>!0){if(!t||Et(t)||!r())return;let{path:s,failure:i}=await _r(t,typeof n.image=="string"?n.image:"");r()&&(await xn(e,t,rS(t,n,s),r),i&&O.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(xl,"annotateGame");async function yl(e,t,n,r=()=>!0){if(!t||Et(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await _r(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await xn(e,t,c,r),l&&O.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(yl,"askAboutGame");function ub(e){let[t,n]=N({}),r=e.frame.annotating;return D(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Ce((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(ot.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(ot.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(ot.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(ot.MARK_REMOVE,{id:s}),"remove")}}o(ub,"useA\
nnotate");function mb(e){let t=pb(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(mb,"markPosition");function oS(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${mp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(oS,"markDetail");async function fb({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){O.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await _r(t,d.image)),!!l())){if(!i()){c(u);return}sS({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(fb,"sendMarks");function sS({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${bl(u.
name,u.role)}`,image:u.image,detail:oS(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);Qa(e,d,p),l&&O.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(sS,"attachMarks");var hb="[role^=menuitem]";function fp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=N(!1),d=L(null),p=L(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return D(()=>{if(!l)
return;let h=o(b=>{d.current?.contains(b.target)||c(!1)},"away"),f=o(b=>{b.key==="Escape"&&(b.stopPropagation(),u())},"escape");return d.current?.querySelector(hb)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",f,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(j,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):sl(h,h.currentTarget,hb),"onKeyDown"),role:"menu",children:r.map(h=>m("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(j,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(j,{name:"check",size:12}):null]},h.id))}):null]})}o(fp,"BarMe\
nu");var Ir=Object.freeze(["fit",2,3,4]),wl=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),iS=o(e=>({width:Xr*e,height:Oo*e}),"screenAt"),aS=o(e=>{let t=Xr*e/kf;return{width:t,height:t/Af}},"deviceAt");function lS(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(lS,"largestStep");function gb(e,t,n){let r=e==="device"?aS:iS,s=lS(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Ir.filter(l=>l==="fit"||l<=s)}}o(gb,"playerSize");function Cn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(j,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(Cn,"BarButton");function bb({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:f,onFull:b,onClose:g}){let y=s.find(x=>x.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
fp,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===y.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:y.name}):null,a(Cn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Cn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${he}`,onClick:u}),a(Cn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(Cn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(Cn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(fp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Ir.map(x=>({id:x,checked:n.scale===x,disabled:!l.includes(x),label:wl(x)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${he}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(x=>{Ir.includes(x)?r({scale:x}):x==="ask"?p():f(x)},"onPick")}),a(Cn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:b}),a(Cn,{icon:"close",label:"\
Close the game",local:!0,onClick:g})]})}o(bb,"ControlBar");function xb({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(j,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Cn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Cn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(xb,"AnnotateBar");function cS({mark:e,onColor:t}){let n=L(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(cS,"Colors");function dS({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:bl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:mb(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(j,{name:"close",size:12})})]}),e.colors?.length?
a(cS,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(dS,"MarkCard");function yb({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(dS,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${he}. Change its colours here to try them on the frozen frame.`})]})}o(
yb,"AnnotatePanel");var pS=12,wb=o(e=>String(e).trim().toLowerCase(),"keyOf"),uS={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},vb={failed:0,untested:1,review:1,todo:2};function mS(e){
let t=o((s,i)=>(s??[]).map(l=>({key:wb(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${wb(s.id)}`,text:Js(s),state:uS[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>vb[s.state]-vb[i.state])}o(mS,"reportChecks");var hp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function Ab(e,t,n={}){
let r=n[t]??hp(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,f])=>Number(h)>=Number(l)&&Number(h)<t&&f.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of mS(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(Ab,"checklist");function kb(e,t,n,r){let s=e[t]??hp(),i={...s.ticks};return r?i[n]=!0:delete i[n],Eb(
{...e,[t]:{...s,ticks:i}})}o(kb,"withTick");function Sb(e,t,n,r){let s=e[t]??hp(),i={...s.ticks};return delete i[n],Eb({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(Sb,"withReport");function Eb(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,pS).map(n=>[n,e[n]]))}o(Eb,"trim");function Kb(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(Kb,"promptFor");function Cb(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(Cb,"messageFor");var Nb="playtest",fS=40,Bb=o(e=>{let t=e.storage.get(Nb,null);return t&&typeof t=="object"?t:{}},"readAll"),tr=new Map,gp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function Rb(e,t,n){for(let[
r,s]of[...tr]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(tr.delete(r),tr.set(gp(e,t,n,d,p),s))}}o(Rb,"bindPlaytest");function hS(e){let t=tr.get(e)??me({entries:[],sending:!1});return tr.delete(
e),tr.set(e,t),tr.size>6&&tr.delete(tr.keys().next().value),t}o(hS,"sessionFor");function gS(e,t,n,r){let s=Bb(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?kb(i,n,c.key,!0):Sb(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(Nb,Object.fromEntries([...l.slice(-(fS-1)),[t,i]]))}o(gS,"remember");function Mb({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=N(()=>hS(s)),{entries:p,sending:u}=ee(d),h=L(!1);D(()=>(h.current=!0,()=>{h.current=!1}),[]);let f=p.map(([,w])=>w).filter(w=>w.text.trim()),b=Bb(e)[t.id],
g=le(()=>Ab(r,n,n?b:{}),[r,n,b]),y=g.filter(w=>["fixed","failed","untested","review"].includes(w.state)),x=o((w,K)=>{let A=d.get();if(A.sending)return;let v=new Map(A.entries);K?v.set(w,K):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),S=o(async()=>{if(!l()||d.get().sending||!f.length)return!1;let w=c.current,K=o(()=>h.current&&w&&c.current===w&&l(),"current"),A=[];d.set({entries:p,sending:!0});
try{for(let[M,R]of f.entries()){if(!R.image)continue;if(!K())return!1;let{path:E,failure:k}=await _r(t,R.image);if(!E)return O.notify({kind:"warning",message:"Could not attach frame: "+k}),!1;let _="F\
rame "+(M+1);A.push({path:E,name:_,image:R.image,detail:_+" for item "+(M+1)+": "+E})}if(!K())return!1;let v=Cb(t,n,f);return await i(v,v,A,{mustLand:!0,retryInPlayer:!0,onBound:Th})?(d.set({entries:[],
sending:!1}),n&&gS(e,t.id,n,f),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:f,items:g,pending:y,update:x,drafts:new Map(p),sending:u,send:S}}o(Mb,"usePlaytest");var xi=o((e,t)=>({x:Math.max(0,Math.min(Xr-1,Math.floor(e))),y:Math.max(0,Math.min(Oo-1,Math.floor(t)))}),"position");function bp({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Xr*100+"%",top:(e.y+.5)/Oo*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(bp,"Pin");function Pb({capture:e,cancel:t}){let[n,r]=N(e.pin),s=L(null);return D(()=>{s.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??xi(80,72);r(xi(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[m("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??xi(80,72):xi(Xr*(c.clientX-d.left)/d.width,Oo*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(bp,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:xi(80,72)),children:[a(j,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(Pb,"PinEditor");var Nn={key:null,text:"Report issue"},Tb={text:"",image:"",pin:null},bS=o(e=>e.state!=="done"&&e.state!=="reported","available");function _b({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(bp,{point:e.pin})]}):null}o(_b,"Thumbnail");function xS({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return m(At,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>m("div",{className:"cs-pt-row cs-pt-answer",children:[a(_b,{answer:l}),m("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Nn),children:a(j,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(j,{name:"trash",size:14})})]},l.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(j,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(j,{name:"send",size:14}),
"Send feedback"]})]})]})}o(xS,"Review");function yS({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(bS(i)?i.
state==="todo"?1:0:2)===r);return s.length?m("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(j,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(yS,"CheckList");function Ib(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:f,items:b,pending:g,update:y,send:x,sending:S}=Mb(e),[w,K]=N("question"),[A,v]=N(null),[C,M]=N(!1),R=L(null),[E,k]=N(!1),_=L(null),T=L(null),P=g.filter(ue=>!f.get(ue.key)?.text.trim()),B=A??P[0]??
g[0]??Nn,G=B===Nn,F=f.get(B.key)??Tb,U=G?{text:Nn.text,replies:[]}:Kb(B,s),W=w==="review"&&h.length>0,H=w==="list"||!W&&!A&&!g.length&&b.length>0,$=g.findIndex(ue=>ue.key===B.key),re=!C&&!G&&g.slice($+
1).find(ue=>!f.get(ue.key)?.text.trim()),J=h.length,Y=S||E,ne=c&&G&&!H&&!W;ae(()=>{ne&&(R.current=f.get(null))},[ne]);let ie=o((ue,Se=!1)=>{v(ue),M(Se),K("question"),d(!0)},"select"),oe=o(()=>{K("revi\
ew"),d(!0)},"showReview"),ve=o(ue=>{v(B);let Se={item:G?null:B,question:U.text,...F,...ue},Qe=Se.choice==="Other"?"":Se.choice;Se.text=[Qe,Se.note?.trim()].filter(Boolean).join(" · "),y(B.key,Se)},"c\
hange"),I=o(()=>{re?ie(re):J?oe():(v(null),d(!1))},"next"),Q=o(async(ue,Se=B)=>{let Qe=p.current,et=f.get(Se.key);k(!0);try{let Ie=ue&&et?.image||await t.snap();if(!Qe||p.current!==Qe)return;if(!Ie){O.
notify({kind:"warning",message:"The game frame could not be captured."});return}let Le=o(te=>y(Se.key,{...Tb,item:Se===Nn?null:Se,question:Se===Nn?Nn.text:U.text,...et,image:Ie,pin:te}),"apply");v(Se),
ue?l({image:Ie,pin:et?.pin,apply:Le}):Le(null)}finally{k(!1)}},"capture"),Z=o(()=>{ie(Nn),n&&!f.get(null)?.image&&Q(!1,Nn)},"reportIssue"),ce=o(()=>{y(null,R.current),v(null),C?oe():d(!1)},"cancelIssu\
e"),fe=o(async()=>{await x()&&(v(null),K("question"),d(!1))},"submit");D(()=>{if(!c||!T.current)return;let ue=T.current;return vt(()=>ue.scrollIntoView?.({block:"nearest"}),ue)},[c]);let ke=G||F.choice===
"Other"||F.addNote||F.image||C;D(()=>{c&&ke&&!Y&&!W&&!H&&_.current?.focus()},[c,ke,Y,W,H,B.key]);let qe=J?m("button",{type:"button",className:"cs-b-link",onClick:oe,children:[a(j,{name:"note",size:14}),
" Review (",J,")"]}):null;if(!c)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"cs-b-pm-btn","aria-label":"Playtest",onClick:()=>ie(null),children:[a(j,{name:"c\
hecklist",size:14}),"Playtest",P.length?a("span",{className:"cs-pt-badge",children:P.length}):null]}),i?a("span",{className:"cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),qe,m(
"button",{type:"button",className:"cs-ip-btn",disabled:Y,onClick:Z,children:[a(j,{name:"flag",size:14}),"Report issue"]})]});let we=o(()=>{P.length?ie(P[0]):b.length?K("list"):d(!1)},"back"),Me=o(ue=>{
y(ue.item?.key??null,null),J===1&&ie(ue.item??Nn)},"remove");return m("fieldset",{ref:T,className:"cs-pt-panel",disabled:Y,"aria-label":"Playtest",children:[m("div",{className:"cs-b-pm-review",children:[
a("b",{children:W?"Review feedback":H?"All checks":G?"Report issue":"Playtest"}),W&&r?m("span",{className:"cs-b-bn",children:["Build #",r]}):null,!H&&!W&&$>=0?m("span",{className:"cs-pt-progress",children:[
$+1," of ",g.length]}):null,a("span",{className:"cs-grow"}),!W&&!H&&b.length?m("button",{type:"button",className:"cs-b-link",onClick:()=>K("list"),children:["All checks (",b.length,")"]}):null,W?null:
qe,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(j,{name:"chevron-down",size:14})})]}),W?a(xS,{answers:h,edit:ue=>ie(ue,!0),remove:Me,send:fe,
enabled:u,back:we}):H?a(yS,{items:b,choose:ue=>ie(ue)}):m(At,{children:[G?null:m(At,{children:[a("div",{className:"cs-pt-question",children:U.text}),a("div",{className:"cs-pt-row",children:[...U.replies,
"Other"].map((ue,Se)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":F.choice===ue,onClick:()=>ve({choice:ue,outcome:ue==="Other"?null:Se===0?"works":"issue"}),children:ue},ue))})]}),
ke?m("div",{className:"cs-pt-entry",children:[a(_b,{answer:F}),a("textarea",{ref:_,"aria-label":"Playtest feedback",maxLength:1e3,placeholder:"What happened?",rows:2,value:F.note??"",onChange:ue=>ve({
note:ue.target.value,addNote:!0})}),F.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove frame",onClick:()=>ve({image:"",pin:null}),children:a(j,{name:"close",size:14})}):null]}):
null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{Q(!0)},children:[a(j,{name:"location",size:14}),F.pin?"Edit pin":"Pinpoint"]}),F.
image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{Q(!1)},children:a(j,{name:"device-camera",size:14})}),!ke&&F.choice?m("button",{type:"bu\
tton",className:"cs-ip-btn",onClick:()=>ve({addNote:!0}),children:[a(j,{name:"note",size:14}),"Add note"]}):null,a("span",{className:"cs-grow"}),G?a("button",{type:"button",className:"cs-ip-btn",onClick:ce,
children:"Cancel"}):F.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(B.key,null),children:"Clear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:I,children:"Skip"}),F.text.
trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:I,children:[re?"Save & next":"Review",a(j,{name:"arrow-right",size:14})]}):null]})]})]})}o(Ib,"PlaytestPanel");var wS=["Left","Up","Down","Right"],vS=["A","B","Start","Select"];function AS(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of wS){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===$s[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...vS.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(AS,"rows");function Db({controls:e,bindings:t=$s,frameRef:n,active:r}){let[
s,i]=N([]);return D(()=>{if(!r){i([]);return}let l=o(c=>{if(!n.current||c.source!==n.current.contentWindow)return;let d=c.data;d?.cs===Kt.KEYS&&Array.isArray(d.keys)&&i(d.keys.slice(0,12)),d?.cs===Kt.
LISTENING&&i([])},"listen");return window.addEventListener("message",l),()=>window.removeEventListener("message",l)},[r,n]),a("aside",{className:"cs-pc","aria-label":"PC controls",children:m("div",{className:"\
cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[a(j,{name:"record-keys",size:16}),"PC controls"]}),AS(e,t).map(({label:l,button:c,keys:d,pad:p})=>m("div",{className:"cs-pc-row",children:[
m("div",{className:"cs-pc-name",children:[l||c,l&&l!==c?a("span",{children:c}):null]}),a("div",{className:"cs-pc-caps",children:d.map(u=>a("div",{className:p?"cs-pc-pad":"",children:u.map(h=>a("kbd",{
className:r&&s.includes(h)?"held":"",children:h},h))},u[0]))})]},c))]})})}o(Db,"PcControls");var Fb="inlinePlayer",Ob={view:"screen",scale:"fit",finish:"",panel:!1},xp=me(null);function Lb(e){let t={...Ob,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Ir.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Ob.finish,panel:t.panel===!0}}o(Lb,"clean");var Gb=o(e=>xp.get()??Lb(e.storage.get(Fb,null)),"current");function vl(e){
let t=ee(xp)??Gb(e),n=Ce(r=>{let s=Lb({...Gb(e),...r});e.storage.set(Fb,s),xp.set(s)},[]);return[t,n]}o(vl,"usePlayerPrefs");async function kS({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await _r(e,n);s()&&(i?Qa(t,[{key:i,path:i,name:"this frame"}],r):(Uo(t,r),O.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(kS,"attachFrame");async function jb({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await kS({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(jb,"askAboutMoment");var SS=300,ES=220,zb=176,Ub=16,KS=760,CS=.74;function NS(e){let[t,n]=N({width:0,height:typeof window>"u"?800:window.innerHeight});return ae(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=vt(s,r);return window.addEventListener("resize",s),s(),()=>{i?.(),window.removeEventListener("resize",s)}},[]),t}o(NS,"useRoom");function BS(e){let[t,n]=N(!1);
return D(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},
[]),t}o(BS,"useFullScreen");function ms({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,onFrame:d}){let p=`build:${t.id}`,u=ee(jt),h=u===p,f=Fe(ua);D(()=>{(u===null||u==="page")&&zt(
p)},[u,p]),D(()=>()=>yn(p),[p]);let[b,g]=N(0),[y,x]=vl(e),S=f(),w=Fe(bi)&&S,{key:K,canUseBackend:A}=Fe(Tr),{player:v,opened:C}=us({scope:"build",id:t.id,reload:b,game:t,queryFn:ma(t.id,f),enabled:h,canRequest:S,
followBuild:!0,target:K}),M=L(null),R=L(null),E=Ce(Ge=>{R.current=Ge,d(Ge)},[d]),k=L(null),_=`${C}:${v.data?.buildId??v.data?.romSha256}`,T=h&&v.data?.url?`${_}:${v.data.url}`:null,P=L([]);D(()=>{let Ge=P.
current.filter(ze=>ze.frame===R.current);if(P.current=w?[]:Ge,w)for(let ze of Ge)ze.submit()},[T,w]);let[B,G]=N(null),F=B&&B.frame===T&&h?B:null,U=fr({ctx:e,frameKey:T,frameRef:R,scopeRef:M,visible:h&&
!F}),W=ub(U),{aside:H}=Fe(Nr),[$,re]=N(()=>!H&&y.panel),[J,Y]=N(!1),ne=NS(M),ie=BS(k),oe=!!H&&!W.active&&!$,ve=ne.width<(W.active?KS:zb+320+2*Ub),I=gp(K,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),
Q=L(y.panel);D(()=>{Q.current!==y.panel&&(Q.current=y.panel,re(y.panel))},[y.panel]),D(()=>G(null),[T,I]),D(()=>{if(!W.active)return;let Ge=o(ze=>{ze.key==="Escape"&&!ze.target?.closest?.("textarea, i\
nput")&&W.cancel()},"escape");return window.addEventListener("keydown",Ge),()=>window.removeEventListener("keydown",Ge)},[W.active]);let Z=v.data?.skins??[],ce=L(null),fe=o(Ge=>Z.some(ze=>ze.id===Ge),
"has"),ke=ce.current?.frame===T?ce.current.id:null,qe=fe(y.finish)?y.finish:ke??v.data?.skin??"";fe(qe)&&(ce.current={frame:T,id:qe});let we=le(()=>`view=${y.view}&color=${qe}`,[T]),Me=!!v.data?.url&&
U.frame.ready,ue=o(()=>{U.send(ot.VIEW,{view:y.view}),U.send(ot.FINISH,{id:qe})},"sync");D(()=>{Me&&ue()},[Me,y.view,qe]);let Se=$&&!F&&!W.active,Qe=ve?0:oe?ES:W.active?SS:zb,et=ie?{width:screen.width,
height:screen.height}:{width:Math.max(160,ne.width-Qe-2*Ub),height:Math.max(144,Math.round(ne.height*(Se?.38:CS)))},Ie=gb(y.view,y.scale,et);D(()=>{oe&&M.current?.scrollIntoView?.({block:"end"})},[oe,
Ie.height]);let Le={onAsk:o(()=>{jb({bridge:U,game:t,stored:n,canUseBackend:A})},"onAsk"),onAnnotate:W.start,onShot:o(()=>U.press("screenshot"),"onShot")},te=o(async()=>{let Ge=R.current;if(Ge){Y(!0);
try{await fb({bridge:U,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:A,sameFrame:o(()=>R.current===Ge,"sameFrame"),defer:o(ze=>P.current.push({frame:Ge,submit:ze}),"defer")})}finally{Y(
!1)}}},"done"),ge=a(Db,{controls:t.card?.controls,bindings:U.frame.buttons,frameRef:R,active:Me&&!F&&!U.frame.paused},_),_e=W.active?a(yb,{annotate:W,layout:ve?"tabs":"side"}):oe?m("div",{className:"c\
s-ip-aside",children:[ge,H]}):ge,be=v.data?.url&&a(Ib,{bridge:U,build:i?.n,canUseBackend:A,ctx:e,enabled:w&&Me,frameRef:R,game:t,note:r,onSend:l,open:$,ready:Me,report:s,sessionKey:I,setOpen:re,onPin:o(
Ge=>G({...Ge,frame:T}),"onPin")},I),se=W.active?a(xb,{busy:J,count:W.marks.length,onCancel:W.cancel,onDone:o(()=>{te()},"onDone"),title:t.title}):a(bb,{...Le,fits:Ie.fits,finish:qe,frame:U.frame,build:i?.
n,onClose:c,onFull:o(()=>{k.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Ge=>Ge==="restart"?U.press("restart"):U.press("record-video"),"onMore"),prefs:y,ready:Me,setPrefs:x,skins:Z,
title:t.title}),Je=h?m("div",{className:F?"cs-ip-stage marking":"cs-ip-stage",children:[a(Mr,{game:t,onRefresh:o(()=>g(Ge=>Ge+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-\
ip-screen","data-view":y.view,inert:F?!0:void 0,ref:k,children:a("div",{className:"cs-ip-fit",style:{width:`${Ie.width}px`,height:`${Ie.height}px`},children:a(Pr,{ctx:e,frameKey:_,frameRef:E,game:t,player:v,
query:we,ready:Me,visible:!0})})}),F?a(Pb,{capture:F,cancel:o(()=>G(null),"cancel")}):null]}):a(ps,{onBring:o(()=>zt(p),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.
title}`,className:`cs-ip${ve?" narrow":""}${Se?" testing":""}`,ref:M,children:[F?null:se,m("div",{className:"cs-ip-body",children:[Je,ve?null:_e]}),ve?_e:null,a("div",{hidden:!!(F||W.active||!h),children:be})]})}
o(ms,"InlinePlayer");var RS=new Set(["project_create","project_create_blank","project_select"]);function Wb(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(RS.has(lt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Wb,"rootOf");var Al=/\s*\((recommended|suggested)\)\s*$/i;function MS({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=N({}),[l,c]=N({}),[d,p]=N(!1),u=r.every(g=>s[g.qid]),h=o((g,y)=>i(x=>({...x,[g]:y})),"pick"),f=L(null);D(()=>{let g=o(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let S=Number(y.key),w=r.find(A=>!s[A.qid])??r[r.length-1],K=Array.isArray(w?.choices)?w.choices:[];S>=1&&S<=K.length&&(y.preventDefault(),h(w.qid,K[S-1]))},
"onKey");return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[s]);let b=o(async()=>{p(!0);try{await jd(e,t,s)}finally{p(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((g,y)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
g.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(g.choices)?g.choices:[]).map((x,S)=>{let w=Al.test(x),K=x.replace(Al,"");return m("button",{"aria-pressed":s[g.qid]===x,className:"\
cs-b-choice",onClick:o(()=>h(g.qid,x),"onClick"),type:"button",children:[a("kbd",{children:S+1}),a("span",{className:"cs-grow",children:K}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let S=x.target.value;c(w=>({...w,[g.qid]:S})),h(g.qid,S.trim()?S:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[g.qid]??""})]},g.qid)),m("div",{className:"cs-row",children:[a(z,{disabled:!u||d,onClick:o(()=>{b()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${he} is waiting for you`}),a(z,{onClick:o(()=>An(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(MS,"BuildQuestions");function qb({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ei[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(j,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${he} needs your OK`:`${he} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(i=>a(z,
{onClick:o(()=>{jd(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ei[i]},i)),a("span",{className:"cs-grow"}),a(z,{onClick:o(()=>An(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(MS,{item:t,stored:e})]})}o(qb,"BuildPromptCard");function $b({chat:e,onStop:t}){let n=tn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(f=>f.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${he} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${he} is ${Bt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${he} is writing`:e.activity==="compacting"?`${he} is tidying up the conversation`:e.activity==="prepa\
ring"?`${he} is getting the next step ready`:`${he} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${he} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:ni(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(z,{onClick:o(()=>An(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(z,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o($b,"BuildStatus");var PS=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Hb(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(PS)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(Hb,"readingPlace");var kl=new Map;function Yb(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
kl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):kl.delete(e)}o(Yb,"keepPlace");function yp(e,t,n){let r=t.findIndex(s=>s.key===kl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(yp,"placeLimit");function Qb(e,t){let n=kl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Qb,"returnToPlace");function Vb(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Vb,"firstSend");function Jb(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Jb,"settleEntries");var TS={added:"+",changed:"~",removed:"−"};function Xb(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(es(r)?r:ts(t,r));return s?{path:s,version:n,kind:Jn(s),step:e.text}:null}o(Xb,"changeImage");
function Zb(e,t){let n=ll(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Xb(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&op.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:ft(u),unlisted:!0,image:Xb({asset:u,text:ft(u)},t,c)}))],edited:l,primary:i}}o(Zb,"buildCardArt");function _S({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=br(t?e:null,c),u=br(e,d),h=Fe(Ut),[f,b]=N(null),g=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!g&&!s)return null;let y=u.asset.sprite?.name||u.asset.name,
x=o(async()=>{b("busy");try{let K=await Pe(Vu,{path:e,root:h,version:p.asset.versionId},2e4);if(!K?.ok)throw new Error(K?.error??"It could not be put back.");Aa(e,K.path),b("undone")}catch(K){b(null),
O.notify({kind:"error",message:`Could not undo ${y}: ${pe(K).message}`})}},"undo"),S=o((K,A,v)=>a("button",{"aria-label":g?`Look closer at ${A.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(C=>i?.({path:e,version:v?d:c,kind:Jn(e),step:A},C.currentTarget),"onClick"),type:"button",children:a(Sr,{loaded:K})}),"side"),w=g&&r&&f!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[g?S(p.asset,"Before",!1):null,g?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,S(u.asset,g?"A\
fter":y,!0),g?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&f!=="undone"?a(z,{disabled:f==="busy",onClick:o(()=>b("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&f!==
"undone"?a(z,{disabled:f==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),w&&f==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(z,{onClick:o(()=>l?.(`I put back the earlier version of ${ft(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(_S,"BeforeAfter");function ex({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:TS[e.kind]??"~"}),e.image?a(so,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(ex,"ChangeRow");function IS({change:e,onOpen:t}){let{state:n}=br(e.image.path,
e.image.version);return n==="none"?null:a(ex,{change:e,onOpen:t})}o(IS,"UnlistedRow");function DS({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?IS:
ex,{change:n,onOpen:t},r))})}o(DS,"ChangeList");function tx({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(j,{name:e,size:13})})}o(tx,"Mark");function wp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>m("li",{children:[a(tx,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(wp,"Lines");function fs({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(fs,"Section");function nx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:f,playLabel:b}){let[g,y]=N(!1),x=s?.state==="failed",{changes:S,edited:w}=e,{tested:K,failed:A,untested:v}=Lf(l),C=l?.notes??
[],M=l?.difficulty,R=i.unfinished,E=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?ft(t):"Done"),k=l?.summary,_=[...new Set([t,...w])].filter(Boolean),T=[[K.length,"check","ok","play-tested"],
[A.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[C.length,"warning","warn",C.length===1?"note":"notes"]].filter(([F])=>F),P=k||S.length||T.length||M||R||n,B=_.map(F=>a(_S,
{actions:d&&!u,alone:!s&&F===t,from:i.startedAt,onOpen:h,onSend:f,path:F,to:i.endedAt},F)),G=p&&!x;return m("div",{className:x?"cs-b-bc bad":G?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...G?B:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:G?E:void 0,children:E}),x?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?Qo(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,R?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
b]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...G?[]:B,T.length?a("ul",{className:"cs-b-bc-counts",
children:T.map(([F,U,W,H])=>m("li",{children:[a(tx,{icon:U,tone:W}),a("b",{children:F}),a("span",{children:H})]},H))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>f?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${he} to fix it`})}):null,P?m("button",{"aria-expanded":g,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>y(!g),"onClick"),type:"button",children:["Details",a(j,{name:g?"chevron-down":"chevron-right",size:11})]}):null]}),g?m("div",{className:"cs-b-bc-details",children:[k?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:k}):null,R?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[R.reason,R.notCurrent,...R.notVerified].
filter(Boolean).map((F,U)=>a("p",{children:F},U))]}):null,S.length?a(fs,{heading:S.every(F=>F.kind==="added")?"Made":"Changed",wide:!0,children:a(DS,{changes:S,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,K.length?a(fs,{heading:"Play-tested",wide:!0,children:a(wp,{icon:"check",lines:K,tone:"ok"})}):null,A.length?a(fs,{heading:"Failed",wide:!0,children:a(wp,{icon:"close",
lines:A,tone:"bad"})}):null,v.length?a(fs,{heading:"Not tested",children:a(wp,{icon:"circle-large",lines:v,one:!0})}):null,C.length?a(fs,{heading:"You might notice",children:C.map((F,U)=>a("p",{children:F},
U))}):null,M?a(fs,{heading:"Difficulty",children:a("p",{children:M})}):null]}):null]})}o(nx,"BuildCard");function rx({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>Uo(e,n),"onClick"),type:"button",children:n},n))})}o(rx,"NextSteps");function ox({frames:e,onOpen:t}){let[n,r]=N(0),[s,i]=N(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Wt(c.path,c.version),p=l===e.length-1;return D(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(so,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(j,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(ox,"FrameReplay");function sx({helper:e,now:t}){let n=Zn(e,t),r=wg(e),s=[e.model?["Model",st(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Br(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(sx,"HelperCard");function Sl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=yg(e),time:c=null}){let[d,p]=N(!1),u=fl[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(po,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Br(Zn(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
j,{name:"chevron-right",size:12})})]}),d&&s?a(sx,{helper:e,now:t}):null]})}o(Sl,"HelperRow");function OS({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(OS,"Summary");function ix({helpers:e,stored:t,picked:n=null}){
let[r,s]=N(!1),i=e.some(d=>d.status==="working"),l=tn(i),c=e.map(d=>a(Sl,{helper:d,now:l,onOpen:o(()=>Ia(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(po,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(OS,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Br(vg(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(j,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(ix,"HelperGroup");function ax({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Sl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Ia(n,e.helper):null,time:Qo(t),title:s})})}o(ax,"HelperNotice");function lx({helpers:e,stored:t}){let[n,r]=N(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await Fa(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(z,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(lx,"HelperWaiting");var GS="800px 0px",cx=new WeakMap;function FS(e,t){let n=e.closest(".cs-b-tx"),r=cx.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:GS})},cx.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(FS,"whenNear");function dx(){let e=L(null),[t,n]=N(
typeof IntersectionObserver!="function");return D(()=>t||!e.current?void 0:FS(e.current,()=>n(!0)),[t]),[e,t]}o(dx,"useNearView");var LS=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function px(e){let[t,n]=N({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
LS()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(px,"useFoldBody");var El="cs-b-fold";function jS({text:e}){let t=L(null),[n,r]=N(!1),[s,i]=N(!1),l=L(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ae(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),ae(()=>vt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(El,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(jS,"Thought");function Kl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(j,{name:t?"thinking":"comment",size:12})}),t?a(jS,{text:e.text.trim()}):
a(Qt,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(Kl,"Said");function zS({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(j,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Al,"")},r))}):null]})}o(zS,"Answered");function fo({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?ni(e-t):""}),n]})}o(fo,
"TraceRow");function US({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Ha,{asset:n})},`${n.path}\
#${n.version}`))})}o(US,"AssetStack");function yi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Zi(),[u,h]=ii(c&&`fold:${c}`,null),f=u?.live===
t?u.shown:t&&!d,b=px(f&&e.entries.length>0),g=L(null),y=L(!1);ae(()=>{let E=g.current?.parentElement.nextElementSibling;!f&&y.current&&(y.current=!1,g.current.focus()),E&&(E.inert=!f)},[f]);let x=e.steps.
length,S=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(j,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),K=n&&r?Yo(r-n):null,A=t?e.running?Bt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(E=>E.type==="thought")?"Thought":"Activity",C=new Map;for(let E of e.assets){let k=C.get(E.version)??
[];k.push(E),C.set(E.version,k)}let M=ll(e,i),R=b.drawn?e.entries.map((E,k)=>E.type==="step"?a(fo,{at:E.tool.startedAt,since:n,children:a(co,{assets:C.get(E.tool.id)??[],freshFrom:S,named:!0,onOpenAsset:l,
tool:E.tool})},E.tool.id??`step${k}`):a(fo,{at:E.item.at,since:n,children:E.type==="asked"?a(zS,{item:E.item}):a(Kl,{item:E.item,onOpenAsset:l,root:i,thought:E.type==="thought"})},`${E.type}${k}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":f?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":f,title:f?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:g,onClick:o(()=>h({live:t,shown:!f}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),A?a("b",{children:A}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(Vo,{since:n})}):K?a("span",{className:"cs-b-dur",children:K}):null,a(j,{name:f?"chevron-down":"chevron-right",size:12})]}),M.length&&!f?m("button",{"aria-la\
bel":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(E=>l?.(M[0],E.currentTarget),"onClick"),type:"button",children:[a(US,{assets:M}),a("\
span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),b.drawn?a("div",{className:b.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":f?"true":"false",onBlur:o(()=>y.current=!1,
"onBlur"),onFocus:o(()=>y.current=!0,"onFocus"),onTransitionEnd:b.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:R})})}):null]})}o(yi,"Worked");function ux({user:e,notice:t=null,stored:n}){return e.notice?a(ax,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(qa,{item:r},xr(r)))}):null,a("span",{children:e.text})]})}o(ux,"UserMessage");function WS({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:f,onClosePlayer:b,onFrame:g,onOpenAsset:y,onSend:x,isLast:S,helpers:w=null,pickedHelper:K=null}){let A=w?.helpers??[],v=lg(mi(e,d),w?.stepIds??
[]),C=A.filter(we=>we.status==="working"&&(we.waited||!t)),M=e.user,R=v.end,E=R?.at??null,k=t||e.items.length>0,_=M?.at??R?.startedAt??null,T=Fe(Nr).quiet,P=t||!T&&v.entries.length>0,B=R?.status==="co\
mplete"&&l?.state==="failed"?"error":R?.status??null,G=v.report,F=!t&&(l||G),U=t?null:Zb(v,d),W=l?.state==="failed"?null:U?.primary,H=v.frames,$=H.at(-1)??null,re=[...v.assets];for(let we of[...H,...pi(
v.replies,d),...U?.changes.map(Me=>Me.image)??[]])we&&!re.some(Me=>Me.path===we.path&&Me.version===we.version)&&re.push(we);let J=L(null);J.current=re;let Y=Ce((we,Me)=>{let ue=J.current,Se=ue.findIndex(
Qe=>Qe.path===we.path&&Qe.version===we.version);Se===-1?y([...ue,we],ue.length,Me):y(ue,Se,Me)},[y]),ne=h&&!s,[ie,oe]=dx(),ve=!t&&l?.state!=="failed"&&!W&&$?a(ox,{frames:H,onOpen:Y}):null,I=W?l?[]:[W]:
ve?H.map(we=>we.path):[],Q=null,Z=null;i&&c&&(s?Z=F?a("span",{children:`Playable again when ${he} finishes`}):null:ne?Q=a(ms,{onSend:x,build:l,ctx:p,game:c,note:v.note,onClose:b,onFrame:g,report:G,stored:u},
`player:${c.id}`):Kn(c)?Q=a(mo,{game:c,onPlay:f,state:"ready"}):Q=a(mo,{game:c,state:"unplayable"}));let ce=ne||F||W?null:Q,fe=F||W?a(nx,{art:U,primary:W,replay:ve,play:ne?null:Q,at:E,build:l,chatBusy:s,
isLast:S,line:!!l&&!i,onOpenAsset:Y,onSend:x,parts:{...v,startedAt:_??null,endedAt:R?.at??null},playLabel:Z,report:G}):ve,ke=v.outro.map((we,Me)=>a(Qt,{item:we,featuredPaths:I,onOpenAsset:Y,root:d},`o${Me}`)),
qe=m("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ie,children:[M?a(ux,{notice:w?.notice,stored:u,user:M}):null,...e.items.filter(we=>we.kind==="user"&&we.followup).map(
(we,Me)=>a(ux,{user:we},we.submission??`followup${Me}`)),k?m("div",{className:"cs-b-her",children:[M?.model&&r&&(M.model!==r.model||(M.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${st(
M.model).name}${M.effort?` · ${is(M.effort)}`:""}`}):null,...v.intro.map((we,Me)=>a(Qt,{item:we,featuredPaths:I,onOpenAsset:Y,root:d},`i${Me}`)),P?a(yi,{endedAt:R?.at??null,folded:T,foldKey:u&&`${u}:${e.
key}`,live:t,onOpenAsset:Y,parts:v,root:d,startedAt:_??n??(t?Date.now():null),status:B},"worked"):null,A.length?a(ix,{helpers:A,picked:K,stored:u},"helpers"):null,C.length?a(lx,{helpers:C,stored:u},"w\
aiting"):null,...ke,fe,ne?Q:null,ce&&v.note?m("div",{className:"cs-b-bc",children:[ce,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):ce,...v.errors.map(
(we,Me)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(j,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:we.
text}),S&&!s&&we.resend?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>x(we.resend.text,we.resend.shown,we.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):
null]},`e${Me}`)),v.buildFailed&&!t&&!F?m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(j,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"\
cs-small",children:v.buildFailed}),S&&!s?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`\
Ask ${he} to fix it`})}):null]}):null,R?.status==="interrupted"&&S&&!s?m("div",{className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still pl\
ays."}),a(z,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,S&&!s&&!t?a(rx,{stored:u,suggestions:G?.suggestions}):null]}):null]});
return a(Ad.Provider,{value:!oe,children:qe})}o(WS,"TurnView");var qS=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),mx=pr(WS,(e,t)=>qS(e.turn.items,t.turn.items)&&e.turn.user===t.
turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===
t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===
t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var hs=40,fx=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function hx({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let f=Fe(Nr),b=t?.items??[],g=le(()=>Xn(b),[b]),y=L(new Map),x=le(()=>{let I=new Map;for(let Q of al(g)){let Z=JSON.stringify(Q),ce=y.current.get(Q.key),fe=ce&&ce.sig===Z?ce.build:Q;y.current.set(Q.key,
{sig:Z,build:fe}),I.set(Q.index,fe)}return I},[g]),S=L(new Map),w=le(()=>{let I=new Map;for(let[Q,Z]of dl(g,t?.helpers)){let ce=JSON.stringify(Z),fe=S.current.get(Q);S.current.set(Q,fe&&fe.sig===ce?fe:
{sig:ce,bundle:Z}),I.set(Q,S.current.get(Q).bundle)}return I},[g,t?.helpers]),K=ee(Wo),A=le(()=>K?.stored===n?pl(w,K):null,[w,K,n]),v=Fe(Ut),C=L(null),M=L(!0),[R,E]=N(!1),[k,_]=N(()=>yp(n,g,hs)??hs),T=L(
!1),P=!!t?.busy;ae(()=>{let I=yp(n,g,hs);T.current=I!==null,M.current=I===null,_(I??hs),E(I!==null)},[n]),ae(()=>{Vb(b)||Jb(C.current)},[n,k]);let B=L(null);ae(()=>{let I=C.current;I&&(T.current?(T.current=
!1,Qb(n,I),F()):B.current!=null?(I.scrollTop=I.scrollHeight-B.current,B.current=null):M.current?I.scrollTop=I.scrollHeight:E(!0))},[b,t?.queued,k]);let G=L(null),F=o(()=>{G.current=Hb(C.current)},"not\
eReading");D(()=>{let I=C.current,Q=I?.firstElementChild;if(!Q||typeof ResizeObserver!="function")return;let Z=new ResizeObserver(()=>{let fe=G.current;B.current==null&&(M.current?I.scrollTop=I.scrollHeight:
fe?.node.isConnected&&(I.scrollTop+=fe.node.getBoundingClientRect().top-I.getBoundingClientRect().top-fe.offset,M.current=!!fe.closing&&fx(I),E(ke=>ke&&!M.current)))}),ce=o(fe=>{M.current=!1,G.current=
{...fe.detail,node:fe.target,offset:fe.target.getBoundingClientRect().top-I.getBoundingClientRect().top}},"hold");return Z.observe(Q),I.addEventListener(El,ce),()=>{Z.disconnect(),I.removeEventListener(
El,ce)}},[n]);let U=o(()=>{let I=C.current;I&&(M.current=fx(I),F(),Yb(n,I,M.current),M.current&&R&&E(!1))},"onScroll"),W=o(()=>{let I=C.current;M.current=!0,E(!1),I?.scrollTo?.({behavior:"smooth",top:I.
scrollHeight})},"jump"),[H,$]=N(null);D(()=>{if(!u)return;let I=g.findIndex(Z=>Z.key===u.key);if(I===-1)return;if(I<g.length-k){_(g.length-I);return}let Q=C.current?.querySelector?.(`[data-turn="${u.key}\
"]`);Q&&(h(null),M.current=!1,Q.scrollIntoView?.({block:"start"}),F(),$({node:Q}))},[u,k,g,h]),D(()=>{if(!H)return;let{node:I}=H;I.setAttribute("data-flash","true");let Q=setTimeout(()=>I.removeAttribute(
"data-flash"),1600);return()=>{clearTimeout(Q),I.removeAttribute("data-flash")}},[H]);let re=Fe(as),J=Ce((I,Q,Z)=>re({assets:I,index:Q,opener:Z}),[re]),Y=le(()=>{for(let I=g.length-1;I>=0;I-=1)if(rg(g[I]))
return I;return-1},[g]),ne=Math.max(0,g.length-k),ie=g.length-1,oe=le(()=>{let I=[],Q=null;return g.forEach((Z,ce)=>{I[ce]=Q,Z.user?.model&&(Q={model:Z.user.model,effort:Z.user.effort??""})}),I},[g]),
ve=ul(t);return a(fi.Provider,{value:ve,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:U,ref:C,children:m("div",{className:"cs-b-col",children:[ne>0?a("div",
{className:"cs-b-earlier",children:a(z,{onClick:o(()=>{let I=C.current;B.current=I?I.scrollHeight-I.scrollTop:null,_(Q=>Q+hs)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(ne,hs)} ea\
rlier messages`})},"earlier"):null,g.length?null:p,...g.slice(ne).map((I,Q)=>{let Z=ne+Q;return a(mx,{build:x.get(Z)??null,chatBusy:P,ctx:e,game:Z===Y?r:null,isLast:Z===ie,helpers:w.get(I.key)??null,pickedHelper:w.
get(I.key)?.helpers.includes(A)?A:null,latestBuild:Z===Y,live:P&&Z===ie,turnStartedAt:P&&Z===ie?t?.turnStartedAt??null:null,previousModel:oe[Z]??null,onClosePlayer:l,onFrame:c,onOpenAsset:J,onPlay:i,onSend:d,
playerOpen:Z===Y&&s,root:v,stored:n,turn:I},I.key)}),...Gd(t).map((I,Q)=>m("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.length?"Waiting · sent when \
you continue":`Queued · ${he} reads this when it finishes`}),a("span",{children:I.text})]},`q${Q}`)),t?.lost?.length&&!P?a($S,{chat:t,stored:n},"lost"):null,Y===-1&&(s||Kn(r))&&g.length&&!P?a("div",{
className:"cs-b-her",children:s?a(ms,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(mo,{game:r,onPlay:i,state:"ready"})}):null,f.tail]})}),R?m("button",{className:"\
cs-b-jump",onClick:W,type:"button",children:[a(j,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(hx,"Transcript");function $S({chat:e,stored:t}){let n=Gd(e).length,r=ka();return m("div",{className:"\
cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(j,{name:"debug-pause",size:14}),a("b",{children:`${he} stopped partway through`})]}),a("p",{className:"cs-small",children:`Hermes rest\
arted while ${he} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to have ${he} pi\
ck up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(z,{disabled:!!(e.resuming||r),onClick:o(()=>{uh(t)},"onClick"),
size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o($S,"LostTurnCard");function gx({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=Fe(Tr),d=ee(t),p=Ce(A=>t.set(A?l:null),[t,l]),{openFor:u,since:h,capture:f}=ee(e),b=ee(h),g=ee(Do),y=g[l],x=y?.fromHistory?y:null;
D(()=>{f()},[f,x]),D(()=>{if(!l||s?.busy||s?.opening)return;let A=e.get(),v=y&&y.seq>(A.seen[l]?.seq??0),C=A.startedChat&&[y?.sessionId,y?.conversationId].some(R=>R===A.startedChat||$t.get(R)===A.startedChat),
M=Number.isFinite(y?.t)?typeof b=="number"&&y.t>b:!x&&b!==void 0;A.since===h&&v&&(C||M)&&e.set({...A,openFor:l,seen:g})},[e,l,g,y,x,h,b,s?.busy,s?.opening]);let S=b!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(S&&w&&l&&u===l&&Kn(r,d===l)),onBound:o(A=>Rb(c,l,A),"onBound"),onFrame:p,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:Do.get()})),"onClosePlayer")}}o(gx,"useInlinePlayer");function bx(e,t,n){let[r]=N(()=>t!==null?t:He(e,"buildSelected","new")||"new"),s=t??r;return D(()=>{if(t===null){n(s);return}Ke(e,"buildSelected",t)},[e,n,s,t]),s}o(bx,"useBuildSelection");function xx({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let f=ee(Be),b=ee(vr),[g,y]=N({
bound:{},released:{}}),x=bx(n,u,c),S=le(()=>r.map(te=>{let ge=te.session&&g.released[te.id]!==te.session.storedId?te.session:null,_e=g.bound[te.id],be=ge?.storedId,se=(!be||be===_e?.replaces?_e?.stored:
null)??be??null;return{...te,session:ge,title:te.displayTitle||te.title,buildSession:se}}),[r,g.bound,g.released]),w=le(()=>[...Array.isArray(d)?d:[],...i.filter(te=>!(d??[]).some(ge=>ge.storedId===te.
storedId))].filter(te=>!S.some(ge=>ge.buildSession===te.storedId)),[d,i,S]),K=x.startsWith("pending:")?x.slice(8):null,A=K?S.find(te=>te.buildSession===K):null;D(()=>{A&&c(A.id)},[A?.id]),D(()=>{w.some(
te=>f[te.storedId]?.busy===!1)&&l()},[w.map(te=>f[te.storedId]?.busy).join(",")]);let v=A??S.find(te=>te.id===x)??null,C=w.find(te=>te.storedId===K)??null,M=x!=="new"&&!v&&!C,R=s&&M&&!K&&h.includes(x),
E=s&&M&&(K?!f[K]?.busy:!R),k=M&&(!s||!K),_=o(te=>{e&&p.choose(te===x?null:()=>c(te))},"select");D(()=>{E&&_("new")},[E,x]),D(()=>(Ta.set(v?.id??null),()=>Ta.set(null)),[v?.id]);let T=!!(v?.session&&v.
session.thisProfile===!1),P=T?null:v?.buildSession??C?.storedId??null,B=P?f[P]:null,[G,F]=N({}),U=v&&P&&G[v.id]===P?P:null,W=!!(v&&!T&&(!P||U));D(()=>{F(te=>{let ge=Object.entries(te).filter(([_e,be])=>S.
some(se=>se.id===_e&&se.buildSession===be));return ge.length===Object.keys(te).length?te:Object.fromEntries(ge)})},[S]);let[H,$,re]=Xd(n,x==="new"||W),J=b.has(v?.id),Y=!!(B?.opening||P&&!W&&!B?.runtime&&
!B?.failure&&!B?.missing&&!B?.deleted);D(()=>{P&&B?.runtime&&ih(P,B.runtime)},[P]),D(()=>{!P||B?.runtime||B?.opening||B?.failure||B?.deleted||(v?.session?.storedId===P&&v.session.exists===!1?Re(P,te=>te.
missing?te:{...te,missing:!0}):Ua(P,v?.id))},[P,B?.runtime]),D(()=>{P&&B&&!B.busy&&(B.lastCompleteAt??0)>(B.seenAt??0)&&Re(P,te=>({...te,seenAt:Date.now()}))},[P,B?.lastCompleteAt,B?.busy]);let ne=gx(
p,v,B,!k&&!T),ie=o(()=>Ct()?(O.notify({kind:"warning",message:Xt}),!0):!1,"refuseWhileUpdating"),oe=o(async({idea:te,name:ge,plan:_e})=>{if(ie())return!1;let be=null;try{be=await Fd(ge.trim()||"New ga\
me",H);let se=await Sn({action:"start",stored:be,name:ge.trim()||null,plan:_e}),Je=await cd(be,se?.pending?.createdAt);if(!await ro(be,te.trim(),te.trim(),[],{mustLand:!0}))return Sn({action:"cancel",
stored:be}).catch(()=>{}),Ct()||O.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Ge={storedId:be,name:ge.trim()||null,createdAt:Date.now()/
1e3};return t(ze=>[...ze,Ge]),p.accept(Je,()=>c(`pending:${be}`)),l(),!0}catch(se){return O.notify({kind:"error",message:`Could not start the conversation: ${pe(se).message}`}),be&&Sn({action:"cancel",
stored:be}).catch(()=>{}),!1}},"startGame"),ve=o(async te=>{try{await Sn({action:"cancel",stored:te.storedId})}catch(ge){O.notify({kind:"error",message:`Could not discard it: ${pe(ge).message}`});return}
t(ge=>ge.filter(_e=>_e.storedId!==te.storedId)),_("new"),l()},"discard"),I=W?null:P,Q=I?B:null,Z=Q?.unsettled?null:Q?.items??null,ce=g.bound[v?.id],fe=ce&&ce.stored===P?ce.replaces??v.id:P??v?.id??"",
ke=L(null);(!Q?.busy||ke.current===null)&&(ke.current=Z);let qe=le(()=>al(Xn(ke.current??[])),[ke.current]),we=o(async(te,ge=[],_e=te,be)=>{if(ie())return!1;let se=p.state.get().capture();if(!W)return se&&
await se,P?ro(P,te,_e,ge,be):!1;let{id:Je,title:Ge}=v;if(vr.get().has(Je))return!1;vr.set(new Set([...vr.get(),Je]));try{let ze=await Fd(Ge,H);return ie()?!1:(await Promise.all([Sn({action:"bind",game:Je,
stored:ze,...U?{replace:U}:{}}),se]),ne.onBound(ze),be?.onBound?.(P??Je,ze),y(Tt=>({...Tt,bound:{...Tt.bound,[Je]:{stored:ze,replaces:P}}})),l(),await ro(ze,te,_e,ge,be))}catch(ze){return O.notify({kind:"\
error",message:`Could not start the conversation: ${pe(ze).message}`}),!1}finally{vr.set(new Set([...vr.get()].filter(ze=>ze!==Je)))}},"send"),Me=o(()=>{v&&P&&B?.missing&&!vr.get().has(v.id)&&F(te=>({
...te,[v.id]:P}))},"startOver"),ue=o(async te=>{let ge=te?.buildSession;if(ge){try{await Sn({action:"unbind",game:te.id,stored:ge})}catch(_e){O.notify({kind:"error",message:`Could not stop editing ${te.
title}: ${pe(_e).message}`});return}Ve("session.set_hidden",{session_id:ge,hidden:!1}).catch(_e=>console.warn("[hermretro] could not show the old conversation in the sidebar:",pe(_e).message)),y(_e=>{
let be={..._e.bound};return delete be[te.id],{..._e,bound:be,released:{..._e.released,[te.id]:ge}}}),x===te.id&&_("new"),l()}},"stopEditing"),Se=L({key:"",value:{}}),Qe=le(()=>{let te={};for(let[_e,be]of Object.
entries(f))te[_e]={busy:!!be?.busy,waiting:!!be?.items?.some(se=>(se.kind==="clarify"||se.kind==="approval")&&!se.answered),unread:_e!==P&&(be?.lastCompleteAt??0)>(be?.seenAt??0)};let ge=JSON.stringify(
te);return ge!==Se.current.key&&(Se.current={key:ge,value:te}),Se.current.value},[f,P]),et=v?.title??C?.name??(k?"Build":"New game"),Ie=le(()=>Ah(S,w,Qe,x),[S,w,Qe,x]),Le=le(()=>S.filter(te=>!te.buildSession&&
te.id!==x),[S,x]);return D(()=>{if(!e)return;let te=o(ge=>{if(!(ge.ctrlKey||ge.metaKey)||ge.altKey||ge.shiftKey||!/^[1-9]$/.test(ge.key))return;let _e=Ie[Number(ge.key)-1];_e&&(ge.preventDefault(),_(_e.
key))},"onKey");return window.addEventListener("keydown",te),()=>window.removeEventListener("keydown",te)},[Ie,e]),{builds:qe,composerKey:fe,discard:ve,draftOptions:re,draftPick:H,elsewhere:T,entries:Ie,
fresh:W,game:v,inlinePlayer:ne,library:Le,opening:Y,pendingItem:C,refuseWhileUpdating:ie,select:_,selected:x,send:we,setDraftPick:$,shownChat:Q,shownStored:I,startGame:oe,startingGame:J,startOver:Me,stopEditing:ue,
stored:P,title:et,unreadable:R,waitingForSelection:k}}o(xx,"useBuildConversation");function yx(e,t){let n=Fe(Ut),[r,s]=N(null);return D(()=>{if(!e){s(null);return}let i=!0;return Pe(Qu,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(yx,"useAssetInfo");function wx(e,t){let n=Fe(Ut),r=Ed(),[s,i]=N({}),l=e.join(`
`);return D(()=>{let c=!0;i({});let d=e.map(p=>Sd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(f=>({...f,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(wx,"useImages");function vx({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=wx(s,`scene:${r}`),l=L(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ae(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let f of e.actors??[]){let b=i[f.sprite];if(!b)continue;let g=(Number(f.x)||0)*8-Yd(f.canvasWidth),y=((Number(f.y)||0)+
1)*8-f.canvasHeight;Qn(u,kr(b,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:g*t,scale:t,top:y*t,width:f.canvasWidth}),n&&f.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(g*t-3,y*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(vx,"SceneCanvas");function Ax({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(Ax,"CoverInGame");function kx({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}o(kx,"HintBar");function vp({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=N(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(vp,"NoteBar");function Cl({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=L(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return ae(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let f=kr(e,i);l&&(h.globalAlpha=.28,Qn(h,f,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),Qn(h,
f,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Cl,"SpriteFrameCanvas");function Ap(){let e=L(null),[t,n]=N(typeof IntersectionObserver!="function");return D(()=>{let r=e.current;if(!r||typeof IntersectionObserver!="function")return;let s=new IntersectionObserver(([i])=>n(
i.isIntersecting),{root:r.parentElement,rootMargin:"120px"});return s.observe(r),()=>s.disconnect()},[]),[e,t]}o(Ap,"useInList");function HS({piece:e}){let{asset:t}=Wt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??ft(e.path)})}o(HS,"PieceName");function kp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Ha,{asset:e}):null})}o(kp,"PieceThumb");function YS({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=Ap();return D(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(j,{name:r?"chevron-down":"chevron-right",size:12}):null,a(kp,{near:l||
t,piece:e}),l||t?a(HS,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??ft(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(YS,"P\
ieceRow");function QS({sprite:e,state:t,position:n}){let r=hl(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Cl,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(QS,"StateRow");function Sx({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
YS,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,h)=>a(QS,{position:h,sprite:r,state:u},`${c.key}:${h}`)):[]]})])})}o(Sx,"PieceList");var rn={width:160,height:144};function Ex({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=L(null),{asset:d}=Wt(e.path,e.version),p=ai(d?.dataUrl,d),{canvasWidth:u,canvasHeight:h}=t;
return ae(()=>{let f=c.current,b=f?.getContext?.("2d");if(b&&(f.width=rn.width*l,f.height=rn.height*l,b.imageSmoothingEnabled=!1,b.clearRect(0,0,f.width,f.height),p&&b.drawImage(p,0,0,rn.width,rn.height,
0,0,rn.width*l,rn.height*l),n&&i)){let g=Math.floor((rn.width-u)/2),y=Math.floor((rn.height-h)/2);Qn(b,kr(n,r),i,{flip:s?.flip,height:h,left:g*l,scale:l,top:y*l,width:u})}},[p,n,i,s,l,r?.join(","),u,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(Ex,"OnBackground");function VS({background:e,on:t,onPick:n}){let[r,s]=Ap();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(kp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(VS,"BackgroundChoice");function Kx({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(VS,{background:r,on:r===t,onPick:n},r.key))]})}o(Kx,"BackgroundStrip");var JS=[["½×",.5],["1×",1],["2×",2]];function XS({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(XS,"Scrubber");function Cx({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(j,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(j,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(j,{name:"debug-step-over",size:14})}),a(XS,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:JS.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(Cx,"PlaybackBar");var ZS={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Nx(e,t){let n=L(e);n.current=e,D(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=ZS[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(Nx,"usePopupKeys");var Bx=[1,2,3,4,6,8,12,16],wi=o(e=>Bx.find(t=>t>e)??16,"zoomIn"),vi=o(e=>[...Bx].reverse().find(t=>t<e)??1,"zoomOut");function Rx(e){let[t,n]=N({width:0,height:0});return ae(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),vt(s,r)},[]),t}o(Rx,"useBoxSize");function Mx(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(Mx,"fitScale");function Px({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Rh,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(Px,"ImageStage");function eE({scale:e,setZoom:t}){return m("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(vi(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(wi(e)),"onClick"),type:"button",children:"+"})]})}o(eE,"ZoomControl");function Tx({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=L(null);return D(
()=>{let u=l.current;if(!u||!d)return;let h=o(f=>{f.preventDefault(),i(f.deltaY<0?wi(s):vi(s))},"onWheel");return u.addEventListener("wheel",h,{passive:!1}),()=>u.removeEventListener("wheel",h)},[d,s]),
m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let h=l.current;u.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let h=l.current;p.current&&h&&(h.scrollLeft=p.current.left-
(u.clientX-p.current.x),h.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(j,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(j,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(eE,{scale:s,setZoom:i}):null,c?m("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${he} is working on it`})]}):null]})}o(Tx,"StageViewport");function _x(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(_x,"isCurr\
ent");var Bn="On a background";function Nl({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(Nl,"Segment");function Ix({assets:e,index:t,opener:n,chat:r,game:s,notes:i,onNotes:l,onSend:c,onClose:d}){let p=rs(s?.id,s?.
sourceDigest),u=r?.lastAssetChange,[h,f]=N(()=>({last:u,paths:new Set}));u&&h.last!==u&&f({last:u,paths:new Set(h.paths).add(u.path)});let b=le(()=>Tg(e,e[t],p,h.paths),[e,t,p,h.paths]),g=b.flatMap(([
,xe])=>xe),[y,x]=N(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version})),S=g.find(xe=>xe.key===y.key)??g.find(xe=>xe.path===y.path)??null,w=y.path,{state:K,asset:A}=Wt(w,h.paths.has(w)?
null:y.version),v=ai(A?.dataUrl,A),C=r?.lastCompleteAt??0,M=yx(w,C),R=M?.kind??(A?.sprite?"sprite":A?.kind)??"image",E=R==="sprite"?M?.sprite??null:null,k=le(()=>_g(Nh(E)),[E]),_=M?.scenes??[],T=g.filter(
xe=>xe.kind==="background"),P=R==="sprite"?["Alone",...E&&T.length?[Bn]:[],..._.length?["In game"]:[]]:R==="cover"?["Image","In game"]:R==="background"?["Image",..._.length?["In game"]:[]]:[],[B,G]=N(
null),F=P.includes(B)?B:P[0]??"Image",[U,W]=N(null),[H,$]=N(null),[re,J]=N(0),[Y,ne]=N(!0),[ie,oe]=N(1),[ve,I]=N("fit"),[Q,Z]=N(null),[ce,fe]=N(0),ke=L(null),qe=L(null),we=L(null),Me=Rx(we),ue=k[U]??k[Dg(
k)]??null,Se=Ig(ue),Qe=Se.includes(H)?H:Se[0]??"",et=hl(ue,Qe),Ie=et?.frames??[],Le=Ie.length?re%Ie.length:0,te=(F==="Alone"||F===Bn)&&Ie.length>1,ge=F==="Alone"&&Ie.length>1,_e=M?.palette?.colors??null,
be=T.find(xe=>xe.key===Q)??T[0]??null,se=_[ce]??_[0]??null,Je=r?.assetChange?.path===w,Ge=!!l,Tt=_x(A,M)&&(Ge||!!(c&&zd(r))),Xe=S?.name??A?.name??ft(w),Lt=E?.name||Xe,In=R==="sprite"?[Lt,k.length>1?ue?.
name:""].filter(Boolean).join(" "):Xe;D(()=>{G(null),I("fit"),J(0),W(null),fe(0),ne(!0)},[w,y.version]),D(()=>J(0),[U,Qe]),D(()=>{if(!te||!Y)return;let xe=setInterval(()=>J(Ts=>(Ts+1)%Ie.length),$a(E?.
animSpeed)/ie);return()=>clearInterval(xe)},[te,Y,Ie.length,E?.animSpeed,ie]),ae(()=>{let xe=n??document.activeElement,Ts=ke.current;return Ts?.focus({preventScroll:!0}),()=>{let _s=document.activeElement;
xe?.isConnected&&(Ts?.contains(_s)||_s===document.body)&&xe.focus({preventScroll:!0})}},[n]);let mn=[v?.naturalWidth??0,v?.naturalHeight??0,48];F===Bn?mn=[rn.width,rn.height,48]:F==="In game"&&se?mn=[
(Number(se.width)||20)*8,(Number(se.height)||18)*8,48]:et&&(mn=[E.canvasWidth,E.canvasHeight,140]);let Ht=ve==="fit"?Mx(Me,...mn):ve,Ne=F!=="In game"||R!=="cover",rt=o(xe=>{G(xe),I("fit")},"showView"),
Ms=o(xe=>x({key:xe.key,path:xe.path,version:xe.version}),"pick"),Dn=o(xe=>Ms(g[(g.indexOf(S)+xe+g.length)%g.length]),"stepPiece"),Du=o(xe=>{ne(!1),J((Le+xe+Ie.length)%Ie.length)},"stepFrame"),Ps=g.length>
1&&S;Nx({background:P.includes(Bn)?()=>rt(F===Bn?"Alone":Bn):null,close:d,note:Tt?()=>qe.current?.focus():null,piece:Ps?Dn:null,play:te?()=>ne(xe=>!xe):null,side:ge?Du:Ps?Dn:null,zoom:Ne?xe=>I(xe>0?wi(
Ht):vi(Ht)):null},qe);let dr;K==="loading"||!v&&K!=="none"?dr=a("span",{className:"cs-b-th lg loading"}):v?F===Bn?dr=a(Ex,{animation:et,background:be,colors:_e,image:v,scale:Ht,sprite:E,tiles:Ie[Le]}):
F==="In game"&&R==="cover"?dr=a(Ax,{game:s,image:v}):F==="In game"&&se?dr=a(vx,{highlight:E?.id??null,refresh:C,scale:Ht,scene:se}):et?dr=a(Cl,{colors:_e,flip:et.flip,image:v,scale:Ht,sprite:E,tiles:Ie[Le]}):
dr=a(Px,{image:v,scale:Ht}):dr=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Ji=null;F==="In game"&&R!=="cover"&&_.length>1?Ji=a(Nl,{labels:_.map(xe=>xe.name),onPick:fe,
value:_.indexOf(se)}):F!=="In game"&&Se.length>1&&(Ji=a(Nl,{labels:Se,onPick:o(xe=>$(Se[xe]),"onPick"),value:Se.indexOf(Qe)}));let Ou=F!=="In game"&&k.length>1?a(Nl,{className:"cs-v-states",labels:k.map(
xe=>xe.name||Lt),onPick:W,value:k.indexOf(ue)}):null,M1=o(xe=>{let{[w]:Ts,..._s}=i;return l(xe?{..._s,[w]:{name:Xe,text:xe}}:_s),!1},"saveNote");return a("div",{className:"cs-b-dim",onClick:d,children:m(
"div",{"aria-label":In,"aria-modal":"true",className:"cs-v",onClick:o(xe=>xe.stopPropagation(),"onClick"),ref:ke,role:"dialog",tabIndex:-1,children:[m("div",{className:"cs-v-top",children:[a("span",{className:"\
cs-v-crumb",children:R==="sprite"?`Sprites / ${Lt}`:Og(R)??Ya[R]??"Image"}),a("h2",{className:"cs-v-name",title:w,children:In}),a("span",{className:"cs-grow"}),a("button",{"aria-label":"Close",className:"\
cs-b-x",onClick:d,type:"button",children:a(j,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(Sx,{notes:i,onPick:Ms,sections:b,selected:S,sprite:E&&k.length?{colors:_e,direction:Qe,
image:v,info:E,onState:W,stateIndex:k.indexOf(ue),states:k}:null}),m("div",{className:"cs-v-main",children:[P.length>1||Ji||Ou?m("div",{className:"cs-v-views",children:[P.length>1?a(Nl,{labels:P,onPick:o(
xe=>rt(P[xe]),"onPick"),value:P.indexOf(F)}):null,Ou,a("span",{className:"cs-grow"}),Ji]}):null,a(Tx,{dark:F===Bn,frameTag:ge?`Frame ${Le+1} / ${Ie.length}`:null,onStep:Ps?Dn:null,scale:Ht,setZoom:I,stageRef:we,
working:Je,zoomable:Ne,children:dr}),F===Bn?a(Kx,{backgrounds:T,onPick:o(xe=>Z(xe.key),"onPick"),picked:be}):null,ge?a(Cx,{frame:Le,frames:Ie.length,onFrame:o(xe=>{ne(!1),J(xe)},"onFrame"),onPlaying:ne,
onSpeed:oe,onStep:Du,playing:Y,speed:ie}):null,Ge?a(vp,{action:"Save note",disabled:!Tt,initial:i[w]?.text??"",inputRef:qe,onSubmit:M1,placeholder:"Note on this piece"},w):a(vp,{action:"Send",disabled:!Tt,
inputRef:qe,onSubmit:o(xe=>!!xe&&c(xe,xe,[{path:w,name:A?.name??ft(w)}]),"onSubmit"),placeholder:"Ask for a change"},w),a(kx,{hints:[Ps?["↑ ↓","Pieces"]:null,ge?["← →","Frames"]:Ps?["← →",
"Pieces"]:null,te?["Space","Play"]:null,Ne?["+ −","Zoom"]:null,P.includes(Bn)?["B","Background"]:null,Tt?["N",Ge?"Note":"Change"]:null,["Esc","Close"]].filter(Boolean)})]})]})]})})}o(Ix,"AssetPopup");function Dx({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:f=!1,backendReady:b=!0,
updating:g=!1}){let y=ee(Wo),[x,S]=hg(e),[w,K]=N(null),[A,v]=N(null),C=xx({backendReady:b,changePending:l,ctx:e,games:t,loaded:c,localPending:i,onLibraryChanged:u,onSelect:r,pendingGames:s,playerVisit:h,
selection:n,unavailable:p}),{builds:M,composerKey:R,discard:E,draftOptions:k,draftPick:_,elsewhere:T,entries:P,fresh:B,game:G,inlinePlayer:{onClosePlayer:F,onFrame:U,onPlay:W,playerOpen:H},library:$,opening:re,
pendingItem:J,refuseWhileUpdating:Y,select:ne,selected:ie,send:oe,setDraftPick:ve,shownChat:I,shownStored:Q,startGame:Z,startingGame:ce,startOver:fe,stopEditing:ke,stored:qe,title:we,unreadable:Me,waitingForSelection:ue}=C,
[Se,Qe]=N(null);D(()=>Qe(null),[Q,G?.id]);let et=o((Xe,Lt,In,mn)=>oe(Xe,In??[],Lt??Xe,mn),"sendFromTurn"),Ie=a(kh,{entries:P,library:$,onRequestSeen:o(()=>v(null),"onRequestSeen"),request:A,onDiscard:o(
Xe=>E(Xe),"onDiscard"),onOpenChat:An,onSelect:ne,onStop:ke,selected:ie,title:we}),Le=ob({chat:I,ctx:e,game:G,hardwareOn:f,onLibraryChanged:u,onPlay:W,pending:J,playing:H,send:o(Xe=>oe(Xe),"send")}),te=ie===
"new"?a("header",{className:"cs-b-head",children:Ie}):m("header",{className:"cs-b-head",children:[Ie,Le?Le.track:a(gh,{builds:M,chat:I,game:G}),Le?null:a("span",{className:"cs-grow"}),G&&!T?a(hr,{name:"\
build.gameActions",props:{ctx:e,game:G,busy:!!(g||I?.busy)}}):null,G&&!T?a(bh,{builds:M,busy:!!(I?.busy||I?.opening||I?.missing||I?.failure||ce||g),game:G,stored:Q,onRestore:o((Xe,Lt,In)=>!Y()&&fh(G.id,
Xe,Lt,In,(mn,Ht)=>oe(mn,[],Ht,{mustLand:!0}),u),"onRestore"),onShow:o(Xe=>K({key:Xe,stored:Q}),"onShow")},G.id):null,J&&!I?.busy?a(z,{onClick:o(()=>{E(J)},"onClick"),size:"sm",variant:"ghost",children:"\
Discard"}):null]}),ge=I?.runtime&&I.busy?I.items?.find(Xe=>(Xe.kind==="clarify"||Xe.kind==="approval")&&!Xe.answered):null,_e=a("div",{className:"cs-b-hello",children:m("div",{className:"cs-col",children:[
a("p",{className:"cs-small",children:re?"Opening the conversation…":`Tell ${he} what to make or change in ${we}.`}),re?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"\
c")]}):null]})}),be=d||(Me?"Could not read the selected game.":null),se=be?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:be},"library-error"):null,Je;ue?Je=be?null:a("div",{className:"\
cs-b-empty",children:a(Ue,{quiet:!0,children:"Reading your games…"})}):T?Je=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${G.session.
profileName?`“${G.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):I?.missing?Je=m("div",{className:"cs-b-empty",children:[a("p",{className:"\
cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),G?a(z,{disabled:ce,onClick:fe,size:"sm",children:"Start a new conversation"}):null]}):I?.failure?Je=
m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${I.failure}`}),a(z,{onClick:o(()=>{ti(Q)},"onClick"),size:"sm",variant:"outline",children:"\
Try again"})]}):(!I?.items?.length||I.unsettled)&&!I?.busy?Je=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-b-col",children:[_e,(H||Kn(G))&&!re?a("div",{className:"cs-b-her",children:H?
a(ms,{ctx:e,game:G,onSend:et,note:null,onClose:F,onFrame:U,stored:Q},`player:${G.id}`):a(mo,{game:G,onPlay:W,state:"ready"})}):null]})}):Je=a(hx,{chat:I,ctx:e,empty:_e,game:G,onClosePlayer:F,onFrame:U,
onPlay:W,onSend:et,focusTurn:w?.stored===Q?w:null,onFocusHandled:K,playerOpen:H,stored:Q},Q??"none");let Ge=!ue&&a(_h,{busy:!!I?.busy,game:G,fresh:B,disabled:!!(!b||g||ce||T||I?.opening||I?.missing||I?.
failure||!B&&!I?.runtime),onSend:oe,onStop:o(()=>{Ld(Q)},"onStop"),picker:T||I?.missing?null:B?a(ep,{ctx:e,disabled:ce||g,onPick:ve,options:k,pick:_}):Q?a($h,{chat:I,ctx:e,disabled:!I?.runtime,stored:Q}):
null,placeholder:g?"hermretro is updating. You can send again in a moment.":ce?"Starting the conversation…":I?.busy?`Reply to ${he}…`:Le?.placeholder??`Tell ${he} what to change in ${we}…`,status:I?
a($b,{chat:{...I,stored:Q},onStop:o(()=>{Ld(Q)},"onStop")}):null,ask:ge&&Q?a(qb,{item:ge,stored:Q},ge.requestId??"prompt"):Le?.ask??null,review:Le?.review??null,stored:Q,draftKey:qe??G?.id??null},`com\
poser:${R}`),ze=ie==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a(Fo,{id:"platformer"},"level"),te,se,a(Pg,{onStart:Z,updating:g,picker:a(ep,{ctx:e,onPick:ve,options:k,pick:_,up:!1})},
"new"),a(Eh,{entries:P,onAll:o(Xe=>v(Lt=>({view:Xe,seq:(Lt?.seq??0)+1})),"onAll"),onSelect:ne,others:$},"shelf")]}):m("div",{className:"cs-b-chat",children:[te,se,m("div",{className:"cs-b-body",children:[
...Le?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-plan-main",children:[a(Nr.Provider,{value:Le.view,children:Je},"body"),Ge]},"main"),Le.sheet]},"plan")]:[Je,Ge],Se?a(Ix,{...Se,
chat:I,game:G,notes:Le?.notes,onClose:o(()=>Qe(null),"onClose"),onNotes:Le?.onNotes,onSend:Q?(...Xe)=>mh(Q,...Xe):null},"popup"):null]})]}),Tt=ie!=="new"&&I&&y?.stored===Q?a(Ag,{chat:I,onWidth:S,picked:y,
stored:Q,width:x},`helper:${Q}:${y.key}`):null;return a(Ut.Provider,{value:Wb(G,I?.items??[]),children:a(as.Provider,{value:Qe,children:m("div",{className:"cs-b","data-helper":Tt?"true":void 0,style:Tt?
gg(x):void 0,children:[ze,Tt]})})})}o(Dx,"BuildPage");async function tE(e){if(Ct())throw new Error(Xt);let{data:t}=await Ot(oa,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(tE,"createStudioProf\
ile");var Sp=null;function Ep(e){return Sp??=tE(e).finally(()=>{Sp=null}),Sp}o(Ep,"createStudioProfileOnce");var Rl=[q,"install"],Ai="installStartPending",Ox="start_admitted",nE=6e4,rE=new Set(["idle","running","done","failed","cancelled","interrupted"]),sn="The install status could not be confirmed.",oE="Th\
e game tools are being installed.";function gs(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&rE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(gs,"confirmedInstall");function on(e){return e.storage.get(Ai,null)}o(on,"pendingStart");function Fx(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Fx,"validAdmission");function Dr(e,t){return Fx(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Dr,"sameAdmission");function Kp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(Kp,"installBusy");async function Gx(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ot(Fn,s,3e4);if(gs(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=pe(s);n={error:i,unsupported:l}}let r=e.getQueryData(Rl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||sn}}o(Gx,"fetchInstall");function Bl(e,t){return e&&t?.ok===!0&&Dr(e.admission,t.expired_admission)}o(Bl,"expired");function Cp({ctx:e,
enabled:t,polling:n}){let r=De(),s=L(!1),[i,l]=N(null),c=on(e),d=ye({queryKey:Rl,queryFn:o(()=>Gx(r,on(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let K=w?.state?w.state.data:w;return on(e)||K?.ok===
!1||Kp(K)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&gs(d.data),u=Kp(d.data),h=c&&!Bl(c,d.data),f=i===!0||!!h&&Dr(i,c.admission),b=d.isError?pe(d.error).message:d.data?.error,g=h&&(c.error||
sn)||!p&&(b||d.data&&sn)||null,y=!h&&!u&&p;return D(()=>{Bl(c,d.data)&&Dr(c.admission,on(e)?.admission)&&e.storage.set(Ai,null)},[e,c,d.data]),{...d,busy:u,canStart:y,start:o(async()=>{if(!t||!y||s.current||
on(e)||Ct())return null;s.current=!0,l(!0);let w=null;try{let{data:K}=await Ot(Fn,{action:"prepare_start"},3e4);if(K?.ok!==!0||!Fx(K.admission))return{ok:!1,error:K?.error||sn};if(on(e)||Ct())return null;
if(e.storage.set(Ai,{admission:K.admission}),!Dr(K.admission,on(e)?.admission))return{ok:!1,error:sn};w=K.admission}catch(K){return{ok:!1,error:pe(K).message||sn}}finally{s.current=!1,l(w)}try{let K;try{
K=(await Ot(Fn,{action:Ox,admission:w},nE)).data}catch(C){K={error:pe(C).message}}let A=Dr(w,K?.admission)&&gs(K,!0),v=K?.ok===!1&&(Dr(w,K.admission)&&typeof K.code=="string"&&!!K.code&&K.code!=="UNAV\
AILABLE"||K.error===`Unknown action '${Ox}'.`);if(!Dr(w,on(e)?.admission))return null;if(A){if(await r.cancelQueries({queryKey:Rl}),!Dr(w,on(e)?.admission))return null;r.setQueryData(Rl,K)}if(A||v)e.storage.
set(Ai,null);else{let C=K?.error||sn;e.storage.set(Ai,{admission:w,error:C}),K={...K,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),K}finally{l(K=>K===w?null:K)}},"start"),starting:f,unavailable:g,
confirmIdle:o(async()=>{let w=on(e),K=await Gx(r,w),A=on(e);return s.current||Kp(K)?oE:w&&!Bl(w,K)||A&&!Bl(A,K)?A?.error||w?.error||sn:gs(K)?null:K.error},"confirmIdle"),updateBlock:g||(p?null:sn)}}o(
Cp,"useInstall");function sE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(sE,"nodeState");var Lx=["firmware","devmode","devicecli","hardware"],iE=["profile","toolchain",...Lx],aE={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},bs={firmware:"firmwareD\
one",devmode:"devmodeDone"};function ki(e){let[t,n]=N(()=>({...He(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Ke(e,"setup",l),l}),"update")]}o(ki,"useSetupMemory");function lE(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(lE,
"toolchainState");function Si({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?sE(s.node).ok?lE(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return iE.map(c=>({id:c,title:aE[c],hardware:Lx.includes(c),manual:c in bs,state:l[c],
complete:l[c]==="done"}))}o(Si,"computeSteps");var xs={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var cE=66e4;function dE(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(dE,"needsClaude");function pE(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(pE,"signInError");function Np({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=N([]),l=L(null);ae(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await mt(Im,{},cE);if(u?.claude_login?.signed_in!==!0)throw new Error(pE(u));let h=l.current;if(h?.scope!==p)return;O.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&O.notify({kind:"error",message:$e(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(Np,"useClaudeSignIn");
function uE(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${xs[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${xs[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>O.navigate(Mo),"onClick"),children:"Repair"}}}o(uE,"ban\
nerParts");function Bp({step:e,profile:t,signIn:n}){let{text:r,button:s}=uE(e,dE(e,t),n);return m("div",{className:"cs-repair",role:"status",children:[a(j,{name:"warning",size:14}),a("span",{children:r}),
a(z,{...s,size:"sm",variant:"outline"})]})}o(Bp,"RepairBanner");var jx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var zx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Ml=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Or="update",an="updatePending",mE=3e5;function Vt(e,t,n,r){return e.route?O.requestProfile(
e.route,t,n,r):O.request(t,n,r)}o(Vt,"requestOn");async function Rp(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=O.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function")return null;let s=(await O.profileRoutes().catch(()=>[])??[]).find(i=>Ye(i)===t);return s?{route:s,profile:t}:
null}o(Rp,"installTarget");async function Pl(e=!1){let t=Oe(),n=ut();if(n)return{route:n.route,profile:Ee,owner:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await O.profileRoutes()??[]).find(i=>Ye(i)===Ee&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Ee,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Pl,"studioReloadTarget");var fE=new Set(["starting","working","waiting","streaming"]);async function ln(e){
if(!e)return[];let t=await Vt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>fE.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(ln,"busyChats");function ys(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(ys,"busySentence");function Ux(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===q||n?.key===q)??null}o(Ux,"pluginRow");async function Tl(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Tl,"refreshDesktopHalf");async function hE(e){if(e.owner&&e.owner!==Oe())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof O.profileRoutes!="function")return!1;
let i=Ye(t)??e.profile??s.profile;if(t=(await O.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&Ye(c)===i),!t||s!==Oe())return!1}let n=o(s=>O.requestProfile(t,"plugins.manage",{action:"\
toggle",name:q,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(hE,"reloadStudio");async function Wx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ee&&e.profile!==Ee){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await Vt(e,oa,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await hE(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Wx,"loadIntoStudio");async function _l({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:f=5}){
let b;try{b=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(b.length)return{kind:"busy",chats:b};let g=await i();if(g)return{
kind:"failed",error:g};l(0),d();let y=o(w=>(r||p(),w),"refuse"),x;try{x=await Vt(e,"plugins.manage",{action:"update",name:q,...n},mE)}catch(w){let K=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?y({kind:"failed",error:K}):{kind:"partial",error:`Hermes's answer was lost (${K}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let S=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await Wx({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:f});if(!w.ok)return{kind:"partial",error:w.error};S=!w.reloaded||S}return l(
2),u({result:"updated",restart:S,at:Date.now()}),{kind:"updated",restart:S,pageRefreshed:await Tl()}}o(_l,"runUpdate");async function Il({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Wx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Tl()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(Il,"runReload");var ws="Restart Hermes to load the updated plugin.";function gE(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(gE,"requireAnswer");function ho({owner:e,route:t,revision:n}){return e===Oe()&&gn(e,t,n)}o(ho,"bindingCurrent");function vs(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(vs,"repairable");async function bE(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>ho(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await O.requestProfile(s,t,n,r):await O.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(bE,"readAt");async function it(e,t,n,r){
return gE(await bE(e,t,n,r))}o(it,"requestAt");async function Dl(e){return!!(await it(e,St,{sync:!1})).restart_needed}o(Dl,"restartNeeded");async function Ol(e){let t=Dt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await it(n,Gn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!pe(c).notLoaded)throw c}let i=((typeof O.profileRoutes=="function"?await O.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(Ye(d)===Ee)-+(Ye(c)===Ee)),l=!1;for(let c of i){if(r&&Ye(c)!==Ee)continue;let d={owner:e,revision:t,route:c},
p;try{p=await it(d,Gn)}catch(u){if(pe(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&Ye(c)===Ee};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>Ye(d)===Ee),null,...i.filter(d=>Ye(d)!==Ee)]){let d={owner:e,revision:t,route:c};try{let p=await it(d,St,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=Ye(c)??p.profile?.name??e.profile,h=i.find(f=>f.connectionId===(e.connectionId??"local")&&f.targetProfile===u&&f.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!pe(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Ol,"readFirstRun");async function xE(e){let{status:t}=e.data,n=Ye(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ee)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(ws);let s={profile:n,route:r},i=await Il({install:null,studio:s,busy:o(()=>ln(s),"busy"),loadedNow:o(()=>{if(!ho(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await it({...e,route:r},Fn,{action:"status"});return gs(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:sn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(ys(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
ws)}o(xE,"activate");function qx({binding:e,reload:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async()=>{r(!0);try{await xE(e),ho(e)&&t()}catch(c){ho(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>O.navigate(Po),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(qx,"LegacyGateway");function Gl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return m("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(Gl,"ImageKeyForm");function Ei({id:e,label:t}){let n=Ja(e);return n?m("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(Ei,"ProviderLogo");var Rn=o(e=>e.status==="ready","readyImage"),Fl=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),$x=o(e=>e.default??e.models[0]?.id??"","defaultModel");function Ll({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=N(null),[i,l]=N(null),[c,d]=N(null),[p,u]=N(""),[h,f]=N(null),[b,g]=N({}),[y,x]=N(""),[S,w]=N(!1),[K,A]=N(0),v=L(null);D(()=>{if(!t)return;let k=!0;return s(null),l(null),f(null),
g({}),x(""),e("image_options").then(_=>{k&&(v.current=_.selected,s(_.providers),l((_.providers.find(T=>T.id===_.selected.provider&&Rn(T))??(n?_.providers.find(Rn):null))?.id??null))},_=>{k&&x(_.message)}),
()=>{k=!1}},[e,K,t]),D(()=>{if(!i)return;let k=!0;return d(null),u(""),e("image_models",{provider:i}).then(_=>{if(!k)return;let T=v.current.provider===i&&_.models.some(P=>P.id===v.current.model);d(_.models),
u(T?v.current.model:$x(_))},_=>{k&&x(_.message)}),()=>{k=!1}},[e,i]);let C=o(async k=>{w(!0),x("");try{return await k()}catch(_){x(_.message)}finally{w(!1)}},"run"),M=o(async(k,_,T=e)=>{await T("image\
_select",{provider:k,model:_}),v.current={provider:k,model:_}},"select"),R=o((k,_=e)=>C(async()=>{let T;for(let B of k.keys)b[B]?.trim()&&(T=await _("image_key",{provider:k.id,name:B,value:b[B]}));if(!T)
return!1;s(T.providers),g({});let P=T.providers.some(B=>B.id===k.id&&Rn(B));return P&&f(null),P}),"saveKeys"),E=r?.find(k=>k.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:f,keys:b,setKeys:g,error:y,busy:S,run:C,saveKeys:R,chosen:E,others:(r??[]).filter(k=>k!==E),reload:o(()=>A(k=>k+1),"reload"),choose:o(k=>C(async()=>{await M(i,k),u(k)}),"choose"),use:o((k,_=e)=>C(
async()=>(await M(k,$x(await _("image_models",{provider:k})),_),l(k),!0)),"use")}}o(Ll,"useImagePicker");function jl({request:e,read:t,onDone:n,onCancel:r}){io(t);let[s,i]=N(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:f,setAdding:b,keys:g,setKeys:y,error:x,busy:S,run:w,saveKeys:K,
chosen:A,others:v,reload:C}=Ll({request:e}),M=o(k=>Rn(k)?a("button",{type:"button",disabled:S,onClick:o(()=>d(k.id),"onClick"),children:"Use"}):m("span",{children:[!!k.keys.length&&f!==k.id&&a("button",
{type:"button",disabled:S,onClick:o(()=>{y({}),b(k.id)},"onClick"),children:"Add key"}),k.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>O.navigate(ta),"onClick"),children:"Sign in"})]}),
"actions"),R=o(k=>[m("div",{className:"cs-fr-row cs-fr-act",children:[a(Ei,{id:k.id,label:k.label}),a("strong",{children:k.label}),M(k)]},k.id),f===k.id&&a(Gl,{row:k,keys:g,setKeys:y,busy:S,onSave:o(async()=>{
await K(k)&&d(k.id)},"onSave")},`${k.id}-key`)],"line"),E=o((k,_)=>_.length?[a("div",{className:"cs-fr-group",children:k},k),..._.flatMap(R)]:[],"group");return m("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Rn).length} ready`})]}),!l&&!x&&a(Ue,{quiet:!0,
children:"Finding image providers…"}),A&&m("div",{className:"cs-fr-one",children:[a(Ei,{id:A.id,label:A.label}),m("div",{children:[a("strong",{children:A.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:S||!p,value:u,onChange:o(k=>h(k.target.value),"onChange"),children:(p??[]).map(k=>a("option",{value:k.id,children:Fl(k)},k.id))})]}),A&&!!v.length&&m("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${v.length} ${s?"⌄":"›"}`})]}),l&&(s||!A)&&a(
"div",{children:[...E("Ready",v.filter(Rn)),...E("Needs setup",v.filter(k=>!Rn(k)))]}),x&&a("p",{role:"alert",children:x}),m("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:S||!A||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),x&&a("button",{type:"button",disabled:S,onClick:C,
children:"Refresh"}),r?a("button",{type:"button",disabled:S,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:S,onClick:o(()=>{w(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o(jl,"ImagePicker");var Mp={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},Pp=o(e=>`${Mp[e.kind]} · ${e.profile}`,"sourceLabel"),zl=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),Hx=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function Ul({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=N(null),[c,d]=N({}),[p,u]=N({}),[h,f]=N(null),[b,g]=N(""),[y,x]=N(""),[S,w]=N(!1),[K,A]=N(0),[v,C]=N(null),
[M,R]=N(!1),[E,k]=N(!1),_=L(null);D(()=>{if(!r)return;let W=!0;return l(null),d({}),u({}),g(""),C(null),x(""),R(!1),k(!1),t().then(H=>{if(H)throw new Error(ws);return W&&e("manage_providers")}).then(H=>{
if(H){if(!H.visit)throw new Error(ws);if(!W){s&&Hx(e,H.visit);return}return _.current=H.visit,R(!0),e("discover_providers",{visit:H.visit}).then($=>{W&&(f($.model_revision),l($.providers))})}}).catch(
H=>{W&&x(H.message)}),()=>{W=!1,s&&_.current&&Hx(e,_.current),_.current=null}},[e,K,r]);let T=o(W=>W.sources.find(H=>H.id===p[W.provider])??W.sources.find(H=>H.kind!=="unavailable")??W.sources[0],"sou\
rceFor"),P=(i??[]).filter(W=>c[W.provider]).map(T).filter(W=>W.kind!=="unavailable"),B=P.flatMap(W=>W.models.map(H=>({source:W.id,model:H}))),G=B.find(W=>JSON.stringify(W)===b),F=o(async W=>{let H=_.current;
if(H){w(!0),x("");try{W==="skip_providers"?await e(W,{visit:H}):await e(W,{visit:H,source:v?.source,sources:P.map($=>$.id),default_model:G?{...G,revision:h}:null},W==="provider_sign_in"?315e3:void 0),
_.current===H&&(_.current=null,R(!1)),n()}catch($){x($.message),C($.code==="SIGN_IN_REQUIRED"?$:null),$.code==="PROVIDERS_REOPENED"&&k(!0)}finally{w(!1)}}},"perform"),U=o(()=>{C(null),E||x("")},"revis\
e");return{rows:i,picked:c,model:b,setModel:g,error:y,busy:S,login:v,opened:M,sourceFor:T,selected:P,opts:B,choice:G,perform:F,toggle:o(W=>{U(),d({...c,[W]:!c[W]})},"toggle"),pickSource:o((W,H)=>{U(),
u({...p,[W]:H})},"pickSource"),reload:o(()=>{U(),A(W=>W+1)},"reload")}}o(Ul,"useProviderPicker");function Wl({request:e,read:t,restartNeeded:n,onDone:r,skipOnLeave:s}){io(t);let[i,l]=N(""),{rows:c,picked:d,model:p,setModel:u,error:h,busy:f,login:b,sourceFor:g,selected:y,opts:x,choice:S,perform:w,
toggle:K,pickSource:A,reload:v,opened:C}=Ul({request:e,restartNeeded:n,onDone:r,skipOnLeave:s}),M=(c??[]).filter(R=>R.label.toLowerCase().includes(i.trim().toLowerCase()));return m("section",{className:"\
cs-fr-providers","aria-label":"Model providers",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),c&&a("span",{children:`${c.length} found`})]}),c?.length>6&&
a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:o(R=>l(R.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:M.map(R=>{let E=g(
R),k=!!d[R.provider];return m("div",{className:"cs-fr-row","data-picked":k||void 0,children:[a(Ei,{id:R.provider,label:R.label}),m("div",{children:[a("strong",{children:R.label}),R.sources.length>1?a(
"select",{"aria-label":`Source for ${R.label}`,disabled:f,value:E.id,onChange:o(_=>A(R.provider,_.target.value),"onChange"),children:R.sources.map(_=>a("option",{value:_.id,children:_.profile},_.id))}):
a("small",{children:E.profile})]}),a("small",{title:E.reason||void 0,children:Mp[E.kind]}),a("button",{type:"button",disabled:f||E.kind==="unavailable","aria-label":`${k?"Remove":"Add"} ${R.label}`,"a\
ria-pressed":k,onClick:o(()=>K(R.provider),"onClick"),children:E.kind==="unavailable"?"–":k?"✓":"+"})]},R.provider)})}),c&&!M.length&&a("p",{children:c.length?"No matching providers":"No provider \
connections found"}),!c&&!h&&a("p",{role:"status",children:"Finding providers…"}),!!x.length&&m("label",{className:"cs-fr-model",children:["Default model",m("select",{value:S?p:"",disabled:f,onChange:o(
R=>u(R.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...x.map(R=>a("option",{value:JSON.stringify(R),children:R.model},JSON.stringify(R)))]})]}),h&&a("p",{role:"\
alert",children:h}),m("div",{className:"cs-fr-actions",children:[b?.browser&&a("button",{type:"button",disabled:f||!C,onClick:o(()=>{w("provider_sign_in")},"onClick"),children:"Sign in"}),c&&a("button",
{type:"button",className:"cs-fr-primary",disabled:f||!C||c.length>0&&!y.length,onClick:o(()=>{w("import_providers")},"onClick"),children:zl(c,y)}),h&&a("button",{type:"button",disabled:f,onClick:v,children:"\
Refresh"}),a("button",{type:"button",disabled:f||!C,onClick:o(()=>{w("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Wl,"ProviderPicker");var Ki=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
@media(prefers-reduced-motion:reduce){.cs-fr-ready{animation:none}}`;var yE=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],wE={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},Yx={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function vE({manifest:e,
begin:t,busy:n}){return m("div",{className:"cs-fr-intro",children:[...yE.map(([r,s])=>m("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),m("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${Nt(e.bytes,{approx:!0})} download · ${Nt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(vE,
"Welcome");function Tp({flow:e}){let[t,n]=N(!1),[r,s]=N(""),i=o(async f=>{if(!t){n(!0),s("");try{await f(),e.reload()}catch(b){s(b.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",h=l==="arrival";return l==="checking"?m("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:Ki}),a(Ue,{quiet:!0,
children:Yx.checking})]}):m("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:Ki}),a(Fo,{id:"\
platformer"}),h?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${zx}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:jx,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(vE,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(qx,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(Wl,{request:e.request,read:e.read,restartNeeded:e.
restartNeeded,onDone:e.reload},c.session):u&&c.image_decision==="pending"?a(jl,{request:e.request,read:e.read,onDone:e.reload},c.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"s\
tatus",children:Yx[l]??(u?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Pre\
paring your game tools…"}),vs(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",
{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a(
"p",{role:"alert",children:r}),u&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${wE[d.
current]??d.current}`:d.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),
e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,
onClick:o(()=>i(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(Tp,"FirstRunScreen");var AE=new Set(["failed","cancelled","interrupted"]),Qx="Restart Hermes to finish.",Vx=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),kE={state:"checking"},As=null;function _p(){
let e=ee(O.state.gateway),t=ee(Dt),n=ee(ca),r=L(null),[s,i]=N(null),[l,c]=N(0),d=Ce(()=>c(K=>K+1),[]),p=Ce(async(K,A={},v)=>{let C=r.current;if(!C||C.owner!==n)throw new Error("Reconnect to the curren\
t studio.");let{session:M,operation:R,snapshot:E}=C.data;if(K==="maintain"&&(!C.data.studio_route||!C.data.completed||(await ln(C)).length))throw Object.assign(new Error("The studio is in use."),{code:"\
STUDIO_BUSY"});return it(C,Gn,{session:M,operation:R,snapshot:E,...A,action:K},v)},[n]),u=Ce(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Dl(r.current)},
[n]),h=L(null),f=L(null),b=L(null);D(()=>{let K=!0,A,v,C=o(E=>{K&&i({owner:n,revision:t,...E})},"publish"),M=o(E=>{K&&(A=setTimeout(R,E))},"later");async function R(){let E=!1;try{let k=v?{...v,data:await it(
v,Gn)}:await Ol(n);if(!K)return;if(v){let F=v.data;if(k.data.state===F.state&&k.data.snapshot===F.snapshot&&k.data.session===F.session&&k.data.operation===F.operation){C({state:"error",data:k.data,error:"\
Studio verification could not be confirmed."}),M(4e3);return}v=null}r.current=k;let _=k.data,T=_.state;if((T!=="ready"||!_.studio_route)&&(As=null),T==="ready"&&_.studio_route){h.current===_.session&&
b.current!==_.session?(C({data:_,state:"arrival"}),A=setTimeout(()=>{b.current=_.session,M(0)},7500)):(As={owner:n,revision:t,data:_},C({data:_,state:T,arrived:b.current===_.session}),M(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(T)){C({data:_,state:T,shown:k}),M(4e3);return}if(!_.completed&&_.session&&_.provider_decision!=="legacy"&&(h.current=_.session),T==="recover"||
T==="installing"&&_.profile_state==="missing"){C({data:_,state:"profile"}),await p("profile"),M(0);return}if(T==="verify"||T==="connect"){if(k.stale){C({data:_,state:"error",error:Qx}),M(1800);return}
C({data:_,state:"connect"}),_.studio_route&&(E=!0,await p("verify")),M(_.studio_route?0:1800);return}if(!["installing","repair"].includes(T))throw new Error("Reconnect to the updated HermRetro plugin.");
let P=(await it(k,Fn,{action:"status"})).install;if(!K)return;if(!P||typeof P.state!="string")throw new Error("The installer could not be reached.");let B=P.state==="running"||P.elsewhere||P.worker_left;
if(!B&&T==="repair"&&!_.repair_paused&&f.current!==_.operation){f.current=_.operation;let F=await p("retry_install",{automatic:!0});f.current=F.operation??_.operation,M(0);return}!B&&T==="installing"&&
(!_.admitted||P.run_id!==_.operation)&&(P=(await p("install")).install);let G=!B&&(AE.has(P.state)||T==="repair");if(k.stale&&P.state==="done"&&!B&&!G&&!Vx(_)){C({data:_,state:"error",error:Qx}),M(1500);
return}if(C({data:_,state:"installing",progress:P,retry:G}),G){M(4e3);return}P.state==="done"&&_.studio_route&&!Vx(_)&&!B?(E=!0,await p("verify"),M(0)):M(1500)}catch(k){if(k.code==="SETUP_CHANGED"||k.
code==="INSTALL_IN_PROGRESS")M(1500);else if(K){As=null;let _=r.current,T=_?.owner===n&&_.revision===t?_.data:null;i(P=>P?.owner===n&&P.revision===t&&!E&&P.state==="installing"&&P.data.session===T?.session&&
P.data.operation===T?.operation?P:{owner:n,revision:t,state:"error",error:k.message,data:T}),E&&!k.answered&&(v=_),(!E||v)&&M(4e3)}}}return o(R,"tick"),e==="open"&&R(),()=>{K=!1,clearTimeout(A)}},[e,n,
t,l,p]);let g=s?.owner===n&&s.revision===t,y=!s&&As?.owner===n&&As.revision===t,x=g?s:y?{data:As.data,state:"ready"}:kE,S=!g&&s?.state==="ready",w=g?r.current:null;return{...x,reconciling:S,state:e===
"open"||x.state==="ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:w,read:w?(K,A,v)=>it(w,K,A,v):null,adopt:o(()=>it(x.shown,Gn,{action:"adopt",session:x.data.session,snapshot:x.data.
snapshot,adoptable:x.data.adoptable}),"adopt"),cancel:o(async()=>{let K=r.current;if(!K||x.progress?.run_id!==K.data.operation)throw new Error("This install changed.");await it(K,Fn,{action:"cancel",run_id:K.
data.operation}),d()},"cancel")}}o(_p,"useFirstRun");function Ip(e,t,n){let[r,s]=N(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await sd(e,t,n)}finally{s(!1)}}},"send")}}o(Ip,"useSendPrompt");function SE({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=Ip(e,t,n);return m("div",{className:"cs-actions",children:[m(z,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(j,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(No,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(SE,"PromptActions");function Jx({ctx:e,prompt:t,chat:n,label:r}){
return m("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(SE,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Jx,"PromptBlock");var Dp="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Zx({step:e,update:t}){return e.state==="done"?a(z,{onClick:o(()=>t({[bs[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(z,{onClick:o(()=>t({[bs[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(j,{name:"check",size:14}),"I've done this"]})}o(
Zx,"Confirm");function ey({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[a(gt,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[a(nn,{ctx:e,href:ls.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Zx,{step:t,update:n})]})]})}o(ey,"FirmwareBody");function Xx({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Xx,"Keys");function ty({step:e,update:t}){return m("div",{className:"cs-content",children:[a(gt,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[a(Xx,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Xx,{keys:["⌘","I"]})]}),a(Rr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[a("span",{children:a(
j,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Zx,{step:e,update:t})})]})}
o(ty,"DevModeBody");function ny({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(gt,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Rr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
a(gt,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Ug,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(nn,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Jx,{ctx:e,chat:r,label:"Install in chat",prompt:Dp})]}):a(Rr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(ny,"DeviceSoftwareBody");var EE=["Detect the device","Stream","Flash a cartridge","Capture"];function ry({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[a(gt,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:EE.map(n=>a(zg,{tone:t?"good":"",children:n},n))}),a(Rr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:m(z,{onClick:o(()=>O.navigate(Mo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(j,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(ry,"HardwareBody");var Op="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Gp({status:e,removeTools:t}){let n=De(),[r,s]=N("idle"),i=ka(),l=o(async()=>{if(Ct()){
O.notify({kind:"error",message:Xt}),s("idle");return}s("working");try{let c=t?await t():(await Ot(Ls,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");O.notify({kind:"\
success",message:`Downloaded tools removed (${Nt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=pe(c);O.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:Jr})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Gp,"useRemoveTools");function oy({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Gp({
status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-actions",children:[a("span",{children:Op}),a(z,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(z,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(z,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(oy,"RemoveTools");function sy(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return it(e,Gn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(sy,"sender");function Gr({checks:e=!0}={}){let[t,n]=N(
null),[r,s]=N(""),[i,l]=N(!1),c=ee(O.state.connectionId),d=ee(O.state.profile),p=L(null),u=L(0),h=Ce(async()=>{let w=++u.current;try{let K=await Ol(Oe()),A,v;e&&K.data.completed&&K.data.studio_route&&
(A=await it(K,St,{sync:!1}),v=await it(K,Os)),w===u.current&&(p.current=K,n({first:K.data,data:A,report:v}),s(""))}catch(K){w===u.current&&s(K.message)}},[e]);D(()=>(p.current=null,n(null),h(),()=>{u.
current++}),[h,c,d]);let f=Ce((...w)=>sy(p.current)(...w),[]),b=o(async w=>{l(!0);try{await w(),await h()}catch(K){s(K.message)}finally{l(!1)}},"act"),g=Ce(()=>Dl(p.current),[]),y=Ce(()=>it(p.current,
Ls,{},12e4),[]),x=Ce((w,K,A)=>it(p.current,w,K,A),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:f,read:x,act:b,removeTools:y,hold:o(()=>{let w=p.current;return{request:sy(
w),removeTools:o(()=>it(w,Ls,{},12e4),"removeTools")}},"hold"),restartNeeded:g}}o(Gr,"useStudioSetup");var iy=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var ql=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${iy}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${X};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${je};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${X}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${X};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${X};letter-spacing:.12em;text-transform:uppercase}.cs-fac\
ts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${X};letter-spacing:.1em;padding:1\
0px;
text-align:center;text-transform:uppercase}`;var ay=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${X}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var KE={firmware:ey,devmode:ty,devicecli:ny,hardware:ry};function Fp({ctx:e}){let[t,n]=N(!1),[r,s]=N(!1),[i,l]=ki(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:f,refresh:b,request:g,read:y,
act:x,removeTools:S,restartNeeded:w}=Gr();D(()=>{n(!1),s(!1)},[h,f]);let K=u.current,A=K?.data.studio_route?fa(K.route,()=>u.current===K&&ho(K)):void 0,v={data:c?.data,refetch:b},C={data:c?.report},M=(c?.
report?.components??[]).filter(E=>E.detected),R=Si({backend:c?.data?"ok":"checking",status:v,doctor:C,memory:i});return m("section",{className:"cs-maintenance",children:[a("style",{children:ql+ay+Ki}),
a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...M.map(E=>`${E.
label??E.id} ${E.detected}`)].filter(Boolean).join(" · ")}),a(z,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await g("verify")})},"onClick"),children:"Check again"}),
c?.first.state==="repair"&&a(z,{disabled:p,onClick:o(()=>{x(()=>g("retry_install"))},"onClick"),children:"Repair game tools"}),vs(c?.first)&&a(z,{disabled:p,onClick:o(()=>{x(()=>g("repair_profile",{},
24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&m("div",{children:[t?a(Wl,{request:g,read:y,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{n(!1),b()},"onD\
one")}):a(z,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(jl,{request:g,read:y,onDone:o(()=>{s(!1),b()},"onDone"),
onCancel:o(()=>s(!1),"onCancel")}):a(z,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(oy,{status:v,removeTools:S}),m("details",{open:i.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...R.filter(E=>E.hardware).map(E=>m("section",{children:[a("h4",{children:E.title}),a(KE[E.id],{ctx:e,step:E,status:v,update:l,chat:A})]},E.id))]})]})]})}
o(Fp,"SetupSettings");function ly({status:e}){let t=e.data?.profile,[n,r]=N(!1),[s,i]=N(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await Ep(t),O.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(gt,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Ue,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(Ue,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(z,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(ly,"StudioNeeded");function cy(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(cy,"blockRetainedControls");function CE(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&md(e)||cy(e)}o(CE,"blockRetainedKeys");function dy({shell:e}){let t=le(()=>e.gameList.filter(s=>!Et(s)),[e.gameList]);if(!e.retainingBuild&&!ut()&&!e.ambientStudio)
return a(ly,{status:e.status},"studio-needed");let n=a(Dx,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.
libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.
retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?cy:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?CE:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(dy,"Build");var Ci=new Map,Fr=null,NE=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Lp(){Fr=null;let e=[...Ci];Ci.clear();
for(let[t,n]of e){Re(t,s=>n.reduce(ch,s));let r=Be.get()[t];r&&!r.busy&&r.heldPick&&qn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&Ho(t)}}o(Lp,"flushChat\
Events");function BE(e,t){let n=Ci.get(e);if(n?n.push(t):Ci.set(e,[t]),!NE.has(t.type)){Fr&&Fr.cancel(),Lp();return}if(!Fr)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Lp);Fr={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Lp,50);Fr={cancel:o(()=>clearTimeout(s),"cancel")}}}o(BE,"queueChatEvent");var RE=fn();
function py(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;dh();let n=RE(e,()=>{ph(),Fr?.cancel(),Fr=null,Ci.clear(),$f()});if(t)for(let r of Wf)n.add(t(r,
s=>{if(!n.active())return;let i=$t.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){ti(i);return}BE(i,s)}}))}o(py,"watchBuildChats");var uy=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var my=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var fy=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var hy=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var gy=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var by=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var xy=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${X};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase}\

.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var yy=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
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
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${X};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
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
border-radius:5px;font:600 11px ${X};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-margin-block:12px}.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}
.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${X}}.cs-pt-question{font-size:14.5px;font-weight:600;line-height:1.4;overflow-wrap:anywhere}.cs-p\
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
.cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var wy=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
color:var(--ui-text-quaternary);display:flex;font:700 10px ${X};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pane\
l>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${X};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shado\
w:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var vy=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${X};padding:4px 6px}.cs-b-bn.o\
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${X};text-align:center\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var Ay=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${X};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${X};margin:0;overflow:auto\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var ky=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var Sy=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${X};font-variant-numeric:tabular-nums;paddi\
ng-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${X}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-t\
ext-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${X}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${X};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var Ey="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",Ky=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${X};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${je};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${X};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v-\
row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${X};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Ey} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${X};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${je};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${Ey}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${X};letter-spacing:.1em;padding:7px 8px;text-t\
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${X};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary);\

display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${X};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var Cy=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${X};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${X};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${X};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${je};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${X};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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
${je};margin-right:8px}.cs-b-pm-tabs{display:flex;flex-wrap:wrap;gap:6px}.cs-b-pm-tabs button{appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);colo\
r:var(--ui-text-secondary);
cursor:pointer;font:600 11px/1 ${X};padding:7px 9px}.cs-b-pm-tabs button b{color:var(--ui-text-tertiary);font-weight:400;margin-left:6px}.cs-b-pm-tabs button b.note{color:var(--ui-yellow)}.cs-b-pm-tab\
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
b{font:400 15px/1 ${je};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix(in srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-co\
ntent:center;
position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:14px;box-shadow:0 \
0
0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;width:380px}.cs-b-pm-pop h3{font:400 2\
0px/1.15
${je};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:none;margin:0;padding:0}.cs-b-pm-pop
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
${je};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-pm-sec p{align-items:baseline;display:flex;gap:8\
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
li em{font:600 10px/1 ${X};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:va\
r(--ui-accent)}
.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-direction:column;gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px)\
{
.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduced-motion:reduce){.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function Ny({game:e,prompt:t}){if(Et(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Uo(n?e.session.storedId:"",t)}o(Ny,"coverRequested");var By={id:"build",label:"Build",
Page:dy,pad:"build",css:[pf,xy,gy,Sy,lf,Ky,wy,Ay,uy,fy,vy,hy,my,cf,mf,ky,by,Cy,yy,df],register:o(e=>{py(e),Rg(e),ef(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active loc\
al game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":Ny,"games.chatPromptRequested":Ny,"emulator.presented":o(e=>of(e),"emulator.presented"),"games.removed":o(e=>Hf(e?.deleted),"game\
s.removed")}};var Ry="gameJobs",Ni=me(null),jp=new Set,go=me({}),bo=me(0),PE={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},zr=o(e=>PE[e?.kind]??"Working…","jobLabel"),
Ze=o(e=>e?.state==="running","running");function My(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&zp(e,n.
payload)}),t("plugin.hermretro.updates",()=>bo.set(bo.get()+1)))}o(My,"watchJobs");function zp(e,t){let n=go.get()[t.id];go.set({...go.get(),[t.id]:t}),!Ze(t)&&n?.state!==t.state&&(bo.set(bo.get()+1),
TE(t),_E(e,t))}o(zp,"record");function TE(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";On("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&On("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(TE,"removed");function _E(e,t){Lr(e)[t.id]&&(t.state==="failed"&&O.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
O.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&jr(e,t.id))}o(_E,"settle");function Lr(e){return Ni.get()===null&&Ni.set(e.storage.get(Ry,{})??{}),Ni.get()}o(Lr,"started");
function Up(e,t){e.storage.set(Ry,t),Ni.set(t)}o(Up,"keep");function jr(e,t){let{[t]:n,...r}=Lr(e);Up(e,r)}o(jr,"forget");function Bi(e){return Lr(e),ee(Ni)}o(Bi,"useStarted");async function Mn(e,t,n){
let r=Yr();Up(e,{...Lr(e),[r]:{method:t,params:n}}),jp.add(r);let s;try{s=await Pe(t,{...n,requestId:r})}catch(i){return i instanceof hn||pe(i).notLoaded?(jr(e,r),{error:$e(i,"install games")}):{requestId:r}}finally{
IE(e,r)}return s?.ok===!0&&s.job?(zp(e,s.job),{job:s.job}):(jr(e,r),{error:s?.error||"The change could not start."})}o(Mn,"startJob");function IE(e,t){jp.delete(t);let n=Lr(e)[t];n&&Up(e,{...Lr(e),[t]:{
...n,sentAt:Date.now()}})}o(IE,"sent");function DE(e,t,n){return!jp.has(t)&&(Lr(e)[t]?.sentAt??0)<n}o(DE,"couldSee");function $l(e,t,n){let r=De(),s=ee(go),i=ee(bo),l=Bi(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(Ze)||(n??[]).some(u=>Ze(u.job)),p=ye({queryKey:[q,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Pe(Km,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return D(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(g=>g.id)),h=p.data.askedAt??0,f=o(g=>!u.has(g)&&DE(e,g,h),"\
gone");for(let g of p.data.jobs)zp(e,g);for(let g of Object.keys(Lr(e)))f(g)&&jr(e,g);let b=Object.values(go.get()).filter(g=>Ze(g)&&f(g.id));b.length&&(go.set(Object.fromEntries(Object.entries(go.get()).
filter(([g])=>!b.some(y=>y.id===g)))),bo.set(bo.get()+1))},[p.data]),D(()=>{i&&(r.invalidateQueries({queryKey:[q,"games"]}),r.invalidateQueries({queryKey:[q,"gameBuildStatus"]}))},[i]),s}o($l,"useJobs");
function Ur(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Ze(r))??n}o(Ur,"jobFor");function Py({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=N(null),[l,c]=N("");async function d(p){c("");try{let u=await Pe(Qr,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c($e(u,"sign in"))}}return o(d,"signIn"),D(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),m("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?m(At,{children:[s.userCode?m(At,{children:[a("code",{children:s.userCode}),a(No,{label:"Copy code",text:s.userCode}),a(nn,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(z,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(z,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):m(At,{children:[a(z,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),m(nn,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):m(At,{children:[t.installer?a(z,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(nn,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(Py,"GithubSetup");function Hl({ctx:e,game:t,busy:n}){let[r,s]=N(!1);return!t||t.install||t.imported?null:m(At,{children:[m(z,{variant:"outline",size:"sm",disabled:n,onClick:()=>s(!0),children:[a(j,{name:"link-external",
size:13}),"Share"]}),a(xt,{open:r,onOpenChange:s,children:r?a(LE,{ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(Hl,"ShareButton");function Ty(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":
(e/1048576).toFixed(1)+" MB"}o(Ty,"size");function Wp({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>m("button",
{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(j,{name:l,size:14}):null,i]},s))})}o(Wp,"Choices");function cn({name:e,children:t}){return m("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}o(cn,"Row");function OE({report:e,github:t}){let n=new Set(e.changed);return m("details",{className:"cs-share-files",children:[m("summary",{children:["Review files (",e.manifest.
length,")"]}),e.manifest.map(r=>a(cn,{name:r.path,children:m("code",{children:[t&&n.has(r.path)?"Changed · ":"",Ty(r.size)]})},r.path))]})}o(OE,"Files");function GE({ctx:e,result:t,close:n}){let r=t.
settled||t;return m("div",{className:"cs-share-result",children:[a("h3",{children:r.result==="dropped"?"Upload interrupted":r.url?"Published":"Exported"}),m("code",{children:[r.path||r.repo," · v",r.
version]}),m("div",{className:"cs-share-actions",children:[r.url?a(nn,{ctx:e,href:r.url,children:"Open on GitHub"}):a(z,{variant:"outline",onClick:()=>{En(e,r.path,"Export path copied.")},children:"Sh\
ow in folder"}),r.url?a(z,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Copy link"}):null,a(z,{onClick:n,children:"Done"})]})]})}o(GE,"Result");var FE={starting:"Starting…",checking:"\
Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",installing:"Installing…"};function LE({ctx:e,game:t,close:n}){let r=Xo(t,!0),s=$l(e,"share",[t]),i=Bi(
e),[l,c]=N(()=>Object.keys(i||{}).find(I=>i[I].params.id===t.id&&[Fs,Qr].includes(i[I].method))),d=s[l],[p,u]=N(()=>i?.[l]?.params.kind||(i?.[l]?.method===Qr?"publish":"export")),h=p==="publish",[f,b]=N(
{mode:"source",format:"folder"}),[g,y]=N(null),[x,S]=N(!1),[w,K]=N(null),[A,v]=N(""),[C,M]=N(!1),[R,E]=N(0),k=L(0),_=o(()=>E(I=>I+1),"refresh"),T=!!(l&&(!d||Ze(d))),P=["installCli","installGit"].includes(
d?.kind),B=d?.result&&!P?d.result:g?.settled?g:null;D(()=>{d?.state==="failed"?(v(d.error?.error||"Try again."),c(null),S(!1),y(null)):P&&d?.state==="succeeded"?(c(null),_()):l&&!d&&!i?.[l]&&(c(null),
v("Connection lost. Check the destination before retrying."))},[l,d,i,P]);async function G(I){let Q=++k.current;M(!0),v("");try{if(h&&!I){let ce=await Pe(Qr,{action:"status"});if(Q!==k.current)return;
if(!ce?.ok)throw new Error(ce?.error||"Could not check GitHub setup.");if(K(ce),!ce.git||!ce.gh)return}let Z=await Pe(Fs,{...f,id:t.id,kind:p,action:"review"});if(Q!==k.current)return;if(!Z||Z.error){
v(Z?.error||"Could not review the game."),y(ce=>ce&&{...ce,review:null});return}y(Z),S(!!(I&&Z.review))}catch(Z){Q===k.current&&v($e(Z,"review the game"))}finally{Q===k.current&&M(!1)}}o(G,"review"),D(
()=>(l||G(!1),()=>{k.current+=1}),[p,R]);function F(I,Q){k.current+=1,M(!1),v(""),S(!1),y(Z=>Z&&{...Z,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),b(Z=>({...Z,[I]:Q,...I==="account"?
{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(I)&&_()}o(F,"change");function U(I){I!==p&&(y(null),K(null),S(!1),u(I))}o(U,"tab");async function W(I){M(!0),v("");let Q=I!==
"confirm",Z=await Mn(e,Q?Qr:Fs,Q?{action:I,id:t.id}:{action:I,id:t.id,kind:p,review:g.review});M(!1),Z.error?(v(Z.error),S(!1),y(null)):c(Z.job?.id||Z.requestId)}o(W,"begin");async function H(){try{let I=await Pe(
Fs,{action:"cancel",id:t.id,requestId:l});I?.ok||v(I?.error)}catch(I){v($e(I,"cancel sharing"))}}o(H,"cancel");async function $(){let I=await e.os.pickOpenPath({directories:!0,title:"Export destinatio\
n"});I&&F("destination",I)}o($,"browse");function re(I,Q,Z,ce){let fe=(x&&Q!=="bump"?Z:f[Q])??Z??"";return a(cn,{name:I,children:Q==="destination"&&e.os?.pickOpenPath?m("div",{className:"cs-share-path",
children:[a("input",{"aria-label":I,value:fe,onChange:ke=>F(Q,ke.target.value)}),a(z,{variant:"outline",size:"sm",onClick:()=>{$()},children:"Browse"})]}):x?a("strong",{children:fe}):ce?a("select",{"a\
ria-label":I,value:fe,onChange:ke=>F(Q,ke.target.value),children:ce.map(ke=>a("option",{value:ke,children:ke},ke))}):a("input",{"aria-label":I,value:fe,maxLength:Q==="changes"?300:void 0,onChange:ke=>F(
Q,ke.target.value)})})}o(re,"field");let J=g?.manifest,Y=[...new Set([g?.github?.login,...w?.accounts||[]].filter(Boolean))],ne=h&&w&&(!w.gh||!w.git||g?.blocking?.some(I=>["GH_MISSING","GH_SIGNED_OUT"].
includes(I.code))),ie=g?.repo?.state==="missing"?"Create & publish":g?.published?"Publish update":"Publish",oe=f.format==="zip"?"Export ZIP":"Export folder",ve=g?.review&&(!h||x);return m(yt,{className:"\
cs-share",bodyClassName:"cs-share-inner",children:[m(ct,{children:[a(dt,{children:h?"Publish to GitHub":"Export game"}),a("span",{children:h?"Publish your files to a public repository using GitHub CLI\
.":"Save your game as a folder or ZIP file without uploading it."})]}),B?a(GE,{ctx:e,result:B,close:n}):T?m("div",{className:"cs-share-result",role:"status",children:[FE[d?.step]||"Connecting…",d&&!P&&
["starting","checking"].includes(d.step)?a(z,{variant:"outline",onClick:()=>{H()},children:"Cancel"}):null,A]}):m(At,{children:[a(Wp,{label:"Destination",value:p,change:U,choices:[["export","Export","\
desktop-download"],["publish","GitHub","github"]]}),m("div",{className:"cs-share-body",children:[m("div",{className:"cs-share-game",children:[r?.thumb?a("img",{src:r.thumb,alt:""}):a(j,{name:"game",size:36}),
m("div",{children:[a("h3",{children:t.displayTitle||t.title}),m("code",{children:[g?.version?"v"+g.version:"",J?" · "+J.length+" files · "+Ty(J.reduce((I,Q)=>I+Q.size,0)):""]})]})]}),a(cn,{name:"Con\
tents",children:x?a("strong",{children:f.mode==="source"?"Source":"Game only"}):a(Wp,{label:"Contents",value:f.mode,change:I=>F("mode",I),choices:[["source","Source"],["game","Game only"]]})}),J?a(cn,
{name:"ROM",children:a("code",{children:g.rom||"Not included"})}):null,h?ne?m(At,{children:[w.git&&w.gh&&Y.length?a(cn,{name:"Account",children:m("select",{"aria-label":"Account",value:"",onChange:I=>F(
"account",I.target.value),children:[a("option",{value:"",disabled:!0,children:"Choose account"}),Y.map(I=>a("option",{value:I,children:I},I))]})}):null,a(Py,{ctx:e,setup:w,install:W,refresh:_})]}):g?.
github?.signedIn?m(At,{children:[Y.length>1&&!x?re("Account","account",g.github.login,Y):m(cn,{name:"Account",children:["@",g.github.login]}),a(cn,{name:"Visibility",children:a("strong",{children:"Pub\
lic"})}),g.published||x?a(cn,{name:"Repository",children:a("code",{children:g.repo.name})}):re("Repository","repo",g.repo.name),re("License","license",g.licence,g.licenses),re("Copyright","copyright",
g.copyright),g.published?re("Version bump","bump","patch",["patch","minor","major"]):null,re("Changelog","changes",g.changes||f.changes),g.published?m("details",{children:[a("summary",{children:"Publi\
sh history"}),[g.published,...g.published.history||[]].map(I=>a(cn,{name:"v"+I.version,children:m("code",{children:[I.commit.slice(0,8)," · ",I.source?"Source":"Game only"]})},I.commit))]}):null]}):null:
m(At,{children:[a(cn,{name:"GitHub account access",children:m("strong",{className:"cs-share-ok",children:[a(j,{name:"shield",size:14})," None"]})}),a(cn,{name:"Format",children:a(Wp,{label:"Format",value:f.
format,change:I=>F("format",I),choices:[["folder","Folder"],["zip","ZIP"]]})}),re("Destination","destination",g?.destination),re("Name","name",g?.name)]}),g?.removed?.length?m("details",{open:!0,children:[
m("summary",{children:["Removed from this version (",g.removed.length,")"]}),g.removed.map(I=>a("div",{children:I},I))]}):null,J?a(OE,{report:g,github:h}):null,ne?null:g?.warnings?.map((I,Q)=>a("div",
{className:"cs-share-warn",children:I.message},Q)),ne?null:g?.blocking?.map((I,Q)=>a("div",{role:"alert",children:I.message},Q)),A?a("div",{role:"alert",children:A}):null]}),m("div",{className:"cs-sha\
re-actions",children:[a(z,{variant:"ghost",onClick:x?()=>S(!1):n,children:x?"Back":"Cancel"}),ne?a(z,{variant:"outline",disabled:C,onClick:_,children:"Check again"}):a(z,{disabled:C||h&&g?.github?.signedIn&&
!f.changes?.trim()&&!A,onClick:()=>ve?void W("confirm"):void G(!0),children:C?"Checking…":ve?h?ie:oe:h?"Review upload":"Review export"})]})]})]})}o(LE,"SharePanel");var _y=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}.cs-share[role=dialog]{position:fixed;i\
nset:0 0
0 auto;width:min(76vw,920px);max-width:100vw;height:100%;max-height:100%;display:flex;flex-direction:column;gap:15px;transform:none;translate:none;border-radius:0;background:var(--ui-bg-editor);color:\
var(--ui-text-primary);
padding:20px 22px 0;font-size:13px;overflow:hidden}.cs-share .cs-share-inner{display:flex;flex:1;flex-direction:column;gap:14px;min-height:0;overflow:hidden;padding:0}.cs-share [data-slot=dialog-heade\
r]{
display:flex;flex-flow:row wrap;align-items:center;gap:12px;padding-right:28px;color:var(--ui-text-secondary)}.cs-share h2,.cs-share h3{font:700 22px/1.25 ${je};margin:0;text-transform:uppercase;color\
:var(--ui-text-primary)}
.cs-share-body{flex:1;min-height:0;overflow:auto;overflow-wrap:anywhere}.cs-share-options{display:flex;gap:3px;padding:3px;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary)\
;
border-radius:7px}.cs-share-options button{color:var(--ui-text-secondary);display:flex;justify-content:center;align-items:center;gap:8px;border:1px solid transparent;padding:6px 10px;cursor:pointer;ba\
ckground:transparent;
border-radius:5px;flex:1;white-space:nowrap}.cs-share-options button:hover{color:var(--ui-text-primary);background:var(--ui-bg-quaternary)}.cs-share-options [aria-pressed=true]{background:color-mix(in\

srgb,var(--ui-accent) 21%,transparent);color:var(--ui-text-primary);border-color:color-mix(in srgb,var(--ui-accent) 40%,transparent)}.cs-share-game{gap:14px;margin:4px 0 16px}.cs-share-game img{width:\
76px;
height:68px;border-radius:6px;image-rendering:pixelated}.cs-share code{font:12px/1.6 ${X};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-row{display:flex;flex-wrap:wrap;align-items:ce\
nter;
gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-path{display:flex;j\
ustify-content:flex-end;
gap:6px;width:min(62%,480px)}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{width:min(62%,480px);padding:6px 9px;background:var(--ui-bg-secondary);borde\
r:1px
solid var(--ui-stroke-secondary);border-radius:5px;font-size:13px;color:var(--ui-text-primary)}.cs-share-row select{width:auto;max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);pa\
dding:12px
0}.cs-share details .cs-share-row{min-height:32px;font:12px/1.4 ${X}}.cs-share-actions{justify-content:space-between;padding:12px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-share-ok{color:v\
ar(--ui-green);
display:flex;align-items:center;gap:6px}.cs-share-setup,.cs-share-warn,.cs-share [role=alert]{padding:7px 0}.cs-share-warn{color:var(--ui-yellow, var(--ui-text-secondary))}.cs-share [role=alert]{color\
:var(--ui-red)}
.cs-share-result{display:grid;gap:16px;margin:auto 0;overflow:auto}@media(max-width:760px){.cs-share[role=dialog]{width:100vw;padding:14px 14px 0}.cs-share-row input,.cs-share-path{width:100%}}`;var Iy=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
5cqw/1.3 ${X};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart
.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${je};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${X};gap:4px 12px;min-height:18px}.cs-gst{align-item\
s:center;
display:inline-flex;font:700 10px/1 ${X};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{\

color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${X};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform\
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

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${X};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var Dy=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${X};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text\
-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function nr(e,t={},n){try{return await Pe(wm,{action:e,...t},n)}catch(r){return{ok:!1,error:$e(r,"install on your Chromatic")}}}o(nr,"askDevice");var qp=me(0),$p=me(0),Ri=new Map,jE=["scanning","dispatching","flashing"],zE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},UE=o(
()=>qp.set(qp.get()+1),"followFlashes"),Oy=o(()=>$p.set($p.get()+1),"forgetDeviceStatus");function Gy(e){e?.requestId&&Ri.set(e.requestId,dn(e)?"following":"told"),UE()}o(Gy,"followFlash");var dn=o(e=>!!e&&
e.phase!=="settled","writing");function Yl(e){return dn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":zE[e?.outcome]??null}o(Yl,"flashLabel");function Fy(e){e.outcome===
"succeeded"?O.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&O.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(Fy,"tell");function WE(e){for(let t of e){let n=Ri.get(t.requestId);dn(t)?n!=="told"&&Ri.set(t.requestId,"following"):n==="following"&&(Ri.set(t.requestId,"told"),Fy(t))}}o(WE,
"observe");function Hp(e){let t=De(),n=ee(qp),r=ee($p),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=ye({queryKey:[q,"deviceInstall",r],queryFn:o(()=>nr("status"),"queryFn"),enabled:n>
0||s.some(dn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(dn)||jE.includes(u?.session?.state)||s.some(dn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return D(()=>{n>0&&i.refetch?.()},[n]),D(()=>{WE(l),l.some(p=>p.phase==="\
settled"&&Ri.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[q,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await nr("check",{game:p.id});u.ok!==!0?O.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?O.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&Fy(u.record),t.invalidateQueries({queryKey:[
q,"games"]}),i.refetch?.()},"check")}}o(Hp,"useDeviceOps");function Ly(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(Ly,"Art");function jy({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(z,{onClick:o(()=>{En(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(jy,"GamesFolder");var xo=me(null),zy=o(()=>ee(xo),"useFlash"),qE={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function Ql(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?qE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Ql,"installBlocked");var Yp=o(e=>xo.get()===e,"current");function ks(e,t){let n={...e,...t};return xo.set(n),n}o(ks,"show");async function Mi(e,t){let n=ks({surface:t,game:e},{step:"finding"}),r=await nr(
"devices",{game:e.id},12e4);if(!Yp(n)){r.session&&nr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?ks(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(xo.set(null),O.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=ks(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Qp(i,s[0].choice)}o(Mi,"startFlash");async function Qp(e,t){let n=ks(e,{step:"reading"}),r=await nr("confirm",{session:e.session,choice:t});if(Yp(n)){if(r.ok!==!0){
Vl(),O.notify({kind:"error",message:r.error||"The game could not be read."});return}ks(n,{step:"confirm",facts:r})}}o(Qp,"chooseDevice");async function Uy(e){let t=ks(e,{step:"sending"}),n=await nr("f\
lash",{session:e.session,confirm:e.facts.confirm});Yp(t)&&xo.set(null),Gy(n.record),n.ok!==!0&&O.notify({kind:"error",message:n.error||"Install failed."})}o(Uy,"confirmFlash");function Vl(){let e=xo.get();
!e||e.step==="sending"||(xo.set(null),e.session&&nr("cancel",{session:e.session}))}o(Vl,"closeFlash");var $E=36e5;function Wy(e){let t=De(),n=ye({queryKey:[q,"gameUpdates",e],queryFn:o(()=>Pe(Nm,{}),"queryFn"),refetchOnMount:"always",refetchInterval:$E,refetchOnWindowFocus:!1,retry:!1});D(()=>{n.data&&
t.invalidateQueries({queryKey:[q,"games"]})},[n.data])}o(Wy,"useUpdateCheck");function qy(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(qy,"updateLabel");var Hy="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",$y={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function HE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Et(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>xn(e,t,wh(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>xn(e,t,oi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${he} shows it beside the chat when it is built.`,run:o(()=>xn(e,t,oi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(HE,"primaryAction");function YE(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(YE,"changeRows");function QE({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[f,b]=N(!1),[g,y]=N(!1),x=L(null),S=t.displayTitle||t.title,w=HE(e,t,u),K=!["failed","unbuilt","romChange\
d"].includes(t.state),A=t.card??null,v=n?.cover??t.cover,C=A?.complete&&(t.imageVersion?v:!0),M=!Et(t),R=Ql(t,{hardwareOn:l,busy:r});D(()=>{if(!f)return;let T=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),P=o(G=>{x.current&&!x.current.contains(G.target)&&b(!1)},"onDown"),B=o(G=>{if(G.key==="Escape")b(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(G.
key==="ArrowDown"||G.key==="ArrowUp"){let F=T(),U=F.indexOf(document.activeElement);G.preventDefault(),F[(U+(G.key==="ArrowDown"?1:F.length-1))%F.length]?.focus?.()}},"onKey");return T()[0]?.focus?.(),
window.addEventListener("mousedown",P),window.addEventListener("keydown",B),()=>{window.removeEventListener("mousedown",P),window.removeEventListener("keydown",B)}},[f]);let E=o(async T=>{b(!1),y(!0);
try{await T()}finally{y(!1)}},"run"),k=o((T,P,B,{disabled:G=!1,why:F}={})=>m("button",{disabled:G,onClick:o(()=>{E(B)},"onClick"),role:"menuitem",title:F,type:"button",children:[a(j,{name:T,size:13}),
a("span",{children:P}),F&&G?a("em",{children:F}):null]},P),"item"),_=[...YE(t,s,k),t.state==="changed"&&t.webExport?k("play","Play last build",()=>u(t.id)):null,K?k("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!R,why:R??void 0}):null,i?.outcome==="unknown"&&d?k("question","Check",()=>d(t)):null,M?k("comment-discussion","Open its chat",()=>xn(e,t)):null,M&&!C&&h?k("sparkle",v?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?k("folder-opened","Show in folder",()=>En(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?k("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(hr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:k}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:x,
children:[a(wt,{label:w.title,children:m("button",{className:`main ${w.tone??"solid"}`,disabled:r||g||w.disabled===!0,onClick:o(()=>{E(w.run)},"onClick"),type:"button",children:[a(j,{name:w.icon,size:13}),
w.label]})}),a("button",{"aria-expanded":f,"aria-haspopup":"menu","aria-label":`More for ${S}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>b(!f),"onClick"),type:"button",children:a(j,
{name:"chevron-down",size:12})}),f&&!r?a("div",{"aria-label":`${S} actions`,className:"cs-gmenu",role:"menu",children:_}):null]})}o(QE,"GameActions");function VE({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(VE,"LayoutTag");function JE({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(JE,"DuplicateTag");var XE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function ZE({game:e,job:t,deviceOp:n}){if(Ze(t))return m("span",{className:"\
cs-gst change warn",children:[a("i",{}),zr(t)]});let r=Yl(n),s=o((i,l)=>m("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return dn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",qy(e.install.update)):r?s(XE[n.outcome]??"bad",r):null}o(ZE,"ChangeTag");function Yy({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,f,b]=Ar(t),g=t.displayTitle||t.title,y=t.card??null,x=Ze(n)||dn(s),S=!["unbuilt","failed","romChanged"].includes(t.state),w=S&&!x,[K,A]=$y[t.state]??
(t.state==="unchecked"?[]:$y.unbuilt),v=A?yh(t,{kind:!1}):[],C=v[v.length-1];return m("article",{className:"cs-gcard",children:[a(Yn,{disabled:!w,image:f,imageRef:h,pending:b,label:w?`Play ${g}`:g,note:S?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:g}),m("div",{className:"info",children:[a("h3",{title:g,children:g}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):y?.tagline?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).join(`
`),children:y.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:v.join(" · "),children:[A?m("span",{className:`cs-gst ${K}`,children:[a("i",
{}),A]}):null,a("span",{children:C}),a(ZE,{deviceOp:s,game:t,job:n}),a(VE,{layout:t.layout}),a(JE,{folders:t.duplicateId})]})]}),m("div",{className:"cs-game-actions",children:[a(QE,{ctx:e,game:t,image:f,
busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(Hl,{ctx:e,game:t,busy:x})]})]})}o(Yy,"GameCard");var Wr=me(null),eK={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Vy(e){let t={
game:e,plan:null};Wr.set(t);let n;try{n=await Pe(Gs,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:$e(r,"delete games")}}if(Wr.get()===t){if(n?.ok!==!0){Wr.set(null),O.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Wr.set({game:e,plan:n})}}o(Vy,"askDelete");var Qy=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function tK(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:eK[e.code]??"Not now"}o(tK,"why");function Jy({ctx:e}){let t=ee(Wr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Wr.
set(null);let c=await Mn(e,Gs,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&O.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=tK(l,n);return a(z,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[Qy(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Qy(l.part,
n.choices.length===1)},l.part)}):[];return a(xt,{open:!!t,onOpenChange:o(l=>{l||Wr.set(null)},"onOpenChange"),children:t?m(yt,{className:"cs-delete",children:[a(ct,{children:a(dt,{children:`Delete ${r}\
?`})}),n?null:a(Ue,{quiet:!0,children:"Reading the game…"}),a(_t,{children:[...i,a(z,{onClick:o(()=>Wr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(Jy,
"DeleteDialog");var Xy=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function nK(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(nK,"lastFlashedLine");function Jl({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Jl,"Fact");function Xl({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Xl,"Notes");function rK(e){if(e.step==="finding")return a(Ue,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Xl,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(z,{onClick:o(()=>{Qp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Xy(t)},t.choice))}),a(Xl,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(Jl,{label:"Version",value:t.version??"—"}),a(Jl,{label:"Device",value:Xy(t.device)}),
a(Jl,{label:"ROM size",value:Nt(t.sizeBytes,{unit:"KB"})}),a(Jl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:nK(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Xl,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(Ue,{children:"Re\
ading the game…"}),a(Xl,{diagnostics:e.diagnostics})]})}o(rK,"body");function oK(e){let t=a(z,{disabled:e.step==="sending",onClick:Vl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(z,{onClick:o(()=>{Mi(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(z,{disabled:e.step==="sendin\
g",onClick:o(()=>{Uy(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(oK,"actions");function Vp({surface:e}){let t=zy(),n=!!(t&&t.surface===e);return a(xt,{open:n,onOpenChange:o(
r=>{r||Vl()},"onOpenChange"),children:n?m(yt,{className:"cs-flash",children:[a(ct,{children:a(dt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),rK(t),a(_t,{children:oK(t)})]}):null})}
o(Vp,"FlashDialog");var sK=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function iK(e,t,n){let r=t.expect?.baseline??{},s=e?Ur(n,e):null;return!e||Ze(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(iK,"changedSince");function Zy({ctx:e,jobs:t,games:n}){let r=Bi(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?iK(i,s,t):!1;D(()=>{s&&l&&jr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(jr(e,s.id),d==="keep_mine"||!p)return;let u=await Mn(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&O.notify({kind:"error",message:u.error})},"choose");return a(xt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&jr(e,s.id)},"onOpenChange"),children:m(yt,{className:"cs-dl-choice",children:[a(ct,{children:a(
dt,{children:"You edited this game"})}),a(_t,{children:sK.map(([d,p])=>a(z,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(Zy,"ChoiceDia\
log");var aK=66e4;function e0(){let[e,t]=N(""),[n,r]=N(null),[s,i]=N(null),l=L(""),c=L(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,f;r(u);try{f={link:u,answer:await Pe(Sm,{link:u},aK)}}catch(b){f={link:u,error:$e(b,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(f))},"read"),review:s,close:o(()=>i(null),"close")}}o(e0,"useLinkReview");function t0({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return m("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(z,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(t0,"LinkBox");function lK(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(lK,"blocker");var cK=60,n0=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function dK(e,t){return[...e].length>cK?"Too long":t.some(n=>n0(n)===n0(e))?"Taken":null}o(dK,"titleBlocker");var pK=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Jp({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Jp,"List");function uK({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Jp,{items:[...e.deleted,...n?[pK(n,"chat")]:[]],title:"Deleted"}),a(Jp,{items:e.replaced,title:"Replaced"}),a(Jp,{items:e.added,title:"Added"})]})}
o(uK,"Changes");function r0({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=N(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=N(()=>new Set);D(()=>h(new Set),[e]),D(()=>Bo("game\
s.removed",K=>{K?.left&&h(A=>new Set(A).add(K.id))}),[]);let f=o(()=>{i(null),r()},"close"),b=o(K=>{i(null),n(K)},"choose"),g=o(async()=>{let K={plan:null};i(K);let A;try{A=await Pe(Gs,{action:"plan",
id:l.id})}catch(v){A={ok:!1,error:$e(v,"overwrite games")}}if(A?.ok!==!0){f(),O.notify({kind:"error",message:A?.error||"The game could not be read."});return}i(v=>v===K?{plan:A}:v)},"overwrite"),y=o(()=>[
a(ct,{children:a(dt,{children:`You already have ${l.title}`})},"head"),a(_t,{children:[a(z,{onClick:o(()=>{g()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(z,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(z,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let K=p?lK(
p):null;return[a(ct,{children:a(dt,{children:`Overwrite ${l.title}?`})},"head"),p?a(uK,{changes:d,plan:p},"changes"):a(Ue,{quiet:!0,children:"Reading the game…"},"reading"),a(_t,{children:[a(z,{disabled:!p||
!!K,onClick:o(()=>b({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:K??void 0,variant:"destructive",children:K?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:K})]}):"Overwrite"},"overwrite"),a(z,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),S=o(()=>{let K=s.title.trim(),A=dK(K,c.taken.filter(M=>!u.
has(M.id)).map(M=>M.title)),v=!!K&&!A,C=o(()=>{v&&b({choice:"rename",holder:l.id,title:K})},"submit");return[a(ct,{children:a(dt,{children:"Rename"})},"head"),a(Xi,{"aria-label":"Title",autoFocus:!0,onChange:o(
M=>i({title:M.target.value}),"onChange"),onFocus:o(M=>M.target.select(),"onFocus"),onKeyDown:o(M=>{M.key==="Enter"&&!M.nativeEvent?.isComposing&&(M.preventDefault(),C())},"onKeyDown"),value:s.title},"\
title"),a(_t,{children:[a(z,{disabled:!v,onClick:C,size:"sm",title:A??void 0,variant:"default",children:A?m("span",{children:["Rename",a("em",{className:"cs-why",children:A})]}):"Rename"},"rename"),a(
z,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(xt,{open:!!(t&&d),onOpenChange:o(K=>{K||f()},"onOpenChange"),children:t&&d?a(yt,{className:"cs-dl\
-conflict",children:o(()=>s===null?y():"title"in s?S():x(),"shown")()}):null})}o(r0,"ConflictDialog");var o0=[["game","Install game"],["game+source","Install game + source"]];function s0(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(s0,"blocker");var Xp=o(e=>Nt(e,e<1e6?{unit:"KB"}:{}),"bytes");function mK(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Xp(n(t.mode)):null:[n("game")?Xp(n("game")):null,r?`${Xp(r)} with source`:null].filter(Boolean).join(", ")||null}o(mK,"sizes");function fK(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(fK,"findings");function i0({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=N(null),[c,d]=N(null),p=i?n[i.requestId]:null,u=Object.values(n).find(E=>E.kind==="install"&&E.game===t.id&&Ze(E))??null,f=(t.alreadyInstalled??[]).find(E=>E.sameSource)??null,b=f?null:t.conflict??
null,g=f?.id??b?.holder.id,y=g?r.find(E=>E.id===g):null,x=y?Ur(n,y):null,S=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",w=Ze(p)||Ze(x)||!!u;D(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let K=o(async(E,k={})=>{let _={source:t.source,commit:t.commit,mode:E,title:t.title,identity:t.id,...k},T=await Mn(e,Em,_);T.error?O.notify({kind:"error",message:T.error}):l({requestId:T.
job?.id??T.requestId,mode:E})},"install"),A=o((E,k,_,T)=>a("span",{title:_??void 0,children:a(z,{disabled:!!_||w||S,onClick:T,size:"sm",variant:E==="game"?"default":"outline",children:Ze(p)&&i?.mode===
E?zr(p):k})},E),"button"),v=!!f&&f.ref===t.source?.ref&&f.commit===t.commit,C=f?[v?A("installed","Installed","This version is installed.",null):A(f.mode,"Update",s0(t.modes?.[f.mode]),()=>K(f.mode,{holder:f.
id}))]:o0.map(([E,k])=>A(E,k,s0(t.modes?.[E]),()=>b?d(E):K(E))),M=v?[]:f?[f.mode]:o0.map(([E])=>E),R=t.containsCode&&M.includes("game+source")?m("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return m("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,m("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,mK(t,f),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:fK(t).map(E=>a("li",{children:E.message},E.message??E.code))}),m("div",{className:"cs-dl-actions",children:[...C,u&&!(Ze(p)&&u.id===p.id)?m("span",{className:"cs-g\
st",children:[a("i",{}),zr(u)]},"job"):null,R,a(z,{disabled:w,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),b?a(r0,{conflict:b,mode:c,onChoose:o(E=>{let k=c;d(null),K(k,{conflict:E})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(i0,"ReviewCard");async function Zp(e,t,n){let r=await Mn(e,t,n);r.error&&O.notify({kind:"error",message:r.error})}o(Zp,"changeGame");var a0=o(e=>({update:o(t=>Zp(e,Hc,{id:t.id}),"update"),goBack:o(t=>Zp(e,Am,{id:t.id}),
"goBack"),reinstall:o(t=>Zp(e,Hc,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function hK({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(hK,"Read");function gK({job:e}){return m("article",{className:"cs-gcard",children:[a(Zo,{disabled:!0,game:null,label:e.title,title:e.title}),m("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[a("i",{}),zr(e)]})})]})]})}o(gK,"Installing");function bK({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Ur(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(Ze).map(s=>`${n[s.game]??s.title}: ${zr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(bK,"Announcer");function l0({ctx:e,cards:t=[],games:n,jobs:r}){let s=e0(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&Ze(c)&&c.game!==i?.id);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[m("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(t0,{review:s})]}),a(hK,{review:s}),i?a(i0,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(gK,{job:c},c.id))]}):null,a(Zy,{ctx:e,games:n,jobs:r}),a(bK,{games:n,jobs:r})]})}o(l0,"Downloaded");function xK({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(z,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(xK,"DeviceStrip");function c0({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Hp([e]),s=Ql(e,{hardwareOn:t,busy:Ze(e.job)||dn(r[e.id]??e.deviceOp)});return[a(cs,{disabled:!!s,
icon:"desktop-download",run:o(()=>Mi(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Vp,{surface:"bar"},"dialog")]}o(c0,"InstallButton");function yK({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(yK,"DeviceChip");function wK({games:e,ops:t}){let n=e.map(r=>[r,Yl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(wK,"FlashAnnouncer");function vK({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(j,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(vK,"NewGameCard");function AK({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(jy,{ctx:e,path:t.data?.gamesDir},"folder"),f=a0(e),b=m(z,{onClick:c,size:"sm",variant:"default",children:[a(j,{name:"add",size:14}),"New game"]}),g=[a(Vp,{surface:"shelf"},"flash"),a(Jy,
{ctx:e},"delete"),a(wK,{games:u??[],ops:r.ops},"announce")],y=o(w=>a(Yy,{ctx:e,game:w,job:Ur(n,w),changes:f,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Vy,onInstall:o(
K=>Mi(K,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},w.id),"card"),x=a(l0,{ctx:e,cards:(u??[]).filter(w=>w.section==="downloaded").map(y),games:u??[],jobs:n},"downloaded"),S=s?a(gt,{children:s}):null;
return s&&!u?.length?[a(gl,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:S}),a("div",{children:b})]},"err")]:u?u.length?
[a(gl,{title:"Your games",children:[a(yK,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:b},"new")]},"head"),S?a("div",{role:"alert",children:S},"err"):null,m("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),m("div",{className:"cs-shelf",children:[...u.filter(w=>w.section!=="downloaded").map(y),
a(vK,{onNewGame:c},"new")]})]},"mine"),x,h,...g]:[a(xK,{hardwareOn:i,onSetUpDevice:d},"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(gt,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(z,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(Ly,{})]},"e\
mpty"),x,...g]:[a(gl,{title:"Your games"},"head"),a(Ue,{quiet:!0,children:"Reading your games…"},"wait")]}o(AK,"GamesPage");function d0({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=$l(e.ctx,e.viaProfile,e.games.data?.games),s=Hp(e.games.data?.games);return Wy(e.viaProfile),a(AK,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{On("games.coverRequested",{game:i,prompt:Hy}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(d0,"Games");var p0=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${X};letter-spacing:.1em\
;margin:0;
text-transform:uppercase}.cs-dl-link{align-items:center;display:flex;flex:1 1 320px;gap:8px;max-width:560px;min-width:0}.cs-dl-link input{background:var(--ui-bg-secondary);border:1px solid var(--ui-st\
roke-secondary);
border-radius:6px;color:var(--ui-text-primary);flex:1;font:12.5px ${X};height:30px;min-width:0;padding:0 10px}.cs-dl-link input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}
.cs-dl-review{align-items:start;background:var(--ui-bg-quaternary);border-radius:8px;display:grid;gap:16px;grid-template-columns:auto minmax(0,1fr);max-width:720px;padding:14px}.cs-dl-review .cover{he\
ight:144px;
image-rendering:pixelated;width:160px}.cs-dl-review h3{font:700 20px/1 ${je};letter-spacing:.03em;margin:0;text-transform:uppercase}.cs-dl-meta{color:var(--ui-text-tertiary);font:11.5px ${X};margin:0}\

.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-actions{align-items:center\
;
display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 0 0);height:1px;ove\
rflow:hidden;
position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height\
:50vh;
overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${X};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;\

font:12px ${X};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}@container (max-width: 520px){.cs-dl-review{grid-template-columns:1fr}}`;var u0={id:"games",label:"Games",Page:d0,css:[Iy,p0,Dy,_y],register:My,listens:{"games.removed":Oy},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Hl],"emulator.barActions":[c0]}};async function Zl(e,t){let n=await e(vm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Zl,"readGameBuildStatus");function kK({game:e,open:t}){let n=ye({queryKey:[q,"captures",e?.id??null],queryFn:o(()=>mt(ym,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Rr,{children:$e(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Rr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(kK,"Captures");function ec({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===kt;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(wt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(hr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Et(t)?null:a(cs,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(wt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(z,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(j,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(wt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(z,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(j,{name:"screen-full",size:14})})})})]},"bar"),a(kK,{game:t,
open:p&&i},"caps")]}o(ec,"EmulatorBar");function tc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(z,{onClick:n,size:"sm",
variant:"default",children:[a(j,{name:"refresh",size:14}),"Load the new build"]}),a(z,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(tc,"OverPlayer");var m0=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function nc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(nc,"rngOf");var at=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Rt=32;function f0(e){let t=Math.ceil(e.W/Rt)+1,n=Math.ceil((e.H+64)/Rt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Rt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Rt)),p=Math.max(0,Math.floor((l.y+64)/Rt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Rt));for(let h=p;h<=u;h++)for(let f=c;f<=d;f++)i[h*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(f0,"indexColliders");function yo(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Rt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Rt)),d=Math.max(0,Math.floor((n.y-8+64)/Rt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Rt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let f of t[u*e.gw+h])f._st!==i&&(f._st=i,s.push(f));if(r)for(let u of r)s.push(u);return s}o(yo,"near");function Mt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
yo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?yo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)at(t,f)&&(t.vx>0&&p+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&p>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let f of c)at(t,f)&&(t.vy>0&&u<=f.y+.01?(t.y=f.y-t.h,t.vy=0,s=f):t.vy<0&&h>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,i=f));if(!n&&t.vy>=0)for(let f of d){let b=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&u<=b+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=b&&(t.y=b-t.h,t.vy=0,s=f)}return{ground:s,bumped:i,wall:l}}o(Mt,"physStep");function h0(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of yo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of yo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(h0,"solidAt");var wo=2,g0=1e3/60,SK=150,EK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function KK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/wo),Math.ceil((i.right-n.left)/wo)])}return r}o(KK,"flatSpans");function b0({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:f,isHidden:b,onVisibilityChange:g,onThemeChange:y}=r,x=null,S="",w="",
K="",A=null,v=null,C=null,M=0,R=null,E=null,k=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*wo}px`);let _=o(()=>{A!==null&&l(A),A=null,C=null},"pause"),T=o(H=>{if(A=null,b()||
k()){_();return}M+=Math.min(100,H-(C??H)),C=H;let $=0;for(;M>=g0&&$<4;)x.step(),M-=g0,$++;$&&x.render(),A=i(T)},"frame"),P=o(()=>{if(v=null,b())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){_();return}let $=Math.ceil(H.width/wo),re=Math.ceil(H.height/wo),J=!!e.querySelector?.('[data-at-flat="arrival"]'),Y=KK(e,t),ne=JSON.stringify(Y),ie=ya(e,u),oe=EK(ie.rgb);if(ie.
css!==K&&e.style.setProperty("--cs-at-bg",ie.css),K=ie.css,!x||x.W!==$||x.H!==re||S!==ne){let ve=x;if(x=n(s),x.build($,re,{flat:Y}),S=ne,t.style.width=`${$*wo}px`,t.style.height=`${re*wo}px`,x.attach(
t,oe),k())for(let I=0;I<90;I++)x.step();ve&&Object.assign(x,{score:ve.score,coinsGot:ve.coinsGot}),(J||ve?.arriving)&&(x.arrive(),x.arriving=J),x.render()}else w!==oe&&(x.setPalette(oe),x.render());!!x.
arriving!==J&&(J&&x.arrive(),x.arriving=J,x.render()),w=oe,!k()&&A===null&&(A=i(T))},"sync"),B=o((H,$=!x)=>{b()||v!==null||R||($?R=p(()=>{R=null,P()}):v=c(P,H))},"schedule"),G=o(()=>{R?.(),R=null,v!==
null&&d(v),v=null},"cancelSync"),F=o(()=>{(b()||k())&&_(),!R&&(G(),B(0))},"motionChanged"),U=o(()=>{if(b())_(),e.style.removeProperty("--cs-at-bg"),K="",E?.(),E=null;else if(!E){let H=h("data-at-flat",
()=>B(SK)),$=y(()=>B(0));E=o(()=>{H(),$()},"unwatchPage")}G(),B(0,!0)},"visibilityChanged"),W=g(U);return f?.addEventListener("change",F),U(),()=>{_(),G(),E?.(),W(),e.style.removeProperty("--cs-at-bg"),
e.style.removeProperty("--cs-at-ground"),f?.removeEventListener("change",F)}}o(b0,"runAttract");function y0(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of CK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(y0,"buildSurfaces");function CK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of yo(e,e.sGrid,d))if(at(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(CK,"standRuns");function NK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of yo(e,e.sGrid,c))if(at(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(NK,"trimSpan");function Ao(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Ao,"surfaceAt");function rr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,f=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=f*1.4;let b=Mt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(b.ground){if(b.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(u===0)continue;return{s:Ao(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(rr,"simulate");function w0(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Mt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(w0,"trail");function tu(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Mt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Ao(e,r.x+10/2,r.y+28)}return null}o(tu,"landsFrom");var x0=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function v0(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),f=n.get(c.s.id);(!f||h<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of x0)r(rr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of x0)r(rr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(rr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(rr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(v0,"edgesFor");function oc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(oc,"withoutMovers");function A0(e){oc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,v0(e,t))})}o(A0,"buildEdges");function k0(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of ko(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,C)=>C.y-v.y);if(!p.length)break;let u=p[0],
h=s(u.y),f=Math.floor(u.x0/24),b=Math.ceil(u.x1/24)-1,g=null,y=o((v,C)=>{if(v>=e.gTop-1||C<0||C+2>=e.cols)return!1;for(let M=C;M<C+3;M++)if(!t(M,v)||e.at(M,v)!==0||e.at(M,v-1)!==0||e.at(M,v-2)!==0||e.
at(M,v+1)!==0||M>0&&e.at(M-1,v)!==0&&M===C||e.at(M+1,v)!==0&&M===C+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let C of[f-1,b-1,f-3,b+1,Math.floor((f+b)/2)-1,f-4,b+2])if(y(h+v,C)){g={r:h+v,c:C};
break}if(g)break}if(!g){i.add(u.id);continue}let{r:x,c:S}=g;for(let v=S;v<S+3;v++)e.grid[x*e.cols+v]=5;let w={x:S*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let K=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Rt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Rt));v++)for(let C=Math.max(0,Math.floor(w.x/Rt));C<=Math.min(K-1,Math.floor((w.x+w.w)/Rt));C++)e.oGrid[v*K+C].push(w);let A={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!NK(e,A)){i.add(u.id);continue}e.surfaces.push(A),oc(e,()=>{for(let v of e.surfaces)(v===A||Math.abs(v.y-A.y)<160&&v.x1>A.x0-160&&v.x0<A.x1+160)&&e.edges.
set(v.id,v0(e,v))}),l++}return l}o(k0,"connect");function ko(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(ko,"shortest");function S0(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(S0,"firstEdge");function E0(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(g=>{for(let y of e.solids)if(at({x:g.x-2,y:g.y-2,w:g.w+4,h:g.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&at({x:g.x-1,
y:g.y,w:g.w+2,h:g.h+3},y))return!0;return g.x<2||g.x+g.w>n-2||g.y<14},"blocked"),l=n*r>38e4?56:42,c=o(g=>e.coinSpots.some(y=>Math.hypot(y.x-g.x,y.y-g.y)<l),"crowded"),d=o((g,y)=>{let x=[];for(let S of g){
let w={x:S.x,y:S.y,w:12,h:16};if(i(w)||c(w))return null;x.push(S)}for(let S of x)y&&(S.arc=y),e.coinSpots.push(S);return x},"add"),p=e.surfaces.map(g=>g.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));oc(e,()=>{for(let g of p){if(e.arcs.length>=u)break;let y=e.surfaces[g],x=(e.edges.get(g)||[]).filter(S=>S.mode==="jump"&&Math.abs(S.lx-S.tx)>=40&&e.surfaces[S.to].y<=y.y+4).sort(()=>t()-.5);for(let S of x){
let w=w0(e,S.tx,y.y,S.lx);if(!w)continue;let K=[],A=null;for(let E of w)(!A||Math.hypot(E.x-A.x,E.y-A.y)>=30)&&(K.push({x:Math.round(E.x)-6,y:Math.round(E.y)-8}),A=E);let v=K.slice(1,-1).filter(E=>!i(
{x:E.x,y:E.y,w:12,h:16}));if(v.length<3)continue;let C=Math.floor((v.length-Math.min(4,v.length))/2),M={from:g,to:S.to,tx:S.tx,lx:S.lx,coins:[]},R=d(v.slice(C,C+Math.min(4,v.length)),M);if(R){M.coins=
R,e.arcs.push(M);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let g of e.surfaces)g.r-g.l>=34&&f[Math.min(3,Math.floor(g.y/(e.groundY/4+.01)))].push(g);for(let g of f)g.sort(()=>t()-
.5);let b=[];for(let g=0;f.some(y=>y.length);g++){let y=f[g%4];y.length&&b.push(y.shift())}for(let g of b){if(e.coinSpots.length>=h)break;if(e.arcs.some(S=>S.from===g.id||S.to===g.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((g.r-g.l)/200)),x=(g.r-g.l)/y;for(let S=0;S<y&&e.coinSpots.length<h;S++){let w=g.l+S*x,K=w+x,A=K-w>=90&&t()<.6?3:2,v=30,C=t()<.25?52:0,M=(A-1)*v,R=w+M/2+t()*Math.max(
0,K-w-M);d(Array.from({length:A},(E,k)=>({x:Math.round(R+(k-(A-1)/2)*v)-6,y:g.y-22-C})))}}e.coinSpots=e.coinSpots.filter(g=>{if(g.arc)return!0;let y={x:g.x,y:g.y,w:12,h:16},x=null;for(let K of e.surfaces)
g.x+6>=K.l-1&&g.x+6<=K.r+1&&K.y>=g.y+16&&(!x||K.y<x.y)&&(x=K);if(!x)return!1;let S={x:g.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(at(S,y))return!0;let w={...S,vy:-6.6};for(let K=0;K<90;K++){if(Mt(e,w,
!1),at(w,y))return!0;if(w.vy===0&&K>2)break}return!1})}o(E0,"placeCoins");function K0(e,t,n,{flat:r=[]}={}){let s=nc(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((T,P)=>T<0||T>=i||P<0||P>=l?0:d[P*i+T],"at"),u=o((T,P,B)=>{T>=0&&T<i&&
P>=0&&P<l&&(d[P*i+T]=B)},"set"),h=o(T=>c+T*24,"cellY"),f=o((T,P)=>P>=1,"free"),b=l-2;for(let T=0;T<i;T++)u(T,b,1),u(T,b+1,2);let g=new Uint8Array(i),y=o((T,P)=>{for(let B=Math.max(0,T);B<=Math.min(i-1,
P);B++)g[B]=1},"claim"),x=o((T,P)=>{for(let B=T;B<=P;B++)if(B<2||B>i-3||g[B])return!1;return!0},"open"),S=[],w=o((T,P,B)=>{for(let G=1;G<=B;G++)u(T,b-G,6),u(T+1,b-G,6);S.push({c:T,dir:P,h:B,x:T*24,y:h(
b-B),timer:60+Math.floor(s()*300)}),y(T-1,T+2)},"pipe");for(let[T,P]of r)y(Math.floor(T/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!g[1]&&!g[2]&&(w(1,1,2),y(0,4)),!g[i-3]&&!g[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let T=Math.floor(i/26);for(let P=0;P<T*3&&S.length<2+T;P++){let B=4+Math.floor(s()*(i-8));x(B-1,B+2)&&w(B,s()<.5?-1:1,2)}}let K=[];if(i>=14){let T=Math.max(1,Math.round(i/18));for(let P=0;P<T*6&&K.length<
T;P++){let G=3+Math.floor(s()*(i-6-2));if(x(G-2,G+2+1)){for(let F=G;F<G+2;F++)u(F,b,0),u(F,b+1,0);K.push({c0:G,c1:G+2-1}),y(G-2,G+2+1)}}}if(l>=9){let T=Math.floor(i/22);for(let P=0,B=0;P<T*6&&B<T;P++){
let G=2+Math.floor(s()*2),F=3+Math.floor(s()*(i-6-2*G));if(x(F-1,F+2*G)){for(let U=0;U<G;U++)for(let W=0;W<=U;W++)u(F+U,b-1-W,8),u(F+2*G-1-U,b-1-W,8);y(F-1,F+2*G),B++}}}if(l>=18){let T=Math.floor(i/30);
for(let P=0,B=0;P<T*8&&B<T;P++){let G=4+Math.floor(s()*Math.min(6,l/4)),F=4+Math.floor(s()*(i-9)),U=x(F-1,F+2);for(let W=1;W<=G+2&&U;W++)for(let H=F-1;H<=F+2;H++)(!f(H,b-W)||p(H,b-W)!==0)&&(U=!1);if(U){
for(let W=1;W<=G;W++)u(F,b-W,8),u(F+1,b-W,8);u(F-1,b-G,5),u(F+2,b-G,5),y(F-1,F+2),B++}}}let A=[],v=o((T,P,B=3)=>{for(let G=0;G<=B;G++)if(p(T,P+G)!==0&&G>0)return!1;return p(T,P)===0},"clear");{let T=[];
for(let P=b-3;P>=1;P-=3)T.push(P);T[T.length-1]>1&&T.push(1),T.forEach((P,B)=>{let G=B===T.length-1,F=(B%2?0:3)+Math.floor(s()*2),U="";for(;F<i;){let W=G?3+Math.floor(s()*3):3+Math.floor(s()*2),H=[];for(let oe=F;oe<
Math.min(i,F+W);oe++)H.push(oe);let $=o(oe=>p(oe,P-1)===0&&(P<2||p(oe,P-2)===0),"head"),re=H.filter(oe=>f(oe,P)&&p(oe,P)===0&&$(oe)&&v(oe,P,2)),J=H.filter(oe=>f(oe,P)&&p(oe,P)===0&&$(oe)&&v(oe,P,2)),Y=s();
(G||B===0)&&(Y=0);let ne=Y<.52?"ledge":Y<.84?"brick":"qline";ne===U&&ne!=="ledge"&&(ne="ledge"),ne==="island"&&(P>b-4||J.length<3||J.some(oe=>!f(oe,P+1)||p(oe,P+1)!==0))&&(ne="ledge"),(ne==="brick"||ne===
"qline")&&J.length<3&&(ne="ledge");let ie=!1;if(ne==="ledge")for(let oe of re)u(oe,P,5),ie=!0;else if(ne==="brick"){for(let ve of J)u(ve,P,3);let oe=J[1+Math.floor(s()*(J.length-2))];u(oe,P,4),ie=!0}else if(ne===
"island"){for(let oe of J)u(oe,P,1),u(oe,P+1,2);ie=!0}else{for(let oe=0;oe<J.length;oe+=2)u(J[oe],P,4);ie=!0}ie&&(U=ne),F+=W+(ie?2+Math.floor(s()*2):1)}})}let C=[];if(e>=300&&l>=8)for(let T of[1,-1]){
let P=Math.max(4,Math.floor(i/4)),B=[];for(let U=3;U<b-3;U++)for(let W=0;W<P;W++){let H=T>0?i-1-W:W;(p(H,U)===5||p(H,U)===3)&&p(H,U-1)===0&&p(H-T,U-1)===0&&f(H,U-1)&&B.push([H,U])}if(!B.length)continue;
let[G,F]=B[Math.floor(s()*B.length)];u(G,F-1,7),C.push({c:G,r:F-1,x:G*24,y:h(F-1),timer:100+Math.floor(s()*200),dir:-T})}let M=null;if(i>=18){for(let T=i-5;T>i-11;T--)if(p(T,b)===1&&p(T,b-1)===0&&p(T+
1,b-1)===0){M={x:T*24+11,y:h(b),h:Math.min(5,b-2)*24};break}}for(let T of K){let P=b-3,B=T.c0*24-40,G=(T.c1+1)*24-8+48;for(let F=Math.floor(B/24)-1;F<=Math.ceil(G/24);F++)for(let U of[P,P-1])p(F,U)===
5&&u(F,U,0);for(let F=Math.floor(B/24)-2;F<=Math.ceil(G/24)+1;F++)for(let U of[P-2,P-3])(p(F,U)===3||p(F,U)===4)&&u(F,U,5)}let R=[],E=[];for(let T=0;T<l;T++){let P=0;for(;P<i;){let B=p(P,T);if(B===1||
B===2||B===3||B===6||B===7||B===8){let G=P;for(;G+1<i&&[1,2,3,6,7,8].includes(p(G+1,T));)G++;R.push({x:P*24,y:h(T),w:(G-P+1)*24,h:24,kind:"tile"}),P=G+1}else if(B===4){let G={c:P,r:T,x:P*24,y:h(T),active:!0,
bump:0,reset:0};A.push(G),R.push({x:G.x,y:G.y,w:24,h:24,kind:"block",ref:G}),P++}else if(B===5){let G=P;for(;G+1<i&&p(G+1,T)===5;)G++;E.push({x:P*24,y:h(T),w:(G-P+1)*24,h:8,kind:"ledge"}),P=G+1}else P++}}
let k=[];for(let T of K){let P=h(b-3);if(P<48)continue;let B=T.c0*24-40,G=(T.c1+1)*24-8,F={x:B,y:P,w:48,h:8,x0:B,x1:G,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};k.push(F),E.push(F)}let _={W:e,H:t,cols:i,rows:l,
oy:c,gTop:b,grid:d,at:p,solids:R,oneways:E,surfaces:[],edges:new Map,blocks:A,pipes:S,pits:K,movers:k,cannons:C,flag:M,rng:s,groundY:h(b)};f0(_),y0(_),A0(_),_.steps=k0(_,f),E0(_,s),_.decos=[];for(let T=0;T<
i;T++){if(p(T,b)!==1||p(T,b-1)!==0)continue;let P=s();P<.22?_.decos.push({type:"bush",x:T*24,y:_.groundY}):P<.36?_.decos.push({type:"flower",x:T*24+4,y:_.groundY,ph:Math.floor(s()*60)}):P<.42&&_.decos.
push({type:"tree",x:T*24,y:_.groundY})}return _}o(K0,"buildLevel");var C0={pickGoal(e){let t=this.L,n=this.girl,r=ko(t,e.id),s=[],i=o((h,f,b)=>{let g=null;for(let y of t.surfaces)h>=y.x0-2&&h<=y.x1+2&&y.y>=f&&y.y-f<=b&&(!g||y.y<g.y)&&(g=y);return g},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let f=i(h.x+6,h.y+16,70);if(!f)continue;let b=r.dist.get(f.id);b!==void 0&&s.push({kind:"\
coin",ref:h,s:f,x:h.x+6,jump:h.y+16<f.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:b,far:c>.5})}for(let h of t.arcs){let f=h.live.filter(g=>g.on).length;if(!f||h.skipUntil>this.frame)continue;let b=r.
dist.get(h.from);b!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:b,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let f=i(
h.x+24/2,h.y+24,70);if(!f)continue;let b=r.dist.get(f.id);b!==void 0&&s.push({kind:"block",ref:h,s:f,x:h.x+24/2,jump:!0,w:1.3,cost:b})}for(let h of this.items){let f=i(h.x+11,h.y+h.h-1,40);if(!f)continue;
let b=r.dist.get(f.id);b!==void 0&&s.push({kind:"item",ref:h,s:f,x:h.x+11,jump:!1,w:4,cost:b})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let f=this.frame-(n.seen.get(h.id)??-1e9),
b=Math.min(1,f/2400);if(b<.25)continue;let g=Math.abs(h.y-t.groundY)<1,y=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:b*(g?1.5:1+.35*y),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let f=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));f>u&&(u=f,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let f=l.y+28,b=Mt(i,l,!1);if(r.path){let g=r.
path(u+1);p.x=g.x-2,p.y=g.y}else p.x+=r.vx;if(!d&&at(l,p)){if(!(r.stompable&&l.vy>0&&f<=p.y+3))return!1;d=!0}if(b.ground&&u>0){let g=r.path?r.path(u+10):null,y=g?{x:g.x-2,y:g.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!at(l,y))&&!!Ao(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(tu(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(tu(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Ao(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Ao(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=rr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=ko(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Ao(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let f=rr(
t,r,s,"jump",h);return f&&f.s&&f.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=ko(t,c.id),e.pathsFrom=c.id);let h=S0(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],b=!1;for(let g of f){let y=rr(t,r,s,"jump",r+g);if(y&&y.s){this.startExec("jump",r+g),e.ride=0,b=!0;break}}if(!b&&e.ride>120)for(let g of[
h*40,-h*40,h*70,-h*70]){let y=rr(t,r,s,"walk",r+g);if(y&&y.s){this.startExec("walk",r+g),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Mt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&at(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)at(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var N0={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Mt(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Mt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:Mt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;h0(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),at(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!at(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};at(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,at(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var B0={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},sc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:B0,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:B0,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var BK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],nu=BK.map(e=>[...e].reverse().join("")),RK=22,ic=12,ac=15,ru=o(([e,t])=>[RK-1-e,t],"ngM"),ou={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(ru),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(ru),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(ru)},R0=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],MK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function T0(){return Array.from({length:40},()=>Array(30).fill("."))}o(T0,"ngGrid");function or(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(or,"ngPut");function Ti(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&or(e,n+l,r+i,s[l])})}o(Ti,"ngStamp");function su(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;or(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(su,"ngLine");function _i(e,t,n,r,s,i){
su(e,t,n,r,s,i),su(e,t+1,n,r+1,s,i)}o(_i,"ngThick");var lc=o(e=>e*Math.PI/180,"ngRad");function M0(e,t,n,r,s,i){let l=e+Math.sin(lc(n))*s,c=t+Math.cos(lc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(lc(
d))*i,ey:c+Math.cos(lc(d))*i}}o(M0,"ngLimb");function _0(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(_0,"ngOutline");function cc(e,t,n=()=>!0){let r=T0();t(r),_0(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(cc,"n\
gLayer");var So={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function P0(e){let t=T0(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(R=>{let[E,k]=e.legs[R];return{k:R,...M0(n+(R==="f"?1:-2),i,E,-k,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(R=>R.ey)):-e.lift;i+=c;for(let R of l)R.ky+=c,R.ey+=c;let d=e.lean||0,p=i-2,u=p-R0.length,h=u+1,f=n-ic+d,b=u-nu.length+1+(e.lag||0),g=o(R=>{let E=n+d+(R==="\
f"?So.dx:-So.dx),[k,_]=e.arms[R];return{sx:E,...M0(E,h+1,k,_,So.upper,So.fore)}},"arm"),y=o((R,E)=>{let k=So.thick?_i:su,_=So.ink||"W";k(R,E.sx,h+1,E.kx,E.ky,_),k(R,E.kx,E.ky,E.ex,E.ey,_),So.hand&&or(
R,E.ex,E.ey+1,"W")},"drawArm"),x=o((R,E,k)=>{let _=Math.round(E.ex),T=Math.round(E.ey)+1;for(let P=-1;P<=(k?2:1);P++)or(R,_+P,T,"K");or(R,_,T-1,"K"),or(R,_+1,T-1,"K")},"shoe"),S=nu.slice(ac),w=S.map(R=>R.
slice(0,ic-1)),K=S.map(R=>".".repeat(ic-1)+R.slice(ic-1));Ti(t,w,f,b+ac);let A=g("b");cc(t,R=>y(R,A));let v=l[0];cc(t,R=>{_i(R,n-2,i,v.kx,v.ky,"W"),_i(R,v.kx,v.ky,v.ex,v.ey,"W")}),x(t,v,!1),Ti(t,MK[e.
skirt||"still"],n-6,p),Ti(t,R0,n-5+d,u);let C=l[1];if(cc(t,R=>{_i(R,n+1,i+1,C.kx,C.ky,"W"),_i(R,C.kx,C.ky,C.ex,C.ey,"W")},(R,E,k)=>!(k==="K"&&E<i+1)),x(t,C,!0),Ti(t,nu.slice(0,ac),f,b),Ti(t,K,f,b+ac),
e.blink)for(let[R,E]of ou.open)or(t,f+R,b+E,"W");if(e.eyes==="x"){for(let[R,E]of ou.hurtW)or(t,f+R,b+E,"W");for(let[R,E]of ou.hurtK)or(t,f+R,b+E,"K")}let M=g("f");return cc(t,R=>y(R,M)),_0(t),t.map(R=>R.
join(""))}o(P0,"ngDraw");var PK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function I0(){let e={};for(let[t,n]of Object.entries(PK))e[t]=Array.isArray(n)?n.
map(P0):P0(n);return e}o(I0,"ngFrames");var D0=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],O0=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],G0=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],iu=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],F0=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],L0=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],au=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],j0=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var z0=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],U0=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],W0=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],q0=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],$0=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],H0=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function ar(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(ar,"canvas");function ir(e,t){let n=ar(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(ir,"sprite");function TK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(TK,"outlined");function sr(e,t){let n=ir(e,t);return[n,Y0(n)]}o(sr,"pair");function Y0(e){let t=ar(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(Y0,"flipped");var _K=I0();function Q0(e){let t=sc[e],n=o((i,l)=>{let c=i[0].length+2,d=ir([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
TK(d,t.girlLine),[d,Y0(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(_K).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:z0.map(i=>sr(i,t.bug)),bugFlat:sr(U0,t.bug),spiny:W0.map(i=>sr(i,t.spiny)),blob:q0.map(i=>sr(i,t.blob)),blobFlat:sr($0,t.blob),bat:H0.map(i=>sr(i,t.bat)),bullet:sr(O0,t.bullet),cannon:sr(
F0,t.cannon),coin:D0.map(i=>ir(i,t.coin)),coinHud:ir(L0,t.coin),wing:sr(G0,t.wing),heart:ir(au,{K:t.hud[0],R:t.hud[2]}),heartOff:ir(au,{K:t.hud[0],R:t.hud[4]}),spark:j0.map(i=>ir(i,{W:t.spark})),q:ir(
iu,{K:t.block[3]}),qHi:ir(iu,{K:t.block[2]})}}o(Q0,"makeSprites");var IK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},DK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Ii=new Map;function V0(e,t){return Ii.has(e)||(Ii.size>300&&Ii.clear(),Ii.set(e,t())),
Ii.get(e)}o(V0,"remember");function dc(e,t){return V0(`t|${e}|${t}`,()=>{let n=ar(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(IK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(dc,"pixelText");function J0(e,t){return V0(`s|${e}|${t}`,()=>{let n=ar(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=DK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(J0,"smal\
lText");function X0(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let b=0;b<3;b++)t.drawImage(b<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=dc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=dc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=dc("DEMO PLAY",n.hud[3]),u=dc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<h-8&&t.drawImage(d,f,s+2),r>420&&
l+14+u.width<f-12&&t.drawImage(u,l+14,s+2)}o(X0,"drawHud");var OK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),Z0={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=sc[e],this.spr=Q0(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=ar(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=ar(n,r),i=s.getContext("2d");{let h=t.sky.length,f=i.createImageData(n,r),b=t.sky.map(OK);for(let g=0;g<
r;g++){let y=g/r*h,x=Math.min(h-1,Math.floor(y)),S=y-x;for(let w=0;w<n;w++){let K=x;x<h-1&&S>.78&&(K=(w+g)%2===0?x+1:x),x<h-1&&S>.9&&(K=x+1-((w+g*3)%4===0?1:0));let A=(g*n+w)*4,v=b[K];f.data[A]=v[0],f.
data[A+1]=v[1],f.data[A+2]=v[2],f.data[A+3]=255}}if(i.putImageData(f,0,0),t.dither)for(let g=0;g<r*.6;g+=4)for(let y=g/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,g,1,1);if(t.moon){let g=Math.round(
n*.84),y=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let S=-9;S<=9;S++)S*S+x*x<=81&&(S+4)**2+(x-2)**2>40&&i.fillRect(g+S,y+x,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let f=0;f<h;f++){let b=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:b>.96})}}let l=e.groundY,c=o((h,f,b,g,y,x)=>{i.fillStyle=x;for(let S=0;S<n;S++){let w=Math.round(f+h*(.5+.5*Math.sin(S*b+y))+h*.35*Math.sin(S*g+y*2));i.fillRect(S,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=ar(n,r),p=d.getContext("2d"),u=o(h=>h===1||h===2||h===3||h===4||h===6||h===7||
h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<e.rows;h++)for(let f=0;f<e.cols;f++){let b=e.at(f,h),g=f*24,y=e.oy+h*24;b===1?this.drawGround(p,g,y,!u(
e.at(f,h-1)),e.at(f-1,h)===0,e.at(f+1,h)===0):b===2?this.drawDirt(p,g,y,e.at(f-1,h)===0,e.at(f+1,h)===0,h<e.gTop&&e.at(f,h+1)===0):b===3?this.drawBrick(p,g,y):b===5?this.drawLedge(p,g,y,e.at(f-1,h)!==
5,e.at(f+1,h)!==5):b===8&&this.drawStone(p,g,y)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(J0(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||X0(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Di=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=nc(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=K0(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=ko(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Mt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Di.prototype,C0,N0,Z0);var ew={id:"platformer",css:[m0],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=b0({host:e,canvasEl:r,
makeWorld:o(i=>new Di(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var pc=[ew];var tw=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var nw=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var rw=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${X};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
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
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${X};letter-spacing:.\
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
font:13px/1.5 ${X};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${je};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${X};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${je};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${X};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var ow=`@media(prefers-reduced-motion:no-preference){.cs-page[data-first-run-handoff] .cs-b-new{animation:cs-first-game-enter .65s ease-out both}@keyframes cs-first-game-enter{from{opacity:0}to{opacit\
y:1}}}.cs-refresh{
border:0;background:transparent;color:var(--ui-text-secondary);cursor:pointer;padding:4px}.cs-top{align-items:center;background:var(--ui-bg-editor);border-bottom:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:24px;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);padding:14px clamp(16px,3.5cqi,64px);position:sticky;top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primar\
y);
cursor:pointer;font:700 18px/.9 ${je};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${X};gap:7px;letter-spacing:.12em;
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
display:inline-flex;font:400 11px/1 ${X};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgro\
und:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${X};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${X};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:v\
ar(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var sw=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${X};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui\
-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${X};letter-spacing:.08em}.cs-upd-r\
elh
span{color:var(--ui-text-tertiary);font:11px ${X}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${X};letter-spacing:.14em;
padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${X};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;height\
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
${X};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var uc="",lu=new WeakMap,iw="hermretro-page-style";function GK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[ql,ow,sw,rw,nw,...pc.flatMap(n=>n.css??[]),...e.flatMap(
t),tw].join("")}o(GK,"composeStyles");function aw(e){uc=GK(e)}o(aw,"installPageStyles");function mc(){return ae(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=lu.get(e);if(!t){let n=e.
getElementById(iw);n||(n=e.createElement("style"),n.id=iw,e.head.appendChild(n)),t={count:0,node:n},lu.set(e,t)}return t.node.textContent!==uc&&(t.node.textContent=uc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),lu.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:uc}):null}o(mc,"PageStyle");var lw=me(!0),lr=me(0),Oi=me({}),fc=me({}),Ss=new Map,hc=new Set,cu=o(e=>`side:${e}`,"sideSurface"),cw=o(e=>`${q}.emulator.${e}`,"sideKey");var gc=o((e,t)=>fc.set({...fc.get(),[e]:t}),"wait");function bc(e,t){if(!t||typeof O.openWorkspace!="function")return!1;let n=cw(t.id),r=cu(t.id),s=document.documentElement.dataset.shell==="portal";s?
gc(t.id,!0):zt(r);try{let i=O.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(j,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(LK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Ss.delete(t.id),gc(t.id,!1),yn(r)},"onClose")});return Ss.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return gc(t.id,!1),yn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(bc,"openSideEmulator");function FK(e){let[t,n]=N(typeof ResizeObserver!=
"function");return D(()=>vt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(FK,"useOnScreen");function LK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===kt,i=cu(r),l=ee(jt),c=ee(lr),[d]=N(()=>typeof O.
paneVisibility=="function"?O.paneVisibility(n):lw),p=L(null),u=FK(p),h=ee(d)!==!1&&u,f=!!ee(fc)[r],b=l===i,g=b&&h&&!s;D(()=>{h&&(f||l===null)&&(gc(r,!1),zt(i))},[l,h,f]),D(()=>()=>yn(i),[]);let y=ye({
queryKey:[q,"gameBuildStatus","side",r],queryFn:o(()=>Zl(mt,r),"queryFn"),enabled:g,refetchInterval:g?5e3:!1,staleTime:2e3,retry:!1}),x=L({checking:g,tick:c}),S=y.data?.code==="NO_GAME";D(()=>Bo("game\
s.removed",Y=>Y?.id===r&&void y.refetch?.()),[r]),D(()=>{S&&!y.isError&&!y.isFetching&&Ss.get(r)?.()},[S,y.isError,y.isFetching]),D(()=>{let Y=x.current;x.current={checking:g,tick:c},g&&(!Y.checking||
c!==Y.tick)&&y.refetch?.({cancelRefetch:Y.checking})},[g,c]);let w=s?ea:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[K,A]=N(0),[v,C]=N(null),[M,R]=N(!1),E=ee(Oi)[r]??null,k=L(E?.seq??
0),[_,T]=N(null);D(()=>{let Y=E?.seq??0;Y!==k.current&&(k.current=Y,C(null),A(ne=>ne+1))},[E?.seq]);let P=E?.note&&_!==E.seq?E.note:null,{player:B,opened:G}=us({scope:"side",id:r,reload:K,game:y.data?.
game,queryFn:o(async()=>(await Ot(Ln,{id:r},3e4)).data,"queryFn"),enabled:b}),F=L(null),U=L(null),W=y.isError?null:ds(y.data?.game,B.data),H=!!(b&&W&&v!==W),$=b&&B.data?.url?`${G}:${B.data.url}`:null,
re=fr({ctx:e,frameKey:$,frameRef:F,onAnnotate:o(Y=>xl(e,w,Y),"onAnnotate"),scopeRef:p,visible:b&&h}),J=!!y.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:p,children:[a(mc,{},"style"),...b?[a(ec,{capturesOpen:M,ctx:e,focused:re.focused,game:w,hardwareOn:J,onAsk:o(()=>yl(e,w,re.snap),"onAsk"),onFull:o(()=>{U.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:o(()=>R(Y=>!Y),"onToggleCaptures"),player:B},"bar"),P?m("div",{className:"cs-side-note",role:"note",children:[a(j,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:P}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>T(E.seq),"onClick"),title:"Dismiss",type:"button",children:a(j,{name:"close",size:12})})]},
"note"):null,a(Mr,{game:w,onRefresh:o(()=>A(Y=>Y+1),"onRefresh"),player:B,refreshing:B.isFetching},"notice"),a(Pr,{ctx:e,frameKey:$,frameRef:F,game:w,player:B,ready:re.frame.ready,stageRef:U,visible:!0,
over:a(tc,{game:w,onLater:o(()=>C(W),"onLater"),onReload:o(()=>A(Y=>Y+1),"onReload"),rebuilt:H},"over")},"player")]:[a(ps,{onBring:o(()=>zt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(LK,
"SideEmulator");function dw({ctx:e,game:t,canMovePlayer:n}){let r=typeof O.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(z,{onClick:o(()=>{n()&&bc(e,t)&&document.documentElement.dataset.shell==="portal"&&Io("page",()=>O.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(dw,"SideEmulatorRow");function jK(e){let t=e?.name==="tool_call"?en(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Qs||e.error)return null;let n=vn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(jK,"presentedGame");function pw(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
hc.has(p))return!1;hc.add(p);let u=Oi.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let f={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Oi.set(
{...u,[t]:f}),On("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),lr.set(lr.get()+1),i||Td()===t?!1:bc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(pw,"presentGame");
var zK=fn();function uw(e){let t=zK(e,()=>{hc.clear();for(let l of[...Ss.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?en(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(_f.has(p))lr.set(lr.get()+1);else if(p===Qs){let u=jK(c);u&&pw(e,u,{fromBuild:u.buildConversation===!0||Xs(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;lr.set(lr.get()+1);let p,u=s;try{p=(await Ot(ra,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),f=Array.isArray(p.presentations)?p.presentations:[],b=new Map;for(let g of f)g&&typeof g.gameId=="strin\
g"&&g.thisProfile!==!1&&g.t>h&&b.set(g.gameId,g);for(let g of b.values()){let y=g.buildConversation===!0||Xs(g.sessionId)||Xs(g.conversationId);pw(e,{gameId:g.gameId,title:g.title,note:g.note,presentedAt:g.
t},{fromBuild:y,fromHistory:!0,sessionId:g.sessionId,conversationId:g.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(uw,"watchBuilds");function mw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=Fe(Tr);return[a(ec,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Mr,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(mw,"Emulator");function fw({shell:e}){let{player:t}=e;return a(tc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(fw,"EmulatorOverPlayer");var hw=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${X};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${X};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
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
margin:0 auto;max-width:560px;padding:24px}`;function UK({shell:e,canMovePlayer:t}){return a(dw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(UK,"BelowPlayer");function WK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(WK,"EmulatorBadge");var gw={id:"emulator",label:"Emulator",Page:mw,Badge:WK,pad:"flush",BelowPlayer:UK,OverPlayer:fw,css:[hw],register:uw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Fi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},$r=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Eo(e){if(!$r(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Eo,"d\
uration");var Li=o(e=>$r(e)?`$${e.toFixed(2)}`:"—","usd"),bt=o(e=>$r(e)?e.toLocaleString("en-US"):"—","count");function xc(e){return $r(e)?e<1e4?bt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(xc,"compact");function Pt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Pt,"batchTitle");var pu={gbdk:"GBDK",gbstudio:"GB Studio"},Pn=o(e=>$r(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Gt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Eo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:Li},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:bt},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:bt},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:bt}],Gi=o((e,t)=>$r(e.of(t))?e.of(t):null,"reported"),du=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),yc=o(e=>du(e)===0,"isRanked");
function uu(e,t){let n=t.filter(r=>yc(r)&&Gi(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(uu,"best");function bw(e,t,n){let r=Math.max(0,...n.map(i=>Gi(e,i)??0)),s=Gi(e,t);
return s===null||r===0?0:s/r}o(bw,"share");function xw(e,t,n){let r=o(s=>Gi(t,s),"value");return[...e].sort((s,i)=>du(s)-du(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(xw,"boardOrder");
var yw=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:$r(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function ww(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>Gi(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Gt[0]),usd:n(Gt[1])}}o(ww,"totals");var qK=[{label:"\
Fastest",metric:Gt[0]},{label:"Cheapest to finish",metric:Gt[1]},{label:"Fewest mistakes",metric:Gt[3]}],vw=o(e=>qK.map(({label:t,metric:n})=>({label:t,run:uu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Aw(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+($r(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(Aw,"toolRows");function mu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Fi.stopped:
`${t} of ${e.runs.length} finished`}}o(mu,"batchState");function wc({batch:e}){let{state:t,told:n}=mu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(wc,"BatchState");function fu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=ye({enabled:s,queryKey:[q,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(tm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(fu,"useCover");function vc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>st(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(vc,"run\
Labels");function Es({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=fu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Yn,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?Fi[r.state]:"No game"})}o(Es,"RunCart");function Ks({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(Yt,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Ks,"RunName");var Ac=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Fi[e.state]??e.state}),"RunState");function kc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=fu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=st(r.model);return a(
Yn,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(kc,"StripCart");function kw({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=Jo(),d=Pt(n),p=Pn(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(kc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(wc,{batch:n})]})}o(kw,"BatchRow");function Ft({call:e,store:t,reread:n}){let[r,s]=N(!1),[i,l]=N(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Ft,"useStoreChange");function Sc({target:e,store:t,reread:n,onDeleted:r}){let s=Ft({call:e.call,store:t,reread:n}),[i,l]=N(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Zu,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(xt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?m(yt,{children:[a(ct,{children:a(dt,{children:`Delete ${i.title}?`})}),a(_t,{children:[a(z,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(z,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(Sc,"useDeleteBatches");var $K=8;function Sw({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=N(null),u=(d??[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),h=o(y=>p(u.includes(
y)?u.filter(x=>x!==y):[...u,y]),"tick"),f=Sc({target:e,store:t,reread:n,onDeleted:o(y=>{p(x=>x?.filter(S=>!y.includes(S))??null),c(y)},"onDeleted")}),b=o(()=>{let y=u.length===1?r.find(x=>x.id===u[0]):
null;f.ask(u,y?Pt(y):`${u.length} batches`)},"askDelete"),g=d?[a(z,{disabled:f.busy||!u.length,onClick:b,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(z,{disabled:u.
length<2||u.length>$K,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(z,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(z,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[a(z,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...g]}),f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(kw,{batch:y,onOpen:o(()=>i(y.id),"onOpen"),onTick:d?()=>h(y.id):null,store:t,target:e,ticked:u.includes(y.id)},y.id))}),f.dialog]})}o(
Sw,"AllBatches");var HK=5,Ew=212,YK=40,QK=6,VK=o(e=>Math.max(0,Math.min(QK,Math.floor((e+YK)/Ew)-1)),"stacksThatFit");function JK({target:e,store:t,batch:n,onOpen:r}){let[s,i]=Jo(),l=Pt(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,HK).map(c=>a(kc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${Pn(n)}, ${mu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(wc,{batch:n})]})]})}o(JK,"BatchStack");function Kw({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=L(null),[l,c]=N(5*Ew);return D(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),vt(p,d)},
[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,VK(l)).map(d=>a(JK,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),m("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(Kw,"BatchShelf");var hu="benchmark",XK=2e4,ZK=3e3,Cw=o(e=>zt(hu,e),"takePlayer"),ji=o(({onClick:e})=>m(z,{onClick:e,size:"sm",variant:"default",children:[a(j,{name:"play",size:14}),"Play"]}),"PlayButton");function Nw({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=ee(jt)===hu,[d,p]=N(0),[u,h]=N(null),f=L(null),b={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};D(()=>()=>yn(hu),[]);
let g=L(c);D(()=>{c?g.current=!0:g.current&&l()},[c]);let[y,x]=N({attempt:-1}),S=y.attempt===d?y:{isFetching:!0};D(()=>{let R=c;return R&&t.call(im,{store:n,batch:r.id,run:s.folder}).then(E=>({data:E?.
ok?E:{error:E?.error||"This game could not be played."}}),E=>({isError:!0,error:E})).then(E=>R&&x({attempt:d,...E})),()=>{R=!1}},[d,c]);let w=c&&S.data?.url?`${d}:${S.data.url}`:null,A=fr({ctx:e,frameKey:w,
frameRef:f,visible:c}).frame.ready,v=o(()=>p(R=>R+1),"again"),C=L({heard:!1,wait:null});D(()=>{let R=C.current={heard:!1,wait:null},E=o(k=>{f.current&&k.source===f.current.contentWindow&&k.data?.cs===
Kt.LISTENING&&(R.heard=!0)},"listen");return window.addEventListener("message",E),()=>{window.removeEventListener("message",E),clearTimeout(R.wait)}},[w]);let M=o(()=>{let R=C.current,E=o(()=>{R.heard||
h(w),R.heard=!1},"judge");clearTimeout(R.wait),R.heard?E():R.wait=setTimeout(E,ZK)},"onLoad");return D(()=>{if(!w||A)return;let R=setTimeout(()=>h(w),XK);return()=>clearTimeout(R)},[w,A]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(z,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:b.title})]}),a(Mr,{game:b,onRefresh:v,
player:S,refreshing:S.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(ji,{onClick:v})]})}):a(Pr,{ctx:e,frameKey:w,frameRef:f,game:b,onLoad:M,player:S,ready:A,visible:!0})]})}o(Nw,"PlayView");var eC=[1,2,3,4,5];function Ec({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Ft({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(cm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:eC.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(Ec,"Stars");var Bw=o(e=>e.stopPropagation(),"keep"),tC={key:"time",down:!1};function nC({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(bw(e,t,n)*100)}%`}})})]})}o(nC,"Measure");function rC({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Gt.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(j,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(rC,"Head");function oC({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:Bw,role:"cell",children:!i&&r.result?a(Ec,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Bw,role:"cell",children:r.game?.playable?a(ji,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(oC,"After");function Rw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=tC,onSort:p,onRun:u,onPlay:h,refresh:f,reread:b}){let g=Gt.
find(w=>w.key===d.key),y=c?r:xw(r,g,d.down),x=new Map(Gt.map(w=>[w.key,c?null:uu(w,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(rC,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,K)=>m("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&yc(w)?K+1:""}),a("span",{role:"cell",children:a(Es,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(Ks,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(Ac,{run:w})]}),...Gt.map(A=>a(nC,{metric:A,off:!c&&!yc(w),run:w,runs:r,top:x.get(A.key)===w},A.key)),a(oC,{batch:n,label:s.get(w.folder),onPlay:h,refresh:f,reread:b,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(Rw,"Board");var Mw="Other",Pw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],sC=o(e=>Pw.find(([,t])=>t.test(e))?.[0]??Mw,"kindOf"),iC=o(e=>e.reduce((t,n)=>t+n,0),"total");function Tw(e){let t=Aw(e);return[...Pw.map(([n])=>n),Mw].map(n=>({name:n,tools:t.
filter(r=>sC(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>iC(n.tools.map(i=>i.counts[s])))}))}o(Tw,"toolKinds");var aC=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function lC({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(j,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:aC(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(lC,"kindRows");function _w({runs:e,labels:t,open:n=[],onOpen:r}){let s=Tw(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>lC({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(_w,"ToolTable");function cC({target:e,store:t,batch:n,labels:r,onRun:s}){let i=vw(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(Es,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(cC,"Verdicts");
function dC({batch:e,runs:t}){let n=ww(t),r=e.effort?Vn.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Eo(n.seconds)],["Cost",
Li(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(dC,"Asked");function Iw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:f,onRun:b,refresh:g,reread:y,again:x}){let S=Ft(
{call:t.call,store:n,reread:y}),w=Sc({target:t,store:n,reread:y,onDeleted:h}),K=S.busy||w.busy,A=S.problem||w.problem,v=r.state==="running",C=tn(v),{runs:M}=r,R=M.filter(P=>!["waiting","running"].includes(
P.state)).length,E=v?M.map(P=>yw(P,C)):M,k=o(async()=>{await S.ask(pm,{batch:r.id}),g()},"stop"),_=o(async()=>{let P=await S.ask(nm,{batch:r.id});P&&await En(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),T=o(async()=>{let P=await S.ask(na,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:M.
map(({provider:B,model:G})=>({provider:B,model:G})),effort:r.effort,turns:r.turns});P?x.started(P.batch):g()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(z,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Pt(
r)}),a("span",{className:"cs-bm-note",children:Pn(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(R+1,M.length)}\
 of ${M.length}`:r.state}),v?a(z,{disabled:K,onClick:k,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(z,{disabled:K,onClick:_,size:"sm",variant:"outline",children:"Export"}),v?null:a(z,{disabled:K,
onClick:o(()=>w.ask([r.id],Pt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(z,{disabled:K||x.off,onClick:T,size:"sm",variant:"default",children:"Run again"})]})]}),a(dC,{batch:r,
runs:E})]}),A?a("p",{className:"cs-bm-note",role:"alert",children:A}):null,v?null:a(cC,{batch:r,labels:s,onRun:b,store:n,target:t}),a(Rw,{batch:r,catalog:i,labels:s,marks:l,onPlay:f,onRun:b,onSort:o(P=>p(
{sort:P}),"onSort"),refresh:g,reread:y,running:v,runs:E,sort:c.sort,store:n,target:t}),v?null:a(_w,{labels:s,onOpen:o(P=>p({open:P}),"onOpen"),open:c.open,runs:M}),w.dialog]})}o(Iw,"BatchView");var pC="custom";function Kc(e){let t=ye({...ga(De(),[q,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return le(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==pC&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Kc,"useCatalog");var Ow=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Gw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function uC(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Gt.map(c=>[c.key,
Ow(l.map(c.of).filter(Gw))])),rating:Ow(i.map(c=>c.rating).filter(Gw))}})}o(uC,"modelRows");var mC=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Fw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=ye({queryKey:[q,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(em,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=le(()=>l.data?.ok?l.data.batches.map(f=>({...f,kind:f.kind??"gbstudio"})):null,[l.data]),d=le(()=>uC(c??[]),[c]),p=le(()=>vc([...new Map(d.map(f=>[f.run.folder,f.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(z,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(f=>m("li",{children:[a("b",{children:Pt(f)}),a("span",{className:"cs-bm-note",children:Pn(f)}),a("span",{className:"cs-bm-note",children:pu[f.kind]})]},
f.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Gt.map(f=>a("th",{scope:"col",children:f.label},f.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(f=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Ks,{catalog:r,label:p.get(f.run.folder),marks:s,run:f.run},"name"),a("span",{className:"cs-bm-note",children:pu[f.kind]},"kind")]})}),a("td",{children:`${bt(f.finished)} of ${bt(
f.runs)}`}),...Gt.map(b=>a("td",{className:mC(d.filter(g=>g.kind===f.kind),b.key)===f?"best":"",children:f.values[b.key]===null?"—":b.show(f.values[b.key])},b.key)),a("td",{children:f.rating===null?
"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Ue,{quiet:!0,children:"Reading the batches…"},"wait")]}o(Fw,"CompareVie\
w");var Lw=o((e,t)=>e.map((n,r)=>a(Qt,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function jw({items:e,running:t}){let n=Xn(e);return n.flatMap((r,s)=>{let i=mi(r,null),l=t&&
s===n.length-1;return[...Lw(i.intro,`i${r.key}`),i.entries.length||l?a(yi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Lw(i.outro,`o${r.key}`)]})}o(jw,"SimpleChat");var fC=6,hC=600,gC=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,gu=o(e=>e<10?`${e.toFixed(1)} s`:Eo(e),"stepSeconds");function bC(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(bC,"sentCode");function xC(e){let t=vn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(xC,"returnedCode");function yC(e){let t=e.split(gC);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(yC,"colored");function zw({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=N(!1),c=e.split(`
`,fC).join(`
`).slice(0,hC),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?yC(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(zw,"Clamped");var Uw=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Ww=pr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=N(null),h=p??{args:t,returned:n},f=bC(e,h.args),b=le(()=>typeof h.returned=="string"&&h.returned?xC(h.returned):null,
[h.returned]),g=s&&!p?async()=>{let y=await s();return u(y),!!y}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(Vo,{since:c})]}):typeof d=="number"?a("span",{children:`took ${gu(d)}`}):null,b?a("span",{children:`returned ${xc(r??n.length)} characters`}):null]}),a(Uw,
{label:"Sent",children:f?a(zw,{code:f,held:i&&!p,more:g}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),b?a(Uw,{label:"Returned",children:a(zw,{bad:l==="failed",code:b,more:g})}):null]})});var wC=[];function vC(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(fo,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(co,{assets:wC,named:!0,tool:e}),a(Ww,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(vC,"stepView");function AC(e){return a(fo,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${gu(e.took)}`}):null]})},`call${e.number}`)}o(AC,"callView");function kC(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>vC(s,n,r)):e.kind==="call"?AC(e):e.kind==="thought"||e.
kind==="assistant"?a(fo,{at:e.at,since:n,children:a(Kl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(kC,"itemView");function qw({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>kC(s,i,n,r))})})}o(qw,"TechnicalChat");var SC=2e3,EC=200,KC=32e3,CC=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function NC(e){let{message:t,notLoaded:n}=pe(e);return n||e?.code===4007||CC.test(t.trim())}o(NC,"ref\
used");function BC(e,t,n){let[r,s]=N([]),[i,l]=N(!1),c=L(e.call),d=L({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,D(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,f=0,b=o(async()=>{let g=!1;try{for(;!g;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:EC,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=y?.rows??[];p.rows=y?.reset?[...x]:[...p.rows,...x],p.cursor=y?.next_cursor??p.cursor,s(p.rows),f=0,g=!x.length||!y?.next_cursor}}catch(y){
if(u)return;if(NC(y)){l(!0);return}f+=1}!u&&(n||!g)&&(h=setTimeout(b,Math.min(SC*2**f,KC)))},"pull");return b(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(BC,"useChatRows");var $w=[["s\
imple","Simple"],["technical","Technical"]],RC=$w.map(([e])=>e);function Hw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=BC(e,t,n),d=le(()=>$n(l,n,null,!0),[l,n]),p=d.
find(g=>g.kind==="user")?.at,[u,h]=N("simple"),f=L(null),b=L(!0);return ae(()=>{b.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:$w.map(([g,y],x)=>a("button",{...ci(RC,u,x,h,!1),"aria-checked":g===u,onClick:o(
()=>h(g),"onClick"),role:"radio",type:"button",children:y},g))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(g=>{let y=g.currentTarget;b.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:f,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(jw,{items:d,running:n}):a(qw,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Hw,"LiveChat");async function MC(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e($c,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(MC,"readStored");function Yw({target:e,store:t,batch:n,run:r}){
let s=L(e.call);s.current=e.call;let i=le(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ye({enabled:!!(r.result&&r.watch),queryKey:[q,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>MC(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=le(()=>c?$n(c.messages,!1,null,!0,!0):null,[c]),p=Ce(async u=>{let h=await s.current($c,{...i,call:u.call}).catch(()=>null),
f=h?.ok?h.call:null;return f&&{args:en(u.call.replace(/^-?\d+:/,""),f.name,f.sent).find(b=>b.id===u.gatewayId)?.args??u.sent,returned:f.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Yw,"useStoredChat");function PC(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(PC,"clockAt");var TC=o(e=>Bt({name:e})[1],"words");function Qw({target:e,store:t,batch:n,run:r}){let s=ye({enabled:!!r.result,queryKey:[q,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(fm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Qw,"useTimeline");function Vw({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:PC(t.at)}),a("span",{children:TC(t.tool)}),t.calls>1?a("small",{children:`×${bt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${bt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${bt(e.more)} more`}):null]}):null}o(Vw,"Timeline");var _C=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Jw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),bt(n)]),"byUse"),Ko=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function bu({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(bu,"List");function IC({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(Ko,{label:"Time",value:Eo(t)}),a(Ko,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Li(e.cost?.usd)}),a(Ko,{label:"Model calls",value:bt(e.calls)}),a(Ko,{label:"Tool calls",value:bt(e.tool_calls)}),a(Ko,{bad:e.tool_errors>0,label:"Mistakes",value:bt(e.tool_errors)}),a(Ko,
{label:"Builds",value:bt(e.builds)}),e.kind?a(Ko,{label:"Made with",value:Wd[e.kind]}):null]})}o(IC,"Facts");function Xw({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=De(),f=Ft({call:e.call,store:t,reread:u}),b=Qw({target:e,store:t,batch:n.id,run:r}),g=Yw({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",S=y??r.live,w=tn(x),K=o(
async()=>{await f.ask(rm,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[q,"games"]}),p())},"keep"),A=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=Jw(S?.tools),
C=Jw(b?.errors),M=a(Vw,{data:b}),R=[r.game?.playable?a(ji,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(z,{disabled:f.busy||r.kept,onClick:K,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(z,{onClick:o(()=>An(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(z,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Pt(n)} · ${Pn(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(Es,{batch:n.id,
label:s,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(Ks,{catalog:i,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
Ac,{run:r}),y?a(Ec,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),R.length?a("div",{className:"cs-bm-bar",children:R}):null,f.problem?a("p",{className:"cs-bm-note",role:"alert",
children:f.problem}):null]}),S?a(IC,{numbers:S,seconds:A}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(Hw,{
fallback:M,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:g,target:e}):M,m("aside",{className:"cs-bm-side",children:[S?a(bu,{label:"Tokens",rows:_C.map(([E,k])=>[E,xc(S.tokens?.[k])])}):
null,v.length?a(bu,{label:"Tools",rows:v}):null,C.length?a(bu,{label:"Mistakes",rows:C}):null]})]})]})}o(Xw,"RunView");var DC=600,OC=new Set(["STORE_CHANGED","FLAG_OFF"]),zi={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Zw=o(e=>Object.keys(zi).find(t=>zi[t].fields.includes(e)),"groupOf"),GC={prompt:null,text:"",models:[],
effort:"high"},xu=new Map;function FC(e,t){let n=new Set,r=new Set,s={...GC,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,f=0,b=0,g=0,y=0,x=null,S=o(()=>{l=
{...s,problem:i,taken:b,alone:g},n.forEach(v=>v())},"show"),w=o(v=>{let C=JSON.stringify(s.models);for(let[M,{fields:R}]of Object.entries(zi))r.has(M)||(s={...s,...Object.fromEntries(R.filter(E=>E in v).
map(E=>[E,v[E]]))});b+=JSON.stringify(s.models)===C?0:1},"refresh");async function K(){if(u){h=!0;return}if(p||!c||!r.size)return;let v=[...r],C=Object.fromEntries(v.flatMap(E=>zi[E].fields.map(k=>[k,
s[k]]))),M=[];r.clear(),u=!0,h=!1;try{let E=await c(mm,{store:e,...C});if(E?.ok){i=null,M=v.filter(_=>!zi[_].kept(E.setup,C));let k=b;w(Object.fromEntries(Object.entries(E.setup).filter(([_])=>!v.includes(
Zw(_))))),g=b===k?g:Date.now()}else M=v,OC.has(E?.code)?(p=!0,d()):i=E?.error||"The benchmark could not be saved.";S()}catch{M=v}finally{u=!1,y=Date.now()}let R=r.size>0||h;M.forEach(E=>r.add(E)),R&&K()}
o(K,"send");let A=o(()=>{clearTimeout(x),x=setTimeout(()=>{K()},DC)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{f+="prompt"in v?1:0,Object.keys(v).
forEach(C=>r.add(Zw(C))),s={...s,...v},S(),A()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(x),K()},"flush"),reach:o((v,C)=>{c=v,d=C},"reach"),answered:o((v,C)=>{p=!1,!u&&C>y&&(w(v),
S()),r.size&&A()},"answered")}}o(FC,"makeDraft");function ev(e,t){let n=JSON.stringify([e,t.store]);return xu.has(n)||xu.set(n,FC(t.store,t.setup)),xu.get(n)}o(ev,"draftFor");function Ui({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
j,{name:"check",size:13}):null},"tick"),r]})}o(Ui,"MenuChoice");var yu="[role^=menuitem]";function Cc(){let[e,t]=N(!1),n=L(null),r=L(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return D(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(yu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Cc,"usePop");var Nc=o(e=>e.target.matches(yu)?sl(e,e.currentTarget,yu):null,"menuKeys");function tv({effort:e,onChange:t}){let n=Cc(),r=Vn.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(j,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Nc,role:"menu",children:Vn.map(([i,l])=>a(Ui,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(tv,"EffortMenu");function nv({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=nl(e),d=L(null),{providers:p}=t,u=le(()=>Er(p),[p]),h=le(()=>new Set(n.map(b=>Cr(b.provider,b.model))),[n]),f=rl(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(ol,{browse:f,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(b=>i({provider:b.provider,model:b.
model}),"onChoose"),onConnect:s?li(()=>{}):null,onStar:c,picked:o(b=>h.has(Cr(b.provider,b.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(nv,"ModelPanel");var LC=80;function Bc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let f=Cc(),[b,g]=N(null),y=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,S=i||c;D(()=>{f.open||(g(null),h())},[f.open]);let w=o(async M=>{let R=f.opening(),E=await M;R()?E&&f.close():h()},"answered"),K=o((M,R)=>{w(p(M,R))},"save"),A=o(M=>{f.close(),d(M)},"\
choose"),v=o((M,R,E)=>m("button",{disabled:R,onClick:E,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),M]},M),"action"),C=b===null?[n?v("Save changes",S||!r||!s,()=>K(
n.name,n.id)):null,v("Save as new",S||!r,()=>g("")),n?v("Delete",S,()=>{w(u())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y} name`,autoFocus:!0,maxLength:LC,onChange:o(
M=>g(M.target.value),"onChange"),onKeyDown:o(M=>{M.key==="Enter"&&b.trim()&&!S&&K(b,null)},"onKeyDown"),placeholder:`${y} name`,value:b}),a(z,{disabled:S||!b.trim(),onClick:o(()=>K(b,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:f.root,children:[m("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(j,{name:"chevron-down",size:12})]}),f.open?m("div",{className:"cs-bm-menu",onKeyDown:Nc,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(M=>a(Ui,{disabled:S,on:M.id===n?.id,onClick:o(()=>A(M.id),"onClick"),children:M.name},M.id)),a(Ui,{disabled:S,on:!n,onClick:o(()=>A(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),C,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(Bc,"SavedMenu");var rv=24,jC=6,sv=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(j,{name:"warning",size:12})}),"NotAvailable"),ov=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function zC({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=st(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(sv,{}):a(Yt,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(j,{name:"close",size:11})})]})}o(zC,"ModelChip");function iv({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=Ft({call:l,store:n.store,reread:c}),[f,b]=N(!1),g=L(null),[y,x]=N(null),S=n.lineups!==null&&n.asked>=s.alone,w=S?p.find(k=>y?k.id===y.id:ov(k.models,
u))??null:null;D(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let K=le(()=>Er(i.providers),[i.providers]),A=o(k=>{let _=u.filter(T=>T.provider!==k.provider||T.model!==k.model);(_.length<u.length||u.length<
rv)&&(x({id:w?.id??null}),r.change({models:_.length<u.length?_:[...u,k]}))},"toggle"),v=o(async(k,_)=>{let T=await h.ask(sm,{id:_,name:k,models:u});return T&&(d({lineups:T.lineups}),x({id:T.lineup})),
!!T},"save"),C=o(async()=>{let k=await h.ask(om,{id:w.id});return k&&(d({lineups:k.lineups}),x({id:null})),!!k},"remove"),M=o(k=>{let _=p.find(T=>T.id===k);x({id:_?.id??null}),_&&r.change({models:_.models})},
"choose"),R=o(k=>K.get(k.provider)??k.provider.slice(0,1).toUpperCase(),"mark"),E=o(k=>`${k.provider}:${k.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>b(
!0),"onClick"),ref:g,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,jC).map(k=>a("i",{children:a(Yt,{className:"cs-bm-chip-mark",letters:R(k),slug:k.
provider})},E(k)))},"marks"):null,u.every(i.available)?null:a(sv,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(j,{name:"chevron-down",
size:12},"more")]},"pill"),a(xt,{open:f,onOpenChange:b,children:f?m(yt,{className:"cs-bm-sheet",onCloseAutoFocus:o(k=>{k.preventDefault(),g.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ct,{children:a(dt,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(Bc,{busy:h.busy,changed:w?!ov(w.models,u):!0,chosen:w,items:p,off:!S,onChoose:M,onClosed:h.forget,onDelete:C,onSave:v,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(z,{onClick:o(()=>b(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(k=>a(zC,{mark:R(k),missing:!i.available(k),onRemove:o(()=>A(k),"onRemove"),pair:k,provider:i.providers.find(_=>_.slug===k.provider)},E(k)))}),a(
nv,{catalog:i,ctx:e,full:u.length>=rv,models:u,onToggle:A,settingsHere:t.here})]}):null},"sheet")]}o(iv,"ModelsBox");var UC=8e3;function av({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Ft({call:r,store:e.store,reread:s}),d=l.find(f=>f.id===n.prompt)??null,p=o(async(f,b)=>{let g=t.choices(),y=await c.
ask(lm,{id:b,name:f,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===g&&t.change({prompt:y.prompt})),!!y},"save"),u=o(async()=>{let{id:f}=d,b=await c.ask(am,{id:f});return b&&(i({prompts:b.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!b},"remove"),h=o(f=>{let b=l.find(g=>g.id===f);t.change(b?{prompt:b.id,text:b.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(Bc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:UC,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(av,"PromptBox");function lv({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(na,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(z,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(j,{name:"play",size:13}),"Run"]})}o(lv,"RunBox");function cv({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=ev(t.key,n),c=ee(l),d=Kc(t),p=Ft({call:t.call,reread:r,store:n.store});return D(()=>l.reach(t.call,r)),D(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),D(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(av,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(
iv,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(tv,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(lv,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(cv,"Setup");function dv(){let e=Oe(),t=ut(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new hn;if(Oe()!==e)throw new Error(
"The connection changed.");return n?O.requestProfile(n,s,i):O.request(s,i)},"call")}}o(dv,"benchmarkTarget");var pv=2e3,Rc="plugin.hermretro.benchmark";function uv({target:e,store:t,open:n}){let r=ye({queryKey:[q,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(um,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?pv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=ye({enabled:!!n,queryKey:[q,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(dm,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?pv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");D(()=>typeof O.
onEvent=="function"?O.onEvent(Rc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return D(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(uv,"useWatch");var WC=o(()=>Yr().replaceAll("-","").slice(0,16),"requestId");function qC({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=N(void 0),[d,p]=N(null),[u,h]=N(null),[f,b]=N(!1),[g,y]=N({}),x=L(
null),[S]=N(()=>Date.now()),w=Kc(t),K=le(()=>Er(w.providers),[w.providers]),{history:A,batch:v,refresh:C}=uv({target:t,store:n.store,open:l?.batch??null}),M=A.data?.ok?A.data.batches:null,R=M?.find(J=>J.
state==="running")??null,E=!!M&&A.dataUpdatedAt>=S;D(()=>{l===void 0&&E&&c(R?{batch:R.id}:null)},[l,E,R]);let k=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,_=k&&l.run?k.runs.find(J=>J.folder===
l.run):null,T={catalog:w,marks:K,store:n.store,target:t},P=o(J=>(x.current?.asked!==J&&(x.current={asked:J,request:WC()}),x.current.request),"requestFor"),B=o(J=>{x.current=null,C(),c({batch:J.id})},"\
started"),G=o(J=>{c(null),h(J)},"compare"),F=o(J=>{c(Y=>Y&&J.includes(Y.batch)?null:Y),p(Y=>Y&&J.includes(Y.batch)?null:Y),h(Y=>Y?.some(ne=>J.includes(ne))?null:Y)},"close"),U=o(J=>{C(),F(J)},"left");
D(()=>typeof O.onEvent=="function"?O.onEvent(Rc,J=>J?.payload?.deleted&&F(J.payload.batches??[J.payload.batch])):void 0,[]),D(()=>{M&&!M.length&&b(!1)},[M]);let W=le(()=>vc(k?.runs??[],w),[k,w]),H=f?"\
All batches":"Benchmark",$=d&&k?.id===d.batch?k.runs.find(J=>J.folder===d.run):null,re=o(J=>{Cw(()=>p(null)),p({batch:k.id,run:J})},"onPlay");if($)return a(Nw,{...T,back:_?W.get(_.folder):Pt(k),batch:k,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:$},`play ${$.folder}`);if(_)return a(Xw,{...T,batch:k,label:W.get(_.folder),onBack:o(()=>c({batch:k.id}),"onBack"),onPlay:re,refresh:C,reread:r,run:_},"run");
if(k)return a(Iw,{...T,again:{off:!!R,requestFor:P,started:B},arranged:g.batch===k.id?g:{},back:H,batch:k,ctx:e.ctx,labels:W,onArrange:o(J=>y(Y=>({...Y.batch===k.id?Y:{},...J,batch:k.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:U,onPlay:re,onRun:o(J=>c({batch:k.id,run:J}),"onRun"),refresh:C,reread:r},"batch");if(u&&!l)return a(Fw,{...T,ids:u,onBack:o(()=>h(null),"onBack")},"compare");
if(l){let J=v.data?.error||v.error?.message;return J?[a("div",{className:"cs-bm-top",children:a(z,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:J},"note")]:[i,a(Ue,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&M?.length?a(Sw,{batches:M,onBack:o(()=>b(!1),"onBack"),onCompare:G,onDeleted:U,onOpen:o(
J=>c({batch:J}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(Fo,{id:"platformer"},"level"),i,a(cv,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:E,
running:!!R,requestFor:P,started:B,refresh:C}},"setup"),M?.length?a(Kw,{batches:M,onAll:o(()=>b(!0),"onAll"),onOpen:o(J=>c({batch:J}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(qC,"Views");var wu=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function mv({shell:e}){let t=De(),n=dv(),r=[q,"benchmark",n.key],s=ye({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Xu),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(D(()=>typeof O.onEvent=="function"?O.onEvent(Rc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return wu(a(qC,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?wu([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):wu([i,a(Ue,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(mv,"Benchmark");var fv=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${X};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${X};letter\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${X}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${X};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${X};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${X}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var hv=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${X};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${X};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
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
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${X}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${X};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${X};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var gv=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${X};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${X};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${X};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${X};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${X};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var $C="96px",HC="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",YC="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",bv=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${HC}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${YC}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${$C}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${X};justify-con\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var xv={id:"benchmark",label:"Benchmark",Page:mv,pad:"flush",css:[fv,bv,hv,gv],flag:"benchmark"};var vu=[By,u0,gw,xv];var yv=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),wv=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var QC=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),VC=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),vv=/^[a-z][a-z0-9-]*$/,JC=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Cs=o(e=>typeof e=="function","isFunction");function XC(e,t=yv){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!vv.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Cs(l.Page)&&p.length>
0&&p.every(f=>f?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Av(l,d,
QC,n,t,u).map(f=>({...f,owner:l.id}))),!Cs(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let f of p){let b=`${d} (tab ${f?.id})`;(!vv.test(f?.id??"")||h.
has(f.id))&&n.push(`${b}: tab id must be a unique lowercase name within the page`),Cs(f?.Page)||n.push(`${b}: a tab needs a Page component`),h.add(f?.id),i.push(...Av(f??{},b,VC,n,t,u||f?.flag!=null).
map(g=>({...g,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!JC.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Cs(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Cs))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(XC,"pageProblems");function Av(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Cs(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(Av,"describe");function ZC(e,{events:t,slots:n}){let r=XC(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(ZC,"wirePages");var Au=ZC(vu,{events:Ds,slots:fd});aw(vu);var kv=Au.pages,Sv=o(e=>kv.find(t=>t.id===e)??null,"pageById");function Ev(e,t=kv){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(Ev,"visiblePages");var eN=fn();function Kv(e){let t=eN(e);for(let n of Au.
registers)n(e);for(let{name:n,fn:r}of Au.listeners)t.add(Ds.on(n,s=>{t.active()&&r(s,e)}))}o(Kv,"startPages");var Mc=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Co=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],tN=["games","benchmark"],Pc=Object.fromEntries(Co.map(e=>[e.id,tN.includes(e.id)?"keep":"delete"])),Ku=o(
e=>Co.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function qi(e){return e?.route?.connectionId||O.activeConnectionId?.()||"local"}o(qi,"connectionOf");function Cu(){try{return O.
state.profile?.get?.()??null}catch{return null}}o(Cu,"appProfile");var Wi="resetDone",Su=["history","logs","games","benchmark","chats","settings","toolchain"],nN=6e5,Eu=o(e=>Co.find(t=>t.id===e)?.label??
e,"label");function Cv(e,t={},n=Co){let r={...e},s={};for(let{id:c}of Co)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(Cv,"settleChoices");function Nu(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Su.filter(t).map(n=>({id:n,label:Eu(n)})),...t("profile")?[{id:"profile",label:Eu("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Nu,"resetSteps");
async function rN(e,t){if(typeof O.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await O.deleteProfile(e.route??Ee),Fm(
t,e.route)}o(rN,"deleteStudioProfile");async function ku(e,t,n={}){let r=await Vt(e,Tm,{part:t,...n},nN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Eu(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(ku,"backendPart");function Nv(e){let t=He(e,Wi);return t&&typeof t=="object"?t:null}o(Nv,"pendingReset");function Bu(e){Ke(
e,Wi,null)}o(Bu,"forgetReset");function oN(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===qi(t)}o(oN,"sameInstall");async function Bv({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Oe(),h=Nu(t),f=new Set,b=o(()=>Ku(d).filter(x=>!f.has(x.id)).map(x=>x.label),"kept"),g={deleted:0,kept:b(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,S]of h.entries()){p(x);try{if(S.id!=="update"&&!f.has("profile")){let w=await ln(i);if(w.length)throw new Error(ys(w,"reset hermretro"))}if(S.
id==="stop")await ku(s,"stop",{parts:h.map(w=>w.id).filter(w=>Su.includes(w))});else if(Su.includes(S.id))g.deleted+=await ku(s,S.id);else if(S.id==="profile")await rN(i,u),f.add("profile").add("chats").
add("history").add("settings"),g.kept=b(),g.ambient===Ee&&(g.ambient="default"),l&&await ku(l,"links");else if(l){let w=He(e,an);if(w&&!oN(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let K=o(A=>Ke(e,an,{at:Date.now(),error:A,connectionId:qi(l),profile:l.profile}),"mark");Ke(e,Wi,g),g.update=await _l({install:l,resume:!!w,studio:y?null:i,busy:o(
()=>ln(y?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>K(null),"installed"),refused:o(()=>Ke(e,an,null),"refused"),remember:o(A=>{Ke(e,an,null),Ke(e,Or,{...A,
from:c}),Ke(e,Wi,{...g,update:{kind:"updated",restart:A.restart}})},"remember")}),g.update.kind==="partial"&&K(g.update.error??null)}}catch(w){g.failed={step:S.label,error:String(w?.message??w)},g.deleted+=
w?.removed??0,w?.partly&&(f.add(S.id),g.kept=b());break}S.id!=="stop"&&S.id!=="update"&&(f.add(S.id),g.kept=b())}return g.update&&Ke(e,Wi,g),g}o(Bv,"runReset");var Ru=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],Mv="reset",Tc=o(e=>e.typed.trim().toLowerCase()===Mv,"typedReset");function sN(e,t){let n=t[e]??{},r=n.bytes>0?Nt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(sN,"detail");function iN({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[sN(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Uu,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Ru,sizing:"equal",value:e.choices[n]})})]},n))})}o(iN,"Choose");function Rv({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:Co.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Nt(r[i].bytes):
"")})]},i))})]})}o(Rv,"Column");function aN({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(Rv,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(Rv,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:Mv})]}),a(Xi,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(aN,"Confirm");function lN({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(j,{name:"check",size:13}):n===e.step?a(j,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(lN,"Steps");function cN(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(cN,"versionLine");function dN({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Nt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",cN(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(dN,"Done");function pN(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(j,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(iN,{reset:e});case"confirm":return a(aN,{reset:e});case"running":return a(lN,{
reset:e});default:return a(dN,{reset:e})}}o(pN,"body");function uN(e){let t=a(z,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(z,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(z,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(z,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(z,{disabled:!Tc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(z,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(uN,"footer");var mN={running:"Resetting hermretro",done:"hermretro is reset"};function _c({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(xt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(yt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ct,{children:a(
dt,{children:n?"The reset stopped":mN[e.phase]??"Factory reset hermretro"})}),pN(e),a(_t,{className:"cs-rst-foot",children:uN(e)})]})})}o(_c,"ResetDialog");var fN="No studio profile",hN="Not made by hermretro";async function Mu(e,t){let r=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).find(s=>Ye(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Mu,"profileOn");async function Pv(e,t,n=[]){let s=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Ye),
i=[...new Set([Ee,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Mu(l,e);if(c)try{let d=await Vt(c,St,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(Pv,"\
statusOn");async function Tv(e){let t;try{t=await Vt(e,Yc,{},12e4)}catch(n){throw pe(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(Tv,"readPlan");async function gN(){let e=qi({route:null}),t=Cu(),n=await Pv(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Ee?s:await Mu(Ee,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await Tv(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let S=await Pv(e,t,[Ee]);if(!S)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=S,d=s,p=await Tv(d)}let h=r.plugin?.installed_in??null,f=h?.linked?null:h?.profile??null,b=f?await Mu(f,e):null;if(f&&
!b)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let g=b?await Vt(b,Yc,{},12e4).then(S=>!!S?.ok,()=>!1):!1,y=c?null:u?hN:fN,x=!!h?.linked||h?.profile===
Ee;return{here:e,ambient:t,target:d,studio:c,install:b,version:r.plugin?.version??null,parts:p.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof O.deleteProfile!="function"?"Update Hermes to delete it":g?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(gN,"readContext");
function Ic(e){let t=De(),[n,r]=N(()=>{let S=Nv(e);return S?{phase:"done",summary:S}:{phase:"closed"}}),[s,i]=N(Pc),[l,c]=N(!1),[d,p]=N(""),u=n.context??null,h=Ku(u?.parts),f=Cv(s,u?.locked,h);D(()=>{
if(n.phase!=="loading")return;let S=!0;return gN().then(w=>S&&r({phase:"choose",context:w}),w=>S&&r({phase:"failed",error:String(w?.message??w)})),()=>{S=!1}},[n.phase]);let b=n.phase==="done"&&n.summary?.
update?.kind==="updated";D(()=>{if(!b||n.version)return;let S=n.summary?.install;S&&Vt(S,St,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(K=>({...K,version:w.plugin.version})),()=>{})},[b]);let g=o(async()=>{
let S=Nu(f.choices);r(K=>({...K,phase:"running",steps:S,step:0})),Jt(!0);let w;try{w=await Bv({ctx:e,choices:f.choices,...u,onStep:o(K=>r(A=>({...A,step:K})),"onStep")})}finally{Jt(!1),f.choices.toolchain===
"delete"&&t.resetQueries({queryKey:Jr})}r(K=>({...K,phase:"done",summary:w}))},"run"),y=o(()=>{n.phase!=="running"&&(Bu(e),i(Pc),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let S=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(S&&qi({route:null})!==S||w&&Cu()!==w)throw new Error("Hermes is on another connection now.");await O.restartGateway()!==!1&&(Bu(e),await Tl())}catch(S){
O.notify({kind:"error",message:`The gateway did not restart: ${String(S?.message??S)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:f.choices,forced:f.forced,notes:f.notes,typed:d,type:p,
choose:o((S,w)=>{p(""),i(K=>({...K,[S]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Pc).map(S=>[S,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(S=>({...S,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(S=>({...S,phase:"choose"}))},"back"),close:y,run:o(()=>{g()},"run"),canRestart:typeof O.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(Ic,"useReset");function _v({ctx:e}){let t=Ic(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:Mc}),a(Fp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Gu,{title:"Factory reset",action:a(z,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(_c,{reset:t})]})}o(_v,"SettingsPage");var Iv=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Dv={hermes:Iv};var Gv="background",Dc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Ov=me(null);function bN(e){let t=He(e,Gv);return Dc.some(n=>n.id===t)?t:Dc[0].id}o(bN,"storedLook");function Oc(e){
let t=ee(Ov)??bN(e),n=Ce(r=>{e.storage.set(Gv,r),Ov.set(r)},[]);return[t,n]}o(Oc,"useLook");var Gc=new Map(pc.map(e=>[e.id,e]));function xN(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let f=new Set(r.querySelectorAll(l));for(let b of d)f.has(b)||(c?.unobserve(
b),d.delete(b));for(let b of f)d.has(b)||(c?.observe(b),d.add(b))},"collect"),u=o(f=>f.matches?.(l)||f.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(f=>{f.some(b=>b.type==="attributes"||[...b.
addedNodes,...b.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(xN,"browserEnv");function Fv({background:e,shown:t}){let n=L(null);return ae(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:xN(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(Fv,"BackgroundSlot");var yN=1230;function Lv({id:e}){let t=L(null),[n,r]=N(0);return ae(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/yN),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(Fv,{background:Gc.get(e),shown:!0})})})}o(Lv,"BackgroundPreview");function jv({ctx:e}){let[t]=Oc(e),[n,r]=N(gd),s=t==="blank"?null:n,[i,l]=N([]);ae(()=>{
let d=o(()=>r(gd()),"update");return d(),Kf(d)},[]),s&&!Gc.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&Gc.has(s)&&!i.includes(s)?[...i,s]:i;
return ae(()=>{c!==i&&l(c)}),c.map(d=>a(Fv,{background:Gc.get(d),shown:d===s},d))}o(jv,"BackgroundLayer");function zv({open:e,onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(j,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(zv,"SettingsButton");var Uv={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Wv({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=Uv[n]??Uv.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(j,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(Wv,"UpdateChip");function qv({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=L(null);return D(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),m("header",{className:"cs-top",children:[m("\
div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(wt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:m("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(j,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:h})=>m("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,h?a(h,{nav:t}):null]},p))}),m("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:m("span",{children:[a(j,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(Wv,{update:l}):null,a(zv,{onToggle:s.toggle,open:s.open})]})]})}o(qv,
"StudioNav");function $v({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:m(z,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(j,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Ue,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Ue,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(gt,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:pe(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=pe(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(gt,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(z,{onClick:o(()=>O.navigate(Po),"onClic\
k"),size:"sm",variant:"default",children:[a(j,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Lg,{command:Hu})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o($v,"NotRunning");var wN=[{id:!0,label:"On"},{id:!1,label:"Off"}];function $i({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o($i,"row");function ht({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...$i({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(ht,"choiceR\
ow");function Hi({on:e,set:t,...n}){return ht({...n,choices:wN,current:e,choose:t})}o(Hi,"toggleRow");function tt({run:e,...t}){return{...$i(t),open:e??null}}o(tt,"actionRow");function Hr({screen:e,...t}){
return{...$i(t),screen:e}}o(Hr,"screenRow");function pn(e){return $i(e)}o(pn,"infoRow");function Ns({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?ht(
{...c,choices:s,current:i,choose:l}):{};return{...$i(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Ns,"itemRow");function un({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=De(),d=i?.[t],p=o(async u=>{let h=await Pe(Mm,{key:t,value:u}).catch(f=>({ok:!1,error:$e(f,"change this sett\
ing")}));if(!h?.ok){O.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,f=>f&&{...f,...h.settings}),c.invalidateQueries({queryKey:bn})},"set");return r?
Hi({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?pn({id:t,label:n,gap:s}):Hi({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(un,"useHermesSetting");function vN(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(vN,"shown");function AN({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[bs[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(AN,"action");function kN({studio:e}){let t=un({studio:e,setting:"hardware_enabled",label:xs.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>tt({id:s.id,label:xs[s.id],...vN(s),run:AN({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(kN,"useSetupRows");var Hv={
title:"Set up",useRows:kN};function SN({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[un({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),Hr({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:Hv})]}}o(SN,"useChromaticRows");var Yv={id:"chromatic",label:"Chromatic",useRows:SN};function EN({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=tl(e),l=r.flatMap(c=>c.models.map(d=>Ns({id:`${c.slug}:${d}`,label:Va(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(EN,"useModelRows");var Qv={title:"Model",useRows:EN};var KN=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function CN(e){let t=os(e)?[]:ss(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:is("")},...t]}o(CN,"efforts");function NN({ctx:e,studio:t}){
let[n,r]=Ng(),s=tl(e),i=un({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[ht({id:"start",label:"Start with",choices:KN,current:n,choose:r}),Hr({id:"mod\
el",label:"Model",value:s.pick.model?Va(s.pick.model):"",screen:Qv}),s.effortOpen?ht({id:"effort",label:"Effort",choices:CN(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):pn({id:"effor\
t",label:"Effort"}),s.fastOffered&&Hi({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(NN,"useGameRows");var Vv={id:"game",label:"Game",useRows:NN};function BN({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[un({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),un({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(BN,"useLabsRows");var Jv={id:"labs",label:"Labs",useRows:BN};function RN({ctx:e}){let[t,n]=Oc(e);return{rows:[ht({id:"background",label:"Background",choices:Dc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(Lv,{id:t},t)})}}o(RN,"useLookRows");var Xv={id:"look",label:"Look",useRows:RN};var MN=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],PN=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],TN=Ir.map(e=>({id:e,label:wl(e)}));async function _N(e){let t=await mt(_m).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){O.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await En(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(_N,"openSkinsFolder");function IN({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(IN,"SkinArt");function DN({ctx:e,studio:t}){let[n,r]=vl(e),s=ye({queryKey:[q,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(Ln,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=Xo(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[ht({id:"view",label:"View",choices:MN,current:n.view,choose:o(d=>r({view:d}),"choose")}),ht({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),ht({id:"scale",label:"Scale",choices:TN,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),ht({id:"panel",label:"Playtest panel",choices:PN,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),tt({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{_N(e)},"run")})],beside:a(IN,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(DN,"usePlayerRows");var Zv={id:"player",label:"Player",useRows:DN};function Bs({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=L(null);D(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?m("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Bs,"OptionsDialog");function e1({request:e,ready:t}){let[n,r]=N("");return D(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(e1,"useImageProvider");function Rs(e){D(()=>{e&&O.notify({kind:"error",message:e})},[e])}o(Rs,"useNotifyError");var Fc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function ON(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>O.navigate(ta),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Rn(t))return tt({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=Fc.find(d=>d.id===n.routes[t.id])??Fc[0];return Ns(
{...l,value:c.label,verb:c.label,choose:c===Fc[0]?s:i,choices:Fc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?tt({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?tt({...l,value:"Sign in",run:i}):tt(l)}o(ON,"otherRow");function GN({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:Fl(l)}));return[pn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),ht({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(GN,"chosenRows");function FN({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Bs,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(Gl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(FN,"KeyDialog");function LN(){let e=Gr({checks:!1}),[t,n]=N({}),r=L(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=Ll(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(h=>({...h,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Rs(e.error||l.error),
l.rows?{rows:[...GN(l),...l.others.map((p,u)=>ON(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(FN,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?tt({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):pn({id:"finding",label:"Finding image providers…"})]}}o(LN,"useImagesRows");var t1={title:"Images",useRows:LN};function jN(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Ns({id:t.provider,label:t.label,value:r?`Added · ${Pp(n)}`:Pp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(jN,"providerRow");function zN(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return ht({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(zN,"\
modelRow");function UN(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&tt({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),tt({id:"import",label:zl(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&tt({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(UN,"act\
ionRows");function WN({back:e}){let t=Gr({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=Ul({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return Rs(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>jN(s,i)),s.opts.length>0&&zN(s),...UN(s)]}:{rows:[t.error||s.error?tt({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):pn({id:"find\
ing",label:"Finding providers…"})]}}o(WN,"useProvidersRows");var n1={title:"Providers",useRows:WN};var qN=["loading","choose","confirm"];function $N({reset:e}){let t=o(()=>Tc(e)&&e.run(),"go");return a(Bs,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!Tc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o($N,"TypeReset");
function HN({studio:e,back:t}){let{reset:n}=e,r=L(n),s=L(!1);return r.current=n,D(()=>(n.phase==="closed"&&n.open(),()=>qN.includes(r.current.phase)&&r.current.close()),[]),D(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>ht({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Ru,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),tt({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),tt({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a($N,{reset:n})}}o(HN,"useResetRows");var r1={title:"Reset",useRows:HN};function YN({removal:e}){return a(Bs,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Op})})}o(YN,"RemoveDialog");function QN({studio:e}){let t=Gr({checks:!1}),n=L(null),r=Gp({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=e1({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Rs(
t.error),{rows:[un({studio:e,setting:"auto_update",label:"Auto update"}),pn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&Hr({id:"providers",label:"Model providers",gap:!0,screen:n1}),
l&&Hr({id:"images",label:"Image generation",value:c,screen:t1}),tt({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),vs(s)&&tt({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&tt({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),Hr({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:r1})],dialog:r.state==="confirm"&&a(YN,{removal:r})}}o(QN,"useStudioRows");var o1={id:"studio",label:"Studio",
useRows:QN};var s1=[Vv,Zv,Xv,Yv,o1,Jv];var VN=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function a1(e,t=!1,n=!1){return VN.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(a1,"footHints");function JN({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(JN,"Value");var i1=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function l1({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=L(
null);return ae(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:i1(["Enter"," "]),onKeyUp:c===
t?void 0:i1([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(JN,{row:l})]},l.id)])})}o(l1,"OptionRows");var Lc=-1;function XN(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(XN,"nextTab");function ZN({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:f,onHover:b,onLeave:g}){let{rows:y,beside:x,below:S,dialog:w,start:K=0}=e.useRows({ctx:t,studio:n,back:u}),A=y.filter(Boolean).map((k,_)=>{let T=k.screen?()=>h(k.screen):k.open,P=k.change&&
(B=>{M(_),k.change(B)});return{...k,change:P,open:T&&(()=>{M(_),T(),f()})}}),v=p?s:s==null?K:Math.max(0,A.findIndex(k=>k.id===s)),C=A[v],M=o(k=>{i(p?k:A[k]?.id),c(!0)},"point"),R=o(k=>Math.max(p?Lc:0,
Math.min(A.length-1,v+k)),"next"),E=o(k=>R(k)!==v&&M(R(k)),"move");return d.current=(k,_)=>{if(k==="Escape")u();else if(l)if(k==="ArrowUp")E(-1);else if(k==="ArrowDown")E(1);else if(k==="ArrowLeft"||k===
"ArrowRight"){let T=k==="ArrowLeft"?-1:1;v===Lc?p(T):C?.change?.(T)}else if(k==="Enter"&&_)(C?.pick??C?.open)?.();else return!1;else return k==="ArrowUp"||k==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,m("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(l1,{at:l?v:null,onHover:o((k,_)=>{M(k),b(_)},"onHover"),onLeave:o(
k=>{c(!1),g(k)},"onLeave"),onPoint:M,rows:A}),x&&a("div",{className:"cs-opt-aside",children:x}),S]}),a("div",{className:"cs-opt-foot",children:a1(A,!!p,!l).map(([k,_])=>m("span",{children:[a("kbd",{children:k}),
_]},_))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(k=>k.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(ZN,"OptionsBody");function eB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(eB,"Title");function c1({ctx:e,studio:t,
onClose:n,tabs:r=s1}){let[s,i]=N(r[0].id),[l,c]=N(0),[{screens:d,lit:p},u]=N({screens:[],lit:!1}),h=L(null),f=L(null),b=L(!1),g=L(!1),y=L(null),x=r.find(E=>E.id===s),S=d.at(-1);D(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((E,k)=>{i(E),c(k),K(!1)},"pick"),K=o(E=>u(k=>({...k,lit:E})),"setLit"),A=o(E=>u(k=>({...k,screens:E(k.screens)})),"setScreens"),v=o(E=>{let k=!b.current;u(_=>{let T=E(
_.screens);return T===_.screens?_:{screens:T,lit:k}})},"turn"),C=o(E=>{w(E,Lc),h.current?.focus?.({preventScroll:!0})},"switchTab"),M=S?{at:S.at,onBack:o(()=>v(E=>E.at(-1)?.key===S.key?E.slice(0,-1):E),
"onBack"),setAt:o(E=>A(k=>[...k.slice(0,-1),{...k.at(-1),at:E}]),"setAt"),view:S}:{at:l,onBack:n,onTab:o(E=>C(XN(r,s,E)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:m("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(E=>{b.current=E.detail>0},"onClickCapture"),onFocus:o(E=>{y.current=g.current?E.target:null},"onFocus"),onKeyDown:o(E=>{b.current=!1,g.current=
!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&f.current?.(E.key,E.target===E.currentTarget)&&(K(!0),E.preventDefault(),E.stopPropagation(),E.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{g.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(eB,{screens:d}),a(ZN,{...M,bar:S?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===Lc?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",{"aria-selected":E.id===s,onClick:o(()=>w(E.id,0),"onClick"),role:"tab",type:"button",children:E.label},E.id))}),ctx:e,
keys:f,lit:p,onHover:o(E=>{let k=h.current?.querySelector("button:focus");k&&!E.contains(k)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(E=>{let k=E.ownerDocument.activeElement;k===y.current&&
E.contains(k)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(E=>v(k=>[...k,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:K,
studio:t},S?d.map(E=>E.title).join("/"):s)]})})}o(c1,"OptionsMenu");function tB(e,t){let n=He(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(tB,"storedTab");function nB({page:e,shell:t}){let[n,r]=N(()=>tB(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Ke(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(nB,"TabbedPage");function d1({page:e,shell:t}){return Array.isArray(e.tabs)?a(nB,{page:e,shell:t}):a(e.Page,{shell:t})}
o(d1,"PageView");var rB=me(null),zc="emulatorGame";function p1(e){let t=He(e,zc);return typeof t=="string"&&t?t:null}o(p1,"pickedGame");function u1({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=L(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ae(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(u1,"useMountedGame");function Yi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Yi,"playerBackend");var jc=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function m1({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=De(),l=L(null),c=L(!1),d=L(null),p=Oe(),u=pt().selection,h=Yi(p,u),f=n.data?.routeRevision??0,b=e==="ok",g=b&&t()&&gn(p,h.route,f),y=b||e==="checking",x=l.current,S=x&&gn(x.owner,x.route,x.revision),
w=S&&x.key===h.key,K=w||S&&x.owner===p&&x.connection===h.connection&&!!x.route!=!!h.route,A=S&&(y&&x.owner===p||(u?.route?w:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
v=g?{...h,owner:p,revision:f,frameKey:K?x.frameKey:JSON.stringify([h.key,f]),token:w?x.token:{}}:(y||e==="failed")&&A?x:null,C=g;ae(()=>(l.current=v,c.current=C,()=>{c.current=!1}),[v,C]);let M=ee(jt),
R=M==="page",E=L(null),k=ee(s?.mountedGame??rB),_=!C&&!!(v&&R&&E.current),T=!C&&!!(v&&r==="build"&&s&&(k||d.current===s));ae(()=>{d.current=T?s:null},[T,s]);let P=o(()=>!!(v&&p===Oe()&&l.current?.token===
v.token&&gn(v.owner,v.route,v.revision)),"stillCurrent"),B=o(()=>Yi(p,pt().selection).key===v.key,"onServingBackend"),G=o(()=>c.current&&P()&&t()&&B(),"canUseBackend"),F=o(()=>{if(!P()||!jc(v,l.current))
return!1;let H=O.state.focusedSessionId.get()??null,$=i.getQueryData([...bn,H,p.profile,p.connectionId]);return $?.routeVisit!==p.stamp||jc(v,Yi(p,$.doctorTarget))},"metadataCurrent");return{liveOwner:M,
pageLive:R,frameRef:E,buildFrame:k,retainingEmulator:_,retainingBuild:T,canUseBackend:G,actionsReady:C,canMovePlayer:o(()=>F()&&jc(v,Yi(p,pt().selection)),"canMovePlayer"),readMetadata:o((H,$)=>js(H,F,
()=>$((re,J)=>{let Y=Yi(p,pt().selection),ne=jc(v,Y)?Y.route:v.route;return ne?O.requestProfile(ne,re,J):O.request(re,J)})),"readMetadata"),canHandoff:!!(v&&h.key===v.key),playerTarget:v?.frameKey??"n\
ull",gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(m1,"usePlayerContinuity");function f1({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[q,"games",r,s],d=JSON.stringify(c),[p,u]=N(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(A=>({enabled:e&&A,refetchInterval:A?3e4:!1,refetchOnWindowFocus:A,staleTime:2e3,retry:!1}),"rules"),f=ye({...h(t),queryKey:[...c,"catalog"],queryFn:o(A=>i(A,v=>nd(v,{catalog:!0})),"query\
Fn")}),b=ye({...h(n&&!t),queryKey:c,queryFn:o(A=>i(A,nd),"queryFn"),placeholderData:o(()=>f.data,"placeholderData")}),g=!f.data&&b.data?{...f,data:b.data}:f,y=Array.isArray(b.data?.games)?b.data.games:
[],x=(b.data??f.data)?.demo,S={...ea,...x&&typeof x=="object"?x:{},id:kt},w=p?.scope===d&&p.id===l?f.data?.games.find(A=>A.id===l):null;return{games:b,demo:S,gameList:y,shelf:t?g:b,catalogPick:w,seedPlay:o(
A=>u({id:A,scope:d}),"seedPlay")}}o(f1,"useGamesShelf");function h1({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=De();D(()=>Bo("games.removed",l=>{let c={queryKey:[q,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[q,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(h1,"useRemovedGames");function g1(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(g1,"shrinkFrame");function b1({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=N(null),p=L(null),u=L(new Set),h=De();return ae(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let f=p.current,b=0,g,y=o(w=>w===b&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async w=>{
if(!y(w))return;let K=await i(),A=y(w)?await g1(K):"";if(y(w)){if(!A){f.attempts+=1,S();return}u.current.add(r);try{await mt(Cm,{id:r,png:A}),h.invalidateQueries({queryKey:[q,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",pe(v).message)}}},"capture"),S=o(()=>{let w=++b;g?.(),y(w)&&f.attempts<4&&!u.current.has(r)&&(g=e.setTimeout(()=>{x(w)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",S),S(),()=>{b+=1,g?.(),document.removeEventListener("visibilitychange",S)}},[e,t,n,r,c,s,h,i]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
b1,"useTitleScreen");function x1({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:f,page:b,pageLive:g,playerTarget:y,
readMetadata:x,retainingBuild:S,retainingEmulator:w,running:K}){let A=b==="emulator",[v,C]=N(()=>({id:p1(s),reload:0})),[M,R]=N(!1),[E,k]=N(null),[_,T]=N(!1),P=!!(v.id&&v.id!==kt),B=e&&P,G=ye({queryKey:[
q,"gameBuildStatus",c,v.id,h],queryFn:o(be=>x(be,se=>Zl(se,v.id)),"queryFn"),enabled:B,refetchInterval:B&&A&&g?5e3:!1,refetchOnWindowFocus:A&&g,retry:!1}),F=G.data?.game,{games:U,shelf:W,demo:H,gameList:$,
catalogPick:re,seedPlay:J}=f1({enabled:e,showingGames:b==="games",usingShelf:b==="games"||b==="build"||f,gamesProfile:c,metadataScope:h,readMetadata:x,selectedId:v.id});h1({emulator:w?v.id:null,inline:S?
t:null,refetchBuild:G.refetch,refetchShelf:U.refetch,isCurrentGateway:p});let Y=W.isError?$e(W.error,"list your games"):null,ne=$.find(be=>be.id===v.id),ie=G.data?.code==="NO_GAME"&&!G.isFetching&&!G.
isError,oe=P&&(K||w)&&ie,ve=oe||v.id===kt||!v.id?H:F?{...re??ne,...F}:re??ne??null,I=u1({frameRef:g?i:null,target:y,profile:c,selection:v,game:ve}),Q=I?null:G.isError?$e(G.error,"read the game build"):
Y;D(()=>{oe&&(C(be=>({id:null,reload:be.reload})),Ke(s,zc,null))},[oe,v.id]),D(()=>{A&&I&&R(!0)},[A,I?.id]),D(()=>{A&&K&&u===null&&zt("page")},[A,K,u]),D(()=>()=>yn("page"),[]);let{player:Z,opened:ce}=us(
{id:I?.id??null,reload:v.reload,game:F,queryFn:ma(I?.id,()=>!!ve&&n()),enabled:(K||w)&&M&&!!I&&g,canRequest:e&&!!ve,target:y}),fe=L(null),ke=ds(G.isError?null:F,Z.data),qe=!!(g&&ke&&E!==ke),we=K&&!l&&
(M||A),Me=(we||w)&&g&&I&&Z.data?.url&&!Z.isError&&!Z.data.error?`${ce}:${Z.data.url}`:null,ue=!!(we||Me)&&g&&A,Se=fr({ctx:s,frameKey:Me,frameRef:i,onAnnotate:o(be=>xl(s,I,be,r),"onAnnotate"),visible:ue&&
!f}),Qe=o(()=>yl(s,I,Se.snap,r),"ask"),et=G.isError?null:F,Ie=Xo(et,e&&A&&g),Le=e&&A&&g&&et?.id===I?.id&&Ie&&!Ie.thumb?et?.id:null,te=ue&&Se.frame.ready&&!Se.frame.paused,ge=b1({ctx:s,frameKey:Me,frameRef:i,
gameId:Le,playing:te,snap:Se.snap,canUseBackend:r});return{ask:Qe,bridge:Se,capturesOpen:_,currentBuild:ke,frameKey:Me,game:I,gameError:Q,gameList:$,games:U,libraryError:Y,onEmulator:A,onFrameLoad:ge,
play:o(be=>{Io("page",()=>{J(be),C(se=>({id:be,reload:se.reload+1})),Ke(s,zc,be)}),d("emulator")},"play"),player:Z,playerVisible:ue,rebuilt:qe,selected:ve,setCapturesOpen:T,setDismissed:k,setEmu:C,shelf:W,
showPlayerStage:we,stageRef:fe}}o(x1,"useStudioEmulator");var oB=["failed","running","done"];function y1({reset:e}){return oB.includes(e.phase)&&[a("style",{children:Mc},"style"),a(_c,{reset:e},"dialog")]}o(y1,"ResetRun");function w1({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=L(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=L(null),h=L({fetching:!1,at:0,answerAt:0});D(()=>{let f=h.current;e.isFetching&&!f.fetching?f.at=Date.now():!e.isFetching&&f.fetching&&(f.answerAt=
f.at),f.fetching=!!e.isFetching},[e.isFetching]),D(()=>{let f=c.current;c.current=l,r&&f&&!l&&e.refetch?.()},[l,r]),D(()=>{if(!p||u.current===p)return;let f=Number(d)*1e3||0,b=h.current,g=b.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),y=e.isFetching?b.at>=f:!!(e.data||e.isError)&&g>=f;u.current=p,(!f||!y)&&e.refetch?.()},[p,e.isFetching]),D(()=>{let f=s&&s.state!=="done"&&s.state!=="\
checking",b={fast:!!f,pollDoctor:!!f&&l};n(g=>g.fast===b.fast&&g.pollDoctor===b.pollDoctor?g:b)},[s?.state,l])}o(w1,"useInstallVerification");var v1=o(e=>[bn[1],Jr[1]].includes(e.queryKey[1]),"backendQuery");async function A1(e,t,n){if(!n())return;let r=Oe(),s=Gm({rescan:!0}),i=o(()=>pt()===s,"current");if(await e.invalidateQueries({queryKey:[
q],predicate:v1,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&gn(r,c.route,
d)&&ed(r,c),"routeCurrent");e.prefetchQuery(td(l.data)),db(e,c,p)}e.invalidateQueries({queryKey:[q],predicate:o(c=>!v1(c)&&c.queryKey[1]!=="player","predicate")})}}o(A1,"refreshStudio");var sB=[["new","New"],["fixed","Fixed"]];function iB({release:e,dated:t}){let n=sB.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(iB,
"Release");function Qi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(iB,{dated:t.length>1,release:n},n.version))}):null}o(
Qi,"ReleaseNotes");function Tn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,a(j,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(j,{name:"close",size:16})}):null]})}o(Tn,"UpdateHead");var _n=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),cr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Vi({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(j,{name:"clock",size:13}),e]}):null}o(Vi,"WaitLine");function Uc({
update:e}){return e.queued?a(z,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(z,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Uc,"UpdateButton");function k1({update:e}){let t=L(null),{card:n,later:r}=e,s=L(r);return s.current=r,D(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Tn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Qi,{releases:e.notes},"n"),a(Vi,{text:e.blocked},"w"),a(_n,{children:[a(z,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(cr,{},"fill"),a(Uc,{update:e},"go")]},"f")]})}):
null}o(k1,"UpdateCard");function aB({step:e,waiting:t}){let n=t?.length?Ml.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):Ml;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(j,{name:"check",size:13}):s===e?a(j,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(aB,"Steps");function lB({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(lB,"Findings");var Wc=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function cB(e,t){let n={from:e.version,to:e.latest},r=a(z,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Tn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Ml.length*100}%`}})},"bar"),a(aB,{step:e.step,waiting:e.waiting},"s"),a(_n,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Tn,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[Wc(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(lB,{review:e.review},"f"):null]},"b"),a(_n,{children:[a(z,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(cr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Tn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Wc(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
_n,{children:[r,a(cr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Tn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Wc(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Vi,{text:e.blocked},"w"),a(_n,{children:[r,a(cr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Tn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Wc(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(_n,{children:[a(cr,{},"fill"),a(z,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Tn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Qi,{releases:e.
installedNotes},"n"),a(_n,{children:[m("span",{className:"cs-upd-ok",children:[a(j,{name:"check",size:13}),"Ready to use"]},"ok"),a(cr,{},"fill"),a(z,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Tn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Qi,{releases:e.notes},"n"),e.notes.length?null:m(z,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(j,{name:"link-external",size:12})]},"new"),a(Vi,{text:e.blocked},"w"),a(_n,{children:[a(z,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(cr,{},"fill"),a(Uc,{update:e},"go")]},"f")]}}o(cB,"content");var dB='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function S1({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=L(null),c=t&&!(n==="idle"&&!e.ready);return D(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(dB)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let f=p();if(!f.length){h.preventDefault();return}let b=f.indexOf(document.activeElement),g=h.shiftKey?
b<=0?f.length-1:b-1:b===-1||b===f.length-1?0:b+1;h.preventDefault(),f[g].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),D(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:cB(e,s?i:null)})}):null}o(S1,"UpdateDialog");function E1({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=L(null),[f,b]=N(0);return D(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,Jt(!0),(async()=>{let g=null;try{if(await p()){h.current=null;return}g=[q,"status"];let y=await e("maintain",{revision:r},315e3);g=["updat\
ed","current"].includes(y.result)?[q]:null}catch{h.current=null}finally{l.current=!1,Jt(!1),b(y=>y+1),g&&u.invalidateQueries({queryKey:g})}})())},[t,n,r,d,i,c,e,s]),f}o(E1,"useMaintenance");function K1(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(K1,"parts");function C1(e,t){let[n,r]=[K1(e),K1(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(C1,"isNewer");function Pu(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>C1(r.version,t)&&(!n||!C1(r.version,n)))}o(Pu,"releasesBetween");var qc=30*6e4,pB=15*6e4,uB=5e3,mB=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),N1="updateLater";function Tu(e){let t=He(e,an);return t&&typeof t=="\
object"?t:null}o(Tu,"pendingUpdate");function fB(e){let t=He(e,Or);return t&&Ke(e,Or,null),t&&Date.now()-Number(t.at??0)<pB?t:null}o(fB,"takeMarker");function hB(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(hB,"queuedSentence");var _u={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function B1({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=De(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=ye({queryKey:[q,"plugin-update",p],queryFn:o(async()=>{let I=await Rp(
d);return I?{target:I,row:Ux(await Vt(I,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:qc,staleTime:qc/2,refetchOnWindowFocus:!1,retry:!1}),f=ye(
{queryKey:[q,"releases"],queryFn:o(async()=>(await Ot(Pm,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:qc,staleTime:qc/2,refetchOnWindowFocus:!1,retry:!1}),[b,g]=N(()=>{let I=fB(e);if(I)return{
phase:I.restart?"restart":"done",step:0,announce:!!I.restart,restartFor:"hermes",from:I.from??null};let Q=Tu(e);return Q?{phase:"partial",step:0,error:Q.error??null}:{phase:"idle",step:0}}),[y,x]=N(()=>b.
phase==="done"),[S,w]=N(()=>He(e,N1)),K=!!t.data?.restart_needed,A=L(!1),v=L({tried:!1,after:-1}),C=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);D(()=>{b.announce&&O.notify({kind:"w\
arning",message:`hermretro was updated. ${_u.hermes} to finish loading it.`})},[]);let M=h.data?.row??null,R=h.data?.target??null,E=f.data?.ok?f.data.releases:[],k=Pu(E,u),_=k[0]?.version??null,T=!!R&&
(M?.update_available===!0||k.length>0&&!!M&&!M.pinned_sha),P=M?.update_target??null,B=!!(S&&(_&&S.version===_||P&&S.target===P||!_&&!P&&S.version===null)),G=n&&K&&!!d&&!d.linked,F=ye({queryKey:[q,"upd\
ate-busy"],queryFn:o(async()=>ln(await Pl(C)),"queryFn"),enabled:n&&(T&&b.phase==="idle"||b.phase==="partial"||G),refetchInterval:uB,retry:!1}),U=b.raced&&(F.dataUpdatedAt??0)>b.racedAt,W=!U&&b.raced||
(Array.isArray(F.data)?F.data:[]);D(()=>{U&&g(I=>({...I,raced:void 0,racedAt:void 0}))},[U]);let H=o(I=>r?mB(I):s||(W.length?ys(W,I):null),"blockedFor"),$=H("update"),re=E1({maintain:l,running:n,ready:T,
revision:P??_,blocked:$,busy:A,phase:b.phase,enabled:!K&&t.data?.auto_update&&!d?.linked&&!M?.pinned_sha&&Array.isArray(F.data),sampledAt:F.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),J=o(()=>{
let I={version:_,target:P};w(I),Ke(e,N1,I)},"later"),Y=o(async(I={})=>{if(A.current||!R)return;if(x(!0),$){s||g(fe=>({...fe,queued:I}));return}A.current=!0,Jt(!0),g({phase:"updating",step:0});let Q=!!Tu(
e),Z;try{let fe=null;try{fe=await Pl(C)}catch(ke){Z={kind:"failed",error:`Could not reach the hermretro profile (${String(ke?.message??ke)})`}}Z??=await _l({install:R,studio:fe,options:I,resume:Q,busy:o(
()=>ln(fe),"busy"),confirmInstallIdle:i,onStep:o(ke=>g(qe=>({...qe,step:ke})),"onStep"),onWaiting:o(ke=>g(qe=>({...qe,waiting:ke})),"onWaiting"),installed:o(()=>Ke(e,an,{at:Date.now(),error:null}),"in\
stalled"),refused:o(()=>Ke(e,an,null),"refused"),remember:o(ke=>{Ke(e,an,null),Ke(e,Or,{...ke,from:u})},"remember")})}finally{A.current=!1,Jt(!1)}c.invalidateQueries({queryKey:[q]}),Z.kind==="partial"||
Tu(e)&&["failed","blocked"].includes(Z.kind)?(Ke(e,an,{at:Date.now(),error:Z.error??null}),g({phase:"partial",step:0,error:Z.error??null})):Z.kind==="updated"?g({phase:Z.restart||!Z.pageRefreshed?"res\
tart":"done",step:2,restartFor:Z.restart?"hermes":"app",from:u}):Z.kind==="current"?(g({phase:"idle",step:0}),x(!1),J(),O.notify({kind:"success",message:"hermretro is already up to date."})):Z.kind===
"busy"?g(fe=>({phase:Q?"partial":"idle",step:0,error:Q?fe.error??null:null,queued:Q?!1:I,raced:Z.chats,racedAt:F.dataUpdatedAt??0})):Z.kind==="review"?g({phase:"review",step:0,review:Z}):g({phase:"fai\
led",step:0,error:Z.error})},"start"),ne=o(async()=>{if(A.current)return;A.current=!0,Jt(!0),g({phase:"updating",step:1});let I;try{let Q=null;try{let ce=Oe();Q=await Pl(C)??{...ce.discovery.selection,
owner:ce}}catch(ce){I={kind:"failed",error:`Could not reach the hermretro profile (${String(ce?.message??ce)})`}}let Z=await Rp(d);!I&&!Z&&p&&p!==Ee&&(I={kind:"failed",error:`Could not reach the ${p} \
profile, where hermretro is installed`}),I??=await Il({install:Z,studio:Q,busy:o(()=>ln(Q),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Ke(e,Or,{result:"updated",restart:!1,at:Date.now(),from:u}),"loa\
dedNow")})}finally{A.current=!1,Jt(!1)}(I.kind!=="reloaded"||!I.pageRefreshed)&&Ke(e,Or,null),I.kind==="busy"?(v.current={tried:!1,after:Date.now()},g({phase:"idle",step:0})):I.kind==="failed"?g({phase:"\
partial",step:0,error:I.error,reloadOnly:!0}):g({phase:I.kind==="reloaded"&&I.pageRefreshed?"done":"restart",step:2,restartFor:I.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries({queryKey:[
q]})},"reload"),ie=G&&["idle","failed"].includes(b.phase)&&Array.isArray(F.data)&&(F.dataUpdatedAt??0)>v.current.after&&!H("reload");D(()=>{K||(v.current={tried:!1,after:-1})},[K]),D(()=>{ie&&!v.current.
tried&&!A.current&&(v.current={...v.current,tried:!0},ne())},[ie,re]),D(()=>{b.queued&&b.phase==="idle"&&!$&&!A.current&&Y(b.queued)},[b.queued,b.phase,$]);let oe=b.phase,ve=o(()=>g(I=>I.phase==="done"?
{phase:"idle",step:0}:I),"finished");return{visible:oe!=="idle"||T,ready:T,card:T&&oe==="idle"&&!b.queued&&!y&&!B,checked:!!M,linked:!!d?.linked,phase:oe,step:b.step,blocked:b.queued&&$&&!s?hB(W,r):$,
queued:!!b.queued,queueable:!s,waiting:b.waiting??null,error:b.error??null,review:b.review??null,version:u,latest:_,notes:k,installedNotes:b.from?Pu(E,b.from,u):E.filter(I=>I.version===u),restartAdvice:_u[b.
restartFor]??_u.hermes,open:y,setOpen:o(I=>{x(I),I||ve()},"setOpen"),start:o(()=>{Y()},"start"),finish:o(()=>{b.reloadOnly?ne():Y()},"finish"),agree:o(()=>{Y(b.review?.retry??{})},"agree"),cancel:o(()=>{
g({phase:"idle",step:0}),x(!1)},"cancel"),later:J,whatsNew:o(()=>{e.os?.openExternal?.(ls.releases)},"whatsNew"),openPlugins:o(()=>O.navigate(Po),"openPlugins")}}o(B1,"usePluginUpdate");function Iu(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?af():null}}o(Iu,"pageVisit");function R1({ctx:e}){let[t,n]=N({fast:!0,pollDoctor:!1}),
r=_p(),s=Vm({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(bi.Provider,{value:s.backend==="ok",children:a(ua.Provider,{value:s.canOpenPlayer,children:a(gB,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(R1,"StudioPage");function gB({ctx:e,backendState:t,setPolling:n,flow:r}){let s=De(),[i,l]=ki(e),[c,d]=N(()=>{let Ne=He(e,"page","build");return Iu(Sv(Ne)?Ne:"build",0)}),p=c.page,{backend:u,
canOpenPlayer:h,doctor:f,gateway:b,isCurrentGateway:g,status:y,statusKey:x}=t,S=y.isFetching||f.isFetching,w=u==="ok",K=Si({backend:u,doctor:f,memory:i,status:y}),A=pt(),v=w?y.data.via_profile??null:null,
C=w?!v&&!!y.data.profile?.is_studio:null;ae(()=>{C!==null&&Lm(A,C)},[A,C]);let M=L(null);(M.current===null||y.data&&!y.isFetching)&&(M.current=wv(y.data));let R=Ev(M.current),E=R.find(Ne=>Ne.id===p)??
R[0],k=E.id,_=le(()=>k===p?c:Iu(k,c.visit+1),[k,p,c]);ae(()=>{w&&_!==c&&d(Ne=>Ne===c?_:Ne)},[w,_,c]);let{buildSelection:T,buildPending:P,buildPlayer:B,visit:G}=_,F=Ce(Ne=>{d(rt=>rt.page==="build"&&rt.
visit===G?Ne(rt):rt)},[G]),U=Ce(Ne=>{F(rt=>rt.buildSelection===Ne?rt:{...rt,buildSelection:Ne})},[F]),W=o(Ne=>{F(rt=>({...rt,buildPending:Ne(rt.buildPending)}))},"changeBuildPending"),H=!!y.data?.hardware_enabled,
$=w&&(!!f.data||f.isError),re=r.state!=="ready"&&!r.reconciling,J=K.find(Ne=>Ne.id==="toolchain"),Y=w&&J?.state==="todo",ne=r.state==="ready"&&w,ie=Cp({ctx:e,enabled:ne,polling:ne&&Y}),oe=B1({ctx:e,installing:ie.
starting||ie.busy,installError:ie.updateBlock,confirmInstallIdle:ie.confirmIdle,maintain:r.request,running:ne,status:y}),ve=io(w?mt:null);w1({doctor:f,install:ie,setPolling:n,studioActive:ne,toolchainStep:J});
let I=o((Ne,rt=null)=>{if(!R.some(Dn=>Dn.id===Ne))return;let Ms=o(()=>{d(Dn=>Ne===Dn.page&&rt===null?Dn:Iu(Ne,Dn.visit+1,rt)),Ke(e,"page",Ne)},"visitPage");B&&(Ne!==p||rt!==null)?B.leave(Ms):Ms()},"go"),
Q=L(I);Q.current=I,D(()=>Jm((Ne,rt)=>Q.current(Ne,rt)),[]),D(()=>{r.state==="arrival"&&Q.current("build","new")},[r.state]);let Z=o(()=>A1(s,y,g),"refresh"),ce=o(()=>{l({hardwareWanted:!0}),O.navigate(
Mo)},"setUpDevice"),fe=m1({backend:u,canOpenPlayer:h,status:y,page:k,buildPlayer:B}),{pageLive:ke,frameRef:qe,readMetadata:we,retainingBuild:Me,actionsReady:ue,canUseBackend:Se,canHandoff:Qe,canMovePlayer:et}=fe,
[Ie,Le]=N(!1),te=String(ee(ca).id),ge=Ic(e),_e=Np({canUseBackend:Se,ready:ue,scope:fe.metadataScope,onSignedIn:Z}),be=Ip(e,Dp,fa(y.data?.doctorTarget?.route??null,h)),se=x1({...fe,canOpenPlayer:h,ctx:e,
gated:re,go:I,isCurrentGateway:g,optionsOpen:Ie,page:k,running:w}),Je=Me||!w&&se.playerVisible,Ge={ambientStudio:!!C,ctx:e,page:k,go:I,refresh:Z,refreshing:S,backend:u,doctor:f,gateway:b,status:y,viaProfile:v,
install:ie,pluginUpdate:oe,hardwareOn:H,setUpDevice:ce,buildSelection:T,buildPending:P,buildPlayer:B,retainingBuild:Me,changeBuildPending:W,selectBuild:U,games:se.shelf,gameList:se.gameList,libraryError:se.
libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[q,"games"]})},"gamesChanged"),play:se.play,player:{game:se.game,gameError:se.gameError,query:se.player,focused:se.bridge.focused,rebuilt:se.
rebuilt,capturesOpen:se.capturesOpen,ask:se.ask,fullScreen:o(()=>{se.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>se.setDismissed(se.currentBuild),"later"),reload:o(
()=>se.setEmu(Ne=>({id:se.game.id,reload:Ne.reload+1})),"reload"),refresh:o(()=>{Z(),se.setEmu(Ne=>({id:Ne.id,reload:Ne.reload+1}))},"refresh"),toggleCaptures:o(()=>se.setCapturesOpen(Ne=>!Ne),"toggle\
Captures")}},ze=!re&&(w||Je),Tt=w?null:a($v,{backend:u,gateway:b,onRefresh:Z,refreshing:S,status:y},"off"),Xe=ze?a(Tr.Provider,{value:{key:fe.playerTarget,actionsReady:ue,canUseBackend:Se},children:a(
d1,{page:E,shell:Ge},k)},"page"):re?a(Tp,{flow:r},"first-run"):Tt,Lt=re?"cs-fr-pad":ze?E.pad??null:null,In=w&&$&&!re?K.find(Ne=>!Ne.hardware&&!Ne.complete):null,mn=ze&&E.OverPlayer?a(E.OverPlayer,{shell:Ge},
"over"):null,Ht=se.showPlayerStage||se.frameKey?ke?a(Pr,{ctx:e,frameKey:se.frameKey,frameRef:qe,game:se.game,gameError:se.gameError,onLoad:se.onFrameLoad,player:se.player,ready:se.bridge.frame.ready,stageRef:se.
stageRef,visible:se.playerVisible,over:mn},"player"):se.onEmulator?a(ps,{onBring:o(()=>zt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(zu,{className:"h-full",style:{
height:"100%"},children:m("div",{className:"cs-page","data-page":k,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`\
url("${Dv.hermes}")`,"--cs-cart":ve?`url("${ve.cart}")`:void 0},children:[a(mc,{},"style"),!re&&a(k1,{update:oe},"update-card"),!re&&a(S1,{update:oe},"update-dialog"),a(y1,{reset:ge},"reset-run"),re?null:
a(qv,{nav:{page:k,playing:!!(Ht&&se.game&&se.player.data?.url)},onGo:o(Ne=>{Le(!1),I(Ne)},"onGo"),onRefresh:Z,options:{open:Ie,toggle:o(()=>Le(Ne=>!Ne),"toggle")},pages:R,update:oe,viaProfile:v},"nav"),
m("div",{className:["cs-pad",Lt,!re&&Ie?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(jv,{ctx:e},"background"),!re&&Ie?a(c1,{ctx:e,onClose:o(()=>Le(!1),"onClose"),studio:{games:se.gameList,
read:we,ready:ue,scope:fe.metadataScope,status:y.data,statusKey:x,steps:K,updateSetup:l,deviceSoftware:be,reset:ge}},te):null,In?a(Bp,{step:In,profile:y.data?.profile,signIn:_e},"repair"):null,Xe,re?null:
Ht,!re&&Lt&&Qe&&se.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:Ge,canMovePlayer:et},"side"):null,!re&&Je?Tt:null,Lt?null:a(jg,{ctx:e},"foot")]},"pad")]})})}o(gB,"StudioContents");var foe={id:q,name:"hermretro",register(e){Qm(e),Kv(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(_v,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Lu,data:{
path:Ro},render:o(()=>a(R1,{ctx:e}),"render")},{id:"nav",area:Wu,order:60,data:{codicon:"game",label:"HermRetro",path:Ro}},{id:"open",area:Fu,data:{id:`${q}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>O.navigate(Ro),"run")}}])}};export{foe as default};
