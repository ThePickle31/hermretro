/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 fa61ab34e633c9cf8ac6f10e6cf895425764ace6d321f3da469a00b0320d6886
 * body: sha256 6f48d3fd22c718169654cc99ec031ed85c7746c0c48cac34db27b421d5ae81ef
 */
var s1=Object.defineProperty;var o=(e,t)=>s1(e,"name",{value:t,configurable:!0});import{atom as me,Button as U,Codicon as j,CopyButton as Li,Dialog as Ct,DialogContent as Bt,DialogFooter as Rt,DialogHeader as ht,DialogTitle as gt,host as I,Input as ji,ListRow as Su,MessageTextContent as Es,
PALETTE_AREA as Eu,randomUuid as jr,ROUTES_AREA as Ku,SandboxedFrame as Nu,ScrollArea as Cu,SegmentedControl as Bu,SIDEBAR_NAV_AREA as Ru,Tip as bt,useQuery as xe,useQueryClient as Me,useTheme as Mu,useValue as Z}from"@hermes/plugin-sdk";
import{createContext as Mt,createElement as WC,memo as rr,useCallback as ye,useContext as Oe,useEffect as O,useId as xo,useLayoutEffect as ce,useMemo as ae,useRef as F,useState as B,useSyncExternalStore as Pu}from"react";
import{Fragment as qC,jsx as a,jsxs as h}from"react/jsx-runtime";function i1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(i1,"createEv\
ents");var Ks=i1(),yo=o((e,t)=>Ks.on(e,t),"on"),Bn=o((e,t)=>Ks.emit(e,t),"emit");function dn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(dn,"createRegistration");var z="hermretro",wo="/hermretro",yt="demo",Ui={id:yt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ae="hermretro",Tu=`hermes plugins enable ${z}`,vo=`/settings?tab=plugins&agent=${z}&profi\
le=${Ae}`,zi="/settings?tab=providers",Ao=`/capabilities?tab=plugins&plugin=${z}`,le="HermRetro";var fe=Object.freeze({asset:`plugin.${z}.asset`,asset_info:`plugin.${z}.asset_info`,asset_restore:`plugin.${z}.asset_restore`,assets:`plugin.${z}.assets`,benchmark:`plugin.${z}.benchmark`,benchmark_batch_delete:`\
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
aude_sign_in`,studio_profile:`plugin.${z}.studio_profile`}),_u=fe.asset,Iu=fe.asset_info,Du=fe.asset_restore,Ou=fe.assets,Gu=fe.benchmark,Fu=fe.benchmark_batch_delete,Lu=fe.benchmark_compare,ju=fe.benchmark_cover,
Uu=fe.benchmark_export,zu=fe.benchmark_keep,Wu=fe.benchmark_lineup_delete,$u=fe.benchmark_lineup_save,qu=fe.benchmark_play,Hu=fe.benchmark_prompt_delete,Yu=fe.benchmark_prompt_save,Qu=fe.benchmark_rate,
Vu=fe.benchmark_run,Wi=fe.benchmark_run_start,Ju=fe.benchmark_run_stop,Xu=fe.benchmark_runs,Zu=fe.benchmark_setup_save,ef=fe.benchmark_timeline,_c=fe.benchmark_transcript,tf=fe.build,nf=fe.build_restore,
rf=fe.builds,of=fe.capture_image,sf=fe.captures,af=fe.device_install,Ns=fe.doctor,Rn=fe.first_run,lf=fe.game_build_status,Cs=fe.game_delete,cf=fe.game_go_back,df=fe.game_image,pf=fe.game_inspect,uf=fe.
game_install,ff=fe.game_jobs,mf=fe.game_thumb,Ic=fe.game_update,hf=fe.game_updates,gf=fe.games,Mn=fe.install,bf=fe.page_art,Pn=fe.player,xf=fe.plugin_setting,$i=fe.presentations,yf=fe.releases,Bs=fe.remove_tools,
wf=fe.reset,Dc=fe.reset_plan,vf=fe.skins_folder,wt=fe.status,Af=fe.studio_claude_sign_in,qi=fe.studio_profile;var a1=dn(),Ur,l1=0,Hi,Pt=me(0),Yi=me(0),ko=new Map,Tn=new Map;function kf(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(kf,"newDiscovery");function So(){try{
return I.state.profile?.get?.()??null}catch{return null}}o(So,"activeProfile");var or=o(()=>I.activeConnectionId?.()??I.state.connectionId?.get()??null,"ambientConnection");function Pe(){let e=or(),t=So();
if(Ur?.connectionId!==e||Ur?.profile!==t){let n=Ur,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?ko.set(n.key,s):ko.delete(n.key)}Ur=
{connectionId:e,profile:t,key:r,id:++l1,stamp:Symbol(),discovery:kf(ko.get(r))},n&&Hi?.(n)}return Ur}o(Pe,"routingVisit");var Ji={get:Pe,listen(e){let t=I.state.connectionId?.listen?.(e),n=I.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Sf(e,t){Hi=t;let n=a1(e,()=>{let r=Ur;Ur=void 0,Hi=void 0,ko.clear();for(let{pending:s}of Tn.values())for(let i of s)i();Tn.clear(),r&&t(r)});n.add(I.state.
connectionId?.listen?.(Pe)),n.add(I.state.profile?.listen?.(Pe))}o(Sf,"watchRouting");var at=o(()=>Pe().discovery,"currentRouting");function Ef({owner:e=Pe(),rescan:t=!1}={}){if(e!==Pe())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=kf(null,t?0:r,n),Hi?.(e),e.discovery}o(Ef,"forgetRoute");var Oc=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Qi=o((e,t)=>Oc(t?.connectionId??
e.connectionId,Ue(t)??e.profile),"targetRouteKey"),Vi=o((e,t)=>(Tn.get(e)?.deletedAt??0)>t,"deletedAfter"),un=o((e,t,n=0)=>!Vi(Qi(e,t),n),"routeStillPresent");async function Gc(e,t,n={},r,s=Pt.get()){
let i=Qi(e,t),l=o(()=>!Vi(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Tn.get(i)??{deletedAt:0,pending:new Set};Tn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let m=t?I.requestProfile(t,wt,n,r):I.request(wt,n,r);u=await Promise.race([m,d])}catch(m){if(l())throw m}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Tn.get(i)===c&&Tn.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(Gc,"readRouteStatus");function Kf(e,t){let n=Pe(),r=Oc(t?.connectionId??e.connectionId,Ue(t)??Ae),s=Tn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=Pt.
get()+1,Tn.set(r,s);let i=o((c,d)=>c?.route&&Oc(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of ko)i(d)&&ko.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();Pt.set(s.deletedAt)}o(Kf,"forgetDeletedStudio");var pn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Nf(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Yi.set(Yi.get()+1))}o(Nf,"setAmbientStudio");function lt(){
let{selection:e,ambientStudio:t}=at();return e?.profile===Ae?e:t||So()===Ae?{route:null,profile:null}:null}o(lt,"studioTarget");var Cf=3e4;function Ue(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(Ue,"routeProfile");async function c1(e,t){if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return[];let n=await I.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(Ue(s)===Ae)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(c1,"profileRoutes");async function*Bf(e,t,n){let r=Pt.get(),s=new Set;
for(;t();){let i=Pt.get(),l=await c1(e,t),c=n?l.filter(d=>Ue(d)===Ae):l.filter(d=>(d?.profile??Ue(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=Qi(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:m}=await Gc(e,d,{},void 0,r),f=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;m()&&f&&(yield{data:u,route:d,profile:Ue(
d),stillPresent:m,revision:r})}catch{}if(n&&!Vi(p,r))return}}if(!c.some(d=>Vi(Qi(e,d),i)))return}}o(Bf,"probeRoutes");async function Fc(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=Fc(e),"resume")}}o(Fc,"nextCandidate");function Rf(e,t){return Fc(Bf(e,t,!1))}o(Rf,"findRoute");function Mf(e,t){return Fc(Bf(e,t,!0))}o(Mf,"readStudioRoute");var ea=Mt(()=>!0);function ue(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ue,"describeRequestError");var Pf=me(
null);function _f(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:So(),connectionId:or()}}o(_f,"backendTarget");async function Lc(e,t,n,r,s=null,i=null){let l=_f(
s,i);return t===wt?{...await Gc(e,s,n,r),profile:i,target:l}:{data:s?await I.requestProfile(s,t,n,r):await I.request(t,n,r),profile:i,target:l}}o(Lc,"requestBackend");function Tt(e,t={},n){let r=Pe(),
s=r.discovery;return If(r,s,()=>at()===s,e,t,n)}o(Tt,"callBackend");function Tf(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Tf,"keepFallbackProbe");async function d1(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Cf)return;t.scannedAt=Date.now(),Tf(t,Rf(e,()=>at()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
Tf(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(d1,"discoverFallback");async function If(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Ae)try{return await Lc(e,r,s,i,l.route,l.profile)}catch(d){if(!ue(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Lc(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===wt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ue(d).notLoaded||!n()||!t.selection?.route&&(await d1(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await Lc(e,r,s,i,p.route,p.profile)}catch(u){throw ue(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(If,"callDiscoveredBackend");async function p1(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await If(e,t,n,wt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ae){
let p=t.adoption??={first:Mf(e,()=>at()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Ae&&(t.scan=null,t.selection={route:u.route,profile:Ae}),t.selection.route===u.route))return{data:{...u.data,via_profile:Ae,doctorTarget:_f(u.
route,Ae)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(p1,"fetchStatus");var fn=[z,"status"],
zr=[z,"doctor"],u1=dn(),Xi;function jc(e,t){return!t?.doctorTarget||un(e,t.doctorTarget.route,t.routeRevision)}o(jc,"statusTargetPresent");function Uc(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Uc,"statusMatchesSelectio\
n");function Df(e){Sf(e,n=>{Xi?.cancelQueries({queryKey:fn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),u1(e,()=>{Xi=void 0}).add(Pt.listen(()=>{Xi?.invalidateQueries(
{queryKey:fn,predicate:o(({queryKey:n,state:r})=>!jc({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Df,"startBackend");function Zi({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Zi,"cancelQuery");async function f1(e,t,n){let r=Pe();if(r.profile!==t||r.connectionId!==n)return Zi(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>at()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await p1(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(f1,"fetchStatusForQuery");async function Rs(e,t,n){
if(!t())return Zi(e),null;try{let r=await n();return t()?r:null}finally{t()||Zi(e)}}o(Rs,"fetchWhileCurrent");async function m1(e,t){if(e?.route)return I.requestProfile(e.route,Ns,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Rs(t,()=>e.profile===So()&&e.connectionId===or(),()=>I.request(Ns,{},6e4))}o(m1,"fetchDoctor");function zc(e,t=So()){let n=e?.doctorTarget;return{queryKey:[
...zr,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>m1(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(zc,"doctorQueryOptions");function h1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:fn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(h1,"lastStatu\
s");function Of({fast:e,pollDoctor:t,enabled:n=!0}){let r=Me();O(()=>{Xi=r},[r]);let s=Z(I.state.gateway);Z(I.state.connectionId??Pf),Z(I.state.profile??Pf),Z(Pt);let i=Pe(),{connectionId:l,profile:c}=i,
d=Z(I.state.focusedSessionId),p=s==="open",u=o(()=>i===Pe(),"isCurrentGateway"),m=[...fn,d??null,c,l],f=xe({queryKey:m,queryFn:o(K=>f1(K,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,
placeholderData:o(()=>h1(r,c,l),"placeholderData"),retry:!1}),g=f.data,b=!!g?.ok,w=g?.doctorTarget,x=o(()=>u()&&n&&p&&b&&!f.isError&&jc(i,g)&&(!w||Uc(i,w)&&(g.routeVisit===i.stamp||!!w.route)),"canOpe\
nPlayer"),A=!!(w&&jc(i,g)&&(w.route||w.connectionId===l&&w.profile===c)),y=xe({...zc(f.data,c),enabled:n&&p&&b&&!f.isError&&A,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),k="\
checking";return p?f.isError?k=ue(f.error).notLoaded?"unavailable":"failed":f.data&&!f.data.ok?k="error":b&&(k="ok"):k="offline",{backend:k,canOpenPlayer:x,connected:p,doctor:y,gateway:s,isCurrentGateway:u,
status:f,statusKey:m}}o(Of,"useBackend");async function ct(e,t={},n){let r=at().selection?.route;return r?I.requestProfile(r,e,t,n):I.request(e,t,n)}o(ct,"callStudio");function ta(e,t){let n=Pe();return r=>n!==
Pe()||!t()?(Zi(r),null):ct(Pn,{id:e},3e4)}o(ta,"studioPlayerRequest");async function Wc(e=ct,{catalog:t=!1}={}){let n=await e(gf,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(Wc,"readGamesShelf");async function Te(e,t={},n,r){let s=lt();if(!s)throw new pn;return s.route?r?I.requestProfile(s.route,
e,t,n,r):I.requestProfile(s.route,e,t,n):I.request(e,t,n)}o(Te,"callStudioOnly");function He(e,t){let{message:n,notLoaded:r}=ue(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(He,"studioError");function je(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(je,"stored");function ke(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(ke,"remember");var Ms=null;function Gf(e){return Ms=e,()=>{Ms===e&&(Ms=null)}}o(Gf,"lendGo");async function qc(e,t){try{return await I.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(qc,"insertText");
async function g1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await qc(t,n))return!0}return!1}o(g1,"insertWhenMount\
ed");function na(e,t){return{target:{profile:e?Ae:null,chatRoute:e},canUseBackend:t}}o(na,"studioChat");var $c=o(()=>I.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Hc(e,t,{
fresh:n=!1,target:r=lt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);I.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await qc(null,t)){$c();return}if(!s())return;
let c=I.state.focusedSessionId.get();if(c&&await qc(c,t)){$c();return}}if(!s())return;if(typeof I.newChat=="function")try{if(await(i?I.newChat(r.chatRoute??i):I.newChat()),await g1(e,"new",t,s)){$c();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);I.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Hc,"sendPromptToChat");var vt=o(e=>!!e&&e.id!==yt&&e.source!==!0,"chatless");function mn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
yt)return n?Hc(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!vt(t)){if(n&&Bn("games.chatPromptRequested",{game:t,prompt:n}),Ms){Ms("build",t.id);return}ke(e,"page","build")&&ke(e,"buildSelected",t.id),I.
navigate(wo)}}}o(mn,"openGameChat");var Ff=5e3,Lf="modelCatalogs",b1=4,Yc=new Map,Qc=null,Ps=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),ra=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Vc=o((e,t)=>ra(e).find(n=>n?.slug===
t.slug),"rowOf");function jf(e){Qc=e??null,Yc.clear()}o(jf,"keepCatalogs");function Uf(){let e=je(Qc,Lf);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Uf,"saved");var zf=o(e=>Yc.get(e)??{providers:Uf().
find(([t])=>t===e)?.[1]},"settledOn");function Wf(e,t){let n=Ps(e),r=Ps(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Wf,"keepListed");function x1(e,t){let n=zf(e),r=ra(t).map(s=>s.total_models>Ps(s).length?Wf(Vc(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Yc.set(e,{providers:r}),ke(Qc,Lf,[...Uf().filter(([s])=>s!==e).slice(1-b1),[e,r]])}o(x1,"settle");var y1=o((e,t)=>ra(
t).length?{...t,providers:t.providers.map(n=>Wf(Vc(e,n),n))}:t,"keepModels"),w1=o((e,t)=>ra(t).some(n=>Ps(Vc(e,n)).some(r=>!Ps(n).includes(r))),"leavesOut");function oa(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:zf(l),since:null},u=await r(),m=p.since!==null,f=m&&c-p.
since<Ff;return m&&!f&&!w1(p.first,u)?(s?.promise===i&&x1(l,u),{answer:u,source:l,since:null}):{answer:y1(p.answer,u),source:l,since:f?p.since:Date.now(),first:f?p.first:m?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Ff:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(oa,"catalogRead");var Gt=me(null),sa=new Set,Ts=new Map;function ia(e,t=()=>{}){let n=[...sa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(ia,"afterSaves");var Ft=o((e,t=()=>{})=>{if(Gt.get()!==e&&!Ts.has(e)){let n=o(s=>()=>{Ts.delete(e),s()},
"settled"),r=ia(n(()=>Gt.set(e)),n(t));r&&Ts.set(e,r)}},"claimLive"),hn=o(e=>{Ts.get(e)?.(),Ts.delete(e),Gt.get()===e&&Gt.set(null)},"releaseLive"),Eo=o((e,t)=>Gt.get()===e?ia(t):t(),"leaveLive");var Ko=me({});function $f({gameId:e,...t}){Ko.set({...Ko.get(),[e]:t})}o($f,"notePresented");function qf(e=null,t=void 0){let n=me(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Te(
$i,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(ue(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Ko.get(),since:n,
capture:s,startedChat:e}}o(qf,"selectionState");async function Jc(e,t){let n=qf(e,t);return await n.capture(),n}o(Jc,"playerSelection");function Hf(){let e=me(qf()),t=me(null),n=null,r=o(i=>Eo(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Jc():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(Hf,"createBuildPlayerVisit");var Yf=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Qf=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var Vf=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Jf=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var Xc={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},J="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",ze="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var Xf="96px",Zf=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${Xf}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Xf}) +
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
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${J};justify-content:center;width:100px}.cs-b-shelf-more:h\
over,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;function aa(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(aa,"backgroundOf");var v1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,A1=/^#[0-9a-f]{6}$/i;var sr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),_s=o(e=>typeof e=="string"&&e.length<=4e6&&v1.test(e)?e:"","cleanImage"),em=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&A1.test(t)):null,"cleanColors");function tm(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[sr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:sr(
n,600)]))}o(tm,"cleanMetadata");function k1(e,t){let n=em(e?.colors),r=em(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:sr(e?.id,200),name:sr(e?.name,120),role:sr(e?.role,40),
metadata:tm(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:_s(e?.image)}}o(k1,"cleanMark");var Zc=o(e=>Array.isArray(e)?e.slice(0,20).map(k1).filter(t=>t.id):[],"cleanMarks");function nm(e){
return{target:{name:sr(e?.target?.name,120),role:sr(e?.target?.role,40),metadata:tm(e?.target?.metadata)},note:sr(e?.note,2e3),image:_s(e?.image)}}o(nm,"cleanNote");var Ze=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),zt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks-taken",FLUSHED:"\
flushed"}),$B=Object.freeze(["full","screen","device"]),qB=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),ed=160,rm=144,om=850/1440,sm=.621177;var E1=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","W","a","A","s","S","d","D","z","Z","x","X","Enter","p","P"]),K1="input, textarea, select, [contenteditable]",N1="button, a[href], [r\
ole=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",C1="[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",im=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,
recording:!1}),B1=2500;function R1(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||"#3d7bff",background:aa(e.parentElement,getComputedStyle).css,ink:t.color}}o(R1,
"appColours");function M1({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cgv-background:${t}!important;--cgv-ink:${n}!important}`}o(M1,"themeCss");function td(e){
let t=e.target;return!E1.has(e.key)||e.metaKey||e.ctrlKey||e.altKey||t?.closest?.(K1)?!1:e.key==="Enter"?!t?.closest?.(N1):!e.key.startsWith("Arrow")||!t?.closest?.(C1)}o(td,"forwardsGameKey");function ir({
ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=B(!1),[d,p]=B(im),[u,m]=B([]),f=F(new Map),g=F(0),b=F({}),w=F(!s),x=F(!1),A=F(new Map);b.current={frameKey:i,onAnnotate:r,
visible:n};let y=ye(C=>{try{t.current?.contentWindow?.postMessage(C,"*")}catch{}},[]),k=ye((C,R={})=>y({cs:"cmd",...R,type:C}),[]),K=ye(()=>k(b.current.visible?Ze.RELEASE:Ze.HOLD),[]),v=F(""),N=ye(C=>{
let R=t.current?M1(R1(t.current)):"";R&&!(C&&R===v.current)&&(v.current=R,k(Ze.THEME,{css:R}))},[]),P=ye(()=>{for(let{key:C,code:R}of A.current.values())k(Ze.KEY,{key:C,code:R,down:!1});A.current.clear()},
[]),M=ye(()=>{p(im),m([]),A.current.clear(),x.current=!1;for(let C of f.current.values())C();f.current.clear()},[]);O(M,[i,M]),O(()=>{if(!s)return;let C=o(R=>{w.current=!!(s.current&&R.target&&s.current.
contains(R.target)),w.current||P()},"arm");return window.addEventListener("pointerdown",C,!0),window.addEventListener("focusin",C,!0),()=>{window.removeEventListener("pointerdown",C,!0),window.removeEventListener(
"focusin",C,!0)}},[]);let E=ye((C,R,G=B1)=>new Promise(D=>{let q=++g.current;f.current.set(q,(W=R)=>D(W)),k(C,{id:q}),e.setTimeout(()=>{f.current.has(q)&&(f.current.delete(q),D(R))},G)}),[]);O(()=>{let C=o(
(D,q)=>{let W=f.current.get(D);W&&(f.current.delete(D),W(q))},"answer"),R={[zt.LISTENING]:D=>{M(),x.current=D.saves===!0,K(),N(!1)},[zt.FOCUS]:D=>c(!!D.value),[zt.SNAP]:D=>C(D.id,_s(D.url)),[zt.STATE]:D=>{
N(!1),p({key:b.current.frameKey,ready:!0,paused:!!D.paused,muted:!!D.muted,annotating:!!D.annotating,recording:!!D.recording})},[zt.MARKS]:D=>m(Zc(D.marks)),[zt.TAKEN]:D=>C(D.id,{image:_s(D.image),marks:Zc(
D.marks)}),[zt.FLUSHED]:D=>C(D.id,D.kept===!0),[zt.NOTE]:D=>{b.current.onAnnotate?.(nm(D))},[zt.LOG]:D=>D.level==="error"&&console.warn("[Chromatic player]",String(D.text??"").slice(0,500))},G=o(D=>{let q=t.
current,W=D.data;q&&D.source===q.contentWindow&&W&&typeof W=="object"&&R[W.cs]?.(W)},"onMessage");return window.addEventListener("message",G),()=>window.removeEventListener("message",G)},[]),O(()=>{if(!n)
return;let C=o(R=>{let G=R.type==="keydown",D=R.code||R.key,q=A.current.get(D);if(!G&&q){A.current.delete(D),k(Ze.KEY,{...q,down:!1});return}!t.current||!w.current||!td(R)||(R.preventDefault(),R.repeat||
(G&&A.current.set(D,{key:R.key,code:R.code}),k(Ze.KEY,{key:R.key,code:R.code,down:G})))},"forward");return window.addEventListener("keydown",C),window.addEventListener("keyup",C),window.addEventListener(
"blur",P),()=>{window.removeEventListener("keydown",C),window.removeEventListener("keyup",C),window.removeEventListener("blur",P),P()}},[n]),O(()=>{if(typeof MutationObserver!="function")return;let C=new MutationObserver(
()=>N(!0));return C.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>C.disconnect()},[]),O(K,[n,i]),O(()=>{let C=o(()=>x.current?
{kept:E(Ze.FLUSH,!1),resume:o(()=>k(Ze.RESUME),"resume")}:null,"save");return sa.add(C),()=>sa.delete(C)},[]);let S=ye(C=>k(Ze.PRESS,{action:C}),[]),_=ye(()=>E(Ze.SNAP,""),[]),T=ye(()=>E(Ze.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:S},marks:u,snap:_,send:k,press:S,takeMarks:T}}o(ir,"usePlayerBridge");var No=[],nd=new Set,am=o(()=>{for(let e of nd)e()},"changed");function rd(){return No.length?No[No.length-1].id:null}o(rd,"wantedBackground");function lm(e){return nd.add(e),()=>nd.delete(e)}o(lm,"on\
BackgroundChange");function Co({id:e}){return ce(()=>{let t={id:e};return No.push(t),am(),()=>{No.splice(No.indexOf(t),1),am()}},[e]),null}o(Co,"Background");var cm="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Fe({children:e,quiet:t=!1}){return h("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[h("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:cm,pathLength:100}),a("path",{className:"run",d:cm,pathLength:100})]}),a("span",{children:e})]})}
o(Fe,"Working");var Lt=Mt(null),cd=Mt(!1),_n=new Map,gn=new Map,ca=new Set,ar=new Set,id=me(0),dm=200,od=32*1024*1024,P1=15e3,Is={state:"loading"},pm={state:"none"},la=0,sd=0,ad=!1,um=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),ld=o(e=>_n.get(e)??gn.get(e),"findAsset"),fm=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>P1,"expired");function dd(e){let t=gn.get(e);t&&(la-=t.bytes,gn.delete(e),ca.delete(e))}o(dd,"dropCac\
hedAsset");function T1(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=gn.size<dm&&la+r<=od;if(!(r>od||!e.listeners.size&&!s))for(e.bytes=r,gn.set(e.
key,e),e.listeners.size||ca.add(e.key),la+=r;gn.size>dm||la>od;)dd(ca.values().next().value??gn.keys().next().value)}o(T1,"keepCachedAsset");async function _1(e){let{path:t,version:n,root:r}=e,s=pm;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Te(_u,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(_n.get(e.key)===e&&!(!e.listeners.size&&(_n.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),T1(e);for(let i of e.listeners)i(s)}}o(_1,"loadAsset");
function I1(){for(ad=!1;sd<4&&ar.size;){let e=ar.values().next().value;if(ar.delete(e),!e.listeners.size){_n.delete(e.key);continue}sd+=1,_1(e).finally(()=>{sd-=1,mm()})}}o(I1,"pumpAssets");function mm(){
!ad&&ar.size&&(ad=!0,queueMicrotask(I1))}o(mm,"scheduleAssetPump");function pd(e,t,n,r){let s=um(e,t,n),i=ld(s),l=fm(i);if(i?l?(dd(s),i.result=Is,i.failedAt=0,ar.add(i)):gn.delete(s)&&(gn.set(s,i),ca.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:Is,failedAt:0},ar.add(i)),_n.set(s,i),i.listeners.add(r),mm(),l)for(let c of i.listeners)c(i.result);else i.result!==Is&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||_n.get(s)!==i||(ar.delete(i)||i.result!==Is)&&_n.delete(s)})}}o(pd,"subscribeAsset");function da(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of gn)n(s)&&dd(r);for(let[r,s]of _n)n(s)&&(_n.delete(r),ar.delete(s));id.set(id.get()+1)}o(da,"forgetAsset");
function ud(){return Z(id)}o(ud,"usePutBack");function jt(e,t){let n=ud(),r=Oe(Lt),s=Oe(cd),i=e?um(e,t,r):null,l=i&&!s?fm(ld(i)):!1,c=ye(d=>e&&!s?pd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Pu(c,()=>i?ld(
i)?.result??Is:pm)}o(jt,"useAsset");function lr(e,t){let n=Oe(Lt),r=jt(e,t),{state:s,asset:i}=r,l=F(null);ce(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(lr,"useAssetPreview");var fd=me(!1);function At(){return!!fd.get()}o(At,"isUpdating");function pa(){return!!Z(fd)}o(pa,"useUpdating");function Qt(e){fd.set(!!e)}o(Qt,"setUpdating");var Vt="hermretro is updating. You can st\
art again in a moment.";var cr=o(e=>e.key??e.path,"attachmentKey");function md(e,t){let n=new Set(e.map(cr));return[...e,...t.filter(r=>!n.has(cr(r)))]}o(md,"mergeAttachments");var hm=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ua=new Set(["openai-codex","openai-api"]),Wr=o((e,t)=>ua.has(e)&&t?.fast===!0,"hasFastMode"),Ds=o((e,t)=>({model:t.model,provider:t.provider,...e&&!Wr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var Os="chromatic_present_game",$r="chromatic_rom_build",gm=new Set([$r,"chromatic_web_preview"]),fa="chromatic_build_report",dr="delegate_task";var ma=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],gd="async_delegation_complete",D1=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Le=o(e=>typeof e=="string"?e:"","text"),Jt=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),In=o((e,t=220)=>{let n=Le(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Gs(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Gs,"helperStatus");var xm=o(e=>e.status!=="working","settled");function O1(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(O1,"withTail");
function G1(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(G1,"activityOf");function ym(e={},t,n=Date.now()){let r=t.payload??{},s=Le(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&xm(i))return e;let c=t.type==="subagent.complete",d=c?Gs(Le(r.status),!0):
"working",p=t.type==="subagent.tool"&&Le(r.tool_name)?{name:r.tool_name,text:In(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&In(r.text)?{text:In(r.
text)}:null,m=Jt(r.duration_seconds),f={id:s,parentId:Le(r.parent_id)||i?.parentId||null,depth:Jt(r.depth)??i?.depth??1,goal:Le(r.goal)||i?.goal||"",model:Le(r.model)||i?.model||null,delegationId:Le(r.
delegation_id)||i?.delegationId||null,childSession:Le(r.child_session_id)||i?.childSession||null,taskIndex:Jt(r.task_index)??i?.taskIndex??0,taskCount:Jt(r.task_count)??i?.taskCount??1,status:d,activity:G1(
i?.activity??null,t.type,p,u),tail:p?O1(i?.tail??[],p):i?.tail??[],summary:c&&In(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[s]:f},b=Object.keys(
g);for(let w of b.slice(0,Math.max(0,b.length-60)))delete g[w];return g}o(ym,"reduceHelpers");function wm(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Le(s?.subagent_id),l=r[i];
if(!i||l&&xm(l))continue;let c=Gs(Le(s.status)),d=Jt(s.started_at),p=Le(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Le(s.parent_id)||l?.parentId||null,depth:Jt(s.depth)??l?.depth??1,goal:Le(s.goal)||l?.goal||"",model:Le(s.model)||l?.model||null,delegationId:Le(s.delegation_id)||l?.delegationId||null,childSession:Le(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(wm,"rosterHelpers");function bm(e,t){return{
index:Jt(e.task_index)??t,status:Gs(Le(e.status)||(e.error?"failed":"completed"),!0),summary:In(e.summary||e.error,400)||null,duration:Jt(e.duration_seconds),subagentId:Le(e.subagent_id)||null,model:Le(
e.model)||null}}o(bm,"outcomeOf");var hd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function vm(e){if(!e||typeof e!="object")return null;let t=hd(e.results),n=Le(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>In(d,400)):[],s=hd(e.refused).map(bm),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Le(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:hd(e.units).
map(d=>({delegationId:Le(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>Jt(p)!=null):[]})),results:t.map(bm)}}o(vm,"delegationOf");var F1={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},L1=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,j1=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function U1(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(U1,"metadataOf");function z1(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(j1)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Gs(l[2],!0),summary:In(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Gs(t,!0),summary:In(
r,400)||null,duration:s?Number(s):null}]:[]}o(z1,"noticeTasks");function ha(e){return e?.display_kind?e.display_kind===gd:D1.test(Le(e?.text??e?.content))}o(ha,"isHelperNotice");function ga(e,t=Le(e?.
text)||Le(e?.content)){let n=U1(e),r=Le(e?.display_text)||Le(n.display_text),s=L1.exec(r.trim()),i=z1(t),l=Jt(n.task_count)??(i.length||1),d=(Jt(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?F1[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Le(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:In(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(ga,"helperNotice");function ba(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(ba,"noticesOf");function xa(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(xa,"noticedTask");var W1=new Set(["added","changed","removed"]),$1=new Set(["passed","failed","not run","blocked","needs review"]),q1=100,H1=9,Y1=160,bn=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Fs=o((e,t,n)=>Array.isArray(e)?e.map(r=>bn(r,n)).filter(Boolean).slice(0,t):[],"lines");function bd(e,t,n=null){let r=bn(e,Y1);return r?{reason:r,notVerified:Fs(t,8,300),notCurrent:bn(n,300)}:null}
o(bd,"normalizeUnfinished");function xd(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(xd,"mergeUnfinished");function yd(e){if(!e||typeof e!="object")return null;let t=bn(e.title,60),n=bn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:bn(s?.id,H1),text:bn(s?.text,100),result:$1.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,q1);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:W1.has(s?.kind)?s.kind:"changed",text:bn(s?.text,140),asset:bn(s?.asset,4096)})).filter(s=>s.text).slice(0,8),tested:Fs(e.tested,6,100),untested:Fs(e.untested,6,100),checks:r,difficulty:bn(e.difficulty,
240),notes:Fs(e.notes,3,200),suggestions:Fs(e.suggestions,4,60),unfinished:bd(e.unfinished,e.notVerified)}}o(yd,"normalizeReport");var Ls=o(e=>`${e.id} · ${e.text}`,"checkLine");function Am(e){let t=e?.
checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Ls)],failed:t.filter(r=>r.result==="failed").map(Ls),untested:[...e?.untested??[],...t.
filter(r=>!n.has(r.result)).map(r=>`${Ls(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Am,"reportLines");var Bo=o((e,t)=>String(e??"")===fa?yd(t):null,"reportOf");function xn(e){if(e&&typeof e=="object")return e._multimodal?xn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(xn,"toolResultObject");function Sm(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Sm,"toolBuildRef");function Em(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Em,"jsonValue");function km(e){let t=Em(e);return t&&typeof t=="object"?t:null}o(km,"callArgs");function Xt(e,t,n){let r=km(n);if(t==="to\
ol_call"){let s=Em(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:km(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(Xt,"unwrapCalls");function ya(e){let t=xn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(ya,"toolFailed");function Q1(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(Q1,
"engineError");var V1=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],J1=16;function qr(e){
if(!e||typeof e!="object")return null;let t={};for(let n of V1){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,J1).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(qr,"stepArgs");function wa(e,t,n=!0){let r=xn(t),s=n&&e===$r?Sm(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===fa&&i.ok===!0?yd(i.report):null,
u=String(e??"")===Os&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),f=String(e??"")===dr?vm(i):null;return{error:(c(i.error)??Q1(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?bd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...f?{helpers:f}:{}}}o(wa,"stepInfo");function Dn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Dn,"withInfo");var va=me(null),wd=o(()=>va.get(),"buildShowing"),pr=me({});function Mo(e,t){let n=pr.get();pr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(Mo,"injectBuildDraft");var Ke=me({}),Aa=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),ur=me(new Set),Ut=new Map,js=o(e=>Ut.has(e),"isBuildSession"),Ro=new Map,Km=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...ma],Po=me(null),ka=o((e,{key:t,id:n,origin:r})=>Po.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Sa=o(()=>Po.set(null),
"closeHelperPanel"),Nm=o(()=>typeof jr=="function"?jr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function vd(){let e=lt()?.route;if(!e||
typeof I.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??or(),Ue(e)??"default"]),n=Ro.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>I.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{Ro.get(t)===r&&Ro.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",ue(s).message)});Ro.set(t,r),await r}o(vd,"retainChatRoute");function Ea(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(Ea,"detachedChat");function Cm(){for(let n of Ro.values())n.then(r=>r?.()).catch(
()=>{});Ro.clear(),Ut.clear();let e=Ke.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=Ea(s);Ke.set(n)}}o(Cm,"releaseBuildChats");async function $e(e,t={},n){
let r=lt();if(!r)throw new pn;let{route:s}=r;return s?I.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):I.request(e,t,n)}o($e,"chatRequest");function Bm(e=[]){let t=new Set(e);for(let[n,r]of Ut)t.
has(r)&&Ut.delete(n);for(let n of t)Ke.get()[n]&&Ne(n,r=>({...Ea(r),busy:!1,missing:!0,deleted:!0}))}o(Bm,"forgetDeletedChats");function Ne(e,t){let n=Ke.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ke.set({...n,[e]:s})}o(Ne,"patchChat");var Rm=new Map;async function Ka(e,t){let n=Ke.get()[e];return n?.runtime?(Ne(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:On(e)):{ok:!1}}o(Ka,"pickBuildModel");async function On(e,{
confirmed:t=!1}={}){let n=Ke.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Ne(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await $e("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Ne(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Ne(e,c=>Dn(c,{model:r.model,provider:r.provider}))}r.effort&&(await $e("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),Ne(e,l=>Dn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await $e("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),Ne(e,l=>Dn(l,{fast:s}))),Ne(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,m=c&&c!==r?c:null;return m?{...u,heldPick:m}:u});let i=Ke.get()[e];return i?.heldPick&&!i.busy&&On(e),{ok:!0}}catch(s){
let{message:i}=ue(s);return Rm.set(e,Date.now()),Ne(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),I.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(On,"applyB\
uildPick");async function Mm(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ke.get()[e];if((Rm.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await On(e)}return{ok:!0}}o(Mm,"settleBuildPick");function Pm(e){Ne(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Pm,"cancelBuildPick");var X1=200;function Z1(e){let t=ba(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===dr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!xa(t,
s,i)))}))}o(Z1,"helpersMayRun");async function Tm(e){let t=Ke.get()[e];if(!(!t?.runtime||!Z1(t.items??[])))try{let n=await $e("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Ne(e,
r=>({...r,helpers:wm(r.helpers,n.subagents)}))}catch{}}o(Tm,"refreshHelpers");async function Na(e,t){let n=Ke.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>$e("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ue(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&I.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(Na,"stopHelpers");async function _m(e,t,n=null){let r=Ke.get()[e]?.runtime;return r?$e("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:X1,...n?{cursor:n}:{}}):
null}o(_m,"readHelperTranscript");var eA=new Set(["signature","projection","data","type"]);function Ad(e,t){if(Array.isArray(e))e.forEach(n=>Ad(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))eA.has(n)||Ad(r,t)}}o(Ad,"nestedReasoning");function tA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),Ad(s,r);return n.join(`

`)}o(tA,"detailsText");function Im(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Im,"displayRows");function Dm(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??tA(n?.reasoning_details)}o(Dm,"storedThough\
t");function kd(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(kd,"settledThoughts");function Om(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Om,"thoughtBeforeWords");function nA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(nA,"messageText");function rA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(rA,"matchingStep");function Gn(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Im(n),c=new Map,d=!1,p=null,u=0,m=0,f=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),w=o((x,A,y,k,K)=>{let v={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:qr(x.args),report:Bo(x.name,x.args),state:x.name===$r?"unknown":"done",startedAt:A},N=i[i.length-1];return r&&Object.assign(v,{sent:x.args,call:`${k}:${y}`,member:K}),N?.kind==="to\
ols"?N.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let A=nA(x),y=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,k=y===null?null:y*1e3;if(x.role==="user"){if(!A.trim())continue;if(ha({...x,text:A})){let v=ga(x,A);b(),i.push({kind:"user",text:v.title,at:k,notice:v});continue}let K=x.display_kind===
"steer";K||b(),i.push({kind:"user",text:A,at:k,followup:K})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++m,at:k,took:k&&f?(k-f)/1e3:null});let K=Dm(x,l);K&&i.push({kind:"thought",
open:!1,held:!0,text:K,at:k}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:k});for(let v of Array.isArray(x.tool_calls)?x.tool_calls:[]){let N=v?.id??null,P=v?.function?.name??v?.name,M=g?.get(
N)??0,E=Xt(N,P,v?.function?.arguments??v?.args).map((S,_)=>w(S,k,N,M,_));g?.set(N,M+1),N&&c.set(N,{name:P,steps:E,finished:new Set})}}else if(x.role==="tool"){d=!0;let K=x.tool_call_id??null,v=x.name??
x.tool_name,N=c.get(K),P=Xt(K,v,x.args),M=A||x.content,E=xn(M),S=ya({result:E}),_=P.length===1&&(!N||N.steps.length===1),T=N?.name==="tool_call"&&P.length===1&&["tool_call","tool"].includes(P[0].name),
C;T&&(_||S)?C=N.steps.filter(R=>!N.finished.has(R)):C=P.map((R,G)=>{let D=rA(N,R,G,P.length)??w(R,k,K,(g?.get(K)??0)-1);return D.args=D.args??qr(R.args),r&&(D.sent=D.sent??R.args),D});for(let R of C)R.
finishedAt=k,k&&R.startedAt&&(R.duration=Math.max(0,(k-R.startedAt)/1e3)),_&&typeof K=="string"&&y!==null&&(R.resultCall={id:K,timestamp:y}),M&&(r&&(R.returned=M),R.info=wa(R.name,M,_)??R.info,S?R.state=
"failed":R.state==="unknown"&&(R.info?.buildRef||E?.ok===!0||E?.structuredContent?.success===!0)&&(R.state="done")),N?.steps.includes(R)&&N.finished.add(R);N&&(T||N.finished.size===N.steps.length)&&c.
delete(K)}k&&(p=k),s&&(f=k)}if(t)for(let[x,{steps:A,finished:y}]of c)for(let k of A.filter(K=>!y.has(K)))Object.assign(k,{state:"running",callId:x,turn:null});else b();return i}o(Gn,"historyItems");async function Ca(e,t){let n=await Te(rf,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(Ca,"requestBuildSnapshots");function Ba(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(Ba,"snapshotFor");var oA=400;async function Gm(e){let t=(await $e("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Gm,"thoughtsShown");async function sA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===$r&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await Ca(t,e).catch(()=>!1);return new Set(
r.filter(i=>Ba(i,s)))}o(sA,"confirmedBuilds");function Fm(e,t,n,r){return[r.some(s=>s.held)?Gm(n).then(s=>({shown:s,confirmed:new Set})):null,sA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Fm,"historyAnswers");function Lm(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ke.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,oA);Promise.all(t).then(r)})}o(Lm,"answersSo\
on");function jm(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:kd(r,t)}o(
jm,"answered");async function Um(e,t){if(!Ke.get()[e]?.items.some(r=>r.held))return;let n=await Gm(t);n!==null&&Ne(e,r=>({...r,items:kd(r.items,n)}))}o(Um,"settleThoughts");var To=o(e=>e.items[e.items.length-1],"lastItem");function Ve(e){let t=To(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(Ve,"sea\
lText");function zm(e,t,n,r){let s=To(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...Ve(e).items,{kind:t,open:!0,text:n,at:r}]}}o(zm,"appendTe\
xt");function Sd(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Sd,"updateTool");function Hr(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Hr,"touched");function iA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===dr&&r.state==="running"))return!0}return!1}o(iA,"waitsOnHelpers");function Us(e,t){return e.activity===t?e:{...e,activity:t}}o(Us,"withActi\
vity");function _o(e,t,n=Date.now()){let r=Ve(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
_o,"endTurn");function Ra(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(Ra,"lostTurns");function Wm(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>ha(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(Wm,"queuedTurns");var Ed=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function $m(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&To(e)?.kind===
"end"))return e;if(ma.includes(t.type)){let i=ym(e.helpers,t,s);return i===e.helpers?e:iA(e)?Hr({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||To(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===gd){let d=ga(n);e={...Ve(e),items:[...Ve(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...Ve(e),items:[...Ve(e).items,d],queued:c}}return{...Ve(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return Ve(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?Hr(Us({...zm(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Hr(Us(i?zm(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?Hr({...e,items:Om(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?Hr(Us(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Us(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?Ve(e):{...Ve(e),items:[...Ve(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Hr(Us(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&Sd(e,n.tool_id,p=>p)!==e)return e;let i=Ve(e),l=Xt(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:qr(p.args),report:Bo(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=To(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return Hr(Sd(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=Xt(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??qr(n.args),report:p.report??Bo(p.name,i[0]?.args),state:ya(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:wa(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=Sd(e,n.tool_id,l);return{...c!==
e?c:{...Ve(e),items:[...Ve(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:qr(p.args),report:Bo(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&To(e)?.kind==="end")return e;let i=Ve(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),_o(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...Ve(e),waiting:!0,lastEventAt:s,items:[...Ve(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Dn(e,n);if(!Array.isArray(n.pending))return i;let l=Ra(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,m)=>u.id!==c[m].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...Ve(e),items:[...Ve(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?_o(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o($m,"reduceChat");var Fn=null;function qm(){Fn??=new Map}o(qm,"startPromptChecks");function Hm(){for(let e of Fn.values())clearTimeout(e);Fn=null}o(Hm,"stopPromptChecks");function aA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(aA,"toolRunning");function lA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(lA,"mergeOpenRequests");async function cA(e,t){if(Fn!==t)return;
t.delete(e);let n=Ke.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await $e("session.resume",{session_id:e,omit_messages:!0});if(Fn!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Ne(e,i=>{let l=lA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?_o(l,"complete"):
l}),Fn===t&&!Ke.get()[e]?.busy&&Ke.get()[e]?.heldPick&&On(e)}catch{if(Fn!==t)return;Ne(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Fn===t&&Ke.get()[e]?.busy&&Io(e,aA(Ke.get()[e])?2500:4e3)}}o(cA,"\
checkOpenRequests");function Io(e,t=1200){let n=Fn;n&&!n.has(e)&&n.set(e,setTimeout(()=>{cA(e,n)},t))}o(Io,"schedulePromptCheck");var zs={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function Ma(e,t){let n=Ke.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Ke.get()[e]?.openId===r,"active");Ne(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await vd(),!s())return;let i=await $e("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Ut.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Ke.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=Gn(i?.messages,c,i?.display_messages),m=!c&&!n?.items?.length;if(Ne(e,g=>({...Dn(g,i?.info),runtime:l,opening:m,unsettled:m,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:Wm(d,p),lost:Ra(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&Io(e),Tm(e);let f=Fm(e,t,l,u);for(let g of f)g.then(b=>{s()&&Ne(e,w=>({...w,items:jm(w.items,b)}))});if(m){if(await Lm(e,f),!s())return;Ne(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=ue(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Ne(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(Ma,"openBuildChat");
async function Ws(e){if(!Ke.get()[e]?.opening){for(let[n,r]of Ut)r===e&&Ut.delete(n);Ne(e,Ea),await Ma(e)}}o(Ws,"reopenBuildChat");async function Kd(e,t=null){await vd();let n={...t?.model&&t?.provider?
{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="boolean"&&ua.has(t?.provider)?{fast:t.fast}:{}},r=await $e("session.create",{hidden:!0,source:"gu\
i",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("He\
rmes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for t\
he new conversation. Your message was not sent.`);return Ut.set(i,s),Ne(s,c=>({...Dn(c,l),runtime:i,title:e,items:[]})),s}o(Kd,"createBuildChat");async function Yr(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null}={}){
if(At())return I.notify({kind:"warning",message:Vt}),!1;if(!Ke.get()[e]?.runtime&&(await Ma(e),At()))return I.notify({kind:"warning",message:Vt}),!1;let l=Ke.get()[e],c=l?.runtime&&!l.busy&&l.heldPick?
await Mm(e):{ok:!0},d=Ke.get()[e];if(i&&(d?.assetChange!==i||!Aa(d)))return!1;let p=Date.now(),u=!!d?.runtime,m=!!d?.lost?.length,f=!!d?.busy||m,g=Nm(),b={kind:"user",text:n,at:p,submission:g,followup:!!d?.
busy,...i?{assetChange:i}:{},...d?.info?.model?{model:d.info.model,effort:d.info.effort??""}:{},...r.length?{attachments:r}:{}};Ne(e,x=>({...x,busy:u&&!m,activity:u&&!m?"thinking":x.activity,turnStartedAt:u&&
!m?x.busy&&x.turnStartedAt?x.turnStartedAt:p:x.turnStartedAt,lastEventAt:p,failedTurn:null,items:[...Ve(x).items,b]}));function w(x){let A={kind:"error",text:x,resend:{text:t,shown:n,attachments:r}};Ne(
e,y=>{let k=_o({...y,items:[...y.items,A]},"error");return{...k,failedTurn:[{...b,followup:!1},A,k.items.at(-1)]}})}if(o(w,"failed"),!d?.runtime)return w("This conversation could not be opened, so the\
 message was not sent."),!s;if(!c.ok)return w("The model change did not go through, so the message was not sent."),!s;Io(e);try{let x=r.length?`${r.map(hm).join(`
`)}
${t}`:t,A=await $e("prompt.submit",{session_id:d.runtime,submission_id:g,text:x});f&&(A?.status==="queued"||A?.status==="streaming")&&Ne(e,y=>{let k=y.items.findIndex(M=>M.submission===g);if(k===-1)return y;
let K={...y.items[k],followup:!1},v=y.items.filter(M=>M.submission!==g);if(A.status==="queued")return{...y,items:v,queued:[...y.queued??[],K]};let N=v.findIndex((M,E)=>E>=k&&M.kind==="end"),P=N===-1?k:
N+1;return{...y,items:[...v.slice(0,P),K,...v.slice(P)]}})}catch(x){let{message:A}=ue(x);return w(A),/not.?found|4007|unknown session/i.test(A)&&Ws(e),!s}return!0}o(Yr,"sendBuildChat");async function Nd(e){
let t=Ke.get()[e];t?.runtime&&await $e("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(Nd,"stopBuildChat");async function Ym(e){let t=Ke.get()[e];if(!(!t?.runtime||t.resuming)){if(At()){I.
notify({kind:"warning",message:Vt});return}Ne(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await $e("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of Ra(s)){if(At()){Ne(e,c=>({...c,resuming:!1})),I.notify({kind:"warning",message:Vt});return}await $e("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Ne(e,l=>({...l,lost:[],resuming:!1})),i||await Yr(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Ne(e,r=>({...r,resuming:!1,lostFailure:ue(n).message}))}}}o(Ym,"resumeBuildChat");async function Cd(e,t,n){let r=Ke.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await $e("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!ue(l).notLoaded)throw l;if((await $e(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=$e("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=$e("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[zs[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Ne(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){I.notify({kind:"error",
message:`Could not answer Hermes: ${ue(l).message}`})}}o(Cd,"answerBuildPrompt");function yn(e){let t=lt();t&&typeof I.openSession=="function"&&I.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>I.notify({kind:"error",message:`Could not open the chat: ${ue(n).message}`}))}o(yn,"openInFullChat");var Bd=o(e=>Aa(e)&&!e.assetChange,"canSendAssetChange");async function Qm(e,t,n,r){if(!Bd(Ke.get()[e]))return!1;let s={path:r[0].path,text:n};Ne(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Ke.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&da(s.path),Ne(e,m=>({...m,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Ke.
listen(d);try{return c=await Yr(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(Qm,"sendAssetChange");async function Vm(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Te(nf,{game:e,...t},6e4)}catch(d){return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ue(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return I.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return I.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return I.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ue(d).message}`}),!0}return I.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(Vm,"restoreProjectBuild");function Jm(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(Jm,"ago");function Zt(e,t=1e3){let[n,
r]=B(()=>Date.now());return O(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(Zt,"useNow");function Do(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(Do,"spanWords");function $s(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o($s,"clock");function Oo(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(Oo,"timeOfDa\
y");function Go({since:e}){let t=Zt(!!e);return e?$s(t-e):""}o(Go,"Elapsed");function Xm({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?h("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Go,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",h("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(Xm,"BuildPill");var dA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Zm({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=B(!1),[d,p]=B(null),[u,m]=B(null),[f,g]=B(!1),b=F(null);O(()=>{
if(!l){m(null);return}let K=!0;p(null),Ca(n.id,r).then(P=>K&&p(P)).catch(()=>K&&p(!1));let v=o(P=>{b.current&&!b.current.contains(P.target)&&c(!1)},"onDown"),N=o(P=>{P.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",N),()=>{K=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",N)}},[l,n.id,r,e]);let w=e[e.
length-1]??null,x=[...e].reverse().map(K=>({build:K,snapshot:Ba(K,d),key:K.key})),A=x.find(({build:K,snapshot:v})=>K.state==="built"||K.state==="unknown"&&v)?.build??null,y=new Set(x.map(K=>K.snapshot?.
id)),k=[];for(let K of Array.isArray(d)?d:[]){let v=String(K.id),N=K.builds?.length||K.reason==="build"&&!K.buildRefs?.length,P=K.reason==="before-restore"||Number.isFinite(K.backup?.at),M=Number.isFinite(
K.backup?.at)?K.backup.at:K.at,E=new Date(M);(P||N&&!y.has(v))&&Number.isFinite(M)&&Number.isFinite(E.getTime())&&k.push({key:`snapshot:${v}`,snapshot:{id:v},at:M,savedAt:dA.format(E),backup:P})}return x.
push(...k.sort((K,v)=>v.at-K.at)),h("div",{className:"cs-b-swwrap",ref:b,children:[h(U,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(j,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(j,{name:"chevron-down",size:11})]}),l?h("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:K,snapshot:v,key:N,savedAt:P,
backup:M})=>{let E=K===w,S=K===A,_=!K||K.state!=="failed"&&!(S&&E&&n.state!=="changed"),T=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,C=K?.title??(M?"Before-restore backup":"Saved snaps\
hot"),R=K?`build #${K.n}`:`${C.toLowerCase()} from ${P}`,G=K?[K.endAt?Oo(K.endAt):null,K.unfinished?"unfinished":null,K.state==="failed"?"didn’t finish":K.state==="unknown"&&!v?"outcome unknown":S?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):M?`${P} · ${v.id}`:P;return h("div",{className:E?"cs-b-brow on":"cs-b-brow",children:[K?a("span",{className:`\
cs-b-bn${K.state==="failed"?" bad":E?"":" old"}`,children:`#${K.n}`}):a(j,{name:"history",size:16}),h("span",{className:"cs-col cs-grow",children:[a("b",{children:C}),a("small",{children:G})]}),u?.key===
N?h("span",{className:"cs-b-brow-acts",children:[a(U,{"aria-label":f?"Restoring…":`Restore ${R}`,disabled:f||t||!T||!_,onClick:o(async()=>{g(!0);try{await i(v,R,K?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":K?`Restore #${K.n}`:"Restore snapshot"}),a(U,{disabled:f,onClick:o(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):h("span",{className:"\
cs-b-brow-acts",children:[K?a(U,{onClick:o(()=>{c(!1),s(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,_?a(bt,{label:t?`Wait until ${le} finishes`:v?`Put the game back to ${R}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(U,{disabled:t||f||!v,onClick:o(
()=>m({key:N,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(Zm,"BuildsMenu");var Pa=new Map,qs;function pA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return qs??=new IntersectionObserver(n=>{for(let r of n)Pa.get(r.target)?.(r.isIntersecting)}),Pa.set(e,t),qs.
observe(e),()=>{Pa.delete(e),qs.unobserve(e),Pa.size||(qs.disconnect(),qs=null)}}o(pA,"observe");function Fo(e=!0){let t=F(null),[n,r]=B(!1);return O(()=>e&&t.current?pA(t.current,r):void 0,[e]),[t,n]}
o(Fo,"useOnScreen");var uA={get:o(()=>null,"get")};function eh(e,t){let n=Z(I.state.profile??uA),r=at().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=xe({queryKey:[z,"gameImage",r,i,s],queryFn:o(async()=>{let c=await ct(
df,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(eh,"useGameImageQuery");function Ta(e,t){return eh(e,t).image}o(Ta,"useGameImage");function fr(e){let[t,n]=Fo(!!e?.imageVersion),{image:r,pending:s}=eh(
e,n);return[t,r,s]}o(fr,"useVisibleGameImage");function Lo({game:e,...t}){let[n,r,s]=fr(e);return a(Ln,{...t,image:r,imageRef:n,pending:s})}o(Lo,"Cartridge");function Ln({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,m=e?.cover,f=F(!1);return f.current||=n,h("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:u}):h("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!m?h("span",{className:"nocover",children:[a(j,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(j,{name:"play",
size:22})})},"hov"):null]})}o(Ln,"CartridgeButton");function _t(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(_t,"watchSize");function kt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(kt,"formatBytes");var Rd=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Hs(e){return`Build ${Rd(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Hs,"buildPrompt");var Md={gbstudio:"GB Studio",gbdk:"GBDK"},Ys={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function th(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Md[e.kind]??e.kind??null:null,e.rom?.size?kt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Jm(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(th,"gameMeta");function nh(e){return`The last build of ${Rd(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(nh,"fixPrompt");function rh({game:e}){let[t,n]=fr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(j,{name:e?"game":"sparkle",size:12})})}o(rh,"SwitcherThumb");function oh(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${le} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Ys[i.state]??Ys.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(oh,"switcherEntries");var Pd=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${le} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),fA=o(e=>(Ys[e.state]??Ys.unbuilt)[1],"libraryWhen");function sh({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,m]=B(!1),[f,g]=B("menu");O(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),p())},[d?.seq]);let[b,w]=B(""),[x,A]=B(null),y=F(null),k=F(null),K=e.filter($=>$.key!==n),v=K.filter($=>$.state?.waiting).length,N=K.filter($=>$.state?.busy&&!$.
state?.waiting).length,P=K.some($=>$.state?.unread),M=b.trim().toLowerCase(),E=M?t.filter($=>$.title.toLowerCase().includes(M)):t,S=o(()=>{m(!1),g("menu"),w(""),A(null)},"close");O(()=>{if(!u)return;let $=o(
()=>[...y.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),se=o(Y=>{y.current&&!y.current.contains(Y.target)?S():x&&!Y.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),Q=o(Y=>{if(Y.key==="Escape")Y.preventDefault(),x?A(null):f==="library"?(g("menu"),w("")):(S(),y.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Y.key==="ArrowDown"||Y.key==="\
ArrowUp"){let ne=$(),ie=ne.indexOf(document.activeElement);Y.preventDefault(),ne[(ie+(Y.key==="ArrowDown"?1:-1)+ne.length)%ne.length]?.focus?.()}},"key");return document.addEventListener("mousedown",se),
window.addEventListener("keydown",Q),()=>{document.removeEventListener("mousedown",se),window.removeEventListener("keydown",Q)}},[u,f,!!x]),O(()=>{if(u)if(x)y.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(f==="library")y.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let $=[...y.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];($.find(se=>se.
getAttribute("aria-current")==="true")??$[0])?.focus?.()}},[u,f,x?.key]);let _=o($=>{S(),s($)},"pick"),T=o(($,se,Q)=>{if(!$.stored)return;let Y=k.current?.getBoundingClientRect?.();A({key:$.key,x:Y?se-
Y.left:16,y:Y?Q-Y.top:16})},"openMenuAt"),C=x?e.find($=>$.key===x.key):null,R=C?h("div",{"aria-label":`${C.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
h("button",{onClick:o(()=>{S(),i(C.stored)},"onClick"),role:"menuitem",type:"button",children:[a(j,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),h("button",{className:"danger",disabled:!!C.
state?.busy,onClick:o(()=>{S(),C.pending?c(C.pending):l(C.game)},"onClick"),role:"menuitem",title:C.state?.busy?`Wait for ${le} to finish first`:void 0,type:"button",children:[a(j,{name:"close",size:12}),
C.pending?"Discard":"Stop editing"]})]}):null,D=e.filter($=>$.game).map($=>$.title),q=D.length?D.length===1?`${D[0]} is already open above.`:D.length===2?`${D[0]} and ${D[1]} are already open above.`:
`${D.length} games you’re editing are already open above.`:null,W=[h("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>_("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(j,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?h("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(j,{name:"edit",size:12})}),h("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(j,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map(($,se)=>h("button",{"aria-current":n===$.key?"true":void 0,className:`cs-b-game${$.
state?.waiting?" wait":""}`,onClick:o(()=>_($.key),"onClick"),onContextMenu:o(Q=>{$.stored&&(Q.preventDefault(),T($,Q.clientX,Q.clientY))},"onContextMenu"),onKeyDown:o(Q=>{if($.stored&&(Q.key==="Conte\
xtMenu"||Q.shiftKey&&Q.key==="F10")){Q.preventDefault();let Y=Q.currentTarget.getBoundingClientRect();T($,Y.left+40,Y.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(rh,{game:$.game}),
h("span",{className:"nm",children:[a("b",{children:$.title}),a("small",{children:$.sub})]}),Pd($.state),se<9?h("span",{className:"cs-b-sw-key",children:["Ctrl ",se+1]}):null]},$.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],V=[h("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),w("")},"onClick"),
type:"button",children:[a(j,{name:"chevron-left",size:13}),"Edit a game"]},"back"),h("label",{className:"cs-b-sw-search",children:[a(j,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o($=>w($.target.value),"onChange"),onKeyDown:o($=>{$.key==="Enter"&&E[0]&&($.preventDefault(),_(E[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:E.map($=>h("button",{className:"cs-b-game",onClick:o(()=>_($.id),"onClick"),role:"menuitem",type:"button",children:[a(rh,{game:$}),h("span",{className:"nm",children:[a("b",{children:$.
title}),a("small",{children:fA($)})]}),a("span",{className:"go",children:"Start editing"})]},$.id))},"shelf"),E.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:M?"No game by that name.":
"Every game is already open above."},"none"),q?a("p",{className:"cs-b-sw-foot",children:q},"foot"):null];return h("div",{className:"cs-b-swwrap",ref:y,children:[h("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?S():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(j,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:o(()=>m(!0),"onClick"),title:K.filter($=>$.state?.waiting).map($=>$.title).join(", "),type:"button",children:`${v} needs you`}):N?h("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):P?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?h("div",{"aria-label":f===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:k,role:"menu",children:[...f==="library"?V:W,R]}):null]})}o(sh,"BuildSwitcher");var Td=126,ih=560;function mA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(mA,"shelfOrder");function hA(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(hA,"labelNote");function gA(e,t,n){let r=Math.max(1,Math.floor((e+26)/Td));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(gA,"shelfFit");function ah({entries:e,others:t,onSelect:n,onAll:r}){let s=F(
null),[i,l]=B({width:5*Td,height:ih});O(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let m=o(()=>l({width:Math.min(u.clientWidth-48,8*Td),height:u.clientHeight}),
"measure");return m(),_t(m,u)},[]);let c=mA(e);if(!c.length||i.height<ih)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,gA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return h("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>h("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(Lo,{game:u.game,label:`${u.title}, ${u.sub}`,note:hA(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),h("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),h("small",{
children:[Pd(u.state),u.sub]})]})]},u.key)),p?h("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),h("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(ah,"CartShelf");var _d=new Map;function Qs(e,t){let[n,r]=B(()=>e!=null&&_d.has(e)?_d.get(e):t);return[n,o(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&_d.set(e,c),c}),"set")]}o(Qs,"useKeptState");var dt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),jo=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Uo=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function _a({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||dt(e.path);return h("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(j,{name:"close",size:10})}):null]})}o(_a,"AttachmentCh\
ip");var zo=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var lh=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),ch=new WeakMap;function mr(e,t){let n=t?t.join(","):"plain",r=ch.get(e);if(r||(r=new Map,ch.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&lh.has(u)){let m=d[lh.get(u)];c[p]=m>>16&
255,c[p+1]=m>>8&255,c[p+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(mr,"paintSheet");function Id(e){return e<16?0:e/2-8}o(Id,"spriteOriginX");function jn(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Id(r);for(let u of n??[]){let m=p+(Number(u.x)||0),f=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-m-8:m,w=s-16-f;e.save(),e.translate(i+(b+(g?8:0))*c,l+(w+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(jn,"drawSpriteFrame");function dh(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(dh,"spriteAnimations");function Ia(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Ia,"spriteFrameMs");function Qr({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=lr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(hr,{animate:n==="lg",loaded:i})})}o(Qr,"AssetThumb");function bA({loaded:e,animate:t=!1}){let n=F(null),r=Vs(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=B(0),p=Ia(s.animSpeed);O(()=>{if(!l)return;let b=setInterval(()=>d(w=>(w+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,m=l?
!!i.flip:!!s.standing?.flip,f=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return ce(()=>{let b=n.current,w=b?.getContext?.("2d");if(!w||!r)return;let x=4;b.width=f*x,b.height=g*
x,w.imageSmoothingEnabled=!1,w.clearRect(0,0,b.width,b.height);let A=mr(r,s.palette??null);u?.length?jn(w,A,u,{flip:m,height:g,left:0,scale:x,top:0,width:f}):w.drawImage(A,0,0,s.frameWidth??f,s.frameHeight??
g,0,0,f*x,g*x)},[r,u,m,f,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${f} / ${g}`}})}o(bA,"SpriteImage");function hr({loaded:e,animate:t=!1}){return e.
sprite?a(bA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(hr,"SheetFrame");function Da({asset:e}){let{state:t,asset:n}=jt(e.path,e.version);return t==="ok"?a(hr,{loaded:n}):null}
o(Da,"AssetImage");function ph({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return h("span",{className:"cs-b-strip",children:[...s.map(i=>a(Qr,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(ph,"AssetStrip");var Dd=new WeakMap;
function Vs(e,t=null){let[n,r]=B(()=>(t&&Dd.get(t))??null);return O(()=>{let s=(t&&Dd.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Dd.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(Vs,"useImage");function uh({image:e,frame:t,scale:n}){let r=F(null);return ce(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(uh,"FrameCanvas");var Oa={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var fh=/(^|\s)@([^\s@]{0,40})$/;function mh({items:e,query:t,index:n,onPick:r,onHover:s}){return h("div",{className:"cs-b-mention",role:"listbox",children:[h("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>h("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(xA,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Oa[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${le} draws them.`}):null]})}o(mh,"MentionPicker");function Wo(e,t){let[n,r]=B(null);return O(()=>{if(!e){r(!1);
return}let s=!0;return Te(Ou,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Wo,"useProjectAssets");function xA({asset:e}){let{state:t,
asset:n}=jt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(hr,{loaded:n}):null})}o(xA,"AssetTile");function Ga(e,t,n=""){let r=pr.get(),s=r[e];pr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}o(Ga,"attachToBuild");function hh({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,
picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:m=null,draftKey:f=null}){let[g,b]=Qs(f&&`draft:${f}`,""),[w,x]=Qs(f&&`attached:${f}`,[]),[A,y]=B(null),[k,K]=B(0),v=Z(pr)[i??""]??null,N=F(null),
P=Wo(A&&d?d.id:null,A?"open":"closed"),M=(A?.query??"").toLowerCase(),E=Array.isArray(P)?P.filter(R=>!M||String(R.name).toLowerCase().includes(M)||String(R.file??"").toLowerCase().includes(M)).slice(0,
8):P===!1?[]:null;O(()=>{v&&!v.used&&(pr.set({...pr.get(),[i??""]:{...v,used:!0}}),v.attach?.length&&x(R=>md(R,v.attach)),v.text&&b(R=>R.trim()?`${R.trimEnd()}
${v.text}`:v.text),zo(()=>N.current?.focus?.()))},[v?.seq,i]),ce(()=>{let R=N.current;R&&(R.style.height="auto",R.style.height=`${Math.min(R.scrollHeight,200)}px`)},[g]);let S=o((R,G)=>{let D=d?fh.exec(
R.slice(0,G??R.length)):null;D?(y({start:(G??R.length)-D[2].length-1,query:D[2]}),K(0)):y(null)},"track"),_=o(R=>{if(!R||!A||t)return;let G=N.current,D=G?.selectionStart??g.length,q=`${g.slice(0,A.start)}${g.
slice(D)}`.replace(/^\s+$/,"");b(q),x(W=>md(W,[{path:R.path,name:R.name}])),y(null),zo(()=>{G?.focus?.(),G?.setSelectionRange?.(A.start,A.start)})},"choose"),T=o(()=>{let R=N.current,G=R?.selectionStart??
g.length,D=g.slice(0,G),q=D&&!/\s$/.test(D)?" @":"@",W=`${D}${q}${g.slice(G)}`;b(W),y({start:G+q.length-1,query:""}),K(0),zo(()=>{R?.focus?.(),R?.setSelectionRange?.(G+q.length,G+q.length)})},"openPic\
ker"),C=o(async()=>{let R=g.trim();!R&&!w.length||t||p&&!await r(R,w)||(b(""),x([]),y(null),p||r(R,w))},"send");return u?h("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(bt,{label:`Stop ${le}`,children:h("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):h("div",{className:"cs-b-comp",children:[l,m,A&&d&&!t?a(mh,{index:k,items:E,onHover:K,onPick:_,query:A.query}):null,w.length?a("div",{className:"\
cs-b-chips",children:w.map(R=>a(_a,{item:R,disabled:t,onRemove:o(G=>x(D=>D.filter(q=>cr(q)!==cr(G))),"onRemove")},cr(R)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>y(null),
"onBlur"),onChange:o(R=>{b(R.target.value),S(R.target.value,R.target.selectionStart)},"onChange"),onKeyDown:o(R=>{if(A&&d){let G=E?.length??0;if(R.key==="Escape"){R.preventDefault(),y(null);return}if(G&&
(R.key==="ArrowDown"||R.key==="ArrowUp")){R.preventDefault(),K(D=>(D+(R.key==="ArrowDown"?1:G-1))%G);return}if(G&&(R.key==="Enter"||R.key==="Tab")&&!R.shiftKey){R.preventDefault(),_(E[Math.min(k,G-1)]);
return}}R.key==="Enter"&&!R.shiftKey&&!R.nativeEvent?.isComposing&&(R.preventDefault(),C())},"onKeyDown"),placeholder:n,ref:N,rows:1,value:g}),h("div",{className:"cs-b-comp-row",children:[d?a(bt,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:h(U,{"aria-label":"Mention an asset",disabled:t,onClick:T,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(bt,{label:`Stop ${le}`,children:h("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!w.length,onClick:C,type:"button",children:[
a(j,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(hh,"BuildComposer");var Un=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],$o=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),qo=o(e=>Un.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),Ho=o(e=>Un.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function et(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(et,"modelName");var Fa=o(e=>{let{name:t,tags:n}=et(e);return[t,...n].join(" ")},"modelTitle"),gh=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function gr(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(gr,"providerMarks");var yA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},wA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},vA=new Map(Object.entries(wA).flatMap(([e,t])=>t.map(n=>[n,e]))),bh=o(e=>yA[vA.get(String(e??"").toLowerCase())]??null,"providerBrand");var AA=[`${z}-session`,"page-art"];function Vr(e=null){let{data:t}=xe({queryKey:AA,queryFn:o(()=>e(bf,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(Vr,"usePageArt");function La(e){let t=Vr()?.logos,n=bh(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(La,"useProvider\
Logo");function Wt({slug:e,letters:t,className:n,fallback:r}){let s=La(e),i=Mu().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(Wt,"ProviderMark");var xh=o(()=>lt()?.route?.connectionId??or(),"answering");function br(e,t=!0,n={}){let r=Z(I.state.gateway);Z(Pt),Z(Yi);let s=lt(),i=xh(),l=oa(Me(),[z,"models",i,e??"profile"],()=>i,()=>Te("model.opti\
ons",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"}));return xe({...l,queryFn:o(c=>Rs(c,()=>xh()===i,l.queryFn),"queryFn"),enabled:t&&r==="open"&&!!s,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,
...n})}o(br,"useModelOptions");var wh="buildModel",Od=me({saves:0,unsaved:null});function kA(e){let t=je(e,wh);return t&&typeof t=="object"?t:{}}o(kA,"saved");function SA(e,t){Od.set({saves:Od.get().saves+1,unsaved:ke(e,wh,t)?null:
t})}o(SA,"save");var EA=o((e,t)=>!e||!$o(e)&&qo(e).some(([n])=>n===t),"effortAllowed");function yh({effort:e,...t},n){return e&&EA(n,e)?{...t,effort:e}:t}o(yh,"withEffort");var ja=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Ua=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Gd=o((e,t,n)=>Ua(e,t)?.capabilities?.[n]??null,"modelCaps"),za=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function Fd(e,t){let{unsaved:n}=Z(Od),r=br(null,t),s=n??kA(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=ja(r.data),c=Gd(l,i?.provider,i?.model),d=yh({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!za(u,r)||SA(e,yh(u,Gd(l,u.provider,u.model)))},"update"),r]}o(Fd,"useDraftPick");function Wa(e){let[t,n,r]=Fd(e,!0),s=ae(
()=>ja(r.data),[r.data]),i=Ua(s,t.provider)?.slug??t.provider,l=Gd(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:Wr(i,l),effortOpen:za(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,...Ds(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Wa,"useNewChatModel");var Jr="*starred",xr=o((e,t)=>`${e}:${t}`,"starKey");function vh(e,t,n,r){return ae(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||et(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Jr)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(xr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(vh,"useModelRows");function Ah({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>h("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return h("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Jr,"Starred",a(j,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Wt,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
j,{name:"add",size:14})}):null]})}o(Ah,"ProviderRail");function KA({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=et(e.model);return h("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[h("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(j,{name:"check",size:11}):null}):null,a(Wt,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?h("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(j,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(j,{name:i?"star-full":"star-empty",size:12})})]})}o(KA,"ModelRow");function kh({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:m,onStar:f,empty:g,withProvider:b}){let w=e[0]?.rows[0];return h("div",{className:"cs-b-mp-models",
children:[h("label",{className:"cs-b-mp-search",children:[a(j,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&w&&!(p&&!c(w))&&(x.preventDefault(),m(w))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(A=>a(KA,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:m,onStar:f,row:A,starred:u.has(xr(A.provider,A.model)),withProvider:b},xr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(kh,"ModelList");
var Js=o(e=>()=>{e(),I.navigate?.("/settings?tab=providers")},"connectProvider");function $a(e){let[t,n]=B(()=>{let s=je(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),ke(e,"buildModelStars",[...i])},
"toggle")]}o($a,"useModelStars");function qa(e,t,n=null){let[r,s]=B(null),[i,l]=B(""),c=r===Jr||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=vh(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(m=>{s(m),l("")},"openTab"),query:i,setQuery:l}}o(qa,"useModelBrowse");function NA({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===Jr)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(NA,"listHead");function CA({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===Jr?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(CA,"\
listEmpty");function Ha({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:m,known:f,narrow:g=!1,many:b=!1,full:w=!1}){let{
activeTab:x,groups:A,needle:y,openTab:k,query:K,setQuery:v}=e,N=t.find(P=>P.slug===x)??null;return[a(Ah,{marks:n,onConnect:d,onTab:k,providers:t,tab:y?null:x},"rail"),a(kh,{empty:CA(e,u,m,f),full:w,groups:A,
head:NA(e,N,g,p),many:b,marks:n,onChoose:c,onStar:o(P=>s(xr(P.provider,P.model)),"onStar"),picked:l,placeholder:"Search models",query:K,search:i,setQuery:v,stars:r,withProvider:!y&&x===Jr},"list")]}o(
Ha,"ModelBrowser");var Ld={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function yr(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Ld[e.key]&&r.length?r[(s+Ld[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(yr,"moveFocus");function Xs(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Ld[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Xs,"radioProps");var BA="Quicker replies. Uses more of your plan";function Sh({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=$o(e),l=qo(e),c=Un.find(([d])=>d===t.effort);return h("div",{className:"cs-b-mp-effo\
rt",children:[h("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:et(t.model).name}):null]}),a("div",{"aria-l\
abel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],m)=>h("button",{...Xs(l.map(([f])=>f),t.effort,m,f=>f!==t.effort&&s(f),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(j,{name:"check",size:12},"check"):null]},d))}),r?null:h("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Sh,"EffortColumn");function Eh({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return h("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(j,{name:"zap",size:11},"zap"),"Fast"],BA]].map(([c,d,p,u],m)=>a("button",{...Xs(["normal","fast"],t?"fast":"normal",m,f=>f==="fast"!==t&&i(f==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${le} finishes this turn`}):h("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(j,{name:"chevron-right",size:11},"go")]})]})}o(Eh,"SpeedBar");var RA=560,MA=500,PA=440;function TA(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(TA,"panelArea");function Kh({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:m=!1,effortLocked:f=!1,up:g=!0,draft:b=!1}){let[w,x]=B(!1),[A,y]=$a(e),k=F(null),K=F(null),v=i?.data,N=ae(()=>ja(v),[v]),P=b?null:v,
M={model:n?.model??t?.model??P?.model??null,provider:n?.provider??t?.provider??P?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},E=ae(()=>gr(N),[N]),S=Ua(N,M.provider),_=S?.
slug??M.provider,T=!!(v&&M.provider&&!S&&Array.isArray(v.providers)),C=S?.capabilities?.[M.model]??null,R=qa(N,A,S?.slug),G=!R.needle&&R.activeTab===_&&Wr(_,C),D=M.model?et(M.model).name:"Default mode\
l",[q,W]=B(null),V=!!(q&&q.width<MA),$=!!(q&&q.width<PA);ce(()=>{if(!w||!k.current?.getBoundingClientRect){W(null);return}let Y=o(()=>{if(!k.current)return null;let oe=k.current.getBoundingClientRect().
left,{start:Re,end:L,clip:X}=TA(k.current),te=Math.min(RA,L-Re-24),Se=Math.max(Re+12-oe,Math.min(0,L-12-oe-te));return W(he=>he&&he.left===Se&&he.width===te?he:{left:Se,width:te}),X},"measure"),ne=Y(),
ie=typeof ResizeObserver=="function"&&ne?new ResizeObserver(()=>Y()):null;return ie?.observe(ne),window.addEventListener("resize",Y),()=>{ie?.disconnect(),window.removeEventListener("resize",Y)}},[w]),
O(()=>{if(!w)return;R.openTab(null),zo(()=>K.current?.focus?.());let Y=o(ie=>{k.current&&!k.current.contains(ie.target)&&x(!1)},"away"),ne=o(ie=>{ie.key==="Escape"&&(ie.preventDefault(),x(!1))},"key");
return document.addEventListener("mousedown",Y),window.addEventListener("keydown",ne),()=>{document.removeEventListener("mousedown",Y),window.removeEventListener("keydown",ne)}},[w]),O(()=>{s&&x(!0)},
[s?.message]);let se=o(Y=>{x(!1),!m&&(b||Y.model!==M.model||Y.provider!==_)&&l(Ds(M.fast,Y),Y)},"choose"),Q=o(()=>x(!1),"close");return h("div",{className:"cs-b-mp",ref:k,children:[h("button",{"aria-e\
xpanded":w,"aria-haspopup":"dialog",className:`cs-b-mp-chip${w?" open":""}${T?" warn":""}`,disabled:m,onClick:o(()=>x(!w),"onClick"),title:M.model?`${M.model} · ${S?.name??M.provider??""}`:"Model and\
 effort",type:"button",children:[T?a(j,{name:"warning",size:12}):a(Wt,{className:"cs-b-mp-mark",letters:E.get(S?.slug)??gh(_),slug:_}),a("span",{className:"cs-b-mp-name",children:T?`${M.provider} is s\
igned out`:D}),T?null:a("span",{className:"cs-b-mp-dot",children:"·"}),T?null:a("span",{className:"cs-b-mp-effortname",children:Ho(M.effort)}),!T&&M.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(j,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${le} finishes this turn`,children:"next message"}):null,
a(j,{name:"chevron-down",size:11})]}),w?h("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${V?" narrow":""}${$?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:
void 0,children:[s?h("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(U,{onClick:p,size:"sm",children:"Use it"}),a(U,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,h("div",{className:"cs-b-mp-body",children:[a(Ha,{browse:R,failed:i?.isError,known:!!v,marks:E,narrow:V,onChoose:se,onConnect:Js(Q),onStar:y,picked:o(Y=>Y.model===M.model&&
Y.provider===_,"picked"),providers:N,search:K,stars:A,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Sh,{caps:C,disabled:m||f,narrow:V,onEffort:c,shown:M})]}),
a(Eh,{disabled:m||!!s,fast:M.fast,held:r,narrow:V,onFast:o(Y=>d(Y,{model:M.model,provider:M.provider}),"onFast"),onManage:Js(Q),speed:G})]}):null]})}o(Kh,"ModelPicker");function Nh({ctx:e,stored:t,chat:n,
disabled:r}){let s=br(n?.runtime??null);return a(Kh,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Pm(
t),"onCancelConfirm"),onConfirm:o(()=>{On(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{Ka(t,{effort:i})},"onEffort"),onFast:o(i=>{Ka(t,{fast:i})},"onFast"),onPick:o((i,l)=>{Ka(t,{...i,fastOk:Wr(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Nh,"ChatModelPicker");function jd({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Kh,{ctx:e,draft:!0,disabled:i,effortLocked:!za(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(jd,"DraftModelPicker");var Ud={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Working with GitHub","Worked with GitHub"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var Ch=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),zd=o((e,t,n="a file")=>r=>{let s=dt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
_A={music:"music",sound:"sound","music sound":"music and sound"},IA=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?_A[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),DA={...Ud,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:IA,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Ch(e)} guide`,`Read the ${Ch(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:zd("Writing","Wro\
te"),patch:zd("Editing","Edited"),read_file:zd("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=dt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Zs=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Ud))t===null&&Zs.add(e);var Wd=new Set(["rom_build","web_build","web_preview","present_game"]),$d=/\.(png|gif|jpe?g|webp)$/i,
st=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function St(e){let t=st(e.name),n=DA[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(St,"stepWords");function Bh(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(st(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Bh,"stepDetail");function Rh(e,t){return typeof e!="string"||!$d.test(e)?null:jo(e)?e.replace(/^file:\/\//,""):Uo(t,e)}o(Rh,"image\
Path");function Mh(e,t){return e.state!=="done"||!st(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Rh(n,t)).filter(n=>n&&zn(n)==="Playtest frame")}o(Mh,"capturedFrames");function Ph(e,t){
let n=[],r=o(s=>{let i=Rh(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Ph,"stepImages");function zn(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(zn,"assetKind");var OA=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Th(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(OA)){let i=s[2].trim().replace(/^file:\/\//,""),l=jo(i)?
i:Uo(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Th,"replySegments");function ei(e,t){return e.flatMap(n=>Th(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:zn(r.path),step:"In th\
e reply",at:n.at??null})))}o(ei,"replyAssets");function GA({asset:e,line:t,onOpen:n,featured:r}){let s=xo(),{state:i,code:l,asset:c}=lr(e.path,e.version);if(i==="none")return Es?a(Es,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return h("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(hr,{loaded:c})}),h("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(GA,"ReplyImage");var $t=rr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Th(e.text,t),i=ei(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(f=>f.path===c.path),u=a(GA,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(Es?a(Es,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var wr=Mt({aside:null,quiet:!1,tail:null}),ti=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],wn=Object.fromEntries(ti),Xr=["style","title","cover"],Ya="Approved: ",FA=new RegExp(`^${Ya}(${ti.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),_h=o(e=>FA.test(e),"isApproval");function Ih(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(Ih,"planStep");var Dh=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Wn(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(Wn,"deriveTurns");function ni(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(N=>N.kind==="clarify");for(let N of e.items)if((N.
kind==="assistant"||N.kind==="thought")&&!N.held&&N.text.trim())n.push({type:N.kind==="thought"?"thought":"text",item:N});else if(N.kind==="tools")for(let P of N.tools){let M=st(P.name),E=M==="build_r\
eport"&&P.state!=="failed"?P.info?.report??P.report:null;E&&(l=E,c=P.info?.reportedAt??P.finishedAt??P.startedAt??null),!Zs.has(M)&&!(M==="clarify"&&d)&&n.push({type:"step",tool:P})}else N.kind==="cla\
rify"||N.kind==="approval"?N.answered?n.push({type:"asked",item:N}):r.push(N):N.kind==="error"?s.push(N):N.kind==="end"&&(i=N);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
N=>N.type!=="text"),m=u===-1||u>=p?p:u,f=Math.max(m,n.slice(0,p).findLastIndex(N=>N.type!=="text")+1),g=n.slice(0,m),b=n.slice(f,p),w=[...n.slice(m,f),...n.slice(p)].map(N=>N.type==="text"?{type:"note",
item:N.item}:N),x=w.filter(N=>N.type==="step").map(N=>N.tool),A=[],y=[];for(let N of x){let P=Mh(N,t),M=new Map;for(let E of Ph(N,t)){let S=A.findIndex(C=>C.path===E),_=jA.test(st(N.name))&&(S===-1||A[S].
looked);S!==-1&&A.splice(S,1);let T={path:E,version:N.id,kind:zn(E),step:St(N)[1],at:N.startedAt??null,looked:_};A.push(T),M.set(E,T),!P.length&&!_&&T.kind==="Playtest frame"&&y.push(T)}for(let E of P)
y.push(M.get(E))}let k=x.filter(N=>Wd.has(st(N.name))),K=k[k.length-1]??null,v=[...x].reverse().find(N=>st(N.name)==="present_game"&&N.state==="done")??null;return{intro:g.map(N=>N.item),outro:b.map(N=>N.
item),replies:n.filter(N=>N.type==="text").map(N=>N.item),entries:w,steps:x,prompts:r,errors:s,end:i,assets:A,frames:y,built:k.some(N=>N.state==="done"),buildFailed:K?.state==="failed"?K.info?.error??
"The build failed.":null,buildState:Hd(qd(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:xd(l?.unfinished,v?.info?.unfinished),running:x.find(N=>N.state==="running")??null}}o(ni,"turnPart\
s");var LA=new Set(["rom_build","web_build"]);function qd(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)LA.has(st(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(qd,"lastCompile");function Hd(e){return e?e.state==="done"?"built":e.state:null}o(Hd,"compileState");function Oh(e){return st(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Oh,"isGameBuild");function Qa(e){let t=[];return e.forEach((n,r)=>{let s=qd(n),i=Hd(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let f of n.items)if(f.kind==="end")d=f.at??d;else if(f.kind===
"tools")for(let g of f.tools){st(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:st(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])zn(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),m=_h(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!xd(l?.unfinished,c),buildRef:Oh(s)?s.info?.buildRef??
null:null,resultCall:Oh(s)?s.resultCall??null:null,thumb:p})}),t}o(Qa,"buildHistory");function Gh(e){let t=Hd(qd(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Wd.has(st(r.name))))}o(Gh,"turnBuilt");var jA=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Va(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of ei(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Va,"madeAssets");var UA={failed:"error",stopped:"debug-stop",unknown:"question"},zA=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Zr=rr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=St(t),d=t.state==="running",p=Bh(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return h("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[h("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(j,{name:UA[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:st(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(ph,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Do(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),zA);var WA=[];function Fh(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(Zr,{assets:WA,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a($t,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Zs.has(st(l.name))));return s(),n}o(Fh,"workBlo\
cks");var $A=o(e=>e.name===dr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),jh=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter($A):[]),"spawnSteps"),Ja=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Lh=o((e,t)=>!!Ja(e)&&Ja(e).slice(0,400)===Ja(t).slice(0,400),"sameGoal");function Uh(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Ja(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Uh,"helperOf");function qA(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let b=i?.refused.find(N=>N.index===g)??null,w=i?.results.find(N=>N.index===g)??b,x=i?.subagentIds[g]??
w?.subagentId??null,A=c[g]??"",y=o(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?Lh(N.goal,A):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&Lh(N.goal,A)),"matc\
hes"),k=b?null:t.find(N=>!n.has(N.id)&&y(N))??null;k&&n.add(k.id);let K=i?xa(s,i,g):null,v={delegationId:p,callId:u,index:g,goal:A};m.push(Uh(`${e.id}:${g}`,g,A,{found:k,task:K,result:w,id:x,origin:v,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}o(qA,"spawnHelpers");function HA(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(HA,"noticedHelper");function YA(e){let t=e.flatMap(jh).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(YA,"namedIds");function Xa(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:YA(e),notices:ba(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=jh(d).reverse().map(u=>qA(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Uh(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:HA(i,d.user.notice)}:null;(u.length||m)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(f=>f.stepId),notice:m})}return c}o(
Xa,"helperGroups");var QA=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Za(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&QA(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Za,"findHelper");function zh(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(zh,
"withoutHelperSteps");var VA=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function JA(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return VA.find(([l])=>l.test(i))?.[1]??null}o(JA,"helperProvider");var XA=o(()=>null,"NO\
NE"),ri=Mt(XA);function el(e){let n=br(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return ae(()=>{let i={model:r,provider:s};return l=>JA(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(el,"useHelperProviders");var Wh=o(e=>Oe(ri)(e),"useHelperProvider");function eo({status:e,model:t=null}){let n=Wh(t);return h("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(Wt,{className:"cs-b-hp-logo",slug:n,fallback:a(j,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(eo,"HelperAvatar");var $h="buildHelperWidth",tl=320,Qh=420,qh=16,Hh=o(e=>Number.isInteger(e)&&e>=tl?e:null,"saved"),Yh=o((e,t)=>Math.round(Math.max(tl,Math.min(e,t-Qh))),"fitWidth");function Vh(e){let[t,n]=B(()=>Hh(je(e,
$h))),r=ye((s,i=!0)=>{let l=Hh(s);n(l),i&&ke(e,$h,l)},[]);return[t,r]}o(Vh,"useHelperWidth");var Jh=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function ZA(e){let[t,n]=B({now:null,max:null});return ce(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(tl,i.clientWidth-Qh);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),_t(l,s,i)},[]),t}o(ZA,"useBounds");function Xh({width:e,onWidth:t}){let n=F(null),r=F(null),[s,i]=B(!1),l=ZA(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":tl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?qh:p.key==="ArrowRight"?-qh:0;if(u&&!r.current){p.preventDefault();let{
room:m,width:f}=d(p.currentTarget),g=Yh(f+u,m);g!==f&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=Yh(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(Xh,"PanelEdge");var nl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Zh({name:e,text:t},n){let r=St({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(dt(t))?`${r} · ${t}`:r}o(Zh,"toolLine");function eg(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Zh(t,!t.done):t?.text??""}o(eg,"helperLine");function tg(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Zh(n,t&&r===e.tail.length-1))}o(tg,"helperTail");function $n(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o($n,"helperElapsed");function ng(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>$n(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&$n(l,t)!=null?l.startedAt+$n(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(ng,"groupElapsed");var vr=o(e=>e==null?"":Do(e),"elapsedWords");var ek=2500,tk=10;function nk(e,t,n,r){let[s,i]=B([]);return O(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let m=!0;try{for(let f=0;f<tk;f++){let g=await _m(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(f){m=!ue(f).notLoaded}!l&&r&&m&&(c=setTimeout(u,
ek))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(nk,"useHelperTranscript");function rg({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=Oe(Lt),l=e?.items,c=e?.helpers,d=ae(()=>Wn(
l??[]),[l]),p=ae(()=>Za(Xa(d,c),n),[d,c,n]),u=p?.status==="working",m=Zt(u),f=el(e),g=nk(t,e?.runtime??null,p?.id??null,u),b=ae(()=>Gn(g,u).filter(k=>k.kind!=="user"),[g,u]),w=F(null),x=F(!0);if(ce(()=>{
x.current&&w.current&&(w.current.scrollTop=w.current.scrollHeight)},[b]),O(()=>{p||Sa()},[p]),!p)return null;let A=nl[p.status],y=vr($n(p,m));return a(ri.Provider,{value:f,children:h("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(Xh,{onWidth:s,width:r}),h("div",{className:"cs-b-hp-panel-head",children:[a(eo,{model:p.model,status:p.status}),h("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${et(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Sa,type:"button",children:a(j,{name:"close",size:14})})]}),h("div",{className:"cs-b-hp-panel-body",onScroll:o(
k=>{let K=k.currentTarget;x.current=K.scrollHeight-K.scrollTop-K.clientHeight<48},"onScroll"),ref:w,children:[p.goal?h("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Fh(b,i),!u&&p.summary&&!b.some(k=>k.kind==="assistant")?a($t,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),h("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(eo,{model:p.model,status:p.status}),a("span",{children:[A,y].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(U,{onClick:o(()=>{Na(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(U,{onClick:Sa,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(rg,"HelperPanel");var rk="/settings?tab=providers";function ok(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(ok,"noProviderReady");function og(){
let e=br(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!ok(e.data)?null:h("div",{className:"cs-b-provider",role:"status",children:[a(j,{name:"warning",size:14}),h("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Ae} profile yet.`}),` ${le} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${Ae}.`]}),h(U,{onClick:o(()=>I.navigate?.(rk),"onClick"),size:"sm",variant:"outline",children:[a(j,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(og,"ProviderNotice");var sg="buildStartWith",to=me(!1),Yd=null,ig=null;function ag(e){ig=e}o(ag,"setStartPlanListener");function lg(e){Yd=e??null;try{to.set(Yd?.storage?.get(sg,null)==="plan")}catch{}}o(lg,"restoreStartPl\
an");function cg(){let e=o(t=>{to.set(t),ke(Yd,sg,t?"plan":"build"),ig?.(t)},"choose");return[Z(to),e]}o(cg,"useStartPlan");var qn=me({idea:"",plan:!1,rev:0}),oi=me(!1),dg="buildNewGame",Qd=null,sk=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function ik(e){
ke(Qd,dg,e.idea||e.plan!==to.get()?{idea:e.idea,plan:e.plan}:null)}o(ik,"save");function pg(e){Qd=e??null,lg(e),ag(t=>{qn.get().idea||si({plan:t})});try{let t=Qd?.storage?.get(dg,null);qn.set({...sk(t&&
typeof t=="object"?t:{plan:to.get()}),rev:qn.get().rev})}catch{}}o(pg,"restoreNewGameDraft");function si(e){let t=qn.get(),n={...t,...e,rev:t.rev+1};qn.set(n),ik(n)}o(si,"editNewGameDraft");function ug(e){
qn.get().rev===e&&si({idea:"",plan:to.get()})}o(ug,"clearNewGameDraft");var ak=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function fg({onStart:e,picker:t=null,updating:n=!1}){let r=Z(qn),s=r.idea,i=r.plan?"plan":"build",l=o(f=>si({idea:f}),"setIdea"),
c=o(f=>si({plan:f==="plan"}),"setMode"),d=Z(oi),p=F(null);ce(()=>{let f=p.current;f&&(f.style.height="auto",f.style.height=`${Math.min(Math.max(f.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(oi.
get()||!s.trim()||n)return;let{rev:f}=qn.get();oi.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&ug(f)}finally{oi.set(!1)}},"start"),m=o(f=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(f.key)){f.preventDefault();let g=i==="build"?"plan":"build";c(g),f.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return h("section",{className:"\
cs-b-new",children:[h("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),h("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(f=>l(f.target.value),"onChange"),onKeyDown:o(f=>{f.key==="Enter"&&!f.shiftKey&&!f.nativeEvent?.isComposing&&(f.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),h("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(j,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(og,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:ak.map(f=>h("button",{"aria-checked":i===f.id,className:i===f.id?"cs-b-opt on":"cs-b-opt","data-mode":f.id,onClick:o(()=>c(
f.id),"onClick"),onKeyDown:m,role:"radio",tabIndex:i===f.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),h("span",{children:[a("b",{children:f.title}),a("span",{children:f.
text}),a("em",{children:f.ends})]})]},f.id))})]})}o(fg,"BuildNewGame");async function vn(e){let t=await Te(tf,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(vn,"buildRpc");var Yo=Mt(()=>{});var Vd=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],lk=["Right","Left","Up","Down"],ck=/^(.*?)\s*\b(right|left|up|down)$/i,Jd=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function mg(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Vd.some(([p])=>p===d.kind)).map(d=>i(Jd(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Vd.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(mg,"pieceSections");function hg(e){let t=[];for(let n of e){let r=n.name.match(ck),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(hg,"spriteStates");var gg=o(e=>lk.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),rl=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function bg(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(bg,"livelyState");var xg=o(e=>Vd.find(([t])=>t===e)?.[1]??null,"sectionName");var dk=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],yg=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage");function wg({game:e,notes:t}){let n=Wo(e?.id,e?.sourceDigest),[r,s]=B(null),i=Oe(Yo),l=dk.map(([p,u])=>[p,u,(n||[]).filter(m=>m.kind===p)]).filter(([,,p])=>p.length),c=l.find(([p])=>p===
r)??l[0],d=o(p=>p.filter(u=>t[u.path]).length,"noted");return h("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:n?`Art · ${l.reduce((p,[,,u])=>p+u.length,0)} \
pieces`:"Art"}),l.length>1?a("div",{className:"cs-b-pm-tabs",role:"tablist",children:l.map(([p,u,m])=>h("button",{"aria-selected":p===c[0],className:p===c[0]?"on":"",onClick:o(()=>s(p),"onClick"),role:"\
tab",type:"button",children:[u,a("b",{className:d(m)?"note":"",children:d(m)?`${m.length} · ${d(m)} noted`:m.length})]},p))}):null,c?a("div",{className:"cs-b-pm-assets",children:c[2].map(p=>h("div",{
className:`cs-b-pm-asset${t[p.path]?" noted":""}`,onClickCapture:o(u=>{u.stopPropagation(),i({assets:[Jd(p)],index:0,opener:u.currentTarget.querySelector("button")})},"onClickCapture"),children:[a(Qr,
{asset:{path:p.path,version:`list:${p.modifiedAt}`},size:"lg"}),a("span",{children:p.name})]},p.path))}):null]})}o(wg,"ArtCard");function pk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(pk,"createSlots");var Xd=pk();
function Qo({name:e,props:t={},slots:n=Xd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(Qo,"Slot");var Vo={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function ii({ctx:e,href:t,children:n,variant:r="link"}){return h(U,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(j,{name:"link-external",size:12})]})}o(ii,"ExternalLink");function vg({command:e}){return h("div",{style:{...Xc.row,gap:4},children:[a("code",{className:"font-mono",style:Xc.code,children:e}),
a(Li,{appearance:"icon",label:"Copy command",text:e})]})}o(vg,"CommandLine");async function Ar(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
I.notify({kind:"info",message:s?n:t})}}o(Ar,"revealOrCopy");function Ag({ctx:e}){return h("footer",{className:"cs-foot",children:[h("div",{className:"cs-row",style:{gap:16},children:[a(ii,{ctx:e,href:Vo.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Ag,"Footer");function ol({title:e,children:t}){return h("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(ol,"PageHead");function Jo({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=B(!1);return a(bt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:h(U,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(j,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(Jo,"AsyncButton");function ft({children:e}){return a("p",{className:"cs-lede",children:e})}o(ft,"Lede");function kg({tone:e="",children:t}){return h("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(kg,"Chip");
function kr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(kr,"Small");function Sg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Sg,"Facts");function Zd(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Zd,"playableSha");function uk(e){return e?.web?.buildId??Zd(e)}o(uk,"playableIdentity");function Xo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=uk(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(Xo,"playableUpdate");function Kg(e,t){return t?.isError?ue(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":He(t.error,"run the player"):e?.
id===yt&&t?.data?.error?String(t.data.error):null}o(Kg,"playerFailure");function Sr({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Kg(e,n);return i?h("div",{className:"cs-rp-note",role:"\
alert",children:[h("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),h(U,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(j,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Sr,"PlayerNotice");function Eg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Fe,{children:`Starting the player for ${e.title}…`})})}o(Eg,"Starting");
var fk=8e3;function mk(e,t){let[n,r]=B(null);return O(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),fk);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(mk,"useFrameShown");function Er({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:m=null}){let f=mk(c??null,s),g=null;if(e){let b=n?.data;Kg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=h("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(ft,{children:b.error}),vt(e)?null:a(Jo,{icon:"comme\
nt-discussion",run:o(()=>mn(p,e,Hs(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[f?null:a(Eg,{game:e},"starting"),a(Nu,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Eg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Fe,{quiet:!0,children:"Reading your games…"})}));
return h("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[g,m]})}o(Er,"PlayerStage");function Zo({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:h("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(ft,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),h(U,{onClick:t,size:"sm",variant:"default",children:[a(j,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(Zo,"PlayerAway");function Ng({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Ng,"Screen");function An(e,t=!1){return!!(e?.webExport&&Zd(e)||t&&e?.rom)}o(An,"canPlayInBuild");function hk({game:e}){let[t,n]=fr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Ng,{className:"cs-b-p\
c-img",game:e,image:n})})}o(hk,"PlayScreen");function no({game:e,state:t,onPlay:n}){let r=t==="ready";return h("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(hk,{game:e})}),r?h("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(j,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(no,"PlayCard");var gk={done:"Done",now:"Building",next:"Next"};function bk(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?St(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(bk,"doing");function xk({ctx:e,game:t,hardwareOn:n,onPlay:r}){return h("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Lo,{disabled:!0,game:t,label:t.title,title:t.title}),
h("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),h("div",{className:"cs-b-pm-row",children:[An(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Qo,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(xk,"Ready");function Cg({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(xk,{ctx:r,game:s,hardwareOn:i,onPlay:l}):h("div",{className:"cs-b-pm-card",children:[h("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>h("li",{className:p.state,
children:[h("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:bk(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(j,{name:"check",
size:12}):null,a("em",{children:gk[p.state]})]},u))})]})}o(Cg,"BuildProgress");function yk(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(yk,"sections");function Bg({plan:e}){let t=Xr.map(n=>[n,e.approved.includes(n)?Dh(e,n):null]).filter(
([,n])=>n?.image);return h("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...yk(e.sheet).map(([n,r])=>h("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>h("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:wn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),h("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${le}`})]})]})}o(Bg,"PlanSheet");function Rg({plan:e,work:t,onWork:n}){let r=ti.findIndex(([s])=>s===Ih(e));return h("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:ti.map(([s,i],l)=>h("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(j,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Rg,"PlanTrack");var wk=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Mg({questions:e,onSend:t}){let[n,r]=B(0),[s,i]=B(()=>e.map(()=>"")),l=F(null),c=n===e.length-1;O(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((m,f)=>f===n?p:m);i(
u),c?t(wk(e,u)):r(n+1)},"next");return h("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[h("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,m)=>m===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),h("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Mg,"QuestionForm");function vk({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:h("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${wn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>h("li",{children:[a("i",{}),wn[s]]},s))}),h("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(vk,"SkipDialog");function Pg({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=B(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return h("div",{className:"cs-b-pm-review",children:[a("b",{children:wn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(vk,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Pg,"Revie\
wBar");var Ak={"D-pad":["←","↑","↓","→"],Up:["↑","W"],Down:["↓","S"],Left:["←","A"],Right:["→","D"],A:["Z"],B:["X"],Start:["Enter"],Select:["P"]},Tg=o(e=>e.map(t=>a("kbd",{children:t},t)),"ke\
ys");function kk({controls:e}){return h("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:h("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),h(
"tbody",{children:[...e.map((t,n)=>h("tr",{children:[a("td",{children:t.action}),a("td",{children:Tg(Ak[t.button]??[])}),a("td",{children:Tg([t.button])})]},n)),h("tr",{children:[a("td",{children:"Mou\
se"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}o(kk,"Controls");var _g=o((e,t)=>h("div",{className:"cs-b-pm-part",children:[a("s\
pan",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Ig({brief:e}){return h("div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Br\
ief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),_g("How it plays",a("ul",{children:e.plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?_g("Controls",a(kk,{controls:e.controls})):
null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Ig,"BriefCard");var Sk="ABCDEFGHIJKL";function Ek({stage:e,option:t}){return e==="cover"?a(Ln,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(Ek,"Pictu\
re");function Dg({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return h("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:wn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>h(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(Ek,{option:i,stage:e}),h("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:Sk[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Dg,"OptionsCard");function ep({tuning:e}){return h("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(ep,"LevelCard");function Og({plan:e,game:t,pick:n,onPick:r,notes:s}){let i=e.shown,l=e.cards[i]??{};return i==="brief"?l.title?a(
Ig,{brief:l}):null:i==="art"?a(wg,{game:t,notes:s}):i==="level"?l.tuning?.length?a(ep,{tuning:l.tuning}):null:l.options?.length?a(Dg,{onPick:Xr.includes(i)?r:null,options:l.options,pick:n,stage:i}):null}
o(Og,"StageCard");function Gg({children:e}){let t=F(null);return O(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Gg,"PlanTail");function Kk(e,t,n){let r=Xr.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${wn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Ya}${s}. Skip the rest of the reviews and build the\
 game.`:`${Ya}${s}.`}o(Kk,"approvalMessage");function Nk(e,t,n){let[r,s]=B(null),i=e?JSON.stringify(e):null,l=o(()=>i?vn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return O(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(Nk,"usePlan");function Fg({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[m,f]=Nk(p,u,p&&u?r?.items?.length??0:0),[g,b]=B(!1),[w,x]=B(null),[A,y]=B({}),k=m?.shown??null;if(O(()=>{x(null),y({})},
[k]),O(()=>{p&&!u&&c()},[u]),!m)return null;let K=m,v=Xr.includes(k)?K.cards[k]?.options??[]:[],N=!!k&&!u,P=Object.keys(A).length,M=N&&k==="art",E=N&&k==="level"?K.cards.level?.tuning??[]:[],S=o(async T=>{
let C=await vn({action:"approve",...p,pick:w,rest:T,review:K.review,stage:k}).catch(()=>null);C?.ok?s(Kk(K,w,T)):I.notify({kind:"error",message:C?.error??"Could not approve it."}),f()},"approve"),_=null;
return K.building?_=a(Cg,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:K}):N&&!(l&&E.length)&&(_=a(Og,{game:t,notes:A,onPick:x,pick:w,plan:K})),{ask:K.questions.length&&!u?a(Mg,{onSend:o(T=>{
s(T)},"onSend"),questions:K.questions},K.questions.join(`
`)):null,notes:M?A:null,onNotes:M?y:null,placeholder:N?"Or say what to change…":null,review:N?a(Pg,{notes:P,onApprove:o(T=>{S(T)},"onApprove"),onNotes:o(()=>{s(yg(A)),y({})},"onNotes"),plan:K,ready:!v.
length||w!=null}):null,sheet:a(Bg,{plan:K}),track:a(Rg,{onWork:o(()=>b(!g),"onWork"),plan:K,work:g}),view:{aside:E.length?a(ep,{tuning:E}):null,quiet:!g,tail:_?a(Gg,{children:_},K.building?"build":k):
null}}}o(Fg,"usePlanSession");var Lg=0,ai=Mt(!0),es=Mt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),jg=me(null),zg=me(null),Wg=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function Ck(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||I.state.gateway.get()!=="open"||!t.isActive()||Wg(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?I.requestProfile(i.route,Pn,c,d):I.request(Pn,c,d),"queryFn")}).catch(
()=>{})}o(Ck,"recoverOpen");function $g(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[z,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:Wg(l)+ +(l.state.fetchStatus!=="idle")}]));zg.set({target:t,isCurrent:n,attempts:i})}
o($g,"recoverPlayerOpens");function Ug(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Ug,"unavailable");function ts({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=Oe(ai)&&d,m=Me(),f=Z(zg);Z(I.state.connectionId??jg),Z(I.state.profile??jg);let g=Pe(),[b,w]=B(null),[x,A]=B(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:Ug(s,null),key:++Lg})),
[y,k]=B(null),K=b?.key===x.key?b:null,v=Ug(s,K),N=l&&u?Xo(s,K):null,M=x.visit!==g&&(!K||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==
v||N&&N!==x.build,E=M&&r&&!!K&&y!==x.key,S=M&&!E?{target:c,visit:g,id:t,reload:n,enabled:r,empty:v,build:N,key:++Lg}:x;S!==x&&A(S),O(()=>{E&&ia(()=>k(x.key))},[E,x.key,c,t,n,N]);let _=ae(()=>[z,"playe\
r",...e?[e]:[],S.id,S.reload,S.key],[e,S]),T=xe({queryKey:_,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:C,buildId:R,romSha256:G,builtAt:D}=T.data??
{};return O(()=>{if(!r||!u||!f)return;let q=m.getQueryCache().find({queryKey:_,exact:!0}),W=f.attempts.get(q);W&&(f.attempts.delete(q),Ck(m,q,S.id,W,f))},[r,u,f,m,_,S.id]),O(()=>{r&&C&&w({key:S.key,url:C,
buildId:R,romSha256:G,builtAt:D})},[S.key,r,C,R,G,D]),{player:T,opened:`${S.target}:${S.id}:${S.reload}`}}o(ts,"usePlayerQuery");var Bk={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function tp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(tp,"targetKind");function sl(e,t){let n=tp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":Bk[n]??"Part of the screen"}o(sl,"targetLabel");function qg(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(qg,"targetRect");async function ns(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await ct(of,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:He(n,"save screenshots")}}}o(ns,"saveCapture");function Rk(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(Rk,"annotationText");async function il(e,t,n,r=()=>!0){if(!t||vt(t)||!r())return;let{path:s,failure:i}=await ns(t,typeof n.image=="string"?n.image:"");r()&&(await mn(e,t,Rk(t,n,s),r),i&&I.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(il,"annotateGame");async function al(e,t,n,r=()=>!0){if(!t||vt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await ns(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await mn(e,t,c,r),l&&I.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(al,"askAboutGame");function Hg(e){let[t,n]=B({}),r=e.frame.annotating;return O(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:ye((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(Ze.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(Ze.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(Ze.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(Ze.MARK_REMOVE,{id:s}),"remove")}}o(Hg,"useA\
nnotate");function Yg(e){let t=qg(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(Yg,"markPosition");function Mk(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${tp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(Mk,"markDetail");async function Qg({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){I.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await ns(t,d.image)),!!l())){if(!i()){c(u);return}Pk({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(Qg,"sendMarks");function Pk({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${sl(u.
name,u.role)}`,image:u.image,detail:Mk(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);Ga(e,d,p),l&&I.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(Pk,"attachMarks");var Vg="[role^=menuitem]";function np({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=B(!1),d=F(null),p=F(null),u=o((m=!0)=>{c(!1),m&&p.current?.focus()},"close");return O(()=>{if(!l)
return;let m=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),f=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(Vg)?.focus(),window.addEventListener("po\
interdown",m,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",m,!0),window.removeEventListener("keydown",f,!0)}},[l]),h("span",{className:"cs-ip-menu",ref:d,children:[
h("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(j,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(m=>m.key==="Tab"?u(!1):yr(m,m.currentTarget,Vg),"onKeyDown"),role:"menu",children:r.map(m=>h("button",{"aria\
-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:o(()=>{u(),s(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(j,{name:m.icon,size:13}):null,a("span",{children:m.label}),m.checked?a(j,{name:"check",size:12}):null]},m.id))}):null]})}o(np,"BarMe\
nu");var Kr=Object.freeze(["fit",2,3,4]),ll=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),Tk=o(e=>({width:ed*e,height:rm*e}),"screenAt"),_k=o(e=>{let t=ed*e/sm;return{width:t,height:t/om}},"deviceAt");function Ik(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(Ik,"largestStep");function Jg(e,t,n){let r=e==="device"?_k:Tk,s=Ik(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Kr.filter(l=>l==="fit"||l<=s)}}o(Jg,"playerSize");function pt({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return h("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(j,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(pt,"BarButton");function Dk({scale:e,fits:t,onScale:n}){
return a("span",{"aria-label":"Size",className:"cs-ip-seg",onKeyDown:o(s=>{let i=yr(s,s.currentTarget,"[role=radio]");i&&n(Kr[Number(i.dataset.index)])},"pick"),role:"radiogroup",children:Kr.map((s,i)=>a(
"button",{"aria-checked":s===e,"data-index":i,disabled:!t.includes(s),onClick:o(()=>n(s),"onClick"),role:"radio",tabIndex:s===e?0:-1,title:s==="fit"?"As big as fits, in whole steps":`${s} times the Ga\
me Boy screen`,type:"button",children:ll(s)},String(s)))})}o(Dk,"ScalePicker");function Xg({title:e,hint:t,prefs:n,setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,panelToggle:p,onAnnotate:u,onShot:m,
onMore:f,onFull:g,onClose:b}){let w=s.find(x=>x.id===i);return h("div",{className:"cs-ip-bar",children:[a("span",{className:d&&!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:`\
Playing ${e}`}),a("span",{className:"cs-faint cs-ip-hint",children:t}),a("span",{className:"cs-grow"}),n.view==="device"?w?a(np,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,
checked:x.id===w.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:w.name}):null:a(Dk,{fits:l,onScale:o(x=>r({scale:x}),"onScale"),scale:n.scale}),a(pt,{icon:"device-mobile",label:"\
Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device",text:"Chromatic"}),p,a("span",{className:"cs-ip-sep"}),a(pt,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${le}`,onClick:u,text:"Annotate"}),a(pt,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(
()=>c.press("sound"),"onClick")}),a(pt,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(pt,{disabled:!d,icon:"devic\
e-camera",label:"Screenshot into the game's captures",onClick:m}),a(np,{disabled:!d,icon:"ellipsis",items:[{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"d\
ebug-stop":"record",label:c.recording?"Stop recording":"Record a video"}],label:"More",onPick:f}),a(pt,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(pt,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(Xg,"ControlBar");function Zg({title:e,count:t,busy:n,onCancel:r,onDone:s}){return h("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(j,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(pt,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(pt,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(Zg,"AnnotateBar");function Ok({mark:e,onColor:t}){let n=F(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return h("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>h("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(Ok,"Colors");function Gk({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return h("li",{className:"cs-ip-mark",children:[h("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,h("div",{className:"cs-ip-mark-name",children:[a("b",{children:sl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:Yg(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(j,{name:"close",size:12})})]}),e.colors?.length?
a(Ok,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(Gk,"MarkCard");function eb({layout:e,annotate:t}){return h("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(Gk,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${le}. Change its colours here to try them on the frozen frame.`})]})}o(
eb,"AnnotatePanel");var Fk=[["← ↑ ↓ →","move"],["Z","A"],["X","B"],["Enter","Start"],["P","Select"]];function dl({className:e="cs-ip-keys"}){return a("div",{className:e,children:Fk.map(([t,n])=>h("span",{children:[
a("kbd",{children:t}),` ${n}`]},n))})}o(dl,"KeyHints");var Lk={untested:`${le} didn’t test this`,review:"Needs your review",failed:`Failed in ${le}’s test`,reported:`Reported · ${le} is on it`};function jk({
item:e,build:t,asking:n,onToggle:r,onWorked:s,onWrong:i}){let l=e.state==="fixed"?`Fixed in #${t} · check it again`:Lk[e.state];return h("li",{className:"cs-ip-check","data-state":e.state,children:[h(
"label",{children:[a("input",{checked:e.state==="done",disabled:e.state==="reported",onChange:o(c=>r(e,c.target.checked),"onChange"),type:"checkbox"}),h("span",{children:[a("span",{className:"cs-ip-ch\
eck-text",children:e.text}),l?a("em",{children:l}):null]})]}),n?h("div",{className:"cs-ip-ask",role:"group","aria-label":`What happened with ${e.text}`,children:[a("span",{children:"What happened?"}),
h("div",{className:"cs-row",children:[a(pt,{icon:"check",label:"It worked",onClick:o(()=>s(e),"onClick"),text:"It worked"}),a(pt,{icon:"comment-discussion",label:`Something's wrong: tell ${le}`,onClick:o(
()=>i(e),"onClick"),primary:!0,text:"Something’s wrong"})]})]}):null]})}o(jk,"CheckItem");var Uk=new Set(["untested","review","failed","fixed"]);function zk({playtest:e,build:t,onWrong:n}){let[r,s]=B(
null),i=o((l,c)=>{c&&Uk.has(l.state)?s(r===l.key?null:l.key):e.tick(l.key,c)},"toggle");return a("ul",{className:"cs-ip-checks",children:e.items.map(l=>a(jk,{asking:r===l.key,build:t,item:l,onToggle:i,
onWorked:o(c=>{s(null),e.tick(c.key,!0)},"onWorked"),onWrong:o(c=>{s(null),n(c)},"onWrong")},l.key))})}o(zk,"Checklist");function Wk({ready:e,onAsk:t,onAnnotate:n,onShot:r}){return h("div",{className:"\
cs-row cs-ip-moment",children:[a(pt,{disabled:!e,icon:"comment-discussion",label:`Ask ${le} about what the game shows now`,onClick:t,primary:!0,text:`Ask ${le}`}),a(pt,{disabled:!e,icon:"inspect",label:"\
Annotate",onClick:n,text:"Annotate"}),a(pt,{disabled:!e,icon:"device-camera",label:"Screenshot",onClick:r})]})}o(Wk,"Moment");var cl=o(({children:e,extra:t=null})=>h("div",{className:"cs-ip-sh",children:[
a("span",{children:e}),t]}),"Heading");function tb({layout:e,note:t,playtest:n,build:r,ready:s,onWrong:i,onAsk:l,onAnnotate:c,onShot:d}){let[p,u]=B(n.items.length?"try":t?"note":"controls"),m=xo(),{done:f,
total:g}=n.counts,b={note:t?h("div",{className:"cs-ip-sec",children:[e==="side"?a(cl,{children:`${le}’s note`}):null,a("p",{className:"cs-ip-note",children:t})]}):null,try:g?h("div",{className:"cs-i\
p-sec",children:[e==="side"?a(cl,{extra:a("b",{className:"cs-ip-count",children:`${f}/${g}`}),children:"Try this"}):null,a(zk,{build:r,onWrong:i,playtest:n})]}):null,controls:h("div",{className:"cs-ip\
-sec",children:[e==="side"?a(cl,{children:"Controls"}):null,a(dl,{className:"cs-ip-keys stacked"})]})},w=h("div",{className:"cs-ip-sec",children:[e==="side"?a(cl,{children:"This moment"}):null,a(Wk,{onAnnotate:c,
onAsk:l,onShot:d,ready:s})]});if(e==="side")return h("aside",{"aria-label":"Play-test",className:"cs-ip-panel",children:[b.note,b.try,b.controls,w]});let x=[["try",g?`Try this · ${f}/${g}`:null],["no\
te",t?"Note":null],["controls","Controls"]].filter(([,y])=>y),A=b[p]?p:x[0][0];return h("div",{"aria-label":"Play-test",className:"cs-ip-panel tabs",children:[a("div",{"aria-label":"Play-test",className:"\
cs-ip-tabs",onKeyDown:o(y=>{let k=yr(y,y.currentTarget,"[role=tab]");k&&u(k.dataset.tab)},"onKeyDown"),role:"tablist",children:x.map(([y,k])=>a("button",{"aria-controls":`${m}-panel`,"aria-selected":y===
A,"data-tab":y,id:`${m}-${y}`,onClick:o(()=>u(y),"onClick"),role:"tab",tabIndex:y===A?0:-1,type:"button",children:k},y))}),a("div",{"aria-labelledby":`${m}-${A}`,id:`${m}-panel`,role:"tabpanel",children:b[A]}),
w]})}o(tb,"PlaytestPanel");function nb({counts:e,onOpen:t}){let n=e.complete;return h("button",{"aria-label":"Open the play-test panel",className:"cs-ip-fold",onClick:t,type:"button",children:[a(j,{name:"\
checklist",size:14}),e.total?a("span",{className:n?"cs-ip-pill ok":"cs-ip-pill",children:n?"✓":String(e.left)}):null,a("span",{className:"cs-ip-vt",children:n?"All checked":e.total?`Play-test · ${e.
left} left`:"Play-test"})]})}o(nb,"FoldedPanel");var sb="inlinePlayer",rb={view:"screen",scale:"fit",finish:"",panel:!0},rp=me(null);function ib(e){let t={...rb,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Kr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:rb.finish,panel:t.panel!==!1}}o(ib,"clean");var ob=o(e=>rp.get()??ib(e.storage.get(sb,null)),"current");function pl(e){
let t=Z(rp)??ob(e),n=ye(r=>{let s=ib({...ob(e),...r});e.storage.set(sb,s),rp.set(s)},[]);return[t,n]}o(pl,"usePlayerPrefs");async function ab({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await ns(e,n);s()&&(i?Ga(t,[{key:i,path:i,name:"this frame"}],r):(Mo(t,r),I.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(ab,"attachFrame");async function lb({bridge:e,game:t,stored:n,playtest:r,item:s,canUseBackend:i}){i()&&(r.report(s.key,s.text),await ab({game:t,
stored:n,canUseBackend:i,image:await e.snap(),text:`When I tried “${s.text}”, `}))}o(lb,"reportCheck");async function cb({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await ab({game:t,stored:n,
canUseBackend:r,image:await e.snap(),text:`About what ${t.title} shows here: `})}o(cb,"askAboutMoment");var $k=12,db=o(e=>String(e).trim().toLowerCase(),"keyOf"),qk={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},pb={failed:0,untested:1,review:1,todo:2};function Hk(e){
let t=o((s,i)=>(s??[]).map(l=>({key:db(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${db(s.id)}`,text:Ls(s),state:qk[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>pb[s.state]-pb[i.state])}o(Hk,"reportChecks");var op=o(()=>({ticks:{},reported:{}}),"emptyBuild");function ub(e,t,n={}){
let r=n[t]??op(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,f])=>Number(m)>=Number(l)&&Number(m)<t&&f.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":"fixed",from:Number(l)}));for(let l of Hk(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.key]?"done":r.reported[l.
key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(ub,"checklist");function fb(e,t,n,r){let s=e[t]??op(),i={...s.ticks};return r?i[n]=!0:delete i[n],hb({...e,[t]:{...s,ticks:i}})}
o(fb,"withTick");function mb(e,t,n,r){let s=e[t]??op(),i={...s.ticks};return delete i[n],hb({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(mb,"withReport");function hb(e){let t=Object.keys(e).
map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,$k).map(n=>[n,e[n]]))}o(hb,"trim");function gb(e){let t=e.filter(r=>r.state==="done").length,n=e.filter(r=>r.state!=="done"&&r.state!==
"reported").length;return{done:t,total:e.length,left:n,complete:e.length>0&&t===e.length}}o(gb,"progress");var xb="playtest",Yk=40,bb=o(e=>{let t=e.storage.get(xb,null);return t&&typeof t=="object"?t:{}},"readAll");function yb(e,t,n,r){let[s,i]=B(()=>bb(e)[t]??{}),l=ye(d=>{let p=bb(e),u=d(p[t]??{}),m=Object.
entries(p).filter(([f])=>f!==t);e.storage.set(xb,Object.fromEntries([...m.slice(-(Yk-1)),[t,u]])),i(u)},[t]),c=ae(()=>n?ub(r,n,s):[],[r,n,s]);return{items:c,counts:gb(c),tick:ye((d,p)=>l(u=>fb(u,n,d,p)),
[l,n]),report:ye((d,p)=>l(u=>mb(u,n,d,p)),[l,n])}}o(yb,"usePlaytest");var Qk=300,Vk=220,Jk=34,Xk=16,Zk=760,eS=.74;function tS(e){let[t,n]=B({width:0,height:typeof window>"u"?800:window.innerHeight});return ce(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=_t(s,r);return window.addEventListener("resize",s),s(),()=>{i?.(),window.removeEventListener("resize",s)}},[]),t}o(tS,"useRoom");function nS(e){let[t,n]=B(!1);
return O(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},
[]),t}o(nS,"useFullScreen");function rs({ctx:e,game:t,stored:n,note:r,report:s,build:i,onClose:l,onFrame:c}){let d=`build:${t.id}`,p=Z(Gt),u=p===d,m=Oe(ea);O(()=>{(p===null||p==="page")&&Ft(d)},[p,d]),
O(()=>()=>hn(d),[d]);let[f,g]=B(0),[b,w]=pl(e),x=m(),A=Oe(ai)&&x,{key:y,canUseBackend:k}=Oe(es),{player:K,opened:v}=ts({scope:"build",id:t.id,reload:f,game:t,queryFn:ta(t.id,m),enabled:u,canRequest:x,
followBuild:!0,target:y}),N=F(null),P=F(null),M=ye(de=>{P.current=de,c(de)},[c]),E=F(null),S=`${v}:${K.data?.buildId??K.data?.romSha256}`,_=u&&K.data?.url?`${S}:${K.data.url}`:null,T=F([]);O(()=>{let de=T.
current.filter(pe=>pe.frame===P.current);if(T.current=A?[]:de,A)for(let pe of de)pe.submit()},[_,A]);let C=ir({ctx:e,frameKey:_,frameRef:P,scopeRef:N,visible:u}),R=Hg(C),G=yb(e,t.id,i?.n??null,s),{aside:D}=Oe(
wr),[q,W]=B(()=>!D&&(G.counts.left>0||b.panel&&!G.counts.complete)),[V,$]=B(!1),se=tS(N),Q=nS(E),Y=R.active||q,ne=!!D&&!Y,ie=!ne&&se.width>0&&se.width<Zk,oe=G.counts.complete,Re=F(b.panel);O(()=>{Re.current!==
b.panel&&(Re.current=b.panel,W(b.panel))},[b.panel]),O(()=>{oe&&W(!1)},[oe]),O(()=>{if(!R.active)return;let de=o(pe=>{pe.key==="Escape"&&!pe.target?.closest?.("textarea, input")&&R.cancel()},"escape");
return window.addEventListener("keydown",de),()=>window.removeEventListener("keydown",de)},[R.active]);let L=K.data?.skins??[],X=F(null),te=o(de=>L.some(pe=>pe.id===de),"has"),Se=X.current?.frame===_?
X.current.id:null,he=te(b.finish)?b.finish:Se??K.data?.skin??"";te(he)&&(X.current={frame:_,id:he});let Ie=ae(()=>`view=${b.view}&color=${he}`,[_]),qe=!!K.data?.url&&C.frame.ready,we=o(()=>{C.send(Ze.
VIEW,{view:b.view}),C.send(Ze.FINISH,{id:he})},"sync");O(()=>{qe&&we()},[qe,b.view,he]);let _e=ne?Vk:ie?0:Y?Qk:Jk,We=Q?{width:screen.width,height:screen.height}:{width:Math.max(160,se.width-_e-2*Xk),height:Math.
max(144,Math.round(se.height*eS))},De=Jg(b.view,b.scale,We);O(()=>{ne&&N.current?.scrollIntoView?.({block:"end"})},[ne,De.height]);let Qe=o(()=>{W(!q),w({panel:!q})},"togglePanel"),rt={onAsk:o(()=>{cb(
{bridge:C,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:R.start,onShot:o(()=>C.press("screenshot"),"onShot")},Be=o(async()=>{let de=P.current;if(de){$(!0);try{await Qg({bridge:C,build:i?.n??null,
game:t,notes:R.notes,stored:n,canUseBackend:k,sameFrame:o(()=>P.current===de,"sameFrame"),defer:o(pe=>T.current.push({frame:de,submit:pe}),"defer")})}finally{$(!1)}}},"done"),ot=R.active?a(eb,{annotate:R,
layout:ie?"tabs":"side"}):q?a(tb,{...rt,build:i?.n??null,layout:ie?"tabs":"side",note:r,onWrong:o(de=>{lb({bridge:C,game:t,item:de,playtest:G,stored:n,canUseBackend:k})},"onWrong"),playtest:G,ready:qe}):
ne?h("div",{className:"cs-ip-aside",children:[a(dl,{}),D]}):ie?null:a(nb,{counts:G.counts,onOpen:Qe}),ee=R.active?a(Zg,{busy:V,count:R.marks.length,onCancel:R.cancel,onDone:o(()=>{Be()},"onDone"),title:t.
title}):a(Xg,{...rt,fits:De.fits,finish:he,frame:C.frame,hint:C.focused?"keys go to the game":"click the game to play",onClose:l,onFull:o(()=>{E.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFul\
l"),onMore:o(de=>de==="restart"?C.press("restart"):C.press("record-video"),"onMore"),panelToggle:a(pt,{icon:"checklist",label:"Play-test panel",onClick:Qe,pressed:q,text:"Play-test"}),prefs:b,ready:qe,
setPrefs:w,skins:L,title:t.title}),ge=u?h("div",{className:"cs-ip-stage",children:[a(Sr,{game:t,onRefresh:o(()=>g(de=>de+1),"onRefresh"),player:K,refreshing:K.isFetching}),a("div",{className:"cs-ip-sc\
reen","data-view":b.view,ref:E,children:a("div",{className:"cs-ip-fit",style:{width:`${De.width}px`,height:`${De.height}px`},children:a(Er,{ctx:e,frameKey:S,frameRef:M,game:t,player:K,query:Ie,ready:qe,
visible:!0})})})]}):a(Zo,{onBring:o(()=>Ft(d),"onBring"),where:"Playing beside the chat"});return h("div",{"aria-label":`Play ${t.title}`,className:ie?"cs-ip narrow":"cs-ip",ref:N,children:[ee,h("div",
{className:"cs-ip-body",children:[ge,ie?null:ot]}),ie?ot:null,Y||ne?null:a(dl,{})]})}o(rs,"InlinePlayer");var rS=new Set(["project_create","project_create_blank","project_select"]);function wb(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(rS.has(st(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(wb,"rootOf");var ul=/\s*\((recommended|suggested)\)\s*$/i;function oS({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=B({}),[l,c]=B({}),[d,p]=B(!1),u=r.every(b=>s[b.qid]),m=o((b,w)=>i(x=>({...x,[b]:w})),"pick"),f=F(null);O(()=>{let b=o(w=>{let x=w.target;if(w.metaKey||w.ctrlKey||w.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let A=Number(w.key),y=r.find(K=>!s[K.qid])??r[r.length-1],k=Array.isArray(y?.choices)?y.choices:[];A>=1&&A<=k.length&&(w.preventDefault(),m(y.qid,k[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await Cd(e,t,s)}finally{p(!1)}},"send");return h("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((b,w)=>h("div",{className:"cs-b-q",children:[h("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${w+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,A)=>{let y=ul.test(x),k=x.replace(ul,"");return h("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>m(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:k}),y?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let A=x.target.value;c(y=>({...y,[b.qid]:A})),m(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),h("div",{className:"cs-row",children:[a(U,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${le} is waiting for you`}),a(U,{onClick:o(()=>yn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(oS,"BuildQuestions");function vb({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>zs[i]);return h("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[h("div",{className:"cs-row",children:[a(j,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${le} needs your OK`:`${le} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?h("div",{className:"cs-row",children:[...s.map(i=>a(U,
{onClick:o(()=>{Cd(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:zs[i]},i)),a("span",{className:"cs-grow"}),a(U,{onClick:o(()=>yn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(oS,{item:t,stored:e})]})}o(vb,"BuildPromptCard");function Ab({chat:e,onStop:t}){let n=Zt(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(f=>f.state==="running")),i=s?[...s.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${le} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${le} is ${St(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${le} is writing`:e.activity==="compacting"?`${le} is tidying up the conversation`:e.activity==="prepa\
ring"?`${le} is getting the next step ready`:`${le} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${le} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:h("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:$s(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(U,{onClick:o(()=>yn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(U,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Ab,"BuildStatus");var sS=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function kb(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(sS)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(kb,"readingPlace");var fl=new Map;function Sb(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
fl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):fl.delete(e)}o(Sb,"keepPlace");function sp(e,t,n){let r=t.findIndex(s=>s.key===fl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(sp,"placeLimit");function Eb(e,t){let n=fl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Eb,"returnToPlace");function Kb(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Kb,"firstSend");function Nb(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Nb,"settleEntries");var iS={added:"+",changed:"~",removed:"−"};function Cb(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(jo(r)?r:Uo(t,r));return s?{path:s,version:n,kind:zn(s),step:e.text}:null}o(Cb,"changeImage");
function Bb(e,t){let n=Va(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Cb(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&$d.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(m=>m.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:dt(u),unlisted:!0,image:Cb({asset:u,text:dt(u)},t,c)}))],edited:l,primary:i}}o(Bb,"buildCardArt");function aS({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=lr(t?e:null,c),u=lr(e,d),m=Oe(Lt),[f,g]=B(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let w=u.asset.sprite?.name||u.asset.name,
x=o(async()=>{g("busy");try{let k=await Te(Du,{path:e,root:m,version:p.asset.versionId},2e4);if(!k?.ok)throw new Error(k?.error??"It could not be put back.");da(e,k.path),g("undone")}catch(k){g(null),
I.notify({kind:"error",message:`Could not undo ${w}: ${ue(k).message}`})}},"undo"),A=o((k,K,v)=>a("button",{"aria-label":b?`Look closer at ${K.toLowerCase()} version of ${w}`:`Look closer at ${w}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(N=>i?.({path:e,version:v?d:c,kind:zn(e),step:K},N.currentTarget),"onClick"),type:"button",children:a(hr,{loaded:k})}),"side"),y=b&&r&&f!=="kept";return h("d\
iv",{className:"cs-b-ba",children:[h("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.asset,b?"A\
fter":w,!0),b?null:a("span",{className:"cs-b-ba-cap",children:w}),y&&f!=="undone"?a(U,{disabled:f==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,y&&f!==
"undone"?a(U,{disabled:f==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),y&&f==="undone"?h("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${w}. Rebuild to see it in the game.`}),a(U,{onClick:o(()=>l?.(`I put back the earlier version of ${dt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(aS,"BeforeAfter");function Rb({change:e,onOpen:t}){return h("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:iS[e.kind]??"~"}),e.image?a(Qr,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Rb,"ChangeRow");function lS({change:e,onOpen:t}){let{state:n}=lr(e.image.path,
e.image.version);return n==="none"?null:a(Rb,{change:e,onOpen:t})}o(lS,"UnlistedRow");function cS({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?lS:
Rb,{change:n,onOpen:t},r))})}o(cS,"ChangeList");function Mb({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(j,{name:e,size:13})})}o(Mb,"Mark");function ip({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>h("li",{children:[a(Mb,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(ip,"Lines");function os({
heading:e,wide:t=!1,children:n}){return h("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(os,"Section");function Pb({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:m,onSend:f,playLabel:g}){let[b,w]=B(!1),x=s?.state==="failed",{changes:A,edited:y}=e,{tested:k,failed:K,untested:v}=Am(l),N=l?.notes??
[],P=l?.difficulty,M=i.unfinished,E=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?dt(t):"Done"),S=l?.summary,_=[...new Set([t,...y])].filter(Boolean),T=[[k.length,"check","ok","play-tested"],
[K.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[N.length,"warning","warn",N.length===1?"note":"notes"]].filter(([D])=>D),C=S||A.length||T.length||P||M||n,R=_.map(D=>a(aS,
{actions:d&&!u,alone:!s&&D===t,from:i.startedAt,onOpen:m,onSend:f,path:D,to:i.endedAt},D)),G=p&&!x;return h("div",{className:x?"cs-b-bc bad":G?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...G?R:[],h("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:G?E:void 0,children:E}),x?null:h("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?Oo(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,M?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...G?[]:R,T.length?a("ul",{className:"cs-b-bc-counts",
children:T.map(([D,q,W,V])=>h("li",{children:[a(Mb,{icon:q,tone:W}),a("b",{children:D}),a("span",{children:V})]},V))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>f?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${le} to fix it`})}):null,C?h("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>w(!b),"onClick"),type:"button",children:["Details",a(j,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?h("div",{className:"cs-b-bc-details",children:[S?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:S}):null,M?h("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[M.reason,M.notCurrent,...M.notVerified].
filter(Boolean).map((D,q)=>a("p",{children:D},q))]}):null,A.length?a(os,{heading:A.every(D=>D.kind==="added")?"Made":"Changed",wide:!0,children:a(cS,{changes:A,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,k.length?a(os,{heading:"Play-tested",wide:!0,children:a(ip,{icon:"check",lines:k,tone:"ok"})}):null,K.length?a(os,{heading:"Failed",wide:!0,children:a(ip,{icon:"close",
lines:K,tone:"bad"})}):null,v.length?a(os,{heading:"Not tested",children:a(ip,{icon:"circle-large",lines:v,one:!0})}):null,N.length?a(os,{heading:"You might notice",children:N.map((D,q)=>a("p",{children:D},
q))}):null,P?a(os,{heading:"Difficulty",children:a("p",{children:P})}):null]}):null]})}o(Pb,"BuildCard");function Tb({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>Mo(e,n),"onClick"),type:"button",children:n},n))})}o(Tb,"NextSteps");function _b({frames:e,onOpen:t}){let[n,r]=B(0),[s,i]=B(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=jt(c.path,c.version),p=l===e.length-1;return O(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),h("div",{className:"cs-b-replay",children:[a(Qr,{asset:c,onOpen:t,size:"lg"}),h("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?h("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),h("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(j,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(_b,"FrameReplay");function Ib({helper:e,now:t}){let n=$n(e,t),r=tg(e),s=[e.model?["Model",et(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",vr(n)]:null].filter(Boolean);return h("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Ib,"HelperCard");function ml({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=eg(e),time:c=null}){let[d,p]=B(!1),u=nl[e.status];return h("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[h("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(eo,{model:e.model,status:e.status}),h("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??vr($n(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
j,{name:"chevron-right",size:12})})]}),d&&s?a(Ib,{helper:e,now:t}):null]})}o(ml,"HelperRow");function dS({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?h("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(dS,"Summary");function Db({helpers:e,stored:t,picked:n=null}){
let[r,s]=B(!1),i=e.some(d=>d.status==="working"),l=Zt(i),c=e.map(d=>a(ml,{helper:d,now:l,onOpen:o(()=>ka(t,d),"onOpen"),selected:d===n},d.key));return h("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[h("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(eo,{model:d.model,status:d.status},d.key))}),h("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(dS,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:vr(ng(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(j,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Db,"HelperGroup");function Ob({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(ml,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>ka(n,e.helper):null,time:Oo(t),title:s})})}o(Ob,"HelperNotice");function Gb({helpers:e,stored:t}){let[n,r]=B(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await Na(t,s)}finally{r(!1)}},"stop");return h("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(U,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Gb,"HelperWaiting");var pS="800px 0px",Fb=new WeakMap;function uS(e,t){let n=e.closest(".cs-b-tx"),r=Fb.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:pS})},Fb.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(uS,"whenNear");function Lb(){let e=F(null),[t,n]=B(
typeof IntersectionObserver!="function");return O(()=>t||!e.current?void 0:uS(e.current,()=>n(!0)),[t]),[e,t]}o(Lb,"useNearView");var fS=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function jb(e){let[t,n]=B({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
fS()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(jb,"useFoldBody");var hl="cs-b-fold";function mS({text:e}){let t=F(null),[n,r]=B(!1),[s,i]=B(!1),l=F(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ce(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),ce(()=>_t(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(hl,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(mS,"Thought");function gl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:h("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(j,{name:t?"thinking":"comment",size:12})}),t?a(mS,{text:e.text.trim()}):
a($t,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(gl,"Said");function hS({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return h(
"div",{className:"cs-b-tool","data-state":"done",children:[h("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(j,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(ul,"")},r))}):null]})}o(hS,"Answered");function ro({at:e,since:t,children:n}){return h("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?$s(e-t):""}),n]})}o(ro,
"TraceRow");function gS({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Da,{asset:n})},`${n.path}\
#${n.version}`))})}o(gS,"AssetStack");function li({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=xo(),[u,m]=Qs(c&&`fold:${c}`,null),f=u?.live===
t?u.shown:t&&!d,g=jb(f&&e.entries.length>0),b=F(null),w=F(!1);ce(()=>{let E=b.current?.parentElement.nextElementSibling;!f&&w.current&&(w.current=!1,b.current.focus()),E&&(E.inert=!f)},[f]);let x=e.steps.
length,A=t?Date.now()-4e3:null,y=t?a("i",{className:"cs-b-spin"}):a(j,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),k=n&&r?Do(r-n):null,K=t?e.running?St(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(E=>E.type==="thought")?"Thought":"Activity",N=new Map;for(let E of e.assets){let S=N.get(E.version)??
[];S.push(E),N.set(E.version,S)}let P=Va(e,i),M=g.drawn?e.entries.map((E,S)=>E.type==="step"?a(ro,{at:E.tool.startedAt,since:n,children:a(Zr,{assets:N.get(E.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:E.tool})},E.tool.id??`step${S}`):a(ro,{at:E.item.at,since:n,children:E.type==="asked"?a(hS,{item:E.item}):a(gl,{item:E.item,onOpenAsset:l,root:i,thought:E.type==="thought"})},`${E.type}${S}`)):null;
return h("div",{className:`cs-b-wk${t?" live":""}`,"data-open":f?"true":"false",children:[h("div",{className:"cs-b-wk-row",children:[h("button",{"aria-expanded":f,title:f?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>m({live:t,shown:!f}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:y}),K?a("b",{children:K}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(Go,{since:n})}):k?a("span",{className:"cs-b-dur",children:k}):null,a(j,{name:f?"chevron-down":"chevron-right",size:12})]}),P.length&&!f?h("button",{"aria-la\
bel":`See the ${P.length===1?"picture":`${P.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(E=>l?.(P[0],E.currentTarget),"onClick"),type:"button",children:[a(gS,{assets:P}),a("\
span",{children:`${P.length} ${P.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":f?"true":"false",onBlur:o(()=>w.current=!1,
"onBlur"),onFocus:o(()=>w.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:M})})}):null]})}o(li,"Worked");function Ub({user:e,notice:t=null,stored:n}){return e.notice?a(Ob,{at:e.at,notice:t??e.notice,stored:n}):h("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(_a,{item:r},cr(r)))}):null,a("span",{children:e.text})]})}o(Ub,"UserMessage");function bS({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:m,onPlay:f,onClosePlayer:g,onFrame:b,onOpenAsset:w,onSend:x,isLast:A,helpers:y=null,pickedHelper:k=null}){let K=y?.helpers??[],v=zh(ni(e,d),y?.stepIds??
[]),N=K.filter(we=>we.status==="working"&&(we.waited||!t)),P=e.user,M=v.end,E=M?.at??null,S=t||e.items.length>0,_=P?.at??M?.startedAt??null,T=Oe(wr).quiet,C=t||!T&&v.entries.length>0,R=M?.status==="co\
mplete"&&l?.state==="failed"?"error":M?.status??null,G=v.report,D=!t&&(l||G),q=t?null:Bb(v,d),W=l?.state==="failed"?null:q?.primary,V=v.frames,$=V.at(-1)??null,se=[...v.assets];for(let we of[...V,...ei(
v.replies,d),...q?.changes.map(_e=>_e.image)??[]])we&&!se.some(_e=>_e.path===we.path&&_e.version===we.version)&&se.push(we);let Q=F(null);Q.current=se;let Y=ye((we,_e)=>{let We=Q.current,De=We.findIndex(
Qe=>Qe.path===we.path&&Qe.version===we.version);De===-1?w([...We,we],We.length,_e):w(We,De,_e)},[w]),ne=m&&!s,[ie,oe]=Lb(),Re=!t&&l?.state!=="failed"&&!W&&$?a(_b,{frames:V,onOpen:Y}):null,L=W?l?[]:[W]:
Re?V.map(we=>we.path):[],X=null,te=null;i&&c&&(s?te=D?a("span",{children:`Playable again when ${le} finishes`}):null:ne?X=a(rs,{build:l,ctx:p,game:c,note:v.note,onClose:g,onFrame:b,report:G,stored:u},
`player:${c.id}`):An(c)?X=a(no,{game:c,onPlay:f,state:"ready"}):X=a(no,{game:c,state:"unplayable"}));let Se=ne||D||W?null:X,he=D||W?a(Pb,{art:q,primary:W,replay:Re,play:ne?null:X,at:E,build:l,chatBusy:s,
isLast:A,line:!!l&&!i,onOpenAsset:Y,onSend:x,parts:{...v,startedAt:_??null,endedAt:M?.at??null},playLabel:te,report:G}):Re,Ie=v.outro.map((we,_e)=>a($t,{item:we,featuredPaths:L,onOpenAsset:Y,root:d},`\
o${_e}`)),qe=h("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ie,children:[P?a(Ub,{notice:y?.notice,stored:u,user:P}):null,...e.items.filter(we=>we.kind==="user"&&we.followup).
map((we,_e)=>a(Ub,{user:we},we.submission??`followup${_e}`)),S?h("div",{className:"cs-b-her",children:[P?.model&&r&&(P.model!==r.model||(P.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${et(
P.model).name}${P.effort?` · ${Ho(P.effort)}`:""}`}):null,...v.intro.map((we,_e)=>a($t,{item:we,featuredPaths:L,onOpenAsset:Y,root:d},`i${_e}`)),C?a(li,{endedAt:M?.at??null,folded:T,foldKey:u&&`${u}:${e.
key}`,live:t,onOpenAsset:Y,parts:v,root:d,startedAt:_??n??(t?Date.now():null),status:R},"worked"):null,K.length?a(Db,{helpers:K,picked:k,stored:u},"helpers"):null,N.length?a(Gb,{helpers:N,stored:u},"w\
aiting"):null,...Ie,he,ne?X:null,Se&&v.note?h("div",{className:"cs-b-bc",children:[Se,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):Se,...v.errors.map(
(we,_e)=>h("div",{className:"cs-b-card bad",children:[h("div",{className:"cs-row",children:[a(j,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:we.
text}),A&&!s&&we.resend?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>x(we.resend.text,we.resend.shown,we.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):
null]},`e${_e}`)),v.buildFailed&&!t&&!D?h("div",{className:"cs-b-card bad",children:[h("div",{className:"cs-row",children:[a(j,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"\
cs-small",children:v.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`\
Ask ${le} to fix it`})}):null]}):null,M?.status==="interrupted"&&A&&!s?h("div",{className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still pl\
ays."}),a(U,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,A&&!s&&!t?a(Tb,{stored:u,suggestions:G?.suggestions}):null]}):null]});
return a(cd.Provider,{value:!oe,children:qe})}o(bS,"TurnView");var xS=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),zb=rr(bS,(e,t)=>xS(e.turn.items,t.turn.items)&&e.turn.user===t.
turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===
t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===
t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var ss=40,Wb=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function $b({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:m}){
let f=Oe(wr),g=t?.items??[],b=ae(()=>Wn(g),[g]),w=F(new Map),x=ae(()=>{let L=new Map;for(let X of Qa(b)){let te=JSON.stringify(X),Se=w.current.get(X.key),he=Se&&Se.sig===te?Se.build:X;w.current.set(X.
key,{sig:te,build:he}),L.set(X.index,he)}return L},[b]),A=F(new Map),y=ae(()=>{let L=new Map;for(let[X,te]of Xa(b,t?.helpers)){let Se=JSON.stringify(te),he=A.current.get(X);A.current.set(X,he&&he.sig===
Se?he:{sig:Se,bundle:te}),L.set(X,A.current.get(X).bundle)}return L},[b,t?.helpers]),k=Z(Po),K=ae(()=>k?.stored===n?Za(y,k):null,[y,k,n]),v=Oe(Lt),N=F(null),P=F(!0),[M,E]=B(!1),[S,_]=B(()=>sp(n,b,ss)??
ss),T=F(!1),C=!!t?.busy;ce(()=>{let L=sp(n,b,ss);T.current=L!==null,P.current=L===null,_(L??ss),E(L!==null)},[n]),ce(()=>{Kb(g)||Nb(N.current)},[n,S]);let R=F(null);ce(()=>{let L=N.current;L&&(T.current?
(T.current=!1,Eb(n,L),D()):R.current!=null?(L.scrollTop=L.scrollHeight-R.current,R.current=null):P.current?L.scrollTop=L.scrollHeight:E(!0))},[g,t?.queued,S]);let G=F(null),D=o(()=>{G.current=kb(N.current)},
"noteReading");O(()=>{let L=N.current,X=L?.firstElementChild;if(!X||typeof ResizeObserver!="function")return;let te=new ResizeObserver(()=>{let he=G.current;R.current==null&&(P.current?L.scrollTop=L.scrollHeight:
he?.node.isConnected&&(L.scrollTop+=he.node.getBoundingClientRect().top-L.getBoundingClientRect().top-he.offset,P.current=!!he.closing&&Wb(L),E(Ie=>Ie&&!P.current)))}),Se=o(he=>{P.current=!1,G.current=
{...he.detail,node:he.target,offset:he.target.getBoundingClientRect().top-L.getBoundingClientRect().top}},"hold");return te.observe(X),L.addEventListener(hl,Se),()=>{te.disconnect(),L.removeEventListener(
hl,Se)}},[n]);let q=o(()=>{let L=N.current;L&&(P.current=Wb(L),D(),Sb(n,L,P.current),P.current&&M&&E(!1))},"onScroll"),W=o(()=>{let L=N.current;P.current=!0,E(!1),L?.scrollTo?.({behavior:"smooth",top:L.
scrollHeight})},"jump"),[V,$]=B(null);O(()=>{if(!u)return;let L=b.findIndex(te=>te.key===u.key);if(L===-1)return;if(L<b.length-S){_(b.length-L);return}let X=N.current?.querySelector?.(`[data-turn="${u.
key}"]`);X&&(m(null),P.current=!1,X.scrollIntoView?.({block:"start"}),D(),$({node:X}))},[u,S,b,m]),O(()=>{if(!V)return;let{node:L}=V;L.setAttribute("data-flash","true");let X=setTimeout(()=>L.removeAttribute(
"data-flash"),1600);return()=>{clearTimeout(X),L.removeAttribute("data-flash")}},[V]);let se=Oe(Yo),Q=ye((L,X,te)=>se({assets:L,index:X,opener:te}),[se]),Y=ae(()=>{for(let L=b.length-1;L>=0;L-=1)if(Gh(
b[L]))return L;return-1},[b]),ne=Math.max(0,b.length-S),ie=b.length-1,oe=ae(()=>{let L=[],X=null;return b.forEach((te,Se)=>{L[Se]=X,te.user?.model&&(X={model:te.user.model,effort:te.user.effort??""})}),
L},[b]),Re=el(t);return a(ri.Provider,{value:Re,children:h("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:N,children:h("div",{className:"cs-b-col",children:[ne>0?
a("div",{className:"cs-b-earlier",children:a(U,{onClick:o(()=>{let L=N.current;R.current=L?L.scrollHeight-L.scrollTop:null,_(X=>X+ss)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(ne,
ss)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ne).map((L,X)=>{let te=ne+X;return a(zb,{build:x.get(te)??null,chatBusy:C,ctx:e,game:te===Y?r:null,isLast:te===ie,helpers:y.get(L.key)??
null,pickedHelper:y.get(L.key)?.helpers.includes(K)?K:null,latestBuild:te===Y,live:C&&te===ie,turnStartedAt:C&&te===ie?t?.turnStartedAt??null:null,previousModel:oe[te]??null,onClosePlayer:l,onFrame:c,
onOpenAsset:Q,onPlay:i,onSend:d,playerOpen:te===Y&&s,root:v,stored:n,turn:L},L.key)}),...Ed(t).map((L,X)=>h("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.
length?"Waiting · sent when you continue":`Queued · ${le} reads this when it finishes`}),a("span",{children:L.text})]},`q${X}`)),t?.lost?.length&&!C?a(yS,{chat:t,stored:n},"lost"):null,Y===-1&&(s||An(
r))&&b.length&&!C?a("div",{className:"cs-b-her",children:s?a(rs,{ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(no,{game:r,onPlay:i,state:"ready"})}):null,f.tail]})}),M?h("bu\
tton",{className:"cs-b-jump",onClick:W,type:"button",children:[a(j,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o($b,"Transcript");function yS({chat:e,stored:t}){let n=Ed(e).length,r=pa();return h(
"div",{className:"cs-b-card warn",children:[h("div",{className:"cs-row",children:[a(j,{name:"debug-pause",size:14}),a("b",{children:`${le} stopped partway through`})]}),a("p",{className:"cs-small",children:`\
Hermes restarted while ${le} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to ha\
ve ${le} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(U,{disabled:!!(e.resuming||r),onClick:o(()=>{Ym(t)},
"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(yS,"LostTurnCard");function qb({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,c=Z(t),d=ye(k=>t.set(k?l:null),[t,l]),{openFor:p,since:u,capture:m}=Z(e),f=Z(u),g=Z(Ko),b=g[l],w=b?.fromHistory?b:null;O(()=>{m()},[m,w]),
O(()=>{if(!l||s?.busy||s?.opening)return;let k=e.get(),K=b&&b.seq>(k.seen[l]?.seq??0),v=k.startedChat&&[b?.sessionId,b?.conversationId].some(P=>P===k.startedChat||Ut.get(P)===k.startedChat),N=Number.isFinite(
b?.t)?typeof f=="number"&&b.t>f:!w&&f!==void 0;k.since===u&&K&&(v||N)&&e.set({...k,openFor:l,seen:g})},[e,l,g,b,w,u,f,s?.busy,s?.opening]);let x=f!==void 0,A=i&&!s?.busy&&!s?.opening&&!s?.missing&&!s?.
failure;return{playerOpen:!!(x&&A&&l&&p===l&&An(r,c===l)),onFrame:d,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.set({...e.get(),openFor:null,seen:Ko.get()})),"o\
nClosePlayer")}}o(qb,"useInlinePlayer");function Hb(e,t,n){let[r]=B(()=>t!==null?t:je(e,"buildSelected","new")||"new"),s=t??r;return O(()=>{if(t===null){n(s);return}ke(e,"buildSelected",t)},[e,n,s,t]),s}o(Hb,"useBuildSelection");function Yb({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:m}){let f=Z(Ke),g=Z(ur),[b,w]=B({bound:{},
released:{}}),x=Hb(n,u,c),A=ae(()=>r.map(ee=>{let ge=ee.session&&b.released[ee.id]!==ee.session.storedId?ee.session:null,de=b.bound[ee.id],pe=ge?.storedId,re=(!pe||pe===de?.replaces?de?.stored:null)??
pe??null;return{...ee,session:ge,title:ee.displayTitle||ee.title,buildSession:re}}),[r,b.bound,b.released]),y=ae(()=>[...Array.isArray(d)?d:[],...i.filter(ee=>!(d??[]).some(ge=>ge.storedId===ee.storedId))].
filter(ee=>!A.some(ge=>ge.buildSession===ee.storedId)),[d,i,A]),k=x.startsWith("pending:")?x.slice(8):null,K=k?A.find(ee=>ee.buildSession===k):null;O(()=>{K&&c(K.id)},[K?.id]),O(()=>{y.some(ee=>f[ee.storedId]?.
busy===!1)&&l()},[y.map(ee=>f[ee.storedId]?.busy).join(",")]);let v=K??A.find(ee=>ee.id===x)??null,N=y.find(ee=>ee.storedId===k)??null,P=x!=="new"&&!v&&!N,M=s&&P&&!k&&m.includes(x),E=s&&P&&(k?!f[k]?.busy:
!M),S=P&&(!s||!k),_=o(ee=>{e&&p.choose(ee===x?null:()=>c(ee))},"select");O(()=>{E&&_("new")},[E,x]),O(()=>(va.set(v?.id??null),()=>va.set(null)),[v?.id]);let T=!!(v?.session&&v.session.thisProfile===!1),
C=T?null:v?.buildSession??N?.storedId??null,R=C?f[C]:null,[G,D]=B({}),q=v&&C&&G[v.id]===C?C:null,W=!!(v&&!T&&(!C||q));O(()=>{D(ee=>{let ge=Object.entries(ee).filter(([de,pe])=>A.some(re=>re.id===de&&re.
buildSession===pe));return ge.length===Object.keys(ee).length?ee:Object.fromEntries(ge)})},[A]);let[V,$,se]=Fd(n,x==="new"||W),Q=g.has(v?.id),Y=!!(R?.opening||C&&!W&&!R?.runtime&&!R?.failure&&!R?.missing&&
!R?.deleted);O(()=>{C&&R?.runtime&&Um(C,R.runtime)},[C]),O(()=>{!C||R?.runtime||R?.opening||R?.failure||R?.deleted||(v?.session?.storedId===C&&v.session.exists===!1?Ne(C,ee=>ee.missing?ee:{...ee,missing:!0}):
Ma(C,v?.id))},[C,R?.runtime]),O(()=>{C&&R&&!R.busy&&(R.lastCompleteAt??0)>(R.seenAt??0)&&Ne(C,ee=>({...ee,seenAt:Date.now()}))},[C,R?.lastCompleteAt,R?.busy]);let ne=qb(p,v,R,!S&&!T),ie=o(()=>At()?(I.
notify({kind:"warning",message:Vt}),!0):!1,"refuseWhileUpdating"),oe=o(async({idea:ee,name:ge,plan:de})=>{if(ie())return!1;let pe=null;try{pe=await Kd(ge.trim()||"New game",V);let re=await vn({action:"\
start",stored:pe,name:ge.trim()||null,plan:de}),xt=await Jc(pe,re?.pending?.createdAt);if(!await Yr(pe,ee.trim(),ee.trim(),[],{mustLand:!0}))return vn({action:"cancel",stored:pe}).catch(()=>{}),At()||
I.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Ot={storedId:pe,name:ge.trim()||null,createdAt:Date.now()/1e3};return t(it=>[...it,Ot]),
p.accept(xt,()=>c(`pending:${pe}`)),l(),!0}catch(re){return I.notify({kind:"error",message:`Could not start the conversation: ${ue(re).message}`}),pe&&vn({action:"cancel",stored:pe}).catch(()=>{}),!1}},
"startGame"),Re=o(async ee=>{try{await vn({action:"cancel",stored:ee.storedId})}catch(ge){I.notify({kind:"error",message:`Could not discard it: ${ue(ge).message}`});return}t(ge=>ge.filter(de=>de.storedId!==
ee.storedId)),_("new"),l()},"discard"),L=W?null:C,X=L?R:null,te=X?.unsettled?null:X?.items??null,Se=b.bound[v?.id],he=Se&&Se.stored===C?Se.replaces??v.id:C??v?.id??"",Ie=F(null);(!X?.busy||Ie.current===
null)&&(Ie.current=te);let qe=ae(()=>Qa(Wn(Ie.current??[])),[Ie.current]),we=o(async(ee,ge=[],de=ee,pe)=>{if(ie())return!1;let re=p.state.get().capture();if(!W)return re&&await re,C?Yr(C,ee,de,ge,pe):
!1;let{id:xt,title:Ot}=v;if(ur.get().has(xt))return!1;ur.set(new Set([...ur.get(),xt]));try{let it=await Kd(Ot,V);return ie()?!1:(await Promise.all([vn({action:"bind",game:xt,stored:it,...q?{replace:q}:
{}}),re]),w(Ge=>({...Ge,bound:{...Ge.bound,[xt]:{stored:it,replaces:C}}})),l(),await Yr(it,ee,de,ge,pe))}catch(it){return I.notify({kind:"error",message:`Could not start the conversation: ${ue(it).message}`}),
!1}finally{ur.set(new Set([...ur.get()].filter(it=>it!==xt)))}},"send"),_e=o(()=>{v&&C&&R?.missing&&!ur.get().has(v.id)&&D(ee=>({...ee,[v.id]:C}))},"startOver"),We=o(async ee=>{let ge=ee?.buildSession;
if(ge){try{await vn({action:"unbind",game:ee.id,stored:ge})}catch(de){I.notify({kind:"error",message:`Could not stop editing ${ee.title}: ${ue(de).message}`});return}$e("session.set_hidden",{session_id:ge,
hidden:!1}).catch(de=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ue(de).message)),w(de=>{let pe={...de.bound};return delete pe[ee.id],{...de,bound:pe,released:{...de.
released,[ee.id]:ge}}}),x===ee.id&&_("new"),l()}},"stopEditing"),De=F({key:"",value:{}}),Qe=ae(()=>{let ee={};for(let[de,pe]of Object.entries(f))ee[de]={busy:!!pe?.busy,waiting:!!pe?.items?.some(re=>(re.
kind==="clarify"||re.kind==="approval")&&!re.answered),unread:de!==C&&(pe?.lastCompleteAt??0)>(pe?.seenAt??0)};let ge=JSON.stringify(ee);return ge!==De.current.key&&(De.current={key:ge,value:ee}),De.current.
value},[f,C]),rt=v?.title??N?.name??(S?"Build":"New game"),Be=ae(()=>oh(A,y,Qe,x),[A,y,Qe,x]),ot=ae(()=>A.filter(ee=>!ee.buildSession&&ee.id!==x),[A,x]);return O(()=>{if(!e)return;let ee=o(ge=>{if(!(ge.
ctrlKey||ge.metaKey)||ge.altKey||ge.shiftKey||!/^[1-9]$/.test(ge.key))return;let de=Be[Number(ge.key)-1];de&&(ge.preventDefault(),_(de.key))},"onKey");return window.addEventListener("keydown",ee),()=>window.
removeEventListener("keydown",ee)},[Be,e]),{builds:qe,composerKey:he,discard:Re,draftOptions:se,draftPick:V,elsewhere:T,entries:Be,fresh:W,game:v,inlinePlayer:ne,library:ot,opening:Y,pendingItem:N,refuseWhileUpdating:ie,
select:_,selected:x,send:we,setDraftPick:$,shownChat:X,shownStored:L,startGame:oe,startingGame:Q,startOver:_e,stopEditing:We,stored:C,title:rt,unreadable:M,waitingForSelection:S}}o(Yb,"useBuildConvers\
ation");function Qb(e,t){let n=Oe(Lt),[r,s]=B(null);return O(()=>{if(!e){s(null);return}let i=!0;return Te(Iu,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(Qb,"useAssetInfo");function Vb(e,t){let n=Oe(Lt),r=ud(),[s,i]=B({}),l=e.join(`
`);return O(()=>{let c=!0;i({});let d=e.map(p=>pd(p,t,n,({asset:u})=>{if(!u)return;let m=document.createElement("img");m.onload=()=>c&&i(f=>({...f,[p]:m})),m.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Vb,"useImages");function Jb({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Vb(s,`scene:${r}`),l=F(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ce(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let m=e.background?
i[e.background]:null;m&&u.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let f of e.actors??[]){let g=i[f.sprite];if(!g)continue;let b=(Number(f.x)||0)*8-Id(f.canvasWidth),w=((Number(f.y)||0)+
1)*8-f.canvasHeight;jn(u,mr(g,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:b*t,scale:t,top:w*t,width:f.canvasWidth}),n&&f.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,w*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(Jb,"SceneCanvas");function Xb({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return h("div",{className:"cs-v-ingame",children:[h("figure",{children:[h("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),h("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),h("figure",{children:[
h("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),h("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),h("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(Xb,"CoverInGame");function Zb({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>h("span",{children:[a("kbd",{children:t}),n]},t))})}o(Zb,"HintBar");function ap({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=B(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return h("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(ap,"NoteBar");function bl({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=F(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return ce(()=>{let u=c.current,m=u?.getContext?.("2d");if(!m||!e)return;
u.width=d*s,u.height=p*s,m.imageSmoothingEnabled=!1,m.clearRect(0,0,u.width,u.height);let f=mr(e,i);l&&(m.globalAlpha=.28,jn(m,f,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),m.globalAlpha=1),jn(m,
f,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(bl,"SpriteFrameCanvas");function lp(){let e=F(null),[t,n]=B(typeof IntersectionObserver!="function");return O(()=>{let r=e.current;if(!r||typeof IntersectionObserver!="function")return;let s=new IntersectionObserver(([i])=>n(
i.isIntersecting),{root:r.parentElement,rootMargin:"120px"});return s.observe(r),()=>s.disconnect()},[]),[e,t]}o(lp,"useInList");function wS({piece:e}){let{asset:t}=jt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??dt(e.path)})}o(wS,"PieceName");function cp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Da,{asset:e}):null})}o(cp,"PieceThumb");function vS({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=lp();return O(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),h("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(j,{name:r?"chevron-down":"chevron-right",size:12}):null,a(cp,{near:l||
t,piece:e}),l||t?a(wS,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??dt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(vS,"P\
ieceRow");function AS({sprite:e,state:t,position:n}){let r=rl(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return h("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(bl,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(AS,"StateRow");function ex({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
vS,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,m)=>a(AS,{position:m,sprite:r,state:u},`${c.key}:${m}`)):[]]})])})}o(ex,"PieceList");var en={width:160,height:144};function tx({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=F(null),{asset:d}=jt(e.path,e.version),p=Vs(d?.dataUrl,d),{canvasWidth:u,canvasHeight:m}=t;
return ce(()=>{let f=c.current,g=f?.getContext?.("2d");if(g&&(f.width=en.width*l,f.height=en.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,f.width,f.height),p&&g.drawImage(p,0,0,en.width,en.height,
0,0,en.width*l,en.height*l),n&&i)){let b=Math.floor((en.width-u)/2),w=Math.floor((en.height-m)/2);jn(g,mr(n,r),i,{flip:s?.flip,height:m,left:b*l,scale:l,top:w*l,width:u})}},[p,n,i,s,l,r?.join(","),u,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(tx,"OnBackground");function kS({background:e,on:t,onPick:n}){let[r,s]=lp();return h("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(cp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(kS,"BackgroundChoice");function nx({backgrounds:e,picked:t,
onPick:n}){return h("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(kS,{background:r,on:r===t,onPick:n},r.key))]})}o(nx,"BackgroundStrip");var SS=[["½×",.5],["1×",1],["2×",2]];function ES({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:h("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(ES,"Scrubber");function rx({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return h("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(j,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(j,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(j,{name:"debug-step-over",size:14})}),a(ES,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:SS.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(rx,"PlaybackBar");var KS={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function ox(e,t){let n=F(e);n.current=e,O(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=KS[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(ox,"usePopupKeys");var sx=[1,2,3,4,6,8,12,16],ci=o(e=>sx.find(t=>t>e)??16,"zoomIn"),di=o(e=>[...sx].reverse().find(t=>t<e)??1,"zoomOut");function ix(e){let[t,n]=B({width:0,height:0});return ce(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),_t(s,r)},[]),t}o(ix,"useBoxSize");function ax(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(ax,"fitScale");function lx({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(uh,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(lx,"ImageStage");function NS({scale:e,setZoom:t}){return h("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(di(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(ci(e)),"onClick"),type:"button",children:"+"})]})}o(NS,"ZoomControl");function cx({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=F(null);return O(
()=>{let u=l.current;if(!u||!d)return;let m=o(f=>{f.preventDefault(),i(f.deltaY<0?ci(s):di(s))},"onWheel");return u.addEventListener("wheel",m,{passive:!1}),()=>u.removeEventListener("wheel",m)},[d,s]),
h("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let m=l.current;u.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:m.scrollLeft,top:m.scrollTop},m.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let m=l.current;p.current&&m&&(m.scrollLeft=p.current.left-
(u.clientX-p.current.x),m.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(j,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(j,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(NS,{scale:s,setZoom:i}):null,c?h("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${le} is working on it`})]}):null]})}o(cx,"StageViewport");function dx(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(dx,"isCurr\
ent");var kn="On a background";function xl({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(xl,"Segment");function px({assets:e,index:t,opener:n,chat:r,game:s,notes:i,onNotes:l,onSend:c,onClose:d}){let p=Wo(s?.id,s?.
sourceDigest),u=r?.lastAssetChange,[m,f]=B(()=>({last:u,paths:new Set}));u&&m.last!==u&&f({last:u,paths:new Set(m.paths).add(u.path)});let g=ae(()=>mg(e,e[t],p,m.paths),[e,t,p,m.paths]),b=g.flatMap(([
,be])=>be),[w,x]=B(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version})),A=b.find(be=>be.key===w.key)??b.find(be=>be.path===w.path)??null,y=w.path,{state:k,asset:K}=jt(y,m.paths.has(y)?
null:w.version),v=Vs(K?.dataUrl,K),N=r?.lastCompleteAt??0,P=Qb(y,N),M=P?.kind??(K?.sprite?"sprite":K?.kind)??"image",E=M==="sprite"?P?.sprite??null:null,S=ae(()=>hg(dh(E)),[E]),_=P?.scenes??[],T=b.filter(
be=>be.kind==="background"),C=M==="sprite"?["Alone",...E&&T.length?[kn]:[],..._.length?["In game"]:[]]:M==="cover"?["Image","In game"]:M==="background"?["Image",..._.length?["In game"]:[]]:[],[R,G]=B(
null),D=C.includes(R)?R:C[0]??"Image",[q,W]=B(null),[V,$]=B(null),[se,Q]=B(0),[Y,ne]=B(!0),[ie,oe]=B(1),[Re,L]=B("fit"),[X,te]=B(null),[Se,he]=B(0),Ie=F(null),qe=F(null),we=F(null),_e=ix(we),We=S[q]??
S[bg(S)]??null,De=gg(We),Qe=De.includes(V)?V:De[0]??"",rt=rl(We,Qe),Be=rt?.frames??[],ot=Be.length?se%Be.length:0,ee=(D==="Alone"||D===kn)&&Be.length>1,ge=D==="Alone"&&Be.length>1,de=P?.palette?.colors??
null,pe=T.find(be=>be.key===X)??T[0]??null,re=_[Se]??_[0]??null,xt=r?.assetChange?.path===y,Ot=!!l,Ge=dx(K,P)&&(Ot||!!(c&&Bd(r))),Ht=A?.name??K?.name??dt(y),Yt=E?.name||Ht,Lr=M==="sprite"?[Yt,S.length>
1?We?.name:""].filter(Boolean).join(" "):Ht;O(()=>{G(null),L("fit"),Q(0),W(null),he(0),ne(!0)},[y,w.version]),O(()=>Q(0),[q,Qe]),O(()=>{if(!ee||!Y)return;let be=setInterval(()=>Q(ks=>(ks+1)%Be.length),
Ia(E?.animSpeed)/ie);return()=>clearInterval(be)},[ee,Y,Be.length,E?.animSpeed,ie]),ce(()=>{let be=n??document.activeElement,ks=Ie.current;return ks?.focus({preventScroll:!0}),()=>{let Ss=document.activeElement;
be?.isConnected&&(ks?.contains(Ss)||Ss===document.body)&&be.focus({preventScroll:!0})}},[n]);let tr=[v?.naturalWidth??0,v?.naturalHeight??0,48];D===kn?tr=[en.width,en.height,48]:D==="In game"&&re?tr=[
(Number(re.width)||20)*8,(Number(re.height)||18)*8,48]:rt&&(tr=[E.canvasWidth,E.canvasHeight,140]);let cn=Re==="fit"?ax(_e,...tr):Re,Ee=D!=="In game"||M!=="cover",Xe=o(be=>{G(be),L("fit")},"showView"),
vs=o(be=>x({key:be.key,path:be.path,version:be.version}),"pick"),Cn=o(be=>vs(b[(b.indexOf(A)+be+b.length)%b.length]),"stepPiece"),Au=o(be=>{ne(!1),Q((ot+be+Be.length)%Be.length)},"stepFrame"),As=b.length>
1&&A;ox({background:C.includes(kn)?()=>Xe(D===kn?"Alone":kn):null,close:d,note:Ge?()=>qe.current?.focus():null,piece:As?Cn:null,play:ee?()=>ne(be=>!be):null,side:ge?Au:As?Cn:null,zoom:Ee?be=>L(be>0?ci(
cn):di(cn)):null},qe);let nr;k==="loading"||!v&&k!=="none"?nr=a("span",{className:"cs-b-th lg loading"}):v?D===kn?nr=a(tx,{animation:rt,background:pe,colors:de,image:v,scale:cn,sprite:E,tiles:Be[ot]}):
D==="In game"&&M==="cover"?nr=a(Xb,{game:s,image:v}):D==="In game"&&re?nr=a(Jb,{highlight:E?.id??null,refresh:N,scale:cn,scene:re}):rt?nr=a(bl,{colors:de,flip:rt.flip,image:v,scale:cn,sprite:E,tiles:Be[ot]}):
nr=a(lx,{image:v,scale:cn}):nr=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Fi=null;D==="In game"&&M!=="cover"&&_.length>1?Fi=a(xl,{labels:_.map(be=>be.name),onPick:he,
value:_.indexOf(re)}):D!=="In game"&&De.length>1&&(Fi=a(xl,{labels:De,onPick:o(be=>$(De[be]),"onPick"),value:De.indexOf(Qe)}));let ku=D!=="In game"&&S.length>1?a(xl,{className:"cs-v-states",labels:S.map(
be=>be.name||Yt),onPick:W,value:S.indexOf(We)}):null,o1=o(be=>{let{[y]:ks,...Ss}=i;return l(be?{...Ss,[y]:{name:Ht,text:be}}:Ss),!1},"saveNote");return a("div",{className:"cs-b-dim",onClick:d,children:h(
"div",{"aria-label":Lr,"aria-modal":"true",className:"cs-v",onClick:o(be=>be.stopPropagation(),"onClick"),ref:Ie,role:"dialog",tabIndex:-1,children:[h("div",{className:"cs-v-top",children:[a("span",{className:"\
cs-v-crumb",children:M==="sprite"?`Sprites / ${Yt}`:xg(M)??Oa[M]??"Image"}),a("h2",{className:"cs-v-name",title:y,children:Lr}),a("span",{className:"cs-grow"}),a("button",{"aria-label":"Close",className:"\
cs-b-x",onClick:d,type:"button",children:a(j,{name:"close",size:16})})]}),h("div",{className:"cs-v-cols",children:[a(ex,{notes:i,onPick:vs,sections:g,selected:A,sprite:E&&S.length?{colors:de,direction:Qe,
image:v,info:E,onState:W,stateIndex:S.indexOf(We),states:S}:null}),h("div",{className:"cs-v-main",children:[C.length>1||Fi||ku?h("div",{className:"cs-v-views",children:[C.length>1?a(xl,{labels:C,onPick:o(
be=>Xe(C[be]),"onPick"),value:C.indexOf(D)}):null,ku,a("span",{className:"cs-grow"}),Fi]}):null,a(cx,{dark:D===kn,frameTag:ge?`Frame ${ot+1} / ${Be.length}`:null,onStep:As?Cn:null,scale:cn,setZoom:L,stageRef:we,
working:xt,zoomable:Ee,children:nr}),D===kn?a(nx,{backgrounds:T,onPick:o(be=>te(be.key),"onPick"),picked:pe}):null,ge?a(rx,{frame:ot,frames:Be.length,onFrame:o(be=>{ne(!1),Q(be)},"onFrame"),onPlaying:ne,
onSpeed:oe,onStep:Au,playing:Y,speed:ie}):null,Ot?a(ap,{action:"Save note",disabled:!Ge,initial:i[y]?.text??"",inputRef:qe,onSubmit:o1,placeholder:"Note on this piece"},y):a(ap,{action:"Send",disabled:!Ge,
inputRef:qe,onSubmit:o(be=>!!be&&c(be,be,[{path:y,name:K?.name??dt(y)}]),"onSubmit"),placeholder:"Ask for a change"},y),a(Zb,{hints:[As?["↑ ↓","Pieces"]:null,ge?["← →","Frames"]:As?["← →",
"Pieces"]:null,ee?["Space","Play"]:null,Ee?["+ −","Zoom"]:null,C.includes(kn)?["B","Background"]:null,Ge?["N",Ot?"Note":"Change"]:null,["Esc","Close"]].filter(Boolean)})]})]})]})})}o(px,"AssetPopup");function ux({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:m,hardwareOn:f=!1,backendReady:g=!0,
updating:b=!1}){let w=Z(Po),[x,A]=Vh(e),[y,k]=B(null),[K,v]=B(null),N=Yb({backendReady:g,changePending:l,ctx:e,games:t,loaded:c,localPending:i,onLibraryChanged:u,onSelect:r,pendingGames:s,playerVisit:m,
selection:n,unavailable:p}),{builds:P,composerKey:M,discard:E,draftOptions:S,draftPick:_,elsewhere:T,entries:C,fresh:R,game:G,inlinePlayer:{onClosePlayer:D,onFrame:q,onPlay:W,playerOpen:V},library:$,opening:se,
pendingItem:Q,refuseWhileUpdating:Y,select:ne,selected:ie,send:oe,setDraftPick:Re,shownChat:L,shownStored:X,startGame:te,startingGame:Se,startOver:he,stopEditing:Ie,stored:qe,title:we,unreadable:_e,waitingForSelection:We}=N,
[De,Qe]=B(null);O(()=>Qe(null),[X,G?.id]);let rt=a(sh,{entries:C,library:$,onRequestSeen:o(()=>v(null),"onRequestSeen"),request:K,onDiscard:o(Ge=>E(Ge),"onDiscard"),onOpenChat:yn,onSelect:ne,onStop:Ie,
selected:ie,title:we}),Be=Fg({chat:L,ctx:e,game:G,hardwareOn:f,onLibraryChanged:u,onPlay:W,pending:Q,playing:V,send:o(Ge=>oe(Ge),"send")}),ot=ie==="new"?a("header",{className:"cs-b-head",children:rt}):
h("header",{className:"cs-b-head",children:[rt,Be?Be.track:a(Xm,{builds:P,chat:L,game:G}),Be?null:a("span",{className:"cs-grow"}),G&&!T?a(Zm,{builds:P,busy:!!(L?.busy||L?.opening||L?.missing||L?.failure||
Se||b),game:G,stored:X,onRestore:o((Ge,Ht,Yt)=>!Y()&&Vm(G.id,Ge,Ht,Yt,(Lr,tr)=>oe(Lr,[],tr,{mustLand:!0}),u),"onRestore"),onShow:o(Ge=>k({key:Ge,stored:X}),"onShow")},G.id):null,Q&&!L?.busy?a(U,{onClick:o(
()=>{E(Q)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),ee=L?.runtime&&L.busy?L.items?.find(Ge=>(Ge.kind==="clarify"||Ge.kind==="approval")&&!Ge.answered):null,ge=a("div",{className:"\
cs-b-hello",children:h("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:se?"Opening the conversation…":`Tell ${le} what to make or change in ${we}.`}),se?a("div",{className:"\
cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),de=d||(_e?"Could not read the selected game.":null),pe=de?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:de},
"library-error"):null,re;We?re=de?null:a("div",{className:"cs-b-empty",children:a(Fe,{quiet:!0,children:"Reading your games…"})}):T?re=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-s\
mall",children:`This game’s conversation is in the ${G.session.profileName?`“${G.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):L?.missing?
re=h("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),G?a(U,{disabled:Se,onClick:he,size:"s\
m",children:"Start a new conversation"}):null]}):L?.failure?re=h("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${L.failure}`}),a(U,{onClick:o(
()=>{Ws(X)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!L?.items?.length||L.unsettled)&&!L?.busy?re=a("div",{className:"cs-b-tx",children:h("div",{className:"cs-b-col",children:[
ge,(V||An(G))&&!se?a("div",{className:"cs-b-her",children:V?a(rs,{ctx:e,game:G,note:null,onClose:D,onFrame:q,stored:X},`player:${G.id}`):a(no,{game:G,onPlay:W,state:"ready"})}):null]})}):re=a($b,{chat:L,
ctx:e,empty:ge,game:G,onClosePlayer:D,onFrame:q,onPlay:W,onSend:o((Ge,Ht,Yt)=>{oe(Ge,Yt??[],Ht??Ge)},"onSend"),focusTurn:y?.stored===X?y:null,onFocusHandled:k,playerOpen:V,stored:X},X??"none");let xt=!We&&
a(hh,{busy:!!L?.busy,game:G,fresh:R,disabled:!!(!g||b||Se||T||L?.opening||L?.missing||L?.failure||!R&&!L?.runtime),onSend:oe,onStop:o(()=>{Nd(X)},"onStop"),picker:T||L?.missing?null:R?a(jd,{ctx:e,disabled:Se||
b,onPick:Re,options:S,pick:_}):X?a(Nh,{chat:L,ctx:e,disabled:!L?.runtime,stored:X}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":Se?"Starting the conversation…":L?.busy?
`Reply to ${le}…`:Be?.placeholder??`Tell ${le} what to change in ${we}…`,status:L?a(Ab,{chat:{...L,stored:X},onStop:o(()=>{Nd(X)},"onStop")}):null,ask:ee&&X?a(vb,{item:ee,stored:X},ee.requestId??"\
prompt"):Be?.ask??null,review:Be?.review??null,stored:X,draftKey:qe??G?.id??null},`composer:${M}`),Ot=ie==="new"?h("div",{className:"cs-b-chat cs-b-attract",children:[a(Co,{id:"platformer"},"level"),ot,
pe,a(fg,{onStart:te,updating:b,picker:a(jd,{ctx:e,onPick:Re,options:S,pick:_,up:!1})},"new"),a(ah,{entries:C,onAll:o(Ge=>v(Ht=>({view:Ge,seq:(Ht?.seq??0)+1})),"onAll"),onSelect:ne,others:$},"shelf")]}):
h("div",{className:"cs-b-chat",children:[ot,pe,h("div",{className:"cs-b-body",children:[...Be?[h("div",{className:"cs-b-plan",children:[h("div",{className:"cs-b-plan-main",children:[a(wr.Provider,{value:Be.
view,children:re},"body"),xt]},"main"),Be.sheet]},"plan")]:[re,xt],De?a(px,{...De,chat:L,game:G,notes:Be?.notes,onClose:o(()=>Qe(null),"onClose"),onNotes:Be?.onNotes,onSend:X?(...Ge)=>Qm(X,...Ge):null},
"popup"):null]})]}),it=ie!=="new"&&L&&w?.stored===X?a(rg,{chat:L,onWidth:A,picked:w,stored:X,width:x},`helper:${X}:${w.key}`):null;return a(Lt.Provider,{value:wb(G,L?.items??[]),children:a(Yo.Provider,
{value:Qe,children:h("div",{className:"cs-b","data-helper":it?"true":void 0,style:it?Jh(x):void 0,children:[Ot,it]})})})}o(ux,"BuildPage");async function CS(e){if(At())throw new Error(Vt);let{data:t}=await Tt(qi,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(CS,"createStudioProf\
ile");var dp=null;function pp(e){return dp??=CS(e).finally(()=>{dp=null}),dp}o(pp,"createStudioProfileOnce");var wl=[z,"install"],pi="installStartPending",fx="start_admitted",BS=6e4,RS=new Set(["idle","running","done","failed","cancelled","interrupted"]),nn="The install status could not be confirmed.",MS="Th\
e game tools are being installed.";function is(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&RS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(is,"confirmedInstall");function tn(e){return e.storage.get(pi,null)}o(tn,"pendingStart");function hx(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(hx,"validAdmission");function Nr(e,t){return hx(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Nr,"sameAdmission");function up(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(up,"installBusy");async function mx(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Tt(Mn,s,3e4);if(is(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ue(s);n={error:i,unsupported:l}}let r=e.getQueryData(wl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||nn}}o(mx,"fetchInstall");function yl(e,t){return e&&t?.ok===!0&&Nr(e.admission,t.expired_admission)}o(yl,"expired");function fp({ctx:e,
enabled:t,polling:n}){let r=Me(),s=F(!1),[i,l]=B(null),c=tn(e),d=xe({queryKey:wl,queryFn:o(()=>mx(r,tn(e)),"queryFn"),enabled:t,refetchInterval:t?y=>{let k=y?.state?y.state.data:y;return tn(e)||k?.ok===
!1||up(k)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&is(d.data),u=up(d.data),m=c&&!yl(c,d.data),f=i===!0||!!m&&Nr(i,c.admission),g=d.isError?ue(d.error).message:d.data?.error,b=m&&(c.error||
nn)||!p&&(g||d.data&&nn)||null,w=!m&&!u&&p;return O(()=>{yl(c,d.data)&&Nr(c.admission,tn(e)?.admission)&&e.storage.set(pi,null)},[e,c,d.data]),{...d,busy:u,canStart:w,start:o(async()=>{if(!t||!w||s.current||
tn(e)||At())return null;s.current=!0,l(!0);let y=null;try{let{data:k}=await Tt(Mn,{action:"prepare_start"},3e4);if(k?.ok!==!0||!hx(k.admission))return{ok:!1,error:k?.error||nn};if(tn(e)||At())return null;
if(e.storage.set(pi,{admission:k.admission}),!Nr(k.admission,tn(e)?.admission))return{ok:!1,error:nn};y=k.admission}catch(k){return{ok:!1,error:ue(k).message||nn}}finally{s.current=!1,l(y)}try{let k;try{
k=(await Tt(Mn,{action:fx,admission:y},BS)).data}catch(N){k={error:ue(N).message}}let K=Nr(y,k?.admission)&&is(k,!0),v=k?.ok===!1&&(Nr(y,k.admission)&&typeof k.code=="string"&&!!k.code&&k.code!=="UNAV\
AILABLE"||k.error===`Unknown action '${fx}'.`);if(!Nr(y,tn(e)?.admission))return null;if(K){if(await r.cancelQueries({queryKey:wl}),!Nr(y,tn(e)?.admission))return null;r.setQueryData(wl,k)}if(K||v)e.storage.
set(pi,null);else{let N=k?.error||nn;e.storage.set(pi,{admission:y,error:N}),k={...k,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),k}finally{l(k=>k===y?null:k)}},"start"),starting:f,unavailable:b,
confirmIdle:o(async()=>{let y=tn(e),k=await mx(r,y),K=tn(e);return s.current||up(k)?MS:y&&!yl(y,k)||K&&!yl(K,k)?K?.error||y?.error||nn:is(k)?null:k.error},"confirmIdle"),updateBlock:b||(p?null:nn)}}o(
fp,"useInstall");function PS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(PS,"nodeState");var gx=["firmware","devmode","devicecli","hardware"],TS=["profile","toolchain",...gx],_S={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},as={firmware:"firmwareD\
one",devmode:"devmodeDone"};function ui(e){let[t,n]=B(()=>({...je(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return ke(e,"setup",l),l}),"update")]}o(ui,"useSetupMemory");function IS(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(IS,
"toolchainState");function fi({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?PS(s.node).ok?IS(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return TS.map(c=>({id:c,title:_S[c],hardware:gx.includes(c),manual:c in as,state:l[c],
complete:l[c]==="done"}))}o(fi,"computeSteps");var ls={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var DS=66e4;function OS(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(OS,"needsClaude");function GS(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(GS,"signInError");function mp({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=B([]),l=F(null);ce(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await ct(Af,{},DS);if(u?.claude_login?.signed_in!==!0)throw new Error(GS(u));let m=l.current;if(m?.scope!==p)return;I.notify({kind:"success",message:"Si\
gned in to Claude"}),await m.onSignedIn()}catch(u){l.current?.scope===p&&I.notify({kind:"error",message:He(u,"sign in to Claude")})}finally{i(u=>u.filter(m=>m!==p))}},"signIn")}}o(mp,"useClaudeSignIn");
function FS(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${ls[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${ls[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>I.navigate(vo),"onClick"),children:"Repair"}}}o(FS,"ban\
nerParts");function hp({step:e,profile:t,signIn:n}){let{text:r,button:s}=FS(e,OS(e,t),n);return h("div",{className:"cs-repair",role:"status",children:[a(j,{name:"warning",size:14}),a("span",{children:r}),
a(U,{...s,size:"sm",variant:"outline"})]})}o(hp,"RepairBanner");var bx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var xx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var vl=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Cr="update",rn="updatePending",LS=3e5;function qt(e,t,n,r){return e.route?I.requestProfile(
e.route,t,n,r):I.request(t,n,r)}o(qt,"requestOn");async function gp(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=I.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return null;let s=(await I.profileRoutes().catch(()=>[])??[]).find(i=>Ue(i)===t);return s?{route:s,profile:t}:
null}o(gp,"installTarget");async function Al(e=!1){let t=Pe(),n=lt();if(n)return{route:n.route,profile:Ae,owner:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await I.profileRoutes()??[]).find(i=>Ue(i)===Ae&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Ae,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Al,"studioReloadTarget");var jS=new Set(["starting","working","waiting","streaming"]);async function on(e){
if(!e)return[];let t=await qt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>jS.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(on,"busyChats");function cs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(cs,"busySentence");function yx(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===z||n?.key===z)??null}o(yx,"pluginRow");async function kl(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(kl,"refreshDesktopHalf");async function US(e){if(e.owner&&e.owner!==Pe())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof I.profileRoutes!="function")return!1;
let i=Ue(t)??e.profile??s.profile;if(t=(await I.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&Ue(c)===i),!t||s!==Pe())return!1}let n=o(s=>I.requestProfile(t,"plugins.manage",{action:"\
toggle",name:z,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(US,"reloadStudio");async function wx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ae&&e.profile!==Ae){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await qt(e,qi,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await US(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(wx,"loadIntoStudio");async function Sl({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:m=2e3,checkTries:f=5}){
let g;try{g=await s()}catch(y){return{kind:"failed",error:`Could not check whether a game is being built (${String(y?.message??y)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let w=o(y=>(r||p(),y),"refuse"),x;try{x=await qt(e,"plugins.manage",{action:"update",name:z,...n},LS)}catch(y){let k=String(y?.message??y??"The update did not finish.");
return typeof y?.code=="number"?w({kind:"failed",error:k}):{kind:"partial",error:`Hermes's answer was lost (${k}), so the update may not have finished`}}if(x?.scan_blocked){let y=Array.isArray(x.scan_findings)?
x.scan_findings:[];return w(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:y,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return w(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return w({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return w({kind:"current"});let A=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let y=await wx({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:m,checkTries:f});if(!y.ok)return{kind:"partial",error:y.error};A=!y.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await kl()}}o(Sl,"runUpdate");async function El({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await wx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await kl()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(El,"runReload");var ds="Restart Hermes to load the updated plugin.";function zS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(zS,"requireAnswer");function oo({owner:e,route:t,revision:n}){return e===Pe()&&un(e,t,n)}o(oo,"bindingCurrent");function ps(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(ps,"repairable");async function WS(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>oo(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await I.requestProfile(s,t,n,r):await I.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(WS,"readAt");async function tt(e,t,n,r){
return zS(await WS(e,t,n,r))}o(tt,"requestAt");async function Kl(e){return!!(await tt(e,wt,{sync:!1})).restart_needed}o(Kl,"restartNeeded");async function Nl(e){let t=Pt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await tt(n,Rn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!ue(c).notLoaded)throw c}let i=((typeof I.profileRoutes=="function"?await I.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(Ue(d)===Ae)-+(Ue(c)===Ae)),l=!1;for(let c of i){if(r&&Ue(c)!==Ae)continue;let d={owner:e,revision:t,route:c},
p;try{p=await tt(d,Rn)}catch(u){if(ue(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&Ue(c)===Ae};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>Ue(d)===Ae),null,...i.filter(d=>Ue(d)!==Ae)]){let d={owner:e,revision:t,route:c};try{let p=await tt(d,wt,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=Ue(c)??p.profile?.name??e.profile,m=i.find(f=>f.connectionId===(e.connectionId??"local")&&f.targetProfile===u&&f.profile===(c?.profile??e.profile));return{...d,activationRoute:m,
data:{state:"legacy",status:p}}}}catch(p){if(!ue(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Nl,"readFirstRun");async function $S(e){let{status:t}=e.data,n=Ue(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ae)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(ds);let s={profile:n,route:r},i=await El({install:null,studio:s,busy:o(()=>on(s),"busy"),loadedNow:o(()=>{if(!oo(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await tt({...e,route:r},Mn,{action:"status"});return is(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:nn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(cs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
ds)}o($S,"activate");function vx({binding:e,reload:t}){let[n,r]=B(!1),[s,i]=B(""),l=o(async()=>{r(!0);try{await $S(e),oo(e)&&t()}catch(c){oo(e)&&i(c.message)}finally{r(!1)}},"load");return h("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>I.navigate(Ao),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(vx,"LegacyGateway");function Cl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return h("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(Cl,"ImageKeyForm");function mi({id:e,label:t}){let n=La(e);return n?h("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(mi,"ProviderLogo");var Sn=o(e=>e.status==="ready","readyImage"),Bl=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),Ax=o(e=>e.default??e.models[0]?.id??"","defaultModel");function Rl({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=B(null),[i,l]=B(null),[c,d]=B(null),[p,u]=B(""),[m,f]=B(null),[g,b]=B({}),[w,x]=B(""),[A,y]=B(!1),[k,K]=B(0),v=F(null);O(()=>{if(!t)return;let S=!0;return s(null),l(null),f(null),
b({}),x(""),e("image_options").then(_=>{S&&(v.current=_.selected,s(_.providers),l((_.providers.find(T=>T.id===_.selected.provider&&Sn(T))??(n?_.providers.find(Sn):null))?.id??null))},_=>{S&&x(_.message)}),
()=>{S=!1}},[e,k,t]),O(()=>{if(!i)return;let S=!0;return d(null),u(""),e("image_models",{provider:i}).then(_=>{if(!S)return;let T=v.current.provider===i&&_.models.some(C=>C.id===v.current.model);d(_.models),
u(T?v.current.model:Ax(_))},_=>{S&&x(_.message)}),()=>{S=!1}},[e,i]);let N=o(async S=>{y(!0),x("");try{return await S()}catch(_){x(_.message)}finally{y(!1)}},"run"),P=o(async(S,_,T=e)=>{await T("image\
_select",{provider:S,model:_}),v.current={provider:S,model:_}},"select"),M=o((S,_=e)=>N(async()=>{let T;for(let R of S.keys)g[R]?.trim()&&(T=await _("image_key",{provider:S.id,name:R,value:g[R]}));if(!T)
return!1;s(T.providers),b({});let C=T.providers.some(R=>R.id===S.id&&Sn(R));return C&&f(null),C}),"saveKeys"),E=r?.find(S=>S.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:m,
setAdding:f,keys:g,setKeys:b,error:w,busy:A,run:N,saveKeys:M,chosen:E,others:(r??[]).filter(S=>S!==E),reload:o(()=>K(S=>S+1),"reload"),choose:o(S=>N(async()=>{await P(i,S),u(S)}),"choose"),use:o((S,_=e)=>N(
async()=>(await P(S,Ax(await _("image_models",{provider:S})),_),l(S),!0)),"use")}}o(Rl,"useImagePicker");function Ml({request:e,read:t,onDone:n,onCancel:r}){Vr(t);let[s,i]=B(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:m,adding:f,setAdding:g,keys:b,setKeys:w,error:x,busy:A,run:y,saveKeys:k,
chosen:K,others:v,reload:N}=Rl({request:e}),P=o(S=>Sn(S)?a("button",{type:"button",disabled:A,onClick:o(()=>d(S.id),"onClick"),children:"Use"}):h("span",{children:[!!S.keys.length&&f!==S.id&&a("button",
{type:"button",disabled:A,onClick:o(()=>{w({}),g(S.id)},"onClick"),children:"Add key"}),S.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>I.navigate(zi),"onClick"),children:"Sign in"})]}),
"actions"),M=o(S=>[h("div",{className:"cs-fr-row cs-fr-act",children:[a(mi,{id:S.id,label:S.label}),a("strong",{children:S.label}),P(S)]},S.id),f===S.id&&a(Cl,{row:S,keys:b,setKeys:w,busy:A,onSave:o(async()=>{
await k(S)&&d(S.id)},"onSave")},`${S.id}-key`)],"line"),E=o((S,_)=>_.length?[a("div",{className:"cs-fr-group",children:S},S),..._.flatMap(M)]:[],"group");return h("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[h("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Sn).length} ready`})]}),!l&&!x&&a(Fe,{quiet:!0,
children:"Finding image providers…"}),K&&h("div",{className:"cs-fr-one",children:[a(mi,{id:K.id,label:K.label}),h("div",{children:[a("strong",{children:K.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:A||!p,value:u,onChange:o(S=>m(S.target.value),"onChange"),children:(p??[]).map(S=>a("option",{value:S.id,children:Bl(S)},S.id))})]}),K&&!!v.length&&h("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${v.length} ${s?"⌄":"›"}`})]}),l&&(s||!K)&&a(
"div",{children:[...E("Ready",v.filter(Sn)),...E("Needs setup",v.filter(S=>!Sn(S)))]}),x&&a("p",{role:"alert",children:x}),h("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:A||!K||!u,onClick:o(()=>{y(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),x&&a("button",{type:"button",disabled:A,onClick:N,
children:"Refresh"}),r?a("button",{type:"button",disabled:A,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:A,onClick:o(()=>{y(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o(Ml,"ImagePicker");var bp={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},xp=o(e=>`${bp[e.kind]} · ${e.profile}`,"sourceLabel"),Pl=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),kx=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function Tl({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=B(null),[c,d]=B({}),[p,u]=B({}),[m,f]=B(null),[g,b]=B(""),[w,x]=B(""),[A,y]=B(!1),[k,K]=B(0),[v,N]=B(null),
[P,M]=B(!1),[E,S]=B(!1),_=F(null);O(()=>{if(!r)return;let W=!0;return l(null),d({}),u({}),b(""),N(null),x(""),M(!1),S(!1),t().then(V=>{if(V)throw new Error(ds);return W&&e("manage_providers")}).then(V=>{
if(V){if(!V.visit)throw new Error(ds);if(!W){s&&kx(e,V.visit);return}return _.current=V.visit,M(!0),e("discover_providers",{visit:V.visit}).then($=>{W&&(f($.model_revision),l($.providers))})}}).catch(
V=>{W&&x(V.message)}),()=>{W=!1,s&&_.current&&kx(e,_.current),_.current=null}},[e,k,r]);let T=o(W=>W.sources.find(V=>V.id===p[W.provider])??W.sources.find(V=>V.kind!=="unavailable")??W.sources[0],"sou\
rceFor"),C=(i??[]).filter(W=>c[W.provider]).map(T).filter(W=>W.kind!=="unavailable"),R=C.flatMap(W=>W.models.map(V=>({source:W.id,model:V}))),G=R.find(W=>JSON.stringify(W)===g),D=o(async W=>{let V=_.current;
if(V){y(!0),x("");try{W==="skip_providers"?await e(W,{visit:V}):await e(W,{visit:V,source:v?.source,sources:C.map($=>$.id),default_model:G?{...G,revision:m}:null},W==="provider_sign_in"?315e3:void 0),
_.current===V&&(_.current=null,M(!1)),n()}catch($){x($.message),N($.code==="SIGN_IN_REQUIRED"?$:null),$.code==="PROVIDERS_REOPENED"&&S(!0)}finally{y(!1)}}},"perform"),q=o(()=>{N(null),E||x("")},"revis\
e");return{rows:i,picked:c,model:g,setModel:b,error:w,busy:A,login:v,opened:P,sourceFor:T,selected:C,opts:R,choice:G,perform:D,toggle:o(W=>{q(),d({...c,[W]:!c[W]})},"toggle"),pickSource:o((W,V)=>{q(),
u({...p,[W]:V})},"pickSource"),reload:o(()=>{q(),K(W=>W+1)},"reload")}}o(Tl,"useProviderPicker");function _l({request:e,read:t,restartNeeded:n,onDone:r,skipOnLeave:s}){Vr(t);let[i,l]=B(""),{rows:c,picked:d,model:p,setModel:u,error:m,busy:f,login:g,sourceFor:b,selected:w,opts:x,choice:A,perform:y,
toggle:k,pickSource:K,reload:v,opened:N}=Tl({request:e,restartNeeded:n,onDone:r,skipOnLeave:s}),P=(c??[]).filter(M=>M.label.toLowerCase().includes(i.trim().toLowerCase()));return h("section",{className:"\
cs-fr-providers","aria-label":"Model providers",children:[h("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),c&&a("span",{children:`${c.length} found`})]}),c?.length>6&&
a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:o(M=>l(M.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:P.map(M=>{let E=b(
M),S=!!d[M.provider];return h("div",{className:"cs-fr-row","data-picked":S||void 0,children:[a(mi,{id:M.provider,label:M.label}),h("div",{children:[a("strong",{children:M.label}),M.sources.length>1?a(
"select",{"aria-label":`Source for ${M.label}`,disabled:f,value:E.id,onChange:o(_=>K(M.provider,_.target.value),"onChange"),children:M.sources.map(_=>a("option",{value:_.id,children:_.profile},_.id))}):
a("small",{children:E.profile})]}),a("small",{title:E.reason||void 0,children:bp[E.kind]}),a("button",{type:"button",disabled:f||E.kind==="unavailable","aria-label":`${S?"Remove":"Add"} ${M.label}`,"a\
ria-pressed":S,onClick:o(()=>k(M.provider),"onClick"),children:E.kind==="unavailable"?"–":S?"✓":"+"})]},M.provider)})}),c&&!P.length&&a("p",{children:c.length?"No matching providers":"No provider \
connections found"}),!c&&!m&&a("p",{role:"status",children:"Finding providers…"}),!!x.length&&h("label",{className:"cs-fr-model",children:["Default model",h("select",{value:A?p:"",disabled:f,onChange:o(
M=>u(M.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...x.map(M=>a("option",{value:JSON.stringify(M),children:M.model},JSON.stringify(M)))]})]}),m&&a("p",{role:"\
alert",children:m}),h("div",{className:"cs-fr-actions",children:[g?.browser&&a("button",{type:"button",disabled:f||!N,onClick:o(()=>{y("provider_sign_in")},"onClick"),children:"Sign in"}),c&&a("button",
{type:"button",className:"cs-fr-primary",disabled:f||!N||c.length>0&&!w.length,onClick:o(()=>{y("import_providers")},"onClick"),children:Pl(c,w)}),m&&a("button",{type:"button",disabled:f,onClick:v,children:"\
Refresh"}),a("button",{type:"button",disabled:f||!N,onClick:o(()=>{y("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(_l,"ProviderPicker");var hi=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
@media(prefers-reduced-motion:reduce){.cs-fr-ready{animation:none}}`;var qS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],HS={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},Sx={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function YS({manifest:e,
begin:t,busy:n}){return h("div",{className:"cs-fr-intro",children:[...qS.map(([r,s])=>h("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),h("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${kt(e.bytes,{approx:!0})} download · ${kt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(YS,
"Welcome");function yp({flow:e}){let[t,n]=B(!1),[r,s]=B(""),i=o(async f=>{if(!t){n(!0),s("");try{await f(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",m=l==="arrival";return l==="checking"?h("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:hi}),a(Fe,{quiet:!0,
children:Sx.checking})]}):h("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:hi}),a(Co,{id:"\
platformer"}),m?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):h("div",{className:"cs-fr-manual",children:[h("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${xx}")`}})]}),h("div",{className:"cs-fr-columns",children:[a("img",{src:bx,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(YS,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(vx,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(_l,{request:e.request,read:e.read,restartNeeded:e.
restartNeeded,onDone:e.reload},c.session):u&&c.image_decision==="pending"?a(Ml,{request:e.request,read:e.read,onDone:e.reload},c.session):h("section",{className:"cs-fr-state",children:[a("h2",{role:"s\
tatus",children:Sx[l]??(u?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Pre\
paring your game tools…"}),ps(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",
{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a(
"p",{role:"alert",children:r}),u&&h("footer",{className:"cs-fr-progress",children:[h("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${HS[d.
current]??d.current}`:d.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),
e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,
onClick:o(()=>i(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(yp,"FirstRunScreen");var QS=new Set(["failed","cancelled","interrupted"]),Ex="Restart Hermes to finish.",Kx=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),VS={state:"checking"},us=null;function wp(){
let e=Z(I.state.gateway),t=Z(Pt),n=Z(Ji),r=F(null),[s,i]=B(null),[l,c]=B(0),d=ye(()=>c(k=>k+1),[]),p=ye(async(k,K={},v)=>{let N=r.current;if(!N||N.owner!==n)throw new Error("Reconnect to the current s\
tudio.");let{session:P,operation:M,snapshot:E}=N.data;if(k==="maintain"&&(!N.data.studio_route||!N.data.completed||(await on(N)).length))throw Object.assign(new Error("The studio is in use."),{code:"S\
TUDIO_BUSY"});return tt(N,Rn,{session:P,operation:M,snapshot:E,...K,action:k},v)},[n]),u=ye(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Kl(r.current)},
[n]),m=F(null),f=F(null),g=F(null);O(()=>{let k=!0,K,v,N=o(E=>{k&&i({owner:n,revision:t,...E})},"publish"),P=o(E=>{k&&(K=setTimeout(M,E))},"later");async function M(){let E=!1;try{let S=v?{...v,data:await tt(
v,Rn)}:await Nl(n);if(!k)return;if(v){let D=v.data;if(S.data.state===D.state&&S.data.snapshot===D.snapshot&&S.data.session===D.session&&S.data.operation===D.operation){N({state:"error",data:S.data,error:"\
Studio verification could not be confirmed."}),P(4e3);return}v=null}r.current=S;let _=S.data,T=_.state;if((T!=="ready"||!_.studio_route)&&(us=null),T==="ready"&&_.studio_route){m.current===_.session&&
g.current!==_.session?(N({data:_,state:"arrival"}),K=setTimeout(()=>{g.current=_.session,P(0)},7500)):(us={owner:n,revision:t,data:_},N({data:_,state:T,arrived:g.current===_.session}),P(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(T)){N({data:_,state:T,shown:S}),P(4e3);return}if(!_.completed&&_.session&&_.provider_decision!=="legacy"&&(m.current=_.session),T==="recover"||
T==="installing"&&_.profile_state==="missing"){N({data:_,state:"profile"}),await p("profile"),P(0);return}if(T==="verify"||T==="connect"){if(S.stale){N({data:_,state:"error",error:Ex}),P(1800);return}
N({data:_,state:"connect"}),_.studio_route&&(E=!0,await p("verify")),P(_.studio_route?0:1800);return}if(!["installing","repair"].includes(T))throw new Error("Reconnect to the updated HermRetro plugin.");
let C=(await tt(S,Mn,{action:"status"})).install;if(!k)return;if(!C||typeof C.state!="string")throw new Error("The installer could not be reached.");let R=C.state==="running"||C.elsewhere||C.worker_left;
if(!R&&T==="repair"&&!_.repair_paused&&f.current!==_.operation){f.current=_.operation;let D=await p("retry_install",{automatic:!0});f.current=D.operation??_.operation,P(0);return}!R&&T==="installing"&&
(!_.admitted||C.run_id!==_.operation)&&(C=(await p("install")).install);let G=!R&&(QS.has(C.state)||T==="repair");if(S.stale&&C.state==="done"&&!R&&!G&&!Kx(_)){N({data:_,state:"error",error:Ex}),P(1500);
return}if(N({data:_,state:"installing",progress:C,retry:G}),G){P(4e3);return}C.state==="done"&&_.studio_route&&!Kx(_)&&!R?(E=!0,await p("verify"),P(0)):P(1500)}catch(S){if(S.code==="SETUP_CHANGED"||S.
code==="INSTALL_IN_PROGRESS")P(1500);else if(k){us=null;let _=r.current,T=_?.owner===n&&_.revision===t?_.data:null;i(C=>C?.owner===n&&C.revision===t&&!E&&C.state==="installing"&&C.data.session===T?.session&&
C.data.operation===T?.operation?C:{owner:n,revision:t,state:"error",error:S.message,data:T}),E&&!S.answered&&(v=_),(!E||v)&&P(4e3)}}}return o(M,"tick"),e==="open"&&M(),()=>{k=!1,clearTimeout(K)}},[e,n,
t,l,p]);let b=s?.owner===n&&s.revision===t,w=!s&&us?.owner===n&&us.revision===t,x=b?s:w?{data:us.data,state:"ready"}:VS,A=!b&&s?.state==="ready",y=b?r.current:null;return{...x,reconciling:A,state:e===
"open"||x.state==="ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:y,read:y?(k,K,v)=>tt(y,k,K,v):null,adopt:o(()=>tt(x.shown,Rn,{action:"adopt",session:x.data.session,snapshot:x.data.
snapshot,adoptable:x.data.adoptable}),"adopt"),cancel:o(async()=>{let k=r.current;if(!k||x.progress?.run_id!==k.data.operation)throw new Error("This install changed.");await tt(k,Mn,{action:"cancel",run_id:k.
data.operation}),d()},"cancel")}}o(wp,"useFirstRun");function vp(e,t,n){let[r,s]=B(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Hc(e,t,n)}finally{s(!1)}}},"send")}}o(vp,"useSendPrompt");function JS({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=vp(e,t,n);return h("div",{className:"cs-actions",children:[h(U,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(j,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Li,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(JS,"PromptActions");function Nx({ctx:e,prompt:t,chat:n,label:r}){
return h("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(JS,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Nx,"PromptBlock");var Ap="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Bx({step:e,update:t}){return e.state==="done"?a(U,{onClick:o(()=>t({[as[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):h(U,{onClick:o(()=>t({[as[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(j,{name:"check",size:14}),"I've done this"]})}o(
Bx,"Confirm");function Rx({ctx:e,step:t,update:n}){return h("div",{className:"cs-content",children:[a(ft,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),h("div",{className:"cs-actions",children:[a(ii,{ctx:e,href:Vo.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Bx,{step:t,update:n})]})]})}o(Rx,"FirmwareBody");function Cx({keys:e}){return h("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Cx,"Keys");function Mx({step:e,update:t}){return h("div",{className:"cs-content",children:[a(ft,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),h("div",{className:"cs-row",style:{gap:10},children:[a(Cx,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Cx,{keys:["⌘","I"]})]}),a(kr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),h("div",{className:"cs-warnline",children:[a("span",{children:a(
j,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Bx,{step:e,update:t})})]})}
o(Mx,"DevModeBody");function Px({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(ft,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(kr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):h("div",{className:"cs-content",children:[
a(ft,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Sg,{rows:[["Source",h("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(ii,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Nx,{ctx:e,chat:r,label:"Install in chat",prompt:Ap})]}):a(kr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(Px,"DeviceSoftwareBody");var XS=["Detect the device","Stream","Flash a cartridge","Capture"];function Tx({step:e}){let t=e.
state==="done";return h("div",{className:"cs-content",children:[a(ft,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:XS.map(n=>a(kg,{tone:t?"good":"",children:n},n))}),a(kr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:h(U,{onClick:o(()=>I.navigate(vo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(j,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(Tx,"HardwareBody");var kp="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Sp({status:e,removeTools:t}){let n=Me(),[r,s]=B("idle"),i=pa(),l=o(async()=>{if(At()){
I.notify({kind:"error",message:Vt}),s("idle");return}s("working");try{let c=t?await t():(await Tt(Bs,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");I.notify({kind:"\
success",message:`Downloaded tools removed (${kt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=ue(c);I.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:zr})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Sp,"useRemoveTools");function _x({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Sp({
status:e,removeTools:t});return h("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?h("div",{className:"cs-actions",children:[a("span",{children:kp}),a(U,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(U,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(U,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(_x,"RemoveTools");function Ix(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return tt(e,Rn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(Ix,"sender");function Br({checks:e=!0}={}){let[t,n]=B(
null),[r,s]=B(""),[i,l]=B(!1),c=Z(I.state.connectionId),d=Z(I.state.profile),p=F(null),u=F(0),m=ye(async()=>{let y=++u.current;try{let k=await Nl(Pe()),K,v;e&&k.data.completed&&k.data.studio_route&&(K=
await tt(k,wt,{sync:!1}),v=await tt(k,Ns)),y===u.current&&(p.current=k,n({first:k.data,data:K,report:v}),s(""))}catch(k){y===u.current&&s(k.message)}},[e]);O(()=>(p.current=null,n(null),m(),()=>{u.current++}),
[m,c,d]);let f=ye((...y)=>Ix(p.current)(...y),[]),g=o(async y=>{l(!0);try{await y(),await m()}catch(k){s(k.message)}finally{l(!1)}},"act"),b=ye(()=>Kl(p.current),[]),w=ye(()=>tt(p.current,Bs,{},12e4),
[]),x=ye((y,k,K)=>tt(p.current,y,k,K),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:m,request:f,read:x,act:g,removeTools:w,hold:o(()=>{let y=p.current;return{request:Ix(y),
removeTools:o(()=>tt(y,Bs,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(Br,"useStudioSetup");var Dx=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Il=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Dx}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${J};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${ze};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${J}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${J};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${J};letter-spacing:.12em;text-transform:uppercase}.cs-fac\
ts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${J};letter-spacing:.1em;padding:1\
0px;
text-align:center;text-transform:uppercase}`;var Ox=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${J}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var ZS={firmware:Rx,devmode:Mx,devicecli:Px,hardware:Tx};function Ep({ctx:e}){let[t,n]=B(!1),[r,s]=B(!1),[i,l]=ui(e),{state:c,error:d,busy:p,binding:u,connection:m,profile:f,refresh:g,request:b,read:w,
act:x,removeTools:A,restartNeeded:y}=Br();O(()=>{n(!1),s(!1)},[m,f]);let k=u.current,K=k?.data.studio_route?na(k.route,()=>u.current===k&&oo(k)):void 0,v={data:c?.data,refetch:g},N={data:c?.report},P=(c?.
report?.components??[]).filter(E=>E.detected),M=fi({backend:c?.data?"ok":"checking",status:v,doctor:N,memory:i});return h("section",{className:"cs-maintenance",children:[a("style",{children:Il+Ox+hi}),
a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...P.map(E=>`${E.
label??E.id} ${E.detected}`)].filter(Boolean).join(" · ")}),a(U,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),
c?.first.state==="repair"&&a(U,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),ps(c?.first)&&a(U,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},
24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&h("div",{children:[t?a(_l,{request:b,read:w,restartNeeded:y,skipOnLeave:!0,onDone:o(()=>{n(!1),g()},"onD\
one")}):a(U,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(Ml,{request:b,read:w,onDone:o(()=>{s(!1),g()},"onDone"),
onCancel:o(()=>s(!1),"onCancel")}):a(U,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(_x,{status:v,removeTools:A}),h("details",{open:i.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...M.filter(E=>E.hardware).map(E=>h("section",{children:[a("h4",{children:E.title}),a(ZS[E.id],{ctx:e,step:E,status:v,update:l,chat:K})]},E.id))]})]})]})}
o(Ep,"SetupSettings");function Gx({status:e}){let t=e.data?.profile,[n,r]=B(!1),[s,i]=B(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await pp(t),I.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return h("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(ft,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Fe,{children:l?"Repairing the profile…":"Creating the profile…"}):h("div",{className:"cs-col",children:[
c?a(Fe,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(U,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(Gx,"StudioNeeded");function Fx(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(Fx,"blockRetainedControls");function eE(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&td(e)||Fx(e)}o(eE,"blockRetainedKeys");function Lx({shell:e}){let t=ae(()=>e.gameList.filter(s=>!vt(s)),[e.gameList]);if(!e.retainingBuild&&!lt()&&!e.ambientStudio)
return a(Gx,{status:e.status},"studio-needed");let n=a(ux,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.
libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.
retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?Fx:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?eE:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(Lx,"Build");var gi=new Map,Rr=null,tE=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Kp(){Rr=null;let e=[...gi];gi.clear();
for(let[t,n]of e){Ne(t,s=>n.reduce($m,s));let r=Ke.get()[t];r&&!r.busy&&r.heldPick&&On(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&Io(t)}}o(Kp,"flushChat\
Events");function nE(e,t){let n=gi.get(e);if(n?n.push(t):gi.set(e,[t]),!tE.has(t.type)){Rr&&Rr.cancel(),Kp();return}if(!Rr)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Kp);Rr={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Kp,50);Rr={cancel:o(()=>clearTimeout(s),"cancel")}}}o(nE,"queueChatEvent");var rE=dn();
function jx(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;qm();let n=rE(e,()=>{Hm(),Rr?.cancel(),Rr=null,gi.clear(),Cm()});if(t)for(let r of Km)n.add(t(r,
s=>{if(!n.active())return;let i=Ut.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Ws(i);return}nE(i,s)}}))}o(jx,"watchBuildChats");var Ux=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var zx=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var Wx=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var $x=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var qx=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var Hx=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var Yx=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${J};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase}\

.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var Qx=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
flex:none;overflow:hidden}.cs-ip-seg button{background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;font:600 11px ${J};height:24px;padding:0 7px}.cs-ip-seg button[aria-checked=true]{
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
color:var(--ui-text-quaternary);display:flex;font:700 10px ${J};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pane\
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

gap:5px;padding:0}.cs-ip-keys kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${J};padding:0 4px}.cs-ip-moment{
flex-wrap:wrap;gap:4px}.cs-ip-tabs{border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;margin:0 -14px 8px;padding:0 6px}.cs-ip-tabs button{background:none;border:0;color:var(--ui-text-secon\
dary);
cursor:pointer;font:inherit;font-size:12px;padding:8px 10px}.cs-ip-tabs button[aria-selected=true]{box-shadow:inset 0 -2px var(--ui-accent);color:var(--ui-text-primary)}.cs-ip-fold{align-items:center;\

background:var(--ui-bg-secondary);border:0;border-left:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:10px;padding:1\
2px
0;width:34px}.cs-ip-fold:hover{color:var(--ui-text-primary)}.cs-ip-pill{background:var(--ui-yellow);border-radius:999px;color:black;font:700 10px ${J};padding:2px 5px}.cs-ip-pill.ok{background:var(--u\
i-green)}
.cs-ip-vt{font-size:12px;writing-mode:vertical-rl}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark\
-head{
align-items:center;display:flex;gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${J};height:18px;place-items:center;width:18px}.cs-ip-\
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
.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var Vx=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${J};padding:4px 6px}.cs-b-bn.o\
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${J};text-align:center\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var Jx=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${J};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${J};margin:0;overflow:auto\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var Xx=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var Zx=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${J};font-variant-numeric:tabular-nums;paddi\
ng-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${J}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-t\
ext-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${J}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${J};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var e0="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",t0=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${J};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${ze};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${J};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v-\
row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${J};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${e0} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${J};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${ze};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${e0}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${J};letter-spacing:.1em;padding:7px 8px;text-t\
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${J};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary);\

display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${J};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var n0=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${J};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${J};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${J};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${ze};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${J};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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
${ze};margin-right:8px}.cs-b-pm-tabs{display:flex;flex-wrap:wrap;gap:6px}.cs-b-pm-tabs button{appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);colo\
r:var(--ui-text-secondary);
cursor:pointer;font:600 11px/1 ${J};padding:7px 9px}.cs-b-pm-tabs button b{color:var(--ui-text-tertiary);font-weight:400;margin-left:6px}.cs-b-pm-tabs button b.note{color:var(--ui-yellow)}.cs-b-pm-tab\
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
b{font:400 15px/1 ${ze};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix(in srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-co\
ntent:center;
position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:14px;box-shadow:0 \
0
0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;width:380px}.cs-b-pm-pop h3{font:400 2\
0px/1.15
${ze};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:none;margin:0;padding:0}.cs-b-pm-pop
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
${ze};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-pm-sec p{align-items:baseline;display:flex;gap:8\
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
li em{font:600 10px/1 ${J};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:va\
r(--ui-accent)}
.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-direction:column;gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px)\
{
.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduced-motion:reduce){.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function r0({game:e,prompt:t}){if(vt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Mo(n?e.session.storedId:"",t)}o(r0,"coverRequested");var o0={id:"build",label:"Build",
Page:Lx,pad:"build",css:[Jf,Yx,qx,Zx,Yf,t0,Qx,Jx,Ux,Wx,Vx,$x,zx,Qf,Zf,Xx,Hx,n0,Vf],register:o(e=>{jx(e),pg(e),jf(e)},"register"),listens:{"games.coverRequested":r0,"games.chatPromptRequested":r0,"emul\
ator.presented":o(e=>$f(e),"emulator.presented"),"games.removed":o(e=>Bm(e?.deleted),"games.removed")}};var s0=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
5cqw/1.3 ${J};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart
.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${ze};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${J};gap:4px 12px;min-height:18px}.cs-gst{align-item\
s:center;
display:inline-flex;font:700 10px/1 ${J};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{\

color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${J};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform\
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

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${J};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var i0=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${J};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text\
-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function Hn(e,t={},n){try{return await Te(af,{action:e,...t},n)}catch(r){return{ok:!1,error:He(r,"install on your Chromatic")}}}o(Hn,"askDevice");var Np=me(0),Cp=me(0),bi=new Map,sE=["scanning","dispatching","flashing"],iE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},aE=o(
()=>Np.set(Np.get()+1),"followFlashes"),a0=o(()=>Cp.set(Cp.get()+1),"forgetDeviceStatus");function l0(e){e?.requestId&&bi.set(e.requestId,sn(e)?"following":"told"),aE()}o(l0,"followFlash");var sn=o(e=>!!e&&
e.phase!=="settled","writing");function Dl(e){return sn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":iE[e?.outcome]??null}o(Dl,"flashLabel");function c0(e){e.outcome===
"succeeded"?I.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&I.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(c0,"tell");function lE(e){for(let t of e){let n=bi.get(t.requestId);sn(t)?n!=="told"&&bi.set(t.requestId,"following"):n==="following"&&(bi.set(t.requestId,"told"),c0(t))}}o(lE,
"observe");function Bp(e){let t=Me(),n=Z(Np),r=Z(Cp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=xe({queryKey:[z,"deviceInstall",r],queryFn:o(()=>Hn("status"),"queryFn"),enabled:n>
0||s.some(sn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(sn)||sE.includes(u?.session?.state)||s.some(sn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return O(()=>{n>0&&i.refetch?.()},[n]),O(()=>{lE(l),l.some(p=>p.phase==="\
settled"&&bi.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[z,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await Hn("check",{game:p.id});u.ok!==!0?I.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?I.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&c0(u.record),t.invalidateQueries({queryKey:[
z,"games"]}),i.refetch?.()},"check")}}o(Bp,"useDeviceOps");function d0(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(d0,"Art");function p0({ctx:e,path:t}){return typeof t!="string"||!t?null:h("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),h(U,{onClick:o(()=>{Ar(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(p0,"GamesFolder");var so=me(null),u0=o(()=>Z(so),"useFlash"),cE={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartr\
idge ROM"};function Ol(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?cE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Ol,"installBlocked");var Rp=o(e=>so.get()===e,"current");function fs(e,t){let n={...e,...t};return so.set(n),n}o(fs,"show");async function xi(e,t){let n=fs({surface:t,game:e},{step:"finding"}),r=await Hn(
"devices",{game:e.id},12e4);if(!Rp(n)){r.session&&Hn("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?fs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(so.set(null),I.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=fs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Mp(i,s[0].choice)}o(xi,"startFlash");async function Mp(e,t){let n=fs(e,{step:"reading"}),r=await Hn("confirm",{session:e.session,choice:t});if(Rp(n)){if(r.ok!==!0){
Gl(),I.notify({kind:"error",message:r.error||"The game could not be read."});return}fs(n,{step:"confirm",facts:r})}}o(Mp,"chooseDevice");async function f0(e){let t=fs(e,{step:"sending"}),n=await Hn("f\
lash",{session:e.session,confirm:e.facts.confirm});Rp(t)&&so.set(null),l0(n.record),n.ok!==!0&&I.notify({kind:"error",message:n.error||"Install failed."})}o(f0,"confirmFlash");function Gl(){let e=so.get();
!e||e.step==="sending"||(so.set(null),e.session&&Hn("cancel",{session:e.session}))}o(Gl,"closeFlash");var m0="gameJobs",yi=me(null),Pp=new Set,io=me({}),ao=me(0),dE={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Tr=o(e=>dE[e?.kind]??"Working…","jobLabel"),
Je=o(e=>e?.state==="running","running");function h0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Tp(e,n.
payload)}),t("plugin.hermretro.updates",()=>ao.set(ao.get()+1)))}o(h0,"watchJobs");function Tp(e,t){let n=io.get()[t.id];io.set({...io.get(),[t.id]:t}),!Je(t)&&n?.state!==t.state&&(ao.set(ao.get()+1),
pE(t),uE(e,t))}o(Tp,"record");function pE(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Bn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Bn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(pE,"removed");function uE(e,t){Mr(e)[t.id]&&(t.state==="failed"&&I.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
I.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Pr(e,t.id))}o(uE,"settle");function Mr(e){return yi.get()===null&&yi.set(e.storage.get(m0,{})??{}),yi.get()}o(Mr,"started");
function _p(e,t){e.storage.set(m0,t),yi.set(t)}o(_p,"keep");function Pr(e,t){let{[t]:n,...r}=Mr(e);_p(e,r)}o(Pr,"forget");function Ip(e){return Mr(e),Z(yi)}o(Ip,"useStarted");async function _r(e,t,n){
let r=jr();_p(e,{...Mr(e),[r]:{method:t,params:n}}),Pp.add(r);let s;try{s=await Te(t,{...n,requestId:r})}catch(i){return i instanceof pn||ue(i).notLoaded?(Pr(e,r),{error:He(i,"install games")}):{requestId:r}}finally{
fE(e,r)}return s?.ok===!0&&s.job?(Tp(e,s.job),{job:s.job}):(Pr(e,r),{error:s?.error||"The change could not start."})}o(_r,"startJob");function fE(e,t){Pp.delete(t);let n=Mr(e)[t];n&&_p(e,{...Mr(e),[t]:{
...n,sentAt:Date.now()}})}o(fE,"sent");function mE(e,t,n){return!Pp.has(t)&&(Mr(e)[t]?.sentAt??0)<n}o(mE,"couldSee");function g0(e,t,n){let r=Me(),s=Z(io),i=Z(ao),l=Ip(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(Je)||(n??[]).some(u=>Je(u.job)),p=xe({queryKey:[z,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Te(ff,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return O(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),m=p.data.askedAt??0,f=o(b=>!u.has(b)&&mE(e,b,m),"\
gone");for(let b of p.data.jobs)Tp(e,b);for(let b of Object.keys(Mr(e)))f(b)&&Pr(e,b);let g=Object.values(io.get()).filter(b=>Je(b)&&f(b.id));g.length&&(io.set(Object.fromEntries(Object.entries(io.get()).
filter(([b])=>!g.some(w=>w.id===b)))),ao.set(ao.get()+1))},[p.data]),O(()=>{i&&(r.invalidateQueries({queryKey:[z,"games"]}),r.invalidateQueries({queryKey:[z,"gameBuildStatus"]}))},[i]),s}o(g0,"useJobs");
function Ir(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Je(r))??n}o(Ir,"jobFor");var hE=36e5;function b0(e){let t=Me(),n=xe({queryKey:[z,"gameUpdates",e],queryFn:o(()=>Te(hf,{}),"queryFn"),refetchOnMount:"always",refetchInterval:hE,refetchOnWindowFocus:!1,retry:!1});O(()=>{n.data&&
t.invalidateQueries({queryKey:[z,"games"]})},[n.data])}o(b0,"useUpdateCheck");function x0(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(x0,"updateLabel");var w0="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",y0={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function gE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:vt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>mn(e,t,nh(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>mn(e,t,Hs(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${le} shows it beside the chat when it is built.`,run:o(()=>mn(e,t,Hs(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(gE,"primaryAction");function bE(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(bE,"changeRows");function xE({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:m}){let[f,g]=B(!1),[b,w]=B(!1),x=F(null),A=t.displayTitle||t.title,y=gE(e,t,u),k=!["failed","unbuilt","romChange\
d"].includes(t.state),K=t.card??null,v=n?.cover??t.cover,N=K?.complete&&(t.imageVersion?v:!0),P=!vt(t),M=Ol(t,{hardwareOn:l,busy:r});O(()=>{if(!f)return;let T=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),C=o(G=>{x.current&&!x.current.contains(G.target)&&g(!1)},"onDown"),R=o(G=>{if(G.key==="Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(G.
key==="ArrowDown"||G.key==="ArrowUp"){let D=T(),q=D.indexOf(document.activeElement);G.preventDefault(),D[(q+(G.key==="ArrowDown"?1:D.length-1))%D.length]?.focus?.()}},"onKey");return T()[0]?.focus?.(),
window.addEventListener("mousedown",C),window.addEventListener("keydown",R),()=>{window.removeEventListener("mousedown",C),window.removeEventListener("keydown",R)}},[f]);let E=o(async T=>{g(!1),w(!0);
try{await T()}finally{w(!1)}},"run"),S=o((T,C,R,{disabled:G=!1,why:D}={})=>h("button",{disabled:G,onClick:o(()=>{E(R)},"onClick"),role:"menuitem",title:D,type:"button",children:[a(j,{name:T,size:13}),
a("span",{children:C}),D&&G?a("em",{children:D}):null]},C),"item"),_=[...bE(t,s,S),t.state==="changed"&&t.webExport?S("play","Play last build",()=>u(t.id)):null,k?S("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!M,why:M??void 0}):null,i?.outcome==="unknown"&&d?S("question","Check",()=>d(t)):null,P?S("comment-discussion","Open its chat",()=>mn(e,t)):null,P&&!N&&m?S("sparkle",v?"Fini\
sh card":"Make cover art",()=>m(t)):null,t.projectRoot?S("folder-opened","Show in folder",()=>Ar(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?S("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(Qo,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:S}},"more")].filter(Boolean);return h("div",{className:"cs-split",ref:x,
children:[a(bt,{label:y.title,children:h("button",{className:`main ${y.tone??"solid"}`,disabled:r||b||y.disabled===!0,onClick:o(()=>{E(y.run)},"onClick"),type:"button",children:[a(j,{name:y.icon,size:13}),
y.label]})}),a("button",{"aria-expanded":f,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${y.tone??"solid"}`,disabled:r,onClick:o(()=>g(!f),"onClick"),type:"button",children:a(j,
{name:"chevron-down",size:12})}),f&&!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"menu",children:_}):null]})}o(xE,"GameActions");function yE({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?h("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(yE,"LayoutTag");function wE({folders:e}){return e?.length?h("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(wE,"DuplicateTag");var vE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function AE({game:e,job:t,deviceOp:n}){if(Je(t))return h("span",{className:"\
cs-gst change warn",children:[a("i",{}),Tr(t)]});let r=Dl(n),s=o((i,l)=>h("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return sn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",x0(e.install.update)):r?s(vE[n.outcome]??"bad",r):null}o(AE,"ChangeTag");function v0({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[m,f,g]=fr(t),b=t.displayTitle||t.title,w=t.card??null,x=Je(n)||sn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),y=A&&!x,[k,K]=y0[t.state]??
(t.state==="unchecked"?[]:y0.unbuilt),v=K?th(t,{kind:!1}):[],N=v[v.length-1];return h("article",{className:"cs-gcard",children:[a(Ln,{disabled:!y,image:f,imageRef:m,pending:g,label:y?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:y,title:b}),h("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):w?.tagline?a("p",{className:"cs-gtag",title:[w.description||w.tagline,w.genres?.length?w.genres.join(" · "):null].filter(Boolean).join(`
`),children:w.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),h("div",{className:"cs-gline",title:v.join(" · "),children:[K?h("span",{className:`cs-gst ${k}`,children:[a("i",
{}),K]}):null,a("span",{children:N}),a(AE,{deviceOp:s,game:t,job:n}),a(yE,{layout:t.layout}),a(wE,{folders:t.duplicateId})]})]}),a(xE,{ctx:e,game:t,image:f,busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:u,onPlay:p})]})}o(v0,"GameCard");var Dr=me(null),kE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function k0(e){let t={
game:e,plan:null};Dr.set(t);let n;try{n=await Te(Cs,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:He(r,"delete games")}}if(Dr.get()===t){if(n?.ok!==!0){Dr.set(null),I.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Dr.set({game:e,plan:n})}}o(k0,"askDelete");var A0=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function SE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:kE[e.code]??"Not now"}o(SE,"why");function S0({ctx:e}){let t=Z(Dr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Dr.
set(null);let c=await _r(e,Cs,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&I.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=SE(l,n);return a(U,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?h("span",{children:[A0(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):A0(l.part,
n.choices.length===1)},l.part)}):[];return a(Ct,{open:!!t,onOpenChange:o(l=>{l||Dr.set(null)},"onOpenChange"),children:t?h(Bt,{className:"cs-delete",children:[a(ht,{children:a(gt,{children:`Delete ${r}\
?`})}),n?null:a(Fe,{quiet:!0,children:"Reading the game…"}),a(Rt,{children:[...i,a(U,{onClick:o(()=>Dr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(S0,
"DeleteDialog");var E0=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function EE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(EE,"lastFlashedLine");function Fl({label:e,value:t,mono:n=!1}){return h("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Fl,"Fact");function Ll({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Ll,"Notes");function KE(e){if(e.step==="finding")return a(Fe,{children:"Looking for your Chromatic…"});if(e.step==="none")return h("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Ll,{diagnostics:e.diagnostics})]});if(e.step==="choose")return h("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(U,{onClick:o(()=>{Mp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:E0(t)},t.choice))}),a(Ll,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return h("div",{className:"cs-col",children:[h("dl",{className:"cs-flash-facts",children:[a(Fl,{label:"Version",value:t.version??"—"}),a(Fl,{label:"Device",value:E0(t.device)}),
a(Fl,{label:"ROM size",value:kt(t.sizeBytes,{unit:"KB"})}),a(Fl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:EE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Ll,{diagnostics:e.diagnostics})]})}return h("div",{className:"cs-col",children:[a(Fe,{children:"Re\
ading the game…"}),a(Ll,{diagnostics:e.diagnostics})]})}o(KE,"body");function NE(e){let t=a(U,{disabled:e.step==="sending",onClick:Gl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(U,{onClick:o(()=>{xi(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(U,{disabled:e.step==="sendin\
g",onClick:o(()=>{f0(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(NE,"actions");function Dp({surface:e}){let t=u0(),n=!!(t&&t.surface===e);return a(Ct,{open:n,onOpenChange:o(
r=>{r||Gl()},"onOpenChange"),children:n?h(Bt,{className:"cs-flash",children:[a(ht,{children:a(gt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),KE(t),a(Rt,{children:NE(t)})]}):null})}
o(Dp,"FlashDialog");var CE=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function BE(e,t,n){let r=t.expect?.baseline??{},s=e?Ir(n,e):null;return!e||Je(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(BE,"changedSince");function K0({ctx:e,jobs:t,games:n}){let r=Ip(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?BE(i,s,t):!1;O(()=>{s&&l&&Pr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Pr(e,s.id),d==="keep_mine"||!p)return;let u=await _r(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&I.notify({kind:"error",message:u.error})},"choose");return a(Ct,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Pr(e,s.id)},"onOpenChange"),children:h(Bt,{className:"cs-dl-choice",children:[a(ht,{children:a(
gt,{children:"You edited this game"})}),a(Rt,{children:CE.map(([d,p])=>a(U,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(K0,"ChoiceDia\
log");var RE=66e4;function N0(){let[e,t]=B(""),[n,r]=B(null),[s,i]=B(null),l=F(""),c=F(0);return{link:e,change:o(u=>{l.current=u,t(u),i(m=>m&&m.link!==u.trim()?null:m)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let m=++c.current,f;r(u);try{f={link:u,answer:await Te(pf,{link:u},RE)}}catch(g){f={link:u,error:He(g,"read game links")}}m===c.current&&(r(null),l.current.trim()===
u&&i(f))},"read"),review:s,close:o(()=>i(null),"close")}}o(N0,"useLinkReview");function C0({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return h("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(U,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(C0,"LinkBox");function ME(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(ME,"blocker");var PE=60,B0=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function TE(e,t){return[...e].length>PE?"Too long":t.some(n=>B0(n)===B0(e))?"Taken":null}o(TE,"titleBlocker");var _E=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Op({title:e,
items:t}){return t.length?h("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Op,"List");function IE({changes:e,plan:t}){let n=t.chats?.length??0;
return h("div",{className:"cs-dl-changes",children:[a(Op,{items:[...e.deleted,...n?[_E(n,"chat")]:[]],title:"Deleted"}),a(Op,{items:e.replaced,title:"Replaced"}),a(Op,{items:e.added,title:"Added"})]})}
o(IE,"Changes");function R0({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=B(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,m]=B(()=>new Set);O(()=>m(new Set),[e]),O(()=>yo("game\
s.removed",k=>{k?.left&&m(K=>new Set(K).add(k.id))}),[]);let f=o(()=>{i(null),r()},"close"),g=o(k=>{i(null),n(k)},"choose"),b=o(async()=>{let k={plan:null};i(k);let K;try{K=await Te(Cs,{action:"plan",
id:l.id})}catch(v){K={ok:!1,error:He(v,"overwrite games")}}if(K?.ok!==!0){f(),I.notify({kind:"error",message:K?.error||"The game could not be read."});return}i(v=>v===k?{plan:K}:v)},"overwrite"),w=o(()=>[
a(ht,{children:a(gt,{children:`You already have ${l.title}`})},"head"),a(Rt,{children:[a(U,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(U,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let k=p?ME(
p):null;return[a(ht,{children:a(gt,{children:`Overwrite ${l.title}?`})},"head"),p?a(IE,{changes:d,plan:p},"changes"):a(Fe,{quiet:!0,children:"Reading the game…"},"reading"),a(Rt,{children:[a(U,{disabled:!p||
!!k,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:k??void 0,variant:"destructive",children:k?h("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:k})]}):"Overwrite"},"overwrite"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let k=s.title.trim(),K=TE(k,c.taken.filter(P=>!u.
has(P.id)).map(P=>P.title)),v=!!k&&!K,N=o(()=>{v&&g({choice:"rename",holder:l.id,title:k})},"submit");return[a(ht,{children:a(gt,{children:"Rename"})},"head"),a(ji,{"aria-label":"Title",autoFocus:!0,onChange:o(
P=>i({title:P.target.value}),"onChange"),onFocus:o(P=>P.target.select(),"onFocus"),onKeyDown:o(P=>{P.key==="Enter"&&!P.nativeEvent?.isComposing&&(P.preventDefault(),N())},"onKeyDown"),value:s.title},"\
title"),a(Rt,{children:[a(U,{disabled:!v,onClick:N,size:"sm",title:K??void 0,variant:"default",children:K?h("span",{children:["Rename",a("em",{className:"cs-why",children:K})]}):"Rename"},"rename"),a(
U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(Ct,{open:!!(t&&d),onOpenChange:o(k=>{k||f()},"onOpenChange"),children:t&&d?a(Bt,{className:"cs-dl\
-conflict",children:o(()=>s===null?w():"title"in s?A():x(),"shown")()}):null})}o(R0,"ConflictDialog");var M0=[["game","Install game"],["game+source","Install game + source"]];function P0(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(P0,"blocker");var Gp=o(e=>kt(e,e<1e6?{unit:"KB"}:{}),"bytes");function DE(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Gp(n(t.mode)):null:[n("game")?Gp(n("game")):null,r?`${Gp(r)} with source`:null].filter(Boolean).join(", ")||null}o(DE,"sizes");function OE(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(OE,"findings");function T0({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=B(null),[c,d]=B(null),p=i?n[i.requestId]:null,u=Object.values(n).find(E=>E.kind==="install"&&E.game===t.id&&Je(E))??null,f=(t.alreadyInstalled??[]).find(E=>E.sameSource)??null,g=f?null:t.conflict??
null,b=f?.id??g?.holder.id,w=b?r.find(E=>E.id===b):null,x=w?Ir(n,w):null,A=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",y=Je(p)||Je(x)||!!u;O(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let k=o(async(E,S={})=>{let _={source:t.source,commit:t.commit,mode:E,title:t.title,identity:t.id,...S},T=await _r(e,uf,_);T.error?I.notify({kind:"error",message:T.error}):l({requestId:T.
job?.id??T.requestId,mode:E})},"install"),K=o((E,S,_,T)=>a("span",{title:_??void 0,children:a(U,{disabled:!!_||y||A,onClick:T,size:"sm",variant:E==="game"?"default":"outline",children:Je(p)&&i?.mode===
E?Tr(p):S})},E),"button"),v=!!f&&f.ref===t.source?.ref&&f.commit===t.commit,N=f?[v?K("installed","Installed","This version is installed.",null):K(f.mode,"Update",P0(t.modes?.[f.mode]),()=>k(f.mode,{holder:f.
id}))]:M0.map(([E,S])=>K(E,S,P0(t.modes?.[E]),()=>g?d(E):k(E))),P=v?[]:f?[f.mode]:M0.map(([E])=>E),M=t.containsCode&&P.includes("game+source")?h("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return h("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,h("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,DE(t,f),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:OE(t).map(E=>a("li",{children:E.message},E.message??E.code))}),h("div",{className:"cs-dl-actions",children:[...N,u&&!(Je(p)&&u.id===p.id)?h("span",{className:"cs-g\
st",children:[a("i",{}),Tr(u)]},"job"):null,M,a(U,{disabled:y,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(R0,{conflict:g,mode:c,onChoose:o(E=>{let S=c;d(null),k(S,{conflict:E})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(T0,"ReviewCard");async function Fp(e,t,n){let r=await _r(e,t,n);r.error&&I.notify({kind:"error",message:r.error})}o(Fp,"changeGame");var _0=o(e=>({update:o(t=>Fp(e,Ic,{id:t.id}),"update"),goBack:o(t=>Fp(e,cf,{id:t.id}),
"goBack"),reinstall:o(t=>Fp(e,Ic,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function GE({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(GE,"Read");function FE({job:e}){return h("article",{className:"cs-gcard",children:[a(Lo,{disabled:!0,game:null,label:e.title,title:e.title}),h("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:h("span",{className:"cs-gst warn",children:[a("i",{}),Tr(e)]})})]})]})}o(FE,"Installing");function LE({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Ir(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(Je).map(s=>`${n[s.game]??s.title}: ${Tr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(LE,"Announcer");function I0({ctx:e,cards:t=[],games:n,jobs:r}){let s=N0(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&Je(c)&&c.game!==i?.id);return h("section",{"aria-label":"Downloaded",className:"cs-dl",children:[h("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(C0,{review:s})]}),a(GE,{review:s}),i?a(T0,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(FE,{job:c},c.id))]}):null,a(K0,{ctx:e,games:n,jobs:r}),a(LE,{games:n,jobs:r})]})}o(I0,"Downloaded");function jE({hardwareOn:e,onSetUpDevice:t}){return e?h("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):h("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(U,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(jE,"DeviceStrip");function D0({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Bp([e]),s=Ol(e,{hardwareOn:t,busy:Je(e.job)||sn(r[e.id]??e.deviceOp)});return[a(Jo,{disabled:!!s,
icon:"desktop-download",run:o(()=>xi(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Dp,{surface:"bar"},"dialog")]}o(D0,"InstallButton");function UE({hardwareOn:e,onSetUpDevice:t}){
return e?h("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):h("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(UE,"DeviceChip");function zE({games:e,ops:t}){let n=e.map(r=>[r,Dl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(zE,"FlashAnnouncer");function WE({onNewGame:e}){return h("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:h("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(j,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),h("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(WE,"NewGameCard");function $E({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,m=a(p0,{ctx:e,path:t.data?.gamesDir},"folder"),f=_0(e),g=h(U,{onClick:c,size:"sm",variant:"default",children:[a(j,{name:"add",size:14}),"New game"]}),b=[a(Dp,{surface:"shelf"},"flash"),a(S0,
{ctx:e},"delete"),a(zE,{games:u??[],ops:r.ops},"announce")],w=o(y=>a(v0,{ctx:e,game:y,job:Ir(n,y),changes:f,deviceOp:r.ops[y.id]??y.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:k0,onInstall:o(
k=>xi(k,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},y.id),"card"),x=a(I0,{ctx:e,cards:(u??[]).filter(y=>y.section==="downloaded").map(w),games:u??[],jobs:n},"downloaded"),A=s?a(ft,{children:s}):null;
return s&&!u?.length?[a(ol,{title:"Your games"},"head"),h("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:A}),a("div",{children:g})]},"err")]:u?u.length?
[a(ol,{title:"Your games",children:[a(UE,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),A?a("div",{role:"alert",children:A},"err"):null,h("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),h("div",{className:"cs-shelf",children:[...u.filter(y=>y.section!=="downloaded").map(w),
a(WE,{onNewGame:c},"new")]})]},"mine"),x,m,...b]:[a(jE,{hardwareOn:i,onSetUpDevice:d},"dev"),h("div",{className:"cs-empty",children:[h("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(ft,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(U,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),m]}),a(d0,{})]},"e\
mpty"),x,...b]:[a(ol,{title:"Your games"},"head"),a(Fe,{quiet:!0,children:"Reading your games…"},"wait")]}o($E,"GamesPage");function O0({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=g0(e.ctx,e.viaProfile,e.games.data?.games),s=Bp(e.games.data?.games);return b0(e.viaProfile),a($E,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Bn("games.coverRequested",{game:i,prompt:w0}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(O0,"Games");var G0=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${J};letter-spacing:.1em\
;margin:0;
text-transform:uppercase}.cs-dl-link{align-items:center;display:flex;flex:1 1 320px;gap:8px;max-width:560px;min-width:0}.cs-dl-link input{background:var(--ui-bg-secondary);border:1px solid var(--ui-st\
roke-secondary);
border-radius:6px;color:var(--ui-text-primary);flex:1;font:12.5px ${J};height:30px;min-width:0;padding:0 10px}.cs-dl-link input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}
.cs-dl-review{align-items:start;background:var(--ui-bg-quaternary);border-radius:8px;display:grid;gap:16px;grid-template-columns:auto minmax(0,1fr);max-width:720px;padding:14px}.cs-dl-review .cover{he\
ight:144px;
image-rendering:pixelated;width:160px}.cs-dl-review h3{font:700 20px/1 ${ze};letter-spacing:.03em;margin:0;text-transform:uppercase}.cs-dl-meta{color:var(--ui-text-tertiary);font:11.5px ${J};margin:0}\

.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-actions{align-items:center\
;
display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 0 0);height:1px;ove\
rflow:hidden;
position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height\
:50vh;
overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${J};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;\

font:12px ${J};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}@container (max-width: 520px){.cs-dl-review{grid-template-columns:1fr}}`;var F0={id:"games",label:"Games",Page:O0,css:[s0,G0,i0],register:h0,listens:{"games.removed":a0},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[D0]}};async function jl(e,t){let n=await e(lf,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(jl,"readGameBuildStatus");function qE({game:e,open:t}){let n=xe({queryKey:[z,"captures",e?.id??null],queryFn:o(()=>ct(sf,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(kr,{children:He(n.error,"list captures")}):r.length?r.map(s=>h("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(kr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(qE,"Captures");function Ul({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===yt;return[h("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(bt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:h("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(Qo,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,vt(t)?null:a(Jo,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(bt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:h(U,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(j,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(bt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(U,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(j,{name:"screen-full",size:14})})})})]},"bar"),a(qE,{game:t,
open:p&&i},"caps")]}o(Ul,"EmulatorBar");function zl({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?h("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),h("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),h(U,{onClick:n,size:"sm",
variant:"default",children:[a(j,{name:"refresh",size:14}),"Load the new build"]}),a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(zl,"OverPlayer");var L0=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Wl(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Wl,"rngOf");var nt=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Et=32;function j0(e){let t=Math.ceil(e.W/Et)+1,n=Math.ceil((e.H+64)/Et)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Et)),d=Math.min(t-1,Math.floor((l.x+l.w)/Et)),p=Math.max(0,Math.floor((l.y+64)/Et)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Et));for(let m=p;m<=u;m++)for(let f=c;f<=d;f++)i[m*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(j0,"indexColliders");function lo(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Et)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Et)),d=Math.max(0,Math.floor((n.y-8+64)/Et)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Et));for(let u=d;u<=p;u++)for(let m=l;m<=
c;m++)for(let f of t[u*e.gw+m])f._st!==i&&(f._st=i,s.push(f));if(r)for(let u of r)s.push(u);return s}o(lo,"near");function Kt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
lo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?lo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)nt(t,f)&&(t.vx>0&&p+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&p>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,m=t.y;t.y+=t.vy;for(let f of c)nt(t,f)&&(t.vy>0&&u<=f.y+.01?(t.y=f.y-t.h,t.vy=0,s=f):t.vy<0&&m>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,i=f));if(!n&&t.vy>=0)for(let f of d){let g=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&u<=g+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=f)}return{ground:s,bumped:i,wall:l}}o(Kt,"physStep");function U0(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of lo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of lo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(U0,"solidAt");var co=2,z0=1e3/60,HE=150,YE=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function QE(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/co),Math.ceil((i.right-n.left)/co)])}return r}o(QE,"flatSpans");function W0({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:m,motion:f,isHidden:g,onVisibilityChange:b,onThemeChange:w}=r,x=null,A="",y="",
k="",K=null,v=null,N=null,P=0,M=null,E=null,S=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*co}px`);let _=o(()=>{K!==null&&l(K),K=null,N=null},"pause"),T=o(V=>{if(K=null,g()||
S()){_();return}P+=Math.min(100,V-(N??V)),N=V;let $=0;for(;P>=z0&&$<4;)x.step(),P-=z0,$++;$&&x.render(),K=i(T)},"frame"),C=o(()=>{if(v=null,g())return;let V={width:e.offsetWidth,height:e.offsetHeight};
if(V.width<40||V.height<40){_();return}let $=Math.ceil(V.width/co),se=Math.ceil(V.height/co),Q=!!e.querySelector?.('[data-at-flat="arrival"]'),Y=QE(e,t),ne=JSON.stringify(Y),ie=aa(e,u),oe=YE(ie.rgb);if(ie.
css!==k&&e.style.setProperty("--cs-at-bg",ie.css),k=ie.css,!x||x.W!==$||x.H!==se||A!==ne){let Re=x;if(x=n(s),x.build($,se,{flat:Y}),A=ne,t.style.width=`${$*co}px`,t.style.height=`${se*co}px`,x.attach(
t,oe),S())for(let L=0;L<90;L++)x.step();Re&&Object.assign(x,{score:Re.score,coinsGot:Re.coinsGot}),(Q||Re?.arriving)&&(x.arrive(),x.arriving=Q),x.render()}else y!==oe&&(x.setPalette(oe),x.render());!!x.
arriving!==Q&&(Q&&x.arrive(),x.arriving=Q,x.render()),y=oe,!S()&&K===null&&(K=i(T))},"sync"),R=o((V,$=!x)=>{g()||v!==null||M||($?M=p(()=>{M=null,C()}):v=c(C,V))},"schedule"),G=o(()=>{M?.(),M=null,v!==
null&&d(v),v=null},"cancelSync"),D=o(()=>{(g()||S())&&_(),!M&&(G(),R(0))},"motionChanged"),q=o(()=>{if(g())_(),e.style.removeProperty("--cs-at-bg"),k="",E?.(),E=null;else if(!E){let V=m("data-at-flat",
()=>R(HE)),$=w(()=>R(0));E=o(()=>{V(),$()},"unwatchPage")}G(),R(0,!0)},"visibilityChanged"),W=b(q);return f?.addEventListener("change",D),q(),()=>{_(),G(),E?.(),W(),e.style.removeProperty("--cs-at-bg"),
e.style.removeProperty("--cs-at-ground"),f?.removeEventListener("change",D)}}o(W0,"runAttract");function q0(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of VE(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(q0,"buildSurfaces");function VE(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of lo(e,e.sGrid,d))if(nt(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(VE,"standRuns");function JE(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of lo(e,e.sGrid,c))if(nt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(JE,"trimSpan");function uo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(uo,"surfaceAt");function Yn(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let m=i.x+10/2,f=Math.abs(s-m)>1.2?Math.sign(s-m):0;i.vx=f*1.4;let g=Kt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(u===0)continue;return{s:uo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(Yn,"simulate");function H0(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Kt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(H0,"trail");function jp(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Kt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:uo(e,r.x+10/2,r.y+28)}return null}o(jp,"landsFrom");var $0=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Y0(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(u==="walk"?0:u==="djump"?16:6),f=n.get(c.s.id);(!f||m<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:m})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of $0)r(Yn(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of $0)r(Yn(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Yn(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(Yn(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(Y0,"edgesFor");function ql(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(ql,"withoutMovers");function Q0(e){ql(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Y0(e,t))})}o(Q0,"buildEdges");function V0(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of fo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,N)=>N.y-v.y);if(!p.length)break;let u=p[0],
m=s(u.y),f=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,w=o((v,N)=>{if(v>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let P=N;P<N+3;P++)if(!t(P,v)||e.at(P,v)!==0||e.at(P,v-1)!==0||e.at(P,v-2)!==0||e.
at(P,v+1)!==0||P>0&&e.at(P-1,v)!==0&&P===N||e.at(P+1,v)!==0&&P===N+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let N of[f-1,g-1,f-3,g+1,Math.floor((f+g)/2)-1,f-4,g+2])if(w(m+v,N)){b={r:m+v,c:N};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:A}=b;for(let v=A;v<A+3;v++)e.grid[x*e.cols+v]=5;let y={x:A*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(y);let k=e.gw;for(let v=Math.
max(0,Math.floor((y.y+64)/Et));v<=Math.min(e.gh-1,Math.floor((y.y+y.h+64)/Et));v++)for(let N=Math.max(0,Math.floor(y.x/Et));N<=Math.min(k-1,Math.floor((y.x+y.w)/Et));N++)e.oGrid[v*k+N].push(y);let K={
x0:y.x,x1:y.x+y.w,y:y.y,id:e.surfaces.length};if(!JE(e,K)){i.add(u.id);continue}e.surfaces.push(K),ql(e,()=>{for(let v of e.surfaces)(v===K||Math.abs(v.y-K.y)<160&&v.x1>K.x0-160&&v.x0<K.x1+160)&&e.edges.
set(v.id,Y0(e,v))}),l++}return l}o(V0,"connect");function fo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(fo,"shortest");function J0(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(J0,"firstEdge");function X0(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let w of e.solids)if(nt({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},w))return!0;for(let w of e.oneways)if(!w.mover&&nt({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},w))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(w=>Math.hypot(w.x-b.x,w.y-b.y)<l),"crowded"),d=o((b,w)=>{let x=[];for(let A of b){
let y={x:A.x,y:A.y,w:12,h:16};if(i(y)||c(y))return null;x.push(A)}for(let A of x)w&&(A.arc=w),e.coinSpots.push(A);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));ql(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let w=e.surfaces[b],x=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=w.y+4).sort(()=>t()-.5);for(let A of x){
let y=H0(e,A.tx,w.y,A.lx);if(!y)continue;let k=[],K=null;for(let E of y)(!K||Math.hypot(E.x-K.x,E.y-K.y)>=30)&&(k.push({x:Math.round(E.x)-6,y:Math.round(E.y)-8}),K=E);let v=k.slice(1,-1).filter(E=>!i(
{x:E.x,y:E.y,w:12,h:16}));if(v.length<3)continue;let N=Math.floor((v.length-Math.min(4,v.length))/2),P={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},M=d(v.slice(N,N+Math.min(4,v.length)),P);if(M){P.coins=
M,e.arcs.push(P);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&f[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of f)b.sort(()=>t()-
.5);let g=[];for(let b=0;f.some(w=>w.length);b++){let w=f[b%4];w.length&&g.push(w.shift())}for(let b of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let w=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/w;for(let A=0;A<w&&e.coinSpots.length<m;A++){let y=b.l+A*x,k=y+x,K=k-y>=90&&t()<.6?3:2,v=30,N=t()<.25?52:0,P=(K-1)*v,M=y+P/2+t()*Math.max(
0,k-y-P);d(Array.from({length:K},(E,S)=>({x:Math.round(M+(S-(K-1)/2)*v)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let w={x:b.x,y:b.y,w:12,h:16},x=null;for(let k of e.surfaces)
b.x+6>=k.l-1&&b.x+6<=k.r+1&&k.y>=b.y+16&&(!x||k.y<x.y)&&(x=k);if(!x)return!1;let A={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(nt(A,w))return!0;let y={...A,vy:-6.6};for(let k=0;k<90;k++){if(Kt(e,y,
!1),nt(y,w))return!0;if(y.vy===0&&k>2)break}return!1})}o(X0,"placeCoins");function Z0(e,t,n,{flat:r=[]}={}){let s=Wl(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((T,C)=>T<0||T>=i||C<0||C>=l?0:d[C*i+T],"at"),u=o((T,C,R)=>{T>=0&&T<i&&
C>=0&&C<l&&(d[C*i+T]=R)},"set"),m=o(T=>c+T*24,"cellY"),f=o((T,C)=>C>=1,"free"),g=l-2;for(let T=0;T<i;T++)u(T,g,1),u(T,g+1,2);let b=new Uint8Array(i),w=o((T,C)=>{for(let R=Math.max(0,T);R<=Math.min(i-1,
C);R++)b[R]=1},"claim"),x=o((T,C)=>{for(let R=T;R<=C;R++)if(R<2||R>i-3||b[R])return!1;return!0},"open"),A=[],y=o((T,C,R)=>{for(let G=1;G<=R;G++)u(T,g-G,6),u(T+1,g-G,6);A.push({c:T,dir:C,h:R,x:T*24,y:m(
g-R),timer:60+Math.floor(s()*300)}),w(T-1,T+2)},"pipe");for(let[T,C]of r)w(Math.floor(T/24)-1,Math.ceil(C/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(y(1,1,2),w(0,4)),!b[i-3]&&!b[i-2]&&(y(i-3,-1,2),w(i-5,i-1));
let T=Math.floor(i/26);for(let C=0;C<T*3&&A.length<2+T;C++){let R=4+Math.floor(s()*(i-8));x(R-1,R+2)&&y(R,s()<.5?-1:1,2)}}let k=[];if(i>=14){let T=Math.max(1,Math.round(i/18));for(let C=0;C<T*6&&k.length<
T;C++){let G=3+Math.floor(s()*(i-6-2));if(x(G-2,G+2+1)){for(let D=G;D<G+2;D++)u(D,g,0),u(D,g+1,0);k.push({c0:G,c1:G+2-1}),w(G-2,G+2+1)}}}if(l>=9){let T=Math.floor(i/22);for(let C=0,R=0;C<T*6&&R<T;C++){
let G=2+Math.floor(s()*2),D=3+Math.floor(s()*(i-6-2*G));if(x(D-1,D+2*G)){for(let q=0;q<G;q++)for(let W=0;W<=q;W++)u(D+q,g-1-W,8),u(D+2*G-1-q,g-1-W,8);w(D-1,D+2*G),R++}}}if(l>=18){let T=Math.floor(i/30);
for(let C=0,R=0;C<T*8&&R<T;C++){let G=4+Math.floor(s()*Math.min(6,l/4)),D=4+Math.floor(s()*(i-9)),q=x(D-1,D+2);for(let W=1;W<=G+2&&q;W++)for(let V=D-1;V<=D+2;V++)(!f(V,g-W)||p(V,g-W)!==0)&&(q=!1);if(q){
for(let W=1;W<=G;W++)u(D,g-W,8),u(D+1,g-W,8);u(D-1,g-G,5),u(D+2,g-G,5),w(D-1,D+2),R++}}}let K=[],v=o((T,C,R=3)=>{for(let G=0;G<=R;G++)if(p(T,C+G)!==0&&G>0)return!1;return p(T,C)===0},"clear");{let T=[];
for(let C=g-3;C>=1;C-=3)T.push(C);T[T.length-1]>1&&T.push(1),T.forEach((C,R)=>{let G=R===T.length-1,D=(R%2?0:3)+Math.floor(s()*2),q="";for(;D<i;){let W=G?3+Math.floor(s()*3):3+Math.floor(s()*2),V=[];for(let oe=D;oe<
Math.min(i,D+W);oe++)V.push(oe);let $=o(oe=>p(oe,C-1)===0&&(C<2||p(oe,C-2)===0),"head"),se=V.filter(oe=>f(oe,C)&&p(oe,C)===0&&$(oe)&&v(oe,C,2)),Q=V.filter(oe=>f(oe,C)&&p(oe,C)===0&&$(oe)&&v(oe,C,2)),Y=s();
(G||R===0)&&(Y=0);let ne=Y<.52?"ledge":Y<.84?"brick":"qline";ne===q&&ne!=="ledge"&&(ne="ledge"),ne==="island"&&(C>g-4||Q.length<3||Q.some(oe=>!f(oe,C+1)||p(oe,C+1)!==0))&&(ne="ledge"),(ne==="brick"||ne===
"qline")&&Q.length<3&&(ne="ledge");let ie=!1;if(ne==="ledge")for(let oe of se)u(oe,C,5),ie=!0;else if(ne==="brick"){for(let Re of Q)u(Re,C,3);let oe=Q[1+Math.floor(s()*(Q.length-2))];u(oe,C,4),ie=!0}else if(ne===
"island"){for(let oe of Q)u(oe,C,1),u(oe,C+1,2);ie=!0}else{for(let oe=0;oe<Q.length;oe+=2)u(Q[oe],C,4);ie=!0}ie&&(q=ne),D+=W+(ie?2+Math.floor(s()*2):1)}})}let N=[];if(e>=300&&l>=8)for(let T of[1,-1]){
let C=Math.max(4,Math.floor(i/4)),R=[];for(let q=3;q<g-3;q++)for(let W=0;W<C;W++){let V=T>0?i-1-W:W;(p(V,q)===5||p(V,q)===3)&&p(V,q-1)===0&&p(V-T,q-1)===0&&f(V,q-1)&&R.push([V,q])}if(!R.length)continue;
let[G,D]=R[Math.floor(s()*R.length)];u(G,D-1,7),N.push({c:G,r:D-1,x:G*24,y:m(D-1),timer:100+Math.floor(s()*200),dir:-T})}let P=null;if(i>=18){for(let T=i-5;T>i-11;T--)if(p(T,g)===1&&p(T,g-1)===0&&p(T+
1,g-1)===0){P={x:T*24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let T of k){let C=g-3,R=T.c0*24-40,G=(T.c1+1)*24-8+48;for(let D=Math.floor(R/24)-1;D<=Math.ceil(G/24);D++)for(let q of[C,C-1])p(D,q)===
5&&u(D,q,0);for(let D=Math.floor(R/24)-2;D<=Math.ceil(G/24)+1;D++)for(let q of[C-2,C-3])(p(D,q)===3||p(D,q)===4)&&u(D,q,5)}let M=[],E=[];for(let T=0;T<l;T++){let C=0;for(;C<i;){let R=p(C,T);if(R===1||
R===2||R===3||R===6||R===7||R===8){let G=C;for(;G+1<i&&[1,2,3,6,7,8].includes(p(G+1,T));)G++;M.push({x:C*24,y:m(T),w:(G-C+1)*24,h:24,kind:"tile"}),C=G+1}else if(R===4){let G={c:C,r:T,x:C*24,y:m(T),active:!0,
bump:0,reset:0};K.push(G),M.push({x:G.x,y:G.y,w:24,h:24,kind:"block",ref:G}),C++}else if(R===5){let G=C;for(;G+1<i&&p(G+1,T)===5;)G++;E.push({x:C*24,y:m(T),w:(G-C+1)*24,h:8,kind:"ledge"}),C=G+1}else C++}}
let S=[];for(let T of k){let C=m(g-3);if(C<48)continue;let R=T.c0*24-40,G=(T.c1+1)*24-8,D={x:R,y:C,w:48,h:8,x0:R,x1:G,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};S.push(D),E.push(D)}let _={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:M,oneways:E,surfaces:[],edges:new Map,blocks:K,pipes:A,pits:k,movers:S,cannons:N,flag:P,rng:s,groundY:m(g)};j0(_),q0(_),Q0(_),_.steps=V0(_,f),X0(_,s),_.decos=[];for(let T=0;T<
i;T++){if(p(T,g)!==1||p(T,g-1)!==0)continue;let C=s();C<.22?_.decos.push({type:"bush",x:T*24,y:_.groundY}):C<.36?_.decos.push({type:"flower",x:T*24+4,y:_.groundY,ph:Math.floor(s()*60)}):C<.42&&_.decos.
push({type:"tree",x:T*24,y:_.groundY})}return _}o(Z0,"buildLevel");var ey={pickGoal(e){let t=this.L,n=this.girl,r=fo(t,e.id),s=[],i=o((m,f,g)=>{let b=null;for(let w of t.surfaces)m>=w.x0-2&&m<=w.x1+2&&w.y>=f&&w.y-f<=g&&(!b||w.y<b.y)&&(b=w);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let f=i(m.x+6,m.y+16,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"\
coin",ref:m,s:f,x:m.x+6,jump:m.y+16<f.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let f=m.live.filter(b=>b.on).length;if(!f||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&s.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let f=i(
m.x+24/2,m.y+24,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"block",ref:m,s:f,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let f=i(m.x+11,m.y+m.h-1,40);if(!f)continue;
let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"item",ref:m,s:f,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let f=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,f/2400);if(g<.25)continue;let b=Math.abs(m.y-t.groundY)<1,w=(t.groundY-m.y)/t.groundY;s.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(b?1.5:1+.35*w),cost:r.dist.get(m.id),
far:!0})}let p=null,u=-1;for(let m of s){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let f=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));f>u&&(u=f,p=m)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let f=l.y+28,g=Kt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&nt(l,p)){if(!(r.stompable&&l.vy>0&&f<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,w=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!nt(l,w))&&!!uo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(jp(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(jp(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:uo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?uo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=Yn(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=fo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:uo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of u)if(d.box?this.safeJump(r,s,m,d.box):(()=>{let f=Yn(
t,r,s,"jump",m);return f&&f.s&&f.rise>=d.need})()){p=m;break}if(p===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let m=u.
x-r;Math.abs(m)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=fo(t,c.id),e.pathsFrom=c.id);let m=J0(
e.paths,c.id,u.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,m=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let b of f){let w=Yn(t,r,s,"jump",r+b);if(w&&w.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
m*40,-m*40,m*70,-m*70]){let w=Yn(t,r,s,"walk",r+b);if(w&&w.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Kt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&nt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)nt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var ty={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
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
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;U0(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),nt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!nt(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};nt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,nt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var ny={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Hl={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:ny,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:ny,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var XE=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Up=XE.map(e=>[...e].reverse().join("")),ZE=22,Yl=12,Ql=15,zp=o(([e,t])=>[ZE-1-e,t],"ngM"),Wp={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(zp),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(zp),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(zp)},ry=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],eK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function iy(){return Array.from({length:40},()=>Array(30).fill("."))}o(iy,"ngGrid");function Qn(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(Qn,"ngPut");function vi(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&Qn(e,n+l,r+i,s[l])})}o(vi,"ngStamp");function $p(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;Qn(e,t,n,i),!(t===r&&n===s);){let m=2*u;m>=c&&(u+=c,t+=d),m<=l&&(u+=l,n+=p)}}o($p,"ngLine");function Ai(e,t,n,r,s,i){
$p(e,t,n,r,s,i),$p(e,t+1,n,r+1,s,i)}o(Ai,"ngThick");var Vl=o(e=>e*Math.PI/180,"ngRad");function oy(e,t,n,r,s,i){let l=e+Math.sin(Vl(n))*s,c=t+Math.cos(Vl(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Vl(
d))*i,ey:c+Math.cos(Vl(d))*i}}o(oy,"ngLimb");function ay(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(ay,"ngOutline");function Jl(e,t,n=()=>!0){let r=iy();t(r),ay(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Jl,"n\
gLayer");var mo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function sy(e){let t=iy(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(M=>{let[E,S]=e.legs[M];return{k:M,...oy(n+(M==="f"?1:-2),i,E,-S,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(M=>M.ey)):-e.lift;i+=c;for(let M of l)M.ky+=c,M.ey+=c;let d=e.lean||0,p=i-2,u=p-ry.length,m=u+1,f=n-Yl+d,g=u-Up.length+1+(e.lag||0),b=o(M=>{let E=n+d+(M==="\
f"?mo.dx:-mo.dx),[S,_]=e.arms[M];return{sx:E,...oy(E,m+1,S,_,mo.upper,mo.fore)}},"arm"),w=o((M,E)=>{let S=mo.thick?Ai:$p,_=mo.ink||"W";S(M,E.sx,m+1,E.kx,E.ky,_),S(M,E.kx,E.ky,E.ex,E.ey,_),mo.hand&&Qn(
M,E.ex,E.ey+1,"W")},"drawArm"),x=o((M,E,S)=>{let _=Math.round(E.ex),T=Math.round(E.ey)+1;for(let C=-1;C<=(S?2:1);C++)Qn(M,_+C,T,"K");Qn(M,_,T-1,"K"),Qn(M,_+1,T-1,"K")},"shoe"),A=Up.slice(Ql),y=A.map(M=>M.
slice(0,Yl-1)),k=A.map(M=>".".repeat(Yl-1)+M.slice(Yl-1));vi(t,y,f,g+Ql);let K=b("b");Jl(t,M=>w(M,K));let v=l[0];Jl(t,M=>{Ai(M,n-2,i,v.kx,v.ky,"W"),Ai(M,v.kx,v.ky,v.ex,v.ey,"W")}),x(t,v,!1),vi(t,eK[e.
skirt||"still"],n-6,p),vi(t,ry,n-5+d,u);let N=l[1];if(Jl(t,M=>{Ai(M,n+1,i+1,N.kx,N.ky,"W"),Ai(M,N.kx,N.ky,N.ex,N.ey,"W")},(M,E,S)=>!(S==="K"&&E<i+1)),x(t,N,!0),vi(t,Up.slice(0,Ql),f,g),vi(t,k,f,g+Ql),
e.blink)for(let[M,E]of Wp.open)Qn(t,f+M,g+E,"W");if(e.eyes==="x"){for(let[M,E]of Wp.hurtW)Qn(t,f+M,g+E,"W");for(let[M,E]of Wp.hurtK)Qn(t,f+M,g+E,"K")}let P=b("f");return Jl(t,M=>w(M,P)),ay(t),t.map(M=>M.
join(""))}o(sy,"ngDraw");var tK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function ly(){let e={};for(let[t,n]of Object.entries(tK))e[t]=Array.isArray(n)?n.
map(sy):sy(n);return e}o(ly,"ngFrames");var cy=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],dy=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],py=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],qp=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],uy=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],fy=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Hp=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],my=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var hy=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],gy=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],by=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],xy=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],yy=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],wy=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Xn(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(Xn,"canvas");function Jn(e,t){let n=Xn(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(Jn,"sprite");function nK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(nK,"outlined");function Vn(e,t){let n=Jn(e,t);return[n,vy(n)]}o(Vn,"pair");function vy(e){let t=Xn(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(vy,"flipped");var rK=ly();function Ay(e){let t=Hl[e],n=o((i,l)=>{let c=i[0].length+2,d=Jn([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
nK(d,t.girlLine),[d,vy(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(rK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:hy.map(i=>Vn(i,t.bug)),bugFlat:Vn(gy,t.bug),spiny:by.map(i=>Vn(i,t.spiny)),blob:xy.map(i=>Vn(i,t.blob)),blobFlat:Vn(yy,t.blob),bat:wy.map(i=>Vn(i,t.bat)),bullet:Vn(dy,t.bullet),cannon:Vn(
uy,t.cannon),coin:cy.map(i=>Jn(i,t.coin)),coinHud:Jn(fy,t.coin),wing:Vn(py,t.wing),heart:Jn(Hp,{K:t.hud[0],R:t.hud[2]}),heartOff:Jn(Hp,{K:t.hud[0],R:t.hud[4]}),spark:my.map(i=>Jn(i,{W:t.spark})),q:Jn(
qp,{K:t.block[3]}),qHi:Jn(qp,{K:t.block[2]})}}o(Ay,"makeSprites");var oK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},sK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},ki=new Map;function ky(e,t){return ki.has(e)||(ki.size>300&&ki.clear(),ki.set(e,t())),
ki.get(e)}o(ky,"remember");function Xl(e,t){return ky(`t|${e}|${t}`,()=>{let n=Xn(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(oK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(Xl,"pixelText");function Sy(e,t){return ky(`s|${e}|${t}`,()=>{let n=Xn(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=sK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(Sy,"smal\
lText");function Ey(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=Xl("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=Xl("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=Xl("DEMO PLAY",n.hud[3]),u=Xl("WORLD 1-1",n.hud[1]),m=r-6-p.width;e.frame%70<48&&t.drawImage(p,m,s+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<m-8&&t.drawImage(d,f,s+2),r>420&&
l+14+u.width<f-12&&t.drawImage(u,l+14,s+2)}o(Ey,"drawHud");var iK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),Ky={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=Hl[e],this.spr=Ay(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=Xn(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=Xn(n,r),i=s.getContext("2d");{let m=t.sky.length,f=i.createImageData(n,r),g=t.sky.map(iK);for(let b=0;b<
r;b++){let w=b/r*m,x=Math.min(m-1,Math.floor(w)),A=w-x;for(let y=0;y<n;y++){let k=x;x<m-1&&A>.78&&(k=(y+b)%2===0?x+1:x),x<m-1&&A>.9&&(k=x+1-((y+b*3)%4===0?1:0));let K=(b*n+y)*4,v=g[k];f.data[K]=v[0],f.
data[K+1]=v[1],f.data[K+2]=v[2],f.data[K+3]=255}}if(i.putImageData(f,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let w=b/4%2*2;w<n;w+=4)i.fillStyle=t.dither,i.fillRect(w,b,1,1);if(t.moon){let b=Math.round(
n*.84),w=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let A=-9;A<=9;A++)A*A+x*x<=81&&(A+4)**2+(x-2)**2>40&&i.fillRect(b+A,w+x,1,1)}}if(this.stars=[],t.stars){let m=Math.
round(n*r/1500);for(let f=0;f<m;f++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((m,f,g,b,w,x)=>{i.fillStyle=x;for(let A=0;A<n;A++){let y=Math.round(f+m*(.5+.5*Math.sin(A*g+w))+m*.35*Math.sin(A*b+w*2));i.fillRect(A,l-y,1,y)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=Xn(n,r),p=d.getContext("2d"),u=o(m=>m===1||m===2||m===3||m===4||m===6||m===7||
m===8,"isSolidTop");for(let m of e.decos)m.type==="tree"&&this.drawTree(p,m.x,m.y);for(let m=0;m<e.rows;m++)for(let f=0;f<e.cols;f++){let g=e.at(f,m),b=f*24,w=e.oy+m*24;g===1?this.drawGround(p,b,w,!u(
e.at(f,m-1)),e.at(f-1,m)===0,e.at(f+1,m)===0):g===2?this.drawDirt(p,b,w,e.at(f-1,m)===0,e.at(f+1,m)===0,m<e.gTop&&e.at(f,m+1)===0):g===3?this.drawBrick(p,b,w):g===5?this.drawLedge(p,b,w,e.at(f-1,m)!==
5,e.at(f+1,m)!==5):g===8&&this.drawStone(p,b,w)}for(let m of e.pipes)this.drawPipe(p,m.x,m.y,m.h);for(let m of e.cannons)this.drawCannon(p,m.x,m.y,m.dir);e.flag&&this.drawPole(p,e.flag);for(let m of e.
decos)m.type==="bush"&&this.drawBush(p,m.x,m.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.spr,s=this.frame;e.imageSmoothingEnabled=!1,e.clearRect(0,0,this.W,this.H),e.drawImage(this.bg,0,0);for(let l of this.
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(Sy(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||Ey(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Si=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Wl(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Z0(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=fo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Kt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Si.prototype,ey,ty,Ky);var Ny={id:"platformer",css:[L0],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=W0({host:e,canvasEl:r,
makeWorld:o(i=>new Si(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var Zl=[Ny];var Cy=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var By=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Ry=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${J};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-pad.cs-opt-open>:not(.cs-bg):not(.cs-opt\
){
visibility:hidden}.cs-opt{inset:0;pointer-events:none;position:absolute}.cs-opt-box{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:color-mix(in srgb\
,var(--ui-bg-editor)
72%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:34px auto 0;max-width:820px;outline:none;padding:30px 40px;pointer-\
events:auto;
position:sticky;top:92px;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${ze};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var\
(--ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${ze};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${ze};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:h\
idden;
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${J};letter-spacing:.\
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${ze};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${J};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${ze};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${J};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${ze};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${J};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var My=`@media(prefers-reduced-motion:no-preference){.cs-page[data-first-run-handoff] .cs-b-new{animation:cs-first-game-enter .65s ease-out both}@keyframes cs-first-game-enter{from{opacity:0}to{opacit\
y:1}}}.cs-refresh{
border:0;background:transparent;color:var(--ui-text-secondary);cursor:pointer;padding:4px}.cs-top{align-items:center;background:var(--ui-bg-editor);border-bottom:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:24px;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);padding:14px clamp(16px,3.5cqi,64px);position:sticky;top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primar\
y);
cursor:pointer;font:700 18px/.9 ${ze};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${J};gap:7px;letter-spacing:.12em;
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
display:inline-flex;font:400 11px/1 ${J};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgro\
und:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${J};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${J};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:v\
ar(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var Py=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${J};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui\
-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${J};letter-spacing:.08em}.cs-upd-r\
elh
span{color:var(--ui-text-tertiary);font:11px ${J}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${J};letter-spacing:.14em;
padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${J};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;height\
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
${J};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var ec="",Yp=new WeakMap,Ty="hermretro-page-style";function aK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Il,My,Py,Ry,By,...Zl.flatMap(n=>n.css??[]),...e.flatMap(
t),Cy].join("")}o(aK,"composeStyles");function _y(e){ec=aK(e)}o(_y,"installPageStyles");function tc(){return ce(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Yp.get(e);if(!t){let n=e.
getElementById(Ty);n||(n=e.createElement("style"),n.id=Ty,e.head.appendChild(n)),t={count:0,node:n},Yp.set(e,t)}return t.node.textContent!==ec&&(t.node.textContent=ec),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),Yp.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:ec}):null}o(tc,"PageStyle");var Iy=me(!0),Zn=me(0),Ei=me({}),nc=me({}),ms=new Map,rc=new Set,Qp=o(e=>`side:${e}`,"sideSurface"),Dy=o(e=>`${z}.emulator.${e}`,"sideKey");var oc=o((e,t)=>nc.set({...nc.get(),[e]:t}),"wait");function sc(e,t){if(!t||typeof I.openWorkspace!="function")return!1;let n=Dy(t.id),r=Qp(t.id),s=document.documentElement.dataset.shell==="portal";s?
oc(t.id,!0):Ft(r);try{let i=I.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(j,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(cK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{ms.delete(t.id),oc(t.id,!1),hn(r)},"onClose")});return ms.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return oc(t.id,!1),hn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(sc,"openSideEmulator");function lK(e){let[t,n]=B(typeof ResizeObserver!=
"function");return O(()=>_t(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(lK,"useOnScreen");function cK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===yt,i=Qp(r),l=Z(Gt),c=Z(Zn),[d]=B(()=>typeof I.
paneVisibility=="function"?I.paneVisibility(n):Iy),p=F(null),u=lK(p),m=Z(d)!==!1&&u,f=!!Z(nc)[r],g=l===i,b=g&&m&&!s;O(()=>{m&&(f||l===null)&&(oc(r,!1),Ft(i))},[l,m,f]),O(()=>()=>hn(i),[]);let w=xe({queryKey:[
z,"gameBuildStatus","side",r],queryFn:o(()=>jl(ct,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=F({checking:b,tick:c}),A=w.data?.code==="NO_GAME";O(()=>yo("games.removed",
Y=>Y?.id===r&&void w.refetch?.()),[r]),O(()=>{A&&!w.isError&&!w.isFetching&&ms.get(r)?.()},[A,w.isError,w.isFetching]),O(()=>{let Y=x.current;x.current={checking:b,tick:c},b&&(!Y.checking||c!==Y.tick)&&
w.refetch?.({cancelRefetch:Y.checking})},[b,c]);let y=s?Ui:w.data?.game??(w.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[k,K]=B(0),[v,N]=B(null),[P,M]=B(!1),E=Z(Ei)[r]??null,S=F(E?.seq??0),[_,T]=B(
null);O(()=>{let Y=E?.seq??0;Y!==S.current&&(S.current=Y,N(null),K(ne=>ne+1))},[E?.seq]);let C=E?.note&&_!==E.seq?E.note:null,{player:R,opened:G}=ts({scope:"side",id:r,reload:k,game:w.data?.game,queryFn:o(
async()=>(await Tt(Pn,{id:r},3e4)).data,"queryFn"),enabled:g}),D=F(null),q=F(null),W=w.isError?null:Xo(w.data?.game,R.data),V=!!(g&&W&&v!==W),$=g&&R.data?.url?`${G}:${R.data.url}`:null,se=ir({ctx:e,frameKey:$,
frameRef:D,onAnnotate:o(Y=>il(e,y,Y),"onAnnotate"),scopeRef:p,visible:g&&m}),Q=!!w.data?.device?.hardwareEnabled;return h("div",{className:"cs-page cs-side","data-page":"emulator",ref:p,children:[a(tc,
{},"style"),...g?[a(Ul,{capturesOpen:P,ctx:e,focused:se.focused,game:y,hardwareOn:Q,onAsk:o(()=>al(e,y,se.snap),"onAsk"),onFull:o(()=>{q.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onToggleCaptures:o(
()=>M(Y=>!Y),"onToggleCaptures"),player:R},"bar"),C?h("div",{className:"cs-side-note",role:"note",children:[a(j,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:C}),a("button",
{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>T(E.seq),"onClick"),title:"Dismiss",type:"button",children:a(j,{name:"close",size:12})})]},"note"):null,a(Sr,{game:y,onRefresh:o(()=>K(
Y=>Y+1),"onRefresh"),player:R,refreshing:R.isFetching},"notice"),a(Er,{ctx:e,frameKey:$,frameRef:D,game:y,player:R,ready:se.frame.ready,stageRef:q,visible:!0,over:a(zl,{game:y,onLater:o(()=>N(W),"onLa\
ter"),onReload:o(()=>K(Y=>Y+1),"onReload"),rebuilt:V},"over")},"player")]:[a(Zo,{onBring:o(()=>Ft(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(cK,"SideEmulator");function Oy({ctx:e,game:t,canMovePlayer:n}){let r=typeof I.openWorkspace=="function";return h("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?h(U,{onClick:o(()=>{n()&&sc(e,t)&&document.documentElement.dataset.shell==="portal"&&Eo("page",()=>I.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(Oy,"SideEmulatorRow");function dK(e){let t=e?.name==="tool_call"?Xt(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Os||e.error)return null;let n=xn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(dK,"presentedGame");function Gy(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
rc.has(p))return!1;rc.add(p);let u=Ei.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let f={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Ei.set(
{...u,[t]:f}),Bn("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),Zn.set(Zn.get()+1),i||wd()===t?!1:sc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(Gy,"presentGame");
var pK=dn();function Fy(e){let t=pK(e,()=>{rc.clear();for(let l of[...ms.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?Xt(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(gm.has(p))Zn.set(Zn.get()+1);else if(p===Os){let u=dK(c);u&&Gy(e,u,{fromBuild:u.buildConversation===!0||js(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;Zn.set(Zn.get()+1);let p,u=s;try{p=(await Tt($i,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let m=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),f=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of f)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>m&&g.set(b.gameId,b);for(let b of g.values()){let w=b.buildConversation===!0||js(b.sessionId)||js(b.conversationId);Gy(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:w,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(Fy,"watchBuilds");function Ly({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=Oe(es);return[a(Ul,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Sr,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(Ly,"Emulator");function jy({shell:e}){let{player:t}=e;return a(zl,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(jy,"EmulatorOverPlayer");var Uy=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${J};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${J};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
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
margin:0 auto;max-width:560px;padding:24px}`;function uK({shell:e,canMovePlayer:t}){return a(Oy,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(uK,"BelowPlayer");function fK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(fK,"EmulatorBadge");var zy={id:"emulator",label:"Emulator",Page:Ly,Badge:fK,pad:"flush",BelowPlayer:uK,OverPlayer:jy,css:[Uy],register:Fy,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Ni={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Gr=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function ho(e){if(!Gr(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(ho,"d\
uration");var Ci=o(e=>Gr(e)?`$${e.toFixed(2)}`:"—","usd"),mt=o(e=>Gr(e)?e.toLocaleString("en-US"):"—","count");function ic(e){return Gr(e)?e<1e4?mt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(ic,"compact");function Nt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Nt,"batchTitle");var Jp={gbdk:"GBDK",gbstudio:"GB Studio"},En=o(e=>Gr(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),It=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:ho},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:Ci},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:mt},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:mt},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:mt}],Ki=o((e,t)=>Gr(e.of(t))?e.of(t):null,"reported"),Vp=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),ac=o(e=>Vp(e)===0,"isRanked");
function Xp(e,t){let n=t.filter(r=>ac(r)&&Ki(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(Xp,"best");function Wy(e,t,n){let r=Math.max(0,...n.map(i=>Ki(e,i)??0)),s=Ki(e,t);
return s===null||r===0?0:s/r}o(Wy,"share");function $y(e,t,n){let r=o(s=>Ki(t,s),"value");return[...e].sort((s,i)=>Vp(s)-Vp(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o($y,"boardOrder");
var qy=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Gr(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Hy(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>Ki(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(It[0]),usd:n(It[1])}}o(Hy,"totals");var mK=[{label:"\
Fastest",metric:It[0]},{label:"Cheapest to finish",metric:It[1]},{label:"Fewest mistakes",metric:It[3]}],Yy=o(e=>mK.map(({label:t,metric:n})=>({label:t,run:Xp(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Qy(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Gr(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(Qy,"toolRows");function Zp(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Ni.stopped:
`${t} of ${e.runs.length} finished`}}o(Zp,"batchState");function lc({batch:e}){let{state:t,told:n}=Zp(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(lc,"BatchState");function eu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=xe({enabled:s,queryKey:[z,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(ju,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(eu,"useCover");function cc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>et(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(cc,"run\
Labels");function hs({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=eu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Ln,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?Ni[r.state]:"No game"})}o(hs,"RunCart");function gs({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),h("span",{className:"cs-bm-by",children:[a(Wt,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(gs,"RunName");var dc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Ni[e.state]??e.state}),"RunState");function pc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=eu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=et(r.model);return a(
Ln,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(pc,"StripCart");function Vy({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=Fo(),d=Nt(n),p=En(n);return h("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,h("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(pc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(lc,{batch:n})]})}o(Vy,"BatchRow");function Dt({call:e,store:t,reread:n}){let[r,s]=B(!1),[i,l]=B(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Dt,"useStoreChange");function uc({target:e,store:t,reread:n,onDeleted:r}){let s=Dt({call:e.call,store:t,reread:n}),[i,l]=B(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Fu,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(Ct,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?h(Bt,{children:[a(ht,{children:a(gt,{children:`Delete ${i.title}?`})}),a(Rt,{children:[a(U,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(U,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(uc,"useDeleteBatches");var hK=8;function Jy({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=B(null),u=(d??[]).filter(w=>r.some(x=>x.id===w&&x.state!=="running")),m=o(w=>p(u.includes(
w)?u.filter(x=>x!==w):[...u,w]),"tick"),f=uc({target:e,store:t,reread:n,onDeleted:o(w=>{p(x=>x?.filter(A=>!w.includes(A))??null),c(w)},"onDeleted")}),g=o(()=>{let w=u.length===1?r.find(x=>x.id===u[0]):
null;f.ask(u,w?Nt(w):`${u.length} batches`)},"askDelete"),b=d?[a(U,{disabled:f.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(U,{disabled:u.
length<2||u.length>hK,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(U,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(U,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return h("div",{className:"cs-bm-all-batches",children:[h("div",{className:"\
cs-bm-top",children:[a(U,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(w=>a(Vy,{batch:w,onOpen:o(()=>i(w.id),"onOpen"),onTick:d?()=>m(w.id):null,store:t,target:e,ticked:u.includes(w.id)},w.id))}),f.dialog]})}o(
Jy,"AllBatches");var gK=5,Xy=212,bK=40,xK=6,yK=o(e=>Math.max(0,Math.min(xK,Math.floor((e+bK)/Xy)-1)),"stacksThatFit");function wK({target:e,store:t,batch:n,onOpen:r}){let[s,i]=Fo(),l=Nt(n);return h("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,gK).map(c=>a(pc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),h("button",{"aria-lab\
el":`${l}, ${En(n)}, ${Zp(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(lc,{batch:n})]})]})}o(wK,"BatchStack");function Zy({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=F(null),[l,c]=B(5*Xy);return O(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),_t(p,d)},
[]),h("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,yK(l)).map(d=>a(wK,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),h("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(Zy,"BatchShelf");var tu="benchmark",vK=2e4,AK=3e3,ew=o(e=>Ft(tu,e),"takePlayer"),Bi=o(({onClick:e})=>h(U,{onClick:e,size:"sm",variant:"default",children:[a(j,{name:"play",size:14}),"Play"]}),"PlayButton");function tw({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=Z(Gt)===tu,[d,p]=B(0),[u,m]=B(null),f=F(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};O(()=>()=>hn(tu),[]);
let b=F(c);O(()=>{c?b.current=!0:b.current&&l()},[c]);let[w,x]=B({attempt:-1}),A=w.attempt===d?w:{isFetching:!0};O(()=>{let M=c;return M&&t.call(qu,{store:n,batch:r.id,run:s.folder}).then(E=>({data:E?.
ok?E:{error:E?.error||"This game could not be played."}}),E=>({isError:!0,error:E})).then(E=>M&&x({attempt:d,...E})),()=>{M=!1}},[d,c]);let y=c&&A.data?.url?`${d}:${A.data.url}`:null,K=ir({ctx:e,frameKey:y,
frameRef:f,visible:c}).frame.ready,v=o(()=>p(M=>M+1),"again"),N=F({heard:!1,wait:null});O(()=>{let M=N.current={heard:!1,wait:null},E=o(S=>{f.current&&S.source===f.current.contentWindow&&S.data?.cs===
zt.LISTENING&&(M.heard=!0)},"listen");return window.addEventListener("message",E),()=>{window.removeEventListener("message",E),clearTimeout(M.wait)}},[y]);let P=o(()=>{let M=N.current,E=o(()=>{M.heard||
m(y),M.heard=!1},"judge");clearTimeout(M.wait),M.heard?E():M.wait=setTimeout(E,AK)},"onLoad");return O(()=>{if(!y||K)return;let M=setTimeout(()=>m(y),vK);return()=>clearTimeout(M)},[y,K]),h("div",{className:"\
cs-bm-play",children:[h("div",{className:"cs-bm-top",children:[a(U,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Sr,{game:g,onRefresh:v,
player:A,refreshing:A.isFetching}),y&&u===y?a("div",{className:"cs-rp-stage",children:h("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Bi,{onClick:v})]})}):a(Er,{ctx:e,frameKey:y,frameRef:f,game:g,onLoad:P,player:A,ready:K,visible:!0})]})}o(tw,"PlayView");var kK=[1,2,3,4,5];function fc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Dt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(Qu,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return h("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:kK.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(fc,"Stars");var nw=o(e=>e.stopPropagation(),"keep"),SK={key:"time",down:!1};function EK({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return h("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Wy(e,t,n)*100)}%`}})})]})}o(EK,"Measure");function KK({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return h("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...It.map(s=>t?r(s.label):r(h("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(j,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(KK,"Head");function NK({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:nw,role:"cell",children:!i&&r.result?a(fc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:nw,role:"cell",children:r.game?.playable?a(Bi,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(NK,"After");function rw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=SK,onSort:p,onRun:u,onPlay:m,refresh:f,reread:g}){let b=It.
find(y=>y.key===d.key),w=c?r:$y(r,b,d.down),x=new Map(It.map(y=>[y.key,c?null:Xp(y,r)]));return h("div",{className:"cs-bm-board",role:"table",children:[a(KK,{onSort:o(y=>p({key:y,down:d.key===y&&!d.down}),
"sortBy"),running:c,sort:d}),...w.map((y,k)=>h("div",{className:"cs-bm-row","data-state":y.state,onClick:o(()=>u(y.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&ac(y)?k+1:""}),a("span",{role:"cell",children:a(hs,{batch:n.id,label:s.get(y.folder),run:y,store:t,target:e})}),h("div",{className:"cs-bm-who",role:"rowheader",children:[a(gs,{catalog:i,label:s.
get(y.folder),marks:l,run:y}),a(dc,{run:y})]}),...It.map(K=>a(EK,{metric:K,off:!c&&!ac(y),run:y,runs:r,top:x.get(K.key)===y},K.key)),a(NK,{batch:n,label:s.get(y.folder),onPlay:m,refresh:f,reread:g,run:y,
running:c,store:t,target:e})]},y.folder))]})}o(rw,"Board");var ow="Other",sw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],CK=o(e=>sw.find(([,t])=>t.test(e))?.[0]??ow,"kindOf"),BK=o(e=>e.reduce((t,n)=>t+n,0),"total");function iw(e){let t=Qy(e);return[...sw.map(([n])=>n),ow].map(n=>({name:n,tools:t.
filter(r=>CK(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>BK(n.tools.map(i=>i.counts[s])))}))}o(iw,"toolKinds");var RK=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function MK({kind:e,runs:t,most:n,open:r,onToggle:s}){return[h("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:h("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(j,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:RK(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>h("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(MK,"kindRows");function aw({runs:e,labels:t,open:n=[],onOpen:r}){let s=iw(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:h("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:h("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>MK({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(aw,"ToolTable");function PK({target:e,store:t,batch:n,labels:r,onRun:s}){let i=Yy(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>h("div",{children:[a(hs,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(PK,"Verdicts");
function TK({batch:e,runs:t}){let n=Hy(t),r=e.effort?Un.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",ho(n.seconds)],["Cost",
Ci(n.usd)]].filter(Boolean);return h("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>h("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(TK,"Asked");function lw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:m,onPlay:f,onRun:g,refresh:b,reread:w,again:x}){let A=Dt(
{call:t.call,store:n,reread:w}),y=uc({target:t,store:n,reread:w,onDeleted:m}),k=A.busy||y.busy,K=A.problem||y.problem,v=r.state==="running",N=Zt(v),{runs:P}=r,M=P.filter(C=>!["waiting","running"].includes(
C.state)).length,E=v?P.map(C=>qy(C,N)):P,S=o(async()=>{await A.ask(Ju,{batch:r.id}),b()},"stop"),_=o(async()=>{let C=await A.ask(Uu,{batch:r.id});C&&await Ar(e,C.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),T=o(async()=>{let C=await A.ask(Wi,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:P.
map(({provider:R,model:G})=>({provider:R,model:G})),effort:r.effort,turns:r.turns});C?x.started(C.batch):b()},"runAgain");return h("div",{className:"cs-bm-batch",children:[h("div",{className:"cs-bm-le\
ad",children:[h("div",{className:"cs-bm-top",children:[h("div",{className:"cs-bm-named",children:[a(U,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Nt(
r)}),a("span",{className:"cs-bm-note",children:En(r)})]}),h("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(M+1,P.length)}\
 of ${P.length}`:r.state}),v?a(U,{disabled:k,onClick:S,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(U,{disabled:k,onClick:_,size:"sm",variant:"outline",children:"Export"}),v?null:a(U,{disabled:k,
onClick:o(()=>y.ask([r.id],Nt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(U,{disabled:k||x.off,onClick:T,size:"sm",variant:"default",children:"Run again"})]})]}),a(TK,{batch:r,
runs:E})]}),K?a("p",{className:"cs-bm-note",role:"alert",children:K}):null,v?null:a(PK,{batch:r,labels:s,onRun:g,store:n,target:t}),a(rw,{batch:r,catalog:i,labels:s,marks:l,onPlay:f,onRun:g,onSort:o(C=>p(
{sort:C}),"onSort"),refresh:b,reread:w,running:v,runs:E,sort:c.sort,store:n,target:t}),v?null:a(aw,{labels:s,onOpen:o(C=>p({open:C}),"onOpen"),open:c.open,runs:P}),y.dialog]})}o(lw,"BatchView");var _K="custom";function mc(e){let t=xe({...oa(Me(),[z,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ae(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==_K&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(mc,"useCatalog");var dw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),pw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function IK(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(It.map(c=>[c.key,
dw(l.map(c.of).filter(pw))])),rating:dw(i.map(c=>c.rating).filter(pw))}})}o(IK,"modelRows");var DK=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function uw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=xe({queryKey:[z,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Lu,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ae(()=>l.data?.ok?l.data.batches.map(f=>({...f,kind:f.kind??"gbstudio"})):null,[l.data]),d=ae(()=>IK(c??[]),[c]),p=ae(()=>cc([...new Map(d.map(f=>[f.run.folder,f.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(U,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?h("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(f=>h("li",{children:[a("b",{children:Nt(f)}),a("span",{className:"cs-bm-note",children:En(f)}),a("span",{className:"cs-bm-note",children:Jp[f.kind]})]},
f.id))}),a("div",{className:"cs-bm-scroll",children:h("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:h("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...It.map(f=>a("th",{scope:"col",children:f.label},f.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(f=>h("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(gs,{catalog:r,label:p.get(f.run.folder),marks:s,run:f.run},"name"),a("span",{className:"cs-bm-note",children:Jp[f.kind]},"kind")]})}),a("td",{children:`${mt(f.finished)} of ${mt(
f.runs)}`}),...It.map(g=>a("td",{className:DK(d.filter(b=>b.kind===f.kind),g.key)===f?"best":"",children:f.values[g.key]===null?"—":g.show(f.values[g.key])},g.key)),a("td",{children:f.rating===null?
"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[m,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Fe,{quiet:!0,children:"Reading the batches…"},"wait")]}o(uw,"CompareVie\
w");var fw=o((e,t)=>e.map((n,r)=>a($t,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function mw({items:e,running:t}){let n=Wn(e);return n.flatMap((r,s)=>{let i=ni(r,null),l=t&&
s===n.length-1;return[...fw(i.intro,`i${r.key}`),i.entries.length||l?a(li,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...fw(i.outro,`o${r.key}`)]})}o(mw,"SimpleChat");var OK=6,GK=600,FK=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,nu=o(e=>e<10?`${e.toFixed(1)} s`:ho(e),"stepSeconds");function LK(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(LK,"sentCode");function jK(e){let t=xn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(jK,"returnedCode");function UK(e){let t=e.split(FK);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(UK,"colored");function hw({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=B(!1),c=e.split(`
`,OK).join(`
`).slice(0,GK),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?UK(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(hw,"Clamped");var gw=o(({label:e,children:t})=>h("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),bw=rr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=B(null),m=p??{args:t,returned:n},f=LK(e,m.args),g=ae(()=>typeof m.returned=="string"&&m.returned?jK(m.returned):null,
[m.returned]),b=s&&!p?async()=>{let w=await s();return u(w),!!w}:null;return h("div",{className:"cs-bm-io","data-state":l,children:[h("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?h("span",{children:["running ",a(Go,{since:c})]}):typeof d=="number"?a("span",{children:`took ${nu(d)}`}):null,g?a("span",{children:`returned ${ic(r??n.length)} characters`}):null]}),a(gw,
{label:"Sent",children:f?a(hw,{code:f,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(gw,{label:"Returned",children:a(hw,{bad:l==="failed",code:g,more:b})}):null]})});var zK=[];function WK(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(ro,{at:e.startedAt,since:t,children:h("div",{className:"cs-bm-step",children:[
a(Zr,{assets:zK,named:!0,tool:e}),a(bw,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(WK,"stepView");function $K(e){return a(ro,{children:h("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${nu(e.took)}`}):null]})},`call${e.number}`)}o($K,"callView");function qK(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>WK(s,n,r)):e.kind==="call"?$K(e):e.kind==="thought"||e.
kind==="assistant"?a(ro,{at:e.at,since:n,children:a(gl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(qK,"itemView");function xw({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>qK(s,i,n,r))})})}o(xw,"TechnicalChat");var HK=2e3,YK=200,QK=32e3,VK=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function JK(e){let{message:t,notLoaded:n}=ue(e);return n||e?.code===4007||VK.test(t.trim())}o(JK,"ref\
used");function XK(e,t,n){let[r,s]=B([]),[i,l]=B(!1),c=F(e.call),d=F({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,O(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,m=null,f=0,g=o(async()=>{let b=!1;try{for(;!b;){let w=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:YK,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=w?.rows??[];p.rows=w?.reset?[...x]:[...p.rows,...x],p.cursor=w?.next_cursor??p.cursor,s(p.rows),f=0,b=!x.length||!w?.next_cursor}}catch(w){
if(u)return;if(JK(w)){l(!0);return}f+=1}!u&&(n||!b)&&(m=setTimeout(g,Math.min(HK*2**f,QK)))},"pull");return g(),()=>{u=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}o(XK,"useChatRows");var yw=[["s\
imple","Simple"],["technical","Technical"]],ZK=yw.map(([e])=>e);function ww({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=XK(e,t,n),d=ae(()=>Gn(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,m]=B("simple"),f=F(null),g=F(!0);return ce(()=>{g.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:h("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[h("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:yw.map(([b,w],x)=>a("button",{...Xs(ZK,u,x,m,!1),"aria-checked":b===u,onClick:o(
()=>m(b),"onClick"),role:"radio",type:"button",children:w},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let w=b.currentTarget;g.current=w.scrollHeight-w.scrollTop-w.clientHeight<48},"o\
nScroll"),ref:f,children:h("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(mw,{items:d,running:n}):a(xw,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(ww,"LiveChat");async function eN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(_c,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(eN,"readStored");function vw({target:e,store:t,batch:n,run:r}){
let s=F(e.call);s.current=e.call;let i=ae(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=xe({enabled:!!(r.result&&r.watch),queryKey:[z,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>eN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ae(()=>c?Gn(c.messages,!1,null,!0,!0):null,[c]),p=ye(async u=>{let m=await s.current(_c,{...i,call:u.call}).catch(()=>null),
f=m?.ok?m.call:null;return f&&{args:Xt(u.call.replace(/^-?\d+:/,""),f.name,f.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:f.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(vw,"useStoredChat");function tN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(tN,"clockAt");var nN=o(e=>St({name:e})[1],"words");function Aw({target:e,store:t,batch:n,run:r}){let s=xe({enabled:!!r.result,queryKey:[z,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(ef,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Aw,"useTimeline");function kw({data:e}){return e?.
steps.length?h("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>h("li",{className:t.errors?"bad":"",children:[
a("time",{children:tN(t.at)}),a("span",{children:nN(t.tool)}),t.calls>1?a("small",{children:`×${mt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${mt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${mt(e.more)} more`}):null]}):null}o(kw,"Timeline");var rN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Sw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),mt(n)]),"byUse"),go=o(({label:e,value:t,bad:n=!1})=>h("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function ru({
label:e,rows:t}){return h("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>h("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(ru,"List");function oN({numbers:e,seconds:t}){return h("div",{className:"cs-bm-stats",children:[a(go,{label:"Time",value:ho(t)}),a(go,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ci(e.cost?.usd)}),a(go,{label:"Model calls",value:mt(e.calls)}),a(go,{label:"Tool calls",value:mt(e.tool_calls)}),a(go,{bad:e.tool_errors>0,label:"Mistakes",value:mt(e.tool_errors)}),a(go,
{label:"Builds",value:mt(e.builds)}),e.kind?a(go,{label:"Made with",value:Md[e.kind]}):null]})}o(oN,"Facts");function Ew({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let m=Me(),f=Dt({call:e.call,store:t,reread:u}),g=Aw({target:e,store:t,batch:n.id,run:r}),b=vw({target:e,store:t,batch:n.id,run:r}),w=r.result,x=r.state==="running",A=w??r.live,y=Zt(x),k=o(
async()=>{await f.ask(zu,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[z,"games"]}),p())},"keep"),K=w?w.seconds:typeof r.started=="number"?Math.max(0,y/1e3-r.started):null,v=Sw(A?.tools),
N=Sw(g?.errors),P=a(kw,{data:g}),M=[r.game?.playable?a(Bi,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(U,{disabled:f.busy||r.kept,onClick:k,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(U,{onClick:o(()=>yn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return h("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(U,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Nt(n)} · ${En(n)}`})}),h("div",{className:"cs-bm-hero",children:[a(hs,{batch:n.id,
label:s,run:r,store:t,target:e}),h("div",{className:"cs-bm-who",children:[a(gs,{catalog:i,label:s,marks:l,run:r}),h("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
dc,{run:r}),w?a(fc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),M.length?a("div",{className:"cs-bm-bar",children:M}):null,f.problem?a("p",{className:"cs-bm-note",role:"alert",
children:f.problem}):null]}),A?a(oN,{numbers:A,seconds:K}):null]}),w?.error?a("p",{className:"cs-bm-note",role:"alert",children:w.error}):null,h("div",{className:"cs-bm-under",children:[r.watch?a(ww,{
fallback:P,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):P,h("aside",{className:"cs-bm-side",children:[A?a(ru,{label:"Tokens",rows:rN.map(([E,S])=>[E,ic(A.tokens?.[S])])}):
null,v.length?a(ru,{label:"Tools",rows:v}):null,N.length?a(ru,{label:"Mistakes",rows:N}):null]})]})]})}o(Ew,"RunView");var sN=600,iN=new Set(["STORE_CHANGED","FLAG_OFF"]),Ri={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Kw=o(e=>Object.keys(Ri).find(t=>Ri[t].fields.includes(e)),"groupOf"),aN={prompt:null,text:"",models:[],
effort:"high"},ou=new Map;function lN(e,t){let n=new Set,r=new Set,s={...aN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,m=!1,f=0,g=0,b=0,w=0,x=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),y=o(v=>{let N=JSON.stringify(s.models);for(let[P,{fields:M}]of Object.entries(Ri))r.has(P)||(s={...s,...Object.fromEntries(M.filter(E=>E in v).
map(E=>[E,v[E]]))});g+=JSON.stringify(s.models)===N?0:1},"refresh");async function k(){if(u){m=!0;return}if(p||!c||!r.size)return;let v=[...r],N=Object.fromEntries(v.flatMap(E=>Ri[E].fields.map(S=>[S,
s[S]]))),P=[];r.clear(),u=!0,m=!1;try{let E=await c(Zu,{store:e,...N});if(E?.ok){i=null,P=v.filter(_=>!Ri[_].kept(E.setup,N));let S=g;y(Object.fromEntries(Object.entries(E.setup).filter(([_])=>!v.includes(
Kw(_))))),b=g===S?b:Date.now()}else P=v,iN.has(E?.code)?(p=!0,d()):i=E?.error||"The benchmark could not be saved.";A()}catch{P=v}finally{u=!1,w=Date.now()}let M=r.size>0||m;P.forEach(E=>r.add(E)),M&&k()}
o(k,"send");let K=o(()=>{clearTimeout(x),x=setTimeout(()=>{k()},sN)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{f+="prompt"in v?1:0,Object.keys(v).
forEach(N=>r.add(Kw(N))),s={...s,...v},A(),K()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(x),k()},"flush"),reach:o((v,N)=>{c=v,d=N},"reach"),answered:o((v,N)=>{p=!1,!u&&N>w&&(y(v),
A()),r.size&&K()},"answered")}}o(lN,"makeDraft");function Nw(e,t){let n=JSON.stringify([e,t.store]);return ou.has(n)||ou.set(n,lN(t.store,t.setup)),ou.get(n)}o(Nw,"draftFor");function Mi({on:e,disabled:t,onClick:n,children:r}){return h("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
j,{name:"check",size:13}):null},"tick"),r]})}o(Mi,"MenuChoice");var su="[role^=menuitem]";function hc(){let[e,t]=B(!1),n=F(null),r=F(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return O(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(su))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(hc,"usePop");var gc=o(e=>e.target.matches(su)?yr(e,e.currentTarget,su):null,"menuKeys");function Cw({effort:e,onChange:t}){let n=hc(),r=Un.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return h("span",{className:"cs-bm-pop",ref:n.root,children:[h("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(j,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:gc,role:"menu",children:Un.map(([i,l])=>a(Mi,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(Cw,"EffortMenu");function Bw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=$a(e),d=F(null),{providers:p}=t,u=ae(()=>gr(p),[p]),m=ae(()=>new Set(n.map(g=>xr(g.provider,g.model))),[n]),f=qa(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Ha,{browse:f,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?Js(()=>{}):null,onStar:c,picked:o(g=>m.has(xr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(Bw,"ModelPanel");var cN=80;function bc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:m}){let f=hc(),[g,b]=B(null),w=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,A=i||c;O(()=>{f.open||(b(null),m())},[f.open]);let y=o(async P=>{let M=f.opening(),E=await P;M()?E&&f.close():m()},"answered"),k=o((P,M)=>{y(p(P,M))},"save"),K=o(P=>{f.close(),d(P)},"\
choose"),v=o((P,M,E)=>h("button",{disabled:M,onClick:E,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),P]},P),"action"),N=g===null?[n?v("Save changes",A||!r||!s,()=>k(
n.name,n.id)):null,v("Save as new",A||!r,()=>b("")),n?v("Delete",A,()=>{y(u())}):null]:h("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${w} name`,autoFocus:!0,maxLength:cN,onChange:o(
P=>b(P.target.value),"onChange"),onKeyDown:o(P=>{P.key==="Enter"&&g.trim()&&!A&&k(g,null)},"onKeyDown"),placeholder:`${w} name`,value:g}),a(U,{disabled:A||!g.trim(),onClick:o(()=>k(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return h("span",{className:"cs-bm-pop",ref:f.root,children:[h("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(j,{name:"chevron-down",size:12})]}),f.open?h("div",{className:"cs-bm-menu",onKeyDown:gc,role:"menu",children:[
h("div",{className:"cs-bm-choices",children:[...t.map(P=>a(Mi,{disabled:A,on:P.id===n?.id,onClick:o(()=>K(P.id),"onClick"),children:P.name},P.id)),a(Mi,{disabled:A,on:!n,onClick:o(()=>K(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),N,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(bc,"SavedMenu");var Rw=24,dN=6,Pw=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(j,{name:"warning",size:12})}),"NotAvailable"),Mw=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function pN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=et(e.model);return h("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Pw,{}):a(Wt,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(j,{name:"close",size:11})})]})}o(pN,"ModelChip");function Tw({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,m=Dt({call:l,store:n.store,reread:c}),[f,g]=B(!1),b=F(null),[w,x]=B(null),A=n.lineups!==null&&n.asked>=s.alone,y=A?p.find(S=>w?S.id===w.id:Mw(S.models,
u))??null:null;O(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let k=ae(()=>gr(i.providers),[i.providers]),K=o(S=>{let _=u.filter(T=>T.provider!==S.provider||T.model!==S.model);(_.length<u.length||u.length<
Rw)&&(x({id:y?.id??null}),r.change({models:_.length<u.length?_:[...u,S]}))},"toggle"),v=o(async(S,_)=>{let T=await m.ask($u,{id:_,name:S,models:u});return T&&(d({lineups:T.lineups}),x({id:T.lineup})),
!!T},"save"),N=o(async()=>{let S=await m.ask(Wu,{id:y.id});return S&&(d({lineups:S.lineups}),x({id:null})),!!S},"remove"),P=o(S=>{let _=p.find(T=>T.id===S);x({id:_?.id??null}),_&&r.change({models:_.models})},
"choose"),M=o(S=>k.get(S.provider)??S.provider.slice(0,1).toUpperCase(),"mark"),E=o(S=>`${S.provider}:${S.model}`,"id");return[h("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,dN).map(S=>a("i",{children:a(Wt,{className:"cs-bm-chip-mark",letters:M(S),slug:S.
provider})},E(S)))},"marks"):null,u.every(i.available)?null:a(Pw,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(j,{name:"chevron-down",
size:12},"more")]},"pill"),a(Ct,{open:f,onOpenChange:g,children:f?h(Bt,{className:"cs-bm-sheet",onCloseAutoFocus:o(S=>{S.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ht,{children:a(gt,{children:"Models"})}),h("div",{className:"cs-bm-foot",children:[a(bc,{busy:m.busy,changed:y?!Mw(y.models,u):!0,chosen:y,items:p,off:!A,onChoose:P,onClosed:m.forget,onDelete:N,onSave:v,
problem:m.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(U,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(S=>a(pN,{mark:M(S),missing:!i.available(S),onRemove:o(()=>K(S),"onRemove"),pair:S,provider:i.providers.find(_=>_.slug===S.provider)},E(S)))}),a(
Bw,{catalog:i,ctx:e,full:u.length>=Rw,models:u,onToggle:K,settingsHere:t.here})]}):null},"sheet")]}o(Tw,"ModelsBox");var uN=8e3;function _w({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Dt({call:r,store:e.store,reread:s}),d=l.find(f=>f.id===n.prompt)??null,p=o(async(f,g)=>{let b=t.choices(),w=await c.
ask(Yu,{id:g,name:f,text:n.text});return w&&(i({prompts:w.prompts}),t.choices()===b&&t.change({prompt:w.prompt})),!!w},"save"),u=o(async()=>{let{id:f}=d,g=await c.ask(Hu,{id:f});return g&&(i({prompts:g.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!g},"remove"),m=o(f=>{let g=l.find(b=>b.id===f);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return h("div",{className:"cs-bm-\
prompt",children:[a(bc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:uN,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(_w,"PromptBox");function Iw({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Wi,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return h(U,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(j,{name:"play",size:13}),"Run"]})}o(Iw,"RunBox");function Dw({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=Nw(t.key,n),c=Z(l),d=mc(t),p=Dt({call:t.call,reread:r,store:n.store});return O(()=>l.reach(t.call,r)),O(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),O(()=>()=>l.flush(),[l]),[h("div",{className:"cs-bm-box",children:[a(_w,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),h("div",{className:"cs-bm-foot",children:[a(
Tw,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(Cw,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(Iw,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(Dw,"Setup");function Ow(){let e=Pe(),t=lt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new pn;if(Pe()!==e)throw new Error(
"The connection changed.");return n?I.requestProfile(n,s,i):I.request(s,i)},"call")}}o(Ow,"benchmarkTarget");var Gw=2e3,xc="plugin.hermretro.benchmark";function Fw({target:e,store:t,open:n}){let r=xe({queryKey:[z,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Xu,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?Gw:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=xe({enabled:!!n,queryKey:[z,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Vu,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?Gw:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");O(()=>typeof I.
onEvent=="function"?I.onEvent(xc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return O(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(Fw,"useWatch");var fN=o(()=>jr().replaceAll("-","").slice(0,16),"requestId");function mN({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=B(void 0),[d,p]=B(null),[u,m]=B(null),[f,g]=B(!1),[b,w]=B({}),x=F(
null),[A]=B(()=>Date.now()),y=mc(t),k=ae(()=>gr(y.providers),[y.providers]),{history:K,batch:v,refresh:N}=Fw({target:t,store:n.store,open:l?.batch??null}),P=K.data?.ok?K.data.batches:null,M=P?.find(Q=>Q.
state==="running")??null,E=!!P&&K.dataUpdatedAt>=A;O(()=>{l===void 0&&E&&c(M?{batch:M.id}:null)},[l,E,M]);let S=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,_=S&&l.run?S.runs.find(Q=>Q.folder===
l.run):null,T={catalog:y,marks:k,store:n.store,target:t},C=o(Q=>(x.current?.asked!==Q&&(x.current={asked:Q,request:fN()}),x.current.request),"requestFor"),R=o(Q=>{x.current=null,N(),c({batch:Q.id})},"\
started"),G=o(Q=>{c(null),m(Q)},"compare"),D=o(Q=>{c(Y=>Y&&Q.includes(Y.batch)?null:Y),p(Y=>Y&&Q.includes(Y.batch)?null:Y),m(Y=>Y?.some(ne=>Q.includes(ne))?null:Y)},"close"),q=o(Q=>{N(),D(Q)},"left");
O(()=>typeof I.onEvent=="function"?I.onEvent(xc,Q=>Q?.payload?.deleted&&D(Q.payload.batches??[Q.payload.batch])):void 0,[]),O(()=>{P&&!P.length&&g(!1)},[P]);let W=ae(()=>cc(S?.runs??[],y),[S,y]),V=f?"\
All batches":"Benchmark",$=d&&S?.id===d.batch?S.runs.find(Q=>Q.folder===d.run):null,se=o(Q=>{ew(()=>p(null)),p({batch:S.id,run:Q})},"onPlay");if($)return a(tw,{...T,back:_?W.get(_.folder):Nt(S),batch:S,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:$},`play ${$.folder}`);if(_)return a(Ew,{...T,batch:S,label:W.get(_.folder),onBack:o(()=>c({batch:S.id}),"onBack"),onPlay:se,refresh:N,reread:r,run:_},"run");
if(S)return a(lw,{...T,again:{off:!!M,requestFor:C,started:R},arranged:b.batch===S.id?b:{},back:V,batch:S,ctx:e.ctx,labels:W,onArrange:o(Q=>w(Y=>({...Y.batch===S.id?Y:{},...Q,batch:S.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:q,onPlay:se,onRun:o(Q=>c({batch:S.id,run:Q}),"onRun"),refresh:N,reread:r},"batch");if(u&&!l)return a(uw,{...T,ids:u,onBack:o(()=>m(null),"onBack")},"compare");
if(l){let Q=v.data?.error||v.error?.message;return Q?[a("div",{className:"cs-bm-top",children:a(U,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${V}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Q},"note")]:[i,a(Fe,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&P?.length?a(Jy,{batches:P,onBack:o(()=>g(!1),"onBack"),onCompare:G,onDeleted:q,onOpen:o(
Q=>c({batch:Q}),"onOpen"),reread:r,store:n.store,target:t},"all"):h("div",{className:"cs-bm-setup",children:[a(Co,{id:"platformer"},"level"),i,a(Dw,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:E,
running:!!M,requestFor:C,started:R,refresh:N}},"setup"),P?.length?a(Zy,{batches:P,onAll:o(()=>g(!0),"onAll"),onOpen:o(Q=>c({batch:Q}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(mN,"Views");var iu=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function Lw({shell:e}){let t=Me(),n=Ow(),r=[z,"benchmark",n.key],s=xe({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Gu),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(O(()=>typeof I.onEvent=="function"?I.onEvent(xc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return iu(a(mN,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?iu([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):iu([i,a(Fe,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(Lw,"Benchmark");var jw=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${J};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${J};letter\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${J}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${J};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${J};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${J}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var Uw=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${J};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${J};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
to}
.cs-bm-row{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);cursor:pointer;display:grid;gap:0 18px;grid-template-columns:18px 46px minmax(190px,1.7fr) repeat(5,minmax(70px,1fr)) 96px \
70px;
min-width:980px;padding:9px 16px}.cs-bm-row:hover{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent)}.cs-bm-row[data-state=not_run]{opacity:.45}.cs-bm-row.head{border-top:0;color:var(\
--ui-text-tertiary);
cursor:default;font-size:11.5px}.cs-bm-row.head:hover{background:none}.cs-bm-row.head button{align-items:center;appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:inline-fle\
x;
font:inherit;gap:4px;justify-self:start;padding:0}.cs-bm-row.head button:hover,.cs-bm-row.head button.on{color:var(--ui-text-primary)}.cs-bm-row.head button.on{font-weight:600}.cs-bm-row.head button:f\
ocus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${ze};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
grid-template-columns:auto minmax(0,1fr);min-width:0;row-gap:3px}.cs-bm-who .cs-bm-model{grid-column:1 / -1;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-state{a\
lign-items:center;
display:inline-flex;font:600 11.5px/1.2 var(--dt-font-sans, inherit);gap:6px;grid-column:1;grid-row:2;letter-spacing:0;text-transform:none}.cs-bm-who .cs-bm-state::before{background:currentColor;borde\
r-radius:50%;
content:"";height:6px;width:6px}.cs-bm-who .cs-bm-by{display:block;grid-column:2;grid-row:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-chip-mark{margin-right:6px;verti\
cal-align:-2px}
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${J}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${J};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${J};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var zw=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${J};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${J};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${J};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${J};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${J};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var hN="96px",gN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",bN="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",Ww=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${gN}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${bN}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${hN}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${J};justify-con\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var $w={id:"benchmark",label:"Benchmark",Page:Lw,pad:"flush",css:[jw,Ww,Uw,zw],flag:"benchmark"};var au=[o0,F0,zy,$w];var qw=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),Hw=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var xN=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),yN=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),Yw=/^[a-z][a-z0-9-]*$/,wN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,bs=o(e=>typeof e=="function","isFunction");function vN(e,t=qw){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!Yw.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!bs(l.Page)&&p.length>
0&&p.every(f=>f?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Qw(l,d,
xN,n,t,u).map(f=>({...f,owner:l.id}))),!bs(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let f of p){let g=`${d} (tab ${f?.id})`;(!Yw.test(f?.id??"")||m.
has(f.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),bs(f?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(f?.id),i.push(...Qw(f??{},g,yN,n,t,u||f?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!wN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!bs(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(bs))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(vN,"pageProblems");function Qw(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!bs(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(Qw,"describe");function AN(e,{events:t,slots:n}){let r=vN(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(AN,"wirePages");var lu=AN(au,{events:Ks,slots:Xd});_y(au);var Vw=lu.pages,Jw=o(e=>Vw.find(t=>t.id===e)??null,"pageById");function Xw(e,t=Vw){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(Xw,"visiblePages");var kN=dn();function Zw(e){let t=kN(e);for(let n of lu.
registers)n(e);for(let{name:n,fn:r}of lu.listeners)t.add(Ks.on(n,s=>{t.active()&&r(s,e)}))}o(Zw,"startPages");var yc=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var bo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],SN=["games","benchmark"],wc=Object.fromEntries(bo.map(e=>[e.id,SN.includes(e.id)?"keep":"delete"])),uu=o(
e=>bo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Ti(e){return e?.route?.connectionId||I.activeConnectionId?.()||"local"}o(Ti,"connectionOf");function fu(){try{return I.
state.profile?.get?.()??null}catch{return null}}o(fu,"appProfile");var Pi="resetDone",du=["history","logs","games","benchmark","chats","settings","toolchain"],EN=6e5,pu=o(e=>bo.find(t=>t.id===e)?.label??
e,"label");function ev(e,t={},n=bo){let r={...e},s={};for(let{id:c}of bo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(ev,"settleChoices");function mu(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...du.filter(t).map(n=>({id:n,label:pu(n)})),...t("profile")?[{id:"profile",label:pu("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(mu,"resetSteps");
async function KN(e,t){if(typeof I.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await I.deleteProfile(e.route??Ae),Kf(
t,e.route)}o(KN,"deleteStudioProfile");async function cu(e,t,n={}){let r=await qt(e,wf,{part:t,...n},EN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${pu(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(cu,"backendPart");function tv(e){let t=je(e,Pi);return t&&typeof t=="object"?t:null}o(tv,"pendingReset");function hu(e){ke(
e,Pi,null)}o(hu,"forgetReset");function NN(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Ti(t)}o(NN,"sameInstall");async function nv({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Pe(),m=mu(t),f=new Set,g=o(()=>uu(d).filter(x=>!f.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},w=t.profile==="delete";for(let[x,A]of m.entries()){p(x);try{if(A.id!=="update"&&!f.has("profile")){let y=await on(i);if(y.length)throw new Error(cs(y,"reset hermretro"))}if(A.
id==="stop")await cu(s,"stop",{parts:m.map(y=>y.id).filter(y=>du.includes(y))});else if(du.includes(A.id))b.deleted+=await cu(s,A.id);else if(A.id==="profile")await KN(i,u),f.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ae&&(b.ambient="default"),l&&await cu(l,"links");else if(l){let y=je(e,rn);if(y&&!NN(y,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let k=o(K=>ke(e,rn,{at:Date.now(),error:K,connectionId:Ti(l),profile:l.profile}),"mark");ke(e,Pi,b),b.update=await Sl({install:l,resume:!!y,studio:w?null:i,busy:o(
()=>on(w?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>k(null),"installed"),refused:o(()=>ke(e,rn,null),"refused"),remember:o(K=>{ke(e,rn,null),ke(e,Cr,{...K,
from:c}),ke(e,Pi,{...b,update:{kind:"updated",restart:K.restart}})},"remember")}),b.update.kind==="partial"&&k(b.update.error??null)}}catch(y){b.failed={step:A.label,error:String(y?.message??y)},b.deleted+=
y?.removed??0,y?.partly&&(f.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(f.add(A.id),b.kept=g())}return b.update&&ke(e,Pi,b),b}o(nv,"runReset");var gu=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],ov="reset",vc=o(e=>e.typed.trim().toLowerCase()===ov,"typedReset");function CN(e,t){let n=t[e]??{},r=n.bytes>0?kt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(CN,"detail");function BN({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>h("li",{className:"cs-rst-part",children:[h("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[CN(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Bu,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:gu,sizing:"equal",value:e.choices[n]})})]},n))})}o(BN,"Choose");function rv({title:e,kind:t,ids:n,parts:r,notes:s={}}){return h("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>h("li",{children:[a("span",{children:bo.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?kt(r[i].bytes):
"")})]},i))})]})}o(rv,"Column");function RN({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return h("div",{className:"cs-rst-confirm",children:[h("div",{className:"cs-rst-cols",children:[
a(rv,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(rv,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),h("label",{className:"\
cs-rst-type",children:[h("span",{children:["Type ",a("b",{children:ov})]}),a(ji,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(RN,"Confirm");function MN({reset:e}){
return h("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>h("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(j,{name:"check",size:13}):n===e.step?a(j,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(MN,"Steps");function PN(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(PN,"versionLine");function TN({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",kt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",PN(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>h("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(TN,"Done");function _N(e){switch(e.phase){case"loading":return h("p",{className:"cs-rst-note",children:[a(j,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(BN,{reset:e});case"confirm":return a(RN,{reset:e});case"running":return a(MN,{
reset:e});default:return a(TN,{reset:e})}}o(_N,"body");function IN(e){let t=a(U,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(U,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(U,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(U,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(U,{disabled:!vc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(U,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(IN,"footer");var DN={running:"Resetting hermretro",done:"hermretro is reset"};function Ac({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(Ct,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:h(Bt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ht,{children:a(
gt,{children:n?"The reset stopped":DN[e.phase]??"Factory reset hermretro"})}),_N(e),a(Rt,{className:"cs-rst-foot",children:IN(e)})]})})}o(Ac,"ResetDialog");var ON="No studio profile",GN="Not made by hermretro";async function bu(e,t){let r=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).find(s=>Ue(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(bu,"profileOn");async function sv(e,t,n=[]){let s=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Ue),
i=[...new Set([Ae,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await bu(l,e);if(c)try{let d=await qt(c,wt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(sv,"\
statusOn");async function iv(e){let t;try{t=await qt(e,Dc,{},12e4)}catch(n){throw ue(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(iv,"readPlan");async function FN(){let e=Ti({route:null}),t=fu(),n=await sv(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Ae?s:await bu(Ae,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await iv(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await sv(e,t,[Ae]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await iv(d)}let m=r.plugin?.installed_in??null,f=m?.linked?null:m?.profile??null,g=f?await bu(f,e):null;if(f&&
!g)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await qt(g,Dc,{},12e4).then(A=>!!A?.ok,()=>!1):!1,w=c?null:u?GN:ON,x=!!m?.linked||m?.profile===
Ae;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:w,profile:w??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof I.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(FN,"readContext");
function kc(e){let t=Me(),[n,r]=B(()=>{let A=tv(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=B(wc),[l,c]=B(!1),[d,p]=B(""),u=n.context??null,m=uu(u?.parts),f=ev(s,u?.locked,m);O(()=>{
if(n.phase!=="loading")return;let A=!0;return FN().then(y=>A&&r({phase:"choose",context:y}),y=>A&&r({phase:"failed",error:String(y?.message??y)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";O(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&qt(A,wt,{sync:!1},6e4).then(y=>y?.plugin?.version&&r(k=>({...k,version:y.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=mu(f.choices);r(k=>({...k,phase:"running",steps:A,step:0})),Qt(!0);let y;try{y=await nv({ctx:e,choices:f.choices,...u,onStep:o(k=>r(K=>({...K,step:k})),"onStep")})}finally{Qt(!1),f.choices.toolchain===
"delete"&&t.resetQueries({queryKey:zr})}r(k=>({...k,phase:"done",summary:y}))},"run"),w=o(()=>{n.phase!=="running"&&(hu(e),i(wc),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let A=n.summary?.
here??n.context?.here,y=n.summary?.ambient??n.context?.ambient;if(A&&Ti({route:null})!==A||y&&fu()!==y)throw new Error("Hermes is on another connection now.");await I.restartGateway()!==!1&&(hu(e),await kl())}catch(A){
I.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:m,choices:f.choices,forced:f.forced,notes:f.notes,typed:d,type:p,
choose:o((A,y)=>{p(""),i(k=>({...k,[A]:y}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(wc).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:w,run:o(()=>{b()},"run"),canRestart:typeof I.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(kc,"useReset");function av({ctx:e}){let t=kc(e);return h("div",{className:"cs-rst-page",children:[a("style",{children:yc}),a(Ep,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Su,{title:"Factory reset",action:a(U,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Ac,{reset:t})]})}o(av,"SettingsPage");var lv=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var cv={hermes:lv};var pv="background",Sc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],dv=me(null);function LN(e){let t=je(e,pv);return Sc.some(n=>n.id===t)?t:Sc[0].id}o(LN,"storedLook");function Ec(e){
let t=Z(dv)??LN(e),n=ye(r=>{e.storage.set(pv,r),dv.set(r)},[]);return[t,n]}o(Ec,"useLook");var Kc=new Map(Zl.map(e=>[e.id,e]));function jN(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let f=new Set(r.querySelectorAll(l));for(let g of d)f.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of f)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(f=>f.matches?.(l)||f.querySelector?.(l),"hasMarker"),m=new n.MutationObserver(f=>{f.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{m.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(jN,"browserEnv");function uv({background:e,shown:t}){let n=F(null);return ce(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:jN(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(uv,"BackgroundSlot");var UN=1230;function fv({id:e}){let t=F(null),[n,r]=B(0);return ce(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/UN),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(uv,{background:Kc.get(e),shown:!0})})})}o(fv,"BackgroundPreview");function mv({ctx:e}){let[t]=Ec(e),[n,r]=B(rd),s=t==="blank"?null:n,[i,l]=B([]);ce(()=>{
let d=o(()=>r(rd()),"update");return d(),lm(d)},[]),s&&!Kc.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&Kc.has(s)&&!i.includes(s)?[...i,s]:i;
return ce(()=>{c!==i&&l(c)}),c.map(d=>a(uv,{background:Kc.get(d),shown:d===s},d))}o(mv,"BackgroundLayer");function hv({open:e,onToggle:t}){return h("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(j,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(hv,"SettingsButton");var gv={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function bv({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=gv[n]??gv.idle;return a("span",{className:"cs-upd",children:h("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(j,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(bv,"UpdateChip");function xv({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=F(null);return O(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),h("header",{className:"cs-top",children:[h("\
div",{className:"cs-top-start",children:[h("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(bt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:h("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(j,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:m})=>h("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,m?a(m,{nav:t}):null]},p))}),h("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:h("span",{children:[a(j,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(bv,{update:l}):null,a(hv,{onToggle:s.toggle,open:s.open})]})]})}o(xv,
"StudioNav");function yv({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:h(U,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(j,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Fe,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Fe,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=h("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=h("div",{className:"cs-content",children:[a(ft,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ue(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ue(t.error);l=
"hermretro is not switched on in any profile",c=h("div",{className:"cs-content",children:[a(ft,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:h(U,{onClick:o(()=>I.navigate(Ao),"onClic\
k"),size:"sm",variant:"default",children:[a(j,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),h("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(vg,{command:Tu})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:h("div",{className:"cs-stage",style:{display:"contents"},children:[h("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(yv,"NotRunning");var zN=[{id:!0,label:"On"},{id:!1,label:"Off"}];function _i({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(_i,"row");function ut({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{..._i({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(ut,"choiceR\
ow");function Ii({on:e,set:t,...n}){return ut({...n,choices:zN,current:e,choose:t})}o(Ii,"toggleRow");function Ye({run:e,...t}){return{..._i(t),open:e??null}}o(Ye,"actionRow");function Fr({screen:e,...t}){
return{..._i(t),screen:e}}o(Fr,"screenRow");function an(e){return _i(e)}o(an,"infoRow");function xs({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?ut(
{...c,choices:s,current:i,choose:l}):{};return{..._i(c),title:n,picked:e,pick:t,verb:r,change:d}}o(xs,"itemRow");function ln({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Me(),d=i?.[t],p=o(async u=>{let m=await Te(xf,{key:t,value:u}).catch(f=>({ok:!1,error:He(f,"change this sett\
ing")}));if(!m?.ok){I.notify({kind:"error",message:m?.error||"The setting could not be changed."});return}c.setQueryData(l,f=>f&&{...f,...m.settings}),c.invalidateQueries({queryKey:fn})},"set");return r?
Ii({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?an({id:t,label:n,gap:s}):Ii({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(ln,"useHermesSetting");function WN(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(WN,"shown");function $N({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[as[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o($N,"action");function qN({studio:e}){let t=ln({studio:e,setting:"hardware_enabled",label:ls.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>Ye({id:s.id,label:ls[s.id],...WN(s),run:$N({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(qN,"useSetupRows");var wv={
title:"Set up",useRows:qN};function HN({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[ln({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),Fr({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:wv})]}}o(HN,"useChromaticRows");var vv={id:"chromatic",label:"Chromatic",useRows:HN};function YN({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=Wa(e),l=r.flatMap(c=>c.models.map(d=>xs({id:`${c.slug}:${d}`,label:Fa(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(YN,"useModelRows");var Av={title:"Model",useRows:YN};var QN=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function VN(e){let t=$o(e)?[]:qo(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Ho("")},...t]}o(VN,"efforts");function JN({ctx:e,studio:t}){
let[n,r]=cg(),s=Wa(e),i=ln({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[ut({id:"start",label:"Start with",choices:QN,current:n,choose:r}),Fr({id:"mod\
el",label:"Model",value:s.pick.model?Fa(s.pick.model):"",screen:Av}),s.effortOpen?ut({id:"effort",label:"Effort",choices:VN(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):an({id:"effor\
t",label:"Effort"}),s.fastOffered&&Ii({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(JN,"useGameRows");var kv={id:"game",label:"Game",useRows:JN};function XN({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[ln({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),ln({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(XN,"useLabsRows");var Sv={id:"labs",label:"Labs",useRows:XN};function ZN({ctx:e}){let[t,n]=Ec(e);return{rows:[ut({id:"background",label:"Background",choices:Sc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(fv,{id:t},t)})}}o(ZN,"useLookRows");var Ev={id:"look",label:"Look",useRows:ZN};var eC=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],tC=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],nC=Kr.map(e=>({id:e,label:ll(e)}));async function rC(e){let t=await ct(vf).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){I.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Ar(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(rC,"openSkinsFolder");function oC({url:e,skin:t,screen:n}){return!e||!t?null:h("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(oC,"SkinArt");function sC({ctx:e,studio:t}){let[n,r]=pl(e),s=xe({queryKey:[z,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(Pn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=Ta(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[ut({id:"view",label:"View",choices:eC,current:n.view,choose:o(d=>r({view:d}),"choose")}),ut({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),ut({id:"scale",label:"Scale",choices:nC,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),ut({id:"panel",label:"Playtest panel",choices:tC,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),Ye({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{rC(e)},"run")})],beside:a(oC,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(sC,"usePlayerRows");var Kv={id:"player",label:"Player",useRows:sC};function ys({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=F(null);O(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:h("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?h("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(ys,"OptionsDialog");function Nv({request:e,ready:t}){let[n,r]=B("");return O(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(Nv,"useImageProvider");function ws(e){O(()=>{e&&I.notify({kind:"error",message:e})},[e])}o(ws,"useNotifyError");var Nc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function iC(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>I.navigate(zi),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Sn(t))return Ye({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=Nc.find(d=>d.id===n.routes[t.id])??Nc[0];return xs(
{...l,value:c.label,verb:c.label,choose:c===Nc[0]?s:i,choices:Nc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?Ye({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?Ye({...l,value:"Sign in",run:i}):Ye(l)}o(iC,"otherRow");function aC({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:Bl(l)}));return[an({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),ut({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(aC,"chosenRows");function lC({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(ys,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(Cl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(lC,"KeyDialog");function cC(){let e=Br({checks:!1}),[t,n]=B({}),r=F(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=Rl(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(m=>({...m,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return ws(e.error||l.error),
l.rows?{rows:[...aC(l),...l.others.map((p,u)=>iC(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(lC,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?Ye({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):an({id:"finding",label:"Finding image providers…"})]}}o(cC,"useImagesRows");var Cv={title:"Images",useRows:cC};function dC(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return xs({id:t.provider,label:t.label,value:r?`Added · ${xp(n)}`:xp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(dC,"providerRow");function pC(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return ut({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(pC,"\
modelRow");function uC(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&Ye({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),Ye({id:"import",label:Pl(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&Ye({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(uC,"act\
ionRows");function fC({back:e}){let t=Br({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=Tl({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return ws(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>dC(s,i)),s.opts.length>0&&pC(s),...uC(s)]}:{rows:[t.error||s.error?Ye({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):an({id:"find\
ing",label:"Finding providers…"})]}}o(fC,"useProvidersRows");var Bv={title:"Providers",useRows:fC};var mC=["loading","choose","confirm"];function hC({reset:e}){let t=o(()=>vc(e)&&e.run(),"go");return a(ys,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!vc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(hC,"TypeReset");
function gC({studio:e,back:t}){let{reset:n}=e,r=F(n),s=F(!1);return r.current=n,O(()=>(n.phase==="closed"&&n.open(),()=>mC.includes(r.current.phase)&&r.current.close()),[]),O(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>ut({id:i,label:l,note:n.forced[i]??n.notes[i],choices:gu,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),Ye({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Ye({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(hC,{reset:n})}}o(gC,"useResetRows");var Rv={title:"Reset",useRows:gC};function bC({removal:e}){return a(ys,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:kp})})}o(bC,"RemoveDialog");function xC({studio:e}){let t=Br({checks:!1}),n=F(null),r=Sp({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=Nv({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,m)=>()=>!t.busy&&void t.act(()=>t.request(u,{},m)),"run");return ws(
t.error),{rows:[ln({studio:e,setting:"auto_update",label:"Auto update"}),an({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&Fr({id:"providers",label:"Model providers",gap:!0,screen:Bv}),
l&&Fr({id:"images",label:"Image generation",value:c,screen:Cv}),Ye({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),ps(s)&&Ye({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&Ye({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),Fr({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:Rv})],dialog:r.state==="confirm"&&a(bC,{removal:r})}}o(xC,"useStudioRows");var Mv={id:"studio",label:"Studio",
useRows:xC};var Pv=[kv,Kv,Ev,vv,Mv,Sv];var yC=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function _v(e,t=!1,n=!1){return yC.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(_v,"footHints");function wC({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return h("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return h("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(wC,"Value");var Tv=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Iv({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=F(
null);return ce(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,h("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Tv(["Enter"," "]),onKeyUp:c===
t?void 0:Tv([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),h("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(wC,{row:l})]},l.id)])})}o(Iv,"OptionRows");var Cc=-1;function vC(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(vC,"nextTab");function AC({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:m,onRun:f,onHover:g,onLeave:b}){let{rows:w,beside:x,below:A,dialog:y,start:k=0}=e.useRows({ctx:t,studio:n,back:u}),K=w.filter(Boolean).map((S,_)=>{let T=S.screen?()=>m(S.screen):S.open,C=S.change&&
(R=>{P(_),S.change(R)});return{...S,change:C,open:T&&(()=>{P(_),T(),f()})}}),v=p?s:s==null?k:Math.max(0,K.findIndex(S=>S.id===s)),N=K[v],P=o(S=>{i(p?S:K[S]?.id),c(!0)},"point"),M=o(S=>Math.max(p?Cc:0,
Math.min(K.length-1,v+S)),"next"),E=o(S=>M(S)!==v&&P(M(S)),"move");return d.current=(S,_)=>{if(S==="Escape")u();else if(l)if(S==="ArrowUp")E(-1);else if(S==="ArrowDown")E(1);else if(S==="ArrowLeft"||S===
"ArrowRight"){let T=S==="ArrowLeft"?-1:1;v===Cc?p(T):N?.change?.(T)}else if(S==="Enter"&&_)(N?.pick??N?.open)?.();else return!1;else return S==="ArrowUp"||S==="ArrowDown";return!0},[h("div",{className:"\
cs-opt-main",inert:!!y||void 0,children:[r,h("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(Iv,{at:l?v:null,onHover:o((S,_)=>{P(S),g(_)},"onHover"),onLeave:o(
S=>{c(!1),b(S)},"onLeave"),onPoint:P,rows:K}),x&&a("div",{className:"cs-opt-aside",children:x}),A]}),a("div",{className:"cs-opt-foot",children:_v(K,!!p,!l).map(([S,_])=>h("span",{children:[a("kbd",{children:S}),
_]},_))})]},"main"),y&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(S=>S.stopPropagation(),"onKeyDown"),children:y},"dialog")]}o(AC,"OptionsBody");function kC({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return h("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(kC,"Title");function Dv({ctx:e,studio:t,
onClose:n,tabs:r=Pv}){let[s,i]=B(r[0].id),[l,c]=B(0),[{screens:d,lit:p},u]=B({screens:[],lit:!1}),m=F(null),f=F(null),g=F(!1),b=F(!1),w=F(null),x=r.find(E=>E.id===s),A=d.at(-1);O(()=>m.current?.focus?.(
{preventScroll:!0}),[d.length]);let y=o((E,S)=>{i(E),c(S),k(!1)},"pick"),k=o(E=>u(S=>({...S,lit:E})),"setLit"),K=o(E=>u(S=>({...S,screens:E(S.screens)})),"setScreens"),v=o(E=>{let S=!g.current;u(_=>{let T=E(
_.screens);return T===_.screens?_:{screens:T,lit:S}})},"turn"),N=o(E=>{y(E,Cc),m.current?.focus?.({preventScroll:!0})},"switchTab"),P=A?{at:A.at,onBack:o(()=>v(E=>E.at(-1)?.key===A.key?E.slice(0,-1):E),
"onBack"),setAt:o(E=>K(S=>[...S.slice(0,-1),{...S.at(-1),at:E}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(E=>N(vC(r,s,E)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:h("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:o(E=>{w.current=b.current?E.target:null},"onFocus"),onKeyDown:o(E=>{g.current=!1,b.current=
!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&f.current?.(E.key,E.target===E.currentTarget)&&(k(!0),E.preventDefault(),E.stopPropagation(),E.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:m,tabIndex:-1,children:[a(kC,{screens:d}),a(AC,{...P,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===Cc?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",{"aria-selected":E.id===s,onClick:o(()=>y(E.id,0),"onClick"),role:"tab",type:"button",children:E.label},E.id))}),ctx:e,
keys:f,lit:p,onHover:o(E=>{let S=m.current?.querySelector("button:focus");S&&!E.contains(S)&&m.current.focus({preventScroll:!0})},"onHover"),onLeave:o(E=>{let S=E.ownerDocument.activeElement;S===w.current&&
E.contains(S)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>m.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(E=>v(S=>[...S,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:k,
studio:t},A?d.map(E=>E.title).join("/"):s)]})})}o(Dv,"OptionsMenu");function SC(e,t){let n=je(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(SC,"storedTab");function EC({page:e,shell:t}){let[n,r]=B(()=>SC(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),ke(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?h("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(EC,"TabbedPage");function Ov({page:e,shell:t}){return Array.isArray(e.tabs)?a(EC,{page:e,shell:t}):a(e.Page,{shell:t})}
o(Ov,"PageView");var KC=me(null),Rc="emulatorGame";function Gv(e){let t=je(e,Rc);return typeof t=="string"&&t?t:null}o(Gv,"pickedGame");function Fv({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=F(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ce(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(Fv,"useMountedGame");function Di(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Di,"playerBackend");var Bc=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Lv({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Me(),l=F(null),c=F(!1),d=F(null),p=Pe(),u=at().selection,m=Di(p,u),f=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&un(p,m.route,f),w=g||e==="checking",x=l.current,A=x&&un(x.owner,x.route,x.revision),
y=A&&x.key===m.key,k=y||A&&x.owner===p&&x.connection===m.connection&&!!x.route!=!!m.route,K=A&&(w&&x.owner===p||(u?.route?y:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
v=b?{...m,owner:p,revision:f,frameKey:k?x.frameKey:JSON.stringify([m.key,f]),token:y?x.token:{}}:(w||e==="failed")&&K?x:null,N=b;ce(()=>(l.current=v,c.current=N,()=>{c.current=!1}),[v,N]);let P=Z(Gt),
M=P==="page",E=F(null),S=Z(s?.mountedGame??KC),_=!N&&!!(v&&M&&E.current),T=!N&&!!(v&&r==="build"&&s&&(S||d.current===s));ce(()=>{d.current=T?s:null},[T,s]);let C=o(()=>!!(v&&p===Pe()&&l.current?.token===
v.token&&un(v.owner,v.route,v.revision)),"stillCurrent"),R=o(()=>Di(p,at().selection).key===v.key,"onServingBackend"),G=o(()=>c.current&&C()&&t()&&R(),"canUseBackend"),D=o(()=>{if(!C()||!Bc(v,l.current))
return!1;let V=I.state.focusedSessionId.get()??null,$=i.getQueryData([...fn,V,p.profile,p.connectionId]);return $?.routeVisit!==p.stamp||Bc(v,Di(p,$.doctorTarget))},"metadataCurrent");return{liveOwner:P,
pageLive:M,frameRef:E,buildFrame:S,retainingEmulator:_,retainingBuild:T,canUseBackend:G,actionsReady:N,canMovePlayer:o(()=>D()&&Bc(v,Di(p,at().selection)),"canMovePlayer"),readMetadata:o((V,$)=>Rs(V,D,
()=>$((se,Q)=>{let Y=Di(p,at().selection),ne=Bc(v,Y)?Y.route:v.route;return ne?I.requestProfile(ne,se,Q):I.request(se,Q)})),"readMetadata"),canHandoff:!!(v&&m.key===v.key),playerTarget:v?.frameKey??"n\
ull",gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(Lv,"usePlayerContinuity");function jv({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[z,"games",r,s],d=JSON.stringify(c),[p,u]=B(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let m=o(K=>({enabled:e&&K,refetchInterval:K?3e4:!1,refetchOnWindowFocus:K,staleTime:2e3,retry:!1}),"rules"),f=xe({...m(t),queryKey:[...c,"catalog"],queryFn:o(K=>i(K,v=>Wc(v,{catalog:!0})),"query\
Fn")}),g=xe({...m(n&&!t),queryKey:c,queryFn:o(K=>i(K,Wc),"queryFn"),placeholderData:o(()=>f.data,"placeholderData")}),b=!f.data&&g.data?{...f,data:g.data}:f,w=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??f.data)?.demo,A={...Ui,...x&&typeof x=="object"?x:{},id:yt},y=p?.scope===d&&p.id===l?f.data?.games.find(K=>K.id===l):null;return{games:g,demo:A,gameList:w,shelf:t?b:g,catalogPick:y,seedPlay:o(
K=>u({id:K,scope:d}),"seedPlay")}}o(jv,"useGamesShelf");function Uv({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Me();O(()=>yo("games.removed",l=>{let c={queryKey:[z,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[z,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(Uv,"useRemovedGames");function zv(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(zv,"shrinkFrame");function Wv({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=B(null),p=F(null),u=F(new Set),m=Me();return ce(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let f=p.current,g=0,b,w=o(y=>y===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async y=>{
if(!w(y))return;let k=await i(),K=w(y)?await zv(k):"";if(w(y)){if(!K){f.attempts+=1,A();return}u.current.add(r);try{await ct(mf,{id:r,png:K}),m.invalidateQueries({queryKey:[z,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",ue(v).message)}}},"capture"),A=o(()=>{let y=++g;b?.(),w(y)&&f.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(y)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,m,i]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
Wv,"useTitleScreen");function $v({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:m,optionsOpen:f,page:g,pageLive:b,playerTarget:w,
readMetadata:x,retainingBuild:A,retainingEmulator:y,running:k}){let K=g==="emulator",[v,N]=B(()=>({id:Gv(s),reload:0})),[P,M]=B(!1),[E,S]=B(null),[_,T]=B(!1),C=!!(v.id&&v.id!==yt),R=e&&C,G=xe({queryKey:[
z,"gameBuildStatus",c,v.id,m],queryFn:o(pe=>x(pe,re=>jl(re,v.id)),"queryFn"),enabled:R,refetchInterval:R&&K&&b?5e3:!1,refetchOnWindowFocus:K&&b,retry:!1}),D=G.data?.game,{games:q,shelf:W,demo:V,gameList:$,
catalogPick:se,seedPlay:Q}=jv({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||f,gamesProfile:c,metadataScope:m,readMetadata:x,selectedId:v.id});Uv({emulator:y?v.id:null,inline:A?
t:null,refetchBuild:G.refetch,refetchShelf:q.refetch,isCurrentGateway:p});let Y=W.isError?He(W.error,"list your games"):null,ne=$.find(pe=>pe.id===v.id),ie=G.data?.code==="NO_GAME"&&!G.isFetching&&!G.
isError,oe=C&&(k||y)&&ie,Re=oe||v.id===yt||!v.id?V:D?{...se??ne,...D}:se??ne??null,L=Fv({frameRef:b?i:null,target:w,profile:c,selection:v,game:Re}),X=L?null:G.isError?He(G.error,"read the game build"):
Y;O(()=>{oe&&(N(pe=>({id:null,reload:pe.reload})),ke(s,Rc,null))},[oe,v.id]),O(()=>{K&&L&&M(!0)},[K,L?.id]),O(()=>{K&&k&&u===null&&Ft("page")},[K,k,u]),O(()=>()=>hn("page"),[]);let{player:te,opened:Se}=ts(
{id:L?.id??null,reload:v.reload,game:D,queryFn:ta(L?.id,()=>!!Re&&n()),enabled:(k||y)&&P&&!!L&&b,canRequest:e&&!!Re,target:w}),he=F(null),Ie=Xo(G.isError?null:D,te.data),qe=!!(b&&Ie&&E!==Ie),we=k&&!l&&
(P||K),_e=(we||y)&&b&&L&&te.data?.url&&!te.isError&&!te.data.error?`${Se}:${te.data.url}`:null,We=!!(we||_e)&&b&&K,De=ir({ctx:s,frameKey:_e,frameRef:i,onAnnotate:o(pe=>il(s,L,pe,r),"onAnnotate"),visible:We&&
!f}),Qe=o(()=>al(s,L,De.snap,r),"ask"),rt=G.isError?null:D,Be=Ta(rt,e&&K&&b),ot=e&&K&&b&&rt?.id===L?.id&&Be&&!Be.thumb?rt?.id:null,ee=We&&De.frame.ready&&!De.frame.paused,ge=Wv({ctx:s,frameKey:_e,frameRef:i,
gameId:ot,playing:ee,snap:De.snap,canUseBackend:r});return{ask:Qe,bridge:De,capturesOpen:_,currentBuild:Ie,frameKey:_e,game:L,gameError:X,gameList:$,games:q,libraryError:Y,onEmulator:K,onFrameLoad:ge,
play:o(pe=>{Eo("page",()=>{Q(pe),N(re=>({id:pe,reload:re.reload+1})),ke(s,Rc,pe)}),d("emulator")},"play"),player:te,playerVisible:We,rebuilt:qe,selected:Re,setCapturesOpen:T,setDismissed:S,setEmu:N,shelf:W,
showPlayerStage:we,stageRef:he}}o($v,"useStudioEmulator");var NC=["failed","running","done"];function qv({reset:e}){return NC.includes(e.phase)&&[a("style",{children:yc},"style"),a(Ac,{reset:e},"dialog")]}o(qv,"ResetRun");function Hv({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=F(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=F(null),m=F({fetching:!1,at:0,answerAt:0});O(()=>{let f=m.current;e.isFetching&&!f.fetching?f.at=Date.now():!e.isFetching&&f.fetching&&(f.answerAt=
f.at),f.fetching=!!e.isFetching},[e.isFetching]),O(()=>{let f=c.current;c.current=l,r&&f&&!l&&e.refetch?.()},[l,r]),O(()=>{if(!p||u.current===p)return;let f=Number(d)*1e3||0,g=m.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),w=e.isFetching?g.at>=f:!!(e.data||e.isError)&&b>=f;u.current=p,(!f||!w)&&e.refetch?.()},[p,e.isFetching]),O(()=>{let f=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!f,pollDoctor:!!f&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(Hv,"useInstallVerification");var Yv=o(e=>[fn[1],zr[1]].includes(e.queryKey[1]),"backendQuery");async function Qv(e,t,n){if(!n())return;let r=Pe(),s=Ef({rescan:!0}),i=o(()=>at()===s,"current");if(await e.invalidateQueries({queryKey:[
z],predicate:Yv,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&un(r,c.route,
d)&&Uc(r,c),"routeCurrent");e.prefetchQuery(zc(l.data)),$g(e,c,p)}e.invalidateQueries({queryKey:[z],predicate:o(c=>!Yv(c)&&c.queryKey[1]!=="player","predicate")})}}o(Qv,"refreshStudio");var CC=[["new","New"],["fixed","Fixed"]];function BC({release:e,dated:t}){let n=CC.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return h("section",{className:"cs-upd-rel",children:[t?h("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>h("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(BC,
"Release");function Oi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(BC,{dated:t.length>1,release:n},n.version))}):null}o(
Oi,"ReleaseNotes");function Kn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return h("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),h("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?h("div",{className:"cs-upd-ver",children:[n,a(j,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(j,{name:"close",size:16})}):null]})}o(Kn,"UpdateHead");var Nn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),er=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Gi({text:e}){return e?h("p",{className:"cs-upd-wait",role:"status",children:[a(j,{name:"clock",size:13}),e]}):null}o(Gi,"WaitLine");function Mc({
update:e}){return e.queued?a(U,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(U,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Mc,"UpdateButton");function Vv({update:e}){let t=F(null),{card:n,later:r}=e,s=F(r);return s.current=r,O(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Kn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Oi,{releases:e.notes},"n"),a(Gi,{text:e.blocked},"w"),a(Nn,{children:[a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(er,{},"fill"),a(Mc,{update:e},"go")]},"f")]})}):
null}o(Vv,"UpdateCard");function RC({step:e,waiting:t}){let n=t?.length?vl.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):vl;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>h("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(j,{name:"check",size:13}):s===e?a(j,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(RC,"Steps");function MC({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(MC,"Findings");var Pc=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function PC(e,t){let n={from:e.version,to:e.latest},r=a(U,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Kn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/vl.length*100}%`}})},"bar"),a(RC,{step:e.step,waiting:e.waiting},"s"),a(Nn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Kn,{title:"\
Review the new version",onClose:t,...n},"h"),h("div",{className:"cs-upd-body",children:[Pc(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(MC,{review:e.review},"f"):null]},"b"),a(Nn,{children:[a(U,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(er,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Kn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Pc(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Nn,{children:[r,a(er,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Kn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Pc(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Gi,{text:e.blocked},"w"),a(Nn,{children:[r,a(er,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Kn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Pc(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Nn,{children:[a(er,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Kn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Oi,{releases:e.
installedNotes},"n"),a(Nn,{children:[h("span",{className:"cs-upd-ok",children:[a(j,{name:"check",size:13}),"Ready to use"]},"ok"),a(er,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Kn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Oi,{releases:e.notes},"n"),e.notes.length?null:h(U,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(j,{name:"link-external",size:12})]},"new"),a(Gi,{text:e.blocked},"w"),a(Nn,{children:[a(U,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(er,{},"fill"),a(Mc,{update:e},"go")]},"f")]}}o(PC,"content");var TC='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Jv({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=F(null),c=t&&!(n==="idle"&&!e.ready);return O(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(TC)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(m=>{if(m.key!=="Tab")return;let f=p();if(!f.length){m.preventDefault();return}let g=f.indexOf(document.activeElement),b=m.shiftKey?
g<=0?f.length-1:g-1:g===-1||g===f.length-1?0:g+1;m.preventDefault(),f[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),O(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:PC(e,s?i:null)})}):null}o(Jv,"UpdateDialog");function Xv({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let m=F(null),[f,g]=B(0);return O(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||m.current===r||(m.current=r,l.current=!0,Qt(!0),(async()=>{let b=null;try{if(await p()){m.current=null;return}b=[z,"status"];let w=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(w.result)?[z]:null}catch{m.current=null}finally{l.current=!1,Qt(!1),g(w=>w+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),f}o(Xv,"useMaintenance");function Zv(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Zv,"parts");function e1(e,t){let[n,r]=[Zv(e),Zv(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(e1,"isNewer");function xu(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>e1(r.version,t)&&(!n||!e1(r.version,n)))}o(xu,"releasesBetween");var Tc=30*6e4,_C=15*6e4,IC=5e3,DC=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),t1="updateLater";function yu(e){let t=je(e,rn);return t&&typeof t=="\
object"?t:null}o(yu,"pendingUpdate");function OC(e){let t=je(e,Cr);return t&&ke(e,Cr,null),t&&Date.now()-Number(t.at??0)<_C?t:null}o(OC,"takeMarker");function GC(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(GC,"queuedSentence");var wu={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function n1({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Me(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,m=xe({queryKey:[z,"plugin-update",p],queryFn:o(async()=>{let L=await gp(
d);return L?{target:L,row:yx(await qt(L,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:Tc,staleTime:Tc/2,refetchOnWindowFocus:!1,retry:!1}),f=xe(
{queryKey:[z,"releases"],queryFn:o(async()=>(await Tt(yf,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:Tc,staleTime:Tc/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=B(()=>{let L=OC(e);if(L)return{
phase:L.restart?"restart":"done",step:0,announce:!!L.restart,restartFor:"hermes",from:L.from??null};let X=yu(e);return X?{phase:"partial",step:0,error:X.error??null}:{phase:"idle",step:0}}),[w,x]=B(()=>g.
phase==="done"),[A,y]=B(()=>je(e,t1)),k=!!t.data?.restart_needed,K=F(!1),v=F({tried:!1,after:-1}),N=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);O(()=>{g.announce&&I.notify({kind:"w\
arning",message:`hermretro was updated. ${wu.hermes} to finish loading it.`})},[]);let P=m.data?.row??null,M=m.data?.target??null,E=f.data?.ok?f.data.releases:[],S=xu(E,u),_=S[0]?.version??null,T=!!M&&
(P?.update_available===!0||S.length>0&&!!P&&!P.pinned_sha),C=P?.update_target??null,R=!!(A&&(_&&A.version===_||C&&A.target===C||!_&&!C&&A.version===null)),G=n&&k&&!!d&&!d.linked,D=xe({queryKey:[z,"upd\
ate-busy"],queryFn:o(async()=>on(await Al(N)),"queryFn"),enabled:n&&(T&&g.phase==="idle"||g.phase==="partial"||G),refetchInterval:IC,retry:!1}),q=g.raced&&(D.dataUpdatedAt??0)>g.racedAt,W=!q&&g.raced||
(Array.isArray(D.data)?D.data:[]);O(()=>{q&&b(L=>({...L,raced:void 0,racedAt:void 0}))},[q]);let V=o(L=>r?DC(L):s||(W.length?cs(W,L):null),"blockedFor"),$=V("update"),se=Xv({maintain:l,running:n,ready:T,
revision:C??_,blocked:$,busy:K,phase:g.phase,enabled:!k&&t.data?.auto_update&&!d?.linked&&!P?.pinned_sha&&Array.isArray(D.data),sampledAt:D.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),Q=o(()=>{
let L={version:_,target:C};y(L),ke(e,t1,L)},"later"),Y=o(async(L={})=>{if(K.current||!M)return;if(x(!0),$){s||b(he=>({...he,queued:L}));return}K.current=!0,Qt(!0),b({phase:"updating",step:0});let X=!!yu(
e),te;try{let he=null;try{he=await Al(N)}catch(Ie){te={kind:"failed",error:`Could not reach the hermretro profile (${String(Ie?.message??Ie)})`}}te??=await Sl({install:M,studio:he,options:L,resume:X,busy:o(
()=>on(he),"busy"),confirmInstallIdle:i,onStep:o(Ie=>b(qe=>({...qe,step:Ie})),"onStep"),onWaiting:o(Ie=>b(qe=>({...qe,waiting:Ie})),"onWaiting"),installed:o(()=>ke(e,rn,{at:Date.now(),error:null}),"in\
stalled"),refused:o(()=>ke(e,rn,null),"refused"),remember:o(Ie=>{ke(e,rn,null),ke(e,Cr,{...Ie,from:u})},"remember")})}finally{K.current=!1,Qt(!1)}c.invalidateQueries({queryKey:[z]}),te.kind==="partial"||
yu(e)&&["failed","blocked"].includes(te.kind)?(ke(e,rn,{at:Date.now(),error:te.error??null}),b({phase:"partial",step:0,error:te.error??null})):te.kind==="updated"?b({phase:te.restart||!te.pageRefreshed?
"restart":"done",step:2,restartFor:te.restart?"hermes":"app",from:u}):te.kind==="current"?(b({phase:"idle",step:0}),x(!1),Q(),I.notify({kind:"success",message:"hermretro is already up to date."})):te.
kind==="busy"?b(he=>({phase:X?"partial":"idle",step:0,error:X?he.error??null:null,queued:X?!1:L,raced:te.chats,racedAt:D.dataUpdatedAt??0})):te.kind==="review"?b({phase:"review",step:0,review:te}):b({
phase:"failed",step:0,error:te.error})},"start"),ne=o(async()=>{if(K.current)return;K.current=!0,Qt(!0),b({phase:"updating",step:1});let L;try{let X=null;try{let Se=Pe();X=await Al(N)??{...Se.discovery.
selection,owner:Se}}catch(Se){L={kind:"failed",error:`Could not reach the hermretro profile (${String(Se?.message??Se)})`}}let te=await gp(d);!L&&!te&&p&&p!==Ae&&(L={kind:"failed",error:`Could not rea\
ch the ${p} profile, where hermretro is installed`}),L??=await El({install:te,studio:X,busy:o(()=>on(X),"busy"),confirmInstallIdle:i,loadedNow:o(()=>ke(e,Cr,{result:"updated",restart:!1,at:Date.now(),
from:u}),"loadedNow")})}finally{K.current=!1,Qt(!1)}(L.kind!=="reloaded"||!L.pageRefreshed)&&ke(e,Cr,null),L.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):L.kind==="fa\
iled"?b({phase:"partial",step:0,error:L.error,reloadOnly:!0}):b({phase:L.kind==="reloaded"&&L.pageRefreshed?"done":"restart",step:2,restartFor:L.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries(
{queryKey:[z]})},"reload"),ie=G&&["idle","failed"].includes(g.phase)&&Array.isArray(D.data)&&(D.dataUpdatedAt??0)>v.current.after&&!V("reload");O(()=>{k||(v.current={tried:!1,after:-1})},[k]),O(()=>{ie&&
!v.current.tried&&!K.current&&(v.current={...v.current,tried:!0},ne())},[ie,se]),O(()=>{g.queued&&g.phase==="idle"&&!$&&!K.current&&Y(g.queued)},[g.queued,g.phase,$]);let oe=g.phase,Re=o(()=>b(L=>L.phase===
"done"?{phase:"idle",step:0}:L),"finished");return{visible:oe!=="idle"||T,ready:T,card:T&&oe==="idle"&&!g.queued&&!w&&!R,checked:!!P,linked:!!d?.linked,phase:oe,step:g.step,blocked:g.queued&&$&&!s?GC(
W,r):$,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:_,notes:S,installedNotes:g.from?xu(E,g.from,u):E.filter(L=>L.version===u),restartAdvice:wu[g.
restartFor]??wu.hermes,open:w,setOpen:o(L=>{x(L),L||Re()},"setOpen"),start:o(()=>{Y()},"start"),finish:o(()=>{g.reloadOnly?ne():Y()},"finish"),agree:o(()=>{Y(g.review?.retry??{})},"agree"),cancel:o(()=>{
b({phase:"idle",step:0}),x(!1)},"cancel"),later:Q,whatsNew:o(()=>{e.os?.openExternal?.(Vo.releases)},"whatsNew"),openPlugins:o(()=>I.navigate(Ao),"openPlugins")}}o(n1,"usePluginUpdate");function vu(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Hf():null}}o(vu,"pageVisit");function r1({ctx:e}){let[t,n]=B({fast:!0,pollDoctor:!1}),
r=wp(),s=Of({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(ai.Provider,{value:s.backend==="ok",children:a(ea.Provider,{value:s.canOpenPlayer,children:a(FC,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(r1,"StudioPage");function FC({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Me(),[i,l]=ui(e),[c,d]=B(()=>{let Ee=je(e,"page","build");return vu(Jw(Ee)?Ee:"build",0)}),p=c.page,{backend:u,
canOpenPlayer:m,doctor:f,gateway:g,isCurrentGateway:b,status:w,statusKey:x}=t,A=w.isFetching||f.isFetching,y=u==="ok",k=fi({backend:u,doctor:f,memory:i,status:w}),K=at(),v=y?w.data.via_profile??null:null,
N=y?!v&&!!w.data.profile?.is_studio:null;ce(()=>{N!==null&&Nf(K,N)},[K,N]);let P=F(null);(P.current===null||w.data&&!w.isFetching)&&(P.current=Hw(w.data));let M=Xw(P.current),E=M.find(Ee=>Ee.id===p)??
M[0],S=E.id,_=ae(()=>S===p?c:vu(S,c.visit+1),[S,p,c]);ce(()=>{y&&_!==c&&d(Ee=>Ee===c?_:Ee)},[y,_,c]);let{buildSelection:T,buildPending:C,buildPlayer:R,visit:G}=_,D=ye(Ee=>{d(Xe=>Xe.page==="build"&&Xe.
visit===G?Ee(Xe):Xe)},[G]),q=ye(Ee=>{D(Xe=>Xe.buildSelection===Ee?Xe:{...Xe,buildSelection:Ee})},[D]),W=o(Ee=>{D(Xe=>({...Xe,buildPending:Ee(Xe.buildPending)}))},"changeBuildPending"),V=!!w.data?.hardware_enabled,
$=y&&(!!f.data||f.isError),se=r.state!=="ready"&&!r.reconciling,Q=k.find(Ee=>Ee.id==="toolchain"),Y=y&&Q?.state==="todo",ne=r.state==="ready"&&y,ie=fp({ctx:e,enabled:ne,polling:ne&&Y}),oe=n1({ctx:e,installing:ie.
starting||ie.busy,installError:ie.updateBlock,confirmInstallIdle:ie.confirmIdle,maintain:r.request,running:ne,status:w}),Re=Vr(y?ct:null);Hv({doctor:f,install:ie,setPolling:n,studioActive:ne,toolchainStep:Q});
let L=o((Ee,Xe=null)=>{if(!M.some(Cn=>Cn.id===Ee))return;let vs=o(()=>{d(Cn=>Ee===Cn.page&&Xe===null?Cn:vu(Ee,Cn.visit+1,Xe)),ke(e,"page",Ee)},"visitPage");R&&(Ee!==p||Xe!==null)?R.leave(vs):vs()},"go"),
X=F(L);X.current=L,O(()=>Gf((Ee,Xe)=>X.current(Ee,Xe)),[]),O(()=>{r.state==="arrival"&&X.current("build","new")},[r.state]);let te=o(()=>Qv(s,w,b),"refresh"),Se=o(()=>{l({hardwareWanted:!0}),I.navigate(
vo)},"setUpDevice"),he=Lv({backend:u,canOpenPlayer:m,status:w,page:S,buildPlayer:R}),{pageLive:Ie,frameRef:qe,readMetadata:we,retainingBuild:_e,actionsReady:We,canUseBackend:De,canHandoff:Qe,canMovePlayer:rt}=he,
[Be,ot]=B(!1),ee=String(Z(Ji).id),ge=kc(e),de=mp({canUseBackend:De,ready:We,scope:he.metadataScope,onSignedIn:te}),pe=vp(e,Ap,na(w.data?.doctorTarget?.route??null,m)),re=$v({...he,canOpenPlayer:m,ctx:e,
gated:se,go:L,isCurrentGateway:b,optionsOpen:Be,page:S,running:y}),xt=_e||!y&&re.playerVisible,Ot={ambientStudio:!!N,ctx:e,page:S,go:L,refresh:te,refreshing:A,backend:u,doctor:f,gateway:g,status:w,viaProfile:v,
install:ie,pluginUpdate:oe,hardwareOn:V,setUpDevice:Se,buildSelection:T,buildPending:C,buildPlayer:R,retainingBuild:_e,changeBuildPending:W,selectBuild:q,games:re.shelf,gameList:re.gameList,libraryError:re.
libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[z,"games"]})},"gamesChanged"),play:re.play,player:{game:re.game,gameError:re.gameError,query:re.player,focused:re.bridge.focused,rebuilt:re.
rebuilt,capturesOpen:re.capturesOpen,ask:re.ask,fullScreen:o(()=>{re.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>re.setDismissed(re.currentBuild),"later"),reload:o(
()=>re.setEmu(Ee=>({id:re.game.id,reload:Ee.reload+1})),"reload"),refresh:o(()=>{te(),re.setEmu(Ee=>({id:Ee.id,reload:Ee.reload+1}))},"refresh"),toggleCaptures:o(()=>re.setCapturesOpen(Ee=>!Ee),"toggl\
eCaptures")}},it=!se&&(y||xt),Ge=y?null:a(yv,{backend:u,gateway:g,onRefresh:te,refreshing:A,status:w},"off"),Ht=it?a(es.Provider,{value:{key:he.playerTarget,actionsReady:We,canUseBackend:De},children:a(
Ov,{page:E,shell:Ot},S)},"page"):se?a(yp,{flow:r},"first-run"):Ge,Yt=se?"cs-fr-pad":it?E.pad??null:null,Lr=y&&$&&!se?k.find(Ee=>!Ee.hardware&&!Ee.complete):null,tr=it&&E.OverPlayer?a(E.OverPlayer,{shell:Ot},
"over"):null,cn=re.showPlayerStage||re.frameKey?Ie?a(Er,{ctx:e,frameKey:re.frameKey,frameRef:qe,game:re.game,gameError:re.gameError,onLoad:re.onFrameLoad,player:re.player,ready:re.bridge.frame.ready,stageRef:re.
stageRef,visible:re.playerVisible,over:tr},"player"):re.onEmulator?a(Zo,{onBring:o(()=>Ft("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Cu,{className:"h-full",style:{
height:"100%"},children:h("div",{className:"cs-page","data-page":S,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`\
url("${cv.hermes}")`,"--cs-cart":Re?`url("${Re.cart}")`:void 0},children:[a(tc,{},"style"),!se&&a(Vv,{update:oe},"update-card"),!se&&a(Jv,{update:oe},"update-dialog"),a(qv,{reset:ge},"reset-run"),se?null:
a(xv,{nav:{page:S,playing:!!(cn&&re.game&&re.player.data?.url)},onGo:o(Ee=>{ot(!1),L(Ee)},"onGo"),onRefresh:te,options:{open:Be,toggle:o(()=>ot(Ee=>!Ee),"toggle")},pages:M,update:oe,viaProfile:v},"nav"),
h("div",{className:["cs-pad",Yt,!se&&Be?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(mv,{ctx:e},"background"),!se&&Be?a(Dv,{ctx:e,onClose:o(()=>ot(!1),"onClose"),studio:{games:re.gameList,
read:we,ready:We,scope:he.metadataScope,status:w.data,statusKey:x,steps:k,updateSetup:l,deviceSoftware:pe,reset:ge}},ee):null,Lr?a(hp,{step:Lr,profile:w.data?.profile,signIn:de},"repair"):null,Ht,se?null:
cn,!se&&Yt&&Qe&&re.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:Ot,canMovePlayer:rt},"side"):null,!se&&xt?Ge:null,Yt?null:a(Ag,{ctx:e},"foot")]},"pad")]})})}o(FC,"StudioContents");var Une={id:z,name:"hermretro",register(e){Df(e),Zw(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(av,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Ku,data:{
path:wo},render:o(()=>a(r1,{ctx:e}),"render")},{id:"nav",area:Ru,order:60,data:{codicon:"game",label:"HermRetro",path:wo}},{id:"open",area:Eu,data:{id:`${z}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>I.navigate(wo),"run")}}])}};export{Une as default};
