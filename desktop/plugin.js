/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 1311a20ff146f689d51b47f6d109752f77d62ea213a215c16566072c71b69d98
 * body: sha256 148d3f7f4f53dfa3e30852810b1024da555ef9a3f93225d4c02aa6835a288df4
 */
var S1=Object.defineProperty;var o=(e,t)=>S1(e,"name",{value:t,configurable:!0});import{atom as pe,Button as U,Codicon as L,CopyButton as qi,Dialog as Mt,DialogContent as Pt,DialogFooter as Tt,DialogHeader as gt,DialogTitle as bt,host as I,Input as $i,ListRow as Pu,MessageTextContent as Bs,
PALETTE_AREA as Tu,randomUuid as Wr,ROUTES_AREA as _u,SandboxedFrame as Iu,ScrollArea as Ou,SegmentedControl as Du,SIDEBAR_NAV_AREA as Gu,Tip as xt,useQuery as xe,useQueryClient as _e,useTheme as Fu,useValue as Z}from"@hermes/plugin-sdk";
import{createContext as _t,createElement as cB,memo as ir,useCallback as Ke,useContext as Fe,useEffect as O,useId as Hi,useLayoutEffect as ae,useMemo as le,useRef as F,useState as C,useSyncExternalStore as Lu}from"react";
import{Fragment as Yi,jsx as a,jsxs as m}from"react/jsx-runtime";function E1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(E1,"createEv\
ents");var Rs=E1(),ko=o((e,t)=>Rs.on(e,t),"on"),Pn=o((e,t)=>Rs.emit(e,t),"emit");function pn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(pn,"createRegistration");var q="hermretro",So="/hermretro",wt="demo",Qi={id:wt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ke="hermretro",ju=`hermes plugins enable ${q}`,Eo=`/settings?tab=plugins&agent=${q}&profi\
le=${ke}`,Vi="/settings?tab=providers",Ko=`/capabilities?tab=plugins&plugin=${q}`,fe="HermRetro";var ue=Object.freeze({asset:`plugin.${q}.asset`,asset_info:`plugin.${q}.asset_info`,asset_restore:`plugin.${q}.asset_restore`,assets:`plugin.${q}.assets`,benchmark:`plugin.${q}.benchmark`,benchmark_batch_delete:`\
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
aude_sign_in`,studio_profile:`plugin.${q}.studio_profile`}),Uu=ue.asset,zu=ue.asset_info,Wu=ue.asset_restore,qu=ue.assets,$u=ue.benchmark,Hu=ue.benchmark_batch_delete,Yu=ue.benchmark_compare,Qu=ue.benchmark_cover,
Vu=ue.benchmark_export,Ju=ue.benchmark_keep,Xu=ue.benchmark_lineup_delete,Zu=ue.benchmark_lineup_save,ef=ue.benchmark_play,tf=ue.benchmark_prompt_delete,nf=ue.benchmark_prompt_save,rf=ue.benchmark_rate,
of=ue.benchmark_run,Ji=ue.benchmark_run_start,sf=ue.benchmark_run_stop,af=ue.benchmark_runs,lf=ue.benchmark_setup_save,cf=ue.benchmark_timeline,Lc=ue.benchmark_transcript,df=ue.build,pf=ue.build_restore,
uf=ue.builds,ff=ue.capture_image,mf=ue.captures,hf=ue.device_install,Ms=ue.doctor,Tn=ue.first_run,gf=ue.game_build_status,Ps=ue.game_delete,bf=ue.game_go_back,xf=ue.game_image,yf=ue.game_inspect,wf=ue.
game_install,vf=ue.game_jobs,Af=ue.game_thumb,jc=ue.game_update,kf=ue.game_updates,Sf=ue.games,_n=ue.install,Ef=ue.page_art,In=ue.player,Kf=ue.plugin_setting,Xi=ue.presentations,Nf=ue.releases,Ts=ue.remove_tools,
Cf=ue.reset,Uc=ue.reset_plan,Bf=ue.skins_folder,vt=ue.status,Rf=ue.studio_claude_sign_in,Zi=ue.studio_profile;var K1=pn(),qr,N1=0,ea,It=pe(0),ta=pe(0),No=new Map,On=new Map;function Mf(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Mf,"newDiscovery");function Co(){try{
return I.state.profile?.get?.()??null}catch{return null}}o(Co,"activeProfile");var ar=o(()=>I.activeConnectionId?.()??I.state.connectionId?.get()??null,"ambientConnection");function Ie(){let e=ar(),t=Co();
if(qr?.connectionId!==e||qr?.profile!==t){let n=qr,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?No.set(n.key,s):No.delete(n.key)}qr=
{connectionId:e,profile:t,key:r,id:++N1,stamp:Symbol(),discovery:Mf(No.get(r))},n&&ea?.(n)}return qr}o(Ie,"routingVisit");var oa={get:Ie,listen(e){let t=I.state.connectionId?.listen?.(e),n=I.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Pf(e,t){ea=t;let n=K1(e,()=>{let r=qr;qr=void 0,ea=void 0,No.clear();for(let{pending:s}of On.values())for(let i of s)i();On.clear(),r&&t(r)});n.add(I.state.
connectionId?.listen?.(Ie)),n.add(I.state.profile?.listen?.(Ie))}o(Pf,"watchRouting");var ct=o(()=>Ie().discovery,"currentRouting");function Tf({owner:e=Ie(),rescan:t=!1}={}){if(e!==Ie())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Mf(null,t?0:r,n),ea?.(e),e.discovery}o(Tf,"forgetRoute");var zc=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),na=o((e,t)=>zc(t?.connectionId??
e.connectionId,He(t)??e.profile),"targetRouteKey"),ra=o((e,t)=>(On.get(e)?.deletedAt??0)>t,"deletedAfter"),fn=o((e,t,n=0)=>!ra(na(e,t),n),"routeStillPresent");async function Wc(e,t,n={},r,s=It.get()){
let i=na(e,t),l=o(()=>!ra(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=On.get(i)??{deletedAt:0,pending:new Set};On.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h=t?I.requestProfile(t,vt,n,r):I.request(vt,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&On.get(i)===c&&On.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(Wc,"readRouteStatus");function _f(e,t){let n=Ie(),r=zc(t?.connectionId??e.connectionId,He(t)??ke),s=On.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=It.
get()+1,On.set(r,s);let i=o((c,d)=>c?.route&&zc(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of No)i(d)&&No.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();It.set(s.deletedAt)}o(_f,"forgetDeletedStudio");var un=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function If(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,ta.set(ta.get()+1))}o(If,"setAmbientStudio");function dt(){
let{selection:e,ambientStudio:t}=ct();return e?.profile===ke?e:t||Co()===ke?{route:null,profile:null}:null}o(dt,"studioTarget");var Of=3e4;function He(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(He,"routeProfile");async function C1(e,t){if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return[];let n=await I.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(He(s)===ke)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(C1,"profileRoutes");async function*Df(e,t,n){let r=It.get(),s=new Set;
for(;t();){let i=It.get(),l=await C1(e,t),c=n?l.filter(d=>He(d)===ke):l.filter(d=>(d?.profile??He(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=na(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await Wc(e,d,{},void 0,r),f=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&f&&(yield{data:u,route:d,profile:He(
d),stillPresent:h,revision:r})}catch{}if(n&&!ra(p,r))return}}if(!c.some(d=>ra(na(e,d),i)))return}}o(Df,"probeRoutes");async function qc(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=qc(e),"resume")}}o(qc,"nextCandidate");function Gf(e,t){return qc(Df(e,t,!1))}o(Gf,"findRoute");function Ff(e,t){return qc(Df(e,t,!0))}o(Ff,"readStudioRoute");var aa=_t(()=>!0);function ce(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ce,"describeRequestError");var Lf=pe(
null);function Uf(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Co(),connectionId:ar()}}o(Uf,"backendTarget");async function $c(e,t,n,r,s=null,i=null){let l=Uf(
s,i);return t===vt?{...await Wc(e,s,n,r),profile:i,target:l}:{data:s?await I.requestProfile(s,t,n,r):await I.request(t,n,r),profile:i,target:l}}o($c,"requestBackend");function Ot(e,t={},n){let r=Ie(),
s=r.discovery;return zf(r,s,()=>ct()===s,e,t,n)}o(Ot,"callBackend");function jf(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(jf,"keepFallbackProbe");async function B1(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Of)return;t.scannedAt=Date.now(),jf(t,Gf(e,()=>ct()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
jf(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(B1,"discoverFallback");async function zf(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
ke)try{return await $c(e,r,s,i,l.route,l.profile)}catch(d){if(!ce(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await $c(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===vt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ce(d).notLoaded||!n()||!t.selection?.route&&(await B1(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await $c(e,r,s,i,p.route,p.profile)}catch(u){throw ce(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(zf,"callDiscoveredBackend");async function R1(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await zf(e,t,n,vt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==ke){
let p=t.adoption??={first:Ff(e,()=>ct()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==ke&&(t.scan=null,t.selection={route:u.route,profile:ke}),t.selection.route===u.route))return{data:{...u.data,via_profile:ke,doctorTarget:Uf(u.
route,ke)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(R1,"fetchStatus");var mn=[q,"status"],
$r=[q,"doctor"],M1=pn(),sa;function Hc(e,t){return!t?.doctorTarget||fn(e,t.doctorTarget.route,t.routeRevision)}o(Hc,"statusTargetPresent");function Yc(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Yc,"statusMatchesSelectio\
n");function Wf(e){Pf(e,n=>{sa?.cancelQueries({queryKey:mn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),M1(e,()=>{sa=void 0}).add(It.listen(()=>{sa?.invalidateQueries(
{queryKey:mn,predicate:o(({queryKey:n,state:r})=>!Hc({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Wf,"startBackend");function ia({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(ia,"cancelQuery");async function P1(e,t,n){let r=Ie();if(r.profile!==t||r.connectionId!==n)return ia(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>ct()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await R1(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(P1,"fetchStatusForQuery");async function _s(e,t,n){
if(!t())return ia(e),null;try{let r=await n();return t()?r:null}finally{t()||ia(e)}}o(_s,"fetchWhileCurrent");async function T1(e,t){if(e?.route)return I.requestProfile(e.route,Ms,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return _s(t,()=>e.profile===Co()&&e.connectionId===ar(),()=>I.request(Ms,{},6e4))}o(T1,"fetchDoctor");function Qc(e,t=Co()){let n=e?.doctorTarget;return{queryKey:[
...$r,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>T1(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(Qc,"doctorQueryOptions");function _1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:mn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(_1,"lastStatu\
s");function qf({fast:e,pollDoctor:t,enabled:n=!0}){let r=_e();O(()=>{sa=r},[r]);let s=Z(I.state.gateway);Z(I.state.connectionId??Lf),Z(I.state.profile??Lf),Z(It);let i=Ie(),{connectionId:l,profile:c}=i,
d=Z(I.state.focusedSessionId),p=s==="open",u=o(()=>i===Ie(),"isCurrentGateway"),h=[...mn,d??null,c,l],f=xe({queryKey:h,queryFn:o(A=>P1(A,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,
placeholderData:o(()=>_1(r,c,l),"placeholderData"),retry:!1}),g=f.data,b=!!g?.ok,y=g?.doctorTarget,x=o(()=>u()&&n&&p&&b&&!f.isError&&Hc(i,g)&&(!y||Yc(i,y)&&(g.routeVisit===i.stamp||!!y.route)),"canOpe\
nPlayer"),k=!!(y&&Hc(i,g)&&(y.route||y.connectionId===l&&y.profile===c)),w=xe({...Qc(f.data,c),enabled:n&&p&&b&&!f.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),K="\
checking";return p?f.isError?K=ce(f.error).notLoaded?"unavailable":"failed":f.data&&!f.data.ok?K="error":b&&(K="ok"):K="offline",{backend:K,canOpenPlayer:x,connected:p,doctor:w,gateway:s,isCurrentGateway:u,
status:f,statusKey:h}}o(qf,"useBackend");async function pt(e,t={},n){let r=ct().selection?.route;return r?I.requestProfile(r,e,t,n):I.request(e,t,n)}o(pt,"callStudio");function la(e,t){let n=Ie();return r=>n!==
Ie()||!t()?(ia(r),null):pt(In,{id:e},3e4)}o(la,"studioPlayerRequest");async function Vc(e=pt,{catalog:t=!1}={}){let n=await e(Sf,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(Vc,"readGamesShelf");async function Ge(e,t={},n,r){let s=dt();if(!s)throw new un;return s.route?r?I.requestProfile(s.route,
e,t,n,r):I.requestProfile(s.route,e,t,n):I.request(e,t,n)}o(Ge,"callStudioOnly");function Xe(e,t){let{message:n,notLoaded:r}=ce(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Xe,"studioError");function $e(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o($e,"stored");function Se(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Se,"remember");var Is=null;function $f(e){return Is=e,()=>{Is===e&&(Is=null)}}o($f,"lendGo");async function Xc(e,t){try{return await I.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Xc,"insertText");
async function I1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Xc(t,n))return!0}return!1}o(I1,"insertWhenMount\
ed");function ca(e,t){return{target:{profile:e?ke:null,chatRoute:e},canUseBackend:t}}o(ca,"studioChat");var Jc=o(()=>I.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Zc(e,t,{
fresh:n=!1,target:r=dt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);I.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Xc(null,t)){Jc();return}if(!s())return;
let c=I.state.focusedSessionId.get();if(c&&await Xc(c,t)){Jc();return}}if(!s())return;if(typeof I.newChat=="function")try{if(await(i?I.newChat(r.chatRoute??i):I.newChat()),await I1(e,"new",t,s)){Jc();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);I.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Zc,"sendPromptToChat");var At=o(e=>!!e&&e.id!==wt&&e.source!==!0,"chatless");function hn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
wt)return n?Zc(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!At(t)){if(n&&Pn("games.chatPromptRequested",{game:t,prompt:n}),Is){Is("build",t.id);return}Se(e,"page","build")&&Se(e,"buildSelected",t.id),I.
navigate(So)}}}o(hn,"openGameChat");var Hf=5e3,Yf="modelCatalogs",O1=4,ed=new Map,td=null,Os=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),da=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),nd=o((e,t)=>da(e).find(n=>n?.slug===
t.slug),"rowOf");function Qf(e){td=e??null,ed.clear()}o(Qf,"keepCatalogs");function Vf(){let e=$e(td,Yf);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Vf,"saved");var Jf=o(e=>ed.get(e)??{providers:Vf().
find(([t])=>t===e)?.[1]},"settledOn");function Xf(e,t){let n=Os(e),r=Os(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Xf,"keepListed");function D1(e,t){let n=Jf(e),r=da(t).map(s=>s.total_models>Os(s).length?Xf(nd(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));ed.set(e,{providers:r}),Se(td,Yf,[...Vf().filter(([s])=>s!==e).slice(1-O1),[e,r]])}o(D1,"settle");var G1=o((e,t)=>da(
t).length?{...t,providers:t.providers.map(n=>Xf(nd(e,n),n))}:t,"keepModels"),F1=o((e,t)=>da(t).some(n=>Os(nd(e,n)).some(r=>!Os(n).includes(r))),"leavesOut");function pa(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Jf(l),since:null},u=await r(),h=p.since!==null,f=h&&c-p.
since<Hf;return h&&!f&&!F1(p.first,u)?(s?.promise===i&&D1(l,u),{answer:u,source:l,since:null}):{answer:G1(p.answer,u),source:l,since:f?p.since:Date.now(),first:f?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Hf:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(pa,"catalogRead");var Lt=pe(null),ua=new Set,Ds=new Map;function fa(e,t=()=>{}){let n=[...ua].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(fa,"afterSaves");var jt=o((e,t=()=>{})=>{if(Lt.get()!==e&&!Ds.has(e)){let n=o(s=>()=>{Ds.delete(e),s()},
"settled"),r=fa(n(()=>Lt.set(e)),n(t));r&&Ds.set(e,r)}},"claimLive"),gn=o(e=>{Ds.get(e)?.(),Ds.delete(e),Lt.get()===e&&Lt.set(null)},"releaseLive"),Bo=o((e,t)=>Lt.get()===e?fa(t):t(),"leaveLive");var Ro=pe({});function Zf({gameId:e,...t}){Ro.set({...Ro.get(),[e]:t})}o(Zf,"notePresented");function em(e=null,t=void 0){let n=pe(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Ge(
Xi,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(ce(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Ro.get(),since:n,
capture:s,startedChat:e}}o(em,"selectionState");async function rd(e,t){let n=em(e,t);return await n.capture(),n}o(rd,"playerSelection");function tm(){let e=pe(em()),t=pe(null),n=null,r=o(i=>Bo(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?rd():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(tm,"createBuildPlayerVisit");var nm=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var rm=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var om=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var sm=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var od={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},J="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",qe="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var im="96px",am=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${im}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${im}) +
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
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;function ma(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(ma,"backgroundOf");var L1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,j1=/^#[0-9a-f]{6}$/i;var lr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Gs=o(e=>typeof e=="string"&&e.length<=4e6&&L1.test(e)?e:"","cleanImage"),lm=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&j1.test(t)):null,"cleanColors");function cm(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[lr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:lr(
n,600)]))}o(cm,"cleanMetadata");function U1(e,t){let n=lm(e?.colors),r=lm(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:lr(e?.id,200),name:lr(e?.name,120),role:lr(e?.role,40),
metadata:cm(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Gs(e?.image)}}o(U1,"cleanMark");var sd=o(e=>Array.isArray(e)?e.slice(0,20).map(U1).filter(t=>t.id):[],"cleanMarks");function dm(e){
return{target:{name:lr(e?.target?.name,120),role:lr(e?.target?.role,40),metadata:cm(e?.target?.metadata)},note:lr(e?.note,2e3),image:Gs(e?.image)}}o(dm,"cleanNote");var pm={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},um={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},fm=o(e=>Object.hasOwn(um,e)?um[e]:e.length===1?e.toUpperCase():e,"cap"),z1=new Set(["shift","control","alt","meta","tab","escape"]);function id(e){
let t=new Map;for(let[r,s]of Object.entries(pm)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!z1.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(pm).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(fm(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(id,"bindingsFor");var mm=id(),Fs=mm.buttons;function hm(e,t=mm){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?fm(n):null}
o(hm,"gameKey");var ot=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),kt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),p2=Object.freeze(["full","screen","device"]),u2=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Hr=160,Mo=144,gm=850/1440,bm=.621177;var q1="input, textarea, select, [contenteditable]",$1="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",H1="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",xm=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),Y1=2500;function Q1(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:ma(e.parentElement,getComputedStyle).css,ink:t.color}}o(Q1,"appColours");function V1({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(V1,"themeCss");function ad(e,t){let n=e.target;return!hm(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(q1)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.($1):!e.key.startsWith("Arrow")||!n?.closest?.(H1)}o(ad,"forwardsGameKey");function cr({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=C(!1),[
d,p]=C(xm),[u,h]=C([]),f=F(new Map),g=F(0),b=F({}),y=F(),x=F(!s),k=F(!1),w=F(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let K=Ke(B=>{try{t.current?.contentWindow?.postMessage(B,"*")}catch{}},
[]),A=Ke((B,D={})=>K({cs:"cmd",...D,type:B}),[]),v=Ke(()=>A(b.current.visible?ot.RELEASE:ot.HOLD),[]),N=F(""),M=Ke(B=>{let D=t.current?V1(Q1(t.current)):"";D&&!(B&&D===N.current)&&(N.current=D,A(ot.THEME,
{css:D}))},[]),R=Ke(()=>{for(let{key:B,code:D}of w.current.values())A(ot.KEY,{key:B,code:D,down:!1});w.current.clear()},[]),E=Ke(()=>{y.current=void 0,p(xm),h([]),w.current.clear(),k.current=!1;for(let B of f.
current.values())B();f.current.clear()},[]);O(E,[i,E]),O(()=>{if(!s)return;let B=o(D=>{x.current=!!(s.current&&D.target&&s.current.contains(D.target)),x.current||R()},"arm");return window.addEventListener(
"pointerdown",B,!0),window.addEventListener("focusin",B,!0),()=>{window.removeEventListener("pointerdown",B,!0),window.removeEventListener("focusin",B,!0)}},[]);let S=Ke((B,D,G=Y1)=>new Promise(z=>{let W=++g.
current;f.current.set(W,(H=D)=>z(H)),A(B,{id:W}),e.setTimeout(()=>{f.current.has(W)&&(f.current.delete(W),z(D))},G)}),[]);O(()=>{let B=o((z,W)=>{let H=f.current.get(z);H&&(f.current.delete(z),H(W))},"\
answer"),D={[kt.LISTENING]:z=>{E(),k.current=z.saves===!0,v(),M(!1)},[kt.FOCUS]:z=>c(!!z.value),[kt.SNAP]:z=>B(z.id,Gs(z.url)),[kt.STATE]:z=>{M(!1),y.current=id(z.controls),p({key:b.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!z.paused,muted:!!z.muted,annotating:!!z.annotating,recording:!!z.recording})},[kt.MARKS]:z=>h(sd(z.marks)),[kt.TAKEN]:z=>B(z.id,{image:Gs(z.image),marks:sd(z.marks)}),
[kt.FLUSHED]:z=>B(z.id,z.kept===!0),[kt.NOTE]:z=>{b.current.onAnnotate?.(dm(z))},[kt.LOG]:z=>z.level==="error"&&console.warn("[Chromatic player]",String(z.text??"").slice(0,500))},G=o(z=>{let W=t.current,
H=z.data;W&&z.source===W.contentWindow&&H&&typeof H=="object"&&D[H.cs]?.(H)},"onMessage");return window.addEventListener("message",G),()=>window.removeEventListener("message",G)},[]),O(()=>{if(!n)return;
let B=o(D=>{let G=D.type==="keydown",z=D.code||D.key,W=w.current.get(z);if(!G&&W){w.current.delete(z),A(ot.KEY,{...W,down:!1});return}!t.current||!x.current||!ad(D,y.current)||(D.preventDefault(),D.repeat||
(G&&w.current.set(z,{key:D.key,code:D.code}),A(ot.KEY,{key:D.key,code:D.code,down:G})))},"forward");return window.addEventListener("keydown",B),window.addEventListener("keyup",B),window.addEventListener(
"blur",R),()=>{window.removeEventListener("keydown",B),window.removeEventListener("keyup",B),window.removeEventListener("blur",R),R()}},[n]),O(()=>{if(typeof MutationObserver!="function")return;let B=new MutationObserver(
()=>M(!0));return B.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>B.disconnect()},[]),O(v,[n,i]),O(()=>{let B=o(()=>k.current?
{kept:S(ot.FLUSH,!1),resume:o(()=>A(ot.RESUME),"resume")}:null,"save");return ua.add(B),()=>ua.delete(B)},[]);let _=Ke(B=>A(ot.PRESS,{action:B}),[]),T=Ke(()=>S(ot.SNAP,""),[]),P=Ke(()=>S(ot.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:_},marks:u,snap:T,send:A,press:_,takeMarks:P}}o(cr,"usePlayerBridge");var Po=[],ld=new Set,ym=o(()=>{for(let e of ld)e()},"changed");function cd(){return Po.length?Po[Po.length-1].id:null}o(cd,"wantedBackground");function wm(e){return ld.add(e),()=>ld.delete(e)}o(wm,"on\
BackgroundChange");function To({id:e}){return ae(()=>{let t={id:e};return Po.push(t),ym(),()=>{Po.splice(Po.indexOf(t),1),ym()}},[e]),null}o(To,"Background");var vm="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Ue({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:vm,pathLength:100}),a("path",{className:"run",d:vm,pathLength:100})]}),a("span",{children:e})]})}
o(Ue,"Working");var Ut=_t(null),hd=_t(!1),Dn=new Map,bn=new Map,ga=new Set,dr=new Set,ud=pe(0),Am=200,dd=32*1024*1024,J1=15e3,Ls={state:"loading"},km={state:"none"},ha=0,pd=0,fd=!1,Sm=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),md=o(e=>Dn.get(e)??bn.get(e),"findAsset"),Em=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>J1,"expired");function gd(e){let t=bn.get(e);t&&(ha-=t.bytes,bn.delete(e),ga.delete(e))}o(gd,"dropCac\
hedAsset");function X1(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=bn.size<Am&&ha+r<=dd;if(!(r>dd||!e.listeners.size&&!s))for(e.bytes=r,bn.set(e.
key,e),e.listeners.size||ga.add(e.key),ha+=r;bn.size>Am||ha>dd;)gd(ga.values().next().value??bn.keys().next().value)}o(X1,"keepCachedAsset");async function Z1(e){let{path:t,version:n,root:r}=e,s=km;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Ge(Uu,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(Dn.get(e.key)===e&&!(!e.listeners.size&&(Dn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),X1(e);for(let i of e.listeners)i(s)}}o(Z1,"loadAsset");
function eA(){for(fd=!1;pd<4&&dr.size;){let e=dr.values().next().value;if(dr.delete(e),!e.listeners.size){Dn.delete(e.key);continue}pd+=1,Z1(e).finally(()=>{pd-=1,Km()})}}o(eA,"pumpAssets");function Km(){
!fd&&dr.size&&(fd=!0,queueMicrotask(eA))}o(Km,"scheduleAssetPump");function bd(e,t,n,r){let s=Sm(e,t,n),i=md(s),l=Em(i);if(i?l?(gd(s),i.result=Ls,i.failedAt=0,dr.add(i)):bn.delete(s)&&(bn.set(s,i),ga.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:Ls,failedAt:0},dr.add(i)),Dn.set(s,i),i.listeners.add(r),Km(),l)for(let c of i.listeners)c(i.result);else i.result!==Ls&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Dn.get(s)!==i||(dr.delete(i)||i.result!==Ls)&&Dn.delete(s)})}}o(bd,"subscribeAsset");function ba(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of bn)n(s)&&gd(r);for(let[r,s]of Dn)n(s)&&(Dn.delete(r),dr.delete(s));ud.set(ud.get()+1)}o(ba,"forgetAsset");
function xd(){return Z(ud)}o(xd,"usePutBack");function zt(e,t){let n=xd(),r=Fe(Ut),s=Fe(hd),i=e?Sm(e,t,r):null,l=i&&!s?Em(md(i)):!1,c=Ke(d=>e&&!s?bd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Lu(c,()=>i?md(
i)?.result??Ls:km)}o(zt,"useAsset");function pr(e,t){let n=Fe(Ut),r=zt(e,t),{state:s,asset:i}=r,l=F(null);ae(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(pr,"useAssetPreview");var yd=pe(!1);function St(){return!!yd.get()}o(St,"isUpdating");function xa(){return!!Z(yd)}o(xa,"useUpdating");function Vt(e){yd.set(!!e)}o(Vt,"setUpdating");var Jt="hermretro is updating. You can st\
art again in a moment.";var ur=o(e=>e.key??e.path,"attachmentKey");function wd(e,t){let n=new Set(e.map(ur));return[...e,...t.filter(r=>!n.has(ur(r)))]}o(wd,"mergeAttachments");var Nm=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ya=new Set(["openai-codex","openai-api"]),Yr=o((e,t)=>ya.has(e)&&t?.fast===!0,"hasFastMode"),js=o((e,t)=>({model:t.model,provider:t.provider,...e&&!Yr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var Us="chromatic_present_game",Qr="chromatic_rom_build",Cm=new Set([Qr,"chromatic_web_preview"]),wa="chromatic_build_report",fr="delegate_task";var va=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Ad="async_delegation_complete",tA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var ze=o(e=>typeof e=="string"?e:"","text"),Xt=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Gn=o((e,t=220)=>{let n=ze(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function zs(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(zs,"helperStatus");var Rm=o(e=>e.status!=="working","settled");function nA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(nA,"withTail");
function rA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(rA,"activityOf");function Mm(e={},t,n=Date.now()){let r=t.payload??{},s=ze(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Rm(i))return e;let c=t.type==="subagent.complete",d=c?zs(ze(r.status),!0):
"working",p=t.type==="subagent.tool"&&ze(r.tool_name)?{name:r.tool_name,text:Gn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Gn(r.text)?{text:Gn(r.
text)}:null,h=Xt(r.duration_seconds),f={id:s,parentId:ze(r.parent_id)||i?.parentId||null,depth:Xt(r.depth)??i?.depth??1,goal:ze(r.goal)||i?.goal||"",model:ze(r.model)||i?.model||null,delegationId:ze(r.
delegation_id)||i?.delegationId||null,childSession:ze(r.child_session_id)||i?.childSession||null,taskIndex:Xt(r.task_index)??i?.taskIndex??0,taskCount:Xt(r.task_count)??i?.taskCount??1,status:d,activity:rA(
i?.activity??null,t.type,p,u),tail:p?nA(i?.tail??[],p):i?.tail??[],summary:c&&Gn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:f},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}o(Mm,"reduceHelpers");function Pm(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=ze(s?.subagent_id),l=r[i];
if(!i||l&&Rm(l))continue;let c=zs(ze(s.status)),d=Xt(s.started_at),p=ze(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:ze(s.parent_id)||l?.parentId||null,depth:Xt(s.depth)??l?.depth??1,goal:ze(s.goal)||l?.goal||"",model:ze(s.model)||l?.model||null,delegationId:ze(s.delegation_id)||l?.delegationId||null,childSession:ze(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Pm,"rosterHelpers");function Bm(e,t){return{
index:Xt(e.task_index)??t,status:zs(ze(e.status)||(e.error?"failed":"completed"),!0),summary:Gn(e.summary||e.error,400)||null,duration:Xt(e.duration_seconds),subagentId:ze(e.subagent_id)||null,model:ze(
e.model)||null}}o(Bm,"outcomeOf");var vd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Tm(e){if(!e||typeof e!="object")return null;let t=vd(e.results),n=ze(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Gn(d,400)):[],s=vd(e.refused).map(Bm),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>ze(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:vd(e.units).
map(d=>({delegationId:ze(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>Xt(p)!=null):[]})),results:t.map(Bm)}}o(Tm,"delegationOf");var oA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},sA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,iA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function aA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(aA,"metadataOf");function lA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(iA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:zs(l[2],!0),summary:Gn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:zs(t,!0),summary:Gn(
r,400)||null,duration:s?Number(s):null}]:[]}o(lA,"noticeTasks");function Aa(e){return e?.display_kind?e.display_kind===Ad:tA.test(ze(e?.text??e?.content))}o(Aa,"isHelperNotice");function ka(e,t=ze(e?.
text)||ze(e?.content)){let n=aA(e),r=ze(e?.display_text)||ze(n.display_text),s=sA.exec(r.trim()),i=lA(t),l=Xt(n.task_count)??(i.length||1),d=(Xt(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?oA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:ze(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Gn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(ka,"helperNotice");function Sa(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Sa,"noticesOf");function Ea(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Ea,"noticedTask");var cA=new Set(["added","changed","removed"]),dA=new Set(["passed","failed","not run","blocked","needs review"]),pA=100,uA=9,fA=160,Wt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),_o=o((e,t,n)=>Array.isArray(e)?e.map(r=>Wt(r,n)).filter(Boolean).slice(0,t):[],"lines");function kd(e,t,n=null){let r=Wt(e,fA);return r?{reason:r,notVerified:_o(t,8,300),notCurrent:Wt(n,300)}:null}
o(kd,"normalizeUnfinished");function Sd(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(Sd,"mergeUnfinished");function Ed(e){if(!e||typeof e!="object")return null;let t=Wt(e.title,60),n=Wt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Wt(s?.id,uA),text:Wt(s?.text,100),result:dA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,pA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:cA.has(s?.kind)?s.kind:"changed",text:Wt(s?.text,140),asset:Wt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:Wt(s?.
check,80),question:Wt(s?.question,140),works:Wt(s?.works,32),issues:_o(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:_o(e.tested,6,100),untested:_o(e.untested,6,100),
checks:r,difficulty:Wt(e.difficulty,240),notes:_o(e.notes,3,200),suggestions:_o(e.suggestions,4,60),unfinished:kd(e.unfinished,e.notVerified)}}o(Ed,"normalizeReport");var Ws=o(e=>`${e.id} · ${e.text}`,
"checkLine");function _m(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Ws)],failed:t.filter(r=>r.result==="failed").map(
Ws),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Ws(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(_m,"reportLines");var Io=o((e,t)=>String(e??"")===wa?Ed(t):null,"rep\
ortOf");function xn(e){if(e&&typeof e=="object")return e._multimodal?xn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(xn,"toolResultObject");function Om(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Om,"toolBuildRef");function Dm(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Dm,"jsonValue");function Im(e){let t=Dm(e);return t&&typeof t=="object"?t:null}o(Im,"callArgs");function Zt(e,t,n){let r=Im(n);if(t==="to\
ol_call"){let s=Dm(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Im(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(Zt,"unwrapCalls");function Ka(e){let t=xn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Ka,"toolFailed");function mA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(mA,
"engineError");var hA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],gA=16;function Vr(e){
if(!e||typeof e!="object")return null;let t={};for(let n of hA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,gA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(Vr,"stepArgs");function Na(e,t,n=!0){let r=xn(t),s=n&&e===Qr?Om(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===wa&&i.ok===!0?Ed(i.report):null,
u=String(e??"")===Us&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),f=String(e??"")===fr?Tm(i):null;return{error:(c(i.error)??mA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?kd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...f?{helpers:f}:{}}}o(Na,"stepInfo");function Fn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Fn,"withInfo");var Ca=pe(null),Kd=o(()=>Ca.get(),"buildShowing"),mr=pe({});function Do(e,t){let n=mr.get();mr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(Do,"injectBuildDraft");var Ce=pe({}),Ba=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),hr=pe(new Set),qt=new Map,qs=o(e=>qt.has(e),"isBuildSession"),Oo=new Map,Gm=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...va],Go=pe(null),Ra=o((e,{key:t,id:n,origin:r})=>Go.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Ma=o(()=>Go.set(null),
"closeHelperPanel"),Fm=o(()=>typeof Wr=="function"?Wr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Nd(){let e=dt()?.route;if(!e||
typeof I.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??ar(),He(e)??"default"]),n=Oo.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>I.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{Oo.get(t)===r&&Oo.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",ce(s).message)});Oo.set(t,r),await r}o(Nd,"retainChatRoute");function Pa(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(Pa,"detachedChat");function Lm(){for(let n of Oo.values())n.then(r=>r?.()).catch(
()=>{});Oo.clear(),qt.clear();let e=Ce.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=Pa(s);Ce.set(n)}}o(Lm,"releaseBuildChats");async function Qe(e,t={},n){
let r=dt();if(!r)throw new un;let{route:s}=r;return s?I.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):I.request(e,t,n)}o(Qe,"chatRequest");function jm(e=[]){let t=new Set(e);for(let[n,r]of qt)t.
has(r)&&qt.delete(n);for(let n of t)Ce.get()[n]&&Be(n,r=>({...Pa(r),busy:!1,missing:!0,deleted:!0}))}o(jm,"forgetDeletedChats");function Be(e,t){let n=Ce.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ce.set({...n,[e]:s})}o(Be,"patchChat");var Um=new Map;async function Ta(e,t){let n=Ce.get()[e];return n?.runtime?(Be(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Ln(e)):{ok:!1}}o(Ta,"pickBuildModel");async function Ln(e,{
confirmed:t=!1}={}){let n=Ce.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Be(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await Qe("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Be(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Be(e,c=>Fn(c,{model:r.model,provider:r.provider}))}r.effort&&(await Qe("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),Be(e,l=>Fn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await Qe("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),Be(e,l=>Fn(l,{fast:s}))),Be(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Ce.get()[e];return i?.heldPick&&!i.busy&&Ln(e),{ok:!0}}catch(s){
let{message:i}=ce(s);return Um.set(e,Date.now()),Be(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),I.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(Ln,"applyB\
uildPick");async function zm(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ce.get()[e];if((Um.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await Ln(e)}return{ok:!0}}o(zm,"settleBuildPick");function Wm(e){Be(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Wm,"cancelBuildPick");var bA=200;function xA(e){let t=Sa(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===fr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Ea(t,
s,i)))}))}o(xA,"helpersMayRun");async function qm(e){let t=Ce.get()[e];if(!(!t?.runtime||!xA(t.items??[])))try{let n=await Qe("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Be(e,
r=>({...r,helpers:Pm(r.helpers,n.subagents)}))}catch{}}o(qm,"refreshHelpers");async function _a(e,t){let n=Ce.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>Qe("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ce(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&I.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(_a,"stopHelpers");async function $m(e,t,n=null){let r=Ce.get()[e]?.runtime;return r?Qe("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:bA,...n?{cursor:n}:{}}):
null}o($m,"readHelperTranscript");var yA=new Set(["signature","projection","data","type"]);function Cd(e,t){if(Array.isArray(e))e.forEach(n=>Cd(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))yA.has(n)||Cd(r,t)}}o(Cd,"nestedReasoning");function wA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),Cd(s,r);return n.join(`

`)}o(wA,"detailsText");function Hm(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Hm,"displayRows");function Ym(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??wA(n?.reasoning_details)}o(Ym,"storedThough\
t");function Bd(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(Bd,"settledThoughts");function Qm(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Qm,"thoughtBeforeWords");function vA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(vA,"messageText");function AA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(AA,"matchingStep");function jn(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Hm(n),c=new Map,d=!1,p=null,u=0,h=0,f=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(k=>k.kind==="user"&&!k.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=o((x,k,w,K,A)=>{let v={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:Vr(x.args),report:Io(x.name,x.args),state:x.name===Qr?"unknown":"done",startedAt:k},N=i[i.length-1];return r&&Object.assign(v,{sent:x.args,call:`${K}:${w}`,member:A}),N?.kind==="to\
ols"?N.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let k=vA(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,K=w===null?null:w*1e3;if(x.role==="user"){if(!k.trim())continue;if(Aa({...x,text:k})){let v=ka(x,k);b(),i.push({kind:"user",text:v.title,at:K,notice:v});continue}let A=x.display_kind===
"steer";A||b(),i.push({kind:"user",text:k,at:K,followup:A})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:K,took:K&&f?(K-f)/1e3:null});let A=Ym(x,l);A&&i.push({kind:"thought",
open:!1,held:!0,text:A,at:K}),k.trim()&&i.push({kind:"assistant",open:!1,text:k,at:K});for(let v of Array.isArray(x.tool_calls)?x.tool_calls:[]){let N=v?.id??null,M=v?.function?.name??v?.name,R=g?.get(
N)??0,E=Zt(N,M,v?.function?.arguments??v?.args).map((S,_)=>y(S,K,N,R,_));g?.set(N,R+1),N&&c.set(N,{name:M,steps:E,finished:new Set})}}else if(x.role==="tool"){d=!0;let A=x.tool_call_id??null,v=x.name??
x.tool_name,N=c.get(A),M=Zt(A,v,x.args),R=k||x.content,E=xn(R),S=Ka({result:E}),_=M.length===1&&(!N||N.steps.length===1),T=N?.name==="tool_call"&&M.length===1&&["tool_call","tool"].includes(M[0].name),
P;T&&(_||S)?P=N.steps.filter(B=>!N.finished.has(B)):P=M.map((B,D)=>{let G=AA(N,B,D,M.length)??y(B,K,A,(g?.get(A)??0)-1);return G.args=G.args??Vr(B.args),r&&(G.sent=G.sent??B.args),G});for(let B of P)B.
finishedAt=K,K&&B.startedAt&&(B.duration=Math.max(0,(K-B.startedAt)/1e3)),_&&typeof A=="string"&&w!==null&&(B.resultCall={id:A,timestamp:w}),R&&(r&&(B.returned=R),B.info=Na(B.name,R,_)??B.info,S?B.state=
"failed":B.state==="unknown"&&(B.info?.buildRef||E?.ok===!0||E?.structuredContent?.success===!0)&&(B.state="done")),N?.steps.includes(B)&&N.finished.add(B);N&&(T||N.finished.size===N.steps.length)&&c.
delete(A)}K&&(p=K),s&&(f=K)}if(t)for(let[x,{steps:k,finished:w}]of c)for(let K of k.filter(A=>!w.has(A)))Object.assign(K,{state:"running",callId:x,turn:null});else b();return i}o(jn,"historyItems");async function Ia(e,t){let n=await Ge(uf,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(Ia,"requestBuildSnapshots");function Oa(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(Oa,"snapshotFor");var kA=400;async function Vm(e){let t=(await Qe("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Vm,"thoughtsShown");async function SA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Qr&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await Ia(t,e).catch(()=>!1);return new Set(
r.filter(i=>Oa(i,s)))}o(SA,"confirmedBuilds");function Jm(e,t,n,r){return[r.some(s=>s.held)?Vm(n).then(s=>({shown:s,confirmed:new Set})):null,SA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Jm,"historyAnswers");function Xm(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ce.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,kA);Promise.all(t).then(r)})}o(Xm,"answersSo\
on");function Zm(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:Bd(r,t)}o(
Zm,"answered");async function eh(e,t){if(!Ce.get()[e]?.items.some(r=>r.held))return;let n=await Vm(t);n!==null&&Be(e,r=>({...r,items:Bd(r.items,n)}))}o(eh,"settleThoughts");var Fo=o(e=>e.items[e.items.length-1],"lastItem");function tt(e){let t=Fo(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(tt,"sea\
lText");function th(e,t,n,r){let s=Fo(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...tt(e).items,{kind:t,open:!0,text:n,at:r}]}}o(th,"appendTe\
xt");function Rd(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Rd,"updateTool");function Jr(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Jr,"touched");function EA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===fr&&r.state==="running"))return!0}return!1}o(EA,"waitsOnHelpers");function $s(e,t){return e.activity===t?e:{...e,activity:t}}o($s,"withActi\
vity");function Lo(e,t,n=Date.now()){let r=tt(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
Lo,"endTurn");function Da(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(Da,"lostTurns");function nh(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Aa(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(nh,"queuedTurns");var Md=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function rh(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Fo(e)?.kind===
"end"))return e;if(va.includes(t.type)){let i=Mm(e.helpers,t,s);return i===e.helpers?e:EA(e)?Jr({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||Fo(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Ad){let d=ka(n);e={...tt(e),items:[...tt(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...tt(e),items:[...tt(e).items,d],queued:c}}return{...tt(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return tt(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?Jr($s({...th(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Jr($s(i?th(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?Jr({...e,items:Qm(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?Jr($s(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?$s(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?tt(e):{...tt(e),items:[...tt(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Jr($s(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&Rd(e,n.tool_id,p=>p)!==e)return e;let i=tt(e),l=Zt(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:Vr(p.args),report:Io(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=Fo(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return Jr(Rd(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=Zt(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??Vr(n.args),report:p.report??Io(p.name,i[0]?.args),state:Ka(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Na(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=Rd(e,n.tool_id,l);return{...c!==
e?c:{...tt(e),items:[...tt(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:Vr(p.args),report:Io(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&Fo(e)?.kind==="end")return e;let i=tt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),Lo(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...tt(e),waiting:!0,lastEventAt:s,items:[...tt(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Fn(e,n);if(!Array.isArray(n.pending))return i;let l=Da(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...tt(e),items:[...tt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Lo(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(rh,"reduceChat");var Un=null;function oh(){Un??=new Map}o(oh,"startPromptChecks");function sh(){for(let e of Un.values())clearTimeout(e);Un=null}o(sh,"stopPromptChecks");function KA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(KA,"toolRunning");function NA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(NA,"mergeOpenRequests");async function CA(e,t){if(Un!==t)return;
t.delete(e);let n=Ce.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await Qe("session.resume",{session_id:e,omit_messages:!0});if(Un!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Be(e,i=>{let l=NA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?Lo(l,"complete"):
l}),Un===t&&!Ce.get()[e]?.busy&&Ce.get()[e]?.heldPick&&Ln(e)}catch{if(Un!==t)return;Be(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Un===t&&Ce.get()[e]?.busy&&jo(e,KA(Ce.get()[e])?2500:4e3)}}o(CA,"\
checkOpenRequests");function jo(e,t=1200){let n=Un;n&&!n.has(e)&&n.set(e,setTimeout(()=>{CA(e,n)},t))}o(jo,"schedulePromptCheck");var Hs={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function Ga(e,t){let n=Ce.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Ce.get()[e]?.openId===r,"active");Be(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await Nd(),!s())return;let i=await Qe("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&qt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Ce.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=jn(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Be(e,g=>({...Fn(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:nh(d,p),lost:Da(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&jo(e),qm(e);let f=Jm(e,t,l,u);for(let g of f)g.then(b=>{s()&&Be(e,y=>({...y,items:Zm(y.items,b)}))});if(h){if(await Xm(e,f),!s())return;Be(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=ce(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Be(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(Ga,"openBuildChat");
async function Ys(e){if(!Ce.get()[e]?.opening){for(let[n,r]of qt)r===e&&qt.delete(n);Be(e,Pa),await Ga(e)}}o(Ys,"reopenBuildChat");async function Pd(e,t=null){await Nd();let n={...t?.model&&t?.provider?
{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="boolean"&&ya.has(t?.provider)?{fast:t.fast}:{}},r=await Qe("session.create",{hidden:!0,source:"gu\
i",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("He\
rmes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for t\
he new conversation. Your message was not sent.`);return qt.set(i,s),Be(s,c=>({...Fn(c,l),runtime:i,title:e,items:[]})),s}o(Pd,"createBuildChat");async function Xr(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null,
retryInPlayer:l=!1}={}){if(St())return I.notify({kind:"warning",message:Jt}),!1;if(!Ce.get()[e]?.runtime&&(await Ga(e),St()))return I.notify({kind:"warning",message:Jt}),!1;let c=Ce.get()[e],d=c?.runtime&&
!c.busy&&c.heldPick?await zm(e):{ok:!0},p=Ce.get()[e];if(i&&(p?.assetChange!==i||!Ba(p)))return!1;let u=Date.now(),h=!!p?.runtime,f=!!p?.lost?.length,g=!!p?.busy||f,b=Fm(),y={kind:"user",text:n,at:u,submission:b,
followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Be(e,k=>({...k,busy:h&&!f,activity:h&&!f?"thinking":k.activity,
turnStartedAt:h&&!f?k.busy&&k.turnStartedAt?k.turnStartedAt:u:k.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...tt(k).items,y]}));function x(k){let w={kind:"error",text:k};l||(w.resend={text:t,shown:n,
attachments:r}),Be(e,K=>{let A=Lo({...K,items:[...K.items,w]},"error");return{...A,failedTurn:[{...y,followup:!1},w,A.items.at(-1)]}})}if(o(x,"failed"),!p?.runtime)return x("This conversation could no\
t be opened, so the message was not sent."),!s;if(!d.ok)return x("The model change did not go through, so the message was not sent."),!s;jo(e);try{let k=r.length?`${r.map(Nm).join(`
`)}
${t}`:t,w=await Qe("prompt.submit",{session_id:p.runtime,submission_id:b,text:k});g&&(w?.status==="queued"||w?.status==="streaming")&&Be(e,K=>{let A=K.items.findIndex(E=>E.submission===b);if(A===-1)return K;
let v={...K.items[A],followup:!1},N=K.items.filter(E=>E.submission!==b);if(w.status==="queued")return{...K,items:N,queued:[...K.queued??[],v]};let M=N.findIndex((E,S)=>S>=A&&E.kind==="end"),R=M===-1?A:
M+1;return{...K,items:[...N.slice(0,R),v,...N.slice(R)]}})}catch(k){let{message:w}=ce(k);return x(w),/not.?found|4007|unknown session/i.test(w)&&Ys(e),!s}return!0}o(Xr,"sendBuildChat");async function Td(e){
let t=Ce.get()[e];t?.runtime&&await Qe("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(Td,"stopBuildChat");async function ih(e){let t=Ce.get()[e];if(!(!t?.runtime||t.resuming)){if(St()){I.
notify({kind:"warning",message:Jt});return}Be(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await Qe("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of Da(s)){if(St()){Be(e,c=>({...c,resuming:!1})),I.notify({kind:"warning",message:Jt});return}await Qe("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Be(e,l=>({...l,lost:[],resuming:!1})),i||await Xr(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Be(e,r=>({...r,resuming:!1,lostFailure:ce(n).message}))}}}o(ih,"resumeBuildChat");async function _d(e,t,n){let r=Ce.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await Qe("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!ce(l).notLoaded)throw l;if((await Qe(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=Qe("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=Qe("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Hs[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Be(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){I.notify({kind:"error",
message:`Could not answer Hermes: ${ce(l).message}`})}}o(_d,"answerBuildPrompt");function yn(e){let t=dt();t&&typeof I.openSession=="function"&&I.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>I.notify({kind:"error",message:`Could not open the chat: ${ce(n).message}`}))}o(yn,"openInFullChat");var Id=o(e=>Ba(e)&&!e.assetChange,"canSendAssetChange");async function ah(e,t,n,r){if(!Id(Ce.get()[e]))return!1;let s={path:r[0].path,text:n};Be(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Ce.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&ba(s.path),Be(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Ce.
listen(d);try{return c=await Xr(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(ah,"sendAssetChange");async function lh(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Ge(pf,{game:e,...t},6e4)}catch(d){return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ce(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return I.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return I.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return I.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ce(d).message}`}),!0}return I.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(lh,"restoreProjectBuild");function ch(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(ch,"ago");function en(e,t=1e3){let[n,
r]=C(()=>Date.now());return O(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(en,"useNow");function Uo(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(Uo,"spanWords");function Qs(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Qs,"clock");function zo(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(zo,"timeOfDa\
y");function Wo({since:e}){let t=en(!!e);return e?Qs(t-e):""}o(Wo,"Elapsed");function dh({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Wo,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(dh,"BuildPill");var BA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function ph({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=C(!1),[d,p]=C(null),[u,h]=C(null),[f,g]=C(!1),b=F(null);O(()=>{
if(!l){h(null);return}let A=!0;p(null),Ia(n.id,r).then(M=>A&&p(M)).catch(()=>A&&p(!1));let v=o(M=>{b.current&&!b.current.contains(M.target)&&c(!1)},"onDown"),N=o(M=>{M.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",N),()=>{A=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",N)}},[l,n.id,r,e]);let y=e[e.
length-1]??null,x=[...e].reverse().map(A=>({build:A,snapshot:Oa(A,d),key:A.key})),k=x.find(({build:A,snapshot:v})=>A.state==="built"||A.state==="unknown"&&v)?.build??null,w=new Set(x.map(A=>A.snapshot?.
id)),K=[];for(let A of Array.isArray(d)?d:[]){let v=String(A.id),N=A.builds?.length||A.reason==="build"&&!A.buildRefs?.length,M=A.reason==="before-restore"||Number.isFinite(A.backup?.at),R=Number.isFinite(
A.backup?.at)?A.backup.at:A.at,E=new Date(R);(M||N&&!w.has(v))&&Number.isFinite(R)&&Number.isFinite(E.getTime())&&K.push({key:`snapshot:${v}`,snapshot:{id:v},at:R,savedAt:BA.format(E),backup:M})}return x.
push(...K.sort((A,v)=>v.at-A.at)),m("div",{className:"cs-b-swwrap",ref:b,children:[m(U,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(L,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(L,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:A,snapshot:v,key:N,savedAt:M,
backup:R})=>{let E=A===y,S=A===k,_=!A||A.state!=="failed"&&!(S&&E&&n.state!=="changed"),T=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,P=A?.title??(R?"Before-restore backup":"Saved snaps\
hot"),B=A?`build #${A.n}`:`${P.toLowerCase()} from ${M}`,D=A?[A.endAt?zo(A.endAt):null,A.unfinished?"unfinished":null,A.state==="failed"?"didn’t finish":A.state==="unknown"&&!v?"outcome unknown":S?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):R?`${M} · ${v.id}`:M;return m("div",{className:E?"cs-b-brow on":"cs-b-brow",children:[A?a("span",{className:`\
cs-b-bn${A.state==="failed"?" bad":E?"":" old"}`,children:`#${A.n}`}):a(L,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:D})]}),u?.key===
N?m("span",{className:"cs-b-brow-acts",children:[a(U,{"aria-label":f?"Restoring…":`Restore ${B}`,disabled:f||t||!T||!_,onClick:o(async()=>{g(!0);try{await i(v,B,A?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":A?`Restore #${A.n}`:"Restore snapshot"}),a(U,{disabled:f,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[A?a(U,{onClick:o(()=>{c(!1),s(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,_?a(xt,{label:t?`Wait until ${fe} finishes`:v?`Put the game back to ${B}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(U,{disabled:t||f||!v,onClick:o(
()=>h({key:N,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(ph,"BuildsMenu");var Fa=new Map,Vs;function RA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Vs??=new IntersectionObserver(n=>{for(let r of n)Fa.get(r.target)?.(r.isIntersecting)}),Fa.set(e,t),Vs.
observe(e),()=>{Fa.delete(e),Vs.unobserve(e),Fa.size||(Vs.disconnect(),Vs=null)}}o(RA,"observe");function qo(e=!0){let t=F(null),[n,r]=C(!1);return O(()=>e&&t.current?RA(t.current,r):void 0,[e]),[t,n]}
o(qo,"useOnScreen");var MA={get:o(()=>null,"get")};function uh(e,t){let n=Z(I.state.profile??MA),r=ct().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=xe({queryKey:[q,"gameImage",r,i,s],queryFn:o(async()=>{let c=await pt(
xf,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(uh,"useGameImageQuery");function La(e,t){return uh(e,t).image}o(La,"useGameImage");function gr(e){let[t,n]=qo(!!e?.imageVersion),{image:r,pending:s}=uh(
e,n);return[t,r,s]}o(gr,"useVisibleGameImage");function $o({game:e,...t}){let[n,r,s]=gr(e);return a(zn,{...t,image:r,imageRef:n,pending:s})}o($o,"Cartridge");function zn({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,f=F(!1);return f.current||=n,m("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:u}):m("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?m("span",{className:"nocover",children:[a(L,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(L,{name:"play",
size:22})})},"hov"):null]})}o(zn,"CartridgeButton");function yt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(yt,"watchSize");function Et(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Et,"formatBytes");var Od=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Js(e){return`Build ${Od(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Js,"buildPrompt");var Dd={gbstudio:"GB Studio",gbdk:"GBDK"},Xs={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function fh(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Dd[e.kind]??e.kind??null:null,e.rom?.size?Et(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${ch(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(fh,"gameMeta");function mh(e){return`The last build of ${Od(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(mh,"fixPrompt");function hh({game:e}){let[t,n]=gr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(L,{name:e?"game":"sparkle",size:12})})}o(hh,"SwitcherThumb");function gh(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${fe} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Xs[i.state]??Xs.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(gh,"switcherEntries");var Gd=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${fe} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),PA=o(e=>(Xs[e.state]??Xs.unbuilt)[1],"libraryWhen");function bh({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=C(!1),[f,g]=C("menu");O(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,y]=C(""),[x,k]=C(null),w=F(null),K=F(null),A=e.filter($=>$.key!==n),v=A.filter($=>$.state?.waiting).length,N=A.filter($=>$.state?.busy&&!$.
state?.waiting).length,M=A.some($=>$.state?.unread),R=b.trim().toLowerCase(),E=R?t.filter($=>$.title.toLowerCase().includes(R)):t,S=o(()=>{h(!1),g("menu"),y(""),k(null)},"close");O(()=>{if(!u)return;let $=o(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),oe=o(Q=>{w.current&&!w.current.contains(Q.target)?S():x&&!Q.target.closest?.(".cs-b-ctx")&&
k(null)},"away"),V=o(Q=>{if(Q.key==="Escape")Q.preventDefault(),x?k(null):f==="library"?(g("menu"),y("")):(S(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Q.key==="ArrowDown"||Q.key==="\
ArrowUp"){let ne=$(),ie=ne.indexOf(document.activeElement);Q.preventDefault(),ne[(ie+(Q.key==="ArrowDown"?1:-1)+ne.length)%ne.length]?.focus?.()}},"key");return document.addEventListener("mousedown",oe),
window.addEventListener("keydown",V),()=>{document.removeEventListener("mousedown",oe),window.removeEventListener("keydown",V)}},[u,f,!!x]),O(()=>{if(u)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(f==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let $=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];($.find(oe=>oe.
getAttribute("aria-current")==="true")??$[0])?.focus?.()}},[u,f,x?.key]);let _=o($=>{S(),s($)},"pick"),T=o(($,oe,V)=>{if(!$.stored)return;let Q=K.current?.getBoundingClientRect?.();k({key:$.key,x:Q?oe-
Q.left:16,y:Q?V-Q.top:16})},"openMenuAt"),P=x?e.find($=>$.key===x.key):null,B=P?m("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
m("button",{onClick:o(()=>{S(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(L,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!P.
state?.busy,onClick:o(()=>{S(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${fe} to finish first`:void 0,type:"button",children:[a(L,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,G=e.filter($=>$.game).map($=>$.title),z=G.length?G.length===1?`${G[0]} is already open above.`:G.length===2?`${G[0]} and ${G[1]} are already open above.`:
`${G.length} games you’re editing are already open above.`:null,W=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>_("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(L,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(L,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(L,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map(($,oe)=>m("button",{"aria-current":n===$.key?"true":void 0,className:`cs-b-game${$.
state?.waiting?" wait":""}`,onClick:o(()=>_($.key),"onClick"),onContextMenu:o(V=>{$.stored&&(V.preventDefault(),T($,V.clientX,V.clientY))},"onContextMenu"),onKeyDown:o(V=>{if($.stored&&(V.key==="Conte\
xtMenu"||V.shiftKey&&V.key==="F10")){V.preventDefault();let Q=V.currentTarget.getBoundingClientRect();T($,Q.left+40,Q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(hh,{game:$.game}),
m("span",{className:"nm",children:[a("b",{children:$.title}),a("small",{children:$.sub})]}),Gd($.state),oe<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",oe+1]}):null]},$.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(L,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o($=>y($.target.value),"onChange"),onKeyDown:o($=>{$.key==="Enter"&&E[0]&&($.preventDefault(),_(E[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:E.map($=>m("button",{className:"cs-b-game",onClick:o(()=>_($.id),"onClick"),role:"menuitem",type:"button",children:[a(hh,{game:$}),m("span",{className:"nm",children:[a("b",{children:$.
title}),a("small",{children:PA($)})]}),a("span",{className:"go",children:"Start editing"})]},$.id))},"shelf"),E.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:R?"No game by that name.":
"Every game is already open above."},"none"),z?a("p",{className:"cs-b-sw-foot",children:z},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:w,children:[m("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?S():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(L,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:A.filter($=>$.state?.waiting).map($=>$.title).join(", "),type:"button",children:`${v} needs you`}):N?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):M?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?m("div",{"aria-label":f===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:K,role:"menu",children:[...f==="library"?H:W,B]}):null]})}o(bh,"BuildSwitcher");var Fd=126,xh=560;function TA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(TA,"shelfOrder");function _A(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(_A,"labelNote");function IA(e,t,n){let r=Math.max(1,Math.floor((e+26)/Fd));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(IA,"shelfFit");function yh({entries:e,others:t,onSelect:n,onAll:r}){let s=F(
null),[i,l]=C({width:5*Fd,height:xh});O(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*Fd),height:u.clientHeight}),
"measure");return h(),yt(h,u)},[]);let c=TA(e);if(!c.length||i.height<xh)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,IA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>m("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a($o,{game:u.game,label:`${u.title}, ${u.sub}`,note:_A(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),m("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),m("small",{
children:[Gd(u.state),u.sub]})]})]},u.key)),p?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(yh,"CartShelf");var Zr=new Map;function Ld(e,t){e===t||!Zr.has(e)||(Zr.set(t,Zr.get(e)),Zr.delete(e))}o(Ld,"moveKeptState");function Zs(e,t){let[n,r]=C(()=>e!=null&&Zr.has(e)?Zr.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&Zr.set(e,c),c}),"set")]}o(Zs,"useKeptState");var ut=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Ho=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Yo=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function ja({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||ut(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(L,{name:"close",size:10})}):null]})}o(ja,"AttachmentCh\
ip");var Qo=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var wh=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),vh=new WeakMap;function br(e,t){let n=t?t.join(","):"plain",r=vh.get(e);if(r||(r=new Map,vh.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&wh.has(u)){let h=d[wh.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(br,"paintSheet");function jd(e){return e<16?0:e/2-8}o(jd,"spriteOriginX");function Wn(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=jd(r);for(let u of n??[]){let h=p+(Number(u.x)||0),f=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,y=s-16-f;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(Wn,"drawSpriteFrame");function Ah(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(Ah,"spriteAnimations");function Ua(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Ua,"spriteFrameMs");function eo({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=pr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(xr,{animate:n==="lg",loaded:i})})}o(eo,"AssetThumb");function OA({loaded:e,animate:t=!1}){let n=F(null),r=ei(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=C(0),p=Ua(s.animSpeed);O(()=>{if(!l)return;let b=setInterval(()=>d(y=>(y+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,f=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return ae(()=>{let b=n.current,y=b?.getContext?.("2d");if(!y||!r)return;let x=4;b.width=f*x,b.height=g*
x,y.imageSmoothingEnabled=!1,y.clearRect(0,0,b.width,b.height);let k=br(r,s.palette??null);u?.length?Wn(y,k,u,{flip:h,height:g,left:0,scale:x,top:0,width:f}):y.drawImage(k,0,0,s.frameWidth??f,s.frameHeight??
g,0,0,f*x,g*x)},[r,u,h,f,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${f} / ${g}`}})}o(OA,"SpriteImage");function xr({loaded:e,animate:t=!1}){return e.
sprite?a(OA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(xr,"SheetFrame");function za({asset:e}){let{state:t,asset:n}=zt(e.path,e.version);return t==="ok"?a(xr,{loaded:n}):null}
o(za,"AssetImage");function kh({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(i=>a(eo,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(kh,"AssetStrip");var Ud=new WeakMap;
function ei(e,t=null){let[n,r]=C(()=>(t&&Ud.get(t))??null);return O(()=>{let s=(t&&Ud.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Ud.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(ei,"useImage");function Sh({image:e,frame:t,scale:n}){let r=F(null);return ae(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Sh,"FrameCanvas");var Wa={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Eh=/(^|\s)@([^\s@]{0,40})$/;function Kh({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(DA,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Wa[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${fe} draws them.`}):null]})}o(Kh,"MentionPicker");function Vo(e,t){let[n,r]=C(null);return O(()=>{if(!e){r(!1);
return}let s=!0;return Ge(qu,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Vo,"useProjectAssets");function DA({asset:e}){let{state:t,
asset:n}=zt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(xr,{loaded:n}):null})}o(DA,"AssetTile");function Nh(e,t){Ld(`draft:${e}`,`draft:${t}`),Ld(`attached:${e}`,`attached:${t}`)}o(Nh,"moveBuildDraft");function qa(e,t,n=""){let r=mr.get(),s=r[e];mr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(qa,"attachToBuild");function Ch({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:f=null}){let[g,b]=Zs(
f&&`draft:${f}`,""),[y,x]=Zs(f&&`attached:${f}`,[]),[k,w]=C(null),[K,A]=C(0),v=Z(mr)[i??""]??null,N=F(null),M=Vo(k&&d?d.id:null,k?"open":"closed"),R=(k?.query??"").toLowerCase(),E=Array.isArray(M)?M.filter(
B=>!R||String(B.name).toLowerCase().includes(R)||String(B.file??"").toLowerCase().includes(R)).slice(0,8):M===!1?[]:null;O(()=>{v&&!v.used&&(mr.set({...mr.get(),[i??""]:{...v,used:!0}}),v.attach?.length&&
x(B=>wd(B,v.attach)),v.text&&b(B=>B.trim()?`${B.trimEnd()}
${v.text}`:v.text),Qo(()=>N.current?.focus?.()))},[v?.seq,i]),ae(()=>{let B=N.current;B&&(B.style.height="auto",B.style.height=`${Math.min(B.scrollHeight,200)}px`)},[g]);let S=o((B,D)=>{let G=d?Eh.exec(
B.slice(0,D??B.length)):null;G?(w({start:(D??B.length)-G[2].length-1,query:G[2]}),A(0)):w(null)},"track"),_=o(B=>{if(!B||!k||t)return;let D=N.current,G=D?.selectionStart??g.length,z=`${g.slice(0,k.start)}${g.
slice(G)}`.replace(/^\s+$/,"");b(z),x(W=>wd(W,[{path:B.path,name:B.name}])),w(null),Qo(()=>{D?.focus?.(),D?.setSelectionRange?.(k.start,k.start)})},"choose"),T=o(()=>{let B=N.current,D=B?.selectionStart??
g.length,G=g.slice(0,D),z=G&&!/\s$/.test(G)?" @":"@",W=`${G}${z}${g.slice(D)}`;b(W),w({start:D+z.length-1,query:""}),A(0),Qo(()=>{B?.focus?.(),B?.setSelectionRange?.(D+z.length,D+z.length)})},"openPic\
ker"),P=o(async()=>{let B=g.trim();!B&&!y.length||t||p&&!await r(B,y)||(b(""),x([]),w(null),p||r(B,y))},"send");return u?m("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(xt,{label:`Stop ${fe}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[l,h,k&&d&&!t?a(Kh,{index:K,items:E,onHover:A,onPick:_,query:k.query}):null,y.length?a("div",{className:"\
cs-b-chips",children:y.map(B=>a(ja,{item:B,disabled:t,onRemove:o(D=>x(G=>G.filter(z=>ur(z)!==ur(D))),"onRemove")},ur(B)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(B=>{b(B.target.value),S(B.target.value,B.target.selectionStart)},"onChange"),onKeyDown:o(B=>{if(k&&d){let D=E?.length??0;if(B.key==="Escape"){B.preventDefault(),w(null);return}if(D&&
(B.key==="ArrowDown"||B.key==="ArrowUp")){B.preventDefault(),A(G=>(G+(B.key==="ArrowDown"?1:D-1))%D);return}if(D&&(B.key==="Enter"||B.key==="Tab")&&!B.shiftKey){B.preventDefault(),_(E[Math.min(K,D-1)]);
return}}B.key==="Enter"&&!B.shiftKey&&!B.nativeEvent?.isComposing&&(B.preventDefault(),P())},"onKeyDown"),placeholder:n,ref:N,rows:1,value:g}),m("div",{className:"cs-b-comp-row",children:[d?a(xt,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Mention an asset",disabled:t,onClick:T,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(xt,{label:`Stop ${fe}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!y.length,onClick:P,type:"button",children:[
a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Ch,"BuildComposer");var qn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Jo=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),Xo=o(e=>qn.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),Zo=o(e=>qn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function st(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(st,"modelName");var $a=o(e=>{let{name:t,tags:n}=st(e);return[t,...n].join(" ")},"modelTitle"),Bh=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function yr(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(yr,"providerMarks");var GA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},FA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},LA=new Map(Object.entries(FA).flatMap(([e,t])=>t.map(n=>[n,e]))),Rh=o(e=>GA[LA.get(String(e??"").toLowerCase())]??null,"providerBrand");var jA=[`${q}-session`,"page-art"];function to(e=null){let{data:t}=xe({queryKey:jA,queryFn:o(()=>e(Ef,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(to,"usePageArt");function Ha(e){let t=to()?.logos,n=Rh(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(Ha,"useProvider\
Logo");function Ht({slug:e,letters:t,className:n,fallback:r}){let s=Ha(e),i=Fu().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(Ht,"ProviderMark");var Mh=o(()=>dt()?.route?.connectionId??ar(),"answering");function wr(e,t=!0,n={}){let r=Z(I.state.gateway);Z(It),Z(ta);let s=dt(),i=Mh(),l=pa(_e(),[q,"models",i,e??"profile"],()=>i,()=>Ge("model.opti\
ons",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"}));return xe({...l,queryFn:o(c=>_s(c,()=>Mh()===i,l.queryFn),"queryFn"),enabled:t&&r==="open"&&!!s,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,
...n})}o(wr,"useModelOptions");var Th="buildModel",zd=pe({saves:0,unsaved:null});function UA(e){let t=$e(e,Th);return t&&typeof t=="object"?t:{}}o(UA,"saved");function zA(e,t){zd.set({saves:zd.get().saves+1,unsaved:Se(e,Th,t)?null:
t})}o(zA,"save");var WA=o((e,t)=>!e||!Jo(e)&&Xo(e).some(([n])=>n===t),"effortAllowed");function Ph({effort:e,...t},n){return e&&WA(n,e)?{...t,effort:e}:t}o(Ph,"withEffort");var Ya=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Qa=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Wd=o((e,t,n)=>Qa(e,t)?.capabilities?.[n]??null,"modelCaps"),Va=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function qd(e,t){let{unsaved:n}=Z(zd),r=wr(null,t),s=n??UA(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=Ya(r.data),c=Wd(l,i?.provider,i?.model),d=Ph({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!Va(u,r)||zA(e,Ph(u,Wd(l,u.provider,u.model)))},"update"),r]}o(qd,"useDraftPick");function Ja(e){let[t,n,r]=qd(e,!0),s=le(
()=>Ya(r.data),[r.data]),i=Qa(s,t.provider)?.slug??t.provider,l=Wd(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:Yr(i,l),effortOpen:Va(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,...js(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Ja,"useNewChatModel");var no="*starred",vr=o((e,t)=>`${e}:${t}`,"starKey");function _h(e,t,n,r){return le(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||st(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===no)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(vr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(_h,"useModelRows");function Ih({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(no,"Starred",a(L,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Ht,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
L,{name:"add",size:14})}):null]})}o(Ih,"ProviderRail");function qA({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=st(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(L,{name:"check",size:11}):null}):null,a(Ht,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(L,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(L,{name:i?"star-full":"star-empty",size:12})})]})}o(qA,"ModelRow");function Oh({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:f,empty:g,withProvider:b}){let y=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&y&&!(p&&!c(y))&&(x.preventDefault(),h(y))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(k=>a(qA,{closed:p&&!c(k),many:d,
mark:t.get(k.provider),on:c(k),onChoose:h,onStar:f,row:k,starred:u.has(vr(k.provider,k.model)),withProvider:b},vr(k.provider,k.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Oh,"ModelList");
var ti=o(e=>()=>{e(),I.navigate?.("/settings?tab=providers")},"connectProvider");function Xa(e){let[t,n]=C(()=>{let s=$e(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Se(e,"buildModelStars",[...i])},
"toggle")]}o(Xa,"useModelStars");function Za(e,t,n=null){let[r,s]=C(null),[i,l]=C(""),c=r===no||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=_h(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(Za,"useModelBrowse");function $A({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===no)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o($A,"listHead");function HA({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===no?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(HA,"\
listEmpty");function el({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:f,narrow:g=!1,many:b=!1,full:y=!1}){let{
activeTab:x,groups:k,needle:w,openTab:K,query:A,setQuery:v}=e,N=t.find(M=>M.slug===x)??null;return[a(Ih,{marks:n,onConnect:d,onTab:K,providers:t,tab:w?null:x},"rail"),a(Oh,{empty:HA(e,u,h,f),full:y,groups:k,
head:$A(e,N,g,p),many:b,marks:n,onChoose:c,onStar:o(M=>s(vr(M.provider,M.model)),"onStar"),picked:l,placeholder:"Search models",query:A,search:i,setQuery:v,stars:r,withProvider:!w&&x===no},"list")]}o(
el,"ModelBrowser");var $d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function tl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):$d[e.key]&&r.length?r[(s+$d[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(tl,"moveFocus");function ni(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=$d[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(ni,"radioProps");var YA="Quicker replies. Uses more of your plan";function Dh({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Jo(e),l=Xo(e),c=qn.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effo\
rt",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:st(t.model).name}):null]}),a("div",{"aria-l\
abel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>m("button",{...ni(l.map(([f])=>f),t.effort,h,f=>f!==t.effort&&s(f),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(L,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Dh,"EffortColumn");function Gh({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(L,{name:"zap",size:11},"zap"),"Fast"],YA]].map(([c,d,p,u],h)=>a("button",{...ni(["normal","fast"],t?"fast":"normal",h,f=>f==="fast"!==t&&i(f==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${fe} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(L,{name:"chevron-right",size:11},"go")]})]})}o(Gh,"SpeedBar");var QA=560,VA=500,JA=440;function XA(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(XA,"panelArea");function Fh({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:f=!1,up:g=!0,draft:b=!1}){let[y,x]=C(!1),[k,w]=Xa(e),K=F(null),A=F(null),v=i?.data,N=le(()=>Ya(v),[v]),M=b?null:v,
R={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},E=le(()=>yr(N),[N]),S=Qa(N,R.provider),_=S?.
slug??R.provider,T=!!(v&&R.provider&&!S&&Array.isArray(v.providers)),P=S?.capabilities?.[R.model]??null,B=Za(N,k,S?.slug),D=!B.needle&&B.activeTab===_&&Yr(_,P),G=R.model?st(R.model).name:"Default mode\
l",[z,W]=C(null),H=!!(z&&z.width<VA),$=!!(z&&z.width<JA);ae(()=>{if(!y||!K.current?.getBoundingClientRect){W(null);return}let Q=o(()=>{if(!K.current)return null;let re=K.current.getBoundingClientRect().
left,{start:Ee,end:j,clip:X}=XA(K.current),te=Math.min(QA,j-Ee-24),we=Math.max(Ee+12-re,Math.min(0,j-12-re-te));return W(he=>he&&he.left===we&&he.width===te?he:{left:we,width:te}),X},"measure"),ne=Q(),
ie=typeof ResizeObserver=="function"&&ne?new ResizeObserver(()=>Q()):null;return ie?.observe(ne),window.addEventListener("resize",Q),()=>{ie?.disconnect(),window.removeEventListener("resize",Q)}},[y]),
O(()=>{if(!y)return;B.openTab(null),Qo(()=>A.current?.focus?.());let Q=o(ie=>{K.current&&!K.current.contains(ie.target)&&x(!1)},"away"),ne=o(ie=>{ie.key==="Escape"&&(ie.preventDefault(),x(!1))},"key");
return document.addEventListener("mousedown",Q),window.addEventListener("keydown",ne),()=>{document.removeEventListener("mousedown",Q),window.removeEventListener("keydown",ne)}},[y]),O(()=>{s&&x(!0)},
[s?.message]);let oe=o(Q=>{x(!1),!h&&(b||Q.model!==R.model||Q.provider!==_)&&l(js(R.fast,Q),Q)},"choose"),V=o(()=>x(!1),"close");return m("div",{className:"cs-b-mp",ref:K,children:[m("button",{"aria-e\
xpanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${T?" warn":""}`,disabled:h,onClick:o(()=>x(!y),"onClick"),title:R.model?`${R.model} · ${S?.name??R.provider??""}`:"Model and\
 effort",type:"button",children:[T?a(L,{name:"warning",size:12}):a(Ht,{className:"cs-b-mp-mark",letters:E.get(S?.slug)??Bh(_),slug:_}),a("span",{className:"cs-b-mp-name",children:T?`${R.provider} is s\
igned out`:G}),T?null:a("span",{className:"cs-b-mp-dot",children:"·"}),T?null:a("span",{className:"cs-b-mp-effortname",children:Zo(R.effort)}),!T&&R.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(L,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${fe} finishes this turn`,children:"next message"}):null,
a(L,{name:"chevron-down",size:11})]}),y?m("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${H?" narrow":""}${$?" tiny":""}`,role:"dialog",style:z?{left:z.left,width:z.width}:
void 0,children:[s?m("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(U,{onClick:p,size:"sm",children:"Use it"}),a(U,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,m("div",{className:"cs-b-mp-body",children:[a(el,{browse:B,failed:i?.isError,known:!!v,marks:E,narrow:H,onChoose:oe,onConnect:ti(V),onStar:w,picked:o(Q=>Q.model===R.model&&
Q.provider===_,"picked"),providers:N,search:A,stars:k,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Dh,{caps:P,disabled:h||f,narrow:H,onEffort:c,shown:R})]}),
a(Gh,{disabled:h||!!s,fast:R.fast,held:r,narrow:H,onFast:o(Q=>d(Q,{model:R.model,provider:R.provider}),"onFast"),onManage:ti(V),speed:D})]}):null]})}o(Fh,"ModelPicker");function Lh({ctx:e,stored:t,chat:n,
disabled:r}){let s=wr(n?.runtime??null);return a(Fh,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Wm(
t),"onCancelConfirm"),onConfirm:o(()=>{Ln(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{Ta(t,{effort:i})},"onEffort"),onFast:o(i=>{Ta(t,{fast:i})},"onFast"),onPick:o((i,l)=>{Ta(t,{...i,fastOk:Yr(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Lh,"ChatModelPicker");function Hd({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Fh,{ctx:e,draft:!0,disabled:i,effortLocked:!Va(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(Hd,"DraftModelPicker");var Yd={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Working with GitHub","Worked with GitHub"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var jh=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Qd=o((e,t,n="a file")=>r=>{let s=ut(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
ZA={music:"music",sound:"sound","music sound":"music and sound"},ek=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?ZA[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),tk={...Yd,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:ek,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${jh(e)} guide`,`Read the ${jh(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Qd("Writing","Wro\
te"),patch:Qd("Editing","Edited"),read_file:Qd("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=ut(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},ri=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Yd))t===null&&ri.add(e);var Vd=new Set(["rom_build","web_build","web_preview","present_game"]),Jd=/\.(png|gif|jpe?g|webp)$/i,
lt=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Kt(e){let t=lt(e.name),n=tk[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Kt,"stepWords");function Uh(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(lt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Uh,"stepDetail");function zh(e,t){return typeof e!="string"||!Jd.test(e)?null:Ho(e)?e.replace(/^file:\/\//,""):Yo(t,e)}o(zh,"image\
Path");function Wh(e,t){return e.state!=="done"||!lt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>zh(n,t)).filter(n=>n&&$n(n)==="Playtest frame")}o(Wh,"capturedFrames");function qh(e,t){
let n=[],r=o(s=>{let i=zh(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(qh,"stepImages");function $n(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o($n,"assetKind");var nk=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function $h(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(nk)){let i=s[2].trim().replace(/^file:\/\//,""),l=Ho(i)?
i:Yo(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o($h,"replySegments");function oi(e,t){return e.flatMap(n=>$h(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:$n(r.path),step:"In th\
e reply",at:n.at??null})))}o(oi,"replyAssets");function rk({asset:e,line:t,onOpen:n,featured:r}){let s=Hi(),{state:i,code:l,asset:c}=pr(e.path,e.version);if(i==="none")return Bs?a(Bs,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(xr,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(rk,"ReplyImage");var Yt=ir(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=$h(e.text,t),i=oi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(f=>f.path===c.path),u=a(rk,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(Bs?a(Bs,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Ar=_t({aside:null,quiet:!1,tail:null}),si=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],wn=Object.fromEntries(si),ro=["style","title","cover"],nl="Approved: ",ok=new RegExp(`^${nl}(${si.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),Hh=o(e=>ok.test(e),"isApproval");function Yh(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(Yh,"planStep");var Qh=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Hn(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(Hn,"deriveTurns");function ii(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(N=>N.kind==="clarify");for(let N of e.items)if((N.
kind==="assistant"||N.kind==="thought")&&!N.held&&N.text.trim())n.push({type:N.kind==="thought"?"thought":"text",item:N});else if(N.kind==="tools")for(let M of N.tools){let R=lt(M.name),E=R==="build_r\
eport"&&M.state!=="failed"?M.info?.report??M.report:null;E&&(l=E,c=M.info?.reportedAt??M.finishedAt??M.startedAt??null),!ri.has(R)&&!(R==="clarify"&&d)&&n.push({type:"step",tool:M})}else N.kind==="cla\
rify"||N.kind==="approval"?N.answered?n.push({type:"asked",item:N}):r.push(N):N.kind==="error"?s.push(N):N.kind==="end"&&(i=N);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
N=>N.type!=="text"),h=u===-1||u>=p?p:u,f=Math.max(h,n.slice(0,p).findLastIndex(N=>N.type!=="text")+1),g=n.slice(0,h),b=n.slice(f,p),y=[...n.slice(h,f),...n.slice(p)].map(N=>N.type==="text"?{type:"note",
item:N.item}:N),x=y.filter(N=>N.type==="step").map(N=>N.tool),k=[],w=[];for(let N of x){let M=Wh(N,t),R=new Map;for(let E of qh(N,t)){let S=k.findIndex(P=>P.path===E),_=ik.test(lt(N.name))&&(S===-1||k[S].
looked);S!==-1&&k.splice(S,1);let T={path:E,version:N.id,kind:$n(E),step:Kt(N)[1],at:N.startedAt??null,looked:_};k.push(T),R.set(E,T),!M.length&&!_&&T.kind==="Playtest frame"&&w.push(T)}for(let E of M)
w.push(R.get(E))}let K=x.filter(N=>Vd.has(lt(N.name))),A=K[K.length-1]??null,v=[...x].reverse().find(N=>lt(N.name)==="present_game"&&N.state==="done")??null;return{intro:g.map(N=>N.item),outro:b.map(N=>N.
item),replies:n.filter(N=>N.type==="text").map(N=>N.item),entries:y,steps:x,prompts:r,errors:s,end:i,assets:k,frames:w,built:K.some(N=>N.state==="done"),buildFailed:A?.state==="failed"?A.info?.error??
"The build failed.":null,buildState:Zd(Xd(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:Sd(l?.unfinished,v?.info?.unfinished),running:x.find(N=>N.state==="running")??null}}o(ii,"turnPart\
s");var sk=new Set(["rom_build","web_build"]);function Xd(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)sk.has(lt(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Xd,"lastCompile");function Zd(e){return e?e.state==="done"?"built":e.state:null}o(Zd,"compileState");function Vh(e){return lt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Vh,"isGameBuild");function rl(e){let t=[];return e.forEach((n,r)=>{let s=Xd(n),i=Zd(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let f of n.items)if(f.kind==="end")d=f.at??d;else if(f.kind===
"tools")for(let g of f.tools){lt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:lt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])$n(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=Hh(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!Sd(l?.unfinished,c),buildRef:Vh(s)?s.info?.buildRef??
null:null,resultCall:Vh(s)?s.resultCall??null:null,thumb:p})}),t}o(rl,"buildHistory");function Jh(e){let t=Zd(Xd(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Vd.has(lt(r.name))))}o(Jh,"turnBuilt");var ik=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function ol(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of oi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(ol,"madeAssets");var ak={failed:"error",stopped:"debug-stop",unknown:"question"},lk=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),oo=ir(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Kt(t),d=t.state==="running",p=Uh(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(L,{name:ak[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:lt(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(kh,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Uo(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),lk);var ck=[];function Xh(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(oo,{assets:ck,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Yt,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!ri.has(lt(l.name))));return s(),n}o(Xh,"workBlo\
cks");var dk=o(e=>e.name===fr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),eg=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(dk):[]),"spawnSteps"),sl=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Zh=o((e,t)=>!!sl(e)&&sl(e).slice(0,400)===sl(t).slice(0,400),"sameGoal");function tg(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:sl(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(tg,"helperOf");function pk(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(N=>N.index===g)??null,y=i?.results.find(N=>N.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,k=c[g]??"",w=o(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?Zh(N.goal,k):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&Zh(N.goal,k)),"matc\
hes"),K=b?null:t.find(N=>!n.has(N.id)&&w(N))??null;K&&n.add(K.id);let A=i?Ea(s,i,g):null,v={delegationId:p,callId:u,index:g,goal:k};h.push(tg(`${e.id}:${g}`,g,k,{found:K,task:A,result:y,id:x,origin:v,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(pk,"spawnHelpers");function uk(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(uk,"noticedHelper");function fk(e){let t=e.flatMap(eg).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(fk,"namedIds");function il(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:fk(e),notices:Sa(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=eg(d).reverse().map(u=>pk(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>tg(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:uk(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(f=>f.stepId),notice:h})}return c}o(
il,"helperGroups");var mk=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function al(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&mk(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(al,"findHelper");function ng(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(ng,
"withoutHelperSteps");var hk=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function gk(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return hk.find(([l])=>l.test(i))?.[1]??null}o(gk,"helperProvider");var bk=o(()=>null,"NO\
NE"),ai=_t(bk);function ll(e){let n=wr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return le(()=>{let i={model:r,provider:s};return l=>gk(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(ll,"useHelperProviders");var rg=o(e=>Fe(ai)(e),"useHelperProvider");function so({status:e,model:t=null}){let n=rg(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(Ht,{className:"cs-b-hp-logo",slug:n,fallback:a(L,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(so,"HelperAvatar");var og="buildHelperWidth",cl=320,lg=420,sg=16,ig=o(e=>Number.isInteger(e)&&e>=cl?e:null,"saved"),ag=o((e,t)=>Math.round(Math.max(cl,Math.min(e,t-lg))),"fitWidth");function cg(e){let[t,n]=C(()=>ig($e(e,
og))),r=Ke((s,i=!0)=>{let l=ig(s);n(l),i&&Se(e,og,l)},[]);return[t,r]}o(cg,"useHelperWidth");var dg=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function xk(e){let[t,n]=C({now:null,max:null});return ae(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(cl,i.clientWidth-lg);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),yt(l,s,i)},[]),t}o(xk,"useBounds");function pg({width:e,onWidth:t}){let n=F(null),r=F(null),[s,i]=C(!1),l=xk(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":cl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?sg:p.key==="ArrowRight"?-sg:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:f}=d(p.currentTarget),g=ag(f+u,h);g!==f&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=ag(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(pg,"PanelEdge");var dl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function ug({name:e,text:t},n){let r=Kt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(ut(t))?`${r} · ${t}`:r}o(ug,"toolLine");function fg(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?ug(t,!t.done):t?.text??""}o(fg,"helperLine");function mg(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>ug(n,t&&r===e.tail.length-1))}o(mg,"helperTail");function Yn(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(Yn,"helperElapsed");function hg(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>Yn(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&Yn(l,t)!=null?l.startedAt+Yn(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(hg,"groupElapsed");var kr=o(e=>e==null?"":Uo(e),"elapsedWords");var yk=2500,wk=10;function vk(e,t,n,r){let[s,i]=C([]);return O(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let f=0;f<wk;f++){let g=await $m(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(f){h=!ce(f).notLoaded}!l&&r&&h&&(c=setTimeout(u,
yk))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(vk,"useHelperTranscript");function gg({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=Fe(Ut),l=e?.items,c=e?.helpers,d=le(()=>Hn(
l??[]),[l]),p=le(()=>al(il(d,c),n),[d,c,n]),u=p?.status==="working",h=en(u),f=ll(e),g=vk(t,e?.runtime??null,p?.id??null,u),b=le(()=>jn(g,u).filter(K=>K.kind!=="user"),[g,u]),y=F(null),x=F(!0);if(ae(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),O(()=>{p||Ma()},[p]),!p)return null;let k=dl[p.status],w=kr(Yn(p,h));return a(ai.Provider,{value:f,children:m("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(pg,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(so,{model:p.model,status:p.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${st(p.model).name}`:"Helper"})]}),k?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:k}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Ma,type:"button",children:a(L,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
K=>{let A=K.currentTarget;x.current=A.scrollHeight-A.scrollTop-A.clientHeight<48},"onScroll"),ref:y,children:[p.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Xh(b,i),!u&&p.summary&&!b.some(K=>K.kind==="assistant")?a(Yt,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(so,{model:p.model,status:p.status}),a("span",{children:[k,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(U,{onClick:o(()=>{_a(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(U,{onClick:Ma,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(gg,"HelperPanel");var Ak="/settings?tab=providers";function kk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(kk,"noProviderReady");function bg(){
let e=wr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!kk(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(L,{name:"warning",size:14}),m("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${ke} profile yet.`}),` ${fe} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${ke}.`]}),m(U,{onClick:o(()=>I.navigate?.(Ak),"onClick"),size:"sm",variant:"outline",children:[a(L,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(bg,"ProviderNotice");var xg="buildStartWith",io=pe(!1),ep=null,yg=null;function wg(e){yg=e}o(wg,"setStartPlanListener");function vg(e){ep=e??null;try{io.set(ep?.storage?.get(xg,null)==="plan")}catch{}}o(vg,"restoreStartPl\
an");function Ag(){let e=o(t=>{io.set(t),Se(ep,xg,t?"plan":"build"),yg?.(t)},"choose");return[Z(io),e]}o(Ag,"useStartPlan");var Qn=pe({idea:"",plan:!1,rev:0}),li=pe(!1),kg="buildNewGame",tp=null,Sk=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function Ek(e){
Se(tp,kg,e.idea||e.plan!==io.get()?{idea:e.idea,plan:e.plan}:null)}o(Ek,"save");function Sg(e){tp=e??null,vg(e),wg(t=>{Qn.get().idea||ci({plan:t})});try{let t=tp?.storage?.get(kg,null);Qn.set({...Sk(t&&
typeof t=="object"?t:{plan:io.get()}),rev:Qn.get().rev})}catch{}}o(Sg,"restoreNewGameDraft");function ci(e){let t=Qn.get(),n={...t,...e,rev:t.rev+1};Qn.set(n),Ek(n)}o(ci,"editNewGameDraft");function Eg(e){
Qn.get().rev===e&&ci({idea:"",plan:io.get()})}o(Eg,"clearNewGameDraft");var Kk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Kg({onStart:e,picker:t=null,updating:n=!1}){let r=Z(Qn),s=r.idea,i=r.plan?"plan":"build",l=o(f=>ci({idea:f}),"setIdea"),
c=o(f=>ci({plan:f==="plan"}),"setMode"),d=Z(li),p=F(null);ae(()=>{let f=p.current;f&&(f.style.height="auto",f.style.height=`${Math.min(Math.max(f.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(li.
get()||!s.trim()||n)return;let{rev:f}=Qn.get();li.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&Eg(f)}finally{li.set(!1)}},"start"),h=o(f=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(f.key)){f.preventDefault();let g=i==="build"?"plan":"build";c(g),f.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"\
cs-b-new",children:[m("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(f=>l(f.target.value),"onChange"),onKeyDown:o(f=>{f.key==="Enter"&&!f.shiftKey&&!f.nativeEvent?.isComposing&&(f.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),m("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(bg,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:Kk.map(f=>m("button",{"aria-checked":i===f.id,className:i===f.id?"cs-b-opt on":"cs-b-opt","data-mode":f.id,onClick:o(()=>c(
f.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===f.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:f.title}),a("span",{children:f.
text}),a("em",{children:f.ends})]})]},f.id))})]})}o(Kg,"BuildNewGame");async function vn(e){let t=await Ge(df,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(vn,"buildRpc");var es=_t(()=>{});var np=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],Nk=["Right","Left","Up","Down"],Ck=/^(.*?)\s*\b(right|left|up|down)$/i,rp=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function Ng(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>np.some(([p])=>p===d.kind)).map(d=>i(rp(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...np.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(Ng,"pieceSections");function Cg(e){let t=[];for(let n of e){let r=n.name.match(Ck),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(Cg,"spriteStates");var Bg=o(e=>Nk.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),pl=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function Rg(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(Rg,"livelyState");var Mg=o(e=>np.find(([t])=>t===e)?.[1]??null,"sectionName");var Bk=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],Pg=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage");function Tg({game:e,notes:t}){let n=Vo(e?.id,e?.sourceDigest),[r,s]=C(null),i=Fe(es),l=Bk.map(([p,u])=>[p,u,(n||[]).filter(h=>h.kind===p)]).filter(([,,p])=>p.length),c=l.find(([p])=>p===
r)??l[0],d=o(p=>p.filter(u=>t[u.path]).length,"noted");return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:n?`Art · ${l.reduce((p,[,,u])=>p+u.length,0)} \
pieces`:"Art"}),l.length>1?a("div",{className:"cs-b-pm-tabs",role:"tablist",children:l.map(([p,u,h])=>m("button",{"aria-selected":p===c[0],className:p===c[0]?"on":"",onClick:o(()=>s(p),"onClick"),role:"\
tab",type:"button",children:[u,a("b",{className:d(h)?"note":"",children:d(h)?`${h.length} · ${d(h)} noted`:h.length})]},p))}):null,c?a("div",{className:"cs-b-pm-assets",children:c[2].map(p=>m("div",{
className:`cs-b-pm-asset${t[p.path]?" noted":""}`,onClickCapture:o(u=>{u.stopPropagation(),i({assets:[rp(p)],index:0,opener:u.currentTarget.querySelector("button")})},"onClickCapture"),children:[a(eo,
{asset:{path:p.path,version:`list:${p.modifiedAt}`},size:"lg"}),a("span",{children:p.name})]},p.path))}):null]})}o(Tg,"ArtCard");function Rk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(Rk,"createSlots");var op=Rk();
function ts({name:e,props:t={},slots:n=op}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(ts,"Slot");var ns={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function di({ctx:e,href:t,children:n,variant:r="link"}){return m(U,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(L,{name:"link-external",size:12})]})}o(di,"ExternalLink");function _g({command:e}){return m("div",{style:{...od.row,gap:4},children:[a("code",{className:"font-mono",style:od.code,children:e}),
a(qi,{appearance:"icon",label:"Copy command",text:e})]})}o(_g,"CommandLine");async function Sr(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
I.notify({kind:"info",message:s?n:t})}}o(Sr,"revealOrCopy");function Ig({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(di,{ctx:e,href:ns.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Ig,"Footer");function ul({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(ul,"PageHead");function rs({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=C(!1);return a(xt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(U,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(L,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(rs,"AsyncButton");function mt({children:e}){return a("p",{className:"cs-lede",children:e})}o(mt,"Lede");function Og({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Og,"Chip");
function Er({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Er,"Small");function Dg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Dg,"Facts");function sp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(sp,"playableSha");function Mk(e){return e?.web?.buildId??sp(e)}o(Mk,"playableIdentity");function os(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=Mk(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(os,"playableUpdate");function Fg(e,t){return t?.isError?ce(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Xe(t.error,"run the player"):e?.
id===wt&&t?.data?.error?String(t.data.error):null}o(Fg,"playerFailure");function Kr({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Fg(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(U,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(L,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Kr,"PlayerNotice");function Gg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Ue,{children:`Starting the player for ${e.title}…`})})}o(Gg,"Starting");
var Pk=8e3;function Tk(e,t){let[n,r]=C(null);return O(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),Pk);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(Tk,"useFrameShown");function Nr({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let f=Tk(c??null,s),g=null;if(e){let b=n?.data;Fg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(mt,{children:b.error}),At(e)?null:a(rs,{icon:"comme\
nt-discussion",run:o(()=>hn(p,e,Js(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[f?null:a(Gg,{game:e},"starting"),a(Iu,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Gg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Ue,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[g,h]})}o(Nr,"PlayerStage");function ss({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(mt,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(U,{onClick:t,size:"sm",variant:"default",children:[a(L,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(ss,"PlayerAway");function Lg({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Lg,"Screen");function An(e,t=!1){return!!(e?.webExport&&sp(e)||t&&e?.rom)}o(An,"canPlayInBuild");function _k({game:e}){let[t,n]=gr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Lg,{className:"cs-b-p\
c-img",game:e,image:n})})}o(_k,"PlayScreen");function ao({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(_k,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(L,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(ao,"PlayCard");var Ik={done:"Done",now:"Building",next:"Next"};function Ok(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Kt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(Ok,"doing");function Dk({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a($o,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[An(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(ts,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(Dk,"Ready");function jg({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(Dk,{ctx:r,game:s,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>m("li",{className:p.state,
children:[m("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:Ok(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(L,{name:"check",
size:12}):null,a("em",{children:Ik[p.state]})]},u))})]})}o(jg,"BuildProgress");function Gk(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(Gk,"sections");function Ug({plan:e}){let t=ro.map(n=>[n,e.approved.includes(n)?Qh(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...Gk(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:wn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${fe}`})]})]})}o(Ug,"PlanSheet");function zg({plan:e,work:t,onWork:n}){let r=si.findIndex(([s])=>s===Yh(e));return m("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:si.map(([s,i],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(L,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(zg,"PlanTrack");var Fk=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Wg({questions:e,onSend:t}){let[n,r]=C(0),[s,i]=C(()=>e.map(()=>"")),l=F(null),c=n===e.length-1;O(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,f)=>f===n?p:h);i(
u),c?t(Fk(e,u)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Wg,"QuestionForm");function Lk({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${wn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>m("li",{children:[a("i",{}),wn[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(Lk,"SkipDialog");function qg({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=C(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:wn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(Lk,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(qg,"Revie\
wBar");var jk={...Fs,"D-pad":["←","↑","↓","→"]},$g=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function Uk({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:$g(jk[t.
button]??[])}),a("td",{children:$g([t.button])})]},n)),m("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(Uk,"Controls");var Hg=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Yg({brief:e}){return m("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Hg("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Hg("Controls",a(Uk,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Yg,"BriefCard");var zk="ABCDEFGHIJKL";function Wk({stage:e,option:t}){return e==="cover"?a(zn,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(Wk,"Pictu\
re");function Qg({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:wn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(Wk,{option:i,stage:e}),m("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:zk[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Qg,"OptionsCard");function ip({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(ip,"LevelCard");function Vg({plan:e,game:t,pick:n,onPick:r,notes:s}){let i=e.shown,l=e.cards[i]??{};return i==="brief"?l.title?a(
Yg,{brief:l}):null:i==="art"?a(Tg,{game:t,notes:s}):i==="level"?l.tuning?.length?a(ip,{tuning:l.tuning}):null:l.options?.length?a(Qg,{onPick:ro.includes(i)?r:null,options:l.options,pick:n,stage:i}):null}
o(Vg,"StageCard");function Jg({children:e}){let t=F(null);return O(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Jg,"PlanTail");function qk(e,t,n){let r=ro.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${wn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${nl}${s}. Skip the rest of the reviews and build the\
 game.`:`${nl}${s}.`}o(qk,"approvalMessage");function $k(e,t,n){let[r,s]=C(null),i=e?JSON.stringify(e):null,l=o(()=>i?vn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return O(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o($k,"usePlan");function Xg({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,f]=$k(p,u,p&&u?r?.items?.length??0:0),[g,b]=C(!1),[y,x]=C(null),[k,w]=C({}),K=h?.shown??null;if(O(()=>{x(null),w({})},
[K]),O(()=>{p&&!u&&c()},[u]),!h)return null;let A=h,v=ro.includes(K)?A.cards[K]?.options??[]:[],N=!!K&&!u,M=Object.keys(k).length,R=N&&K==="art",E=N&&K==="level"?A.cards.level?.tuning??[]:[],S=o(async T=>{
let P=await vn({action:"approve",...p,pick:y,rest:T,review:A.review,stage:K}).catch(()=>null);P?.ok?s(qk(A,y,T)):I.notify({kind:"error",message:P?.error??"Could not approve it."}),f()},"approve"),_=null;
return A.building?_=a(jg,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:A}):N&&!(l&&E.length)&&(_=a(Vg,{game:t,notes:k,onPick:x,pick:y,plan:A})),{ask:A.questions.length&&!u?a(Wg,{onSend:o(T=>{
s(T)},"onSend"),questions:A.questions},A.questions.join(`
`)):null,notes:R?k:null,onNotes:R?w:null,placeholder:N?"Or say what to change…":null,review:N?a(qg,{notes:M,onApprove:o(T=>{S(T)},"onApprove"),onNotes:o(()=>{s(Pg(k)),w({})},"onNotes"),plan:A,ready:!v.
length||y!=null}):null,sheet:a(Ug,{plan:A}),track:a(zg,{onWork:o(()=>b(!g),"onWork"),plan:A,work:g}),view:{aside:E.length?a(ip,{tuning:E}):null,quiet:!g,tail:_?a(Jg,{children:_},A.building?"build":K):
null}}}o(Xg,"usePlanSession");var Zg=0,pi=_t(!0),Cr=_t({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),eb=pe(null),nb=pe(null),rb=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function Hk(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||I.state.gateway.get()!=="open"||!t.isActive()||rb(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?I.requestProfile(i.route,In,c,d):I.request(In,c,d),"queryFn")}).catch(
()=>{})}o(Hk,"recoverOpen");function ob(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[q,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:rb(l)+ +(l.state.fetchStatus!=="idle")}]));nb.set({target:t,isCurrent:n,attempts:i})}
o(ob,"recoverPlayerOpens");function tb(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(tb,"unavailable");function is({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=Fe(pi)&&d,h=_e(),f=Z(nb);Z(I.state.connectionId??eb),Z(I.state.profile??eb);let g=Ie(),[b,y]=C(null),[x,k]=C(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:tb(s,null),key:++Zg})),
[w,K]=C(null),A=b?.key===x.key?b:null,v=tb(s,A),N=l&&u?os(s,A):null,R=x.visit!==g&&(!A||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==r||x.empty!==
v||N&&N!==x.build,E=R&&r&&!!A&&w!==x.key,S=R&&!E?{target:c,visit:g,id:t,reload:n,enabled:r,empty:v,build:N,key:++Zg}:x;S!==x&&k(S),O(()=>{E&&fa(()=>K(x.key))},[E,x.key,c,t,n,N]);let _=le(()=>[q,"playe\
r",...e?[e]:[],S.id,S.reload,S.key],[e,S]),T=xe({queryKey:_,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:P,buildId:B,romSha256:D,builtAt:G}=T.data??
{};return O(()=>{if(!r||!u||!f)return;let z=h.getQueryCache().find({queryKey:_,exact:!0}),W=f.attempts.get(z);W&&(f.attempts.delete(z),Hk(h,z,S.id,W,f))},[r,u,f,h,_,S.id]),O(()=>{r&&P&&y({key:S.key,url:P,
buildId:B,romSha256:D,builtAt:G})},[S.key,r,P,B,D,G]),{player:T,opened:`${S.target}:${S.id}:${S.reload}`}}o(is,"usePlayerQuery");var Yk={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function ap(e){return String(e??"").replace(/^game-/,"")||"frame"}o(ap,"targetKind");function fl(e,t){let n=ap(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":Yk[n]??"Part of the screen"}o(fl,"targetLabel");function sb(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(sb,"targetRect");async function Br(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await pt(ff,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Xe(n,"save screenshots")}}}o(Br,"saveCapture");function Qk(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(Qk,"annotationText");async function ml(e,t,n,r=()=>!0){if(!t||At(t)||!r())return;let{path:s,failure:i}=await Br(t,typeof n.image=="string"?n.image:"");r()&&(await hn(e,t,Qk(t,n,s),r),i&&I.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(ml,"annotateGame");async function hl(e,t,n,r=()=>!0){if(!t||At(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await Br(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await hn(e,t,c,r),l&&I.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(hl,"askAboutGame");function ib(e){let[t,n]=C({}),r=e.frame.annotating;return O(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Ke((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(ot.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(ot.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(ot.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(ot.MARK_REMOVE,{id:s}),"remove")}}o(ib,"useA\
nnotate");function ab(e){let t=sb(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(ab,"markPosition");function Vk(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${ap(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(Vk,"markDetail");async function lb({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){I.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await Br(t,d.image)),!!l())){if(!i()){c(u);return}Jk({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(lb,"sendMarks");function Jk({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${fl(u.
name,u.role)}`,image:u.image,detail:Vk(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);qa(e,d,p),l&&I.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(Jk,"attachMarks");var cb="[role^=menuitem]";function lp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=C(!1),d=F(null),p=F(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return O(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),f=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(cb)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",f,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(L,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):tl(h,h.currentTarget,cb),"onKeyDown"),role:"menu",children:r.map(h=>m("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(L,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(L,{name:"check",size:12}):null]},h.id))}):null]})}o(lp,"BarMe\
nu");var Rr=Object.freeze(["fit",2,3,4]),gl=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),Xk=o(e=>({width:Hr*e,height:Mo*e}),"screenAt"),Zk=o(e=>{let t=Hr*e/bm;return{width:t,height:t/gm}},"deviceAt");function eS(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(eS,"largestStep");function db(e,t,n){let r=e==="device"?Zk:Xk,s=eS(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Rr.filter(l=>l==="fit"||l<=s)}}o(db,"playerSize");function kn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(L,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(kn,"BarButton");function pb({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:f,onFull:g,onClose:b}){let y=s.find(x=>x.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
lp,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===y.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:y.name}):null,a(kn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(kn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${fe}`,onClick:u}),a(kn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(kn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(kn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(lp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Rr.map(x=>({id:x,checked:n.scale===x,disabled:!l.includes(x),label:gl(x)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${fe}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(x=>{Rr.includes(x)?r({scale:x}):x==="ask"?p():f(x)},"onPick")}),a(kn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(kn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(pb,"ControlBar");function ub({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(L,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(kn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(kn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(ub,"AnnotateBar");function tS({mark:e,onColor:t}){let n=F(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(tS,"Colors");function nS({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:fl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:ab(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(L,{name:"close",size:12})})]}),e.colors?.length?
a(tS,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(nS,"MarkCard");function fb({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(nS,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${fe}. Change its colours here to try them on the frozen frame.`})]})}o(
fb,"AnnotatePanel");var rS=12,mb=o(e=>String(e).trim().toLowerCase(),"keyOf"),oS={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},hb={failed:0,untested:1,review:1,todo:2};function sS(e){
let t=o((s,i)=>(s??[]).map(l=>({key:mb(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${mb(s.id)}`,text:Ws(s),state:oS[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>hb[s.state]-hb[i.state])}o(sS,"reportChecks");var cp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function gb(e,t,n={}){
let r=n[t]??cp(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,f])=>Number(h)>=Number(l)&&Number(h)<t&&f.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of sS(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(gb,"checklist");function bb(e,t,n,r){let s=e[t]??cp(),i={...s.ticks};return r?i[n]=!0:delete i[n],yb(
{...e,[t]:{...s,ticks:i}})}o(bb,"withTick");function xb(e,t,n,r){let s=e[t]??cp(),i={...s.ticks};return delete i[n],yb({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(xb,"withReport");function yb(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,rS).map(n=>[n,e[n]]))}o(yb,"trim");function wb(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(wb,"promptFor");function vb(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(vb,"messageFor");var Ab="playtest",iS=40,kb=o(e=>{let t=e.storage.get(Ab,null);return t&&typeof t=="object"?t:{}},"readAll"),Vn=new Map,dp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function Sb(e,t,n){for(let[
r,s]of[...Vn]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(Vn.delete(r),Vn.set(dp(e,t,n,d,p),s))}}o(Sb,"bindPlaytest");function aS(e){let t=Vn.get(e)??pe({entries:[],sending:!1});return Vn.delete(
e),Vn.set(e,t),Vn.size>6&&Vn.delete(Vn.keys().next().value),t}o(aS,"sessionFor");function lS(e,t,n,r){let s=kb(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?bb(i,n,c.key,!0):xb(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(Ab,Object.fromEntries([...l.slice(-(iS-1)),[t,i]]))}o(lS,"remember");function Eb({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=C(()=>aS(s)),{entries:p,sending:u}=Z(d),h=F(!1);O(()=>(h.current=!0,()=>{h.current=!1}),[]);let f=p.map(([,w])=>w).filter(w=>w.text.trim()),g=kb(e)[t.id],b=le(
()=>gb(r,n,n?g:{}),[r,n,g]),y=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),x=o((w,K)=>{let A=d.get();if(A.sending)return;let v=new Map(A.entries);K?v.set(w,K):v.delete(w),d.set(
{entries:[...v],sending:!1})},"update"),k=o(async()=>{if(!l()||d.get().sending||!f.length)return!1;let w=c.current,K=o(()=>h.current&&w&&c.current===w&&l(),"current"),A=[];d.set({entries:p,sending:!0});
try{for(let[M,R]of f.entries()){if(!R.image)continue;if(!K())return!1;let{path:E,failure:S}=await Br(t,R.image);if(!E)return I.notify({kind:"warning",message:"Could not attach frame: "+S}),!1;let _="F\
rame "+(M+1);A.push({path:E,name:_,image:R.image,detail:_+" for item "+(M+1)+": "+E})}if(!K())return!1;let v=vb(t,n,f);return await i(v,v,A,{mustLand:!0,retryInPlayer:!0,onBound:Nh})?(d.set({entries:[],
sending:!1}),n&&lS(e,t.id,n,f),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:f,items:b,pending:y,update:x,drafts:new Map(p),sending:u,send:k}}o(Eb,"usePlaytest");var ui=o((e,t)=>({x:Math.max(0,Math.min(Hr-1,Math.floor(e))),y:Math.max(0,Math.min(Mo-1,Math.floor(t)))}),"position");function pp({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Hr*100+"%",top:(e.y+.5)/Mo*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(pp,"Pin");function Kb({capture:e,cancel:t}){let[n,r]=C(e.pin),s=F(null);return O(()=>{s.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??ui(80,72);r(ui(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[m("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??ui(80,72):ui(Hr*(c.clientX-d.left)/d.width,Mo*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(pp,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:ui(80,72)),children:[a(L,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(Kb,"PinEditor");var Sn={key:null,text:"Report issue"},Nb={text:"",image:"",pin:null},cS=o(e=>e.state!=="done"&&e.state!=="reported","available");function Cb({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(pp,{point:e.pin})]}):null}o(Cb,"Thumbnail");function dS({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return m(Yi,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>m("div",{className:"cs-pt-row cs-pt-answer",children:[a(Cb,{answer:l}),m("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Sn),children:a(L,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(L,{name:"trash",size:14})})]},l.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(L,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(L,{name:"send",size:14}),
"Send feedback"]})]})]})}o(dS,"Review");function pS({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(cS(i)?i.
state==="todo"?1:0:2)===r);return s.length?m("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(L,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(pS,"CheckList");function Bb(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:f,items:g,pending:b,update:y,send:x,sending:k}=Eb(e),[w,K]=C("question"),[A,v]=C(null),[N,M]=C(!1),R=F(null),[E,S]=C(!1),_=F(null),T=F(null),P=b.filter(de=>!f.get(de.key)?.text.trim()),B=A??P[0]??
b[0]??Sn,D=B===Sn,G=f.get(B.key)??Nb,z=D?{text:Sn.text,replies:[]}:wb(B,s),W=w==="review"&&h.length>0,H=w==="list"||!W&&!A&&!b.length&&g.length>0,$=b.findIndex(de=>de.key===B.key),oe=!N&&!D&&b.slice($+
1).find(de=>!f.get(de.key)?.text.trim()),V=h.length,Q=k||E,ne=c&&D&&!H&&!W;ae(()=>{ne&&(R.current=f.get(null))},[ne]);let ie=o((de,Ae=!1)=>{v(de),M(Ae),K("question"),d(!0)},"select"),re=o(()=>{K("revi\
ew"),d(!0)},"showReview"),Ee=o(de=>{v(B);let Ae={item:D?null:B,question:z.text,...G,...de},Ye=Ae.choice==="Other"?"":Ae.choice;Ae.text=[Ye,Ae.note?.trim()].filter(Boolean).join(" · "),y(B.key,Ae)},"c\
hange"),j=o(()=>{oe?ie(oe):V?re():(v(null),d(!1))},"next"),X=o(async(de,Ae=B)=>{let Ye=p.current,Ze=f.get(Ae.key);S(!0);try{let Te=de&&Ze?.image||await t.snap();if(!Ye||p.current!==Ye)return;if(!Te){I.
notify({kind:"warning",message:"The game frame could not be captured."});return}let Le=o(ee=>y(Ae.key,{...Nb,item:Ae===Sn?null:Ae,question:Ae===Sn?Sn.text:z.text,...Ze,image:Te,pin:ee}),"apply");v(Ae),
de?l({image:Te,pin:Ze?.pin,apply:Le}):Le(null)}finally{S(!1)}},"capture"),te=o(()=>{ie(Sn),n&&!f.get(null)?.image&&X(!1,Sn)},"reportIssue"),we=o(()=>{y(null,R.current),v(null),N?re():d(!1)},"cancelIss\
ue"),he=o(async()=>{await x()&&(v(null),K("question"),d(!1))},"submit");O(()=>{if(!c||!T.current)return;let de=T.current;return yt(()=>de.scrollIntoView?.({block:"nearest"}),de)},[c]);let Oe=D||G.choice===
"Other"||G.addNote||G.image||N;O(()=>{c&&Oe&&!Q&&!W&&!H&&_.current?.focus()},[c,Oe,Q,W,H,B.key]);let We=V?m("button",{type:"button",className:"cs-b-link",onClick:re,children:[a(L,{name:"note",size:14}),
" Review (",V,")"]}):null;if(!c)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"cs-b-pm-btn","aria-label":"Playtest",onClick:()=>ie(null),children:[a(L,{name:"c\
hecklist",size:14}),"Playtest",P.length?a("span",{className:"cs-pt-badge",children:P.length}):null]}),i?a("span",{className:"cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),We,m(
"button",{type:"button",className:"cs-ip-btn",disabled:Q,onClick:te,children:[a(L,{name:"flag",size:14}),"Report issue"]})]});let ye=o(()=>{P.length?ie(P[0]):g.length?K("list"):d(!1)},"back"),Re=o(de=>{
y(de.item?.key??null,null),V===1&&ie(de.item??Sn)},"remove");return m("fieldset",{ref:T,className:"cs-pt-panel",disabled:Q,"aria-label":"Playtest",children:[m("div",{className:"cs-b-pm-review",children:[
a("b",{children:W?"Review feedback":H?"All checks":D?"Report issue":"Playtest"}),W&&r?m("span",{className:"cs-b-bn",children:["Build #",r]}):null,!H&&!W&&$>=0?m("span",{className:"cs-pt-progress",children:[
$+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!W&&!H&&g.length?m("button",{type:"button",className:"cs-b-link",onClick:()=>K("list"),children:["All checks (",g.length,")"]}):null,W?null:
We,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(L,{name:"chevron-down",size:14})})]}),W?a(dS,{answers:h,edit:de=>ie(de,!0),remove:Re,send:he,
enabled:u,back:ye}):H?a(pS,{items:g,choose:de=>ie(de)}):m(Yi,{children:[D?null:m(Yi,{children:[a("div",{className:"cs-pt-question",children:z.text}),a("div",{className:"cs-pt-row",children:[...z.replies,
"Other"].map((de,Ae)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":G.choice===de,onClick:()=>Ee({choice:de,outcome:de==="Other"?null:Ae===0?"works":"issue"}),children:de},de))})]}),
Oe?m("div",{className:"cs-pt-entry",children:[a(Cb,{answer:G}),a("textarea",{ref:_,"aria-label":"Playtest feedback",maxLength:1e3,placeholder:"What happened?",rows:2,value:G.note??"",onChange:de=>Ee({
note:de.target.value,addNote:!0})}),G.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove frame",onClick:()=>Ee({image:"",pin:null}),children:a(L,{name:"close",size:14})}):null]}):
null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{X(!0)},children:[a(L,{name:"location",size:14}),G.pin?"Edit pin":"Pinpoint"]}),G.
image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{X(!1)},children:a(L,{name:"device-camera",size:14})}),!Oe&&G.choice?m("button",{type:"bu\
tton",className:"cs-ip-btn",onClick:()=>Ee({addNote:!0}),children:[a(L,{name:"note",size:14}),"Add note"]}):null,a("span",{className:"cs-grow"}),D?a("button",{type:"button",className:"cs-ip-btn",onClick:we,
children:"Cancel"}):G.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(B.key,null),children:"Clear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:j,children:"Skip"}),G.text.
trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:j,children:[oe?"Save & next":"Review",a(L,{name:"arrow-right",size:14})]}):null]})]})]})}o(Bb,"PlaytestPanel");var uS=["Left","Up","Down","Right"],fS=["A","B","Start","Select"];function mS(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of uS){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===Fs[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...fS.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(mS,"rows");function Rb({controls:e,bindings:t=Fs,frameRef:n,active:r}){let[
s,i]=C([]);return O(()=>{if(!r){i([]);return}let l=o(c=>{if(!n.current||c.source!==n.current.contentWindow)return;let d=c.data;d?.cs===kt.KEYS&&Array.isArray(d.keys)&&i(d.keys.slice(0,12)),d?.cs===kt.
LISTENING&&i([])},"listen");return window.addEventListener("message",l),()=>window.removeEventListener("message",l)},[r,n]),a("aside",{className:"cs-pc","aria-label":"PC controls",children:m("div",{className:"\
cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[a(L,{name:"record-keys",size:16}),"PC controls"]}),mS(e,t).map(({label:l,button:c,keys:d,pad:p})=>m("div",{className:"cs-pc-row",children:[
m("div",{className:"cs-pc-name",children:[l||c,l&&l!==c?a("span",{children:c}):null]}),a("div",{className:"cs-pc-caps",children:d.map(u=>a("div",{className:p?"cs-pc-pad":"",children:u.map(h=>a("kbd",{
className:r&&s.includes(h)?"held":"",children:h},h))},u[0]))})]},c))]})})}o(Rb,"PcControls");var Tb="inlinePlayer",Mb={view:"screen",scale:"fit",finish:"",panel:!1},up=pe(null);function _b(e){let t={...Mb,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Rr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Mb.finish,panel:t.panel===!0}}o(_b,"clean");var Pb=o(e=>up.get()??_b(e.storage.get(Tb,null)),"current");function bl(e){
let t=Z(up)??Pb(e),n=Ke(r=>{let s=_b({...Pb(e),...r});e.storage.set(Tb,s),up.set(s)},[]);return[t,n]}o(bl,"usePlayerPrefs");async function hS({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await Br(e,n);s()&&(i?qa(t,[{key:i,path:i,name:"this frame"}],r):(Do(t,r),I.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(hS,"attachFrame");async function Ib({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await hS({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(Ib,"askAboutMoment");var gS=300,bS=220,Ob=176,Db=16,xS=760,yS=.74;function wS(e){let[t,n]=C({width:0,height:typeof window>"u"?800:window.innerHeight});return ae(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=yt(s,r);return window.addEventListener("resize",s),s(),()=>{i?.(),window.removeEventListener("resize",s)}},[]),t}o(wS,"useRoom");function vS(e){let[t,n]=C(!1);
return O(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},
[]),t}o(vS,"useFullScreen");function as({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,onFrame:d}){let p=`build:${t.id}`,u=Z(Lt),h=u===p,f=Fe(aa);O(()=>{(u===null||u==="page")&&jt(p)},
[u,p]),O(()=>()=>gn(p),[p]);let[g,b]=C(0),[y,x]=bl(e),k=f(),w=Fe(pi)&&k,{key:K,canUseBackend:A}=Fe(Cr),{player:v,opened:N}=is({scope:"build",id:t.id,reload:g,game:t,queryFn:la(t.id,f),enabled:h,canRequest:k,
followBuild:!0,target:K}),M=F(null),R=F(null),E=Ke(De=>{R.current=De,d(De)},[d]),S=F(null),_=`${N}:${v.data?.buildId??v.data?.romSha256}`,T=h&&v.data?.url?`${_}:${v.data.url}`:null,P=F([]);O(()=>{let De=P.
current.filter(je=>je.frame===R.current);if(P.current=w?[]:De,w)for(let je of De)je.submit()},[T,w]);let[B,D]=C(null),G=B&&B.frame===T&&h?B:null,z=cr({ctx:e,frameKey:T,frameRef:R,scopeRef:M,visible:h&&
!G}),W=ib(z),{aside:H}=Fe(Ar),[$,oe]=C(()=>!H&&y.panel),[V,Q]=C(!1),ne=wS(M),ie=vS(S),re=!!H&&!W.active&&!$,Ee=ne.width<(W.active?xS:Ob+320+2*Db),j=dp(K,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),
X=F(y.panel);O(()=>{X.current!==y.panel&&(X.current=y.panel,oe(y.panel))},[y.panel]),O(()=>D(null),[T,j]),O(()=>{if(!W.active)return;let De=o(je=>{je.key==="Escape"&&!je.target?.closest?.("textarea, i\
nput")&&W.cancel()},"escape");return window.addEventListener("keydown",De),()=>window.removeEventListener("keydown",De)},[W.active]);let te=v.data?.skins??[],we=F(null),he=o(De=>te.some(je=>je.id===De),
"has"),Oe=we.current?.frame===T?we.current.id:null,We=he(y.finish)?y.finish:Oe??v.data?.skin??"";he(We)&&(we.current={frame:T,id:We});let ye=le(()=>`view=${y.view}&color=${We}`,[T]),Re=!!v.data?.url&&
z.frame.ready,de=o(()=>{z.send(ot.VIEW,{view:y.view}),z.send(ot.FINISH,{id:We})},"sync");O(()=>{Re&&de()},[Re,y.view,We]);let Ae=$&&!G&&!W.active,Ye=Ee?0:re?bS:W.active?gS:Ob,Ze=ie?{width:screen.width,
height:screen.height}:{width:Math.max(160,ne.width-Ye-2*Db),height:Math.max(144,Math.round(ne.height*(Ae?.38:yS)))},Te=db(y.view,y.scale,Ze);O(()=>{re&&M.current?.scrollIntoView?.({block:"end"})},[re,
Te.height]);let Le={onAsk:o(()=>{Ib({bridge:z,game:t,stored:n,canUseBackend:A})},"onAsk"),onAnnotate:W.start,onShot:o(()=>z.press("screenshot"),"onShot")},ee=o(async()=>{let De=R.current;if(De){Q(!0);
try{await lb({bridge:z,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:A,sameFrame:o(()=>R.current===De,"sameFrame"),defer:o(je=>P.current.push({frame:De,submit:je}),"defer")})}finally{Q(
!1)}}},"done"),me=a(Rb,{controls:t.card?.controls,bindings:z.frame.buttons,frameRef:R,active:Re&&!G&&!z.frame.paused},_),Pe=W.active?a(fb,{annotate:W,layout:Ee?"tabs":"side"}):re?m("div",{className:"c\
s-ip-aside",children:[me,H]}):me,ge=v.data?.url&&a(Bb,{bridge:z,build:i?.n,canUseBackend:A,ctx:e,enabled:w&&Re,frameRef:R,game:t,note:r,onSend:l,open:$,ready:Re,report:s,sessionKey:j,setOpen:oe,onPin:o(
De=>D({...De,frame:T}),"onPin")},j),se=W.active?a(ub,{busy:V,count:W.marks.length,onCancel:W.cancel,onDone:o(()=>{ee()},"onDone"),title:t.title}):a(pb,{...Le,fits:Te.fits,finish:We,frame:z.frame,build:i?.
n,onClose:c,onFull:o(()=>{S.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(De=>De==="restart"?z.press("restart"):z.press("record-video"),"onMore"),prefs:y,ready:Re,setPrefs:x,skins:te,
title:t.title}),Ve=h?m("div",{className:G?"cs-ip-stage marking":"cs-ip-stage",children:[a(Kr,{game:t,onRefresh:o(()=>b(De=>De+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-\
ip-screen","data-view":y.view,inert:G?!0:void 0,ref:S,children:a("div",{className:"cs-ip-fit",style:{width:`${Te.width}px`,height:`${Te.height}px`},children:a(Nr,{ctx:e,frameKey:_,frameRef:E,game:t,player:v,
query:ye,ready:Re,visible:!0})})}),G?a(Kb,{capture:G,cancel:o(()=>D(null),"cancel")}):null]}):a(ss,{onBring:o(()=>jt(p),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.
title}`,className:`cs-ip${Ee?" narrow":""}${Ae?" testing":""}`,ref:M,children:[G?null:se,m("div",{className:"cs-ip-body",children:[Ve,Ee?null:Pe]}),Ee?Pe:null,a("div",{hidden:!!(G||W.active||!h),children:ge})]})}
o(as,"InlinePlayer");var AS=new Set(["project_create","project_create_blank","project_select"]);function Gb(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(AS.has(lt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Gb,"rootOf");var xl=/\s*\((recommended|suggested)\)\s*$/i;function kS({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=C({}),[l,c]=C({}),[d,p]=C(!1),u=r.every(b=>s[b.qid]),h=o((b,y)=>i(x=>({...x,[b]:y})),"pick"),f=F(null);O(()=>{let b=o(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let k=Number(y.key),w=r.find(A=>!s[A.qid])??r[r.length-1],K=Array.isArray(w?.choices)?w.choices:[];k>=1&&k<=K.length&&(y.preventDefault(),h(w.qid,K[k-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await _d(e,t,s)}finally{p(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((b,y)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,k)=>{let w=xl.test(x),K=x.replace(xl,"");return m("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:k+1}),a("span",{className:"cs-grow",children:K}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let k=x.target.value;c(w=>({...w,[b.qid]:k})),h(b.qid,k.trim()?k:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),m("div",{className:"cs-row",children:[a(U,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${fe} is waiting for you`}),a(U,{onClick:o(()=>yn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(kS,"BuildQuestions");function Fb({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Hs[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(L,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${fe} needs your OK`:`${fe} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(i=>a(U,
{onClick:o(()=>{_d(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Hs[i]},i)),a("span",{className:"cs-grow"}),a(U,{onClick:o(()=>yn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(kS,{item:t,stored:e})]})}o(Fb,"BuildPromptCard");function Lb({chat:e,onStop:t}){let n=en(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(f=>f.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${fe} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${fe} is ${Kt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${fe} is writing`:e.activity==="compacting"?`${fe} is tidying up the conversation`:e.activity==="prepa\
ring"?`${fe} is getting the next step ready`:`${fe} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${fe} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Qs(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(U,{onClick:o(()=>yn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(U,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Lb,"BuildStatus");var SS=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function jb(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(SS)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(jb,"readingPlace");var yl=new Map;function Ub(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
yl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):yl.delete(e)}o(Ub,"keepPlace");function fp(e,t,n){let r=t.findIndex(s=>s.key===yl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(fp,"placeLimit");function zb(e,t){let n=yl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(zb,"returnToPlace");function Wb(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Wb,"firstSend");function qb(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(qb,"settleEntries");var ES={added:"+",changed:"~",removed:"−"};function $b(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Ho(r)?r:Yo(t,r));return s?{path:s,version:n,kind:$n(s),step:e.text}:null}o($b,"changeImage");
function Hb(e,t){let n=ol(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:$b(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&Jd.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:ut(u),unlisted:!0,image:$b({asset:u,text:ut(u)},t,c)}))],edited:l,primary:i}}o(Hb,"buildCardArt");function KS({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=pr(t?e:null,c),u=pr(e,d),h=Fe(Ut),[f,g]=C(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let y=u.asset.sprite?.name||u.asset.name,
x=o(async()=>{g("busy");try{let K=await Ge(Wu,{path:e,root:h,version:p.asset.versionId},2e4);if(!K?.ok)throw new Error(K?.error??"It could not be put back.");ba(e,K.path),g("undone")}catch(K){g(null),
I.notify({kind:"error",message:`Could not undo ${y}: ${ce(K).message}`})}},"undo"),k=o((K,A,v)=>a("button",{"aria-label":b?`Look closer at ${A.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(N=>i?.({path:e,version:v?d:c,kind:$n(e),step:A},N.currentTarget),"onClick"),type:"button",children:a(xr,{loaded:K})}),"side"),w=b&&r&&f!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[b?k(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,k(u.asset,b?"A\
fter":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&f!=="undone"?a(U,{disabled:f==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&f!==
"undone"?a(U,{disabled:f==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),w&&f==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(U,{onClick:o(()=>l?.(`I put back the earlier version of ${ut(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(KS,"BeforeAfter");function Yb({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:ES[e.kind]??"~"}),e.image?a(eo,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Yb,"ChangeRow");function NS({change:e,onOpen:t}){let{state:n}=pr(e.image.path,
e.image.version);return n==="none"?null:a(Yb,{change:e,onOpen:t})}o(NS,"UnlistedRow");function CS({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?NS:
Yb,{change:n,onOpen:t},r))})}o(CS,"ChangeList");function Qb({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(L,{name:e,size:13})})}o(Qb,"Mark");function mp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>m("li",{children:[a(Qb,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(mp,"Lines");function ls({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(ls,"Section");function Vb({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:f,playLabel:g}){let[b,y]=C(!1),x=s?.state==="failed",{changes:k,edited:w}=e,{tested:K,failed:A,untested:v}=_m(l),N=l?.notes??
[],M=l?.difficulty,R=i.unfinished,E=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?ut(t):"Done"),S=l?.summary,_=[...new Set([t,...w])].filter(Boolean),T=[[K.length,"check","ok","play-tested"],
[A.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[N.length,"warning","warn",N.length===1?"note":"notes"]].filter(([G])=>G),P=S||k.length||T.length||M||R||n,B=_.map(G=>a(KS,
{actions:d&&!u,alone:!s&&G===t,from:i.startedAt,onOpen:h,onSend:f,path:G,to:i.endedAt},G)),D=p&&!x;return m("div",{className:x?"cs-b-bc bad":D?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...D?B:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:D?E:void 0,children:E}),x?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?zo(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,R?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...D?[]:B,T.length?a("ul",{className:"cs-b-bc-counts",
children:T.map(([G,z,W,H])=>m("li",{children:[a(Qb,{icon:z,tone:W}),a("b",{children:G}),a("span",{children:H})]},H))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>f?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${fe} to fix it`})}):null,P?m("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>y(!b),"onClick"),type:"button",children:["Details",a(L,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?m("div",{className:"cs-b-bc-details",children:[S?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:S}):null,R?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[R.reason,R.notCurrent,...R.notVerified].
filter(Boolean).map((G,z)=>a("p",{children:G},z))]}):null,k.length?a(ls,{heading:k.every(G=>G.kind==="added")?"Made":"Changed",wide:!0,children:a(CS,{changes:k,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,K.length?a(ls,{heading:"Play-tested",wide:!0,children:a(mp,{icon:"check",lines:K,tone:"ok"})}):null,A.length?a(ls,{heading:"Failed",wide:!0,children:a(mp,{icon:"close",
lines:A,tone:"bad"})}):null,v.length?a(ls,{heading:"Not tested",children:a(mp,{icon:"circle-large",lines:v,one:!0})}):null,N.length?a(ls,{heading:"You might notice",children:N.map((G,z)=>a("p",{children:G},
z))}):null,M?a(ls,{heading:"Difficulty",children:a("p",{children:M})}):null]}):null]})}o(Vb,"BuildCard");function Jb({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>Do(e,n),"onClick"),type:"button",children:n},n))})}o(Jb,"NextSteps");function Xb({frames:e,onOpen:t}){let[n,r]=C(0),[s,i]=C(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=zt(c.path,c.version),p=l===e.length-1;return O(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(eo,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(L,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Xb,"FrameReplay");function Zb({helper:e,now:t}){let n=Yn(e,t),r=mg(e),s=[e.model?["Model",st(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",kr(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Zb,"HelperCard");function wl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=fg(e),time:c=null}){let[d,p]=C(!1),u=dl[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(so,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??kr(Yn(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
L,{name:"chevron-right",size:12})})]}),d&&s?a(Zb,{helper:e,now:t}):null]})}o(wl,"HelperRow");function BS({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(BS,"Summary");function ex({helpers:e,stored:t,picked:n=null}){
let[r,s]=C(!1),i=e.some(d=>d.status==="working"),l=en(i),c=e.map(d=>a(wl,{helper:d,now:l,onOpen:o(()=>Ra(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(so,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(BS,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:kr(hg(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(L,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(ex,"HelperGroup");function tx({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(wl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Ra(n,e.helper):null,time:zo(t),title:s})})}o(tx,"HelperNotice");function nx({helpers:e,stored:t}){let[n,r]=C(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await _a(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(U,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(nx,"HelperWaiting");var RS="800px 0px",rx=new WeakMap;function MS(e,t){let n=e.closest(".cs-b-tx"),r=rx.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:RS})},rx.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(MS,"whenNear");function ox(){let e=F(null),[t,n]=C(
typeof IntersectionObserver!="function");return O(()=>t||!e.current?void 0:MS(e.current,()=>n(!0)),[t]),[e,t]}o(ox,"useNearView");var PS=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function sx(e){let[t,n]=C({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
PS()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(sx,"useFoldBody");var vl="cs-b-fold";function TS({text:e}){let t=F(null),[n,r]=C(!1),[s,i]=C(!1),l=F(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ae(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),ae(()=>yt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(vl,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(TS,"Thought");function Al({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(L,{name:t?"thinking":"comment",size:12})}),t?a(TS,{text:e.text.trim()}):
a(Yt,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(Al,"Said");function _S({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(L,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(xl,"")},r))}):null]})}o(_S,"Answered");function lo({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Qs(e-t):""}),n]})}o(lo,
"TraceRow");function IS({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(za,{asset:n})},`${n.path}\
#${n.version}`))})}o(IS,"AssetStack");function fi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Hi(),[u,h]=Zs(c&&`fold:${c}`,null),f=u?.live===
t?u.shown:t&&!d,g=sx(f&&e.entries.length>0),b=F(null),y=F(!1);ae(()=>{let E=b.current?.parentElement.nextElementSibling;!f&&y.current&&(y.current=!1,b.current.focus()),E&&(E.inert=!f)},[f]);let x=e.steps.
length,k=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(L,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),K=n&&r?Uo(r-n):null,A=t?e.running?Kt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(E=>E.type==="thought")?"Thought":"Activity",N=new Map;for(let E of e.assets){let S=N.get(E.version)??
[];S.push(E),N.set(E.version,S)}let M=ol(e,i),R=g.drawn?e.entries.map((E,S)=>E.type==="step"?a(lo,{at:E.tool.startedAt,since:n,children:a(oo,{assets:N.get(E.tool.id)??[],freshFrom:k,named:!0,onOpenAsset:l,
tool:E.tool})},E.tool.id??`step${S}`):a(lo,{at:E.item.at,since:n,children:E.type==="asked"?a(_S,{item:E.item}):a(Al,{item:E.item,onOpenAsset:l,root:i,thought:E.type==="thought"})},`${E.type}${S}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":f?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":f,title:f?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!f}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),A?a("b",{children:A}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(Wo,{since:n})}):K?a("span",{className:"cs-b-dur",children:K}):null,a(L,{name:f?"chevron-down":"chevron-right",size:12})]}),M.length&&!f?m("button",{"aria-la\
bel":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(E=>l?.(M[0],E.currentTarget),"onClick"),type:"button",children:[a(IS,{assets:M}),a("\
span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":f?"true":"false",onBlur:o(()=>y.current=!1,
"onBlur"),onFocus:o(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:R})})}):null]})}o(fi,"Worked");function ix({user:e,notice:t=null,stored:n}){return e.notice?a(tx,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(ja,{item:r},ur(r)))}):null,a("span",{children:e.text})]})}o(ix,"UserMessage");function OS({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:f,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:k,helpers:w=null,pickedHelper:K=null}){let A=w?.helpers??[],v=ng(ii(e,d),w?.stepIds??
[]),N=A.filter(ye=>ye.status==="working"&&(ye.waited||!t)),M=e.user,R=v.end,E=R?.at??null,S=t||e.items.length>0,_=M?.at??R?.startedAt??null,T=Fe(Ar).quiet,P=t||!T&&v.entries.length>0,B=R?.status==="co\
mplete"&&l?.state==="failed"?"error":R?.status??null,D=v.report,G=!t&&(l||D),z=t?null:Hb(v,d),W=l?.state==="failed"?null:z?.primary,H=v.frames,$=H.at(-1)??null,oe=[...v.assets];for(let ye of[...H,...oi(
v.replies,d),...z?.changes.map(Re=>Re.image)??[]])ye&&!oe.some(Re=>Re.path===ye.path&&Re.version===ye.version)&&oe.push(ye);let V=F(null);V.current=oe;let Q=Ke((ye,Re)=>{let de=V.current,Ae=de.findIndex(
Ye=>Ye.path===ye.path&&Ye.version===ye.version);Ae===-1?y([...de,ye],de.length,Re):y(de,Ae,Re)},[y]),ne=h&&!s,[ie,re]=ox(),Ee=!t&&l?.state!=="failed"&&!W&&$?a(Xb,{frames:H,onOpen:Q}):null,j=W?l?[]:[W]:
Ee?H.map(ye=>ye.path):[],X=null,te=null;i&&c&&(s?te=G?a("span",{children:`Playable again when ${fe} finishes`}):null:ne?X=a(as,{onSend:x,build:l,ctx:p,game:c,note:v.note,onClose:g,onFrame:b,report:D,stored:u},
`player:${c.id}`):An(c)?X=a(ao,{game:c,onPlay:f,state:"ready"}):X=a(ao,{game:c,state:"unplayable"}));let we=ne||G||W?null:X,he=G||W?a(Vb,{art:z,primary:W,replay:Ee,play:ne?null:X,at:E,build:l,chatBusy:s,
isLast:k,line:!!l&&!i,onOpenAsset:Q,onSend:x,parts:{...v,startedAt:_??null,endedAt:R?.at??null},playLabel:te,report:D}):Ee,Oe=v.outro.map((ye,Re)=>a(Yt,{item:ye,featuredPaths:j,onOpenAsset:Q,root:d},`\
o${Re}`)),We=m("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ie,children:[M?a(ix,{notice:w?.notice,stored:u,user:M}):null,...e.items.filter(ye=>ye.kind==="user"&&ye.followup).
map((ye,Re)=>a(ix,{user:ye},ye.submission??`followup${Re}`)),S?m("div",{className:"cs-b-her",children:[M?.model&&r&&(M.model!==r.model||(M.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${st(
M.model).name}${M.effort?` · ${Zo(M.effort)}`:""}`}):null,...v.intro.map((ye,Re)=>a(Yt,{item:ye,featuredPaths:j,onOpenAsset:Q,root:d},`i${Re}`)),P?a(fi,{endedAt:R?.at??null,folded:T,foldKey:u&&`${u}:${e.
key}`,live:t,onOpenAsset:Q,parts:v,root:d,startedAt:_??n??(t?Date.now():null),status:B},"worked"):null,A.length?a(ex,{helpers:A,picked:K,stored:u},"helpers"):null,N.length?a(nx,{helpers:N,stored:u},"w\
aiting"):null,...Oe,he,ne?X:null,we&&v.note?m("div",{className:"cs-b-bc",children:[we,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):we,...v.errors.map(
(ye,Re)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(L,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:ye.
text}),k&&!s&&ye.resend?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>x(ye.resend.text,ye.resend.shown,ye.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):
null]},`e${Re}`)),v.buildFailed&&!t&&!G?m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(L,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"\
cs-small",children:v.buildFailed}),k&&!s?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`\
Ask ${fe} to fix it`})}):null]}):null,R?.status==="interrupted"&&k&&!s?m("div",{className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still pl\
ays."}),a(U,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,k&&!s&&!t?a(Jb,{stored:u,suggestions:D?.suggestions}):null]}):null]});
return a(hd.Provider,{value:!re,children:We})}o(OS,"TurnView");var DS=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),ax=ir(OS,(e,t)=>DS(e.turn.items,t.turn.items)&&e.turn.user===t.
turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===
t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===
t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var cs=40,lx=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function cx({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let f=Fe(Ar),g=t?.items??[],b=le(()=>Hn(g),[g]),y=F(new Map),x=le(()=>{let j=new Map;for(let X of rl(b)){let te=JSON.stringify(X),we=y.current.get(X.key),he=we&&we.sig===te?we.build:X;y.current.set(X.
key,{sig:te,build:he}),j.set(X.index,he)}return j},[b]),k=F(new Map),w=le(()=>{let j=new Map;for(let[X,te]of il(b,t?.helpers)){let we=JSON.stringify(te),he=k.current.get(X);k.current.set(X,he&&he.sig===
we?he:{sig:we,bundle:te}),j.set(X,k.current.get(X).bundle)}return j},[b,t?.helpers]),K=Z(Go),A=le(()=>K?.stored===n?al(w,K):null,[w,K,n]),v=Fe(Ut),N=F(null),M=F(!0),[R,E]=C(!1),[S,_]=C(()=>fp(n,b,cs)??
cs),T=F(!1),P=!!t?.busy;ae(()=>{let j=fp(n,b,cs);T.current=j!==null,M.current=j===null,_(j??cs),E(j!==null)},[n]),ae(()=>{Wb(g)||qb(N.current)},[n,S]);let B=F(null);ae(()=>{let j=N.current;j&&(T.current?
(T.current=!1,zb(n,j),G()):B.current!=null?(j.scrollTop=j.scrollHeight-B.current,B.current=null):M.current?j.scrollTop=j.scrollHeight:E(!0))},[g,t?.queued,S]);let D=F(null),G=o(()=>{D.current=jb(N.current)},
"noteReading");O(()=>{let j=N.current,X=j?.firstElementChild;if(!X||typeof ResizeObserver!="function")return;let te=new ResizeObserver(()=>{let he=D.current;B.current==null&&(M.current?j.scrollTop=j.scrollHeight:
he?.node.isConnected&&(j.scrollTop+=he.node.getBoundingClientRect().top-j.getBoundingClientRect().top-he.offset,M.current=!!he.closing&&lx(j),E(Oe=>Oe&&!M.current)))}),we=o(he=>{M.current=!1,D.current=
{...he.detail,node:he.target,offset:he.target.getBoundingClientRect().top-j.getBoundingClientRect().top}},"hold");return te.observe(X),j.addEventListener(vl,we),()=>{te.disconnect(),j.removeEventListener(
vl,we)}},[n]);let z=o(()=>{let j=N.current;j&&(M.current=lx(j),G(),Ub(n,j,M.current),M.current&&R&&E(!1))},"onScroll"),W=o(()=>{let j=N.current;M.current=!0,E(!1),j?.scrollTo?.({behavior:"smooth",top:j.
scrollHeight})},"jump"),[H,$]=C(null);O(()=>{if(!u)return;let j=b.findIndex(te=>te.key===u.key);if(j===-1)return;if(j<b.length-S){_(b.length-j);return}let X=N.current?.querySelector?.(`[data-turn="${u.
key}"]`);X&&(h(null),M.current=!1,X.scrollIntoView?.({block:"start"}),G(),$({node:X}))},[u,S,b,h]),O(()=>{if(!H)return;let{node:j}=H;j.setAttribute("data-flash","true");let X=setTimeout(()=>j.removeAttribute(
"data-flash"),1600);return()=>{clearTimeout(X),j.removeAttribute("data-flash")}},[H]);let oe=Fe(es),V=Ke((j,X,te)=>oe({assets:j,index:X,opener:te}),[oe]),Q=le(()=>{for(let j=b.length-1;j>=0;j-=1)if(Jh(
b[j]))return j;return-1},[b]),ne=Math.max(0,b.length-S),ie=b.length-1,re=le(()=>{let j=[],X=null;return b.forEach((te,we)=>{j[we]=X,te.user?.model&&(X={model:te.user.model,effort:te.user.effort??""})}),
j},[b]),Ee=ll(t);return a(ai.Provider,{value:Ee,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:z,ref:N,children:m("div",{className:"cs-b-col",children:[ne>0?
a("div",{className:"cs-b-earlier",children:a(U,{onClick:o(()=>{let j=N.current;B.current=j?j.scrollHeight-j.scrollTop:null,_(X=>X+cs)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(ne,
cs)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ne).map((j,X)=>{let te=ne+X;return a(ax,{build:x.get(te)??null,chatBusy:P,ctx:e,game:te===Q?r:null,isLast:te===ie,helpers:w.get(j.key)??
null,pickedHelper:w.get(j.key)?.helpers.includes(A)?A:null,latestBuild:te===Q,live:P&&te===ie,turnStartedAt:P&&te===ie?t?.turnStartedAt??null:null,previousModel:re[te]??null,onClosePlayer:l,onFrame:c,
onOpenAsset:V,onPlay:i,onSend:d,playerOpen:te===Q&&s,root:v,stored:n,turn:j},j.key)}),...Md(t).map((j,X)=>m("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.
length?"Waiting · sent when you continue":`Queued · ${fe} reads this when it finishes`}),a("span",{children:j.text})]},`q${X}`)),t?.lost?.length&&!P?a(GS,{chat:t,stored:n},"lost"):null,Q===-1&&(s||An(
r))&&b.length&&!P?a("div",{className:"cs-b-her",children:s?a(as,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(ao,{game:r,onPlay:i,state:"ready"})}):null,f.tail]})}),
R?m("button",{className:"cs-b-jump",onClick:W,type:"button",children:[a(L,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(cx,"Transcript");function GS({chat:e,stored:t}){let n=Md(e).length,r=xa();
return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(L,{name:"debug-pause",size:14}),a("b",{children:`${fe} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${fe} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${fe} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(U,{disabled:!!(e.resuming||r),onClick:o(
()=>{ih(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(GS,"LostTurnCard");function dx({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=Fe(Cr),d=Z(t),p=Ke(A=>t.set(A?l:null),[t,l]),{openFor:u,since:h,capture:f}=Z(e),g=Z(h),b=Z(Ro),y=b[l],x=y?.fromHistory?y:null;O(()=>{
f()},[f,x]),O(()=>{if(!l||s?.busy||s?.opening)return;let A=e.get(),v=y&&y.seq>(A.seen[l]?.seq??0),N=A.startedChat&&[y?.sessionId,y?.conversationId].some(R=>R===A.startedChat||qt.get(R)===A.startedChat),
M=Number.isFinite(y?.t)?typeof g=="number"&&y.t>g:!x&&g!==void 0;A.since===h&&v&&(N||M)&&e.set({...A,openFor:l,seen:b})},[e,l,b,y,x,h,g,s?.busy,s?.opening]);let k=g!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(k&&w&&l&&u===l&&An(r,d===l)),onBound:o(A=>Sb(c,l,A),"onBound"),onFrame:p,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:Ro.get()})),"onClosePlayer")}}o(dx,"useInlinePlayer");function px(e,t,n){let[r]=C(()=>t!==null?t:$e(e,"buildSelected","new")||"new"),s=t??r;return O(()=>{if(t===null){n(s);return}Se(e,"buildSelected",t)},[e,n,s,t]),s}o(px,"useBuildSelection");function ux({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let f=Z(Ce),g=Z(hr),[b,y]=C({bound:{},
released:{}}),x=px(n,u,c),k=le(()=>r.map(ee=>{let me=ee.session&&b.released[ee.id]!==ee.session.storedId?ee.session:null,Pe=b.bound[ee.id],ge=me?.storedId,se=(!ge||ge===Pe?.replaces?Pe?.stored:null)??
ge??null;return{...ee,session:me,title:ee.displayTitle||ee.title,buildSession:se}}),[r,b.bound,b.released]),w=le(()=>[...Array.isArray(d)?d:[],...i.filter(ee=>!(d??[]).some(me=>me.storedId===ee.storedId))].
filter(ee=>!k.some(me=>me.buildSession===ee.storedId)),[d,i,k]),K=x.startsWith("pending:")?x.slice(8):null,A=K?k.find(ee=>ee.buildSession===K):null;O(()=>{A&&c(A.id)},[A?.id]),O(()=>{w.some(ee=>f[ee.storedId]?.
busy===!1)&&l()},[w.map(ee=>f[ee.storedId]?.busy).join(",")]);let v=A??k.find(ee=>ee.id===x)??null,N=w.find(ee=>ee.storedId===K)??null,M=x!=="new"&&!v&&!N,R=s&&M&&!K&&h.includes(x),E=s&&M&&(K?!f[K]?.busy:
!R),S=M&&(!s||!K),_=o(ee=>{e&&p.choose(ee===x?null:()=>c(ee))},"select");O(()=>{E&&_("new")},[E,x]),O(()=>(Ca.set(v?.id??null),()=>Ca.set(null)),[v?.id]);let T=!!(v?.session&&v.session.thisProfile===!1),
P=T?null:v?.buildSession??N?.storedId??null,B=P?f[P]:null,[D,G]=C({}),z=v&&P&&D[v.id]===P?P:null,W=!!(v&&!T&&(!P||z));O(()=>{G(ee=>{let me=Object.entries(ee).filter(([Pe,ge])=>k.some(se=>se.id===Pe&&se.
buildSession===ge));return me.length===Object.keys(ee).length?ee:Object.fromEntries(me)})},[k]);let[H,$,oe]=qd(n,x==="new"||W),V=g.has(v?.id),Q=!!(B?.opening||P&&!W&&!B?.runtime&&!B?.failure&&!B?.missing&&
!B?.deleted);O(()=>{P&&B?.runtime&&eh(P,B.runtime)},[P]),O(()=>{!P||B?.runtime||B?.opening||B?.failure||B?.deleted||(v?.session?.storedId===P&&v.session.exists===!1?Be(P,ee=>ee.missing?ee:{...ee,missing:!0}):
Ga(P,v?.id))},[P,B?.runtime]),O(()=>{P&&B&&!B.busy&&(B.lastCompleteAt??0)>(B.seenAt??0)&&Be(P,ee=>({...ee,seenAt:Date.now()}))},[P,B?.lastCompleteAt,B?.busy]);let ne=dx(p,v,B,!S&&!T),ie=o(()=>St()?(I.
notify({kind:"warning",message:Jt}),!0):!1,"refuseWhileUpdating"),re=o(async({idea:ee,name:me,plan:Pe})=>{if(ie())return!1;let ge=null;try{ge=await Pd(me.trim()||"New game",H);let se=await vn({action:"\
start",stored:ge,name:me.trim()||null,plan:Pe}),Ve=await rd(ge,se?.pending?.createdAt);if(!await Xr(ge,ee.trim(),ee.trim(),[],{mustLand:!0}))return vn({action:"cancel",stored:ge}).catch(()=>{}),St()||
I.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let De={storedId:ge,name:me.trim()||null,createdAt:Date.now()/1e3};return t(je=>[...je,De]),
p.accept(Ve,()=>c(`pending:${ge}`)),l(),!0}catch(se){return I.notify({kind:"error",message:`Could not start the conversation: ${ce(se).message}`}),ge&&vn({action:"cancel",stored:ge}).catch(()=>{}),!1}},
"startGame"),Ee=o(async ee=>{try{await vn({action:"cancel",stored:ee.storedId})}catch(me){I.notify({kind:"error",message:`Could not discard it: ${ce(me).message}`});return}t(me=>me.filter(Pe=>Pe.storedId!==
ee.storedId)),_("new"),l()},"discard"),j=W?null:P,X=j?B:null,te=X?.unsettled?null:X?.items??null,we=b.bound[v?.id],he=we&&we.stored===P?we.replaces??v.id:P??v?.id??"",Oe=F(null);(!X?.busy||Oe.current===
null)&&(Oe.current=te);let We=le(()=>rl(Hn(Oe.current??[])),[Oe.current]),ye=o(async(ee,me=[],Pe=ee,ge)=>{if(ie())return!1;let se=p.state.get().capture();if(!W)return se&&await se,P?Xr(P,ee,Pe,me,ge):
!1;let{id:Ve,title:De}=v;if(hr.get().has(Ve))return!1;hr.set(new Set([...hr.get(),Ve]));try{let je=await Pd(De,H);return ie()?!1:(await Promise.all([vn({action:"bind",game:Ve,stored:je,...z?{replace:z}:
{}}),se]),ne.onBound(je),ge?.onBound?.(P??Ve,je),y(Rt=>({...Rt,bound:{...Rt.bound,[Ve]:{stored:je,replaces:P}}})),l(),await Xr(je,ee,Pe,me,ge))}catch(je){return I.notify({kind:"error",message:`Could n\
ot start the conversation: ${ce(je).message}`}),!1}finally{hr.set(new Set([...hr.get()].filter(je=>je!==Ve)))}},"send"),Re=o(()=>{v&&P&&B?.missing&&!hr.get().has(v.id)&&G(ee=>({...ee,[v.id]:P}))},"sta\
rtOver"),de=o(async ee=>{let me=ee?.buildSession;if(me){try{await vn({action:"unbind",game:ee.id,stored:me})}catch(Pe){I.notify({kind:"error",message:`Could not stop editing ${ee.title}: ${ce(Pe).message}`});
return}Qe("session.set_hidden",{session_id:me,hidden:!1}).catch(Pe=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ce(Pe).message)),y(Pe=>{let ge={...Pe.bound};return delete ge[ee.
id],{...Pe,bound:ge,released:{...Pe.released,[ee.id]:me}}}),x===ee.id&&_("new"),l()}},"stopEditing"),Ae=F({key:"",value:{}}),Ye=le(()=>{let ee={};for(let[Pe,ge]of Object.entries(f))ee[Pe]={busy:!!ge?.
busy,waiting:!!ge?.items?.some(se=>(se.kind==="clarify"||se.kind==="approval")&&!se.answered),unread:Pe!==P&&(ge?.lastCompleteAt??0)>(ge?.seenAt??0)};let me=JSON.stringify(ee);return me!==Ae.current.key&&
(Ae.current={key:me,value:ee}),Ae.current.value},[f,P]),Ze=v?.title??N?.name??(S?"Build":"New game"),Te=le(()=>gh(k,w,Ye,x),[k,w,Ye,x]),Le=le(()=>k.filter(ee=>!ee.buildSession&&ee.id!==x),[k,x]);return O(
()=>{if(!e)return;let ee=o(me=>{if(!(me.ctrlKey||me.metaKey)||me.altKey||me.shiftKey||!/^[1-9]$/.test(me.key))return;let Pe=Te[Number(me.key)-1];Pe&&(me.preventDefault(),_(Pe.key))},"onKey");return window.
addEventListener("keydown",ee),()=>window.removeEventListener("keydown",ee)},[Te,e]),{builds:We,composerKey:he,discard:Ee,draftOptions:oe,draftPick:H,elsewhere:T,entries:Te,fresh:W,game:v,inlinePlayer:ne,
library:Le,opening:Q,pendingItem:N,refuseWhileUpdating:ie,select:_,selected:x,send:ye,setDraftPick:$,shownChat:X,shownStored:j,startGame:re,startingGame:V,startOver:Re,stopEditing:de,stored:P,title:Ze,
unreadable:R,waitingForSelection:S}}o(ux,"useBuildConversation");function fx(e,t){let n=Fe(Ut),[r,s]=C(null);return O(()=>{if(!e){s(null);return}let i=!0;return Ge(zu,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(fx,"useAssetInfo");function mx(e,t){let n=Fe(Ut),r=xd(),[s,i]=C({}),l=e.join(`
`);return O(()=>{let c=!0;i({});let d=e.map(p=>bd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(f=>({...f,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(mx,"useImages");function hx({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=mx(s,`scene:${r}`),l=F(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ae(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let f of e.actors??[]){let g=i[f.sprite];if(!g)continue;let b=(Number(f.x)||0)*8-jd(f.canvasWidth),y=((Number(f.y)||0)+
1)*8-f.canvasHeight;Wn(u,br(g,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:b*t,scale:t,top:y*t,width:f.canvasWidth}),n&&f.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,y*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(hx,"SceneCanvas");function gx({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(gx,"CoverInGame");function bx({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}o(bx,"HintBar");function hp({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=C(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(hp,"NoteBar");function kl({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=F(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return ae(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let f=br(e,i);l&&(h.globalAlpha=.28,Wn(h,f,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),Wn(h,
f,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(kl,"SpriteFrameCanvas");function gp(){let e=F(null),[t,n]=C(typeof IntersectionObserver!="function");return O(()=>{let r=e.current;if(!r||typeof IntersectionObserver!="function")return;let s=new IntersectionObserver(([i])=>n(
i.isIntersecting),{root:r.parentElement,rootMargin:"120px"});return s.observe(r),()=>s.disconnect()},[]),[e,t]}o(gp,"useInList");function FS({piece:e}){let{asset:t}=zt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??ut(e.path)})}o(FS,"PieceName");function bp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(za,{asset:e}):null})}o(bp,"PieceThumb");function LS({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=gp();return O(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(L,{name:r?"chevron-down":"chevron-right",size:12}):null,a(bp,{near:l||
t,piece:e}),l||t?a(FS,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??ut(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(LS,"P\
ieceRow");function jS({sprite:e,state:t,position:n}){let r=pl(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(kl,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(jS,"StateRow");function xx({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
LS,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,h)=>a(jS,{position:h,sprite:r,state:u},`${c.key}:${h}`)):[]]})])})}o(xx,"PieceList");var tn={width:160,height:144};function yx({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=F(null),{asset:d}=zt(e.path,e.version),p=ei(d?.dataUrl,d),{canvasWidth:u,canvasHeight:h}=t;
return ae(()=>{let f=c.current,g=f?.getContext?.("2d");if(g&&(f.width=tn.width*l,f.height=tn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,f.width,f.height),p&&g.drawImage(p,0,0,tn.width,tn.height,
0,0,tn.width*l,tn.height*l),n&&i)){let b=Math.floor((tn.width-u)/2),y=Math.floor((tn.height-h)/2);Wn(g,br(n,r),i,{flip:s?.flip,height:h,left:b*l,scale:l,top:y*l,width:u})}},[p,n,i,s,l,r?.join(","),u,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(yx,"OnBackground");function US({background:e,on:t,onPick:n}){let[r,s]=gp();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(bp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(US,"BackgroundChoice");function wx({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(US,{background:r,on:r===t,onPick:n},r.key))]})}o(wx,"BackgroundStrip");var zS=[["½×",.5],["1×",1],["2×",2]];function WS({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(WS,"Scrubber");function vx({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(L,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(L,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(L,{name:"debug-step-over",size:14})}),a(WS,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:zS.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(vx,"PlaybackBar");var qS={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Ax(e,t){let n=F(e);n.current=e,O(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=qS[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(Ax,"usePopupKeys");var kx=[1,2,3,4,6,8,12,16],mi=o(e=>kx.find(t=>t>e)??16,"zoomIn"),hi=o(e=>[...kx].reverse().find(t=>t<e)??1,"zoomOut");function Sx(e){let[t,n]=C({width:0,height:0});return ae(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),yt(s,r)},[]),t}o(Sx,"useBoxSize");function Ex(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(Ex,"fitScale");function Kx({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Sh,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(Kx,"ImageStage");function $S({scale:e,setZoom:t}){return m("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(hi(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(mi(e)),"onClick"),type:"button",children:"+"})]})}o($S,"ZoomControl");function Nx({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=F(null);return O(
()=>{let u=l.current;if(!u||!d)return;let h=o(f=>{f.preventDefault(),i(f.deltaY<0?mi(s):hi(s))},"onWheel");return u.addEventListener("wheel",h,{passive:!1}),()=>u.removeEventListener("wheel",h)},[d,s]),
m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let h=l.current;u.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let h=l.current;p.current&&h&&(h.scrollLeft=p.current.left-
(u.clientX-p.current.x),h.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(L,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(L,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a($S,{scale:s,setZoom:i}):null,c?m("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${fe} is working on it`})]}):null]})}o(Nx,"StageViewport");function Cx(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(Cx,"isCurr\
ent");var En="On a background";function Sl({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(Sl,"Segment");function Bx({assets:e,index:t,opener:n,chat:r,game:s,notes:i,onNotes:l,onSend:c,onClose:d}){let p=Vo(s?.id,s?.
sourceDigest),u=r?.lastAssetChange,[h,f]=C(()=>({last:u,paths:new Set}));u&&h.last!==u&&f({last:u,paths:new Set(h.paths).add(u.path)});let g=le(()=>Ng(e,e[t],p,h.paths),[e,t,p,h.paths]),b=g.flatMap(([
,be])=>be),[y,x]=C(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version})),k=b.find(be=>be.key===y.key)??b.find(be=>be.path===y.path)??null,w=y.path,{state:K,asset:A}=zt(w,h.paths.has(w)?
null:y.version),v=ei(A?.dataUrl,A),N=r?.lastCompleteAt??0,M=fx(w,N),R=M?.kind??(A?.sprite?"sprite":A?.kind)??"image",E=R==="sprite"?M?.sprite??null:null,S=le(()=>Cg(Ah(E)),[E]),_=M?.scenes??[],T=b.filter(
be=>be.kind==="background"),P=R==="sprite"?["Alone",...E&&T.length?[En]:[],..._.length?["In game"]:[]]:R==="cover"?["Image","In game"]:R==="background"?["Image",..._.length?["In game"]:[]]:[],[B,D]=C(
null),G=P.includes(B)?B:P[0]??"Image",[z,W]=C(null),[H,$]=C(null),[oe,V]=C(0),[Q,ne]=C(!0),[ie,re]=C(1),[Ee,j]=C("fit"),[X,te]=C(null),[we,he]=C(0),Oe=F(null),We=F(null),ye=F(null),Re=Sx(ye),de=S[z]??
S[Rg(S)]??null,Ae=Bg(de),Ye=Ae.includes(H)?H:Ae[0]??"",Ze=pl(de,Ye),Te=Ze?.frames??[],Le=Te.length?oe%Te.length:0,ee=(G==="Alone"||G===En)&&Te.length>1,me=G==="Alone"&&Te.length>1,Pe=M?.palette?.colors??
null,ge=T.find(be=>be.key===X)??T[0]??null,se=_[we]??_[0]??null,Ve=r?.assetChange?.path===w,De=!!l,Rt=Cx(A,M)&&(De||!!(c&&Id(r))),Je=k?.name??A?.name??ut(w),Ft=E?.name||Je,Rn=R==="sprite"?[Ft,S.length>
1?de?.name:""].filter(Boolean).join(" "):Je;O(()=>{D(null),j("fit"),V(0),W(null),he(0),ne(!0)},[w,y.version]),O(()=>V(0),[z,Ye]),O(()=>{if(!ee||!Q)return;let be=setInterval(()=>V(Ns=>(Ns+1)%Te.length),
Ua(E?.animSpeed)/ie);return()=>clearInterval(be)},[ee,Q,Te.length,E?.animSpeed,ie]),ae(()=>{let be=n??document.activeElement,Ns=Oe.current;return Ns?.focus({preventScroll:!0}),()=>{let Cs=document.activeElement;
be?.isConnected&&(Ns?.contains(Cs)||Cs===document.body)&&be.focus({preventScroll:!0})}},[n]);let dn=[v?.naturalWidth??0,v?.naturalHeight??0,48];G===En?dn=[tn.width,tn.height,48]:G==="In game"&&se?dn=[
(Number(se.width)||20)*8,(Number(se.height)||18)*8,48]:Ze&&(dn=[E.canvasWidth,E.canvasHeight,140]);let $t=Ee==="fit"?Ex(Re,...dn):Ee,Ne=G!=="In game"||R!=="cover",rt=o(be=>{D(be),j("fit")},"showView"),
Es=o(be=>x({key:be.key,path:be.path,version:be.version}),"pick"),Mn=o(be=>Es(b[(b.indexOf(k)+be+b.length)%b.length]),"stepPiece"),Ru=o(be=>{ne(!1),V((Le+be+Te.length)%Te.length)},"stepFrame"),Ks=b.length>
1&&k;Ax({background:P.includes(En)?()=>rt(G===En?"Alone":En):null,close:d,note:Rt?()=>We.current?.focus():null,piece:Ks?Mn:null,play:ee?()=>ne(be=>!be):null,side:me?Ru:Ks?Mn:null,zoom:Ne?be=>j(be>0?mi(
$t):hi($t)):null},We);let sr;K==="loading"||!v&&K!=="none"?sr=a("span",{className:"cs-b-th lg loading"}):v?G===En?sr=a(yx,{animation:Ze,background:ge,colors:Pe,image:v,scale:$t,sprite:E,tiles:Te[Le]}):
G==="In game"&&R==="cover"?sr=a(gx,{game:s,image:v}):G==="In game"&&se?sr=a(hx,{highlight:E?.id??null,refresh:N,scale:$t,scene:se}):Ze?sr=a(kl,{colors:Pe,flip:Ze.flip,image:v,scale:$t,sprite:E,tiles:Te[Le]}):
sr=a(Kx,{image:v,scale:$t}):sr=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Wi=null;G==="In game"&&R!=="cover"&&_.length>1?Wi=a(Sl,{labels:_.map(be=>be.name),onPick:he,
value:_.indexOf(se)}):G!=="In game"&&Ae.length>1&&(Wi=a(Sl,{labels:Ae,onPick:o(be=>$(Ae[be]),"onPick"),value:Ae.indexOf(Ye)}));let Mu=G!=="In game"&&S.length>1?a(Sl,{className:"cs-v-states",labels:S.map(
be=>be.name||Ft),onPick:W,value:S.indexOf(de)}):null,k1=o(be=>{let{[w]:Ns,...Cs}=i;return l(be?{...Cs,[w]:{name:Je,text:be}}:Cs),!1},"saveNote");return a("div",{className:"cs-b-dim",onClick:d,children:m(
"div",{"aria-label":Rn,"aria-modal":"true",className:"cs-v",onClick:o(be=>be.stopPropagation(),"onClick"),ref:Oe,role:"dialog",tabIndex:-1,children:[m("div",{className:"cs-v-top",children:[a("span",{className:"\
cs-v-crumb",children:R==="sprite"?`Sprites / ${Ft}`:Mg(R)??Wa[R]??"Image"}),a("h2",{className:"cs-v-name",title:w,children:Rn}),a("span",{className:"cs-grow"}),a("button",{"aria-label":"Close",className:"\
cs-b-x",onClick:d,type:"button",children:a(L,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(xx,{notes:i,onPick:Es,sections:g,selected:k,sprite:E&&S.length?{colors:Pe,direction:Ye,
image:v,info:E,onState:W,stateIndex:S.indexOf(de),states:S}:null}),m("div",{className:"cs-v-main",children:[P.length>1||Wi||Mu?m("div",{className:"cs-v-views",children:[P.length>1?a(Sl,{labels:P,onPick:o(
be=>rt(P[be]),"onPick"),value:P.indexOf(G)}):null,Mu,a("span",{className:"cs-grow"}),Wi]}):null,a(Nx,{dark:G===En,frameTag:me?`Frame ${Le+1} / ${Te.length}`:null,onStep:Ks?Mn:null,scale:$t,setZoom:j,stageRef:ye,
working:Ve,zoomable:Ne,children:sr}),G===En?a(wx,{backgrounds:T,onPick:o(be=>te(be.key),"onPick"),picked:ge}):null,me?a(vx,{frame:Le,frames:Te.length,onFrame:o(be=>{ne(!1),V(be)},"onFrame"),onPlaying:ne,
onSpeed:re,onStep:Ru,playing:Q,speed:ie}):null,De?a(hp,{action:"Save note",disabled:!Rt,initial:i[w]?.text??"",inputRef:We,onSubmit:k1,placeholder:"Note on this piece"},w):a(hp,{action:"Send",disabled:!Rt,
inputRef:We,onSubmit:o(be=>!!be&&c(be,be,[{path:w,name:A?.name??ut(w)}]),"onSubmit"),placeholder:"Ask for a change"},w),a(bx,{hints:[Ks?["↑ ↓","Pieces"]:null,me?["← →","Frames"]:Ks?["← →",
"Pieces"]:null,ee?["Space","Play"]:null,Ne?["+ −","Zoom"]:null,P.includes(En)?["B","Background"]:null,Rt?["N",De?"Note":"Change"]:null,["Esc","Close"]].filter(Boolean)})]})]})]})})}o(Bx,"AssetPopup");function Rx({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:f=!1,backendReady:g=!0,
updating:b=!1}){let y=Z(Go),[x,k]=cg(e),[w,K]=C(null),[A,v]=C(null),N=ux({backendReady:g,changePending:l,ctx:e,games:t,loaded:c,localPending:i,onLibraryChanged:u,onSelect:r,pendingGames:s,playerVisit:h,
selection:n,unavailable:p}),{builds:M,composerKey:R,discard:E,draftOptions:S,draftPick:_,elsewhere:T,entries:P,fresh:B,game:D,inlinePlayer:{onClosePlayer:G,onFrame:z,onPlay:W,playerOpen:H},library:$,opening:oe,
pendingItem:V,refuseWhileUpdating:Q,select:ne,selected:ie,send:re,setDraftPick:Ee,shownChat:j,shownStored:X,startGame:te,startingGame:we,startOver:he,stopEditing:Oe,stored:We,title:ye,unreadable:Re,waitingForSelection:de}=N,
[Ae,Ye]=C(null);O(()=>Ye(null),[X,D?.id]);let Ze=o((Je,Ft,Rn,dn)=>re(Je,Rn??[],Ft??Je,dn),"sendFromTurn"),Te=a(bh,{entries:P,library:$,onRequestSeen:o(()=>v(null),"onRequestSeen"),request:A,onDiscard:o(
Je=>E(Je),"onDiscard"),onOpenChat:yn,onSelect:ne,onStop:Oe,selected:ie,title:ye}),Le=Xg({chat:j,ctx:e,game:D,hardwareOn:f,onLibraryChanged:u,onPlay:W,pending:V,playing:H,send:o(Je=>re(Je),"send")}),ee=ie===
"new"?a("header",{className:"cs-b-head",children:Te}):m("header",{className:"cs-b-head",children:[Te,Le?Le.track:a(dh,{builds:M,chat:j,game:D}),Le?null:a("span",{className:"cs-grow"}),D&&!T?a(ph,{builds:M,
busy:!!(j?.busy||j?.opening||j?.missing||j?.failure||we||b),game:D,stored:X,onRestore:o((Je,Ft,Rn)=>!Q()&&lh(D.id,Je,Ft,Rn,(dn,$t)=>re(dn,[],$t,{mustLand:!0}),u),"onRestore"),onShow:o(Je=>K({key:Je,stored:X}),
"onShow")},D.id):null,V&&!j?.busy?a(U,{onClick:o(()=>{E(V)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),me=j?.runtime&&j.busy?j.items?.find(Je=>(Je.kind==="clarify"||Je.kind==="a\
pproval")&&!Je.answered):null,Pe=a("div",{className:"cs-b-hello",children:m("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:oe?"Opening the conversation…":`Tell ${fe} what t\
o make or change in ${ye}.`}),oe?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),ge=d||(Re?"Could not read the selected game.":null),se=ge?a("p",{className:"\
cs-error cs-b-library-error",role:"alert",children:ge},"library-error"):null,Ve;de?Ve=ge?null:a("div",{className:"cs-b-empty",children:a(Ue,{quiet:!0,children:"Reading your games…"})}):T?Ve=a("div",
{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${D.session.profileName?`“${D.session.profileName}”`:"other"} Hermes profile. Switch to \
that profile to keep working on it here.`})}):j?.missing?Ve=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game i\
tself is fine."}),D?a(U,{disabled:we,onClick:he,size:"sm",children:"Start a new conversation"}):null]}):j?.failure?Ve=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Co\
uld not open this conversation: ${j.failure}`}),a(U,{onClick:o(()=>{Ys(X)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!j?.items?.length||j.unsettled)&&!j?.busy?Ve=a("div",{className:"\
cs-b-tx",children:m("div",{className:"cs-b-col",children:[Pe,(H||An(D))&&!oe?a("div",{className:"cs-b-her",children:H?a(as,{ctx:e,game:D,onSend:Ze,note:null,onClose:G,onFrame:z,stored:X},`player:${D.id}`):
a(ao,{game:D,onPlay:W,state:"ready"})}):null]})}):Ve=a(cx,{chat:j,ctx:e,empty:Pe,game:D,onClosePlayer:G,onFrame:z,onPlay:W,onSend:Ze,focusTurn:w?.stored===X?w:null,onFocusHandled:K,playerOpen:H,stored:X},
X??"none");let De=!de&&a(Ch,{busy:!!j?.busy,game:D,fresh:B,disabled:!!(!g||b||we||T||j?.opening||j?.missing||j?.failure||!B&&!j?.runtime),onSend:re,onStop:o(()=>{Td(X)},"onStop"),picker:T||j?.missing?
null:B?a(Hd,{ctx:e,disabled:we||b,onPick:Ee,options:S,pick:_}):X?a(Lh,{chat:j,ctx:e,disabled:!j?.runtime,stored:X}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":we?"Star\
ting the conversation…":j?.busy?`Reply to ${fe}…`:Le?.placeholder??`Tell ${fe} what to change in ${ye}…`,status:j?a(Lb,{chat:{...j,stored:X},onStop:o(()=>{Td(X)},"onStop")}):null,ask:me&&X?a(Fb,
{item:me,stored:X},me.requestId??"prompt"):Le?.ask??null,review:Le?.review??null,stored:X,draftKey:We??D?.id??null},`composer:${R}`),je=ie==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[
a(To,{id:"platformer"},"level"),ee,se,a(Kg,{onStart:te,updating:b,picker:a(Hd,{ctx:e,onPick:Ee,options:S,pick:_,up:!1})},"new"),a(yh,{entries:P,onAll:o(Je=>v(Ft=>({view:Je,seq:(Ft?.seq??0)+1})),"onAll"),
onSelect:ne,others:$},"shelf")]}):m("div",{className:"cs-b-chat",children:[ee,se,m("div",{className:"cs-b-body",children:[...Le?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-plan-\
main",children:[a(Ar.Provider,{value:Le.view,children:Ve},"body"),De]},"main"),Le.sheet]},"plan")]:[Ve,De],Ae?a(Bx,{...Ae,chat:j,game:D,notes:Le?.notes,onClose:o(()=>Ye(null),"onClose"),onNotes:Le?.onNotes,
onSend:X?(...Je)=>ah(X,...Je):null},"popup"):null]})]}),Rt=ie!=="new"&&j&&y?.stored===X?a(gg,{chat:j,onWidth:k,picked:y,stored:X,width:x},`helper:${X}:${y.key}`):null;return a(Ut.Provider,{value:Gb(D,
j?.items??[]),children:a(es.Provider,{value:Ye,children:m("div",{className:"cs-b","data-helper":Rt?"true":void 0,style:Rt?dg(x):void 0,children:[je,Rt]})})})}o(Rx,"BuildPage");async function HS(e){if(St())throw new Error(Jt);let{data:t}=await Ot(Zi,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(HS,"createStudioProf\
ile");var xp=null;function yp(e){return xp??=HS(e).finally(()=>{xp=null}),xp}o(yp,"createStudioProfileOnce");var Kl=[q,"install"],gi="installStartPending",Mx="start_admitted",YS=6e4,QS=new Set(["idle","running","done","failed","cancelled","interrupted"]),rn="The install status could not be confirmed.",VS="Th\
e game tools are being installed.";function ds(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&QS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(ds,"confirmedInstall");function nn(e){return e.storage.get(gi,null)}o(nn,"pendingStart");function Tx(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Tx,"validAdmission");function Mr(e,t){return Tx(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Mr,"sameAdmission");function wp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(wp,"installBusy");async function Px(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ot(_n,s,3e4);if(ds(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ce(s);n={error:i,unsupported:l}}let r=e.getQueryData(Kl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||rn}}o(Px,"fetchInstall");function El(e,t){return e&&t?.ok===!0&&Mr(e.admission,t.expired_admission)}o(El,"expired");function vp({ctx:e,
enabled:t,polling:n}){let r=_e(),s=F(!1),[i,l]=C(null),c=nn(e),d=xe({queryKey:Kl,queryFn:o(()=>Px(r,nn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let K=w?.state?w.state.data:w;return nn(e)||K?.ok===
!1||wp(K)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&ds(d.data),u=wp(d.data),h=c&&!El(c,d.data),f=i===!0||!!h&&Mr(i,c.admission),g=d.isError?ce(d.error).message:d.data?.error,b=h&&(c.error||
rn)||!p&&(g||d.data&&rn)||null,y=!h&&!u&&p;return O(()=>{El(c,d.data)&&Mr(c.admission,nn(e)?.admission)&&e.storage.set(gi,null)},[e,c,d.data]),{...d,busy:u,canStart:y,start:o(async()=>{if(!t||!y||s.current||
nn(e)||St())return null;s.current=!0,l(!0);let w=null;try{let{data:K}=await Ot(_n,{action:"prepare_start"},3e4);if(K?.ok!==!0||!Tx(K.admission))return{ok:!1,error:K?.error||rn};if(nn(e)||St())return null;
if(e.storage.set(gi,{admission:K.admission}),!Mr(K.admission,nn(e)?.admission))return{ok:!1,error:rn};w=K.admission}catch(K){return{ok:!1,error:ce(K).message||rn}}finally{s.current=!1,l(w)}try{let K;try{
K=(await Ot(_n,{action:Mx,admission:w},YS)).data}catch(N){K={error:ce(N).message}}let A=Mr(w,K?.admission)&&ds(K,!0),v=K?.ok===!1&&(Mr(w,K.admission)&&typeof K.code=="string"&&!!K.code&&K.code!=="UNAV\
AILABLE"||K.error===`Unknown action '${Mx}'.`);if(!Mr(w,nn(e)?.admission))return null;if(A){if(await r.cancelQueries({queryKey:Kl}),!Mr(w,nn(e)?.admission))return null;r.setQueryData(Kl,K)}if(A||v)e.storage.
set(gi,null);else{let N=K?.error||rn;e.storage.set(gi,{admission:w,error:N}),K={...K,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),K}finally{l(K=>K===w?null:K)}},"start"),starting:f,unavailable:b,
confirmIdle:o(async()=>{let w=nn(e),K=await Px(r,w),A=nn(e);return s.current||wp(K)?VS:w&&!El(w,K)||A&&!El(A,K)?A?.error||w?.error||rn:ds(K)?null:K.error},"confirmIdle"),updateBlock:b||(p?null:rn)}}o(
vp,"useInstall");function JS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(JS,"nodeState");var _x=["firmware","devmode","devicecli","hardware"],XS=["profile","toolchain",..._x],ZS={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},ps={firmware:"firmwareD\
one",devmode:"devmodeDone"};function bi(e){let[t,n]=C(()=>({...$e(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Se(e,"setup",l),l}),"update")]}o(bi,"useSetupMemory");function eE(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(eE,
"toolchainState");function xi({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?JS(s.node).ok?eE(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return XS.map(c=>({id:c,title:ZS[c],hardware:_x.includes(c),manual:c in ps,state:l[c],
complete:l[c]==="done"}))}o(xi,"computeSteps");var us={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var tE=66e4;function nE(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(nE,"needsClaude");function rE(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(rE,"signInError");function Ap({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=C([]),l=F(null);ae(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await pt(Rf,{},tE);if(u?.claude_login?.signed_in!==!0)throw new Error(rE(u));let h=l.current;if(h?.scope!==p)return;I.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&I.notify({kind:"error",message:Xe(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(Ap,"useClaudeSignIn");
function oE(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${us[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${us[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>I.navigate(Eo),"onClick"),children:"Repair"}}}o(oE,"ban\
nerParts");function kp({step:e,profile:t,signIn:n}){let{text:r,button:s}=oE(e,nE(e,t),n);return m("div",{className:"cs-repair",role:"status",children:[a(L,{name:"warning",size:14}),a("span",{children:r}),
a(U,{...s,size:"sm",variant:"outline"})]})}o(kp,"RepairBanner");var Ix=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Ox=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Nl=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Pr="update",on="updatePending",sE=3e5;function Qt(e,t,n,r){return e.route?I.requestProfile(
e.route,t,n,r):I.request(t,n,r)}o(Qt,"requestOn");async function Sp(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=I.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return null;let s=(await I.profileRoutes().catch(()=>[])??[]).find(i=>He(i)===t);return s?{route:s,profile:t}:
null}o(Sp,"installTarget");async function Cl(e=!1){let t=Ie(),n=dt();if(n)return{route:n.route,profile:ke,owner:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await I.profileRoutes()??[]).find(i=>He(i)===ke&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Cl,"studioReloadTarget");var iE=new Set(["starting","working","waiting","streaming"]);async function sn(e){
if(!e)return[];let t=await Qt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>iE.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(sn,"busyChats");function fs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(fs,"busySentence");function Dx(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===q||n?.key===q)??null}o(Dx,"pluginRow");async function Bl(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Bl,"refreshDesktopHalf");async function aE(e){if(e.owner&&e.owner!==Ie())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof I.profileRoutes!="function")return!1;
let i=He(t)??e.profile??s.profile;if(t=(await I.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&He(c)===i),!t||s!==Ie())return!1}let n=o(s=>I.requestProfile(t,"plugins.manage",{action:"\
toggle",name:q,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(aE,"reloadStudio");async function Gx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===ke&&e.profile!==ke){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await Qt(e,Zi,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await aE(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Gx,"loadIntoStudio");async function Rl({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:f=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=o(w=>(r||p(),w),"refuse"),x;try{x=await Qt(e,"plugins.manage",{action:"update",name:q,...n},sE)}catch(w){let K=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?y({kind:"failed",error:K}):{kind:"partial",error:`Hermes's answer was lost (${K}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let k=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await Gx({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:f});if(!w.ok)return{kind:"partial",error:w.error};k=!w.reloaded||k}return l(
2),u({result:"updated",restart:k,at:Date.now()}),{kind:"updated",restart:k,pageRefreshed:await Bl()}}o(Rl,"runUpdate");async function Ml({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Gx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Bl()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(Ml,"runReload");var ms="Restart Hermes to load the updated plugin.";function lE(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(lE,"requireAnswer");function co({owner:e,route:t,revision:n}){return e===Ie()&&fn(e,t,n)}o(co,"bindingCurrent");function hs(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(hs,"repairable");async function cE(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>co(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await I.requestProfile(s,t,n,r):await I.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(cE,"readAt");async function it(e,t,n,r){
return lE(await cE(e,t,n,r))}o(it,"requestAt");async function Pl(e){return!!(await it(e,vt,{sync:!1})).restart_needed}o(Pl,"restartNeeded");async function Tl(e){let t=It.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await it(n,Tn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!ce(c).notLoaded)throw c}let i=((typeof I.profileRoutes=="function"?await I.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(He(d)===ke)-+(He(c)===ke)),l=!1;for(let c of i){if(r&&He(c)!==ke)continue;let d={owner:e,revision:t,route:c},
p;try{p=await it(d,Tn)}catch(u){if(ce(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&He(c)===ke};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>He(d)===ke),null,...i.filter(d=>He(d)!==ke)]){let d={owner:e,revision:t,route:c};try{let p=await it(d,vt,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=He(c)??p.profile?.name??e.profile,h=i.find(f=>f.connectionId===(e.connectionId??"local")&&f.targetProfile===u&&f.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!ce(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Tl,"readFirstRun");async function dE(e){let{status:t}=e.data,n=He(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(ms);let s={profile:n,route:r},i=await Ml({install:null,studio:s,busy:o(()=>sn(s),"busy"),loadedNow:o(()=>{if(!co(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await it({...e,route:r},_n,{action:"status"});return ds(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:rn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(fs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
ms)}o(dE,"activate");function Fx({binding:e,reload:t}){let[n,r]=C(!1),[s,i]=C(""),l=o(async()=>{r(!0);try{await dE(e),co(e)&&t()}catch(c){co(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>I.navigate(Ko),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(Fx,"LegacyGateway");function _l({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return m("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(_l,"ImageKeyForm");function yi({id:e,label:t}){let n=Ha(e);return n?m("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(yi,"ProviderLogo");var Kn=o(e=>e.status==="ready","readyImage"),Il=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),Lx=o(e=>e.default??e.models[0]?.id??"","defaultModel");function Ol({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=C(null),[i,l]=C(null),[c,d]=C(null),[p,u]=C(""),[h,f]=C(null),[g,b]=C({}),[y,x]=C(""),[k,w]=C(!1),[K,A]=C(0),v=F(null);O(()=>{if(!t)return;let S=!0;return s(null),l(null),f(null),
b({}),x(""),e("image_options").then(_=>{S&&(v.current=_.selected,s(_.providers),l((_.providers.find(T=>T.id===_.selected.provider&&Kn(T))??(n?_.providers.find(Kn):null))?.id??null))},_=>{S&&x(_.message)}),
()=>{S=!1}},[e,K,t]),O(()=>{if(!i)return;let S=!0;return d(null),u(""),e("image_models",{provider:i}).then(_=>{if(!S)return;let T=v.current.provider===i&&_.models.some(P=>P.id===v.current.model);d(_.models),
u(T?v.current.model:Lx(_))},_=>{S&&x(_.message)}),()=>{S=!1}},[e,i]);let N=o(async S=>{w(!0),x("");try{return await S()}catch(_){x(_.message)}finally{w(!1)}},"run"),M=o(async(S,_,T=e)=>{await T("image\
_select",{provider:S,model:_}),v.current={provider:S,model:_}},"select"),R=o((S,_=e)=>N(async()=>{let T;for(let B of S.keys)g[B]?.trim()&&(T=await _("image_key",{provider:S.id,name:B,value:g[B]}));if(!T)
return!1;s(T.providers),b({});let P=T.providers.some(B=>B.id===S.id&&Kn(B));return P&&f(null),P}),"saveKeys"),E=r?.find(S=>S.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:f,keys:g,setKeys:b,error:y,busy:k,run:N,saveKeys:R,chosen:E,others:(r??[]).filter(S=>S!==E),reload:o(()=>A(S=>S+1),"reload"),choose:o(S=>N(async()=>{await M(i,S),u(S)}),"choose"),use:o((S,_=e)=>N(
async()=>(await M(S,Lx(await _("image_models",{provider:S})),_),l(S),!0)),"use")}}o(Ol,"useImagePicker");function Dl({request:e,read:t,onDone:n,onCancel:r}){to(t);let[s,i]=C(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:f,setAdding:g,keys:b,setKeys:y,error:x,busy:k,run:w,saveKeys:K,
chosen:A,others:v,reload:N}=Ol({request:e}),M=o(S=>Kn(S)?a("button",{type:"button",disabled:k,onClick:o(()=>d(S.id),"onClick"),children:"Use"}):m("span",{children:[!!S.keys.length&&f!==S.id&&a("button",
{type:"button",disabled:k,onClick:o(()=>{y({}),g(S.id)},"onClick"),children:"Add key"}),S.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>I.navigate(Vi),"onClick"),children:"Sign in"})]}),
"actions"),R=o(S=>[m("div",{className:"cs-fr-row cs-fr-act",children:[a(yi,{id:S.id,label:S.label}),a("strong",{children:S.label}),M(S)]},S.id),f===S.id&&a(_l,{row:S,keys:b,setKeys:y,busy:k,onSave:o(async()=>{
await K(S)&&d(S.id)},"onSave")},`${S.id}-key`)],"line"),E=o((S,_)=>_.length?[a("div",{className:"cs-fr-group",children:S},S),..._.flatMap(R)]:[],"group");return m("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Kn).length} ready`})]}),!l&&!x&&a(Ue,{quiet:!0,
children:"Finding image providers…"}),A&&m("div",{className:"cs-fr-one",children:[a(yi,{id:A.id,label:A.label}),m("div",{children:[a("strong",{children:A.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:k||!p,value:u,onChange:o(S=>h(S.target.value),"onChange"),children:(p??[]).map(S=>a("option",{value:S.id,children:Il(S)},S.id))})]}),A&&!!v.length&&m("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${v.length} ${s?"⌄":"›"}`})]}),l&&(s||!A)&&a(
"div",{children:[...E("Ready",v.filter(Kn)),...E("Needs setup",v.filter(S=>!Kn(S)))]}),x&&a("p",{role:"alert",children:x}),m("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:k||!A||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),x&&a("button",{type:"button",disabled:k,onClick:N,
children:"Refresh"}),r?a("button",{type:"button",disabled:k,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:k,onClick:o(()=>{w(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o(Dl,"ImagePicker");var Ep={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},Kp=o(e=>`${Ep[e.kind]} · ${e.profile}`,"sourceLabel"),Gl=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),jx=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function Fl({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=C(null),[c,d]=C({}),[p,u]=C({}),[h,f]=C(null),[g,b]=C(""),[y,x]=C(""),[k,w]=C(!1),[K,A]=C(0),[v,N]=C(null),
[M,R]=C(!1),[E,S]=C(!1),_=F(null);O(()=>{if(!r)return;let W=!0;return l(null),d({}),u({}),b(""),N(null),x(""),R(!1),S(!1),t().then(H=>{if(H)throw new Error(ms);return W&&e("manage_providers")}).then(H=>{
if(H){if(!H.visit)throw new Error(ms);if(!W){s&&jx(e,H.visit);return}return _.current=H.visit,R(!0),e("discover_providers",{visit:H.visit}).then($=>{W&&(f($.model_revision),l($.providers))})}}).catch(
H=>{W&&x(H.message)}),()=>{W=!1,s&&_.current&&jx(e,_.current),_.current=null}},[e,K,r]);let T=o(W=>W.sources.find(H=>H.id===p[W.provider])??W.sources.find(H=>H.kind!=="unavailable")??W.sources[0],"sou\
rceFor"),P=(i??[]).filter(W=>c[W.provider]).map(T).filter(W=>W.kind!=="unavailable"),B=P.flatMap(W=>W.models.map(H=>({source:W.id,model:H}))),D=B.find(W=>JSON.stringify(W)===g),G=o(async W=>{let H=_.current;
if(H){w(!0),x("");try{W==="skip_providers"?await e(W,{visit:H}):await e(W,{visit:H,source:v?.source,sources:P.map($=>$.id),default_model:D?{...D,revision:h}:null},W==="provider_sign_in"?315e3:void 0),
_.current===H&&(_.current=null,R(!1)),n()}catch($){x($.message),N($.code==="SIGN_IN_REQUIRED"?$:null),$.code==="PROVIDERS_REOPENED"&&S(!0)}finally{w(!1)}}},"perform"),z=o(()=>{N(null),E||x("")},"revis\
e");return{rows:i,picked:c,model:g,setModel:b,error:y,busy:k,login:v,opened:M,sourceFor:T,selected:P,opts:B,choice:D,perform:G,toggle:o(W=>{z(),d({...c,[W]:!c[W]})},"toggle"),pickSource:o((W,H)=>{z(),
u({...p,[W]:H})},"pickSource"),reload:o(()=>{z(),A(W=>W+1)},"reload")}}o(Fl,"useProviderPicker");function Ll({request:e,read:t,restartNeeded:n,onDone:r,skipOnLeave:s}){to(t);let[i,l]=C(""),{rows:c,picked:d,model:p,setModel:u,error:h,busy:f,login:g,sourceFor:b,selected:y,opts:x,choice:k,perform:w,
toggle:K,pickSource:A,reload:v,opened:N}=Fl({request:e,restartNeeded:n,onDone:r,skipOnLeave:s}),M=(c??[]).filter(R=>R.label.toLowerCase().includes(i.trim().toLowerCase()));return m("section",{className:"\
cs-fr-providers","aria-label":"Model providers",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),c&&a("span",{children:`${c.length} found`})]}),c?.length>6&&
a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:o(R=>l(R.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:M.map(R=>{let E=b(
R),S=!!d[R.provider];return m("div",{className:"cs-fr-row","data-picked":S||void 0,children:[a(yi,{id:R.provider,label:R.label}),m("div",{children:[a("strong",{children:R.label}),R.sources.length>1?a(
"select",{"aria-label":`Source for ${R.label}`,disabled:f,value:E.id,onChange:o(_=>A(R.provider,_.target.value),"onChange"),children:R.sources.map(_=>a("option",{value:_.id,children:_.profile},_.id))}):
a("small",{children:E.profile})]}),a("small",{title:E.reason||void 0,children:Ep[E.kind]}),a("button",{type:"button",disabled:f||E.kind==="unavailable","aria-label":`${S?"Remove":"Add"} ${R.label}`,"a\
ria-pressed":S,onClick:o(()=>K(R.provider),"onClick"),children:E.kind==="unavailable"?"–":S?"✓":"+"})]},R.provider)})}),c&&!M.length&&a("p",{children:c.length?"No matching providers":"No provider \
connections found"}),!c&&!h&&a("p",{role:"status",children:"Finding providers…"}),!!x.length&&m("label",{className:"cs-fr-model",children:["Default model",m("select",{value:k?p:"",disabled:f,onChange:o(
R=>u(R.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...x.map(R=>a("option",{value:JSON.stringify(R),children:R.model},JSON.stringify(R)))]})]}),h&&a("p",{role:"\
alert",children:h}),m("div",{className:"cs-fr-actions",children:[g?.browser&&a("button",{type:"button",disabled:f||!N,onClick:o(()=>{w("provider_sign_in")},"onClick"),children:"Sign in"}),c&&a("button",
{type:"button",className:"cs-fr-primary",disabled:f||!N||c.length>0&&!y.length,onClick:o(()=>{w("import_providers")},"onClick"),children:Gl(c,y)}),h&&a("button",{type:"button",disabled:f,onClick:v,children:"\
Refresh"}),a("button",{type:"button",disabled:f||!N,onClick:o(()=>{w("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Ll,"ProviderPicker");var wi=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
@media(prefers-reduced-motion:reduce){.cs-fr-ready{animation:none}}`;var pE=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],uE={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},Ux={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function fE({manifest:e,
begin:t,busy:n}){return m("div",{className:"cs-fr-intro",children:[...pE.map(([r,s])=>m("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),m("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${Et(e.bytes,{approx:!0})} download · ${Et(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(fE,
"Welcome");function Np({flow:e}){let[t,n]=C(!1),[r,s]=C(""),i=o(async f=>{if(!t){n(!0),s("");try{await f(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",h=l==="arrival";return l==="checking"?m("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:wi}),a(Ue,{quiet:!0,
children:Ux.checking})]}):m("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:wi}),a(To,{id:"\
platformer"}),h?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${Ox}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:Ix,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(fE,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(Fx,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(Ll,{request:e.request,read:e.read,restartNeeded:e.
restartNeeded,onDone:e.reload},c.session):u&&c.image_decision==="pending"?a(Dl,{request:e.request,read:e.read,onDone:e.reload},c.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"s\
tatus",children:Ux[l]??(u?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Pre\
paring your game tools…"}),hs(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",
{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a(
"p",{role:"alert",children:r}),u&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${uE[d.
current]??d.current}`:d.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),
e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,
onClick:o(()=>i(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(Np,"FirstRunScreen");var mE=new Set(["failed","cancelled","interrupted"]),zx="Restart Hermes to finish.",Wx=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),hE={state:"checking"},gs=null;function Cp(){
let e=Z(I.state.gateway),t=Z(It),n=Z(oa),r=F(null),[s,i]=C(null),[l,c]=C(0),d=Ke(()=>c(K=>K+1),[]),p=Ke(async(K,A={},v)=>{let N=r.current;if(!N||N.owner!==n)throw new Error("Reconnect to the current s\
tudio.");let{session:M,operation:R,snapshot:E}=N.data;if(K==="maintain"&&(!N.data.studio_route||!N.data.completed||(await sn(N)).length))throw Object.assign(new Error("The studio is in use."),{code:"S\
TUDIO_BUSY"});return it(N,Tn,{session:M,operation:R,snapshot:E,...A,action:K},v)},[n]),u=Ke(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Pl(r.current)},
[n]),h=F(null),f=F(null),g=F(null);O(()=>{let K=!0,A,v,N=o(E=>{K&&i({owner:n,revision:t,...E})},"publish"),M=o(E=>{K&&(A=setTimeout(R,E))},"later");async function R(){let E=!1;try{let S=v?{...v,data:await it(
v,Tn)}:await Tl(n);if(!K)return;if(v){let G=v.data;if(S.data.state===G.state&&S.data.snapshot===G.snapshot&&S.data.session===G.session&&S.data.operation===G.operation){N({state:"error",data:S.data,error:"\
Studio verification could not be confirmed."}),M(4e3);return}v=null}r.current=S;let _=S.data,T=_.state;if((T!=="ready"||!_.studio_route)&&(gs=null),T==="ready"&&_.studio_route){h.current===_.session&&
g.current!==_.session?(N({data:_,state:"arrival"}),A=setTimeout(()=>{g.current=_.session,M(0)},7500)):(gs={owner:n,revision:t,data:_},N({data:_,state:T,arrived:g.current===_.session}),M(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(T)){N({data:_,state:T,shown:S}),M(4e3);return}if(!_.completed&&_.session&&_.provider_decision!=="legacy"&&(h.current=_.session),T==="recover"||
T==="installing"&&_.profile_state==="missing"){N({data:_,state:"profile"}),await p("profile"),M(0);return}if(T==="verify"||T==="connect"){if(S.stale){N({data:_,state:"error",error:zx}),M(1800);return}
N({data:_,state:"connect"}),_.studio_route&&(E=!0,await p("verify")),M(_.studio_route?0:1800);return}if(!["installing","repair"].includes(T))throw new Error("Reconnect to the updated HermRetro plugin.");
let P=(await it(S,_n,{action:"status"})).install;if(!K)return;if(!P||typeof P.state!="string")throw new Error("The installer could not be reached.");let B=P.state==="running"||P.elsewhere||P.worker_left;
if(!B&&T==="repair"&&!_.repair_paused&&f.current!==_.operation){f.current=_.operation;let G=await p("retry_install",{automatic:!0});f.current=G.operation??_.operation,M(0);return}!B&&T==="installing"&&
(!_.admitted||P.run_id!==_.operation)&&(P=(await p("install")).install);let D=!B&&(mE.has(P.state)||T==="repair");if(S.stale&&P.state==="done"&&!B&&!D&&!Wx(_)){N({data:_,state:"error",error:zx}),M(1500);
return}if(N({data:_,state:"installing",progress:P,retry:D}),D){M(4e3);return}P.state==="done"&&_.studio_route&&!Wx(_)&&!B?(E=!0,await p("verify"),M(0)):M(1500)}catch(S){if(S.code==="SETUP_CHANGED"||S.
code==="INSTALL_IN_PROGRESS")M(1500);else if(K){gs=null;let _=r.current,T=_?.owner===n&&_.revision===t?_.data:null;i(P=>P?.owner===n&&P.revision===t&&!E&&P.state==="installing"&&P.data.session===T?.session&&
P.data.operation===T?.operation?P:{owner:n,revision:t,state:"error",error:S.message,data:T}),E&&!S.answered&&(v=_),(!E||v)&&M(4e3)}}}return o(R,"tick"),e==="open"&&R(),()=>{K=!1,clearTimeout(A)}},[e,n,
t,l,p]);let b=s?.owner===n&&s.revision===t,y=!s&&gs?.owner===n&&gs.revision===t,x=b?s:y?{data:gs.data,state:"ready"}:hE,k=!b&&s?.state==="ready",w=b?r.current:null;return{...x,reconciling:k,state:e===
"open"||x.state==="ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:w,read:w?(K,A,v)=>it(w,K,A,v):null,adopt:o(()=>it(x.shown,Tn,{action:"adopt",session:x.data.session,snapshot:x.data.
snapshot,adoptable:x.data.adoptable}),"adopt"),cancel:o(async()=>{let K=r.current;if(!K||x.progress?.run_id!==K.data.operation)throw new Error("This install changed.");await it(K,_n,{action:"cancel",run_id:K.
data.operation}),d()},"cancel")}}o(Cp,"useFirstRun");function Bp(e,t,n){let[r,s]=C(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Zc(e,t,n)}finally{s(!1)}}},"send")}}o(Bp,"useSendPrompt");function gE({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=Bp(e,t,n);return m("div",{className:"cs-actions",children:[m(U,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(L,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(qi,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(gE,"PromptActions");function qx({ctx:e,prompt:t,chat:n,label:r}){
return m("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(gE,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(qx,"PromptBlock");var Rp="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Hx({step:e,update:t}){return e.state==="done"?a(U,{onClick:o(()=>t({[ps[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(U,{onClick:o(()=>t({[ps[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(L,{name:"check",size:14}),"I've done this"]})}o(
Hx,"Confirm");function Yx({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[a(mt,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[a(di,{ctx:e,href:ns.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Hx,{step:t,update:n})]})]})}o(Yx,"FirmwareBody");function $x({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o($x,"Keys");function Qx({step:e,update:t}){return m("div",{className:"cs-content",children:[a(mt,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[a($x,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a($x,{keys:["⌘","I"]})]}),a(Er,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[a("span",{children:a(
L,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Hx,{step:e,update:t})})]})}
o(Qx,"DevModeBody");function Vx({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(mt,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Er,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
a(mt,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Dg,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(di,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(qx,{ctx:e,chat:r,label:"Install in chat",prompt:Rp})]}):a(Er,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(Vx,"DeviceSoftwareBody");var bE=["Detect the device","Stream","Flash a cartridge","Capture"];function Jx({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[a(mt,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:bE.map(n=>a(Og,{tone:t?"good":"",children:n},n))}),a(Er,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:m(U,{onClick:o(()=>I.navigate(Eo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(L,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(Jx,"HardwareBody");var Mp="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Pp({status:e,removeTools:t}){let n=_e(),[r,s]=C("idle"),i=xa(),l=o(async()=>{if(St()){
I.notify({kind:"error",message:Jt}),s("idle");return}s("working");try{let c=t?await t():(await Ot(Ts,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");I.notify({kind:"\
success",message:`Downloaded tools removed (${Et(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=ce(c);I.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:$r})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Pp,"useRemoveTools");function Xx({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Pp({
status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-actions",children:[a("span",{children:Mp}),a(U,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(U,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(U,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(Xx,"RemoveTools");function Zx(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return it(e,Tn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(Zx,"sender");function Tr({checks:e=!0}={}){let[t,n]=C(
null),[r,s]=C(""),[i,l]=C(!1),c=Z(I.state.connectionId),d=Z(I.state.profile),p=F(null),u=F(0),h=Ke(async()=>{let w=++u.current;try{let K=await Tl(Ie()),A,v;e&&K.data.completed&&K.data.studio_route&&(A=
await it(K,vt,{sync:!1}),v=await it(K,Ms)),w===u.current&&(p.current=K,n({first:K.data,data:A,report:v}),s(""))}catch(K){w===u.current&&s(K.message)}},[e]);O(()=>(p.current=null,n(null),h(),()=>{u.current++}),
[h,c,d]);let f=Ke((...w)=>Zx(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(K){s(K.message)}finally{l(!1)}},"act"),b=Ke(()=>Pl(p.current),[]),y=Ke(()=>it(p.current,Ts,{},12e4),
[]),x=Ke((w,K,A)=>it(p.current,w,K,A),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:f,read:x,act:g,removeTools:y,hold:o(()=>{let w=p.current;return{request:Zx(w),
removeTools:o(()=>it(w,Ts,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(Tr,"useStudioSetup");var ey=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var jl=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${ey}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${J};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${qe};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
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
text-align:center;text-transform:uppercase}`;var ty=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${J}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var xE={firmware:Yx,devmode:Qx,devicecli:Vx,hardware:Jx};function Tp({ctx:e}){let[t,n]=C(!1),[r,s]=C(!1),[i,l]=bi(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:f,refresh:g,request:b,read:y,
act:x,removeTools:k,restartNeeded:w}=Tr();O(()=>{n(!1),s(!1)},[h,f]);let K=u.current,A=K?.data.studio_route?ca(K.route,()=>u.current===K&&co(K)):void 0,v={data:c?.data,refetch:g},N={data:c?.report},M=(c?.
report?.components??[]).filter(E=>E.detected),R=xi({backend:c?.data?"ok":"checking",status:v,doctor:N,memory:i});return m("section",{className:"cs-maintenance",children:[a("style",{children:jl+ty+wi}),
a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...M.map(E=>`${E.
label??E.id} ${E.detected}`)].filter(Boolean).join(" · ")}),a(U,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),
c?.first.state==="repair"&&a(U,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),hs(c?.first)&&a(U,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},
24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&m("div",{children:[t?a(Ll,{request:b,read:y,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{n(!1),g()},"onD\
one")}):a(U,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(Dl,{request:b,read:y,onDone:o(()=>{s(!1),g()},"onDone"),
onCancel:o(()=>s(!1),"onCancel")}):a(U,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(Xx,{status:v,removeTools:k}),m("details",{open:i.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...R.filter(E=>E.hardware).map(E=>m("section",{children:[a("h4",{children:E.title}),a(xE[E.id],{ctx:e,step:E,status:v,update:l,chat:A})]},E.id))]})]})]})}
o(Tp,"SetupSettings");function ny({status:e}){let t=e.data?.profile,[n,r]=C(!1),[s,i]=C(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await yp(t),I.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(mt,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Ue,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(Ue,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(U,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(ny,"StudioNeeded");function ry(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(ry,"blockRetainedControls");function yE(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&ad(e)||ry(e)}o(yE,"blockRetainedKeys");function oy({shell:e}){let t=le(()=>e.gameList.filter(s=>!At(s)),[e.gameList]);if(!e.retainingBuild&&!dt()&&!e.ambientStudio)
return a(ny,{status:e.status},"studio-needed");let n=a(Rx,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.
libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.
retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?ry:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?yE:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(oy,"Build");var vi=new Map,_r=null,wE=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function _p(){_r=null;let e=[...vi];vi.clear();
for(let[t,n]of e){Be(t,s=>n.reduce(rh,s));let r=Ce.get()[t];r&&!r.busy&&r.heldPick&&Ln(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&jo(t)}}o(_p,"flushChat\
Events");function vE(e,t){let n=vi.get(e);if(n?n.push(t):vi.set(e,[t]),!wE.has(t.type)){_r&&_r.cancel(),_p();return}if(!_r)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(_p);_r={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(_p,50);_r={cancel:o(()=>clearTimeout(s),"cancel")}}}o(vE,"queueChatEvent");var AE=pn();
function sy(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;oh();let n=AE(e,()=>{sh(),_r?.cancel(),_r=null,vi.clear(),Lm()});if(t)for(let r of Gm)n.add(t(r,
s=>{if(!n.active())return;let i=qt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Ys(i);return}vE(i,s)}}))}o(sy,"watchBuildChats");var iy=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var ay=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var ly=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var cy=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var dy=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var py=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var uy=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
)}`;var fy=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
dary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${qe};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
accent)}
.cs-pc-row{align-items:center;display:flex;font-size:12.5px;gap:6px;justify-content:space-between;padding:10px 0}.cs-pc-row+.cs-pc-row{border-top:1px solid var(--ui-stroke-tertiary)}.cs-pc-row:last-ch\
ild{
padding-bottom:0}.cs-pc-name{font-weight:600;line-height:1.4;min-width:0;overflow-wrap:anywhere}.cs-pc-name span{color:var(--ui-text-tertiary);display:block;font-size:11.5px;font-weight:400}.cs-pc-cap\
s{
display:grid;flex:none;gap:4px;max-width:100%}.cs-pc-caps>div{display:flex;flex-wrap:wrap;gap:3px}.cs-pc-caps kbd{background:var(--ui-bg-tertiary);border:1px solid var(--ui-stroke-secondary);border-bo\
ttom-width:2px;
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${J};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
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
border-radius:5px;font:600 11px ${J};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-margin-block:12px}.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}
.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${J}}.cs-pt-question{font-size:14.5px;font-weight:600;line-height:1.4;overflow-wrap:anywhere}.cs-p\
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
.cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var my=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
color:var(--ui-text-quaternary);display:flex;font:700 10px ${J};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pane\
l>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${J};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shado\
w:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var hy=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var gy=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var by=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var xy=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var yy="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",wy=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${J};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${qe};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${J};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${yy} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${qe};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${yy}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var vy=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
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
h3{font:400 20px/1.1 ${qe};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${qe};margin-right:8px}.cs-b-pm-tabs{display:flex;flex-wrap:wrap;gap:6px}.cs-b-pm-tabs button{appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);colo\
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
b{font:400 15px/1 ${qe};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix(in srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-co\
ntent:center;
position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:14px;box-shadow:0 \
0
0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;width:380px}.cs-b-pm-pop h3{font:400 2\
0px/1.15
${qe};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:none;margin:0;padding:0}.cs-b-pm-pop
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
${qe};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-pm-sec p{align-items:baseline;display:flex;gap:8\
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
.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduced-motion:reduce){.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function Ay({game:e,prompt:t}){if(At(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Do(n?e.session.storedId:"",t)}o(Ay,"coverRequested");var ky={id:"build",label:"Build",
Page:oy,pad:"build",css:[sm,uy,dy,xy,nm,wy,my,gy,iy,ly,hy,cy,ay,rm,am,by,py,vy,fy,om],register:o(e=>{sy(e),Sg(e),Qf(e)},"register"),listens:{"games.coverRequested":Ay,"games.chatPromptRequested":Ay,"e\
mulator.presented":o(e=>Zf(e),"emulator.presented"),"games.removed":o(e=>jm(e?.deleted),"games.removed")}};var Sy=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${qe};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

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
white-space:nowrap}`;var Ey=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${J};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text\
-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function Jn(e,t={},n){try{return await Ge(hf,{action:e,...t},n)}catch(r){return{ok:!1,error:Xe(r,"install on your Chromatic")}}}o(Jn,"askDevice");var Ip=pe(0),Op=pe(0),Ai=new Map,SE=["scanning","dispatching","flashing"],EE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},KE=o(
()=>Ip.set(Ip.get()+1),"followFlashes"),Ky=o(()=>Op.set(Op.get()+1),"forgetDeviceStatus");function Ny(e){e?.requestId&&Ai.set(e.requestId,an(e)?"following":"told"),KE()}o(Ny,"followFlash");var an=o(e=>!!e&&
e.phase!=="settled","writing");function Ul(e){return an(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":EE[e?.outcome]??null}o(Ul,"flashLabel");function Cy(e){e.outcome===
"succeeded"?I.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&I.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(Cy,"tell");function NE(e){for(let t of e){let n=Ai.get(t.requestId);an(t)?n!=="told"&&Ai.set(t.requestId,"following"):n==="following"&&(Ai.set(t.requestId,"told"),Cy(t))}}o(NE,
"observe");function Dp(e){let t=_e(),n=Z(Ip),r=Z(Op),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=xe({queryKey:[q,"deviceInstall",r],queryFn:o(()=>Jn("status"),"queryFn"),enabled:n>
0||s.some(an),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(an)||SE.includes(u?.session?.state)||s.some(an)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return O(()=>{n>0&&i.refetch?.()},[n]),O(()=>{NE(l),l.some(p=>p.phase==="\
settled"&&Ai.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[q,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await Jn("check",{game:p.id});u.ok!==!0?I.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?I.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&Cy(u.record),t.invalidateQueries({queryKey:[
q,"games"]}),i.refetch?.()},"check")}}o(Dp,"useDeviceOps");function By(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(By,"Art");function Ry({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(U,{onClick:o(()=>{Sr(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(Ry,"GamesFolder");var po=pe(null),My=o(()=>Z(po),"useFlash"),CE={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartr\
idge ROM"};function zl(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?CE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(zl,"installBlocked");var Gp=o(e=>po.get()===e,"current");function bs(e,t){let n={...e,...t};return po.set(n),n}o(bs,"show");async function ki(e,t){let n=bs({surface:t,game:e},{step:"finding"}),r=await Jn(
"devices",{game:e.id},12e4);if(!Gp(n)){r.session&&Jn("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?bs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(po.set(null),I.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=bs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Fp(i,s[0].choice)}o(ki,"startFlash");async function Fp(e,t){let n=bs(e,{step:"reading"}),r=await Jn("confirm",{session:e.session,choice:t});if(Gp(n)){if(r.ok!==!0){
Wl(),I.notify({kind:"error",message:r.error||"The game could not be read."});return}bs(n,{step:"confirm",facts:r})}}o(Fp,"chooseDevice");async function Py(e){let t=bs(e,{step:"sending"}),n=await Jn("f\
lash",{session:e.session,confirm:e.facts.confirm});Gp(t)&&po.set(null),Ny(n.record),n.ok!==!0&&I.notify({kind:"error",message:n.error||"Install failed."})}o(Py,"confirmFlash");function Wl(){let e=po.get();
!e||e.step==="sending"||(po.set(null),e.session&&Jn("cancel",{session:e.session}))}o(Wl,"closeFlash");var Ty="gameJobs",Si=pe(null),Lp=new Set,uo=pe({}),fo=pe(0),BE={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Dr=o(e=>BE[e?.kind]??"Working…","jobLabel"),
nt=o(e=>e?.state==="running","running");function _y(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&jp(e,n.
payload)}),t("plugin.hermretro.updates",()=>fo.set(fo.get()+1)))}o(_y,"watchJobs");function jp(e,t){let n=uo.get()[t.id];uo.set({...uo.get(),[t.id]:t}),!nt(t)&&n?.state!==t.state&&(fo.set(fo.get()+1),
RE(t),ME(e,t))}o(jp,"record");function RE(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Pn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Pn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(RE,"removed");function ME(e,t){Ir(e)[t.id]&&(t.state==="failed"&&I.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
I.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Or(e,t.id))}o(ME,"settle");function Ir(e){return Si.get()===null&&Si.set(e.storage.get(Ty,{})??{}),Si.get()}o(Ir,"started");
function Up(e,t){e.storage.set(Ty,t),Si.set(t)}o(Up,"keep");function Or(e,t){let{[t]:n,...r}=Ir(e);Up(e,r)}o(Or,"forget");function zp(e){return Ir(e),Z(Si)}o(zp,"useStarted");async function Gr(e,t,n){
let r=Wr();Up(e,{...Ir(e),[r]:{method:t,params:n}}),Lp.add(r);let s;try{s=await Ge(t,{...n,requestId:r})}catch(i){return i instanceof un||ce(i).notLoaded?(Or(e,r),{error:Xe(i,"install games")}):{requestId:r}}finally{
PE(e,r)}return s?.ok===!0&&s.job?(jp(e,s.job),{job:s.job}):(Or(e,r),{error:s?.error||"The change could not start."})}o(Gr,"startJob");function PE(e,t){Lp.delete(t);let n=Ir(e)[t];n&&Up(e,{...Ir(e),[t]:{
...n,sentAt:Date.now()}})}o(PE,"sent");function TE(e,t,n){return!Lp.has(t)&&(Ir(e)[t]?.sentAt??0)<n}o(TE,"couldSee");function Iy(e,t,n){let r=_e(),s=Z(uo),i=Z(fo),l=zp(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(nt)||(n??[]).some(u=>nt(u.job)),p=xe({queryKey:[q,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Ge(vf,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return O(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),h=p.data.askedAt??0,f=o(b=>!u.has(b)&&TE(e,b,h),"\
gone");for(let b of p.data.jobs)jp(e,b);for(let b of Object.keys(Ir(e)))f(b)&&Or(e,b);let g=Object.values(uo.get()).filter(b=>nt(b)&&f(b.id));g.length&&(uo.set(Object.fromEntries(Object.entries(uo.get()).
filter(([b])=>!g.some(y=>y.id===b)))),fo.set(fo.get()+1))},[p.data]),O(()=>{i&&(r.invalidateQueries({queryKey:[q,"games"]}),r.invalidateQueries({queryKey:[q,"gameBuildStatus"]}))},[i]),s}o(Iy,"useJobs");
function Fr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&nt(r))??n}o(Fr,"jobFor");var _E=36e5;function Oy(e){let t=_e(),n=xe({queryKey:[q,"gameUpdates",e],queryFn:o(()=>Ge(kf,{}),"queryFn"),refetchOnMount:"always",refetchInterval:_E,refetchOnWindowFocus:!1,retry:!1});O(()=>{n.data&&
t.invalidateQueries({queryKey:[q,"games"]})},[n.data])}o(Oy,"useUpdateCheck");function Dy(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(Dy,"updateLabel");var Fy="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Gy={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function IE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:At(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>hn(e,t,mh(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>hn(e,t,Js(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${fe} shows it beside the chat when it is built.`,run:o(()=>hn(e,t,Js(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(IE,"primaryAction");function OE(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(OE,"changeRows");function DE({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[f,g]=C(!1),[b,y]=C(!1),x=F(null),k=t.displayTitle||t.title,w=IE(e,t,u),K=!["failed","unbuilt","romChange\
d"].includes(t.state),A=t.card??null,v=n?.cover??t.cover,N=A?.complete&&(t.imageVersion?v:!0),M=!At(t),R=zl(t,{hardwareOn:l,busy:r});O(()=>{if(!f)return;let T=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),P=o(D=>{x.current&&!x.current.contains(D.target)&&g(!1)},"onDown"),B=o(D=>{if(D.key==="Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(D.
key==="ArrowDown"||D.key==="ArrowUp"){let G=T(),z=G.indexOf(document.activeElement);D.preventDefault(),G[(z+(D.key==="ArrowDown"?1:G.length-1))%G.length]?.focus?.()}},"onKey");return T()[0]?.focus?.(),
window.addEventListener("mousedown",P),window.addEventListener("keydown",B),()=>{window.removeEventListener("mousedown",P),window.removeEventListener("keydown",B)}},[f]);let E=o(async T=>{g(!1),y(!0);
try{await T()}finally{y(!1)}},"run"),S=o((T,P,B,{disabled:D=!1,why:G}={})=>m("button",{disabled:D,onClick:o(()=>{E(B)},"onClick"),role:"menuitem",title:G,type:"button",children:[a(L,{name:T,size:13}),
a("span",{children:P}),G&&D?a("em",{children:G}):null]},P),"item"),_=[...OE(t,s,S),t.state==="changed"&&t.webExport?S("play","Play last build",()=>u(t.id)):null,K?S("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!R,why:R??void 0}):null,i?.outcome==="unknown"&&d?S("question","Check",()=>d(t)):null,M?S("comment-discussion","Open its chat",()=>hn(e,t)):null,M&&!N&&h?S("sparkle",v?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?S("folder-opened","Show in folder",()=>Sr(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?S("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(ts,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:S}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:x,
children:[a(xt,{label:w.title,children:m("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{E(w.run)},"onClick"),type:"button",children:[a(L,{name:w.icon,size:13}),
w.label]})}),a("button",{"aria-expanded":f,"aria-haspopup":"menu","aria-label":`More for ${k}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!f),"onClick"),type:"button",children:a(L,
{name:"chevron-down",size:12})}),f&&!r?a("div",{"aria-label":`${k} actions`,className:"cs-gmenu",role:"menu",children:_}):null]})}o(DE,"GameActions");function GE({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(GE,"LayoutTag");function FE({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(FE,"DuplicateTag");var LE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function jE({game:e,job:t,deviceOp:n}){if(nt(t))return m("span",{className:"\
cs-gst change warn",children:[a("i",{}),Dr(t)]});let r=Ul(n),s=o((i,l)=>m("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return an(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",Dy(e.install.update)):r?s(LE[n.outcome]??"bad",r):null}o(jE,"ChangeTag");function Ly({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,f,g]=gr(t),b=t.displayTitle||t.title,y=t.card??null,x=nt(n)||an(s),k=!["unbuilt","failed","romChanged"].includes(t.state),w=k&&!x,[K,A]=Gy[t.state]??
(t.state==="unchecked"?[]:Gy.unbuilt),v=A?fh(t,{kind:!1}):[],N=v[v.length-1];return m("article",{className:"cs-gcard",children:[a(zn,{disabled:!w,image:f,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:k?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),m("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):y?.tagline?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).join(`
`),children:y.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:v.join(" · "),children:[A?m("span",{className:`cs-gst ${K}`,children:[a("i",
{}),A]}):null,a("span",{children:N}),a(jE,{deviceOp:s,game:t,job:n}),a(GE,{layout:t.layout}),a(FE,{folders:t.duplicateId})]})]}),a(DE,{ctx:e,game:t,image:f,busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:u,onPlay:p})]})}o(Ly,"GameCard");var Lr=pe(null),UE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Uy(e){let t={
game:e,plan:null};Lr.set(t);let n;try{n=await Ge(Ps,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Xe(r,"delete games")}}if(Lr.get()===t){if(n?.ok!==!0){Lr.set(null),I.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Lr.set({game:e,plan:n})}}o(Uy,"askDelete");var jy=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function zE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:UE[e.code]??"Not now"}o(zE,"why");function zy({ctx:e}){let t=Z(Lr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Lr.
set(null);let c=await Gr(e,Ps,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&I.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=zE(l,n);return a(U,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[jy(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):jy(l.part,
n.choices.length===1)},l.part)}):[];return a(Mt,{open:!!t,onOpenChange:o(l=>{l||Lr.set(null)},"onOpenChange"),children:t?m(Pt,{className:"cs-delete",children:[a(gt,{children:a(bt,{children:`Delete ${r}\
?`})}),n?null:a(Ue,{quiet:!0,children:"Reading the game…"}),a(Tt,{children:[...i,a(U,{onClick:o(()=>Lr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(zy,
"DeleteDialog");var Wy=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function WE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(WE,"lastFlashedLine");function ql({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(ql,"Fact");function $l({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o($l,"Notes");function qE(e){if(e.step==="finding")return a(Ue,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a($l,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(U,{onClick:o(()=>{Fp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Wy(t)},t.choice))}),a($l,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(ql,{label:"Version",value:t.version??"—"}),a(ql,{label:"Device",value:Wy(t.device)}),
a(ql,{label:"ROM size",value:Et(t.sizeBytes,{unit:"KB"})}),a(ql,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:WE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a($l,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(Ue,{children:"Re\
ading the game…"}),a($l,{diagnostics:e.diagnostics})]})}o(qE,"body");function $E(e){let t=a(U,{disabled:e.step==="sending",onClick:Wl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(U,{onClick:o(()=>{ki(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(U,{disabled:e.step==="sendin\
g",onClick:o(()=>{Py(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o($E,"actions");function Wp({surface:e}){let t=My(),n=!!(t&&t.surface===e);return a(Mt,{open:n,onOpenChange:o(
r=>{r||Wl()},"onOpenChange"),children:n?m(Pt,{className:"cs-flash",children:[a(gt,{children:a(bt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),qE(t),a(Tt,{children:$E(t)})]}):null})}
o(Wp,"FlashDialog");var HE=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function YE(e,t,n){let r=t.expect?.baseline??{},s=e?Fr(n,e):null;return!e||nt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(YE,"changedSince");function qy({ctx:e,jobs:t,games:n}){let r=zp(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?YE(i,s,t):!1;O(()=>{s&&l&&Or(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Or(e,s.id),d==="keep_mine"||!p)return;let u=await Gr(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&I.notify({kind:"error",message:u.error})},"choose");return a(Mt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Or(e,s.id)},"onOpenChange"),children:m(Pt,{className:"cs-dl-choice",children:[a(gt,{children:a(
bt,{children:"You edited this game"})}),a(Tt,{children:HE.map(([d,p])=>a(U,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(qy,"ChoiceDia\
log");var QE=66e4;function $y(){let[e,t]=C(""),[n,r]=C(null),[s,i]=C(null),l=F(""),c=F(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,f;r(u);try{f={link:u,answer:await Ge(yf,{link:u},QE)}}catch(g){f={link:u,error:Xe(g,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(f))},"read"),review:s,close:o(()=>i(null),"close")}}o($y,"useLinkReview");function Hy({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return m("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(U,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(Hy,"LinkBox");function VE(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(VE,"blocker");var JE=60,Yy=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function XE(e,t){return[...e].length>JE?"Too long":t.some(n=>Yy(n)===Yy(e))?"Taken":null}o(XE,"titleBlocker");var ZE=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function qp({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(qp,"List");function eK({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(qp,{items:[...e.deleted,...n?[ZE(n,"chat")]:[]],title:"Deleted"}),a(qp,{items:e.replaced,title:"Replaced"}),a(qp,{items:e.added,title:"Added"})]})}
o(eK,"Changes");function Qy({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=C(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=C(()=>new Set);O(()=>h(new Set),[e]),O(()=>ko("game\
s.removed",K=>{K?.left&&h(A=>new Set(A).add(K.id))}),[]);let f=o(()=>{i(null),r()},"close"),g=o(K=>{i(null),n(K)},"choose"),b=o(async()=>{let K={plan:null};i(K);let A;try{A=await Ge(Ps,{action:"plan",
id:l.id})}catch(v){A={ok:!1,error:Xe(v,"overwrite games")}}if(A?.ok!==!0){f(),I.notify({kind:"error",message:A?.error||"The game could not be read."});return}i(v=>v===K?{plan:A}:v)},"overwrite"),y=o(()=>[
a(gt,{children:a(bt,{children:`You already have ${l.title}`})},"head"),a(Tt,{children:[a(U,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(U,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let K=p?VE(
p):null;return[a(gt,{children:a(bt,{children:`Overwrite ${l.title}?`})},"head"),p?a(eK,{changes:d,plan:p},"changes"):a(Ue,{quiet:!0,children:"Reading the game…"},"reading"),a(Tt,{children:[a(U,{disabled:!p||
!!K,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:K??void 0,variant:"destructive",children:K?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:K})]}):"Overwrite"},"overwrite"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),k=o(()=>{let K=s.title.trim(),A=XE(K,c.taken.filter(M=>!u.
has(M.id)).map(M=>M.title)),v=!!K&&!A,N=o(()=>{v&&g({choice:"rename",holder:l.id,title:K})},"submit");return[a(gt,{children:a(bt,{children:"Rename"})},"head"),a($i,{"aria-label":"Title",autoFocus:!0,onChange:o(
M=>i({title:M.target.value}),"onChange"),onFocus:o(M=>M.target.select(),"onFocus"),onKeyDown:o(M=>{M.key==="Enter"&&!M.nativeEvent?.isComposing&&(M.preventDefault(),N())},"onKeyDown"),value:s.title},"\
title"),a(Tt,{children:[a(U,{disabled:!v,onClick:N,size:"sm",title:A??void 0,variant:"default",children:A?m("span",{children:["Rename",a("em",{className:"cs-why",children:A})]}):"Rename"},"rename"),a(
U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(Mt,{open:!!(t&&d),onOpenChange:o(K=>{K||f()},"onOpenChange"),children:t&&d?a(Pt,{className:"cs-dl\
-conflict",children:o(()=>s===null?y():"title"in s?k():x(),"shown")()}):null})}o(Qy,"ConflictDialog");var Vy=[["game","Install game"],["game+source","Install game + source"]];function Jy(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(Jy,"blocker");var $p=o(e=>Et(e,e<1e6?{unit:"KB"}:{}),"bytes");function tK(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
$p(n(t.mode)):null:[n("game")?$p(n("game")):null,r?`${$p(r)} with source`:null].filter(Boolean).join(", ")||null}o(tK,"sizes");function nK(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(nK,"findings");function Xy({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=C(null),[c,d]=C(null),p=i?n[i.requestId]:null,u=Object.values(n).find(E=>E.kind==="install"&&E.game===t.id&&nt(E))??null,f=(t.alreadyInstalled??[]).find(E=>E.sameSource)??null,g=f?null:t.conflict??
null,b=f?.id??g?.holder.id,y=b?r.find(E=>E.id===b):null,x=y?Fr(n,y):null,k=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",w=nt(p)||nt(x)||!!u;O(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let K=o(async(E,S={})=>{let _={source:t.source,commit:t.commit,mode:E,title:t.title,identity:t.id,...S},T=await Gr(e,wf,_);T.error?I.notify({kind:"error",message:T.error}):l({requestId:T.
job?.id??T.requestId,mode:E})},"install"),A=o((E,S,_,T)=>a("span",{title:_??void 0,children:a(U,{disabled:!!_||w||k,onClick:T,size:"sm",variant:E==="game"?"default":"outline",children:nt(p)&&i?.mode===
E?Dr(p):S})},E),"button"),v=!!f&&f.ref===t.source?.ref&&f.commit===t.commit,N=f?[v?A("installed","Installed","This version is installed.",null):A(f.mode,"Update",Jy(t.modes?.[f.mode]),()=>K(f.mode,{holder:f.
id}))]:Vy.map(([E,S])=>A(E,S,Jy(t.modes?.[E]),()=>g?d(E):K(E))),M=v?[]:f?[f.mode]:Vy.map(([E])=>E),R=t.containsCode&&M.includes("game+source")?m("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return m("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,m("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,tK(t,f),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:nK(t).map(E=>a("li",{children:E.message},E.message??E.code))}),m("div",{className:"cs-dl-actions",children:[...N,u&&!(nt(p)&&u.id===p.id)?m("span",{className:"cs-g\
st",children:[a("i",{}),Dr(u)]},"job"):null,R,a(U,{disabled:w,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(Qy,{conflict:g,mode:c,onChoose:o(E=>{let S=c;d(null),K(S,{conflict:E})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(Xy,"ReviewCard");async function Hp(e,t,n){let r=await Gr(e,t,n);r.error&&I.notify({kind:"error",message:r.error})}o(Hp,"changeGame");var Zy=o(e=>({update:o(t=>Hp(e,jc,{id:t.id}),"update"),goBack:o(t=>Hp(e,bf,{id:t.id}),
"goBack"),reinstall:o(t=>Hp(e,jc,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function rK({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(rK,"Read");function oK({job:e}){return m("article",{className:"cs-gcard",children:[a($o,{disabled:!0,game:null,label:e.title,title:e.title}),m("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[a("i",{}),Dr(e)]})})]})]})}o(oK,"Installing");function sK({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Fr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(nt).map(s=>`${n[s.game]??s.title}: ${Dr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(sK,"Announcer");function e0({ctx:e,cards:t=[],games:n,jobs:r}){let s=$y(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&nt(c)&&c.game!==i?.id);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[m("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(Hy,{review:s})]}),a(rK,{review:s}),i?a(Xy,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(oK,{job:c},c.id))]}):null,a(qy,{ctx:e,games:n,jobs:r}),a(sK,{games:n,jobs:r})]})}o(e0,"Downloaded");function iK({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(U,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(iK,"DeviceStrip");function t0({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Dp([e]),s=zl(e,{hardwareOn:t,busy:nt(e.job)||an(r[e.id]??e.deviceOp)});return[a(rs,{disabled:!!s,
icon:"desktop-download",run:o(()=>ki(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Wp,{surface:"bar"},"dialog")]}o(t0,"InstallButton");function aK({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(aK,"DeviceChip");function lK({games:e,ops:t}){let n=e.map(r=>[r,Ul(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(lK,"FlashAnnouncer");function cK({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(L,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(cK,"NewGameCard");function dK({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(Ry,{ctx:e,path:t.data?.gamesDir},"folder"),f=Zy(e),g=m(U,{onClick:c,size:"sm",variant:"default",children:[a(L,{name:"add",size:14}),"New game"]}),b=[a(Wp,{surface:"shelf"},"flash"),a(zy,
{ctx:e},"delete"),a(lK,{games:u??[],ops:r.ops},"announce")],y=o(w=>a(Ly,{ctx:e,game:w,job:Fr(n,w),changes:f,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Uy,onInstall:o(
K=>ki(K,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},w.id),"card"),x=a(e0,{ctx:e,cards:(u??[]).filter(w=>w.section==="downloaded").map(y),games:u??[],jobs:n},"downloaded"),k=s?a(mt,{children:s}):null;
return s&&!u?.length?[a(ul,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:k}),a("div",{children:g})]},"err")]:u?u.length?
[a(ul,{title:"Your games",children:[a(aK,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),k?a("div",{role:"alert",children:k},"err"):null,m("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),m("div",{className:"cs-shelf",children:[...u.filter(w=>w.section!=="downloaded").map(y),
a(cK,{onNewGame:c},"new")]})]},"mine"),x,h,...b]:[a(iK,{hardwareOn:i,onSetUpDevice:d},"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(mt,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(U,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(By,{})]},"e\
mpty"),x,...b]:[a(ul,{title:"Your games"},"head"),a(Ue,{quiet:!0,children:"Reading your games…"},"wait")]}o(dK,"GamesPage");function n0({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=Iy(e.ctx,e.viaProfile,e.games.data?.games),s=Dp(e.games.data?.games);return Oy(e.viaProfile),a(dK,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Pn("games.coverRequested",{game:i,prompt:Fy}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(n0,"Games");var r0=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${J};letter-spacing:.1em\
;margin:0;
text-transform:uppercase}.cs-dl-link{align-items:center;display:flex;flex:1 1 320px;gap:8px;max-width:560px;min-width:0}.cs-dl-link input{background:var(--ui-bg-secondary);border:1px solid var(--ui-st\
roke-secondary);
border-radius:6px;color:var(--ui-text-primary);flex:1;font:12.5px ${J};height:30px;min-width:0;padding:0 10px}.cs-dl-link input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}
.cs-dl-review{align-items:start;background:var(--ui-bg-quaternary);border-radius:8px;display:grid;gap:16px;grid-template-columns:auto minmax(0,1fr);max-width:720px;padding:14px}.cs-dl-review .cover{he\
ight:144px;
image-rendering:pixelated;width:160px}.cs-dl-review h3{font:700 20px/1 ${qe};letter-spacing:.03em;margin:0;text-transform:uppercase}.cs-dl-meta{color:var(--ui-text-tertiary);font:11.5px ${J};margin:0}\

.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-actions{align-items:center\
;
display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 0 0);height:1px;ove\
rflow:hidden;
position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height\
:50vh;
overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${J};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;\

font:12px ${J};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}@container (max-width: 520px){.cs-dl-review{grid-template-columns:1fr}}`;var o0={id:"games",label:"Games",Page:n0,css:[Sy,r0,Ey],register:_y,listens:{"games.removed":Ky},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[t0]}};async function Hl(e,t){let n=await e(gf,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Hl,"readGameBuildStatus");function pK({game:e,open:t}){let n=xe({queryKey:[q,"captures",e?.id??null],queryFn:o(()=>pt(mf,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Er,{children:Xe(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Er,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(pK,"Captures");function Yl({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===wt;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(xt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(ts,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,At(t)?null:a(rs,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(xt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(L,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(xt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(U,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(L,{name:"screen-full",size:14})})})})]},"bar"),a(pK,{game:t,
open:p&&i},"caps")]}o(Yl,"EmulatorBar");function Ql({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(U,{onClick:n,size:"sm",
variant:"default",children:[a(L,{name:"refresh",size:14}),"Load the new build"]}),a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Ql,"OverPlayer");var s0=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Vl(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Vl,"rngOf");var at=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Nt=32;function i0(e){let t=Math.ceil(e.W/Nt)+1,n=Math.ceil((e.H+64)/Nt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Nt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Nt)),p=Math.max(0,Math.floor((l.y+64)/Nt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Nt));for(let h=p;h<=u;h++)for(let f=c;f<=d;f++)i[h*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(i0,"indexColliders");function mo(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Nt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Nt)),d=Math.max(0,Math.floor((n.y-8+64)/Nt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Nt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let f of t[u*e.gw+h])f._st!==i&&(f._st=i,s.push(f));if(r)for(let u of r)s.push(u);return s}o(mo,"near");function Ct(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
mo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?mo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)at(t,f)&&(t.vx>0&&p+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&p>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let f of c)at(t,f)&&(t.vy>0&&u<=f.y+.01?(t.y=f.y-t.h,t.vy=0,s=f):t.vy<0&&h>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,i=f));if(!n&&t.vy>=0)for(let f of d){let g=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&u<=g+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=f)}return{ground:s,bumped:i,wall:l}}o(Ct,"physStep");function a0(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of mo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of mo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(a0,"solidAt");var ho=2,l0=1e3/60,uK=150,fK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function mK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/ho),Math.ceil((i.right-n.left)/ho)])}return r}o(mK,"flatSpans");function c0({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:f,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,k="",w="",
K="",A=null,v=null,N=null,M=0,R=null,E=null,S=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ho}px`);let _=o(()=>{A!==null&&l(A),A=null,N=null},"pause"),T=o(H=>{if(A=null,g()||
S()){_();return}M+=Math.min(100,H-(N??H)),N=H;let $=0;for(;M>=l0&&$<4;)x.step(),M-=l0,$++;$&&x.render(),A=i(T)},"frame"),P=o(()=>{if(v=null,g())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){_();return}let $=Math.ceil(H.width/ho),oe=Math.ceil(H.height/ho),V=!!e.querySelector?.('[data-at-flat="arrival"]'),Q=mK(e,t),ne=JSON.stringify(Q),ie=ma(e,u),re=fK(ie.rgb);if(ie.
css!==K&&e.style.setProperty("--cs-at-bg",ie.css),K=ie.css,!x||x.W!==$||x.H!==oe||k!==ne){let Ee=x;if(x=n(s),x.build($,oe,{flat:Q}),k=ne,t.style.width=`${$*ho}px`,t.style.height=`${oe*ho}px`,x.attach(
t,re),S())for(let j=0;j<90;j++)x.step();Ee&&Object.assign(x,{score:Ee.score,coinsGot:Ee.coinsGot}),(V||Ee?.arriving)&&(x.arrive(),x.arriving=V),x.render()}else w!==re&&(x.setPalette(re),x.render());!!x.
arriving!==V&&(V&&x.arrive(),x.arriving=V,x.render()),w=re,!S()&&A===null&&(A=i(T))},"sync"),B=o((H,$=!x)=>{g()||v!==null||R||($?R=p(()=>{R=null,P()}):v=c(P,H))},"schedule"),D=o(()=>{R?.(),R=null,v!==
null&&d(v),v=null},"cancelSync"),G=o(()=>{(g()||S())&&_(),!R&&(D(),B(0))},"motionChanged"),z=o(()=>{if(g())_(),e.style.removeProperty("--cs-at-bg"),K="",E?.(),E=null;else if(!E){let H=h("data-at-flat",
()=>B(uK)),$=y(()=>B(0));E=o(()=>{H(),$()},"unwatchPage")}D(),B(0,!0)},"visibilityChanged"),W=b(z);return f?.addEventListener("change",G),z(),()=>{_(),D(),E?.(),W(),e.style.removeProperty("--cs-at-bg"),
e.style.removeProperty("--cs-at-ground"),f?.removeEventListener("change",G)}}o(c0,"runAttract");function p0(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of hK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(p0,"buildSurfaces");function hK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of mo(e,e.sGrid,d))if(at(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(hK,"standRuns");function gK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of mo(e,e.sGrid,c))if(at(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(gK,"trimSpan");function bo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(bo,"surfaceAt");function Xn(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,f=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=f*1.4;let g=Ct(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(u===0)continue;return{s:bo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(Xn,"simulate");function u0(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Ct(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(u0,"trail");function Qp(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Ct(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:bo(e,r.x+10/2,r.y+28)}return null}o(Qp,"landsFrom");var d0=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function f0(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),f=n.get(c.s.id);(!f||h<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of d0)r(Xn(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of d0)r(Xn(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Xn(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(Xn(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(f0,"edgesFor");function Xl(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Xl,"withoutMovers");function m0(e){Xl(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,f0(e,t))})}o(m0,"buildEdges");function h0(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of xo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,N)=>N.y-v.y);if(!p.length)break;let u=p[0],
h=s(u.y),f=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,y=o((v,N)=>{if(v>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let M=N;M<N+3;M++)if(!t(M,v)||e.at(M,v)!==0||e.at(M,v-1)!==0||e.at(M,v-2)!==0||e.
at(M,v+1)!==0||M>0&&e.at(M-1,v)!==0&&M===N||e.at(M+1,v)!==0&&M===N+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let N of[f-1,g-1,f-3,g+1,Math.floor((f+g)/2)-1,f-4,g+2])if(y(h+v,N)){b={r:h+v,c:N};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:k}=b;for(let v=k;v<k+3;v++)e.grid[x*e.cols+v]=5;let w={x:k*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let K=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Nt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Nt));v++)for(let N=Math.max(0,Math.floor(w.x/Nt));N<=Math.min(K-1,Math.floor((w.x+w.w)/Nt));N++)e.oGrid[v*K+N].push(w);let A={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!gK(e,A)){i.add(u.id);continue}e.surfaces.push(A),Xl(e,()=>{for(let v of e.surfaces)(v===A||Math.abs(v.y-A.y)<160&&v.x1>A.x0-160&&v.x0<A.x1+160)&&e.edges.
set(v.id,f0(e,v))}),l++}return l}o(h0,"connect");function xo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(xo,"shortest");function g0(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(g0,"firstEdge");function b0(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let y of e.solids)if(at({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&at({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=o((b,y)=>{let x=[];for(let k of b){
let w={x:k.x,y:k.y,w:12,h:16};if(i(w)||c(w))return null;x.push(k)}for(let k of x)y&&(k.arc=y),e.coinSpots.push(k);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Xl(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(k=>k.mode==="jump"&&Math.abs(k.lx-k.tx)>=40&&e.surfaces[k.to].y<=y.y+4).sort(()=>t()-.5);for(let k of x){
let w=u0(e,k.tx,y.y,k.lx);if(!w)continue;let K=[],A=null;for(let E of w)(!A||Math.hypot(E.x-A.x,E.y-A.y)>=30)&&(K.push({x:Math.round(E.x)-6,y:Math.round(E.y)-8}),A=E);let v=K.slice(1,-1).filter(E=>!i(
{x:E.x,y:E.y,w:12,h:16}));if(v.length<3)continue;let N=Math.floor((v.length-Math.min(4,v.length))/2),M={from:b,to:k.to,tx:k.tx,lx:k.lx,coins:[]},R=d(v.slice(N,N+Math.min(4,v.length)),M);if(R){M.coins=
R,e.arcs.push(M);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&f[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of f)b.sort(()=>t()-
.5);let g=[];for(let b=0;f.some(y=>y.length);b++){let y=f[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(k=>k.from===b.id||k.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let k=0;k<y&&e.coinSpots.length<h;k++){let w=b.l+k*x,K=w+x,A=K-w>=90&&t()<.6?3:2,v=30,N=t()<.25?52:0,M=(A-1)*v,R=w+M/2+t()*Math.max(
0,K-w-M);d(Array.from({length:A},(E,S)=>({x:Math.round(R+(S-(A-1)/2)*v)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let K of e.surfaces)
b.x+6>=K.l-1&&b.x+6<=K.r+1&&K.y>=b.y+16&&(!x||K.y<x.y)&&(x=K);if(!x)return!1;let k={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(at(k,y))return!0;let w={...k,vy:-6.6};for(let K=0;K<90;K++){if(Ct(e,w,
!1),at(w,y))return!0;if(w.vy===0&&K>2)break}return!1})}o(b0,"placeCoins");function x0(e,t,n,{flat:r=[]}={}){let s=Vl(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((T,P)=>T<0||T>=i||P<0||P>=l?0:d[P*i+T],"at"),u=o((T,P,B)=>{T>=0&&T<i&&
P>=0&&P<l&&(d[P*i+T]=B)},"set"),h=o(T=>c+T*24,"cellY"),f=o((T,P)=>P>=1,"free"),g=l-2;for(let T=0;T<i;T++)u(T,g,1),u(T,g+1,2);let b=new Uint8Array(i),y=o((T,P)=>{for(let B=Math.max(0,T);B<=Math.min(i-1,
P);B++)b[B]=1},"claim"),x=o((T,P)=>{for(let B=T;B<=P;B++)if(B<2||B>i-3||b[B])return!1;return!0},"open"),k=[],w=o((T,P,B)=>{for(let D=1;D<=B;D++)u(T,g-D,6),u(T+1,g-D,6);k.push({c:T,dir:P,h:B,x:T*24,y:h(
g-B),timer:60+Math.floor(s()*300)}),y(T-1,T+2)},"pipe");for(let[T,P]of r)y(Math.floor(T/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let T=Math.floor(i/26);for(let P=0;P<T*3&&k.length<2+T;P++){let B=4+Math.floor(s()*(i-8));x(B-1,B+2)&&w(B,s()<.5?-1:1,2)}}let K=[];if(i>=14){let T=Math.max(1,Math.round(i/18));for(let P=0;P<T*6&&K.length<
T;P++){let D=3+Math.floor(s()*(i-6-2));if(x(D-2,D+2+1)){for(let G=D;G<D+2;G++)u(G,g,0),u(G,g+1,0);K.push({c0:D,c1:D+2-1}),y(D-2,D+2+1)}}}if(l>=9){let T=Math.floor(i/22);for(let P=0,B=0;P<T*6&&B<T;P++){
let D=2+Math.floor(s()*2),G=3+Math.floor(s()*(i-6-2*D));if(x(G-1,G+2*D)){for(let z=0;z<D;z++)for(let W=0;W<=z;W++)u(G+z,g-1-W,8),u(G+2*D-1-z,g-1-W,8);y(G-1,G+2*D),B++}}}if(l>=18){let T=Math.floor(i/30);
for(let P=0,B=0;P<T*8&&B<T;P++){let D=4+Math.floor(s()*Math.min(6,l/4)),G=4+Math.floor(s()*(i-9)),z=x(G-1,G+2);for(let W=1;W<=D+2&&z;W++)for(let H=G-1;H<=G+2;H++)(!f(H,g-W)||p(H,g-W)!==0)&&(z=!1);if(z){
for(let W=1;W<=D;W++)u(G,g-W,8),u(G+1,g-W,8);u(G-1,g-D,5),u(G+2,g-D,5),y(G-1,G+2),B++}}}let A=[],v=o((T,P,B=3)=>{for(let D=0;D<=B;D++)if(p(T,P+D)!==0&&D>0)return!1;return p(T,P)===0},"clear");{let T=[];
for(let P=g-3;P>=1;P-=3)T.push(P);T[T.length-1]>1&&T.push(1),T.forEach((P,B)=>{let D=B===T.length-1,G=(B%2?0:3)+Math.floor(s()*2),z="";for(;G<i;){let W=D?3+Math.floor(s()*3):3+Math.floor(s()*2),H=[];for(let re=G;re<
Math.min(i,G+W);re++)H.push(re);let $=o(re=>p(re,P-1)===0&&(P<2||p(re,P-2)===0),"head"),oe=H.filter(re=>f(re,P)&&p(re,P)===0&&$(re)&&v(re,P,2)),V=H.filter(re=>f(re,P)&&p(re,P)===0&&$(re)&&v(re,P,2)),Q=s();
(D||B===0)&&(Q=0);let ne=Q<.52?"ledge":Q<.84?"brick":"qline";ne===z&&ne!=="ledge"&&(ne="ledge"),ne==="island"&&(P>g-4||V.length<3||V.some(re=>!f(re,P+1)||p(re,P+1)!==0))&&(ne="ledge"),(ne==="brick"||ne===
"qline")&&V.length<3&&(ne="ledge");let ie=!1;if(ne==="ledge")for(let re of oe)u(re,P,5),ie=!0;else if(ne==="brick"){for(let Ee of V)u(Ee,P,3);let re=V[1+Math.floor(s()*(V.length-2))];u(re,P,4),ie=!0}else if(ne===
"island"){for(let re of V)u(re,P,1),u(re,P+1,2);ie=!0}else{for(let re=0;re<V.length;re+=2)u(V[re],P,4);ie=!0}ie&&(z=ne),G+=W+(ie?2+Math.floor(s()*2):1)}})}let N=[];if(e>=300&&l>=8)for(let T of[1,-1]){
let P=Math.max(4,Math.floor(i/4)),B=[];for(let z=3;z<g-3;z++)for(let W=0;W<P;W++){let H=T>0?i-1-W:W;(p(H,z)===5||p(H,z)===3)&&p(H,z-1)===0&&p(H-T,z-1)===0&&f(H,z-1)&&B.push([H,z])}if(!B.length)continue;
let[D,G]=B[Math.floor(s()*B.length)];u(D,G-1,7),N.push({c:D,r:G-1,x:D*24,y:h(G-1),timer:100+Math.floor(s()*200),dir:-T})}let M=null;if(i>=18){for(let T=i-5;T>i-11;T--)if(p(T,g)===1&&p(T,g-1)===0&&p(T+
1,g-1)===0){M={x:T*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let T of K){let P=g-3,B=T.c0*24-40,D=(T.c1+1)*24-8+48;for(let G=Math.floor(B/24)-1;G<=Math.ceil(D/24);G++)for(let z of[P,P-1])p(G,z)===
5&&u(G,z,0);for(let G=Math.floor(B/24)-2;G<=Math.ceil(D/24)+1;G++)for(let z of[P-2,P-3])(p(G,z)===3||p(G,z)===4)&&u(G,z,5)}let R=[],E=[];for(let T=0;T<l;T++){let P=0;for(;P<i;){let B=p(P,T);if(B===1||
B===2||B===3||B===6||B===7||B===8){let D=P;for(;D+1<i&&[1,2,3,6,7,8].includes(p(D+1,T));)D++;R.push({x:P*24,y:h(T),w:(D-P+1)*24,h:24,kind:"tile"}),P=D+1}else if(B===4){let D={c:P,r:T,x:P*24,y:h(T),active:!0,
bump:0,reset:0};A.push(D),R.push({x:D.x,y:D.y,w:24,h:24,kind:"block",ref:D}),P++}else if(B===5){let D=P;for(;D+1<i&&p(D+1,T)===5;)D++;E.push({x:P*24,y:h(T),w:(D-P+1)*24,h:8,kind:"ledge"}),P=D+1}else P++}}
let S=[];for(let T of K){let P=h(g-3);if(P<48)continue;let B=T.c0*24-40,D=(T.c1+1)*24-8,G={x:B,y:P,w:48,h:8,x0:B,x1:D,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};S.push(G),E.push(G)}let _={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:R,oneways:E,surfaces:[],edges:new Map,blocks:A,pipes:k,pits:K,movers:S,cannons:N,flag:M,rng:s,groundY:h(g)};i0(_),p0(_),m0(_),_.steps=h0(_,f),b0(_,s),_.decos=[];for(let T=0;T<
i;T++){if(p(T,g)!==1||p(T,g-1)!==0)continue;let P=s();P<.22?_.decos.push({type:"bush",x:T*24,y:_.groundY}):P<.36?_.decos.push({type:"flower",x:T*24+4,y:_.groundY,ph:Math.floor(s()*60)}):P<.42&&_.decos.
push({type:"tree",x:T*24,y:_.groundY})}return _}o(x0,"buildLevel");var y0={pickGoal(e){let t=this.L,n=this.girl,r=xo(t,e.id),s=[],i=o((h,f,g)=>{let b=null;for(let y of t.surfaces)h>=y.x0-2&&h<=y.x1+2&&y.y>=f&&y.y-f<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let f=i(h.x+6,h.y+16,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:f,x:h.x+6,jump:h.y+16<f.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let f=h.live.filter(b=>b.on).length;if(!f||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let f=i(
h.x+24/2,h.y+24,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"block",ref:h,s:f,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let f=i(h.x+11,h.y+h.h-1,40);if(!f)continue;
let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"item",ref:h,s:f,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let f=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,f/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,y=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let f=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));f>u&&(u=f,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let f=l.y+28,g=Ct(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&at(l,p)){if(!(r.stompable&&l.vy>0&&f<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,y=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!at(l,y))&&!!bo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Qp(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Qp(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:bo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?bo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=Xn(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=xo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:bo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let f=Xn(
t,r,s,"jump",h);return f&&f.s&&f.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=xo(t,c.id),e.pathsFrom=c.id);let h=g0(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of f){let y=Xn(t,r,s,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let y=Xn(t,r,s,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Ct(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&at(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)at(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var w0={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Ct(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Ct(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:Ct(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;a0(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),at(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!at(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};at(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,at(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var v0={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Zl={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:v0,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:v0,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var bK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Vp=bK.map(e=>[...e].reverse().join("")),xK=22,ec=12,tc=15,Jp=o(([e,t])=>[xK-1-e,t],"ngM"),Xp={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Jp),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Jp),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Jp)},A0=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],yK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function E0(){return Array.from({length:40},()=>Array(30).fill("."))}o(E0,"ngGrid");function Zn(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(Zn,"ngPut");function Ki(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&Zn(e,n+l,r+i,s[l])})}o(Ki,"ngStamp");function Zp(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;Zn(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(Zp,"ngLine");function Ni(e,t,n,r,s,i){
Zp(e,t,n,r,s,i),Zp(e,t+1,n,r+1,s,i)}o(Ni,"ngThick");var nc=o(e=>e*Math.PI/180,"ngRad");function k0(e,t,n,r,s,i){let l=e+Math.sin(nc(n))*s,c=t+Math.cos(nc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(nc(
d))*i,ey:c+Math.cos(nc(d))*i}}o(k0,"ngLimb");function K0(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(K0,"ngOutline");function rc(e,t,n=()=>!0){let r=E0();t(r),K0(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(rc,"n\
gLayer");var yo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function S0(e){let t=E0(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(R=>{let[E,S]=e.legs[R];return{k:R,...k0(n+(R==="f"?1:-2),i,E,-S,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(R=>R.ey)):-e.lift;i+=c;for(let R of l)R.ky+=c,R.ey+=c;let d=e.lean||0,p=i-2,u=p-A0.length,h=u+1,f=n-ec+d,g=u-Vp.length+1+(e.lag||0),b=o(R=>{let E=n+d+(R==="\
f"?yo.dx:-yo.dx),[S,_]=e.arms[R];return{sx:E,...k0(E,h+1,S,_,yo.upper,yo.fore)}},"arm"),y=o((R,E)=>{let S=yo.thick?Ni:Zp,_=yo.ink||"W";S(R,E.sx,h+1,E.kx,E.ky,_),S(R,E.kx,E.ky,E.ex,E.ey,_),yo.hand&&Zn(
R,E.ex,E.ey+1,"W")},"drawArm"),x=o((R,E,S)=>{let _=Math.round(E.ex),T=Math.round(E.ey)+1;for(let P=-1;P<=(S?2:1);P++)Zn(R,_+P,T,"K");Zn(R,_,T-1,"K"),Zn(R,_+1,T-1,"K")},"shoe"),k=Vp.slice(tc),w=k.map(R=>R.
slice(0,ec-1)),K=k.map(R=>".".repeat(ec-1)+R.slice(ec-1));Ki(t,w,f,g+tc);let A=b("b");rc(t,R=>y(R,A));let v=l[0];rc(t,R=>{Ni(R,n-2,i,v.kx,v.ky,"W"),Ni(R,v.kx,v.ky,v.ex,v.ey,"W")}),x(t,v,!1),Ki(t,yK[e.
skirt||"still"],n-6,p),Ki(t,A0,n-5+d,u);let N=l[1];if(rc(t,R=>{Ni(R,n+1,i+1,N.kx,N.ky,"W"),Ni(R,N.kx,N.ky,N.ex,N.ey,"W")},(R,E,S)=>!(S==="K"&&E<i+1)),x(t,N,!0),Ki(t,Vp.slice(0,tc),f,g),Ki(t,K,f,g+tc),
e.blink)for(let[R,E]of Xp.open)Zn(t,f+R,g+E,"W");if(e.eyes==="x"){for(let[R,E]of Xp.hurtW)Zn(t,f+R,g+E,"W");for(let[R,E]of Xp.hurtK)Zn(t,f+R,g+E,"K")}let M=b("f");return rc(t,R=>y(R,M)),K0(t),t.map(R=>R.
join(""))}o(S0,"ngDraw");var wK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function N0(){let e={};for(let[t,n]of Object.entries(wK))e[t]=Array.isArray(n)?n.
map(S0):S0(n);return e}o(N0,"ngFrames");var C0=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],B0=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],R0=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],eu=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],M0=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],P0=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],tu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],T0=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var _0=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],I0=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],O0=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],D0=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],G0=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],F0=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function nr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(nr,"canvas");function tr(e,t){let n=nr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(tr,"sprite");function vK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(vK,"outlined");function er(e,t){let n=tr(e,t);return[n,L0(n)]}o(er,"pair");function L0(e){let t=nr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(L0,"flipped");var AK=N0();function j0(e){let t=Zl[e],n=o((i,l)=>{let c=i[0].length+2,d=tr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
vK(d,t.girlLine),[d,L0(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(AK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:_0.map(i=>er(i,t.bug)),bugFlat:er(I0,t.bug),spiny:O0.map(i=>er(i,t.spiny)),blob:D0.map(i=>er(i,t.blob)),blobFlat:er(G0,t.blob),bat:F0.map(i=>er(i,t.bat)),bullet:er(B0,t.bullet),cannon:er(
M0,t.cannon),coin:C0.map(i=>tr(i,t.coin)),coinHud:tr(P0,t.coin),wing:er(R0,t.wing),heart:tr(tu,{K:t.hud[0],R:t.hud[2]}),heartOff:tr(tu,{K:t.hud[0],R:t.hud[4]}),spark:T0.map(i=>tr(i,{W:t.spark})),q:tr(
eu,{K:t.block[3]}),qHi:tr(eu,{K:t.block[2]})}}o(j0,"makeSprites");var kK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},SK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Ci=new Map;function U0(e,t){return Ci.has(e)||(Ci.size>300&&Ci.clear(),Ci.set(e,t())),
Ci.get(e)}o(U0,"remember");function oc(e,t){return U0(`t|${e}|${t}`,()=>{let n=nr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(kK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(oc,"pixelText");function z0(e,t){return U0(`s|${e}|${t}`,()=>{let n=nr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=SK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(z0,"smal\
lText");function W0(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=oc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=oc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=oc("DEMO PLAY",n.hud[3]),u=oc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<h-8&&t.drawImage(d,f,s+2),r>420&&
l+14+u.width<f-12&&t.drawImage(u,l+14,s+2)}o(W0,"drawHud");var EK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),q0={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=Zl[e],this.spr=j0(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=nr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=nr(n,r),i=s.getContext("2d");{let h=t.sky.length,f=i.createImageData(n,r),g=t.sky.map(EK);for(let b=0;b<
r;b++){let y=b/r*h,x=Math.min(h-1,Math.floor(y)),k=y-x;for(let w=0;w<n;w++){let K=x;x<h-1&&k>.78&&(K=(w+b)%2===0?x+1:x),x<h-1&&k>.9&&(K=x+1-((w+b*3)%4===0?1:0));let A=(b*n+w)*4,v=g[K];f.data[A]=v[0],f.
data[A+1]=v[1],f.data[A+2]=v[2],f.data[A+3]=255}}if(i.putImageData(f,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let y=b/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,b,1,1);if(t.moon){let b=Math.round(
n*.84),y=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let k=-9;k<=9;k++)k*k+x*x<=81&&(k+4)**2+(x-2)**2>40&&i.fillRect(b+k,y+x,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let f=0;f<h;f++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((h,f,g,b,y,x)=>{i.fillStyle=x;for(let k=0;k<n;k++){let w=Math.round(f+h*(.5+.5*Math.sin(k*g+y))+h*.35*Math.sin(k*b+y*2));i.fillRect(k,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=nr(n,r),p=d.getContext("2d"),u=o(h=>h===1||h===2||h===3||h===4||h===6||h===7||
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(z0(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||W0(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Bi=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Vl(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=x0(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=xo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Ct(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Bi.prototype,y0,w0,q0);var $0={id:"platformer",css:[s0],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=c0({host:e,canvasEl:r,
makeWorld:o(i=>new Bi(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var sc=[$0];var H0=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Y0=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Q0=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${J};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-pad.cs-opt-open>:not(.cs-bg):not(.cs-opt\
){
visibility:hidden}.cs-opt{inset:0;pointer-events:none;position:absolute}.cs-opt-box{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:color-mix(in srgb\
,var(--ui-bg-editor)
72%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:34px auto 0;max-width:820px;outline:none;padding:30px 40px;pointer-\
events:auto;
position:sticky;top:92px;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${qe};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var\
(--ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${qe};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${qe};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${qe};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${J};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${qe};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${J};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${qe};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var V0=`@media(prefers-reduced-motion:no-preference){.cs-page[data-first-run-handoff] .cs-b-new{animation:cs-first-game-enter .65s ease-out both}@keyframes cs-first-game-enter{from{opacity:0}to{opacit\
y:1}}}.cs-refresh{
border:0;background:transparent;color:var(--ui-text-secondary);cursor:pointer;padding:4px}.cs-top{align-items:center;background:var(--ui-bg-editor);border-bottom:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:24px;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);padding:14px clamp(16px,3.5cqi,64px);position:sticky;top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primar\
y);
cursor:pointer;font:700 18px/.9 ${qe};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var J0=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
${J};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var ic="",nu=new WeakMap,X0="hermretro-page-style";function KK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[jl,V0,J0,Q0,Y0,...sc.flatMap(n=>n.css??[]),...e.flatMap(
t),H0].join("")}o(KK,"composeStyles");function Z0(e){ic=KK(e)}o(Z0,"installPageStyles");function ac(){return ae(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=nu.get(e);if(!t){let n=e.
getElementById(X0);n||(n=e.createElement("style"),n.id=X0,e.head.appendChild(n)),t={count:0,node:n},nu.set(e,t)}return t.node.textContent!==ic&&(t.node.textContent=ic),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),nu.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:ic}):null}o(ac,"PageStyle");var ew=pe(!0),rr=pe(0),Ri=pe({}),lc=pe({}),xs=new Map,cc=new Set,ru=o(e=>`side:${e}`,"sideSurface"),tw=o(e=>`${q}.emulator.${e}`,"sideKey");var dc=o((e,t)=>lc.set({...lc.get(),[e]:t}),"wait");function pc(e,t){if(!t||typeof I.openWorkspace!="function")return!1;let n=tw(t.id),r=ru(t.id),s=document.documentElement.dataset.shell==="portal";s?
dc(t.id,!0):jt(r);try{let i=I.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(L,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(CK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{xs.delete(t.id),dc(t.id,!1),gn(r)},"onClose")});return xs.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return dc(t.id,!1),gn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(pc,"openSideEmulator");function NK(e){let[t,n]=C(typeof ResizeObserver!=
"function");return O(()=>yt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(NK,"useOnScreen");function CK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===wt,i=ru(r),l=Z(Lt),c=Z(rr),[d]=C(()=>typeof I.
paneVisibility=="function"?I.paneVisibility(n):ew),p=F(null),u=NK(p),h=Z(d)!==!1&&u,f=!!Z(lc)[r],g=l===i,b=g&&h&&!s;O(()=>{h&&(f||l===null)&&(dc(r,!1),jt(i))},[l,h,f]),O(()=>()=>gn(i),[]);let y=xe({queryKey:[
q,"gameBuildStatus","side",r],queryFn:o(()=>Hl(pt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=F({checking:b,tick:c}),k=y.data?.code==="NO_GAME";O(()=>ko("games.removed",
Q=>Q?.id===r&&void y.refetch?.()),[r]),O(()=>{k&&!y.isError&&!y.isFetching&&xs.get(r)?.()},[k,y.isError,y.isFetching]),O(()=>{let Q=x.current;x.current={checking:b,tick:c},b&&(!Q.checking||c!==Q.tick)&&
y.refetch?.({cancelRefetch:Q.checking})},[b,c]);let w=s?Qi:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[K,A]=C(0),[v,N]=C(null),[M,R]=C(!1),E=Z(Ri)[r]??null,S=F(E?.seq??0),[_,T]=C(
null);O(()=>{let Q=E?.seq??0;Q!==S.current&&(S.current=Q,N(null),A(ne=>ne+1))},[E?.seq]);let P=E?.note&&_!==E.seq?E.note:null,{player:B,opened:D}=is({scope:"side",id:r,reload:K,game:y.data?.game,queryFn:o(
async()=>(await Ot(In,{id:r},3e4)).data,"queryFn"),enabled:g}),G=F(null),z=F(null),W=y.isError?null:os(y.data?.game,B.data),H=!!(g&&W&&v!==W),$=g&&B.data?.url?`${D}:${B.data.url}`:null,oe=cr({ctx:e,frameKey:$,
frameRef:G,onAnnotate:o(Q=>ml(e,w,Q),"onAnnotate"),scopeRef:p,visible:g&&h}),V=!!y.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulator",ref:p,children:[a(ac,
{},"style"),...g?[a(Yl,{capturesOpen:M,ctx:e,focused:oe.focused,game:w,hardwareOn:V,onAsk:o(()=>hl(e,w,oe.snap),"onAsk"),onFull:o(()=>{z.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onToggleCaptures:o(
()=>R(Q=>!Q),"onToggleCaptures"),player:B},"bar"),P?m("div",{className:"cs-side-note",role:"note",children:[a(L,{name:"comment",size:14}),a("span",{className:"cs-side-note-text",children:P}),a("button",
{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>T(E.seq),"onClick"),title:"Dismiss",type:"button",children:a(L,{name:"close",size:12})})]},"note"):null,a(Kr,{game:w,onRefresh:o(()=>A(
Q=>Q+1),"onRefresh"),player:B,refreshing:B.isFetching},"notice"),a(Nr,{ctx:e,frameKey:$,frameRef:G,game:w,player:B,ready:oe.frame.ready,stageRef:z,visible:!0,over:a(Ql,{game:w,onLater:o(()=>N(W),"onLa\
ter"),onReload:o(()=>A(Q=>Q+1),"onReload"),rebuilt:H},"over")},"player")]:[a(ss,{onBring:o(()=>jt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(CK,"SideEmulator");function nw({ctx:e,game:t,canMovePlayer:n}){let r=typeof I.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(U,{onClick:o(()=>{n()&&pc(e,t)&&document.documentElement.dataset.shell==="portal"&&Bo("page",()=>I.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(nw,"SideEmulatorRow");function BK(e){let t=e?.name==="tool_call"?Zt(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Us||e.error)return null;let n=xn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(BK,"presentedGame");function rw(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
cc.has(p))return!1;cc.add(p);let u=Ri.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let f={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Ri.set(
{...u,[t]:f}),Pn("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),rr.set(rr.get()+1),i||Kd()===t?!1:pc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(rw,"presentGame");
var RK=pn();function ow(e){let t=RK(e,()=>{cc.clear();for(let l of[...xs.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?Zt(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Cm.has(p))rr.set(rr.get()+1);else if(p===Us){let u=BK(c);u&&rw(e,u,{fromBuild:u.buildConversation===!0||qs(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;rr.set(rr.get()+1);let p,u=s;try{p=(await Ot(Xi,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),f=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of f)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let y=b.buildConversation===!0||qs(b.sessionId)||qs(b.conversationId);rw(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:y,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(ow,"watchBuilds");function sw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=Fe(Cr);return[a(Yl,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Kr,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(sw,"Emulator");function iw({shell:e}){let{player:t}=e;return a(Ql,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(iw,"EmulatorOverPlayer");var aw=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function MK({shell:e,canMovePlayer:t}){return a(nw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(MK,"BelowPlayer");function PK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(PK,"EmulatorBadge");var lw={id:"emulator",label:"Emulator",Page:sw,Badge:PK,pad:"flush",BelowPlayer:MK,OverPlayer:iw,css:[aw],register:ow,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Pi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Ur=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function wo(e){if(!Ur(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(wo,"d\
uration");var Ti=o(e=>Ur(e)?`$${e.toFixed(2)}`:"—","usd"),ht=o(e=>Ur(e)?e.toLocaleString("en-US"):"—","count");function uc(e){return Ur(e)?e<1e4?ht(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(uc,"compact");function Bt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Bt,"batchTitle");var su={gbdk:"GBDK",gbstudio:"GB Studio"},Nn=o(e=>Ur(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Dt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:wo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:Ti},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:ht},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:ht},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:ht}],Mi=o((e,t)=>Ur(e.of(t))?e.of(t):null,"reported"),ou=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),fc=o(e=>ou(e)===0,"isRanked");
function iu(e,t){let n=t.filter(r=>fc(r)&&Mi(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(iu,"best");function cw(e,t,n){let r=Math.max(0,...n.map(i=>Mi(e,i)??0)),s=Mi(e,t);
return s===null||r===0?0:s/r}o(cw,"share");function dw(e,t,n){let r=o(s=>Mi(t,s),"value");return[...e].sort((s,i)=>ou(s)-ou(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(dw,"boardOrder");
var pw=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Ur(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function uw(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>Mi(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Dt[0]),usd:n(Dt[1])}}o(uw,"totals");var TK=[{label:"\
Fastest",metric:Dt[0]},{label:"Cheapest to finish",metric:Dt[1]},{label:"Fewest mistakes",metric:Dt[3]}],fw=o(e=>TK.map(({label:t,metric:n})=>({label:t,run:iu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function mw(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Ur(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(mw,"toolRows");function au(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Pi.stopped:
`${t} of ${e.runs.length} finished`}}o(au,"batchState");function mc({batch:e}){let{state:t,told:n}=au(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(mc,"BatchState");function lu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=xe({enabled:s,queryKey:[q,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Qu,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(lu,"useCover");function hc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>st(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(hc,"run\
Labels");function ys({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=lu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(zn,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?Pi[r.state]:"No game"})}o(ys,"RunCart");function ws({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(Ht,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(ws,"RunName");var gc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Pi[e.state]??e.state}),"RunState");function bc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=lu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=st(r.model);return a(
zn,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(bc,"StripCart");function hw({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=qo(),d=Bt(n),p=Nn(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(bc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(mc,{batch:n})]})}o(hw,"BatchRow");function Gt({call:e,store:t,reread:n}){let[r,s]=C(!1),[i,l]=C(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Gt,"useStoreChange");function xc({target:e,store:t,reread:n,onDeleted:r}){let s=Gt({call:e.call,store:t,reread:n}),[i,l]=C(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Hu,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(Mt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?m(Pt,{children:[a(gt,{children:a(bt,{children:`Delete ${i.title}?`})}),a(Tt,{children:[a(U,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(U,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(xc,"useDeleteBatches");var _K=8;function gw({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=C(null),u=(d??[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),h=o(y=>p(u.includes(
y)?u.filter(x=>x!==y):[...u,y]),"tick"),f=xc({target:e,store:t,reread:n,onDeleted:o(y=>{p(x=>x?.filter(k=>!y.includes(k))??null),c(y)},"onDeleted")}),g=o(()=>{let y=u.length===1?r.find(x=>x.id===u[0]):
null;f.ask(u,y?Bt(y):`${u.length} batches`)},"askDelete"),b=d?[a(U,{disabled:f.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(U,{disabled:u.
length<2||u.length>_K,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(U,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(U,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[a(U,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(hw,{batch:y,onOpen:o(()=>i(y.id),"onOpen"),onTick:d?()=>h(y.id):null,store:t,target:e,ticked:u.includes(y.id)},y.id))}),f.dialog]})}o(
gw,"AllBatches");var IK=5,bw=212,OK=40,DK=6,GK=o(e=>Math.max(0,Math.min(DK,Math.floor((e+OK)/bw)-1)),"stacksThatFit");function FK({target:e,store:t,batch:n,onOpen:r}){let[s,i]=qo(),l=Bt(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,IK).map(c=>a(bc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${Nn(n)}, ${au(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(mc,{batch:n})]})]})}o(FK,"BatchStack");function xw({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=F(null),[l,c]=C(5*bw);return O(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),yt(p,d)},
[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,GK(l)).map(d=>a(FK,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),m("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(xw,"BatchShelf");var cu="benchmark",LK=2e4,jK=3e3,yw=o(e=>jt(cu,e),"takePlayer"),_i=o(({onClick:e})=>m(U,{onClick:e,size:"sm",variant:"default",children:[a(L,{name:"play",size:14}),"Play"]}),"PlayButton");function ww({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=Z(Lt)===cu,[d,p]=C(0),[u,h]=C(null),f=F(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};O(()=>()=>gn(cu),[]);
let b=F(c);O(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=C({attempt:-1}),k=y.attempt===d?y:{isFetching:!0};O(()=>{let R=c;return R&&t.call(ef,{store:n,batch:r.id,run:s.folder}).then(E=>({data:E?.
ok?E:{error:E?.error||"This game could not be played."}}),E=>({isError:!0,error:E})).then(E=>R&&x({attempt:d,...E})),()=>{R=!1}},[d,c]);let w=c&&k.data?.url?`${d}:${k.data.url}`:null,A=cr({ctx:e,frameKey:w,
frameRef:f,visible:c}).frame.ready,v=o(()=>p(R=>R+1),"again"),N=F({heard:!1,wait:null});O(()=>{let R=N.current={heard:!1,wait:null},E=o(S=>{f.current&&S.source===f.current.contentWindow&&S.data?.cs===
kt.LISTENING&&(R.heard=!0)},"listen");return window.addEventListener("message",E),()=>{window.removeEventListener("message",E),clearTimeout(R.wait)}},[w]);let M=o(()=>{let R=N.current,E=o(()=>{R.heard||
h(w),R.heard=!1},"judge");clearTimeout(R.wait),R.heard?E():R.wait=setTimeout(E,jK)},"onLoad");return O(()=>{if(!w||A)return;let R=setTimeout(()=>h(w),LK);return()=>clearTimeout(R)},[w,A]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(U,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Kr,{game:g,onRefresh:v,
player:k,refreshing:k.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(_i,{onClick:v})]})}):a(Nr,{ctx:e,frameKey:w,frameRef:f,game:g,onLoad:M,player:k,ready:A,visible:!0})]})}o(ww,"PlayView");var UK=[1,2,3,4,5];function yc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Gt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(rf,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:UK.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(yc,"Stars");var vw=o(e=>e.stopPropagation(),"keep"),zK={key:"time",down:!1};function WK({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(cw(e,t,n)*100)}%`}})})]})}o(WK,"Measure");function qK({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Dt.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(L,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(qK,"Head");function $K({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:vw,role:"cell",children:!i&&r.result?a(yc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:vw,role:"cell",children:r.game?.playable?a(_i,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o($K,"After");function Aw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=zK,onSort:p,onRun:u,onPlay:h,refresh:f,reread:g}){let b=Dt.
find(w=>w.key===d.key),y=c?r:dw(r,b,d.down),x=new Map(Dt.map(w=>[w.key,c?null:iu(w,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(qK,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,K)=>m("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&fc(w)?K+1:""}),a("span",{role:"cell",children:a(ys,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(ws,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(gc,{run:w})]}),...Dt.map(A=>a(WK,{metric:A,off:!c&&!fc(w),run:w,runs:r,top:x.get(A.key)===w},A.key)),a($K,{batch:n,label:s.get(w.folder),onPlay:h,refresh:f,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(Aw,"Board");var kw="Other",Sw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],HK=o(e=>Sw.find(([,t])=>t.test(e))?.[0]??kw,"kindOf"),YK=o(e=>e.reduce((t,n)=>t+n,0),"total");function Ew(e){let t=mw(e);return[...Sw.map(([n])=>n),kw].map(n=>({name:n,tools:t.
filter(r=>HK(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>YK(n.tools.map(i=>i.counts[s])))}))}o(Ew,"toolKinds");var QK=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function VK({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(L,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:QK(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(VK,"kindRows");function Kw({runs:e,labels:t,open:n=[],onOpen:r}){let s=Ew(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>VK({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Kw,"ToolTable");function JK({target:e,store:t,batch:n,labels:r,onRun:s}){let i=fw(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(ys,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(JK,"Verdicts");
function XK({batch:e,runs:t}){let n=uw(t),r=e.effort?qn.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",wo(n.seconds)],["Cost",
Ti(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(XK,"Asked");function Nw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:f,onRun:g,refresh:b,reread:y,again:x}){let k=Gt(
{call:t.call,store:n,reread:y}),w=xc({target:t,store:n,reread:y,onDeleted:h}),K=k.busy||w.busy,A=k.problem||w.problem,v=r.state==="running",N=en(v),{runs:M}=r,R=M.filter(P=>!["waiting","running"].includes(
P.state)).length,E=v?M.map(P=>pw(P,N)):M,S=o(async()=>{await k.ask(sf,{batch:r.id}),b()},"stop"),_=o(async()=>{let P=await k.ask(Vu,{batch:r.id});P&&await Sr(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),T=o(async()=>{let P=await k.ask(Ji,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:M.
map(({provider:B,model:D})=>({provider:B,model:D})),effort:r.effort,turns:r.turns});P?x.started(P.batch):b()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(U,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Bt(
r)}),a("span",{className:"cs-bm-note",children:Nn(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(R+1,M.length)}\
 of ${M.length}`:r.state}),v?a(U,{disabled:K,onClick:S,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(U,{disabled:K,onClick:_,size:"sm",variant:"outline",children:"Export"}),v?null:a(U,{disabled:K,
onClick:o(()=>w.ask([r.id],Bt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(U,{disabled:K||x.off,onClick:T,size:"sm",variant:"default",children:"Run again"})]})]}),a(XK,{batch:r,
runs:E})]}),A?a("p",{className:"cs-bm-note",role:"alert",children:A}):null,v?null:a(JK,{batch:r,labels:s,onRun:g,store:n,target:t}),a(Aw,{batch:r,catalog:i,labels:s,marks:l,onPlay:f,onRun:g,onSort:o(P=>p(
{sort:P}),"onSort"),refresh:b,reread:y,running:v,runs:E,sort:c.sort,store:n,target:t}),v?null:a(Kw,{labels:s,onOpen:o(P=>p({open:P}),"onOpen"),open:c.open,runs:M}),w.dialog]})}o(Nw,"BatchView");var ZK="custom";function wc(e){let t=xe({...pa(_e(),[q,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return le(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==ZK&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(wc,"useCatalog");var Bw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Rw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function eN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Dt.map(c=>[c.key,
Bw(l.map(c.of).filter(Rw))])),rating:Bw(i.map(c=>c.rating).filter(Rw))}})}o(eN,"modelRows");var tN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Mw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=xe({queryKey:[q,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Yu,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=le(()=>l.data?.ok?l.data.batches.map(f=>({...f,kind:f.kind??"gbstudio"})):null,[l.data]),d=le(()=>eN(c??[]),[c]),p=le(()=>hc([...new Map(d.map(f=>[f.run.folder,f.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(U,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(f=>m("li",{children:[a("b",{children:Bt(f)}),a("span",{className:"cs-bm-note",children:Nn(f)}),a("span",{className:"cs-bm-note",children:su[f.kind]})]},
f.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Dt.map(f=>a("th",{scope:"col",children:f.label},f.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(f=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(ws,{catalog:r,label:p.get(f.run.folder),marks:s,run:f.run},"name"),a("span",{className:"cs-bm-note",children:su[f.kind]},"kind")]})}),a("td",{children:`${ht(f.finished)} of ${ht(
f.runs)}`}),...Dt.map(g=>a("td",{className:tN(d.filter(b=>b.kind===f.kind),g.key)===f?"best":"",children:f.values[g.key]===null?"—":g.show(f.values[g.key])},g.key)),a("td",{children:f.rating===null?
"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Ue,{quiet:!0,children:"Reading the batches…"},"wait")]}o(Mw,"CompareVie\
w");var Pw=o((e,t)=>e.map((n,r)=>a(Yt,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Tw({items:e,running:t}){let n=Hn(e);return n.flatMap((r,s)=>{let i=ii(r,null),l=t&&
s===n.length-1;return[...Pw(i.intro,`i${r.key}`),i.entries.length||l?a(fi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Pw(i.outro,`o${r.key}`)]})}o(Tw,"SimpleChat");var nN=6,rN=600,oN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,du=o(e=>e<10?`${e.toFixed(1)} s`:wo(e),"stepSeconds");function sN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(sN,"sentCode");function iN(e){let t=xn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(iN,"returnedCode");function aN(e){let t=e.split(oN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(aN,"colored");function _w({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=C(!1),c=e.split(`
`,nN).join(`
`).slice(0,rN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?aN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(_w,"Clamped");var Iw=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Ow=ir(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=C(null),h=p??{args:t,returned:n},f=sN(e,h.args),g=le(()=>typeof h.returned=="string"&&h.returned?iN(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let y=await s();return u(y),!!y}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(Wo,{since:c})]}):typeof d=="number"?a("span",{children:`took ${du(d)}`}):null,g?a("span",{children:`returned ${uc(r??n.length)} characters`}):null]}),a(Iw,
{label:"Sent",children:f?a(_w,{code:f,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Iw,{label:"Returned",children:a(_w,{bad:l==="failed",code:g,more:b})}):null]})});var lN=[];function cN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(lo,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(oo,{assets:lN,named:!0,tool:e}),a(Ow,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(cN,"stepView");function dN(e){return a(lo,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${du(e.took)}`}):null]})},`call${e.number}`)}o(dN,"callView");function pN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>cN(s,n,r)):e.kind==="call"?dN(e):e.kind==="thought"||e.
kind==="assistant"?a(lo,{at:e.at,since:n,children:a(Al,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(pN,"itemView");function Dw({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>pN(s,i,n,r))})})}o(Dw,"TechnicalChat");var uN=2e3,fN=200,mN=32e3,hN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function gN(e){let{message:t,notLoaded:n}=ce(e);return n||e?.code===4007||hN.test(t.trim())}o(gN,"ref\
used");function bN(e,t,n){let[r,s]=C([]),[i,l]=C(!1),c=F(e.call),d=F({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,O(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,f=0,g=o(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:fN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=y?.rows??[];p.rows=y?.reset?[...x]:[...p.rows,...x],p.cursor=y?.next_cursor??p.cursor,s(p.rows),f=0,b=!x.length||!y?.next_cursor}}catch(y){
if(u)return;if(gN(y)){l(!0);return}f+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(uN*2**f,mN)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(bN,"useChatRows");var Gw=[["s\
imple","Simple"],["technical","Technical"]],xN=Gw.map(([e])=>e);function Fw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=bN(e,t,n),d=le(()=>jn(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=C("simple"),f=F(null),g=F(!0);return ae(()=>{g.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Gw.map(([b,y],x)=>a("button",{...ni(xN,u,x,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:f,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Tw,{items:d,running:n}):a(Dw,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Fw,"LiveChat");async function yN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Lc,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(yN,"readStored");function Lw({target:e,store:t,batch:n,run:r}){
let s=F(e.call);s.current=e.call;let i=le(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=xe({enabled:!!(r.result&&r.watch),queryKey:[q,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>yN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=le(()=>c?jn(c.messages,!1,null,!0,!0):null,[c]),p=Ke(async u=>{let h=await s.current(Lc,{...i,call:u.call}).catch(()=>null),
f=h?.ok?h.call:null;return f&&{args:Zt(u.call.replace(/^-?\d+:/,""),f.name,f.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:f.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Lw,"useStoredChat");function wN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(wN,"clockAt");var vN=o(e=>Kt({name:e})[1],"words");function jw({target:e,store:t,batch:n,run:r}){let s=xe({enabled:!!r.result,queryKey:[q,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(cf,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(jw,"useTimeline");function Uw({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:wN(t.at)}),a("span",{children:vN(t.tool)}),t.calls>1?a("small",{children:`×${ht(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${ht(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${ht(e.more)} more`}):null]}):null}o(Uw,"Timeline");var AN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],zw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),ht(n)]),"byUse"),vo=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function pu({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(pu,"List");function kN({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(vo,{label:"Time",value:wo(t)}),a(vo,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ti(e.cost?.usd)}),a(vo,{label:"Model calls",value:ht(e.calls)}),a(vo,{label:"Tool calls",value:ht(e.tool_calls)}),a(vo,{bad:e.tool_errors>0,label:"Mistakes",value:ht(e.tool_errors)}),a(vo,
{label:"Builds",value:ht(e.builds)}),e.kind?a(vo,{label:"Made with",value:Dd[e.kind]}):null]})}o(kN,"Facts");function Ww({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=_e(),f=Gt({call:e.call,store:t,reread:u}),g=jw({target:e,store:t,batch:n.id,run:r}),b=Lw({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",k=y??r.live,w=en(x),K=o(
async()=>{await f.ask(Ju,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[q,"games"]}),p())},"keep"),A=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=zw(k?.tools),
N=zw(g?.errors),M=a(Uw,{data:g}),R=[r.game?.playable?a(_i,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(U,{disabled:f.busy||r.kept,onClick:K,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(U,{onClick:o(()=>yn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(U,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Bt(n)} · ${Nn(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(ys,{batch:n.id,
label:s,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(ws,{catalog:i,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
gc,{run:r}),y?a(yc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),R.length?a("div",{className:"cs-bm-bar",children:R}):null,f.problem?a("p",{className:"cs-bm-note",role:"alert",
children:f.problem}):null]}),k?a(kN,{numbers:k,seconds:A}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(Fw,{
fallback:M,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):M,m("aside",{className:"cs-bm-side",children:[k?a(pu,{label:"Tokens",rows:AN.map(([E,S])=>[E,uc(k.tokens?.[S])])}):
null,v.length?a(pu,{label:"Tools",rows:v}):null,N.length?a(pu,{label:"Mistakes",rows:N}):null]})]})]})}o(Ww,"RunView");var SN=600,EN=new Set(["STORE_CHANGED","FLAG_OFF"]),Ii={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},qw=o(e=>Object.keys(Ii).find(t=>Ii[t].fields.includes(e)),"groupOf"),KN={prompt:null,text:"",models:[],
effort:"high"},uu=new Map;function NN(e,t){let n=new Set,r=new Set,s={...KN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,f=0,g=0,b=0,y=0,x=null,k=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=o(v=>{let N=JSON.stringify(s.models);for(let[M,{fields:R}]of Object.entries(Ii))r.has(M)||(s={...s,...Object.fromEntries(R.filter(E=>E in v).
map(E=>[E,v[E]]))});g+=JSON.stringify(s.models)===N?0:1},"refresh");async function K(){if(u){h=!0;return}if(p||!c||!r.size)return;let v=[...r],N=Object.fromEntries(v.flatMap(E=>Ii[E].fields.map(S=>[S,
s[S]]))),M=[];r.clear(),u=!0,h=!1;try{let E=await c(lf,{store:e,...N});if(E?.ok){i=null,M=v.filter(_=>!Ii[_].kept(E.setup,N));let S=g;w(Object.fromEntries(Object.entries(E.setup).filter(([_])=>!v.includes(
qw(_))))),b=g===S?b:Date.now()}else M=v,EN.has(E?.code)?(p=!0,d()):i=E?.error||"The benchmark could not be saved.";k()}catch{M=v}finally{u=!1,y=Date.now()}let R=r.size>0||h;M.forEach(E=>r.add(E)),R&&K()}
o(K,"send");let A=o(()=>{clearTimeout(x),x=setTimeout(()=>{K()},SN)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{f+="prompt"in v?1:0,Object.keys(v).
forEach(N=>r.add(qw(N))),s={...s,...v},k(),A()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(x),K()},"flush"),reach:o((v,N)=>{c=v,d=N},"reach"),answered:o((v,N)=>{p=!1,!u&&N>y&&(w(v),
k()),r.size&&A()},"answered")}}o(NN,"makeDraft");function $w(e,t){let n=JSON.stringify([e,t.store]);return uu.has(n)||uu.set(n,NN(t.store,t.setup)),uu.get(n)}o($w,"draftFor");function Oi({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
L,{name:"check",size:13}):null},"tick"),r]})}o(Oi,"MenuChoice");var fu="[role^=menuitem]";function vc(){let[e,t]=C(!1),n=F(null),r=F(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return O(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(fu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(vc,"usePop");var Ac=o(e=>e.target.matches(fu)?tl(e,e.currentTarget,fu):null,"menuKeys");function Hw({effort:e,onChange:t}){let n=vc(),r=qn.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(L,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Ac,role:"menu",children:qn.map(([i,l])=>a(Oi,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(Hw,"EffortMenu");function Yw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Xa(e),d=F(null),{providers:p}=t,u=le(()=>yr(p),[p]),h=le(()=>new Set(n.map(g=>vr(g.provider,g.model))),[n]),f=Za(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(el,{browse:f,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?ti(()=>{}):null,onStar:c,picked:o(g=>h.has(vr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(Yw,"ModelPanel");var CN=80;function kc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let f=vc(),[g,b]=C(null),y=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,k=i||c;O(()=>{f.open||(b(null),h())},[f.open]);let w=o(async M=>{let R=f.opening(),E=await M;R()?E&&f.close():h()},"answered"),K=o((M,R)=>{w(p(M,R))},"save"),A=o(M=>{f.close(),d(M)},"\
choose"),v=o((M,R,E)=>m("button",{disabled:R,onClick:E,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),M]},M),"action"),N=g===null?[n?v("Save changes",k||!r||!s,()=>K(
n.name,n.id)):null,v("Save as new",k||!r,()=>b("")),n?v("Delete",k,()=>{w(u())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y} name`,autoFocus:!0,maxLength:CN,onChange:o(
M=>b(M.target.value),"onChange"),onKeyDown:o(M=>{M.key==="Enter"&&g.trim()&&!k&&K(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(U,{disabled:k||!g.trim(),onClick:o(()=>K(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:f.root,children:[m("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(L,{name:"chevron-down",size:12})]}),f.open?m("div",{className:"cs-bm-menu",onKeyDown:Ac,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(M=>a(Oi,{disabled:k,on:M.id===n?.id,onClick:o(()=>A(M.id),"onClick"),children:M.name},M.id)),a(Oi,{disabled:k,on:!n,onClick:o(()=>A(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),N,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(kc,"SavedMenu");var Qw=24,BN=6,Jw=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(L,{name:"warning",size:12})}),"NotAvailable"),Vw=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function RN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=st(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Jw,{}):a(Ht,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(L,{name:"close",size:11})})]})}o(RN,"ModelChip");function Xw({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=Gt({call:l,store:n.store,reread:c}),[f,g]=C(!1),b=F(null),[y,x]=C(null),k=n.lineups!==null&&n.asked>=s.alone,w=k?p.find(S=>y?S.id===y.id:Vw(S.models,
u))??null:null;O(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let K=le(()=>yr(i.providers),[i.providers]),A=o(S=>{let _=u.filter(T=>T.provider!==S.provider||T.model!==S.model);(_.length<u.length||u.length<
Qw)&&(x({id:w?.id??null}),r.change({models:_.length<u.length?_:[...u,S]}))},"toggle"),v=o(async(S,_)=>{let T=await h.ask(Zu,{id:_,name:S,models:u});return T&&(d({lineups:T.lineups}),x({id:T.lineup})),
!!T},"save"),N=o(async()=>{let S=await h.ask(Xu,{id:w.id});return S&&(d({lineups:S.lineups}),x({id:null})),!!S},"remove"),M=o(S=>{let _=p.find(T=>T.id===S);x({id:_?.id??null}),_&&r.change({models:_.models})},
"choose"),R=o(S=>K.get(S.provider)??S.provider.slice(0,1).toUpperCase(),"mark"),E=o(S=>`${S.provider}:${S.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,BN).map(S=>a("i",{children:a(Ht,{className:"cs-bm-chip-mark",letters:R(S),slug:S.
provider})},E(S)))},"marks"):null,u.every(i.available)?null:a(Jw,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(L,{name:"chevron-down",
size:12},"more")]},"pill"),a(Mt,{open:f,onOpenChange:g,children:f?m(Pt,{className:"cs-bm-sheet",onCloseAutoFocus:o(S=>{S.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(gt,{children:a(bt,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(kc,{busy:h.busy,changed:w?!Vw(w.models,u):!0,chosen:w,items:p,off:!k,onChoose:M,onClosed:h.forget,onDelete:N,onSave:v,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(U,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(S=>a(RN,{mark:R(S),missing:!i.available(S),onRemove:o(()=>A(S),"onRemove"),pair:S,provider:i.providers.find(_=>_.slug===S.provider)},E(S)))}),a(
Yw,{catalog:i,ctx:e,full:u.length>=Qw,models:u,onToggle:A,settingsHere:t.here})]}):null},"sheet")]}o(Xw,"ModelsBox");var MN=8e3;function Zw({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Gt({call:r,store:e.store,reread:s}),d=l.find(f=>f.id===n.prompt)??null,p=o(async(f,g)=>{let b=t.choices(),y=await c.
ask(nf,{id:g,name:f,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),u=o(async()=>{let{id:f}=d,g=await c.ask(tf,{id:f});return g&&(i({prompts:g.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!g},"remove"),h=o(f=>{let g=l.find(b=>b.id===f);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(kc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:MN,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(Zw,"PromptBox");function ev({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Ji,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(U,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(L,{name:"play",size:13}),"Run"]})}o(ev,"RunBox");function tv({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=$w(t.key,n),c=Z(l),d=wc(t),p=Gt({call:t.call,reread:r,store:n.store});return O(()=>l.reach(t.call,r)),O(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),O(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(Zw,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(
Xw,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(Hw,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(ev,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(tv,"Setup");function nv(){let e=Ie(),t=dt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new un;if(Ie()!==e)throw new Error(
"The connection changed.");return n?I.requestProfile(n,s,i):I.request(s,i)},"call")}}o(nv,"benchmarkTarget");var rv=2e3,Sc="plugin.hermretro.benchmark";function ov({target:e,store:t,open:n}){let r=xe({queryKey:[q,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(af,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?rv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=xe({enabled:!!n,queryKey:[q,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(of,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?rv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");O(()=>typeof I.
onEvent=="function"?I.onEvent(Sc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return O(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(ov,"useWatch");var PN=o(()=>Wr().replaceAll("-","").slice(0,16),"requestId");function TN({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=C(void 0),[d,p]=C(null),[u,h]=C(null),[f,g]=C(!1),[b,y]=C({}),x=F(
null),[k]=C(()=>Date.now()),w=wc(t),K=le(()=>yr(w.providers),[w.providers]),{history:A,batch:v,refresh:N}=ov({target:t,store:n.store,open:l?.batch??null}),M=A.data?.ok?A.data.batches:null,R=M?.find(V=>V.
state==="running")??null,E=!!M&&A.dataUpdatedAt>=k;O(()=>{l===void 0&&E&&c(R?{batch:R.id}:null)},[l,E,R]);let S=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,_=S&&l.run?S.runs.find(V=>V.folder===
l.run):null,T={catalog:w,marks:K,store:n.store,target:t},P=o(V=>(x.current?.asked!==V&&(x.current={asked:V,request:PN()}),x.current.request),"requestFor"),B=o(V=>{x.current=null,N(),c({batch:V.id})},"\
started"),D=o(V=>{c(null),h(V)},"compare"),G=o(V=>{c(Q=>Q&&V.includes(Q.batch)?null:Q),p(Q=>Q&&V.includes(Q.batch)?null:Q),h(Q=>Q?.some(ne=>V.includes(ne))?null:Q)},"close"),z=o(V=>{N(),G(V)},"left");
O(()=>typeof I.onEvent=="function"?I.onEvent(Sc,V=>V?.payload?.deleted&&G(V.payload.batches??[V.payload.batch])):void 0,[]),O(()=>{M&&!M.length&&g(!1)},[M]);let W=le(()=>hc(S?.runs??[],w),[S,w]),H=f?"\
All batches":"Benchmark",$=d&&S?.id===d.batch?S.runs.find(V=>V.folder===d.run):null,oe=o(V=>{yw(()=>p(null)),p({batch:S.id,run:V})},"onPlay");if($)return a(ww,{...T,back:_?W.get(_.folder):Bt(S),batch:S,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:$},`play ${$.folder}`);if(_)return a(Ww,{...T,batch:S,label:W.get(_.folder),onBack:o(()=>c({batch:S.id}),"onBack"),onPlay:oe,refresh:N,reread:r,run:_},"run");
if(S)return a(Nw,{...T,again:{off:!!R,requestFor:P,started:B},arranged:b.batch===S.id?b:{},back:H,batch:S,ctx:e.ctx,labels:W,onArrange:o(V=>y(Q=>({...Q.batch===S.id?Q:{},...V,batch:S.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:z,onPlay:oe,onRun:o(V=>c({batch:S.id,run:V}),"onRun"),refresh:N,reread:r},"batch");if(u&&!l)return a(Mw,{...T,ids:u,onBack:o(()=>h(null),"onBack")},"compare");
if(l){let V=v.data?.error||v.error?.message;return V?[a("div",{className:"cs-bm-top",children:a(U,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:V},"note")]:[i,a(Ue,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&M?.length?a(gw,{batches:M,onBack:o(()=>g(!1),"onBack"),onCompare:D,onDeleted:z,onOpen:o(
V=>c({batch:V}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(To,{id:"platformer"},"level"),i,a(tv,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:E,
running:!!R,requestFor:P,started:B,refresh:N}},"setup"),M?.length?a(xw,{batches:M,onAll:o(()=>g(!0),"onAll"),onOpen:o(V=>c({batch:V}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(TN,"Views");var mu=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function sv({shell:e}){let t=_e(),n=nv(),r=[q,"benchmark",n.key],s=xe({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call($u),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(O(()=>typeof I.onEvent=="function"?I.onEvent(Sc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return mu(a(TN,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?mu([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):mu([i,a(Ue,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(sv,"Benchmark");var iv=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${J}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var av=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${qe};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var lv=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var _N="96px",IN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",ON="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",cv=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${IN}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${_N}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var dv={id:"benchmark",label:"Benchmark",Page:sv,pad:"flush",css:[iv,cv,av,lv],flag:"benchmark"};var hu=[ky,o0,lw,dv];var pv=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),uv=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var DN=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),GN=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),fv=/^[a-z][a-z0-9-]*$/,FN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,vs=o(e=>typeof e=="function","isFunction");function LN(e,t=pv){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!fv.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!vs(l.Page)&&p.length>
0&&p.every(f=>f?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...mv(l,d,
DN,n,t,u).map(f=>({...f,owner:l.id}))),!vs(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let f of p){let g=`${d} (tab ${f?.id})`;(!fv.test(f?.id??"")||h.
has(f.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),vs(f?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(f?.id),i.push(...mv(f??{},g,GN,n,t,u||f?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!FN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!vs(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(vs))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(LN,"pageProblems");function mv(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!vs(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(mv,"describe");function jN(e,{events:t,slots:n}){let r=LN(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(jN,"wirePages");var gu=jN(hu,{events:Rs,slots:op});Z0(hu);var hv=gu.pages,gv=o(e=>hv.find(t=>t.id===e)??null,"pageById");function bv(e,t=hv){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(bv,"visiblePages");var UN=pn();function xv(e){let t=UN(e);for(let n of gu.
registers)n(e);for(let{name:n,fn:r}of gu.listeners)t.add(Rs.on(n,s=>{t.active()&&r(s,e)}))}o(xv,"startPages");var Ec=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Ao=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],zN=["games","benchmark"],Kc=Object.fromEntries(Ao.map(e=>[e.id,zN.includes(e.id)?"keep":"delete"])),wu=o(
e=>Ao.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Gi(e){return e?.route?.connectionId||I.activeConnectionId?.()||"local"}o(Gi,"connectionOf");function vu(){try{return I.
state.profile?.get?.()??null}catch{return null}}o(vu,"appProfile");var Di="resetDone",xu=["history","logs","games","benchmark","chats","settings","toolchain"],WN=6e5,yu=o(e=>Ao.find(t=>t.id===e)?.label??
e,"label");function yv(e,t={},n=Ao){let r={...e},s={};for(let{id:c}of Ao)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(yv,"settleChoices");function Au(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...xu.filter(t).map(n=>({id:n,label:yu(n)})),...t("profile")?[{id:"profile",label:yu("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Au,"resetSteps");
async function qN(e,t){if(typeof I.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await I.deleteProfile(e.route??ke),_f(
t,e.route)}o(qN,"deleteStudioProfile");async function bu(e,t,n={}){let r=await Qt(e,Cf,{part:t,...n},WN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${yu(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(bu,"backendPart");function wv(e){let t=$e(e,Di);return t&&typeof t=="object"?t:null}o(wv,"pendingReset");function ku(e){Se(
e,Di,null)}o(ku,"forgetReset");function $N(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Gi(t)}o($N,"sameInstall");async function vv({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Ie(),h=Au(t),f=new Set,g=o(()=>wu(d).filter(x=>!f.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,k]of h.entries()){p(x);try{if(k.id!=="update"&&!f.has("profile")){let w=await sn(i);if(w.length)throw new Error(fs(w,"reset hermretro"))}if(k.
id==="stop")await bu(s,"stop",{parts:h.map(w=>w.id).filter(w=>xu.includes(w))});else if(xu.includes(k.id))b.deleted+=await bu(s,k.id);else if(k.id==="profile")await qN(i,u),f.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===ke&&(b.ambient="default"),l&&await bu(l,"links");else if(l){let w=$e(e,on);if(w&&!$N(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let K=o(A=>Se(e,on,{at:Date.now(),error:A,connectionId:Gi(l),profile:l.profile}),"mark");Se(e,Di,b),b.update=await Rl({install:l,resume:!!w,studio:y?null:i,busy:o(
()=>sn(y?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>K(null),"installed"),refused:o(()=>Se(e,on,null),"refused"),remember:o(A=>{Se(e,on,null),Se(e,Pr,{...A,
from:c}),Se(e,Di,{...b,update:{kind:"updated",restart:A.restart}})},"remember")}),b.update.kind==="partial"&&K(b.update.error??null)}}catch(w){b.failed={step:k.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(f.add(k.id),b.kept=g());break}k.id!=="stop"&&k.id!=="update"&&(f.add(k.id),b.kept=g())}return b.update&&Se(e,Di,b),b}o(vv,"runReset");var Su=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],kv="reset",Nc=o(e=>e.typed.trim().toLowerCase()===kv,"typedReset");function HN(e,t){let n=t[e]??{},r=n.bytes>0?Et(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(HN,"detail");function YN({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[HN(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Du,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Su,sizing:"equal",value:e.choices[n]})})]},n))})}o(YN,"Choose");function Av({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:Ao.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Et(r[i].bytes):
"")})]},i))})]})}o(Av,"Column");function QN({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(Av,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(Av,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:kv})]}),a($i,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(QN,"Confirm");function VN({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(L,{name:"check",size:13}):n===e.step?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(VN,"Steps");function JN(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(JN,"versionLine");function XN({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Et(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",JN(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(XN,"Done");function ZN(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(L,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(YN,{reset:e});case"confirm":return a(QN,{reset:e});case"running":return a(VN,{
reset:e});default:return a(XN,{reset:e})}}o(ZN,"body");function eC(e){let t=a(U,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(U,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(U,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(U,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(U,{disabled:!Nc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(U,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(eC,"footer");var tC={running:"Resetting hermretro",done:"hermretro is reset"};function Cc({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(Mt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(Pt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(gt,{children:a(
bt,{children:n?"The reset stopped":tC[e.phase]??"Factory reset hermretro"})}),ZN(e),a(Tt,{className:"cs-rst-foot",children:eC(e)})]})})}o(Cc,"ResetDialog");var nC="No studio profile",rC="Not made by hermretro";async function Eu(e,t){let r=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).find(s=>He(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Eu,"profileOn");async function Sv(e,t,n=[]){let s=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(He),
i=[...new Set([ke,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Eu(l,e);if(c)try{let d=await Qt(c,vt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(Sv,"\
statusOn");async function Ev(e){let t;try{t=await Qt(e,Uc,{},12e4)}catch(n){throw ce(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(Ev,"readPlan");async function oC(){let e=Gi({route:null}),t=vu(),n=await Sv(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===ke?s:await Eu(ke,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await Ev(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let k=await Sv(e,t,[ke]);if(!k)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=k,d=s,p=await Ev(d)}let h=r.plugin?.installed_in??null,f=h?.linked?null:h?.profile??null,g=f?await Eu(f,e):null;if(f&&
!g)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Qt(g,Uc,{},12e4).then(k=>!!k?.ok,()=>!1):!1,y=c?null:u?rC:nC,x=!!h?.linked||h?.profile===
ke;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof I.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(oC,"readContext");
function Bc(e){let t=_e(),[n,r]=C(()=>{let k=wv(e);return k?{phase:"done",summary:k}:{phase:"closed"}}),[s,i]=C(Kc),[l,c]=C(!1),[d,p]=C(""),u=n.context??null,h=wu(u?.parts),f=yv(s,u?.locked,h);O(()=>{
if(n.phase!=="loading")return;let k=!0;return oC().then(w=>k&&r({phase:"choose",context:w}),w=>k&&r({phase:"failed",error:String(w?.message??w)})),()=>{k=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";O(()=>{if(!g||n.version)return;let k=n.summary?.install;k&&Qt(k,vt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(K=>({...K,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let k=Au(f.choices);r(K=>({...K,phase:"running",steps:k,step:0})),Vt(!0);let w;try{w=await vv({ctx:e,choices:f.choices,...u,onStep:o(K=>r(A=>({...A,step:K})),"onStep")})}finally{Vt(!1),f.choices.toolchain===
"delete"&&t.resetQueries({queryKey:$r})}r(K=>({...K,phase:"done",summary:w}))},"run"),y=o(()=>{n.phase!=="running"&&(ku(e),i(Kc),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let k=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(k&&Gi({route:null})!==k||w&&vu()!==w)throw new Error("Hermes is on another connection now.");await I.restartGateway()!==!1&&(ku(e),await Bl())}catch(k){
I.notify({kind:"error",message:`The gateway did not restart: ${String(k?.message??k)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:f.choices,forced:f.forced,notes:f.notes,typed:d,type:p,
choose:o((k,w)=>{p(""),i(K=>({...K,[k]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Kc).map(k=>[k,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(k=>({...k,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(k=>({...k,phase:"choose"}))},"back"),close:y,run:o(()=>{b()},"run"),canRestart:typeof I.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(Bc,"useReset");function Kv({ctx:e}){let t=Bc(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:Ec}),a(Tp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Pu,{title:"Factory reset",action:a(U,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Cc,{reset:t})]})}o(Kv,"SettingsPage");var Nv=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Cv={hermes:Nv};var Rv="background",Rc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Bv=pe(null);function sC(e){let t=$e(e,Rv);return Rc.some(n=>n.id===t)?t:Rc[0].id}o(sC,"storedLook");function Mc(e){
let t=Z(Bv)??sC(e),n=Ke(r=>{e.storage.set(Rv,r),Bv.set(r)},[]);return[t,n]}o(Mc,"useLook");var Pc=new Map(sc.map(e=>[e.id,e]));function iC(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let f=new Set(r.querySelectorAll(l));for(let g of d)f.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of f)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(f=>f.matches?.(l)||f.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(f=>{f.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(iC,"browserEnv");function Mv({background:e,shown:t}){let n=F(null);return ae(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:iC(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(Mv,"BackgroundSlot");var aC=1230;function Pv({id:e}){let t=F(null),[n,r]=C(0);return ae(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/aC),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(Mv,{background:Pc.get(e),shown:!0})})})}o(Pv,"BackgroundPreview");function Tv({ctx:e}){let[t]=Mc(e),[n,r]=C(cd),s=t==="blank"?null:n,[i,l]=C([]);ae(()=>{
let d=o(()=>r(cd()),"update");return d(),wm(d)},[]),s&&!Pc.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&Pc.has(s)&&!i.includes(s)?[...i,s]:i;
return ae(()=>{c!==i&&l(c)}),c.map(d=>a(Mv,{background:Pc.get(d),shown:d===s},d))}o(Tv,"BackgroundLayer");function _v({open:e,onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(L,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(_v,"SettingsButton");var Iv={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Ov({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=Iv[n]??Iv.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(L,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(Ov,"UpdateChip");function Dv({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=F(null);return O(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),m("header",{className:"cs-top",children:[m("\
div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(xt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:m("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(L,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:h})=>m("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,h?a(h,{nav:t}):null]},p))}),m("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:m("span",{children:[a(L,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(Ov,{update:l}):null,a(_v,{onToggle:s.toggle,open:s.open})]})]})}o(Dv,
"StudioNav");function Gv({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:m(U,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(L,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Ue,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Ue,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(mt,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ce(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ce(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(mt,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(U,{onClick:o(()=>I.navigate(Ko),"onClic\
k"),size:"sm",variant:"default",children:[a(L,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(_g,{command:ju})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(Gv,"NotRunning");var lC=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Fi({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(Fi,"row");function ft({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Fi({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(ft,"choiceR\
ow");function Li({on:e,set:t,...n}){return ft({...n,choices:lC,current:e,choose:t})}o(Li,"toggleRow");function et({run:e,...t}){return{...Fi(t),open:e??null}}o(et,"actionRow");function zr({screen:e,...t}){
return{...Fi(t),screen:e}}o(zr,"screenRow");function ln(e){return Fi(e)}o(ln,"infoRow");function As({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?ft(
{...c,choices:s,current:i,choose:l}):{};return{...Fi(c),title:n,picked:e,pick:t,verb:r,change:d}}o(As,"itemRow");function cn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=_e(),d=i?.[t],p=o(async u=>{let h=await Ge(Kf,{key:t,value:u}).catch(f=>({ok:!1,error:Xe(f,"change this sett\
ing")}));if(!h?.ok){I.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,f=>f&&{...f,...h.settings}),c.invalidateQueries({queryKey:mn})},"set");return r?
Li({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?ln({id:t,label:n,gap:s}):Li({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(cn,"useHermesSetting");function cC(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(cC,"shown");function dC({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[ps[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(dC,"action");function pC({studio:e}){let t=cn({studio:e,setting:"hardware_enabled",label:us.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>et({id:s.id,label:us[s.id],...cC(s),run:dC({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(pC,"useSetupRows");var Fv={
title:"Set up",useRows:pC};function uC({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[cn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),zr({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:Fv})]}}o(uC,"useChromaticRows");var Lv={id:"chromatic",label:"Chromatic",useRows:uC};function fC({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=Ja(e),l=r.flatMap(c=>c.models.map(d=>As({id:`${c.slug}:${d}`,label:$a(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(fC,"useModelRows");var jv={title:"Model",useRows:fC};var mC=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function hC(e){let t=Jo(e)?[]:Xo(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Zo("")},...t]}o(hC,"efforts");function gC({ctx:e,studio:t}){
let[n,r]=Ag(),s=Ja(e),i=cn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[ft({id:"start",label:"Start with",choices:mC,current:n,choose:r}),zr({id:"mod\
el",label:"Model",value:s.pick.model?$a(s.pick.model):"",screen:jv}),s.effortOpen?ft({id:"effort",label:"Effort",choices:hC(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):ln({id:"effor\
t",label:"Effort"}),s.fastOffered&&Li({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(gC,"useGameRows");var Uv={id:"game",label:"Game",useRows:gC};function bC({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[cn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),cn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(bC,"useLabsRows");var zv={id:"labs",label:"Labs",useRows:bC};function xC({ctx:e}){let[t,n]=Mc(e);return{rows:[ft({id:"background",label:"Background",choices:Rc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(Pv,{id:t},t)})}}o(xC,"useLookRows");var Wv={id:"look",label:"Look",useRows:xC};var yC=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],wC=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],vC=Rr.map(e=>({id:e,label:gl(e)}));async function AC(e){let t=await pt(Bf).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){I.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Sr(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(AC,"openSkinsFolder");function kC({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(kC,"SkinArt");function SC({ctx:e,studio:t}){let[n,r]=bl(e),s=xe({queryKey:[q,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(In,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=La(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[ft({id:"view",label:"View",choices:yC,current:n.view,choose:o(d=>r({view:d}),"choose")}),ft({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),ft({id:"scale",label:"Scale",choices:vC,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),ft({id:"panel",label:"Playtest panel",choices:wC,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),et({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{AC(e)},"run")})],beside:a(kC,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(SC,"usePlayerRows");var qv={id:"player",label:"Player",useRows:SC};function ks({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=F(null);O(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?m("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(ks,"OptionsDialog");function $v({request:e,ready:t}){let[n,r]=C("");return O(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o($v,"useImageProvider");function Ss(e){O(()=>{e&&I.notify({kind:"error",message:e})},[e])}o(Ss,"useNotifyError");var Tc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function EC(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>I.navigate(Vi),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Kn(t))return et({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=Tc.find(d=>d.id===n.routes[t.id])??Tc[0];return As(
{...l,value:c.label,verb:c.label,choose:c===Tc[0]?s:i,choices:Tc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?et({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?et({...l,value:"Sign in",run:i}):et(l)}o(EC,"otherRow");function KC({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:Il(l)}));return[ln({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),ft({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(KC,"chosenRows");function NC({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(ks,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(_l,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(NC,"KeyDialog");function CC(){let e=Tr({checks:!1}),[t,n]=C({}),r=F(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=Ol(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(h=>({...h,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Ss(e.error||l.error),
l.rows?{rows:[...KC(l),...l.others.map((p,u)=>EC(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(NC,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?et({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):ln({id:"finding",label:"Finding image providers…"})]}}o(CC,"useImagesRows");var Hv={title:"Images",useRows:CC};function BC(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return As({id:t.provider,label:t.label,value:r?`Added · ${Kp(n)}`:Kp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(BC,"providerRow");function RC(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return ft({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(RC,"\
modelRow");function MC(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&et({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),et({id:"import",label:Gl(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&et({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(MC,"act\
ionRows");function PC({back:e}){let t=Tr({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=Fl({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return Ss(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>BC(s,i)),s.opts.length>0&&RC(s),...MC(s)]}:{rows:[t.error||s.error?et({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):ln({id:"find\
ing",label:"Finding providers…"})]}}o(PC,"useProvidersRows");var Yv={title:"Providers",useRows:PC};var TC=["loading","choose","confirm"];function _C({reset:e}){let t=o(()=>Nc(e)&&e.run(),"go");return a(ks,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!Nc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(_C,"TypeReset");
function IC({studio:e,back:t}){let{reset:n}=e,r=F(n),s=F(!1);return r.current=n,O(()=>(n.phase==="closed"&&n.open(),()=>TC.includes(r.current.phase)&&r.current.close()),[]),O(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>ft({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Su,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),et({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),et({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(_C,{reset:n})}}o(IC,"useResetRows");var Qv={title:"Reset",useRows:IC};function OC({removal:e}){return a(ks,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Mp})})}o(OC,"RemoveDialog");function DC({studio:e}){let t=Tr({checks:!1}),n=F(null),r=Pp({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=$v({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Ss(
t.error),{rows:[cn({studio:e,setting:"auto_update",label:"Auto update"}),ln({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&zr({id:"providers",label:"Model providers",gap:!0,screen:Yv}),
l&&zr({id:"images",label:"Image generation",value:c,screen:Hv}),et({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),hs(s)&&et({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&et({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),zr({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:Qv})],dialog:r.state==="confirm"&&a(OC,{removal:r})}}o(DC,"useStudioRows");var Vv={id:"studio",label:"Studio",
useRows:DC};var Jv=[Uv,qv,Wv,Lv,Vv,zv];var GC=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Zv(e,t=!1,n=!1){return GC.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(Zv,"footHints");function FC({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(FC,"Value");var Xv=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function e1({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=F(
null);return ae(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Xv(["Enter"," "]),onKeyUp:c===
t?void 0:Xv([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(FC,{row:l})]},l.id)])})}o(e1,"OptionRows");var _c=-1;function LC(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(LC,"nextTab");function jC({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:f,onHover:g,onLeave:b}){let{rows:y,beside:x,below:k,dialog:w,start:K=0}=e.useRows({ctx:t,studio:n,back:u}),A=y.filter(Boolean).map((S,_)=>{let T=S.screen?()=>h(S.screen):S.open,P=S.change&&
(B=>{M(_),S.change(B)});return{...S,change:P,open:T&&(()=>{M(_),T(),f()})}}),v=p?s:s==null?K:Math.max(0,A.findIndex(S=>S.id===s)),N=A[v],M=o(S=>{i(p?S:A[S]?.id),c(!0)},"point"),R=o(S=>Math.max(p?_c:0,
Math.min(A.length-1,v+S)),"next"),E=o(S=>R(S)!==v&&M(R(S)),"move");return d.current=(S,_)=>{if(S==="Escape")u();else if(l)if(S==="ArrowUp")E(-1);else if(S==="ArrowDown")E(1);else if(S==="ArrowLeft"||S===
"ArrowRight"){let T=S==="ArrowLeft"?-1:1;v===_c?p(T):N?.change?.(T)}else if(S==="Enter"&&_)(N?.pick??N?.open)?.();else return!1;else return S==="ArrowUp"||S==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,m("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(e1,{at:l?v:null,onHover:o((S,_)=>{M(S),g(_)},"onHover"),onLeave:o(
S=>{c(!1),b(S)},"onLeave"),onPoint:M,rows:A}),x&&a("div",{className:"cs-opt-aside",children:x}),k]}),a("div",{className:"cs-opt-foot",children:Zv(A,!!p,!l).map(([S,_])=>m("span",{children:[a("kbd",{children:S}),
_]},_))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(S=>S.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(jC,"OptionsBody");function UC({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(UC,"Title");function t1({ctx:e,studio:t,
onClose:n,tabs:r=Jv}){let[s,i]=C(r[0].id),[l,c]=C(0),[{screens:d,lit:p},u]=C({screens:[],lit:!1}),h=F(null),f=F(null),g=F(!1),b=F(!1),y=F(null),x=r.find(E=>E.id===s),k=d.at(-1);O(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((E,S)=>{i(E),c(S),K(!1)},"pick"),K=o(E=>u(S=>({...S,lit:E})),"setLit"),A=o(E=>u(S=>({...S,screens:E(S.screens)})),"setScreens"),v=o(E=>{let S=!g.current;u(_=>{let T=E(
_.screens);return T===_.screens?_:{screens:T,lit:S}})},"turn"),N=o(E=>{w(E,_c),h.current?.focus?.({preventScroll:!0})},"switchTab"),M=k?{at:k.at,onBack:o(()=>v(E=>E.at(-1)?.key===k.key?E.slice(0,-1):E),
"onBack"),setAt:o(E=>A(S=>[...S.slice(0,-1),{...S.at(-1),at:E}]),"setAt"),view:k}:{at:l,onBack:n,onTab:o(E=>N(LC(r,s,E)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:m("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:o(E=>{y.current=b.current?E.target:null},"onFocus"),onKeyDown:o(E=>{g.current=!1,b.current=
!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&f.current?.(E.key,E.target===E.currentTarget)&&(K(!0),E.preventDefault(),E.stopPropagation(),E.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(UC,{screens:d}),a(jC,{...M,bar:k?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===_c?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",{"aria-selected":E.id===s,onClick:o(()=>w(E.id,0),"onClick"),role:"tab",type:"button",children:E.label},E.id))}),ctx:e,
keys:f,lit:p,onHover:o(E=>{let S=h.current?.querySelector("button:focus");S&&!E.contains(S)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(E=>{let S=E.ownerDocument.activeElement;S===y.current&&
E.contains(S)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(E=>v(S=>[...S,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:K,
studio:t},k?d.map(E=>E.title).join("/"):s)]})})}o(t1,"OptionsMenu");function zC(e,t){let n=$e(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(zC,"storedTab");function WC({page:e,shell:t}){let[n,r]=C(()=>zC(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Se(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(WC,"TabbedPage");function n1({page:e,shell:t}){return Array.isArray(e.tabs)?a(WC,{page:e,shell:t}):a(e.Page,{shell:t})}
o(n1,"PageView");var qC=pe(null),Oc="emulatorGame";function r1(e){let t=$e(e,Oc);return typeof t=="string"&&t?t:null}o(r1,"pickedGame");function o1({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=F(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ae(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(o1,"useMountedGame");function ji(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(ji,"playerBackend");var Ic=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function s1({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=_e(),l=F(null),c=F(!1),d=F(null),p=Ie(),u=ct().selection,h=ji(p,u),f=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&fn(p,h.route,f),y=g||e==="checking",x=l.current,k=x&&fn(x.owner,x.route,x.revision),
w=k&&x.key===h.key,K=w||k&&x.owner===p&&x.connection===h.connection&&!!x.route!=!!h.route,A=k&&(y&&x.owner===p||(u?.route?w:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
v=b?{...h,owner:p,revision:f,frameKey:K?x.frameKey:JSON.stringify([h.key,f]),token:w?x.token:{}}:(y||e==="failed")&&A?x:null,N=b;ae(()=>(l.current=v,c.current=N,()=>{c.current=!1}),[v,N]);let M=Z(Lt),
R=M==="page",E=F(null),S=Z(s?.mountedGame??qC),_=!N&&!!(v&&R&&E.current),T=!N&&!!(v&&r==="build"&&s&&(S||d.current===s));ae(()=>{d.current=T?s:null},[T,s]);let P=o(()=>!!(v&&p===Ie()&&l.current?.token===
v.token&&fn(v.owner,v.route,v.revision)),"stillCurrent"),B=o(()=>ji(p,ct().selection).key===v.key,"onServingBackend"),D=o(()=>c.current&&P()&&t()&&B(),"canUseBackend"),G=o(()=>{if(!P()||!Ic(v,l.current))
return!1;let H=I.state.focusedSessionId.get()??null,$=i.getQueryData([...mn,H,p.profile,p.connectionId]);return $?.routeVisit!==p.stamp||Ic(v,ji(p,$.doctorTarget))},"metadataCurrent");return{liveOwner:M,
pageLive:R,frameRef:E,buildFrame:S,retainingEmulator:_,retainingBuild:T,canUseBackend:D,actionsReady:N,canMovePlayer:o(()=>G()&&Ic(v,ji(p,ct().selection)),"canMovePlayer"),readMetadata:o((H,$)=>_s(H,G,
()=>$((oe,V)=>{let Q=ji(p,ct().selection),ne=Ic(v,Q)?Q.route:v.route;return ne?I.requestProfile(ne,oe,V):I.request(oe,V)})),"readMetadata"),canHandoff:!!(v&&h.key===v.key),playerTarget:v?.frameKey??"n\
ull",gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(s1,"usePlayerContinuity");function i1({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[q,"games",r,s],d=JSON.stringify(c),[p,u]=C(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(A=>({enabled:e&&A,refetchInterval:A?3e4:!1,refetchOnWindowFocus:A,staleTime:2e3,retry:!1}),"rules"),f=xe({...h(t),queryKey:[...c,"catalog"],queryFn:o(A=>i(A,v=>Vc(v,{catalog:!0})),"query\
Fn")}),g=xe({...h(n&&!t),queryKey:c,queryFn:o(A=>i(A,Vc),"queryFn"),placeholderData:o(()=>f.data,"placeholderData")}),b=!f.data&&g.data?{...f,data:g.data}:f,y=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??f.data)?.demo,k={...Qi,...x&&typeof x=="object"?x:{},id:wt},w=p?.scope===d&&p.id===l?f.data?.games.find(A=>A.id===l):null;return{games:g,demo:k,gameList:y,shelf:t?b:g,catalogPick:w,seedPlay:o(
A=>u({id:A,scope:d}),"seedPlay")}}o(i1,"useGamesShelf");function a1({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=_e();O(()=>ko("games.removed",l=>{let c={queryKey:[q,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[q,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(a1,"useRemovedGames");function l1(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(l1,"shrinkFrame");function c1({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=C(null),p=F(null),u=F(new Set),h=_e();return ae(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let f=p.current,g=0,b,y=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async w=>{
if(!y(w))return;let K=await i(),A=y(w)?await l1(K):"";if(y(w)){if(!A){f.attempts+=1,k();return}u.current.add(r);try{await pt(Af,{id:r,png:A}),h.invalidateQueries({queryKey:[q,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",ce(v).message)}}},"capture"),k=o(()=>{let w=++g;b?.(),y(w)&&f.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(w)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",k),k(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",k)}},[e,t,n,r,c,s,h,i]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
c1,"useTitleScreen");function d1({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:f,page:g,pageLive:b,playerTarget:y,
readMetadata:x,retainingBuild:k,retainingEmulator:w,running:K}){let A=g==="emulator",[v,N]=C(()=>({id:r1(s),reload:0})),[M,R]=C(!1),[E,S]=C(null),[_,T]=C(!1),P=!!(v.id&&v.id!==wt),B=e&&P,D=xe({queryKey:[
q,"gameBuildStatus",c,v.id,h],queryFn:o(ge=>x(ge,se=>Hl(se,v.id)),"queryFn"),enabled:B,refetchInterval:B&&A&&b?5e3:!1,refetchOnWindowFocus:A&&b,retry:!1}),G=D.data?.game,{games:z,shelf:W,demo:H,gameList:$,
catalogPick:oe,seedPlay:V}=i1({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||f,gamesProfile:c,metadataScope:h,readMetadata:x,selectedId:v.id});a1({emulator:w?v.id:null,inline:k?
t:null,refetchBuild:D.refetch,refetchShelf:z.refetch,isCurrentGateway:p});let Q=W.isError?Xe(W.error,"list your games"):null,ne=$.find(ge=>ge.id===v.id),ie=D.data?.code==="NO_GAME"&&!D.isFetching&&!D.
isError,re=P&&(K||w)&&ie,Ee=re||v.id===wt||!v.id?H:G?{...oe??ne,...G}:oe??ne??null,j=o1({frameRef:b?i:null,target:y,profile:c,selection:v,game:Ee}),X=j?null:D.isError?Xe(D.error,"read the game build"):
Q;O(()=>{re&&(N(ge=>({id:null,reload:ge.reload})),Se(s,Oc,null))},[re,v.id]),O(()=>{A&&j&&R(!0)},[A,j?.id]),O(()=>{A&&K&&u===null&&jt("page")},[A,K,u]),O(()=>()=>gn("page"),[]);let{player:te,opened:we}=is(
{id:j?.id??null,reload:v.reload,game:G,queryFn:la(j?.id,()=>!!Ee&&n()),enabled:(K||w)&&M&&!!j&&b,canRequest:e&&!!Ee,target:y}),he=F(null),Oe=os(D.isError?null:G,te.data),We=!!(b&&Oe&&E!==Oe),ye=K&&!l&&
(M||A),Re=(ye||w)&&b&&j&&te.data?.url&&!te.isError&&!te.data.error?`${we}:${te.data.url}`:null,de=!!(ye||Re)&&b&&A,Ae=cr({ctx:s,frameKey:Re,frameRef:i,onAnnotate:o(ge=>ml(s,j,ge,r),"onAnnotate"),visible:de&&
!f}),Ye=o(()=>hl(s,j,Ae.snap,r),"ask"),Ze=D.isError?null:G,Te=La(Ze,e&&A&&b),Le=e&&A&&b&&Ze?.id===j?.id&&Te&&!Te.thumb?Ze?.id:null,ee=de&&Ae.frame.ready&&!Ae.frame.paused,me=c1({ctx:s,frameKey:Re,frameRef:i,
gameId:Le,playing:ee,snap:Ae.snap,canUseBackend:r});return{ask:Ye,bridge:Ae,capturesOpen:_,currentBuild:Oe,frameKey:Re,game:j,gameError:X,gameList:$,games:z,libraryError:Q,onEmulator:A,onFrameLoad:me,
play:o(ge=>{Bo("page",()=>{V(ge),N(se=>({id:ge,reload:se.reload+1})),Se(s,Oc,ge)}),d("emulator")},"play"),player:te,playerVisible:de,rebuilt:We,selected:Ee,setCapturesOpen:T,setDismissed:S,setEmu:N,shelf:W,
showPlayerStage:ye,stageRef:he}}o(d1,"useStudioEmulator");var $C=["failed","running","done"];function p1({reset:e}){return $C.includes(e.phase)&&[a("style",{children:Ec},"style"),a(Cc,{reset:e},"dialog")]}o(p1,"ResetRun");function u1({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=F(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=F(null),h=F({fetching:!1,at:0,answerAt:0});O(()=>{let f=h.current;e.isFetching&&!f.fetching?f.at=Date.now():!e.isFetching&&f.fetching&&(f.answerAt=
f.at),f.fetching=!!e.isFetching},[e.isFetching]),O(()=>{let f=c.current;c.current=l,r&&f&&!l&&e.refetch?.()},[l,r]),O(()=>{if(!p||u.current===p)return;let f=Number(d)*1e3||0,g=h.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),y=e.isFetching?g.at>=f:!!(e.data||e.isError)&&b>=f;u.current=p,(!f||!y)&&e.refetch?.()},[p,e.isFetching]),O(()=>{let f=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!f,pollDoctor:!!f&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(u1,"useInstallVerification");var f1=o(e=>[mn[1],$r[1]].includes(e.queryKey[1]),"backendQuery");async function m1(e,t,n){if(!n())return;let r=Ie(),s=Tf({rescan:!0}),i=o(()=>ct()===s,"current");if(await e.invalidateQueries({queryKey:[
q],predicate:f1,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&fn(r,c.route,
d)&&Yc(r,c),"routeCurrent");e.prefetchQuery(Qc(l.data)),ob(e,c,p)}e.invalidateQueries({queryKey:[q],predicate:o(c=>!f1(c)&&c.queryKey[1]!=="player","predicate")})}}o(m1,"refreshStudio");var HC=[["new","New"],["fixed","Fixed"]];function YC({release:e,dated:t}){let n=HC.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(YC,
"Release");function Ui({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(YC,{dated:t.length>1,release:n},n.version))}):null}o(
Ui,"ReleaseNotes");function Cn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,a(L,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(L,{name:"close",size:16})}):null]})}o(Cn,"UpdateHead");var Bn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),or=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function zi({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(L,{name:"clock",size:13}),e]}):null}o(zi,"WaitLine");function Dc({
update:e}){return e.queued?a(U,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(U,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Dc,"UpdateButton");function h1({update:e}){let t=F(null),{card:n,later:r}=e,s=F(r);return s.current=r,O(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Cn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Ui,{releases:e.notes},"n"),a(zi,{text:e.blocked},"w"),a(Bn,{children:[a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(or,{},"fill"),a(Dc,{update:e},"go")]},"f")]})}):
null}o(h1,"UpdateCard");function QC({step:e,waiting:t}){let n=t?.length?Nl.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):Nl;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(L,{name:"check",size:13}):s===e?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(QC,"Steps");function VC({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(VC,"Findings");var Gc=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function JC(e,t){let n={from:e.version,to:e.latest},r=a(U,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Cn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Nl.length*100}%`}})},"bar"),a(QC,{step:e.step,waiting:e.waiting},"s"),a(Bn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Cn,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[Gc(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(VC,{review:e.review},"f"):null]},"b"),a(Bn,{children:[a(U,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(or,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Cn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Gc(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Bn,{children:[r,a(or,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Cn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Gc(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(zi,{text:e.blocked},"w"),a(Bn,{children:[r,a(or,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Cn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Gc(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Bn,{children:[a(or,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Cn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Ui,{releases:e.
installedNotes},"n"),a(Bn,{children:[m("span",{className:"cs-upd-ok",children:[a(L,{name:"check",size:13}),"Ready to use"]},"ok"),a(or,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Cn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Ui,{releases:e.notes},"n"),e.notes.length?null:m(U,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(L,{name:"link-external",size:12})]},"new"),a(zi,{text:e.blocked},"w"),a(Bn,{children:[a(U,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(or,{},"fill"),a(Dc,{update:e},"go")]},"f")]}}o(JC,"content");var XC='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function g1({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=F(null),c=t&&!(n==="idle"&&!e.ready);return O(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(XC)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let f=p();if(!f.length){h.preventDefault();return}let g=f.indexOf(document.activeElement),b=h.shiftKey?
g<=0?f.length-1:g-1:g===-1||g===f.length-1?0:g+1;h.preventDefault(),f[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),O(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:JC(e,s?i:null)})}):null}o(g1,"UpdateDialog");function b1({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=F(null),[f,g]=C(0);return O(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,Vt(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[q,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[q]:null}catch{h.current=null}finally{l.current=!1,Vt(!1),g(y=>y+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),f}o(b1,"useMaintenance");function x1(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(x1,"parts");function y1(e,t){let[n,r]=[x1(e),x1(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(y1,"isNewer");function Ku(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>y1(r.version,t)&&(!n||!y1(r.version,n)))}o(Ku,"releasesBetween");var Fc=30*6e4,ZC=15*6e4,eB=5e3,tB=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),w1="updateLater";function Nu(e){let t=$e(e,on);return t&&typeof t=="\
object"?t:null}o(Nu,"pendingUpdate");function nB(e){let t=$e(e,Pr);return t&&Se(e,Pr,null),t&&Date.now()-Number(t.at??0)<ZC?t:null}o(nB,"takeMarker");function rB(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(rB,"queuedSentence");var Cu={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function v1({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=_e(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=xe({queryKey:[q,"plugin-update",p],queryFn:o(async()=>{let j=await Sp(
d);return j?{target:j,row:Dx(await Qt(j,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:Fc,staleTime:Fc/2,refetchOnWindowFocus:!1,retry:!1}),f=xe(
{queryKey:[q,"releases"],queryFn:o(async()=>(await Ot(Nf,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:Fc,staleTime:Fc/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=C(()=>{let j=nB(e);if(j)return{
phase:j.restart?"restart":"done",step:0,announce:!!j.restart,restartFor:"hermes",from:j.from??null};let X=Nu(e);return X?{phase:"partial",step:0,error:X.error??null}:{phase:"idle",step:0}}),[y,x]=C(()=>g.
phase==="done"),[k,w]=C(()=>$e(e,w1)),K=!!t.data?.restart_needed,A=F(!1),v=F({tried:!1,after:-1}),N=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);O(()=>{g.announce&&I.notify({kind:"w\
arning",message:`hermretro was updated. ${Cu.hermes} to finish loading it.`})},[]);let M=h.data?.row??null,R=h.data?.target??null,E=f.data?.ok?f.data.releases:[],S=Ku(E,u),_=S[0]?.version??null,T=!!R&&
(M?.update_available===!0||S.length>0&&!!M&&!M.pinned_sha),P=M?.update_target??null,B=!!(k&&(_&&k.version===_||P&&k.target===P||!_&&!P&&k.version===null)),D=n&&K&&!!d&&!d.linked,G=xe({queryKey:[q,"upd\
ate-busy"],queryFn:o(async()=>sn(await Cl(N)),"queryFn"),enabled:n&&(T&&g.phase==="idle"||g.phase==="partial"||D),refetchInterval:eB,retry:!1}),z=g.raced&&(G.dataUpdatedAt??0)>g.racedAt,W=!z&&g.raced||
(Array.isArray(G.data)?G.data:[]);O(()=>{z&&b(j=>({...j,raced:void 0,racedAt:void 0}))},[z]);let H=o(j=>r?tB(j):s||(W.length?fs(W,j):null),"blockedFor"),$=H("update"),oe=b1({maintain:l,running:n,ready:T,
revision:P??_,blocked:$,busy:A,phase:g.phase,enabled:!K&&t.data?.auto_update&&!d?.linked&&!M?.pinned_sha&&Array.isArray(G.data),sampledAt:G.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),V=o(()=>{
let j={version:_,target:P};w(j),Se(e,w1,j)},"later"),Q=o(async(j={})=>{if(A.current||!R)return;if(x(!0),$){s||b(he=>({...he,queued:j}));return}A.current=!0,Vt(!0),b({phase:"updating",step:0});let X=!!Nu(
e),te;try{let he=null;try{he=await Cl(N)}catch(Oe){te={kind:"failed",error:`Could not reach the hermretro profile (${String(Oe?.message??Oe)})`}}te??=await Rl({install:R,studio:he,options:j,resume:X,busy:o(
()=>sn(he),"busy"),confirmInstallIdle:i,onStep:o(Oe=>b(We=>({...We,step:Oe})),"onStep"),onWaiting:o(Oe=>b(We=>({...We,waiting:Oe})),"onWaiting"),installed:o(()=>Se(e,on,{at:Date.now(),error:null}),"in\
stalled"),refused:o(()=>Se(e,on,null),"refused"),remember:o(Oe=>{Se(e,on,null),Se(e,Pr,{...Oe,from:u})},"remember")})}finally{A.current=!1,Vt(!1)}c.invalidateQueries({queryKey:[q]}),te.kind==="partial"||
Nu(e)&&["failed","blocked"].includes(te.kind)?(Se(e,on,{at:Date.now(),error:te.error??null}),b({phase:"partial",step:0,error:te.error??null})):te.kind==="updated"?b({phase:te.restart||!te.pageRefreshed?
"restart":"done",step:2,restartFor:te.restart?"hermes":"app",from:u}):te.kind==="current"?(b({phase:"idle",step:0}),x(!1),V(),I.notify({kind:"success",message:"hermretro is already up to date."})):te.
kind==="busy"?b(he=>({phase:X?"partial":"idle",step:0,error:X?he.error??null:null,queued:X?!1:j,raced:te.chats,racedAt:G.dataUpdatedAt??0})):te.kind==="review"?b({phase:"review",step:0,review:te}):b({
phase:"failed",step:0,error:te.error})},"start"),ne=o(async()=>{if(A.current)return;A.current=!0,Vt(!0),b({phase:"updating",step:1});let j;try{let X=null;try{let we=Ie();X=await Cl(N)??{...we.discovery.
selection,owner:we}}catch(we){j={kind:"failed",error:`Could not reach the hermretro profile (${String(we?.message??we)})`}}let te=await Sp(d);!j&&!te&&p&&p!==ke&&(j={kind:"failed",error:`Could not rea\
ch the ${p} profile, where hermretro is installed`}),j??=await Ml({install:te,studio:X,busy:o(()=>sn(X),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Se(e,Pr,{result:"updated",restart:!1,at:Date.now(),
from:u}),"loadedNow")})}finally{A.current=!1,Vt(!1)}(j.kind!=="reloaded"||!j.pageRefreshed)&&Se(e,Pr,null),j.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):j.kind==="fa\
iled"?b({phase:"partial",step:0,error:j.error,reloadOnly:!0}):b({phase:j.kind==="reloaded"&&j.pageRefreshed?"done":"restart",step:2,restartFor:j.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries(
{queryKey:[q]})},"reload"),ie=D&&["idle","failed"].includes(g.phase)&&Array.isArray(G.data)&&(G.dataUpdatedAt??0)>v.current.after&&!H("reload");O(()=>{K||(v.current={tried:!1,after:-1})},[K]),O(()=>{ie&&
!v.current.tried&&!A.current&&(v.current={...v.current,tried:!0},ne())},[ie,oe]),O(()=>{g.queued&&g.phase==="idle"&&!$&&!A.current&&Q(g.queued)},[g.queued,g.phase,$]);let re=g.phase,Ee=o(()=>b(j=>j.phase===
"done"?{phase:"idle",step:0}:j),"finished");return{visible:re!=="idle"||T,ready:T,card:T&&re==="idle"&&!g.queued&&!y&&!B,checked:!!M,linked:!!d?.linked,phase:re,step:g.step,blocked:g.queued&&$&&!s?rB(
W,r):$,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:_,notes:S,installedNotes:g.from?Ku(E,g.from,u):E.filter(j=>j.version===u),restartAdvice:Cu[g.
restartFor]??Cu.hermes,open:y,setOpen:o(j=>{x(j),j||Ee()},"setOpen"),start:o(()=>{Q()},"start"),finish:o(()=>{g.reloadOnly?ne():Q()},"finish"),agree:o(()=>{Q(g.review?.retry??{})},"agree"),cancel:o(()=>{
b({phase:"idle",step:0}),x(!1)},"cancel"),later:V,whatsNew:o(()=>{e.os?.openExternal?.(ns.releases)},"whatsNew"),openPlugins:o(()=>I.navigate(Ko),"openPlugins")}}o(v1,"usePluginUpdate");function Bu(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?tm():null}}o(Bu,"pageVisit");function A1({ctx:e}){let[t,n]=C({fast:!0,pollDoctor:!1}),
r=Cp(),s=qf({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(pi.Provider,{value:s.backend==="ok",children:a(aa.Provider,{value:s.canOpenPlayer,children:a(oB,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(A1,"StudioPage");function oB({ctx:e,backendState:t,setPolling:n,flow:r}){let s=_e(),[i,l]=bi(e),[c,d]=C(()=>{let Ne=$e(e,"page","build");return Bu(gv(Ne)?Ne:"build",0)}),p=c.page,{backend:u,
canOpenPlayer:h,doctor:f,gateway:g,isCurrentGateway:b,status:y,statusKey:x}=t,k=y.isFetching||f.isFetching,w=u==="ok",K=xi({backend:u,doctor:f,memory:i,status:y}),A=ct(),v=w?y.data.via_profile??null:null,
N=w?!v&&!!y.data.profile?.is_studio:null;ae(()=>{N!==null&&If(A,N)},[A,N]);let M=F(null);(M.current===null||y.data&&!y.isFetching)&&(M.current=uv(y.data));let R=bv(M.current),E=R.find(Ne=>Ne.id===p)??
R[0],S=E.id,_=le(()=>S===p?c:Bu(S,c.visit+1),[S,p,c]);ae(()=>{w&&_!==c&&d(Ne=>Ne===c?_:Ne)},[w,_,c]);let{buildSelection:T,buildPending:P,buildPlayer:B,visit:D}=_,G=Ke(Ne=>{d(rt=>rt.page==="build"&&rt.
visit===D?Ne(rt):rt)},[D]),z=Ke(Ne=>{G(rt=>rt.buildSelection===Ne?rt:{...rt,buildSelection:Ne})},[G]),W=o(Ne=>{G(rt=>({...rt,buildPending:Ne(rt.buildPending)}))},"changeBuildPending"),H=!!y.data?.hardware_enabled,
$=w&&(!!f.data||f.isError),oe=r.state!=="ready"&&!r.reconciling,V=K.find(Ne=>Ne.id==="toolchain"),Q=w&&V?.state==="todo",ne=r.state==="ready"&&w,ie=vp({ctx:e,enabled:ne,polling:ne&&Q}),re=v1({ctx:e,installing:ie.
starting||ie.busy,installError:ie.updateBlock,confirmInstallIdle:ie.confirmIdle,maintain:r.request,running:ne,status:y}),Ee=to(w?pt:null);u1({doctor:f,install:ie,setPolling:n,studioActive:ne,toolchainStep:V});
let j=o((Ne,rt=null)=>{if(!R.some(Mn=>Mn.id===Ne))return;let Es=o(()=>{d(Mn=>Ne===Mn.page&&rt===null?Mn:Bu(Ne,Mn.visit+1,rt)),Se(e,"page",Ne)},"visitPage");B&&(Ne!==p||rt!==null)?B.leave(Es):Es()},"go"),
X=F(j);X.current=j,O(()=>$f((Ne,rt)=>X.current(Ne,rt)),[]),O(()=>{r.state==="arrival"&&X.current("build","new")},[r.state]);let te=o(()=>m1(s,y,b),"refresh"),we=o(()=>{l({hardwareWanted:!0}),I.navigate(
Eo)},"setUpDevice"),he=s1({backend:u,canOpenPlayer:h,status:y,page:S,buildPlayer:B}),{pageLive:Oe,frameRef:We,readMetadata:ye,retainingBuild:Re,actionsReady:de,canUseBackend:Ae,canHandoff:Ye,canMovePlayer:Ze}=he,
[Te,Le]=C(!1),ee=String(Z(oa).id),me=Bc(e),Pe=Ap({canUseBackend:Ae,ready:de,scope:he.metadataScope,onSignedIn:te}),ge=Bp(e,Rp,ca(y.data?.doctorTarget?.route??null,h)),se=d1({...he,canOpenPlayer:h,ctx:e,
gated:oe,go:j,isCurrentGateway:b,optionsOpen:Te,page:S,running:w}),Ve=Re||!w&&se.playerVisible,De={ambientStudio:!!N,ctx:e,page:S,go:j,refresh:te,refreshing:k,backend:u,doctor:f,gateway:g,status:y,viaProfile:v,
install:ie,pluginUpdate:re,hardwareOn:H,setUpDevice:we,buildSelection:T,buildPending:P,buildPlayer:B,retainingBuild:Re,changeBuildPending:W,selectBuild:z,games:se.shelf,gameList:se.gameList,libraryError:se.
libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[q,"games"]})},"gamesChanged"),play:se.play,player:{game:se.game,gameError:se.gameError,query:se.player,focused:se.bridge.focused,rebuilt:se.
rebuilt,capturesOpen:se.capturesOpen,ask:se.ask,fullScreen:o(()=>{se.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>se.setDismissed(se.currentBuild),"later"),reload:o(
()=>se.setEmu(Ne=>({id:se.game.id,reload:Ne.reload+1})),"reload"),refresh:o(()=>{te(),se.setEmu(Ne=>({id:Ne.id,reload:Ne.reload+1}))},"refresh"),toggleCaptures:o(()=>se.setCapturesOpen(Ne=>!Ne),"toggl\
eCaptures")}},je=!oe&&(w||Ve),Rt=w?null:a(Gv,{backend:u,gateway:g,onRefresh:te,refreshing:k,status:y},"off"),Je=je?a(Cr.Provider,{value:{key:he.playerTarget,actionsReady:de,canUseBackend:Ae},children:a(
n1,{page:E,shell:De},S)},"page"):oe?a(Np,{flow:r},"first-run"):Rt,Ft=oe?"cs-fr-pad":je?E.pad??null:null,Rn=w&&$&&!oe?K.find(Ne=>!Ne.hardware&&!Ne.complete):null,dn=je&&E.OverPlayer?a(E.OverPlayer,{shell:De},
"over"):null,$t=se.showPlayerStage||se.frameKey?Oe?a(Nr,{ctx:e,frameKey:se.frameKey,frameRef:We,game:se.game,gameError:se.gameError,onLoad:se.onFrameLoad,player:se.player,ready:se.bridge.frame.ready,stageRef:se.
stageRef,visible:se.playerVisible,over:dn},"player"):se.onEmulator?a(ss,{onBring:o(()=>jt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Ou,{className:"h-full",style:{
height:"100%"},children:m("div",{className:"cs-page","data-page":S,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`\
url("${Cv.hermes}")`,"--cs-cart":Ee?`url("${Ee.cart}")`:void 0},children:[a(ac,{},"style"),!oe&&a(h1,{update:re},"update-card"),!oe&&a(g1,{update:re},"update-dialog"),a(p1,{reset:me},"reset-run"),oe?null:
a(Dv,{nav:{page:S,playing:!!($t&&se.game&&se.player.data?.url)},onGo:o(Ne=>{Le(!1),j(Ne)},"onGo"),onRefresh:te,options:{open:Te,toggle:o(()=>Le(Ne=>!Ne),"toggle")},pages:R,update:re,viaProfile:v},"nav"),
m("div",{className:["cs-pad",Ft,!oe&&Te?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(Tv,{ctx:e},"background"),!oe&&Te?a(t1,{ctx:e,onClose:o(()=>Le(!1),"onClose"),studio:{games:se.gameList,
read:ye,ready:de,scope:he.metadataScope,status:y.data,statusKey:x,steps:K,updateSetup:l,deviceSoftware:ge,reset:me}},ee):null,Rn?a(kp,{step:Rn,profile:y.data?.profile,signIn:Pe},"repair"):null,Je,oe?null:
$t,!oe&&Ft&&Ye&&se.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:De,canMovePlayer:Ze},"side"):null,!oe&&Ve?Rt:null,Ft?null:a(Ig,{ctx:e},"foot")]},"pad")]})})}o(oB,"StudioContents");var Tre={id:q,name:"hermretro",register(e){Wf(e),xv(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(Kv,{ctx:e}),"render")}),e.registerMany([{id:"page",area:_u,data:{
path:So},render:o(()=>a(A1,{ctx:e}),"render")},{id:"nav",area:Gu,order:60,data:{codicon:"game",label:"HermRetro",path:So}},{id:"open",area:Tu,data:{id:`${q}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>I.navigate(So),"run")}}])}};export{Tre as default};
